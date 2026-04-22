// Mini 1-round per-battle dual challenge dialog.
// Both participants pick "Gané" / "Perdí". When both have answered, the
// winner gets +1 wildcard (granted only once via the `rewarded` flag).
import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, Crown, Check, X, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useDualBattleChallenge } from '@/hooks/useDualBattleChallenge';
import { useAuth } from '@/hooks/useAuth';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { toast } from 'sonner';

interface Props {
  open: boolean;
  onClose: () => void;
  dualSessionId: string;
  battleId: string;
  battleName: string;
  hostId: string;
  partnerId: string;
  partnerName: string;
}

export function BattleChallengeDialog({
  open,
  onClose,
  dualSessionId,
  battleId,
  battleName,
  hostId,
  partnerId,
  partnerName,
}: Props) {
  const { user } = useAuth();
  const { addBuff } = useMegalocker();
  const { challenge, isHost, myResult, partnerResult, ensure, setMyResult, markRewarded } =
    useDualBattleChallenge(dualSessionId, battleId, hostId, partnerId);
  const rewardedRef = useRef(false);

  // Auto-create when dialog opens
  useEffect(() => {
    if (open && !challenge) {
      ensure();
    }
  }, [open, challenge, ensure]);

  // Award wildcard once when finished
  useEffect(() => {
    if (
      challenge?.status === 'finished' &&
      !challenge.rewarded &&
      !rewardedRef.current &&
      challenge.winner_id === user?.id
    ) {
      rewardedRef.current = true;
      addBuff('wildcards', 1);
      markRewarded();
      toast.success('🃏 ¡Ganaste el reto! +1 comodín', {
        description: `Reto de batalla: ${battleName}`,
        duration: 4000,
      });
    } else if (
      challenge?.status === 'finished' &&
      challenge.winner_id !== user?.id &&
      challenge.winner_id !== null &&
      !rewardedRef.current
    ) {
      rewardedRef.current = true;
      toast(`${partnerName} ganó el reto de "${battleName}"`, { duration: 3500 });
    } else if (
      challenge?.status === 'finished' &&
      challenge.winner_id === null &&
      !rewardedRef.current
    ) {
      rewardedRef.current = true;
      toast('Empate en el reto', { duration: 3000 });
    }
  }, [challenge?.status, challenge?.rewarded, challenge?.winner_id, user?.id, addBuff, markRewarded, partnerName, battleName]);

  const finished = challenge?.status === 'finished';

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="max-w-md overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <motion.span
              animate={{ rotate: [0, -18, 18, -10, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.6, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <Swords className="text-warning" size={20} />
            </motion.span>
            Reto de Batalla
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="rounded-xl border border-warning/30 bg-gradient-to-br from-warning/10 via-muted/20 to-transparent p-3 text-center"
          >
            <div className="text-[11px] uppercase tracking-wider text-muted-foreground">Combate</div>
            <div className="font-display font-bold text-base mt-0.5">{battleName}</div>
            <div className="text-xs text-muted-foreground mt-2">
              Tú vs <span className="text-primary font-semibold">{partnerName}</span> · 1 ronda · ganador recibe <span className="text-warning font-bold">1 🃏</span>
            </div>
          </motion.div>

          {/* Player results */}
          <div className="grid grid-cols-2 gap-3">
            {/* Me */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 }}
              className="rounded-xl border border-border/40 p-3"
            >
              <div className="text-[10px] uppercase text-muted-foreground mb-2">Tú</div>
              <div className="flex gap-1.5">
                <motion.button
                  disabled={finished}
                  onClick={() => setMyResult('win')}
                  whileTap={{ scale: 0.92 }}
                  whileHover={!finished ? { scale: 1.04 } : undefined}
                  animate={myResult === 'win' ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className={`flex-1 px-2 py-1.5 rounded-md text-xs font-semibold border transition-colors disabled:opacity-50 ${
                    myResult === 'win'
                      ? 'bg-success text-success-foreground border-success shadow-[0_0_12px_hsl(var(--success)/0.5)]'
                      : 'bg-success/10 text-success border-success/40 hover:bg-success/20'
                  }`}
                >
                  ✅ Gané
                </motion.button>
                <motion.button
                  disabled={finished}
                  onClick={() => setMyResult('loss')}
                  whileTap={{ scale: 0.92 }}
                  whileHover={!finished ? { scale: 1.04 } : undefined}
                  animate={myResult === 'loss' ? { x: [0, -3, 3, -2, 2, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`flex-1 px-2 py-1.5 rounded-md text-xs font-semibold border transition-colors disabled:opacity-50 ${
                    myResult === 'loss'
                      ? 'bg-destructive text-destructive-foreground border-destructive shadow-[0_0_12px_hsl(var(--destructive)/0.5)]'
                      : 'bg-destructive/10 text-destructive border-destructive/40 hover:bg-destructive/20'
                  }`}
                >
                  ❌ Perdí
                </motion.button>
              </div>
            </motion.div>

            {/* Partner */}
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 }}
              className="rounded-xl border border-border/40 p-3"
            >
              <div className="text-[10px] uppercase text-muted-foreground mb-2">{partnerName}</div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={partnerResult ?? 'waiting'}
                  initial={{ opacity: 0, y: 6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 24 }}
                  className={`px-2 py-1.5 rounded-md text-xs font-semibold border text-center flex items-center justify-center gap-1.5 ${
                    partnerResult === 'win' ? 'bg-success/20 text-success border-success/40' :
                    partnerResult === 'loss' ? 'bg-destructive/20 text-destructive border-destructive/40' :
                    'bg-muted/30 text-muted-foreground border-border/40'
                  }`}
                >
                  {partnerResult === 'win' ? '✅ Ganó' :
                   partnerResult === 'loss' ? '❌ Perdió' : (
                    <>
                      <Loader2 size={12} className="animate-spin" />
                      <span>Esperando…</span>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Result */}
          <AnimatePresence>
            {finished && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="relative rounded-xl p-3 text-center border border-warning/40 bg-gradient-to-br from-warning/15 via-warning/5 to-transparent overflow-hidden"
              >
                <span
                  className="pointer-events-none absolute inset-0"
                  style={{
                    boxShadow: 'inset 0 0 24px hsl(var(--warning) / 0.25)',
                    animation: 'pulse-glow 2.4s ease-in-out infinite',
                  }}
                  aria-hidden
                />
                <motion.div
                  initial={{ rotate: -20, scale: 0.6, y: -6 }}
                  animate={{ rotate: 0, scale: 1, y: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 14, delay: 0.05 }}
                  className="relative"
                >
                  <Crown className="mx-auto text-warning mb-1 drop-shadow-[0_0_8px_hsl(var(--warning)/0.6)]" size={28} />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.18 }}
                  className="relative font-display font-bold"
                >
                  {challenge?.winner_id == null
                    ? '¡Empate!'
                    : challenge?.winner_id === user?.id
                      ? '¡Ganaste el reto! +1 🃏'
                      : `${partnerName} gana este reto`}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          <Button onClick={onClose} variant={finished ? 'default' : 'outline'} className="w-full">
            {finished ? <><Check size={14} className="mr-2" /> Cerrar</> : <><X size={14} className="mr-2" /> Cerrar (sin terminar)</>}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
