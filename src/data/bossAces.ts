export interface BossAceInfo {
  species: string;
  level: number;
}

export const BOSS_ACES_BY_ID: Record<string, BossAceInfo> = {
  // Kanto
  'kanto-gym-1': { species: 'Onix', level: 21 },
  'kanto-gym-2': { species: 'Starmie', level: 32 },
  'kanto-gym-3': { species: 'Raichu', level: 36 },
  'kanto-gym-4': { species: 'Vileplume', level: 44 },
  'kanto-gym-5': { species: 'Weezing', level: 65 },
  'kanto-gym-6': { species: 'Alakazam', level: 65 },
  'kanto-gym-7': { species: 'Arcanine', level: 71 },
  'kanto-gym-8': { species: 'Rhydon', level: 75 },
  'kanto-elite-1': { species: 'Lapras', level: 81 },
  'kanto-elite-2': { species: 'Machamp', level: 84 },
  'kanto-elite-3': { species: 'Gengar', level: 87 },
  'kanto-elite-4': { species: 'Dragonite', level: 90 },
  'kanto-champion': { species: 'Charizard', level: 95 },

  // Johto
  'johto-gym-1': { species: 'Pidgeotto', level: 20 },
  'johto-gym-2': { species: 'Scyther', level: 26 },
  'johto-gym-3': { species: 'Miltank', level: 29 },
  'johto-gym-4': { species: 'Gengar', level: 38 },
  'johto-gym-5': { species: 'Poliwrath', level: 47 },
  'johto-gym-6': { species: 'Steelix', level: 53 },
  'johto-gym-7': { species: 'Piloswine', level: 51 },
  'johto-gym-8': { species: 'Kingdra', level: 62 },
  'johto-elite-1': { species: 'Xatu', level: 63 },
  'johto-elite-2': { species: 'Crobat', level: 66 },
  'johto-elite-3': { species: 'Machamp', level: 69 },
  'johto-elite-4': { species: 'Houndoom', level: 71 },
  'johto-champion': { species: 'Dragonite', level: 75 },

  // Hoenn
  'hoenn-gym-1': { species: 'Nosepass', level: 23 },
  'hoenn-gym-2': { species: 'Hariyama', level: 29 },
  'hoenn-gym-3': { species: 'Manectric', level: 36 },
  'hoenn-gym-4': { species: 'Torkoal', level: 44 },
  'hoenn-gym-5': { species: 'Slaking', level: 47 },
  'hoenn-gym-6': { species: 'Altaria', level: 50 },
  'hoenn-gym-7': { species: 'Solrock', level: 63 },
  'hoenn-gym-8': { species: 'Kingdra', level: 69 },
  'hoenn-elite-1': { species: 'Absol', level: 74 },
  'hoenn-elite-2': { species: 'Dusclops', level: 77 },
  'hoenn-elite-3': { species: 'Walrein', level: 80 },
  'hoenn-elite-4': { species: 'Salamence', level: 83 },
  'hoenn-champion': { species: 'Milotic', level: 87 },

  // Sinnoh
  'sinnoh-gym-1': { species: 'Cranidos', level: 21 },
  'sinnoh-gym-2': { species: 'Roserade', level: 33 },
  'sinnoh-gym-3': { species: 'Mismagius', level: 39 },
  'sinnoh-gym-4': { species: 'Lucario', level: 48 },
  'sinnoh-gym-5': { species: 'Floatzel', level: 56 },
  'sinnoh-gym-6': { species: 'Bastiodon', level: 62 },
  'sinnoh-gym-7': { species: 'Abomasnow', level: 66 },
  'sinnoh-gym-8': { species: 'Electivire', level: 75 },
  'sinnoh-elite-1': { species: 'Drapion', level: 80 },
  'sinnoh-elite-2': { species: 'Hippowdon', level: 83 },
  'sinnoh-elite-3': { species: 'Infernape', level: 86 },
  'sinnoh-elite-4': { species: 'Bronzong', level: 89 },
  'sinnoh-champion': { species: 'Garchomp', level: 93 },

  // Teselia / Unova
  'unova-gym-1': { species: 'Simisage', level: 21 },
  'unova-gym-2': { species: 'Watchog', level: 30 },
  'unova-gym-3': { species: 'Leavanny', level: 35 },
  'unova-gym-4': { species: 'Zebstrika', level: 41 },
  'unova-gym-5': { species: 'Excadrill', level: 47 },
  'unova-gym-6': { species: 'Swanna', level: 53 },
  'unova-gym-7': { species: 'Beartic', level: 59 },
  'unova-gym-8': { species: 'Haxorus', level: 65 },
  'unova-elite-1': { species: 'Chandelure', level: 75 },
  'unova-elite-2': { species: 'Bisharp', level: 75 },
  'unova-elite-3': { species: 'Gothitelle', level: 75 },
  'unova-elite-4': { species: 'Mienshao', level: 75 },
  'unova-champion': { species: 'Reshiram', level: 78 },
  'unova-champion-2': { species: 'Hydreigon', level: 79 },

  // Kalos
  'kalos-gym-1': { species: 'Vivillon', level: 18 },
  'kalos-gym-2': { species: 'Tyrantrum', level: 38 },
  'kalos-gym-3': { species: 'Hawlucha', level: 48 },
  'kalos-gym-4': { species: 'Gogoat', level: 51 },
  'kalos-gym-5': { species: 'Heliolisk', level: 56 },
  'kalos-gym-6': { species: 'Sylveon', level: 63 },
  'kalos-gym-7': { species: 'Meowstic', level: 72 },
  'kalos-gym-8': { species: 'Avalugg', level: 89 },
  'kalos-elite-1': { species: 'Talonflame', level: 98 },
  'kalos-elite-2': { species: 'Barbaracle', level: 98 },
  'kalos-elite-3': { species: 'Aegislash', level: 98 },
  'kalos-elite-4': { species: 'Noivern', level: 98 },
  'kalos-champion': { species: 'Gardevoir', level: 100 },

  // Alola
  'alola-dominant-1': { species: 'Gumshoos', level: 18 },
  'alola-kahuna-1': { species: 'Crabominable', level: 24 },
  'alola-dominant-2': { species: 'Araquanid', level: 30 },
  'alola-dominant-3': { species: 'Marowak', level: 33 },
  'alola-dominant-4': { species: 'Lurantis', level: 36 },
  'alola-kahuna-2': { species: 'Lycanroc', level: 42 },
  'alola-dominant-5': { species: 'Togedemaru', level: 50 },
  'alola-dominant-6': { species: 'Mimikyu', level: 53 },
  'alola-kahuna-3': { species: 'Persian', level: 66 },
  'alola-dominant-7': { species: 'Kommo-o', level: 74 },
  'alola-dominant-8': { species: 'Ribombee', level: 83 },
  'alola-kahuna-4': { species: 'Mudsdale', level: 81 },
  'alola-elite-1': { species: 'Dugtrio', level: 86 },
  'alola-elite-2': { species: 'Lycanroc', level: 86 },
  'alola-elite-3': { species: 'Palossand', level: 86 },
  'alola-elite-4': { species: 'Toucannon', level: 86 },
  'alola-champion': { species: 'Incineroar', level: 90 },

  // Galar
  'galar-gym-1': { species: 'Eldegoss', level: 30 },
  'galar-gym-2': { species: 'Drednaw', level: 36 },
  'galar-gym-3': { species: 'Centiskorch', level: 41 },
  'galar-gym-4': { species: 'Machamp', level: 54 },
  'galar-gym-5': { species: 'Alcremie', level: 57 },
  'galar-gym-6': { species: 'Coalossal', level: 63 },
  'galar-gym-7': { species: 'Obstagoon', level: 69 },
  'galar-gym-8': { species: 'Duraludon', level: 72 },
  'galar-elite-1': { species: 'Grimmsnarl', level: 74 },
  'galar-elite-2': { species: 'Dubwool', level: 75 },
  'galar-elite-3': { species: 'Hatterene', level: 77 },
  'galar-champion': { species: 'Charizard', level: 98 },
};

/**
 * Obtiene el Pokémon insignia y nivel para un combate de jefe
 */
export function getBossAce(battle: { id?: string; name?: string; maxLevel?: number } | null): BossAceInfo | null {
  if (!battle) return null;
  if (battle.id && BOSS_ACES_BY_ID[battle.id]) {
    return BOSS_ACES_BY_ID[battle.id];
  }
  // Fallback genérico si no se encuentra en el mapa
  return {
    species: 'Gyarados',
    level: battle.maxLevel || 50,
  };
}
