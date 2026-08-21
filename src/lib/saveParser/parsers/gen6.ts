import { PERMS, sum16, unshuffle, cryptBlocks } from '../utils';
import { NATURES } from '../natures';
import { pokedex } from '../../../data/pokedex';
import { ABILITY_BY_ID } from '../abilities';
import { PokemonData } from '../index';
import { readUtf16 } from '../utils';

export function decodeGen6(raw: Uint8Array): PokemonData | null {
  const blockSize = 56;
  const len = blockSize * 4;
  if (raw.length < 8 + len) return null;

  const dv = new DataView(raw.buffer, raw.byteOffset);
  const ec = dv.getUint32(0, true); // Encryption Constant
  const sanity = dv.getUint16(4, true);
  const checksum = dv.getUint16(6, true);

  if (ec === 0 || ec === 0xffffffff) return null;

  const enc = raw.slice(8, 8 + len);
  cryptBlocks(enc, ec, 0, len);
  if (sum16(enc, 0, len) !== checksum) return null;

  const order = PERMS[((ec & 0x3E000) >>> 0xD) % 24];
  const body = unshuffle(enc, 0, blockSize, order);
  const bdv = new DataView(body.buffer);

  // --- Bloque A ---
  const species = bdv.getUint16(0x00, true);
  if (species < 1 || species > 721) return null;

  const heldItemId = bdv.getUint16(0x02, true);
  const tid = bdv.getUint16(0x04, true);
  const sid = bdv.getUint16(0x06, true);
  const pid = bdv.getUint32(0x10, true);

  // Shiny
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 16;

  // Ability
  const abilityId = bdv.getUint8(0x0C);
  const abilityBit = bdv.getUint8(0x0D);
  const ability = ABILITY_BY_ID[abilityId];

  // EVs en Bloque A: 0x16 a 0x1B
  const evs = {
    hp:  bdv.getUint8(0x16),
    atk: bdv.getUint8(0x17),
    def: bdv.getUint8(0x18),
    spe: bdv.getUint8(0x19),
    spa: bdv.getUint8(0x1A),
    spd: bdv.getUint8(0x1B),
  };

  // --- Bloque B ---
  const nickname = readUtf16(body, 0x38, 12);
  if (!nickname || nickname.trim().length === 0) return null;

  // --- Bloque B ---
  // Movimientos (Block B offset 0x1A -> en body: 0x52)
  const moves: number[] = [];
  const m1 = bdv.getUint16(0x52, true);
  const m2 = bdv.getUint16(0x54, true);
  const m3 = bdv.getUint16(0x56, true);
  const m4 = bdv.getUint16(0x58, true);
  if (m1) moves.push(m1);
  if (m2) moves.push(m2);
  if (m3) moves.push(m3);
  if (m4) moves.push(m4);

  // IVs y Form
  const iv32 = bdv.getUint32(0x6C, true);
  const ivs = {
    hp:  (iv32 >>>  0) & 0x1F,
    atk: (iv32 >>>  5) & 0x1F,
    def: (iv32 >>> 10) & 0x1F,
    spe: (iv32 >>> 15) & 0x1F,
    spa: (iv32 >>> 20) & 0x1F,
    spd: (iv32 >>> 25) & 0x1F,
  };

  const natureIndex = bdv.getUint8(0x14);
  const nature = NATURES[natureIndex]?.name;
  const isEgg = ((iv32 >>> 30) & 1) === 1;

  // Pokeball (Bloque D)
  const pokeballId = bdv.getUint8(0xD4);

  // Gender
  let gender: 'M' | 'F' | 'N' = 'N';
  const formByte = bdv.getUint8(0x15);
  const genderBits = (formByte >> 1) & 3;
  if (genderBits === 0) gender = 'M';
  else if (genderBits === 1) gender = 'F';

  // --- Battle stats (Gen 6 Party, si raw es suficientemente largo) ---
  let currentHp: number | undefined;
  let maxHp: number | undefined;
  let level: number | undefined;
  let stats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number } | undefined;
  
  if (raw.length >= 260) {
    const battleStats = raw.slice(232, 260);
    cryptBlocks(battleStats, ec, 0, 28);
    
    const bsDv = new DataView(battleStats.buffer, battleStats.byteOffset);
    level = bsDv.getUint8(0x04); // 0xEC - 0xE8 = 4
    if (level <= 100) {
      const hpCurrent = bsDv.getUint16(0x08, true); // 0xF0 - 0xE8 = 8
      const hpMax = bsDv.getUint16(0x0A, true); // 0xF2 - 0xE8 = 10
      
      if (hpMax > 0 && hpMax <= 999 && hpCurrent <= hpMax) {
        currentHp = hpCurrent;
        maxHp = hpMax;
        stats = {
          hp: hpMax,
          atk: bsDv.getUint16(0x0C, true), // 0xF4 - 0xE8 = 12
          def: bsDv.getUint16(0x0E, true), // 0xF6 - 0xE8 = 14
          spe: bsDv.getUint16(0x10, true), // 0xF8 - 0xE8 = 16
          spa: bsDv.getUint16(0x12, true), // 0xFA - 0xE8 = 18
          spd: bsDv.getUint16(0x14, true), // 0xFC - 0xE8 = 20
        };
      }
    }
  }

  // Base Stats
  const dexEntry = pokedex.find(p => p.id === species);
  let baseStats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number } | undefined;
  if (dexEntry) {
    baseStats = dexEntry.stats;
  }

  return {
    species,
    form: (body[0x15] >> 3) & 0x1F,
    nickname,
    shiny,
    pokeballId,
    heldItemId,
    nature,
    gender,
    level: (level !== undefined && level >= 0 && level <= 100) ? level : undefined,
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
