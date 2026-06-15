import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Crown, Star, Sparkles, Heart, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LoadingScreen } from '@/components/LoadingScreen';
import { RouletteWheel } from '@/components/RouletteWheel';
import { StarterRevealAnimation } from '@/components/StarterRevealAnimation';
import { TicketType, PrizeResult } from '@/types/megalocker';
import { getStarterById, StarterPokemon } from '@/data/starters';
import { toast } from 'sonner';

const TICKET_CONFIG: { type: TicketType; label: string; emoji: string; icon: typeof Ticket; colorClass: string; bgClass: string }[] = [
  { type: 'normal', label: 'Normal', emoji: '🎟️', icon: Ticket, colorClass: 'text-foreground', bgClass: 'bg-secondary' },
  { type: 'premium', label: 'Premium', emoji: '🌟', icon: Star, colorClass: 'text-primary', bgClass: 'bg-primary/15' },
  { type: 'god', label: 'God', emoji: '👑', icon: Crown, colorClass: 'text-accent', bgClass: 'bg-accent/15' },
];

export default function TicketsPage() {
  const { tickets, buffs, starterQueue, useTicket, recoverLives, addBuff, pickRandomStarter, regions, battles, isLoading } = useMegalocker();
  const navigate = useNavigate();

  const currentRegion = regions.find(r => {
    const regionBattles = battles.filter(b => b.regionId === r.id);
    return regionBattles.some(b => !b.completed);
  });
  const [activeRoulette, setActiveRoulette] = useState<TicketType | null>(null);
  const [revealStarter, setRevealStarter] = useState<StarterPokemon | null>(null);

  if (isLoading) return <LoadingScreen />;

  const handleUseTicket = async (type: TicketType) => {
    if (tickets[type] <= 0) {
      toast.error('No tienes tickets de este tipo');
      return;
    }
    const success = await useTicket(type);
    if (success) {
      setActiveRoulette(type);
    }
  };

  const handlePrizeResult = async (prize: PrizeResult) => {
    if (prize.effectType === 'starter_pokemon') {
      const starterId = await pickRandomStarter();
      if (starterId) {
        const starter = getStarterById(starterId);
        if (starter) {
          setRevealStarter(starter);
          return;
        }
      }
      toast.info('No quedan iniciales disponibles. ¡Premio convertido en captura extra!');
      await addBuff('extraCaptures', 1);
      return;
    }

    if (prize.effectType === 'recover_lives') {
      const wc = await recoverLives(prize.value, currentRegion?.id);
      toast.success(`¡+${prize.value} vidas recuperadas!`, { icon: '❤️' });
      if (wc > 0) {
        toast('🃏 ¡Vidas al máximo! Reset a 50 + comodín', {
          description: `Has recibido ${wc} comodín(es) por superar las 100 vidas`,
          duration: 5000,
        });
      }
    } else if (prize.effectType === 'extra_capture') {
      await addBuff('extraCaptures', prize.value);
      toast.success(`¡+${prize.value} captura(s) extra!`, { icon: '🎯' });
    } else if (prize.effectType === 'revive_pokemon') {
      await addBuff('revives', prize.value);
      toast.success(`¡Puedes revivir ${prize.value} Pokémon!`, { icon: '✨' });
    } else if (prize.effectType === 'revive_pokemon_league') {
      const capped = Math.min(prize.value, 6 - buffs.leagueRevives);
      if (capped > 0) {
        await addBuff('leagueRevives', capped);
        toast.success(`¡Revivir ${capped} Pokémon en Liga/Campeón!`, { icon: '⚔️' });
      }
    } else if (prize.effectType === 'extra_capture_routes') {
      await addBuff('extraCaptureRoutes', prize.value);
      toast.success(`¡Captura extra por ${prize.value} rutas!`, { icon: '🗺️' });
    } else if (prize.effectType === 'wildcard_change') {
      await addBuff('wildcards', prize.value);
      toast.success(`¡Comodín de cambio!`, { icon: '🃏' });
    } else if (prize.effectType === 'wipeout') {
      await addBuff('wipeouts', prize.value);
      toast.success(`¡Wipeo! Puedes reintentar un combate`, { icon: '🔄' });
    } else if (prize.effectType === 'nuzlocke_miracle') {
      toast.success(`🌈 ¡¡MILAGRO DEL NUZLOCKE!! Todos tus Pokémon vuelven a la vida`, { duration: 8000 });
    }
  };

  const totalTickets = tickets.normal + tickets.premium + tickets.god;

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4"
        >
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            <span>Volver</span>
          </button>
          <h1 className="font-display text-2xl font-bold flex items-center gap-3">
            <Sparkles className="text-primary" size={28} />
            Premios y Tickets
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Gana tickets al completar combates. ¡Gíralos cuando quieras!
          </p>
        </motion.div>

        {/* Total tickets summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 text-center"
        >
          <span className="text-muted-foreground text-sm">Total de tickets</span>
          <div className="font-display text-3xl font-bold text-primary mt-1">{totalTickets}</div>
        </motion.div>

        {/* Ticket cards */}
        <div className="space-y-3">
          {TICKET_CONFIG.map((config, i) => {
            const count = tickets[config.type];
            return (
              <motion.div
                key={config.type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="glass-card p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl ${config.bgClass} flex items-center justify-center`}>
                      <span className="text-2xl">{config.emoji}</span>
                    </div>
                    <div>
                      <h3 className={`font-display font-bold ${config.colorClass}`}>
                        Ticket {config.label}
                      </h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`font-display text-2xl font-bold ${config.colorClass}`}>
                      {count}
                    </span>
                    <button
                      onClick={() => handleUseTicket(config.type)}
                      disabled={count <= 0}
                      className="px-4 py-2 rounded-xl font-display font-bold text-sm gradient-gold text-primary-foreground disabled:opacity-30 active:scale-95 transition-all"
                    >
                      🎰 Girar
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Starter queue info */}
        {starterQueue.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42 }}
            className="glass-card p-4"
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">🥚</span>
              <h3 className="font-display font-bold text-sm">Iniciales disponibles</h3>
            </div>
            <p className="text-muted-foreground text-xs">
              {starterQueue.length} Pokémon inicial(es) en la cola de premios
            </p>
          </motion.div>
        )}

        {/* Ticket drop rates info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card p-4 space-y-3"
        >
          <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground">
            Probabilidad de tickets
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-lg">🏅</span>
              <div>
                <span className="font-semibold">Gimnasio / Dominante / Kahuna:</span>
                <span className="text-muted-foreground"> 60% Normal, 30% Premium, 10% God</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-lg">🛡️</span>
              <div>
                <span className="font-semibold">Alto Mando:</span>
                <span className="text-muted-foreground"> 60% Premium, 40% God</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-lg">👑</span>
              <div>
                <span className="font-semibold">Campeón:</span>
                <span className="text-muted-foreground"> No otorga tickets. Recompensa especial: +5 vidas globales + 1 comodín</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Prize info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-4 space-y-3"
        >
          <h3 className="font-display font-bold text-sm uppercase tracking-wider text-muted-foreground">
            Premios posibles
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-lg">🎟️</span>
              <div>
                <span className="font-semibold">Normal:</span>
                <span className="text-muted-foreground"> +1/2/3 vidas, captura extra, revivir pokémon. Inicial: 10%. Milagro: 0.01%</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-lg">🌟</span>
              <div>
                <span className="font-semibold text-primary">Premium:</span>
                <span className="text-muted-foreground"> +4/5/6 vidas, 2 capturas a decisión, revivir 1 (liga). Inicial: 30%. Milagro: 1%</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-lg">👑</span>
              <div>
                <span className="font-semibold text-accent">God:</span>
                <span className="text-muted-foreground"> Comodín, wipeo, revivir 2 (liga). Inicial: 45%. Milagro: 5%</span>
              </div>
            </div>
            <div className="flex items-start gap-2 mt-2 pt-2 border-t border-border/50">
              <span className="text-lg">🥚</span>
              <div>
                <span className="font-semibold text-accent">Pokémon Inicial</span>
                <span className="text-muted-foreground"> (aleatorio): Obtén un inicial de la cola regional. Se elimina al obtenerlo.</span>
              </div>
            </div>
            <div className="flex items-start gap-2 pt-1">
              <span className="text-lg">🃏</span>
              <div>
                <span className="font-semibold">Comodín:</span>
                <span className="text-muted-foreground"> Efecto aleatorio: revivir, captura extra o inicial</span>
              </div>
            </div>
            <div className="flex items-start gap-2 pt-2 border-t border-border/50">
              <span className="text-lg">🌈</span>
              <div>
                <span className="font-semibold text-warning">Milagro del Nuzlocke</span>
                <span className="text-muted-foreground"> (ultra raro): Todos los Pokémon muertos vuelven a la vida</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Roulette Modal */}
      <AnimatePresence>
        {activeRoulette && (
          <RouletteWheel
            ticketType={activeRoulette}
            currentLeagueRevives={buffs.leagueRevives}
            startersAvailable={starterQueue.length > 0}
            onResult={handlePrizeResult}
            onClose={() => setActiveRoulette(null)}
          />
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
    </Layout>
  );
}
