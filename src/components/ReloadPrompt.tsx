import React from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { Button } from "@/components/ui/button";
import { X, RefreshCw } from "lucide-react";

export function ReloadPrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r) {
      console.log("SW Registered: " + r);
    },
    onRegisterError(error) {
      console.log("SW registration error", error);
    },
  });

  const close = () => {
    setNeedRefresh(false);
  };

  if (!needRefresh) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] p-4 rounded-xl glass-card-elevated border border-primary/30 shadow-glow-primary flex flex-col gap-3 max-w-sm animate-in slide-in-from-bottom-8 fade-in duration-500">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg text-primary flex items-center gap-2">
            <RefreshCw className="w-5 h-5 animate-[spin_3s_linear_infinite]" />
            Actualización Disponible
          </h3>
          <p className="text-sm text-foreground/80 mt-1">
            Hay una nueva versión de la aplicación. Por favor, actualiza para aplicar los cambios.
          </p>
        </div>
        <button
          onClick={close}
          className="text-muted-foreground hover:text-white transition-colors"
          aria-label="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="flex justify-end gap-3 mt-2">
        <Button variant="outline" size="sm" onClick={close} className="border-white/10 hover:bg-white/5">
          Ignorar
        </Button>
        <Button
          size="sm"
          onClick={() => updateServiceWorker(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow-primary"
        >
          Actualizar ahora
        </Button>
      </div>
    </div>
  );
}
