export type CombatThemeId =
  | 'classic'
  | 'persona5'
  | 'sunmoon'
  | 'xy'
  | 'blackwhite'
  | 'heartgold'
  | 'terastal'
  | 'cyberpunk';

export interface CombatThemeMeta {
  id: CombatThemeId;
  name: string;
  generation: string;
  tag: string;
  accentColor: string;
  description: string;
  icon: string;
}

export const COMBAT_THEMES: CombatThemeMeta[] = [
  {
    id: 'persona5',
    name: 'Persona 5 Royal',
    generation: 'P5R',
    tag: 'Phantom Thieves',
    accentColor: '#df0011',
    description: 'Estilo manga estilizado 70/30 con menú radial metamórfico y efectos de cómic.',
    icon: '🎭',
  },
  {
    id: 'classic',
    name: 'Showdown Clásico',
    generation: 'Gen 8/9',
    tag: 'Simulador',
    accentColor: '#3b82f6',
    description: 'Diseño limpio y funcional estándar de Pokémon Showdown con vista 60/40.',
    icon: '⚔️',
  },
  {
    id: 'sunmoon',
    name: 'Sol y Luna',
    generation: 'Gen 7',
    tag: 'Alola Tropical',
    accentColor: '#f97316',
    description: 'Vibraciones de Alola, cielo playero, marcos tiki, palmeras y detalles del Z-Ring.',
    icon: '☀️',
  },
  {
    id: 'xy',
    name: 'Pokémon X / Y',
    generation: 'Gen 6',
    tag: 'Kalos Mega Holo',
    accentColor: '#06b6d4',
    description: 'Plataforma hexagonal 3D de alta tecnología, cristal translúcido y brillo Mega.',
    icon: '🧬',
  },
  {
    id: 'blackwhite',
    name: 'Blanco y Negro',
    generation: 'Gen 5',
    tag: 'Unova Retro DS',
    accentColor: '#10b981',
    description: 'Pixel art nítido, cajas retroiluminadas tipo C-Gear y estética nostálgica de Nintendo DS.',
    icon: '⬛',
  },
  {
    id: 'heartgold',
    name: 'HeartGold & SoulSilver',
    generation: 'Gen 4',
    tag: 'Johto Vintage',
    accentColor: '#eab308',
    description: 'Toques tradicionales de Johto, madera tallada, marcos dorados y Poké Balls de equipo.',
    icon: '⛩️',
  },
  {
    id: 'terastal',
    name: 'Escarlata y Púrpura',
    generation: 'Gen 9',
    tag: 'Terastal Cristal',
    accentColor: '#a855f7',
    description: 'Estructura facetada de gemas preciosas, refracción de luz prismática y brillo Teracristal.',
    icon: '💎',
  },
  {
    id: 'cyberpunk',
    name: 'Neo-Kanto 1984',
    generation: 'Synthwave',
    tag: 'Retro Cyberpunk',
    accentColor: '#ec4899',
    description: 'Malla de neón fucsia y cyan, scanlines CRT retro y sol de synthwave ochentero.',
    icon: '🌆',
  },
];
