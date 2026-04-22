// Watches the active dual session's battle challenges and surfaces the most
// recent ACTIVE one so the partner UI can auto-open the BattleChallengeDialog
// when the other player initiates a 1v1.
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

interface IncomingChallenge {
  id: string;
  battle_id: string;
  host_id: string;
  partner_id: string;
  status: string;
}

export function useIncomingBattleChallenge(dualSessionId: string | null) {
  const { user } = useAuth();
  const [incoming, setIncoming] = useState<IncomingChallenge | null>(null);
  // IDs the user has explicitly dismissed (so we don't re-open after closing)
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const fetchActive = useCallback(async () => {
    if (!dualSessionId || !user) return;
    const { data } = await supabase
      .from('dual_battle_challenges')
      .select('id, battle_id, host_id, partner_id, status')
      .eq('dual_session_id', dualSessionId)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(1);
    const row = data?.[0] as IncomingChallenge | undefined;
    if (row && !dismissed.has(row.id)) {
      setIncoming(row);
    } else {
      setIncoming(null);
    }
  }, [dualSessionId, user?.id, dismissed]);

  useEffect(() => { fetchActive(); }, [fetchActive]);

  // Realtime subscription
  useEffect(() => {
    if (!dualSessionId) return;
    const channel = supabase
      .channel(`incoming-battle:${dualSessionId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'dual_battle_challenges',
          filter: `dual_session_id=eq.${dualSessionId}`,
        },
        () => fetchActive(),
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [dualSessionId, fetchActive]);

  const dismiss = useCallback((id: string) => {
    setDismissed(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setIncoming(null);
  }, []);

  return { incoming, dismiss };
}
