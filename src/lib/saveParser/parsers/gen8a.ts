import { type PokemonData } from '../index';
import { sum16, cryptBlocks } from '../utils';
import { NATURES } from '../natures';
import { ABILITY_BY_ID } from '../abilities';
import { pokedex } from '@/data/pokedex';

// Helper local para evitar conflictos o alterar utilidades globales. Lee strings UTF-16LE.
function readUtf16(data: Uint8Array, offset: number, maxLength: number): string {
  let str = '';
  for (let i = 0; i < maxLength; i++) {
    const code = data[offset + i * 2] | (data[offset + i * 2 + 1] << 8);
    if (code === 0 || code === 0xffff) break;
    str += String.fromCharCode(code);
  }
  return str;
}

export function decodeGen8a(raw: Uint8Array, force = false): PokemonData | null {
  // PA8 party format has 376 bytes
  if (raw.length < 360) return null;

  if (force) {
    let isZero = true;
    for (let i = 0; i < raw.length; i++) {
      if (raw[i] !== 0) { isZero = false; break; }
    }
    if (isZero) return null;
  }

  const dv = new DataView(raw.buffer, raw.byteOffset);
  const ec = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);

  if (!force && (ec === 0 || ec === 0xffffffff)) return null;

  // Payload: 352 bytes a partir del offset 8 (4 bloques de 88 bytes)
  const enc = raw.slice(8, 360);
  const sv = (ec >> 13) & 31;

  cryptBlocks(enc, ec, 0, 352);

  if (!force && sum16(enc, 0, 352) !== checksum) {
    return null;
  }

  // Gen 8/8a usa un arreglo estático de permutaciones que NO es lexicográfico.
  const PERMS_GEN8A = [
    [0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3], [0, 3, 1, 2],
    [0, 2, 3, 1], [0, 3, 2, 1], [1, 0, 2, 3], [1, 0, 3, 2],
    [2, 0, 1, 3], [3, 0, 1, 2], [2, 0, 3, 1], [3, 0, 2, 1],
    [1, 2, 0, 3], [1, 3, 0, 2], [2, 1, 0, 3], [3, 1, 0, 2],
    [2, 3, 0, 1], [3, 2, 0, 1], [1, 2, 3, 0], [1, 3, 2, 0],
    [2, 1, 3, 0], [3, 1, 2, 0], [2, 3, 1, 0], [3, 2, 1, 0]
  ];

  // El algoritmo unshuffle de Gen 8/8a es out[i] = in[order[i]]
  function unshuffleGen8a(data: Uint8Array, start: number, blockSize: number, order: number[]): Uint8Array {
    const out = new Uint8Array(blockSize * 4);
    for (let i = 0; i < 4; i++) {
      out.set(data.subarray(start + order[i] * blockSize, start + (order[i] + 1) * blockSize), i * blockSize);
    }
    return out;
  }

  const order = PERMS_GEN8A[sv % 24];
  // 88 bytes per block
  const body = unshuffleGen8a(enc, 0, 88, order);
  const bdv = new DataView(body.buffer, body.byteOffset);

  // --- Bloque A (0x00 a 0x57) ---
  const species = bdv.getUint16(0x00, true);
  const heldItemId = bdv.getUint16(0x02, true);
  if (!force && (species < 1 || species > 905)) return null; // Gen 8a (LA) soporta hasta Enamorus

  const tid = bdv.getUint16(0x04, true);
  const sid = bdv.getUint16(0x06, true);
  const pid = bdv.getUint32(0x14, true);

  // Shiny
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 16;

  // Ability
  const abilityId = bdv.getUint16(0x0C, true);
  const ability = ABILITY_BY_ID[abilityId];

  // EVs
  const evs = {
    hp:  bdv.getUint8(0x1E),
    atk: bdv.getUint8(0x1F),
    def: bdv.getUint8(0x20),
    spe: bdv.getUint8(0x21),
    spa: bdv.getUint8(0x22),
    spd: bdv.getUint8(0x23),
  };

  // Gender
  let gender: 'M' | 'F' | 'N' = 'N';
  const genderByte = bdv.getUint8(0x1A);
  const genderBits = (genderByte >> 2) & 3;
  if (genderBits === 0) gender = 'M';
  else if (genderBits === 1) gender = 'F';

  // --- Bloque B ---
  // Nickname is at 0x58 in body (since block size is 88, 0x08+0x58 = 0x60 in raw Data)
  const nickname = readUtf16(body, 0x58, 12);
  if (!force && (!nickname || nickname.trim().length === 0)) return null;

  // Movimientos (Block B offset 0x22 -> en body: 0x7A)
  const moves: number[] = [];
  const m1 = bdv.getUint16(0x7A, true);
  const m2 = bdv.getUint16(0x7C, true);
  const m3 = bdv.getUint16(0x7E, true);
  const m4 = bdv.getUint16(0x80, true);
  if (m1) moves.push(m1);
  if (m2) moves.push(m2);
  if (m3) moves.push(m3);
  if (m4) moves.push(m4);

  // --- Bloque C ---
  // IVs (0x8C in body = 0x94 in Data)
  const iv32 = bdv.getUint32(0x8C, true);
  const ivs = {
    hp:  (iv32 >>>  0) & 0x1F,
    atk: (iv32 >>>  5) & 0x1F,
    def: (iv32 >>> 10) & 0x1F,
    spe: (iv32 >>> 15) & 0x1F,
    spa: (iv32 >>> 20) & 0x1F,
    spd: (iv32 >>> 25) & 0x1F,
  };

  const natureIndex = bdv.getUint8(0x18);
  const nature = NATURES[natureIndex]?.name;
  
  // Pokeball (0x12F in body = 0x137 in Data)
  const pokeballId = bdv.getUint8(0x12F);

  // --- Battle stats (Gen 8a Party, extraídos de los 16 bytes finales) ---
  let currentHp: number | undefined;
  let maxHp: number | undefined;
  let level: number | undefined;
  let stats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number } | undefined;
  
  if (raw.length >= 376) {
    // Offset 360 to 376
    const battleStats = raw.slice(360, 376);
    cryptBlocks(battleStats, ec, 0, 16);
    
    const bsDv = new DataView(battleStats.buffer, battleStats.byteOffset);
    level = bsDv.getUint8(0x00);
    
    // En Gen 8a, Stat_HPCurrent está en 0x92 en Data -> 0x8A en body
    const hpCurrent = bdv.getUint16(0x8A, true);
    const hpMax = bsDv.getUint16(0x02, true);
    
    currentHp = hpCurrent;
    maxHp = hpMax;
    stats = {
      hp: hpMax,
      atk: bsDv.getUint16(0x04, true),
      def: bsDv.getUint16(0x06, true),
      spe: bsDv.getUint16(0x08, true),
      spa: bsDv.getUint16(0x0A, true),
      spd: bsDv.getUint16(0x0C, true),
    };
  }

  // Base Stats
  const dexEntry = pokedex.find(p => p.id === species);
  let baseStats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number } | undefined;
  if (dexEntry) {
    baseStats = dexEntry.stats;
  }

  return {
    species,
    form: bdv.getUint8(0x1C),
    nickname,
    shiny,
    pokeballId,
    heldItemId,
    nature,
    gender,
    level,
    currentHp,
    maxHp,
    evs,
    ivs,
    stats,
    baseStats,
    ability,
    moves,
  };
}
