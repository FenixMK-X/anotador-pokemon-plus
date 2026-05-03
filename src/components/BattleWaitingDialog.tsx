// Shown to the initiator while waiting for their opponent to accept the battle challenge.
import { motion } from 'framer-motion';
import { Swords, Loader2, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface Props {
  open: boolean;
  battleName: string;
  partnerName: string;
  onCancel: () => void;
}

export function BattleWaitingDialog({ open, battleName, partnerName, onCancel }: Props) {
  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onCancel(); }}>
      <DialogContent className="max-w-sm overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <motion.span
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Swords className="text-warning" size={20} />
            </motion.span>
            Esperando respuesta…
          </DialogTitle>
        </DialogHeader>

        <div className="rounded-xl border border-border/40 p-4 text-center space-y-2">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Reto enviado</div>
          <div className="font-display font-bold text-base">{battleName}</div>
          <div className="text-xs text-muted-foreground">
            Esperando a que <span className="text-primary font-semibold">{partnerName}</span> acepte…
          </div>
          <Loader2 className="mx-auto mt-2 animate-spin text-warning" size={22} />
        </div>

        <Button onClick={onCancel} variant="outline" className="mt-2">
          <X size={14} className="mr-1" /> Cancelar reto
        </Button>
      </DialogContent>
    </Dialog>
  );
}
