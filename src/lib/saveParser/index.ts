import { gen3IndexToNational } from './gen3Index';

export type SaveFormat = 'gen3' | 'gen45' | 'gen67' | 'gen8';

export interface ParsedMon {
  slot: number;
  species: number;
  nickname: string;
  level: number;
  shiny: boolean;
  format: SaveFormat;
}

export interface ParsedSave {
  format: SaveFormat;
  formatLabel: string;
  team: ParsedMon[];
}

const FORMAT_LABEL: Record<SaveFormat, string> = {
  gen3: 'Gen 3 (GBA)',
  gen45: 'Gen 4/5 (NDS)',
  gen67: 'Gen 6/7 (3DS)',
  gen8: 'Gen 8 (Switch)',
};

// ---------------------------------------------------------------------------
// Utilidades comunes
// ---------------------------------------------------------------------------

// Permutaciones lexicográficas de 4 bloques (Gen 3: G/A/E/M).
const PERMS: number[][] = (() => {
  const out: number[][] = [];
  const build = (rest: number[], acc: number[]) => {
    if (!rest.length) { out.push(acc); return; }
    rest.forEach((v, i) => build([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, v]));
  };
  build([0, 1, 2, 3], []);
  return out;
})();

function sum16(buf: Uint8Array, start: number, length: number): number {
  let s = 0;
  for (let i = 0; i < length; i += 2) s = (s + (buf[start + i] | (buf[start + i + 1] << 8))) & 0xffff;
  return s;
}

function readUtf16(buf: Uint8Array, start: number, maxChars: number): string {
  let out = '';
  for (let i = 0; i < maxChars; i++) {
    const c = buf[start + i * 2] | (buf[start + i * 2 + 1] << 8);
    if (c === 0 || c === 0xffff) break;
    out += String.fromCharCode(c);
  }
  return out.trim();
}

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

// Desencriptado por PRNG lineal usado en Gen 4+.
function cryptBlocks(data: Uint8Array, seedInit: number, start: number, length: number) {
  let seed = seedInit >>> 0;
  for (let i = 0; i < length; i += 2) {
    seed = (Math.imul(seed, 0x41c64e6d) + 0x00006073) >>> 0;
    const key = (seed >>> 16) & 0xffff;
    data[start + i] ^= key & 0xff;
    data[start + i + 1] ^= (key >> 8) & 0xff;
  }
}

function unshuffle(data: Uint8Array, start: number, blockSize: number, order: number[]): Uint8Array {
  const out = new Uint8Array(blockSize * 4);
  // order[i] = bloque original que quedó en la posición i
  for (let i = 0; i < 4; i++) {
    out.set(data.subarray(start + i * blockSize, start + (i + 1) * blockSize), order[i] * blockSize);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Decodificadores por formato (devuelven null si el bloque no es un Pokémon)
// ---------------------------------------------------------------------------

interface FormatSpec {
  format: SaveFormat;
  boxSize: number;
  partySize: number;
  levelOffset: number;
  maxSpecies: number;
  decode: (view: Uint8Array) => { species: number; nickname: string; shiny: boolean } | null;
}

function decodeGen3(raw: Uint8Array) {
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
  const species = gen3IndexToNational(internal);
  if (species < 1 || species > 386) return null;
  const tid = otid & 0xffff;
  const sid = otid >>> 16;
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 8;
  return { species, nickname: readGen3Text(raw, 8, 10), shiny };
}

function decodeGen45(raw: Uint8Array) {
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const pid = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);
  if (pid === 0 || checksum === 0 || pid === 0xffffffff) return null;
  const enc = raw.slice(8, 136);
  cryptBlocks(enc, checksum, 0, 128);
  if (sum16(enc, 0, 128) !== checksum) return null;
  const order = PERMS[((pid & 0x3e000) >>> 0xd) % 24];
  const body = unshuffle(enc, 0, 32, order);
  const bdv = new DataView(body.buffer);
  const species = bdv.getUint16(0, true);
  if (species < 1 || species > 649) return null;
  const tid = bdv.getUint16(4, true);
  const sid = bdv.getUint16(6, true);
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 8;
  return { species, nickname: readUtf16(body, 0x40, 11), shiny };
}

function decodeModern(raw: Uint8Array, blockSize: number, nickOffset: number, maxSpecies: number) {
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const ec = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);
  if (ec === 0 || checksum === 0 || ec === 0xffffffff) return null;
  const len = blockSize * 4;
  const enc = raw.slice(8, 8 + len);
  cryptBlocks(enc, checksum, 0, len);
  if (sum16(enc, 0, len) !== checksum) return null;
  const order = PERMS[((ec & 0x3e000) >>> 0xd) % 24];
  const body = unshuffle(enc, 0, blockSize, order);
  const bdv = new DataView(body.buffer);
  const species = bdv.getUint16(0, true);
  if (species < 1 || species > maxSpecies) return null;
  const pid = bdv.getUint32(0x10, true);
  const tid = bdv.getUint16(0x0c, true);
  const sid = bdv.getUint16(0x0e, true);
  const shiny = ((tid ^ sid ^ (pid & 0xffff) ^ (pid >>> 16)) & 0xffff) < 16;
  return { species, nickname: readUtf16(body, nickOffset - 8, 12), shiny };
}

