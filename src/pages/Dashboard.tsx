import { motion } from 'framer-motion';
import { Skull, Trophy, Zap, Swords, Map, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import { INITIAL_GLOBAL_LIVES } from '@/types/megalocker';

export default function Dashboard() {
  const { globalState, regions, battles, isLoading } = useMegalocker();
  const navigate = useNavigate();

  if (isLoading) {
    return <LoadingScreen />;
  }

  const totalCompletedBattles = battles.filter(b => b.completed).length;
  const totalBattles = battles.length;
  const overallProgress = totalBattles > 0 ? Math.round((totalCompletedBattles / totalBattles) * 100) : 0;
  
  const completedRegions = regions.filter(r => {
    const regionBattles = battles.filter(b => b.regionId === r.id);
    return regionBattles.length > 0 && regionBattles.every(b => b.completed);
  }).length;

  // Get current region (first non-completed)
  const currentRegion = regions.find(r => {
    const regionBattles = battles.filter(b => b.regionId === r.id);
    return regionBattles.some(b => !b.completed);
  });

  // Progress ring SVG params
  const ringSize = 80;
  const strokeWidth = 6;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallProgress / 100) * circumference;

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header with gradient background */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center pt-6 pb-2"
        >
          <div className="flex items-center justify-center gap-2.5 mb-1">
            <div className="w-9 h-9 rounded-xl gradient-gold flex items-center justify-center">
              <Zap className="text-primary-foreground" size={20} />
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight">Megalocker</h1>
          </div>
          <p className="text-muted-foreground text-sm">Tracker de Reto Pokémon</p>
        </motion.div>

        {/* Megalocker Lost State */}
        {globalState.isMegalockerLost ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 text-center gradient-danger"
          >
            <Skull size={48} className="mx-auto mb-4 text-danger-foreground" />
            <h2 className="font-display text-2xl font-bold text-danger-foreground mb-2">
              ¡Megalocker Perdido!
            </h2>
            <p className="text-danger-foreground/80">
              Has agotado todas tus vidas. Ve a Ajustes para reiniciar el reto.
            </p>
          </motion.div>
        ) : (
          <>
            {/* Global Lives + Progress Ring Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card-elevated p-6"
            >
              <div className="flex items-center gap-6">
                {/* Progress Ring */}
                <div className="relative flex-shrink-0">
                  <svg width={ringSize} height={ringSize} className="progress-ring">
                    <circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={radius}
                      fill="none"
                      stroke="hsl(var(--secondary))"
                      strokeWidth={strokeWidth}
                    />
                    <motion.circle
                      cx={ringSize / 2}
                      cy={ringSize / 2}
                      r={radius}
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth={strokeWidth}
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display font-extrabold text-lg text-primary">{overallProgress}%</span>
                  </div>
                </div>

                {/* Lives */}
                <div className="flex-1">
                  <LivesDisplay 
                    current={globalState.totalLives} 
                    max={INITIAL_GLOBAL_LIVES} 
                    size="lg"
                    label="Vidas Globales"
                  />
                </div>
              </div>
              
              {/* Stats row */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="stat-card text-center">
                  <TrendingUp size={14} className="text-primary mx-auto mb-1" />
                  <div className="text-lg font-display font-bold text-primary">
                    {overallProgress}%
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Progreso</div>
                </div>
                <div className="stat-card text-center">
                  <Swords size={14} className="text-accent mx-auto mb-1" />
                  <div className="text-lg font-display font-bold">
                    {totalCompletedBattles}<span className="text-muted-foreground font-normal text-sm">/{totalBattles}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Combates</div>
                </div>
                <div className="stat-card text-center">
                  <Map size={14} className="text-success mx-auto mb-1" />
                  <div className="text-lg font-display font-bold">
                    {completedRegions}<span className="text-muted-foreground font-normal text-sm">/{regions.length}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Regiones</div>
                </div>
              </div>
            </motion.div>

            {currentRegion && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="category-divider">
                  <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    Región Actual
                  </h2>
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
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card-elevated p-6 text-center glow-gold"
              >
                <Trophy size={48} className="mx-auto mb-4 text-primary" />
                <h2 className="font-display text-2xl font-bold text-primary mb-2">
                  ¡Megalocker Completado!
                </h2>
                <p className="text-muted-foreground">
                  Has completado el reto con {globalState.totalLives} vidas restantes.
                </p>
              </motion.div>
            )}

            {/* All Regions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="category-divider">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Todas las Regiones
                </h2>
              </div>
              <div className="space-y-3">
                {regions.filter(r => r.id !== currentRegion?.id).map((region, index) => (
                  <motion.div
                    key={region.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.08 }}
                  >
                    <RegionCard 
                      region={region} 
                      battles={battles.filter(b => b.regionId === region.id)} 
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </div>
    </Layout>
  );
}
