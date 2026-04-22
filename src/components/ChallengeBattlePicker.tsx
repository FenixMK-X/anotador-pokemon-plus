// Lightweight selector that lets the Dual host pick which battle to challenge.
// Used by the single "Retar" header button (Dual mode only).
import { motion } from 'framer-motion';
import { Swords, Check } from 'lucide-react';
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
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <Swords className="text-warning" size={20} />
            Retar a {partnerName}
          </DialogTitle>
        </DialogHeader>

        <p className="text-xs text-muted-foreground -mt-2">
          Elige el combate. Le llegará la invitación al instante.
        </p>

        <div className="max-h-[60vh] overflow-y-auto space-y-1.5 pr-1">
          {ordered.map((b, i) => (
            <motion.button
              key={b.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.015, 0.2) }}
              onClick={() => { onPick(b.id); onClose(); }}
              className={cn(
                'w-full flex items-center gap-3 rounded-xl border border-border/40 p-3 text-left transition-all hover:border-warning/50 hover:bg-warning/5 active:scale-[0.99]',
                b.completed && 'opacity-60',
              )}
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {BATTLE_CATEGORY_LABELS[b.category]}
                  </span>
                  {b.completed && <Check size={12} className="text-success" />}
                </div>
                <div className="font-semibold text-sm truncate">{b.name}</div>
              </div>
              <Swords size={16} className="text-warning flex-shrink-0" />
            </motion.button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
