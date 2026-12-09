import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { Layers, Minimize2, Move } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { openPipWindow, isDocumentPipSupported, closeActivePipWindow } from '@/lib/pipManager';
// Carga diferida: MiniHudContent arrastra la Pokédex, objetos y el lector de partidas
// (~690 kB). Así solo se descarga al abrir el HUD y no en cada pantalla.
const MiniHudContent = lazy(() => import('./MiniHudContent').then(m => ({ default: m.MiniHudContent })));

const HudLoading = () => (
  <div className="w-full h-full flex items-center justify-center text-xs text-white/50 font-mono">
    Cargando Mini-HUD…
  </div>
);
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export function HudLauncherButton({ className = "" }: { className?: string }) {
  const [pipDocBody, setPipDocBody] = useState<HTMLElement | null>(null);
  const [isInAppOverlayOpen, setIsInAppOverlayOpen] = useState(false);

  // Limpiar PiP al desmontar componente
  useEffect(() => {
    return () => {
      closeActivePipWindow();
    };
  }, []);

  const handleLaunchHud = useCallback(async () => {
    // Si ya hay un PiP activo, lo cerramos
    if (pipDocBody) {
      closeActivePipWindow();
      setPipDocBody(null);
      return;
    }

    if (isDocumentPipSupported()) {
      try {
        const win = await openPipWindow({ width: 380, height: 600 });
        if (win) {
          setPipDocBody(win.document.body);
          win.addEventListener('pagehide', () => {
            setPipDocBody(null);
          });
          toast.success('Overlay Always-on-Top activado sobre tu emulador', { icon: '🎮' });
          return;
        }
      } catch (e) {
        console.warn('Fallo al abrir PiP:', e);
      }
    }

    // Si no soporta PiP nativo o falló, activamos el widget flotante in-app o popout
    setIsInAppOverlayOpen(prev => !prev);
  }, [pipDocBody]);

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleLaunchHud}
        className={`h-8 px-2 sm:px-2.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
          pipDocBody || isInAppOverlayOpen ? 'ring-2 ring-primary bg-primary/25' : ''
        } ${className}`}
        title="Modo Overlay Flotante / Mini-HUD Gamer para Emuladores"
      >
        <Layers size={14} className="shrink-0" />
        <span className="hidden sm:inline">Mini-HUD</span>
      </Button>

      {/* Renderizado vía React Portal en la ventana Document PiP (Always-on-Top nativa del SO) */}
      {pipDocBody && createPortal(
        <div className="w-full h-full min-h-screen bg-[#070b12] text-slate-100 flex flex-col p-2 select-none">
          <Suspense fallback={<HudLoading />}>
            <MiniHudContent 
              onClose={() => {
                closeActivePipWindow();
                setPipDocBody(null);
              }} 
              isStandalone={false} 
            />
          </Suspense>
        </div>,
        pipDocBody
      )}

      {/* Widget Flotante Arrastrable In-App (para móviles o navegadores sin PiP) */}
      <AnimatePresence>
        {isInAppOverlayOpen && (
          <motion.div
            drag
            dragMomentum={false}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-20 right-4 z-[999] w-[340px] sm:w-[380px] h-[520px] shadow-2xl rounded-2xl cursor-grab active:cursor-grabbing border border-primary/40 overflow-hidden"
          >
            {/* Tirador de arrastre */}
            <div className="w-full bg-slate-950/90 px-3 py-1.5 flex items-center justify-between border-b border-white/10 text-white/50 text-[10px]">
              <div className="flex items-center gap-1.5">
                <Move size={12} />
                <span className="font-mono">Arrastrar HUD</span>
              </div>
              <button 
                onClick={() => setIsInAppOverlayOpen(false)}
                className="hover:text-white p-0.5 rounded cursor-pointer"
                title="Minimizar"
              >
                <Minimize2 size={12} />
              </button>
            </div>

            <div className="w-full h-[calc(100%-28px)]">
              <Suspense fallback={<HudLoading />}>
                <MiniHudContent onClose={() => setIsInAppOverlayOpen(false)} />
              </Suspense>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
