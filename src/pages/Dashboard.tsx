import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Skull, Trophy, Zap, Swords, Map as MapIcon, TrendingUp, Sparkles, Egg } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import { INITIAL_GLOBAL_LIVES, UNILOCKER_REGION_LIVES } from '@/types/megalocker';

export default function Dashboard() {
  const { globalState, regions, battles, buffs, isLoading } = useMegalocker();

  const isUnilocker = globalState.gameMode === 'unilocker';

  // Single pass: group battles by region and compute all stats at once (memoized)
  const stats = useMemo(() => {
    const byRegion = new Map<string, { list: typeof battles; completed: number }>();
    for (const b of battles) {
      let entry = byRegion.get(b.regionId);
      if (!entry) {
        entry = { list: [], completed: 0 };
        byRegion.set(b.regionId, entry);
      }
      entry.list.push(b);
      if (b.completed) entry.completed++;
    }

    const activeRegions = isUnilocker && globalState.selectedRegionId
      ? regions.filter(r => r.id === globalState.selectedRegionId)
      : regions;

    let totalBattles = 0;
    let totalCompletedBattles = 0;
    let completedRegions = 0;
    let currentRegion: typeof regions[number] | undefined;

    for (const r of activeRegions) {
      const entry = byRegion.get(r.id);
      const count = entry?.list.length ?? 0;
      const done = entry?.completed ?? 0;
      totalBattles += count;
      totalCompletedBattles += done;
      if (count > 0 && done === count) {
        completedRegions++;
      } else if (!currentRegion && count > 0 && done < count) {
        currentRegion = r;
      }
    }

    const overallProgress = totalBattles > 0 ? Math.round((totalCompletedBattles / totalBattles) * 100) : 0;

    return { byRegion, activeRegions, totalBattles, totalCompletedBattles, completedRegions, currentRegion, overallProgress };
  }, [battles, regions, isUnilocker, globalState.selectedRegionId]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const variantLabel = globalState.lockVariant === 'nuzlocke' ? 'Nuzlocke' : 'Randomlocke';
  const { byRegion, activeRegions, totalBattles, totalCompletedBattles, completedRegions, currentRegion, overallProgress } = stats;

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
              className="relative overflow-hidden p-6 animated-border glass-card-elevated"
            >
              {/* Subtle glow accent */}
              <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-[60px] pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-32 h-32 rounded-full bg-accent/10 blur-[60px] pointer-events-none" />
              
              <div className="relative flex items-center gap-6 z-10">
                {/* Progress Ring */}
                <div 
                  className="relative flex-shrink-0"
                  role="progressbar"
                  aria-valuenow={overallProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <svg width={ringSize} height={ringSize} className="progress-ring drop-shadow-lg" aria-hidden="true">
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
              <div className={`relative mt-5 grid grid-cols-2 ${isUnilocker ? 'sm:grid-cols-3' : 'sm:grid-cols-4'} gap-2.5`}>
                {(isUnilocker ? [
                  { icon: TrendingUp, value: `${overallProgress}%`, label: 'Progreso', color: 'text-primary' },
                  { icon: Swords, value: totalCompletedBattles, suffix: `/${totalBattles}`, label: 'Combates', color: 'text-accent' },
                  { icon: Egg, value: buffs.randomEggs || 0, label: 'Huevos', color: 'text-warning' },
                ] : [
                  { icon: TrendingUp, value: `${overallProgress}%`, label: 'Progreso', color: 'text-primary' },
                  { icon: Swords, value: totalCompletedBattles, suffix: `/${totalBattles}`, label: 'Combates', color: 'text-accent' },
                  { icon: MapIcon, value: completedRegions, suffix: `/${activeRegions.length}`, label: 'Regiones', color: 'text-success' },
                  { icon: Egg, value: buffs.randomEggs || 0, label: 'Huevos', color: 'text-warning' },
                ]).map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="relative text-center stat-card group"
                  >
                    <stat.icon size={16} className={`${stat.color} mx-auto mb-2 transition-all duration-300 group-hover:scale-125 group-hover:-translate-y-0.5`} />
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
                  battles={byRegion.get(currentRegion.id)?.list ?? []} 
                />
              </motion.div>
            )}

            {/* Completed indicator */}
            {!currentRegion && totalCompletedBattles === totalBattles && totalBattles > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative overflow-hidden p-8 text-center glass-card-elevated glow-gold"
              >
                <div className="absolute inset-0 shimmer pointer-events-none" />
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Trophy size={52} className="mx-auto mb-4 text-primary drop-shadow-lg" />
                </motion.div>
                <h2 className="font-display text-2xl font-bold text-primary mb-2">
                  {isUnilocker ? `¡${variantLabel} Completado!` : '¡Megalocker Completado!'}
                </h2>
                <p className="text-muted-foreground">
                  Has completado el reto con <span className="text-primary font-semibold">{globalState.totalLives}</span> vidas restantes.
                </p>
              </motion.div>
            )}

            {/* All Regions - only in megalocker mode */}
            {!isUnilocker && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="category-divider">
                  <div className="flex items-center gap-2">
                    <MapIcon size={14} className="text-muted-foreground" />
                    <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      Todas las Regiones
                    </h2>
                  </div>
                </div>
                <div className="space-y-3">
                  {activeRegions.filter(r => r.id !== currentRegion?.id).map((region, index) => (
                    <motion.div
                      key={region.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + Math.min(index, 8) * 0.05 }}
                    >
                      <RegionCard 
                        region={region} 
                        battles={byRegion.get(region.id)?.list ?? []} 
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
