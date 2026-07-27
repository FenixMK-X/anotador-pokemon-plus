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
          className="glass-card-elevated p-6 text-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <span className="text-muted-foreground text-sm font-semibold uppercase tracking-widest relative z-10">Total de tickets</span>
          <div className="font-display text-5xl font-black text-gradient bg-gradient-to-br from-primary to-primary/60 mt-2 relative z-10">{totalTickets}</div>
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
                className="glass-card-elevated p-5 relative overflow-hidden group"
              >
                <div className={`absolute -right-10 -top-10 w-32 h-32 rounded-full blur-[40px] opacity-20 transition-colors ${config.type === 'god' ? 'bg-accent' : config.type === 'premium' ? 'bg-primary' : 'bg-white'}`} />
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl ${config.bgClass} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <span className="text-3xl drop-shadow-md">{config.emoji}</span>
                    </div>
                    <div>
                      <h3 className={`font-display text-lg font-bold ${config.colorClass}`}>
                        Ticket {config.label}
                      </h3>
                      <p className="text-muted-foreground text-xs font-medium">Disponible: <span className="font-bold">{count}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => handleUseTicket(config.type)}
                      disabled={count <= 0}
                      className={`px-6 py-3 rounded-2xl font-display font-bold text-sm transition-all shadow-lg ${
                        config.type === 'god' 
                          ? 'gradient-accent text-accent-foreground glow-accent'
                          : config.type === 'premium'
                            ? 'gradient-gold text-primary-foreground glow-gold'
                            : 'bg-white/10 text-foreground border border-white/20 hover:bg-white/20'
                      } disabled:opacity-30 disabled:shadow-none active:scale-95`}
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
            className="glass-card-elevated p-5"
          >
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl drop-shadow-md">🥚</span>
              <h3 className="font-display font-bold text-base">Iniciales disponibles</h3>
            </div>
            <p className="text-muted-foreground text-sm font-medium">
              {starterQueue.length} Pokémon inicial(es) en la cola de premios
            </p>
          </motion.div>
        )}

        {/* Ticket drop rates info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card-elevated p-6 space-y-4"
        >
          <h3 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-muted-foreground/50"></span>
            Probabilidad de tickets
            <span className="flex-1 h-[1px] bg-muted-foreground/50"></span>
          </h3>
          <div className="space-y-3 text-sm font-medium">
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
              <span className="text-xl">🏅</span>
              <div>
                <span className="font-bold text-foreground">Gimnasio / Dominante / Kahuna:</span>
                <span className="text-muted-foreground block mt-0.5">60% Normal, 30% Premium, 10% God</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
              <span className="text-xl">🛡️</span>
              <div>
                <span className="font-bold text-foreground">Alto Mando:</span>
                <span className="text-muted-foreground block mt-0.5">60% Premium, 40% God</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
              <span className="text-xl">👑</span>
              <div>
                <span className="font-bold text-foreground">Campeón:</span>
                <span className="text-muted-foreground block mt-0.5">No otorga tickets. Recompensa especial: +5 vidas globales + 1 comodín</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Prize info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card-elevated p-6 space-y-4 mb-4"
        >
          <h3 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2">
            <span className="w-4 h-[1px] bg-muted-foreground/50"></span>
            Premios posibles
            <span className="flex-1 h-[1px] bg-muted-foreground/50"></span>
          </h3>
          <div className="space-y-3 text-sm font-medium">
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
              <span className="text-xl">🎟️</span>
              <div>
                <span className="font-bold text-foreground">Normal:</span>
                <span className="text-muted-foreground block mt-0.5">+1/2/3 vidas, captura extra, revivir pokémon. Inicial: 10%. Milagro: 0.01%</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
              <span className="text-xl drop-shadow-md">🌟</span>
              <div>
                <span className="font-bold text-primary">Premium:</span>
                <span className="text-muted-foreground block mt-0.5">+4/5/6 vidas, 2 capturas a decisión, revivir 1 (liga). Inicial: 30%. Milagro: 1%</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
              <span className="text-xl drop-shadow-md">👑</span>
              <div>
                <span className="font-bold text-accent">God:</span>
                <span className="text-muted-foreground block mt-0.5">Comodín, wipeo, revivir 2 (liga). Inicial: 45%. Milagro: 5%</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors mt-2 pt-4 border-t border-white/10">
              <span className="text-xl">🥚</span>
              <div>
                <span className="font-bold text-accent">Pokémon Inicial</span>
                <span className="text-muted-foreground block mt-0.5">(aleatorio): Obtén un inicial de la cola regional. Se elimina al obtenerlo.</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
              <span className="text-xl">🃏</span>
              <div>
                <span className="font-bold text-foreground">Comodín:</span>
                <span className="text-muted-foreground block mt-0.5">Efecto aleatorio: revivir, captura extra o inicial</span>
              </div>
            </div>
            <div className="flex items-start gap-3 p-2 rounded-xl hover:bg-warning/10 transition-colors mt-2 pt-4 border-t border-white/10 relative overflow-hidden">
              <div className="absolute inset-0 bg-warning/5 blur-xl"></div>
              <span className="text-xl relative z-10">🌈</span>
              <div className="relative z-10">
                <span className="font-bold text-warning">Milagro del Nuzlocke</span>
                <span className="text-muted-foreground block mt-0.5">(ultra raro): Todos los Pokémon muertos vuelven a la vida</span>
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