const SPECS: FormatSpec[] = [
  { format: 'gen3', boxSize: 80, partySize: 100, levelOffset: 84, maxSpecies: 386, decode: decodeGen3 },
  { format: 'gen45', boxSize: 136, partySize: 236, levelOffset: 0x8c, maxSpecies: 649, decode: decodeGen45 },
  { format: 'gen67', boxSize: 232, partySize: 260, levelOffset: 0xec, maxSpecies: 807, decode: (v) => decodeModern(v, 56, 0x48, 807) },
  { format: 'gen8', boxSize: 328, partySize: 344, levelOffset: 0x148, maxSpecies: 898, decode: (v) => decodeModern(v, 80, 0x60, 898) },
];

// ---------------------------------------------------------------------------
// Escaneo del archivo
// ---------------------------------------------------------------------------

interface Candidate {
  offset: number;
  spec: FormatSpec;
  species: number;
  nickname: string;
  shiny: boolean;
  level: number;
}

export function parseSaveFile(buffer: ArrayBuffer): ParsedSave | null {
  const bytes = new Uint8Array(buffer);
  const byFormat = new Map<SaveFormat, Candidate[]>();

  for (const spec of SPECS) {
    const found: Candidate[] = [];
    const limit = bytes.length - spec.partySize;
    for (let off = 0; off <= limit; off += 4) {
      // Descarte rápido: encryption constant / PID y checksum nulos.
      if (bytes[off] === 0 && bytes[off + 1] === 0 && bytes[off + 2] === 0 && bytes[off + 3] === 0) continue;
      const level = bytes[off + spec.levelOffset];
      if (level < 1 || level > 100) continue;
      const decoded = spec.decode(bytes.subarray(off, off + spec.boxSize));
      if (!decoded) continue;
      found.push({ offset: off, spec, level, ...decoded });
    }
    if (found.length) byFormat.set(spec.format, found);
  }

  let best: { spec: FormatSpec; run: Candidate[] } | null = null;

  for (const [, list] of byFormat) {
    const spec = list[0].spec;
    let i = 0;
    while (i < list.length) {
      const run: Candidate[] = [list[i]];
      let j = i + 1;
      while (j < list.length && list[j].offset - run[run.length - 1].offset === spec.partySize) {
        run.push(list[j]);
        j++;
      }
      // El equipo tiene como máximo 6; runs más largos son cajas / datos sueltos.
      if (run.length <= 6 && (!best || run.length > best.run.length)) {
        best = { spec, run };
      }
      i = j;
    }
  }

  if (!best || best.run.length === 0) return null;

  return {
    format: best.spec.format,
    formatLabel: FORMAT_LABEL[best.spec.format],
    team: best.run.map((c, idx) => ({
      slot: idx + 1,
      species: c.species,
      nickname: c.nickname,
      level: c.level,
      shiny: c.shiny,
      format: best!.spec.format,
    })),
  };
}
