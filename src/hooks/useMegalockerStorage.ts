import { useState, useEffect, useCallback } from 'react';
import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { 
  GlobalState, 
  Region, 
  Battle, 
  MegalockerData, 
  INITIAL_GLOBAL_LIVES, 
  INITIAL_REGION_LIVES 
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
}

const DB_NAME = 'megalocker-db';
const DB_VERSION = 1;

async function initDB(): Promise<IDBPDatabase<MegalockerDB>> {
  return openDB<MegalockerDB>(DB_NAME, DB_VERSION, {
    upgrade(db) {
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
    },
  });
}

export function useMegalockerStorage() {
  const [db, setDb] = useState<IDBPDatabase<MegalockerDB> | null>(null);
  const [globalState, setGlobalState] = useState<GlobalState>({
    totalLives: INITIAL_GLOBAL_LIVES,
    isMegalockerLost: false,
  });
  const [regions, setRegions] = useState<Region[]>([]);
  const [battles, setBattles] = useState<Battle[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize database
  useEffect(() => {
    initDB().then(async (database) => {
      setDb(database);
      
      // Check if data exists, if not initialize
      const existingGlobalState = await database.get('globalState', 'main');
      
      if (!existingGlobalState) {
        // First time setup - initialize with default data
        await database.put('globalState', {
          totalLives: INITIAL_GLOBAL_LIVES,
          isMegalockerLost: false,
        }, 'main');
        
        for (const region of INITIAL_REGIONS) {
          await database.put('regions', region);
        }
        
        for (const battle of INITIAL_BATTLES) {
          await database.put('battles', battle);
        }
      }
      
      // Load all data
      const loadedGlobalState = await database.get('globalState', 'main');
      const loadedRegions = await database.getAllFromIndex('regions', 'by-order');
      const loadedBattles = await database.getAll('battles');
      
      if (loadedGlobalState) setGlobalState(loadedGlobalState);
      setRegions(loadedRegions);
      setBattles(loadedBattles);
      setIsLoading(false);
    });
  }, []);

  // Lose a life (handles region vs global logic)
  const loseLife = useCallback(async (regionId: string) => {
    if (!db || globalState.isMegalockerLost) return;

    const region = regions.find(r => r.id === regionId);
    if (!region) return;

    if (region.remainingLives > 0) {
      // Deduct from region
      const updatedRegion = { ...region, remainingLives: region.remainingLives - 1 };
      await db.put('regions', updatedRegion);
      setRegions(prev => prev.map(r => r.id === regionId ? updatedRegion : r));
    } else if (globalState.totalLives > 0) {
      // Deduct from global
      const newTotalLives = globalState.totalLives - 1;
      const isMegalockerLost = newTotalLives <= 0;
      const newGlobalState = { totalLives: newTotalLives, isMegalockerLost };
      await db.put('globalState', newGlobalState, 'main');
      setGlobalState(newGlobalState);
    }
  }, [db, regions, globalState]);

  // Toggle battle completion
  const toggleBattleComplete = useCallback(async (battleId: string) => {
    if (!db) return;

    const battle = battles.find(b => b.id === battleId);
    if (!battle) return;

    const updatedBattle = { ...battle, completed: !battle.completed };
    await db.put('battles', updatedBattle);
    
    const newBattles = battles.map(b => b.id === battleId ? updatedBattle : b);
    setBattles(newBattles);

    // Check if region is now complete and transfer remaining lives to global
    if (updatedBattle.completed) {
      const regionBattles = newBattles.filter(b => b.regionId === battle.regionId);
      const allCompleted = regionBattles.every(b => b.completed);
      
      if (allCompleted) {
        const region = regions.find(r => r.id === battle.regionId);
        if (region && region.remainingLives > 0) {
          // Transfer remaining region lives to global
          const newGlobalState = {
            ...globalState,
            totalLives: globalState.totalLives + region.remainingLives,
          };
          await db.put('globalState', newGlobalState, 'main');
          setGlobalState(newGlobalState);

          // Set region lives to 0 (transferred)
          const updatedRegion = { ...region, remainingLives: 0 };
          await db.put('regions', updatedRegion);
          setRegions(prev => prev.map(r => r.id === region.id ? updatedRegion : r));
        }
      }
    }
  }, [db, battles, regions, globalState]);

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

    // Reset global state
    const newGlobalState = { totalLives: INITIAL_GLOBAL_LIVES, isMegalockerLost: false };
    await db.put('globalState', newGlobalState, 'main');
    setGlobalState(newGlobalState);

    // Reset regions
    for (const region of INITIAL_REGIONS) {
      await db.put('regions', region);
    }
    setRegions(INITIAL_REGIONS);

    // Reset battles
    for (const battle of INITIAL_BATTLES) {
      await db.put('battles', battle);
    }
    setBattles(INITIAL_BATTLES);
  }, [db]);

  return {
    globalState,
    regions,
    battles,
    isLoading,
    loseLife,
    toggleBattleComplete,
    getBattlesForRegion,
    getRegion,
    resetAll,
  };
}
