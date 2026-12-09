import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { 
  GlobalState, 
  Region, 
  Battle, 
  Tickets,
  ActiveBuffs,
  RouletteStats,
  PrizeHistoryEntry,
  FallenPokemon
} from '@/types/megalocker';
import { RandomizerData } from '@/types/randomizer';

export interface MegalockerDB extends DBSchema {
  globalState: {
    key: string;
    value: GlobalState;
  };
  regions: {
    key: string;
    value: Region;
    indexes: { 'by-order': number };
  };
  battles: {
    key: string;
    value: Battle;
    indexes: { 'by-region': string };
  };
  tickets: {
    key: string;
    value: Tickets;
  };
  buffs: {
    key: string;
    value: ActiveBuffs;
  };
  starterQueue: {
    key: string;
    value: string[];
  };
  prizeHistory: {
    key: string;
    value: PrizeHistoryEntry[];
  };
  rouletteStats: {
    key: string;
    value: RouletteStats;
  };
  graveyard: {
    key: string;
    value: FallenPokemon[];
  };
  randomizerData: {
    key: string;
    value: RandomizerData;
  };
}

export const DB_NAME = 'megalocker-db';
export const DB_VERSION = 7;

export const INITIAL_TICKETS: Tickets = { normal: 0, premium: 0, god: 0 };

export interface SaveSlotSummary {
  id: string;
  name: string;
  gameMode: 'megalocker' | 'unilocker' | null;
  regionId?: string | null;
  regionName?: string | null;
  alolaVariant?: 'normal' | 'expanded';
  remainingLives: number;
  progressPct: number;
  updatedAt: string;
}

function getSlotsRegistryKey(accountId?: string | null): string {
  return `megalocker-slots-${accountId || 'guest'}`;
}

export function listSaveSlots(accountId?: string | null): SaveSlotSummary[] {
  try {
    const raw = localStorage.getItem(getSlotsRegistryKey(accountId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveSaveSlots(accountId: string | null | undefined, slots: SaveSlotSummary[]): void {
  try {
    localStorage.setItem(getSlotsRegistryKey(accountId), JSON.stringify(slots));
  } catch {
    // ignore
  }
}

/**
 * Devuelve el nombre de la base IndexedDB para la cuenta y partida activa.
 * - Slot `'default'` en modo invitado: `megalocker-db` (conserva datos previos intactos).
 * - Slot `'default'` en cuenta logueada: `megalocker-db-<accountId>`.
 * - Slots adicionales simultáneos: `megalocker-db-<accountId|guest>-<slotId>`.
 */
export function getDbNameForAccount(accountId?: string | null, slotId?: string | null): string {
  const base = accountId ? `${DB_NAME}-${accountId}` : DB_NAME;
  if (!slotId || slotId === 'default') return base;
  return `${base}-${slotId}`;
}

export function getTeamStorageKey(accountId?: string | null, slotId?: string | null): string {
  const base = accountId ? `megalocker-team-save-${accountId}` : 'megalocker-team-save';
  if (!slotId || slotId === 'default') return base;
  return `${base}-${slotId}`;
}

export async function initDB(accountId?: string | null, slotId?: string | null): Promise<IDBPDatabase<MegalockerDB>> {
  const dbName = getDbNameForAccount(accountId, slotId);
  return openDB<MegalockerDB>(dbName, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (!db.objectStoreNames.contains('globalState')) {
        db.createObjectStore('globalState');
      }
      if (!db.objectStoreNames.contains('regions')) {
        const regionStore = db.createObjectStore('regions', { keyPath: 'id' });
        regionStore.createIndex('by-order', 'orderIndex');
      }
      if (!db.objectStoreNames.contains('battles')) {
        const battleStore = db.createObjectStore('battles', { keyPath: 'id' });
        battleStore.createIndex('by-region', 'regionId');
      }
      if (!db.objectStoreNames.contains('tickets')) {
        db.createObjectStore('tickets');
      }
      if (!db.objectStoreNames.contains('buffs')) {
        db.createObjectStore('buffs');
      }
      if (!db.objectStoreNames.contains('starterQueue')) {
        db.createObjectStore('starterQueue');
      }
      if (!db.objectStoreNames.contains('prizeHistory')) {
        db.createObjectStore('prizeHistory');
      }
      if (!db.objectStoreNames.contains('rouletteStats')) {
        db.createObjectStore('rouletteStats');
      }
      if (!db.objectStoreNames.contains('graveyard')) {
        db.createObjectStore('graveyard');
      }
      if (!db.objectStoreNames.contains('randomizerData')) {
        db.createObjectStore('randomizerData');
      }
    },
  });
}

export const GLOBAL_LIVES_CAP = 100;
export const GLOBAL_LIVES_RESET = 50;

export const RESET_BUFFS_ON_REGION_COMPLETE: Partial<ActiveBuffs> = {
  extraCaptures: 0,
  revives: 0,
  leagueRevives: 0,
  extraCaptureRoutes: 0,
  wipeouts: 0,
};

// Unilocker life recovery per battle category
export const UNILOCKER_LIFE_RECOVERY: Partial<Record<string, number>> = {
  gym: 2,
  dominant: 1,
  kahuna: 2,
};
