import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Crown, Star, Sparkles, ArrowLeft, Info, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LoadingScreen } from '@/components/LoadingScreen';
import { RouletteWheel } from '@/components/RouletteWheel';
import { TicketType, PrizeResult, FallenPokemon } from '@/types/megalocker';
import { toast } from 'sonner';
import { TicketHistorySection } from '@/components/tickets/TicketHistorySection';
import { TicketRulesModal } from '@/components/tickets/TicketRulesModal';
import { Button } from '@/components/ui/button';

const TICKET_CONFIG: { type: TicketType; label: string; emoji: string; icon: typeof Ticket; colorClass: string; bgClass: string }[] = [
  { type: 'normal', label: 'Normal', emoji: '🎟️', icon: Ticket, colorClass: 'text-foreground', bgClass: 'bg-secondary' },
  { type: 'premium', label: 'Premium', emoji: '🌟', icon: Star, colorClass: 'text-primary', bgClass: 'bg-primary/15' },
  { type: 'god', label: 'God', emoji: '👑', icon: Crown, colorClass: 'text-accent', bgClass: 'bg-accent/15' },
];

export default function TicketsPage() {
  const { tickets, buffs, useTicket: triggerTicket, recoverLives, addBuff, regions, battles, isLoading, prizeHistory, rouletteStats, recordPrize, graveyard, clearGraveyard, globalState, getRegion } = useMegalocker();
  const navigate = useNavigate();

  const currentRegion = regions.find(r => {
    const regionBattles = battles.filter(b => b.regionId === r.id);
    return regionBattles.some(b => !b.completed);
  });
  const [activeRoulette, setActiveRoulette] = useState<TicketType | null>(null);
  const [showRules, setShowRules] = useState(false);
  const [miracleRevived, setMiracleRevived] = useState<FallenPokemon[] | null>(null);

  if (isLoading) return <LoadingScreen />;

  const handleUseTicket = async (type: TicketType) => {
    if (tickets[type] <= 0) {
      toast.error('No tienes tickets de este tipo');
      return;
    }
    const success = await triggerTicket(type);
    if (success) {
      setActiveRoulette(type);
    }
  };

  const handlePrizeResult = async (prize: PrizeResult) => {
    await recordPrize(prize);

    if (prize.effectType === 'random_eggs') {
      await addBuff('randomEggs', prize.value);
      toast.success(`¡${prize.value} Huevo(s) Random conseguidos!`, { icon: '🥚' });
      return;
    }

    if (prize.effectType === 'recover_lives') {
      const wc = await recoverLives(prize.value, currentRegion?.id);
      toast.success(`¡${prize.value} vidas recuperadas!`, { icon: '❤️' });
      if (wc > 0) {
        toast('🃏 ¡Vidas al máximo! Reset a 50 y comodín', {
          description: `Has recibido ${wc} comodín(es) por superar las 100 vidas`,
          duration: 5000,
        });
      }
    } else if (prize.effectType === 'extra_capture') {
      await addBuff('extraCaptures', prize.value);
      toast.success(`¡${prize.value} captura(s) extra!`, { icon: '🎯' });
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
    } else if (prize.effectType === 'wipeout') {
      await addBuff('wipeouts', prize.value);
      toast.success(`¡Wipeo! Puedes reintentar un combate`, { icon: '🔄' });
    } else if (prize.effectType === 'shiny_charm') {
      await addBuff('shinyCharms', prize.value);
      toast.success(`¡Convierte un Pokémon en Shiny!`, { icon: '✨' });
    } else if (prize.effectType === 'nuzlocke_miracle') {
      const activeRegionName = globalState.selectedRegionId
        ? getRegion(globalState.selectedRegionId)?.name
        : currentRegion?.name;
      const revived = activeRegionName ? graveyard.filter(p => p.region === activeRegionName) : [...graveyard];
      setMiracleRevived(revived);
      await clearGraveyard(activeRegionName);
      toast.success(`🌈 ¡¡MILAGRO DEL NUZLOCKE!! Todos tus Pokémon ${activeRegionName ? `de ${activeRegionName}` : ''} vuelven a la vida`, { duration: 8000 });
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold flex items-center gap-3">
                <Sparkles className="text-primary" size={28} />
                Premios y Tickets
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Gana tickets al completar combates. ¡Gíralos cuando quieras!
              </p>
            </div>
            <button
              onClick={() => setShowRules(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors text-muted-foreground hover:text-foreground"
              title="Ver reglas y premios"
            >
              <Info size={18} />
              <span className="hidden sm:inline">Ver Reglas</span>
            </button>
          </div>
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
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between relative z-10 gap-4 sm:gap-0">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-2xl ${config.bgClass} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <motion.span 
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="text-3xl drop-shadow-md block"
                      >
                        {config.emoji}
                      </motion.span>
                    </div>
                    <div>
                      <h3 className={`font-display text-lg font-bold ${config.colorClass}`}>
                        Ticket {config.label}
                      </h3>
                      <p className="text-muted-foreground text-xs font-medium">Disponible: <span className="font-bold">{count}</span></p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => handleUseTicket(config.type)}
                      disabled={count <= 0}
                      className={`w-full sm:w-auto px-6 py-3 rounded-2xl font-display font-bold text-sm transition-all shadow-lg ${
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

        {/* Stats and History Section */}
        <TicketHistorySection 
          prizeHistory={prizeHistory} 
          rouletteStats={rouletteStats} 
        />
      </div>

      {/* Rules Modal */}
      <TicketRulesModal 
        isOpen={showRules} 
        onClose={() => setShowRules(false)} 
      />

      {/* Roulette Modal */}
      <AnimatePresence>
        {activeRoulette && (
          <RouletteWheel
            ticketType={activeRoulette}
            currentLeagueRevives={buffs.leagueRevives}
            onResult={handlePrizeResult}
            onClose={() => setActiveRoulette(null)}
          />
        )}
      </AnimatePresence>

      {/* Nuzlocke Miracle Modal */}
      <AnimatePresence>
        {miracleRevived && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="glass-card-elevated w-full max-w-md overflow-hidden flex flex-col relative"
            >
              <div className="p-6 border-b border-white/10 text-center space-y-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="mx-auto text-yellow-400 drop-shadow-[0_0_15px_rgba(250,204,21,0.8)]" size={64} />
                </motion.div>
                <h2 className="font-display text-2xl font-bold text-yellow-400">¡Milagro del Nuzlocke!</h2>
                <p className="text-muted-foreground text-sm">
                  Una luz celestial desciende. El cementerio se ha vaciado por completo y los siguientes valientes han vuelto a la vida:
                </p>
              </div>

              <div className="p-6 max-h-[40vh] overflow-y-auto space-y-2">
                {miracleRevived.length === 0 ? (
                  <p className="text-center text-muted-foreground font-medium py-4">
                    Tu cementerio estaba vacío. ¡No perdiste a nadie, felicidades!
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {miracleRevived.map(p => (
                      <li key={p.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                        <span className="text-xl">✨</span>
                        <div>
                          <p className="font-bold text-foreground line-clamp-1">{p.nickname || p.species}</p>
                          <p className="text-xs text-muted-foreground">Niv. {p.level || '?'} • {p.causeOfDeath || 'Crítico'}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              
              <div className="p-6 border-t border-white/10 pt-4">
                <Button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-bold" onClick={() => setMiracleRevived(null)}>
                  ¡Gloria a los caídos!
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
