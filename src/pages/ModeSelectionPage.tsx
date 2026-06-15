import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Swords, ChevronRight, Shield, Crown, Gauge, Flame, Dices, Lock, User, Users } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useAuth } from '@/hooks/useAuth';
import { useFriends } from '@/hooks/useFriends';
import { useGameSlots } from '@/hooks/useGameSlots';
import { pushCloudSync } from '@/hooks/useCloudSync';
import { supabase } from '@/integrations/supabase/client';
import { INITIAL_REGIONS } from '@/data/initialData';
import { GameMode, Difficulty, LockVariant } from '@/types/megalocker';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

type PlayMode = 'solo' | 'dual';

export default function ModeSelectionPage() {
  const { globalState, setGameMode, resetAll } = useMegalocker();
  const { user } = useAuth();
  const { createFreshActiveSlot } = useGameSlots();
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('marco');
  const [selectedVariant, setSelectedVariant] = useState<LockVariant>('randomlocke');
  const [selectedPlayMode, setSelectedPlayMode] = useState<PlayMode>('solo');
  const [selectedFriendId, setSelectedFriendId] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [step, setStep] = useState<'mode' | 'difficulty' | 'variant' | 'playmode' | 'region' | 'waiting'>('mode');
  const [pendingSessionId, setPendingSessionId] = useState<string | null>(null);

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setStep('difficulty');
  };

  const handleDifficultyConfirm = async () => {
    if (selectedMode === 'megalocker') {
      if (user && globalState.gameMode) await pushCloudSync(user.id);
      if (user && !(await createFreshActiveSlot())) return;
      await resetAll();
      await setGameMode('megalocker', null, selectedDifficulty);
      if (user) await pushCloudSync(user.id);
      // Navigate to dashboard so the new router doesn't 404 on /select-mode
      navigate('/', { replace: true });
    } else {
      setStep('variant');
    }
  };

  const handleVariantConfirm = () => {
    setStep('playmode');
  };

  const handlePlayModeConfirm = () => {
    setStep('region');
  };

  const handleConfirmRegion = async () => {
    if (!selectedRegion) return;
    // Dual: create PENDING session, wait for partner. Don't enter game yet.
    if (selectedPlayMode === 'dual' && selectedFriendId && user) {
      const { data, error } = await supabase.from('dual_sessions').insert({
        host_id: user.id,
        partner_id: selectedFriendId,
        region_id: selectedRegion,
        difficulty: selectedDifficulty,
        variant: selectedVariant,
        status: 'pending',
      }).select().single();
      if (error || !data) {
        toast.error('No se pudo enviar la invitación', { description: error?.message });
        return;
      }
      setPendingSessionId(data.id);
      setStep('waiting');
      toast.success('Invitación enviada — esperando a tu compañero');
      return;
    }
    // Solo: enter immediately
    if (user && globalState.gameMode) await pushCloudSync(user.id);
    if (user && !(await createFreshActiveSlot())) return;
    await resetAll();
    await setGameMode('unilocker', selectedRegion, selectedDifficulty, selectedVariant);
    if (user) await pushCloudSync(user.id);
    navigate('/', { replace: true });
  };

  // Watch the pending session: if accepted → start; if rejected/deleted → back home
  useEffect(() => {
    if (!pendingSessionId || !user) return;
    const channel = supabase
      .channel(`pending-dual:${pendingSessionId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'dual_sessions', filter: `id=eq.${pendingSessionId}` }, async (payload) => {
        const row: any = payload.new;
        if (payload.eventType === 'DELETE') {
          toast.error('La invitación fue cancelada');
          setPendingSessionId(null);
          navigate('/home', { replace: true });
          return;
        }
        if (row?.status === 'active') {
          try { const s = new Set(JSON.parse(localStorage.getItem('dual_started_sessions_v1') ?? '[]')); s.add(row.id); localStorage.setItem('dual_started_sessions_v1', JSON.stringify(Array.from(s))); } catch {}
          if (user && globalState.gameMode) await pushCloudSync(user.id);
          if (user && !(await createFreshActiveSlot())) return;
          await resetAll();
          await setGameMode('unilocker', selectedRegion!, selectedDifficulty, selectedVariant, 'dual');
          if (user) await pushCloudSync(user.id);
          toast.success('¡Tu compañero aceptó! Comenzando reto...');
          setPendingSessionId(null);
          navigate('/', { replace: true });
        }
        if (row?.status === 'rejected') {
          toast.error('Tu compañero rechazó el reto');
          await supabase.from('dual_sessions').delete().eq('id', pendingSessionId);
          setPendingSessionId(null);
          navigate('/home', { replace: true });
        }
      })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [pendingSessionId, user?.id, globalState.gameMode, selectedRegion, selectedDifficulty, selectedVariant, setGameMode, resetAll, navigate, createFreshActiveSlot]);

  const handleCancelWaiting = async () => {
    if (pendingSessionId) {
      await supabase.from('dual_sessions').delete().eq('id', pendingSessionId);
    }
    setPendingSessionId(null);
    navigate('/home', { replace: true });
  };

  // Build dynamic stepper based on selected mode
  const stepsList: { key: typeof step; label: string }[] = selectedMode === 'unilocker'
    ? [
        { key: 'mode', label: 'Modo' },
        { key: 'difficulty', label: 'Dificultad' },
        { key: 'variant', label: 'Reto' },
        { key: 'playmode', label: 'Jugadores' },
        { key: 'region', label: 'Región' },
      ]
    : selectedMode === 'megalocker'
      ? [
          { key: 'mode', label: 'Modo' },
          { key: 'difficulty', label: 'Dificultad' },
        ]
      : [{ key: 'mode', label: 'Modo' }];
  const currentStepIdx = Math.max(0, stepsList.findIndex(s => s.key === step));

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-60 h-60 rounded-full bg-primary/5 blur-[80px]" />
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 rounded-full bg-accent/5 blur-[80px]" />
      </div>

      {step !== 'waiting' && stepsList.length > 1 && (
        <div className="w-full max-w-md mb-6 relative z-10">
          <div className="flex items-center gap-1.5">
            {stepsList.map((s, i) => (
              <div key={s.key} className="flex-1 flex flex-col items-center gap-1">
                <div className={`h-1.5 w-full rounded-full transition-all ${i <= currentStepIdx ? 'bg-primary' : 'bg-muted/40'}`} />
                <span className={`text-[10px] font-medium tracking-wide transition-colors ${i === currentStepIdx ? 'text-primary' : i < currentStepIdx ? 'text-foreground/70' : 'text-muted-foreground/60'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence mode="wait">
        {step === 'mode' && <ModeStep key="mode" onSelect={handleModeSelect} onBack={() => navigate('/home')} />}
        {step === 'difficulty' && (
          <DifficultyStep key="difficulty" selected={selectedDifficulty} onSelect={setSelectedDifficulty} onConfirm={handleDifficultyConfirm} onBack={() => { setStep('mode'); setSelectedMode(null); }} />
        )}
        {step === 'variant' && (
          <VariantStep key="variant" selected={selectedVariant} onSelect={setSelectedVariant} onConfirm={handleVariantConfirm} onBack={() => setStep('difficulty')} />
        )}
        {step === 'playmode' && (
          <PlayModeStep
            key="playmode"
            selected={selectedPlayMode}
            onSelect={setSelectedPlayMode}
            selectedFriendId={selectedFriendId}
            onSelectFriend={setSelectedFriendId}
            onConfirm={handlePlayModeConfirm}
            onBack={() => setStep('variant')}
          />
        )}
        {step === 'region' && (
          <RegionStep key="region" selectedRegion={selectedRegion} onSelect={setSelectedRegion} onConfirm={handleConfirmRegion} onBack={() => setStep('playmode')} />
        )}
        {step === 'waiting' && (
          <WaitingStep key="waiting" onCancel={handleCancelWaiting} />
        )}
      </AnimatePresence>
    </div>
  );
}


/* ── Mode Step ── */
function ModeStep({ onSelect, onBack }: { onSelect: (mode: GameMode) => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full max-w-md space-y-6 relative z-10">
      <div className="text-center space-y-2">
        <motion.div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto shadow-lg" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} style={{ boxShadow: '0 4px 30px hsl(45 93% 58% / 0.3)' }}>
          <Zap className="text-primary-foreground" size={28} />
        </motion.div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Megalocker</h1>
        <p className="text-muted-foreground text-sm">Elige tu modo de juego</p>
      </div>

      <div className="space-y-4">
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('megalocker')} className="w-full text-left relative overflow-hidden rounded-2xl border border-primary/30 p-5 transition-all" style={{ background: 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 10%) 100%)', boxShadow: '0 4px 20px hsl(45 93% 58% / 0.1)' }}>
          <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/5 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
              <Crown size={22} className="text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-lg font-bold text-primary">Megalocker</h3>
              <p className="text-muted-foreground text-sm mt-1">El reto completo. Todas las regiones, vidas globales, tickets y premios.</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">Todas las regiones</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">Tickets & Premios</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">50 Vidas</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-primary/50 mt-1 flex-shrink-0" />
          </div>
        </motion.button>

        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('unilocker')} className="w-full text-left relative overflow-hidden rounded-2xl border border-accent/30 p-5 transition-all" style={{ background: 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 10%) 100%)', boxShadow: '0 4px 20px hsl(262 83% 58% / 0.1)' }}>
          <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-accent/5 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0 border border-accent/30">
              <Swords size={22} className="text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-lg font-bold text-accent">Unilocker</h3>
              <p className="text-muted-foreground text-sm mt-1">Una sola región. Sin tickets ni premios. Puro desafío.</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">1 Región</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">Sin tickets</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">25 Vidas</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-accent/50 mt-1 flex-shrink-0" />
          </div>
        </motion.button>
      </div>

      <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="w-full py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm transition-colors hover:border-border/60">Volver al inicio</motion.button>
    </motion.div>
  );
}

