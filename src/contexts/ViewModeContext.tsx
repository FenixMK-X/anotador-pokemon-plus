import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Capacitor } from '@capacitor/core';

export type ViewMode = 'desktop' | 'web' | 'mobile';

const LEGACY_STORAGE_KEY = 'megalocker-view-mode';

function isTauriRuntime(): boolean {
  if (typeof window === 'undefined') return false;
  return '__TAURI__' in window || '__TAURI_INTERNALS__' in window;
}

function getViewportWidth(): number {
  if (typeof window === 'undefined') return 1280;
  return window.innerWidth;
}

function detectDeviceMode(width: number): ViewMode {
  if (Capacitor.isNativePlatform() || width < 768) {
    return 'mobile';
  }
  if (isTauriRuntime()) {
    return 'desktop';
  }
  return 'web';
}

interface ViewModeContextValue {
  /** Entorno detectado automáticamente: 'desktop' (App PC .exe), 'web' (Navegador) o 'mobile' (Celular / APK) */
  mode: ViewMode;
  isDesktop: boolean;
  isWeb: boolean;
  isMobile: boolean;
}

const ViewModeContext = createContext<ViewModeContextValue | null>(null);

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [viewportWidth, setViewportWidth] = useState<number>(() => getViewportWidth());

  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }

    const handleResize = () => setViewportWidth(getViewportWidth());
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const value = useMemo<ViewModeContextValue>(() => {
    const mode = detectDeviceMode(viewportWidth);
    return {
      mode,
      isDesktop: mode === 'desktop',
      isWeb: mode === 'web',
      isMobile: mode === 'mobile',
    };
  }, [viewportWidth]);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.viewMode = value.mode;
    }
  }, [value.mode]);

  return <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>;
}

export function useViewMode(): ViewModeContextValue {
  const ctx = useContext(ViewModeContext);
  if (!ctx) {
    return {
      mode: 'web',
      isDesktop: false,
      isWeb: true,
      isMobile: false,
    };
  }
  return ctx;
}
