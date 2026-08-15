import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { TicketType, PrizeResult } from '@/types/megalocker';
import { getPrizesForTicket, spinRoulette } from '@/data/prizes';
import { Heart, Crosshair, RotateCcw, Shuffle, Sparkles, Swords, Egg } from 'lucide-react';

const EFFECT_ICONS: Record<string, React.ReactNode> = {
  recover_lives: <Heart size={28} className="text-success fill-current" />,
  extra_capture: <Crosshair size={28} className="text-primary" />,
  revive_pokemon: <RotateCcw size={28} className="text-accent" />,
  revive_pokemon_league: <Swords size={28} className="text-accent" />,
  extra_capture_routes: <Crosshair size={28} className="text-primary" />,
  random_eggs: <Egg size={28} className="text-accent" />,
};

// Check if a prize is considered "epic"
const isEpicPrize = (prize: PrizeResult) => prize.tier === 'god' || prize.effectType === 'nuzlocke_miracle';

interface RouletteWheelProps {
  ticketType: TicketType;
  currentLeagueRevives?: number;
  onResult: (prize: PrizeResult) => void;
  onClose: () => void;
}

export function RouletteWheel({ ticketType, currentLeagueRevives = 0, onResult, onClose }: RouletteWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<PrizeResult | null>(null);
  const [displayedPrizes, setDisplayedPrizes] = useState<PrizeResult[]>([]);
  const [spinId, setSpinId] = useState(0);
  
  const timeout1Ref = useRef<NodeJS.Timeout>();
  const timeout2Ref = useRef<NodeJS.Timeout>();

  useEffect(() => {
    return () => {
      if (timeout1Ref.current) clearTimeout(timeout1Ref.current);
      if (timeout2Ref.current) clearTimeout(timeout2Ref.current);
    };
  }, []);

  const prizes = getPrizesForTicket(ticketType, currentLeagueRevives);

  const spin = useCallback(() => {
    if (isSpinning) return;
    setIsSpinning(true);
    setResult(null);
    setSpinId(prev => prev + 1);

    const sequence: PrizeResult[] = [];
    for (let i = 0; i < 20; i++) {
      sequence.push(prizes[Math.floor(Math.random() * prizes.length)]);
    }
    const finalPrize = spinRoulette(ticketType, currentLeagueRevives);
    sequence.push(finalPrize);
    setDisplayedPrizes(sequence);

    timeout1Ref.current = setTimeout(() => {
      setIsSpinning(false);
      timeout2Ref.current = setTimeout(() => {
        setResult(finalPrize);
        onResult(finalPrize);
      }, 500); // Short delay to allow animations to settle before dispatching result
    }, 4500); // 4.5 seconds for epic spin
  }, [isSpinning, prizes, onResult, ticketType, currentLeagueRevives]);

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

  const isCurrentPrizeEpic = result && isEpicPrize(result);

  return (
    <MotionConfig reducedMotion="never">
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-md p-4">
        {/* Epic background effects */}
      <AnimatePresence>
        {isCurrentPrizeEpic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-[-1]"
          >
            <div className="absolute inset-0 bg-warning/20 mix-blend-overlay" />
            <motion.div
              animate={{ opacity: [0, 0.5, 0, 0.8, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
              className="absolute inset-0 bg-gradient-to-t from-warning/40 to-transparent"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ 
          scale: 1, 
          opacity: 1,
          x: isCurrentPrizeEpic ? [0, -10, 10, -10, 10, 0] : 0,
          y: isCurrentPrizeEpic ? [0, 10, -10, 10, -10, 0] : 0
        }}
        transition={{
          scale: { duration: 0.3 },
          opacity: { duration: 0.3 },
          x: { duration: 0.4, repeat: Infinity, repeatType: "mirror", ease: "linear" },
          y: { duration: 0.4, repeat: Infinity, repeatType: "mirror", ease: "linear", delay: 0.1 }
        }}
        exit={{ scale: 0.8, opacity: 0 }}
        className={`glass-card p-6 w-full max-w-sm relative ${tierGlow[ticketType]} ${isCurrentPrizeEpic ? 'shadow-[0_0_100px_rgba(234,179,8,0.5)] border-warning' : ''}`}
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
        <div className={`relative overflow-hidden rounded-xl bg-gradient-to-b ${tierColors[ticketType]} h-24 mb-6 border border-border/50 shadow-inner`}>
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-20 border-y-2 border-primary/50 z-10 pointer-events-none bg-primary/5" />
          
          {isSpinning && displayedPrizes.length > 0 ? (
            <motion.div
              key={`spin-${spinId}`}
              className="flex flex-col items-center"
              initial={{ y: 0, filter: 'blur(0px)' }}
              animate={{ 
                y: -(displayedPrizes.length - 1) * 96,
                filter: ['blur(0px)', 'blur(4px)', 'blur(4px)', 'blur(0px)']
              }}
              transition={{ duration: 4.3, ease: [0.1, 0.9, 0.2, 1] }} // custom friction curve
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
              initial={{ scale: 0.2, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="h-24 flex items-center justify-center gap-3 px-4 relative z-20"
            >
              <div className="absolute inset-0 bg-white/20 blur-xl rounded-full" />
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }} 
                transition={{ duration: 1, repeat: Infinity }}
              >
                {EFFECT_ICONS[result.effectType] || <Sparkles size={28} />}
              </motion.div>
              <div className="text-center relative z-10">
                <span className="font-display font-bold text-lg block drop-shadow-md">{result.name}</span>
                <span className="text-foreground text-xs font-medium">{result.description}</span>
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
    </MotionConfig>
  );
}
