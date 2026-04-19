// Realtime notifications for friend events: incoming requests + accepted requests.
// Plays a toast and tracks unseen counts (persisted in localStorage).

import { useEffect, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { toast } from 'sonner';

const UNSEEN_KEY = 'megalocker-friend-unseen';

function loadUnseen(): number {
  return parseInt(localStorage.getItem(UNSEEN_KEY) ?? '0', 10) || 0;
}
function saveUnseen(n: number) {
  localStorage.setItem(UNSEEN_KEY, String(Math.max(0, n)));
}

export function useFriendNotifications() {
  const { user } = useAuth();
  const [unseen, setUnseen] = useState<number>(loadUnseen());
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  useEffect(() => {
    if (!user) return;

    const channel = supabase
      .channel(`friend-notif:${user.id}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'friendships' },
        async (payload) => {
          const row: any = payload.new;
          if (row.addressee_id === user.id && row.status === 'pending') {
            // Lookup requester display name
            const { data } = await supabase
              .from('profiles')
              .select('display_name, friend_code')
              .eq('id', row.requester_id)
              .maybeSingle();
            const name = data?.display_name ?? data?.friend_code ?? 'Alguien';
            toast.info(`📬 Nueva solicitud de amistad`, { description: `${name} quiere ser tu amigo` });
            setUnseen(prev => { const n = prev + 1; saveUnseen(n); return n; });
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'friendships' },
        async (payload) => {
          const row: any = payload.new;
          const old: any = payload.old;
          // Accepted by the OTHER party (i.e., we are the requester and they accepted)
          if (row.status === 'accepted' && old?.status !== 'accepted' && row.requester_id === user.id) {
            const { data } = await supabase
              .from('profiles')
              .select('display_name, friend_code')
              .eq('id', row.addressee_id)
              .maybeSingle();
            const name = data?.display_name ?? data?.friend_code ?? 'Tu amigo';
            toast.success(`🎉 ${name} ha aceptado tu solicitud`);
            setUnseen(prev => { const n = prev + 1; saveUnseen(n); return n; });
          }
        }
      )
      .subscribe();

    channelRef.current = channel;
    return () => {
      supabase.removeChannel(channel);
      channelRef.current = null;
    };
  }, [user?.id]);

  const clear = () => { setUnseen(0); saveUnseen(0); };

  return { unseen, clear };
}
