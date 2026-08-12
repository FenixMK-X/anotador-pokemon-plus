import { PokemonData } from '../index';
import { readUtf16, sum16, cryptBlocks, PERMS, unshuffle } from '../utils';

export function decodeGen8(raw: Uint8Array, force = false): PokemonData | null {
  const blockSize = 80;
  const len = blockSize * 4; // 320 bytes del cuerpo principal
  
  // En Gen 8 un Pokémon en el equipo mide 344 bytes (8 + 320 + 16 de party stats)
  if (raw.length < 8 + len) return null;

  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const ec = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);

  if (force) {
    let isZero = true;
    for (let i = 0; i < raw.length; i++) {
      if (raw[i] !== 0) { isZero = false; break; }
    }
    if (isZero) return null;
  }

  // Descartar si EC es nulo, a menos que se fuerce su lectura (modo rescate)
  if (!force && (ec === 0 || ec === 0xffffffff)) return null;

  // Desencriptar el cuerpo principal
  const enc = raw.slice(8, 8 + len);
  cryptBlocks(enc, ec, 0, len);
  if (!force && sum16(enc, 0, len) !== checksum) return null;

  // Desencriptar los Party Stats (si existen, son 16 bytes adicionales)
  let level = 0;
  let maxHp = 0;
  if (raw.length >= 8 + len + 16) {
    const partyStats = raw.slice(8 + len, 8 + len + 16);
    cryptBlocks(partyStats, ec, 0, 16); // ¡No se deshace la permutación (unshuffle) de los Party Stats!
    const pdv = new DataView(partyStats.buffer);
    level = pdv.getUint8(0x00);      // Stat_Level (0x148 en archivo)
    maxHp = pdv.getUint16(0x02, true); // Stat_HPMax (0x14A en archivo)
  }

  // Deshacer permutación del cuerpo principal
  const order = PERMS[((ec & 0x3E000) >>> 0xD) % 24];
  const body = unshuffle(enc, 0, blockSize, order);
  const bdv = new DataView(body.buffer);

  // --- Bloque A (0x00 a 0x4F en body) ---
  const species = bdv.getUint16(0x00, true);
  if (species < 1 || species > 898) return null;

  const tid = bdv.getUint16(0x04, true);
  const sid = bdv.getUint16(0x06, true);
  const abilityId = bdv.getUint16(0x0C, true);
  const pid = bdv.getUint32(0x14, true);
  const nature = bdv.getUint8(0x18);
  const genderByte = bdv.getUint8(0x1A);
  const gender = ((genderByte >> 1) & 0x3) === 0 ? 'M' : ((genderByte >> 1) & 0x3) === 1 ? 'F' : 'N';
  
  const evHp = bdv.getUint8(0x1E);
  const evAtk = bdv.getUint8(0x1F);
  const evDef = bdv.getUint8(0x20);
  const evSpe = bdv.getUint8(0x21);
  const evSpa = bdv.getUint8(0x22);
  const evSpd = bdv.getUint8(0x23);

  // --- Bloque B (0x50 a 0x9F en body) ---
  const nickname = readUtf16(body, 0x50, 12);
  
  const currentHp = bdv.getUint16(0x82, true); // (0x8A en archivo -> 0x82 en body)
  const iv32 = bdv.getUint32(0x84, true);
  
  const ivHp = iv32 & 0x1F;
  const ivAtk = (iv32 >>> 5) & 0x1F;
  const ivDef = (iv32 >>> 10) & 0x1F;
  const ivSpe = (iv32 >>> 15) & 0x1F;
  const ivSpa = (iv32 >>> 20) & 0x1F;
  const ivSpd = (iv32 >>> 25) & 0x1F;
  
  // --- Bloque D (0xF0 a 0x13F en body) ---
  const pokeballId = bdv.getUint8(0x11C); // (0x124 en archivo -> 0x11C en body)

  const shiny = ((tid ^ sid ^ (pid & 0xFFFF) ^ (pid >>> 16)) & 0xFFFF) < 16;

  // Si level es 0 (porque no se enviaron Party Stats o porque están corruptos), intentar derivarlo de otra parte si fuera posible, pero confiamos en el partyStats.
  
  return {
    species,
    nickname,
    shiny,
    level,
    pokeballId,
    nature: nature.toString(), // Simplificado temporalmente, habría que usar tabla de naturalezas
    gender,
    currentHp,
    maxHp,
    evs: { hp: evHp, atk: evAtk, def: evDef, spa: evSpa, spd: evSpd, spe: evSpe },
    ivs: { hp: ivHp, atk: ivAtk, def: ivDef, spa: ivSpa, spd: ivSpd, spe: ivSpe },
    // ability: abilityId.toString()
  };
}

