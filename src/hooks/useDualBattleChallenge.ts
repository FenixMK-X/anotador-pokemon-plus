// Per-battle 1-round dual challenge.
// - Either participant can create on demand.
// - Each player marks their own result. When both are set, server-derived
//   winner is computed and the row is finished. The winner gets +1 wildcard
//   locally (granted client-side, gated by `rewarded` flag set on the row).
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export type BattleResult = 'win' | 'loss' | null;

export interface DualBattleChallenge {
  id: string;
  dual_session_id: string;
  battle_id: string;
  host_id: string;
  partner_id: string;
  initiator_id: string | null;
  accepted: boolean;
  host_result: BattleResult;
  partner_result: BattleResult;
  winner_id: string | null;
  status: 'active' | 'finished';
  rewarded: boolean;
}

export function useDualBattleChallenge(
  dualSessionId: string | null,
  battleId: string | null,
  hostId: string | null,
  partnerId: string | null,
) {
  const { user } = useAuth();
  const [challenge, setChallenge] = useState<DualBattleChallenge | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchOne = useCallback(async () => {
    if (!dualSessionId || !battleId || !user) return;
    const { data } = await supabase
      .from('dual_battle_challenges')
      .select('*')
      .eq('dual_session_id', dualSessionId)
      .eq('battle_id', battleId)
      .maybeSingle();
    setChallenge(data ? (data as DualBattleChallenge) : null);
  }, [dualSessionId, battleId, user?.id]);

  useEffect(() => { fetchOne(); }, [fetchOne]);

  // Realtime updates (filtered by battle id within session)
  useEffect(() => {
    if (!dualSessionId || !battleId) return;
    const channel = supabase
      .channel(`dual-battle:${dualSessionId}:${battleId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'dual_battle_challenges',
          filter: `dual_session_id=eq.${dualSessionId}`,
        },
        (payload: any) => {
          if (payload.new?.battle_id === battleId || payload.old?.battle_id === battleId) {
            fetchOne();
          }
        },
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [dualSessionId, battleId, fetchOne]);

  const ensure = useCallback(async (): Promise<DualBattleChallenge | null> => {
    if (!dualSessionId || !battleId || !user || !hostId || !partnerId) return null;
    setLoading(true);
    // Try to find first
    const { data: existing } = await supabase
      .from('dual_battle_challenges')
      .select('*')
      .eq('dual_session_id', dualSessionId)
      .eq('battle_id', battleId)
      .maybeSingle();
    if (existing) {
      setChallenge(existing as DualBattleChallenge);
      setLoading(false);
      return existing as DualBattleChallenge;
    }
    const { data: created, error } = await supabase
      .from('dual_battle_challenges')
      .insert({
        dual_session_id: dualSessionId,
        battle_id: battleId,
        host_id: hostId,
        partner_id: partnerId,
        initiator_id: user.id,
        accepted: false,
      })
      .select()
      .single();
    if (error) {
      // race: fetch again
      await fetchOne();
    } else if (created) {
      setChallenge(created as DualBattleChallenge);
    }
    setLoading(false);
    return (created ?? null) as DualBattleChallenge | null;
  }, [dualSessionId, battleId, hostId, partnerId, user?.id, fetchOne]);

  const setMyResult = useCallback(async (result: BattleResult) => {
    if (!challenge || !user) return;
    const isHost = challenge.host_id === user.id;
    const update: any = isHost ? { host_result: result } : { partner_result: result };

    // If after this update both are set, compute winner & finish.
    const otherResult = isHost ? challenge.partner_result : challenge.host_result;
    if (result && otherResult) {
      const myWon = result === 'win';
      const otherWon = otherResult === 'win';
      let winner_id: string | null = null;
      if (myWon && !otherWon) winner_id = user.id;
      else if (!myWon && otherWon) winner_id = isHost ? challenge.partner_id : challenge.host_id;
      else if (myWon && otherWon) winner_id = null; // both win → tie (rare)
      // both loss → null too
      update.winner_id = winner_id;
      update.status = 'finished';
    }

    await supabase.from('dual_battle_challenges').update(update).eq('id', challenge.id);
  }, [challenge, user?.id]);

  const markRewarded = useCallback(async () => {
    if (!challenge) return;
    await supabase
      .from('dual_battle_challenges')
      .update({ rewarded: true })
      .eq('id', challenge.id);
  }, [challenge]);

  const isHost = challenge && user ? challenge.host_id === user.id : false;
  const myResult: BattleResult = challenge ? (isHost ? challenge.host_result : challenge.partner_result) : null;
  const partnerResult: BattleResult = challenge ? (isHost ? challenge.partner_result : challenge.host_result) : null;

  return { challenge, loading, isHost, myResult, partnerResult, ensure, setMyResult, markRewarded, refresh: fetchOne };
}
