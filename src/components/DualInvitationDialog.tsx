// Global dialog: shows incoming dual invitations + auto-starts the run when accepted.
// Mounted once at the app root so any user (host or partner) reacts to status changes.

import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Swords, Check, X } from 'lucide-react';
import { useDualInvitations } from '@/hooks/useDualInvitations';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { INITIAL_REGIONS } from '@/data/initialData';
import { Difficulty, LockVariant } from '@/types/megalocker';

const STARTED_KEY = 'dual_started_sessions_v1';

function getStartedSet(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(STARTED_KEY) ?? '[]')); } catch { return new Set(); }
}
function markStarted(id: string) {
  const s = getStartedSet(); s.add(id); localStorage.setItem(STARTED_KEY, JSON.stringify(Array.from(s)));
}

export function DualInvitationDialog() {
  const { user } = useAuth();
  const { incoming, accept, reject } = useDualInvitations();
  const { setGameMode, globalState } = useMegalocker();
  const navigate = useNavigate();
  const lastSeenRef = useRef<Set<string>>(new Set());
  const acceptingRef = useRef(false);

  const current = incoming[0];

  // Watch active dual sessions where I'm a participant → start unilocker locally if not yet,
  // and react to cancellation by the partner.
  useEffect(() => {
    if (!user) return;
    const channel = supabase
      .channel(`dual-active:${user.id}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'dual_sessions' }, async (payload) => {
        const row: any = payload.new;
        if (!row || (row.host_id !== user.id && row.partner_id !== user.id)) return;
        const started = getStartedSet();
        if (row.status === 'active' && !started.has(row.id) && globalState.gameMode !== 'unilocker') {
          markStarted(row.id);
          toast.success('¡Reto dual iniciado!', { description: `Región: ${row.region_id}` });
          await setGameMode('unilocker', row.region_id, row.difficulty as Difficulty, row.variant as LockVariant);
          navigate('/', { replace: true });
        }
        if (row.status === 'rejected' && row.host_id === user.id) {
          toast.error('Tu compañero rechazó el reto');
        }
        if (row.status === 'cancelled') {
          toast.warning('El reto dual fue cancelado por el otro jugador');
          window.dispatchEvent(new Event('megalocker:dual-ended'));
        }
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user?.id, globalState.gameMode, setGameMode, navigate]);

  // toast for newly arrived incoming invites
  useEffect(() => {
    for (const inv of incoming) {
      if (!lastSeenRef.current.has(inv.id)) {
        lastSeenRef.current.add(inv.id);
        toast.message('🤝 Nueva invitación dual', { description: `${inv.host_name} te invitó a ${inv.region_id}` });
      }
    }
  }, [incoming]);

  if (!current) return null;

  const region = INITIAL_REGIONS.find(r => r.id === current.region_id);

  const handleAccept = async () => {
    if (acceptingRef.current) return;
    acceptingRef.current = true;
    await accept(current.id);
    markStarted(current.id);
    toast.success('Aceptado — preparando reto...');
    await setGameMode('unilocker', current.region_id, current.difficulty as Difficulty, current.variant as LockVariant);
    navigate('/', { replace: true });
  };

  const handleReject = async () => {
    await reject(current.id);
    toast.info('Invitación rechazada');
  };

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Swords className="text-primary" size={20} />
            Invitación al Modo Dual
          </DialogTitle>
          <DialogDescription>
            <span className="font-semibold text-primary">{current.host_name}</span> te invita a un reto Unilocker.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-muted-foreground">Región</span><span className="font-semibold">{region?.name ?? current.region_id}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Dificultad</span><span className="font-semibold capitalize">{current.difficulty}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">Variante</span><span className="font-semibold capitalize">{current.variant}</span></div>
        </div>

        <DialogFooter className="flex-row gap-2 sm:justify-stretch">
          <Button variant="outline" className="flex-1" onClick={handleReject}><X size={16} className="mr-1" /> Rechazar</Button>
          <Button className="flex-1" onClick={handleAccept}><Check size={16} className="mr-1" /> Aceptar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
