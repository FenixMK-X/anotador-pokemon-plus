import { decodeGen3 } from './parsers/gen3';
import { decodeGen4 } from './parsers/gen4';
import { decodeGen5 } from './parsers/gen5';
import { decodeGen6 } from './parsers/gen6';
import { decodeGen7 } from './parsers/gen7';
import { decodeGen8 } from './parsers/gen8';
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

interface FormatSpec {
  format: SaveFormat;
  boxSize: number;
  partySize: number;
  /** Offset del nivel en los datos brutos. -1 si el nivel está encriptado y viene del decoder. */
  levelOffset: number;
  maxSpecies: number;
  decode: (view: Uint8Array, force?: boolean) => { species: number; nickname: string; shiny: boolean; pokeballId?: number; level?: number; nature?: string; gender?: 'M' | 'F' | 'N'; currentHp?: number; maxHp?: number; evs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number }; ivs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number }; ability?: string } | null;
}



const SPECS: FormatSpec[] = [
  { format: 'gen4',  boxSize: 136, partySize: 236, levelOffset: -1,   maxSpecies: 493, decode: decodeGen4 },
  { format: 'gen5',  boxSize: 136, partySize: 220, levelOffset: -1,   maxSpecies: 649, decode: decodeGen5 },
  { format: 'gen6',  boxSize: 232, partySize: 260, levelOffset: -1, maxSpecies: 721, decode: decodeGen6 },
  { format: 'gen3',  boxSize: 80,  partySize: 100, levelOffset: 84,   maxSpecies: 386, decode: decodeGen3 },
  { format: 'gen7',  boxSize: 232, partySize: 260, levelOffset: -1, maxSpecies: 807, decode: decodeGen7 },
  { format: 'gen8',  boxSize: 328, partySize: 344, levelOffset: -1, maxSpecies: 898, decode: decodeGen8 },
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

  // Generación 8 ahora lee los bytes crudos sin XOR (los archivos .main de Switch no están encriptados a nivel global)

  for (const spec of SPECS) {
    const found: Candidate[] = [];
    
    // Todas las generaciones (incluida Gen 8) usan los bytes crudos (el encriptado PK8 lo maneja gen8.ts)
    const sourceBytes = bytes;
    
    const limit = sourceBytes.length - spec.partySize;
    for (let off = 0; off <= limit; off += 4) {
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
  if (best.run.length < 6) {
    const spec = best.spec;
    // Intentar expandir hacia atrás
    while (best.run.length < 6) {
      const firstOffset = best.run[0].offset;
      const prevOffset = firstOffset - spec.partySize;
      if (prevOffset >= 0) {
        const sourceBytes = bytes;
        const decoded = spec.decode(sourceBytes.subarray(prevOffset, prevOffset + spec.partySize), true);
        if (decoded) {
          best.run.unshift({ offset: prevOffset, spec, level: decoded.level || 0, species: decoded.species, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, ability: decoded.ability });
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
        const sourceBytes = bytes;
        const decoded = spec.decode(sourceBytes.subarray(nextOffset, nextOffset + spec.partySize), true);
        if (decoded) {
          best.run.push({ offset: nextOffset, spec, level: decoded.level || 0, species: decoded.species, nickname: decoded.nickname, shiny: decoded.shiny, pokeballId: decoded.pokeballId, nature: decoded.nature, gender: decoded.gender, currentHp: decoded.currentHp, maxHp: decoded.maxHp, evs: decoded.evs, ivs: decoded.ivs, ability: decoded.ability });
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
