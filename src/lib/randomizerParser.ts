import { pokedex } from '@/data/pokedex';
import {
  RandomizerData,
  RandomizerPokemonOverride,
  RandomizerTrainerPokemon,
  RandomizerTrainerTeam,
  RandomizerStarter,
} from '@/types/randomizer';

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
nameToIdMap.set('mr.mime', 122);
nameToIdMap.set('mrmime', 122);
nameToIdMap.set('farfetchd', 83);
nameToIdMap.set('farfetch’d', 83);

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

const monRegex = /^([A-Z0-9' .-]+?)(?:@([A-Z0-9' .-]+))?\s+Lv(\d+),\s*Ability:\s*([^-\n]+?)\s*(?:-\s*(.*))?$/i;

/**
 * Parsea un archivo de log generado por Universal Pokémon Randomizer (UPR clásico o FVX 1.6+).
 * Es 100% modular y tolerante: si alguna sección (ej. salvajes) no fue randomizada, NO lanza error.
 */
export function parseRandomizerLog(logText: string): RandomizerData {
  if (!logText || typeof logText !== 'string') {
    throw new Error('El archivo de log está vacío o no es un texto válido.');
  }

  const lower = logText.toLowerCase();

  const result: RandomizerData = {
    wildEncounters: [],
    hasWildRandomized: false,
    active: true,
    overrides: {},
    levelCaps: {},
    trainers: {},
    trainersById: {},
    starters: [],
  };

  // 0. ── METADATOS DE CABECERA ──
  const gameMatch = logText.match(/Base game:\s*([^\r\n]+)/i);
  if (gameMatch) result.gameVersion = gameMatch[1].trim();

  const verMatch = logText.match(/Randomizer version:\s*([^\r\n]+)/i);
  if (verMatch) result.randomizerVersion = verMatch[1].trim();

  const seedMatch = logText.match(/Random seed:\s*([^\r\n]+)/i);
  if (seedMatch) result.seed = seedMatch[1].trim();

  // 1. ── ESTADÍSTICAS, TIPOS Y HABILIDADES {PKST} ──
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
      if (parts.length >= 12 && !isNaN(parseInt(parts[0], 10))) {
        const id = parseInt(parts[0], 10);
        const typeStr = parts[2];
        const hp = parseInt(parts[4], 10);
        const atk = parseInt(parts[5], 10);
        const def = parseInt(parts[6], 10);
        const spa = parseInt(parts[7], 10);
        const spd = parseInt(parts[8], 10);
        const spe = parseInt(parts[9], 10);
        const ab1 = parts[10];
        const ab2 = parts[11];

        const types = typeStr.toLowerCase().split('/').map(t => t.trim()).filter(Boolean);
        const abilities: { name: string; isHidden: boolean }[] = [];

        if (ab1 && ab1 !== '-' && ab1 !== '(?)') {
          abilities.push({ name: ab1.toLowerCase(), isHidden: false });
        }
        if (ab2 && ab2 !== '-' && ab2 !== '(?)' && ab2 !== ab1) {
          abilities.push({ name: ab2.toLowerCase(), isHidden: false });
        }

        if (!result.overrides![id]) result.overrides![id] = {};
        if (types.length > 0) result.overrides![id].types = types;
        if (abilities.length > 0) result.overrides![id].abilities = abilities;
        if (!isNaN(hp) && !isNaN(atk) && !isNaN(def)) {
          result.overrides![id].baseStats = { hp, atk, def, spa, spd, spe };
        }
      }
    }
  }

  // 2. ── EVOLUCIONES {PKEI} ──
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

          if (!result.overrides![fromId]) result.overrides![fromId] = {};
          if (!result.overrides![fromId].evolutions) result.overrides![fromId].evolutions = [];

          result.overrides![fromId].evolutions!.push({
            evolvesTo: canonicalToName,
            method,
          });
        }
      }
    }
  }

  // 3. ── INICIALES {SRPK} ──
  let srpkStart = lower.indexOf('( starter pokemon {srpk} )');
  if (srpkStart === -1) {
    srpkStart = lower.indexOf('starter pokemon----------------------------------{srpk}');
  }

  if (srpkStart !== -1) {
    let srpkEnd = lower.indexOf('======', srpkStart + 30);
    if (srpkEnd === -1) srpkEnd = logText.length;

    const srpkSection = logText.slice(srpkStart, srpkEnd);
    const starterMatches = srpkSection.matchAll(/Set starter (\d+) to ([A-Z0-9' -]+?)(?:,\s*holding\s*([^\r\n]+))?$/gim);

    for (const sm of starterMatches) {
      const slot = parseInt(sm[1], 10);
      const name = sm[2].trim();
      const item = sm[3] ? sm[3].trim() : undefined;
      const id = nameToIdMap.get(normalize(name));

      result.starters!.push({
        slot,
        species: name,
        speciesId: id,
        item,
      });
    }
  }

  // 4. ── LEVEL CAPS {LVLC} ──
  let lvlcStart = lower.indexOf('( level caps {lvlc} )');
  if (lvlcStart === -1) {
    lvlcStart = lower.indexOf('level caps---------------------------------------{lvlc}');
  }

  if (lvlcStart !== -1) {
    let lvlcEnd = lower.indexOf('( trainer pokemon {trpk} )', lvlcStart);
    if (lvlcEnd === -1) lvlcEnd = lower.indexOf('======', lvlcStart + 30);
    if (lvlcEnd === -1) lvlcEnd = logText.length;

    const lvlcSection = logText.slice(lvlcStart, lvlcEnd);
    const capMatches = lvlcSection.matchAll(/([^\r\n-]+?)\s*-\s*Level Cap:\s*(\d+)/gi);

    for (const cm of capMatches) {
      const bossName = cm[1].trim();
      const capLevel = parseInt(cm[2], 10);
      const normKey = normalize(bossName).replace(/^(lider|altomando|campeon)/g, '');
      result.levelCaps![normKey || normalize(bossName)] = capLevel;
      result.levelCaps![normalize(bossName)] = capLevel;
    }
  }

  // 5. ── ENTRENADORES Y JEFES {TRPK} ──
  let trpkStart = lower.indexOf('( trainer pokemon {trpk} )');
  if (trpkStart === -1) {
    trpkStart = lower.indexOf('trainer pokemon----------------------------------{trpk}');
  }

  if (trpkStart !== -1) {
    const trainerHeaderRegex = /#(\d+)\s+\((.+?)\)@([0-9A-Fa-f]+)/g;
    trainerHeaderRegex.lastIndex = trpkStart;
    let match: RegExpExecArray | null;

    while ((match = trainerHeaderRegex.exec(logText)) !== null) {
      const trainerId = parseInt(match[1], 10);
      const trainerName = match[2].trim();
      const startIdx = trainerHeaderRegex.lastIndex;

      const nextHeaderMatch = logText.slice(startIdx).search(/#\d+\s+\(/);
      const blockEnd = nextHeaderMatch !== -1 ? startIdx + nextHeaderMatch : logText.length;
      const block = logText.slice(startIdx, blockEnd);

      const pokemon: RandomizerTrainerPokemon[] = [];
      const lines = block.split(/\r?\n/);
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) continue;
        if (line.startsWith('#') || line.startsWith('===')) break;
        const m = line.match(monRegex);
        if (m) {
          const species = m[1].trim();
          pokemon.push({
            species,
            speciesId: nameToIdMap.get(normalize(species)),
            item: m[2] ? m[2].trim() : undefined,
            level: parseInt(m[3], 10),
            ability: m[4].trim(),
            moves: m[5] ? m[5].split(',').map(s => s.trim()).filter(Boolean) : [],
          });
        }
      }

      const team: RandomizerTrainerTeam = {
        trainerId,
        trainerName,
        normalizedName: normalize(trainerName),
        pokemon,
      };

      result.trainersById![trainerId] = team;

      // Asignar al mapa de entrenadores
      const normKey = normalize(trainerName);
      if (!result.trainers![normKey]) {
        result.trainers![normKey] = team;
      }
    }
  }

  // 6. ── POKÉMON SALVAJES {WDPK} (Opcional) ──
  let wdpkStart = lower.indexOf('( wild pokemon {wdpk} )');
  if (wdpkStart === -1) {
    wdpkStart = lower.indexOf('-- wild pokemon --');
  }
  if (wdpkStart === -1) {
    wdpkStart = lower.indexOf('wild pokemon-------------------------------------{wdpk}');
  }

  if (wdpkStart !== -1) {
    let wdpkEnd = lower.indexOf('( tm moves {tmmv} )', wdpkStart);
    if (wdpkEnd === -1) wdpkEnd = lower.indexOf('======', wdpkStart + 40);
    if (wdpkEnd === -1) wdpkEnd = logText.length;

    const wildSection = logText.slice(wdpkStart, wdpkEnd);
    const lines = wildSection.split(/\r?\n/);
    const foundIds = new Set<number>();

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith('Area') || line.startsWith('(') || line.startsWith('=')) {
        continue;
      }

      // Buscar nombres de Pokémon en la línea
      const tokens = line.split(/[\s,]+/);
      for (const token of tokens) {
        const id = nameToIdMap.get(normalize(token));
        if (id !== undefined && id > 0) {
          foundIds.add(id);
        }
      }
    }

    if (foundIds.size > 0) {
      result.wildEncounters = Array.from(foundIds).sort((a, b) => a - b);
      result.hasWildRandomized = true;
    }
  }

  return result;
}

