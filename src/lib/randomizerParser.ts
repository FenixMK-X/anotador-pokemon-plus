import { pokedex } from '@/data/pokedex';
import {
  RandomizerData,
  RandomizerTrainerPokemon,
  RandomizerTrainerTeam,
} from '@/types/randomizer';

const normalize = (name: string): string =>
  name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/♂/g, 'm')
    .replace(/♀/g, 'f')
    .replace(/[^a-z0-9]/g, '');

// Pre-construir mapa de normalización -> ID y nombre canónico (incluye #1..#1025)
const nameToIdMap = new Map<string, number>();
const idToNameMap = new Map<number, string>();

for (const p of pokedex) {
  nameToIdMap.set(normalize(p.name), p.id);
  idToNameMap.set(p.id, p.name);
}
nameToIdMap.set('nidoranm', 32);
nameToIdMap.set('nidoranf', 29);
nameToIdMap.set('mrmime', 122);
nameToIdMap.set('mimejr', 439);
nameToIdMap.set('mrrime', 866);
nameToIdMap.set('farfetchd', 83);
nameToIdMap.set('sirfetchd', 865);
nameToIdMap.set('typenull', 772);
nameToIdMap.set('flabebe', 669);
nameToIdMap.set('hooh', 250);
nameToIdMap.set('porygonz', 474);
nameToIdMap.set('jangmoo', 782);
nameToIdMap.set('hakamoo', 783);
nameToIdMap.set('kommoo', 784);
nameToIdMap.set('tapukoko', 785);
nameToIdMap.set('tapulele', 786);
nameToIdMap.set('tapubulu', 787);
nameToIdMap.set('tapufini', 788);

/**
 * Resuelve el ID de especie tolerando sufijos de formas regionales/especiales
 * típicos de UPR ZX / FVX (ej. `Rattata-A`, `Sneasel-H`, `Linoone-G`, `Lycanroc-D`, `Venusaur-Mega`).
 */
function resolveSpeciesId(rawName: string): number | undefined {
  const direct = nameToIdMap.get(normalize(rawName));
  if (direct !== undefined) return direct;

  // Quitar sufijo de forma después de guión (ej. "Rattata-A", "Marowak-A", "Sneasel-H", "Lycanroc-D")
  const baseName = rawName.replace(/-(A|G|H|P|M|D|F|Mega|Alola|Galar|Hisui|Paldea|Zen|Origin|Therian|Trash|Sandy|Plant|East|West)$/i, '').trim();
  if (baseName !== rawName) {
    const baseId = nameToIdMap.get(normalize(baseName));
    if (baseId !== undefined) return baseId;
  }
  return undefined;
}

const STONE_TRANSLATIONS: Array<[RegExp, string]> = [
  [/water stone|piedra agua/i, 'Piedra Agua'],
  [/fire stone|piedra fuego/i, 'Piedra Fuego'],
  [/thunder stone|piedra trueno/i, 'Piedra Trueno'],
  [/leaf stone|piedra hoja/i, 'Piedra Hoja'],
  [/moon stone|piedra lunar/i, 'Piedra Lunar'],
  [/sun stone|piedra solar/i, 'Piedra Solar'],
  [/shiny stone|piedra d[ií]a/i, 'Piedra Día'],
  [/dusk stone|piedra noche/i, 'Piedra Noche'],
  [/dawn stone|piedra alba/i, 'Piedra Alba'],
  [/ice stone|piedra hielo/i, 'Piedra Hielo'],
  [/oval stone|piedra oval/i, 'Piedra Oval'],
];

