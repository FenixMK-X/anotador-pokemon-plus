import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Sparkles } from 'lucide-react';

interface Props {
  open: boolean;
  title: string;
  subtitle?: string;
  onComplete: () => void;
  durationMs?: number;
}

export function VictoryOverlay({ open, title, subtitle, onComplete, durationMs = 3500 }: Props) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onComplete, durationMs);
    return () => clearTimeout(t);
  }, [open, durationMs, onComplete]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center backdrop-blur-md"
          style={{ background: 'radial-gradient(ellipse at center, hsl(45 93% 58% / 0.15) 0%, hsl(222 47% 4% / 0.85) 70%)' }}
        >
          {/* Particle background */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: '110%', x: `${Math.random() * 100}%`, opacity: 0 }}
                animate={{ y: '-10%', opacity: [0, 1, 0] }}
                transition={{ duration: 2 + Math.random() * 2, delay: Math.random() * 1, repeat: Infinity }}
                className="absolute w-1.5 h-1.5 rounded-full bg-primary"
              />
            ))}
          </div>

          <motion.div
            initial={{ scale: 0.6, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="relative max-w-md w-full mx-6 rounded-3xl border border-primary/40 p-8 text-center"
            style={{
              background: 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 9%) 100%)',
              boxShadow: '0 0 60px hsl(45 93% 58% / 0.4)',
            }}
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, hsl(45 93% 58%), hsl(38 92% 50%))', boxShadow: '0 0 40px hsl(45 93% 58% / 0.6)' }}
            >
              <Trophy size={48} className="text-primary-foreground drop-shadow-lg" />
            </motion.div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-warning to-primary bg-clip-text text-transparent mb-2">
              ¡Reto Completado!
            </h2>
            <p className="font-display text-lg font-bold text-foreground mb-1">{title}</p>
            {subtitle && <p className="text-muted-foreground text-sm">{subtitle}</p>}

            <div className="flex items-center justify-center gap-1 mt-4 text-primary">
              <Sparkles size={14} />
              <span className="text-xs font-medium">Volviendo al inicio...</span>
              <Sparkles size={14} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
