import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, Minus, Shield, Ticket, Trophy, Swords, ChevronUp, Sparkles } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { BattleItem } from '@/components/BattleItem';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { 
  BattleCategory, 
  BATTLE_CATEGORY_LABELS, 
  INITIAL_GLOBAL_LIVES,
  ActiveBuffs
} from '@/types/megalocker';

export default function RegionDetailPage() {
  const { regionId } = useParams<{ regionId: string }>();
  const navigate = useNavigate();
  const { 
    globalState, 
    getRegion, 
    getBattlesForRegion, 
    toggleBattleComplete, 
    loseLife, 
    tickets,
    buffs,
    useBuff,
    useWildcard,
    isLoading 
  } = useMegalocker();
  const [showLoseLifeDialog, setShowLoseLifeDialog] = useState(false);
  const [showWildcardModal, setShowWildcardModal] = useState(false);
  const [wildcardResult, setWildcardResult] = useState<{ effect: 'revive' | 'extra_capture' | 'random_egg' | 'shiny_charm' } | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const region = getRegion(regionId || '');
  const battles = getBattlesForRegion(regionId || '');

  if (!region) {
    return (
      <Layout>
        <div className="p-4 text-center">
          <p className="text-muted-foreground">Región no encontrada</p>
          <Button onClick={() => navigate('/regions')} className="mt-4">
            Volver a Regiones
          </Button>
        </div>
      </Layout>
    );
  }

  // Group battles by category (memoized — avoids re-grouping on every render)
  const battlesByCategory = useMemo(() => battles.reduce((acc, battle) => {
    if (!acc[battle.category]) {
      acc[battle.category] = [];
    }
    acc[battle.category].push(battle);
    return acc;
  }, {} as Record<BattleCategory, typeof battles>), [battles]);

  const sortedCategories = useMemo(() => {
    const categoryOrder: BattleCategory[] = ['gym', 'dominant', 'kahuna', 'elite', 'champion'];
    return categoryOrder.filter(cat => battlesByCategory[cat]?.length > 0);
  }, [battlesByCategory]);

  const isRegionComplete = battles.length > 0 && battles.every(b => b.completed);
  const completedCount = battles.filter(b => b.completed).length;
  const progress = battles.length > 0 ? Math.round((completedCount / battles.length) * 100) : 0;

  const hasLeagueBattles = battles.some(b => b.category === 'elite' || b.category === 'champion');
  const isUnilocker = globalState.gameMode === 'unilocker';

  const BUFF_DISPLAY: { key: keyof ActiveBuffs; emoji: string; label: string; leagueOnly?: boolean }[] = [
    { key: 'extraCaptures', emoji: '🎯', label: 'Capturas extra' },
    { key: 'revives', emoji: '✨', label: 'Revivir Pokémon' },
    { key: 'leagueRevives', emoji: '⚔️', label: 'Revivir (Liga/Campeón)', leagueOnly: true },
    { key: 'extraCaptureRoutes', emoji: '🗺️', label: 'Captura extra (rutas)' },
    { key: 'randomEggs', emoji: '🥚', label: 'Huevos Random' },
    { key: 'shinyCharms', emoji: '✨', label: 'Pokémon Shiny' },
    { key: 'wildcards', emoji: '🃏', label: 'Comodines' },
    { key: 'wipeouts', emoji: '🔄', label: 'Wipeos' },
  ];

  const activeBuffs = BUFF_DISPLAY.filter(b => buffs[b.key] > 0 && (!b.leagueOnly || hasLeagueBattles));

  const handleUseBuff = async (key: keyof ActiveBuffs, label: string) => {
    if (key === 'revives' || key === 'leagueRevives') {
      navigate('/graveyard', { state: { reviveMode: key } });
      return;
    }
    if (key === 'wildcards') {
      // Abre el modal interactivo de comodín
      setShowWildcardModal(true);
      setWildcardResult(null);
      setIsFlipping(false);
      return;
    }
    const success = await useBuff(key);
    if (success) {
      toast.success(`${label} usado`, { icon: '✅' });
    }
  };

  const nextBattle = battles.find(b => !b.completed);
  const firstUncompletedId = nextBattle?.id;

  const scrollToNextBattle = () => {
    const el = document.getElementById('next-battle');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleLoseLife = async () => {
    setShowLoseLifeDialog(false);
    await loseLife(region.id);
    
    if (isUnilocker && region.remainingLives <= 1) {
      toast.error(`¡Has perdido el ${globalState.lockVariant === 'nuzlocke' ? 'Nuzlocke' : 'Randomlocke'}!`, {
        description: 'Has agotado todas tus vidas. Ve a Ajustes para reiniciar.',
        duration: 5000,
      });
    } else if (!isUnilocker && region.remainingLives <= 0 && globalState.totalLives <= 1) {
      toast.error('¡Has perdido el Megalocker!', {
        description: 'Has agotado todas tus vidas globales. Ve a Ajustes para reiniciar.',
        duration: 5000,
      });
    }
  };

  return (
    <Layout>
      <div className="p-4 space-y-5">
        {/* Header with gradient */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4 pb-2"
        >
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span className="text-sm">Volver</span>
          </button>
          
          <div className="flex items-center gap-4">
            <div className="text-4xl w-16 h-16 rounded-2xl bg-secondary/80 flex items-center justify-center border border-border/30">
              {region.icon}
            </div>
            <div className="flex-1">
              <h1 className="font-display text-2xl font-extrabold">{region.name}</h1>
              <p className="text-muted-foreground text-sm">{region.game}</p>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-full rounded-full ${isRegionComplete ? 'gradient-gold' : 'bg-primary/70'}`}
                  />
                </div>
                <span className="text-xs font-bold text-primary">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Unilocker Wildcard Counter */}
        {isUnilocker && buffs.wildcards > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="glass-card p-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center">
                <span className="text-xl">🃏</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-sm">Comodines</h3>
                <p className="text-muted-foreground text-[11px]">Revivir, captura extra o huevo random</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold text-accent">{buffs.wildcards}</span>
              <button
                onClick={() => handleUseBuff('wildcards', 'Comodín')}
                className="px-3 py-1.5 rounded-lg font-display font-bold text-xs gradient-gold text-primary-foreground active:scale-95 transition-all"
              >
                Usar
              </button>
            </div>
          </motion.div>
        )}

        {/* Starter queue info removed */}

        {/* Lives Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card-elevated p-4"
        >
          {isRegionComplete ? (
            <motion.div 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="flex items-center justify-center gap-3 py-3"
            >
              <Trophy className="text-primary" size={28} />
              <span className="font-display font-extrabold text-xl text-primary">
                ¡Región Completada!
              </span>
              <Trophy className="text-primary" size={28} />
            </motion.div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <LivesDisplay 
                    current={region.remainingLives} 
                    max={region.startingLives} 
                    size="md"
                    label={isUnilocker ? 'Vidas' : 'Región'}
                  />
                  {!isUnilocker && (
                    <>
                      <div className="h-10 w-px bg-border/30" />
                      <LivesDisplay 
                        current={globalState.totalLives} 
                        max={INITIAL_GLOBAL_LIVES} 
                        size="md"
                        label="Globales"
                      />
                    </>
                  )}
                </div>
                
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowLoseLifeDialog(true)}
                  disabled={globalState.isMegalockerLost}
                  className="flex items-center gap-2 rounded-xl"
                >
                  <Minus size={16} />
                  <Heart size={16} />
                </Button>
              </div>
              
              <div className="mt-3 flex items-start gap-2 text-xs text-muted-foreground bg-secondary/50 rounded-lg p-2.5">
                <Shield size={14} className="flex-shrink-0 mt-0.5 text-primary/60" />
                <span>
                  {isUnilocker
                    ? `Tienes ${region.remainingLives} vidas restantes. Si llegan a 0, pierdes el reto.`
                    : region.remainingLives > 0 
                      ? `Las vidas se descuentan primero de la región (${region.remainingLives} restantes)`
                      : 'Las vidas de la región agotadas. Se descuentan de las globales.'
                  }
                </span>
              </div>
            </>
          )}
        </motion.div>

        {/* Tickets Quick Access - hidden in Unilocker */}
        {!isUnilocker && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            onClick={() => navigate('/tickets')}
            className="glass-card p-4 cursor-pointer active:scale-[0.98] transition-transform group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                  <Ticket className="text-primary" size={22} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm">Premios y Tickets</h3>
                  <p className="text-muted-foreground text-xs">Gira la ruleta</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded-full">🎟️{tickets.normal}</span>
                <span className="text-xs text-primary bg-primary/10 px-2 py-1 rounded-full">🌟{tickets.premium}</span>
                <span className="text-xs text-accent bg-accent/10 px-2 py-1 rounded-full">👑{tickets.god}</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* Active Buffs (non-wildcard for unilocker, all for megalocker) */}
        {activeBuffs.filter(b => isUnilocker ? b.key !== 'wildcards' : true).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="glass-card p-4 space-y-3"
          >
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-muted-foreground">
              Bonificaciones activas
            </h3>
            <div className="space-y-2">
              {activeBuffs.filter(b => isUnilocker ? b.key !== 'wildcards' : true).map(buff => (
                <div key={buff.key} className="flex items-center justify-between bg-secondary/30 rounded-lg p-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{buff.emoji}</span>
                    <span className="text-sm font-medium">{buff.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full text-sm">{buffs[buff.key]}</span>
                    <button
                      onClick={() => handleUseBuff(buff.key, buff.label)}
                      className="w-7 h-7 rounded-lg bg-destructive/15 text-destructive flex items-center justify-center active:scale-90 transition-transform hover:bg-destructive/25"
                    >
                      <Minus size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Battles by Category */}
        {sortedCategories.map((category, catIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + catIndex * 0.1 }}
          >
            <div className="category-divider">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">
                {BATTLE_CATEGORY_LABELS[category]}
              </h2>
            </div>
            <div className="space-y-2">
              {battlesByCategory[category].map((battle, battleIndex) => (
                <motion.div
                  key={battle.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + catIndex * 0.1 + battleIndex * 0.05 }}
                  id={battle.id === firstUncompletedId ? 'next-battle' : undefined}
                >
                  <BattleItem 
                    battle={battle} 
                    onToggle={async () => {
                      const result = await toggleBattleComplete(battle.id);
                      if (result.livesRecovered > 0) {
                        toast.success(`❤️ ${result.livesRecovered} vidas recuperadas`, {
                          duration: 4000,
                        });
                      }
                      if (result.unilockerWildcard) {
                        toast.success('🃏 ¡Comodín obtenido! Revivir, captura extra o huevo random', {
                          duration: 4000,
                          description: 'Recompensa por combate importante',
                        });
                      }
                      if (result.championReward) {
                        toast.success('👑 ¡Campeón derrotado! 5 vidas globales y 1 comodín', {
                          duration: 6000,
                          className: 'bg-primary text-primary-foreground border-primary',
                        });
                      }
                      if (result.ticket) {
                        const labels = { normal: '🎟️ Ticket Normal', premium: '🌟 Ticket Premium', god: '👑 Ticket God' };
                        toast.success(`¡Has conseguido un ${labels[result.ticket]}!`, { duration: 4000 });
                      }
                      if (result.wildcardsAwarded > 0 && !result.championReward) {
                        toast('🃏 ¡Vidas al máximo! Reset a 50 y comodín', {
                          description: `Has recibido ${result.wildcardsAwarded} comodín(es) por superar las 100 vidas`,
                          duration: 5000,
                        });
                      }
                    }} 
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>



      {/* Removed Starter Reveal Animation */}

      {/* Lose Life Confirmation Dialog */}
      <AlertDialog open={showLoseLifeDialog} onOpenChange={setShowLoseLifeDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Perder una vida?</AlertDialogTitle>
            <AlertDialogDescription>
              {isUnilocker
                ? `Se descontará de tus vidas (${region.remainingLives} restantes).`
                : region.remainingLives > 0 
                  ? `Se descontará de las vidas de ${region.name} (${region.remainingLives} restantes).`
                  : `Se descontará de las vidas globales (${globalState.totalLives} restantes).`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleLoseLife} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Perder vida
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      {/* Wildcard Modal */}
      <AnimatePresence>
        {showWildcardModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm flex flex-col items-center justify-center"
            >
              {!isFlipping && !wildcardResult && (
                <button
                  onClick={() => setShowWildcardModal(false)}
                  className="absolute -top-12 right-0 p-2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cerrar
                </button>
              )}

              <div className="text-center mb-8">
                <h2 className="font-display text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary drop-shadow-md">
                  Comodín Misterioso
                </h2>
                <p className="text-muted-foreground mt-2 font-medium">
                  {wildcardResult ? '¡Este es tu premio!' : 'Toca la carta para revelar tu premio'}
                </p>
              </div>

              {/* The Flip Card */}
              <div
                className="relative w-64 h-96 perspective-1000 cursor-pointer group"
                onClick={async () => {
                  if (isFlipping || wildcardResult) return;
                  setIsFlipping(true);
                  const result = await useWildcard();
                  if (result) {
                    setTimeout(() => {
                      setWildcardResult(result);
                      setIsFlipping(false);
                      if (result.effect === 'revive') {
                        toast.success('✨ ¡Has ganado un Revivir!', { duration: 3000 });
                      } else if (result.effect === 'extra_capture') {
                        toast.success('🎯 ¡Has ganado una Captura Extra!', { duration: 3000 });
                      } else if (result.effect === 'random_egg') {
                        toast.success('🥚 ¡Has ganado un Huevo Random!', { duration: 3000 });
                      } else if (result.effect === 'shiny_charm') {
                        toast.success('✨ ¡Has ganado un Pokémon Shiny!', { duration: 3000 });
                      }
                    }, 600);
                  } else {
                    setIsFlipping(false);
                    setShowWildcardModal(false);
                    toast.error('No tienes comodines.');
                  }
                }}
              >
                <motion.div
                  className="w-full h-full relative preserve-3d"
                  animate={{ rotateY: wildcardResult ? 180 : 0 }}
                  transition={{ duration: 0.8, type: 'spring', stiffness: 60, damping: 15 }}
                >
                  {/* Front of card (Hidden state) */}
                  <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-accent/90 to-primary/90 shadow-[0_0_30px_rgba(var(--accent),0.5)] border-2 border-white/20 flex flex-col items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_60%)]" />
                    <Sparkles className="w-24 h-24 text-white opacity-80 mb-4 animate-pulse" />
                    <span className="text-6xl">❓</span>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out" />
                  </div>

                  {/* Back of card (Revealed state) */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl glass-card-elevated border-2 border-white/30 flex flex-col items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent_70%)]" />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: wildcardResult ? 1 : 0 }}
                      transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                      className="flex flex-col items-center"
                    >
                      {wildcardResult?.effect === 'revive' && (
                        <>
                          <div className="w-28 h-28 rounded-full bg-yellow-500/20 border border-yellow-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(234,179,8,0.4)]">
                            <Heart className="w-16 h-16 text-yellow-400 fill-yellow-400" />
                          </div>
                          <h3 className="font-display font-black text-2xl text-yellow-400 text-center px-4 leading-tight">Revivir Pokémon</h3>
                        </>
                      )}
                      {wildcardResult?.effect === 'extra_capture' && (
                        <>
                          <div className="w-28 h-28 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                            <span className="text-6xl">🎯</span>
                          </div>
                          <h3 className="font-display font-black text-2xl text-green-400 text-center px-4 leading-tight">Captura Extra</h3>
                        </>
                      )}
                      {wildcardResult?.effect === 'random_egg' && (
                        <>
                          <div className="w-28 h-28 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                            <span className="text-6xl">🥚</span>
                          </div>
                          <h3 className="font-display font-black text-2xl text-purple-400 text-center px-4 leading-tight">Huevo Random</h3>
                        </>
                      )}
                      {wildcardResult?.effect === 'shiny_charm' && (
                        <>
                          <div className="w-28 h-28 rounded-full bg-sky-500/20 border border-sky-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(14,165,233,0.4)]">
                            <span className="text-6xl">✨</span>
                          </div>
                          <h3 className="font-display font-black text-2xl text-sky-400 text-center px-4 leading-tight">Pokémon Shiny</h3>
                        </>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              {/* Action Buttons after reveal */}
              <AnimatePresence>
                {wildcardResult && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 flex flex-col gap-3 w-full"
                  >
                    {wildcardResult.effect === 'revive' && (
                      <Button
                        size="lg"
                        className="w-full bg-yellow-500 text-yellow-950 hover:bg-yellow-400 font-bold text-lg"
                        onClick={() => {
                          setShowWildcardModal(false);
                          navigate('/graveyard', { state: { reviveMode: 'revives' } });
                        }}
                      >
                        Ir al Cementerio Ahora
                      </Button>
                    )}
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full border-white/20 hover:bg-white/10"
                      onClick={() => setShowWildcardModal(false)}
                    >
                      Guardar para más tarde
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
