import React, { createContext, useContext, useMemo, useRef, useEffect, ReactNode } from 'react';
import { useMegalockerStorage } from '@/hooks/useMegalockerStorage';
import { useAuth } from '@/contexts/AuthContext';
import {
  getDeviceLabel,
  pullCloudSave,
  pushCloudSave,
  readLocalSyncMeta,
  resolveCloudSyncDecision,
  writeLocalSyncMeta,
  type FriendSnapshotInput,
} from '@/lib/cloudSync';
import { getTeamStorageKey } from '@/hooks/megalockerDb';
import { GlobalState, Region, Battle, Tickets, TicketType, ActiveBuffs, Difficulty, LockVariant, AlolaVariant, WildcardResult, RouletteStats, PrizeHistoryEntry, PrizeResult, FallenPokemon } from '@/types/megalocker';
import { RandomizerData } from '@/types/randomizer';
import { App as CapacitorApp } from '@capacitor/app';
import { bubble } from '@/lib/floatingBubble';
import { isNativePlatform } from '@/lib/nativeSaveManager';

interface MegalockerContextType {
  globalState: GlobalState;
  regions: Region[];
  battles: Battle[];
  tickets: Tickets;
  buffs: ActiveBuffs;
  starterQueue: string[];
  prizeHistory: PrizeHistoryEntry[];
  rouletteStats: RouletteStats;
  isLoading: boolean;
  loseLife: (regionId: string) => Promise<void>;
  toggleBattleComplete: (battleId: string) => Promise<{
    ticket: TicketType | null;
    wildcardsAwarded: number;
    championReward: boolean;
    unilockerWildcard: boolean;
    livesRecovered: number;
    revoked?: {
      ticket?: TicketType | null;
      wildcards?: number;
      lives?: number;
      unilockerWildcard?: boolean;
    } | null;
  }>;
  getBattlesForRegion: (regionId: string) => Battle[];
  getRegion: (regionId: string) => Region | undefined;
  resetAll: () => Promise<void>;
  useTicket: (ticketType: TicketType) => Promise<boolean>;
  recoverLives: (amount: number, regionId?: string) => Promise<number>;
  addBuff: (buffKey: keyof ActiveBuffs, amount: number) => Promise<void>;
  useBuff: (buffKey: keyof ActiveBuffs) => Promise<boolean>;
  useWildcard: () => Promise<WildcardResult | null>;
  pickRandomStarter: () => Promise<string | null>;
  removeStarterFromQueue: (starterId: string) => Promise<void>;
  setGameMode: (mode: 'megalocker' | 'unilocker', regionId: string | null, difficulty?: Difficulty, lockVariant?: LockVariant, alolaVariant?: AlolaVariant) => Promise<void>;
  setAlolaVariant: (variant: AlolaVariant) => Promise<void>;
  recordPrize: (prize: PrizeResult) => Promise<void>;
  graveyard: FallenPokemon[];
  addFallenPokemon: (pokemon: Omit<FallenPokemon, 'id' | 'timestamp'>) => Promise<void>;
  removeFallenPokemon: (id: string) => Promise<void>;
  updateFallenPokemon: (id: string, updates: Partial<FallenPokemon>) => Promise<void>;
  clearGraveyard: (activeRegion?: string) => Promise<void>;
  exportData: () => Promise<string | null>;
  importData: (jsonString: string) => Promise<boolean>;
  toggleCombat: (enabled: boolean) => Promise<void>;
  randomizerData: RandomizerData | null;
  loadRandomizerLog: (data: RandomizerData) => Promise<void>;
  toggleRandomizerActive: (active: boolean) => Promise<void>;
  clearRandomizerLog: () => Promise<void>;
}

const MegalockerContext = createContext<MegalockerContextType | null>(null);

