import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { Play, UserRound, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { APP_VERSION } from '@/lib/version';
import { AuthForm, readLastEmail, type AuthMode } from './AuthForm';
import { PokeballMark, RegionGlow, StarterTrio, SyncStatusPill, useRandomRegion } from './AuthVisuals';

/**
 * Login para celular (Android / APK y navegador móvil):
 * pantalla completa, botones grandes en la zona del pulgar y formulario en una hoja inferior.
 */
export function MobileAuthScreen() {
  const { enterGuestMode, isOnline, isSupabaseReady } = useAuth();
  const region = useRandomRegion();
  const [sheetMode, setSheetMode] = useState<AuthMode | null>(null);
  const lastEmail = readLastEmail();
  const dragControls = useDragControls();

  // Con la hoja abierta, Escape y el botón "atrás" de Android la cierran en vez de salir de la app.
  useEffect(() => {
    if (!sheetMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetMode(null);
    };
    window.addEventListener('keydown', onKey);

    let removeBack: (() => void) | undefined;
    if (Capacitor.isNativePlatform()) {
      const handle = CapacitorApp.addListener('backButton', () => setSheetMode(null));
      removeBack = () => {
        void handle.then((h) => h.remove());
      };
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      removeBack?.();
    };
  }, [sheetMode]);

  return (
    <div
      className="relative min-h-[100dvh] w-full flex flex-col bg-background overflow-hidden"
      style={{
        paddingTop: 'max(env(safe-area-inset-top), 1.25rem)',
        paddingBottom: 'max(env(safe-area-inset-bottom), 1rem)',
      }}
    >
      <RegionGlow hue={region.hue} />

      {/* Marca */}
      <header className="relative z-10 px-6 flex items-center gap-3">
        <PokeballMark size={40} />
        <div className="leading-tight">
          <p className="font-display text-2xl font-black tracking-tight text-foreground">Megalocker</p>
          <p className="text-[11px] text-muted-foreground font-medium">Tu reto Nuzlocke, en el bolsillo</p>
        </div>
      </header>

      {/* Ilustración central */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center gap-5">
        <div className="relative flex items-center justify-center">
          <div
            className="absolute w-56 h-56 rounded-full blur-3xl opacity-50"
            style={{ background: `hsl(${region.hue} 85% 55% / 0.55)` }}
            aria-hidden="true"
          />
          <PokeballMark size={148} spin className="relative" />
        </div>

        <StarterTrio region={region} size={64} />

        <div className="space-y-2 max-w-xs">
          <h1 className="font-display text-[1.7rem] leading-tight font-black text-foreground">
            ¿Listo para tu próximo reto?
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Anotá vidas, combates y capturas de tu Nuzlocke. Funciona con o sin internet.
          </p>
        </div>

        <SyncStatusPill isOnline={isOnline} cloudReady={isSupabaseReady} />
      </main>

      {/* Zona del pulgar */}
      <footer className="relative z-10 px-5 pt-4 space-y-3">
        <button
          type="button"
          onClick={enterGuestMode}
          className="w-full h-16 rounded-3xl gradient-gold text-primary-foreground font-display text-lg font-black flex items-center justify-center gap-2.5 shadow-xl active:scale-[0.98] transition-transform cursor-pointer"
          style={{ boxShadow: '0 14px 40px hsl(45 93% 58% / 0.3)' }}
        >
          <Play size={22} className="fill-current" /> Jugar ahora
        </button>

        <button
          type="button"
          onClick={() => setSheetMode('login')}
          className="w-full h-14 rounded-3xl bg-white/[0.06] border border-white/15 text-foreground font-bold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
        >
          <UserRound size={19} />
          {lastEmail ? 'Continuar con mi cuenta' : 'Iniciar sesión o crear cuenta'}
        </button>

        <p className="text-center text-[11px] text-muted-foreground/80 px-4">
          Con una cuenta seguís la misma partida en el celular y en la PC.
        </p>
        <p className="text-center text-[10px] text-muted-foreground/50 font-mono">v{APP_VERSION}</p>
      </footer>

      {/* Hoja inferior con el formulario */}
      <AnimatePresence>
        {sheetMode && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSheetMode(null)}
            />
            <motion.div
              key="sheet"
              role="dialog"
              aria-modal="true"
              aria-label={sheetMode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] overflow-y-auto rounded-t-[2rem] border-t border-white/15 bg-[#0b1120] shadow-2xl"
              style={{ paddingBottom: 'max(env(safe-area-inset-bottom), 1.25rem)' }}
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              drag="y"
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => {
                if (info.offset.y > 120 || info.velocity.y > 600) setSheetMode(null);
              }}
            >
              {/* Solo la cabecera arrastra la hoja: así el formulario se puede desplazar sin cerrarla. */}
              <div
                className="sticky top-0 z-10 bg-[#0b1120] pt-3 pb-2 px-5 flex items-center justify-between touch-none"
                onPointerDown={(e) => dragControls.start(e)}
              >
                <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-12 h-1.5 rounded-full bg-white/20" aria-hidden="true" />
                <h2 className="font-display text-xl font-black text-foreground pt-3">
                  {sheetMode === 'login' ? 'Bienvenido de vuelta' : 'Creá tu entrenador'}
                </h2>
                <button
                  type="button"
                  onClick={() => setSheetMode(null)}
                  aria-label="Cerrar"
                  className="mt-3 w-10 h-10 rounded-full bg-white/[0.06] flex items-center justify-center text-muted-foreground cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="px-5 pt-2 pb-2">
                <AuthForm mode={sheetMode} onModeChange={setSheetMode} touch onSuccess={() => setSheetMode(null)} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
