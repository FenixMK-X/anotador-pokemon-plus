import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, Crown, Star, Sparkles, Heart, ArrowLeft, Info, X, Clock, Trophy, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { LoadingScreen } from '@/components/LoadingScreen';
import { RouletteWheel } from '@/components/RouletteWheel';
import { TicketType, PrizeResult } from '@/types/megalocker';
import { toast } from 'sonner';
import { NORMAL_PRIZES, PREMIUM_PRIZES, GOD_PRIZES, MIRACLE_PRIZE, WILDCARD_PRIZES } from '@/data/prizes';

const TICKET_CONFIG: { type: TicketType; label: string; emoji: string; icon: typeof Ticket; colorClass: string; bgClass: string }[] = [
  { type: 'normal', label: 'Normal', emoji: '🎟️', icon: Ticket, colorClass: 'text-foreground', bgClass: 'bg-secondary' },
  { type: 'premium', label: 'Premium', emoji: '🌟', icon: Star, colorClass: 'text-primary', bgClass: 'bg-primary/15' },
  { type: 'god', label: 'God', emoji: '👑', icon: Crown, colorClass: 'text-accent', bgClass: 'bg-accent/15' },
];

export default function TicketsPage() {
  const { tickets, buffs, useTicket, recoverLives, addBuff, regions, battles, isLoading, prizeHistory, rouletteStats, recordPrize } = useMegalocker();
  const navigate = useNavigate();

  const currentRegion = regions.find(r => {
    const regionBattles = battles.filter(b => b.regionId === r.id);
    return regionBattles.some(b => !b.completed);
  });
  const [activeRoulette, setActiveRoulette] = useState<TicketType | null>(null);
  const [showRules, setShowRules] = useState(false);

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

        {/* Stats Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="grid grid-cols-2 gap-3 mt-4"
        >
          <div className="glass-card p-4 text-center">
            <Target size={20} className="mx-auto mb-1 text-primary opacity-80" />
            <div className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Tiradas</div>
            <div className="font-display font-bold text-2xl">{rouletteStats.totalSpins}</div>
          </div>
          <div className="glass-card p-4 text-center">
            <Trophy size={20} className="mx-auto mb-1 text-warning opacity-80" />
            <div className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Épicos</div>
            <div className="font-display font-bold text-2xl text-warning">{rouletteStats.epicPrizesWon}</div>
          </div>
        </motion.div>

        {/* Rules Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center mt-6"
        >
          <button
            onClick={() => setShowRules(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium"
          >
            <Info size={16} className="text-primary" />
            Ver Reglas y Probabilidades
          </button>
        </motion.div>

        {/* Prize History */}
        {prizeHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="glass-card-elevated p-6 mt-6"
          >
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2 mb-4">
              <Clock size={16} />
              Últimos Premios
            </h3>
            <div className="space-y-2">
              {prizeHistory.slice(0, 5).map((entry, i) => (
                <div key={entry.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">
                      {entry.prize.tier === 'god' ? '👑' : entry.prize.tier === 'premium' ? '🌟' : '🎟️'}
                    </span>
                    <div>
                      <div className="font-bold text-sm">{entry.prize.name.replace(/\+/g, '')}</div>
                      <div className="text-xs text-muted-foreground">{entry.prize.description.replace(/\+/g, '')}</div>
                    </div>
                  </div>
                  <div className="text-[10px] text-muted-foreground/60 whitespace-nowrap">
                    {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Rules Modal */}
      <AnimatePresence>
        {showRules && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-card-elevated w-full max-w-md max-h-[80vh] overflow-hidden flex flex-col relative"
            >
              <button 
                onClick={() => setShowRules(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-muted-foreground transition-colors z-10"
              >
                <X size={20} />
              </button>
              
              <div className="p-6 border-b border-white/10 shrink-0">
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  <Info className="text-primary" size={24} />
                  Reglas de la Ruleta
                </h2>
              </div>

              <div className="p-6 overflow-y-auto space-y-8 relative" style={{ scrollbarWidth: 'thin' }}>
                <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-card to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-card to-transparent pointer-events-none" />
                
                {/* Drop rates section */}
                <section>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Probabilidad de obtención</h3>
                  <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <div className="font-bold mb-3 flex items-center gap-2">🏅 Gimnasio / Dominante</div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-xs">
                          <span className="w-16">Normal</span>
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-foreground w-[60%]" /></div>
                          <span className="w-8 text-right font-medium text-foreground">60%</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="w-16 text-primary">Premium</span>
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-primary w-[30%]" /></div>
                          <span className="w-8 text-right font-medium text-primary">30%</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="w-16 text-accent">God</span>
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-accent w-[10%]" /></div>
                          <span className="w-8 text-right font-medium text-accent">10%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <div className="font-bold mb-3 flex items-center gap-2">🛡️ Alto Mando</div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-xs">
                          <span className="w-16 text-primary">Premium</span>
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-primary w-[60%]" /></div>
                          <span className="w-8 text-right font-medium text-primary">60%</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="w-16 text-accent">God</span>
                          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-accent w-[40%]" /></div>
                          <span className="w-8 text-right font-medium text-accent">40%</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-sm">
                      <div className="font-bold mb-2 flex items-center gap-2">👑 Campeón</div>
                      <p className="text-muted-foreground leading-relaxed">No otorga tickets. Recompensa especial por vencer: <span className="text-success font-bold">5 vidas globales</span> y <span className="text-warning font-bold">1 comodín</span>.</p>
                    </div>
                  </div>
                </section>

                {/* Prizes section */}
                <section>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Detalle de Premios</h3>
                  <div className="space-y-3">
                    <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="text-2xl shrink-0">🎟️</div>
                      <div className="text-sm">
                        <div className="font-bold mb-1">Ticket Normal</div>
                        <p className="text-muted-foreground leading-relaxed">
                          {NORMAL_PRIZES.map(p => p.name).join(', ')}. Probabilidad de huevos: 10%. Milagro: 0.01%
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
                      <div className="text-2xl shrink-0 drop-shadow-md">🌟</div>
                      <div className="text-sm">
                        <div className="font-bold text-primary mb-1">Ticket Premium</div>
                        <p className="text-muted-foreground leading-relaxed">
                          {PREMIUM_PRIZES.map(p => p.name).join(', ')}. Huevos: 30%. Milagro: 1%
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-accent/20 bg-gradient-to-r from-accent/5 to-transparent">
                      <div className="text-2xl shrink-0 drop-shadow-md">👑</div>
                      <div className="text-sm">
                        <div className="font-bold text-accent mb-1">Ticket God</div>
                        <p className="text-muted-foreground leading-relaxed">
                          {GOD_PRIZES.map(p => p.name).join(', ')}. Huevos: 45%. Milagro: 5%
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 p-3 rounded-xl bg-accent/10 border border-accent/20 bg-gradient-to-r from-accent/5 to-transparent mt-4">
                      <div className="text-2xl shrink-0 drop-shadow-md">🃏</div>
                      <div className="text-sm">
                        <div className="font-bold text-accent mb-1">Comodines</div>
                        <p className="text-muted-foreground leading-relaxed">
                          Premios posibles: {WILDCARD_PRIZES.map(p => p.name).join(', ')}. Se obtienen por hitos.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 p-3 rounded-xl bg-warning/10 border border-warning/20 mt-4 relative overflow-hidden">
                      <div className="absolute inset-0 bg-warning/5 blur-xl pointer-events-none"></div>
                      <div className="text-2xl shrink-0 relative z-10 drop-shadow-lg">🌈</div>
                      <div className="text-sm relative z-10">
                        <div className="font-bold text-warning mb-1">{MIRACLE_PRIZE.name} (Ultra Raro)</div>
                        <p className="text-muted-foreground leading-relaxed text-warning/90">{MIRACLE_PRIZE.description}.</p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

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
    </Layout>
  );
}
