import { useEffect, useId, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Eye, EyeOff, Loader2, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export type AuthMode = 'login' | 'register';

const LAST_EMAIL_KEY = 'megalocker-last-email';

export function readLastEmail(): string {
  try {
    return localStorage.getItem(LAST_EMAIL_KEY) || '';
  } catch {
    return '';
  }
}

function rememberEmail(email: string) {
  try {
    localStorage.setItem(LAST_EMAIL_KEY, email.trim().toLowerCase());
  } catch {
    // ignore
  }
}

interface AuthFormProps {
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  /** En PC el cursor arranca en el primer campo; en celular no, para no abrir el teclado de golpe. */
  autoFocus?: boolean;
  /** Campos y botones más altos para dedos (celular). */
  touch?: boolean;
  onSuccess?: () => void;
}

export function AuthForm({ mode, onModeChange, autoFocus = false, touch = false, onSuccess }: AuthFormProps) {
  const { signIn, signUp } = useAuth();
  const ids = useId();
  const [email, setEmail] = useState(readLastEmail);
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setError(null);
    if (autoFocus) firstFieldRef.current?.focus();
  }, [mode, autoFocus]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = mode === 'login' ? await signIn(email, password) : await signUp(email, password, username);
      if (!res.ok) {
        setError(res.error || 'No se pudo completar el acceso.');
        return;
      }
      rememberEmail(email);
      toast.success(mode === 'login' ? '¡Bienvenido de vuelta!' : '¡Cuenta creada!', { icon: '⚡' });
      setPassword('');
      onSuccess?.();
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = cn(
    'w-full rounded-2xl bg-black/40 border border-white/10 px-4 text-foreground placeholder:text-muted-foreground/60',
    'focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/25 transition-colors',
    touch ? 'h-14 text-base' : 'h-12 text-sm',
  );
  const labelClass = 'text-xs font-semibold text-muted-foreground';

  return (
    <div className="space-y-5">
      <div role="tablist" aria-label="Tipo de acceso" className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-black/40 border border-white/10">
        {([
          { id: 'login', label: 'Iniciar sesión', icon: LogIn },
          { id: 'register', label: 'Crear cuenta', icon: UserPlus },
        ] as const).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            onClick={() => onModeChange(id)}
            className={cn(
              'rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer',
              touch ? 'h-12 text-sm' : 'h-10 text-xs',
              mode === id ? 'gradient-gold text-primary-foreground shadow-md' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
        {mode === 'register' && (
          <div className="space-y-1.5">
            <label htmlFor={`${ids}-user`} className={labelClass}>Nombre de entrenador</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">@</span>
              <input
                id={`${ids}-user`}
                ref={mode === 'register' ? firstFieldRef : undefined}
                type="text"
                autoComplete="username"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="FenixTrainer"
                required
                minLength={3}
                maxLength={24}
                className={cn(fieldClass, 'pl-8')}
              />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor={`${ids}-email`} className={labelClass}>Correo</label>
          <input
            id={`${ids}-email`}
            ref={mode === 'login' ? firstFieldRef : undefined}
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
            required
            className={fieldClass}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${ids}-pass`} className={labelClass}>Contraseña</label>
          <div className="relative">
            <input
              id={`${ids}-pass`}
              type={showPassword ? 'text' : 'password'}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              enterKeyHint="go"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'register' ? 'Mínimo 6 caracteres' : '••••••••'}
              required
              minLength={6}
              className={cn(fieldClass, 'pr-12')}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/5 cursor-pointer"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {error && (
          <div role="alert" className="flex items-start gap-2 rounded-2xl border border-accent/40 bg-accent/10 px-3.5 py-3 text-sm text-foreground">
            <AlertCircle size={18} className="text-accent shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={cn(
            'w-full rounded-2xl gradient-gold text-primary-foreground font-extrabold flex items-center justify-center gap-2 shadow-lg cursor-pointer',
            'transition-transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-wait',
            touch ? 'h-14 text-base' : 'h-12 text-sm',
          )}
          style={{ boxShadow: '0 10px 30px hsl(45 93% 58% / 0.25)' }}
        >
          {submitting ? (
            <>
              <Loader2 size={18} className="animate-spin" /> Conectando…
            </>
          ) : (
            <>
              {mode === 'login' ? 'Entrar' : 'Crear mi cuenta'} <ArrowRight size={18} />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
