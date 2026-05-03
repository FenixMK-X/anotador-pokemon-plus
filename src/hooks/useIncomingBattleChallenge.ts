// Watches the active dual session's battle challenges. Returns the latest
// active challenge row so the UI can decide whether to show:
//  - an invitation prompt (recipient, not yet accepted)
//  - the actual BattleChallengeDialog (accepted by both)
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface IncomingChallenge {
  id: string;
  battle_id: string;
  host_id: string;
  partner_id: string;
  initiator_id: string | null;
  accepted: boolean;
  status: string;
}

export function useIncomingBattleChallenge(dualSessionId: string | null) {
  const { user } = useAuth();
  const [incoming, setIncoming] = useState<IncomingChallenge | null>(null);
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const fetchActive = useCallback(async () => {
    if (!dualSessionId || !user) return;
    const { data } = await supabase
      .from('dual_battle_challenges')
      .select('id, battle_id, host_id, partner_id, initiator_id, accepted, status')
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

  useEffect(() => {
    if (!dualSessionId) return;
    const channel = supabase
      .channel(`incoming-battle:${dualSessionId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'dual_battle_challenges', filter: `dual_session_id=eq.${dualSessionId}` },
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

  const acceptInvitation = useCallback(async (id: string) => {
    await supabase.from('dual_battle_challenges').update({ accepted: true }).eq('id', id);
  }, []);

  const rejectInvitation = useCallback(async (id: string) => {
    await supabase.from('dual_battle_challenges').delete().eq('id', id);
    dismiss(id);
  }, [dismiss]);

  return { incoming, dismiss, acceptInvitation, rejectInvitation };
}
