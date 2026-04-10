// Starter Pokémon data and cumulative queue logic

export interface StarterPokemon {
  id: string;
  name: string;
  type: string;
  typeEmoji: string;
  generation: number;
  regionId: string;
}

export const STARTERS_BY_REGION: Record<string, StarterPokemon[]> = {
  kanto: [
    { id: 'charmander', name: 'Charmander', type: 'Fuego', typeEmoji: '🔥', generation: 1, regionId: 'kanto' },
    { id: 'bulbasaur', name: 'Bulbasaur', type: 'Planta', typeEmoji: '🌿', generation: 1, regionId: 'kanto' },
    { id: 'squirtle', name: 'Squirtle', type: 'Agua', typeEmoji: '💧', generation: 1, regionId: 'kanto' },
  ],
  hoenn: [
    { id: 'treecko', name: 'Treecko', type: 'Planta', typeEmoji: '🌿', generation: 3, regionId: 'hoenn' },
    { id: 'torchic', name: 'Torchic', type: 'Fuego', typeEmoji: '🔥', generation: 3, regionId: 'hoenn' },
    { id: 'mudkip', name: 'Mudkip', type: 'Agua', typeEmoji: '💧', generation: 3, regionId: 'hoenn' },
  ],
  johto: [
    { id: 'chikorita', name: 'Chikorita', type: 'Planta', typeEmoji: '🌿', generation: 2, regionId: 'johto' },
    { id: 'cyndaquil', name: 'Cyndaquil', type: 'Fuego', typeEmoji: '🔥', generation: 2, regionId: 'johto' },
    { id: 'totodile', name: 'Totodile', type: 'Agua', typeEmoji: '💧', generation: 2, regionId: 'johto' },
  ],
  sinnoh: [
    { id: 'turtwig', name: 'Turtwig', type: 'Planta', typeEmoji: '🌿', generation: 4, regionId: 'sinnoh' },
    { id: 'chimchar', name: 'Chimchar', type: 'Fuego', typeEmoji: '🔥', generation: 4, regionId: 'sinnoh' },
    { id: 'piplup', name: 'Piplup', type: 'Agua', typeEmoji: '💧', generation: 4, regionId: 'sinnoh' },
  ],
  unova: [
    { id: 'snivy', name: 'Snivy', type: 'Planta', typeEmoji: '🌿', generation: 5, regionId: 'unova' },
    { id: 'tepig', name: 'Tepig', type: 'Fuego', typeEmoji: '🔥', generation: 5, regionId: 'unova' },
    { id: 'oshawott', name: 'Oshawott', type: 'Agua', typeEmoji: '💧', generation: 5, regionId: 'unova' },
  ],
  kalos: [
    { id: 'chespin', name: 'Chespin', type: 'Planta', typeEmoji: '🌿', generation: 6, regionId: 'kalos' },
    { id: 'fennekin', name: 'Fennekin', type: 'Fuego', typeEmoji: '🔥', generation: 6, regionId: 'kalos' },
    { id: 'froakie', name: 'Froakie', type: 'Agua', typeEmoji: '💧', generation: 6, regionId: 'kalos' },
  ],
  alola: [
    { id: 'rowlet', name: 'Rowlet', type: 'Planta', typeEmoji: '🌿', generation: 7, regionId: 'alola' },
    { id: 'litten', name: 'Litten', type: 'Fuego', typeEmoji: '🔥', generation: 7, regionId: 'alola' },
    { id: 'popplio', name: 'Popplio', type: 'Agua', typeEmoji: '💧', generation: 7, regionId: 'alola' },
  ],
};

// Cumulative order: each region includes all previous regions' starters
const REGION_ORDER = ['kanto', 'hoenn', 'johto', 'sinnoh', 'unova', 'kalos', 'alola'];

/** Get all starters available for a given region (cumulative) */
export function getStartersForRegion(regionId: string): StarterPokemon[] {
  const idx = REGION_ORDER.indexOf(regionId);
  if (idx === -1) return [];
  const starters: StarterPokemon[] = [];
  for (let i = 0; i <= idx; i++) {
    const regionStarters = STARTERS_BY_REGION[REGION_ORDER[i]];
    if (regionStarters) starters.push(...regionStarters);
  }
  return starters;
}

/** Get starter by ID from the full pool */
export function getStarterById(id: string): StarterPokemon | undefined {
  for (const starters of Object.values(STARTERS_BY_REGION)) {
    const found = starters.find(s => s.id === id);
    if (found) return found;
  }
  return undefined;
}

/** Get starter IDs for a region (cumulative) */
export function getStarterIdsForRegion(regionId: string): string[] {
  return getStartersForRegion(regionId).map(s => s.id);
}
