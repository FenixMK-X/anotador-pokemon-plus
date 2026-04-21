// Reads (and updates) the current user's active dual_session, plus realtime subscription.

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface DualSession {
  id: string;
  host_id: string;
  partner_id: string;
  region_id: string;
  difficulty: string;
  variant: string;
  status: string;
  host_lives: number;
  partner_lives: number;
  host_completed_battles: string[];
  partner_completed_battles: string[];
}

export function useDualSession() {
  const { user } = useAuth();
  const [session, setSession] = useState<DualSession | null>(null);
  const [partnerName, setPartnerName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchActive = useCallback(async () => {
    if (!user) {
      setSession(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from('dual_sessions')
      .select('*')
      .or(`host_id.eq.${user.id},partner_id.eq.${user.id}`)
      .eq('status', 'active')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!data) {
      setSession(null);
      setPartnerName(null);
      setLoading(false);
      // Notify the app: any active dual ended (cancelled / finished / rejected)
      window.dispatchEvent(new Event('megalocker:dual-ended'));
      return;
    }
    const s: DualSession = {
      ...data,
      host_completed_battles: (data.host_completed_battles as string[]) ?? [],
      partner_completed_battles: (data.partner_completed_battles as string[]) ?? [],
    } as DualSession;
    setSession(s);

    const otherId = s.host_id === user.id ? s.partner_id : s.host_id;
    const { data: prof } = await supabase
      .from('profiles')
      .select('display_name, friend_code')
      .eq('id', otherId)
      .maybeSingle();
    setPartnerName(prof?.display_name ?? prof?.friend_code ?? 'Compañero');

    setLoading(false);
  }, [user?.id]);

  useEffect(() => { fetchActive(); }, [fetchActive]);

  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel(`dual:${user.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'dual_sessions' }, () => fetchActive())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user?.id, fetchActive]);

  // Push our progress (lives + completed battle ids) up
  const updateMyProgress = useCallback(async (lives: number, completedBattleIds: string[]) => {
    if (!session || !user) return;
    const isHost = session.host_id === user.id;
    const update = isHost
      ? { host_lives: lives, host_completed_battles: completedBattleIds }
      : { partner_lives: lives, partner_completed_battles: completedBattleIds };
    await supabase.from('dual_sessions').update(update).eq('id', session.id);
  }, [session, user?.id]);

  const finish = useCallback(async () => {
    if (!session) return;
    await supabase.from('dual_sessions').update({ status: 'finished' }).eq('id', session.id);
  }, [session]);

  const isHost = session && user ? session.host_id === user.id : false;
  const myLives = session ? (isHost ? session.host_lives : session.partner_lives) : 0;
  const partnerLives = session ? (isHost ? session.partner_lives : session.host_lives) : 0;
  const myCompleted = session ? (isHost ? session.host_completed_battles : session.partner_completed_battles) : [];
  const partnerCompleted = session ? (isHost ? session.partner_completed_battles : session.host_completed_battles) : [];

  return {
    session,
    partnerName,
    isHost,
    myLives,
    partnerLives,
    myCompleted,
    partnerCompleted,
    loading,
    updateMyProgress,
    refresh: fetchActive,
    finish,
  };
}
