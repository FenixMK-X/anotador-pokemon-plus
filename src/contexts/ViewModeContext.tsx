import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Capacitor } from '@capacitor/core';

export type ViewMode = 'desktop' | 'web' | 'mobile';
export type ViewModePreference = 'auto' | ViewMode;

const STORAGE_KEY = 'megalocker-view-mode';

function isTauriRuntime(): boolean {
  if (typeof window === 'undefined') return false;
  return '__TAURI__' in window || '__TAURI_INTERNALS__' in window;
}

function getViewportWidth(): number {
  if (typeof window === 'undefined') return 1280;
  return window.innerWidth;
}

function detectAutoMode(width: number): ViewMode {
  if (Capacitor.isNativePlatform() || width < 768) {
    return 'mobile';
  }
  if (isTauriRuntime() || width >= 1280) {
    return 'desktop';
  }
  return 'web';
}

function loadStoredPreference(): ViewModePreference {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'desktop' || raw === 'web' || raw === 'mobile' || raw === 'auto') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'auto';
}

interface ViewModeContextValue {
  preference: ViewModePreference;
  setPreference: (pref: ViewModePreference) => void;
  /** Entorno efectivo activo: 'desktop' (PC), 'web' (Navegador) o 'mobile' (Celular) */
  mode: ViewMode;
  /** Entorno detectado automáticamente según dispositivo/ventana */
  autoMode: ViewMode;
  /** Verdadero cuando se fuerza vista móvil desde una pantalla ancha de PC */
  isSimulatedMobile: boolean;
  isDesktop: boolean;
  isWeb: boolean;
  isMobile: boolean;
}

const ViewModeContext = createContext<ViewModeContextValue | null>(null);

export function ViewModeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreferenceState] = useState<ViewModePreference>(() => loadStoredPreference());
  const [viewportWidth, setViewportWidth] = useState<number>(() => getViewportWidth());

  useEffect(() => {
    const handleResize = () => setViewportWidth(getViewportWidth());
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const setPreference = (pref: ViewModePreference) => {
    setPreferenceState(pref);
    try {
      window.localStorage.setItem(STORAGE_KEY, pref);
    } catch {
      // ignore
    }
  };

  const value = useMemo<ViewModeContextValue>(() => {
    const autoMode = detectAutoMode(viewportWidth);
    const mode: ViewMode = preference === 'auto' ? autoMode : preference;
    const isSimulatedMobile = mode === 'mobile' && viewportWidth >= 640 && !Capacitor.isNativePlatform();

    return {
      preference,
      setPreference,
      mode,
      autoMode,
      isSimulatedMobile,
      isDesktop: mode === 'desktop',
      isWeb: mode === 'web',
      isMobile: mode === 'mobile',
    };
  }, [preference, viewportWidth]);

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
      preference: 'auto',
      setPreference: () => {},
      mode: 'desktop',
      autoMode: 'desktop',
      isSimulatedMobile: false,
      isDesktop: true,
      isWeb: false,
      isMobile: false,
    };
  }
  return ctx;
}
