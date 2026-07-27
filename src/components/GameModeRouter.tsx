import { Routes, Route, useLocation } from "react-router-dom";
import { useMegalocker } from "@/contexts/MegalockerContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import { motion, AnimatePresence } from "framer-motion";
import ModeSelectionPage from "@/pages/ModeSelectionPage";
import Dashboard from "@/pages/Dashboard";
import RegionsPage from "@/pages/RegionsPage";
import RegionDetailPage from "@/pages/RegionDetailPage";
import NaturesPage from "@/pages/NaturesPage";
import AbilitiesPage from "@/pages/AbilitiesPage";
import SettingsPage from "@/pages/SettingsPage";
import InstallPage from "@/pages/InstallPage";
import TicketsPage from "@/pages/TicketsPage";
import NotFound from "@/pages/NotFound";
import PokedexPage from "@/pages/PokedexPage";
import ReferenciaPage from "@/pages/ReferenciaPage";

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -15 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="h-full w-full"
  >
    {children}
  </motion.div>
);

export function GameModeRouter() {
  const { globalState, isLoading } = useMegalocker();
  const location = useLocation();

  if (isLoading) {
    return <LoadingScreen />;
  }

  // No mode selected yet → show selection screen
  if (!globalState.gameMode) {
    return <ModeSelectionPage />;
  }

  const isUnilocker = globalState.gameMode === 'unilocker';

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Dashboard /></PageTransition>} />
        {!isUnilocker && <Route path="/regions" element={<PageTransition><RegionsPage /></PageTransition>} />}
        <Route path="/region/:regionId" element={<PageTransition><RegionDetailPage /></PageTransition>} />
        <Route path="/referencia" element={<PageTransition><ReferenciaPage /></PageTransition>} />
        <Route path="/natures" element={<PageTransition><NaturesPage /></PageTransition>} />
        <Route path="/abilities" element={<PageTransition><AbilitiesPage /></PageTransition>} />
        <Route path="/settings" element={<PageTransition><SettingsPage /></PageTransition>} />
        <Route path="/pokedex" element={<PageTransition><PokedexPage /></PageTransition>} />
        {!isUnilocker && <Route path="/tickets" element={<PageTransition><TicketsPage /></PageTransition>} />}
        <Route path="/install" element={<PageTransition><InstallPage /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}