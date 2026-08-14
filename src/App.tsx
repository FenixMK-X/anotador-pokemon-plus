import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import { GameModeRouter } from "@/components/GameModeRouter";
import { ReloadPrompt } from "@/components/ReloadPrompt";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SpeedInsights } from "@vercel/speed-insights/react";

const App = () => (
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
          <BrowserRouter>
            <GameModeRouter />
          </BrowserRouter>
          <SpeedInsights />
        </MegalockerProvider>
      </TooltipProvider>
    </ErrorBoundary>
  </MotionConfig>
);

export default App;