import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useMegalocker } from "@/contexts/MegalockerContext";
import { useAuth } from "@/contexts/AuthContext";
import { LoadingScreen } from "@/components/LoadingScreen";
import { motion, AnimatePresence } from "framer-motion";
import { prefetchMainRoutes } from "@/lib/prefetchRoutes";

const ModeSelectionPage = lazy(() => import("@/pages/ModeSelectionPage"));
const WelcomeAuthPage = lazy(() => import("@/pages/WelcomeAuthPage"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const RegionsPage = lazy(() => import("@/pages/RegionsPage"));
const RegionDetailPage = lazy(() => import("@/pages/RegionDetailPage"));
const NaturesPage = lazy(() => import("@/pages/NaturesPage"));
const AbilitiesPage = lazy(() => import("@/pages/AbilitiesPage"));
const SettingsPage = lazy(() => import("@/pages/SettingsPage"));
const InstallPage = lazy(() => import("@/pages/InstallPage"));
const TicketsPage = lazy(() => import("@/pages/TicketsPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const PokedexPage = lazy(() => import("@/pages/PokedexPage"));
const GraveyardPage = lazy(() => import("@/pages/GraveyardPage"));
const ReferenciaPage = lazy(() => import("@/pages/ReferenciaPage"));
const TeamPage = lazy(() => import("@/pages/TeamPage"));
const CombatPage = lazy(() => import("@/pages/CombatPage"));
const FriendsPage = lazy(() => import("@/pages/FriendsPage"));
const OverlayHudPage = lazy(() => import("@/pages/OverlayHudPage"));

const PageTransition = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.18, ease: "easeOut" }}
    className="h-full w-full"
  >
    {children}
  </motion.div>
);

export function GameModeRouter() {
  const { globalState, isLoading } = useMegalocker();
  const { user, guestModeEntered, activeSlotId, authLoading } = useAuth();
  const location = useLocation();

  // Precarga los chunks de las páginas principales en idle-time para que la
  // navegación en mobile no pase por la pantalla de carga (ver prefetchRoutes).
  useEffect(() => {
    if (!isLoading) prefetchMainRoutes();
  }, [isLoading]);

  // Si la ruta solicitada es /hud (Overlay flotante para emuladores), cargar directo sin requerir modo de juego
  if (location.pathname === '/hud') {
    return (
      <Suspense fallback={<LoadingScreen />}>
        <OverlayHudPage />
      </Suspense>
    );
  }

  if (authLoading) {
    return <LoadingScreen />;
  }

  // Paso 1 y 2: Login / Acceso inicial y Hub de Múltiples Partidas ANTES de elegir MegaLocke/UniLocke
  if ((!user && !guestModeEntered) || !activeSlotId) {
    return (
      <Suspense fallback={<LoadingScreen />}>
        <WelcomeAuthPage />
      </Suspense>
    );
  }

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      {!globalState.gameMode ? (
        <ModeSelectionPage />
      ) : (
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Dashboard /></PageTransition>} />
            {globalState.gameMode !== 'unilocker' && <Route path="/regions" element={<PageTransition><RegionsPage /></PageTransition>} />}
            <Route path="/region/:regionId" element={<PageTransition><RegionDetailPage /></PageTransition>} />
            <Route path="/referencia" element={<PageTransition><ReferenciaPage /></PageTransition>} />
            <Route path="/natures" element={<PageTransition><NaturesPage /></PageTransition>} />
            <Route path="/abilities" element={<PageTransition><AbilitiesPage /></PageTransition>} />
            <Route path="/settings" element={<PageTransition><SettingsPage /></PageTransition>} />
            <Route path="/pokedex" element={<PageTransition><PokedexPage /></PageTransition>} />
            <Route path="/team" element={<PageTransition><TeamPage /></PageTransition>} />
            <Route path="/graveyard" element={<PageTransition><GraveyardPage /></PageTransition>} />
            <Route path="/combat" element={globalState.enableCombat === true ? <PageTransition><CombatPage /></PageTransition> : <Navigate to="/" replace />} />
            <Route path="/friends" element={<PageTransition><FriendsPage /></PageTransition>} />
            {globalState.gameMode !== 'unilocker' && <Route path="/tickets" element={<PageTransition><TicketsPage /></PageTransition>} />}
            <Route path="/install" element={<PageTransition><InstallPage /></PageTransition>} />
            <Route path="/hud" element={<OverlayHudPage />} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      )}
    </Suspense>
  );
}
