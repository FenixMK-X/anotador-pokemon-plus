import { decodeGen3 } from './parsers/gen3';
import { decodeGen4 } from './parsers/gen4';
import { decodeGen5 } from './parsers/gen5';
import { decodeGen6 } from './parsers/gen6';
import { decodeGen7 } from './parsers/gen7';
import { decodeGen8 } from './parsers/gen8';
import { decodeGen8a } from './parsers/gen8a';
import { PERMS, sum16, cryptBlocks, unshuffle, readUtf16 } from './utils';

export type SaveFormat = 'gen3' | 'gen4' | 'gen5' | 'gen6' | 'gen7' | 'gen8' | 'gen8a';

export interface ParsedMon {
  slot: number;
  species: number;
  form?: number;
  nickname: string;
  level: number;
  shiny: boolean;
  format: SaveFormat;
  pokeballId?: number;
  nature?: string;
  gender?: 'M' | 'F' | 'N';
  currentHp?: number;
  maxHp?: number;
  evs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ivs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  stats?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ability?: string;
}

export interface ParsedSave {
  format: SaveFormat;
  formatLabel: string;
  team: ParsedMon[];
}

const FORMAT_LABEL: Record<SaveFormat, string> = {
  gen3: 'Gen 3 (GBA)',
  gen4: 'Gen 4 (NDS)',
  gen5: 'Gen 5 (NDS)',
  gen6: 'Gen 6 (3DS)',
  gen7: 'Gen 7 (3DS)',
  gen8: 'Gen 8 (SwSh/BDSP)',
  gen8a: 'Gen 8 (LA)',
};

// ---------------------------------------------------------------------------
// Decodificadores por formato (devuelven null si el bloque no es un Pokémon)
// ---------------------------------------------------------------------------

interface FormatSpec {
  format: SaveFormat;
  boxSize: number;
  partySize: number;
  /** Offset del nivel en los datos brutos. -1 si el nivel está encriptado y viene del decoder. */
  levelOffset: number;
  maxSpecies: number;
  decode: (view: Uint8Array, force?: boolean) => { species: number; nickname: string; shiny: boolean; pokeballId?: number; level?: number; nature?: string; gender?: 'M' | 'F' | 'N'; currentHp?: number; maxHp?: number; evs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number }; ivs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number }; stats?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number }; ability?: string } | null;
}



const SPECS: FormatSpec[] = [
  { format: 'gen4',  boxSize: 136, partySize: 236, levelOffset: -1,   maxSpecies: 493, decode: decodeGen4 },
  { format: 'gen5',  boxSize: 136, partySize: 220, levelOffset: -1,   maxSpecies: 649, decode: decodeGen5 },
  { format: 'gen6',  boxSize: 232, partySize: 260, levelOffset: -1, maxSpecies: 721, decode: decodeGen6 },
  { format: 'gen3',  boxSize: 80,  partySize: 100, levelOffset: 84,   maxSpecies: 386, decode: decodeGen3 },
  { format: 'gen7',  boxSize: 232, partySize: 260, levelOffset: -1, maxSpecies: 807, decode: decodeGen7 },
  { format: 'gen8',  boxSize: 328, partySize: 344, levelOffset: -1, maxSpecies: 898, decode: decodeGen8 },
  { format: 'gen8a', boxSize: 360, partySize: 376, levelOffset: -1, maxSpecies: 905, decode: decodeGen8a },
];

// ---------------------------------------------------------------------------
// Escaneo del archivo
// ---------------------------------------------------------------------------

interface Candidate {
  offset: number;
  spec: FormatSpec;
  species: number;
  form?: number;
  nickname: string;
  shiny: boolean;
  level: number;
  pokeballId?: number;
  heldItemId?: number;
  nature?: string;
  gender?: 'M' | 'F' | 'N';
  currentHp?: number;
  maxHp?: number;
  evs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ivs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  stats?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ability?: string;
  moves?: number[];
}

