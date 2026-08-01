import { useState, useEffect, useCallback } from 'react';
import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { 
  GlobalState, 
  Region, 
  Battle, 
  Tickets,
  TicketType,
  ActiveBuffs,
  WildcardResult,
  INITIAL_GLOBAL_LIVES,
  INITIAL_BUFFS,
  UNILOCKER_REGION_LIVES,
  RouletteStats,
  INITIAL_ROULETTE_STATS,
  PrizeHistoryEntry,
  PrizeResult,
  FallenPokemon
} from '@/types/megalocker';
import { INITIAL_REGIONS, INITIAL_BATTLES } from '@/data/initialData';
import { getStarterIdsForRegion, getStarterById } from '@/data/starters';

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
}

const DB_NAME = 'megalocker-db';
const DB_VERSION = 6;

const INITIAL_TICKETS: Tickets = { normal: 0, premium: 0, god: 0 };

async function initDB(): Promise<IDBPDatabase<MegalockerDB>> {
  return openDB<MegalockerDB>(DB_NAME, DB_VERSION, {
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
    },
  });
}

const GLOBAL_LIVES_CAP = 100;
const GLOBAL_LIVES_RESET = 50;

const RESET_BUFFS_ON_REGION_COMPLETE: Partial<ActiveBuffs> = {
  extraCaptures: 0,
  revives: 0,
  leagueRevives: 0,
  extraCaptureRoutes: 0,
  wipeouts: 0,
};

