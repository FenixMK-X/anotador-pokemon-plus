// Helper para resolución y configuración de mecánicas especiales (Mega, Z-Move, Tera, Dynamax)

export type CombatMechanicType = 'mega' | 'terastallize' | 'zmove' | 'dynamax';
export type MonSpecialMechanic = 'none' | 'mega' | 'zmove' | 'terastallize' | 'dynamax';

export const TERA_ICONS: Record<string, { icon: string; bg: string; text: string }> = {
  Water: { icon: '💧', bg: 'bg-blue-600 text-white', text: 'Tera Agua' },
  Fire: { icon: '🔥', bg: 'bg-red-600 text-white', text: 'Tera Fuego' },
  Grass: { icon: '🌿', bg: 'bg-emerald-600 text-white', text: 'Tera Planta' },
  Electric: { icon: '⚡', bg: 'bg-yellow-500 text-black', text: 'Tera Eléctrico' },
  Ice: { icon: '❄️', bg: 'bg-cyan-400 text-black', text: 'Tera Hielo' },
  Fighting: { icon: '🥊', bg: 'bg-amber-700 text-white', text: 'Tera Lucha' },
  Poison: { icon: '☠️', bg: 'bg-purple-700 text-white', text: 'Tera Veneno' },
  Ground: { icon: '🏜️', bg: 'bg-amber-600 text-white', text: 'Tera Tierra' },
  Flying: { icon: '🦅', bg: 'bg-indigo-400 text-white', text: 'Tera Volador' },
  Psychic: { icon: '🔮', bg: 'bg-pink-600 text-white', text: 'Tera Psíquico' },
  Bug: { icon: '🐛', bg: 'bg-lime-600 text-white', text: 'Tera Bicho' },
  Rock: { icon: '🪨', bg: 'bg-amber-800 text-white', text: 'Tera Roca' },
  Ghost: { icon: '👻', bg: 'bg-purple-900 text-white', text: 'Tera Fantasma' },
  Dragon: { icon: '🐉', bg: 'bg-indigo-700 text-white', text: 'Tera Dragón' },
  Dark: { icon: '🌑', bg: 'bg-neutral-800 text-white', text: 'Tera Siniestro' },
  Steel: { icon: '⚙️', bg: 'bg-slate-500 text-black', text: 'Tera Acero' },
  Fairy: { icon: '✨', bg: 'bg-pink-400 text-black', text: 'Tera Hada' },
  Stellar: { icon: '🌟', bg: 'bg-gradient-to-r from-red-500 via-green-500 to-blue-500 text-white', text: 'Tera Estelar' },
};

export interface MonMechanicConfig {
  mechanic: MonSpecialMechanic;
  megaStone?: string;
  zCrystal?: string;
  teraType?: string;
}

export type TeamMechanicsConfig = Record<number, MonMechanicConfig>; // index 0..5

export const TERA_TYPES = [
  'Normal', 'Fuego', 'Agua', 'Planta', 'Eléctrico', 'Hielo', 'Lucha', 'Veneno',
  'Tierra', 'Volador', 'Psíquico', 'Bicho', 'Roca', 'Fantasma', 'Dragón',
  'Siniestro', 'Acero', 'Hada', 'Estelar'
] as const;

export const TERA_TYPE_MAP: Record<string, string> = {
  Normal: 'Normal',
  Fuego: 'Fire',
  Agua: 'Water',
  Planta: 'Grass',
  Eléctrico: 'Electric',
  Hielo: 'Ice',
  Lucha: 'Fighting',
  Veneno: 'Poison',
  Tierra: 'Ground',
  Volador: 'Flying',
  Psíquico: 'Psychic',
  Bicho: 'Bug',
  Roca: 'Rock',
  Fantasma: 'Ghost',
  Dragón: 'Dragon',
  Siniestro: 'Dark',
  Acero: 'Steel',
  Hada: 'Fairy',
  Estelar: 'Stellar',
};

