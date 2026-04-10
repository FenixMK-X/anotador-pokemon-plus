import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StarterPokemon } from '@/data/starters';

interface StarterRevealAnimationProps {
  starter: StarterPokemon;
  onClose: () => void;
}

const TYPE_COLORS: Record<string, string> = {
  Fuego: 'from-orange-500/30 to-red-600/20',
  Agua: 'from-blue-400/30 to-cyan-600/20',
  Planta: 'from-green-400/30 to-emerald-600/20',
};

const TYPE_BG: Record<string, string> = {
  Fuego: 'bg-orange-500/20 border-orange-500/40',
  Agua: 'bg-blue-500/20 border-blue-500/40',
  Planta: 'bg-green-500/20 border-green-500/40',
};

export function StarterRevealAnimation({ starter, onClose }: StarterRevealAnimationProps) {
  const [step, setStep] = useState(0); // 0=type, 1=gen, 2=name

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1500);
    const t2 = setTimeout(() => setStep(2), 3000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const gradientClass = TYPE_COLORS[starter.type] || 'from-primary/30 to-accent/20';
  const bgClass = TYPE_BG[starter.type] || 'bg-primary/20 border-primary/40';

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-background/90 backdrop-blur-lg p-4">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.7, opacity: 0 }}
        className={`glass-card p-8 w-full max-w-sm text-center bg-gradient-to-b ${gradientClass}`}
      >
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="type"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="space-y-4"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-6xl"
              >
                {starter.typeEmoji}
              </motion.div>
              <p className="text-muted-foreground text-sm uppercase tracking-widest">Tipo</p>
              <h2 className="font-display text-3xl font-extrabold">{starter.type}</h2>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="gen"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="space-y-4"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, ease: 'linear', repeat: Infinity }}
                className="text-5xl inline-block"
              >
                ⭐
              </motion.div>
              <p className="text-muted-foreground text-sm uppercase tracking-widest">Generación</p>
              <h2 className="font-display text-3xl font-extrabold">Gen {starter.generation}</h2>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="name"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="space-y-4"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-6xl"
              >
                🎉
              </motion.div>
              <p className="text-muted-foreground text-sm uppercase tracking-widest">¡Tu inicial es...</p>
              <h2 className="font-display text-4xl font-extrabold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                {starter.name}
              </h2>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border ${bgClass}`}>
                <span>{starter.typeEmoji}</span>
                <span className="font-semibold text-sm">{starter.type}</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">Gen {starter.generation}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Eliminado de la cola de iniciales
              </p>
              <button
                onClick={onClose}
                className="mt-4 px-8 py-3 rounded-xl font-display font-bold gradient-gold text-primary-foreground active:scale-95 transition-all"
              >
                ✅ ¡Genial!
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
