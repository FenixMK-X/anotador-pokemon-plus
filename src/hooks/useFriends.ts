import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';

export interface FriendProfile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  friend_code: string | null;
}

export interface Friendship {
  id: string;
  requester_id: string;
  addressee_id: string;
  status: 'pending' | 'accepted' | 'blocked';
  created_at: string;
  profile: FriendProfile; // The "other" user
  direction: 'outgoing' | 'incoming';
}

export function useFriends() {
  const { user } = useAuth();
  const [friendships, setFriendships] = useState<Friendship[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFriendships = useCallback(async () => {
    if (!user) {
      setFriendships([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const { data, error } = await supabase
      .from('friendships')
      .select('*')
      .or(`requester_id.eq.${user.id},addressee_id.eq.${user.id}`);

    if (error || !data) {
      setFriendships([]);
      setLoading(false);
      return;
    }

    // Fetch the "other" profile for each friendship
    const otherIds = Array.from(
      new Set(data.map(f => (f.requester_id === user.id ? f.addressee_id : f.requester_id)))
    );

    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, display_name, avatar_url, bio, friend_code')
      .in('id', otherIds);

    const profileMap = new Map((profiles ?? []).map(p => [p.id, p]));

    const enriched: Friendship[] = data.map(f => {
      const otherId = f.requester_id === user.id ? f.addressee_id : f.requester_id;
      return {
        id: f.id,
        requester_id: f.requester_id,
        addressee_id: f.addressee_id,
        status: f.status as Friendship['status'],
        created_at: f.created_at,
        profile: profileMap.get(otherId) ?? { id: otherId, display_name: 'Desconocido', avatar_url: null, bio: null, friend_code: null },
        direction: f.requester_id === user.id ? 'outgoing' : 'incoming',
      };
    });

    setFriendships(enriched);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    fetchFriendships();
  }, [fetchFriendships]);

  // Realtime subscription
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel(`friendships:${user.id}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'friendships' },
        () => fetchFriendships()
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user, fetchFriendships]);

  const sendRequest = useCallback(async (friendCode: string) => {
    if (!user) return { error: new Error('Inicia sesión primero') };
    const code = friendCode.trim().toUpperCase();
    if (code.length !== 8) return { error: new Error('El código debe tener 8 caracteres') };

    // Find user by friend_code
    const { data: target, error: lookupErr } = await supabase
      .from('profiles')
      .select('id, display_name, friend_code')
      .eq('friend_code', code)
      .maybeSingle();

    if (lookupErr) return { error: lookupErr };
    if (!target) return { error: new Error('No se encontró ningún entrenador con ese código') };
    if (target.id === user.id) return { error: new Error('No puedes añadirte a ti mismo') };

    // Check existing in either direction
    const { data: existing } = await supabase
      .from('friendships')
      .select('id, status, requester_id, addressee_id')
      .or(`and(requester_id.eq.${user.id},addressee_id.eq.${target.id}),and(requester_id.eq.${target.id},addressee_id.eq.${user.id})`)
      .maybeSingle();

    if (existing) {
      if (existing.status === 'accepted') return { error: new Error('Ya sois amigos') };
      if (existing.status === 'pending') return { error: new Error('Ya hay una solicitud pendiente') };
    }

    const { error } = await supabase
      .from('friendships')
      .insert({ requester_id: user.id, addressee_id: target.id, status: 'pending' });

    if (error) return { error };
    await fetchFriendships();
    return { error: null, target };
  }, [user, fetchFriendships]);

  const acceptRequest = useCallback(async (friendshipId: string) => {
    const { error } = await supabase
      .from('friendships')
      .update({ status: 'accepted' })
      .eq('id', friendshipId);
    if (!error) await fetchFriendships();
    return { error };
  }, [fetchFriendships]);

  const removeFriend = useCallback(async (friendshipId: string) => {
    const { error } = await supabase
      .from('friendships')
      .delete()
      .eq('id', friendshipId);
    if (!error) await fetchFriendships();
    return { error };
  }, [fetchFriendships]);

  const accepted = friendships.filter(f => f.status === 'accepted');
  const incomingPending = friendships.filter(f => f.status === 'pending' && f.direction === 'incoming');
  const outgoingPending = friendships.filter(f => f.status === 'pending' && f.direction === 'outgoing');

  return {
    friendships,
    accepted,
    incomingPending,
    outgoingPending,
    loading,
    sendRequest,
    acceptRequest,
    removeFriend,
    refresh: fetchFriendships,
  };
}
