// Pokemon Evolution Data - Gen 1-8 (Non-legendary)
// Includes all evolution methods and regional forms

export type EvolutionMethod = 
  | { type: 'level'; level: number }
  | { type: 'stone'; stone: string }
  | { type: 'trade'; item?: string }
  | { type: 'friendship'; time?: 'day' | 'night' }
  | { type: 'levelUp'; condition: string }
  | { type: 'other'; condition: string };

export interface Pokemon {
  id: number;
  name: string;
  nameEs: string;
  types: string[];
  generation: number;
  isRegionalForm?: boolean;
  region?: string;
}

export interface Evolution {
  from: number; // Pokemon ID
  to: number; // Pokemon ID
  method: EvolutionMethod;
}

export interface EvolutionLine {
  id: string;
  pokemon: Pokemon[];
  evolutions: Evolution[];
}

// Helper to format evolution method
export function formatEvolutionMethod(method: EvolutionMethod): string {
  switch (method.type) {
    case 'level':
      return `Nv. ${method.level}`;
    case 'stone':
      return `${method.stone}`;
    case 'trade':
      return method.item ? `Intercambio con ${method.item}` : 'Intercambio';
    case 'friendship':
      if (method.time === 'day') return 'Amistad (día)';
      if (method.time === 'night') return 'Amistad (noche)';
      return 'Amistad';
    case 'levelUp':
      return method.condition;
    case 'other':
      return method.condition;
    default:
      return 'Desconocido';
  }
}

// Type colors for styling
export const TYPE_COLORS: Record<string, string> = {
  normal: 'bg-stone-400',
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-300',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-amber-600',
  flying: 'bg-indigo-300',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-amber-700',
  ghost: 'bg-purple-700',
  dragon: 'bg-indigo-600',
  dark: 'bg-stone-700',
  steel: 'bg-slate-400',
  fairy: 'bg-pink-300',
};

