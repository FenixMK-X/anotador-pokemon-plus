import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Skull, 
  Trophy, 
  Zap, 
  Swords, 
  Map as MapIcon, 
  TrendingUp, 
  Sparkles, 
  Egg, 
  HelpCircle, 
  BookOpen,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import { INITIAL_GLOBAL_LIVES, UNILOCKER_REGION_LIVES, BATTLE_CATEGORY_LABELS } from '@/types/megalocker';

export default function Dashboard() {
  const navigate = useNavigate();
  const { globalState, regions, battles, buffs, graveyard, randomizerData, isLoading } = useMegalocker();

  const isUnilocker = globalState.gameMode === 'unilocker';
  const [showHelpModal, setShowHelpModal] = useState(false);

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
    const completedRegionsList: typeof regions = [];

    for (const r of activeRegions) {
      const entry = byRegion.get(r.id);
      const count = entry?.list.length ?? 0;
      const done = entry?.completed ?? 0;
      totalBattles += count;
      totalCompletedBattles += done;
      if (count > 0 && done === count) {
        completedRegions++;
        completedRegionsList.push(r);
      } else if (!currentRegion && count > 0 && done < count) {
        currentRegion = r;
      }
    }

    const overallProgress = totalBattles > 0 ? Math.round((totalCompletedBattles / totalBattles) * 100) : 0;

    return { byRegion, activeRegions, totalBattles, totalCompletedBattles, completedRegions, completedRegionsList, currentRegion, overallProgress };
  }, [battles, regions, isUnilocker, globalState.selectedRegionId]);

  const { byRegion, activeRegions, totalBattles, totalCompletedBattles, completedRegions, completedRegionsList, currentRegion, overallProgress } = stats;

  // Next pending challenge for the speedrunner (Maxi)
  const nextBattle = useMemo(() => {
    if (!currentRegion) return null;
    const list = byRegion.get(currentRegion.id)?.list || [];
    return list.find(b => !b.completed) || null;
  }, [currentRegion, byRegion]);

  // Calculate advanced stats
  const topFallenSpecies = useMemo(() => {
    const counts: Record<string, number> = {};
    graveyard.forEach(p => {
      const name = p.species.toUpperCase();
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
  }, [graveyard]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const variantLabel = globalState.lockVariant === 'nuzlocke' ? 'Nuzlocke' : 'Randomlocke';

  const ringSize = 90;
  const strokeWidth = 7;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallProgress / 100) * circumference;

  return (
    <Layout>
      <div className="p-4 space-y-5">
        {/* Compact Hero Header */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center pt-2 pb-1 overflow-hidden"
        >
          <div className="relative flex items-center justify-center gap-3 mb-1">
            <motion.div 
              className="w-10 h-10 rounded-2xl gradient-gold flex items-center justify-center shadow-lg"
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{ boxShadow: '0 4px 20px hsl(45 93% 58% / 0.35)' }}
            >
              <Zap className="text-primary-foreground" size={20} />
            </motion.div>
            <div className="text-left sm:text-center">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text">
                {isUnilocker ? variantLabel : 'Megalocker'}
              </h1>
              <p className="text-muted-foreground text-[11px] sm:text-xs tracking-widest uppercase">
                {isUnilocker ? `${currentRegion?.name || 'Región'}` : 'Tracker de Reto Pokémon'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowHelpModal(true)}
              className="inline-flex items-center gap-1 ml-2 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[11px] font-medium text-muted-foreground hover:text-primary transition-all active:scale-95 cursor-pointer"
              aria-label="¿Cómo funciona el reto?"
            >
              <HelpCircle size={13} className="text-primary" />
              <span className="hidden sm:inline">¿Cómo funciona?</span>
              <span className="sm:hidden">Guía</span>
            </button>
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
          /* Responsive 2-column desktop layout (lg:grid-cols-12) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Progress, Lives, Offline Status & Death Stats */}
            <div className="lg:col-span-5 space-y-5">
              {/* Main Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="relative overflow-hidden p-5 sm:p-6 animated-border glass-card-elevated"
              >
                {/* Subtle glow accent */}
                <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/10 blur-[60px] pointer-events-none" />
                <div className="absolute -bottom-16 -left-16 w-32 h-32 rounded-full bg-accent/10 blur-[60px] pointer-events-none" />
                
                <div className="relative flex items-center gap-5 sm:gap-6 z-10">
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
                  <div className="flex-1 min-w-0">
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

                {/* Offline reassurance chip for Lucía */}
                <div className="flex items-center justify-center gap-1.5 mt-4 pt-3 border-t border-white/5 text-[11px] text-muted-foreground">
                  <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
                  <span>100% Offline • Guardado local en tu dispositivo (IndexedDB)</span>
                </div>
              </motion.div>

              {/* Iniciales del Log del Randomizer (si hay log activo con starters) */}
              {randomizerData?.active && randomizerData.starters && randomizerData.starters.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="glass-card p-4 rounded-2xl border border-amber-500/20 bg-amber-500/[0.03] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles size={14} className="text-amber-400" />
                      <h2 className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        Iniciales del Log
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('/pokedex')}
                      className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                    >
                      Ver Pokédex →
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {randomizerData.starters.slice(0, 3).map((st) => (
                      <div
                        key={st.slot}
                        className="rounded-xl bg-black/35 border border-white/10 p-2 text-center"
                      >
                        {st.speciesId && (
                          <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${st.speciesId}.png`}
                            alt={st.species}
                            className="w-12 h-12 mx-auto object-contain"
                          />
                        )}
                        <p className="text-xs font-bold text-foreground truncate">{st.species}</p>
                        {st.item && (
                          <p className="text-[9px] text-muted-foreground truncate" title={st.item}>
                            {st.item}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Advanced Stats (Lethal) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="category-divider mb-3">
                  <div className="flex items-center gap-2">
                    <Skull size={14} className="text-danger" />
                    <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Estadísticas Letales
                    </h2>
                  </div>
                </div>
                <div className="glass-card p-4 rounded-2xl">
                  <h3 className="font-display font-bold mb-3 text-xs uppercase tracking-wider text-muted-foreground">Pokémon con más bajas</h3>
                  {topFallenSpecies.length > 0 ? (
                    <div className="space-y-2.5">
                      {topFallenSpecies.map(([species, count], idx) => (
                        <div key={species} className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${idx === 0 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                              #{idx + 1}
                            </div>
                            <span className="font-medium text-sm">{species}</span>
                          </div>
                          <span className="text-danger font-bold text-xs">{count} {count === 1 ? 'baja' : 'bajas'}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-xs italic">Tu cementerio está vacío. ¡Excelente trabajo!</p>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Next Challenge, Current Region & Completed */}
            <div className="lg:col-span-7 space-y-5">
              {/* Siguiente Desafío Quick Card for Speedrunners (Maxi) */}
              {nextBattle && currentRegion && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="relative overflow-hidden p-4 rounded-2xl glass-card-elevated border border-primary/30 group"
                  style={{
                    background: 'linear-gradient(135deg, hsl(45 93% 58% / 0.08) 0%, hsl(222 47% 13%) 40%, hsl(222 47% 11%) 100%)',
                    boxShadow: '0 4px 24px -4px hsl(45 93% 58% / 0.15), inset 0 1px 0 hsl(45 93% 58% / 0.1)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary">Siguiente Desafío</span>
                    </div>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                      {currentRegion.name}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold text-base sm:text-lg text-foreground truncate group-hover:text-primary transition-colors">
                        {nextBattle.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-primary/15 text-primary border border-primary/25">
                          Nv. Límite: {nextBattle.maxLevel}
                        </span>
                        <span className="text-[11px] text-muted-foreground capitalize">
                          {BATTLE_CATEGORY_LABELS[nextBattle.category] || nextBattle.category}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate(`/region/${currentRegion.id}#next-battle`, { state: { scrollToNext: true } })}
                      className="flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl gradient-gold text-primary-foreground font-display font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                    >
                      <Swords size={14} />
                      <span>Ir a Batalla</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Current Region */}
              {currentRegion && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="category-divider mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles size={14} className="text-primary" />
                      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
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

              {/* Completed Regions Carousel */}
              {completedRegionsList.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <div className="category-divider mb-3">
                    <div className="flex items-center gap-2">
                      <Trophy size={14} className="text-primary" />
                      <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                        Regiones Completadas ({completedRegionsList.length})
                      </h2>
                    </div>
                  </div>
                  <div className="flex gap-3 overflow-x-auto pb-2 snap-x hide-scrollbar">
                    {completedRegionsList.map((region, index) => (
                      <motion.div
                        key={region.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        className="flex-shrink-0 w-[130px] snap-center cursor-pointer"
                        onClick={() => navigate(`/region/${region.id}`)}
                      >
                        <div className="glass-card-elevated p-3.5 text-center rounded-2xl glow-gold h-full flex flex-col justify-center border-primary/30 hover:border-primary/50 transition-colors">
                          <div className="text-3xl mx-auto mb-1.5 drop-shadow-md">
                            {region.icon}
                          </div>
                          <h3 className="font-display font-bold text-xs truncate">{region.name}</h3>
                          <span className="text-[10px] text-emerald-400 font-semibold mt-1">Superada ✓</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modal Guía Rápida del Reto */}
      <Dialog open={showHelpModal} onOpenChange={setShowHelpModal}>
        <DialogContent className="glass-card-elevated border-white/10 max-w-md max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold font-display text-primary">
              <BookOpen size={20} /> Guía rápida del Reto
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Todo lo que necesitas saber para avanzar en tu aventura.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3.5 text-xs text-muted-foreground mt-2 leading-relaxed">
            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <p className="font-bold text-foreground flex items-center gap-1.5">
                <span>📍</span> Regiones y Combates
              </p>
              <p>
                Avanza derrotando los líderes de gimnasio y combates clave. Cada victoria suma progreso a tu porcentaje global.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <p className="font-bold text-foreground flex items-center gap-1.5">
                <span>❤️</span> Vidas y Muerte Permanente
              </p>
              <p>
                Tus vidas son limitadas. Si caes derrotado o decides pagar el costo de reintento, pierdes 1 vida. ¡Si las vidas llegan a 0, el reto termina!
              </p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <p className="font-bold text-foreground flex items-center gap-1.5">
                <span>👥</span> Lector de Partida (.sav)
              </p>
              <p>
                En la pestaña <strong>Equipo</strong> puedes importar tu archivo <code className="text-primary font-mono">.sav</code> o <code className="text-primary font-mono">.dsv</code>. La app lee tu equipo directamente sin conexión a internet y calcula coberturas y daño.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <p className="font-bold text-foreground flex items-center gap-1.5">
                <span>🎟️</span> Tickets y Premios (Megalocker)
              </p>
              <p>
                Al vencer líderes ganas tickets para la ruleta donde puedes obtener vidas extras, revivir compañeros caídos o comodines.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
              <p className="font-bold text-foreground flex items-center gap-1.5">
                <span>🪦</span> Cementerio
              </p>
              <p>
                Rinde homenaje a los Pokémon que no sobrevivieron. Podrás dejarles un epitafio para recordar sus hazañas.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
