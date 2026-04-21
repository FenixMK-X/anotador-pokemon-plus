// Watches dual_sessions where I'm partner_id and status='pending' to show invitations.
// Also watches sessions I created (host) to know when partner accepts/rejects.
// Auto-cancels invitations older than 2 minutes (client-side janitor).

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

const INVITATION_TIMEOUT_MS = 2 * 60 * 1000; // 2 minutes

export interface PendingInvitation {
  id: string;
  host_id: string;
  partner_id: string;
  region_id: string;
  difficulty: string;
  variant: string;
  status: string;
  host_name: string;
  created_at: string;
}

export function useDualInvitations() {
  const { user } = useAuth();
  const [incoming, setIncoming] = useState<PendingInvitation[]>([]);
  const [outgoing, setOutgoing] = useState<PendingInvitation[]>([]);

  const fetchAll = useCallback(async () => {
    if (!user) {
      setIncoming([]);
      setOutgoing([]);
      return;
    }
    const { data } = await supabase
      .from('dual_sessions')
      .select('*')
      .eq('status', 'pending')
      .or(`host_id.eq.${user.id},partner_id.eq.${user.id}`);

    if (!data) {
      setIncoming([]);
      setOutgoing([]);
      return;
    }

    // Auto-cancel any invitation older than 2 minutes
    const now = Date.now();
    const stale = data.filter(s => now - new Date(s.created_at).getTime() > INVITATION_TIMEOUT_MS);
    if (stale.length > 0) {
      const ids = stale.map(s => s.id);
      await supabase.from('dual_sessions').delete().in('id', ids);
    }
    const fresh = data.filter(s => now - new Date(s.created_at).getTime() <= INVITATION_TIMEOUT_MS);

    const otherIds = Array.from(new Set(fresh.map(s => s.host_id === user.id ? s.partner_id : s.host_id)));
    const { data: profiles } = otherIds.length === 0
      ? { data: [] }
      : await supabase
          .from('profiles')
          .select('id, display_name, friend_code')
          .in('id', otherIds);
    const nameMap = new Map((profiles ?? []).map(p => [p.id, p.display_name ?? p.friend_code ?? 'Entrenador']));

    const inc: PendingInvitation[] = [];
    const out: PendingInvitation[] = [];
    for (const s of fresh) {
      const isHost = s.host_id === user.id;
      const otherId = isHost ? s.partner_id : s.host_id;
      const item: PendingInvitation = {
        id: s.id,
        host_id: s.host_id,
        partner_id: s.partner_id,
        region_id: s.region_id,
        difficulty: s.difficulty,
        variant: s.variant,
        status: s.status,
        host_name: nameMap.get(otherId) ?? 'Entrenador',
        created_at: s.created_at,
      };
      if (isHost) out.push(item); else inc.push(item);
    }
    inc.sort((a, b) => a.id.localeCompare(b.id));
    out.sort((a, b) => a.id.localeCompare(b.id));
    setIncoming(inc);
    setOutgoing(out);
  }, [user?.id]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel(`dual-invites:${user.id}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'dual_sessions' }, () => fetchAll())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user?.id, fetchAll]);

  useEffect(() => {
    if (!user) return;

    const refresh = () => { fetchAll().catch(() => {}); };
    const interval = window.setInterval(refresh, 4000);
    window.addEventListener('focus', refresh);
    window.addEventListener('online', refresh);
    document.addEventListener('visibilitychange', refresh);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('online', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [user?.id, fetchAll]);

  const accept = useCallback(async (id: string) => {
    await supabase.from('dual_sessions').update({ status: 'active' }).eq('id', id);
  }, []);

  const reject = useCallback(async (id: string) => {
    await supabase.from('dual_sessions').update({ status: 'rejected' }).eq('id', id);
    // remove after a moment so host gets the realtime notification
    setTimeout(() => { supabase.from('dual_sessions').delete().eq('id', id).then(() => {}); }, 1500);
  }, []);

  const cancel = useCallback(async (id: string) => {
    await supabase.from('dual_sessions').delete().eq('id', id);
  }, []);

  return { incoming, outgoing, accept, reject, cancel, refresh: fetchAll, INVITATION_TIMEOUT_MS };
}
