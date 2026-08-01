import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BrowserRouter } from "react-router-dom";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import { GameModeRouter } from "@/components/GameModeRouter";

const App = () => (
  <TooltipProvider>
    <MegalockerProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <GameModeRouter />
      </BrowserRouter>
    </MegalockerProvider>
  </TooltipProvider>
);

export default App;