export interface RandomizerPokemonOverride {
  types?: string[];
  abilities?: { name: string; isHidden: boolean }[];
  evolutions?: { evolvesTo: string; method: string }[];
  baseStats?: {
    hp?: number;
    atk?: number;
    def?: number;
    spa?: number;
    spd?: number;
    spe?: number;
  };
}

export interface RandomizerTrainerPokemon {
  species: string;
  speciesId?: number;
  level: number;
  ability?: string;
  item?: string;
  moves?: string[];
}

export interface RandomizerTrainerTeam {
  trainerId: number;
  trainerName: string;
  normalizedName: string;
  pokemon: RandomizerTrainerPokemon[];
}

export interface RandomizerStarter {
  slot: number;
  species: string;
  speciesId?: number;
  item?: string;
}

export interface RandomizerData {
  wildEncounters: number[]; // IDs de Pokédex nacional encontrados en rutas
  hasWildRandomized: boolean; // Si true, las rutas salvajes fueron alteradas
  active: boolean;          // toggle on/off
  gameVersion?: string;     // ej. "Pokemon Fire Red (S)"
  randomizerVersion?: string; // ej. "FVX 1.6.2"
  seed?: string;
  levelCaps?: Record<string, number>; // Normalizado por clave de líder (ej. "brock": 21)
  trainers?: Record<string, RandomizerTrainerTeam>; // Indexado por nombre normalizado (ej. "brock", "misty")
  trainersById?: Record<number, RandomizerTrainerTeam>; // Indexado por ID (#414 -> Brock)
  overrides?: Record<number, RandomizerPokemonOverride>; // Habilidades, tipos y evoluciones alteradas
  starters?: RandomizerStarter[]; // Iniciales randomizados
}