/* ── PlayMode Step (Solo / Dual) ── */
function PlayModeStep({ selected, onSelect, selectedFriendId, onSelectFriend, onConfirm, onBack }: {
  selected: PlayMode;
  onSelect: (m: PlayMode) => void;
  selectedFriendId: string | null;
  onSelectFriend: (id: string | null) => void;
  onConfirm: () => void;
  onBack: () => void;
}) {
  const { user } = useAuth();
  const { accepted, loading } = useFriends();
  const navigate = useNavigate();

  const canConfirm = selected === 'solo' || (selected === 'dual' && !!selectedFriendId);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full max-w-md space-y-5 relative z-10">
      <div className="text-center space-y-1">
        <h2 className="font-display text-2xl font-bold">Modo de Juego</h2>
        <p className="text-muted-foreground text-sm">¿Quieres jugar solo o en pareja con un amigo?</p>
      </div>

      <div className="space-y-3">
        {/* Solo */}
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { onSelect('solo'); onSelectFriend(null); }} className={`w-full text-left rounded-2xl border p-4 transition-all ${selected === 'solo' ? 'border-primary bg-primary/10' : 'border-border/30'}`} style={selected !== 'solo' ? { background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)' } : undefined}>
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${selected === 'solo' ? 'bg-primary/20 border-primary/40' : 'bg-muted/20 border-border/30'}`}>
              <User size={20} className={selected === 'solo' ? 'text-primary' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display font-bold ${selected === 'solo' ? 'text-primary' : 'text-foreground'}`}>Solo</h3>
              <p className="text-muted-foreground text-xs">Tu reto, tus reglas, tu progreso.</p>
            </div>
            {selected === 'solo' && <Shield size={14} className="text-primary" />}
          </div>
        </motion.button>

        {/* Dual */}
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('dual')} disabled={!user} className={`w-full text-left rounded-2xl border p-4 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${selected === 'dual' ? 'border-success bg-success/10' : 'border-border/30'}`} style={selected !== 'dual' ? { background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)' } : undefined}>
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${selected === 'dual' ? 'bg-success/20 border-success/40' : 'bg-muted/20 border-border/30'}`}>
              <Users size={20} className={selected === 'dual' ? 'text-success' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display font-bold ${selected === 'dual' ? 'text-success' : 'text-foreground'}`}>Dual</h3>
              <p className="text-muted-foreground text-xs">Misma región con un amigo. Vidas independientes, progreso compartido.</p>
              {!user && <p className="text-[10px] text-warning mt-1">Inicia sesión para usar este modo</p>}
            </div>
            {selected === 'dual' && <Shield size={14} className="text-success" />}
          </div>
        </motion.button>
      </div>

      {/* Friend picker */}
      {selected === 'dual' && user && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="space-y-2 overflow-hidden">
          <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Elige tu compañero</p>
          {loading ? (
            <p className="text-sm text-muted-foreground">Cargando amigos...</p>
          ) : accepted.length === 0 ? (
            <div className="rounded-xl border border-border/40 p-4 text-center space-y-2">
              <p className="text-sm text-muted-foreground">No tienes amigos aún</p>
              <button onClick={() => navigate('/friends')} className="text-primary text-sm font-semibold underline">Ir a Amigos</button>
            </div>
          ) : (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {accepted.map(f => (
                <button key={f.id} onClick={() => onSelectFriend(f.profile.id)} className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${selectedFriendId === f.profile.id ? 'border-success bg-success/10' : 'border-border/30 hover:border-border/60'}`}>
                  <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center font-bold text-sm">
                    {(f.profile.display_name ?? '?').charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-sm">{f.profile.display_name ?? 'Sin nombre'}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{f.profile.friend_code}</div>
                  </div>
                  {selectedFriendId === f.profile.id && <Shield size={14} className="text-success" />}
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}

      <div className="flex gap-3">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} disabled={!canConfirm} className="flex-1 py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-primary text-primary-foreground" style={canConfirm ? { boxShadow: '0 4px 20px hsl(45 93% 58% / 0.3)' } : {}}>Continuar</motion.button>
      </div>
    </motion.div>
  );
}
function DifficultyStep({ selected, onSelect, onConfirm, onBack }: { selected: Difficulty; onSelect: (d: Difficulty) => void; onConfirm: () => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full max-w-md space-y-6 relative z-10">
      <div className="text-center space-y-1">
        <h2 className="font-display text-2xl font-bold">Dificultad</h2>
        <p className="text-muted-foreground text-sm">Elige el nivel de dificultad para los combates</p>
      </div>

      <div className="space-y-4">
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('normal')} className={`w-full text-left relative overflow-hidden rounded-2xl border p-5 transition-all ${selected === 'normal' ? 'border-success bg-success/10' : 'border-border/30 hover:border-border/60'}`} style={selected !== 'normal' ? { background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)' } : undefined}>
          <div className="relative flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${selected === 'normal' ? 'bg-success/20 border-success/40' : 'bg-muted/20 border-border/30'}`}>
              <Gauge size={22} className={selected === 'normal' ? 'text-success' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-lg font-bold ${selected === 'normal' ? 'text-success' : 'text-foreground'}`}>Normal</h3>
              <p className="text-muted-foreground text-sm mt-1">Niveles originales de cada combate. Ideal para disfrutar la aventura sin presión extra.</p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-success/10 text-success border border-success/20 mt-3 inline-block">Niveles base</span>
            </div>
            {selected === 'normal' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-success flex items-center justify-center flex-shrink-0 mt-1"><Shield size={12} className="text-success-foreground" /></motion.div>}
          </div>
        </motion.button>

        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('marco')} className={`w-full text-left relative overflow-hidden rounded-2xl border p-5 transition-all ${selected === 'marco' ? 'border-warning bg-warning/10' : 'border-border/30 hover:border-border/60'}`} style={selected !== 'marco' ? { background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)' } : undefined}>
          <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-warning/5 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${selected === 'marco' ? 'bg-warning/20 border-warning/40' : 'bg-muted/20 border-border/30'}`}>
              <Flame size={22} className={selected === 'marco' ? 'text-warning' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-lg font-bold ${selected === 'marco' ? 'text-warning' : 'text-foreground'}`}>Marco</h3>
              <p className="text-muted-foreground text-sm mt-1">Todos los niveles aumentados un 50%. El verdadero desafío para los más valientes.</p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-warning/10 text-warning border border-warning/20 mt-3 inline-block">Niveles +50%</span>
            </div>
            {selected === 'marco' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-warning flex items-center justify-center flex-shrink-0 mt-1"><Shield size={12} className="text-warning-foreground" /></motion.div>}
          </div>
        </motion.button>
      </div>

      <div className="flex gap-3">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm transition-colors hover:border-border/60">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} className="flex-1 py-3 rounded-xl font-bold text-sm transition-all bg-primary text-primary-foreground" style={{ boxShadow: '0 4px 20px hsl(45 93% 58% / 0.3)' }}>Continuar</motion.button>
      </div>
    </motion.div>
  );
}

/* ── Variant Step (Nuzlocke / Randomlocke) ── */
function VariantStep({ selected, onSelect, onConfirm, onBack }: { selected: LockVariant; onSelect: (v: LockVariant) => void; onConfirm: () => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full max-w-md space-y-6 relative z-10">
      <div className="text-center space-y-1">
        <h2 className="font-display text-2xl font-bold">Tipo de Reto</h2>
        <p className="text-muted-foreground text-sm">¿Cómo quieres jugar tu Unilocker?</p>
      </div>

      <div className="space-y-4">
        {/* Nuzlocke */}
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('nuzlocke')} className={`w-full text-left relative overflow-hidden rounded-2xl border p-5 transition-all ${selected === 'nuzlocke' ? 'border-primary bg-primary/10' : 'border-border/30 hover:border-border/60'}`} style={selected !== 'nuzlocke' ? { background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)' } : undefined}>
          <div className="relative flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${selected === 'nuzlocke' ? 'bg-primary/20 border-primary/40' : 'bg-muted/20 border-border/30'}`}>
              <Lock size={22} className={selected === 'nuzlocke' ? 'text-primary' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-lg font-bold ${selected === 'nuzlocke' ? 'text-primary' : 'text-foreground'}`}>Nuzlocke</h3>
              <p className="text-muted-foreground text-sm mt-1">Reglas clásicas de Nuzlocke. Solo capturas el primer Pokémon de cada ruta.</p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 mt-3 inline-block">Clásico</span>
            </div>
            {selected === 'nuzlocke' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1"><Shield size={12} className="text-primary-foreground" /></motion.div>}
          </div>
        </motion.button>

        {/* Randomlocke */}
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('randomlocke')} className={`w-full text-left relative overflow-hidden rounded-2xl border p-5 transition-all ${selected === 'randomlocke' ? 'border-accent bg-accent/10' : 'border-border/30 hover:border-border/60'}`} style={selected !== 'randomlocke' ? { background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)' } : undefined}>
          <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-accent/5 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${selected === 'randomlocke' ? 'bg-accent/20 border-accent/40' : 'bg-muted/20 border-border/30'}`}>
              <Dices size={22} className={selected === 'randomlocke' ? 'text-accent' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-lg font-bold ${selected === 'randomlocke' ? 'text-accent' : 'text-foreground'}`}>Randomlocke</h3>
              <p className="text-muted-foreground text-sm mt-1">Nuzlocke con Pokémon aleatorios. Lo que te toque, te toca.</p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20 mt-3 inline-block">Aleatorio</span>
            </div>
            {selected === 'randomlocke' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-1"><Shield size={12} className="text-accent-foreground" /></motion.div>}
          </div>
        </motion.button>
      </div>

      <div className="flex gap-3">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm transition-colors hover:border-border/60">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} className="flex-1 py-3 rounded-xl font-bold text-sm transition-all bg-accent text-accent-foreground" style={{ boxShadow: '0 4px 20px hsl(262 83% 58% / 0.3)' }}>Continuar</motion.button>
      </div>
    </motion.div>
  );
}

/* ── Region Step ── */
function RegionStep({ selectedRegion, onSelect, onConfirm, onBack }: { selectedRegion: string | null; onSelect: (id: string) => void; onConfirm: () => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full max-w-md space-y-5 relative z-10">
      <div className="text-center space-y-1">
        <h2 className="font-display text-2xl font-bold">Elige tu Región</h2>
        <p className="text-muted-foreground text-sm">Selecciona la región para tu Unilocker</p>
      </div>

      <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1 custom-scrollbar">
        {INITIAL_REGIONS.map((region, i) => (
          <motion.button key={region.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => onSelect(region.id)} className={`w-full text-left rounded-xl border p-4 transition-all ${selectedRegion === region.id ? 'border-accent bg-accent/10' : 'border-border/30 hover:border-border/60'}`} style={{ background: selectedRegion === region.id ? undefined : 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)' }}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{region.icon}</span>
              <div className="flex-1">
                <h3 className="font-display font-bold text-sm">{region.name}</h3>
                <p className="text-muted-foreground text-xs">{region.game}</p>
              </div>
              {selectedRegion === region.id && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-accent flex items-center justify-center"><Shield size={12} className="text-accent-foreground" /></motion.div>}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="flex gap-3">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm transition-colors hover:border-border/60">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} disabled={!selectedRegion} className="flex-1 py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-accent text-accent-foreground" style={selectedRegion ? { boxShadow: '0 4px 20px hsl(262 83% 58% / 0.3)' } : {}}>Comenzar</motion.button>
      </div>
    </motion.div>
  );
}

/* ── Waiting for partner to accept ── */
function WaitingStep({ onCancel }: { onCancel: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="w-full max-w-md space-y-6 relative z-10 text-center">
      <motion.div
        className="w-20 h-20 rounded-3xl gradient-gold flex items-center justify-center mx-auto"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ boxShadow: '0 8px 40px hsl(45 93% 58% / 0.4)' }}
      >
        <Users className="text-primary-foreground" size={36} />
      </motion.div>
      <div className="space-y-2">
        <h2 className="font-display text-2xl font-bold">Esperando a tu compañero...</h2>
        <p className="text-muted-foreground text-sm">Le ha llegado la invitación. El reto comenzará automáticamente cuando acepte.</p>
      </div>
      <div className="flex justify-center gap-1">
        {[0, 1, 2].map(i => (
          <motion.div key={i} className="w-2 h-2 rounded-full bg-primary" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
        ))}
      </div>
      <motion.button whileTap={{ scale: 0.95 }} onClick={onCancel} className="w-full py-3 rounded-xl border border-destructive/40 text-destructive font-medium text-sm hover:bg-destructive/10 transition-colors">
        Cancelar invitación
      </motion.button>
    </motion.div>
  );
}

