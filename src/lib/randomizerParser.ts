import { pokedex } from '@/data/pokedex';
import { RandomizerData, RandomizerPokemonOverride } from '@/types/randomizer';

const normalize = (name: string): string =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');

// Pre-construir mapa de normalización -> ID y nombre canónico
const nameToIdMap = new Map<string, number>();
const idToNameMap = new Map<number, string>();

for (const p of pokedex) {
  nameToIdMap.set(normalize(p.name), p.id);
  idToNameMap.set(p.id, p.name);
}
nameToIdMap.set('nidoranm', 32);
nameToIdMap.set('nidoranf', 29);

function formatEvoMethod(m: string): string {
  const clean = m.replace(/\(estimated evo lvl\. \d+\)/gi, '').trim();
  if (/PIEDRA LUNAR/i.test(clean)) return 'Piedra Lunar';
  if (/PIEDRA FUEGO/i.test(clean)) return 'Piedra Fuego';
  if (/PIEDRA AGUA/i.test(clean)) return 'Piedra Agua';
  if (/PIEDRA TRUENO/i.test(clean)) return 'Piedra Trueno';
  if (/PIEDRA HOJA/i.test(clean)) return 'Piedra Hoja';
  if (/PIEDRA SOLAR/i.test(clean)) return 'Piedra Solar';
  if (/high happiness/i.test(clean)) return 'Amistad';
  if (/Trade/i.test(clean)) return 'Intercambio';
  const lvlMatch = clean.match(/lvl\.\s*(\d+)/i);
  if (lvlMatch) return `Nivel ${lvlMatch[1]}`;
  return clean || m;
}

export function parseRandomizerLog(logText: string): RandomizerData {
  if (!logText || typeof logText !== 'string') {
    throw new Error('El archivo de log está vacío o no es un texto válido.');
  }

  const lower = logText.toLowerCase();
  const overrides: Record<number, RandomizerPokemonOverride> = {};

  // 1. ── PARSEAR ESTADÍSTICAS, TIPOS Y HABILIDADES {PKST} ──
  let pkstStart = lower.indexOf('( pokemon base statistics / types / abilities {pkst} )');
  if (pkstStart === -1) {
    pkstStart = lower.indexOf('pokemon base statistics / types / abilities------{pkst}');
  }

  if (pkstStart !== -1) {
    let pkstEnd = lower.indexOf('( pokemon evolution improvements {pkei} )', pkstStart);
    if (pkstEnd === -1) pkstEnd = lower.indexOf('( starter pokemon {srpk} )', pkstStart);
    if (pkstEnd === -1) pkstEnd = lower.indexOf('======', pkstStart + 40);
    if (pkstEnd === -1) pkstEnd = logText.length;

    const pkstSection = logText.slice(pkstStart, pkstEnd);
    const pkstLines = pkstSection.split(/\r?\n/);

    for (const rawLine of pkstLines) {
      const parts = rawLine.split('|').map(s => s.trim());
      if (parts.length >= 12 && !isNaN(parseInt(parts[0]))) {
        const id = parseInt(parts[0]);
        const typeStr = parts[2];
        const ab1 = parts[10];
        const ab2 = parts[11];

        const types = typeStr.toLowerCase().split('/').map(t => t.trim()).filter(Boolean);
        const abilities: { name: string; isHidden: boolean }[] = [];
        
        if (ab1 && ab1 !== '-') {
          abilities.push({ name: ab1.toLowerCase(), isHidden: false });
        }
        if (ab2 && ab2 !== '-' && ab2 !== ab1) {
          abilities.push({ name: ab2.toLowerCase(), isHidden: false });
        }

        if (!overrides[id]) overrides[id] = {};
        if (types.length > 0) overrides[id].types = types;
        if (abilities.length > 0) overrides[id].abilities = abilities;
      }
    }
  }

  // 2. ── PARSEAR MEJORAS / CAMBIOS DE EVOLUCIONES {PKEI} ──
  let pkeiStart = lower.indexOf('( pokemon evolution improvements {pkei} )');
  if (pkeiStart === -1) {
    pkeiStart = lower.indexOf('pokemon evolution improvements-------------------{pkei}');
  }

  if (pkeiStart !== -1) {
    let pkeiEnd = lower.indexOf('( starter pokemon {srpk} )', pkeiStart);
    if (pkeiEnd === -1) pkeiEnd = lower.indexOf('( static pokemon {stpk} )', pkeiStart);
    if (pkeiEnd === -1) pkeiEnd = lower.indexOf('======', pkeiStart + 40);
    if (pkeiEnd === -1) pkeiEnd = logText.length;

    const pkeiSection = logText.slice(pkeiStart, pkeiEnd);
    const pkeiLines = pkeiSection.split(/\r?\n/);

    for (const rawLine of pkeiLines) {
      const parts = rawLine.split('|').map(s => s.trim());
      if (parts.length >= 4 && parts[0] && parts[0] !== 'FROM' && parts[1]) {
        const fromName = parts[0];
        const toName = parts[1];
        const newMethodRaw = parts[3];

        const fromId = nameToIdMap.get(normalize(fromName));
        if (fromId) {
          const canonicalToName = idToNameMap.get(nameToIdMap.get(normalize(toName)) || 0) || toName;
          const method = formatEvoMethod(newMethodRaw);

          if (!overrides[fromId]) overrides[fromId] = {};
          if (!overrides[fromId].evolutions) overrides[fromId].evolutions = [];

          overrides[fromId].evolutions!.push({
            evolvesTo: canonicalToName,
            method,
          });
        }
      }
    }
  }

  // 3. ── PARSEAR ENCUENTROS SALVAJES {WDPK} ──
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

  return {
    wildEncounters: Array.from(foundIds),
    active: true,
    overrides,
  };
}
