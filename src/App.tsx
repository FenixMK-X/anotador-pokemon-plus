import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import { GameModeRouter } from "@/components/GameModeRouter";
import { ReloadPrompt } from "@/components/ReloadPrompt";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Capacitor } from '@capacitor/core';
import { useState, useEffect } from "react";
import { IntroScreen } from "@/components/IntroScreen";
import { bubble } from "@/lib/floatingBubble";
import { toast as sonnerToast } from "sonner";

const App = () => {
  // Comprobamos si estamos en la APK de Android (nativo). Si es así, mostramos la intro.
  const [showIntro, setShowIntro] = useState(() => Capacitor.isNativePlatform());

  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      bubble.checkPermission().then(({ hasPermission }) => {
        if (!hasPermission) {
          sonnerToast('Burbuja Flotante desactivada', {
            description: 'Necesitas otorgar el permiso de "Mostrar sobre otras apps".',
            action: {
              label: 'Activar',
              onClick: () => bubble.requestPermission()
            },
            duration: 10000,
          });
        }
      });
    }
  }, []);

  return (
    // reducedMotion="user" hace que TODOS los componentes de Framer Motion
    // respeten prefers-reduced-motion del sistema: las animaciones de
    // transformación/layout se vuelven instantáneas (mejor rendimiento y
    // accesibilidad) sin tocar cada componente individualmente.
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <TooltipProvider>
          <MegalockerProvider>
            <Toaster />
            <Sonner />
            <ReloadPrompt />
            
            {showIntro ? (
              <IntroScreen onComplete={() => setShowIntro(false)} />
            ) : (
              <BrowserRouter>
                <GameModeRouter />
              </BrowserRouter>
            )}

          </MegalockerProvider>
        </TooltipProvider>
      </ErrorBoundary>
    </MotionConfig>
  );
};

export default App;