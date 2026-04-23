// Trophies with a per-trophy counter (`times_unlocked`) so getting the same one
// repeatedly increments a count instead of duplicating entries.
// - When NOT logged in: trophies do NOT count (returns false from `unlock`).
// - On login: pull remote → merge with local → push merged map.
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

const LOCAL_KEY = 'megalocker-trophies-local-v2';

type CountMap = Record<string, number>;

function loadLocal(): CountMap {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      // migrate legacy v1 (string[])
      return Object.fromEntries(parsed.map((id: string) => [id, 1]));
    }
    return parsed as CountMap;
  } catch {
    return {};
  }
}

function saveLocal(map: CountMap) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(map));
}

export function useTrophies() {
  const { user } = useAuth();
  const [counts, setCounts] = useState<CountMap>({});
  const [loading, setLoading] = useState(true);

  // Initial load + sync when auth changes
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      if (user) {
        const local = loadLocal();
        const { data } = await supabase
          .from('user_trophies')
          .select('trophy_id, times_unlocked')
          .eq('user_id', user.id);

        const remote: CountMap = {};
        for (const row of data ?? []) {
          remote[row.trophy_id] = (row as any).times_unlocked ?? 1;
        }

        // Merge: take max(local, remote) per trophy
        const merged: CountMap = { ...remote };
        for (const [id, c] of Object.entries(local)) {
          merged[id] = Math.max(merged[id] ?? 0, c);
        }

        // Push any trophies that need updating
        const toUpsert = Object.entries(merged)
          .filter(([id, c]) => c !== (remote[id] ?? 0))
          .map(([trophy_id, times_unlocked]) => ({
            user_id: user.id,
            trophy_id,
            times_unlocked,
          }));
        if (toUpsert.length > 0) {
          await supabase
            .from('user_trophies')
            .upsert(toUpsert as any, { onConflict: 'user_id,trophy_id' });
        }

        if (!cancelled) {
          setCounts(merged);
          saveLocal(merged);
        }
      } else {
        // Guest mode: do NOT persist or load trophies. Behaves like a fresh account.
        if (!cancelled) setCounts({});
      }
      if (!cancelled) setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [user]);

  // Unlock a trophy ONCE. Re-unlocking is a no-op so trophies never duplicate.
  const unlock = useCallback(async (trophyId: string): Promise<boolean> => {
    if (!user) return false; // trophies require auth
    if ((counts[trophyId] ?? 0) > 0) return false; // already owned → never increment
    const next: CountMap = { ...counts, [trophyId]: 1 };
    setCounts(next);
    saveLocal(next);
    await supabase
      .from('user_trophies')
      .upsert(
        { user_id: user.id, trophy_id: trophyId, times_unlocked: 1 },
        { onConflict: 'user_id,trophy_id' },
      )
      .then(() => {}, () => {});
    return true;
  }, [counts, user]);

  const isUnlocked = useCallback((trophyId: string) => (counts[trophyId] ?? 0) > 0, [counts]);
  const getCount = useCallback((trophyId: string) => counts[trophyId] ?? 0, [counts]);

  // Backwards-compatible: a Set of unlocked ids
  const unlocked = new Set(Object.entries(counts).filter(([, c]) => c > 0).map(([id]) => id));

  return { unlocked, counts, isUnlocked, getCount, unlock, loading };
}
