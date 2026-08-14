// Permutaciones lexicográficas de 4 bloques (Gen 3: G/A/E/M).
import { TABLE_INT, TABLE_KOR } from './charmaps';

export const PERMS = [
  [0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3], [0, 3, 1, 2],
  [0, 2, 3, 1], [0, 3, 2, 1], [1, 0, 2, 3], [1, 0, 3, 2],
  [2, 0, 1, 3], [3, 0, 1, 2], [2, 0, 3, 1], [3, 0, 2, 1],
  [1, 2, 0, 3], [1, 3, 0, 2], [2, 1, 0, 3], [3, 1, 0, 2],
  [2, 3, 0, 1], [3, 2, 0, 1], [1, 2, 3, 0], [1, 3, 2, 0],
  [2, 1, 3, 0], [3, 1, 2, 0], [2, 3, 1, 0], [3, 2, 1, 0],
];

export function sum16(buf: Uint8Array, start: number, length: number): number {
  let s = 0;
  for (let i = 0; i < length; i += 2) s = (s + (buf[start + i] | (buf[start + i + 1] << 8))) & 0xffff;
  return s;
}

export function readUtf16(buf: Uint8Array, start: number, maxChars: number): string {
  let out = '';
  for (let i = 0; i < maxChars; i++) {
    const c = buf[start + i * 2] | (buf[start + i * 2 + 1] << 8);
    if (c === 0 || c === 0xffff) break;
    out += String.fromCharCode(c);
  }
  return out.trim();
}

// Desencriptado por PRNG lineal usado en Gen 4+.
export function cryptBlocks(data: Uint8Array, seedInit: number, start: number, length: number) {
  let seed = seedInit >>> 0;
  for (let i = 0; i < length; i += 2) {
    seed = (Math.imul(seed, 0x41c64e6d) + 0x00006073) >>> 0;
    const key = (seed >>> 16) & 0xffff;
    data[start + i] ^= key & 0xff;
    data[start + i + 1] ^= (key >> 8) & 0xff;
  }
}

export function unshuffle(data: Uint8Array, start: number, blockSize: number, order: number[]): Uint8Array {
  const out = new Uint8Array(blockSize * 4);
  // order[i] = bloque original que quedó en la posición i
  for (let i = 0; i < 4; i++) {
    out.set(data.subarray(start + i * blockSize, start + (i + 1) * blockSize), order[i] * blockSize);
  }
  return out;
}

export function readGen4Text(buf: Uint8Array, start: number, maxChars: number): string {
  let out = '';
  for (let i = 0; i < maxChars; i++) {
    const c = buf[start + i * 2] | (buf[start + i * 2 + 1] << 8);
    if (c === 0xffff || c === 0) break; // Terminadores

    if (c < TABLE_INT.length) {
      const char = TABLE_INT[c];
      if (char !== '\uFFFF') out += char;
    } else {
      const korIndex = c - 0x400; // TableKORStart = 0x400
      if (korIndex >= 0 && korIndex < TABLE_KOR.length) {
        const char = TABLE_KOR[korIndex];
        if (char !== '\uFFFF') out += char;
      } else {
        // Fallback for unknown character
        out += ' ';
      }
    }
  }
  return out.trim();
}
