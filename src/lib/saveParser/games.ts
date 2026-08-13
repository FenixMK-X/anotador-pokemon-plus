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
  24: 'X',
  25: 'Y',
  26: 'Zafiro Alfa',
  27: 'Rubí Omega',
  30: 'Sol',
  31: 'Luna',
  32: 'Ultra Sol',
  33: 'Ultra Luna',
  34: 'Let\'s Go Pikachu',
  35: 'Let\'s Go Eevee',
  36: 'Pokémon GO',
  39: 'Espada',
  40: 'Escudo',
  41: 'Diamante Brillante',
  42: 'Perla Reluciente',
  43: 'Leyendas Arceus'
};

export function getGameName(id: number): string | undefined {
  return GAME_NAMES[id];
}
