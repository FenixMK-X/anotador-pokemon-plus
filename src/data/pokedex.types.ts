export interface PokemonStats {
  hp: number;
  atk: number;
  def: number;
  spa: number;
  spd: number;
  spe: number;
}

export interface PokemonAbility {
  name: string;
  isHidden: boolean;
}

export interface PokemonFullData {
  id: number;
  name: string;
  generation: number;
  types: string[];
  stats: PokemonStats;
  abilities: PokemonAbility[];
}
