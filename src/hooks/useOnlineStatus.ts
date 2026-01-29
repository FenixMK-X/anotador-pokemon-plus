import { useState, useEffect, useRef } from 'react';
import { toast } from 'sonner';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      if (!isFirstRender.current) {
        toast.success('Conexión restaurada', {
          description: 'Estás de nuevo en línea',
          duration: 4000,
        });
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      if (!isFirstRender.current) {
        toast.warning('Sin conexión', {
          description: 'Estás trabajando offline. Los datos se guardan localmente.',
          duration: 5000,
        });
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Mark first render as complete
    isFirstRender.current = false;

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
