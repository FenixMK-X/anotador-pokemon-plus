import { useState } from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Heart, Play, Users } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { APP_VERSION } from '@/lib/version';
import { cn } from '@/lib/utils';
import { AuthForm, type AuthMode } from './AuthForm';
import { PokeballMark, RegionGlow, StarterTrio, SyncStatusPill, useRandomRegion } from './AuthVisuals';

const FEATURES = [
  { icon: Heart, title: 'Vidas, combates y capturas', text: 'Todo tu Nuzlocke anotado en un solo lugar.' },
  { icon: Gamepad2, title: 'Varias partidas a la vez', text: 'Llevá MegaLocke y UniLocke en paralelo sin mezclar nada.' },
  { icon: Users, title: 'Jugá con amigos', text: 'Compartí tu código de entrenador y seguí sus partidas.' },
];

/**
 * Login para PC y tablets grandes: panel ilustrado a la izquierda y formulario a la derecha,
 * con el cursor ya en el primer campo y Enter para entrar.
 */
export function DesktopAuthScreen({ compact = false, touch = false }: { compact?: boolean; touch?: boolean }) {
  const { enterGuestMode, isOnline, isSupabaseReady } = useAuth();
  const region = useRandomRegion();
  const [mode, setMode] = useState<AuthMode>('login');

  return (
    <div className="relative min-h-[100dvh] w-full flex items-center justify-center bg-background overflow-hidden p-4 lg:p-6">
      <RegionGlow hue={region.hue} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={cn(
          'relative z-10 w-full grid rounded-[2rem] border border-white/10 bg-[#0a1020]/80 backdrop-blur-xl shadow-2xl overflow-hidden',
          compact ? 'max-w-xl grid-cols-1' : 'max-w-6xl grid-cols-[1.15fr_1fr]',
        )}
      >
        {/* Panel ilustrado */}
        {!compact && (
          <section
            className="relative p-8 xl:p-10 flex flex-col justify-between gap-6 border-r border-white/10 overflow-hidden"
            style={{
              background: `linear-gradient(150deg, hsl(${region.hue} 70% 22% / 0.85) 0%, hsl(226 47% 8% / 0.4) 65%)`,
            }}
          >
            <div className="flex items-center gap-3">
              <PokeballMark size={44} />
              <div className="leading-tight">
                <p className="font-display text-2xl font-black tracking-tight text-foreground">Megalocker</p>
                <p className="text-xs text-white/60 font-medium">Tracker de retos Nuzlocke</p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl xl:text-5xl font-black leading-[1.02] text-foreground">
                Tu reto,
                <br />
                <span className="bg-gradient-to-r from-primary to-orange-400 bg-clip-text text-transparent">sin perder nada.</span>
              </h1>
              <p className="text-base text-white/70 max-w-md leading-relaxed">
                Anotá cada vida, combate y captura. Jugá sin internet y, si querés, seguí la misma partida desde el celular.
              </p>

              <div className="relative h-32 flex items-end">
                <div
                  className="absolute left-6 bottom-2 w-72 h-16 rounded-[100%] blur-xl opacity-60"
                  style={{ background: `hsl(${region.hue} 80% 45% / 0.6)` }}
                  aria-hidden="true"
                />
                <StarterTrio region={region} size={84} className="relative justify-start gap-6" />
                <span className="absolute right-0 bottom-3 text-[11px] uppercase tracking-[0.2em] font-bold text-white/40">
                  Región {region.name}
                </span>
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-2.5">
              {FEATURES.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-white/10 text-primary flex items-center justify-center shrink-0">
                    <Icon size={17} />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-foreground">{title}</span>
                    <span className="block text-xs text-white/60">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Formulario */}
        <section className="p-8 xl:p-10 flex flex-col justify-center gap-6">
          {compact && (
            <div className="flex flex-col items-center gap-4 text-center">
              <PokeballMark size={72} spin />
              <StarterTrio region={region} size={72} />
              <p className="font-display text-3xl font-black text-foreground">Megalocker</p>
            </div>
          )}

          <div className="space-y-2">
            <h2 className="font-display text-3xl font-black text-foreground">
              {mode === 'login' ? 'Bienvenido de vuelta' : 'Creá tu entrenador'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {mode === 'login'
                ? 'Entrá para seguir tus partidas en cualquier dispositivo.'
                : 'Una cuenta para guardar tus partidas y sumar amigos.'}
            </p>
          </div>

          <AuthForm mode={mode} onModeChange={setMode} autoFocus={!touch} touch={touch} />

          <div className="flex items-center gap-3 text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
            <span className="h-px flex-1 bg-white/10" />o<span className="h-px flex-1 bg-white/10" />
          </div>

          <button
            type="button"
            onClick={enterGuestMode}
            className={cn(
              'w-full rounded-2xl bg-white/[0.05] border border-white/15 hover:bg-white/[0.09] hover:border-primary/40 text-foreground font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer',
              touch ? 'h-14 text-base' : 'h-12',
            )}
          >
            <Play size={16} className="text-primary fill-current" /> Jugar sin cuenta
          </button>

          <div className="flex items-center justify-between gap-3">
            <SyncStatusPill isOnline={isOnline} cloudReady={isSupabaseReady} />
            <span className="text-[10px] text-muted-foreground/50 font-mono">v{APP_VERSION}</span>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
