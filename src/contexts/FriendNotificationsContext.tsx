import { createContext, useContext, ReactNode } from 'react';
import { useFriendNotifications } from '@/hooks/useFriendNotifications';

interface Ctx {
  unseen: number;
  clear: () => void;
}

const FriendNotificationsContext = createContext<Ctx | null>(null);

export function FriendNotificationsProvider({ children }: { children: ReactNode }) {
  const value = useFriendNotifications();
  return <FriendNotificationsContext.Provider value={value}>{children}</FriendNotificationsContext.Provider>;
}

export function useFriendNotifyCtx() {
  const ctx = useContext(FriendNotificationsContext);
  return ctx ?? { unseen: 0, clear: () => {} };
}
