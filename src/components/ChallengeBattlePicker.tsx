// Lightweight selector that lets the Dual host pick which battle to challenge.
// Used by the single "Retar" header button (Dual mode only).
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Check, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Battle, BATTLE_CATEGORY_LABELS } from '@/types/megalocker';
import { cn } from '@/lib/utils';

interface Props {
  open: boolean;
  onClose: () => void;
  battles: Battle[];
  partnerName: string;
  onPick: (battleId: string) => void;
}

export function ChallengeBattlePicker({ open, onClose, battles, partnerName, onPick }: Props) {
  // Order: pending first, completed at the bottom
  const ordered = [...battles].sort((a, b) => Number(a.completed) - Number(b.completed));

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="max-w-md overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <motion.span
              animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.8, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Swords className="text-warning" size={20} />
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 }}
            >
              Retar a {partnerName}
            </motion.span>
          </DialogTitle>
        </DialogHeader>

        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xs text-muted-foreground -mt-2"
        >
          Elige el combate. Le llegará la invitación al instante.
        </motion.p>

        <div className="max-h-[60vh] overflow-y-auto space-y-1.5 pr-1">
          <AnimatePresence initial={true}>
            {ordered.map((b, i) => (
              <motion.button
                key={b.id}
                layout
                initial={{ opacity: 0, x: -16, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 12, scale: 0.96 }}
                transition={{
                  delay: Math.min(i * 0.025, 0.35),
                  type: 'spring',
                  stiffness: 360,
                  damping: 26,
                }}
                whileHover={{ scale: 1.02, x: 2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => { onPick(b.id); onClose(); }}
                className={cn(
                  'group relative w-full flex items-center gap-3 rounded-xl border border-border/40 p-3 text-left overflow-hidden',
                  'transition-colors hover:border-warning/60 hover:bg-warning/5',
                  b.completed && 'opacity-60',
                )}
              >
                {/* shimmer sweep on hover */}
                <span
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-warning/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  aria-hidden
                />
                <div className="relative flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {BATTLE_CATEGORY_LABELS[b.category]}
                    </span>
                    {b.completed && <Check size={12} className="text-success" />}
                  </div>
                  <div className="font-semibold text-sm truncate">{b.name}</div>
                </div>
                <motion.div
                  className="relative flex items-center gap-1 text-warning flex-shrink-0"
                  initial={{ x: 0 }}
                  whileHover={{ x: 3 }}
                >
                  <Swords size={16} />
                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}
