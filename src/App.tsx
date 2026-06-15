import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import { GameModeRouter } from "@/components/GameModeRouter";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <MegalockerProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <Toaster />
          <Sonner />
          <GameModeRouter />
        </BrowserRouter>
      </MegalockerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