// Mega Stones por Dex ID / Especie
export const MEGA_STONE_MAP: Record<number, { name: string; itemShowdown: string }[]> = {
  3: [{ name: 'Venusaurita', itemShowdown: 'Venusaurite' }],
  6: [
    { name: 'Charizardita X', itemShowdown: 'Charizardite X' },
    { name: 'Charizardita Y', itemShowdown: 'Charizardite Y' },
  ],
  9: [{ name: 'Blastoisita', itemShowdown: 'Blastoisinite' }],
  15: [{ name: 'Beedrillita', itemShowdown: 'Beedrillite' }],
  18: [{ name: 'Pidgeotita', itemShowdown: 'Pidgeotite' }],
  65: [{ name: 'Alakazamita', itemShowdown: 'Alakazite' }],
  80: [{ name: 'Slowbronita', itemShowdown: 'Slowbronite' }],
  94: [{ name: 'Gengarita', itemShowdown: 'Gengarite' }],
  115: [{ name: 'Kangaskhanita', itemShowdown: 'Kangaskhanite' }],
  127: [{ name: 'Pinsirita', itemShowdown: 'Pinsirite' }],
  130: [{ name: 'Gyaradosita', itemShowdown: 'Gyaradosite' }],
  142: [{ name: 'Aerodactylita', itemShowdown: 'Aerodactylite' }],
  150: [
    { name: 'Mewtwonita X', itemShowdown: 'Mewtwonite X' },
    { name: 'Mewtwonita Y', itemShowdown: 'Mewtwonite Y' },
  ],
  181: [{ name: 'Ampharosita', itemShowdown: 'Ampharosite' }],
  208: [{ name: 'Steelixita', itemShowdown: 'Steelixite' }],
  212: [{ name: 'Scizorita', itemShowdown: 'Scizorite' }],
  214: [{ name: 'Heracrossita', itemShowdown: 'Heracronite' }],
  229: [{ name: 'Houndoomita', itemShowdown: 'Houndoominite' }],
  248: [{ name: 'Tyranitarita', itemShowdown: 'Tyranitarite' }],
  254: [{ name: 'Sceptilita', itemShowdown: 'Sceptilite' }],
  257: [{ name: 'Blazikenita', itemShowdown: 'Blazikenite' }],
  260: [{ name: 'Swampertita', itemShowdown: 'Swampertite' }],
  282: [{ name: 'Gardevoirita', itemShowdown: 'Gardevoirite' }],
  302: [{ name: 'Sablenita', itemShowdown: 'Sablenite' }],
  303: [{ name: 'Mawilita', itemShowdown: 'Mawilite' }],
  306: [{ name: 'Aggronita', itemShowdown: 'Aggronite' }],
  308: [{ name: 'Medichamita', itemShowdown: 'Medichamite' }],
  310: [{ name: 'Manectricita', itemShowdown: 'Manectite' }],
  319: [{ name: 'Sharpedonita', itemShowdown: 'Sharpedonite' }],
  323: [{ name: 'Cameruptita', itemShowdown: 'Cameruptite' }],
  334: [{ name: 'Altarianita', itemShowdown: 'Altarianite' }],
  354: [{ name: 'Banettita', itemShowdown: 'Banettite' }],
  359: [{ name: 'Absolita', itemShowdown: 'Absolite' }],
  362: [{ name: 'Glalitita', itemShowdown: 'Glalitite' }],
  373: [{ name: 'Salamencita', itemShowdown: 'Salamencite' }],
  376: [{ name: 'Metagrossita', itemShowdown: 'Metagrossite' }],
  380: [{ name: 'Latiasita', itemShowdown: 'Latiasite' }],
  381: [{ name: 'Latiosita', itemShowdown: 'Latiosite' }],
  384: [{ name: 'Poder Dragón (Rayquaza)', itemShowdown: '' }], // Dragon Ascent move
  428: [{ name: 'Lopunnita', itemShowdown: 'Lopunnite' }],
  445: [{ name: 'Garchompita', itemShowdown: 'Garchompite' }],
  448: [{ name: 'Lucarionita', itemShowdown: 'Lucarionite' }],
  460: [{ name: 'Abomasnowita', itemShowdown: 'Abomasite' }],
  475: [{ name: 'Galladita', itemShowdown: 'Galladite' }],
  531: [{ name: 'Audinita', itemShowdown: 'Audinite' }],
  719: [{ name: 'Diancita', itemShowdown: 'Diancite' }],
};

