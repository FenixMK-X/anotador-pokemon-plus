import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Swords, Trophy, X, Check, Crown } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useDualChallenge, RoundResult } from '@/hooks/useDualChallenge';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { useMegalocker } from '@/contexts/MegalockerContext';

interface Props {
  open: boolean;
  onClose: () => void;
  dualSessionId: string;
  hostId: string;
  partnerId: string;
  partnerName: string;
  onComplete: () => void;
}

export function DualChallengeDialog({ open, onClose, dualSessionId, hostId, partnerId, partnerName, onComplete }: Props) {
  const { user } = useAuth();
  const { addBuff } = useMegalocker();
  const { challenge, isHost, myResults, partnerResults, setRound, finishChallenge, create } = useDualChallenge(dualSessionId);
  const [finishing, setFinishing] = useState(false);
  const [rewarded, setRewarded] = useState(false);

  // Auto-create on open if missing (only host can)
  useEffect(() => {
    if (open && !challenge && user?.id === hostId) {
      create(hostId, partnerId);
    }
  }, [open, challenge, user?.id, hostId, partnerId, create]);

  // Auto-reward when finished
  useEffect(() => {
    if (challenge?.status === 'finished' && !rewarded) {
      addBuff('wildcards', 1);
      setRewarded(true);
      toast.success('🃏 ¡Has recibido 1 comodín por participar!');
    }
  }, [challenge?.status, rewarded, addBuff]);

  const allMyRoundsSet = myResults.every(r => r !== null);
  const allPartnerRoundsSet = partnerResults.every(r => r !== null);
  const canFinish = allMyRoundsSet && allPartnerRoundsSet && challenge?.status === 'active';

  const handleFinish = async () => {
    setFinishing(true);
    const res = await finishChallenge();
    if (res) {
      const winnerLabel = res.winner_id == null
        ? '¡Empate!'
        : res.winner_id === user?.id ? '¡GANASTE!' : `${partnerName} gana`;
      toast.success(`Desafío terminado: ${winnerLabel}`, {
        description: `Tú: ${isHost ? res.hostWins : res.partnerWins} · Rival: ${isHost ? res.partnerWins : res.hostWins}`,
      });
    }
    setFinishing(false);
  };

  const handleClose = () => {
    if (challenge?.status === 'finished') {
      onComplete();
    }
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); }}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Swords className="text-warning" size={22} />
            Desafío Final Dual
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">
            Jugad <span className="font-bold text-foreground">3 batallas</span> contra <span className="font-bold text-primary">{partnerName}</span>.
            Marca tu resultado en cada ronda. Quien gane más batallas se lleva el reto.
            Ambos recibís <span className="text-warning font-bold">1 🃏 comodín</span> por participar.
          </div>

          {/* Rounds grid */}
          <div className="space-y-3">
            {[0, 1, 2].map(i => (
              <div key={i} className="rounded-xl border border-border/40 p-3 bg-muted/20">
                <div className="text-xs font-bold text-muted-foreground mb-2 uppercase tracking-wider">Ronda {i + 1}</div>
                <div className="grid grid-cols-2 gap-3">
                  {/* My side */}
                  <div className="space-y-1">
                    <div className="text-[10px] text-muted-foreground">Tú</div>
                    <div className="flex gap-1">
                      <RoundButton
                        active={myResults[i] === 'win'}
                        variant="win"
                        onClick={() => setRound(i, 'win')}
                        disabled={challenge?.status === 'finished'}
                      />
                      <RoundButton
                        active={myResults[i] === 'loss'}
                        variant="loss"
                        onClick={() => setRound(i, 'loss')}
                        disabled={challenge?.status === 'finished'}
                      />
                    </div>
                  </div>
                  {/* Partner side */}
                  <div className="space-y-1">
                    <div className="text-[10px] text-muted-foreground">{partnerName}</div>
                    <div className={`flex gap-1 px-2 py-1.5 rounded-md text-xs font-semibold border ${
                      partnerResults[i] === 'win' ? 'bg-success/20 text-success border-success/40' :
                      partnerResults[i] === 'loss' ? 'bg-destructive/20 text-destructive border-destructive/40' :
                      'bg-muted/30 text-muted-foreground border-border/40'
                    }`}>
                      {partnerResults[i] === 'win' ? '✅ Ganó' :
                       partnerResults[i] === 'loss' ? '❌ Perdió' :
                       '⏳ Esperando...'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Score summary */}
          {challenge && (
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="rounded-lg border border-border/40 p-2">
                <div className="text-[10px] text-muted-foreground">Tus victorias</div>
                <div className="font-display text-xl font-bold text-success">
                  {myResults.filter(r => r === 'win').length}
                </div>
              </div>
              <div className="rounded-lg border border-border/40 p-2">
                <div className="text-[10px] text-muted-foreground">Victorias de {partnerName}</div>
                <div className="font-display text-xl font-bold text-warning">
                  {partnerResults.filter(r => r === 'win').length}
                </div>
              </div>
            </div>
          )}

          {/* Finished state */}
          {challenge?.status === 'finished' && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl p-4 text-center border border-warning/40 bg-warning/10">
              <Crown className="mx-auto text-warning mb-2" size={36} />
              <div className="font-display text-xl font-bold">
                {challenge.winner_id == null ? '¡Empate!' : challenge.winner_id === user?.id ? '¡GANASTE EL DESAFÍO!' : `${partnerName} gana el desafío`}
              </div>
              <div className="text-xs text-muted-foreground mt-1">+1 🃏 comodín añadido a tus bonus</div>
            </motion.div>
          )}

          <div className="flex gap-2">
            {canFinish && (
              <Button onClick={handleFinish} disabled={finishing} className="flex-1">
                <Trophy size={14} className="mr-2" /> Finalizar desafío
              </Button>
            )}
            {challenge?.status === 'finished' && (
              <Button onClick={handleClose} className="flex-1" variant="default">
                <Check size={14} className="mr-2" /> Volver a inicio
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function RoundButton({ active, variant, onClick, disabled }: { active: boolean; variant: 'win' | 'loss'; onClick: () => void; disabled?: boolean }) {
  const isWin = variant === 'win';
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex-1 px-2 py-1.5 rounded-md text-xs font-semibold border transition-all disabled:opacity-50 ${
        active
          ? isWin
            ? 'bg-success text-success-foreground border-success'
            : 'bg-destructive text-destructive-foreground border-destructive'
          : isWin
            ? 'bg-success/10 text-success border-success/40 hover:bg-success/20'
            : 'bg-destructive/10 text-destructive border-destructive/40 hover:bg-destructive/20'
      }`}
    >
      {isWin ? '✅ Gané' : '❌ Perdí'}
    </button>
  );
}
