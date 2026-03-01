import React, { createContext, useContext, ReactNode } from 'react';
import { useMegalockerStorage } from '@/hooks/useMegalockerStorage';
import { GlobalState, Region, Battle, Tickets, TicketType } from '@/types/megalocker';

interface MegalockerContextType {
  globalState: GlobalState;
  regions: Region[];
  battles: Battle[];
  tickets: Tickets;
  isLoading: boolean;
  loseLife: (regionId: string) => Promise<void>;
  toggleBattleComplete: (battleId: string) => Promise<void>;
  getBattlesForRegion: (regionId: string) => Battle[];
  getRegion: (regionId: string) => Region | undefined;
  resetAll: () => Promise<void>;
  useTicket: (ticketType: TicketType) => Promise<boolean>;
  recoverLives: (amount: number) => Promise<void>;
}

const MegalockerContext = createContext<MegalockerContextType | null>(null);

export function MegalockerProvider({ children }: { children: ReactNode }) {
  const storage = useMegalockerStorage();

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
