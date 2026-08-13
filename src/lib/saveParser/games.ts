export const GAME_NAMES: Record<number, string> = {
  1: 'Zafiro',
  2: 'Rubí',
  3: 'Esmeralda',
  4: 'Rojo Fuego',
  5: 'Verde Hoja',
  7: 'HeartGold',
  8: 'SoulSilver',
  10: 'Diamante',
  11: 'Perla',
  12: 'Platino',
  15: 'Colosseum / XD',
  20: 'Blanco',
  21: 'Negro',
  22: 'Blanco 2',
  23: 'Negro 2',
};

export function getGameName(id: number): string | undefined {
  return GAME_NAMES[id];
}
