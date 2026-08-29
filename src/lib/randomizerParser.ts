import { pokedex } from '@/data/pokedex';

const normalize = (name: string): string =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');

// Pre-construir mapa de normalización -> ID
const nameToIdMap = new Map<string, number>();
for (const p of pokedex) {
  nameToIdMap.set(normalize(p.name), p.id);
}
nameToIdMap.set('nidoranm', 32);
nameToIdMap.set('nidoranf', 29);

export function parseRandomizerLog(logText: string): number[] {
  if (!logText || typeof logText !== 'string') {
    throw new Error('El archivo de log está vacío o no es un texto válido.');
  }

  const lower = logText.toLowerCase();

  // Buscar cabecera de Wild Pokemon (UPR FVX o clásico)
  let start = lower.indexOf('( wild pokemon {wdpk} )');
  if (start === -1) {
    start = lower.indexOf('-- wild pokemon --');
  }
  if (start === -1) {
    start = lower.indexOf('wild pokemon-------------------------------------{wdpk}');
  }

  if (start === -1) {
    throw new Error('No se encontró la sección de Pokémon Salvajes (Wild Pokemon) en el archivo de log.');
  }

  // Buscar fin de la sección
  let end = lower.indexOf('( tm moves {tmmv} )', start);
  if (end === -1) {
    end = lower.indexOf('tm moves-----------------------------------------{tmmv}', start);
  }
  if (end === -1) {
    end = lower.indexOf('-- trainers pokemon --', start);
  }
  if (end === -1) {
    end = lower.indexOf('( trainers pokemon {trpk} )', start);
  }
  if (end === -1) {
    end = lower.indexOf('======', start + 40);
  }
  if (end === -1) {
    end = logText.length;
  }

  const wildSection = logText.slice(start, end);
  const lines = wildSection.split(/\r?\n/);
  const foundIds = new Set<number>();

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('Area') || line.startsWith('(') || line.startsWith('=')) {
      continue;
    }

    // Capturar formato ej: "NIDORINO Lvs8-15" o "NIDORAN♂ Lv3" o "MR. MIME Lv15"
    const match = line.match(/^([A-Za-z0-9.'\u2640\u2642 -]+?)\s+Lvs?\d+/i);
    if (match) {
      const rawName = match[1].trim();

      if (rawName.includes('♂') || rawName.endsWith(' M')) {
        foundIds.add(32);
      } else if (rawName.includes('♀') || rawName.endsWith(' F')) {
        foundIds.add(29);
      } else {
        const norm = normalize(rawName);
        if (nameToIdMap.has(norm)) {
          foundIds.add(nameToIdMap.get(norm)!);
        } else if (norm === 'nidoran') {
          foundIds.add(29);
          foundIds.add(32);
        }
      }
    }
  }

  if (foundIds.size === 0) {
    throw new Error('No se detectaron Pokémon salvajes válidos en la sección del log.');
  }

  return Array.from(foundIds);
}