// Unilocker life recovery per battle category
const UNILOCKER_LIFE_RECOVERY: Partial<Record<string, number>> = {
  gym: 2,
  dominant: 1,
  kahuna: 2,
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
  const [starterQueue, setStarterQueue] = useState<string[]>([]);
  const [prizeHistory, setPrizeHistory] = useState<PrizeHistoryEntry[]>([]);
  const [rouletteStats, setRouletteStats] = useState<RouletteStats>(INITIAL_ROULETTE_STATS);
  const [graveyard, setGraveyard] = useState<FallenPokemon[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize database
  useEffect(() => {
    initDB().then(async (database) => {
      setDb(database);
      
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

      const existingTickets = await database.get('tickets', 'main');
      if (!existingTickets) {
        await database.put('tickets', INITIAL_TICKETS, 'main');
      }

      const existingBuffs = await database.get('buffs', 'main');
      if (!existingBuffs) {
        await database.put('buffs', INITIAL_BUFFS, 'main');
      } else if (existingBuffs.shinyCharms === undefined) {
        // Upgrade existing saves to have shinyCharms
        const upgradedBuffs = { ...existingBuffs, shinyCharms: 0 };
        await database.put('buffs', upgradedBuffs, 'main');
      }

      const existingStarterQueue = await database.get('starterQueue', 'main');
      if (!existingStarterQueue) {
        await database.put('starterQueue', [] as string[], 'main');
      }
      
      const existingPrizeHistory = await database.get('prizeHistory', 'main');
      if (!existingPrizeHistory) {
        await database.put('prizeHistory', [] as PrizeHistoryEntry[], 'main');
      }

      const existingRouletteStats = await database.get('rouletteStats', 'main');
      if (!existingRouletteStats) {
        await database.put('rouletteStats', INITIAL_ROULETTE_STATS, 'main');
      }

      const existingGraveyard = await database.get('graveyard', 'main');
      if (!existingGraveyard) {
        await database.put('graveyard', [] as FallenPokemon[], 'main');
      }
      
      // Load all data
      const loadedGlobalState = await database.get('globalState', 'main');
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
      if (loadedGlobalState && (loadedGlobalState as any).gameMode === 'randomlocke') {
        (loadedGlobalState as any).gameMode = 'unilocker';
      }
      const loadedRegions = await database.getAllFromIndex('regions', 'by-order');
      const loadedBattles = await database.getAll('battles');
      const loadedTickets = await database.get('tickets', 'main');
      const loadedBuffs = await database.get('buffs', 'main');
      const loadedStarterQueue = await database.get('starterQueue', 'main');
      const loadedPrizeHistory = await database.get('prizeHistory', 'main');
      const loadedRouletteStats = await database.get('rouletteStats', 'main');
      const loadedGraveyard = await database.get('graveyard', 'main');
      
      if (loadedGlobalState) setGlobalState(loadedGlobalState);
      setRegions(loadedRegions);
      setBattles(loadedBattles);
      if (loadedTickets) setTickets(loadedTickets);
      if (loadedBuffs) setBuffs({ ...INITIAL_BUFFS, ...loadedBuffs });
      if (loadedStarterQueue) setStarterQueue(loadedStarterQueue);
      if (loadedPrizeHistory) setPrizeHistory(loadedPrizeHistory);
      if (loadedRouletteStats) setRouletteStats(loadedRouletteStats);
      if (loadedGraveyard) setGraveyard(loadedGraveyard);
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

  const resetBuffsOnRegionComplete = useCallback(async () => {
    if (!db) return;
    const latestBuffs = await db.get('buffs', 'main');
    const resetBuffs: ActiveBuffs = {
      ...(latestBuffs ?? buffs),
      ...RESET_BUFFS_ON_REGION_COMPLETE,
    };
    await db.put('buffs', resetBuffs, 'main');
    setBuffs(resetBuffs);
  }, [db, buffs]);

  // Lose a life
  const loseLife = useCallback(async (regionId: string) => {
    if (!db || globalState.isMegalockerLost) return;

    const region = regions.find(r => r.id === regionId);
    if (!region) return;

    const isUnilocker = globalState.gameMode === 'unilocker';

    if (region.remainingLives > 0) {
      const newLives = region.remainingLives - 1;
      const updatedRegion = { ...region, remainingLives: newLives };
      await db.put('regions', updatedRegion);
      setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));

      if (isUnilocker && newLives <= 0) {
        const newGlobalState: GlobalState = { ...globalState, isMegalockerLost: true };
        await db.put('globalState', newGlobalState, 'main');
        setGlobalState(newGlobalState);
      }
    } else if (!isUnilocker && globalState.totalLives > 0) {
      const newTotalLives = globalState.totalLives - 1;
      const isMegalockerLost = newTotalLives <= 0;
      const newGlobalState: GlobalState = { ...globalState, totalLives: newTotalLives, isMegalockerLost };
      await db.put('globalState', newGlobalState, 'main');
      setGlobalState(newGlobalState);
    }
  }, [db, regions, globalState]);

  // Refresh starter queue for a region
  const refreshStarterQueue = useCallback(async (regionId: string) => {
    if (!db) return;
    const ids = getStarterIdsForRegion(regionId);
    await db.put('starterQueue', ids, 'main');
    setStarterQueue(ids);
  }, [db]);

  // Remove a starter from the queue
  const removeStarterFromQueue = useCallback(async (starterId: string): Promise<void> => {
    if (!db) return;
    const newQueue = starterQueue.filter(id => id !== starterId);
    await db.put('starterQueue', newQueue, 'main');
    setStarterQueue(newQueue);
  }, [db, starterQueue]);

  // Pick a random starter from the queue, remove it, return it
  const pickRandomStarter = useCallback(async (): Promise<string | null> => {
    if (!db || starterQueue.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * starterQueue.length);
    const starterId = starterQueue[randomIndex];
    await removeStarterFromQueue(starterId);
    return starterId;
  }, [db, starterQueue, removeStarterFromQueue]);

  // Use a wildcard: random effect (revive, extra capture, or starter)
  const useWildcard = useCallback(async (): Promise<WildcardResult | null> => {
    if (!db || buffs.wildcards <= 0) return null;

    // Decrement wildcard
    const newBuffs = { ...buffs, wildcards: buffs.wildcards - 1 };

    // Determine available effects
    const effects: Array<'revive' | 'extra_capture' | 'random_egg' | 'shiny_charm'> = ['revive', 'extra_capture', 'random_egg', 'shiny_charm'];

    const chosenEffect = effects[Math.floor(Math.random() * effects.length)];

    if (chosenEffect === 'revive') {
      newBuffs.revives = newBuffs.revives + 1;
      await db.put('buffs', newBuffs, 'main');
      setBuffs(newBuffs);
      return { effect: 'revive' };
    } else if (chosenEffect === 'extra_capture') {
      newBuffs.extraCaptures = newBuffs.extraCaptures + 1;
      await db.put('buffs', newBuffs, 'main');
      setBuffs(newBuffs);
      return { effect: 'extra_capture' };
    } else if (chosenEffect === 'random_egg') {
      // random_egg
      newBuffs.randomEggs = newBuffs.randomEggs + 1;
      await db.put('buffs', newBuffs, 'main');
      setBuffs(newBuffs);
      return { effect: 'random_egg' };
    } else {
      // shiny_charm
      newBuffs.shinyCharms = newBuffs.shinyCharms + 1;
      await db.put('buffs', newBuffs, 'main');
      setBuffs(newBuffs);
      return { effect: 'shiny_charm' };
    }
  }, [db, buffs]);

  // Toggle battle completion
  const toggleBattleComplete = useCallback(async (battleId: string): Promise<{ ticket: TicketType | null; wildcardsAwarded: number; championReward: boolean; unilockerWildcard: boolean; livesRecovered: number }> => {
    if (!db) return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false, livesRecovered: 0 };

    const battle = battles.find(b => b.id === battleId);
    if (!battle) return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false, livesRecovered: 0 };

    const updatedBattle = { ...battle, completed: !battle.completed };
    await db.put('battles', updatedBattle);
    
    const newBattles = battles.map(b => b.id === battleId ? updatedBattle : b);
    setBattles(newBattles);

    if (!updatedBattle.completed) {
      return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false, livesRecovered: 0 };
    }

    // Use a local copy of buffs to accumulate changes without stale closure issues
    let currentBuffs = { ...buffs };
    let buffsChanged = false;

    // Award ticket on completion — only in megalocker mode
    let ticketType: TicketType | null = null;
    let championReward = false;
    const isMegalocker = globalState.gameMode === 'megalocker';
    const isUnilocker = globalState.gameMode === 'unilocker';
    const roll = Math.random() * 100;
    let currentTotalLives = globalState.totalLives;

    if (isMegalocker) {
      if (battle.category === 'gym' || battle.category === 'dominant' || battle.category === 'kahuna') {
        if (roll < 10) ticketType = 'god';
        else if (roll < 40) ticketType = 'premium';
        else ticketType = 'normal';
      } else if (battle.category === 'elite') {
        if (roll < 40) ticketType = 'god';
        else ticketType = 'premium';
      } else if (battle.category === 'champion') {
        championReward = true;
        const wcFromLives = await applyGlobalLives(currentTotalLives + 5);
        // Read updated totalLives from DB
        const updatedGS = await db.get('globalState', 'main');
        if (updatedGS) currentTotalLives = updatedGS.totalLives;
        currentBuffs.wildcards += 1 + wcFromLives;
        buffsChanged = true;
      }
    }

    // Unilocker: award 1 wildcard for important battles
    let unilockerWildcard = false;
    if (isUnilocker && ['gym', 'dominant', 'kahuna', 'elite', 'champion'].includes(battle.category)) {
      unilockerWildcard = true;
      currentBuffs.wildcards += 1;
      buffsChanged = true;
    }

    // Unilocker: life recovery per battle type (except champion)
    let livesRecovered = 0;
    if (isUnilocker && battle.category !== 'champion') {
      const recovery = UNILOCKER_LIFE_RECOVERY[battle.category] || 0;
      if (recovery > 0) {
        const region = regions.find(r => r.id === battle.regionId);
        if (region) {
          const maxLives = region.startingLives;
          const canAdd = Math.max(0, maxLives - region.remainingLives);
          const actualRecovery = Math.min(recovery, canAdd);
          if (actualRecovery > 0) {
            const updatedRegion = { ...region, remainingLives: region.remainingLives + actualRecovery };
            await db.put('regions', updatedRegion);
            setRegions(prev => prev.map(r => r.id === region.id ? updatedRegion : r));
            livesRecovered = actualRecovery;
          }
        }
      }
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
        wc = await applyGlobalLives(currentTotalLives + region.remainingLives);
        currentBuffs.wildcards += wc;
        const updatedRegion = { ...region, remainingLives: 0 };
        await db.put('regions', updatedRegion);
        setRegions(prev => prev.map(r => r.id === region.id ? updatedRegion : r));
      }
      // Reset consumable buffs but preserve wildcards
      currentBuffs = { ...currentBuffs, ...RESET_BUFFS_ON_REGION_COMPLETE };
      buffsChanged = true;

      // In Megalocker, refresh starter queue for next region
      if (isMegalocker) {
        const currentIdx = regions.findIndex(r => r.id === battle.regionId);
        if (currentIdx >= 0 && currentIdx < regions.length - 1) {
          const nextRegion = regions[currentIdx + 1];
          await refreshStarterQueue(nextRegion.id);
        }
      }
    }

    // Write buffs once at the end
    if (buffsChanged) {
      await db.put('buffs', currentBuffs, 'main');
      setBuffs(currentBuffs);
    }

    return { ticket: ticketType, wildcardsAwarded: wc, championReward, unilockerWildcard, livesRecovered };
  }, [db, battles, regions, globalState, tickets, buffs, applyGlobalLives, resetBuffsOnRegionComplete, refreshStarterQueue]);

  // Use a ticket
  const useTicket = useCallback(async (ticketType: TicketType): Promise<boolean> => {
    if (!db) return false;
    if (tickets[ticketType] <= 0) return false;
    const newTickets = { ...tickets, [ticketType]: tickets[ticketType] - 1 };
    await db.put('tickets', newTickets, 'main');
    setTickets(newTickets);
    return true;
  }, [db, tickets]);

  // Apply prize: recover lives
  const recoverLives = useCallback(async (amount: number, regionId?: string): Promise<number> => {
    if (!db) return 0;
    let remaining = amount;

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

    await db.put('tickets', INITIAL_TICKETS, 'main');
    setTickets(INITIAL_TICKETS);

    await db.put('buffs', INITIAL_BUFFS, 'main');
    setBuffs(INITIAL_BUFFS);

    await db.put('starterQueue', [] as string[], 'main');
    setStarterQueue([]);

    await db.put('prizeHistory', [] as PrizeHistoryEntry[], 'main');
    setPrizeHistory([]);

    await db.put('rouletteStats', INITIAL_ROULETTE_STATS, 'main');
    setRouletteStats(INITIAL_ROULETTE_STATS);

    await db.put('graveyard', [] as FallenPokemon[], 'main');
    setGraveyard([]);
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

    // For Unilocker, set the selected region to 25 lives
    if (mode === 'unilocker' && regionId) {
      const region = regions.find(r => r.id === regionId);
      if (region) {
        const updatedRegion = { ...region, startingLives: UNILOCKER_REGION_LIVES, remainingLives: UNILOCKER_REGION_LIVES };
        await db.put('regions', updatedRegion);
        setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));
      }
      // Init starter queue based on selected region
      await refreshStarterQueue(regionId);
    }

    // For Megalocker, init starter queue for first region (kanto)
    if (mode === 'megalocker') {
      await refreshStarterQueue('kanto');
    }
  }, [db, globalState, regions, refreshStarterQueue]);

  // Record a prize won from roulette
  const recordPrize = useCallback(async (prize: PrizeResult) => {
    if (!db) return;
    
    // Update stats
    const isEpic = prize.tier === 'god' || prize.effectType === 'nuzlocke_miracle';
    const newStats: RouletteStats = {
      totalSpins: rouletteStats.totalSpins + 1,
      epicPrizesWon: rouletteStats.epicPrizesWon + (isEpic ? 1 : 0),
    };
    await db.put('rouletteStats', newStats, 'main');
    setRouletteStats(newStats);

    // Update history
    const newEntry: PrizeHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      timestamp: Date.now(),
      prize
    };
    const newHistory = [newEntry, ...prizeHistory].slice(0, 15); // Keep max 15
    await db.put('prizeHistory', newHistory, 'main');
    setPrizeHistory(newHistory);
  }, [db, prizeHistory, rouletteStats]);

  // Add fallen pokemon to graveyard
  const addFallenPokemon = useCallback(async (pokemon: Omit<FallenPokemon, 'id' | 'timestamp'>) => {
    if (!db) return;
    const newEntry: FallenPokemon = {
      ...pokemon,
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      timestamp: Date.now()
    };
    const newGraveyard = [newEntry, ...graveyard];
    await db.put('graveyard', newGraveyard, 'main');
    setGraveyard(newGraveyard);
  }, [db, graveyard]);

  // Remove a fallen pokemon
  const removeFallenPokemon = useCallback(async (id: string) => {
    if (!db) return;
    const newGraveyard = graveyard.filter(p => p.id !== id);
    await db.put('graveyard', newGraveyard, 'main');
    setGraveyard(newGraveyard);
  }, [db, graveyard]);

  // Export Data
  const exportData = useCallback(async () => {
    if (!db) return null;
    const exportObject = {
      globalState,
      regions,
      battles,
      tickets,
      buffs,
      starterQueue,
      prizeHistory,
      rouletteStats,
      graveyard
    };
    return JSON.stringify(exportObject, null, 2);
  }, [db, globalState, regions, battles, tickets, buffs, starterQueue, prizeHistory, rouletteStats, graveyard]);

  // Import Data
  const importData = useCallback(async (jsonString: string): Promise<boolean> => {
    if (!db) return false;
    try {
      const data = JSON.parse(jsonString);
      
      // Basic validation
      if (!data.globalState || !data.regions || !data.battles) {
        return false;
      }

      await db.put('globalState', data.globalState, 'main');
      
      // Update regions and battles one by one (they use keyPath 'id')
      for (const region of data.regions) {
        await db.put('regions', region);
      }
      for (const battle of data.battles) {
        await db.put('battles', battle);
      }

      await db.put('tickets', data.tickets || INITIAL_TICKETS, 'main');
      await db.put('buffs', data.buffs || INITIAL_BUFFS, 'main');
      await db.put('starterQueue', data.starterQueue || [], 'main');
      await db.put('prizeHistory', data.prizeHistory || [], 'main');
      await db.put('rouletteStats', data.rouletteStats || INITIAL_ROULETTE_STATS, 'main');
      await db.put('graveyard', data.graveyard || [], 'main');

      // Update local state immediately
      setGlobalState(data.globalState);
      setRegions(data.regions);
      setBattles(data.battles);
      setTickets(data.tickets || INITIAL_TICKETS);
      setBuffs(data.buffs || INITIAL_BUFFS);
      setStarterQueue(data.starterQueue || []);
      setPrizeHistory(data.prizeHistory || []);
      setRouletteStats(data.rouletteStats || INITIAL_ROULETTE_STATS);
      setGraveyard(data.graveyard || []);

      return true;
    } catch (e) {
      console.error("Failed to import data", e);
      return false;
    }
  }, [db]);

  return {
    globalState,
    regions,
    battles,
    tickets,
    buffs,
    starterQueue,
    prizeHistory,
    rouletteStats,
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
    useWildcard,
    pickRandomStarter,
    removeStarterFromQueue,
    setGameMode,
    recordPrize,
    graveyard,
    addFallenPokemon,
    removeFallenPokemon,
    exportData,
    importData,
  };
}