export function MegalockerProvider({ children }: { children: ReactNode }) {
  const { user, activeSlotId, isSupabaseReady, isOnline, setSyncState, updateSlotSummary } = useAuth();
  const storage = useMegalockerStorage(user?.id ?? null, activeSlotId);
  const syncingRef = useRef(false);
  const hydratedAccountRef = useRef<string | null>(null);

  // Actualizar resumen del slot activo para el Hub de Partidas simultáneas
  useEffect(() => {
    if (!activeSlotId || storage.isLoading || !storage.globalState.gameMode) return;
    const totalBattles = storage.battles.length || 1;
    const completedBattles = storage.battles.filter((b) => b.completed).length;
    const activeRegion =
      storage.regions.find((r) => r.id === storage.globalState.selectedRegionId) ||
      storage.regions.find((r) => storage.battles.some((b) => b.regionId === r.id && !b.completed)) ||
      storage.regions[0];
    const remainingLives =
      storage.globalState.gameMode === 'unilocker'
        ? activeRegion?.remainingLives ?? 0
        : storage.globalState.totalLives;

    const autoName =
      storage.globalState.gameMode === 'unilocker'
        ? `Unilocker · ${activeRegion?.name || 'Región'}${storage.globalState.alolaVariant === 'expanded' && activeRegion?.id === 'alola' ? ' (Expandida)' : ''}`
        : `Megalocker · ${activeRegion?.name || 'Aventura'}`;

    updateSlotSummary(activeSlotId, {
      name: autoName,
      gameMode: storage.globalState.gameMode,
      regionId: activeRegion?.id ?? null,
      regionName: activeRegion?.name ?? null,
      alolaVariant: storage.globalState.alolaVariant,
      remainingLives,
      progressPct: Math.round((completedBattles / totalBattles) * 100),
    });
  }, [
    activeSlotId,
    storage.isLoading,
    storage.globalState.gameMode,
    storage.globalState.selectedRegionId,
    storage.globalState.totalLives,
    storage.globalState.alolaVariant,
    storage.regions,
    storage.battles,
    updateSlotSummary,
  ]);

  // Sincronización inicial al iniciar sesión o recuperar conexión (Offline-First)
  useEffect(() => {
    if (!user || !isSupabaseReady || !isOnline || storage.isLoading) return;
    if (hydratedAccountRef.current === user.id) return;

    let cancelled = false;
    hydratedAccountRef.current = user.id;

    (async () => {
      try {
        syncingRef.current = true;
        setSyncState('syncing');
        const remote = await pullCloudSave(user.id);
        if (cancelled) return;

        const meta = readLocalSyncMeta(user.id);
        const localHasProgress = Boolean(storage.globalState.gameMode);
        const decision = resolveCloudSyncDecision({
          localRevision: meta.revision,
          localDirty: meta.dirty,
          localHasProgress,
          cloudRevision: remote ? remote.revision : null,
        });

        if (decision === 'pull' && remote?.payload?.appDataJson) {
          const ok = await storage.importData(remote.payload.appDataJson);
          if (ok && remote.payload.teamSaveJson) {
            localStorage.setItem(getTeamStorageKey(user.id, activeSlotId), remote.payload.teamSaveJson);
          }
          writeLocalSyncMeta(user.id, {
            revision: remote.revision,
            dirty: false,
            lastSyncedAt: remote.updated_at,
          });
          setSyncState('synced', remote.updated_at);
        } else if (decision === 'push' || decision === 'conflict') {
          const appDataJson = await storage.exportData();
          if (appDataJson) {
            const nextRev = Math.max(meta.revision, remote?.revision ?? 0) + 1;
            const nowIso = new Date().toISOString();
            const teamSaveJson = localStorage.getItem(getTeamStorageKey(user.id, activeSlotId));
            await pushCloudSave(user.id, {
              appDataJson,
              teamSaveJson,
              revision: nextRev,
              updatedAt: nowIso,
              deviceName: getDeviceLabel(),
            });
            writeLocalSyncMeta(user.id, { revision: nextRev, dirty: false, lastSyncedAt: nowIso });
            setSyncState('synced', nowIso);
          }
        } else {
          setSyncState('synced', remote?.updated_at ?? meta.lastSyncedAt);
        }
      } catch {
        if (!cancelled) setSyncState('error');
      } finally {
        syncingRef.current = false;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user, isSupabaseReady, isOnline, storage.isLoading, storage.globalState.gameMode, storage.exportData, storage.importData, setSyncState]);

  // Reset de bandera de hidratación si cambia de cuenta o cierra sesión
  useEffect(() => {
    if (!user) {
      hydratedAccountRef.current = null;
    }
  }, [user]);

  // Sincronización automática con debounce al modificar progreso local
  useEffect(() => {
    if (!user || storage.isLoading || syncingRef.current) return;

    const meta = readLocalSyncMeta(user.id);
    writeLocalSyncMeta(user.id, { ...meta, dirty: true });

    if (!isSupabaseReady || !isOnline) {
      setSyncState(isOnline ? 'idle' : 'offline');
      return;
    }

    const timer = window.setTimeout(async () => {
      if (syncingRef.current) return;
      try {
        syncingRef.current = true;
        setSyncState('syncing');
        const appDataJson = await storage.exportData();
        if (!appDataJson) return;

        const latestMeta = readLocalSyncMeta(user.id);
        const nextRev = latestMeta.revision + 1;
        const nowIso = new Date().toISOString();
        const teamSaveJson = localStorage.getItem(getTeamStorageKey(user.id));

        let teamPreview: FriendSnapshotInput['teamPreview'] = [];
        if (teamSaveJson) {
          try {
            const parsedTeam = JSON.parse(teamSaveJson);
            if (Array.isArray(parsedTeam?.team)) {
              teamPreview = parsedTeam.team.slice(0, 6).map((m: { species: number; level: number; nickname?: string; shiny?: boolean }) => ({
                species: m.species,
                level: m.level,
                nickname: m.nickname,
                shiny: m.shiny,
              }));
            }
          } catch {
            // ignore
          }
        }

        const totalBattles = storage.battles.length || 1;
        const completedBattles = storage.battles.filter((b) => b.completed).length;
        const activeRegion =
          storage.regions.find((r) => r.id === storage.globalState.selectedRegionId) ||
          storage.regions.find((r) => storage.battles.some((b) => b.regionId === r.id && !b.completed)) ||
          storage.regions[0];

        const friendSnapshot: FriendSnapshotInput | null = user.shareProgress
          ? {
              gameMode: storage.globalState.gameMode,
              activeRegionId: activeRegion?.id ?? null,
              activeRegionName: activeRegion?.name ?? null,
              remainingLives: activeRegion?.remainingLives ?? storage.globalState.totalLives,
              totalLives: storage.globalState.totalLives,
              progressPct: Math.round((completedBattles / totalBattles) * 100),
              teamPreview,
            }
          : null;

        await pushCloudSave(
          user.id,
          {
            appDataJson,
            teamSaveJson,
            revision: nextRev,
            updatedAt: nowIso,
            deviceName: getDeviceLabel(),
          },
          friendSnapshot
        );
        writeLocalSyncMeta(user.id, { revision: nextRev, dirty: false, lastSyncedAt: nowIso });
        setSyncState('synced', nowIso);
      } catch {
        setSyncState('error');
      } finally {
        syncingRef.current = false;
      }
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [
    user,
    isSupabaseReady,
    isOnline,
    storage.isLoading,
    storage.globalState,
    storage.regions,
    storage.battles,
    storage.tickets,
    storage.buffs,
    storage.graveyard,
    storage.exportData,
    setSyncState,
  ]);

  // Memoize the context value so consumers (BottomNav, Layout, pages) only
  // re-render when actual data changes, not on every provider render.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const value = useMemo(() => storage, [
    storage.globalState,
    storage.regions,
    storage.battles,
    storage.tickets,
    storage.buffs,
    storage.starterQueue,
    storage.prizeHistory,
    storage.rouletteStats,
    storage.graveyard,
    storage.randomizerData,
    storage.isLoading,
  ]);

  // Lógica de la Burbuja Flotante
  const currentLivesRef = React.useRef(0);

  React.useEffect(() => {
    currentLivesRef.current = storage.globalState.gameMode === 'unilocker'
      ? storage.regions.find(r => r.id === storage.globalState.selectedRegionId)?.remainingLives ?? 0
      : storage.globalState.totalLives;

    bubble.update(currentLivesRef.current);
  }, [storage.globalState, storage.regions]);

  React.useEffect(() => {
    if (!isNativePlatform()) return;

    const sub = CapacitorApp.addListener('appStateChange', async ({ isActive }) => {
      const { hasPermission } = await bubble.checkPermission();
      if (!hasPermission) return;

      if (isActive) {
        bubble.hide();
      } else {
        bubble.show(currentLivesRef.current);
      }
    });

    return () => {
      sub.then(s => s.remove());
    };
  }, []);

  return (
    <MegalockerContext.Provider value={value}>
      {children}
    </MegalockerContext.Provider>
  );
}

export function useMegalocker() {
  const context = useContext(MegalockerContext);
  if (!context) {
    throw new Error('useMegalocker must be used within a MegalockerProvider');
  }
  return context;
}
