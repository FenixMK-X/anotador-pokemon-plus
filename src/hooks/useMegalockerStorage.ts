import { useState, useEffect, useCallback } from 'react';
import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { 
  GlobalState, 
  Region, 
  Battle, 
  Tickets,
  TicketType,
  ActiveBuffs,
  INITIAL_GLOBAL_LIVES,
  INITIAL_BUFFS,
  UNILOCKER_REGION_LIVES,
} from '@/types/megalocker';
import { INITIAL_REGIONS, INITIAL_BATTLES } from '@/data/initialData';

interface MegalockerDB extends DBSchema {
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
}

const DB_NAME = 'megalocker-db';
const DB_VERSION = 3;

const INITIAL_TICKETS: Tickets = { normal: 0, premium: 0, god: 0 };

async function initDB(): Promise<IDBPDatabase<MegalockerDB>> {
  return openDB<MegalockerDB>(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      // Global state store
      if (!db.objectStoreNames.contains('globalState')) {
        db.createObjectStore('globalState');
      }
      
      // Regions store
      if (!db.objectStoreNames.contains('regions')) {
        const regionStore = db.createObjectStore('regions', { keyPath: 'id' });
        regionStore.createIndex('by-order', 'orderIndex');
      }
      
      // Battles store
      if (!db.objectStoreNames.contains('battles')) {
        const battleStore = db.createObjectStore('battles', { keyPath: 'id' });
        battleStore.createIndex('by-region', 'regionId');
      }

      // Tickets store (added in v2)
      if (!db.objectStoreNames.contains('tickets')) {
        db.createObjectStore('tickets');
      }

      // Buffs store (added in v3)
      if (!db.objectStoreNames.contains('buffs')) {
        db.createObjectStore('buffs');
      }
    },
  });
}

const GLOBAL_LIVES_CAP = 100;
const GLOBAL_LIVES_RESET = 50;

/** Buffs reset to zero on region completion, except lives-related ones stay */
const RESET_BUFFS_ON_REGION_COMPLETE: Partial<ActiveBuffs> = {
  extraCaptures: 0,
  revives: 0,
  leagueRevives: 0,
  extraCaptureRoutes: 0,
  wildcards: 0,
  wipeouts: 0,
};

