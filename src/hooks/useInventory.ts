import { useCallback, Dispatch, SetStateAction } from 'react';
import { IDBPDatabase } from 'idb';
import type { MegalockerDB } from './megalockerDb';
import { INITIAL_TICKETS } from './megalockerDb';
import { Tickets, TicketType, ActiveBuffs, WildcardResult, INITIAL_BUFFS } from '@/types/megalocker';
import { getStarterIdsForRegion } from '@/data/starters';

interface UseInventoryParams {
  db: IDBPDatabase<MegalockerDB> | null;
  setTickets: Dispatch<SetStateAction<Tickets>>;
  setBuffs: Dispatch<SetStateAction<ActiveBuffs>>;
  setStarterQueue: Dispatch<SetStateAction<string[]>>;
}

export function useInventory({ db, setTickets, setBuffs, setStarterQueue }: UseInventoryParams) {

  // Refresh starter queue for a region
  const refreshStarterQueue = useCallback(async (regionId: string) => {
    if (!db) return;
    const ids = getStarterIdsForRegion(regionId);
    await db.put('starterQueue', ids, 'main');
    setStarterQueue(ids);
  }, [db, setStarterQueue]);

  // Remove a starter from the queue
  const removeStarterFromQueue = useCallback(async (starterId: string): Promise<void> => {
    if (!db) return;
    const currentQueue = await db.get('starterQueue', 'main') ?? [];
    const newQueue = currentQueue.filter(id => id !== starterId);
    await db.put('starterQueue', newQueue, 'main');
    setStarterQueue(newQueue);
  }, [db, setStarterQueue]);

  // Pick a random starter from the queue, remove it, return it
  const pickRandomStarter = useCallback(async (): Promise<string | null> => {
    if (!db) return null;
    const currentQueue = await db.get('starterQueue', 'main') ?? [];
    if (currentQueue.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * currentQueue.length);
    const starterId = currentQueue[randomIndex];
    await removeStarterFromQueue(starterId);
    return starterId;
  }, [db, removeStarterFromQueue]);

  // Use a wildcard: random effect (revive, extra capture, or starter)
  const useWildcard = useCallback(async (): Promise<WildcardResult | null> => {
    if (!db) return null;
    const currentBuffs = await db.get('buffs', 'main') ?? INITIAL_BUFFS;
    if (currentBuffs.wildcards <= 0) return null;

    // Decrement wildcard
    const newBuffs = { ...currentBuffs, wildcards: currentBuffs.wildcards - 1 };

    // Determine available effects
    const effects: Array<'revive' | 'extra_capture' | 'random_egg' | 'shiny_charm'> = ['revive', 'extra_capture', 'random_egg', 'shiny_charm'];

    const chosenEffect = effects[Math.floor(Math.random() * effects.length)];

    if (chosenEffect === 'revive') {
      newBuffs.revives = newBuffs.revives + 1;
    } else if (chosenEffect === 'extra_capture') {
      newBuffs.extraCaptures = newBuffs.extraCaptures + 1;
    } else if (chosenEffect === 'random_egg') {
      newBuffs.randomEggs = newBuffs.randomEggs + 1;
    } else {
      newBuffs.shinyCharms = newBuffs.shinyCharms + 1;
    }

    await db.put('buffs', newBuffs, 'main');
    setBuffs(newBuffs);
    return { effect: chosenEffect };
  }, [db, setBuffs]);

  // Use a ticket
  const useTicket = useCallback(async (ticketType: TicketType): Promise<boolean> => {
    if (!db) return false;
    const currentTickets = await db.get('tickets', 'main') ?? INITIAL_TICKETS;
    if (currentTickets[ticketType] <= 0) return false;
    const newTickets = { ...currentTickets, [ticketType]: currentTickets[ticketType] - 1 };
    await db.put('tickets', newTickets, 'main');
    setTickets(newTickets);
    return true;
  }, [db, setTickets]);

  // Add a buff from a prize
  const addBuff = useCallback(async (buffKey: keyof ActiveBuffs, amount: number) => {
    if (!db) return;
    const currentBuffs = await db.get('buffs', 'main') ?? INITIAL_BUFFS;
    const newBuffs = { ...currentBuffs, [buffKey]: currentBuffs[buffKey] + amount };
    await db.put('buffs', newBuffs, 'main');
    setBuffs(newBuffs);
  }, [db, setBuffs]);

  // Use (decrement) a buff manually
  const useBuff = useCallback(async (buffKey: keyof ActiveBuffs): Promise<boolean> => {
    if (!db) return false;
    const currentBuffs = await db.get('buffs', 'main') ?? INITIAL_BUFFS;
    if (currentBuffs[buffKey] <= 0) return false;
    const newBuffs = { ...currentBuffs, [buffKey]: currentBuffs[buffKey] - 1 };
    await db.put('buffs', newBuffs, 'main');
    setBuffs(newBuffs);
    return true;
  }, [db, setBuffs]);

  return {
    useTicket, addBuff, useBuff, useWildcard,
    refreshStarterQueue, removeStarterFromQueue, pickRandomStarter,
  };
}