// Cristales Z elementales
export const Z_CRYSTAL_MAP: Record<string, string> = {
  Normal: 'Normalium Z',
  Fuego: 'Firium Z',
  Agua: 'Waterium Z',
  Planta: 'Grassium Z',
  Eléctrico: 'Electrium Z',
  Hielo: 'Icium Z',
  Lucha: 'Fightinium Z',
  Veneno: 'Poisonium Z',
  Tierra: 'Groundium Z',
  Volador: 'Flyinium Z',
  Psíquico: 'Psychium Z',
  Bicho: 'Buginium Z',
  Roca: 'Rockium Z',
  Fantasma: 'Ghostium Z',
  Dragón: 'Dragonium Z',
  Siniestro: 'Darkinium Z',
  Acero: 'Steelium Z',
  Hada: 'Fairium Z',
};

export const Z_MOVE_NAMES: Record<string, string> = {
  Normal: 'Carrera Arrolladora',
  Fuego: 'Hecatombe Pírica',
  Agua: 'Hidrovórtice Abisal',
  Planta: 'Megatón Floral',
  Eléctrico: 'Gigavoltio Destructor',
  Hielo: 'Ciclón Polar',
  Lucha: 'Ráfaga Demoledora',
  Veneno: 'Diluvio Corrosivo',
  Tierra: 'Barrena Telúrica',
  Volador: 'Picado Supersónico',
  Psíquico: 'Disrupción Psíquica',
  Bicho: 'Guadaña Sedosa',
  Roca: 'Aplastamiento Gigalítico',
  Fantasma: 'Presa Espectral',
  Dragón: 'Dracoaliento Devastador',
  Siniestro: 'Agujero Negro Desolador',
  Acero: 'Disparo Metálico',
  Hada: 'Arrumaco Sideral',
};

export const MAX_MOVE_NAMES: Record<string, string> = {
  Normal: 'Maxiatac',
  Fuego: 'Maxignición',
  Agua: 'Maxichorro',
  Planta: 'Maxiflora',
  Eléctrico: 'Maxitormenta',
  Hielo: 'Maxihelada',
  Lucha: 'Maxipúgil',
  Veneno: 'Maxiácido',
  Tierra: 'Maxitemblor',
  Volador: 'Maxiciclón',
  Psíquico: 'Maxionda',
  Bicho: 'Maxinsecto',
  Roca: 'Maxilito',
  Fantasma: 'Maxiespectro',
  Dragón: 'Maxidraco',
  Siniestro: 'Maxisombra',
  Acero: 'Maximetal',
  Hada: 'Maxiestela',
};

export function getZMoveName(typeOrMoveType: string): string {
  return Z_MOVE_NAMES[typeOrMoveType] || 'Movimiento Z';
}

