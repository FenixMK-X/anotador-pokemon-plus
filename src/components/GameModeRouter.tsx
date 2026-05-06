import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useMegalocker } from "@/contexts/MegalockerContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import HomePage from "@/pages/HomePage";
import ModeSelectionPage from "@/pages/ModeSelectionPage";
import Dashboard from "@/pages/Dashboard";
import RegionsPage from "@/pages/RegionsPage";
import RegionDetailPage from "@/pages/RegionDetailPage";
// Pokedata is now folded into PokedexPage as a tab. Old routes redirect there.
import SettingsPage from "@/pages/SettingsPage";
import InstallPage from "@/pages/InstallPage";
import TicketsPage from "@/pages/TicketsPage";
import NotFound from "@/pages/NotFound";
import PokedexPage from "@/pages/PokedexPage";
import ProfilePage from "@/pages/ProfilePage";
import AuthPage from "@/pages/AuthPage";
import FriendsPage from "@/pages/FriendsPage";
import FriendProfilePage from "@/pages/FriendProfilePage";
import SlotsPage from "@/pages/SlotsPage";
import { useTrophyWatcher } from "@/hooks/useTrophyWatcher";

export function GameModeRouter() {
  const { globalState, isLoading } = useMegalocker();
  const location = useLocation();
  useTrophyWatcher();

  const Page = ({ children }: { children: React.ReactNode }) => (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );

  if (isLoading) {
    return <LoadingScreen />;
  }

  // No mode selected yet → show home/auth/profile/friends/select
  if (!globalState.gameMode) {
    return (
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><HomePage /></Page>} />
          <Route path="/home" element={<Page><HomePage /></Page>} />
          <Route path="/auth" element={<Page><AuthPage /></Page>} />
          <Route path="/profile" element={<Page><ProfilePage /></Page>} />
          <Route path="/friends" element={<Page><FriendsPage /></Page>} />
          <Route path="/friend/:friendId" element={<Page><FriendProfilePage /></Page>} />
          <Route path="/slots" element={<Page><SlotsPage /></Page>} />
          <Route path="/select-mode" element={<Page><ModeSelectionPage /></Page>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    );
  }

  const isUnilocker = globalState.gameMode === 'unilocker';

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page><Dashboard /></Page>} />
        <Route path="/home" element={<Page><HomePage /></Page>} />
        {!isUnilocker && <Route path="/regions" element={<Page><RegionsPage /></Page>} />}
        <Route path="/region/:regionId" element={<Page><RegionDetailPage /></Page>} />
        <Route path="/pokedata" element={<Navigate to="/pokedex?tab=natures" replace />} />
        <Route path="/natures" element={<Navigate to="/pokedex?tab=natures" replace />} />
        <Route path="/abilities" element={<Navigate to="/pokedex?tab=abilities" replace />} />
        <Route path="/settings" element={<Page><SettingsPage /></Page>} />
        <Route path="/pokedex" element={<Page><PokedexPage /></Page>} />
        <Route path="/profile" element={<Page><ProfilePage /></Page>} />
        <Route path="/friends" element={<Page><FriendsPage /></Page>} />
        <Route path="/friend/:friendId" element={<Page><FriendProfilePage /></Page>} />
        <Route path="/slots" element={<Page><SlotsPage /></Page>} />
        <Route path="/auth" element={<Page><AuthPage /></Page>} />
        <Route path="/select-mode" element={<Navigate to="/" replace />} />
        {!isUnilocker && <Route path="/tickets" element={<Page><TicketsPage /></Page>} />}
        <Route path="/install" element={<Page><InstallPage /></Page>} />
        <Route path="*" element={<Page><NotFound /></Page>} />
      </Routes>
    </AnimatePresence>
  );
}
