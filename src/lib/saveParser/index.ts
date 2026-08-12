import { decodeGen3 } from './parsers/gen3';
import { decodeGen4 } from './parsers/gen4';
import { decodeGen5 } from './parsers/gen5';
import { decodeGen6 } from './parsers/gen6';
import { decodeGen7 } from './parsers/gen7';
import { PERMS, sum16, cryptBlocks, unshuffle, readUtf16 } from './utils';

export type SaveFormat = 'gen3' | 'gen4' | 'gen5' | 'gen6' | 'gen7' | 'gen8';

export interface ParsedMon {
  slot: number;
  species: number;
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
  gen8: 'Gen 8 (Switch)',
};

// ---------------------------------------------------------------------------
// Decodificadores por formato (devuelven null si el bloque no es un Pokémon)
// ---------------------------------------------------------------------------

export interface FormatSpec {
  format: SaveFormat;
  boxSize: number;
  partySize: number;
  levelOffset: number;
  maxSpecies: number;
  validFileSizes?: number[];
  decode: (view: Uint8Array) => { species: number; nickname: string; shiny: boolean; pokeballId?: number; level?: number; nature?: string; gender?: 'M' | 'F' | 'N'; currentHp?: number; maxHp?: number; evs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number }; ivs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number }; ability?: string } | null;
}

function decodeModern(raw: Uint8Array, blockSize: number, nickOffset: number, maxSpecies: number) {
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const ec = dv.getUint32(0, true);
  const checksum = dv.getUint16(6, true);
  if (ec === 0 || ec === 0xffffffff) return null;
  const len = blockSize * 4;
  const enc = raw.slice(8, 8 + len);
  cryptBlocks(enc, ec, 0, len);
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
  { format: 'gen5',  boxSize: 136, partySize: 220, levelOffset: -1,   maxSpecies: 649, decode: decodeGen5 },
  { format: 'gen4',  boxSize: 136, partySize: 236, levelOffset: -1,   maxSpecies: 493, decode: decodeGen4 },
  { format: 'gen7',  boxSize: 232, partySize: 260, levelOffset: -1, maxSpecies: 807, validFileSizes: [441856, 445440], decode: decodeGen7 },
  { format: 'gen6',  boxSize: 232, partySize: 260, levelOffset: -1, maxSpecies: 721, validFileSizes: [415232, 483328], decode: decodeGen6 },
  { format: 'gen3',  boxSize: 80,  partySize: 100, levelOffset: 84,   maxSpecies: 386, decode: decodeGen3 },
  { format: 'gen8',  boxSize: 328, partySize: 344, levelOffset: -1, maxSpecies: 898, decode: (v) => decodeModern(v, 80, 0x60, 898) },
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
  pokeballId?: number;
  nature?: string;
  gender?: 'M' | 'F' | 'N';
  currentHp?: number;
  maxHp?: number;
  evs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ivs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  ability?: string;
}

export function parseSaveFile(buffer: ArrayBuffer): ParsedSave | null {
  const bytes = new Uint8Array(buffer);
  const byFormat = new Map<SaveFormat, Candidate[]>();

  for (const spec of SPECS) {
    const found: Candidate[] = [];
    const limit = bytes.length - spec.partySize;
    for (let off = 0; off <= limit; off += 4) {
      // Descarte rápido: PID / encryption constant nulo.
      if (bytes[off] === 0 && bytes[off + 1] === 0 && bytes[off + 2] === 0 && bytes[off + 3] === 0) continue;

      // Pre-filtro de nivel: solo si el nivel se puede leer sin encriptar (levelOffset >= 0).
      if (spec.levelOffset >= 0) {
        const rawLevel = bytes[off + spec.levelOffset];
        if (rawLevel < 0 || rawLevel > 100) continue;
      }

      // Pasar datos completos del equipo (partySize) al decodificador.
      const decoded = spec.decode(bytes.subarray(off, off + spec.partySize));
      if (!decoded) continue;

      // Obtener nivel: del decodificador si está disponible, o del byte bruto.
      const level = decoded.level !== undefined
        ? decoded.level
        : (spec.levelOffset >= 0 ? bytes[off + spec.levelOffset] : 0);
      
      // Permitir nivel 0 para incluir huevos, de lo contrario un huevo rompe la secuencia del equipo.
      // Eliminamos la validación estricta de nivel > 100 porque puede dar falsos positivos con data encriptada corrupta
      // o bugs de lectura, es preferible mostrar el Pokémon con nivel incorrecto que no mostrar el equipo.
      
      found.push({ offset: off, spec, level, species: decoded.species, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, ability: decoded.ability });
    }
    if (found.length) byFormat.set(spec.format, found);
  }

  let best: { spec: FormatSpec; run: Candidate[] } | null = null;

  for (const [, list] of byFormat) {
    const spec = list[0].spec;
    let i = 0;
    while (i < list.length) {
      const run: Candidate[] = [list[i]];
      let currentOffset = list[i].offset;
      
      // Buscar los siguientes miembros del equipo, ignorando coincidencias de basura en medio
      for (let j = i + 1; j < list.length; j++) {
        if (list[j].offset === currentOffset + spec.partySize) {
          run.push(list[j]);
          currentOffset = list[j].offset;
        } else if (list[j].offset > currentOffset + spec.partySize) {
          // Si nos pasamos de la distancia esperada, dejamos de buscar para este equipo
          break;
        }
      }
      
      // El equipo tiene como máximo 6; runs más largos son cajas / datos sueltos.
      const isSizeMatch = spec.validFileSizes ? spec.validFileSizes.includes(bytes.length) : false;
      const score = run.length + (isSizeMatch ? 1000 : 0);
      const bestScore = best ? (best.run.length + (best.spec.validFileSizes?.includes(bytes.length) ? 1000 : 0)) : -1;

      if (run.length <= 6 && score > bestScore) {
        best = { spec, run };
      }
      i++;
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
      pokeballId: c.pokeballId,
      nature: c.nature,
      gender: c.gender,
      currentHp: c.currentHp,
      maxHp: c.maxHp,
      evs: c.evs,
      ivs: c.ivs,
      ability: c.ability,
    })),
  };
}