export const GMAX_SIGNATURE_MOVES: Record<string, { type: string; moveName: string }> = {
  charizard: { type: 'Fuego', moveName: 'Gigallamarada' },
  blastoise: { type: 'Agua', moveName: 'Gigaespuma' },
  venusaur: { type: 'Planta', moveName: 'Gigalianas' },
  gengar: { type: 'Fantasma', moveName: 'Gigaaparición' },
  pikachu: { type: 'Eléctrico', moveName: 'Gigatrueno' },
  lapras: { type: 'Hielo', moveName: 'Gigamelodía' },
  snorlax: { type: 'Normal', moveName: 'Gigarreciclaje' },
  machamp: { type: 'Lucha', moveName: 'Gigapuñición' },
  cinderace: { type: 'Fuego', moveName: 'Gigaesfera Ígnea' },
  rillaboom: { type: 'Planta', moveName: 'Gigarritmo Percutor' },
  inteleon: { type: 'Agua', moveName: 'Gigadisparo Incesante' },
  corviknight: { type: 'Volador', moveName: 'Gigahuracán' },
  toxtricity: { type: 'Eléctrico', moveName: 'Gigadescarga' },
  grimmsnarl: { type: 'Siniestro', moveName: 'Gigacastigo' },
  hatterene: { type: 'Hada', moveName: 'Gigacastigo Hada' },
  alcremie: { type: 'Hada', moveName: 'Gigacolofón' },
  duraludon: { type: 'Dragón', moveName: 'Gigadesgaste' },
  coalossal: { type: 'Roca', moveName: 'Gigarroca Ígnea' },
};

export function getGMaxMoveName(species: string, moveType: string): string | null {
  const clean = species.toLowerCase().replace(/[^a-z0-9]/g, '');
  const gmaxData = GMAX_SIGNATURE_MOVES[clean];
  if (gmaxData && (gmaxData.type.toLowerCase() === moveType.toLowerCase() || moveType === 'Normal')) {
    return gmaxData.moveName;
  }
  return null;
}

export function getMaxMoveName(typeOrMoveType: string, species?: string): string {
  if (species) {
    const gmaxMove = getGMaxMoveName(species, typeOrMoveType);
    if (gmaxMove) return `★ ${gmaxMove}`;
  }
  return MAX_MOVE_NAMES[typeOrMoveType] || 'Maxi-Movimiento';
}

export function getAvailableMegaStones(speciesId: number) {
  return MEGA_STONE_MAP[speciesId] || null;
}

export function getDefaultZCrystal(type: string) {
  return Z_CRYSTAL_MAP[type] || 'Normalium Z';
}

export function loadTeamMechanicsConfig(): TeamMechanicsConfig {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const saved = window.localStorage.getItem('megalocker-team-mechanics');
      if (saved) return JSON.parse(saved);
  
    }


  } catch (e) {
    console.error('Error loading team mechanics:', e);
  }
  return {};
}

export function getActiveMonMechanic(slotIdx: number, config?: TeamMechanicsConfig): MonMechanicConfig | null {
  const currentConfig = config || loadTeamMechanicsConfig();
  return currentConfig[slotIdx] || null;
}

export function isGigantamaxSpecies(species: string): boolean {
  const clean = species.toLowerCase().replace(/[^a-z0-9]/g, '');
  return !!GMAX_SIGNATURE_MOVES[clean];
}

export function getZCrystalType(zCrystal?: string): string | null {
  if (!zCrystal) return null;
  for (const [typeEs, crystal] of Object.entries(Z_CRYSTAL_MAP)) {
    if (crystal.toLowerCase() === zCrystal.toLowerCase() || crystal.toLowerCase().replace(/\s+/g, '') === zCrystal.toLowerCase().replace(/\s+/g, '')) {
      return typeEs;
    }
  }
  return null;
}

export const TYPE_TRANSLATIONS: Record<string, string> = {
  normal: 'normal', fuego: 'fire', fire: 'fire', agua: 'water', water: 'water',
  planta: 'grass', grass: 'grass', electrico: 'electric', eléctrico: 'electric', electric: 'electric',
  hielo: 'ice', ice: 'ice', lucha: 'fighting', fighting: 'fighting', veneno: 'poison', poison: 'poison',
  tierra: 'ground', ground: 'ground', volador: 'flying', flying: 'flying', psiquico: 'psychic',
  psíquico: 'psychic', psychic: 'psychic', bicho: 'bug', bug: 'bug', roca: 'rock', rock: 'rock',
  fantasma: 'ghost', ghost: 'ghost', dragon: 'dragon', dragón: 'dragon', siniestro: 'dark', dark: 'dark',
  acero: 'steel', steel: 'steel', hada: 'fairy', fairy: 'fairy', estelar: 'stellar', stellar: 'stellar'
};

