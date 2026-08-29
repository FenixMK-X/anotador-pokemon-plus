export interface RandomizerPokemonOverride {
  types?: string[];
  abilities?: { name: string; isHidden: boolean }[];
  evolutions?: { evolvesTo: string; method: string }[];
}

export interface RandomizerData {
  wildEncounters: number[]; // IDs de Pokédex nacional
  active: boolean;          // toggle on/off
  overrides?: Record<number, RandomizerPokemonOverride>; // Habilidades, tipos y evoluciones alteradas del log
}
