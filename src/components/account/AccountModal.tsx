import { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Cloud, CloudOff, RefreshCw, LogOut, Copy, Check, Shield, UserPlus, LogIn, Sparkles, Layers } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const AVATAR_CHOICES = [25, 6, 94, 448, 658, 724, 778, 1000];

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
}

export function AccountModal({ open, onClose }: AccountModalProps) {
  const { user, isSupabaseReady, isOnline, syncStatus, lastSyncedAt, signIn, signUp, signOut, updateProfile, returnToSlotHub } = useAuth();
  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = tab === 'login' ? await signIn(email, password) : await signUp(email, password, username);
      if (!res.ok) {
        toast.error(res.error || 'Error de autenticación');
        return;
      }
      toast.success(tab === 'login' ? 'Sesión iniciada correctamente' : 'Cuenta creada y vinculada', { icon: '☁️' });
      setEmail('');
      setPassword('');
      setUsername('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = () => {
    if (!user) return;
    navigator.clipboard.writeText(user.friendCode);
    setCopied(true);
    toast.success(`Código ${user.friendCode} copiado`);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success('Volviste al modo Invitado offline (tu cuenta quedó guardada)');
    onClose();
  };

  const content = (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-white/10 bg-[#0b101d]/95 p-6 shadow-2xl space-y-5 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
              {isOnline ? <Cloud size={18} /> : <CloudOff size={18} />}
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold text-foreground">
                {user ? 'Tu Cuenta Megalocker' : 'Cuenta y Nube Offline-First'}
              </h2>
              <p className="text-[11px] text-muted-foreground">
                {isSupabaseReady ? 'Conectado a Supabase' : 'Modo multi-cuenta local (Supabase listo para vincular)'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {user ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${user.avatarDexId}.png`}
                alt={user.username}
                className="w-14 h-14 rounded-2xl bg-black/40 border border-white/10 object-contain p-1"
              />
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-base text-foreground truncate">@{user.username}</p>
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                <div className="mt-1.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-primary/15 border border-primary/30 text-[11px] font-mono font-bold text-primary hover:bg-primary/25 transition-colors cursor-pointer"
                  >
                    <span>{user.friendCode}</span>
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                  </button>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                    {syncStatus === 'syncing' && <RefreshCw size={11} className="animate-spin text-primary" />}
                    {syncStatus === 'synced' ? 'Sincronizado' : syncStatus === 'offline' ? 'Offline local' : isSupabaseReady ? 'Listo' : 'Local'}
                  </span>
                </div>
              </div>
            </div>

            {/* Selector de avatar rápido */}
            <div className="space-y-2">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">Avatar de Entrenador</p>
              <div className="grid grid-cols-8 gap-1.5">
                {AVATAR_CHOICES.map((dexId) => (
                  <button
                    key={dexId}
                    type="button"
                    onClick={() => updateProfile({ avatarDexId: dexId })}
                    className={`rounded-xl p-1 border transition-all cursor-pointer ${
                      user.avatarDexId === dexId
                        ? 'border-primary bg-primary/15 scale-105'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/25'
                    }`}
                  >
                    <img
                      src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${dexId}.png`}
                      alt={`#${dexId}`}
                      className="w-full aspect-square object-contain"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Privacidad con amigos */}
            <label className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/10 cursor-pointer">
              <div className="flex items-center gap-2.5">
                <Shield size={16} className="text-accent shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-foreground">Compartir progreso con amigos</p>
                  <p className="text-[11px] text-muted-foreground">Muestra región, vidas y equipo a amigos aceptados.</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={user.shareProgress}
                onChange={(e) => updateProfile({ shareProgress: e.target.checked })}
                className="accent-primary w-4 h-4 cursor-pointer"
              />
            </label>

            {lastSyncedAt && (
              <p className="text-[11px] text-center text-muted-foreground">
                Última sincronización: {new Date(lastSyncedAt).toLocaleString()}
              </p>
            )}

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                returnToSlotHub();
                onClose();
              }}
              className="w-full rounded-2xl border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 gap-2 cursor-pointer"
            >
              <Layers size={15} />
              Mis Partidas (Cambiar / Nueva)
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleSignOut}
              className="w-full rounded-2xl border-red-500/30 text-red-400 hover:bg-red-500/15 hover:text-red-300 gap-2 cursor-pointer"
            >
              <LogOut size={15} />
              Cerrar sesión / Cambiar de cuenta
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-black/40 border border-white/10">
              <button
                type="button"
                onClick={() => setTab('login')}
                className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  tab === 'login' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <LogIn size={14} /> Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => setTab('register')}
                className={`py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  tab === 'register' ? 'bg-accent text-accent-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <UserPlus size={14} /> Crear cuenta
              </button>
            </div>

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

            <div className="rounded-2xl bg-primary/5 border border-primary/20 p-3 text-[11px] text-muted-foreground flex items-start gap-2">
              <Sparkles size={14} className="text-primary shrink-0 mt-0.5" />
              <span>
                {isSupabaseReady
                  ? 'Solo necesitás internet la primera vez para vincular tu cuenta. Luego podés jugar offline y se sincronizará sola entre PC y celular.'
                  : 'Podés probar cuentas separadas ya mismo en modo local. Para sincronizar entre PC y celular, pegá tus claves de Supabase en .env.local.'}
              </span>
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="w-full py-5 rounded-2xl font-bold text-sm gradient-gold text-primary-foreground cursor-pointer"
            >
              {submitting ? 'Procesando...' : tab === 'login' ? 'Entrar y vincular' : 'Crear cuenta y vincular'}
            </Button>
          </form>
        )}
      </div>
    </div>
  );

  return createPortal(content, document.body);
}
