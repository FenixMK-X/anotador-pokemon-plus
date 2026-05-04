import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Heart, Minus, Shield, Ticket, Trophy, Swords, ChevronUp, Sparkles } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { BattleItem } from '@/components/BattleItem';
import { LoadingScreen } from '@/components/LoadingScreen';
import { StarterRevealAnimation } from '@/components/StarterRevealAnimation';
import { BattleChallengeDialog } from '@/components/BattleChallengeDialog';
import { ChallengeBattlePicker } from '@/components/ChallengeBattlePicker';
import { BattleInvitationDialog } from '@/components/BattleInvitationDialog';
import { BattleWaitingDialog } from '@/components/BattleWaitingDialog';
import { useDualSession } from '@/hooks/useDualSession';
import { useIncomingBattleChallenge } from '@/hooks/useIncomingBattleChallenge';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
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
import { getStarterById, StarterPokemon } from '@/data/starters';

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
    starterQueue,
    useBuff,
    useWildcard,
    isLoading 
  } = useMegalocker();
  const [showLoseLifeDialog, setShowLoseLifeDialog] = useState(false);
  const [revealStarter, setRevealStarter] = useState<StarterPokemon | null>(null);
  const [challengeBattleId, setChallengeBattleId] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const { session: dualSessionRaw, partnerName } = useDualSession();
  const { user } = useAuth();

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

  // Group battles by category
  const battlesByCategory = battles.reduce((acc, battle) => {
    if (!acc[battle.category]) {
      acc[battle.category] = [];
    }
    acc[battle.category].push(battle);
    return acc;
  }, {} as Record<BattleCategory, typeof battles>);

  const categoryOrder: BattleCategory[] = ['gym', 'dominant', 'kahuna', 'elite', 'champion'];
  const sortedCategories = categoryOrder.filter(cat => battlesByCategory[cat]?.length > 0);

  const isRegionComplete = battles.length > 0 && battles.every(b => b.completed);
  const completedCount = battles.filter(b => b.completed).length;
  const progress = battles.length > 0 ? Math.round((completedCount / battles.length) * 100) : 0;

  const hasLeagueBattles = battles.some(b => b.category === 'elite' || b.category === 'champion');
  const isUnilocker = globalState.gameMode === 'unilocker';

  // Single "Retar" button + auto-open dialog only in true Dual mode for THIS region
  const dualSession = (
    isUnilocker &&
    dualSessionRaw &&
    dualSessionRaw.status === 'active' &&
    dualSessionRaw.region_id === region.id
  ) ? dualSessionRaw : null;
  const isDualMode = !!dualSession;
  const { incoming, dismiss: dismissIncoming, acceptInvitation, rejectInvitation } =
    useIncomingBattleChallenge(dualSession?.id ?? null);

  // Distinguish: am I the initiator waiting, or the recipient being asked?
  const incomingIsForMe = !!incoming && incoming.initiator_id !== user?.id && !incoming.accepted;
  const incomingIsMine = !!incoming && incoming.initiator_id === user?.id && !incoming.accepted;
  const acceptedChallenge = incoming?.accepted ? incoming : null;

  // Effective battle to show in dialog only when the challenge is accepted by both.
  const effectiveBattleId = acceptedChallenge?.battle_id ?? null;
  const challengeBattle = effectiveBattleId ? battles.find(b => b.id === effectiveBattleId) : null;
  const incomingBattle = incoming ? battles.find(b => b.id === incoming.battle_id) : null;
  const myPendingBattle = incomingIsMine && incoming ? battles.find(b => b.id === incoming.battle_id) : null;

  const BUFF_DISPLAY: { key: keyof ActiveBuffs; emoji: string; label: string; leagueOnly?: boolean }[] = [
    { key: 'extraCaptures', emoji: '🎯', label: 'Capturas extra' },
    { key: 'revives', emoji: '✨', label: 'Revivir Pokémon' },
    { key: 'leagueRevives', emoji: '⚔️', label: 'Revivir (Liga/Campeón)', leagueOnly: true },
    { key: 'extraCaptureRoutes', emoji: '🗺️', label: 'Captura extra (rutas)' },
    { key: 'wildcards', emoji: '🃏', label: 'Comodines' },
    { key: 'wipeouts', emoji: '🔄', label: 'Wipeos' },
  ];

  const activeBuffs = BUFF_DISPLAY.filter(b => buffs[b.key] > 0 && (!b.leagueOnly || hasLeagueBattles));

  const handleUseBuff = async (key: keyof ActiveBuffs, label: string) => {
    if (key === 'wildcards') {
      // Wildcards use special random logic
      const result = await useWildcard();
      if (!result) return;
      if (result.effect === 'revive') {
        toast.success('✨ ¡Revivir Pokémon obtenido!', { description: 'Comodín usado: revivir', duration: 4000 });
      } else if (result.effect === 'extra_capture') {
        toast.success('🎯 ¡Captura extra obtenida!', { description: 'Comodín usado: captura extra', duration: 4000 });
      } else if (result.effect === 'starter' && result.starterId) {
        const starter = getStarterById(result.starterId);
        if (starter) {
          setRevealStarter(starter);
        }
      }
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
                <p className="text-muted-foreground text-[11px]">Revivir, captura extra o inicial</p>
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

        {/* Starter Queue Info */}
        {starterQueue.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="flex items-center gap-2 text-xs text-muted-foreground bg-secondary/30 rounded-lg px-3 py-2"
          >
            <Sparkles size={12} className="text-accent/60" />
            <span>Iniciales disponibles: <span className="font-bold text-foreground">{starterQueue.length}</span></span>
          </motion.div>
        )}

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
                
                <div className="flex items-center gap-2">
                  {isDualMode && (
                    <motion.button
                      onClick={() => setPickerOpen(true)}
                      title={`Retar a ${partnerName ?? 'tu compañero'}`}
                      initial={{ opacity: 0, scale: 0.8, y: -6 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                      whileHover={{ scale: 1.06, y: -1 }}
                      whileTap={{ scale: 0.94 }}
                      className="relative flex items-center gap-1.5 h-9 px-3 rounded-xl bg-warning/15 text-warning border border-warning/50 overflow-hidden group"
                      style={{ boxShadow: '0 0 0 0 hsl(var(--warning) / 0.4)' }}
                    >
                      <span
                        className="pointer-events-none absolute inset-0 rounded-xl"
                        style={{
                          animation: 'pulse-glow 2.4s ease-in-out infinite',
                          boxShadow: '0 0 14px hsl(var(--warning) / 0.45)',
                        }}
                      />
                      <motion.span
                        className="relative flex items-center"
                        animate={{ rotate: [0, -12, 12, -8, 8, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
                      >
                        <Swords size={14} />
                      </motion.span>
                      <span className="relative text-xs font-bold tracking-wide">Retar</span>
                    </motion.button>
                  )}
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
                        toast.success(`❤️ +${result.livesRecovered} vidas recuperadas`, {
                          description: 'Recompensa por victoria en Unilocker',
                          duration: 3000,
                        });
                      }
                      if (result.unilockerWildcard) {
                        toast.success('🃏 ¡Comodín obtenido! Revivir, captura extra o inicial', {
                          duration: 4000,
                          description: 'Recompensa por combate importante',
                        });
                      }
                      if (result.championReward) {
                        toast.success('👑 ¡Campeón derrotado! +5 vidas globales y +1 comodín', {
                          duration: 6000,
                          description: 'Recompensa especial por vencer al Campeón',
                        });
                      }
                      if (result.ticket) {
                        const labels = { normal: '🎟️ Ticket Normal', premium: '🌟 Ticket Premium', god: '👑 Ticket God' };
                        toast.success(`¡Has conseguido un ${labels[result.ticket]}!`, { duration: 4000 });
                      }
                      if (result.wildcardsAwarded > 0) {
                        toast('🃏 ¡Vidas al máximo! Reset a 50 + comodín', {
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

      {/* Floating Next Battle Bubble */}
      <AnimatePresence>
        {nextBattle && !isRegionComplete && (
          <motion.button
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            onClick={scrollToNextBattle}
            className="fixed bottom-20 right-4 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 active:scale-95 transition-transform"
          >
            <Swords size={16} />
            <div className="text-left">
              <p className="text-[10px] font-medium opacity-70">Siguiente</p>
              <p className="text-xs font-bold leading-tight">{nextBattle.name}</p>
            </div>
            <ChevronUp size={14} className="opacity-60" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Starter Reveal Animation */}
      <AnimatePresence>
        {revealStarter && (
          <StarterRevealAnimation
            starter={revealStarter}
            onClose={() => setRevealStarter(null)}
          />
        )}
      </AnimatePresence>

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

      {/* Battle picker (Dual mode only) — sends invitation, doesn't open dialog yet */}
      {dualSession && (
        <ChallengeBattlePicker
          open={pickerOpen}
          onClose={() => setPickerOpen(false)}
          battles={battles}
          partnerName={partnerName || 'tu compañero'}
          onPick={async (id) => {
            if (!user) return;
            // Block if there's already an active challenge in this session.
            const { data: existingActive } = await supabase
              .from('dual_battle_challenges')
              .select('id')
              .eq('dual_session_id', dualSession.id)
              .eq('status', 'active')
              .limit(1);
            if (existingActive && existingActive.length > 0) {
              toast.error('Ya hay un reto activo', { description: 'Espera a que termine antes de enviar otro.' });
              return;
            }
            // Clean previous finished challenge for this battle.
            await supabase
              .from('dual_battle_challenges')
              .delete()
              .eq('dual_session_id', dualSession.id)
              .eq('battle_id', id);
            const { error } = await supabase.from('dual_battle_challenges').insert({
              dual_session_id: dualSession.id,
              battle_id: id,
              host_id: dualSession.host_id,
              partner_id: dualSession.partner_id,
              initiator_id: user.id,
              accepted: false,
            });
            if (error) {
              toast.error('No se pudo enviar el reto', { description: error.message });
              return;
            }
            toast.success('Reto enviado — esperando respuesta');
          }}
        />
      )}

      {/* Recipient: invitation prompt */}
      {dualSession && incomingIsForMe && incomingBattle && (
        <BattleInvitationDialog
          open
          battleName={incomingBattle.name}
          initiatorName={partnerName || 'Tu rival'}
          onAccept={() => acceptInvitation(incoming!.id)}
          onReject={() => rejectInvitation(incoming!.id)}
        />
      )}

      {/* Initiator: waiting screen */}
      {dualSession && incomingIsMine && myPendingBattle && (
        <BattleWaitingDialog
          open
          battleName={myPendingBattle.name}
          partnerName={partnerName || 'tu rival'}
          onCancel={() => rejectInvitation(incoming!.id)}
        />
      )}

      {/* Both accepted → real battle dialog */}
      {dualSession && challengeBattle && acceptedChallenge && (
        <BattleChallengeDialog
          open
          onClose={() => {
            setChallengeBattleId(null);
            dismissIncoming(acceptedChallenge.id);
          }}
          dualSessionId={dualSession.id}
          battleId={challengeBattle.id}
          battleName={challengeBattle.name}
          hostId={dualSession.host_id}
          partnerId={dualSession.partner_id}
          partnerName={partnerName || 'Rival'}
        />
      )}
    </Layout>
  );
}