export function useMegalockerStorage() {
  const [db, setDb] = useState<IDBPDatabase<MegalockerDB> | null>(null);
  const [globalState, setGlobalState] = useState<GlobalState>({
    totalLives: INITIAL_GLOBAL_LIVES,
    isMegalockerLost: false,
    gameMode: null,
    selectedRegionId: null,
    difficulty: 'marco',
    lockVariant: 'randomlocke',
  });
  const [regions, setRegions] = useState<Region[]>([]);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [tickets, setTickets] = useState<Tickets>(INITIAL_TICKETS);
  const [buffs, setBuffs] = useState<ActiveBuffs>(INITIAL_BUFFS);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize database
  useEffect(() => {
    initDB().then(async (database) => {
      setDb(database);
      
      // Check if data exists, if not initialize
      const existingGlobalState = await database.get('globalState', 'main');
      
      if (!existingGlobalState) {
        await database.put('globalState', {
          totalLives: INITIAL_GLOBAL_LIVES,
          isMegalockerLost: false,
          gameMode: null,
          selectedRegionId: null,
          difficulty: 'marco',
          lockVariant: 'randomlocke',
        }, 'main');
        
        for (const region of INITIAL_REGIONS) {
          await database.put('regions', region);
        }
        
        for (const battle of INITIAL_BATTLES) {
          await database.put('battles', battle);
        }
      }

      // Initialize tickets if not present
      const existingTickets = await database.get('tickets', 'main');
      if (!existingTickets) {
        await database.put('tickets', INITIAL_TICKETS, 'main');
      }

      // Initialize buffs if not present
      const existingBuffs = await database.get('buffs', 'main');
      if (!existingBuffs) {
        await database.put('buffs', INITIAL_BUFFS, 'main');
      }
      
      // Load all data
      const loadedGlobalState = await database.get('globalState', 'main');
      // Migrate old data missing gameMode / difficulty
      if (loadedGlobalState && loadedGlobalState.gameMode === undefined) {
        loadedGlobalState.gameMode = null;
        loadedGlobalState.selectedRegionId = null;
      }
      if (loadedGlobalState && (loadedGlobalState as any).difficulty === undefined) {
        loadedGlobalState.difficulty = 'marco';
      }
      if (loadedGlobalState && (loadedGlobalState as any).lockVariant === undefined) {
        loadedGlobalState.lockVariant = 'randomlocke';
      }
      // Migrate old 'randomlocke' gameMode to 'unilocker'
      if (loadedGlobalState && (loadedGlobalState as any).gameMode === 'randomlocke') {
        (loadedGlobalState as any).gameMode = 'unilocker';
      }
      const loadedRegions = await database.getAllFromIndex('regions', 'by-order');
      const loadedBattles = await database.getAll('battles');
      const loadedTickets = await database.get('tickets', 'main');
      const loadedBuffs = await database.get('buffs', 'main');
      
      if (loadedGlobalState) setGlobalState(loadedGlobalState);
      setRegions(loadedRegions);
      setBattles(loadedBattles);
      if (loadedTickets) setTickets(loadedTickets);
      if (loadedBuffs) setBuffs(loadedBuffs);
      setIsLoading(false);
    });
  }, []);

  // Helper: apply new totalLives with cap at 100 → reset to 50 + excess, award wildcard
  const applyGlobalLives = useCallback(async (newTotal: number, extraState?: Partial<GlobalState>): Promise<number> => {
    if (!db) return 0;
    let finalTotal = newTotal;
    let wildcardsToAdd = 0;

    while (finalTotal > GLOBAL_LIVES_CAP) {
      const excess = finalTotal - GLOBAL_LIVES_CAP;
      finalTotal = GLOBAL_LIVES_RESET + excess;
      wildcardsToAdd++;
    }

    const newGlobalState: GlobalState = {
      ...globalState,
      ...extraState,
      totalLives: finalTotal,
    };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);

    if (wildcardsToAdd > 0) {
      const newBuffs = { ...buffs, wildcards: buffs.wildcards + wildcardsToAdd };
      await db.put('buffs', newBuffs, 'main');
      setBuffs(newBuffs);
    }
    return wildcardsToAdd;
  }, [db, globalState, buffs]);

  // Reset all non-life buffs when a region is completed
  const resetBuffsOnRegionComplete = useCallback(async () => {
    if (!db) return;
    const resetBuffs: ActiveBuffs = { ...buffs, ...RESET_BUFFS_ON_REGION_COMPLETE };
    await db.put('buffs', resetBuffs, 'main');
    setBuffs(resetBuffs);
  }, [db, buffs]);

  // Lose a life
  const loseLife = useCallback(async (regionId: string) => {
    if (!db || globalState.isMegalockerLost) return;

    const region = regions.find(r => r.id === regionId);
    if (!region) return;

    const isRandomlocke = globalState.gameMode === 'unilocker';

    if (region.remainingLives > 0) {
      const newLives = region.remainingLives - 1;
      const updatedRegion = { ...region, remainingLives: newLives };
      await db.put('regions', updatedRegion);
      setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));

      // In Randomlocke, game over when region lives reach 0
      if (isRandomlocke && newLives <= 0) {
        const newGlobalState: GlobalState = { ...globalState, isMegalockerLost: true };
        await db.put('globalState', newGlobalState, 'main');
        setGlobalState(newGlobalState);
      }
    } else if (!isRandomlocke && globalState.totalLives > 0) {
      // Only use global lives in Megalocker mode
      const newTotalLives = globalState.totalLives - 1;
      const isMegalockerLost = newTotalLives <= 0;
      const newGlobalState: GlobalState = { ...globalState, totalLives: newTotalLives, isMegalockerLost };
      await db.put('globalState', newGlobalState, 'main');
      setGlobalState(newGlobalState);
    }
  }, [db, regions, globalState]);

  // Toggle battle completion (+ award ticket). Returns awarded ticket type if any.
  const toggleBattleComplete = useCallback(async (battleId: string): Promise<{ ticket: TicketType | null; wildcardsAwarded: number; championReward: boolean; unilockerWildcard: boolean }> => {
    if (!db) return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false };

    const battle = battles.find(b => b.id === battleId);
    if (!battle) return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false };

    const updatedBattle = { ...battle, completed: !battle.completed };
    await db.put('battles', updatedBattle);
    
    const newBattles = battles.map(b => b.id === battleId ? updatedBattle : b);
    setBattles(newBattles);

    if (!updatedBattle.completed) {
      return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false };
    }

    // Award ticket on completion (probability-based) — only in megalocker mode
    let ticketType: TicketType | null = null;
    let championReward = false;
    const isMegalocker = globalState.gameMode === 'megalocker';
    const roll = Math.random() * 100;

    if (isMegalocker) {
      if (battle.category === 'gym' || battle.category === 'dominant' || battle.category === 'kahuna') {
        if (roll < 10) ticketType = 'god';
        else if (roll < 40) ticketType = 'premium';
        else ticketType = 'normal';
      } else if (battle.category === 'elite') {
        if (roll < 40) ticketType = 'god';
        else ticketType = 'premium';
      } else if (battle.category === 'champion') {
        // Champion special reward: +5 global lives + 1 wildcard
        championReward = true;
        const wcFromLives = await applyGlobalLives(globalState.totalLives + 5);
        const newBuffs = { ...buffs, wildcards: buffs.wildcards + 1 + wcFromLives };
        await db.put('buffs', newBuffs, 'main');
        setBuffs(newBuffs);
      }
    }

    // Unilocker: award 1 wildcard (revive or extra capture) for important battles
    let unilockerWildcard = false;
    const isUnilocker = globalState.gameMode === 'unilocker';
    if (isUnilocker && ['gym', 'dominant', 'kahuna', 'elite', 'champion'].includes(battle.category)) {
      unilockerWildcard = true;
      const newBuffs = { ...buffs, wildcards: buffs.wildcards + 1 };
      await db.put('buffs', newBuffs, 'main');
      setBuffs(newBuffs);
    }

    if (ticketType) {
      const newTickets = { ...tickets, [ticketType]: tickets[ticketType] + 1 };
      await db.put('tickets', newTickets, 'main');
      setTickets(newTickets);
    }

    // Check region completion
    const regionBattles = newBattles.filter(b => b.regionId === battle.regionId);
    const allCompleted = regionBattles.every(b => b.completed);
    let wc = 0;
    if (allCompleted) {
      const region = regions.find(r => r.id === battle.regionId);
      if (region && region.remainingLives > 0) {
        wc = await applyGlobalLives(globalState.totalLives + region.remainingLives);
        const updatedRegion = { ...region, remainingLives: 0 };
        await db.put('regions', updatedRegion);
        setRegions(prev => prev.map(r => r.id === region.id ? updatedRegion : r));
      }
      await resetBuffsOnRegionComplete();
    }
    return { ticket: ticketType, wildcardsAwarded: wc, championReward, unilockerWildcard };
  }, [db, battles, regions, globalState, tickets, buffs, applyGlobalLives, resetBuffsOnRegionComplete]);

  // Use a ticket
  const useTicket = useCallback(async (ticketType: TicketType): Promise<boolean> => {
    if (!db) return false;
    if (tickets[ticketType] <= 0) return false;

    const newTickets = { ...tickets, [ticketType]: tickets[ticketType] - 1 };
    await db.put('tickets', newTickets, 'main');
    setTickets(newTickets);
    return true;
  }, [db, tickets]);

  // Apply prize: recover lives (fill current region first, overflow to global)
  const recoverLives = useCallback(async (amount: number, regionId?: string): Promise<number> => {
    if (!db) return 0;

    let remaining = amount;

    // Try to fill region lives first (up to startingLives, default 10)
    if (regionId) {
      const region = regions.find(r => r.id === regionId);
      if (region) {
        const maxLives = region.startingLives;
        const canAdd = Math.max(0, maxLives - region.remainingLives);
        const regionAdd = Math.min(remaining, canAdd);

        if (regionAdd > 0) {
          const updatedRegion = { ...region, remainingLives: region.remainingLives + regionAdd };
          await db.put('regions', updatedRegion);
          setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));
          remaining -= regionAdd;
        }
      }
    }

    // Overflow (or all if no region) goes to global
    if (remaining > 0) {
      return await applyGlobalLives(globalState.totalLives + remaining, { isMegalockerLost: false });
    }
    return 0;
  }, [db, globalState, regions, applyGlobalLives]);

  // Add a buff from a prize
  const addBuff = useCallback(async (buffKey: keyof ActiveBuffs, amount: number) => {
    if (!db) return;
    const newBuffs = { ...buffs, [buffKey]: buffs[buffKey] + amount };
    await db.put('buffs', newBuffs, 'main');
    setBuffs(newBuffs);
  }, [db, buffs]);

  // Use (decrement) a buff manually
  const useBuff = useCallback(async (buffKey: keyof ActiveBuffs): Promise<boolean> => {
    if (!db) return false;
    if (buffs[buffKey] <= 0) return false;
    const newBuffs = { ...buffs, [buffKey]: buffs[buffKey] - 1 };
    await db.put('buffs', newBuffs, 'main');
    setBuffs(newBuffs);
    return true;
  }, [db, buffs]);

  // Get battles for a region
  const getBattlesForRegion = useCallback((regionId: string) => {
    return battles.filter(b => b.regionId === regionId);
  }, [battles]);

  // Get region by ID
  const getRegion = useCallback((regionId: string) => {
    return regions.find(r => r.id === regionId);
  }, [regions]);

  // Reset all progress
  const resetAll = useCallback(async () => {
    if (!db) return;

    const newGlobalState: GlobalState = {
      totalLives: INITIAL_GLOBAL_LIVES,
      isMegalockerLost: false,
      gameMode: null,
      selectedRegionId: null,
      difficulty: 'marco',
      lockVariant: 'randomlocke',
    };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);

    for (const region of INITIAL_REGIONS) {
      await db.put('regions', region);
    }
    setRegions(INITIAL_REGIONS);

    for (const battle of INITIAL_BATTLES) {
      await db.put('battles', battle);
    }
    setBattles(INITIAL_BATTLES);

    // Reset tickets
    await db.put('tickets', INITIAL_TICKETS, 'main');
    setTickets(INITIAL_TICKETS);

    // Reset buffs
    await db.put('buffs', INITIAL_BUFFS, 'main');
    setBuffs(INITIAL_BUFFS);
  }, [db]);

  // Set game mode
  const setGameMode = useCallback(async (mode: 'megalocker' | 'unilocker', regionId: string | null, difficulty: 'normal' | 'marco' = 'marco', lockVariant: 'nuzlocke' | 'randomlocke' = 'randomlocke') => {
    if (!db) return;
    const newGlobalState: GlobalState = {
      ...globalState,
      gameMode: mode,
      selectedRegionId: regionId,
      difficulty,
      lockVariant,
    };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);

    // For Randomlocke, set the selected region to 25 lives
    if (mode === 'unilocker' && regionId) {
      const region = regions.find(r => r.id === regionId);
      if (region) {
        const updatedRegion = { ...region, startingLives: UNILOCKER_REGION_LIVES, remainingLives: UNILOCKER_REGION_LIVES };
        await db.put('regions', updatedRegion);
        setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));
      }
    }
  }, [db, globalState, regions]);

  return {
    globalState,
    regions,
    battles,
    tickets,
    buffs,
    isLoading,
    loseLife,
    toggleBattleComplete,
    getBattlesForRegion,
    getRegion,
    resetAll,
    useTicket,
    recoverLives,
    addBuff,
    useBuff,
    setGameMode,
  };
}