export function isMoveCompatibleWithZCrystal(moveType: string, zCrystal?: string, canZMoveList?: unknown[]): boolean {
  if (!zCrystal && (!canZMoveList || canZMoveList.length === 0)) return true;
  const crystalTypeEs = getZCrystalType(zCrystal);
  if (!crystalTypeEs) return true;
  const normMove = TYPE_TRANSLATIONS[moveType.toLowerCase()] || moveType.toLowerCase();
  const normCrystal = TYPE_TRANSLATIONS[crystalTypeEs.toLowerCase()] || crystalTypeEs.toLowerCase();
  return normMove === normCrystal;
}

export function isMoveMatchingTeraType(moveType: string, teraType?: string): boolean {
  if (!teraType) return false;
  const normMove = TYPE_TRANSLATIONS[moveType.toLowerCase()] || moveType.toLowerCase();
  const normTera = TYPE_TRANSLATIONS[teraType.toLowerCase()] || teraType.toLowerCase();
  return normMove === normTera;
}

export function normalizeShowdownSpriteSpecies(rawSpecies: string): string {
  if (!rawSpecies) return '';
  let clean = rawSpecies.toLowerCase().trim();
  clean = clean.split(',')[0].trim();
  clean = clean.replace(/[^a-z0-9-]/g, '');
  
  // Normalizar Mega X/Y
  clean = clean.replace(/-mega-x$/, '-megax').replace(/-megax$/, '-megax');
  clean = clean.replace(/-mega-y$/, '-megay').replace(/-megay$/, '-megay');
  return clean;
}

export function saveTeamMechanicsConfig(config: TeamMechanicsConfig) {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem('megalocker-team-mechanics', JSON.stringify(config));
    }
  } catch (e) {
    console.error('Error saving team mechanics:', e);
  }
}

export function isMegaStoneItem(itemNameOrId?: string, speciesId?: number): boolean {
  if (!itemNameOrId) return false;
  const clean = itemNameOrId.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) return false;

  if (speciesId && MEGA_STONE_MAP[speciesId]) {
    return MEGA_STONE_MAP[speciesId].some((s) => {
      const stoneClean = s.itemShowdown.toLowerCase().replace(/[^a-z0-9]/g, '');
      // Entradas sin objeto (Rayquaza mega-evoluciona con el movimiento Dragon Ascent):
      // no son una Mega Piedra; esa mega la habilita el simulador con canMegaEvo.
      if (!stoneClean) return false;
      const nameClean = s.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      return clean === stoneClean || clean === nameClean || clean.includes(stoneClean) || (stoneClean.length > 4 && stoneClean.includes(clean));
    });
  }

  return Object.values(MEGA_STONE_MAP).some((stones) =>
    stones.some((s) => {
      const stoneClean = s.itemShowdown.toLowerCase().replace(/[^a-z0-9]/g, '');
      const nameClean = s.name.toLowerCase().replace(/[^a-z0-9]/g, '');
      return (
        (stoneClean && clean === stoneClean) ||
        (nameClean && clean === nameClean) ||
        (stoneClean && clean.includes(stoneClean))
      );
    })
  );
}

export function isZCrystalItem(itemNameOrId?: string): boolean {
  if (!itemNameOrId) return false;
  const clean = itemNameOrId.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!clean) return false;

  if (clean.endsWith('iumz') || clean.includes('zcrystal')) {
    return true;
  }

  return Object.values(Z_CRYSTAL_MAP).some((crystal) => {
    const cClean = crystal.toLowerCase().replace(/[^a-z0-9]/g, '');
    return clean === cClean || clean.includes(cClean);
  });
}

