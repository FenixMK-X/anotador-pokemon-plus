import { getSupabaseClient, isSupabaseConfigured } from './supabase';

export interface FriendProfile {
  id: string;
  username: string;
  friendCode: string;
  avatarDexId: number;
  shareProgress: boolean;
}

export interface FriendSnapshot {
  userId: string;
  gameMode: string | null;
  activeRegionName: string | null;
  remainingLives: number;
  totalLives: number;
  progressPct: number;
  teamPreview: Array<{ species: number; level: number; nickname?: string; shiny?: boolean }>;
  updatedAt: string;
}

export interface FriendEntry {
  friendshipId: string;
  status: 'pending' | 'accepted';
  direction: 'incoming' | 'outgoing' | 'accepted';
  profile: FriendProfile;
  snapshot?: FriendSnapshot | null;
}

const LOCAL_FRIENDS_KEY_PREFIX = 'megalocker-local-friends-';

function loadLocalFriends(userId: string): FriendEntry[] {
  try {
    const raw = localStorage.getItem(`${LOCAL_FRIENDS_KEY_PREFIX}${userId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalFriends(userId: string, entries: FriendEntry[]): void {
  try {
    localStorage.setItem(`${LOCAL_FRIENDS_KEY_PREFIX}${userId}`, JSON.stringify(entries));
  } catch {
    // ignore
  }
}

export async function listFriends(userId: string): Promise<FriendEntry[]> {
  if (!isSupabaseConfigured) {
    return loadLocalFriends(userId);
  }

  const supabase = getSupabaseClient();
  if (!supabase) return [];

  const { data: rows, error } = await supabase
    .from('friendships')
    .select('id, requester_id, addressee_id, status')
    .or(`requester_id.eq.${userId},addressee_id.eq.${userId}`);

  if (error || !rows || rows.length === 0) return [];

  const otherIds = rows.map((r) => (r.requester_id === userId ? r.addressee_id : r.requester_id));

  const [{ data: profiles }, { data: snapshots }] = await Promise.all([
    supabase
      .from('profiles')
      .select('id, username, friend_code, avatar_dex_id, share_progress')
      .in('id', otherIds),
    supabase
      .from('friend_snapshots')
      .select('user_id, game_mode, active_region_name, remaining_lives, total_lives, progress_pct, team_preview, updated_at')
      .in('user_id', otherIds),
  ]);

  const profileMap = new Map(
    (profiles || []).map((p) => [
      p.id,
      {
        id: p.id,
        username: p.username,
        friendCode: p.friend_code,
        avatarDexId: p.avatar_dex_id ?? 25,
        shareProgress: p.share_progress ?? true,
      } as FriendProfile,
    ])
  );

  const snapMap = new Map(
    (snapshots || []).map((s) => [
      s.user_id,
      {
        userId: s.user_id,
        gameMode: s.game_mode,
        activeRegionName: s.active_region_name,
        remainingLives: s.remaining_lives ?? 0,
        totalLives: s.total_lives ?? 0,
        progressPct: s.progress_pct ?? 0,
        teamPreview: Array.isArray(s.team_preview) ? s.team_preview : [],
        updatedAt: s.updated_at,
      } as FriendSnapshot,
    ])
  );

  return rows
    .map((r): FriendEntry | null => {
      const otherId = r.requester_id === userId ? r.addressee_id : r.requester_id;
      const profile = profileMap.get(otherId);
      if (!profile) return null;
      const direction: FriendEntry['direction'] =
        r.status === 'accepted'
          ? 'accepted'
          : r.addressee_id === userId
            ? 'incoming'
            : 'outgoing';
      return {
        friendshipId: r.id,
        status: r.status as 'pending' | 'accepted',
        direction,
        profile,
        snapshot: r.status === 'accepted' ? (snapMap.get(otherId) ?? null) : null,
      };
    })
    .filter((x): x is FriendEntry => x !== null);
}

export async function sendFriendRequest(
  currentUserId: string,
  query: string
): Promise<{ ok: boolean; message: string }> {
  const clean = query.trim().replace(/^@/, '');
  if (!clean) return { ok: false, message: 'Ingresá un @usuario o código de amigo (ML-XXXX).' };

  if (!isSupabaseConfigured) {
    const existing = loadLocalFriends(currentUserId);
    if (existing.some((f) => f.profile.username.toLowerCase() === clean.toLowerCase() || f.profile.friendCode.toUpperCase() === clean.toUpperCase())) {
      return { ok: false, message: 'Ese amigo ya está en tu lista local.' };
    }
    const isCode = /^ML-[A-Z0-9]{4,}$/i.test(clean);
    const demoEntry: FriendEntry = {
      friendshipId: `local-${Date.now()}`,
      status: 'accepted',
      direction: 'accepted',
      profile: {
        id: `demo-${Date.now()}`,
        username: isCode ? `Entrenador_${clean.slice(-4).toUpperCase()}` : clean,
        friendCode: isCode ? clean.toUpperCase() : `ML-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
        avatarDexId: [6, 94, 448, 25, 658, 778][Math.floor(Math.random() * 6)],
        shareProgress: true,
      },
      snapshot: {
        userId: `demo-${Date.now()}`,
        gameMode: 'megalocker',
        activeRegionName: 'Alola',
        remainingLives: 14,
        totalLives: 42,
        progressPct: 68,
        teamPreview: [
          { species: 724, level: 48 },
          { species: 448, level: 47 },
          { species: 1000, level: 46 },
        ],
        updatedAt: new Date().toISOString(),
      },
    };
    saveLocalFriends(currentUserId, [demoEntry, ...existing]);
    return { ok: true, message: `Amigo ${demoEntry.profile.username} agregado en modo vista previa local.` };
  }

  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, message: 'Supabase no configurado.' };

  const { data: target, error: findErr } = await supabase
    .from('profiles')
    .select('id, username, friend_code')
    .or(`username.ilike.${clean},friend_code.ilike.${clean}`)
    .maybeSingle();

  if (findErr || !target) {
    return { ok: false, message: 'No encontramos ningún entrenador con ese @usuario o código.' };
  }
  if (target.id === currentUserId) {
    return { ok: false, message: 'No podés agregarte a vos mismo.' };
  }

  const { error: insertErr } = await supabase.from('friendships').insert({
    requester_id: currentUserId,
    addressee_id: target.id,
    status: 'pending',
  });

  if (insertErr) {
    return { ok: false, message: 'Ya existe una solicitud o amistad con ese usuario.' };
  }

  return { ok: true, message: `Solicitud enviada a @${target.username}.` };
}

export async function respondFriendRequest(
  currentUserId: string,
  friendshipId: string,
  accept: boolean
): Promise<boolean> {
  if (!isSupabaseConfigured) {
    const entries = loadLocalFriends(currentUserId);
    const next = accept
      ? entries.map((e) => (e.friendshipId === friendshipId ? { ...e, status: 'accepted' as const, direction: 'accepted' as const } : e))
      : entries.filter((e) => e.friendshipId !== friendshipId);
    saveLocalFriends(currentUserId, next);
    return true;
  }

  const supabase = getSupabaseClient();
  if (!supabase) return false;

  if (accept) {
    const { error } = await supabase
      .from('friendships')
      .update({ status: 'accepted', updated_at: new Date().toISOString() })
      .eq('id', friendshipId);
    return !error;
  } else {
    const { error } = await supabase.from('friendships').delete().eq('id', friendshipId);
    return !error;
  }
}

export async function removeFriend(currentUserId: string, friendshipId: string): Promise<boolean> {
  return respondFriendRequest(currentUserId, friendshipId, false);
}
