// Multi-slot game saves: a logged-in user can have many parallel runs.
// Exactly one slot is "active" at a time — that's the one synced with the device.
// Switching slots: push current local state into the currently-active slot,
// then mark target slot as active and pull its state down to the device.
import { useCallback, useEffect, useState } from 'react';
import { openDB } from 'idb';
import { supabase } from '@/integrations/supabase/client';
import { resumeCloudPush } from './useCloudSync';
import { useAuth } from './useAuth';
import { toast } from 'sonner';
import { INITIAL_BATTLES, INITIAL_REGIONS } from '@/data/initialData';
import { INITIAL_BUFFS, INITIAL_GLOBAL_LIVES } from '@/types/megalocker';

const DB_NAME = 'megalocker-db';
const DB_VERSION = 4;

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

async function readLocal() {
  const db = await openDB(DB_NAME, DB_VERSION);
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

async function writeLocal(snap: Pick<GameSlot, 'global_state' | 'regions' | 'battles' | 'tickets' | 'buffs' | 'starter_queue'>) {
  const db = await openDB(DB_NAME, DB_VERSION);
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

function buildEmptySlotState() {
  return {
    global_state: { totalLives: INITIAL_GLOBAL_LIVES, isMegalockerLost: false, gameMode: null, selectedRegionId: null, difficulty: 'marco', lockVariant: 'randomlocke' },
    regions: INITIAL_REGIONS.map(region => ({ ...region })),
    battles: INITIAL_BATTLES.map(battle => ({ ...battle })),
    tickets: { normal: 0, premium: 0, god: 0 },
    buffs: { ...INITIAL_BUFFS },
    starter_queue: [],
  };
}

export function useGameSlots() {
  const { user } = useAuth();
  const [slots, setSlots] = useState<GameSlot[]>([]);
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) { setSlots([]); return; }
    setLoading(true);
    const { data, error } = await supabase
      .from('game_snapshots')
      .select('*')
      .eq('user_id', user.id)
      .order('slot_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (!error && data) setSlots(data as unknown as GameSlot[]);
    setLoading(false);
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  // Save current local state into a target slot row (or the active slot row).
  const pushLocalIntoSlot = useCallback(async (slotId: string) => {
    if (!user) return false;
    const local = await readLocal();
    const { error } = await supabase
      .from('game_snapshots')
      .update({
        global_state: local.global_state,
        regions: local.regions,
        battles: local.battles,
        tickets: local.tickets,
        buffs: local.buffs,
        starter_queue: local.starter_queue,
        updated_at: new Date().toISOString(),
      })
      .eq('id', slotId)
      .eq('user_id', user.id);
    return !error;
  }, [user]);

  // Create a new EMPTY slot. Optionally activate it immediately.
  const createSlot = useCallback(async (name: string, activate = false) => {
    if (!user) return null;
    setBusy(true);
    try {
      // Compute next slot_order from DB to avoid stale-state collisions.
      const { data: existing } = await supabase
        .from('game_snapshots')
        .select('slot_order')
        .eq('user_id', user.id)
        .order('slot_order', { ascending: false })
        .limit(1);
      const nextOrder = (existing && existing[0]?.slot_order != null) ? (existing[0].slot_order + 1) : 0;
      // Empty slot has a fresh "no game mode selected" state so user lands on /select-mode after activating.
      const empty = buildEmptySlotState();
      const { data, error } = await supabase
        .from('game_snapshots')
        .insert({
          user_id: user.id,
          slot_name: name || `Partida ${nextOrder + 1}`,
          slot_order: nextOrder,
          is_active: false,
          ...empty,
        })
        .select()
        .single();
      if (error || !data) {
        console.error('[createSlot] insert failed:', error);
        toast.error(error?.message ? `No se pudo crear: ${error.message}` : 'No se pudo crear la partida');
        return null;
      }
      await refresh();
      if (activate) await activateSlot(data.id);
      return data.id;
    } finally { setBusy(false); }
  }, [user, refresh]);

  // Create a new active EMPTY slot for a brand-new run from "Iniciar".
  // This prevents the new run from overwriting the previously active slot.
  const createFreshActiveSlot = useCallback(async (name?: string) => {
    if (!user) return null;
    setBusy(true);
    try {
      const { data: existing } = await supabase
        .from('game_snapshots')
        .select('slot_order')
        .eq('user_id', user.id)
        .order('slot_order', { ascending: false })
        .limit(1);
      const nextOrder = (existing && existing[0]?.slot_order != null) ? (existing[0].slot_order + 1) : 0;

      // Deactivate first so the partial unique index never blocks the new active slot.
      const { error: deactivateError } = await supabase
        .from('game_snapshots')
        .update({ is_active: false })
        .eq('user_id', user.id)
        .eq('is_active', true);
      if (deactivateError) {
        toast.error('No se pudo preparar una nueva partida');
        return null;
      }

      const { data, error } = await supabase
        .from('game_snapshots')
        .insert({
          user_id: user.id,
          slot_name: name || `Partida ${nextOrder + 1}`,
          slot_order: nextOrder,
          is_active: true,
          ...buildEmptySlotState(),
        })
        .select()
        .single();
      if (error || !data) {
        toast.error(error?.message ? `No se pudo crear: ${error.message}` : 'No se pudo crear la partida');
        return null;
      }
      resumeCloudPush();
      await refresh();
      return data.id;
    } finally { setBusy(false); }
  }, [user, refresh]);

  const renameSlot = useCallback(async (slotId: string, name: string) => {
    if (!user) return;
    const { error } = await supabase
      .from('game_snapshots')
      .update({ slot_name: name })
      .eq('id', slotId)
      .eq('user_id', user.id);
    if (error) { toast.error('No se pudo renombrar'); return; }
    await refresh();
  }, [user, refresh]);

  const deleteSlot = useCallback(async (slotId: string) => {
    if (!user) return;
    const target = slots.find(s => s.id === slotId);
    if (!target) return;
    if (slots.length <= 1) { toast.error('Debes tener al menos una partida'); return; }
    setBusy(true);
    try {
      // If we're deleting the active one, we must activate another first
      // (otherwise the device is left without an active slot).
      if (target.is_active) {
        const fallback = slots.find(s => s.id !== slotId);
        if (fallback) await activateSlot(fallback.id, { skipPushCurrent: true });
      }
      const { error } = await supabase
        .from('game_snapshots')
        .delete()
        .eq('id', slotId)
        .eq('user_id', user.id);
      if (error) { toast.error('No se pudo eliminar'); return; }
      await refresh();
    } finally { setBusy(false); }
  }, [user, slots, refresh]);

  // Switch active slot. The device will be reloaded with the new slot's state.
  const activateSlot = useCallback(async (slotId: string, opts?: { skipPushCurrent?: boolean }) => {
    if (!user) return;
    setBusy(true);
    try {
      const current = slots.find(s => s.is_active);
      // 1) Save what's on the device into the currently active slot, so we don't lose it.
      if (!opts?.skipPushCurrent && current && current.id !== slotId) {
        await pushLocalIntoSlot(current.id);
      }
      // 2) Mark target slot as active. Deactivate current first to avoid unique-index conflicts.
      if (current && current.id !== slotId) {
        const { error: deactivateError } = await supabase
          .from('game_snapshots')
          .update({ is_active: false })
          .eq('user_id', user.id)
          .eq('is_active', true);
        if (deactivateError) { toast.error('No se pudo activar la partida'); return; }
      }
      const { error: updErr } = await supabase
        .from('game_snapshots')
        .update({ is_active: true, updated_at: new Date().toISOString() })
        .eq('id', slotId)
        .eq('user_id', user.id);
      if (updErr) { toast.error('No se pudo activar la partida'); return; }
      // 3) Pull target slot's data and write it onto the device.
      const { data: target, error: getErr } = await supabase
        .from('game_snapshots')
        .select('*')
        .eq('id', slotId)
        .single();
      if (getErr || !target) { toast.error('No se pudieron cargar los datos'); return; }
      await writeLocal({
        global_state: target.global_state,
        regions: (target.regions as any[]) ?? [],
        battles: (target.battles as any[]) ?? [],
        tickets: target.tickets,
        buffs: target.buffs,
        starter_queue: (target.starter_queue as string[]) ?? [],
      });
      // Resume cloud auto-push (in case we were paused after "exit to home").
      resumeCloudPush();
      // Hot-swapping IndexedDB while the app is running would leave the React
      // tree out of sync. Easiest correct fix: reload — the app boots into the
      // new slot's state. This only happens on explicit user action.
      await refresh();
      toast.success('Cambiando partida...');
      setTimeout(() => window.location.assign('/'), 250);
    } finally { setBusy(false); }
  }, [user, slots, pushLocalIntoSlot, refresh]);

  const activeSlot = slots.find(s => s.is_active) ?? null;

  return { slots, activeSlot, loading, busy, refresh, createSlot, createFreshActiveSlot, renameSlot, deleteSlot, activateSlot };
}
