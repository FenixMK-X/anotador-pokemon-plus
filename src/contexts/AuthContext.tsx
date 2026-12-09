import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import { getSupabaseClient, isSupabaseConfigured } from '@/lib/supabase';
import { hashLocalPassword, verifyLocalPassword, legacyFnvHash } from '@/lib/localPassword';
import {
  listSaveSlots,
  saveSaveSlots,
  getDbNameForAccount,
  getTeamStorageKey,
  type SaveSlotSummary,
} from '@/hooks/megalockerDb';

export interface AuthUserProfile {
  id: string;
  email: string;
  username: string;
  friendCode: string;
  avatarDexId: number;
  shareProgress: boolean;
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

interface AuthContextType {
  user: AuthUserProfile | null;
  guestModeEntered: boolean;
  authLoading: boolean;
  isSupabaseReady: boolean;
  isOnline: boolean;
  syncStatus: SyncStatus;
  lastSyncedAt: string | null;
  slots: SaveSlotSummary[];
  activeSlotId: string | null;
  enterGuestMode: () => void;
  exitToAuthScreen: () => void;
  selectSlot: (slotId: string) => void;
  createNewSlot: (customName?: string) => string;
  deleteSlot: (slotId: string) => Promise<void>;
  returnToSlotHub: () => void;
  updateSlotSummary: (slotId: string, patch: Partial<SaveSlotSummary>) => void;
  setSyncState: (status: SyncStatus, syncedAt?: string | null) => void;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (email: string, password: string, username: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Pick<AuthUserProfile, 'username' | 'avatarDexId' | 'shareProgress'>>) => Promise<boolean>;
}

const CACHED_PROFILE_KEY = 'megalocker-cached-auth-profile';
const LOCAL_ACCOUNTS_KEY = 'megalocker-local-demo-accounts';
// @usuario elegido al registrarse cuando Supabase pide confirmar el correo:
// el perfil se crea en el primer inicio de sesión real.
const PENDING_USERNAMES_KEY = 'megalocker-pending-usernames';

function loadPendingUsernames(): Record<string, string> {
  try {
    const raw = localStorage.getItem(PENDING_USERNAMES_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function setPendingUsername(email: string, username: string | null): void {
  try {
    const all = loadPendingUsernames();
    if (username) all[email] = username;
    else delete all[email];
    localStorage.setItem(PENDING_USERNAMES_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}
const GUEST_MODE_KEY = 'megalocker-guest-entered';
const ACTIVE_SLOT_SESSION_KEY = 'megalocker-active-slot';

interface LocalDemoAccount {
  id: string;
  email: string;
  passwordHash: string;
  username: string;
  friendCode: string;
  avatarDexId: number;
  shareProgress: boolean;
}

function generateFriendCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = 'ML-';
  for (let i = 0; i < 4; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}


function loadCachedProfile(): AuthUserProfile | null {
  try {
    const raw = localStorage.getItem(CACHED_PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUserProfile;
  } catch {
    return null;
  }
}

function saveCachedProfile(profile: AuthUserProfile | null): void {
  try {
    if (!profile) {
      localStorage.removeItem(CACHED_PROFILE_KEY);
    } else {
      localStorage.setItem(CACHED_PROFILE_KEY, JSON.stringify(profile));
    }
  } catch {
    // ignore
  }
}

function loadLocalDemoAccounts(): LocalDemoAccount[] {
  try {
    const raw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as LocalDemoAccount[]) : [];
  } catch {
    return [];
  }
}

function saveLocalDemoAccounts(accounts: LocalDemoAccount[]): void {
  try {
    localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // ignore
  }
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUserProfile | null>(() => loadCachedProfile());
  const [guestModeEntered, setGuestModeEntered] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(GUEST_MODE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [isOnline, setIsOnline] = useState<boolean>(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(() => (typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'idle'));
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [slots, setSlots] = useState<SaveSlotSummary[]>(() => listSaveSlots(loadCachedProfile()?.id ?? null));
  const [activeSlotId, setActiveSlotId] = useState<string | null>(() => {
    try {
      return sessionStorage.getItem(ACTIVE_SLOT_SESSION_KEY);
    } catch {
      return null;
    }
  });

  // Recargar slots cuando cambia la cuenta activa
  useEffect(() => {
    const accountSlots = listSaveSlots(user?.id ?? null);
    setSlots(accountSlots);
  }, [user?.id]);

  const enterGuestMode = useCallback(() => {
    setGuestModeEntered(true);
    try {
      sessionStorage.setItem(GUEST_MODE_KEY, '1');
    } catch {
      // ignore
    }
  }, []);

  const exitToAuthScreen = useCallback(() => {
    setGuestModeEntered(false);
    setActiveSlotId(null);
    try {
      sessionStorage.removeItem(GUEST_MODE_KEY);
      sessionStorage.removeItem(ACTIVE_SLOT_SESSION_KEY);
    } catch {
      // ignore
    }
  }, []);

  const selectSlot = useCallback((slotId: string) => {
    setActiveSlotId(slotId);
    try {
      sessionStorage.setItem(ACTIVE_SLOT_SESSION_KEY, slotId);
    } catch {
      // ignore
    }
  }, []);

  const createNewSlot = useCallback((customName?: string) => {
    const accountId = user?.id ?? null;
    const current = listSaveSlots(accountId);
    // Usar siempre un ID único nuevo para evitar pisar una partida previa en 'default'
    const slotId = `slot-${Date.now().toString(36)}`;
    const newSlot: SaveSlotSummary = {
      id: slotId,
      name: customName?.trim() || `Partida #${current.length + 1}`,
      gameMode: null,
      remainingLives: 0,
      progressPct: 0,
      updatedAt: new Date().toISOString(),
    };
    const next = [newSlot, ...current];
    saveSaveSlots(accountId, next);
    setSlots(next);
    setActiveSlotId(slotId);
    try {
      sessionStorage.setItem(ACTIVE_SLOT_SESSION_KEY, slotId);
    } catch {
      // ignore
    }
    return slotId;
  }, [user?.id]);

  const deleteSlot = useCallback(async (slotId: string) => {
    const accountId = user?.id ?? null;
    const current = listSaveSlots(accountId);
    const next = current.filter((s) => s.id !== slotId);
    saveSaveSlots(accountId, next);
    setSlots(next);
    try {
      localStorage.removeItem(getTeamStorageKey(accountId, slotId));
      const dbName = getDbNameForAccount(accountId, slotId);
      if (typeof indexedDB !== 'undefined') {
        indexedDB.deleteDatabase(dbName);
      }
    } catch {
      // ignore
    }
    if (activeSlotId === slotId) {
      setActiveSlotId(null);
      try {
        sessionStorage.removeItem(ACTIVE_SLOT_SESSION_KEY);
      } catch {
        // ignore
      }
    }
  }, [user?.id, activeSlotId]);

  const returnToSlotHub = useCallback(() => {
    setActiveSlotId(null);
    try {
      sessionStorage.removeItem(ACTIVE_SLOT_SESSION_KEY);
    } catch {
      // ignore
    }
  }, []);

  const updateSlotSummary = useCallback((slotId: string, patch: Partial<SaveSlotSummary>) => {
    const accountId = user?.id ?? null;
    const current = listSaveSlots(accountId);
    const exists = current.some((s) => s.id === slotId);
    const next = exists
      ? current.map((s) => (s.id === slotId ? { ...s, ...patch, updatedAt: new Date().toISOString() } : s))
      : [
          {
            id: slotId,
            name: patch.name || 'Partida Principal',
            gameMode: patch.gameMode ?? null,
            regionId: patch.regionId ?? null,
            regionName: patch.regionName ?? null,
            alolaVariant: patch.alolaVariant,
            remainingLives: patch.remainingLives ?? 0,
            progressPct: patch.progressPct ?? 0,
            updatedAt: new Date().toISOString(),
          },
          ...current,
        ];
    saveSaveSlots(accountId, next);
    setSlots(next);
  }, [user?.id]);

  const setSyncState = useCallback((status: SyncStatus, syncedAt?: string | null) => {
    setSyncStatus(status);
    if (syncedAt !== undefined) setLastSyncedAt(syncedAt);
  }, []);

  useEffect(() => {
    const onOnline = () => {
      setIsOnline(true);
      setSyncStatus((prev) => (prev === 'offline' ? 'idle' : prev));
    };
    const onOffline = () => {
      setIsOnline(false);
      setSyncStatus('offline');
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const hydrateSupabaseProfile = useCallback(async (uid: string, email: string) => {
    const supabase = getSupabaseClient();
    if (!supabase) return null;

    const { data: existing } = await supabase
      .from('profiles')
      .select('id, username, friend_code, avatar_dex_id, share_progress')
      .eq('id', uid)
      .maybeSingle();

    if (existing) {
      const profile: AuthUserProfile = {
        id: existing.id,
        email,
        username: existing.username,
        friendCode: existing.friend_code,
        avatarDexId: existing.avatar_dex_id ?? 25,
        shareProgress: existing.share_progress ?? true,
      };
      setUser(profile);
      saveCachedProfile(profile);
      return profile;
    }

    // Crear perfil automáticamente si aún no existía
    const pendingUsername = loadPendingUsernames()[email.toLowerCase()];
    const defaultUsername = pendingUsername
      || (email.split('@')[0] || 'entrenador').replace(/[^a-zA-Z0-9_]/g, '').slice(0, 18)
      || `trainer_${uid.slice(0, 5)}`;
    const friendCode = generateFriendCode();
    const { data: created } = await supabase
      .from('profiles')
      .insert({
        id: uid,
        username: defaultUsername,
        friend_code: friendCode,
        avatar_dex_id: 25,
        share_progress: true,
      })
      .select('id, username, friend_code, avatar_dex_id, share_progress')
      .maybeSingle();

    const profile: AuthUserProfile = {
      id: uid,
      email,
      username: created?.username || defaultUsername,
      friendCode: created?.friend_code || friendCode,
      avatarDexId: created?.avatar_dex_id ?? 25,
      shareProgress: created?.share_progress ?? true,
    };
    if (created) setPendingUsername(email.toLowerCase(), null);
    setUser(profile);
    saveCachedProfile(profile);
    return profile;
  }, []);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!mounted) return;
      const sessionUser = data.session?.user;
      if (sessionUser) {
        if (navigator.onLine) {
          await hydrateSupabaseProfile(sessionUser.id, sessionUser.email || '');
        }
      } else if (navigator.onLine) {
        setUser(null);
        saveCachedProfile(null);
      }
      if (mounted) setAuthLoading(false);
    }).catch(() => {
      if (mounted) setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        void hydrateSupabaseProfile(session.user.id, session.user.email || '');
      } else {
        setUser(null);
        saveCachedProfile(null);
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [hydrateSupabaseProfile]);

  const signIn = useCallback(async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Completá tu correo y contraseña.' };
    }

    if (!isSupabaseConfigured) {
      // Modo local multi-cuenta (permite probar cuentas separadas antes de conectar Supabase)
      const accounts = loadLocalDemoAccounts();
      const found = accounts.find((a) => a.email === cleanEmail);
      const check = found ? await verifyLocalPassword(password, found.passwordHash) : { ok: false, needsRehash: false };
      if (!found || !check.ok) {
        return { ok: false, error: 'Cuenta o contraseña incorrecta en modo local.' };
      }
      if (check.needsRehash) {
        // Migra cuentas antiguas (hash débil) a PBKDF2 la primera vez que entran.
        const passwordHash = await hashLocalPassword(password);
        saveLocalDemoAccounts(accounts.map((a) => (a.id === found.id ? { ...a, passwordHash } : a)));
      }
      const profile: AuthUserProfile = {
        id: found.id,
        email: found.email,
        username: found.username,
        friendCode: found.friendCode,
        avatarDexId: found.avatarDexId,
        shareProgress: found.shareProgress,
      };
      setUser(profile);
      saveCachedProfile(profile);
      return { ok: true };
    }

    if (!navigator.onLine) {
      return { ok: false, error: 'Necesitás conexión a internet la primera vez para vincular tu cuenta.' };
    }

    const supabase = getSupabaseClient()!;
    const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
    if (error || !data.user) {
      return { ok: false, error: error?.message || 'No se pudo iniciar sesión.' };
    }
    await hydrateSupabaseProfile(data.user.id, data.user.email || cleanEmail);
    return { ok: true };
  }, [hydrateSupabaseProfile]);

  const signUp = useCallback(async (email: string, password: string, username: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanUser = username.trim().replace(/^@/, '');
    if (!cleanEmail || password.length < 6 || cleanUser.length < 3) {
      return { ok: false, error: 'Usá un correo válido, @usuario (mín. 3 letras) y contraseña de al menos 6 caracteres.' };
    }

    if (!isSupabaseConfigured) {
      const accounts = loadLocalDemoAccounts();
      if (accounts.some((a) => a.email === cleanEmail || a.username.toLowerCase() === cleanUser.toLowerCase())) {
        return { ok: false, error: 'Ya existe una cuenta local con ese correo o usuario.' };
      }
      const newAcc: LocalDemoAccount = {
        id: `local-${legacyFnvHash(cleanEmail)}-${Date.now().toString(36)}`,
        email: cleanEmail,
        passwordHash: await hashLocalPassword(password),
        username: cleanUser,
        friendCode: generateFriendCode(),
        avatarDexId: 25,
        shareProgress: true,
      };
      saveLocalDemoAccounts([...accounts, newAcc]);
      const profile: AuthUserProfile = {
        id: newAcc.id,
        email: newAcc.email,
        username: newAcc.username,
        friendCode: newAcc.friendCode,
        avatarDexId: newAcc.avatarDexId,
        shareProgress: newAcc.shareProgress,
      };
      setUser(profile);
      saveCachedProfile(profile);
      return { ok: true };
    }

    if (!navigator.onLine) {
      return { ok: false, error: 'Necesitás internet para crear y vincular tu cuenta por primera vez.' };
    }

    const supabase = getSupabaseClient()!;
    const { data, error } = await supabase.auth.signUp({ email: cleanEmail, password });
    if (error || !data.user) {
      return { ok: false, error: error?.message || 'No se pudo crear la cuenta.' };
    }

    if (!data.session) {
      // Supabase pide confirmar el correo: todavía no hay sesión, así que el perfil
      // se crea en el primer inicio de sesión con el @usuario elegido ahora.
      setPendingUsername(cleanEmail, cleanUser);
      return {
        ok: false,
        error: 'Te enviamos un correo de confirmación. Confirmalo y después iniciá sesión. Mientras tanto podés jugar sin cuenta.',
      };
    }

    // insert (no upsert): los permisos por columna no dejan reescribir id ni friend_code.
    const { error: profileError } = await supabase.from('profiles').insert({
      id: data.user.id,
      username: cleanUser,
      friend_code: generateFriendCode(),
      avatar_dex_id: 25,
      share_progress: true,
    });
    if (profileError && profileError.code !== '23505') {
      console.warn('No se pudo crear el perfil en Supabase:', profileError.message);
    }
    await hydrateSupabaseProfile(data.user.id, cleanEmail);
    return { ok: true };
  }, [hydrateSupabaseProfile]);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (supabase && navigator.onLine) {
      await supabase.auth.signOut().catch(() => {});
    }
    setUser(null);
    saveCachedProfile(null);
    setGuestModeEntered(false);
    setActiveSlotId(null);
    try {
      sessionStorage.removeItem(GUEST_MODE_KEY);
      sessionStorage.removeItem(ACTIVE_SLOT_SESSION_KEY);
    } catch {
      // ignore
    }
    setSyncStatus('idle');
    setLastSyncedAt(null);
  }, []);

  const updateProfile = useCallback(async (updates: Partial<Pick<AuthUserProfile, 'username' | 'avatarDexId' | 'shareProgress'>>) => {
    if (!user) return false;
    const next: AuthUserProfile = { ...user, ...updates };
    setUser(next);
    saveCachedProfile(next);

    if (!isSupabaseConfigured) {
      const accounts = loadLocalDemoAccounts();
      saveLocalDemoAccounts(accounts.map((a) => (a.id === user.id ? { ...a, ...updates } : a)));
      return true;
    }

    const supabase = getSupabaseClient();
    if (!supabase || !navigator.onLine) return true;
    const { error } = await supabase
      .from('profiles')
      .update({
        username: next.username,
        avatar_dex_id: next.avatarDexId,
        share_progress: next.shareProgress,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id);
    return !error;
  }, [user]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,
      guestModeEntered,
      authLoading,
      isSupabaseReady: isSupabaseConfigured,
      isOnline,
      syncStatus,
      lastSyncedAt,
      slots,
      activeSlotId,
      enterGuestMode,
      exitToAuthScreen,
      selectSlot,
      createNewSlot,
      deleteSlot,
      returnToSlotHub,
      updateSlotSummary,
      setSyncState,
      signIn,
      signUp,
      signOut,
      updateProfile,
    }),
    [
      user,
      guestModeEntered,
      authLoading,
      isOnline,
      syncStatus,
      lastSyncedAt,
      slots,
      activeSlotId,
      enterGuestMode,
      exitToAuthScreen,
      selectSlot,
      createNewSlot,
      deleteSlot,
      returnToSlotHub,
      updateSlotSummary,
      setSyncState,
      signIn,
      signUp,
      signOut,
      updateProfile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
