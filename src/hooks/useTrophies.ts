import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

const LOCAL_KEY = 'megalocker-trophies-local';

function loadLocal(): Set<string> {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function saveLocal(set: Set<string>) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify([...set]));
}

export function useTrophies() {
  const { user } = useAuth();
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  // Initial load + sync when auth changes
  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const local = loadLocal();
      if (user) {
        // Fetch remote
        const { data } = await supabase
          .from('user_trophies')
          .select('trophy_id')
          .eq('user_id', user.id);
        const remote = new Set((data ?? []).map(r => r.trophy_id));
        // Merge local → remote (push any local-only trophies up)
        const localOnly = [...local].filter(id => !remote.has(id));
        if (localOnly.length > 0) {
          await supabase.from('user_trophies').insert(
            localOnly.map(trophy_id => ({ user_id: user.id, trophy_id }))
          );
          localOnly.forEach(id => remote.add(id));
        }
        if (!cancelled) {
          setUnlocked(remote);
          saveLocal(remote);
        }
      } else {
        if (!cancelled) setUnlocked(local);
      }
      if (!cancelled) setLoading(false);
    })();
    return () => { cancelled = true; };
  }, [user]);

  const unlock = useCallback(async (trophyId: string): Promise<boolean> => {
    // Trophies only count when logged in
    if (!user) return false;
    if (unlocked.has(trophyId)) return false;
    const next = new Set(unlocked);
    next.add(trophyId);
    setUnlocked(next);
    saveLocal(next);
    await supabase
      .from('user_trophies')
      .insert({ user_id: user.id, trophy_id: trophyId })
      .then(() => {}, () => {});
    return true;
  }, [unlocked, user]);

  const isUnlocked = useCallback((trophyId: string) => unlocked.has(trophyId), [unlocked]);

  return { unlocked, isUnlocked, unlock, loading };
}
