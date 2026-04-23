import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import type { Session, User } from '@supabase/supabase-js';

export interface Profile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  friend_code: string | null;
}

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // CRITICAL: subscribe FIRST, then fetch existing session
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, sess) => {
      setSession(sess);
      setUser(sess?.user ?? null);
      if (sess?.user) {
        // Defer DB call to avoid deadlock
        setTimeout(() => fetchProfile(sess.user.id), 0);
      } else {
        setProfile(null);
      }
    });

    supabase.auth.getSession().then(({ data: { session: sess } }) => {
      setSession(sess);
      setUser(sess?.user ?? null);
      if (sess?.user) fetchProfile(sess.user.id);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('id, display_name, avatar_url, bio, friend_code')
      .eq('id', userId)
      .maybeSingle();
    if (data) setProfile(data);
  };

  const signUp = async (email: string, password: string, displayName: string) => {
    // Always redirect verification links to the published app, never to the
    // Lovable preview/editor (which would prompt the user to log into Lovable).
    const PUBLISHED_URL = 'https://megatraker-v15-5.lovable.app';
    const isPreview = window.location.hostname.includes('lovable.app') &&
      window.location.hostname.includes('preview');
    const redirectBase = isPreview ? PUBLISHED_URL : window.location.origin;
    return await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${redirectBase}/`,
        data: { display_name: displayName },
      },
    });
  };

  const signIn = async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({ email, password });
  };

  const signOut = async () => {
    // Clear guest-side trophy cache so logging out behaves like a fresh account.
    try {
      localStorage.removeItem('megalocker-trophies-local-v2');
      localStorage.removeItem('megalocker-trophies-local'); // legacy v1
    } catch {}
    await supabase.auth.signOut();
  };

  const updateProfile = async (updates: Partial<Pick<Profile, 'display_name' | 'avatar_url' | 'bio'>>) => {
    if (!user) return { error: new Error('Not authenticated') };
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);
    if (!error) await fetchProfile(user.id);
    return { error };
  };

  return { session, user, profile, loading, signUp, signIn, signOut, updateProfile };
}