// Complete Pokemon data with evolution lines
export const EVOLUTION_LINES: EvolutionLine[] = [
  // Gen 1 - Kanto
  {
    id: 'bulbasaur-line',
    pokemon: [
      { id: 1, name: 'Bulbasaur', nameEs: 'Bulbasaur', types: ['grass', 'poison'], generation: 1 },
      { id: 2, name: 'Ivysaur', nameEs: 'Ivysaur', types: ['grass', 'poison'], generation: 1 },
      { id: 3, name: 'Venusaur', nameEs: 'Venusaur', types: ['grass', 'poison'], generation: 1 },
    ],
    evolutions: [
      { from: 1, to: 2, method: { type: 'level', level: 16 } },
      { from: 2, to: 3, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'charmander-line',
    pokemon: [
      { id: 4, name: 'Charmander', nameEs: 'Charmander', types: ['fire'], generation: 1 },
      { id: 5, name: 'Charmeleon', nameEs: 'Charmeleon', types: ['fire'], generation: 1 },
      { id: 6, name: 'Charizard', nameEs: 'Charizard', types: ['fire', 'flying'], generation: 1 },
    ],
    evolutions: [
      { from: 4, to: 5, method: { type: 'level', level: 16 } },
      { from: 5, to: 6, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'squirtle-line',
    pokemon: [
      { id: 7, name: 'Squirtle', nameEs: 'Squirtle', types: ['water'], generation: 1 },
      { id: 8, name: 'Wartortle', nameEs: 'Wartortle', types: ['water'], generation: 1 },
      { id: 9, name: 'Blastoise', nameEs: 'Blastoise', types: ['water'], generation: 1 },
    ],
    evolutions: [
      { from: 7, to: 8, method: { type: 'level', level: 16 } },
      { from: 8, to: 9, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'caterpie-line',
    pokemon: [
      { id: 10, name: 'Caterpie', nameEs: 'Caterpie', types: ['bug'], generation: 1 },
      { id: 11, name: 'Metapod', nameEs: 'Metapod', types: ['bug'], generation: 1 },
      { id: 12, name: 'Butterfree', nameEs: 'Butterfree', types: ['bug', 'flying'], generation: 1 },
    ],
    evolutions: [
      { from: 10, to: 11, method: { type: 'level', level: 7 } },
      { from: 11, to: 12, method: { type: 'level', level: 10 } },
    ],
  },
  {
    id: 'weedle-line',
    pokemon: [
      { id: 13, name: 'Weedle', nameEs: 'Weedle', types: ['bug', 'poison'], generation: 1 },
      { id: 14, name: 'Kakuna', nameEs: 'Kakuna', types: ['bug', 'poison'], generation: 1 },
      { id: 15, name: 'Beedrill', nameEs: 'Beedrill', types: ['bug', 'poison'], generation: 1 },
    ],
    evolutions: [
      { from: 13, to: 14, method: { type: 'level', level: 7 } },
      { from: 14, to: 15, method: { type: 'level', level: 10 } },
    ],
  },
  {
    id: 'pidgey-line',
    pokemon: [
      { id: 16, name: 'Pidgey', nameEs: 'Pidgey', types: ['normal', 'flying'], generation: 1 },
      { id: 17, name: 'Pidgeotto', nameEs: 'Pidgeotto', types: ['normal', 'flying'], generation: 1 },
      { id: 18, name: 'Pidgeot', nameEs: 'Pidgeot', types: ['normal', 'flying'], generation: 1 },
    ],
    evolutions: [
      { from: 16, to: 17, method: { type: 'level', level: 18 } },
      { from: 17, to: 18, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'rattata-line',
    pokemon: [
      { id: 19, name: 'Rattata', nameEs: 'Rattata', types: ['normal'], generation: 1 },
      { id: 20, name: 'Raticate', nameEs: 'Raticate', types: ['normal'], generation: 1 },
    ],
    evolutions: [
      { from: 19, to: 20, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'rattata-alola-line',
    pokemon: [
      { id: 1019, name: 'Rattata', nameEs: 'Rattata (Alola)', types: ['dark', 'normal'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1020, name: 'Raticate', nameEs: 'Raticate (Alola)', types: ['dark', 'normal'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 1019, to: 1020, method: { type: 'levelUp', condition: 'Nv. 20 (noche)' } },
    ],
  },
  {
    id: 'spearow-line',
    pokemon: [
      { id: 21, name: 'Spearow', nameEs: 'Spearow', types: ['normal', 'flying'], generation: 1 },
      { id: 22, name: 'Fearow', nameEs: 'Fearow', types: ['normal', 'flying'], generation: 1 },
    ],
    evolutions: [
      { from: 21, to: 22, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'ekans-line',
    pokemon: [
      { id: 23, name: 'Ekans', nameEs: 'Ekans', types: ['poison'], generation: 1 },
      { id: 24, name: 'Arbok', nameEs: 'Arbok', types: ['poison'], generation: 1 },
    ],
    evolutions: [
      { from: 23, to: 24, method: { type: 'level', level: 22 } },
    ],
  },
  {
    id: 'pichu-line',
    pokemon: [
      { id: 172, name: 'Pichu', nameEs: 'Pichu', types: ['electric'], generation: 2 },
      { id: 25, name: 'Pikachu', nameEs: 'Pikachu', types: ['electric'], generation: 1 },
      { id: 26, name: 'Raichu', nameEs: 'Raichu', types: ['electric'], generation: 1 },
    ],
    evolutions: [
      { from: 172, to: 25, method: { type: 'friendship' } },
      { from: 25, to: 26, method: { type: 'stone', stone: 'Piedra Trueno' } },
    ],
  },
  {
    id: 'raichu-alola-line',
    pokemon: [
      { id: 172, name: 'Pichu', nameEs: 'Pichu', types: ['electric'], generation: 2 },
      { id: 25, name: 'Pikachu', nameEs: 'Pikachu', types: ['electric'], generation: 1 },
      { id: 1026, name: 'Raichu', nameEs: 'Raichu (Alola)', types: ['electric', 'psychic'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 172, to: 25, method: { type: 'friendship' } },
      { from: 25, to: 1026, method: { type: 'stone', stone: 'Piedra Trueno (en Alola)' } },
    ],
  },
  {
    id: 'sandshrew-line',
    pokemon: [
      { id: 27, name: 'Sandshrew', nameEs: 'Sandshrew', types: ['ground'], generation: 1 },
      { id: 28, name: 'Sandslash', nameEs: 'Sandslash', types: ['ground'], generation: 1 },
    ],
    evolutions: [
      { from: 27, to: 28, method: { type: 'level', level: 22 } },
    ],
  },
  {
    id: 'sandshrew-alola-line',
    pokemon: [
      { id: 1027, name: 'Sandshrew', nameEs: 'Sandshrew (Alola)', types: ['ice', 'steel'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1028, name: 'Sandslash', nameEs: 'Sandslash (Alola)', types: ['ice', 'steel'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 1027, to: 1028, method: { type: 'stone', stone: 'Piedra Hielo' } },
    ],
  },
  {
    id: 'nidoran-f-line',
    pokemon: [
      { id: 29, name: 'Nidoran♀', nameEs: 'Nidoran♀', types: ['poison'], generation: 1 },
      { id: 30, name: 'Nidorina', nameEs: 'Nidorina', types: ['poison'], generation: 1 },
      { id: 31, name: 'Nidoqueen', nameEs: 'Nidoqueen', types: ['poison', 'ground'], generation: 1 },
    ],
    evolutions: [
      { from: 29, to: 30, method: { type: 'level', level: 16 } },
      { from: 30, to: 31, method: { type: 'stone', stone: 'Piedra Lunar' } },
    ],
  },
  {
    id: 'nidoran-m-line',
    pokemon: [
      { id: 32, name: 'Nidoran♂', nameEs: 'Nidoran♂', types: ['poison'], generation: 1 },
      { id: 33, name: 'Nidorino', nameEs: 'Nidorino', types: ['poison'], generation: 1 },
      { id: 34, name: 'Nidoking', nameEs: 'Nidoking', types: ['poison', 'ground'], generation: 1 },
    ],
    evolutions: [
      { from: 32, to: 33, method: { type: 'level', level: 16 } },
      { from: 33, to: 34, method: { type: 'stone', stone: 'Piedra Lunar' } },
    ],
  },
  {
    id: 'cleffa-line',
    pokemon: [
      { id: 173, name: 'Cleffa', nameEs: 'Cleffa', types: ['fairy'], generation: 2 },
      { id: 35, name: 'Clefairy', nameEs: 'Clefairy', types: ['fairy'], generation: 1 },
      { id: 36, name: 'Clefable', nameEs: 'Clefable', types: ['fairy'], generation: 1 },
    ],
    evolutions: [
      { from: 173, to: 35, method: { type: 'friendship' } },
      { from: 35, to: 36, method: { type: 'stone', stone: 'Piedra Lunar' } },
    ],
  },
  {
    id: 'vulpix-line',
    pokemon: [
      { id: 37, name: 'Vulpix', nameEs: 'Vulpix', types: ['fire'], generation: 1 },
      { id: 38, name: 'Ninetales', nameEs: 'Ninetales', types: ['fire'], generation: 1 },
    ],
    evolutions: [
      { from: 37, to: 38, method: { type: 'stone', stone: 'Piedra Fuego' } },
    ],
  },
  {
    id: 'vulpix-alola-line',
    pokemon: [
      { id: 1037, name: 'Vulpix', nameEs: 'Vulpix (Alola)', types: ['ice'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1038, name: 'Ninetales', nameEs: 'Ninetales (Alola)', types: ['ice', 'fairy'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 1037, to: 1038, method: { type: 'stone', stone: 'Piedra Hielo' } },
    ],
  },
  {
    id: 'igglybuff-line',
    pokemon: [
      { id: 174, name: 'Igglybuff', nameEs: 'Igglybuff', types: ['normal', 'fairy'], generation: 2 },
      { id: 39, name: 'Jigglypuff', nameEs: 'Jigglypuff', types: ['normal', 'fairy'], generation: 1 },
      { id: 40, name: 'Wigglytuff', nameEs: 'Wigglytuff', types: ['normal', 'fairy'], generation: 1 },
    ],
    evolutions: [
      { from: 174, to: 39, method: { type: 'friendship' } },
      { from: 39, to: 40, method: { type: 'stone', stone: 'Piedra Lunar' } },
    ],
  },
  {
    id: 'zubat-line',
    pokemon: [
      { id: 41, name: 'Zubat', nameEs: 'Zubat', types: ['poison', 'flying'], generation: 1 },
      { id: 42, name: 'Golbat', nameEs: 'Golbat', types: ['poison', 'flying'], generation: 1 },
      { id: 169, name: 'Crobat', nameEs: 'Crobat', types: ['poison', 'flying'], generation: 2 },
    ],
    evolutions: [
      { from: 41, to: 42, method: { type: 'level', level: 22 } },
      { from: 42, to: 169, method: { type: 'friendship' } },
    ],
  },
  {
    id: 'oddish-line',
    pokemon: [
      { id: 43, name: 'Oddish', nameEs: 'Oddish', types: ['grass', 'poison'], generation: 1 },
      { id: 44, name: 'Gloom', nameEs: 'Gloom', types: ['grass', 'poison'], generation: 1 },
      { id: 45, name: 'Vileplume', nameEs: 'Vileplume', types: ['grass', 'poison'], generation: 1 },
      { id: 182, name: 'Bellossom', nameEs: 'Bellossom', types: ['grass'], generation: 2 },
    ],
    evolutions: [
      { from: 43, to: 44, method: { type: 'level', level: 21 } },
      { from: 44, to: 45, method: { type: 'stone', stone: 'Piedra Hoja' } },
      { from: 44, to: 182, method: { type: 'stone', stone: 'Piedra Solar' } },
    ],
  },
  {
    id: 'paras-line',
    pokemon: [
      { id: 46, name: 'Paras', nameEs: 'Paras', types: ['bug', 'grass'], generation: 1 },
      { id: 47, name: 'Parasect', nameEs: 'Parasect', types: ['bug', 'grass'], generation: 1 },
    ],
    evolutions: [
      { from: 46, to: 47, method: { type: 'level', level: 24 } },
    ],
  },
  {
    id: 'venonat-line',
    pokemon: [
      { id: 48, name: 'Venonat', nameEs: 'Venonat', types: ['bug', 'poison'], generation: 1 },
      { id: 49, name: 'Venomoth', nameEs: 'Venomoth', types: ['bug', 'poison'], generation: 1 },
    ],
    evolutions: [
      { from: 48, to: 49, method: { type: 'level', level: 31 } },
    ],
  },
  {
    id: 'diglett-line',
    pokemon: [
      { id: 50, name: 'Diglett', nameEs: 'Diglett', types: ['ground'], generation: 1 },
      { id: 51, name: 'Dugtrio', nameEs: 'Dugtrio', types: ['ground'], generation: 1 },
    ],
    evolutions: [
      { from: 50, to: 51, method: { type: 'level', level: 26 } },
    ],
  },
  {
    id: 'diglett-alola-line',
    pokemon: [
      { id: 1050, name: 'Diglett', nameEs: 'Diglett (Alola)', types: ['ground', 'steel'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1051, name: 'Dugtrio', nameEs: 'Dugtrio (Alola)', types: ['ground', 'steel'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 1050, to: 1051, method: { type: 'level', level: 26 } },
    ],
  },
  {
    id: 'meowth-line',
    pokemon: [
      { id: 52, name: 'Meowth', nameEs: 'Meowth', types: ['normal'], generation: 1 },
      { id: 53, name: 'Persian', nameEs: 'Persian', types: ['normal'], generation: 1 },
    ],
    evolutions: [
      { from: 52, to: 53, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'meowth-alola-line',
    pokemon: [
      { id: 1052, name: 'Meowth', nameEs: 'Meowth (Alola)', types: ['dark'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1053, name: 'Persian', nameEs: 'Persian (Alola)', types: ['dark'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 1052, to: 1053, method: { type: 'friendship' } },
    ],
  },
  {
    id: 'meowth-galar-line',
    pokemon: [
      { id: 2052, name: 'Meowth', nameEs: 'Meowth (Galar)', types: ['steel'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 863, name: 'Perrserker', nameEs: 'Perrserker', types: ['steel'], generation: 8 },
    ],
    evolutions: [
      { from: 2052, to: 863, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'psyduck-line',
    pokemon: [
      { id: 54, name: 'Psyduck', nameEs: 'Psyduck', types: ['water'], generation: 1 },
      { id: 55, name: 'Golduck', nameEs: 'Golduck', types: ['water'], generation: 1 },
    ],
    evolutions: [
      { from: 54, to: 55, method: { type: 'level', level: 33 } },
    ],
  },
  {
    id: 'mankey-line',
    pokemon: [
      { id: 56, name: 'Mankey', nameEs: 'Mankey', types: ['fighting'], generation: 1 },
      { id: 57, name: 'Primeape', nameEs: 'Primeape', types: ['fighting'], generation: 1 },
    ],
    evolutions: [
      { from: 56, to: 57, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'growlithe-line',
    pokemon: [
      { id: 58, name: 'Growlithe', nameEs: 'Growlithe', types: ['fire'], generation: 1 },
      { id: 59, name: 'Arcanine', nameEs: 'Arcanine', types: ['fire'], generation: 1 },
    ],
    evolutions: [
      { from: 58, to: 59, method: { type: 'stone', stone: 'Piedra Fuego' } },
    ],
  },
  {
    id: 'poliwag-line',
    pokemon: [
      { id: 60, name: 'Poliwag', nameEs: 'Poliwag', types: ['water'], generation: 1 },
      { id: 61, name: 'Poliwhirl', nameEs: 'Poliwhirl', types: ['water'], generation: 1 },
      { id: 62, name: 'Poliwrath', nameEs: 'Poliwrath', types: ['water', 'fighting'], generation: 1 },
      { id: 186, name: 'Politoed', nameEs: 'Politoed', types: ['water'], generation: 2 },
    ],
    evolutions: [
      { from: 60, to: 61, method: { type: 'level', level: 25 } },
      { from: 61, to: 62, method: { type: 'stone', stone: 'Piedra Agua' } },
      { from: 61, to: 186, method: { type: 'trade', item: 'Roca del Rey' } },
    ],
  },
  {
    id: 'abra-line',
    pokemon: [
      { id: 63, name: 'Abra', nameEs: 'Abra', types: ['psychic'], generation: 1 },
      { id: 64, name: 'Kadabra', nameEs: 'Kadabra', types: ['psychic'], generation: 1 },
      { id: 65, name: 'Alakazam', nameEs: 'Alakazam', types: ['psychic'], generation: 1 },
    ],
    evolutions: [
      { from: 63, to: 64, method: { type: 'level', level: 16 } },
      { from: 64, to: 65, method: { type: 'trade' } },
    ],
  },
  {
    id: 'machop-line',
    pokemon: [
      { id: 66, name: 'Machop', nameEs: 'Machop', types: ['fighting'], generation: 1 },
      { id: 67, name: 'Machoke', nameEs: 'Machoke', types: ['fighting'], generation: 1 },
      { id: 68, name: 'Machamp', nameEs: 'Machamp', types: ['fighting'], generation: 1 },
    ],
    evolutions: [
      { from: 66, to: 67, method: { type: 'level', level: 28 } },
      { from: 67, to: 68, method: { type: 'trade' } },
    ],
  },
  {
    id: 'bellsprout-line',
    pokemon: [
      { id: 69, name: 'Bellsprout', nameEs: 'Bellsprout', types: ['grass', 'poison'], generation: 1 },
      { id: 70, name: 'Weepinbell', nameEs: 'Weepinbell', types: ['grass', 'poison'], generation: 1 },
      { id: 71, name: 'Victreebel', nameEs: 'Victreebel', types: ['grass', 'poison'], generation: 1 },
    ],
    evolutions: [
      { from: 69, to: 70, method: { type: 'level', level: 21 } },
      { from: 70, to: 71, method: { type: 'stone', stone: 'Piedra Hoja' } },
    ],
  },
  {
    id: 'tentacool-line',
    pokemon: [
      { id: 72, name: 'Tentacool', nameEs: 'Tentacool', types: ['water', 'poison'], generation: 1 },
      { id: 73, name: 'Tentacruel', nameEs: 'Tentacruel', types: ['water', 'poison'], generation: 1 },
    ],
    evolutions: [
      { from: 72, to: 73, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'geodude-line',
    pokemon: [
      { id: 74, name: 'Geodude', nameEs: 'Geodude', types: ['rock', 'ground'], generation: 1 },
      { id: 75, name: 'Graveler', nameEs: 'Graveler', types: ['rock', 'ground'], generation: 1 },
      { id: 76, name: 'Golem', nameEs: 'Golem', types: ['rock', 'ground'], generation: 1 },
    ],
    evolutions: [
      { from: 74, to: 75, method: { type: 'level', level: 25 } },
      { from: 75, to: 76, method: { type: 'trade' } },
    ],
  },
  {
    id: 'geodude-alola-line',
    pokemon: [
      { id: 1074, name: 'Geodude', nameEs: 'Geodude (Alola)', types: ['rock', 'electric'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1075, name: 'Graveler', nameEs: 'Graveler (Alola)', types: ['rock', 'electric'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1076, name: 'Golem', nameEs: 'Golem (Alola)', types: ['rock', 'electric'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 1074, to: 1075, method: { type: 'level', level: 25 } },
      { from: 1075, to: 1076, method: { type: 'trade' } },
    ],
  },
  {
    id: 'ponyta-line',
    pokemon: [
      { id: 77, name: 'Ponyta', nameEs: 'Ponyta', types: ['fire'], generation: 1 },
      { id: 78, name: 'Rapidash', nameEs: 'Rapidash', types: ['fire'], generation: 1 },
    ],
    evolutions: [
      { from: 77, to: 78, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'ponyta-galar-line',
    pokemon: [
      { id: 2077, name: 'Ponyta', nameEs: 'Ponyta (Galar)', types: ['psychic'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 2078, name: 'Rapidash', nameEs: 'Rapidash (Galar)', types: ['psychic', 'fairy'], generation: 8, isRegionalForm: true, region: 'Galar' },
    ],
    evolutions: [
      { from: 2077, to: 2078, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'slowpoke-line',
    pokemon: [
      { id: 79, name: 'Slowpoke', nameEs: 'Slowpoke', types: ['water', 'psychic'], generation: 1 },
      { id: 80, name: 'Slowbro', nameEs: 'Slowbro', types: ['water', 'psychic'], generation: 1 },
      { id: 199, name: 'Slowking', nameEs: 'Slowking', types: ['water', 'psychic'], generation: 2 },
    ],
    evolutions: [
      { from: 79, to: 80, method: { type: 'level', level: 37 } },
      { from: 79, to: 199, method: { type: 'trade', item: 'Roca del Rey' } },
    ],
  },
  {
    id: 'slowpoke-galar-line',
    pokemon: [
      { id: 2079, name: 'Slowpoke', nameEs: 'Slowpoke (Galar)', types: ['psychic'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 2080, name: 'Slowbro', nameEs: 'Slowbro (Galar)', types: ['poison', 'psychic'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 2199, name: 'Slowking', nameEs: 'Slowking (Galar)', types: ['poison', 'psychic'], generation: 8, isRegionalForm: true, region: 'Galar' },
    ],
    evolutions: [
      { from: 2079, to: 2080, method: { type: 'other', condition: 'Usar Brazal Galanuez' } },
      { from: 2079, to: 2199, method: { type: 'other', condition: 'Usar Corona Galanuez' } },
    ],
  },
  {
    id: 'magnemite-line',
    pokemon: [
      { id: 81, name: 'Magnemite', nameEs: 'Magnemite', types: ['electric', 'steel'], generation: 1 },
      { id: 82, name: 'Magneton', nameEs: 'Magneton', types: ['electric', 'steel'], generation: 1 },
      { id: 462, name: 'Magnezone', nameEs: 'Magnezone', types: ['electric', 'steel'], generation: 4 },
    ],
    evolutions: [
      { from: 81, to: 82, method: { type: 'level', level: 30 } },
      { from: 82, to: 462, method: { type: 'other', condition: 'Subir nivel en zona magnética' } },
    ],
  },
  {
    id: 'farfetchd-line',
    pokemon: [
      { id: 83, name: "Farfetch'd", nameEs: "Farfetch'd", types: ['normal', 'flying'], generation: 1 },
    ],
    evolutions: [],
  },
  {
    id: 'farfetchd-galar-line',
    pokemon: [
      { id: 2083, name: "Farfetch'd", nameEs: "Farfetch'd (Galar)", types: ['fighting'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 865, name: 'Sirfetchd', nameEs: "Sirfetch'd", types: ['fighting'], generation: 8 },
    ],
    evolutions: [
      { from: 2083, to: 865, method: { type: 'other', condition: '3 golpes críticos en un combate' } },
    ],
  },
  {
    id: 'doduo-line',
    pokemon: [
      { id: 84, name: 'Doduo', nameEs: 'Doduo', types: ['normal', 'flying'], generation: 1 },
      { id: 85, name: 'Dodrio', nameEs: 'Dodrio', types: ['normal', 'flying'], generation: 1 },
    ],
    evolutions: [
      { from: 84, to: 85, method: { type: 'level', level: 31 } },
    ],
  },
  {
    id: 'seel-line',
    pokemon: [
      { id: 86, name: 'Seel', nameEs: 'Seel', types: ['water'], generation: 1 },
      { id: 87, name: 'Dewgong', nameEs: 'Dewgong', types: ['water', 'ice'], generation: 1 },
    ],
    evolutions: [
      { from: 86, to: 87, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'grimer-line',
    pokemon: [
      { id: 88, name: 'Grimer', nameEs: 'Grimer', types: ['poison'], generation: 1 },
      { id: 89, name: 'Muk', nameEs: 'Muk', types: ['poison'], generation: 1 },
    ],
    evolutions: [
      { from: 88, to: 89, method: { type: 'level', level: 38 } },
    ],
  },
  {
    id: 'grimer-alola-line',
    pokemon: [
      { id: 1088, name: 'Grimer', nameEs: 'Grimer (Alola)', types: ['poison', 'dark'], generation: 7, isRegionalForm: true, region: 'Alola' },
      { id: 1089, name: 'Muk', nameEs: 'Muk (Alola)', types: ['poison', 'dark'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 1088, to: 1089, method: { type: 'level', level: 38 } },
    ],
  },
  {
    id: 'shellder-line',
    pokemon: [
      { id: 90, name: 'Shellder', nameEs: 'Shellder', types: ['water'], generation: 1 },
      { id: 91, name: 'Cloyster', nameEs: 'Cloyster', types: ['water', 'ice'], generation: 1 },
    ],
    evolutions: [
      { from: 90, to: 91, method: { type: 'stone', stone: 'Piedra Agua' } },
    ],
  },
  {
    id: 'gastly-line',
    pokemon: [
      { id: 92, name: 'Gastly', nameEs: 'Gastly', types: ['ghost', 'poison'], generation: 1 },
      { id: 93, name: 'Haunter', nameEs: 'Haunter', types: ['ghost', 'poison'], generation: 1 },
      { id: 94, name: 'Gengar', nameEs: 'Gengar', types: ['ghost', 'poison'], generation: 1 },
    ],
    evolutions: [
      { from: 92, to: 93, method: { type: 'level', level: 25 } },
      { from: 93, to: 94, method: { type: 'trade' } },
    ],
  },
  {
    id: 'onix-line',
    pokemon: [
      { id: 95, name: 'Onix', nameEs: 'Onix', types: ['rock', 'ground'], generation: 1 },
      { id: 208, name: 'Steelix', nameEs: 'Steelix', types: ['steel', 'ground'], generation: 2 },
    ],
    evolutions: [
      { from: 95, to: 208, method: { type: 'trade', item: 'Revestimiento Met.' } },
    ],
  },
  {
    id: 'drowzee-line',
    pokemon: [
      { id: 96, name: 'Drowzee', nameEs: 'Drowzee', types: ['psychic'], generation: 1 },
      { id: 97, name: 'Hypno', nameEs: 'Hypno', types: ['psychic'], generation: 1 },
    ],
    evolutions: [
      { from: 96, to: 97, method: { type: 'level', level: 26 } },
    ],
  },
  {
    id: 'krabby-line',
    pokemon: [
      { id: 98, name: 'Krabby', nameEs: 'Krabby', types: ['water'], generation: 1 },
      { id: 99, name: 'Kingler', nameEs: 'Kingler', types: ['water'], generation: 1 },
    ],
    evolutions: [
      { from: 98, to: 99, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'voltorb-line',
    pokemon: [
      { id: 100, name: 'Voltorb', nameEs: 'Voltorb', types: ['electric'], generation: 1 },
      { id: 101, name: 'Electrode', nameEs: 'Electrode', types: ['electric'], generation: 1 },
    ],
    evolutions: [
      { from: 100, to: 101, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'exeggcute-line',
    pokemon: [
      { id: 102, name: 'Exeggcute', nameEs: 'Exeggcute', types: ['grass', 'psychic'], generation: 1 },
      { id: 103, name: 'Exeggutor', nameEs: 'Exeggutor', types: ['grass', 'psychic'], generation: 1 },
    ],
    evolutions: [
      { from: 102, to: 103, method: { type: 'stone', stone: 'Piedra Hoja' } },
    ],
  },
  {
    id: 'exeggutor-alola-line',
    pokemon: [
      { id: 102, name: 'Exeggcute', nameEs: 'Exeggcute', types: ['grass', 'psychic'], generation: 1 },
      { id: 1103, name: 'Exeggutor', nameEs: 'Exeggutor (Alola)', types: ['grass', 'dragon'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 102, to: 1103, method: { type: 'stone', stone: 'Piedra Hoja (en Alola)' } },
    ],
  },
  {
    id: 'cubone-line',
    pokemon: [
      { id: 104, name: 'Cubone', nameEs: 'Cubone', types: ['ground'], generation: 1 },
      { id: 105, name: 'Marowak', nameEs: 'Marowak', types: ['ground'], generation: 1 },
    ],
    evolutions: [
      { from: 104, to: 105, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'marowak-alola-line',
    pokemon: [
      { id: 104, name: 'Cubone', nameEs: 'Cubone', types: ['ground'], generation: 1 },
      { id: 1105, name: 'Marowak', nameEs: 'Marowak (Alola)', types: ['fire', 'ghost'], generation: 7, isRegionalForm: true, region: 'Alola' },
    ],
    evolutions: [
      { from: 104, to: 1105, method: { type: 'levelUp', condition: 'Nv. 28 (noche, en Alola)' } },
    ],
  },
  {
    id: 'tyrogue-line',
    pokemon: [
      { id: 236, name: 'Tyrogue', nameEs: 'Tyrogue', types: ['fighting'], generation: 2 },
      { id: 106, name: 'Hitmonlee', nameEs: 'Hitmonlee', types: ['fighting'], generation: 1 },
      { id: 107, name: 'Hitmonchan', nameEs: 'Hitmonchan', types: ['fighting'], generation: 1 },
      { id: 237, name: 'Hitmontop', nameEs: 'Hitmontop', types: ['fighting'], generation: 2 },
    ],
    evolutions: [
      { from: 236, to: 106, method: { type: 'levelUp', condition: 'Nv. 20 (Ataque > Defensa)' } },
      { from: 236, to: 107, method: { type: 'levelUp', condition: 'Nv. 20 (Ataque < Defensa)' } },
      { from: 236, to: 237, method: { type: 'levelUp', condition: 'Nv. 20 (Ataque = Defensa)' } },
    ],
  },
  {
    id: 'lickitung-line',
    pokemon: [
      { id: 108, name: 'Lickitung', nameEs: 'Lickitung', types: ['normal'], generation: 1 },
      { id: 463, name: 'Lickilicky', nameEs: 'Lickilicky', types: ['normal'], generation: 4 },
    ],
    evolutions: [
      { from: 108, to: 463, method: { type: 'levelUp', condition: 'Subir nivel con Desenrollar' } },
    ],
  },
  {
    id: 'koffing-line',
    pokemon: [
      { id: 109, name: 'Koffing', nameEs: 'Koffing', types: ['poison'], generation: 1 },
      { id: 110, name: 'Weezing', nameEs: 'Weezing', types: ['poison'], generation: 1 },
    ],
    evolutions: [
      { from: 109, to: 110, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'weezing-galar-line',
    pokemon: [
      { id: 109, name: 'Koffing', nameEs: 'Koffing', types: ['poison'], generation: 1 },
      { id: 2110, name: 'Weezing', nameEs: 'Weezing (Galar)', types: ['poison', 'fairy'], generation: 8, isRegionalForm: true, region: 'Galar' },
    ],
    evolutions: [
      { from: 109, to: 2110, method: { type: 'levelUp', condition: 'Nv. 35 (en Galar)' } },
    ],
  },
  {
    id: 'rhyhorn-line',
    pokemon: [
      { id: 111, name: 'Rhyhorn', nameEs: 'Rhyhorn', types: ['ground', 'rock'], generation: 1 },
      { id: 112, name: 'Rhydon', nameEs: 'Rhydon', types: ['ground', 'rock'], generation: 1 },
      { id: 464, name: 'Rhyperior', nameEs: 'Rhyperior', types: ['ground', 'rock'], generation: 4 },
    ],
    evolutions: [
      { from: 111, to: 112, method: { type: 'level', level: 42 } },
      { from: 112, to: 464, method: { type: 'trade', item: 'Protector' } },
    ],
  },
  {
    id: 'happiny-line',
    pokemon: [
      { id: 440, name: 'Happiny', nameEs: 'Happiny', types: ['normal'], generation: 4 },
      { id: 113, name: 'Chansey', nameEs: 'Chansey', types: ['normal'], generation: 1 },
      { id: 242, name: 'Blissey', nameEs: 'Blissey', types: ['normal'], generation: 2 },
    ],
    evolutions: [
      { from: 440, to: 113, method: { type: 'other', condition: 'Subir nivel con Piedra Oval (día)' } },
      { from: 113, to: 242, method: { type: 'friendship' } },
    ],
  },
  {
    id: 'tangela-line',
    pokemon: [
      { id: 114, name: 'Tangela', nameEs: 'Tangela', types: ['grass'], generation: 1 },
      { id: 465, name: 'Tangrowth', nameEs: 'Tangrowth', types: ['grass'], generation: 4 },
    ],
    evolutions: [
      { from: 114, to: 465, method: { type: 'levelUp', condition: 'Subir nivel con Poder Pasado' } },
    ],
  },
  {
    id: 'kangaskhan',
    pokemon: [
      { id: 115, name: 'Kangaskhan', nameEs: 'Kangaskhan', types: ['normal'], generation: 1 },
    ],
    evolutions: [],
  },
  {
    id: 'horsea-line',
    pokemon: [
      { id: 116, name: 'Horsea', nameEs: 'Horsea', types: ['water'], generation: 1 },
      { id: 117, name: 'Seadra', nameEs: 'Seadra', types: ['water'], generation: 1 },
      { id: 230, name: 'Kingdra', nameEs: 'Kingdra', types: ['water', 'dragon'], generation: 2 },
    ],
    evolutions: [
      { from: 116, to: 117, method: { type: 'level', level: 32 } },
      { from: 117, to: 230, method: { type: 'trade', item: 'Escama Dragón' } },
    ],
  },
  {
    id: 'goldeen-line',
    pokemon: [
      { id: 118, name: 'Goldeen', nameEs: 'Goldeen', types: ['water'], generation: 1 },
      { id: 119, name: 'Seaking', nameEs: 'Seaking', types: ['water'], generation: 1 },
    ],
    evolutions: [
      { from: 118, to: 119, method: { type: 'level', level: 33 } },
    ],
  },
  {
    id: 'staryu-line',
    pokemon: [
      { id: 120, name: 'Staryu', nameEs: 'Staryu', types: ['water'], generation: 1 },
      { id: 121, name: 'Starmie', nameEs: 'Starmie', types: ['water', 'psychic'], generation: 1 },
    ],
    evolutions: [
      { from: 120, to: 121, method: { type: 'stone', stone: 'Piedra Agua' } },
    ],
  },
  {
    id: 'mrmime-line',
    pokemon: [
      { id: 439, name: 'Mime Jr.', nameEs: 'Mime Jr.', types: ['psychic', 'fairy'], generation: 4 },
      { id: 122, name: 'Mr. Mime', nameEs: 'Mr. Mime', types: ['psychic', 'fairy'], generation: 1 },
    ],
    evolutions: [
      { from: 439, to: 122, method: { type: 'levelUp', condition: 'Subir nivel con Imitación' } },
    ],
  },
  {
    id: 'mrmime-galar-line',
    pokemon: [
      { id: 439, name: 'Mime Jr.', nameEs: 'Mime Jr.', types: ['psychic', 'fairy'], generation: 4 },
      { id: 2122, name: 'Mr. Mime', nameEs: 'Mr. Mime (Galar)', types: ['ice', 'psychic'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 866, name: 'Mr. Rime', nameEs: 'Mr. Rime', types: ['ice', 'psychic'], generation: 8 },
    ],
    evolutions: [
      { from: 439, to: 2122, method: { type: 'levelUp', condition: 'Subir nivel con Imitación (en Galar)' } },
      { from: 2122, to: 866, method: { type: 'level', level: 42 } },
    ],
  },
  {
    id: 'scyther-line',
    pokemon: [
      { id: 123, name: 'Scyther', nameEs: 'Scyther', types: ['bug', 'flying'], generation: 1 },
      { id: 212, name: 'Scizor', nameEs: 'Scizor', types: ['bug', 'steel'], generation: 2 },
    ],
    evolutions: [
      { from: 123, to: 212, method: { type: 'trade', item: 'Revestimiento Met.' } },
    ],
  },
  {
    id: 'smoochum-line',
    pokemon: [
      { id: 238, name: 'Smoochum', nameEs: 'Smoochum', types: ['ice', 'psychic'], generation: 2 },
      { id: 124, name: 'Jynx', nameEs: 'Jynx', types: ['ice', 'psychic'], generation: 1 },
    ],
    evolutions: [
      { from: 238, to: 124, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'elekid-line',
    pokemon: [
      { id: 239, name: 'Elekid', nameEs: 'Elekid', types: ['electric'], generation: 2 },
      { id: 125, name: 'Electabuzz', nameEs: 'Electabuzz', types: ['electric'], generation: 1 },
      { id: 466, name: 'Electivire', nameEs: 'Electivire', types: ['electric'], generation: 4 },
    ],
    evolutions: [
      { from: 239, to: 125, method: { type: 'level', level: 30 } },
      { from: 125, to: 466, method: { type: 'trade', item: 'Electrizador' } },
    ],
  },
  {
    id: 'magby-line',
    pokemon: [
      { id: 240, name: 'Magby', nameEs: 'Magby', types: ['fire'], generation: 2 },
      { id: 126, name: 'Magmar', nameEs: 'Magmar', types: ['fire'], generation: 1 },
      { id: 467, name: 'Magmortar', nameEs: 'Magmortar', types: ['fire'], generation: 4 },
    ],
    evolutions: [
      { from: 240, to: 126, method: { type: 'level', level: 30 } },
      { from: 126, to: 467, method: { type: 'trade', item: 'Magmatizador' } },
    ],
  },
  {
    id: 'pinsir',
    pokemon: [
      { id: 127, name: 'Pinsir', nameEs: 'Pinsir', types: ['bug'], generation: 1 },
    ],
    evolutions: [],
  },
  {
    id: 'tauros',
    pokemon: [
      { id: 128, name: 'Tauros', nameEs: 'Tauros', types: ['normal'], generation: 1 },
    ],
    evolutions: [],
  },
  {
    id: 'magikarp-line',
    pokemon: [
      { id: 129, name: 'Magikarp', nameEs: 'Magikarp', types: ['water'], generation: 1 },
      { id: 130, name: 'Gyarados', nameEs: 'Gyarados', types: ['water', 'flying'], generation: 1 },
    ],
    evolutions: [
      { from: 129, to: 130, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'lapras',
    pokemon: [
      { id: 131, name: 'Lapras', nameEs: 'Lapras', types: ['water', 'ice'], generation: 1 },
    ],
    evolutions: [],
  },
  {
    id: 'ditto',
    pokemon: [
      { id: 132, name: 'Ditto', nameEs: 'Ditto', types: ['normal'], generation: 1 },
    ],
    evolutions: [],
  },
  {
    id: 'eevee-line',
    pokemon: [
      { id: 133, name: 'Eevee', nameEs: 'Eevee', types: ['normal'], generation: 1 },
      { id: 134, name: 'Vaporeon', nameEs: 'Vaporeon', types: ['water'], generation: 1 },
      { id: 135, name: 'Jolteon', nameEs: 'Jolteon', types: ['electric'], generation: 1 },
      { id: 136, name: 'Flareon', nameEs: 'Flareon', types: ['fire'], generation: 1 },
      { id: 196, name: 'Espeon', nameEs: 'Espeon', types: ['psychic'], generation: 2 },
      { id: 197, name: 'Umbreon', nameEs: 'Umbreon', types: ['dark'], generation: 2 },
      { id: 470, name: 'Leafeon', nameEs: 'Leafeon', types: ['grass'], generation: 4 },
      { id: 471, name: 'Glaceon', nameEs: 'Glaceon', types: ['ice'], generation: 4 },
      { id: 700, name: 'Sylveon', nameEs: 'Sylveon', types: ['fairy'], generation: 6 },
    ],
    evolutions: [
      { from: 133, to: 134, method: { type: 'stone', stone: 'Piedra Agua' } },
      { from: 133, to: 135, method: { type: 'stone', stone: 'Piedra Trueno' } },
      { from: 133, to: 136, method: { type: 'stone', stone: 'Piedra Fuego' } },
      { from: 133, to: 196, method: { type: 'friendship', time: 'day' } },
      { from: 133, to: 197, method: { type: 'friendship', time: 'night' } },
      { from: 133, to: 470, method: { type: 'stone', stone: 'Piedra Hoja' } },
      { from: 133, to: 471, method: { type: 'stone', stone: 'Piedra Hielo' } },
      { from: 133, to: 700, method: { type: 'other', condition: 'Amistad + mov. Hada + Caricias' } },
    ],
  },
  {
    id: 'porygon-line',
    pokemon: [
      { id: 137, name: 'Porygon', nameEs: 'Porygon', types: ['normal'], generation: 1 },
      { id: 233, name: 'Porygon2', nameEs: 'Porygon2', types: ['normal'], generation: 2 },
      { id: 474, name: 'Porygon-Z', nameEs: 'Porygon-Z', types: ['normal'], generation: 4 },
    ],
    evolutions: [
      { from: 137, to: 233, method: { type: 'trade', item: 'Mejora' } },
      { from: 233, to: 474, method: { type: 'trade', item: 'Disc. Extraño' } },
    ],
  },
  {
    id: 'omanyte-line',
    pokemon: [
      { id: 138, name: 'Omanyte', nameEs: 'Omanyte', types: ['rock', 'water'], generation: 1 },
      { id: 139, name: 'Omastar', nameEs: 'Omastar', types: ['rock', 'water'], generation: 1 },
    ],
    evolutions: [
      { from: 138, to: 139, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'kabuto-line',
    pokemon: [
      { id: 140, name: 'Kabuto', nameEs: 'Kabuto', types: ['rock', 'water'], generation: 1 },
      { id: 141, name: 'Kabutops', nameEs: 'Kabutops', types: ['rock', 'water'], generation: 1 },
    ],
    evolutions: [
      { from: 140, to: 141, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'aerodactyl',
    pokemon: [
      { id: 142, name: 'Aerodactyl', nameEs: 'Aerodactyl', types: ['rock', 'flying'], generation: 1 },
    ],
    evolutions: [],
  },
  {
    id: 'munchlax-line',
    pokemon: [
      { id: 446, name: 'Munchlax', nameEs: 'Munchlax', types: ['normal'], generation: 4 },
      { id: 143, name: 'Snorlax', nameEs: 'Snorlax', types: ['normal'], generation: 1 },
    ],
    evolutions: [
      { from: 446, to: 143, method: { type: 'friendship' } },
    ],
  },
  {
    id: 'dratini-line',
    pokemon: [
      { id: 147, name: 'Dratini', nameEs: 'Dratini', types: ['dragon'], generation: 1 },
      { id: 148, name: 'Dragonair', nameEs: 'Dragonair', types: ['dragon'], generation: 1 },
      { id: 149, name: 'Dragonite', nameEs: 'Dragonite', types: ['dragon', 'flying'], generation: 1 },
    ],
    evolutions: [
      { from: 147, to: 148, method: { type: 'level', level: 30 } },
      { from: 148, to: 149, method: { type: 'level', level: 55 } },
    ],
  },
  
  // Gen 2 - Johto
  {
    id: 'chikorita-line',
    pokemon: [
      { id: 152, name: 'Chikorita', nameEs: 'Chikorita', types: ['grass'], generation: 2 },
      { id: 153, name: 'Bayleef', nameEs: 'Bayleef', types: ['grass'], generation: 2 },
      { id: 154, name: 'Meganium', nameEs: 'Meganium', types: ['grass'], generation: 2 },
    ],
    evolutions: [
      { from: 152, to: 153, method: { type: 'level', level: 16 } },
      { from: 153, to: 154, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'cyndaquil-line',
    pokemon: [
      { id: 155, name: 'Cyndaquil', nameEs: 'Cyndaquil', types: ['fire'], generation: 2 },
      { id: 156, name: 'Quilava', nameEs: 'Quilava', types: ['fire'], generation: 2 },
      { id: 157, name: 'Typhlosion', nameEs: 'Typhlosion', types: ['fire'], generation: 2 },
    ],
    evolutions: [
      { from: 155, to: 156, method: { type: 'level', level: 14 } },
      { from: 156, to: 157, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'totodile-line',
    pokemon: [
      { id: 158, name: 'Totodile', nameEs: 'Totodile', types: ['water'], generation: 2 },
      { id: 159, name: 'Croconaw', nameEs: 'Croconaw', types: ['water'], generation: 2 },
      { id: 160, name: 'Feraligatr', nameEs: 'Feraligatr', types: ['water'], generation: 2 },
    ],
    evolutions: [
      { from: 158, to: 159, method: { type: 'level', level: 18 } },
      { from: 159, to: 160, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'sentret-line',
    pokemon: [
      { id: 161, name: 'Sentret', nameEs: 'Sentret', types: ['normal'], generation: 2 },
      { id: 162, name: 'Furret', nameEs: 'Furret', types: ['normal'], generation: 2 },
    ],
    evolutions: [
      { from: 161, to: 162, method: { type: 'level', level: 15 } },
    ],
  },
  {
    id: 'hoothoot-line',
    pokemon: [
      { id: 163, name: 'Hoothoot', nameEs: 'Hoothoot', types: ['normal', 'flying'], generation: 2 },
      { id: 164, name: 'Noctowl', nameEs: 'Noctowl', types: ['normal', 'flying'], generation: 2 },
    ],
    evolutions: [
      { from: 163, to: 164, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'ledyba-line',
    pokemon: [
      { id: 165, name: 'Ledyba', nameEs: 'Ledyba', types: ['bug', 'flying'], generation: 2 },
      { id: 166, name: 'Ledian', nameEs: 'Ledian', types: ['bug', 'flying'], generation: 2 },
    ],
    evolutions: [
      { from: 165, to: 166, method: { type: 'level', level: 18 } },
    ],
  },
  {
    id: 'spinarak-line',
    pokemon: [
      { id: 167, name: 'Spinarak', nameEs: 'Spinarak', types: ['bug', 'poison'], generation: 2 },
      { id: 168, name: 'Ariados', nameEs: 'Ariados', types: ['bug', 'poison'], generation: 2 },
    ],
    evolutions: [
      { from: 167, to: 168, method: { type: 'level', level: 22 } },
    ],
  },
  {
    id: 'chinchou-line',
    pokemon: [
      { id: 170, name: 'Chinchou', nameEs: 'Chinchou', types: ['water', 'electric'], generation: 2 },
      { id: 171, name: 'Lanturn', nameEs: 'Lanturn', types: ['water', 'electric'], generation: 2 },
    ],
    evolutions: [
      { from: 170, to: 171, method: { type: 'level', level: 27 } },
    ],
  },
  {
    id: 'togepi-line',
    pokemon: [
      { id: 175, name: 'Togepi', nameEs: 'Togepi', types: ['fairy'], generation: 2 },
      { id: 176, name: 'Togetic', nameEs: 'Togetic', types: ['fairy', 'flying'], generation: 2 },
      { id: 468, name: 'Togekiss', nameEs: 'Togekiss', types: ['fairy', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 175, to: 176, method: { type: 'friendship' } },
      { from: 176, to: 468, method: { type: 'stone', stone: 'Piedra Día' } },
    ],
  },
  {
    id: 'natu-line',
    pokemon: [
      { id: 177, name: 'Natu', nameEs: 'Natu', types: ['psychic', 'flying'], generation: 2 },
      { id: 178, name: 'Xatu', nameEs: 'Xatu', types: ['psychic', 'flying'], generation: 2 },
    ],
    evolutions: [
      { from: 177, to: 178, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'mareep-line',
    pokemon: [
      { id: 179, name: 'Mareep', nameEs: 'Mareep', types: ['electric'], generation: 2 },
      { id: 180, name: 'Flaaffy', nameEs: 'Flaaffy', types: ['electric'], generation: 2 },
      { id: 181, name: 'Ampharos', nameEs: 'Ampharos', types: ['electric'], generation: 2 },
    ],
    evolutions: [
      { from: 179, to: 180, method: { type: 'level', level: 15 } },
      { from: 180, to: 181, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'azurill-line',
    pokemon: [
      { id: 298, name: 'Azurill', nameEs: 'Azurill', types: ['normal', 'fairy'], generation: 3 },
      { id: 183, name: 'Marill', nameEs: 'Marill', types: ['water', 'fairy'], generation: 2 },
      { id: 184, name: 'Azumarill', nameEs: 'Azumarill', types: ['water', 'fairy'], generation: 2 },
    ],
    evolutions: [
      { from: 298, to: 183, method: { type: 'friendship' } },
      { from: 183, to: 184, method: { type: 'level', level: 18 } },
    ],
  },
  {
    id: 'bonsly-line',
    pokemon: [
      { id: 438, name: 'Bonsly', nameEs: 'Bonsly', types: ['rock'], generation: 4 },
      { id: 185, name: 'Sudowoodo', nameEs: 'Sudowoodo', types: ['rock'], generation: 2 },
    ],
    evolutions: [
      { from: 438, to: 185, method: { type: 'levelUp', condition: 'Subir nivel con Imitación' } },
    ],
  },
  {
    id: 'hoppip-line',
    pokemon: [
      { id: 187, name: 'Hoppip', nameEs: 'Hoppip', types: ['grass', 'flying'], generation: 2 },
      { id: 188, name: 'Skiploom', nameEs: 'Skiploom', types: ['grass', 'flying'], generation: 2 },
      { id: 189, name: 'Jumpluff', nameEs: 'Jumpluff', types: ['grass', 'flying'], generation: 2 },
    ],
    evolutions: [
      { from: 187, to: 188, method: { type: 'level', level: 18 } },
      { from: 188, to: 189, method: { type: 'level', level: 27 } },
    ],
  },
  {
    id: 'aipom-line',
    pokemon: [
      { id: 190, name: 'Aipom', nameEs: 'Aipom', types: ['normal'], generation: 2 },
      { id: 424, name: 'Ambipom', nameEs: 'Ambipom', types: ['normal'], generation: 4 },
    ],
    evolutions: [
      { from: 190, to: 424, method: { type: 'levelUp', condition: 'Subir nivel con Doble Golpe' } },
    ],
  },
  {
    id: 'sunkern-line',
    pokemon: [
      { id: 191, name: 'Sunkern', nameEs: 'Sunkern', types: ['grass'], generation: 2 },
      { id: 192, name: 'Sunflora', nameEs: 'Sunflora', types: ['grass'], generation: 2 },
    ],
    evolutions: [
      { from: 191, to: 192, method: { type: 'stone', stone: 'Piedra Solar' } },
    ],
  },
  {
    id: 'yanma-line',
    pokemon: [
      { id: 193, name: 'Yanma', nameEs: 'Yanma', types: ['bug', 'flying'], generation: 2 },
      { id: 469, name: 'Yanmega', nameEs: 'Yanmega', types: ['bug', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 193, to: 469, method: { type: 'levelUp', condition: 'Subir nivel con Poder Pasado' } },
    ],
  },
  {
    id: 'wooper-line',
    pokemon: [
      { id: 194, name: 'Wooper', nameEs: 'Wooper', types: ['water', 'ground'], generation: 2 },
      { id: 195, name: 'Quagsire', nameEs: 'Quagsire', types: ['water', 'ground'], generation: 2 },
    ],
    evolutions: [
      { from: 194, to: 195, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'murkrow-line',
    pokemon: [
      { id: 198, name: 'Murkrow', nameEs: 'Murkrow', types: ['dark', 'flying'], generation: 2 },
      { id: 430, name: 'Honchkrow', nameEs: 'Honchkrow', types: ['dark', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 198, to: 430, method: { type: 'stone', stone: 'Piedra Noche' } },
    ],
  },
  {
    id: 'misdreavus-line',
    pokemon: [
      { id: 200, name: 'Misdreavus', nameEs: 'Misdreavus', types: ['ghost'], generation: 2 },
      { id: 429, name: 'Mismagius', nameEs: 'Mismagius', types: ['ghost'], generation: 4 },
    ],
    evolutions: [
      { from: 200, to: 429, method: { type: 'stone', stone: 'Piedra Noche' } },
    ],
  },
  {
    id: 'unown',
    pokemon: [
      { id: 201, name: 'Unown', nameEs: 'Unown', types: ['psychic'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'wynaut-line',
    pokemon: [
      { id: 360, name: 'Wynaut', nameEs: 'Wynaut', types: ['psychic'], generation: 3 },
      { id: 202, name: 'Wobbuffet', nameEs: 'Wobbuffet', types: ['psychic'], generation: 2 },
    ],
    evolutions: [
      { from: 360, to: 202, method: { type: 'level', level: 15 } },
    ],
  },
  {
    id: 'girafarig',
    pokemon: [
      { id: 203, name: 'Girafarig', nameEs: 'Girafarig', types: ['normal', 'psychic'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'pineco-line',
    pokemon: [
      { id: 204, name: 'Pineco', nameEs: 'Pineco', types: ['bug'], generation: 2 },
      { id: 205, name: 'Forretress', nameEs: 'Forretress', types: ['bug', 'steel'], generation: 2 },
    ],
    evolutions: [
      { from: 204, to: 205, method: { type: 'level', level: 31 } },
    ],
  },
  {
    id: 'dunsparce',
    pokemon: [
      { id: 206, name: 'Dunsparce', nameEs: 'Dunsparce', types: ['normal'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'gligar-line',
    pokemon: [
      { id: 207, name: 'Gligar', nameEs: 'Gligar', types: ['ground', 'flying'], generation: 2 },
      { id: 472, name: 'Gliscor', nameEs: 'Gliscor', types: ['ground', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 207, to: 472, method: { type: 'other', condition: 'Subir nivel (noche) con Colm. Afilado' } },
    ],
  },
  {
    id: 'snubbull-line',
    pokemon: [
      { id: 209, name: 'Snubbull', nameEs: 'Snubbull', types: ['fairy'], generation: 2 },
      { id: 210, name: 'Granbull', nameEs: 'Granbull', types: ['fairy'], generation: 2 },
    ],
    evolutions: [
      { from: 209, to: 210, method: { type: 'level', level: 23 } },
    ],
  },
  {
    id: 'qwilfish',
    pokemon: [
      { id: 211, name: 'Qwilfish', nameEs: 'Qwilfish', types: ['water', 'poison'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'shuckle',
    pokemon: [
      { id: 213, name: 'Shuckle', nameEs: 'Shuckle', types: ['bug', 'rock'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'heracross',
    pokemon: [
      { id: 214, name: 'Heracross', nameEs: 'Heracross', types: ['bug', 'fighting'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'sneasel-line',
    pokemon: [
      { id: 215, name: 'Sneasel', nameEs: 'Sneasel', types: ['dark', 'ice'], generation: 2 },
      { id: 461, name: 'Weavile', nameEs: 'Weavile', types: ['dark', 'ice'], generation: 4 },
    ],
    evolutions: [
      { from: 215, to: 461, method: { type: 'other', condition: 'Subir nivel (noche) con Garra Afilada' } },
    ],
  },
  {
    id: 'teddiursa-line',
    pokemon: [
      { id: 216, name: 'Teddiursa', nameEs: 'Teddiursa', types: ['normal'], generation: 2 },
      { id: 217, name: 'Ursaring', nameEs: 'Ursaring', types: ['normal'], generation: 2 },
    ],
    evolutions: [
      { from: 216, to: 217, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'slugma-line',
    pokemon: [
      { id: 218, name: 'Slugma', nameEs: 'Slugma', types: ['fire'], generation: 2 },
      { id: 219, name: 'Magcargo', nameEs: 'Magcargo', types: ['fire', 'rock'], generation: 2 },
    ],
    evolutions: [
      { from: 218, to: 219, method: { type: 'level', level: 38 } },
    ],
  },
  {
    id: 'swinub-line',
    pokemon: [
      { id: 220, name: 'Swinub', nameEs: 'Swinub', types: ['ice', 'ground'], generation: 2 },
      { id: 221, name: 'Piloswine', nameEs: 'Piloswine', types: ['ice', 'ground'], generation: 2 },
      { id: 473, name: 'Mamoswine', nameEs: 'Mamoswine', types: ['ice', 'ground'], generation: 4 },
    ],
    evolutions: [
      { from: 220, to: 221, method: { type: 'level', level: 33 } },
      { from: 221, to: 473, method: { type: 'levelUp', condition: 'Subir nivel con Poder Pasado' } },
    ],
  },
  {
    id: 'corsola-line',
    pokemon: [
      { id: 222, name: 'Corsola', nameEs: 'Corsola', types: ['water', 'rock'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'corsola-galar-line',
    pokemon: [
      { id: 2222, name: 'Corsola', nameEs: 'Corsola (Galar)', types: ['ghost'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 864, name: 'Cursola', nameEs: 'Cursola', types: ['ghost'], generation: 8 },
    ],
    evolutions: [
      { from: 2222, to: 864, method: { type: 'level', level: 38 } },
    ],
  },
  {
    id: 'remoraid-line',
    pokemon: [
      { id: 223, name: 'Remoraid', nameEs: 'Remoraid', types: ['water'], generation: 2 },
      { id: 224, name: 'Octillery', nameEs: 'Octillery', types: ['water'], generation: 2 },
    ],
    evolutions: [
      { from: 223, to: 224, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'delibird',
    pokemon: [
      { id: 225, name: 'Delibird', nameEs: 'Delibird', types: ['ice', 'flying'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'mantyke-line',
    pokemon: [
      { id: 458, name: 'Mantyke', nameEs: 'Mantyke', types: ['water', 'flying'], generation: 4 },
      { id: 226, name: 'Mantine', nameEs: 'Mantine', types: ['water', 'flying'], generation: 2 },
    ],
    evolutions: [
      { from: 458, to: 226, method: { type: 'other', condition: 'Subir nivel con Remoraid en equipo' } },
    ],
  },
  {
    id: 'skarmory',
    pokemon: [
      { id: 227, name: 'Skarmory', nameEs: 'Skarmory', types: ['steel', 'flying'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'houndour-line',
    pokemon: [
      { id: 228, name: 'Houndour', nameEs: 'Houndour', types: ['dark', 'fire'], generation: 2 },
      { id: 229, name: 'Houndoom', nameEs: 'Houndoom', types: ['dark', 'fire'], generation: 2 },
    ],
    evolutions: [
      { from: 228, to: 229, method: { type: 'level', level: 24 } },
    ],
  },
  {
    id: 'phanpy-line',
    pokemon: [
      { id: 231, name: 'Phanpy', nameEs: 'Phanpy', types: ['ground'], generation: 2 },
      { id: 232, name: 'Donphan', nameEs: 'Donphan', types: ['ground'], generation: 2 },
    ],
    evolutions: [
      { from: 231, to: 232, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'stantler',
    pokemon: [
      { id: 234, name: 'Stantler', nameEs: 'Stantler', types: ['normal'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'smeargle',
    pokemon: [
      { id: 235, name: 'Smeargle', nameEs: 'Smeargle', types: ['normal'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'miltank',
    pokemon: [
      { id: 241, name: 'Miltank', nameEs: 'Miltank', types: ['normal'], generation: 2 },
    ],
    evolutions: [],
  },
  {
    id: 'larvitar-line',
    pokemon: [
      { id: 246, name: 'Larvitar', nameEs: 'Larvitar', types: ['rock', 'ground'], generation: 2 },
      { id: 247, name: 'Pupitar', nameEs: 'Pupitar', types: ['rock', 'ground'], generation: 2 },
      { id: 248, name: 'Tyranitar', nameEs: 'Tyranitar', types: ['rock', 'dark'], generation: 2 },
    ],
    evolutions: [
      { from: 246, to: 247, method: { type: 'level', level: 30 } },
      { from: 247, to: 248, method: { type: 'level', level: 55 } },
    ],
  },

  // Gen 3 - Hoenn
  {
    id: 'treecko-line',
    pokemon: [
      { id: 252, name: 'Treecko', nameEs: 'Treecko', types: ['grass'], generation: 3 },
      { id: 253, name: 'Grovyle', nameEs: 'Grovyle', types: ['grass'], generation: 3 },
      { id: 254, name: 'Sceptile', nameEs: 'Sceptile', types: ['grass'], generation: 3 },
    ],
    evolutions: [
      { from: 252, to: 253, method: { type: 'level', level: 16 } },
      { from: 253, to: 254, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'torchic-line',
    pokemon: [
      { id: 255, name: 'Torchic', nameEs: 'Torchic', types: ['fire'], generation: 3 },
      { id: 256, name: 'Combusken', nameEs: 'Combusken', types: ['fire', 'fighting'], generation: 3 },
      { id: 257, name: 'Blaziken', nameEs: 'Blaziken', types: ['fire', 'fighting'], generation: 3 },
    ],
    evolutions: [
      { from: 255, to: 256, method: { type: 'level', level: 16 } },
      { from: 256, to: 257, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'mudkip-line',
    pokemon: [
      { id: 258, name: 'Mudkip', nameEs: 'Mudkip', types: ['water'], generation: 3 },
      { id: 259, name: 'Marshtomp', nameEs: 'Marshtomp', types: ['water', 'ground'], generation: 3 },
      { id: 260, name: 'Swampert', nameEs: 'Swampert', types: ['water', 'ground'], generation: 3 },
    ],
    evolutions: [
      { from: 258, to: 259, method: { type: 'level', level: 16 } },
      { from: 259, to: 260, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'poochyena-line',
    pokemon: [
      { id: 261, name: 'Poochyena', nameEs: 'Poochyena', types: ['dark'], generation: 3 },
      { id: 262, name: 'Mightyena', nameEs: 'Mightyena', types: ['dark'], generation: 3 },
    ],
    evolutions: [
      { from: 261, to: 262, method: { type: 'level', level: 18 } },
    ],
  },
  {
    id: 'zigzagoon-line',
    pokemon: [
      { id: 263, name: 'Zigzagoon', nameEs: 'Zigzagoon', types: ['normal'], generation: 3 },
      { id: 264, name: 'Linoone', nameEs: 'Linoone', types: ['normal'], generation: 3 },
    ],
    evolutions: [
      { from: 263, to: 264, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'zigzagoon-galar-line',
    pokemon: [
      { id: 2263, name: 'Zigzagoon', nameEs: 'Zigzagoon (Galar)', types: ['dark', 'normal'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 2264, name: 'Linoone', nameEs: 'Linoone (Galar)', types: ['dark', 'normal'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 862, name: 'Obstagoon', nameEs: 'Obstagoon', types: ['dark', 'normal'], generation: 8 },
    ],
    evolutions: [
      { from: 2263, to: 2264, method: { type: 'level', level: 20 } },
      { from: 2264, to: 862, method: { type: 'levelUp', condition: 'Nv. 35 (noche)' } },
    ],
  },
  {
    id: 'wurmple-line',
    pokemon: [
      { id: 265, name: 'Wurmple', nameEs: 'Wurmple', types: ['bug'], generation: 3 },
      { id: 266, name: 'Silcoon', nameEs: 'Silcoon', types: ['bug'], generation: 3 },
      { id: 267, name: 'Beautifly', nameEs: 'Beautifly', types: ['bug', 'flying'], generation: 3 },
      { id: 268, name: 'Cascoon', nameEs: 'Cascoon', types: ['bug'], generation: 3 },
      { id: 269, name: 'Dustox', nameEs: 'Dustox', types: ['bug', 'poison'], generation: 3 },
    ],
    evolutions: [
      { from: 265, to: 266, method: { type: 'levelUp', condition: 'Nv. 7 (aleatorio)' } },
      { from: 265, to: 268, method: { type: 'levelUp', condition: 'Nv. 7 (aleatorio)' } },
      { from: 266, to: 267, method: { type: 'level', level: 10 } },
      { from: 268, to: 269, method: { type: 'level', level: 10 } },
    ],
  },
  {
    id: 'lotad-line',
    pokemon: [
      { id: 270, name: 'Lotad', nameEs: 'Lotad', types: ['water', 'grass'], generation: 3 },
      { id: 271, name: 'Lombre', nameEs: 'Lombre', types: ['water', 'grass'], generation: 3 },
      { id: 272, name: 'Ludicolo', nameEs: 'Ludicolo', types: ['water', 'grass'], generation: 3 },
    ],
    evolutions: [
      { from: 270, to: 271, method: { type: 'level', level: 14 } },
      { from: 271, to: 272, method: { type: 'stone', stone: 'Piedra Agua' } },
    ],
  },
  {
    id: 'seedot-line',
    pokemon: [
      { id: 273, name: 'Seedot', nameEs: 'Seedot', types: ['grass'], generation: 3 },
      { id: 274, name: 'Nuzleaf', nameEs: 'Nuzleaf', types: ['grass', 'dark'], generation: 3 },
      { id: 275, name: 'Shiftry', nameEs: 'Shiftry', types: ['grass', 'dark'], generation: 3 },
    ],
    evolutions: [
      { from: 273, to: 274, method: { type: 'level', level: 14 } },
      { from: 274, to: 275, method: { type: 'stone', stone: 'Piedra Hoja' } },
    ],
  },
  {
    id: 'taillow-line',
    pokemon: [
      { id: 276, name: 'Taillow', nameEs: 'Taillow', types: ['normal', 'flying'], generation: 3 },
      { id: 277, name: 'Swellow', nameEs: 'Swellow', types: ['normal', 'flying'], generation: 3 },
    ],
    evolutions: [
      { from: 276, to: 277, method: { type: 'level', level: 22 } },
    ],
  },
  {
    id: 'wingull-line',
    pokemon: [
      { id: 278, name: 'Wingull', nameEs: 'Wingull', types: ['water', 'flying'], generation: 3 },
      { id: 279, name: 'Pelipper', nameEs: 'Pelipper', types: ['water', 'flying'], generation: 3 },
    ],
    evolutions: [
      { from: 278, to: 279, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'ralts-line',
    pokemon: [
      { id: 280, name: 'Ralts', nameEs: 'Ralts', types: ['psychic', 'fairy'], generation: 3 },
      { id: 281, name: 'Kirlia', nameEs: 'Kirlia', types: ['psychic', 'fairy'], generation: 3 },
      { id: 282, name: 'Gardevoir', nameEs: 'Gardevoir', types: ['psychic', 'fairy'], generation: 3 },
      { id: 475, name: 'Gallade', nameEs: 'Gallade', types: ['psychic', 'fighting'], generation: 4 },
    ],
    evolutions: [
      { from: 280, to: 281, method: { type: 'level', level: 20 } },
      { from: 281, to: 282, method: { type: 'level', level: 30 } },
      { from: 281, to: 475, method: { type: 'stone', stone: 'Piedra Alba (♂)' } },
    ],
  },
  {
    id: 'surskit-line',
    pokemon: [
      { id: 283, name: 'Surskit', nameEs: 'Surskit', types: ['bug', 'water'], generation: 3 },
      { id: 284, name: 'Masquerain', nameEs: 'Masquerain', types: ['bug', 'flying'], generation: 3 },
    ],
    evolutions: [
      { from: 283, to: 284, method: { type: 'level', level: 22 } },
    ],
  },
  {
    id: 'shroomish-line',
    pokemon: [
      { id: 285, name: 'Shroomish', nameEs: 'Shroomish', types: ['grass'], generation: 3 },
      { id: 286, name: 'Breloom', nameEs: 'Breloom', types: ['grass', 'fighting'], generation: 3 },
    ],
    evolutions: [
      { from: 285, to: 286, method: { type: 'level', level: 23 } },
    ],
  },
  {
    id: 'slakoth-line',
    pokemon: [
      { id: 287, name: 'Slakoth', nameEs: 'Slakoth', types: ['normal'], generation: 3 },
      { id: 288, name: 'Vigoroth', nameEs: 'Vigoroth', types: ['normal'], generation: 3 },
      { id: 289, name: 'Slaking', nameEs: 'Slaking', types: ['normal'], generation: 3 },
    ],
    evolutions: [
      { from: 287, to: 288, method: { type: 'level', level: 18 } },
      { from: 288, to: 289, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'nincada-line',
    pokemon: [
      { id: 290, name: 'Nincada', nameEs: 'Nincada', types: ['bug', 'ground'], generation: 3 },
      { id: 291, name: 'Ninjask', nameEs: 'Ninjask', types: ['bug', 'flying'], generation: 3 },
      { id: 292, name: 'Shedinja', nameEs: 'Shedinja', types: ['bug', 'ghost'], generation: 3 },
    ],
    evolutions: [
      { from: 290, to: 291, method: { type: 'level', level: 20 } },
      { from: 290, to: 292, method: { type: 'other', condition: 'Nv. 20 + espacio + Poké Ball' } },
    ],
  },
  {
    id: 'whismur-line',
    pokemon: [
      { id: 293, name: 'Whismur', nameEs: 'Whismur', types: ['normal'], generation: 3 },
      { id: 294, name: 'Loudred', nameEs: 'Loudred', types: ['normal'], generation: 3 },
      { id: 295, name: 'Exploud', nameEs: 'Exploud', types: ['normal'], generation: 3 },
    ],
    evolutions: [
      { from: 293, to: 294, method: { type: 'level', level: 20 } },
      { from: 294, to: 295, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'makuhita-line',
    pokemon: [
      { id: 296, name: 'Makuhita', nameEs: 'Makuhita', types: ['fighting'], generation: 3 },
      { id: 297, name: 'Hariyama', nameEs: 'Hariyama', types: ['fighting'], generation: 3 },
    ],
    evolutions: [
      { from: 296, to: 297, method: { type: 'level', level: 24 } },
    ],
  },
  {
    id: 'nosepass-line',
    pokemon: [
      { id: 299, name: 'Nosepass', nameEs: 'Nosepass', types: ['rock'], generation: 3 },
      { id: 476, name: 'Probopass', nameEs: 'Probopass', types: ['rock', 'steel'], generation: 4 },
    ],
    evolutions: [
      { from: 299, to: 476, method: { type: 'other', condition: 'Subir nivel en zona magnética' } },
    ],
  },
  {
    id: 'skitty-line',
    pokemon: [
      { id: 300, name: 'Skitty', nameEs: 'Skitty', types: ['normal'], generation: 3 },
      { id: 301, name: 'Delcatty', nameEs: 'Delcatty', types: ['normal'], generation: 3 },
    ],
    evolutions: [
      { from: 300, to: 301, method: { type: 'stone', stone: 'Piedra Lunar' } },
    ],
  },
  {
    id: 'sableye',
    pokemon: [
      { id: 302, name: 'Sableye', nameEs: 'Sableye', types: ['dark', 'ghost'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'mawile',
    pokemon: [
      { id: 303, name: 'Mawile', nameEs: 'Mawile', types: ['steel', 'fairy'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'aron-line',
    pokemon: [
      { id: 304, name: 'Aron', nameEs: 'Aron', types: ['steel', 'rock'], generation: 3 },
      { id: 305, name: 'Lairon', nameEs: 'Lairon', types: ['steel', 'rock'], generation: 3 },
      { id: 306, name: 'Aggron', nameEs: 'Aggron', types: ['steel', 'rock'], generation: 3 },
    ],
    evolutions: [
      { from: 304, to: 305, method: { type: 'level', level: 32 } },
      { from: 305, to: 306, method: { type: 'level', level: 42 } },
    ],
  },
  {
    id: 'meditite-line',
    pokemon: [
      { id: 307, name: 'Meditite', nameEs: 'Meditite', types: ['fighting', 'psychic'], generation: 3 },
      { id: 308, name: 'Medicham', nameEs: 'Medicham', types: ['fighting', 'psychic'], generation: 3 },
    ],
    evolutions: [
      { from: 307, to: 308, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'electrike-line',
    pokemon: [
      { id: 309, name: 'Electrike', nameEs: 'Electrike', types: ['electric'], generation: 3 },
      { id: 310, name: 'Manectric', nameEs: 'Manectric', types: ['electric'], generation: 3 },
    ],
    evolutions: [
      { from: 309, to: 310, method: { type: 'level', level: 26 } },
    ],
  },
  {
    id: 'plusle',
    pokemon: [
      { id: 311, name: 'Plusle', nameEs: 'Plusle', types: ['electric'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'minun',
    pokemon: [
      { id: 312, name: 'Minun', nameEs: 'Minun', types: ['electric'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'volbeat',
    pokemon: [
      { id: 313, name: 'Volbeat', nameEs: 'Volbeat', types: ['bug'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'illumise',
    pokemon: [
      { id: 314, name: 'Illumise', nameEs: 'Illumise', types: ['bug'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'budew-line',
    pokemon: [
      { id: 406, name: 'Budew', nameEs: 'Budew', types: ['grass', 'poison'], generation: 4 },
      { id: 315, name: 'Roselia', nameEs: 'Roselia', types: ['grass', 'poison'], generation: 3 },
      { id: 407, name: 'Roserade', nameEs: 'Roserade', types: ['grass', 'poison'], generation: 4 },
    ],
    evolutions: [
      { from: 406, to: 315, method: { type: 'friendship', time: 'day' } },
      { from: 315, to: 407, method: { type: 'stone', stone: 'Piedra Día' } },
    ],
  },
  {
    id: 'gulpin-line',
    pokemon: [
      { id: 316, name: 'Gulpin', nameEs: 'Gulpin', types: ['poison'], generation: 3 },
      { id: 317, name: 'Swalot', nameEs: 'Swalot', types: ['poison'], generation: 3 },
    ],
    evolutions: [
      { from: 316, to: 317, method: { type: 'level', level: 26 } },
    ],
  },
  {
    id: 'carvanha-line',
    pokemon: [
      { id: 318, name: 'Carvanha', nameEs: 'Carvanha', types: ['water', 'dark'], generation: 3 },
      { id: 319, name: 'Sharpedo', nameEs: 'Sharpedo', types: ['water', 'dark'], generation: 3 },
    ],
    evolutions: [
      { from: 318, to: 319, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'wailmer-line',
    pokemon: [
      { id: 320, name: 'Wailmer', nameEs: 'Wailmer', types: ['water'], generation: 3 },
      { id: 321, name: 'Wailord', nameEs: 'Wailord', types: ['water'], generation: 3 },
    ],
    evolutions: [
      { from: 320, to: 321, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'numel-line',
    pokemon: [
      { id: 322, name: 'Numel', nameEs: 'Numel', types: ['fire', 'ground'], generation: 3 },
      { id: 323, name: 'Camerupt', nameEs: 'Camerupt', types: ['fire', 'ground'], generation: 3 },
    ],
    evolutions: [
      { from: 322, to: 323, method: { type: 'level', level: 33 } },
    ],
  },
  {
    id: 'torkoal',
    pokemon: [
      { id: 324, name: 'Torkoal', nameEs: 'Torkoal', types: ['fire'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'spoink-line',
    pokemon: [
      { id: 325, name: 'Spoink', nameEs: 'Spoink', types: ['psychic'], generation: 3 },
      { id: 326, name: 'Grumpig', nameEs: 'Grumpig', types: ['psychic'], generation: 3 },
    ],
    evolutions: [
      { from: 325, to: 326, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'spinda',
    pokemon: [
      { id: 327, name: 'Spinda', nameEs: 'Spinda', types: ['normal'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'trapinch-line',
    pokemon: [
      { id: 328, name: 'Trapinch', nameEs: 'Trapinch', types: ['ground'], generation: 3 },
      { id: 329, name: 'Vibrava', nameEs: 'Vibrava', types: ['ground', 'dragon'], generation: 3 },
      { id: 330, name: 'Flygon', nameEs: 'Flygon', types: ['ground', 'dragon'], generation: 3 },
    ],
    evolutions: [
      { from: 328, to: 329, method: { type: 'level', level: 35 } },
      { from: 329, to: 330, method: { type: 'level', level: 45 } },
    ],
  },
  {
    id: 'cacnea-line',
    pokemon: [
      { id: 331, name: 'Cacnea', nameEs: 'Cacnea', types: ['grass'], generation: 3 },
      { id: 332, name: 'Cacturne', nameEs: 'Cacturne', types: ['grass', 'dark'], generation: 3 },
    ],
    evolutions: [
      { from: 331, to: 332, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'swablu-line',
    pokemon: [
      { id: 333, name: 'Swablu', nameEs: 'Swablu', types: ['normal', 'flying'], generation: 3 },
      { id: 334, name: 'Altaria', nameEs: 'Altaria', types: ['dragon', 'flying'], generation: 3 },
    ],
    evolutions: [
      { from: 333, to: 334, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'zangoose',
    pokemon: [
      { id: 335, name: 'Zangoose', nameEs: 'Zangoose', types: ['normal'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'seviper',
    pokemon: [
      { id: 336, name: 'Seviper', nameEs: 'Seviper', types: ['poison'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'lunatone',
    pokemon: [
      { id: 337, name: 'Lunatone', nameEs: 'Lunatone', types: ['rock', 'psychic'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'solrock',
    pokemon: [
      { id: 338, name: 'Solrock', nameEs: 'Solrock', types: ['rock', 'psychic'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'barboach-line',
    pokemon: [
      { id: 339, name: 'Barboach', nameEs: 'Barboach', types: ['water', 'ground'], generation: 3 },
      { id: 340, name: 'Whiscash', nameEs: 'Whiscash', types: ['water', 'ground'], generation: 3 },
    ],
    evolutions: [
      { from: 339, to: 340, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'corphish-line',
    pokemon: [
      { id: 341, name: 'Corphish', nameEs: 'Corphish', types: ['water'], generation: 3 },
      { id: 342, name: 'Crawdaunt', nameEs: 'Crawdaunt', types: ['water', 'dark'], generation: 3 },
    ],
    evolutions: [
      { from: 341, to: 342, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'baltoy-line',
    pokemon: [
      { id: 343, name: 'Baltoy', nameEs: 'Baltoy', types: ['ground', 'psychic'], generation: 3 },
      { id: 344, name: 'Claydol', nameEs: 'Claydol', types: ['ground', 'psychic'], generation: 3 },
    ],
    evolutions: [
      { from: 343, to: 344, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'lileep-line',
    pokemon: [
      { id: 345, name: 'Lileep', nameEs: 'Lileep', types: ['rock', 'grass'], generation: 3 },
      { id: 346, name: 'Cradily', nameEs: 'Cradily', types: ['rock', 'grass'], generation: 3 },
    ],
    evolutions: [
      { from: 345, to: 346, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'anorith-line',
    pokemon: [
      { id: 347, name: 'Anorith', nameEs: 'Anorith', types: ['rock', 'bug'], generation: 3 },
      { id: 348, name: 'Armaldo', nameEs: 'Armaldo', types: ['rock', 'bug'], generation: 3 },
    ],
    evolutions: [
      { from: 347, to: 348, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'feebas-line',
    pokemon: [
      { id: 349, name: 'Feebas', nameEs: 'Feebas', types: ['water'], generation: 3 },
      { id: 350, name: 'Milotic', nameEs: 'Milotic', types: ['water'], generation: 3 },
    ],
    evolutions: [
      { from: 349, to: 350, method: { type: 'other', condition: 'Belleza máxima o Escama Bella' } },
    ],
  },
  {
    id: 'castform',
    pokemon: [
      { id: 351, name: 'Castform', nameEs: 'Castform', types: ['normal'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'kecleon',
    pokemon: [
      { id: 352, name: 'Kecleon', nameEs: 'Kecleon', types: ['normal'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'shuppet-line',
    pokemon: [
      { id: 353, name: 'Shuppet', nameEs: 'Shuppet', types: ['ghost'], generation: 3 },
      { id: 354, name: 'Banette', nameEs: 'Banette', types: ['ghost'], generation: 3 },
    ],
    evolutions: [
      { from: 353, to: 354, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'duskull-line',
    pokemon: [
      { id: 355, name: 'Duskull', nameEs: 'Duskull', types: ['ghost'], generation: 3 },
      { id: 356, name: 'Dusclops', nameEs: 'Dusclops', types: ['ghost'], generation: 3 },
      { id: 477, name: 'Dusknoir', nameEs: 'Dusknoir', types: ['ghost'], generation: 4 },
    ],
    evolutions: [
      { from: 355, to: 356, method: { type: 'level', level: 37 } },
      { from: 356, to: 477, method: { type: 'trade', item: 'Tela Horrible' } },
    ],
  },
  {
    id: 'tropius',
    pokemon: [
      { id: 357, name: 'Tropius', nameEs: 'Tropius', types: ['grass', 'flying'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'chingling-line',
    pokemon: [
      { id: 433, name: 'Chingling', nameEs: 'Chingling', types: ['psychic'], generation: 4 },
      { id: 358, name: 'Chimecho', nameEs: 'Chimecho', types: ['psychic'], generation: 3 },
    ],
    evolutions: [
      { from: 433, to: 358, method: { type: 'friendship', time: 'night' } },
    ],
  },
  {
    id: 'absol',
    pokemon: [
      { id: 359, name: 'Absol', nameEs: 'Absol', types: ['dark'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'snorunt-line',
    pokemon: [
      { id: 361, name: 'Snorunt', nameEs: 'Snorunt', types: ['ice'], generation: 3 },
      { id: 362, name: 'Glalie', nameEs: 'Glalie', types: ['ice'], generation: 3 },
      { id: 478, name: 'Froslass', nameEs: 'Froslass', types: ['ice', 'ghost'], generation: 4 },
    ],
    evolutions: [
      { from: 361, to: 362, method: { type: 'level', level: 42 } },
      { from: 361, to: 478, method: { type: 'stone', stone: 'Piedra Alba (♀)' } },
    ],
  },
  {
    id: 'spheal-line',
    pokemon: [
      { id: 363, name: 'Spheal', nameEs: 'Spheal', types: ['ice', 'water'], generation: 3 },
      { id: 364, name: 'Sealeo', nameEs: 'Sealeo', types: ['ice', 'water'], generation: 3 },
      { id: 365, name: 'Walrein', nameEs: 'Walrein', types: ['ice', 'water'], generation: 3 },
    ],
    evolutions: [
      { from: 363, to: 364, method: { type: 'level', level: 32 } },
      { from: 364, to: 365, method: { type: 'level', level: 44 } },
    ],
  },
  {
    id: 'clamperl-line',
    pokemon: [
      { id: 366, name: 'Clamperl', nameEs: 'Clamperl', types: ['water'], generation: 3 },
      { id: 367, name: 'Huntail', nameEs: 'Huntail', types: ['water'], generation: 3 },
      { id: 368, name: 'Gorebyss', nameEs: 'Gorebyss', types: ['water'], generation: 3 },
    ],
    evolutions: [
      { from: 366, to: 367, method: { type: 'trade', item: 'Diente Marino' } },
      { from: 366, to: 368, method: { type: 'trade', item: 'Escama Marina' } },
    ],
  },
  {
    id: 'relicanth',
    pokemon: [
      { id: 369, name: 'Relicanth', nameEs: 'Relicanth', types: ['water', 'rock'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'luvdisc',
    pokemon: [
      { id: 370, name: 'Luvdisc', nameEs: 'Luvdisc', types: ['water'], generation: 3 },
    ],
    evolutions: [],
  },
  {
    id: 'bagon-line',
    pokemon: [
      { id: 371, name: 'Bagon', nameEs: 'Bagon', types: ['dragon'], generation: 3 },
      { id: 372, name: 'Shelgon', nameEs: 'Shelgon', types: ['dragon'], generation: 3 },
      { id: 373, name: 'Salamence', nameEs: 'Salamence', types: ['dragon', 'flying'], generation: 3 },
    ],
    evolutions: [
      { from: 371, to: 372, method: { type: 'level', level: 30 } },
      { from: 372, to: 373, method: { type: 'level', level: 50 } },
    ],
  },
  {
    id: 'beldum-line',
    pokemon: [
      { id: 374, name: 'Beldum', nameEs: 'Beldum', types: ['steel', 'psychic'], generation: 3 },
      { id: 375, name: 'Metang', nameEs: 'Metang', types: ['steel', 'psychic'], generation: 3 },
      { id: 376, name: 'Metagross', nameEs: 'Metagross', types: ['steel', 'psychic'], generation: 3 },
    ],
    evolutions: [
      { from: 374, to: 375, method: { type: 'level', level: 20 } },
      { from: 375, to: 376, method: { type: 'level', level: 45 } },
    ],
  },

  // Gen 4 - Sinnoh
  {
    id: 'turtwig-line',
    pokemon: [
      { id: 387, name: 'Turtwig', nameEs: 'Turtwig', types: ['grass'], generation: 4 },
      { id: 388, name: 'Grotle', nameEs: 'Grotle', types: ['grass'], generation: 4 },
      { id: 389, name: 'Torterra', nameEs: 'Torterra', types: ['grass', 'ground'], generation: 4 },
    ],
    evolutions: [
      { from: 387, to: 388, method: { type: 'level', level: 18 } },
      { from: 388, to: 389, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'chimchar-line',
    pokemon: [
      { id: 390, name: 'Chimchar', nameEs: 'Chimchar', types: ['fire'], generation: 4 },
      { id: 391, name: 'Monferno', nameEs: 'Monferno', types: ['fire', 'fighting'], generation: 4 },
      { id: 392, name: 'Infernape', nameEs: 'Infernape', types: ['fire', 'fighting'], generation: 4 },
    ],
    evolutions: [
      { from: 390, to: 391, method: { type: 'level', level: 14 } },
      { from: 391, to: 392, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'piplup-line',
    pokemon: [
      { id: 393, name: 'Piplup', nameEs: 'Piplup', types: ['water'], generation: 4 },
      { id: 394, name: 'Prinplup', nameEs: 'Prinplup', types: ['water'], generation: 4 },
      { id: 395, name: 'Empoleon', nameEs: 'Empoleon', types: ['water', 'steel'], generation: 4 },
    ],
    evolutions: [
      { from: 393, to: 394, method: { type: 'level', level: 16 } },
      { from: 394, to: 395, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'starly-line',
    pokemon: [
      { id: 396, name: 'Starly', nameEs: 'Starly', types: ['normal', 'flying'], generation: 4 },
      { id: 397, name: 'Staravia', nameEs: 'Staravia', types: ['normal', 'flying'], generation: 4 },
      { id: 398, name: 'Staraptor', nameEs: 'Staraptor', types: ['normal', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 396, to: 397, method: { type: 'level', level: 14 } },
      { from: 397, to: 398, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'bidoof-line',
    pokemon: [
      { id: 399, name: 'Bidoof', nameEs: 'Bidoof', types: ['normal'], generation: 4 },
      { id: 400, name: 'Bibarel', nameEs: 'Bibarel', types: ['normal', 'water'], generation: 4 },
    ],
    evolutions: [
      { from: 399, to: 400, method: { type: 'level', level: 15 } },
    ],
  },
  {
    id: 'kricketot-line',
    pokemon: [
      { id: 401, name: 'Kricketot', nameEs: 'Kricketot', types: ['bug'], generation: 4 },
      { id: 402, name: 'Kricketune', nameEs: 'Kricketune', types: ['bug'], generation: 4 },
    ],
    evolutions: [
      { from: 401, to: 402, method: { type: 'level', level: 10 } },
    ],
  },
  {
    id: 'shinx-line',
    pokemon: [
      { id: 403, name: 'Shinx', nameEs: 'Shinx', types: ['electric'], generation: 4 },
      { id: 404, name: 'Luxio', nameEs: 'Luxio', types: ['electric'], generation: 4 },
      { id: 405, name: 'Luxray', nameEs: 'Luxray', types: ['electric'], generation: 4 },
    ],
    evolutions: [
      { from: 403, to: 404, method: { type: 'level', level: 15 } },
      { from: 404, to: 405, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'cranidos-line',
    pokemon: [
      { id: 408, name: 'Cranidos', nameEs: 'Cranidos', types: ['rock'], generation: 4 },
      { id: 409, name: 'Rampardos', nameEs: 'Rampardos', types: ['rock'], generation: 4 },
    ],
    evolutions: [
      { from: 408, to: 409, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'shieldon-line',
    pokemon: [
      { id: 410, name: 'Shieldon', nameEs: 'Shieldon', types: ['rock', 'steel'], generation: 4 },
      { id: 411, name: 'Bastiodon', nameEs: 'Bastiodon', types: ['rock', 'steel'], generation: 4 },
    ],
    evolutions: [
      { from: 410, to: 411, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'burmy-line',
    pokemon: [
      { id: 412, name: 'Burmy', nameEs: 'Burmy', types: ['bug'], generation: 4 },
      { id: 413, name: 'Wormadam', nameEs: 'Wormadam', types: ['bug', 'grass'], generation: 4 },
      { id: 414, name: 'Mothim', nameEs: 'Mothim', types: ['bug', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 412, to: 413, method: { type: 'levelUp', condition: 'Nv. 20 (♀)' } },
      { from: 412, to: 414, method: { type: 'levelUp', condition: 'Nv. 20 (♂)' } },
    ],
  },
  {
    id: 'combee-line',
    pokemon: [
      { id: 415, name: 'Combee', nameEs: 'Combee', types: ['bug', 'flying'], generation: 4 },
      { id: 416, name: 'Vespiquen', nameEs: 'Vespiquen', types: ['bug', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 415, to: 416, method: { type: 'levelUp', condition: 'Nv. 21 (♀)' } },
    ],
  },
  {
    id: 'pachirisu',
    pokemon: [
      { id: 417, name: 'Pachirisu', nameEs: 'Pachirisu', types: ['electric'], generation: 4 },
    ],
    evolutions: [],
  },
  {
    id: 'buizel-line',
    pokemon: [
      { id: 418, name: 'Buizel', nameEs: 'Buizel', types: ['water'], generation: 4 },
      { id: 419, name: 'Floatzel', nameEs: 'Floatzel', types: ['water'], generation: 4 },
    ],
    evolutions: [
      { from: 418, to: 419, method: { type: 'level', level: 26 } },
    ],
  },
  {
    id: 'cherubi-line',
    pokemon: [
      { id: 420, name: 'Cherubi', nameEs: 'Cherubi', types: ['grass'], generation: 4 },
      { id: 421, name: 'Cherrim', nameEs: 'Cherrim', types: ['grass'], generation: 4 },
    ],
    evolutions: [
      { from: 420, to: 421, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'shellos-line',
    pokemon: [
      { id: 422, name: 'Shellos', nameEs: 'Shellos', types: ['water'], generation: 4 },
      { id: 423, name: 'Gastrodon', nameEs: 'Gastrodon', types: ['water', 'ground'], generation: 4 },
    ],
    evolutions: [
      { from: 422, to: 423, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'drifloon-line',
    pokemon: [
      { id: 425, name: 'Drifloon', nameEs: 'Drifloon', types: ['ghost', 'flying'], generation: 4 },
      { id: 426, name: 'Drifblim', nameEs: 'Drifblim', types: ['ghost', 'flying'], generation: 4 },
    ],
    evolutions: [
      { from: 425, to: 426, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'buneary-line',
    pokemon: [
      { id: 427, name: 'Buneary', nameEs: 'Buneary', types: ['normal'], generation: 4 },
      { id: 428, name: 'Lopunny', nameEs: 'Lopunny', types: ['normal'], generation: 4 },
    ],
    evolutions: [
      { from: 427, to: 428, method: { type: 'friendship' } },
    ],
  },
  {
    id: 'glameow-line',
    pokemon: [
      { id: 431, name: 'Glameow', nameEs: 'Glameow', types: ['normal'], generation: 4 },
      { id: 432, name: 'Purugly', nameEs: 'Purugly', types: ['normal'], generation: 4 },
    ],
    evolutions: [
      { from: 431, to: 432, method: { type: 'level', level: 38 } },
    ],
  },
  {
    id: 'stunky-line',
    pokemon: [
      { id: 434, name: 'Stunky', nameEs: 'Stunky', types: ['poison', 'dark'], generation: 4 },
      { id: 435, name: 'Skuntank', nameEs: 'Skuntank', types: ['poison', 'dark'], generation: 4 },
    ],
    evolutions: [
      { from: 434, to: 435, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'bronzor-line',
    pokemon: [
      { id: 436, name: 'Bronzor', nameEs: 'Bronzor', types: ['steel', 'psychic'], generation: 4 },
      { id: 437, name: 'Bronzong', nameEs: 'Bronzong', types: ['steel', 'psychic'], generation: 4 },
    ],
    evolutions: [
      { from: 436, to: 437, method: { type: 'level', level: 33 } },
    ],
  },
  {
    id: 'gible-line',
    pokemon: [
      { id: 443, name: 'Gible', nameEs: 'Gible', types: ['dragon', 'ground'], generation: 4 },
      { id: 444, name: 'Gabite', nameEs: 'Gabite', types: ['dragon', 'ground'], generation: 4 },
      { id: 445, name: 'Garchomp', nameEs: 'Garchomp', types: ['dragon', 'ground'], generation: 4 },
    ],
    evolutions: [
      { from: 443, to: 444, method: { type: 'level', level: 24 } },
      { from: 444, to: 445, method: { type: 'level', level: 48 } },
    ],
  },
  {
    id: 'riolu-line',
    pokemon: [
      { id: 447, name: 'Riolu', nameEs: 'Riolu', types: ['fighting'], generation: 4 },
      { id: 448, name: 'Lucario', nameEs: 'Lucario', types: ['fighting', 'steel'], generation: 4 },
    ],
    evolutions: [
      { from: 447, to: 448, method: { type: 'friendship', time: 'day' } },
    ],
  },
  {
    id: 'hippopotas-line',
    pokemon: [
      { id: 449, name: 'Hippopotas', nameEs: 'Hippopotas', types: ['ground'], generation: 4 },
      { id: 450, name: 'Hippowdon', nameEs: 'Hippowdon', types: ['ground'], generation: 4 },
    ],
    evolutions: [
      { from: 449, to: 450, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'skorupi-line',
    pokemon: [
      { id: 451, name: 'Skorupi', nameEs: 'Skorupi', types: ['poison', 'bug'], generation: 4 },
      { id: 452, name: 'Drapion', nameEs: 'Drapion', types: ['poison', 'dark'], generation: 4 },
    ],
    evolutions: [
      { from: 451, to: 452, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'croagunk-line',
    pokemon: [
      { id: 453, name: 'Croagunk', nameEs: 'Croagunk', types: ['poison', 'fighting'], generation: 4 },
      { id: 454, name: 'Toxicroak', nameEs: 'Toxicroak', types: ['poison', 'fighting'], generation: 4 },
    ],
    evolutions: [
      { from: 453, to: 454, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'carnivine',
    pokemon: [
      { id: 455, name: 'Carnivine', nameEs: 'Carnivine', types: ['grass'], generation: 4 },
    ],
    evolutions: [],
  },
  {
    id: 'finneon-line',
    pokemon: [
      { id: 456, name: 'Finneon', nameEs: 'Finneon', types: ['water'], generation: 4 },
      { id: 457, name: 'Lumineon', nameEs: 'Lumineon', types: ['water'], generation: 4 },
    ],
    evolutions: [
      { from: 456, to: 457, method: { type: 'level', level: 31 } },
    ],
  },
  {
    id: 'snover-line',
    pokemon: [
      { id: 459, name: 'Snover', nameEs: 'Snover', types: ['grass', 'ice'], generation: 4 },
      { id: 460, name: 'Abomasnow', nameEs: 'Abomasnow', types: ['grass', 'ice'], generation: 4 },
    ],
    evolutions: [
      { from: 459, to: 460, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'rotom',
    pokemon: [
      { id: 479, name: 'Rotom', nameEs: 'Rotom', types: ['electric', 'ghost'], generation: 4 },
    ],
    evolutions: [],
  },

  // Gen 5 - Unova
  {
    id: 'snivy-line',
    pokemon: [
      { id: 495, name: 'Snivy', nameEs: 'Snivy', types: ['grass'], generation: 5 },
      { id: 496, name: 'Servine', nameEs: 'Servine', types: ['grass'], generation: 5 },
      { id: 497, name: 'Serperior', nameEs: 'Serperior', types: ['grass'], generation: 5 },
    ],
    evolutions: [
      { from: 495, to: 496, method: { type: 'level', level: 17 } },
      { from: 496, to: 497, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'tepig-line',
    pokemon: [
      { id: 498, name: 'Tepig', nameEs: 'Tepig', types: ['fire'], generation: 5 },
      { id: 499, name: 'Pignite', nameEs: 'Pignite', types: ['fire', 'fighting'], generation: 5 },
      { id: 500, name: 'Emboar', nameEs: 'Emboar', types: ['fire', 'fighting'], generation: 5 },
    ],
    evolutions: [
      { from: 498, to: 499, method: { type: 'level', level: 17 } },
      { from: 499, to: 500, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'oshawott-line',
    pokemon: [
      { id: 501, name: 'Oshawott', nameEs: 'Oshawott', types: ['water'], generation: 5 },
      { id: 502, name: 'Dewott', nameEs: 'Dewott', types: ['water'], generation: 5 },
      { id: 503, name: 'Samurott', nameEs: 'Samurott', types: ['water'], generation: 5 },
    ],
    evolutions: [
      { from: 501, to: 502, method: { type: 'level', level: 17 } },
      { from: 502, to: 503, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'patrat-line',
    pokemon: [
      { id: 504, name: 'Patrat', nameEs: 'Patrat', types: ['normal'], generation: 5 },
      { id: 505, name: 'Watchog', nameEs: 'Watchog', types: ['normal'], generation: 5 },
    ],
    evolutions: [
      { from: 504, to: 505, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'lillipup-line',
    pokemon: [
      { id: 506, name: 'Lillipup', nameEs: 'Lillipup', types: ['normal'], generation: 5 },
      { id: 507, name: 'Herdier', nameEs: 'Herdier', types: ['normal'], generation: 5 },
      { id: 508, name: 'Stoutland', nameEs: 'Stoutland', types: ['normal'], generation: 5 },
    ],
    evolutions: [
      { from: 506, to: 507, method: { type: 'level', level: 16 } },
      { from: 507, to: 508, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'purrloin-line',
    pokemon: [
      { id: 509, name: 'Purrloin', nameEs: 'Purrloin', types: ['dark'], generation: 5 },
      { id: 510, name: 'Liepard', nameEs: 'Liepard', types: ['dark'], generation: 5 },
    ],
    evolutions: [
      { from: 509, to: 510, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'pansage-line',
    pokemon: [
      { id: 511, name: 'Pansage', nameEs: 'Pansage', types: ['grass'], generation: 5 },
      { id: 512, name: 'Simisage', nameEs: 'Simisage', types: ['grass'], generation: 5 },
    ],
    evolutions: [
      { from: 511, to: 512, method: { type: 'stone', stone: 'Piedra Hoja' } },
    ],
  },
  {
    id: 'pansear-line',
    pokemon: [
      { id: 513, name: 'Pansear', nameEs: 'Pansear', types: ['fire'], generation: 5 },
      { id: 514, name: 'Simisear', nameEs: 'Simisear', types: ['fire'], generation: 5 },
    ],
    evolutions: [
      { from: 513, to: 514, method: { type: 'stone', stone: 'Piedra Fuego' } },
    ],
  },
  {
    id: 'panpour-line',
    pokemon: [
      { id: 515, name: 'Panpour', nameEs: 'Panpour', types: ['water'], generation: 5 },
      { id: 516, name: 'Simipour', nameEs: 'Simipour', types: ['water'], generation: 5 },
    ],
    evolutions: [
      { from: 515, to: 516, method: { type: 'stone', stone: 'Piedra Agua' } },
    ],
  },
  {
    id: 'munna-line',
    pokemon: [
      { id: 517, name: 'Munna', nameEs: 'Munna', types: ['psychic'], generation: 5 },
      { id: 518, name: 'Musharna', nameEs: 'Musharna', types: ['psychic'], generation: 5 },
    ],
    evolutions: [
      { from: 517, to: 518, method: { type: 'stone', stone: 'Piedra Lunar' } },
    ],
  },
  {
    id: 'pidove-line',
    pokemon: [
      { id: 519, name: 'Pidove', nameEs: 'Pidove', types: ['normal', 'flying'], generation: 5 },
      { id: 520, name: 'Tranquill', nameEs: 'Tranquill', types: ['normal', 'flying'], generation: 5 },
      { id: 521, name: 'Unfezant', nameEs: 'Unfezant', types: ['normal', 'flying'], generation: 5 },
    ],
    evolutions: [
      { from: 519, to: 520, method: { type: 'level', level: 21 } },
      { from: 520, to: 521, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'blitzle-line',
    pokemon: [
      { id: 522, name: 'Blitzle', nameEs: 'Blitzle', types: ['electric'], generation: 5 },
      { id: 523, name: 'Zebstrika', nameEs: 'Zebstrika', types: ['electric'], generation: 5 },
    ],
    evolutions: [
      { from: 522, to: 523, method: { type: 'level', level: 27 } },
    ],
  },
  {
    id: 'roggenrola-line',
    pokemon: [
      { id: 524, name: 'Roggenrola', nameEs: 'Roggenrola', types: ['rock'], generation: 5 },
      { id: 525, name: 'Boldore', nameEs: 'Boldore', types: ['rock'], generation: 5 },
      { id: 526, name: 'Gigalith', nameEs: 'Gigalith', types: ['rock'], generation: 5 },
    ],
    evolutions: [
      { from: 524, to: 525, method: { type: 'level', level: 25 } },
      { from: 525, to: 526, method: { type: 'trade' } },
    ],
  },
  {
    id: 'woobat-line',
    pokemon: [
      { id: 527, name: 'Woobat', nameEs: 'Woobat', types: ['psychic', 'flying'], generation: 5 },
      { id: 528, name: 'Swoobat', nameEs: 'Swoobat', types: ['psychic', 'flying'], generation: 5 },
    ],
    evolutions: [
      { from: 527, to: 528, method: { type: 'friendship' } },
    ],
  },
  {
    id: 'drilbur-line',
    pokemon: [
      { id: 529, name: 'Drilbur', nameEs: 'Drilbur', types: ['ground'], generation: 5 },
      { id: 530, name: 'Excadrill', nameEs: 'Excadrill', types: ['ground', 'steel'], generation: 5 },
    ],
    evolutions: [
      { from: 529, to: 530, method: { type: 'level', level: 31 } },
    ],
  },
  {
    id: 'audino',
    pokemon: [
      { id: 531, name: 'Audino', nameEs: 'Audino', types: ['normal'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'timburr-line',
    pokemon: [
      { id: 532, name: 'Timburr', nameEs: 'Timburr', types: ['fighting'], generation: 5 },
      { id: 533, name: 'Gurdurr', nameEs: 'Gurdurr', types: ['fighting'], generation: 5 },
      { id: 534, name: 'Conkeldurr', nameEs: 'Conkeldurr', types: ['fighting'], generation: 5 },
    ],
    evolutions: [
      { from: 532, to: 533, method: { type: 'level', level: 25 } },
      { from: 533, to: 534, method: { type: 'trade' } },
    ],
  },
  {
    id: 'tympole-line',
    pokemon: [
      { id: 535, name: 'Tympole', nameEs: 'Tympole', types: ['water'], generation: 5 },
      { id: 536, name: 'Palpitoad', nameEs: 'Palpitoad', types: ['water', 'ground'], generation: 5 },
      { id: 537, name: 'Seismitoad', nameEs: 'Seismitoad', types: ['water', 'ground'], generation: 5 },
    ],
    evolutions: [
      { from: 535, to: 536, method: { type: 'level', level: 25 } },
      { from: 536, to: 537, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'throh',
    pokemon: [
      { id: 538, name: 'Throh', nameEs: 'Throh', types: ['fighting'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'sawk',
    pokemon: [
      { id: 539, name: 'Sawk', nameEs: 'Sawk', types: ['fighting'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'sewaddle-line',
    pokemon: [
      { id: 540, name: 'Sewaddle', nameEs: 'Sewaddle', types: ['bug', 'grass'], generation: 5 },
      { id: 541, name: 'Swadloon', nameEs: 'Swadloon', types: ['bug', 'grass'], generation: 5 },
      { id: 542, name: 'Leavanny', nameEs: 'Leavanny', types: ['bug', 'grass'], generation: 5 },
    ],
    evolutions: [
      { from: 540, to: 541, method: { type: 'level', level: 20 } },
      { from: 541, to: 542, method: { type: 'friendship' } },
    ],
  },
  {
    id: 'venipede-line',
    pokemon: [
      { id: 543, name: 'Venipede', nameEs: 'Venipede', types: ['bug', 'poison'], generation: 5 },
      { id: 544, name: 'Whirlipede', nameEs: 'Whirlipede', types: ['bug', 'poison'], generation: 5 },
      { id: 545, name: 'Scolipede', nameEs: 'Scolipede', types: ['bug', 'poison'], generation: 5 },
    ],
    evolutions: [
      { from: 543, to: 544, method: { type: 'level', level: 22 } },
      { from: 544, to: 545, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'cottonee-line',
    pokemon: [
      { id: 546, name: 'Cottonee', nameEs: 'Cottonee', types: ['grass', 'fairy'], generation: 5 },
      { id: 547, name: 'Whimsicott', nameEs: 'Whimsicott', types: ['grass', 'fairy'], generation: 5 },
    ],
    evolutions: [
      { from: 546, to: 547, method: { type: 'stone', stone: 'Piedra Solar' } },
    ],
  },
  {
    id: 'petilil-line',
    pokemon: [
      { id: 548, name: 'Petilil', nameEs: 'Petilil', types: ['grass'], generation: 5 },
      { id: 549, name: 'Lilligant', nameEs: 'Lilligant', types: ['grass'], generation: 5 },
    ],
    evolutions: [
      { from: 548, to: 549, method: { type: 'stone', stone: 'Piedra Solar' } },
    ],
  },
  {
    id: 'basculin',
    pokemon: [
      { id: 550, name: 'Basculin', nameEs: 'Basculin', types: ['water'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'sandile-line',
    pokemon: [
      { id: 551, name: 'Sandile', nameEs: 'Sandile', types: ['ground', 'dark'], generation: 5 },
      { id: 552, name: 'Krokorok', nameEs: 'Krokorok', types: ['ground', 'dark'], generation: 5 },
      { id: 553, name: 'Krookodile', nameEs: 'Krookodile', types: ['ground', 'dark'], generation: 5 },
    ],
    evolutions: [
      { from: 551, to: 552, method: { type: 'level', level: 29 } },
      { from: 552, to: 553, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'darumaka-line',
    pokemon: [
      { id: 554, name: 'Darumaka', nameEs: 'Darumaka', types: ['fire'], generation: 5 },
      { id: 555, name: 'Darmanitan', nameEs: 'Darmanitan', types: ['fire'], generation: 5 },
    ],
    evolutions: [
      { from: 554, to: 555, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'darumaka-galar-line',
    pokemon: [
      { id: 2554, name: 'Darumaka', nameEs: 'Darumaka (Galar)', types: ['ice'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 2555, name: 'Darmanitan', nameEs: 'Darmanitan (Galar)', types: ['ice'], generation: 8, isRegionalForm: true, region: 'Galar' },
    ],
    evolutions: [
      { from: 2554, to: 2555, method: { type: 'stone', stone: 'Piedra Hielo' } },
    ],
  },
  {
    id: 'maractus',
    pokemon: [
      { id: 556, name: 'Maractus', nameEs: 'Maractus', types: ['grass'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'dwebble-line',
    pokemon: [
      { id: 557, name: 'Dwebble', nameEs: 'Dwebble', types: ['bug', 'rock'], generation: 5 },
      { id: 558, name: 'Crustle', nameEs: 'Crustle', types: ['bug', 'rock'], generation: 5 },
    ],
    evolutions: [
      { from: 557, to: 558, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'scraggy-line',
    pokemon: [
      { id: 559, name: 'Scraggy', nameEs: 'Scraggy', types: ['dark', 'fighting'], generation: 5 },
      { id: 560, name: 'Scrafty', nameEs: 'Scrafty', types: ['dark', 'fighting'], generation: 5 },
    ],
    evolutions: [
      { from: 559, to: 560, method: { type: 'level', level: 39 } },
    ],
  },
  {
    id: 'sigilyph',
    pokemon: [
      { id: 561, name: 'Sigilyph', nameEs: 'Sigilyph', types: ['psychic', 'flying'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'yamask-line',
    pokemon: [
      { id: 562, name: 'Yamask', nameEs: 'Yamask', types: ['ghost'], generation: 5 },
      { id: 563, name: 'Cofagrigus', nameEs: 'Cofagrigus', types: ['ghost'], generation: 5 },
    ],
    evolutions: [
      { from: 562, to: 563, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'yamask-galar-line',
    pokemon: [
      { id: 2562, name: 'Yamask', nameEs: 'Yamask (Galar)', types: ['ground', 'ghost'], generation: 8, isRegionalForm: true, region: 'Galar' },
      { id: 867, name: 'Runerigus', nameEs: 'Runerigus', types: ['ground', 'ghost'], generation: 8 },
    ],
    evolutions: [
      { from: 2562, to: 867, method: { type: 'other', condition: 'Recibir 49+ daño y pasar por arco' } },
    ],
  },
  {
    id: 'tirtouga-line',
    pokemon: [
      { id: 564, name: 'Tirtouga', nameEs: 'Tirtouga', types: ['water', 'rock'], generation: 5 },
      { id: 565, name: 'Carracosta', nameEs: 'Carracosta', types: ['water', 'rock'], generation: 5 },
    ],
    evolutions: [
      { from: 564, to: 565, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'archen-line',
    pokemon: [
      { id: 566, name: 'Archen', nameEs: 'Archen', types: ['rock', 'flying'], generation: 5 },
      { id: 567, name: 'Archeops', nameEs: 'Archeops', types: ['rock', 'flying'], generation: 5 },
    ],
    evolutions: [
      { from: 566, to: 567, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'trubbish-line',
    pokemon: [
      { id: 568, name: 'Trubbish', nameEs: 'Trubbish', types: ['poison'], generation: 5 },
      { id: 569, name: 'Garbodor', nameEs: 'Garbodor', types: ['poison'], generation: 5 },
    ],
    evolutions: [
      { from: 568, to: 569, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'zorua-line',
    pokemon: [
      { id: 570, name: 'Zorua', nameEs: 'Zorua', types: ['dark'], generation: 5 },
      { id: 571, name: 'Zoroark', nameEs: 'Zoroark', types: ['dark'], generation: 5 },
    ],
    evolutions: [
      { from: 570, to: 571, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'minccino-line',
    pokemon: [
      { id: 572, name: 'Minccino', nameEs: 'Minccino', types: ['normal'], generation: 5 },
      { id: 573, name: 'Cinccino', nameEs: 'Cinccino', types: ['normal'], generation: 5 },
    ],
    evolutions: [
      { from: 572, to: 573, method: { type: 'stone', stone: 'Piedra Día' } },
    ],
  },
  {
    id: 'gothita-line',
    pokemon: [
      { id: 574, name: 'Gothita', nameEs: 'Gothita', types: ['psychic'], generation: 5 },
      { id: 575, name: 'Gothorita', nameEs: 'Gothorita', types: ['psychic'], generation: 5 },
      { id: 576, name: 'Gothitelle', nameEs: 'Gothitelle', types: ['psychic'], generation: 5 },
    ],
    evolutions: [
      { from: 574, to: 575, method: { type: 'level', level: 32 } },
      { from: 575, to: 576, method: { type: 'level', level: 41 } },
    ],
  },
  {
    id: 'solosis-line',
    pokemon: [
      { id: 577, name: 'Solosis', nameEs: 'Solosis', types: ['psychic'], generation: 5 },
      { id: 578, name: 'Duosion', nameEs: 'Duosion', types: ['psychic'], generation: 5 },
      { id: 579, name: 'Reuniclus', nameEs: 'Reuniclus', types: ['psychic'], generation: 5 },
    ],
    evolutions: [
      { from: 577, to: 578, method: { type: 'level', level: 32 } },
      { from: 578, to: 579, method: { type: 'level', level: 41 } },
    ],
  },
  {
    id: 'ducklett-line',
    pokemon: [
      { id: 580, name: 'Ducklett', nameEs: 'Ducklett', types: ['water', 'flying'], generation: 5 },
      { id: 581, name: 'Swanna', nameEs: 'Swanna', types: ['water', 'flying'], generation: 5 },
    ],
    evolutions: [
      { from: 580, to: 581, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'vanillite-line',
    pokemon: [
      { id: 582, name: 'Vanillite', nameEs: 'Vanillite', types: ['ice'], generation: 5 },
      { id: 583, name: 'Vanillish', nameEs: 'Vanillish', types: ['ice'], generation: 5 },
      { id: 584, name: 'Vanilluxe', nameEs: 'Vanilluxe', types: ['ice'], generation: 5 },
    ],
    evolutions: [
      { from: 582, to: 583, method: { type: 'level', level: 35 } },
      { from: 583, to: 584, method: { type: 'level', level: 47 } },
    ],
  },
  {
    id: 'deerling-line',
    pokemon: [
      { id: 585, name: 'Deerling', nameEs: 'Deerling', types: ['normal', 'grass'], generation: 5 },
      { id: 586, name: 'Sawsbuck', nameEs: 'Sawsbuck', types: ['normal', 'grass'], generation: 5 },
    ],
    evolutions: [
      { from: 585, to: 586, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'emolga',
    pokemon: [
      { id: 587, name: 'Emolga', nameEs: 'Emolga', types: ['electric', 'flying'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'karrablast-line',
    pokemon: [
      { id: 588, name: 'Karrablast', nameEs: 'Karrablast', types: ['bug'], generation: 5 },
      { id: 589, name: 'Escavalier', nameEs: 'Escavalier', types: ['bug', 'steel'], generation: 5 },
    ],
    evolutions: [
      { from: 588, to: 589, method: { type: 'trade', item: 'con Shelmet' } },
    ],
  },
  {
    id: 'foongus-line',
    pokemon: [
      { id: 590, name: 'Foongus', nameEs: 'Foongus', types: ['grass', 'poison'], generation: 5 },
      { id: 591, name: 'Amoonguss', nameEs: 'Amoonguss', types: ['grass', 'poison'], generation: 5 },
    ],
    evolutions: [
      { from: 590, to: 591, method: { type: 'level', level: 39 } },
    ],
  },
  {
    id: 'frillish-line',
    pokemon: [
      { id: 592, name: 'Frillish', nameEs: 'Frillish', types: ['water', 'ghost'], generation: 5 },
      { id: 593, name: 'Jellicent', nameEs: 'Jellicent', types: ['water', 'ghost'], generation: 5 },
    ],
    evolutions: [
      { from: 592, to: 593, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'alomomola',
    pokemon: [
      { id: 594, name: 'Alomomola', nameEs: 'Alomomola', types: ['water'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'joltik-line',
    pokemon: [
      { id: 595, name: 'Joltik', nameEs: 'Joltik', types: ['bug', 'electric'], generation: 5 },
      { id: 596, name: 'Galvantula', nameEs: 'Galvantula', types: ['bug', 'electric'], generation: 5 },
    ],
    evolutions: [
      { from: 595, to: 596, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'ferroseed-line',
    pokemon: [
      { id: 597, name: 'Ferroseed', nameEs: 'Ferroseed', types: ['grass', 'steel'], generation: 5 },
      { id: 598, name: 'Ferrothorn', nameEs: 'Ferrothorn', types: ['grass', 'steel'], generation: 5 },
    ],
    evolutions: [
      { from: 597, to: 598, method: { type: 'level', level: 40 } },
    ],
  },
  {
    id: 'klink-line',
    pokemon: [
      { id: 599, name: 'Klink', nameEs: 'Klink', types: ['steel'], generation: 5 },
      { id: 600, name: 'Klang', nameEs: 'Klang', types: ['steel'], generation: 5 },
      { id: 601, name: 'Klinklang', nameEs: 'Klinklang', types: ['steel'], generation: 5 },
    ],
    evolutions: [
      { from: 599, to: 600, method: { type: 'level', level: 38 } },
      { from: 600, to: 601, method: { type: 'level', level: 49 } },
    ],
  },
  {
    id: 'tynamo-line',
    pokemon: [
      { id: 602, name: 'Tynamo', nameEs: 'Tynamo', types: ['electric'], generation: 5 },
      { id: 603, name: 'Eelektrik', nameEs: 'Eelektrik', types: ['electric'], generation: 5 },
      { id: 604, name: 'Eelektross', nameEs: 'Eelektross', types: ['electric'], generation: 5 },
    ],
    evolutions: [
      { from: 602, to: 603, method: { type: 'level', level: 39 } },
      { from: 603, to: 604, method: { type: 'stone', stone: 'Piedra Trueno' } },
    ],
  },
  {
    id: 'elgyem-line',
    pokemon: [
      { id: 605, name: 'Elgyem', nameEs: 'Elgyem', types: ['psychic'], generation: 5 },
      { id: 606, name: 'Beheeyem', nameEs: 'Beheeyem', types: ['psychic'], generation: 5 },
    ],
    evolutions: [
      { from: 605, to: 606, method: { type: 'level', level: 42 } },
    ],
  },
  {
    id: 'litwick-line',
    pokemon: [
      { id: 607, name: 'Litwick', nameEs: 'Litwick', types: ['ghost', 'fire'], generation: 5 },
      { id: 608, name: 'Lampent', nameEs: 'Lampent', types: ['ghost', 'fire'], generation: 5 },
      { id: 609, name: 'Chandelure', nameEs: 'Chandelure', types: ['ghost', 'fire'], generation: 5 },
    ],
    evolutions: [
      { from: 607, to: 608, method: { type: 'level', level: 41 } },
      { from: 608, to: 609, method: { type: 'stone', stone: 'Piedra Noche' } },
    ],
  },
  {
    id: 'axew-line',
    pokemon: [
      { id: 610, name: 'Axew', nameEs: 'Axew', types: ['dragon'], generation: 5 },
      { id: 611, name: 'Fraxure', nameEs: 'Fraxure', types: ['dragon'], generation: 5 },
      { id: 612, name: 'Haxorus', nameEs: 'Haxorus', types: ['dragon'], generation: 5 },
    ],
    evolutions: [
      { from: 610, to: 611, method: { type: 'level', level: 38 } },
      { from: 611, to: 612, method: { type: 'level', level: 48 } },
    ],
  },
  {
    id: 'cubchoo-line',
    pokemon: [
      { id: 613, name: 'Cubchoo', nameEs: 'Cubchoo', types: ['ice'], generation: 5 },
      { id: 614, name: 'Beartic', nameEs: 'Beartic', types: ['ice'], generation: 5 },
    ],
    evolutions: [
      { from: 613, to: 614, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'cryogonal',
    pokemon: [
      { id: 615, name: 'Cryogonal', nameEs: 'Cryogonal', types: ['ice'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'shelmet-line',
    pokemon: [
      { id: 616, name: 'Shelmet', nameEs: 'Shelmet', types: ['bug'], generation: 5 },
      { id: 617, name: 'Accelgor', nameEs: 'Accelgor', types: ['bug'], generation: 5 },
    ],
    evolutions: [
      { from: 616, to: 617, method: { type: 'trade', item: 'con Karrablast' } },
    ],
  },
  {
    id: 'stunfisk',
    pokemon: [
      { id: 618, name: 'Stunfisk', nameEs: 'Stunfisk', types: ['ground', 'electric'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'stunfisk-galar',
    pokemon: [
      { id: 2618, name: 'Stunfisk', nameEs: 'Stunfisk (Galar)', types: ['ground', 'steel'], generation: 8, isRegionalForm: true, region: 'Galar' },
    ],
    evolutions: [],
  },
  {
    id: 'mienfoo-line',
    pokemon: [
      { id: 619, name: 'Mienfoo', nameEs: 'Mienfoo', types: ['fighting'], generation: 5 },
      { id: 620, name: 'Mienshao', nameEs: 'Mienshao', types: ['fighting'], generation: 5 },
    ],
    evolutions: [
      { from: 619, to: 620, method: { type: 'level', level: 50 } },
    ],
  },
  {
    id: 'druddigon',
    pokemon: [
      { id: 621, name: 'Druddigon', nameEs: 'Druddigon', types: ['dragon'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'golett-line',
    pokemon: [
      { id: 622, name: 'Golett', nameEs: 'Golett', types: ['ground', 'ghost'], generation: 5 },
      { id: 623, name: 'Golurk', nameEs: 'Golurk', types: ['ground', 'ghost'], generation: 5 },
    ],
    evolutions: [
      { from: 622, to: 623, method: { type: 'level', level: 43 } },
    ],
  },
  {
    id: 'pawniard-line',
    pokemon: [
      { id: 624, name: 'Pawniard', nameEs: 'Pawniard', types: ['dark', 'steel'], generation: 5 },
      { id: 625, name: 'Bisharp', nameEs: 'Bisharp', types: ['dark', 'steel'], generation: 5 },
    ],
    evolutions: [
      { from: 624, to: 625, method: { type: 'level', level: 52 } },
    ],
  },
  {
    id: 'bouffalant',
    pokemon: [
      { id: 626, name: 'Bouffalant', nameEs: 'Bouffalant', types: ['normal'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'rufflet-line',
    pokemon: [
      { id: 627, name: 'Rufflet', nameEs: 'Rufflet', types: ['normal', 'flying'], generation: 5 },
      { id: 628, name: 'Braviary', nameEs: 'Braviary', types: ['normal', 'flying'], generation: 5 },
    ],
    evolutions: [
      { from: 627, to: 628, method: { type: 'level', level: 54 } },
    ],
  },
  {
    id: 'vullaby-line',
    pokemon: [
      { id: 629, name: 'Vullaby', nameEs: 'Vullaby', types: ['dark', 'flying'], generation: 5 },
      { id: 630, name: 'Mandibuzz', nameEs: 'Mandibuzz', types: ['dark', 'flying'], generation: 5 },
    ],
    evolutions: [
      { from: 629, to: 630, method: { type: 'level', level: 54 } },
    ],
  },
  {
    id: 'heatmor',
    pokemon: [
      { id: 631, name: 'Heatmor', nameEs: 'Heatmor', types: ['fire'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'durant',
    pokemon: [
      { id: 632, name: 'Durant', nameEs: 'Durant', types: ['bug', 'steel'], generation: 5 },
    ],
    evolutions: [],
  },
  {
    id: 'deino-line',
    pokemon: [
      { id: 633, name: 'Deino', nameEs: 'Deino', types: ['dark', 'dragon'], generation: 5 },
      { id: 634, name: 'Zweilous', nameEs: 'Zweilous', types: ['dark', 'dragon'], generation: 5 },
      { id: 635, name: 'Hydreigon', nameEs: 'Hydreigon', types: ['dark', 'dragon'], generation: 5 },
    ],
    evolutions: [
      { from: 633, to: 634, method: { type: 'level', level: 50 } },
      { from: 634, to: 635, method: { type: 'level', level: 64 } },
    ],
  },
  {
    id: 'larvesta-line',
    pokemon: [
      { id: 636, name: 'Larvesta', nameEs: 'Larvesta', types: ['bug', 'fire'], generation: 5 },
      { id: 637, name: 'Volcarona', nameEs: 'Volcarona', types: ['bug', 'fire'], generation: 5 },
    ],
    evolutions: [
      { from: 636, to: 637, method: { type: 'level', level: 59 } },
    ],
  },

  // Gen 6 - Kalos
  {
    id: 'chespin-line',
    pokemon: [
      { id: 650, name: 'Chespin', nameEs: 'Chespin', types: ['grass'], generation: 6 },
      { id: 651, name: 'Quilladin', nameEs: 'Quilladin', types: ['grass'], generation: 6 },
      { id: 652, name: 'Chesnaught', nameEs: 'Chesnaught', types: ['grass', 'fighting'], generation: 6 },
    ],
    evolutions: [
      { from: 650, to: 651, method: { type: 'level', level: 16 } },
      { from: 651, to: 652, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'fennekin-line',
    pokemon: [
      { id: 653, name: 'Fennekin', nameEs: 'Fennekin', types: ['fire'], generation: 6 },
      { id: 654, name: 'Braixen', nameEs: 'Braixen', types: ['fire'], generation: 6 },
      { id: 655, name: 'Delphox', nameEs: 'Delphox', types: ['fire', 'psychic'], generation: 6 },
    ],
    evolutions: [
      { from: 653, to: 654, method: { type: 'level', level: 16 } },
      { from: 654, to: 655, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'froakie-line',
    pokemon: [
      { id: 656, name: 'Froakie', nameEs: 'Froakie', types: ['water'], generation: 6 },
      { id: 657, name: 'Frogadier', nameEs: 'Frogadier', types: ['water'], generation: 6 },
      { id: 658, name: 'Greninja', nameEs: 'Greninja', types: ['water', 'dark'], generation: 6 },
    ],
    evolutions: [
      { from: 656, to: 657, method: { type: 'level', level: 16 } },
      { from: 657, to: 658, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'bunnelby-line',
    pokemon: [
      { id: 659, name: 'Bunnelby', nameEs: 'Bunnelby', types: ['normal'], generation: 6 },
      { id: 660, name: 'Diggersby', nameEs: 'Diggersby', types: ['normal', 'ground'], generation: 6 },
    ],
    evolutions: [
      { from: 659, to: 660, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'fletchling-line',
    pokemon: [
      { id: 661, name: 'Fletchling', nameEs: 'Fletchling', types: ['normal', 'flying'], generation: 6 },
      { id: 662, name: 'Fletchinder', nameEs: 'Fletchinder', types: ['fire', 'flying'], generation: 6 },
      { id: 663, name: 'Talonflame', nameEs: 'Talonflame', types: ['fire', 'flying'], generation: 6 },
    ],
    evolutions: [
      { from: 661, to: 662, method: { type: 'level', level: 17 } },
      { from: 662, to: 663, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'scatterbug-line',
    pokemon: [
      { id: 664, name: 'Scatterbug', nameEs: 'Scatterbug', types: ['bug'], generation: 6 },
      { id: 665, name: 'Spewpa', nameEs: 'Spewpa', types: ['bug'], generation: 6 },
      { id: 666, name: 'Vivillon', nameEs: 'Vivillon', types: ['bug', 'flying'], generation: 6 },
    ],
    evolutions: [
      { from: 664, to: 665, method: { type: 'level', level: 9 } },
      { from: 665, to: 666, method: { type: 'level', level: 12 } },
    ],
  },
  {
    id: 'litleo-line',
    pokemon: [
      { id: 667, name: 'Litleo', nameEs: 'Litleo', types: ['fire', 'normal'], generation: 6 },
      { id: 668, name: 'Pyroar', nameEs: 'Pyroar', types: ['fire', 'normal'], generation: 6 },
    ],
    evolutions: [
      { from: 667, to: 668, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'flabebe-line',
    pokemon: [
      { id: 669, name: 'Flabébé', nameEs: 'Flabébé', types: ['fairy'], generation: 6 },
      { id: 670, name: 'Floette', nameEs: 'Floette', types: ['fairy'], generation: 6 },
      { id: 671, name: 'Florges', nameEs: 'Florges', types: ['fairy'], generation: 6 },
    ],
    evolutions: [
      { from: 669, to: 670, method: { type: 'level', level: 19 } },
      { from: 670, to: 671, method: { type: 'stone', stone: 'Piedra Día' } },
    ],
  },
  {
    id: 'skiddo-line',
    pokemon: [
      { id: 672, name: 'Skiddo', nameEs: 'Skiddo', types: ['grass'], generation: 6 },
      { id: 673, name: 'Gogoat', nameEs: 'Gogoat', types: ['grass'], generation: 6 },
    ],
    evolutions: [
      { from: 672, to: 673, method: { type: 'level', level: 32 } },
    ],
  },
  {
    id: 'pancham-line',
    pokemon: [
      { id: 674, name: 'Pancham', nameEs: 'Pancham', types: ['fighting'], generation: 6 },
      { id: 675, name: 'Pangoro', nameEs: 'Pangoro', types: ['fighting', 'dark'], generation: 6 },
    ],
    evolutions: [
      { from: 674, to: 675, method: { type: 'levelUp', condition: 'Nv. 32 + tipo Siniestro en equipo' } },
    ],
  },
  {
    id: 'furfrou',
    pokemon: [
      { id: 676, name: 'Furfrou', nameEs: 'Furfrou', types: ['normal'], generation: 6 },
    ],
    evolutions: [],
  },
  {
    id: 'espurr-line',
    pokemon: [
      { id: 677, name: 'Espurr', nameEs: 'Espurr', types: ['psychic'], generation: 6 },
      { id: 678, name: 'Meowstic', nameEs: 'Meowstic', types: ['psychic'], generation: 6 },
    ],
    evolutions: [
      { from: 677, to: 678, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'honedge-line',
    pokemon: [
      { id: 679, name: 'Honedge', nameEs: 'Honedge', types: ['steel', 'ghost'], generation: 6 },
      { id: 680, name: 'Doublade', nameEs: 'Doublade', types: ['steel', 'ghost'], generation: 6 },
      { id: 681, name: 'Aegislash', nameEs: 'Aegislash', types: ['steel', 'ghost'], generation: 6 },
    ],
    evolutions: [
      { from: 679, to: 680, method: { type: 'level', level: 35 } },
      { from: 680, to: 681, method: { type: 'stone', stone: 'Piedra Noche' } },
    ],
  },
  {
    id: 'spritzee-line',
    pokemon: [
      { id: 682, name: 'Spritzee', nameEs: 'Spritzee', types: ['fairy'], generation: 6 },
      { id: 683, name: 'Aromatisse', nameEs: 'Aromatisse', types: ['fairy'], generation: 6 },
    ],
    evolutions: [
      { from: 682, to: 683, method: { type: 'trade', item: 'Frasco de Aromas' } },
    ],
  },
  {
    id: 'swirlix-line',
    pokemon: [
      { id: 684, name: 'Swirlix', nameEs: 'Swirlix', types: ['fairy'], generation: 6 },
      { id: 685, name: 'Slurpuff', nameEs: 'Slurpuff', types: ['fairy'], generation: 6 },
    ],
    evolutions: [
      { from: 684, to: 685, method: { type: 'trade', item: 'Dulce de Nata' } },
    ],
  },
  {
    id: 'inkay-line',
    pokemon: [
      { id: 686, name: 'Inkay', nameEs: 'Inkay', types: ['dark', 'psychic'], generation: 6 },
      { id: 687, name: 'Malamar', nameEs: 'Malamar', types: ['dark', 'psychic'], generation: 6 },
    ],
    evolutions: [
      { from: 686, to: 687, method: { type: 'other', condition: 'Nv. 30 con consola invertida' } },
    ],
  },
  {
    id: 'binacle-line',
    pokemon: [
      { id: 688, name: 'Binacle', nameEs: 'Binacle', types: ['rock', 'water'], generation: 6 },
      { id: 689, name: 'Barbaracle', nameEs: 'Barbaracle', types: ['rock', 'water'], generation: 6 },
    ],
    evolutions: [
      { from: 688, to: 689, method: { type: 'level', level: 39 } },
    ],
  },
  {
    id: 'skrelp-line',
    pokemon: [
      { id: 690, name: 'Skrelp', nameEs: 'Skrelp', types: ['poison', 'water'], generation: 6 },
      { id: 691, name: 'Dragalge', nameEs: 'Dragalge', types: ['poison', 'dragon'], generation: 6 },
    ],
    evolutions: [
      { from: 690, to: 691, method: { type: 'level', level: 48 } },
    ],
  },
  {
    id: 'clauncher-line',
    pokemon: [
      { id: 692, name: 'Clauncher', nameEs: 'Clauncher', types: ['water'], generation: 6 },
      { id: 693, name: 'Clawitzer', nameEs: 'Clawitzer', types: ['water'], generation: 6 },
    ],
    evolutions: [
      { from: 692, to: 693, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'helioptile-line',
    pokemon: [
      { id: 694, name: 'Helioptile', nameEs: 'Helioptile', types: ['electric', 'normal'], generation: 6 },
      { id: 695, name: 'Heliolisk', nameEs: 'Heliolisk', types: ['electric', 'normal'], generation: 6 },
    ],
    evolutions: [
      { from: 694, to: 695, method: { type: 'stone', stone: 'Piedra Solar' } },
    ],
  },
  {
    id: 'tyrunt-line',
    pokemon: [
      { id: 696, name: 'Tyrunt', nameEs: 'Tyrunt', types: ['rock', 'dragon'], generation: 6 },
      { id: 697, name: 'Tyrantrum', nameEs: 'Tyrantrum', types: ['rock', 'dragon'], generation: 6 },
    ],
    evolutions: [
      { from: 696, to: 697, method: { type: 'levelUp', condition: 'Nv. 39 (día)' } },
    ],
  },
  {
    id: 'amaura-line',
    pokemon: [
      { id: 698, name: 'Amaura', nameEs: 'Amaura', types: ['rock', 'ice'], generation: 6 },
      { id: 699, name: 'Aurorus', nameEs: 'Aurorus', types: ['rock', 'ice'], generation: 6 },
    ],
    evolutions: [
      { from: 698, to: 699, method: { type: 'levelUp', condition: 'Nv. 39 (noche)' } },
    ],
  },
  {
    id: 'hawlucha',
    pokemon: [
      { id: 701, name: 'Hawlucha', nameEs: 'Hawlucha', types: ['fighting', 'flying'], generation: 6 },
    ],
    evolutions: [],
  },
  {
    id: 'dedenne',
    pokemon: [
      { id: 702, name: 'Dedenne', nameEs: 'Dedenne', types: ['electric', 'fairy'], generation: 6 },
    ],
    evolutions: [],
  },
  {
    id: 'carbink',
    pokemon: [
      { id: 703, name: 'Carbink', nameEs: 'Carbink', types: ['rock', 'fairy'], generation: 6 },
    ],
    evolutions: [],
  },
  {
    id: 'goomy-line',
    pokemon: [
      { id: 704, name: 'Goomy', nameEs: 'Goomy', types: ['dragon'], generation: 6 },
      { id: 705, name: 'Sliggoo', nameEs: 'Sliggoo', types: ['dragon'], generation: 6 },
      { id: 706, name: 'Goodra', nameEs: 'Goodra', types: ['dragon'], generation: 6 },
    ],
    evolutions: [
      { from: 704, to: 705, method: { type: 'level', level: 40 } },
      { from: 705, to: 706, method: { type: 'levelUp', condition: 'Nv. 50 (lloviendo)' } },
    ],
  },
  {
    id: 'klefki',
    pokemon: [
      { id: 707, name: 'Klefki', nameEs: 'Klefki', types: ['steel', 'fairy'], generation: 6 },
    ],
    evolutions: [],
  },
  {
    id: 'phantump-line',
    pokemon: [
      { id: 708, name: 'Phantump', nameEs: 'Phantump', types: ['ghost', 'grass'], generation: 6 },
      { id: 709, name: 'Trevenant', nameEs: 'Trevenant', types: ['ghost', 'grass'], generation: 6 },
    ],
    evolutions: [
      { from: 708, to: 709, method: { type: 'trade' } },
    ],
  },
  {
    id: 'pumpkaboo-line',
    pokemon: [
      { id: 710, name: 'Pumpkaboo', nameEs: 'Pumpkaboo', types: ['ghost', 'grass'], generation: 6 },
      { id: 711, name: 'Gourgeist', nameEs: 'Gourgeist', types: ['ghost', 'grass'], generation: 6 },
    ],
    evolutions: [
      { from: 710, to: 711, method: { type: 'trade' } },
    ],
  },
  {
    id: 'bergmite-line',
    pokemon: [
      { id: 712, name: 'Bergmite', nameEs: 'Bergmite', types: ['ice'], generation: 6 },
      { id: 713, name: 'Avalugg', nameEs: 'Avalugg', types: ['ice'], generation: 6 },
    ],
    evolutions: [
      { from: 712, to: 713, method: { type: 'level', level: 37 } },
    ],
  },
  {
    id: 'noibat-line',
    pokemon: [
      { id: 714, name: 'Noibat', nameEs: 'Noibat', types: ['flying', 'dragon'], generation: 6 },
      { id: 715, name: 'Noivern', nameEs: 'Noivern', types: ['flying', 'dragon'], generation: 6 },
    ],
    evolutions: [
      { from: 714, to: 715, method: { type: 'level', level: 48 } },
    ],
  },

  // Gen 7 - Alola
  {
    id: 'rowlet-line',
    pokemon: [
      { id: 722, name: 'Rowlet', nameEs: 'Rowlet', types: ['grass', 'flying'], generation: 7 },
      { id: 723, name: 'Dartrix', nameEs: 'Dartrix', types: ['grass', 'flying'], generation: 7 },
      { id: 724, name: 'Decidueye', nameEs: 'Decidueye', types: ['grass', 'ghost'], generation: 7 },
    ],
    evolutions: [
      { from: 722, to: 723, method: { type: 'level', level: 17 } },
      { from: 723, to: 724, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'litten-line',
    pokemon: [
      { id: 725, name: 'Litten', nameEs: 'Litten', types: ['fire'], generation: 7 },
      { id: 726, name: 'Torracat', nameEs: 'Torracat', types: ['fire'], generation: 7 },
      { id: 727, name: 'Incineroar', nameEs: 'Incineroar', types: ['fire', 'dark'], generation: 7 },
    ],
    evolutions: [
      { from: 725, to: 726, method: { type: 'level', level: 17 } },
      { from: 726, to: 727, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'popplio-line',
    pokemon: [
      { id: 728, name: 'Popplio', nameEs: 'Popplio', types: ['water'], generation: 7 },
      { id: 729, name: 'Brionne', nameEs: 'Brionne', types: ['water'], generation: 7 },
      { id: 730, name: 'Primarina', nameEs: 'Primarina', types: ['water', 'fairy'], generation: 7 },
    ],
    evolutions: [
      { from: 728, to: 729, method: { type: 'level', level: 17 } },
      { from: 729, to: 730, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'pikipek-line',
    pokemon: [
      { id: 731, name: 'Pikipek', nameEs: 'Pikipek', types: ['normal', 'flying'], generation: 7 },
      { id: 732, name: 'Trumbeak', nameEs: 'Trumbeak', types: ['normal', 'flying'], generation: 7 },
      { id: 733, name: 'Toucannon', nameEs: 'Toucannon', types: ['normal', 'flying'], generation: 7 },
    ],
    evolutions: [
      { from: 731, to: 732, method: { type: 'level', level: 14 } },
      { from: 732, to: 733, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'yungoos-line',
    pokemon: [
      { id: 734, name: 'Yungoos', nameEs: 'Yungoos', types: ['normal'], generation: 7 },
      { id: 735, name: 'Gumshoos', nameEs: 'Gumshoos', types: ['normal'], generation: 7 },
    ],
    evolutions: [
      { from: 734, to: 735, method: { type: 'levelUp', condition: 'Nv. 20 (día)' } },
    ],
  },
  {
    id: 'grubbin-line',
    pokemon: [
      { id: 736, name: 'Grubbin', nameEs: 'Grubbin', types: ['bug'], generation: 7 },
      { id: 737, name: 'Charjabug', nameEs: 'Charjabug', types: ['bug', 'electric'], generation: 7 },
      { id: 738, name: 'Vikavolt', nameEs: 'Vikavolt', types: ['bug', 'electric'], generation: 7 },
    ],
    evolutions: [
      { from: 736, to: 737, method: { type: 'level', level: 20 } },
      { from: 737, to: 738, method: { type: 'other', condition: 'Subir nivel en zona magnética' } },
    ],
  },
  {
    id: 'crabrawler-line',
    pokemon: [
      { id: 739, name: 'Crabrawler', nameEs: 'Crabrawler', types: ['fighting'], generation: 7 },
      { id: 740, name: 'Crabominable', nameEs: 'Crabominable', types: ['fighting', 'ice'], generation: 7 },
    ],
    evolutions: [
      { from: 739, to: 740, method: { type: 'other', condition: 'Subir nivel en Monte Lanakila' } },
    ],
  },
  {
    id: 'oricorio',
    pokemon: [
      { id: 741, name: 'Oricorio', nameEs: 'Oricorio', types: ['fire', 'flying'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'cutiefly-line',
    pokemon: [
      { id: 742, name: 'Cutiefly', nameEs: 'Cutiefly', types: ['bug', 'fairy'], generation: 7 },
      { id: 743, name: 'Ribombee', nameEs: 'Ribombee', types: ['bug', 'fairy'], generation: 7 },
    ],
    evolutions: [
      { from: 742, to: 743, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'rockruff-line',
    pokemon: [
      { id: 744, name: 'Rockruff', nameEs: 'Rockruff', types: ['rock'], generation: 7 },
      { id: 745, name: 'Lycanroc', nameEs: 'Lycanroc', types: ['rock'], generation: 7 },
    ],
    evolutions: [
      { from: 744, to: 745, method: { type: 'levelUp', condition: 'Nv. 25 (día/noche/crepúsculo)' } },
    ],
  },
  {
    id: 'wishiwashi',
    pokemon: [
      { id: 746, name: 'Wishiwashi', nameEs: 'Wishiwashi', types: ['water'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'mareanie-line',
    pokemon: [
      { id: 747, name: 'Mareanie', nameEs: 'Mareanie', types: ['poison', 'water'], generation: 7 },
      { id: 748, name: 'Toxapex', nameEs: 'Toxapex', types: ['poison', 'water'], generation: 7 },
    ],
    evolutions: [
      { from: 747, to: 748, method: { type: 'level', level: 38 } },
    ],
  },
  {
    id: 'mudbray-line',
    pokemon: [
      { id: 749, name: 'Mudbray', nameEs: 'Mudbray', types: ['ground'], generation: 7 },
      { id: 750, name: 'Mudsdale', nameEs: 'Mudsdale', types: ['ground'], generation: 7 },
    ],
    evolutions: [
      { from: 749, to: 750, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'dewpider-line',
    pokemon: [
      { id: 751, name: 'Dewpider', nameEs: 'Dewpider', types: ['water', 'bug'], generation: 7 },
      { id: 752, name: 'Araquanid', nameEs: 'Araquanid', types: ['water', 'bug'], generation: 7 },
    ],
    evolutions: [
      { from: 751, to: 752, method: { type: 'level', level: 22 } },
    ],
  },
  {
    id: 'fomantis-line',
    pokemon: [
      { id: 753, name: 'Fomantis', nameEs: 'Fomantis', types: ['grass'], generation: 7 },
      { id: 754, name: 'Lurantis', nameEs: 'Lurantis', types: ['grass'], generation: 7 },
    ],
    evolutions: [
      { from: 753, to: 754, method: { type: 'levelUp', condition: 'Nv. 34 (día)' } },
    ],
  },
  {
    id: 'morelull-line',
    pokemon: [
      { id: 755, name: 'Morelull', nameEs: 'Morelull', types: ['grass', 'fairy'], generation: 7 },
      { id: 756, name: 'Shiinotic', nameEs: 'Shiinotic', types: ['grass', 'fairy'], generation: 7 },
    ],
    evolutions: [
      { from: 755, to: 756, method: { type: 'level', level: 24 } },
    ],
  },
  {
    id: 'salandit-line',
    pokemon: [
      { id: 757, name: 'Salandit', nameEs: 'Salandit', types: ['poison', 'fire'], generation: 7 },
      { id: 758, name: 'Salazzle', nameEs: 'Salazzle', types: ['poison', 'fire'], generation: 7 },
    ],
    evolutions: [
      { from: 757, to: 758, method: { type: 'levelUp', condition: 'Nv. 33 (♀)' } },
    ],
  },
  {
    id: 'stufful-line',
    pokemon: [
      { id: 759, name: 'Stufful', nameEs: 'Stufful', types: ['normal', 'fighting'], generation: 7 },
      { id: 760, name: 'Bewear', nameEs: 'Bewear', types: ['normal', 'fighting'], generation: 7 },
    ],
    evolutions: [
      { from: 759, to: 760, method: { type: 'level', level: 27 } },
    ],
  },
  {
    id: 'bounsweet-line',
    pokemon: [
      { id: 761, name: 'Bounsweet', nameEs: 'Bounsweet', types: ['grass'], generation: 7 },
      { id: 762, name: 'Steenee', nameEs: 'Steenee', types: ['grass'], generation: 7 },
      { id: 763, name: 'Tsareena', nameEs: 'Tsareena', types: ['grass'], generation: 7 },
    ],
    evolutions: [
      { from: 761, to: 762, method: { type: 'level', level: 18 } },
      { from: 762, to: 763, method: { type: 'levelUp', condition: 'Subir nivel con Pisotón' } },
    ],
  },
  {
    id: 'comfey',
    pokemon: [
      { id: 764, name: 'Comfey', nameEs: 'Comfey', types: ['fairy'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'oranguru',
    pokemon: [
      { id: 765, name: 'Oranguru', nameEs: 'Oranguru', types: ['normal', 'psychic'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'passimian',
    pokemon: [
      { id: 766, name: 'Passimian', nameEs: 'Passimian', types: ['fighting'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'wimpod-line',
    pokemon: [
      { id: 767, name: 'Wimpod', nameEs: 'Wimpod', types: ['bug', 'water'], generation: 7 },
      { id: 768, name: 'Golisopod', nameEs: 'Golisopod', types: ['bug', 'water'], generation: 7 },
    ],
    evolutions: [
      { from: 767, to: 768, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'sandygast-line',
    pokemon: [
      { id: 769, name: 'Sandygast', nameEs: 'Sandygast', types: ['ghost', 'ground'], generation: 7 },
      { id: 770, name: 'Palossand', nameEs: 'Palossand', types: ['ghost', 'ground'], generation: 7 },
    ],
    evolutions: [
      { from: 769, to: 770, method: { type: 'level', level: 42 } },
    ],
  },
  {
    id: 'pyukumuku',
    pokemon: [
      { id: 771, name: 'Pyukumuku', nameEs: 'Pyukumuku', types: ['water'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'minior',
    pokemon: [
      { id: 774, name: 'Minior', nameEs: 'Minior', types: ['rock', 'flying'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'komala',
    pokemon: [
      { id: 775, name: 'Komala', nameEs: 'Komala', types: ['normal'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'turtonator',
    pokemon: [
      { id: 776, name: 'Turtonator', nameEs: 'Turtonator', types: ['fire', 'dragon'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'togedemaru',
    pokemon: [
      { id: 777, name: 'Togedemaru', nameEs: 'Togedemaru', types: ['electric', 'steel'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'mimikyu',
    pokemon: [
      { id: 778, name: 'Mimikyu', nameEs: 'Mimikyu', types: ['ghost', 'fairy'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'bruxish',
    pokemon: [
      { id: 779, name: 'Bruxish', nameEs: 'Bruxish', types: ['water', 'psychic'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'drampa',
    pokemon: [
      { id: 780, name: 'Drampa', nameEs: 'Drampa', types: ['normal', 'dragon'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'dhelmise',
    pokemon: [
      { id: 781, name: 'Dhelmise', nameEs: 'Dhelmise', types: ['ghost', 'grass'], generation: 7 },
    ],
    evolutions: [],
  },
  {
    id: 'jangmo-o-line',
    pokemon: [
      { id: 782, name: 'Jangmo-o', nameEs: 'Jangmo-o', types: ['dragon'], generation: 7 },
      { id: 783, name: 'Hakamo-o', nameEs: 'Hakamo-o', types: ['dragon', 'fighting'], generation: 7 },
      { id: 784, name: 'Kommo-o', nameEs: 'Kommo-o', types: ['dragon', 'fighting'], generation: 7 },
    ],
    evolutions: [
      { from: 782, to: 783, method: { type: 'level', level: 35 } },
      { from: 783, to: 784, method: { type: 'level', level: 45 } },
    ],
  },

  // Gen 8 - Galar
  {
    id: 'grookey-line',
    pokemon: [
      { id: 810, name: 'Grookey', nameEs: 'Grookey', types: ['grass'], generation: 8 },
      { id: 811, name: 'Thwackey', nameEs: 'Thwackey', types: ['grass'], generation: 8 },
      { id: 812, name: 'Rillaboom', nameEs: 'Rillaboom', types: ['grass'], generation: 8 },
    ],
    evolutions: [
      { from: 810, to: 811, method: { type: 'level', level: 16 } },
      { from: 811, to: 812, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'scorbunny-line',
    pokemon: [
      { id: 813, name: 'Scorbunny', nameEs: 'Scorbunny', types: ['fire'], generation: 8 },
      { id: 814, name: 'Raboot', nameEs: 'Raboot', types: ['fire'], generation: 8 },
      { id: 815, name: 'Cinderace', nameEs: 'Cinderace', types: ['fire'], generation: 8 },
    ],
    evolutions: [
      { from: 813, to: 814, method: { type: 'level', level: 16 } },
      { from: 814, to: 815, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'sobble-line',
    pokemon: [
      { id: 816, name: 'Sobble', nameEs: 'Sobble', types: ['water'], generation: 8 },
      { id: 817, name: 'Drizzile', nameEs: 'Drizzile', types: ['water'], generation: 8 },
      { id: 818, name: 'Inteleon', nameEs: 'Inteleon', types: ['water'], generation: 8 },
    ],
    evolutions: [
      { from: 816, to: 817, method: { type: 'level', level: 16 } },
      { from: 817, to: 818, method: { type: 'level', level: 35 } },
    ],
  },
  {
    id: 'skwovet-line',
    pokemon: [
      { id: 819, name: 'Skwovet', nameEs: 'Skwovet', types: ['normal'], generation: 8 },
      { id: 820, name: 'Greedent', nameEs: 'Greedent', types: ['normal'], generation: 8 },
    ],
    evolutions: [
      { from: 819, to: 820, method: { type: 'level', level: 24 } },
    ],
  },
  {
    id: 'rookidee-line',
    pokemon: [
      { id: 821, name: 'Rookidee', nameEs: 'Rookidee', types: ['flying'], generation: 8 },
      { id: 822, name: 'Corvisquire', nameEs: 'Corvisquire', types: ['flying'], generation: 8 },
      { id: 823, name: 'Corviknight', nameEs: 'Corviknight', types: ['flying', 'steel'], generation: 8 },
    ],
    evolutions: [
      { from: 821, to: 822, method: { type: 'level', level: 18 } },
      { from: 822, to: 823, method: { type: 'level', level: 38 } },
    ],
  },
  {
    id: 'blipbug-line',
    pokemon: [
      { id: 824, name: 'Blipbug', nameEs: 'Blipbug', types: ['bug'], generation: 8 },
      { id: 825, name: 'Dottler', nameEs: 'Dottler', types: ['bug', 'psychic'], generation: 8 },
      { id: 826, name: 'Orbeetle', nameEs: 'Orbeetle', types: ['bug', 'psychic'], generation: 8 },
    ],
    evolutions: [
      { from: 824, to: 825, method: { type: 'level', level: 10 } },
      { from: 825, to: 826, method: { type: 'level', level: 30 } },
    ],
  },
  {
    id: 'nickit-line',
    pokemon: [
      { id: 827, name: 'Nickit', nameEs: 'Nickit', types: ['dark'], generation: 8 },
      { id: 828, name: 'Thievul', nameEs: 'Thievul', types: ['dark'], generation: 8 },
    ],
    evolutions: [
      { from: 827, to: 828, method: { type: 'level', level: 18 } },
    ],
  },
  {
    id: 'gossifleur-line',
    pokemon: [
      { id: 829, name: 'Gossifleur', nameEs: 'Gossifleur', types: ['grass'], generation: 8 },
      { id: 830, name: 'Eldegoss', nameEs: 'Eldegoss', types: ['grass'], generation: 8 },
    ],
    evolutions: [
      { from: 829, to: 830, method: { type: 'level', level: 20 } },
    ],
  },
  {
    id: 'wooloo-line',
    pokemon: [
      { id: 831, name: 'Wooloo', nameEs: 'Wooloo', types: ['normal'], generation: 8 },
      { id: 832, name: 'Dubwool', nameEs: 'Dubwool', types: ['normal'], generation: 8 },
    ],
    evolutions: [
      { from: 831, to: 832, method: { type: 'level', level: 24 } },
    ],
  },
  {
    id: 'chewtle-line',
    pokemon: [
      { id: 833, name: 'Chewtle', nameEs: 'Chewtle', types: ['water'], generation: 8 },
      { id: 834, name: 'Drednaw', nameEs: 'Drednaw', types: ['water', 'rock'], generation: 8 },
    ],
    evolutions: [
      { from: 833, to: 834, method: { type: 'level', level: 22 } },
    ],
  },
  {
    id: 'yamper-line',
    pokemon: [
      { id: 835, name: 'Yamper', nameEs: 'Yamper', types: ['electric'], generation: 8 },
      { id: 836, name: 'Boltund', nameEs: 'Boltund', types: ['electric'], generation: 8 },
    ],
    evolutions: [
      { from: 835, to: 836, method: { type: 'level', level: 25 } },
    ],
  },
  {
    id: 'rolycoly-line',
    pokemon: [
      { id: 837, name: 'Rolycoly', nameEs: 'Rolycoly', types: ['rock'], generation: 8 },
      { id: 838, name: 'Carkol', nameEs: 'Carkol', types: ['rock', 'fire'], generation: 8 },
      { id: 839, name: 'Coalossal', nameEs: 'Coalossal', types: ['rock', 'fire'], generation: 8 },
    ],
    evolutions: [
      { from: 837, to: 838, method: { type: 'level', level: 18 } },
      { from: 838, to: 839, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'applin-line',
    pokemon: [
      { id: 840, name: 'Applin', nameEs: 'Applin', types: ['grass', 'dragon'], generation: 8 },
      { id: 841, name: 'Flapple', nameEs: 'Flapple', types: ['grass', 'dragon'], generation: 8 },
      { id: 842, name: 'Appletun', nameEs: 'Appletun', types: ['grass', 'dragon'], generation: 8 },
    ],
    evolutions: [
      { from: 840, to: 841, method: { type: 'other', condition: 'Manzana Ácida' } },
      { from: 840, to: 842, method: { type: 'other', condition: 'Manzana Dulce' } },
    ],
  },
  {
    id: 'silicobra-line',
    pokemon: [
      { id: 843, name: 'Silicobra', nameEs: 'Silicobra', types: ['ground'], generation: 8 },
      { id: 844, name: 'Sandaconda', nameEs: 'Sandaconda', types: ['ground'], generation: 8 },
    ],
    evolutions: [
      { from: 843, to: 844, method: { type: 'level', level: 36 } },
    ],
  },
  {
    id: 'cramorant',
    pokemon: [
      { id: 845, name: 'Cramorant', nameEs: 'Cramorant', types: ['flying', 'water'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'arrokuda-line',
    pokemon: [
      { id: 846, name: 'Arrokuda', nameEs: 'Arrokuda', types: ['water'], generation: 8 },
      { id: 847, name: 'Barraskewda', nameEs: 'Barraskewda', types: ['water'], generation: 8 },
    ],
    evolutions: [
      { from: 846, to: 847, method: { type: 'level', level: 26 } },
    ],
  },
  {
    id: 'toxel-line',
    pokemon: [
      { id: 848, name: 'Toxel', nameEs: 'Toxel', types: ['electric', 'poison'], generation: 8 },
      { id: 849, name: 'Toxtricity', nameEs: 'Toxtricity', types: ['electric', 'poison'], generation: 8 },
    ],
    evolutions: [
      { from: 848, to: 849, method: { type: 'levelUp', condition: 'Nv. 30 (forma según naturaleza)' } },
    ],
  },
  {
    id: 'sizzlipede-line',
    pokemon: [
      { id: 850, name: 'Sizzlipede', nameEs: 'Sizzlipede', types: ['fire', 'bug'], generation: 8 },
      { id: 851, name: 'Centiskorch', nameEs: 'Centiskorch', types: ['fire', 'bug'], generation: 8 },
    ],
    evolutions: [
      { from: 850, to: 851, method: { type: 'level', level: 28 } },
    ],
  },
  {
    id: 'clobbopus-line',
    pokemon: [
      { id: 852, name: 'Clobbopus', nameEs: 'Clobbopus', types: ['fighting'], generation: 8 },
      { id: 853, name: 'Grapploct', nameEs: 'Grapploct', types: ['fighting'], generation: 8 },
    ],
    evolutions: [
      { from: 852, to: 853, method: { type: 'levelUp', condition: 'Subir nivel con Mofa' } },
    ],
  },
  {
    id: 'sinistea-line',
    pokemon: [
      { id: 854, name: 'Sinistea', nameEs: 'Sinistea', types: ['ghost'], generation: 8 },
      { id: 855, name: 'Polteageist', nameEs: 'Polteageist', types: ['ghost'], generation: 8 },
    ],
    evolutions: [
      { from: 854, to: 855, method: { type: 'other', condition: 'Tetera Agrietada/Tetera Antigua' } },
    ],
  },
  {
    id: 'hatenna-line',
    pokemon: [
      { id: 856, name: 'Hatenna', nameEs: 'Hatenna', types: ['psychic'], generation: 8 },
      { id: 857, name: 'Hattrem', nameEs: 'Hattrem', types: ['psychic'], generation: 8 },
      { id: 858, name: 'Hatterene', nameEs: 'Hatterene', types: ['psychic', 'fairy'], generation: 8 },
    ],
    evolutions: [
      { from: 856, to: 857, method: { type: 'level', level: 32 } },
      { from: 857, to: 858, method: { type: 'level', level: 42 } },
    ],
  },
  {
    id: 'impidimp-line',
    pokemon: [
      { id: 859, name: 'Impidimp', nameEs: 'Impidimp', types: ['dark', 'fairy'], generation: 8 },
      { id: 860, name: 'Morgrem', nameEs: 'Morgrem', types: ['dark', 'fairy'], generation: 8 },
      { id: 861, name: 'Grimmsnarl', nameEs: 'Grimmsnarl', types: ['dark', 'fairy'], generation: 8 },
    ],
    evolutions: [
      { from: 859, to: 860, method: { type: 'level', level: 32 } },
      { from: 860, to: 861, method: { type: 'level', level: 42 } },
    ],
  },
  {
    id: 'milcery-line',
    pokemon: [
      { id: 868, name: 'Milcery', nameEs: 'Milcery', types: ['fairy'], generation: 8 },
      { id: 869, name: 'Alcremie', nameEs: 'Alcremie', types: ['fairy'], generation: 8 },
    ],
    evolutions: [
      { from: 868, to: 869, method: { type: 'other', condition: 'Girar con dulce equipado' } },
    ],
  },
  {
    id: 'falinks',
    pokemon: [
      { id: 870, name: 'Falinks', nameEs: 'Falinks', types: ['fighting'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'pincurchin',
    pokemon: [
      { id: 871, name: 'Pincurchin', nameEs: 'Pincurchin', types: ['electric'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'snom-line',
    pokemon: [
      { id: 872, name: 'Snom', nameEs: 'Snom', types: ['ice', 'bug'], generation: 8 },
      { id: 873, name: 'Frosmoth', nameEs: 'Frosmoth', types: ['ice', 'bug'], generation: 8 },
    ],
    evolutions: [
      { from: 872, to: 873, method: { type: 'friendship', time: 'night' } },
    ],
  },
  {
    id: 'stonjourner',
    pokemon: [
      { id: 874, name: 'Stonjourner', nameEs: 'Stonjourner', types: ['rock'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'eiscue',
    pokemon: [
      { id: 875, name: 'Eiscue', nameEs: 'Eiscue', types: ['ice'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'indeedee',
    pokemon: [
      { id: 876, name: 'Indeedee', nameEs: 'Indeedee', types: ['psychic', 'normal'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'morpeko',
    pokemon: [
      { id: 877, name: 'Morpeko', nameEs: 'Morpeko', types: ['electric', 'dark'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'cufant-line',
    pokemon: [
      { id: 878, name: 'Cufant', nameEs: 'Cufant', types: ['steel'], generation: 8 },
      { id: 879, name: 'Copperajah', nameEs: 'Copperajah', types: ['steel'], generation: 8 },
    ],
    evolutions: [
      { from: 878, to: 879, method: { type: 'level', level: 34 } },
    ],
  },
  {
    id: 'dracozolt',
    pokemon: [
      { id: 880, name: 'Dracozolt', nameEs: 'Dracozolt', types: ['electric', 'dragon'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'arctozolt',
    pokemon: [
      { id: 881, name: 'Arctozolt', nameEs: 'Arctozolt', types: ['electric', 'ice'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'dracovish',
    pokemon: [
      { id: 882, name: 'Dracovish', nameEs: 'Dracovish', types: ['water', 'dragon'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'arctovish',
    pokemon: [
      { id: 883, name: 'Arctovish', nameEs: 'Arctovish', types: ['water', 'ice'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'duraludon',
    pokemon: [
      { id: 884, name: 'Duraludon', nameEs: 'Duraludon', types: ['steel', 'dragon'], generation: 8 },
    ],
    evolutions: [],
  },
  {
    id: 'dreepy-line',
    pokemon: [
      { id: 885, name: 'Dreepy', nameEs: 'Dreepy', types: ['dragon', 'ghost'], generation: 8 },
      { id: 886, name: 'Drakloak', nameEs: 'Drakloak', types: ['dragon', 'ghost'], generation: 8 },
      { id: 887, name: 'Dragapult', nameEs: 'Dragapult', types: ['dragon', 'ghost'], generation: 8 },
    ],
    evolutions: [
      { from: 885, to: 886, method: { type: 'level', level: 50 } },
      { from: 886, to: 887, method: { type: 'level', level: 60 } },
    ],
  },
];

// Get all unique Pokemon from evolution lines
export function getAllPokemon(): Pokemon[] {
  const pokemonMap = new Map<number, Pokemon>();
  
  EVOLUTION_LINES.forEach(line => {
    line.pokemon.forEach(pokemon => {
      if (!pokemonMap.has(pokemon.id)) {
        pokemonMap.set(pokemon.id, pokemon);
      }
    });
  });
  
  return Array.from(pokemonMap.values()).sort((a, b) => a.id - b.id);
}

// Get generation names
export const GENERATION_NAMES: Record<number, string> = {
  1: 'Kanto (Gen 1)',
  2: 'Johto (Gen 2)',
  3: 'Hoenn (Gen 3)',
  4: 'Sinnoh (Gen 4)',
  5: 'Teselia (Gen 5)',
  6: 'Kalos (Gen 6)',
  7: 'Alola (Gen 7)',
  8: 'Galar (Gen 8)',
};
