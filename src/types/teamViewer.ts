export interface PokemonStats {
  hp: number;
  atk: number;
  def: number;
  spa: number;
  spd: number;
  spe: number;
}

export interface ParsedPokemon {
  speciesId: number;
  nickname: string;
  level: number;
  moves: number[];
  heldItem: number;
  nature: number;
  ivs: PokemonStats;
  evs: PokemonStats;
  isShiny: boolean;
  isEgg: boolean;
  friendship: number;
  form: number;
  currentHp: number;
  maxHp: number;
  abilityIndex: number;
}

export interface SaveParseResult {
  success: boolean;
  error?: string;
  game?: string;
  party?: ParsedPokemon[];
  generation?: number;
}
