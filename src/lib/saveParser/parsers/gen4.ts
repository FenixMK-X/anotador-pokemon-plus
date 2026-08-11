import { PERMS, sum16, cryptBlocks, unshuffle, readUtf16 } from '../utils';

/**
 * Lógica compartida para decodificar Pokémon NDS (Gen 4 y Gen 5).
 *
 * Estructura PKM (236 bytes equipo):
 *   [0x00-0x03] PID (u32 LE, sin encriptar)
 *   [0x04-0x05] Sanity / reservado
 *   [0x06-0x07] Checksum (u16 LE, sin encriptar)
 *   [0x08-0x87] Bloques encriptados (128 bytes, semilla = checksum)
 *   [0x88-0xEB] Battle stats encriptados (100 bytes, semilla = PID)
 *
 * Tras desencriptar y des-mezclar los 128 bytes en orden A-B-C-D:
 *
 * Bloque A (body[0x00-0x1F]):
 *   0x00: Species (u16 LE)
 *   0x02: Held Item (u16 LE)
 *   0x04: OT ID / TID (u16 LE)
 *   0x06: Secret ID / SID (u16 LE)
 *   0x08: Experience (u32 LE)
 *
 * Bloque C (body[0x40-0x5F]):
 *   0x40: Nickname (UTF-16LE, hasta 11 caracteres)
 *
 * Bloque D (body[0x60-0x7F]):
 *   0x7A: Poké Ball estándar (u8)
 *   0x7D: Poké Ball HG/SS (u8) — Apricorn Balls
 *
 * Battle stats (tras desencriptar, relativo a 0x88):
 *   0x04: Level (u8)
 */
export function decodeNDS(raw: Uint8Array, maxSpecies: number) {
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

  // --- Bloque A: Species ---
  const species = bdv.getUint16(0x00, true);
  if (species < 1 || species > maxSpecies) return null;

  // --- Bloque A: TID y SID (para cálculo de shiny) ---
  const tid = bdv.getUint16(0x04, true);
  const sid = bdv.getUint16(0x06, true);
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 8;

  // --- Bloque C: Nickname ---
  const nickname = readUtf16(body, 0x40, 11);

  // --- Bloque D: Pokéball ---
  // Bloque D empieza en body[0x60]. 
  // Pokéball estándar: body[0x7A] (offset global 0x83 - 0x08 - 1 = relativo al body desencriptado)
  // HG/SS Pokéball:    body[0x7D] (offset global 0x86 - 0x08 - 1 = relativo al body desencriptado)
  const pokeballStandard = body[0x7A];
  const pokeballHGSS = body[0x7D];

  // Priorizar la ball de HGSS si tiene un valor válido (Apricorn balls: 17-24, Dream ball: 25)
  let pokeballId: number;
  if (pokeballHGSS > 0 && pokeballHGSS <= 25) {
    pokeballId = pokeballHGSS;
  } else if (pokeballStandard > 0 && pokeballStandard <= 25) {
    pokeballId = pokeballStandard;
  } else {
    pokeballId = 4; // Fallback a Poké Ball normal
  }

  // --- Desencriptar battle stats (0x88-0xEB = 100 bytes, semilla = PID) ---
  const battleStats = raw.slice(136, 236);
  cryptBlocks(battleStats, pid, 0, 100);

  // Level está en el byte 4 de los battle stats desencriptados.
  const level = battleStats[4];

  return {
    species,
    nickname,
    shiny,
    pokeballId,
    level: (level >= 1 && level <= 100) ? level : undefined,
  };
}

/**
 * Decodificador Gen 4: Diamond / Pearl / Platinum / HeartGold / SoulSilver.
 * Species máximo: 493 (Arceus).
 */
export function decodeGen4(raw: Uint8Array) {
  return decodeNDS(raw, 493);
}
