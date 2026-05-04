// Asks the recipient if they want to accept a 1v1 battle challenge invitation.
// Auto-rejects after a timeout if no response.
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Swords, Check, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface Props {
  open: boolean;
  battleName: string;
  initiatorName: string;
  onAccept: () => void;
  onReject: () => void;
  timeoutSeconds?: number;
}

export function BattleInvitationDialog({ open, battleName, initiatorName, onAccept, onReject, timeoutSeconds = 30 }: Props) {
  const [remaining, setRemaining] = useState(timeoutSeconds);

  useEffect(() => {
    if (!open) { setRemaining(timeoutSeconds); return; }
    setRemaining(timeoutSeconds);
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const left = Math.max(0, timeoutSeconds - elapsed);
      setRemaining(left);
      if (left <= 0) {
        clearInterval(interval);
        onReject();
      }
    }, 250);
    return () => clearInterval(interval);
  }, [open, timeoutSeconds, onReject]);

  const pct = Math.round((remaining / timeoutSeconds) * 100);

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onReject(); }}>
      <DialogContent className="max-w-sm overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <motion.span
              animate={{ rotate: [0, -18, 18, -10, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Swords className="text-warning" size={20} />
            </motion.span>
            Te han retado
          </DialogTitle>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="rounded-xl border border-warning/30 bg-gradient-to-br from-warning/10 via-muted/20 to-transparent p-4 text-center"
        >
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
            {initiatorName} te invita a
          </div>
          <div className="font-display font-bold text-lg mt-1">{battleName}</div>
          <div className="text-xs text-muted-foreground mt-2">
            1 ronda · ganador recibe <span className="text-warning font-bold">1 🃏</span>
          </div>
          <div className="pt-3 space-y-1">
            <Progress value={pct} className="h-1.5" />
            <div className="text-[10px] text-muted-foreground">Expira en {remaining}s</div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-2 mt-2">
          <Button onClick={onReject} variant="outline">
            <X size={14} className="mr-1" /> Rechazar
          </Button>
          <Button onClick={onAccept} className="bg-warning text-warning-foreground hover:bg-warning/90">
            <Check size={14} className="mr-1" /> Aceptar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