/**
 * Obtiene el equipo real del jefe de combate según la superposición del Randomizer.
 */
export function getEffectiveBossTeam(
  battle: { id?: string; name?: string; category?: string; maxLevel?: number } | null,
  randomizerData: RandomizerData | null | undefined
): RandomizerTrainerTeam | null {
  if (!battle || !randomizerData?.active || !randomizerData.trainers) {
    return null;
  }

  const allTrainers = Object.values(randomizerData.trainersById || randomizerData.trainers);
  if (allTrainers.length === 0) return null;

  const normBattleName = normalize(battle.name || '');

  // 1. Filtrar entrenadores que contengan el nombre del jefe
  const candidates = allTrainers.filter(t => {
    const tNorm = t.normalizedName;
    return (
      tNorm.includes(normBattleName) ||
      (battle.category === 'champion' &&
        (tNorm.includes('campeon') || tNorm.includes('teren') || tNorm.includes('blue') || tNorm.includes('champion')))
    );
  });

  if (candidates.length === 0) return null;

  // 2. Priorizar por categoría
  if (battle.category === 'gym' || battle.category === 'dominant' || battle.category === 'kahuna') {
    const leaderMatch = candidates.find(
      t =>
        t.trainerName.toUpperCase().includes('LÍDER') ||
        t.trainerName.toUpperCase().includes('LIDER') ||
        t.trainerName.toUpperCase().includes('KAHUNA')
    );
    if (leaderMatch && leaderMatch.pokemon.length > 0) return leaderMatch;
  } else if (battle.category === 'elite') {
    const eliteMatch = candidates.find(t => t.trainerName.toUpperCase().includes('ALTO MANDO'));
    if (eliteMatch && eliteMatch.pokemon.length > 0) return eliteMatch;
  } else if (battle.category === 'champion') {
    const champMatch = candidates.find(
      t => t.trainerName.toUpperCase().includes('CAMPEÓN') || t.trainerName.toUpperCase().includes('CAMPEON')
    );
    if (champMatch && champMatch.pokemon.length > 1) return champMatch;
  }

  // 3. Fallback: ordenar por cercanía a maxLevel
  candidates.sort((a, b) => {
    const maxA = Math.max(...a.pokemon.map(p => p.level), 0);
    const maxB = Math.max(...b.pokemon.map(p => p.level), 0);
    return Math.abs(maxA - (battle.maxLevel || 50)) - Math.abs(maxB - (battle.maxLevel || 50));
  });

  return candidates[0] || null;
}

/**
 * Obtiene el Pokémon As del jefe (último o de mayor nivel) del log superpuesto.
 */
export function getEffectiveBossAce(
  battle: { id?: string; name?: string; category?: string; maxLevel?: number } | null,
  randomizerData: RandomizerData | null | undefined
): { species: string; level: number; ability?: string; item?: string; moves?: string[] } | null {
  const team = getEffectiveBossTeam(battle, randomizerData);
  if (!team || team.pokemon.length === 0) return null;

  // El as suele ser el último Pokémon o el de mayor nivel
  const sorted = [...team.pokemon].sort((a, b) => b.level - a.level);
  const ace = sorted[0] || team.pokemon[team.pokemon.length - 1];

  return {
    species: ace.species,
    level: ace.level,
    ability: ace.ability,
    item: ace.item,
    moves: ace.moves,
  };
}
