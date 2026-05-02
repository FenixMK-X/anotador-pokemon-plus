// Cloud sync of full game state (offline-first).
import { useEffect, useRef } from 'react';
import { openDB } from 'idb';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { toast } from 'sonner';

const DB_NAME = 'megalocker-db';
const DB_VERSION = 4;

const PENDING_PUSH_KEY = 'megalocker-cloud-pending-push';
const LAST_PULL_KEY = 'megalocker-cloud-last-pull';
const LAST_PUSH_HASH_KEY = 'megalocker-cloud-last-push-hash';
const SUPPRESS_PULL_KEY = 'megalocker-cloud-suppress-pull';
const SUPPRESS_PUSH_KEY = 'megalocker-cloud-suppress-push';

interface FullSnapshot {
  global_state: any;
  regions: any[];
  battles: any[];
  tickets: any;
  buffs: any;
  starter_queue: string[];
  updated_at: string;
}

function createSnapshotFingerprint(snapshot: Omit<FullSnapshot, 'updated_at'> | FullSnapshot | null): string | null {
  if (!snapshot) return null;
  return JSON.stringify({
    global_state: snapshot.global_state,
    regions: snapshot.regions,
    battles: snapshot.battles,
    tickets: snapshot.tickets,
    buffs: snapshot.buffs,
    starter_queue: snapshot.starter_queue,
  });
}

async function readLocalSnapshot(): Promise<FullSnapshot | null> {
  try {
    const db = await openDB(DB_NAME, DB_VERSION);
    const [global_state, regions, battles, tickets, buffs, starter_queue] = await Promise.all([
      db.get('globalState', 'main'),
      db.getAll('regions'),
      db.getAll('battles'),
      db.get('tickets', 'main'),
      db.get('buffs', 'main'),
      db.get('starterQueue', 'main'),
    ]);
    if (!global_state) return null;
    return {
      global_state,
      regions: [...(regions ?? [])].sort((a, b) => String(a.id).localeCompare(String(b.id))),
      battles: [...(battles ?? [])].sort((a, b) => String(a.id).localeCompare(String(b.id))),
      tickets: tickets ?? {},
      buffs: buffs ?? {},
      starter_queue: (starter_queue as string[]) ?? [],
      updated_at: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

async function writeLocalSnapshot(snap: FullSnapshot) {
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

async function pushSnapshot(userId: string): Promise<boolean> {
  // Paused: user exited to home. Don't overwrite the cloud slot with the
  // local "no game mode" placeholder until they explicitly continue/activate.
  if (localStorage.getItem(SUPPRESS_PUSH_KEY) === '1') return false;
  const local = await readLocalSnapshot();
  if (!local) return false;
  const fingerprint = createSnapshotFingerprint(local);

  // Find the user's currently active slot. Multi-slot model: there is exactly
  // one active row per user, OR none if the user has just signed up.
  const { data: activeRow } = await supabase
    .from('game_snapshots')
    .select('id')
    .eq('user_id', userId)
    .eq('is_active', true)
    .maybeSingle();

  const payload = {
    global_state: local.global_state,
    regions: local.regions,
    battles: local.battles,
    tickets: local.tickets,
    buffs: local.buffs,
    starter_queue: local.starter_queue,
    device_label: navigator.userAgent.slice(0, 60),
    updated_at: new Date().toISOString(),
  };

  let error;
  if (activeRow) {
    ({ error } = await supabase
      .from('game_snapshots')
      .update(payload)
      .eq('id', activeRow.id)
      .eq('user_id', userId));
  } else {
    // First-ever snapshot for this user → create the initial slot as active.
    ({ error } = await supabase
      .from('game_snapshots')
      .insert({
        user_id: userId,
        slot_name: 'Partida 1',
        slot_order: 0,
        is_active: true,
        ...payload,
      }));
  }

  if (error) {
    localStorage.setItem(PENDING_PUSH_KEY, '1');
    return false;
  }
  localStorage.removeItem(PENDING_PUSH_KEY);
  localStorage.setItem(LAST_PULL_KEY, new Date().toISOString());
  if (fingerprint) localStorage.setItem(LAST_PUSH_HASH_KEY, fingerprint);
  return true;
}

async function pullAndMerge(userId: string): Promise<{ pulled: boolean; usedRemote: boolean; fingerprint: string | null }> {
  // Paused: user exited to home. Don't auto-restore the active slot until
  // they explicitly press "Continuar" in Mis partidas.
  if (localStorage.getItem(SUPPRESS_PUSH_KEY) === '1') {
    return { pulled: false, usedRemote: false, fingerprint: null };
  }

  // Suppress pull when we just did a hard reset locally
  if (localStorage.getItem(SUPPRESS_PULL_KEY) === '1') {
    localStorage.removeItem(SUPPRESS_PULL_KEY);
    return { pulled: false, usedRemote: false, fingerprint: null };
  }

  // Only pull the ACTIVE slot (multi-slot model). If none exists yet,
  // there's nothing to restore.
  const { data, error } = await supabase
    .from('game_snapshots')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .maybeSingle();

  if (error || !data) return { pulled: false, usedRemote: false, fingerprint: null };

  const local = await readLocalSnapshot();
  const remoteFingerprint = createSnapshotFingerprint({
    global_state: data.global_state,
    regions: (data.regions as any[]) ?? [],
    battles: (data.battles as any[]) ?? [],
    tickets: data.tickets,
    buffs: data.buffs,
    starter_queue: (data.starter_queue as string[]) ?? [],
    updated_at: data.updated_at,
  });

  const localHasGame = local?.global_state?.gameMode != null;
  const remoteHasGame = (data.global_state as any)?.gameMode != null;

  if (!local || (!localHasGame && remoteHasGame)) {
    await writeLocalSnapshot({
      global_state: data.global_state,
      regions: data.regions as any[],
      battles: data.battles as any[],
      tickets: data.tickets,
      buffs: data.buffs,
      starter_queue: (data.starter_queue as string[]) ?? [],
      updated_at: data.updated_at,
    });
    localStorage.setItem(LAST_PULL_KEY, data.updated_at);
    if (remoteFingerprint) localStorage.setItem(LAST_PUSH_HASH_KEY, remoteFingerprint);
    localStorage.removeItem(PENDING_PUSH_KEY);
    return { pulled: true, usedRemote: true, fingerprint: remoteFingerprint };
  }

  localStorage.setItem(LAST_PULL_KEY, new Date().toISOString());
  return { pulled: true, usedRemote: false, fingerprint: remoteFingerprint };
}

export function useCloudSync() {
  const { user } = useAuth();
  const userIdRef = useRef<string | null>(null);
  const initialDoneRef = useRef(false);
  const syncingRef = useRef(false);

  useEffect(() => {
    userIdRef.current = user?.id ?? null;
    initialDoneRef.current = false;

    if (!user) return;

    let cancelled = false;
    (async () => {
      try {
        syncingRef.current = true;
        const { usedRemote } = await pullAndMerge(user.id);
        if (cancelled) return;
        if (usedRemote) {
          toast.info('Progreso restaurado desde la nube');
          window.dispatchEvent(new Event('megalocker:cloud-restored'));
          initialDoneRef.current = true;
          return;
        }
        await pushSnapshot(user.id);
        initialDoneRef.current = true;
      } catch {
        // ignore
      } finally {
        syncingRef.current = false;
      }
    })();

    return () => { cancelled = true; };
  }, [user?.id]);

  // Auto-push only when dirty flag is set
  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
      if (!navigator.onLine) return;
      if (localStorage.getItem(PENDING_PUSH_KEY) !== '1') return;
      pushSnapshot(user.id).catch(() => {});
    }, 30000);
    return () => clearInterval(interval);
  }, [user?.id]);

  // Flush on reconnect
  useEffect(() => {
    if (!user) return;
    const handler = () => {
      pushSnapshot(user.id)
        .then(ok => { if (ok) toast.success('Progreso sincronizado', { description: 'Conexión restaurada' }); })
        .catch(() => {});
    };
    window.addEventListener('online', handler);
    return () => window.removeEventListener('online', handler);
  }, [user?.id]);

  // Mark dirty whenever IndexedDB changes; debounce push by 5s
  useEffect(() => {
    if (!user) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const handler = () => {
      if (!initialDoneRef.current || syncingRef.current) return;
      localStorage.setItem(PENDING_PUSH_KEY, '1');
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        if (!navigator.onLine || syncingRef.current) return;
        readLocalSnapshot()
          .then((snapshot) => {
            const fingerprint = createSnapshotFingerprint(snapshot);
            const lastFingerprint = localStorage.getItem(LAST_PUSH_HASH_KEY);
            if (!fingerprint || fingerprint === lastFingerprint) {
              localStorage.removeItem(PENDING_PUSH_KEY);
              return;
            }
            syncingRef.current = true;
            pushSnapshot(user.id)
              .catch(() => {})
              .finally(() => { syncingRef.current = false; });
          })
          .catch(() => {});
      }, 5000);
    };
    window.addEventListener('megalocker:state-changed', handler);
    return () => {
      window.removeEventListener('megalocker:state-changed', handler);
      if (timer) clearTimeout(timer);
    };
  }, [user?.id]);
}