export function parseSaveFile(buffer: ArrayBuffer): ParsedSave | null {
  const bytes = new Uint8Array(buffer);
  const byFormat = new Map<SaveFormat, Candidate[]>();

  // Helper de PRNG para SCBlock (SwishCrypto)
  function popCount32(n: number): number {
    n = n - ((n >>> 1) & 0x55555555);
    n = (n & 0x33333333) + ((n >>> 2) & 0x33333333);
    return Math.imul((n + (n >>> 4)) & 0x0F0F0F0F, 0x01010101) >>> 24;
  }

  class SCXorShift32 {
    private counter = 0;
    private state: number;

    constructor(seed: number) {
      this.state = seed >>> 0;
      const pop = popCount32(this.state);
      for (let i = 0; i < pop; i++) {
        this.advance();
      }
    }

    private advance() {
      let s = this.state;
      s = (s ^ (s << 2)) >>> 0;
      s = (s ^ (s >>> 15)) >>> 0;
      s = (s ^ (s << 13)) >>> 0;
      this.state = s;
    }

    public next(): number {
      const c = this.counter;
      const result = (this.state >>> (c << 3)) & 0xFF;
      if (c === 3) {
        this.advance();
        this.counter = 0;
      } else {
        this.counter++;
      }
      return result;
    }

    public next32(): number {
      return (this.next() | (this.next() << 8) | (this.next() << 16) | (this.next() << 24)) >>> 0;
    }
  }

  function decryptSCBlock(data: Uint8Array, keySearch: number) {
    const k0 = keySearch & 0xFF;
    const k1 = (keySearch >>> 8) & 0xFF;
    const k2 = (keySearch >>> 16) & 0xFF;
    const k3 = (keySearch >>> 24) & 0xFF;

    for (let i = 0; i <= data.length - 9; i++) {
      if (data[i] === k0 && data[i+1] === k1 && data[i+2] === k2 && data[i+3] === k3) {
        const xk = new SCXorShift32(keySearch);
        const type = data[i + 4] ^ xk.next();
        if (type !== 4) continue; // 4 = Object (SCTypeCode.Object)
        const numBytes = ((data[i+5] | (data[i+6]<<8) | (data[i+7]<<16) | (data[i+8]<<24)) >>> 0) ^ xk.next32();
        
        // Sanity check de longitud para evitar desencriptar basura si hay colisión de Key
        if (numBytes > 0 && numBytes < 2000000 && i + 9 + numBytes <= data.length) {
          let off = i + 9;
          for (let j = 0; j < numBytes; j++) {
            data[off + j] ^= xk.next();
          }
        }
      }
    }
  }



  // Llave estática global para desofuscar partidas de Espada/Escudo (Gen 8)
  const SWSH_XORPAD = new Uint8Array([
    0xA0, 0x92, 0xD1, 0x06, 0x07, 0xDB, 0x32, 0xA1, 0xAE, 0x01, 0xF5, 0xC5, 0x1E, 0x84, 0x4F, 0xE3,
    0x53, 0xCA, 0x37, 0xF4, 0xA7, 0xB0, 0x4D, 0xA0, 0x18, 0xB7, 0xC2, 0x97, 0xDA, 0x5F, 0x53, 0x2B,
    0x75, 0xFA, 0x48, 0x16, 0xF8, 0xD4, 0x8A, 0x6F, 0x61, 0x05, 0xF4, 0xE2, 0xFD, 0x04, 0xB5, 0xA3,
    0x0F, 0xFC, 0x44, 0x92, 0xCB, 0x32, 0xE6, 0x1B, 0xB9, 0xB1, 0x2E, 0x01, 0xB0, 0x56, 0x53, 0x36,
    0xD2, 0xD1, 0x50, 0x3D, 0xDE, 0x5B, 0x2E, 0x0E, 0x52, 0xFD, 0xDF, 0x2F, 0x7B, 0xCA, 0x63, 0x50,
    0xA4, 0x67, 0x5D, 0x23, 0x17, 0xC0, 0x52, 0xE1, 0xA6, 0x30, 0x7C, 0x2B, 0xB6, 0x70, 0x36, 0x5B,
    0x2A, 0x27, 0x69, 0x33, 0xF5, 0x63, 0x7B, 0x36, 0x3F, 0x26, 0x9B, 0xA3, 0xED, 0x7A, 0x53, 0x00,
    0xA4, 0x48, 0xB3, 0x50, 0x9E, 0x14, 0xA0, 0x52, 0xDE, 0x7E, 0x10, 0x2B, 0x1B, 0x77, 0x6E, 0
  ]);

  let gen8Bytes: Uint8Array | null = null;
  // Solo aplicamos XORPAD a archivos del tamaño de Espada/Escudo (Main).
  if (bytes.length > 1000000 && bytes.length < 3000000) {
    gen8Bytes = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      gen8Bytes[i] = bytes[i] ^ SWSH_XORPAD[i % 127];
    }
    decryptSCBlock(gen8Bytes, 0x2985FE5D); // KParty
    decryptSCBlock(gen8Bytes, 0x0D66012C); // KBox
  }

  for (const spec of SPECS) {
    const found: Candidate[] = [];
    
    // IMPORTANTE: Los lectores de Gen 3, 4, 5, 6 y 7 usan "bytes" crudos e inalterados.
    // Solo si el escáner actual es el de Gen 8, usamos la versión desofuscada ("gen8Bytes").
    const sourceBytes = (spec.format.startsWith('gen8') && gen8Bytes) ? gen8Bytes : bytes;
    
    // Gen 8 SCBlock payload starts at offset + 9, so it breaks 4-byte alignment
    const step = spec.format.startsWith('gen8') ? 1 : 4;

    const limit = sourceBytes.length - spec.partySize;
    for (let off = 0; off <= limit; off += step) {
      // (Eliminado el descarte rápido por EC=0 para permitir Pokémon hackeados con EC nulo)

      // Pre-filtro de nivel: solo si el nivel se puede leer sin encriptar (levelOffset >= 0).
      if (spec.levelOffset >= 0) {
        const rawLevel = sourceBytes[off + spec.levelOffset];
        if (rawLevel < 0 || rawLevel > 100) continue;
      }

      // Pasar datos completos del equipo (partySize) al decodificador.
      const decoded = spec.decode(sourceBytes.subarray(off, off + spec.partySize));
      if (!decoded) continue;

      // Obtener nivel: del decodificador si está disponible, o del byte bruto.
      const level = decoded.level !== undefined
        ? decoded.level
        : (spec.levelOffset >= 0 ? sourceBytes[off + spec.levelOffset] : 0);
      
      // Eliminada la validación estricta if (level < 0 || level > 100) continue;
      // para evitar rechazar Pokémon legales que tengan datos de combate peculiares.

      found.push({ offset: off, spec, level, species: decoded.species, form: decoded.form, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, heldItemId: decoded.heldItemId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, stats: decoded.stats, ability: decoded.ability, moves: decoded.moves });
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

  // Lógica de Rescate (Fallback Expansion)
  // Si encontramos un equipo pero tiene menos de 6 integrantes, forzamos la lectura de los bloques adyacentes.
  if (best.run.length < 6 && !best.spec.format.startsWith('gen8')) {
    const spec = best.spec;
    // Intentar expandir hacia atrás
    while (best.run.length < 6) {
      const firstOffset = best.run[0].offset;
      const prevOffset = firstOffset - spec.partySize;
      if (prevOffset >= 0) {
        const sourceBytes = (spec.format.startsWith('gen8') && gen8Bytes) ? gen8Bytes : bytes;
        const decoded = spec.decode(sourceBytes.subarray(prevOffset, prevOffset + spec.partySize), true);
        if (decoded) {
          best.run.unshift({ offset: prevOffset, spec, level: decoded.level || 0, species: decoded.species, form: decoded.form, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, heldItemId: decoded.heldItemId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, ability: decoded.ability, moves: decoded.moves });
          continue;
        }
      }
      break;
    }
    // Intentar expandir hacia adelante
    while (best.run.length < 6) {
      const lastOffset = best.run[best.run.length - 1].offset;
      const nextOffset = lastOffset + spec.partySize;
      if (nextOffset <= bytes.length - spec.partySize) {
        const sourceBytes = (spec.format.startsWith('gen8') && gen8Bytes) ? gen8Bytes : bytes;
        const decoded = spec.decode(sourceBytes.subarray(nextOffset, nextOffset + spec.partySize), true);
        if (decoded) {
          best.run.push({ offset: nextOffset, spec, level: decoded.level || 0, species: decoded.species, form: decoded.form, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, heldItemId: decoded.heldItemId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, ability: decoded.ability, moves: decoded.moves });
          continue;
        }
      }
      break;
    }
  }

  return {
    format: best.spec.format,
    formatLabel: FORMAT_LABEL[best.spec.format],
    team: best.run.map((c, idx) => ({
      slot: idx + 1,
      species: c.species,
      form: c.form,
      nickname: c.nickname,
      level: c.level,
      shiny: c.shiny,
      format: best!.spec.format,
n = n - ((n >>> 1) & 0x55555555);
    n = (n & 0x33333333) + ((n >>> 2) & 0x33333333);
    return Math.imul((n + (n >>> 4)) & 0x0F0F0F0F, 0x01010101) >>> 24;
  }

  class SCXorShift32 {
    private counter = 0;
    private state: number;

    constructor(seed: number) {
      this.state = seed >>> 0;
      const pop = popCount32(this.state);
      for (let i = 0; i < pop; i++) {
        this.advance();
      }
    }

    private advance() {
      let s = this.state;
      s = (s ^ (s << 2)) >>> 0;
      s = (s ^ (s >>> 15)) >>> 0;
      s = (s ^ (s << 13)) >>> 0;
      this.state = s;
    }

    public next(): number {
      const c = this.counter;
      const result = (this.state >>> (c << 3)) & 0xFF;
      if (c === 3) {
        this.advance();
        this.counter = 0;
      } else {
        this.counter++;
      }
      return result;
    }

    public next32(): number {
      return (this.next() | (this.next() << 8) | (this.next() << 16) | (this.next() << 24)) >>> 0;
    }
  }

  function decryptSCBlock(data: Uint8Array, keySearch: number) {
    const k0 = keySearch & 0xFF;
    const k1 = (keySearch >>> 8) & 0xFF;
    const k2 = (keySearch >>> 16) & 0xFF;
    const k3 = (keySearch >>> 24) & 0xFF;

    for (let i = 0; i <= data.length - 9; i++) {
      if (data[i] === k0 && data[i+1] === k1 && data[i+2] === k2 && data[i+3] === k3) {
        const xk = new SCXorShift32(keySearch);
        const type = data[i + 4] ^ xk.next();
        if (type !== 4) continue; // 4 = Object (SCTypeCode.Object)
        const numBytes = ((data[i+5] | (data[i+6]<<8) | (data[i+7]<<16) | (data[i+8]<<24)) >>> 0) ^ xk.next32();
        
        // Sanity check de longitud para evitar desencriptar basura si hay colisión de Key
        if (numBytes > 0 && numBytes < 2000000 && i + 9 + numBytes <= data.length) {
          let off = i + 9;
          for (let j = 0; j < numBytes; j++) {
            data[off + j] ^= xk.next();
          }
        }
      }
    }
  }



  // Llave estática global para desofuscar partidas de Espada/Escudo (Gen 8)
  const SWSH_XORPAD = new Uint8Array([
    0xA0, 0x92, 0xD1, 0x06, 0x07, 0xDB, 0x32, 0xA1, 0xAE, 0x01, 0xF5, 0xC5, 0x1E, 0x84, 0x4F, 0xE3,
    0x53, 0xCA, 0x37, 0xF4, 0xA7, 0xB0, 0x4D, 0xA0, 0x18, 0xB7, 0xC2, 0x97, 0xDA, 0x5F, 0x53, 0x2B,
    0x75, 0xFA, 0x48, 0x16, 0xF8, 0xD4, 0x8A, 0x6F, 0x61, 0x05, 0xF4, 0xE2, 0xFD, 0x04, 0xB5, 0xA3,
    0x0F, 0xFC, 0x44, 0x92, 0xCB, 0x32, 0xE6, 0x1B, 0xB9, 0xB1, 0x2E, 0x01, 0xB0, 0x56, 0x53, 0x36,
    0xD2, 0xD1, 0x50, 0x3D, 0xDE, 0x5B, 0x2E, 0x0E, 0x52, 0xFD, 0xDF, 0x2F, 0x7B, 0xCA, 0x63, 0x50,
    0xA4, 0x67, 0x5D, 0x23, 0x17, 0xC0, 0x52, 0xE1, 0xA6, 0x30, 0x7C, 0x2B, 0xB6, 0x70, 0x36, 0x5B,
    0x2A, 0x27, 0x69, 0x33, 0xF5, 0x63, 0x7B, 0x36, 0x3F, 0x26, 0x9B, 0xA3, 0xED, 0x7A, 0x53, 0x00,
    0xA4, 0x48, 0xB3, 0x50, 0x9E, 0x14, 0xA0, 0x52, 0xDE, 0x7E, 0x10, 0x2B, 0x1B, 0x77, 0x6E, 0
  ]);

  let gen8Bytes: Uint8Array | null = null;
  // Solo aplicamos XORPAD a archivos del tamaño de Espada/Escudo (Main).
  if (bytes.length > 1000000 && bytes.length < 3000000) {
    gen8Bytes = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      gen8Bytes[i] = bytes[i] ^ SWSH_XORPAD[i % 127];
    }
    decryptSCBlock(gen8Bytes, 0x2985FE5D); // KParty
    decryptSCBlock(gen8Bytes, 0x0D66012C); // KBox
  }

  for (const spec of SPECS) {
    const found: Candidate[] = [];
    
    // IMPORTANTE: Los lectores de Gen 3, 4, 5, 6 y 7 usan "bytes" crudos e inalterados.
    // Solo si el escáner actual es el de Gen 8, usamos la versión desofuscada ("gen8Bytes").
    const sourceBytes = (spec.format.startsWith('gen8') && gen8Bytes) ? gen8Bytes : bytes;
    
    // Gen 8 SCBlock payload starts at offset + 9, so it breaks 4-byte alignment
    const step = spec.format.startsWith('gen8') ? 1 : 4;

    const limit = sourceBytes.length - spec.partySize;
    for (let off = 0; off <= limit; off += step) {
      // (Eliminado el descarte rápido por EC=0 para permitir Pokémon hackeados con EC nulo)

      // Pre-filtro de nivel: solo si el nivel se puede leer sin encriptar (levelOffset >= 0).
      if (spec.levelOffset >= 0) {
        const rawLevel = sourceBytes[off + spec.levelOffset];
        if (rawLevel < 0 || rawLevel > 100) continue;
      }

      // Pasar datos completos del equipo (partySize) al decodificador.
      const decoded = spec.decode(sourceBytes.subarray(off, off + spec.partySize));
      if (!decoded) continue;

      // Obtener nivel: del decodificador si está disponible, o del byte bruto.
      const level = decoded.level !== undefined
        ? decoded.level
        : (spec.levelOffset >= 0 ? sourceBytes[off + spec.levelOffset] : 0);
      
      // Eliminada la validación estricta if (level < 0 || level > 100) continue;
      // para evitar rechazar Pokémon legales que tengan datos de combate peculiares.

      found.push({ offset: off, spec, level, species: decoded.species, form: decoded.form, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, heldItemId: decoded.heldItemId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, stats: decoded.stats, ability: decoded.ability, moves: decoded.moves });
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

  // Lógica de Rescate (Fallback Expansion)
  // Si encontramos un equipo pero tiene menos de 6 integrantes, forzamos la lectura de los bloques adyacentes.
  if (best.run.length < 6 && !best.spec.format.startsWith('gen8')) {
    const spec = best.spec;
    // Intentar expandir hacia atrás
    while (best.run.length < 6) {
      const firstOffset = best.run[0].offset;
      const prevOffset = firstOffset - spec.partySize;
      if (prevOffset >= 0) {
        const sourceBytes = (spec.format.startsWith('gen8') && gen8Bytes) ? gen8Bytes : bytes;
        const decoded = spec.decode(sourceBytes.subarray(prevOffset, prevOffset + spec.partySize), true);
        if (decoded) {
          best.run.unshift({ offset: prevOffset, spec, level: decoded.level || 0, species: decoded.species, form: decoded.form, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, heldItemId: decoded.heldItemId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, stats: decoded.stats, ability: decoded.ability, moves: decoded.moves });
          continue;
        }
      }
      break;
    }
    // Intentar expandir hacia adelante
    while (best.run.length < 6) {
      const lastOffset = best.run[best.run.length - 1].offset;
      const nextOffset = lastOffset + spec.partySize;
      if (nextOffset <= bytes.length - spec.partySize) {
        const sourceBytes = (spec.format.startsWith('gen8') && gen8Bytes) ? gen8Bytes : bytes;
        const decoded = spec.decode(sourceBytes.subarray(nextOffset, nextOffset + spec.partySize), true);
        if (decoded) {
          best.run.push({ offset: nextOffset, spec, level: decoded.level || 0, species: decoded.species, form: decoded.form, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, heldItemId: decoded.heldItemId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, stats: decoded.stats, ability: decoded.ability, moves: decoded.moves });
          continue;
        }
      }
      break;
    }
  }

  return {
    format: best.spec.format,
    formatLabel: FORMAT_LABEL[best.spec.format],
    team: best.run.map((c, idx) => ({
      slot: idx + 1,
      species: c.species,
      form: c.form,
      nickname: c.nickname,
      level: c.level,
      shiny: c.shiny,
      format: best!.spec.format,
      pokeballId: c.pokeballId,
      heldItemId: c.heldItemId,
      nature: c.nature,
      gender: c.gender,
      currentHp: c.currentHp,
      maxHp: c.maxHp,
      evs: c.evs,
      ivs: c.ivs,
      stats: c.stats,
      ability: c.ability,
      moves: c.moves,
    })),
  };
}
