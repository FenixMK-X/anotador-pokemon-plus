import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Cloud,
  CloudOff,
  LogIn,
  UserPlus,
  Play,
  Plus,
  Trash2,
  Heart,
  MapPin,
  LogOut,
  Users,
  Smartphone,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { APP_VERSION } from '@/lib/version';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function WelcomeAuthPage() {
  const {
    user,
    guestModeEntered,
    isSupabaseReady,
    isOnline,
    slots,
    enterGuestMode,
    exitToAuthScreen,
    selectSlot,
    createNewSlot,
    deleteSlot,
    signIn,
    signUp,
    signOut,
  } = useAuth();

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [newSlotName, setNewSlotName] = useState('');
  const [showNewSlotInput, setShowNewSlotInput] = useState(false);

  const isInSlotHub = Boolean(user || guestModeEntered);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = tab === 'login' ? await signIn(email, password) : await signUp(email, password, username);
      if (!res.ok) {
        toast.error(res.error || 'No se pudo completar el acceso');
        return;
      }
      toast.success(
        tab === 'login' ? '¡Bienvenido de vuelta!' : 'Cuenta creada y lista para sincronizar',
        { icon: '☁️' }
      );
      setEmail('');
      setPassword('');
      setUsername('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleStartNewGame = (e?: React.FormEvent) => {
    e?.preventDefault();
    createNewSlot(newSlotName || undefined);
    setNewSlotName('');
    setShowNewSlotInput(false);
  };

  const handleDeleteSlot = async (slotId: string, slotName: string) => {
    if (!window.confirm(`¿Eliminar la partida "${slotName}"? Esta acción borra el progreso de ese slot.`)) {
      return;
    }
    await deleteSlot(slotId);
    toast.success(`Partida "${slotName}" eliminada`);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden flex items-center justify-center p-4 sm:p-6 lg:p-10">
      {/* Fondos suaves ambientales */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-24 w-72 h-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-1/4 -right-24 w-72 h-72 rounded-full bg-accent/10 blur-[100px]" />
      </div>

      {!isInSlotHub ? (
        /* ── PASO 1: PANTALLA DE LOGIN / ACCESO ANTES DE ELEGIR MODO ── */
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md lg:max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10"
        >
          {/* Columna de bienvenida (PC destacada, móvil compacta) */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-3">
              <div
                className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center shadow-xl shrink-0"
                style={{ boxShadow: '0 8px 32px hsl(45 93% 58% / 0.35)' }}
              >
                <Zap size={28} className="text-primary-foreground" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
                    Megalocker
                  </h1>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-primary font-mono font-bold">
                    v{APP_VERSION}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                  Tracker Nuzlocke, Combate y Partidas en la Nube
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md mx-auto lg:mx-0">
              Iniciá sesión una sola vez con internet para sincronizar tus partidas entre <strong className="text-foreground">PC y celular</strong>, o jugá en modo 100% offline.
            </p>

            <div className="hidden lg:grid grid-cols-1 gap-3 pt-2 max-w-md">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-9 h-9 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
                  <Smartphone size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Continuá entre PC y Celular</p>
                  <p className="text-[11px] text-muted-foreground">Guardado automático en Supabase + funcionamiento offline total.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-9 h-9 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Múltiples partidas simultáneas</p>
                  <p className="text-[11px] text-muted-foreground">Llevá varios MegaLocke o UniLocke en paralelo sin pisar nada.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">Sistema de Amigos</p>
                  <p className="text-[11px] text-muted-foreground">Compartí tu código ML-XXXX y seguí las runs de tus amigos.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tarjeta de Login / Registro */}
          <div className="lg:col-span-6">
            <div className="glass-card-elevated rounded-3xl border border-white/10 p-6 sm:p-7 shadow-2xl space-y-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-extrabold text-foreground">Acceso de Entrenador</h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-muted-foreground">
                  {isOnline ? <Cloud size={12} className="text-emerald-400" /> : <CloudOff size={12} className="text-amber-400" />}
                  {isSupabaseReady ? 'Supabase' : 'Local Multi-Cuenta'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/10">
                <button
                  type="button"
                  onClick={() => setTab('login')}
                  className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    tab === 'login' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <LogIn size={14} /> Iniciar sesión
                </button>
                <button
                  type="button"
                  onClick={() => setTab('register')}
                  className={`py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    tab === 'register' ? 'bg-accent text-accent-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <UserPlus size={14} /> Crear cuenta
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                {tab === 'register' && (
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-muted-foreground">Nombre de entrenador (@usuario)</label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="ej. FenixTrainer"
                      required
                      minLength={3}
                      maxLength={24}
                      className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">Correo electrónico</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    required
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground">Contraseña</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    required
                    minLength={6}
                    className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-5 rounded-2xl font-bold text-sm gradient-gold text-primary-foreground gap-2 cursor-pointer"
                >
                  {submitting ? 'Conectando...' : tab === 'login' ? 'Entrar a mi cuenta' : 'Crear cuenta y vincular'}
                  <ArrowRight size={16} />
                </Button>
              </form>

              <div className="relative py-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-[11px] uppercase">
                  <span className="bg-[#0d1323] px-3 text-muted-foreground font-semibold">o jugá directo</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={enterGuestMode}
                className="w-full py-5 rounded-2xl border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-foreground font-semibold gap-2 cursor-pointer"
              >
                <CloudOff size={15} className="text-muted-foreground" />
                Iniciar sin cuenta (Modo Offline local)
              </Button>
            </div>
          </div>
        </motion.div>
      ) : (
        /* ── PASO 2: HUB DE PARTIDAS SIMULTÁNEAS (CONTINUAR / NUEVA PARTIDA) ── */
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl space-y-6 relative z-10"
        >
          {/* Cabecera del Hub */}
          <div className="glass-card-elevated rounded-3xl p-5 sm:p-6 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {user ? (
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${user.avatarDexId}.png`}
                  alt={user.username}
                  className="w-14 h-14 rounded-2xl bg-black/40 border border-primary/30 object-contain p-1 shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center shrink-0">
                  <Zap size={26} className="text-primary-foreground" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display text-2xl font-extrabold text-foreground">
                    {user ? `¡Hola, @${user.username}!` : 'Modo Invitado (Offline)'}
                  </h1>
                  {user && (
                    <span className="text-[11px] px-2 py-0.5 rounded-lg bg-primary/15 border border-primary/30 text-primary font-mono font-bold">
                      {user.friendCode}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Elegí una partida para continuar o iniciá una nueva en paralelo.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={signOut}
                  className="rounded-xl border-white/10 bg-white/5 hover:bg-red-500/15 hover:text-red-400 hover:border-red-500/30 gap-1.5 cursor-pointer"
                >
                  <LogOut size={14} /> Cambiar cuenta
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={exitToAuthScreen}
                  className="rounded-xl border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 gap-1.5 cursor-pointer"
                >
                  <LogIn size={14} /> Iniciar sesión
                </Button>
              )}
            </div>
          </div>

          {/* Botón Nueva Partida */}
          <div className="glass-card rounded-3xl p-5 border border-primary/25 bg-primary/[0.04]">
            {showNewSlotInput ? (
              <form onSubmit={handleStartNewGame} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={newSlotName}
                  onChange={(e) => setNewSlotName(e.target.value)}
                  placeholder="Nombre de la partida (ej. Alola Expandida, MegaLocke #2...)"
                  autoFocus
                  className="flex-1 rounded-xl bg-black/40 border border-white/15 px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-primary"
                />
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="rounded-xl gradient-gold text-primary-foreground font-bold gap-1.5 px-5 cursor-pointer"
                  >
                    <Sparkles size={15} /> Crear y elegir modo
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowNewSlotInput(false)}
                    className="rounded-xl text-muted-foreground cursor-pointer"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display font-bold text-base text-foreground">Iniciar una nueva aventura</h2>
                  <p className="text-xs text-muted-foreground">
                    Creá un slot independiente para elegir MegaLocke o UniLocke sin borrar tus otras partidas.
                  </p>
                </div>
                <Button
                  onClick={() => setShowNewSlotInput(true)}
                  className="rounded-2xl gradient-gold text-primary-foreground font-bold gap-2 px-5 py-5 cursor-pointer shrink-0"
                >
                  <Plus size={18} /> Iniciar nueva partida
                </Button>
              </div>
            )}
          </div>

          {/* Lista de partidas guardadas (Continuar partida) */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground px-1">
              Continuar partida ({slots.length})
            </h2>

            {slots.length === 0 ? (
              <div className="glass-card rounded-3xl p-8 border border-dashed border-white/10 text-center space-y-3">
                <p className="font-semibold text-sm text-foreground">Todavía no tenés partidas registradas en este perfil</p>
                <p className="text-xs text-muted-foreground">
                  Si ya tenías una partida guardada en este dispositivo antes de esta actualización, podés abrir el slot clásico directo.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <Button
                    onClick={() => selectSlot('default')}
                    variant="outline"
                    className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 gap-2 cursor-pointer"
                  >
                    <Play size={14} className="text-primary" /> Abrir partida local existente
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="glass-card-elevated rounded-3xl p-5 border border-white/10 hover:border-primary/35 transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display font-extrabold text-lg text-foreground">{slot.name}</h3>
                          <div className="flex items-center gap-1.5 flex-wrap mt-1">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25">
                              {slot.gameMode === 'unilocker'
                                ? 'Unilocker'
                                : slot.gameMode === 'megalocker'
                                  ? 'Megalocker'
                                  : 'Sin configurar'}
                            </span>
                            {slot.alolaVariant === 'expanded' && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/25">
                                Alola Expandida Gen 8–9
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSlot(slot.id, slot.name)}
                          title="Eliminar partida"
                          className="p-2 rounded-xl text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={13} className="text-primary" />
                          {slot.regionName || 'Listo para empezar'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-rose-400">
                          <Heart size={13} />
                          {slot.remainingLives} vidas
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${Math.min(100, slot.progressPct)}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-muted-foreground">
                          <span>Progreso: {slot.progressPct}%</span>
                          <span>Actualizado: {new Date(slot.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => selectSlot(slot.id)}
                      className="w-full rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold gap-2 cursor-pointer"
                    >
                      <Play size={15} /> Continuar partida
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
