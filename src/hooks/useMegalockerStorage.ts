import { useState, useEffect, useCallback } from 'react';
import { IDBPDatabase } from 'idb';
import { 
  GlobalState, 
  Region, 
  Battle, 
  Tickets,
  TicketType,
  ActiveBuffs,
  INITIAL_GLOBAL_LIVES,
  INITIAL_BUFFS,
  RouletteStats,
  INITIAL_ROULETTE_STATS,
  PrizeHistoryEntry,
  FallenPokemon,
  UNILOCKER_REGION_LIVES
} from '@/types/megalocker';
import { RandomizerData } from '@/types/randomizer';
import { INITIAL_REGIONS, INITIAL_BATTLES, sortBattlesCanonical } from '@/data/initialData';
import { 
  MegalockerDB, 
  initDB, 
  INITIAL_TICKETS, 
  GLOBAL_LIVES_CAP, 
  GLOBAL_LIVES_RESET, 
  RESET_BUFFS_ON_REGION_COMPLETE, 
  UNILOCKER_LIFE_RECOVERY
} from './megalockerDb';
import { useInventory } from './useInventory';
import { useGraveyard } from './useGraveyard';

export function useMegalockerStorage(accountId?: string | null, slotId?: string | null) {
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
  const [randomizerData, setRandomizerData] = useState<RandomizerData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const inventory = useInventory({ db, setTickets, setBuffs, setStarterQueue });
  const graveyardActions = useGraveyard({ db, setGraveyard, setRouletteStats, setPrizeHistory });

  // Initialize database (aislada por accountId para soporte multi-cuenta offline-first)
  useEffect(() => {
    let cancelled = false;
    let openedDb: IDBPDatabase<MegalockerDB> | null = null;
    setIsLoading(true);

    initDB(accountId, slotId).then(async (database) => {
      if (cancelled) {
        database.close();
        return;
      }
      openedDb = database;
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
      if (loadedGlobalState) {
        const state = loadedGlobalState as GlobalState & Record<string, unknown>;
        if (state.gameMode === undefined) {
          state.gameMode = null;
          state.selectedRegionId = null;
        }
        if (state.difficulty === undefined) {
          state.difficulty = 'marco';
        }
        if (state.lockVariant === undefined) {
          state.lockVariant = 'randomlocke';
        }
        if ((state.gameMode as string) === 'randomlocke') {
          state.gameMode = 'unilocker';
        }
      }
      const loadedRegions = await database.getAllFromIndex('regions', 'by-order');
      const loadedBattles = await database.getAll('battles');
      const loadedTickets = await database.get('tickets', 'main');
      const loadedBuffs = await database.get('buffs', 'main');
      const loadedStarterQueue = await database.get('starterQueue', 'main');
      const loadedPrizeHistory = await database.get('prizeHistory', 'main');
      const loadedRouletteStats = await database.get('rouletteStats', 'main');
      const loadedGraveyard = await database.get('graveyard', 'main');
      const loadedRandomizerData = await database.get('randomizerData', 'main');
      
      if (loadedGlobalState) setGlobalState(loadedGlobalState);
      setRegions(loadedRegions);
      setBattles(sortBattlesCanonical(loadedBattles));
      if (loadedTickets) setTickets(loadedTickets);
      if (loadedBuffs) setBuffs({ ...INITIAL_BUFFS, ...loadedBuffs });
      if (loadedStarterQueue) setStarterQueue(loadedStarterQueue);
      if (loadedPrizeHistory) setPrizeHistory(loadedPrizeHistory);
      if (loadedRouletteStats) setRouletteStats(loadedRouletteStats);
      if (loadedGraveyard) setGraveyard(loadedGraveyard);
      if (loadedRandomizerData && Array.isArray(loadedRandomizerData.wildEncounters)) {
        setRandomizerData(loadedRandomizerData);
      } else {
        setRandomizerData(null);
      }
      if (!cancelled) {
        setIsLoading(false);
      }
    });

    return () => {
      cancelled = true;
      if (openedDb) {
        openedDb.close();
      }
    };
  }, [accountId, slotId]);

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

    const currentGlobalState = await db.get('globalState', 'main');
    const newGlobalState: GlobalState = {
      ...(currentGlobalState ?? { totalLives: INITIAL_GLOBAL_LIVES, isMegalockerLost: false, gameMode: null, selectedRegionId: null, difficulty: 'marco', lockVariant: 'randomlocke' }),
      ...extraState,
      totalLives: finalTotal,
    };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);

    if (wildcardsToAdd > 0) {
      const currentBuffs = await db.get('buffs', 'main') ?? INITIAL_BUFFS;
      const newBuffs = { ...currentBuffs, wildcards: currentBuffs.wildcards + wildcardsToAdd };
      await db.put('buffs', newBuffs, 'main');
      setBuffs(newBuffs);
    }
    return wildcardsToAdd;
  }, [db]);

  const resetBuffsOnRegionComplete = useCallback(async () => {
    if (!db) return;
    const latestBuffs = await db.get('buffs', 'main') ?? INITIAL_BUFFS;
    const resetBuffs: ActiveBuffs = {
      ...latestBuffs,
      ...RESET_BUFFS_ON_REGION_COMPLETE,
    };
    await db.put('buffs', resetBuffs, 'main');
    setBuffs(resetBuffs);
  }, [db]);

  // Lose a life
  const loseLife = useCallback(async (regionId: string) => {
    if (!db) return;
    const currentGlobalState = await db.get('globalState', 'main');
    if (!currentGlobalState || currentGlobalState.isMegalockerLost) return;

    const region = await db.get('regions', regionId);
    if (!region) return;

    const isUnilocker = currentGlobalState.gameMode === 'unilocker';

    if (region.remainingLives > 0) {
      const newLives = region.remainingLives - 1;
      const updatedRegion = { ...region, remainingLives: newLives };
      await db.put('regions', updatedRegion);
      setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));

      if (isUnilocker && newLives <= 0) {
        const newGlobalState: GlobalState = { ...currentGlobalState, isMegalockerLost: true };
        await db.put('globalState', newGlobalState, 'main');
        setGlobalState(newGlobalState);
      }
    } else if (!isUnilocker && currentGlobalState.totalLives > 0) {
      const newTotalLives = currentGlobalState.totalLives - 1;
      const isMegalockerLost = newTotalLives <= 0;
      const newGlobalState: GlobalState = { ...currentGlobalState, totalLives: newTotalLives, isMegalockerLost };
      await db.put('globalState', newGlobalState, 'main');
      setGlobalState(newGlobalState);
    }
  }, [db]);

  // Toggle battle completion
  const toggleBattleComplete = useCallback(async (battleId: string): Promise<{
    ticket: TicketType | null;
    wildcardsAwarded: number;
    championReward: boolean;
    unilockerWildcard: boolean;
    livesRecovered: number;
    revoked?: {
      ticket?: TicketType | null;
      wildcards?: number;
      lives?: number;
      unilockerWildcard?: boolean;
    } | null;
  }> => {
    if (!db) return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false, livesRecovered: 0 };

    // Read fresh state from DB to avoid stale closures
    const currentBattles = await db.getAll('battles');
    const currentRegions = await db.getAllFromIndex('regions', 'by-order');
    const currentGlobalState = await db.get('globalState', 'main');
    const currentTickets = await db.get('tickets', 'main') ?? INITIAL_TICKETS;
    let currentBuffs = await db.get('buffs', 'main') ?? INITIAL_BUFFS;

    if (!currentGlobalState) return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false, livesRecovered: 0 };

    const battle = currentBattles.find(b => b.id === battleId);
    if (!battle) return { ticket: null, wildcardsAwarded: 0, championReward: false, unilockerWildcard: false, livesRecovered: 0 };

    const updatedBattle = { ...battle, completed: !battle.completed };
    const newBattles = sortBattlesCanonical(currentBattles.map(b => b.id === battleId ? updatedBattle : b));
    let currentTotalLives = currentGlobalState.totalLives;

    // REVERSIÓN ATÓMICA AL DESMARCAR UN COMBATE
    if (!updatedBattle.completed) {
      const granted = battle.rewardGranted;
      let revokedTicket: TicketType | null = null;
      let revokedWildcards = 0;
      let revokedLives = 0;
      let revokedUnilockerWildcard = false;
      let buffsChanged = false;

      if (granted) {
        // 1. Revertir Ticket en Megalocker
        if (granted.ticket && currentTickets[granted.ticket] !== undefined) {
          const newTickets = {
            ...currentTickets,
            [granted.ticket]: Math.max(0, currentTickets[granted.ticket] - 1),
          };
          await db.put('tickets', newTickets, 'main');
          setTickets(newTickets);
          revokedTicket = granted.ticket;
        }

        // 2. Revertir Recompensa de Campeón (+5 vidas globales y comodines)
        if (granted.championReward) {
          await applyGlobalLives(Math.max(0, currentTotalLives - 5));
          if (granted.wildcards && granted.wildcards > 0) {
            currentBuffs = { ...currentBuffs, wildcards: Math.max(0, currentBuffs.wildcards - granted.wildcards) };
            buffsChanged = true;
            revokedWildcards += granted.wildcards;
          }
        }

        // 3. Revertir Comodín en Unilocker
        if (granted.unilockerWildcard) {
          currentBuffs = { ...currentBuffs, wildcards: Math.max(0, currentBuffs.wildcards - 1) };
          buffsChanged = true;
          revokedUnilockerWildcard = true;
          revokedWildcards += 1;
        }

        // 4. Revertir Vidas Recuperadas en Unilocker
        if (granted.livesRecovered && granted.livesRecovered > 0) {
          const region = currentRegions.find(r => r.id === battle.regionId);
          if (region) {
            const updatedRegion = {
              ...region,
              remainingLives: Math.max(0, region.remainingLives - granted.livesRecovered),
            };
            await db.put('regions', updatedRegion);
            setRegions(prev => prev.map(r => r.id === region.id ? updatedRegion : r));
            revokedLives = granted.livesRecovered;
          }
        }

        if (buffsChanged) {
          await db.put('buffs', currentBuffs, 'main');
          setBuffs(currentBuffs);
        }
      }

      updatedBattle.rewardGranted = undefined;
      await db.put('battles', updatedBattle);
      setBattles(newBattles);

      return {
        ticket: null,
        wildcardsAwarded: 0,
        championReward: false,
        unilockerWildcard: false,
        livesRecovered: 0,
        revoked: {
          ticket: revokedTicket,
          wildcards: revokedWildcards,
          lives: revokedLives,
          unilockerWildcard: revokedUnilockerWildcard,
        },
      };
    }

    // Use a local copy of buffs to accumulate changes
    currentBuffs = { ...currentBuffs };
    let buffsChanged = false;

    // Award ticket on completion — only in megalocker mode
    let ticketType: TicketType | null = null;
    let championReward = false;
    const isMegalocker = currentGlobalState.gameMode === 'megalocker';
    const isUnilocker = currentGlobalState.gameMode === 'unilocker';
    const roll = Math.random() * 100;
    currentTotalLives = currentGlobalState.totalLives;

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
        const region = currentRegions.find(r => r.id === battle.regionId);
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
      const newTickets = { ...currentTickets, [ticketType]: currentTickets[ticketType] + 1 };
      await db.put('tickets', newTickets, 'main');
      setTickets(newTickets);
    }

    // Check region completion
    const regionBattles = newBattles.filter(b => b.regionId === battle.regionId);
    const allCompleted = regionBattles.every(b => b.completed);
    let wc = 0;
    if (allCompleted) {
      const region = currentRegions.find(r => r.id === battle.regionId);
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
        const currentIdx = currentRegions.findIndex(r => r.id === battle.regionId);
        if (currentIdx >= 0 && currentIdx < currentRegions.length - 1) {
          const nextRegion = currentRegions[currentIdx + 1];
          await inventory.refreshStarterQueue(nextRegion.id);
        }
      }
    }

    // Persistir registro de recompensa otorgada en el combate para reversión atómica
    updatedBattle.rewardGranted = {
      ticket: ticketType,
      wildcards: (wc || 0) + (championReward ? 1 : 0),
      unilockerWildcard,
      livesRecovered,
      championReward,
    };
    await db.put('battles', updatedBattle);
    const refreshedBattles = sortBattlesCanonical(currentBattles.map(b => b.id === battleId ? updatedBattle : b));
    setBattles(refreshedBattles);

    // Write buffs once at the end
    if (buffsChanged) {
      await db.put('buffs', currentBuffs, 'main');
      setBuffs(currentBuffs);
    }

    return { ticket: ticketType, wildcardsAwarded: wc, championReward, unilockerWildcard, livesRecovered, revoked: null };
  }, [db, applyGlobalLives, inventory]);

  // Apply prize: recover lives
  const recoverLives = useCallback(async (amount: number, regionId?: string): Promise<number> => {
    if (!db) return 0;
    let remaining = amount;

    if (regionId) {
      const region = await db.get('regions', regionId);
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
      const currentGS = await db.get('globalState', 'main');
      const currentLives = currentGS?.totalLives ?? INITIAL_GLOBAL_LIVES;
      return await applyGlobalLives(currentLives + remaining, { isMegalockerLost: false });
    }
    return 0;
  }, [db, applyGlobalLives]);

  // Get battles for a region
  const getBattlesForRegion = useCallback((regionId: string) => {
    return sortBattlesCanonical(battles.filter(b => b.regionId === regionId));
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
  const setGameMode = useCallback(async (mode: 'megalocker' | 'unilocker', regionId: string | null, difficulty: 'normal' | 'marco' = 'marco', lockVariant: 'nuzlocke' | 'randomlocke' = 'randomlocke', alolaVariant?: 'normal' | 'expanded') => {
    if (!db) return;
    const currentGlobalState = await db.get('globalState', 'main');
    const newGlobalState: GlobalState = {
      ...(currentGlobalState ?? { totalLives: INITIAL_GLOBAL_LIVES, isMegalockerLost: false, gameMode: null, selectedRegionId: null, difficulty: 'marco', lockVariant: 'randomlocke', alolaVariant: 'normal' }),
      gameMode: mode,
      selectedRegionId: regionId,
      difficulty,
      lockVariant,
      ...(alolaVariant ? { alolaVariant } : {}),
    };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);

    // For Unilocker, set the selected region to 25 lives
    if (mode === 'unilocker' && regionId) {
      const region = await db.get('regions', regionId);
      if (region) {
        const updatedRegion = { ...region, startingLives: UNILOCKER_REGION_LIVES, remainingLives: UNILOCKER_REGION_LIVES };
        await db.put('regions', updatedRegion);
        setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));
      }
      // Init starter queue based on selected region
      await inventory.refreshStarterQueue(regionId);
    }

    // For Megalocker, init starter queue for first region (kanto)
    if (mode === 'megalocker') {
      await inventory.refreshStarterQueue('kanto');
    }
  }, [db, inventory]);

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
      setBattles(sortBattlesCanonical(data.battles || []));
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

  // Toggle Combat Feature
  const toggleCombat = useCallback(async (enabled: boolean) => {
    if (!db) return;
    const currentGlobalState = await db.get('globalState', 'main');
    const newGlobalState: GlobalState = {
      ...(currentGlobalState ?? { totalLives: INITIAL_GLOBAL_LIVES, isMegalockerLost: false, gameMode: null, selectedRegionId: null, difficulty: 'marco', lockVariant: 'randomlocke' }),
      enableCombat: enabled,
    };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);
  }, [db]);

  // Randomizer Log Management (Desacoplado de GlobalState)
  const loadRandomizerLog = useCallback(async (data: RandomizerData) => {
    if (!db) return;
    await db.put('randomizerData', data, 'main');
    setRandomizerData(data);
  }, [db]);

  const toggleRandomizerActive = useCallback(async (active: boolean) => {
    if (!db) return;
    const current = await db.get('randomizerData', 'main');
    if (!current) return;
    const updated: RandomizerData = {
      ...current,
      active,
    };
    await db.put('randomizerData', updated, 'main');
    setRandomizerData(updated);
  }, [db]);

  const clearRandomizerLog = useCallback(async () => {
    if (!db) return;
    await db.delete('randomizerData', 'main');
    setRandomizerData(null);
  }, [db]);

  // Set Alola ROM variant (Normal Gen 7 vs USUM Expansion Gen 8-9)
  const setAlolaVariant = useCallback(async (alolaVariant: 'normal' | 'expanded') => {
    if (!db) return;
    const currentGlobalState = await db.get('globalState', 'main');
    const newGlobalState: GlobalState = {
      ...(currentGlobalState ?? { totalLives: INITIAL_GLOBAL_LIVES, isMegalockerLost: false, gameMode: null, selectedRegionId: null, difficulty: 'marco', lockVariant: 'randomlocke' }),
      alolaVariant,
    };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);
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
    randomizerData,
    isLoading,
    loseLife,
    toggleBattleComplete,
    getBattlesForRegion,
    getRegion,
    resetAll,
    ...inventory,
    recoverLives,
    setGameMode,
    setAlolaVariant,
    graveyard,
    ...graveyardActions,
    exportData,
    importData,
    toggleCombat,
    loadRandomizerLog,
    toggleRandomizerActive,
    clearRandomizerLog,
  };
}
