export interface CalcItem {
  id: string;
  name: string;
  nameEn: string;
  category: 'offensive' | 'defensive' | 'type-boost' | 'berry' | 'special';
  typeBoost?: string; // tipo que potencia
  multiplier?: number;
  effectDescription: string;
  isDefensive?: boolean;
  isOffensive?: boolean;
}

export const CALC_ITEMS: CalcItem[] = [
  // --- OFENSIVOS GENERALES ---
  {
    id: 'none',
    name: 'Sin objeto',
    nameEn: 'No item',
    category: 'offensive',
    effectDescription: 'Ningún efecto de objeto',
    isOffensive: true,
    isDefensive: true,
  },
  {
    id: 'life-orb',
    name: 'Vidasfera (x1.3)',
    nameEn: 'Life Orb',
    category: 'offensive',
    multiplier: 1.3,
    effectDescription: '+30% de daño a cambio de 10% de PS por golpe',
    isOffensive: true,
  },
  {
    id: 'choice-band',
    name: 'Cinta Elección (x1.5 Atk)',
    nameEn: 'Choice Band',
    category: 'offensive',
    multiplier: 1.5,
    effectDescription: '+50% de Ataque Físico, bloquea en un movimiento',
    isOffensive: true,
  },
  {
    id: 'choice-specs',
    name: 'Gafas Elección (x1.5 SpA)',
    nameEn: 'Choice Specs',
    category: 'offensive',
    multiplier: 1.5,
    effectDescription: '+50% de Ataque Especial, bloquea en un movimiento',
    isOffensive: true,
  },
  {
    id: 'expert-belt',
    name: 'Cinta Experto (x1.2 Supereficaz)',
    nameEn: 'Expert Belt',
    category: 'offensive',
    multiplier: 1.2,
    effectDescription: '+20% de daño en ataques supereficaces',
    isOffensive: true,
  },
  {
    id: 'muscle-band',
    name: 'Cinta Fuerte (x1.1 Físico)',
    nameEn: 'Muscle Band',
    category: 'offensive',
    multiplier: 1.1,
    effectDescription: '+10% de potencia en movimientos físicos',
    isOffensive: true,
  },
  {
    id: 'wise-glasses',
    name: 'Gafas Especiales (x1.1 Especial)',
    nameEn: 'Wise Glasses',
    category: 'offensive',
    multiplier: 1.1,
    effectDescription: '+10% de potencia en movimientos especiales',
    isOffensive: true,
  },

  // --- ESPECÍFICOS DE ESPECIE ---
  {
    id: 'light-ball',
    name: 'Bola Luminosa (x2 Pikachu)',
    nameEn: 'Light Ball',
    category: 'special',
    multiplier: 2.0,
    effectDescription: 'Duplica el Ataque y At. Esp. de Pikachu',
    isOffensive: true,
  },
  {
    id: 'thick-club',
    name: 'Hueso Grueso (x2 Marowak/Cubone)',
    nameEn: 'Thick Club',
    category: 'special',
    multiplier: 2.0,
    effectDescription: 'Duplica el Ataque físico de Cubone y Marowak',
    isOffensive: true,
  },
  {
    id: 'soul-dew',
    name: 'Rocío Bondad (+20% Latios/Latias)',
    nameEn: 'Soul Dew',
    category: 'special',
    multiplier: 1.2,
    effectDescription: '+20% de daño en ataques Dragón y Psíquico de Latios y Latias',
    isOffensive: true,
  },

  // --- POTENCIADORES DE TIPO (x1.2 / +20%) ---
  { id: 'silk-scarf', name: 'Pañuelo Seda (+20% Normal)', nameEn: 'Silk Scarf', category: 'type-boost', typeBoost: 'normal', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Normal', isOffensive: true },
  { id: 'charcoal', name: 'Carbón / Tabla Llama (+20% Fuego)', nameEn: 'Charcoal / Flame Plate', category: 'type-boost', typeBoost: 'fire', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Fuego', isOffensive: true },
  { id: 'mystic-water', name: 'Agua Mística / Tabla Gotas (+20% Agua)', nameEn: 'Mystic Water / Splash Plate', category: 'type-boost', typeBoost: 'water', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Agua', isOffensive: true },
  { id: 'miracle-seed', name: 'Semilla Milagro / Tabla Pradal (+20% Planta)', nameEn: 'Miracle Seed / Meadow Plate', category: 'type-boost', typeBoost: 'grass', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Planta', isOffensive: true },
  { id: 'magnet', name: 'Imán / Tabla Trueno (+20% Eléctrico)', nameEn: 'Magnet / Zap Plate', category: 'type-boost', typeBoost: 'electric', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Eléctrico', isOffensive: true },
  { id: 'never-melt-ice', name: 'Antiderretel / Tabla Helada (+20% Hielo)', nameEn: 'Never-Melt Ice / Icicle Plate', category: 'type-boost', typeBoost: 'ice', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Hielo', isOffensive: true },
  { id: 'black-belt', name: 'Cinturón Negro / Tabla Puño (+20% Lucha)', nameEn: 'Black Belt / Fist Plate', category: 'type-boost', typeBoost: 'fighting', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Lucha', isOffensive: true },
  { id: 'poison-barb', name: 'Flecha Venenosa / Tabla Tóxica (+20% Veneno)', nameEn: 'Poison Barb / Toxic Plate', category: 'type-boost', typeBoost: 'poison', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Veneno', isOffensive: true },
  { id: 'soft-sand', name: 'Arena Fina / Tabla Férrea (+20% Tierra)', nameEn: 'Soft Sand / Earth Plate', category: 'type-boost', typeBoost: 'ground', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Tierra', isOffensive: true },
  { id: 'sharp-beak', name: 'Pico Afilado / Tabla Cielo (+20% Volador)', nameEn: 'Sharp Beak / Sky Plate', category: 'type-boost', typeBoost: 'flying', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Volador', isOffensive: true },
  { id: 'twisted-spoon', name: 'Cuchara Torcida / Tabla Mente (+20% Psíquico)', nameEn: 'Twisted Spoon / Mind Plate', category: 'type-boost', typeBoost: 'psychic', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Psíquico', isOffensive: true },
  { id: 'silver-powder', name: 'Polvo Plata / Tabla Bicho (+20% Bicho)', nameEn: 'Silver Powder / Insect Plate', category: 'type-boost', typeBoost: 'bug', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Bicho', isOffensive: true },
  { id: 'hard-stone', name: 'Piedra Dura / Tabla Pétrea (+20% Roca)', nameEn: 'Hard Stone / Stone Plate', category: 'type-boost', typeBoost: 'rock', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Roca', isOffensive: true },
  { id: 'spell-tag', name: 'Hechizo / Tabla Terror (+20% Fantasma)', nameEn: 'Spell Tag / Spooky Plate', category: 'type-boost', typeBoost: 'ghost', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Fantasma', isOffensive: true },
  { id: 'dragon-fang', name: 'Colmillo Dragón / Tabla Draco (+20% Dragón)', nameEn: 'Dragon Fang / Draco Plate', category: 'type-boost', typeBoost: 'dragon', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Dragón', isOffensive: true },
  { id: 'black-glasses', name: 'Gafas de Sol / Tabla Oscura (+20% Siniestro)', nameEn: 'Black Glasses / Dread Plate', category: 'type-boost', typeBoost: 'dark', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Siniestro', isOffensive: true },
  { id: 'metal-coat', name: 'Revestimiento Metálico / Tabla Acero (+20% Acero)', nameEn: 'Metal Coat / Iron Plate', category: 'type-boost', typeBoost: 'steel', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Acero', isOffensive: true },
  { id: 'fairy-feather', name: 'Pluma Feérica / Tabla Duende (+20% Hada)', nameEn: 'Fairy Feather / Pixie Plate', category: 'type-boost', typeBoost: 'fairy', multiplier: 1.2, effectDescription: '+20% en ataques de tipo Hada', isOffensive: true },

  // --- DEFENSIVOS GENERALES ---
  {
    id: 'eviolite',
    name: 'Mineral Evolutivo (+50% Def/SpD)',
    nameEn: 'Eviolite',
    category: 'defensive',
    multiplier: 1.5,
    effectDescription: '+50% en Defensa y Def. Especial en Pokémon no evolucionados',
    isDefensive: true,
  },
  {
    id: 'assault-vest',
    name: 'Chaleco Asalto (+50% SpD)',
    nameEn: 'Assault Vest',
    category: 'defensive',
    multiplier: 1.5,
    effectDescription: '+50% en Def. Especial, impide usar ataques de estado',
    isDefensive: true,
  },
  {
    id: 'leftovers',
    name: 'Restos (+1/16 PS turno)',
    nameEn: 'Leftovers',
    category: 'defensive',
    effectDescription: 'Restaura 1/16 de PS máximos al final de cada turno',
    isDefensive: true,
  },
  {
    id: 'black-sludge',
    name: 'Lodo Negro (+1/16 PS Veneno)',
    nameEn: 'Black Sludge',
    category: 'defensive',
    effectDescription: 'Restaura 1/16 de PS en tipo Veneno; daña a otros tipos',
    isDefensive: true,
  },
  {
    id: 'focus-sash',
    name: 'Banda Focus (Sobrevive 1 PS)',
    nameEn: 'Focus Sash',
    category: 'defensive',
    effectDescription: 'Si tienes 100% PS, sobrevive a cualquier golpe con 1 PS',
    isDefensive: true,
  },
  {
    id: 'rocky-helmet',
    name: 'Casco Dentado (Daño por contacto)',
    nameEn: 'Rocky Helmet',
    category: 'defensive',
    effectDescription: 'Daña 1/6 de PS al atacante en movimientos de contacto',
    isDefensive: true,
  },

  // --- BAYAS REDUCTORAS DE SUPEREFICAZ (Defensor: -50% daño de ese tipo) ---
  { id: 'berry-occa', name: 'Baya Caoba / Occa (½ daño Fuego)', nameEn: 'Occa Berry', category: 'berry', typeBoost: 'fire', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Fuego', isDefensive: true },
  { id: 'berry-passho', name: 'Baya Pasio / Passho (½ daño Agua)', nameEn: 'Passho Berry', category: 'berry', typeBoost: 'water', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Agua', isDefensive: true },
  { id: 'berry-wacan', name: 'Baya Gualot / Wacan (½ daño Eléctrico)', nameEn: 'Wacan Berry', category: 'berry', typeBoost: 'electric', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Eléctrico', isDefensive: true },
  { id: 'berry-rindo', name: 'Baya Pomar / Rindo (½ daño Planta)', nameEn: 'Rindo Berry', category: 'berry', typeBoost: 'grass', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Planta', isDefensive: true },
  { id: 'berry-yache', name: 'Baya Rimoya / Yache (½ daño Hielo)', nameEn: 'Yache Berry', category: 'berry', typeBoost: 'ice', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Hielo', isDefensive: true },
  { id: 'berry-chople', name: 'Baya Pomeli / Chople (½ daño Lucha)', nameEn: 'Chople Berry', category: 'berry', typeBoost: 'fighting', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Lucha', isDefensive: true },
  { id: 'berry-kebia', name: 'Baya Kebia (½ daño Veneno)', nameEn: 'Kebia Berry', category: 'berry', typeBoost: 'poison', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Veneno', isDefensive: true },
  { id: 'berry-shuca', name: 'Baya Acardo / Shuca (½ daño Tierra)', nameEn: 'Shuca Berry', category: 'berry', typeBoost: 'ground', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Tierra', isDefensive: true },
  { id: 'berry-coba', name: 'Baya Albor / Coba (½ daño Volador)', nameEn: 'Coba Berry', category: 'berry', typeBoost: 'flying', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Volador', isDefensive: true },
  { id: 'berry-payapa', name: 'Baya Payapa (½ daño Psíquico)', nameEn: 'Payapa Berry', category: 'berry', typeBoost: 'psychic', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Psíquico', isDefensive: true },
  { id: 'berry-tanga', name: 'Baya Yecana / Tanga (½ daño Bicho)', nameEn: 'Tanga Berry', category: 'berry', typeBoost: 'bug', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Bicho', isDefensive: true },
  { id: 'berry-charti', name: 'Baya Alfalfa / Charti (½ daño Roca)', nameEn: 'Charti Berry', category: 'berry', typeBoost: 'rock', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Roca', isDefensive: true },
  { id: 'berry-kasib', name: 'Baya Fantasma / Kasib (½ daño Fantasma)', nameEn: 'Kasib Berry', category: 'berry', typeBoost: 'ghost', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Fantasma', isDefensive: true },
  { id: 'berry-haban', name: 'Baya Habane / Haban (½ daño Dragón)', nameEn: 'Haban Berry', category: 'berry', typeBoost: 'dragon', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Dragón', isDefensive: true },
  { id: 'berry-colbur', name: 'Baya Drano / Colbur (½ daño Siniestro)', nameEn: 'Colbur Berry', category: 'berry', typeBoost: 'dark', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Siniestro', isDefensive: true },
  { id: 'berry-babiri', name: 'Baya Baribá / Babiri (½ daño Acero)', nameEn: 'Babiri Berry', category: 'berry', typeBoost: 'steel', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Acero', isDefensive: true },
  { id: 'berry-roseli', name: 'Baya Roseli (½ daño Hada)', nameEn: 'Roseli Berry', category: 'berry', typeBoost: 'fairy', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de un ataque supereficaz de Hada', isDefensive: true },
  { id: 'berry-chilan', name: 'Baya Chilan (½ daño Normal)', nameEn: 'Chilan Berry', category: 'berry', typeBoost: 'normal', multiplier: 0.5, effectDescription: 'Reduce un 50% el daño de cualquier ataque de tipo Normal', isDefensive: true },
];

export const OFFENSIVE_ITEMS = CALC_ITEMS.filter(i => i.isOffensive);
export const DEFENSIVE_ITEMS = CALC_ITEMS.filter(i => i.isDefensive);
