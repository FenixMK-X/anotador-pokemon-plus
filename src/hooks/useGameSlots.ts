// Local-only multi-slot game saves stored entirely in IndexedDB.
// Each slot stores a full snapshot of the main game DB stores.
// Exactly one slot is "active" — it mirrors the live main game DB.
import { useCallback, useEffect, useState } from 'react';
import { openDB, IDBPDatabase } from 'idb';
import { toast } from 'sonner';
import { INITIAL_BATTLES, INITIAL_REGIONS } from '@/data/initialData';
import { INITIAL_BUFFS, INITIAL_GLOBAL_LIVES } from '@/types/megalocker';

const MAIN_DB = 'megalocker-db';
const MAIN_DB_VERSION = 4;

const SLOTS_DB = 'megalocker-slots-db';
const SLOTS_DB_VERSION = 1;

export interface GameSlot {
  id: string;
  slot_name: string;
  is_active: boolean;
  slot_order: number;
  updated_at: string;
  global_state: any;
  regions: any[];
  battles: any[];
  tickets: any;
  buffs: any;
  starter_queue: string[];
}

async function openSlots(): Promise<IDBPDatabase<any>> {
  return openDB(SLOTS_DB, SLOTS_DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('slots')) {
        db.createObjectStore('slots', { keyPath: 'id' });
      }
    },
  });
}

async function readMain() {
  const db = await openDB(MAIN_DB, MAIN_DB_VERSION);
  const [global_state, regions, battles, tickets, buffs, starter_queue] = await Promise.all([
    db.get('globalState', 'main'),
    db.getAll('regions'),
    db.getAll('battles'),
    db.get('tickets', 'main'),
    db.get('buffs', 'main'),
    db.get('starterQueue', 'main'),
  ]);
  return {
    global_state: global_state ?? {},
    regions: regions ?? [],
    battles: battles ?? [],
    tickets: tickets ?? {},
    buffs: buffs ?? {},
    starter_queue: (starter_queue as string[]) ?? [],
  };
}

async function writeMain(snap: Pick<GameSlot, 'global_state' | 'regions' | 'battles' | 'tickets' | 'buffs' | 'starter_queue'>) {
  const db = await openDB(MAIN_DB, MAIN_DB_VERSION);
  const tx = db.transaction(['globalState', 'regions', 'battles', 'tickets', 'buffs', 'starterQueue'], 'readwrite');
  await tx.objectStore('globalState').put(snap.global_state, 'main');
  const regionStore = tx.objectStore('regions');
  await regionStore.clear();
  for (const r of snap.regions) await regionStore.put(r);
  const battleStore = tx.objectStore('battles');
  await battleStore.clear();
  for (const b of snap.battles) await battleStore.put(b);
  await tx.objectStore('tickets').put(snap.tickets, 'main');
  await tx.objectStore('buffs').put(snap.buffs, 'main');
  await tx.objectStore('starterQueue').put(snap.starter_queue, 'main');
  await tx.done;
}

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function buildEmptySlotState() {
  return {
    global_state: { totalLives: INITIAL_GLOBAL_LIVES, isMegalockerLost: false, gameMode: null, selectedRegionId: null, difficulty: 'marco', lockVariant: 'randomlocke' },
    regions: INITIAL_REGIONS.map(region => ({ ...region })),
    battles: INITIAL_BATTLES.map(battle => ({ ...battle })),
    tickets: { normal: 0, premium: 0, god: 0 },
    buffs: { ...INITIAL_BUFFS },
    starter_queue: [] as string[],
  };
}

