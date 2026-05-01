import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Skull, Trophy, Zap, Swords, Map, TrendingUp, Sparkles, Users, Crown, Home as HomeIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import { VictoryOverlay } from '@/components/VictoryOverlay';
import { DualChallengeDialog } from '@/components/DualChallengeDialog';
import { useDualSession } from '@/hooks/useDualSession';
import { useAuth } from '@/hooks/useAuth';
import { pushCloudSync, pauseCloudPush } from '@/hooks/useCloudSync';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { INITIAL_GLOBAL_LIVES, UNILOCKER_REGION_LIVES } from '@/types/megalocker';

export default function Dashboard() {
  const { globalState, regions, battles, isLoading, resetAll } = useMegalocker();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { session: dualSessionRaw, partnerName, partnerLives, partnerCompleted, finish: finishDual } = useDualSession();
  const [showVictory, setShowVictory] = useState(false);
  const [showChallenge, setShowChallenge] = useState(false);
  const [challengeDone, setChallengeDone] = useState(false);

  // STRICT: only treat as a Dual run if the active dual_session matches the
  // CURRENT unilocker region. Solo runs (no live session for this region) must
  // never see the dual-challenge button — even if a leftover session exists.
  const isUnilockerMode = globalState.gameMode === 'unilocker';
  const dualSession = (
    isUnilockerMode &&
    dualSessionRaw &&
    dualSessionRaw.status === 'active' &&
    dualSessionRaw.region_id === globalState.selectedRegionId &&
    (dualSessionRaw.host_id && dualSessionRaw.partner_id)
  ) ? dualSessionRaw : null;

  if (isLoading) {
    return <LoadingScreen />;
  }

  const isUnilocker = globalState.gameMode === 'unilocker';
  const variantLabel = globalState.lockVariant === 'nuzlocke' ? 'Nuzlocke' : 'Randomlocke';

  // In randomlocke mode, filter to only the selected region
  const activeRegions = isUnilocker && globalState.selectedRegionId
    ? regions.filter(r => r.id === globalState.selectedRegionId)
    : regions;
  const activeBattles = isUnilocker && globalState.selectedRegionId
    ? battles.filter(b => b.regionId === globalState.selectedRegionId)
    : battles;

  const totalCompletedBattles = activeBattles.filter(b => b.completed).length;
  const totalBattles = activeBattles.length;
  const overallProgress = totalBattles > 0 ? Math.round((totalCompletedBattles / totalBattles) * 100) : 0;
  
  const completedRegions = activeRegions.filter(r => {
    const regionBattles = activeBattles.filter(b => b.regionId === r.id);
    return regionBattles.length > 0 && regionBattles.every(b => b.completed);
  }).length;

  const currentRegion = activeRegions.find(r => {
    const regionBattles = activeBattles.filter(b => b.regionId === r.id);
    return regionBattles.some(b => !b.completed);
  });

  const ringSize = 90;
  const strokeWidth = 7;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallProgress / 100) * circumference;

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Hero Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center pt-8 pb-4 overflow-hidden"
        >
          {/* Decorative background particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
              animate={{ y: [-20, 20, -20], opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-2 left-8 w-2 h-2 rounded-full bg-primary/30"
            />
            <motion.div
              animate={{ y: [15, -15, 15], opacity: [0.15, 0.35, 0.15] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute top-6 right-12 w-1.5 h-1.5 rounded-full bg-accent/30"
            />
            <motion.div
              animate={{ y: [-10, 10, -10], opacity: [0.1, 0.25, 0.1] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
              className="absolute bottom-2 left-1/4 w-1 h-1 rounded-full bg-primary/20"
            />
          </div>

          {/* Top-right: back to Home (to switch slots) */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={async () => {
              // Pause the active slot: save progress to cloud, then clear local
              // state so the user must explicitly "Continuar" from Mis Partidas
              // to come back. "Iniciar" will then take them to /select-mode.
              try {
                if (user) {
                  toast.loading('Guardando partida...', { id: 'pause-game' });
                  await pushCloudSync(user.id);
                }
                pauseCloudPush();
                await resetAll();
                toast.success('Partida guardada', { id: 'pause-game' });
              } catch {
                toast.error('No se pudo guardar', { id: 'pause-game' });
              }
              navigate('/home');
            }}
            className="absolute top-2 right-2 z-20 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border/40 bg-card/60 backdrop-blur-sm text-xs font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            title="Volver al inicio (cambiar de partida)"
          >
            <HomeIcon size={14} />
            <span className="hidden sm:inline">Inicio</span>
          </motion.button>

          <div className="relative flex items-center justify-center gap-3 mb-2">
            <motion.div 
              className="w-11 h-11 rounded-2xl gradient-gold flex items-center justify-center shadow-lg"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ boxShadow: '0 4px 20px hsl(45 93% 58% / 0.35)' }}
            >
              <Zap className="text-primary-foreground" size={22} />
            </motion.div>
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text">
                {isUnilocker ? variantLabel : 'Megalocker'}
              </h1>
              <p className="text-muted-foreground text-xs tracking-widest uppercase">
                {isUnilocker ? `${currentRegion?.name || 'Región'}` : 'Tracker de Reto Pokémon'}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Megalocker Lost State */}
        {globalState.isMegalockerLost ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 text-center gradient-danger relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            <Skull size={48} className="mx-auto mb-4 text-danger-foreground relative z-10" />
            <h2 className="font-display text-2xl font-bold text-danger-foreground mb-2 relative z-10">
              {isUnilocker ? `¡${variantLabel} Perdido!` : '¡Megalocker Perdido!'}
            </h2>
            <p className="text-danger-foreground/80 relative z-10">
              Has agotado todas tus vidas. Ve a Ajustes para reiniciar el reto.
            </p>
          </motion.div>
        ) : (
          <>
            {/* Main Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-border/40 p-6"
              style={{
                background: 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 9%) 50%, hsl(222 47% 12%) 100%)',
                boxShadow: '0 8px 32px -8px hsl(222 47% 4% / 0.6), inset 0 1px 0 hsl(210 40% 96% / 0.04)',
              }}
            >
              {/* Subtle glow accent */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-32 h-32 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
              
              <div className="relative flex items-center gap-6">
                {/* Progress Ring */}
                <div className="relative flex-shrink-0">
                  <svg width={ringSize} height={ringSize} className="progress-ring drop-shadow-lg">
                    <defs>
                      <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="hsl(45 93% 58%)" />
                        <stop offset="100%" stopColor="hsl(38 92% 50%)" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={radius}
                      fill="none"
                      stroke="hsl(var(--secondary))"
                      strokeWidth={strokeWidth}
                      opacity={0.5}
                    />
                    <motion.circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={radius}
                      fill="none"
                      stroke="url(#ringGradient)"
                      strokeWidth={strokeWidth}
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-extrabold text-xl text-primary drop-shadow-sm">{overallProgress}%</span>
                  </div>
                </div>

                {/* Lives */}
                <div className="flex-1">
                  {isUnilocker && currentRegion ? (
                    <LivesDisplay 
                      current={currentRegion.remainingLives} 
                      max={UNILOCKER_REGION_LIVES} 
                      size="lg"
                      label="Vidas"
                    />
                  ) : (
                    <LivesDisplay 
                      current={globalState.totalLives} 
                      max={INITIAL_GLOBAL_LIVES} 
                      size="lg"
                      label="Vidas Globales"
                    />
                  )}
                </div>
              </div>
              
              {/* Stats row */}
              <div className={`relative mt-5 grid ${isUnilocker ? 'grid-cols-2' : 'grid-cols-3'} gap-2.5`}>
                {(isUnilocker ? [
                  { icon: TrendingUp, value: `${overallProgress}%`, label: 'Progreso', color: 'text-primary' },
                  { icon: Swords, value: totalCompletedBattles, suffix: `/${totalBattles}`, label: 'Combates', color: 'text-accent' },
                ] : [
                  { icon: TrendingUp, value: `${overallProgress}%`, label: 'Progreso', color: 'text-primary' },
                  { icon: Swords, value: totalCompletedBattles, suffix: `/${totalBattles}`, label: 'Combates', color: 'text-accent' },
                  { icon: Map, value: completedRegions, suffix: `/${activeRegions.length}`, label: 'Regiones', color: 'text-success' },
                ]).map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="relative text-center rounded-xl border border-border/20 p-3 overflow-hidden group"
                    style={{ background: 'linear-gradient(180deg, hsl(222 47% 16% / 0.6) 0%, hsl(222 47% 12% / 0.4) 100%)' }}
                  >
                    <stat.icon size={14} className={`${stat.color} mx-auto mb-1.5 transition-transform group-hover:scale-110`} />
                    <div className="text-lg font-display font-bold leading-none">
                      <span className={stat.color}>{stat.value}</span>
                      {stat.suffix && <span className="text-muted-foreground font-normal text-sm">{stat.suffix}</span>}
                    </div>
                    <div className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Current Region */}
            {currentRegion && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="category-divider">
                  <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-primary" />
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      Región Actual
                    </h2>
                  </div>
                </div>
                <RegionCard 
                  region={currentRegion} 
                  battles={battles.filter(b => b.regionId === currentRegion.id)} 
                />
              </motion.div>
            )}

            {/* Completed indicator */}
            {!currentRegion && totalCompletedBattles === totalBattles && totalBattles > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-6 text-center relative overflow-hidden"
              >
                <Trophy size={48} className="mx-auto mb-3 text-primary" />
                <h2 className="font-display text-2xl font-bold mb-2">
                  ¡{isUnilocker ? variantLabel : 'Megalocker'} Completado!
                </h2>
                {dualSession && !challengeDone ? (
                  <>
                    <p className="text-muted-foreground text-sm mb-4">
                      Es hora del Desafío Final contra {partnerName}. 3 batallas decidirán al ganador.
                    </p>
                    <Button onClick={() => setShowChallenge(true)} className="gradient-gold text-primary-foreground font-bold">
                      <Crown size={18} className="mr-2" />
                      Iniciar Desafío
                    </Button>
                  </>
                ) : (
                  <Button onClick={() => setShowVictory(true)} className="gradient-gold text-primary-foreground font-bold">
                    Ver Victoria
                  </Button>
                )}
              </motion.div>
            )}

            {/* Dual challenge dialog */}
            {dualSession && (
              <DualChallengeDialog
                open={showChallenge}
                onClose={() => setShowChallenge(false)}
                dualSessionId={dualSession.id}
                hostId={dualSession.host_id}
                partnerId={dualSession.partner_id}
                partnerName={partnerName || 'Rival'}
                onComplete={() => {
                  setChallengeDone(true);
                  setShowChallenge(false);
                  setShowVictory(true);
                }}
              />
            )}

            {/* Victory overlay */}
            <VictoryOverlay
              open={showVictory}
              title={isUnilocker ? `¡${variantLabel} Completado!` : '¡Megalocker Completado!'}
              subtitle={dualSession ? `Tú: ${totalCompletedBattles} · ${partnerName}: ${partnerCompleted.length}` : `${totalCompletedBattles}/${totalBattles} combates`}
              onComplete={async () => {
                if (dualSession) await finishDual();
                await resetAll();
                navigate('/home');
              }}
            />

            {/* All Regions - only in megalocker mode */}
            {!isUnilocker && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="category-divider">
                  <div className="flex items-center gap-2">
                    <Map size={14} className="text-muted-foreground" />
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      Todas las Regiones
                    </h2>
                  </div>
                </div>
                <div className="space-y-3">
                  {regions.filter(r => r.id !== currentRegion?.id).map((region, index) => (
                    <motion.div
                      key={region.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.06 }}
                    >
                      <RegionCard 
                        region={region} 
                        battles={battles.filter(b => b.regionId === region.id)} 
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
