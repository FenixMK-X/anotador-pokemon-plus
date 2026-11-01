import { Wifi, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface OnlineStatusIndicatorProps {
  className?: string;
}

export function OnlineStatusIndicator({ className }: OnlineStatusIndicatorProps) {
  const isOnline = useOnlineStatus();

  const colorStyles = isOnline 
    ? 'bg-success/15 text-success border-success/30' 
    : 'bg-warning/15 text-warning border-warning/30';

  return (
    <Badge 
      className={cn(
        className || 'fixed top-3 right-3 z-50',
        'flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium transition-all duration-300',
        colorStyles
      )}
      variant="outline"
    >
      {isOnline ? (
        <>
          <Wifi size={11} />
          <span>Online</span>
        </>
      ) : (
        <>
          <WifiOff size={11} />
          <span>Offline</span>
        </>
      )}
    </Badge>
  );
}
