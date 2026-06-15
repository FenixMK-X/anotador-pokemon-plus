import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EggHatchAnimationProps {
  /** Optional fixed generation 1-8. If omitted, a random one is rolled on mount. */
  generation?: number;
  onClose: () => void;
}

const GEN_COLORS: Record<number, { gradient: string; glow: string; accent: string; border: string }> = {
  1: { gradient: 'from-red-500 via-amber-500 to-yellow-500', glow: 'shadow-[0_0_60px_rgba(239,68,68,0.45)]', accent: 'text-red-400', border: 'border-red-500/40' },
  2: { gradient: 'from-amber-500 via-yellow-500 to-orange-500', glow: 'shadow-[0_0_60px_rgba(245,158,11,0.45)]', accent: 'text-amber-400', border: 'border-amber-500/40' },
  3: { gradient: 'from-emerald-500 via-teal-500 to-cyan-500', glow: 'shadow-[0_0_60px_rgba(16,185,129,0.45)]', accent: 'text-emerald-400', border: 'border-emerald-500/40' },
  4: { gradient: 'from-sky-500 via-blue-500 to-indigo-500', glow: 'shadow-[0_0_60px_rgba(59,130,246,0.45)]', accent: 'text-sky-400', border: 'border-sky-500/40' },
  5: { gradient: 'from-zinc-400 via-slate-500 to-stone-600', glow: 'shadow-[0_0_60px_rgba(148,163,184,0.45)]', accent: 'text-slate-300', border: 'border-slate-400/40' },
  6: { gradient: 'from-rose-500 via-pink-500 to-fuchsia-500', glow: 'shadow-[0_0_60px_rgba(244,63,94,0.45)]', accent: 'text-rose-400', border: 'border-rose-500/40' },
  7: { gradient: 'from-orange-500 via-amber-500 to-yellow-400', glow: 'shadow-[0_0_60px_rgba(249,115,22,0.45)]', accent: 'text-orange-400', border: 'border-orange-500/40' },
  8: { gradient: 'from-violet-500 via-purple-500 to-fuchsia-500', glow: 'shadow-[0_0_60px_rgba(139,92,246,0.45)]', accent: 'text-violet-400', border: 'border-violet-500/40' },
};

export function EggHatchAnimation({ generation, onClose }: EggHatchAnimationProps) {
  const [gen] = useState<number>(() => generation ?? (Math.floor(Math.random() * 8) + 1));
  const [step, setStep] = useState<0 | 1 | 2>(0); // 0=shaking egg, 1=cracking, 2=reveal
  const [shuffleNumber, setShuffleNumber] = useState<number>(1);

  const colors = GEN_COLORS[gen];

  useEffect(() => {
    // Shuffle numbers during shake phase
    const shuffleInterval = setInterval(() => {
      setShuffleNumber(Math.floor(Math.random() * 8) + 1);
    }, 90);

    const t1 = setTimeout(() => setStep(1), 2200);
    const t2 = setTimeout(() => {
      clearInterval(shuffleInterval);
      setStep(2);
    }, 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearInterval(shuffleInterval); };
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/95 backdrop-blur-xl p-4">
      {/* Particle background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(24)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 rounded-full bg-gradient-to-r ${colors.gradient} opacity-60`}
            initial={{ x: `${Math.random() * 100}%`, y: `${Math.random() * 100}%`, scale: Math.random() * 2 + 0.5 }}
            animate={{ y: [null, `${Math.random() * 100}%`], opacity: [0.2, 0.9, 0.2] }}
            transition={{ duration: Math.random() * 4 + 3, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div style={{ perspective: '1200px' }} className="relative">
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotateY: -45 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ type: 'spring', damping: 14, stiffness: 110 }}
          className={`relative w-72 rounded-2xl border ${colors.border} ${colors.glow} overflow-hidden`}
        >
          <div className={`h-2 bg-gradient-to-r ${colors.gradient}`} />

          <div className="bg-card/90 backdrop-blur-md p-8 min-h-[320px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {step < 2 ? (
                <motion.div
                  key="egg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  className="text-center space-y-5"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">
                    Eclosionando...
                  </p>
                  <motion.div
                    className="text-8xl py-4 inline-block"
                    animate={step === 0
                      ? { rotate: [-10, 10, -10, 10, 0], y: [0, -4, 0, -4, 0] }
                      : { rotate: [0, -25, 25, -25, 25, 0], scale: [1, 1.1, 1.15, 1.1, 1.05, 0] }
                    }
                    transition={{ duration: step === 0 ? 0.6 : 0.6, repeat: step === 0 ? Infinity : 0, ease: 'easeInOut' }}
                  >
                    🥚
                  </motion.div>
                  <motion.div
                    className={`font-display text-5xl font-black ${colors.accent}`}
                    animate={{ scale: [0.9, 1.1, 0.9] }}
                    transition={{ duration: 0.3, repeat: Infinity }}
                  >
                    {shuffleNumber}
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="reveal"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 12, stiffness: 100 }}
                  className="text-center space-y-5"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">
                    ¡Huevo eclosionado!
                  </p>

                  <motion.div
                    className="relative inline-block"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${colors.gradient} opacity-20 blur-2xl`}
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className={`relative font-display text-8xl font-black ${colors.accent}`}>
                      {gen}
                    </span>
                  </motion.div>

                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border ${colors.border} bg-card/50`}>
                    <span className="text-sm">🥚</span>
                    <span className={`font-semibold text-xs ${colors.accent}`}>Generación {gen}</span>
                  </div>

                  <p className="text-[11px] text-muted-foreground px-4">
                    Tu huevo pertenece a la <strong>generación {gen}</strong>. ¡Elige un Pokémon de esa generación!
                  </p>

                  <motion.button
                    onClick={onClose}
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.03 }}
                    className={`mt-2 w-full py-3 rounded-xl font-display font-bold text-sm bg-gradient-to-r ${colors.gradient} text-white transition-all`}
                  >
                    ✅ ¡Genial!
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className={`h-1.5 bg-gradient-to-r ${colors.gradient} opacity-60`} />
        </motion.div>
      </div>
    </div>
  );
}
