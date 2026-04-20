import { Routes, Route, Navigate } from "react-router-dom";
import { useMegalocker } from "@/contexts/MegalockerContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import HomePage from "@/pages/HomePage";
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
import FriendsPage from "@/pages/FriendsPage";
import FriendProfilePage from "@/pages/FriendProfilePage";
import { useTrophyWatcher } from "@/hooks/useTrophyWatcher";

export function GameModeRouter() {
  const { globalState, isLoading } = useMegalocker();
  useTrophyWatcher();

  if (isLoading) {
    return <LoadingScreen />;
  }

  // No mode selected yet → show home/auth/profile/friends/select
  if (!globalState.gameMode) {
    return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/friends" element={<FriendsPage />} />
        <Route path="/friend/:friendId" element={<FriendProfilePage />} />
        <Route path="/select-mode" element={<ModeSelectionPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  const isUnilocker = globalState.gameMode === 'unilocker';

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/home" element={<HomePage />} />
      {!isUnilocker && <Route path="/regions" element={<RegionsPage />} />}
      <Route path="/region/:regionId" element={<RegionDetailPage />} />
      <Route path="/pokedata" element={<PokedataPage />} />
      <Route path="/natures" element={<PokedataPage />} />
      <Route path="/abilities" element={<PokedataPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/pokedex" element={<PokedexPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/friends" element={<FriendsPage />} />
      <Route path="/friend/:friendId" element={<FriendProfilePage />} />
      <Route path="/auth" element={<AuthPage />} />
      {/* Keep /select-mode reachable to avoid 404 flash during async setGameMode */}
      <Route path="/select-mode" element={<Navigate to="/" replace />} />
      {!isUnilocker && <Route path="/tickets" element={<TicketsPage />} />}
      <Route path="/install" element={<InstallPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