function formatEvoMethod(raw: string): string {
  const clean = raw
    .replace(/\(estimated evo lvl\. \d+\)/gi, '')
    .replace(/\(Overwritten by.*$/gi, '')
    .trim();

  // "by leveling up holding <Item>" / "Level-up holding <Item>"
  const holdMatch = clean.match(/(?:by leveling up|level[- ]?up)\s+holding\s+(.+)/i);
  if (holdMatch) {
    return `Subir nivel con ${holdMatch[1].trim()}`;
  }

  // "using a/an <Stone/Item>"
  const useItemMatch = clean.match(/using\s+(?:an?\s+)?(.+)/i);
  if (useItemMatch) {
    const itemName = useItemMatch[1].trim();
    for (const [rx, label] of STONE_TRANSLATIONS) {
      if (rx.test(itemName)) return label;
    }
    return `Usar ${itemName}`;
  }

  for (const [rx, label] of STONE_TRANSLATIONS) {
    if (rx.test(clean)) return label;
  }

  if (/high happiness|amistad/i.test(clean)) return 'Amistad alta';
  if (/\btrade\b|intercambio/i.test(clean)) return 'Intercambio';

  const lvlMatch = clean.match(/(?:at\s+(?:minimum\s+)?level|lvl\.?)\s*(\d+)/i);
  if (lvlMatch) return `Nivel ${lvlMatch[1]}`;

  return clean || raw;
}

/**
 * Extrae una sección de un log UPR ZX (`--Section Name--`) hasta la siguiente cabecera `--...--`.
 */
function extractDashSection(logText: string, headerRegex: RegExp): string | null {
  const match = headerRegex.exec(logText);
  if (!match) return null;
  const start = match.index + match[0].length;
  const rest = logText.slice(start);
  const nextHeader = rest.search(/\r?\n--[A-Za-z][^\r\n]*--/);
  return nextHeader !== -1 ? rest.slice(0, nextHeader) : rest;
}

/**
 * Extrae una sección de un log UPR FVX (`( Section Name {CODE} )`) ignorando la tabla de contenidos.
 */
function extractFvxSection(logText: string, tagCode: string): string | null {
  const rx = new RegExp(`\\([^\\r\\n]*\\{${tagCode}\\}[^\\r\\n]*\\)`, 'i');
  const match = rx.exec(logText);
  if (!match) return null;
  const start = match.index + match[0].length;
  const rest = logText.slice(start);
  const nextBoundary = rest.search(/\r?\n={10,}|\r?\n\([^\r\n]*\{[A-Z]{4}\}[^\r\n]*\)/);
  return nextBoundary !== -1 ? rest.slice(0, nextBoundary) : rest;
}

function upsertEvolution(
  result: RandomizerData,
  fromId: number,
  toDisplayName: string,
  method: string,
  overwrite = false
) {
  if (!result.overrides![fromId]) result.overrides![fromId] = {};
  if (!result.overrides![fromId].evolutions) result.overrides![fromId].evolutions = [];

  const list = result.overrides![fromId].evolutions!;
  const normTo = normalize(toDisplayName);
  const existingIdx = list.findIndex((e) => normalize(e.evolvesTo) === normTo);

  if (existingIdx !== -1) {
    if (overwrite) {
      list[existingIdx] = { evolvesTo: toDisplayName, method };
    }
  } else {
    list.push({ evolvesTo: toDisplayName, method });
  }
}

const monRegex = /^([A-Z0-9'’♀♂ .-]+?)(?:@([A-Z0-9'’ .-]+))?\s+Lv(\d+),\s*Ability:\s*([^-\n]+?)\s*(?:-\s*(.*))?$/i;

/**
 * Parsea un archivo de log generado por Universal Pokémon Randomizer:
 * - UPR FVX (1.6.x) con etiquetas `{PKST}`, `{PKEI}`, `{SRPK}`, `{LVLC}`, `{TRPK}`, `{WDPK}`.
 * - UPR ZX / ZX-Expansion / UPR Clásico con secciones `--Nombre--`.
 * Es 100% modular y tolerante: si alguna sección no fue randomizada, no lanza error.
 */
