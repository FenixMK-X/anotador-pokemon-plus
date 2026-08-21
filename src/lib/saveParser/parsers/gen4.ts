import { PERMS, sum16, cryptBlocks, unshuffle, readGen4Text } from '../utils';
import { NATURES } from '../natures';
import { GENDER_RATES } from '../genderRates';
import { ABILITY_BY_ID } from '../abilities';

/**
 * Decodificador Gen 4: Diamond / Pearl / Platinum / HeartGold / SoulSilver.
 *
 * Estructura PKM (236 bytes equipo):
 *   [0x00-0x03] PID (u32 LE, sin encriptar)
 *   [0x04-0x05] Sanity / reservado
 *   [0x06-0x07] Checksum (u16 LE, sin encriptar)
 *   [0x08-0x87] Bloques encriptados (128 bytes, semilla = checksum)
 *   [0x88-0xEB] Battle stats SIN encriptar (100 bytes)
 *
 * Tras desencriptar y des-mezclar los 128 bytes en orden A-B-C-D:
 *
 * Bloque A (body[0x00-0x1F]):
 *   0x00: Species (u16 LE)
 *   0x04: OT ID / TID (u16 LE)
 *   0x06: Secret ID / SID (u16 LE)
 *
 * Bloque C (body[0x40-0x5F]):
 *   0x40: Nickname (custom charset Gen 4, hasta 11 caracteres)
 *
 * Bloque D (body[0x60-0x7F]):
 *   0x78: Fateful encounter, Gender, Form
 *   0x7C: Poké Ball estándar (u8, offset global 0x84 - 0x08 = 0x7C)
 *   0x7E: Poké Ball HG/SS (u8, offset global 0x86 - 0x08 = 0x7E)
 *
 * Battle stats (offset relativo a 0x88):
 *   0x04: Level (u8) - IMPORTANTE: En la party, estos 100 bytes NO están encriptados.
 */
export function decodeGen4(raw: Uint8Array) {
  // Necesitamos al menos los datos del equipo (236 bytes) para leer el nivel.
  if (raw.length < 236) return null;

  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);

  // --- Encabezado sin encriptar ---
  const pid = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);

  // Descarte rápido.
  if (pid === 0 || checksum === 0 || pid === 0xffffffff) return null;

  // --- Desencriptar los 128 bytes de bloques (0x08 a 0x87) ---
  const enc = raw.slice(8, 136);
  cryptBlocks(enc, checksum, 0, 128);

  // Validar checksum.
  if (sum16(enc, 0, 128) !== checksum) return null;

  // --- Des-mezclar bloques ---
  const shiftValue = ((pid & 0x3e000) >>> 13) % 24;
  const order = PERMS[shiftValue];
  const body = unshuffle(enc, 0, 32, order);
  const bdv = new DataView(body.buffer);
  const udv = new DataView(body.buffer);

  // --- Bloque A: Species ---
  const species = udv.getUint16(0, true);
  const heldItemId = udv.getUint16(2, true);
  if (species === 0 || species > 493) return null; // 493 máximo en Gen 4 (Arceus)

  // --- Bloque A: TID y SID (para cálculo de shiny) ---
  const tid = bdv.getUint16(0x04, true);
  const sid = bdv.getUint16(0x06, true);
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 8;

  // --- Bloque C: Nickname (Charset Gen 4) ---
  const nickname = readGen4Text(body, 0x40, 11);
  if (!nickname || nickname.trim().length === 0) return null;

  // --- Bloque D: Pokéball, Form, Gender ---
  const pokeballStandard = body[0x7B];
  const pokeballHGSS = body[0x7E];
  
  // Origin Game está en el Bloque C, offset 0x17 (global 0x5F). En body, Bloque C empieza en 0x40.
  const originGame = body[0x57];
  if (originGame > 15 && originGame !== 0) return null; // Filtro de seguridad (juegos de Gen 4 y Gen 3 usan IDs <= 15)

  // Priorizar la ball de HGSS si el Pokémon proviene de HeartGold (7) o SoulSilver (8)
  let pokeballId: number;
  if ((originGame === 7 || originGame === 8) && pokeballHGSS > 0 && pokeballHGSS <= 25) {
    pokeballId = pokeballHGSS;
  } else if (pokeballStandard > 0 && pokeballStandard <= 25) {
    pokeballId = pokeballStandard;
  } else {
    pokeballId = 4; // Fallback a Poké Ball normal
  }

  // Género en Gen 4 (Bloque B offset 0x18 -> body 0x38)
  const genderBit = (body[0x38] >> 1) & 0x03;
  let gender: 'M' | 'F' | 'N' = 'N';
  if (genderBit === 0) gender = 'M';
  else if (genderBit === 1) gender = 'F';

  const natureIndex = pid % 25;
  const nature = NATURES[natureIndex]?.name;

  // --- Battle stats (0x88-0xEB = 100 bytes) ---
  const battleStats = raw.slice(136, 236);
  cryptBlocks(battleStats, pid, 0, 100);

  const statusCondition = new DataView(battleStats.buffer, battleStats.byteOffset).getUint32(0, true);
  const level = battleStats[4];

  // HP Current: battleStats[6] (u16 LE), HP Max: battleStats[8] (u16 LE)
  const bsDv = new DataView(battleStats.buffer, battleStats.byteOffset);
  const hpCurrent = bsDv.getUint16(6, true);
  const hpMax = bsDv.getUint16(8, true);
  let currentHp: number | undefined;
  let maxHp: number | undefined;
  let stats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number } | undefined;
  if (hpMax > 0 && hpMax <= 999 && hpCurrent <= hpMax) {
    currentHp = hpCurrent;
    maxHp = hpMax;
    stats = {
      hp: hpMax,
      atk: bsDv.getUint16(10, true),
      def: bsDv.getUint16(12, true),
      spe: bsDv.getUint16(14, true),
      spa: bsDv.getUint16(16, true),
      spd: bsDv.getUint16(18, true)
    };
  }

  // EVs en Bloque A: body[0x10..0x15] (HP, ATK, DEF, SPE, SPA, SPD)
  const evs = {
    hp:  body[0x10],
    atk: body[0x11],
    def: body[0x12],
    spe: body[0x13],
    spa: body[0x14],
    spd: body[0x15],
  };

  // IVs en Bloque B: body[0x30] (u32 LE empaquetado en 5 bits por stat)
  const iv32 = bdv.getUint32(0x30, true);
  const ivs = {
    hp:  (iv32 >>>  0) & 0x1F,
    atk: (iv32 >>>  5) & 0x1F,
    def: (iv32 >>> 10) & 0x1F,
    spe: (iv32 >>> 15) & 0x1F,
    spa: (iv32 >>> 20) & 0x1F,
    spd: (iv32 >>> 25) & 0x1F,
  };

  const abilityId = body[0x0D];
  const ability = ABILITY_BY_ID[abilityId];

  // --- Bloque B: Movimientos (0x20 a 0x27) ---
  const moves: number[] = [];
  const m1 = bdv.getUint16(0x20, true);
  const m2 = bdv.getUint16(0x22, true);
  const m3 = bdv.getUint16(0x24, true);
  const m4 = bdv.getUint16(0x26, true);
  if (m1) moves.push(m1);
  if (m2) moves.push(m2);
  if (m3) moves.push(m3);
  if (m4) moves.push(m4);



  return {
    species,
    form: (body[0x38] >> 3) & 0x1F,
    nickname,
    shiny,
    pokeballId,
    heldItemId,
    level: (level >= 0 && level <= 100) ? level : undefined,
    nature,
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
