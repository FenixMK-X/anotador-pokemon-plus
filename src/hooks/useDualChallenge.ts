// Manages the final 3-round dual challenge.
// Each player marks their own results (win/loss) per round. After 3 rounds, the winner
// is whoever has more wins. Both receive 1 wildcard regardless. Toast+state changes.

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export type RoundResult = 'win' | 'loss' | null;

export interface DualChallenge {
  id: string;
  dual_session_id: string;
  host_id: string;
  partner_id: string;
  host_results: RoundResult[];
  partner_results: RoundResult[];
  winner_id: string | null;
  status: 'active' | 'finished';
}

export function useDualChallenge(dualSessionId: string | null) {
  const { user } = useAuth();
  const [challenge, setChallenge] = useState<DualChallenge | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrCreate = useCallback(async (autoCreate: boolean = false, hostId?: string, partnerId?: string) => {
    if (!dualSessionId || !user) {
      setChallenge(null);
      setLoading(false);
      return null;
    }
    setLoading(true);
    const { data } = await supabase
      .from('dual_challenges')
      .select('*')
      .eq('dual_session_id', dualSessionId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (data) {
      setChallenge({
        ...data,
        host_results: (data.host_results as RoundResult[]) ?? [null, null, null],
        partner_results: (data.partner_results as RoundResult[]) ?? [null, null, null],
        status: data.status as 'active' | 'finished',
      } as DualChallenge);
      setLoading(false);
      return data;
    }

    if (autoCreate && hostId && partnerId && user.id === hostId) {
      const { data: created } = await supabase
        .from('dual_challenges')
        .insert({
          dual_session_id: dualSessionId,
          host_id: hostId,
          partner_id: partnerId,
        })
        .select()
        .single();
      if (created) {
        setChallenge({
          ...created,
          host_results: [null, null, null],
          partner_results: [null, null, null],
          status: created.status as 'active' | 'finished',
        } as DualChallenge);
      }
      setLoading(false);
      return created;
    }

    setChallenge(null);
    setLoading(false);
    return null;
  }, [dualSessionId, user?.id]);

  useEffect(() => { fetchOrCreate(false); }, [fetchOrCreate]);

  useEffect(() => {
    if (!dualSessionId) return;
    const channel = supabase
      .channel(`dual-challenge:${dualSessionId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'dual_challenges', filter: `dual_session_id=eq.${dualSessionId}` }, () => fetchOrCreate(false))
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [dualSessionId, fetchOrCreate]);

  const isHost = challenge && user ? challenge.host_id === user.id : false;
  const myResults = challenge ? (isHost ? challenge.host_results : challenge.partner_results) : [null, null, null];
  const partnerResults = challenge ? (isHost ? challenge.partner_results : challenge.host_results) : [null, null, null];

  const setRound = useCallback(async (roundIdx: number, result: RoundResult) => {
    if (!challenge || !user) return;
    const isHostLocal = challenge.host_id === user.id;
    const myArr = [...(isHostLocal ? challenge.host_results : challenge.partner_results)];
    myArr[roundIdx] = result;
    const update = isHostLocal ? { host_results: myArr } : { partner_results: myArr };
    await supabase.from('dual_challenges').update(update).eq('id', challenge.id);
  }, [challenge, user?.id]);

  const finishChallenge = useCallback(async () => {
    if (!challenge) return null;
    const hostWins = challenge.host_results.filter(r => r === 'win').length;
    const partnerWins = challenge.partner_results.filter(r => r === 'win').length;
    let winner_id: string | null = null;
    if (hostWins > partnerWins) winner_id = challenge.host_id;
    else if (partnerWins > hostWins) winner_id = challenge.partner_id;
    // tie → null
    await supabase
      .from('dual_challenges')
      .update({ status: 'finished', winner_id })
      .eq('id', challenge.id);
    return { winner_id, hostWins, partnerWins };
  }, [challenge]);

  return {
    challenge,
    loading,
    isHost,
    myResults,
    partnerResults,
    setRound,
    finishChallenge,
    create: (hostId: string, partnerId: string) => fetchOrCreate(true, hostId, partnerId),
  };
}
