import { PERMS, sum16, cryptBlocks, unshuffle, readUtf16 } from '../utils';

/**
 * Decodificador de Pokémon para Generación 4 (Diamond/Pearl/Platinum/HGSS)
 * y Generación 5 (Black/White/B2W2).
 *
 * Estructura PKM (136 bytes caja / 236 bytes equipo):
 *   [0x00-0x03] Personality Value (PID)       — 4 bytes, little-endian
 *   [0x04-0x05] Reserved / padding
 *   [0x06-0x07] Checksum                      — 2 bytes, little-endian
 *   [0x08-0x87] Encrypted blocks (128 bytes = 4 × 32 bytes: A, B, C, D)
 *
 * Encriptación: PRNG lineal seeded con checksum → XOR sobre los 128 bytes.
 * Shuffling:    ((PID & 0x3E000) >>> 13) % 24 → índice en tabla de permutaciones.
 *
 * Tras desencriptar y des-mezclar:
 *   Bloque A (offset 0x00): species (u16@0x00), held item, exp, ability, markings, etc.
 *   Bloque B (offset 0x20): moves, PP, IVs, etc.
 *   Bloque C (offset 0x40): OT name (UTF-16, 8 chars), nickname empieza en body+0x40 global → pero nickname está en offset 0x48 dentro de bloque C.
 *   Bloque D (offset 0x60): Pokéball @ byte 0x03 relativo al bloque (offset global 0x83), HG/SS ball @ byte 0x06 (offset global 0x86).
 *
 * Nickname: UTF-16LE, hasta 11 caracteres, ubicado en body offset 0x40 (inicio bloque C).
 */

export function decodeGen45(raw: Uint8Array) {
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);

  // --- Encabezado (no encriptado) ---
  const pid = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);

  // Descarte rápido de bloques vacíos o corruptos.
  if (pid === 0 || checksum === 0 || pid === 0xffffffff) return null;

  // --- Desencriptar los 128 bytes de datos (0x08 a 0x87) ---
  const enc = raw.slice(8, 136);
  cryptBlocks(enc, checksum, 0, 128);

  // Validar checksum: la suma de los 128 bytes desencriptados debe igualar el checksum original.
  if (sum16(enc, 0, 128) !== checksum) return null;

  // --- Des-mezclar bloques (unshuffle) ---
  const shiftValue = ((pid & 0x3e000) >>> 0xd) % 24;
  const order = PERMS[shiftValue];
  const body = unshuffle(enc, 0, 32, order);
  const bdv = new DataView(body.buffer);

  // --- Bloque A: Species ---
  const species = bdv.getUint16(0, true); // Bloque A, offset 0x00
  if (species < 1 || species > 649) return null;

  // --- Shiny check ---
  // En Gen 4/5 el OT ID y Secret ID están en el bloque encriptado
  // pero TAMBIÉN los podemos leer del bloque A:
  //   Bloque A offset 0x04 = OT ID (u16), offset 0x06 = Secret ID (u16)
  // Nota: en el header desencriptado NO están (a diferencia de Gen 3).
  const tid = bdv.getUint16(0x0c, true); // Bloque A: TID está en offset 0x0C
  const sid = bdv.getUint16(0x0e, true); // Bloque A: SID está en offset 0x0E
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 8;

  // --- Nickname (Bloque C, offset 0x40 desde inicio de body) ---
  const nickname = readUtf16(body, 0x40, 11);

  // --- Pokéball (Bloque D) ---
  // El bloque D empieza en body offset 0x60 (3 * 32 = 96 = 0x60).
  // Pokéball estándar: byte 0x03 relativo al bloque D → body[0x63] → offset global 0x83.
  // HG/SS Pokéball:   byte 0x06 relativo al bloque D → body[0x66] → offset global 0x86.
  const standardBall = body[0x83 - 0x00]; // body es desde offset 0x00 de los bloques → offset global dentro de body = 0x83 - 0x00 = 0x83

  // Corrección: body ya tiene los 128 bytes (0x00 a 0x7F).
  // Bloque D empieza en body[0x60]. Pokeball = bloque D byte 3 = body[0x63].
  // HGSS ball = bloque D byte 6 = body[0x66].
  const pokeballStandard = body[0x63];
  const pokeballHGSS = body[0x66];

  // Si el byte HGSS tiene un valor válido (> 0), usarlo; si no, usar el estándar.
  // Los IDs de Apricorn balls en HGSS son: 
  //   17=Level, 18=Lure, 19=Moon, 20=Friend, 21=Love, 22=Heavy, 23=Fast, 24=Sport
  const pokeballId = (pokeballHGSS > 0 && pokeballHGSS <= 24) ? pokeballHGSS : pokeballStandard;

  return {
    species,
    nickname,
    shiny,
    pokeballId: pokeballId > 0 ? pokeballId : 4, // Fallback a Poké Ball normal (id 4)
  };
}
