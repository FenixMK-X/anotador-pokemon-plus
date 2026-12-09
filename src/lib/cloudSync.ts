import { getSupabaseClient } from './supabase';
import { Capacitor } from '@capacitor/core';

export interface CloudSavePayload {
  appDataJson: string;
  teamSaveJson?: string | null;
  revision: number;
  updatedAt: string;
  deviceName: string;
}

export interface RemoteSaveRecord {
  user_id: string;
  payload: CloudSavePayload;
  revision: number;
  device_name: string;
  updated_at: string;
}

export interface FriendSnapshotInput {
  gameMode: string | null;
  activeRegionId: string | null;
  activeRegionName: string | null;
  remainingLives: number;
  totalLives: number;
  progressPct: number;
  teamPreview: Array<{ species: number; level: number; nickname?: string; shiny?: boolean }>;
}

export type SyncDecision = 'push' | 'pull' | 'conflict' | 'up-to-date';

export function getDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'Dispositivo';
  if (Capacitor.isNativePlatform()) return 'Celular (APK)';
  const ua = navigator.userAgent || '';
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return 'Celular (Web)';
  return 'PC / Escritorio';
}

/**
 * Decide la acción de sincronización comparando metadatos locales vs. nube.
 */
export function resolveCloudSyncDecision(params: {
  localRevision: number;
  localDirty: boolean;
  localHasProgress: boolean;
  cloudRevision: number | null;
}): SyncDecision {
  const { localRevision, localDirty, localHasProgress, cloudRevision } = params;

  if (cloudRevision === null) {
    return localHasProgress ? 'push' : 'up-to-date';
  }
  if (cloudRevision === localRevision) {
    return localDirty ? 'push' : 'up-to-date';
  }
  if (cloudRevision > localRevision) {
    return localDirty && localHasProgress ? 'conflict' : 'pull';
  }
  // localRevision > cloudRevision
  return 'push';
}

export function getSyncMetaKey(accountId: string): string {
  return `megalocker-sync-meta-${accountId}`;
}

export interface LocalSyncMeta {
  revision: number;
  dirty: boolean;
  lastSyncedAt: string | null;
}

export function readLocalSyncMeta(accountId: string): LocalSyncMeta {
  try {
    const raw = localStorage.getItem(getSyncMetaKey(accountId));
    if (!raw) return { revision: 0, dirty: false, lastSyncedAt: null };
    const parsed = JSON.parse(raw);
    return {
      revision: typeof parsed.revision === 'number' ? parsed.revision : 0,
      dirty: Boolean(parsed.dirty),
      lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null,
    };
  } catch {
    return { revision: 0, dirty: false, lastSyncedAt: null };
  }
}

export function writeLocalSyncMeta(accountId: string, meta: LocalSyncMeta): void {
  try {
    localStorage.setItem(getSyncMetaKey(accountId), JSON.stringify(meta));
  } catch {
    // Ignorar error de cuota de almacenamiento
  }
}

export async function pullCloudSave(userId: string): Promise<RemoteSaveRecord | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('user_saves')
    .select('user_id, payload, revision, device_name, updated_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) {
    throw error;
  }
  return (data as RemoteSaveRecord | null) ?? null;
}

export async function pushCloudSave(
  userId: string,
  payload: CloudSavePayload,
  snapshot?: FriendSnapshotInput | null
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  const { error } = await supabase.from('user_saves').upsert(
    {
      user_id: userId,
      payload,
      revision: payload.revision,
      device_name: payload.deviceName,
      updated_at: payload.updatedAt,
    },
    { onConflict: 'user_id' }
  );

  if (error) {
    throw error;
  }

  if (snapshot) {
    await supabase.from('friend_snapshots').upsert(
      {
        user_id: userId,
        game_mode: snapshot.gameMode,
        active_region_id: snapshot.activeRegionId,
        active_region_name: snapshot.activeRegionName,
        remaining_lives: snapshot.remainingLives,
        total_lives: snapshot.totalLives,
        progress_pct: snapshot.progressPct,
        team_preview: snapshot.teamPreview,
        updated_at: payload.updatedAt,
      },
      { onConflict: 'user_id' }
    );
  }
}
