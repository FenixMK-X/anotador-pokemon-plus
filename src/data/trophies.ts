// Catálogo de trofeos del juego
import { INITIAL_REGIONS } from './initialData';

export type TrophyCategory = 'region_unilocker' | 'megalocker_complete' | 'milestone';
export type TrophyDifficulty = 'normal' | 'marco';
export type TrophyVariant = 'nuzlocke' | 'randomlocke';

export interface Trophy {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: TrophyCategory;
  difficulty?: TrophyDifficulty;
  variant?: TrophyVariant;
  regionId?: string;
}

const DIFFICULTY_LABEL: Record<TrophyDifficulty, string> = {
  normal: 'Normal',
  marco: 'Marco',
};

const VARIANT_LABEL: Record<TrophyVariant, string> = {
  nuzlocke: 'Nuzlocke',
  randomlocke: 'Randomlocke',
};

// ── Trofeos Unilocker: 1 por región × dificultad × variante ──
const unilockerTrophies: Trophy[] = [];
for (const region of INITIAL_REGIONS) {
  for (const difficulty of ['normal', 'marco'] as TrophyDifficulty[]) {
    for (const variant of ['nuzlocke', 'randomlocke'] as TrophyVariant[]) {
      unilockerTrophies.push({
        id: `uni-${region.id}-${difficulty}-${variant}`,
        name: `${region.name} · ${VARIANT_LABEL[variant]}`,
        description: `Completa ${region.name} en modo Unilocker ${VARIANT_LABEL[variant]} (${DIFFICULTY_LABEL[difficulty]})`,
        icon: region.icon,
        category: 'region_unilocker',
        difficulty,
        variant,
        regionId: region.id,
      });
    }
  }
}

// ── Trofeos Megalocker: 1 por dificultad ──
const megalockerTrophies: Trophy[] = [
  {
    id: 'mega-normal',
    name: 'Maestro Megalocker',
    description: 'Completa el Megalocker entero en dificultad Normal',
    icon: '🏆',
    category: 'megalocker_complete',
    difficulty: 'normal',
  },
  {
    id: 'mega-marco',
    name: 'Leyenda Megalocker',
    description: 'Completa el Megalocker entero en dificultad Marco',
    icon: '👑',
    category: 'megalocker_complete',
    difficulty: 'marco',
  },
];

// ── Trofeos de hitos especiales ──
const milestoneTrophies: Trophy[] = [
  {
    id: 'milestone-first-gym',
    name: 'Primer Combate',
    description: 'Gana tu primer combate de gimnasio o dominante',
    icon: '🥇',
    category: 'milestone',
  },
  {
    id: 'milestone-first-region',
    name: 'Primera Región',
    description: 'Completa cualquier región por primera vez',
    icon: '🗺️',
    category: 'milestone',
  },
  {
    id: 'milestone-flawless-region',
    name: 'Región Inmaculada',
    description: 'Completa una región sin perder ni una sola vida',
    icon: '💎',
    category: 'milestone',
  },
  {
    id: 'milestone-first-champion',
    name: 'Vencedor del Campeón',
    description: 'Derrota a un Campeón por primera vez',
    icon: '⚔️',
    category: 'milestone',
  },
  {
    id: 'milestone-all-regions',
    name: 'Conquistador',
    description: 'Completa todas las regiones del juego',
    icon: '🌍',
    category: 'milestone',
  },
];

export const ALL_TROPHIES: Trophy[] = [
  ...milestoneTrophies,
  ...megalockerTrophies,
  ...unilockerTrophies,
];

export function getTrophyById(id: string): Trophy | undefined {
  return ALL_TROPHIES.find(t => t.id === id);
}
