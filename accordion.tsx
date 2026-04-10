import { Wifi, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { Badge } from '@/components/ui/badge';

export function OnlineStatusIndicator() {
  const isOnline = useOnlineStatus();

  return (
    <Badge 
      className={`fixed top-3 right-3 z-50 flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium transition-all duration-300 ${
        isOnline 
          ? 'bg-success/20 text-success border-success/30' 
          : 'bg-warning/20 text-warning border-warning/30'
      }`}
      variant="outline"
    >
      {isOnline ? (
        <>
          <Wifi size={12} />
          <span>Online</span>
        </>
      ) : (
        <>
          <WifiOff size={12} />
          <span>Offline</span>
        </>
      )}
    </Badge>
  );
}
