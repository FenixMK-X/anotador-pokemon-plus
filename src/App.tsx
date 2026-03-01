import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MegalockerProvider } from "@/contexts/MegalockerContext";
import Dashboard from "./pages/Dashboard";
import RegionsPage from "./pages/RegionsPage";
import RegionDetailPage from "./pages/RegionDetailPage";
import NaturesPage from "./pages/NaturesPage";
import AbilitiesPage from "./pages/AbilitiesPage";
import SettingsPage from "./pages/SettingsPage";
import InstallPage from "./pages/InstallPage";
import TicketsPage from "./pages/TicketsPage";
import NotFound from "./pages/NotFound";
import PokedexPage from "./pages/PokedexPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <MegalockerProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/regions" element={<RegionsPage />} />
            <Route path="/region/:regionId" element={<RegionDetailPage />} />
            <Route path="/natures" element={<NaturesPage />} />
            <Route path="/abilities" element={<AbilitiesPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/pokedex" element={<PokedexPage />} />
            <Route path="/tickets" element={<TicketsPage />} />
            <Route path="/install" element={<InstallPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </MegalockerProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