export function useGameSlots() {
  const [slots, setSlots] = useState<GameSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const db = await openSlots();
      const all = (await db.getAll('slots')) as GameSlot[];
      all.sort((a, b) => a.slot_order - b.slot_order);
      setSlots(all);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const pushLocalIntoSlot = useCallback(async (slotId: string) => {
    const db = await openSlots();
    const slot = (await db.get('slots', slotId)) as GameSlot | undefined;
    if (!slot) return false;
    const local = await readMain();
    const updated: GameSlot = {
      ...slot,
      ...local,
      updated_at: new Date().toISOString(),
    };
    await db.put('slots', updated);
    return true;
  }, []);

  const createSlot = useCallback(async (name: string, activate = false) => {
    setBusy(true);
    try {
      const db = await openSlots();
      const all = (await db.getAll('slots')) as GameSlot[];
      const nextOrder = all.length === 0 ? 0 : Math.max(...all.map(s => s.slot_order)) + 1;
      const slot: GameSlot = {
        id: uid(),
        slot_name: name || `Partida ${nextOrder + 1}`,
        slot_order: nextOrder,
        is_active: false,
        updated_at: new Date().toISOString(),
        ...buildEmptySlotState(),
      };
      await db.put('slots', slot);
      await refresh();
      if (activate) await activateSlot(slot.id);
      return slot.id;
    } finally { setBusy(false); }
  }, [refresh]);

  const createFreshActiveSlot = useCallback(async (name?: string) => {
    setBusy(true);
    try {
      const db = await openSlots();
      const all = (await db.getAll('slots')) as GameSlot[];
      const nextOrder = all.length === 0 ? 0 : Math.max(...all.map(s => s.slot_order)) + 1;
      // Deactivate any existing active slot (after saving its state into itself)
      const currentActive = all.find(s => s.is_active);
      if (currentActive) {
        await pushLocalIntoSlot(currentActive.id);
        await db.put('slots', { ...currentActive, is_active: false });
      }
      const slot: GameSlot = {
        id: uid(),
        slot_name: name || `Partida ${nextOrder + 1}`,
        slot_order: nextOrder,
        is_active: true,
        updated_at: new Date().toISOString(),
        ...buildEmptySlotState(),
      };
      await db.put('slots', slot);
      // Reset live main DB to empty state
      await writeMain({
        global_state: slot.global_state,
        regions: slot.regions,
        battles: slot.battles,
        tickets: slot.tickets,
        buffs: slot.buffs,
        starter_queue: slot.starter_queue,
      });
      await refresh();
      return slot.id;
    } finally { setBusy(false); }
  }, [pushLocalIntoSlot, refresh]);

  const renameSlot = useCallback(async (slotId: string, name: string) => {
    const db = await openSlots();
    const slot = (await db.get('slots', slotId)) as GameSlot | undefined;
    if (!slot) return;
    await db.put('slots', { ...slot, slot_name: name });
    await refresh();
  }, [refresh]);

  const deleteSlot = useCallback(async (slotId: string) => {
    setBusy(true);
    try {
      const db = await openSlots();
      await db.delete('slots', slotId);
      await refresh();
      toast.success('Partida eliminada');
    } finally { setBusy(false); }
  }, [refresh]);

  const activateSlot = useCallback(async (slotId: string, opts?: { skipPushCurrent?: boolean }) => {
    setBusy(true);
    try {
      const db = await openSlots();
      const all = (await db.getAll('slots')) as GameSlot[];
      const current = all.find(s => s.is_active);
      // Save live device state into the currently active slot
      if (!opts?.skipPushCurrent && current && current.id !== slotId) {
        await pushLocalIntoSlot(current.id);
      }
      // Deactivate previous, activate new
      if (current && current.id !== slotId) {
        await db.put('slots', { ...current, is_active: false });
      }
      const target = (await db.get('slots', slotId)) as GameSlot | undefined;
      if (!target) { toast.error('No se encontró la partida'); return; }
      await db.put('slots', { ...target, is_active: true, updated_at: new Date().toISOString() });
      await writeMain({
        global_state: target.global_state,
        regions: target.regions as any[],
        battles: target.battles as any[],
        tickets: target.tickets,
        buffs: target.buffs,
        starter_queue: (target.starter_queue as string[]) ?? [],
      });
      await refresh();
      toast.success('Cambiando partida...');
      setTimeout(() => window.location.assign('/'), 250);
    } finally { setBusy(false); }
  }, [pushLocalIntoSlot, refresh]);

  // Save the live state into the active slot (manual save button).
  const saveActive = useCallback(async () => {
    const active = slots.find(s => s.is_active);
    if (!active) {
      toast.error('No hay partida activa');
      return;
    }
    await pushLocalIntoSlot(active.id);
    await refresh();
    toast.success('Partida guardada');
  }, [slots, pushLocalIntoSlot, refresh]);

  const activeSlot = slots.find(s => s.is_active) ?? null;

  return { slots, activeSlot, loading, busy, refresh, createSlot, createFreshActiveSlot, renameSlot, deleteSlot, activateSlot, saveActive };
}
