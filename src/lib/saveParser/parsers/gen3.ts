import { gen3IndexToNational } from '../gen3Index';
import { PERMS, sum16 } from '../utils';
import { NATURES } from '../natures';
import { GENDER_RATES } from '../genderRates';
import { pokedex } from '../../../data/pokedex';
import { ABILITY_BY_NAME } from '../abilities';
import { getGen3NationalItem } from '../gen3Items';

// Tabla de caracteres occidentales de Gen 3.
const GEN3_CHARS: Record<number, string> = (() => {
  const map: Record<number, string> = { 0x00: ' ', 0xab: '!', 0xac: '?', 0xad: '.', 0xae: '-', 0xb8: ',', 0xba: '/' };
  for (let i = 0; i < 10; i++) map[0xa1 + i] = String(i);
  for (let i = 0; i < 26; i++) map[0xbb + i] = String.fromCharCode(65 + i);
  for (let i = 0; i < 26; i++) map[0xd5 + i] = String.fromCharCode(97 + i);
  return map;
})();

function readGen3Text(buf: Uint8Array, start: number, len: number): string {
  let out = '';
  for (let i = 0; i < len; i++) {
    const c = buf[start + i];
    if (c === 0xff) break;
    out += GEN3_CHARS[c] ?? '';
  }
  return out.trim();
}

export function decodeGen3(raw: Uint8Array) {
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const pid = dv.getUint32(0, true);
  const otid = dv.getUint32(4, true);
  if (pid === 0 || otid === 0 || pid === 0xffffffff) return null;
  const checksum = dv.getUint16(28, true);
  const body = raw.slice(32, 80);
  const key = (otid ^ pid) >>> 0;
  const bdv = new DataView(body.buffer);
  for (let i = 0; i < 48; i += 4) bdv.setUint32(i, (bdv.getUint32(i, true) ^ key) >>> 0, true);
  if (sum16(body, 0, 48) !== checksum) return null;
  const order = PERMS[pid % 24];
  
  const growthPos = order.indexOf(0);
  const internal = new DataView(body.buffer).getUint16(growthPos * 12, true);
  const rawHeldItemId = new DataView(body.buffer).getUint16(growthPos * 12 + 2, true);
  const species = gen3IndexToNational(internal);
  if (species < 1 || species > 386) return null;
  const heldItemId = getGen3NationalItem(rawHeldItemId);
  
  const tid = otid & 0xffff;
  const sid = otid >>> 16;
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 8;
  
  // Extraer Pokéball (Bloque 3 -> Misc)
  const miscPos = order.indexOf(3);
  const ballByte = new DataView(body.buffer).getUint8(miscPos * 12 + 3);
  const pokeballId = (ballByte >> 3) & 0xF;

  const natureIndex = pid % 25;
  const nature = NATURES[natureIndex]?.name;

  // Extraer Género
  const pokeApiRate = GENDER_RATES[species] ?? -1;
  let gender: 'M' | 'F' | 'N' = 'N';
  if (pokeApiRate !== -1) {
    // Convertir rate de PokeAPI al threshold de Gen 3
    const thresholds: Record<number, number> = {
      0: 0,
      1: 31,
      2: 63,
      4: 127,
      6: 191,
      7: 223,
      8: 254
    };
    const threshold = thresholds[pokeApiRate] ?? 127;
    const pidGenderByte = pid & 0xFF;
    if (pokeApiRate === 8) {
      gender = 'F'; // 100% Female
    } else if (pokeApiRate === 0) {
      gender = 'M'; // 100% Male
    } else {
      gender = pidGenderByte >= threshold ? 'M' : 'F';
    }
  }

  // Extraer HP de battle stats (solo disponible en party, 100 bytes)
  // Gen 3 party: [0x00-0x1F] header, [0x20-0x4F] body, [0x50-0x63] battle stats
  // HP Current: 0x56 (u16 LE), HP Max: 0x58 (u16 LE)
  let currentHp: number | undefined;
  let maxHp: number | undefined;
  let stats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number } | undefined;
  if (raw.length >= 100) {
    const hpCurrent = dv.getUint16(0x56, true);
    const hpMax = dv.getUint16(0x58, true);
    if (hpMax > 0 && hpMax <= 999 && hpCurrent <= hpMax) {
      currentHp = hpCurrent;
      maxHp = hpMax;
      stats = {
        hp: hpMax,
        atk: dv.getUint16(0x5A, true),
        def: dv.getUint16(0x5C, true),
        spe: dv.getUint16(0x5E, true),
        spa: dv.getUint16(0x60, true),
        spd: dv.getUint16(0x62, true)
      };
    }
  }

  // Extraer EVs (Bloque 2 -> Effort/Condition)
  // Orden: HP, ATK, DEF, SPE, SPA, SPD (6 bytes al inicio del bloque)
  const evPos = order.indexOf(2);
  const evBase = evPos * 12;
  const evs = {
    hp:  body[evBase + 0],
    atk: body[evBase + 1],
    def: body[evBase + 2],
    spe: body[evBase + 3],
    spa: body[evBase + 4],
    spd: body[evBase + 5],
  };

  // Extraer IVs y Ability (Bloque 3 -> Misc)
  const iv32 = new DataView(body.buffer).getUint32(miscPos * 12 + 4, true);
  const ivs = {
    hp:  (iv32 >>>  0) & 0x1F,
    atk: (iv32 >>>  5) & 0x1F,
    def: (iv32 >>> 10) & 0x1F,
    spe: (iv32 >>> 15) & 0x1F,
    spa: (iv32 >>> 20) & 0x1F,
    spd: (iv32 >>> 25) & 0x1F,
  };

  const abilityBit = (iv32 >>> 31) & 1;
  const dexEntry = pokedex.find(p => p.id === species);
  let ability: string | undefined;
  if (dexEntry) {
    const normalAbilities = dexEntry.abilities.filter(a => !a.isHidden);
    const engAbility = normalAbilities[abilityBit]?.name || normalAbilities[0]?.name;
    if (engAbility) {
      ability = ABILITY_BY_NAME[engAbility] || engAbility;
    }
  }

  // Extraer Movimientos (Bloque 1 -> Attacks)
  const attacksPos = order.indexOf(1);
  const moves: number[] = [];
  const m1 = new DataView(body.buffer).getUint16(attacksPos * 12 + 0, true);
  const m2 = new DataView(body.buffer).getUint16(attacksPos * 12 + 2, true);
  const m3 = new DataView(body.buffer).getUint16(attacksPos * 12 + 4, true);
  const m4 = new DataView(body.buffer).getUint16(attacksPos * 12 + 6, true);
  if (m1) moves.push(m1);
  if (m2) moves.push(m2);
  if (m3) moves.push(m3);
  if (m4) moves.push(m4);

  return { 
    species, 
    nickname: readGen3Text(raw, 8, 10), 
    shiny,
    pokeballId: pokeballId || 4,
    heldItemId,
    nature: NATURES[pid % 25]?.name,
    gender,
    currentHp,
    maxHp,
    evs,
    ivs,
    ability,
    stats,
    moves,
  };
}

