import { motion } from 'framer-motion';
import { Skull, Trophy, Zap, Ticket } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import { INITIAL_GLOBAL_LIVES } from '@/types/megalocker';

export default function Dashboard() {
  const { globalState, regions, battles, tickets, isLoading } = useMegalocker();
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

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center pt-4"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="text-primary" size={28} />
            <h1 className="font-display text-3xl font-bold">Megalocker</h1>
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
            {/* Global Lives Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6"
            >
              <LivesDisplay 
                current={globalState.totalLives} 
                max={INITIAL_GLOBAL_LIVES} 
                size="lg"
                label="Vidas Globales"
              />
              
              {/* Progress stats */}
              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-display font-bold text-primary">
                    {overallProgress}%
                  </div>
                  <div className="text-xs text-muted-foreground">Progreso</div>
                </div>
                <div>
                  <div className="text-2xl font-display font-bold">
                    {totalCompletedBattles}/{totalBattles}
                  </div>
                  <div className="text-xs text-muted-foreground">Combates</div>
                </div>
                <div>
                  <div className="text-2xl font-display font-bold">
                    {completedRegions}/{regions.length}
                  </div>
                  <div className="text-xs text-muted-foreground">Regiones</div>
                </div>
              </div>
            </motion.div>

            {/* Tickets Quick Access */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              onClick={() => navigate('/tickets')}
              className="glass-card p-4 cursor-pointer active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                    <Ticket className="text-primary" size={22} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm">Premios y Tickets</h3>
                    <p className="text-muted-foreground text-xs">Gira la ruleta</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">🎟️{tickets.normal}</span>
                  <span className="text-xs text-primary">🌟{tickets.premium}</span>
                  <span className="text-xs text-accent">👑{tickets.god}</span>
                </div>
              </div>
            </motion.div>
            {currentRegion && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Región Actual
                </h2>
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
                className="glass-card p-6 text-center glow-gold"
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

            {/* Recent Regions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Regiones Recientes
              </h2>
              <div className="space-y-3">
                {regions.slice(0, 3).map((region, index) => (
                  <motion.div
                    key={region.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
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
