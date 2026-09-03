export const TYPES_LIST = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
] as const;

export type PokemonType = typeof TYPES_LIST[number];

export const TYPE_NAMES_ES: Record<string, string> = {
  normal: 'Normal', fire: 'Fuego', water: 'Agua', electric: 'Eléctrico', grass: 'Planta',
  ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno', ground: 'Tierra', flying: 'Volador',
  psychic: 'Psíquico', bug: 'Bicho', rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón',
  dark: 'Siniestro', steel: 'Acero', fairy: 'Hada',
};

export const TYPE_COLORS: Record<string, string> = {
  normal: 'bg-stone-400 text-stone-950',
  fire: 'bg-orange-500 text-white',
  water: 'bg-blue-500 text-white',
  electric: 'bg-yellow-400 text-yellow-950',
  grass: 'bg-emerald-500 text-white',
  ice: 'bg-cyan-300 text-cyan-950',
  fighting: 'bg-red-600 text-white',
  poison: 'bg-purple-600 text-white',
  ground: 'bg-amber-600 text-white',
  flying: 'bg-indigo-300 text-indigo-950',
  psychic: 'bg-pink-500 text-white',
  bug: 'bg-lime-500 text-lime-950',
  rock: 'bg-stone-600 text-white',
  ghost: 'bg-violet-700 text-white',
  dragon: 'bg-indigo-700 text-white',
  dark: 'bg-slate-800 text-white',
  steel: 'bg-slate-400 text-slate-950',
  fairy: 'bg-pink-300 text-pink-950',
};

// Matriz de efectividades canónica (Atacante -> Defensor)
const TYPE_CHART: Record<string, Record<string, number>> = {
  normal: { rock: 0.5, ghost: 0, steel: 0.5 },
  fire: { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water: { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  electric: { water: 2, electric: 0.5, grass: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  grass: { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  ice: { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison: { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground: { fire: 2, electric: 2, grass: 0.5, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying: { electric: 0.5, grass: 2, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic: { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug: { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock: { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost: { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon: { dragon: 2, steel: 0.5, fairy: 0 },
  dark: { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel: { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy: { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 },
};

/**
 * Calcula el multiplicador de daño que recibe un Pokémon con 1 o 2 tipos defensivos
 */
export function getDefensiveMultiplier(attackType: string, defenseTypes: string[]): number {
  const a = attackType.toLowerCase();
  let mult = 1;
  for (const d of defenseTypes) {
    const dLower = d.toLowerCase();
    const effectiveness = TYPE_CHART[a]?.[dLower];
    if (effectiveness !== undefined) {
      mult *= effectiveness;
    }
  }
  return mult;
}

export interface MonDefensiveProfile {
  name: string;
  types: string[];
  multipliers: Record<string, number>;
}

export interface TeamSynergyAnalysis {
  profiles: MonDefensiveProfile[];
  summary: Record<string, {
    weakCount: number;
    resistCount: number;
    immuneCount: number;
  }>;
  criticalWeaknesses: string[];
  coveredOffensiveTypes: string[];
  uncoveredOffensiveTypes: string[];
}

/**
 * Analiza el equipo completo y genera la matriz de sinergia defensiva y ofensiva
 */
export function analyzeTeamSynergy(
  team: Array<{ name: string; types: string[]; moves?: string[] }>
): TeamSynergyAnalysis {
  const profiles: MonDefensiveProfile[] = team.map(mon => {
    const multipliers: Record<string, number> = {};
    TYPES_LIST.forEach(t => {
      multipliers[t] = getDefensiveMultiplier(t, mon.types);
    });
    return {
      name: mon.name,
      types: mon.types,
      multipliers,
    };
  });

  const summary: TeamSynergyAnalysis['summary'] = {};
  TYPES_LIST.forEach(t => {
    let weakCount = 0;
    let resistCount = 0;
    let immuneCount = 0;

    profiles.forEach(p => {
      const mult = p.multipliers[t];
      if (mult === 0) immuneCount++;
      else if (mult > 1) weakCount++;
      else if (mult < 1) resistCount++;
    });

    summary[t] = { weakCount, resistCount, immuneCount };
  });

  const criticalWeaknesses = TYPES_LIST.filter(t => {
    const s = summary[t];
    return s.weakCount >= 3 && (s.resistCount + s.immuneCount) === 0;
  });

  const attackTypes = new Set<string>();
  team.forEach(mon => {
    (mon.moves || []).forEach(m => {
      if (m && typeof m === 'string') {
        attackTypes.add(m.toLowerCase());
      }
    });
  });

  const coveredOffensiveTypes: string[] = [];
  const uncoveredOffensiveTypes: string[] = [];

  TYPES_LIST.forEach(defType => {
    let hasSuperEffective = false;
    for (const atkType of attackTypes) {
      if (getDefensiveMultiplier(atkType, [defType]) >= 2) {
        hasSuperEffective = true;
        break;
      }
    }
    if (hasSuperEffective) {
      coveredOffensiveTypes.push(defType);
    } else {
      uncoveredOffensiveTypes.push(defType);
    }
  });

  return {
    profiles,
    summary,
    criticalWeaknesses,
    coveredOffensiveTypes,
    uncoveredOffensiveTypes,
  };
}
