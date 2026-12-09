import { PERMS, sum16, unshuffle, cryptBlocks, readUtf16 } from '../utils';
import { NATURES } from '../natures';
import { pokedex } from '../../../data/pokedex';
import { ABILITY_BY_ID_EXPANDED } from '../abilitiesExpanded';

export interface DecodedGen7ExpandedMon {
  species: number;
  form: number;
  nickname: string;
  shiny: boolean;
  pokeballId: number;
  heldItemId: number;
  nature?: string;
  gender: 'M' | 'F' | 'N';
  level?: number;
  currentHp?: number;
  maxHp?: number;
  evs: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ivs: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  stats?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  baseStats?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ability?: string;
  abilityId: number;
  moves: number[];
}

/**
 * Lector dedicado para Pokémon Ultra Sun / Ultra Moon Expansion 1.42 (Gen 8 y Gen 9).
 *
 * Especificación binaria (verificada contra Aqua-0/PKHeX commit 72976a6f — Gen7Expansion.cs & PK7.cs):
 * - Tamaño de bloque PK7: 232 bytes (PC) / 260 bytes (equipo), misma encriptación EC y permutación PERMS que Gen 7.
 * - MaxSpeciesID: 1025 (Pecharunt).
 * - MaxMoveID: 920.
 * - MaxAbilityID: 316, usando bit 0x10 de Data[0x15] (body[0x0D]) como 9.º bit (0x100) del ID de habilidad.
 * - MaxItemID: 1023 (objetos custom en 505..520 y 960..1023).
 *
 * Regla de Oro N.º 1: Este archivo es independiente y NO modifica `gen7.ts` ni ningún otro lector base (Gen 3-8).
 */
export function decodeGen7Expanded(raw: Uint8Array, force = false): DecodedGen7ExpandedMon | null {
  const blockSize = 56;
  const len = blockSize * 4;
  if (raw.length < 8 + len) return null;

  const dv = new DataView(raw.buffer, raw.byteOffset);
  const ec = dv.getUint32(0, true); // Encryption Constant
  const checksum = dv.getUint16(6, true);

  if (force) {
    let isZero = true;
    for (let i = 0; i < raw.length; i++) {
      if (raw[i] !== 0) {
        isZero = false;
        break;
      }
    }
    if (isZero) return null;
  }

  if (!force && (ec === 0 || ec === 0xffffffff)) return null;

  const enc = raw.slice(8, 8 + len);
  cryptBlocks(enc, ec, 0, len);
  if (!force && sum16(enc, 0, len) !== checksum) return null;

  const order = PERMS[((ec & 0x3E000) >>> 0xD) % 24];
  const body = unshuffle(enc, 0, blockSize, order);
  const bdv = new DataView(body.buffer);

  // --- Bloque A (0x00 a 0x37) ---
  const species = bdv.getUint16(0x00, true);
  const heldItemId = bdv.getUint16(0x02, true);
  // USUM Expansion 1.42 soporta hasta #1025 (Pecharunt)
  if (species < 1 || species > 1025) return null;

  const tid = bdv.getUint16(0x04, true);
  const sid = bdv.getUint16(0x06, true);
  const pid = bdv.getUint32(0x10, true);

  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 16;

  // Habilidad extendida (9 bits):
  // Byte bajo en body[0x0C] (PK7 0x14), 9.º bit (0x100) en bit 0x10 de body[0x0D] (PK7 0x15)
  const abilityId = bdv.getUint8(0x0C) | ((bdv.getUint8(0x0D) & 0x10) << 4);
  if (abilityId > 316) return null;
  const ability = ABILITY_BY_ID_EXPANDED[abilityId];

  // EVs en Bloque A: 0x16 a 0x1B
  const evs = {
    hp: bdv.getUint8(0x16),
    atk: bdv.getUint8(0x17),
    def: bdv.getUint8(0x18),
    spe: bdv.getUint8(0x19),
    spa: bdv.getUint8(0x1A),
    spd: bdv.getUint8(0x1B),
  };

  // --- Bloque B ---
  const nickname = readUtf16(body, 0x38, 12);

  // Movimientos (hasta #920 en USUM Expansion 1.42)
  const moves: number[] = [];
  const rawMoves = [
    bdv.getUint16(0x52, true),
    bdv.getUint16(0x54, true),
    bdv.getUint16(0x56, true),
    bdv.getUint16(0x58, true),
  ];
  for (const m of rawMoves) {
    if (m > 920) return null;
    if (m > 0) moves.push(m);
  }

  // IVs
  const iv32 = bdv.getUint32(0x6C, true);
  const ivs = {
    hp: (iv32 >>> 0) & 0x1F,
    atk: (iv32 >>> 5) & 0x1F,
    def: (iv32 >>> 10) & 0x1F,
    spe: (iv32 >>> 15) & 0x1F,
    spa: (iv32 >>> 20) & 0x1F,
    spd: (iv32 >>> 25) & 0x1F,
  };

  const natureIndex = bdv.getUint8(0x14);
  const nature = NATURES[natureIndex]?.name;

  // Pokeball (Bloque D)
  const pokeballId = bdv.getUint8(0xD4);

  // Gender y Form
  let gender: 'M' | 'F' | 'N' = 'N';
  const formByte = bdv.getUint8(0x15);
  const genderBits = (formByte >> 1) & 3;
  if (genderBits === 0) gender = 'M';
  else if (genderBits === 1) gender = 'F';

  // --- Battle stats (Gen 7 Party, bytes 232..260) ---
  let currentHp: number | undefined;
  let maxHp: number | undefined;
  let level: number | undefined;
  let stats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number } | undefined;

  if (raw.length >= 260) {
    const battleStats = raw.slice(232, 260);
    cryptBlocks(battleStats, ec, 0, 28);
    const bsDv = new DataView(battleStats.buffer, battleStats.byteOffset);

    level = bsDv.getUint8(0x04);

    if (level > 0 && level <= 100) {
      const hpCurrent = bsDv.getUint16(0x08, true);
      const hpMax = bsDv.getUint16(0x0A, true);

      if (hpMax > 0 && hpMax <= 999 && hpCurrent <= hpMax) {
        currentHp = hpCurrent;
        maxHp = hpMax;
        stats = {
          hp: hpMax,
          atk: bsDv.getUint16(0x0C, true),
          def: bsDv.getUint16(0x0E, true),
          spe: bsDv.getUint16(0x10, true),
          spa: bsDv.getUint16(0x12, true),
          spd: bsDv.getUint16(0x14, true),
        };
      }
    }
  }

  const dexEntry = pokedex.find((p) => p.id === species);
  const baseStats = dexEntry ? dexEntry.stats : undefined;

  return {
    species,
    form: (body[0x15] >> 3) & 0x1F,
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
    abilityId,
    moves,
  };
}
