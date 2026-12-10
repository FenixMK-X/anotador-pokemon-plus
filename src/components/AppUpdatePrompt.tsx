import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import {
  checkForUpdate,
  isSnoozed,
  isUpdaterSupported,
  markChecked,
  openApkDownload,
  shouldAutoCheck,
  snooze,
  type UpdateInfo,
} from '@/lib/appUpdater';

/**
 * Aviso de versión nueva del APK. Solo se monta en Android nativo; en la web (PWA)
 * las actualizaciones las maneja `ReloadPrompt` con el Service Worker.
 */
export function AppUpdatePrompt() {
  const [update, setUpdate] = useState<UpdateInfo | null>(null);

  useEffect(() => {
    if (!isUpdaterSupported() || !shouldAutoCheck()) return;
    let cancelled = false;
    // Pequeña espera para no competir con la carga inicial de la app.
    const timer = window.setTimeout(async () => {
      const result = await checkForUpdate();
      if (cancelled) return;
      markChecked();
      if (result.status === 'update-available' && !isSnoozed(result.info.latest)) {
        setUpdate(result.info);
      }
    }, 4000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    if (update) snooze(update.latest);
    setUpdate(null);
  };

  return (
    <AnimatePresence>
      {update && (
        <motion.div
          role="dialog"
          aria-label="Actualización disponible"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          className="fixed inset-x-3 z-[200] rounded-3xl border border-primary/40 bg-[#0b1120]/95 backdrop-blur-xl shadow-2xl p-4"
          style={{ bottom: 'max(calc(env(safe-area-inset-bottom) + 5.5rem), 6rem)' }}
        >
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl gradient-gold flex items-center justify-center shrink-0">
              <Download size={20} className="text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-display font-black text-foreground">Nueva versión {update.latest}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Tenés la {update.current}. Se instala encima y tus partidas se conservan.
              </p>
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Cerrar"
              className="w-9 h-9 rounded-full bg-white/[0.06] flex items-center justify-center text-muted-foreground cursor-pointer shrink-0"
            >
              <X size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-3">
            <button
              type="button"
              onClick={dismiss}
              className="h-11 rounded-2xl bg-white/[0.06] border border-white/10 text-sm font-bold text-muted-foreground cursor-pointer"
            >
              Más tarde
            </button>
            <button
              type="button"
              onClick={() => openApkDownload(update.downloadUrl)}
              className="h-11 rounded-2xl gradient-gold text-primary-foreground text-sm font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download size={16} /> Descargar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
