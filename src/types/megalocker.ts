// Megalocker Challenge Types

export type GameMode = 'megalocker' | 'unilocker' | null;
export type Difficulty = 'normal' | 'marco';
export type LockVariant = 'nuzlocke' | 'randomlocke';
export type AlolaVariant = 'normal' | 'expanded';

export interface GlobalState {
  totalLives: number;
  isMegalockerLost: boolean;
  gameMode: GameMode;
  selectedRegionId: string | null;
  difficulty: Difficulty;
  lockVariant: LockVariant;
  enableCombat?: boolean;
  alolaVariant?: AlolaVariant;
}

export interface Region {
  id: string;
  name: string;
  game: string;
  startingLives: number;
  remainingLives: number;
  orderIndex: number;
  icon: string;
}

export type BattleCategory = 'gym' | 'dominant' | 'kahuna' | 'elite' | 'champion';

export interface Battle {
  id: string;
  name: string;
  category: BattleCategory;
  maxLevel: number;
  completed: boolean;
  regionId: string;
  rewardGranted?: BattleRewardRecord;
}

export interface Nature {
  id: string;
  name: string;
  nameEs: string;
  statUp: string | null;
  statDown: string | null;
}

export interface MegalockerData {
  globalState: GlobalState;
  regions: Region[];
  battles: Battle[];
}

export const INITIAL_GLOBAL_LIVES = 50;
export const INITIAL_REGION_LIVES = 10;
export const UNILOCKER_REGION_LIVES = 25;

export const BATTLE_CATEGORY_LABELS: Record<BattleCategory, string> = {
  gym: 'Líderes de Gimnasio',
  dominant: 'Pokémon Dominantes',
  kahuna: 'Kahunas',
  elite: 'Alto Mando',
  champion: 'Campeón',
};

export const BATTLE_CATEGORY_COLORS: Record<BattleCategory, string> = {
  gym: 'bg-primary/20 text-primary border-primary/30',
  dominant: 'bg-warning/20 text-warning border-warning/30',
  kahuna: 'bg-accent/20 text-accent border-accent/30',
  elite: 'bg-success/20 text-success border-success/30',
  champion: 'bg-primary text-primary-foreground border-primary',
};

// ── Ticket & Prize System ──

export type TicketType = 'normal' | 'premium' | 'god';

export interface BattleRewardRecord {
  ticket?: TicketType | null;
  wildcards?: number;
  unilockerWildcard?: boolean;
  livesRecovered?: number;
  championReward?: boolean;
}

export interface Tickets {
  normal: number;
  premium: number;
  god: number;
}

export interface PrizeResult {
  id: string;
  name: string;
  description: string;
  tier: TicketType;
  effectType: PrizeEffectType;
  value: number;
}

export type PrizeEffectType =
  | 'recover_lives'
  | 'extra_capture'
  | 'revive_pokemon'
  | 'revive_pokemon_league'
  | 'extra_capture_routes'
  | 'wildcard_change'
  | 'wipeout'
  | 'nuzlocke_miracle'
  | 'random_eggs'
  | 'shiny_charm';

export type WildcardEffect = 'revive' | 'extra_capture' | 'random_egg' | 'shiny_charm';

export interface WildcardResult {
  effect: WildcardEffect;
  starterId?: string;
}

// Active buffs that persist and are manually decremented
export interface ActiveBuffs {
  extraCaptures: number;
  revives: number;
  leagueRevives: number;
  extraCaptureRoutes: number;
  wildcards: number;
  wipeouts: number;
  randomEggs: number;
  shinyCharms: number;
}

export const INITIAL_BUFFS: ActiveBuffs = {
  extraCaptures: 0,
  revives: 0,
  leagueRevives: 0,
  extraCaptureRoutes: 0,
  wildcards: 0,
  wipeouts: 0,
  randomEggs: 0,
  shinyCharms: 0,
};

export const TICKET_LABELS: Record<TicketType, string> = {
  normal: 'Ticket Normal',
  premium: 'Ticket Premium',
  god: 'Ticket God',
};

export const TICKET_COLORS: Record<TicketType, string> = {
  normal: 'bg-muted text-foreground border-border',
  premium: 'bg-primary/20 text-primary border-primary/30',
  god: 'bg-accent/20 text-accent border-accent/30',
};

// ── Statistics & History ──

export interface RouletteStats {
  totalSpins: number;
  epicPrizesWon: number; // For tracking god tier & nuzlocke miracles
}

export const INITIAL_ROULETTE_STATS: RouletteStats = {
  totalSpins: 0,
  epicPrizesWon: 0,
};

export interface PrizeHistoryEntry {
  id: string; // Unique ID for the history entry (e.g. timestamp/uuid)
  timestamp: number;
  prize: PrizeResult;
}

export interface FallenPokemon {
  id: string; // Unique ID (uuid/timestamp)
  species: string; // e.g. "Charizard", "Pikachu"
  nickname?: string;
  level?: number;
  causeOfDeath?: string;
  timestamp: number;
  dexNumber?: number;
  region?: string;
  battleContext?: string;
  epitaph?: string;
}
