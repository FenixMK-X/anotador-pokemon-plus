import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter } from "react-router-dom";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import { GameModeRouter } from "@/components/GameModeRouter";
import { ReloadPrompt } from "@/components/ReloadPrompt";

const App = () => (
  <TooltipProvider>
    <MegalockerProvider>
      <Toaster />
      <Sonner />
      <ReloadPrompt />
      <BrowserRouter>
        <GameModeRouter />
      </BrowserRouter>
    </MegalockerProvider>
  </TooltipProvider>
);

export default App;