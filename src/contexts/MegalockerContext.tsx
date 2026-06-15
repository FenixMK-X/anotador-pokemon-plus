import React, { createContext, useContext, ReactNode, useEffect } from 'react';
import { useMegalockerStorage } from '@/hooks/useMegalockerStorage';
import { GlobalState, Region, Battle, Tickets, TicketType, ActiveBuffs, Difficulty, LockVariant, WildcardResult } from '@/types/megalocker';

interface MegalockerContextType {
  globalState: GlobalState;
  regions: Region[];
  battles: Battle[];
  tickets: Tickets;
  buffs: ActiveBuffs;
  starterQueue: string[];
  isLoading: boolean;
  loseLife: (regionId: string) => Promise<void>;
  toggleBattleComplete: (battleId: string) => Promise<{ ticket: TicketType | null; wildcardsAwarded: number; championReward: boolean; unilockerWildcard: boolean; livesRecovered: number; eggAwarded: boolean }>;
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
  setGameMode: (mode: 'megalocker' | 'unilocker', regionId: string | null, difficulty?: Difficulty, lockVariant?: LockVariant, playMode?: 'solo' | 'dual') => Promise<void>;
}

const MegalockerContext = createContext<MegalockerContextType | null>(null);

export function MegalockerProvider({ children }: { children: ReactNode }) {
  const storage = useMegalockerStorage();

  // When the dual partner cancels (or we cancel from settings), reset the local game.
  useEffect(() => {
    const handler = async () => {
      if (storage.globalState.gameMode === 'unilocker') {
        await storage.resetAll();
      }
    };
    window.addEventListener('megalocker:dual-ended', handler);
    return () => window.removeEventListener('megalocker:dual-ended', handler);
  }, [storage]);

  return (
    <MegalockerContext.Provider value={storage}>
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
