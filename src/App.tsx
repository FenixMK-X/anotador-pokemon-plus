import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import { ViewModeProvider } from "@/contexts/ViewModeContext";
import { GameModeRouter } from "@/components/GameModeRouter";
import { ReloadPrompt } from "@/components/ReloadPrompt";
import { AppUpdatePrompt } from "@/components/AppUpdatePrompt";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Capacitor } from '@capacitor/core';
import { useState } from "react";
import { IntroScreen } from "@/components/IntroScreen";

const App = () => {
  // Comprobamos si estamos en la APK de Android (nativo). Si es así, mostramos la intro.
  const [showIntro, setShowIntro] = useState(() => Capacitor.isNativePlatform());

  return (
    // reducedMotion="user" hace que TODOS los componentes de Framer Motion
    // respeten prefers-reduced-motion del sistema: las animaciones de
    // transformación/layout se vuelven instantáneas (mejor rendimiento y
    // accesibilidad) sin tocar cada componente individualmente.
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <TooltipProvider>
          <ViewModeProvider>
            <MegalockerProvider>
              <Sonner />
              <ReloadPrompt />
              <AppUpdatePrompt />
              
              {showIntro ? (
                <IntroScreen onComplete={() => setShowIntro(false)} />
              ) : (
                <BrowserRouter>
                  <GameModeRouter />
                </BrowserRouter>
              )}

            </MegalockerProvider>
          </ViewModeProvider>
        </TooltipProvider>
      </ErrorBoundary>
    </MotionConfig>
  );
};

export default App;
