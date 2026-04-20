import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import { FriendNotificationsProvider } from "@/contexts/FriendNotificationsContext";
import { GameModeRouter } from "@/components/GameModeRouter";
import { DualInvitationDialog } from "@/components/DualInvitationDialog";
import { useCloudSync } from "@/hooks/useCloudSync";

const queryClient = new QueryClient();

function CloudSyncBridge() {
  useCloudSync();
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <MegalockerProvider>
        <BrowserRouter>
          <FriendNotificationsProvider>
            <CloudSyncBridge />
            <Toaster />
            <Sonner />
            <GameModeRouter />
            <DualInvitationDialog />
          </FriendNotificationsProvider>
        </BrowserRouter>
      </MegalockerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;