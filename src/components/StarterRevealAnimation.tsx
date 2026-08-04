import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StarterPokemon } from '@/data/starters';

interface StarterRevealAnimationProps {
  starter: StarterPokemon;
  onClose: () => void;
}

const TYPE_COLORS: Record<string, { gradient: string; glow: string; accent: string; border: string }> = {
  Fuego: {
    gradient: 'from-orange-500 via-red-500 to-amber-600',
    glow: 'shadow-[0_0_60px_rgba(249,115,22,0.4),0_0_120px_rgba(239,68,68,0.2)]',
    accent: 'text-orange-400',
    border: 'border-orange-500/30',
  },
  Agua: {
    gradient: 'from-blue-500 via-cyan-500 to-indigo-600',
    glow: 'shadow-[0_0_60px_rgba(59,130,246,0.4),0_0_120px_rgba(6,182,212,0.2)]',
    accent: 'text-blue-400',
    border: 'border-blue-500/30',
  },
  Planta: {
    gradient: 'from-emerald-500 via-green-500 to-teal-600',
    glow: 'shadow-[0_0_60px_rgba(16,185,129,0.4),0_0_120px_rgba(34,197,94,0.2)]',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/30',
  },
};

const DEFAULT_COLORS = {
  gradient: 'from-primary via-accent to-primary',
  glow: 'shadow-[0_0_60px_hsl(var(--primary)/0.4)]',
  accent: 'text-primary',
  border: 'border-primary/30',
};

export function StarterRevealAnimation({ starter, onClose }: StarterRevealAnimationProps) {
  const [step, setStep] = useState(0); // 0=type, 1=gen, 2=name
  const [isFlipping, setIsFlipping] = useState(false);

  const colors = TYPE_COLORS[starter.type] || DEFAULT_COLORS;

  const innerT1Ref = useRef<NodeJS.Timeout>();
  const innerT2Ref = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const t1 = setTimeout(() => {
      setIsFlipping(true);
      innerT1Ref.current = setTimeout(() => { setStep(1); setIsFlipping(false); }, 400);
    }, 2000);
    const t2 = setTimeout(() => {
      setIsFlipping(true);
      innerT2Ref.current = setTimeout(() => { setStep(2); setIsFlipping(false); }, 400);
    }, 4000);
    
    return () => { 
      clearTimeout(t1); 
      clearTimeout(t2); 
      if (innerT1Ref.current) clearTimeout(innerT1Ref.current);
      if (innerT2Ref.current) clearTimeout(innerT2Ref.current);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/95 backdrop-blur-xl p-4">
      {/* Particle background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 rounded-full bg-gradient-to-r ${colors.gradient} opacity-60`}
            initial={{
              x: `${Math.random() * 100}%`,
              y: `${Math.random() * 100}%`,
              scale: Math.random() * 2 + 0.5,
            }}
            animate={{
              y: [null, `${Math.random() * 100}%`],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Card container with perspective */}
      <div style={{ perspective: '1200px' }}>
        <motion.div
          initial={{ rotateY: -90, opacity: 0 }}
          animate={{
            rotateY: isFlipping ? 90 : 0,
            opacity: isFlipping ? 0 : 1,
          }}
          transition={{
            rotateY: { duration: 0.4, ease: 'easeInOut' },
            opacity: { duration: 0.2 },
          }}
          style={{ transformStyle: 'preserve-3d' }}
          className={`relative w-72 rounded-2xl border ${colors.border} ${colors.glow} overflow-hidden`}
        >
          {/* Card holographic shine effect */}
          <motion.div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.08) 45%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.08) 55%, transparent 60%)',
            }}
            animate={{ x: ['-200%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1 }}
          />

          {/* Card top band */}
          <div className={`h-2 bg-gradient-to-r ${colors.gradient}`} />

          {/* Card content */}
          <div className="bg-card/80 backdrop-blur-md p-8">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="type"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="text-center space-y-5"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">
                    Tipo elemental
                  </p>
                  <motion.div
                    animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-7xl py-4"
                  >
                    {starter.typeEmoji}
                  </motion.div>
                  <h2 className={`font-display text-3xl font-black tracking-tight ${colors.accent}`}>
                    {starter.type}
                  </h2>
                  <div className="flex justify-center gap-1 pt-2">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        className={`w-2 h-2 rounded-full ${i === 0 ? `bg-gradient-to-r ${colors.gradient}` : 'bg-muted'}`}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="gen"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="text-center space-y-5"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">
                    Generación
                  </p>
                  <div className="py-4 relative">
                    <motion.div
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${colors.gradient} opacity-10 blur-2xl`}
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.span
                      className={`relative text-7xl font-black font-display ${colors.accent}`}
                      animate={{ scale: [0.95, 1.05, 0.95] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      {starter.generation}
                    </motion.span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground/80">
                    Gen {starter.generation}
                  </h2>
                  <div className="flex justify-center gap-1 pt-2">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        className={`w-2 h-2 rounded-full ${i <= 1 ? `bg-gradient-to-r ${colors.gradient}` : 'bg-muted'}`}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 14, stiffness: 100 }}
                  className="text-center space-y-4"
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground font-semibold">
                    ¡Tu inicial es...!
                  </p>

                  <motion.div
                    className="text-6xl py-2"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {starter.typeEmoji}
                  </motion.div>

                  <motion.h2
                    className={`font-display text-3xl font-black bg-gradient-to-r ${colors.gradient} bg-clip-text text-transparent`}
                    animate={{ scale: [1, 1.03, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    {starter.name}
                  </motion.h2>

                  <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border ${colors.border} bg-card/50`}>
                    <span className="text-sm">{starter.typeEmoji}</span>
                    <span className={`font-semibold text-xs ${colors.accent}`}>{starter.type}</span>
                    <span className="text-muted-foreground text-xs">•</span>
                    <span className="text-xs text-muted-foreground">Gen {starter.generation}</span>
                  </div>

                  <p className="text-[11px] text-muted-foreground">
                    Eliminado de la cola de iniciales
                  </p>

                  <div className="flex justify-center gap-1 pt-1">
                    {[0, 1, 2].map(i => (
                      <motion.div
                        key={i}
                        className={`w-2 h-2 rounded-full bg-gradient-to-r ${colors.gradient}`}
                      />
                    ))}
                  </div>

                  <motion.button
                    onClick={onClose}
                    whileTap={{ scale: 0.95 }}
                    whileHover={{ scale: 1.03 }}
                    className={`mt-3 w-full py-3 rounded-xl font-display font-bold text-sm bg-gradient-to-r ${colors.gradient} text-white transition-all`}
                  >
                    ✅ ¡Genial!
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Card bottom band */}
          <div className={`h-1.5 bg-gradient-to-r ${colors.gradient} opacity-60`} />
        </motion.div>
      </div>
    </div>
  );
}
