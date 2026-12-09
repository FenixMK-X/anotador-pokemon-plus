import React, { createContext, useContext, useMemo, ReactNode } from 'react';
import { useMegalockerStorage } from '@/hooks/useMegalockerStorage';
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
  const storage = useMegalockerStorage();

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