export function parseRandomizerLog(logText: string): RandomizerData {
  if (!logText || typeof logText !== 'string') {
    throw new Error('El archivo de log está vacío o no es un texto válido.');
  }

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
  if (gameMatch) {
    result.gameVersion = gameMatch[1].trim();
  } else if (/Expansion/i.test(logText.slice(0, 400))) {
    result.gameVersion = 'Pokémon USUM (Expansion Mod)';
  }

  const verMatch = logText.match(/Randomizer version:\s*([^\r\n]+)/i);
  if (verMatch) result.randomizerVersion = verMatch[1].trim();

  const seedMatch = logText.match(/Random seed:\s*([^\r\n]+)/i);
  if (seedMatch) result.seed = seedMatch[1].trim();

  // 1. ── ESTADÍSTICAS, TIPOS Y HABILIDADES (FVX {PKST} o ZX --Pokemon Base Stats & Types--) ──
  const pkstSection =
    extractFvxSection(logText, 'PKST') ??
    extractDashSection(logText, /--Pokemon Base Stats\s*&\s*Types--/i);

  if (pkstSection) {
    const pkstLines = pkstSection.split(/\r?\n/);

    // Detectar dinámicamente índices de columnas a partir de la fila de cabecera
    let colType = 2;
    let colHp = 4;
    let colAtk = 5;
    let colDef = 6;
    let colSpa = 7;
    let colSpd = 8;
    let colSpe = 9;
    let colAb1 = 10;
    let colAb2 = 11;
    let colAb3 = -1;

    for (const rawLine of pkstLines) {
      if (!rawLine.includes('|')) continue;
      const cols = rawLine.split('|').map((s) => s.trim().toUpperCase());
      if (cols[0] === 'NUM' && cols.includes('HP')) {
        const idx = (names: string[]) => cols.findIndex((c) => names.includes(c));
        const t = idx(['TYPE', 'TYPES']);
        const hp = idx(['HP']);
        const atk = idx(['ATK']);
        const def = idx(['DEF']);
        const spa = idx(['SATK', 'SPA', 'SPATK']);
        const spd = idx(['SDEF', 'SPD', 'SPDEF']);
        const spe = idx(['SPD', 'SPE', 'SPEED']);
        // Distinguir SDEF vs SPD cuando SPD es Speed (como en UPR: HP|ATK|DEF|SATK|SDEF|SPD)
        const speIdx = cols.lastIndexOf('SPD') !== -1 && cols.indexOf('SDEF') !== -1
          ? cols.lastIndexOf('SPD')
          : spe;
        const a1 = idx(['ABILITY 1', 'ABILITY1']);
        const a2 = idx(['ABILITY 2', 'ABILITY2']);
        const a3 = idx(['H. ABILITY', 'ABILITY 3', 'ABILITY3', 'HIDDEN ABILITY']);

        if (t !== -1) colType = t;
        if (hp !== -1) colHp = hp;
        if (atk !== -1) colAtk = atk;
        if (def !== -1) colDef = def;
        if (spa !== -1) colSpa = spa;
        if (spd !== -1) colSpd = spd;
        if (speIdx !== -1) colSpe = speIdx;
        if (a1 !== -1) colAb1 = a1;
        if (a2 !== -1) colAb2 = a2;
        if (a3 !== -1) colAb3 = a3;
        continue;
      }

      const parts = rawLine.split('|').map((s) => s.trim());
      const id = parseInt(parts[0], 10);
      if (parts.length < 10 || isNaN(id) || id < 1) continue;

      const typeStr = parts[colType] || '';
      const hp = parseInt(parts[colHp], 10);
      const atk = parseInt(parts[colAtk], 10);
      const def = parseInt(parts[colDef], 10);
      const spa = parseInt(parts[colSpa], 10);
      const spd = parseInt(parts[colSpd], 10);
      const spe = parseInt(parts[colSpe], 10);

      const types = typeStr
        .toLowerCase()
        .split('/')
        .map((t) => t.trim())
        .filter(Boolean);

      const isValidAbility = (val?: string) =>
        Boolean(val && val !== '-' && val !== '--' && val !== '—' && val !== '(?)');

      const abilities: { name: string; isHidden: boolean }[] = [];
      const ab1 = parts[colAb1];
      const ab2 = parts[colAb2];
      const ab3 = colAb3 !== -1 ? parts[colAb3] : undefined;

      if (isValidAbility(ab1)) {
        abilities.push({ name: ab1!.toLowerCase(), isHidden: false });
      }
      if (isValidAbility(ab2) && ab2!.toLowerCase() !== ab1?.toLowerCase()) {
        abilities.push({ name: ab2!.toLowerCase(), isHidden: false });
      }
      if (isValidAbility(ab3) && !abilities.some((a) => a.name === ab3!.toLowerCase())) {
        abilities.push({ name: ab3!.toLowerCase(), isHidden: true });
      }

      if (!result.overrides![id]) result.overrides![id] = {};
      if (types.length > 0) result.overrides![id].types = types;
      if (abilities.length > 0) result.overrides![id].abilities = abilities;
      if (!isNaN(hp) && !isNaN(atk) && !isNaN(def)) {
        result.overrides![id].baseStats = {
          hp,
          atk,
          def,
          spa: isNaN(spa) ? undefined : spa,
          spd: isNaN(spd) ? undefined : spd,
          spe: isNaN(spe) ? undefined : spe,
        };
      }
    }
  }

  // 2. ── EVOLUCIONES (FVX {PKEI} + ZX Impossible / Easier / Time-Based / Random) ──
  const pkeiSection = extractFvxSection(logText, 'PKEI');
  if (pkeiSection) {
    for (const rawLine of pkeiSection.split(/\r?\n/)) {
      const parts = rawLine.split('|').map((s) => s.trim());
      if (parts.length >= 4 && parts[0] && parts[0].toUpperCase() !== 'FROM' && parts[1]) {
        const fromId = resolveSpeciesId(parts[0]);
        if (!fromId) continue;
        const toId = resolveSpeciesId(parts[1]);
        const canonicalToName = (toId && idToNameMap.get(toId)) || parts[1];
        const method = formatEvoMethod(parts[3]);
        upsertEvolution(result, fromId, canonicalToName, method, true);
      }
    }
  }

  // Secciones de evolución de UPR ZX / Clásico (procesadas en orden: Easier sobrescribe Impossible)
  const zxEvoSections: Array<{ section: string | null; overwrite: boolean }> = [
    { section: extractDashSection(logText, /--Removing Impossible Evolutions--/i), overwrite: false },
    { section: extractDashSection(logText, /--Making Evolutions Easier--/i), overwrite: true },
    { section: extractDashSection(logText, /--Removing Timed?-Based Evolutions--/i), overwrite: true },
    { section: extractDashSection(logText, /--Random(?:ized)? Evolutions--/i), overwrite: true },
  ];

  for (const { section, overwrite } of zxEvoSections) {
    if (!section) continue;
    for (const rawLine of section.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('Friendship evolutions')) continue;

      // Formato A: "Primeape -> Annihilape at level 35" / "Poliwhirl -> Politoed by leveling up holding King's Rock"
      const arrowMatch = line.match(
        /^([A-Za-z0-9'’♀♂ .-]+?)\s*->\s*([A-Za-z0-9'’♀♂ .-]+?)(?:\s{2,}|\s+(?=(?:at|by|using|with|holding|level|lvl)))([^\r\n]+)?$/i
      );
      if (arrowMatch) {
        const fromRaw = arrowMatch[1].trim();
        const toRaw = arrowMatch[2].trim();
        const methodRaw = (arrowMatch[3] || '').trim();
        const fromId = resolveSpeciesId(fromRaw);
        if (fromId) {
          const toId = resolveSpeciesId(toRaw);
          const toLabel = toRaw.includes('-') ? toRaw : (toId && idToNameMap.get(toId)) || toRaw;
          upsertEvolution(result, fromId, toLabel, formatEvoMethod(methodRaw || 'Evolución modificada'), overwrite);
        }
        continue;
      }

      // Formato B: "Rhyhorn now evolves into Rhydon at minimum level 30" / "Bulbasaur now evolves into Mewtwo"
      const nowEvoMatch = line.match(
        /^([A-Za-z0-9'’♀♂ .-]+?)\s+now evolves into\s+([A-Za-z0-9'’♀♂ .-]+?)(?:\s+(at\s+[^\r\n]+|by\s+[^\r\n]+|using\s+[^\r\n]+))?$/i
      );
      if (nowEvoMatch) {
        const fromRaw = nowEvoMatch[1].trim();
        const toRaw = nowEvoMatch[2].trim();
        const methodRaw = (nowEvoMatch[3] || '').trim();
        const fromId = resolveSpeciesId(fromRaw);
        if (fromId) {
          const toId = resolveSpeciesId(toRaw);
          const toLabel = toRaw.includes('-') ? toRaw : (toId && idToNameMap.get(toId)) || toRaw;
          upsertEvolution(result, fromId, toLabel, formatEvoMethod(methodRaw || 'Evolución randomizada'), overwrite);
        }
      }
    }
  }

  // 3. ── INICIALES (FVX {SRPK} o ZX --*Starters--) ──
  const srpkSection =
    extractFvxSection(logText, 'SRPK') ??
    extractDashSection(logText, /--[^\r\n]*Starters--/i);

  if (srpkSection) {
    const starterMatches = srpkSection.matchAll(
      /Set starter (\d+) to ([A-Za-z0-9'’♀♂ .-]+?)(?:,\s*holding\s*([^\r\n]+))?$/gim
    );

    for (const sm of starterMatches) {
      const slot = parseInt(sm[1], 10);
      const name = sm[2].trim();
      const item = sm[3] ? sm[3].trim() : undefined;
      const id = resolveSpeciesId(name);

      result.starters!.push({
        slot,
        species: name,
        speciesId: id,
        item,
      });
    }
  }

  // 4. ── LEVEL CAPS {LVLC} ──
  const lvlcSection = extractFvxSection(logText, 'LVLC');
  if (lvlcSection) {
    const capMatches = lvlcSection.matchAll(/([^\r\n-]+?)\s*-\s*Level Cap:\s*(\d+)/gi);
    for (const cm of capMatches) {
      const bossName = cm[1].trim();
      const capLevel = parseInt(cm[2], 10);
      const normKey = normalize(bossName).replace(/^(lider|altomando|campeon)/g, '');
      result.levelCaps![normKey || normalize(bossName)] = capLevel;
      result.levelCaps![normalize(bossName)] = capLevel;
    }
  }

  // 5. ── ENTRENADORES Y JEFES (FVX {TRPK} o ZX --Trainers Pokemon--) ──
  const trpkSection =
    extractFvxSection(logText, 'TRPK') ??
    extractDashSection(logText, /--Trainers? Pokemon--/i);

  if (trpkSection) {
    const trainerHeaderRegex = /#(\d+)\s+\((.+?)\)(?:@([0-9A-Fa-f]+))?/g;
    let match: RegExpExecArray | null;

    while ((match = trainerHeaderRegex.exec(trpkSection)) !== null) {
      const trainerId = parseInt(match[1], 10);
      const trainerName = match[2].trim();
      const startIdx = trainerHeaderRegex.lastIndex;

      const nextHeaderMatch = trpkSection.slice(startIdx).search(/\r?\n#\d+\s+\(/);
      const blockEnd = nextHeaderMatch !== -1 ? startIdx + nextHeaderMatch : trpkSection.length;
      const block = trpkSection.slice(startIdx, blockEnd);

      const pokemon: RandomizerTrainerPokemon[] = [];
      for (const rawLine of block.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line) continue;
        if (line.startsWith('#') || line.startsWith('===') || line.startsWith('--')) break;
        const m = line.match(monRegex);
        if (m) {
          const species = m[1].trim();
          pokemon.push({
            species,
            speciesId: resolveSpeciesId(species),
            item: m[2] ? m[2].trim() : undefined,
            level: parseInt(m[3], 10),
            ability: m[4].trim(),
            moves: m[5] ? m[5].split(',').map((s) => s.trim()).filter(Boolean) : [],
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
      const normKey = normalize(trainerName);
      if (!result.trainers![normKey]) {
        result.trainers![normKey] = team;
      }
    }
  }

  // 6. ── POKÉMON SALVAJES (FVX {WDPK} o ZX --Wild Pokemon--) ──
  const wildSection =
    extractFvxSection(logText, 'WDPK') ??
    extractDashSection(logText, /--\s*Wild Pokemon\s*--/i);

  if (wildSection) {
    const foundIds = new Set<number>();

    for (const rawLine of wildSection.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('Area') || line.startsWith('Set #') || line.startsWith('(') || line.startsWith('=')) {
        continue;
      }

      // Formato ZX: "Spearow Lvs 3-5 ..." o "SOS: Rattata-A Lvs 3-5 ..."
      const zxWildMatch = line.match(/^(?:SOS:\s*)?([A-Za-z0-9'’♀♂ .-]+?)\s+Lvs?\s+\d/i);
      if (zxWildMatch) {
        const id = resolveSpeciesId(zxWildMatch[1].trim());
        if (id) foundIds.add(id);
        continue;
      }

      // Formato FVX / genérico: buscar tokens de especies en la línea
      const tokens = line.split(/[\s,]+/);
      for (const token of tokens) {
        const id = resolveSpeciesId(token);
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
 * Obtiene las evoluciones modificadas por el log para una especie dada.
 */
export function getSpeciesEvolutionsFromLog(
  speciesId: number | undefined,
  randomizerData: RandomizerData | null | undefined
): Array<{ evolvesTo: string; method: string }> {
  if (!speciesId || !randomizerData?.active) return [];
  return randomizerData.overrides?.[speciesId]?.evolutions ?? [];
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

  const candidates = allTrainers.filter((t) => {
    const tNorm = t.normalizedName;
    return (
      tNorm.includes(normBattleName) ||
      (battle.category === 'champion' &&
        (tNorm.includes('campeon') || tNorm.includes('teren') || tNorm.includes('blue') || tNorm.includes('champion')))
    );
  });

  if (candidates.length === 0) return null;

  if (battle.category === 'gym' || battle.category === 'dominant' || battle.category === 'kahuna') {
    const leaderMatch = candidates.find(
      (t) =>
        t.trainerName.toUpperCase().includes('LÍDER') ||
        t.trainerName.toUpperCase().includes('LIDER') ||
        t.trainerName.toUpperCase().includes('KAHUNA')
    );
    if (leaderMatch && leaderMatch.pokemon.length > 0) return leaderMatch;
  } else if (battle.category === 'elite') {
    const eliteMatch = candidates.find((t) => t.trainerName.toUpperCase().includes('ALTO MANDO'));
    if (eliteMatch && eliteMatch.pokemon.length > 0) return eliteMatch;
  } else if (battle.category === 'champion') {
    const champMatch = candidates.find(
      (t) => t.trainerName.toUpperCase().includes('CAMPEÓN') || t.trainerName.toUpperCase().includes('CAMPEON')
    );
    if (champMatch && champMatch.pokemon.length > 1) return champMatch;
  }

  candidates.sort((a, b) => {
    const maxA = Math.max(...a.pokemon.map((p) => p.level), 0);
    const maxB = Math.max(...b.pokemon.map((p) => p.level), 0);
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