export function decodeGen8LA(raw: Uint8Array, force: boolean = false) {
  // PA8: size is 376 (344 stored + 32 extra). 
  // Stored is 360 bytes. (8 header + 4 * 88 blocks).
  const len = 352; 
  const blockSize = 88;
  
  if (raw.length < 8 + len) return null;

  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const ec = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);
  
  if (!force && (ec === 0 || ec === 0xffffffff)) return null;

  const enc = raw.slice(8, 8 + len);
  cryptBlocks(enc, ec, 0, len);
  if (!force && sum16(enc, 0, len) !== checksum) return null;

  // Party Stats in LA
  let level = 0;
  let pokeballId = 0;
  if (raw.length >= 360 + 16) {
    const partyStats = raw.slice(360, 360 + 16);
    cryptBlocks(partyStats, ec, 0, 16);
    const pdv = new DataView(partyStats.buffer);
    level = pdv.getUint8(0x08); // 0x168 en archivo -> 360, 368 - 360 = 8
    pokeballId = pdv.getUint8(0x10); // 0x170 en archivo -> 368, 368 - 360 = 8? Wait, 368 - 360 = 8. Level is at 360 -> 0.
  }
  
  // Actually, wait, let's fix Party Stats offsets properly:
  // Level: 0x168 (360). Party Stats array starts at 360. 360 - 360 = 0.
  // Ball: 0x170 (368). 368 - 360 = 8.
  if (raw.length >= 360 + 16) {
    const partyStats = raw.slice(360, 360 + 16);
    cryptBlocks(partyStats, ec, 0, 16);
    const pdv = new DataView(partyStats.buffer);
    level = pdv.getUint8(0x00);
    pokeballId = pdv.getUint8(0x08);
  }

  const order = PERMS[((ec & 0x3E000) >>> 0xD) % 24];
  const body = unshuffle(enc, 0, blockSize, order);
  const bdv = new DataView(body.buffer);

  const species = bdv.getUint16(0x00, true);
  if (species < 1 || species > 905) return null; // LA supports up to 905 (Enamorus)

  const tid = bdv.getUint16(0x04, true);
  const sid = bdv.getUint16(0x06, true);
  const pid = bdv.getUint32(0x14, true);
  const nature = bdv.getUint8(0x18);
  const genderByte = bdv.getUint8(0x1A);
  const gender = ((genderByte >> 1) & 0x3) === 0 ? 'M' : ((genderByte >> 1) & 0x3) === 1 ? 'F' : 'N';
  
  const evHp = bdv.getUint8(0x1E);
  const evAtk = bdv.getUint8(0x1F);
  const evDef = bdv.getUint8(0x20);
  const evSpe = bdv.getUint8(0x21);
  const evSpA = bdv.getUint8(0x22);
  const evSpD = bdv.getUint8(0x23);

  const nickname = readUtf16(body, 0x40, 12);
  
  const currentHp = bdv.getUint16(0x26, true);
  const maxHp = bdv.getUint16(0x28, true);
  const iv32 = bdv.getUint32(0x34, true);

  const ivHp = iv32 & 0x1F;
  const ivAtk = (iv32 >> 5) & 0x1F;
  const ivDef = (iv32 >> 10) & 0x1F;
  const ivSpe = (iv32 >> 15) & 0x1F;
  const ivSpa = (iv32 >> 20) & 0x1F;
  const ivSpd = (iv32 >> 25) & 0x1F;

  const shiny = ((tid ^ sid ^ (pid & 0xFFFF) ^ (pid >>> 16)) & 0xFFFF) < 16;

  return {
    species,
    nickname,
    shiny,
    level,
    pokeballId,
    nature: nature.toString(),
    gender,
    currentHp,
    maxHp,
    evs: { hp: evHp, atk: evAtk, def: evDef, spa: evSpA, spd: evSpD, spe: evSpe },
    ivs: { hp: ivHp, atk: ivAtk, def: ivDef, spa: ivSpa, spd: ivSpd, spe: ivSpe }
  };
}