/** Manually trigger a push. Bypasses the suppress flag (used right before pausing). */
export async function pushCloudSync(userId: string) {
  // Temporarily lift suppress to allow this explicit save
  const wasSuppressed = localStorage.getItem(SUPPRESS_PUSH_KEY) === '1';
  if (wasSuppressed) localStorage.removeItem(SUPPRESS_PUSH_KEY);
  const ok = await pushSnapshot(userId);
  if (wasSuppressed) localStorage.setItem(SUPPRESS_PUSH_KEY, '1');
  return ok;
}

/** Pause auto-push so the local "no game mode" placeholder doesn't pollute the cloud slot. */
export function pauseCloudPush() {
  localStorage.setItem(SUPPRESS_PUSH_KEY, '1');
  localStorage.removeItem(PENDING_PUSH_KEY);
}

/** Resume auto-push (called when activating/continuing a slot). */
export function resumeCloudPush() {
  localStorage.removeItem(SUPPRESS_PUSH_KEY);
}

/** Reset cloud snapshot — used during full reset. We keep the active slot row
 *  but blank its contents, so the slot itself stays in the user's slot list. */
export async function clearCloudSnapshot(userId: string) {
  // Suppress next pull on this device too
  localStorage.setItem(SUPPRESS_PULL_KEY, '1');
  localStorage.removeItem(LAST_PUSH_HASH_KEY);
  localStorage.removeItem(PENDING_PUSH_KEY);
  await supabase
    .from('game_snapshots')
    .update({
      global_state: {},
      regions: [],
      battles: [],
      tickets: {},
      buffs: {},
      starter_queue: [],
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .eq('is_active', true);
}
