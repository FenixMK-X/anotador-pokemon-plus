import { Routes, Route } from "react-router-dom";
import { useMegalocker } from "@/contexts/MegalockerContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import ModeSelectionPage from "@/pages/ModeSelectionPage";
import Dashboard from "@/pages/Dashboard";
import RegionsPage from "@/pages/RegionsPage";
import RegionDetailPage from "@/pages/RegionDetailPage";
import PokedataPage from "@/pages/PokedataPage";
import SettingsPage from "@/pages/SettingsPage";
import InstallPage from "@/pages/InstallPage";
import TicketsPage from "@/pages/TicketsPage";
import NotFound from "@/pages/NotFound";
import PokedexPage from "@/pages/PokedexPage";
import ProfilePage from "@/pages/ProfilePage";
import AuthPage from "@/pages/AuthPage";
import { useTrophyWatcher } from "@/hooks/useTrophyWatcher";

export function GameModeRouter() {
  const { globalState, isLoading } = useMegalocker();
  useTrophyWatcher();

  if (isLoading) {
    return <LoadingScreen />;
  }

  // No mode selected yet → show selection screen
  if (!globalState.gameMode) {
    return (
      <Routes>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<ModeSelectionPage />} />
      </Routes>
    );
  }

  const isUnilocker = globalState.gameMode === 'unilocker';

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      {!isUnilocker && <Route path="/regions" element={<RegionsPage />} />}
      <Route path="/region/:regionId" element={<RegionDetailPage />} />
      <Route path="/pokedata" element={<PokedataPage />} />
      <Route path="/natures" element={<PokedataPage />} />
      <Route path="/abilities" element={<PokedataPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/pokedex" element={<PokedexPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/auth" element={<AuthPage />} />
      {!isUnilocker && <Route path="/tickets" element={<TicketsPage />} />}
      <Route path="/install" element={<InstallPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}