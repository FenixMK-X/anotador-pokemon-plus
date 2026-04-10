import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TicketType, PrizeResult } from '@/types/megalocker';
import { getPrizesForTicket, spinRoulette } from '@/data/prizes';
import { Heart, Crosshair, RotateCcw, Shuffle, Sparkles, Swords, Egg } from 'lucide-react';

const EFFECT_ICONS: Record<string, React.ReactNode> = {
  recover_lives: <Heart size={28} className="text-success fill-current" />,
  extra_capture: <Crosshair size={28} className="text-primary" />,
  revive_pokemon: <RotateCcw size={28} className="text-accent" />,
  revive_pokemon_league: <Swords size={28} className="text-accent" />,
  extra_capture_routes: <Crosshair size={28} className="text-primary" />,
  wildcard_change: <Shuffle size={28} className="text-warning" />,
  starter_pokemon: <Egg size={28} className="text-accent" />,
};

interface RouletteWheelProps {
  ticketType: TicketType;
  currentLeagueRevives?: number;
  startersAvailable?: boolean;
  onResult: (prize: PrizeResult) => void;
  onClose: () => void;
}

export function RouletteWheel({ ticketType, currentLeagueRevives = 0, startersAvailable = false, onResult, onClose }: RouletteWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<PrizeResult | null>(null);
  const [displayedPrizes, setDisplayedPrizes] = useState<PrizeResult[]>([]);

  const prizes = getPrizesForTicket(ticketType, currentLeagueRevives);

  const spin = useCallback(() => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);

    const sequence: PrizeResult[] = [];
    for (let i = 0; i < 20; i++) {
      sequence.push(prizes[Math.floor(Math.random() * prizes.length)]);
    }
    const finalPrize = spinRoulette(ticketType, currentLeagueRevives, startersAvailable);
    sequence.push(finalPrize);
    setDisplayedPrizes(sequence);

    setTimeout(() => {
      setIsSpinning(false);
      setResult(finalPrize);
      onResult(finalPrize);
    }, 3000);
  }, [isSpinning, prizes, onResult, startersAvailable]);

  const tierColors = {
    normal: 'from-muted to-secondary',
    premium: 'from-primary/30 to-primary/10',
    god: 'from-accent/30 to-accent/10',
  };

  const tierGlow = {
    normal: '',
    premium: 'glow-gold',
    god: 'glow-danger',
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className={`glass-card p-6 w-full max-w-sm ${tierGlow[ticketType]}`}
      >
        <div className="text-center mb-6">
          <h2 className="font-display text-xl font-bold">
            {ticketType === 'normal' && '🎟️ Ticket Normal'}
            {ticketType === 'premium' && '🌟 Ticket Premium'}
            {ticketType === 'god' && '👑 Ticket God'}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            {isSpinning ? '¡Girando..!' : result ? '¡Premio obtenido!' : 'Presiona para girar'}
          </p>
        </div>

        {/* Roulette Display */}
        <div className={`relative overflow-hidden rounded-xl bg-gradient-to-b ${tierColors[ticketType]} h-24 mb-6 border border-border/50`}>
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-20 border-y-2 border-primary/50 z-10 pointer-events-none" />
          
          {isSpinning && displayedPrizes.length > 0 ? (
            <motion.div
              className="flex flex-col items-center"
              initial={{ y: 0 }}
              animate={{ y: -(displayedPrizes.length - 1) * 96 }}
              transition={{ duration: 2.8, ease: [0.15, 0.85, 0.35, 1] }}
            >
              {displayedPrizes.map((prize, i) => (
                <div key={i} className="h-24 flex items-center justify-center gap-3 px-4 min-w-0">
                  {EFFECT_ICONS[prize.effectType] || <Sparkles size={28} />}
                  <span className="font-display font-bold text-sm truncate">{prize.name}</span>
                </div>
              ))}
            </motion.div>
          ) : result ? (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="h-24 flex items-center justify-center gap-3 px-4"
            >
              {EFFECT_ICONS[result.effectType] || <Sparkles size={28} />}
              <div className="text-center">
                <span className="font-display font-bold text-lg block">{result.name}</span>
                <span className="text-muted-foreground text-xs">{result.description}</span>
              </div>
            </motion.div>
          ) : (
            <div className="h-24 flex items-center justify-center">
              <Sparkles className="text-muted-foreground animate-pulse" size={32} />
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {!result ? (
            <button
              onClick={spin}
              disabled={isSpinning}
              className="flex-1 py-3 rounded-xl font-display font-bold text-lg gradient-gold text-primary-foreground disabled:opacity-50 transition-all active:scale-95"
            >
              {isSpinning ? '🎰 Girando...' : '🎰 ¡Girar!'}
            </button>
          ) : (
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl font-display font-bold gradient-success text-primary-foreground active:scale-95 transition-all"
            >
              ✅ Aceptar
            </button>
          )}
          {!isSpinning && !result && (
            <button
              onClick={onClose}
              className="px-4 py-3 rounded-xl font-medium text-muted-foreground bg-muted/50 active:scale-95 transition-all"
            >
              Cancelar
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
