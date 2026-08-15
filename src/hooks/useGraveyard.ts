import { useCallback, Dispatch, SetStateAction } from 'react';
import { IDBPDatabase } from 'idb';
import type { MegalockerDB } from './megalockerDb';
import { FallenPokemon, RouletteStats, INITIAL_ROULETTE_STATS, PrizeHistoryEntry, PrizeResult } from '@/types/megalocker';

interface UseGraveyardParams {
  db: IDBPDatabase<MegalockerDB> | null;
  setGraveyard: Dispatch<SetStateAction<FallenPokemon[]>>;
  setRouletteStats: Dispatch<SetStateAction<RouletteStats>>;
  setPrizeHistory: Dispatch<SetStateAction<PrizeHistoryEntry[]>>;
}

export function useGraveyard({ db, setGraveyard, setRouletteStats, setPrizeHistory }: UseGraveyardParams) {

  // Record a prize won from roulette
  const recordPrize = useCallback(async (prize: PrizeResult) => {
    if (!db) return;
    
    // Update stats
    const currentStats = await db.get('rouletteStats', 'main') ?? INITIAL_ROULETTE_STATS;
    const isEpic = prize.tier === 'god' || prize.effectType === 'nuzlocke_miracle';
    const newStats: RouletteStats = {
      totalSpins: currentStats.totalSpins + 1,
      epicPrizesWon: currentStats.epicPrizesWon + (isEpic ? 1 : 0),
    };
    await db.put('rouletteStats', newStats, 'main');
    setRouletteStats(newStats);

    // Update history
    const currentHistory = await db.get('prizeHistory', 'main') ?? [];
    const newEntry: PrizeHistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      timestamp: Date.now(),
      prize
    };
    const newHistory = [newEntry, ...currentHistory].slice(0, 15); // Keep max 15
    await db.put('prizeHistory', newHistory, 'main');
    setPrizeHistory(newHistory);
  }, [db, setRouletteStats, setPrizeHistory]);

  // Add fallen pokemon to graveyard
  const addFallenPokemon = useCallback(async (pokemon: Omit<FallenPokemon, 'id' | 'timestamp'>) => {
    if (!db) return;
    const currentGraveyard = await db.get('graveyard', 'main') ?? [];
    const newEntry: FallenPokemon = {
      ...pokemon,
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      timestamp: Date.now()
    };
    const newGraveyard = [newEntry, ...currentGraveyard];
    await db.put('graveyard', newGraveyard, 'main');
    setGraveyard(newGraveyard);
  }, [db, setGraveyard]);

  // Remove a fallen pokemon
  const removeFallenPokemon = useCallback(async (id: string) => {
    if (!db) return;
    const currentGraveyard = await db.get('graveyard', 'main') ?? [];
    const newGraveyard = currentGraveyard.filter(p => p.id !== id);
    await db.put('graveyard', newGraveyard, 'main');
    setGraveyard(newGraveyard);
  }, [db, setGraveyard]);

  // Update a fallen pokemon
  const updateFallenPokemon = useCallback(async (id: string, updates: Partial<FallenPokemon>) => {
    if (!db) return;
    const currentGraveyard = await db.get('graveyard', 'main') ?? [];
    const newGraveyard = currentGraveyard.map(p => p.id === id ? { ...p, ...updates } : p);
    await db.put('graveyard', newGraveyard, 'main');
    setGraveyard(newGraveyard);
  }, [db, setGraveyard]);

  // Clear graveyard (Miracle)
  const clearGraveyard = useCallback(async (activeRegion?: string) => {
    if (!db) return;
    let newGraveyard: FallenPokemon[] = [];
    if (activeRegion) {
      const currentGraveyard = await db.get('graveyard', 'main') ?? [];
      newGraveyard = currentGraveyard.filter(p => p.region !== activeRegion);
    }
    await db.put('graveyard', newGraveyard, 'main');
    setGraveyard(newGraveyard);
  }, [db, setGraveyard]);

  return { addFallenPokemon, removeFallenPokemon, updateFallenPokemon, clearGraveyard, recordPrize };
}
