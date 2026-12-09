import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, HardDrive, WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';

/** Pokébola dibujada en SVG: no depende de internet ni de imágenes externas. */
export function PokeballMark({ size = 56, className, spin = false }: { size?: number; className?: string; spin?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cn('drop-shadow-[0_8px_24px_hsl(350_80%_60%/0.35)]', className)}
      animate={spin && !reduce ? { rotate: [0, -12, 12, -6, 0] } : undefined}
      transition={spin ? { duration: 1.6, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' } : undefined}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="pb-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(350 85% 64%)" />
          <stop offset="100%" stopColor="hsl(350 75% 46%)" />
        </linearGradient>
        <linearGradient id="pb-bottom" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <radialGradient id="pb-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(45 100% 80%)" />
          <stop offset="100%" stopColor="hsl(45 93% 58%)" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#pb-bottom)" />
      <path d="M4 50a46 46 0 0 1 92 0Z" fill="url(#pb-top)" />
      <path d="M14 30 A40 40 0 0 1 40 10" stroke="white" strokeOpacity="0.45" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="4" y="46" width="92" height="8" fill="#0b1020" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="#0b1020" strokeWidth="5" />
      <circle cx="50" cy="50" r="15" fill="#0b1020" />
      <circle cx="50" cy="50" r="9" fill="url(#pb-core)" />
    </motion.svg>
  );
}

interface RegionTrio {
  name: string;
  /** Tono HSL del color de la región, para fondos y brillos. */
  hue: number;
  starters: [number, number, number];
}

const REGIONS: RegionTrio[] = [
  { name: 'Kanto', hue: 4, starters: [1, 4, 7] },
  { name: 'Johto', hue: 42, starters: [152, 155, 158] },
  { name: 'Hoenn', hue: 160, starters: [252, 255, 258] },
  { name: 'Sinnoh', hue: 220, starters: [387, 390, 393] },
  { name: 'Teselia', hue: 275, starters: [495, 498, 501] },
];

const spriteUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`;

/** Elige una región al azar por cada apertura, para que la pantalla no se sienta siempre igual. */
export function useRandomRegion(): RegionTrio {
  return useMemo(() => REGIONS[Math.floor(Math.random() * REGIONS.length)], []);
}

/**
 * Trío de iniciales animados de una región. Si no hay internet, las imágenes no cargan
 * y simplemente no se muestran: la pantalla sigue viéndose completa.
 */
export function StarterTrio({ region, size = 72, className }: { region: RegionTrio; size?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const visible = region.starters.filter((id) => !failed[id]);
  if (visible.length === 0) return null;

  return (
    <div className={cn('flex items-end justify-center gap-3', className)}>
      {region.starters.map((id, i) =>
        failed[id] ? null : (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 12 }}
            animate={reduce ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -6, 0] }}
            transition={
              reduce
                ? { duration: 0.3, delay: i * 0.08 }
                : { opacity: { duration: 0.4, delay: i * 0.12 }, y: { duration: 2.4, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' } }
            }
            className="relative flex flex-col items-center"
          >
            <img
              src={spriteUrl(id)}
              alt=""
              width={size}
              height={size}
              loading="eager"
              onError={() => setFailed((f) => ({ ...f, [id]: true }))}
              className="object-contain [image-rendering:pixelated]"
              style={{ width: size, height: size }}
            />
            <div className="w-10 h-1.5 rounded-full bg-black/50 blur-[2px] -mt-1" />
          </motion.div>
        ),
      )}
    </div>
  );
}

/** Fondo ambiental con el color de la región elegida. */
export function RegionGlow({ hue, className }: { hue: number; className?: string }) {
  return (
    <div className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)} aria-hidden="true">
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[38rem] h-[38rem] rounded-full blur-[120px] opacity-40"
        style={{ background: `hsl(${hue} 85% 50%)` }}
      />
      <div className="absolute -bottom-40 -right-20 w-[26rem] h-[26rem] rounded-full blur-[120px] opacity-25 bg-primary" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '22px 22px',
        }}
      />
    </div>
  );
}

/** Estado de guardado en lenguaje simple (sin términos técnicos). */
export function SyncStatusPill({ isOnline, cloudReady, className }: { isOnline: boolean; cloudReady: boolean; className?: string }) {
  let icon = <HardDrive size={13} className="text-sky-300" />;
  let text = 'Se guarda en este dispositivo';
  if (!isOnline) {
    icon = <WifiOff size={13} className="text-amber-300" />;
    text = 'Sin conexión · podés jugar igual';
  } else if (cloudReady) {
    icon = <Cloud size={13} className="text-emerald-300" />;
    text = 'Con cuenta se guarda en la nube';
  }
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-muted-foreground',
        className,
      )}
    >
      {icon}
      {text}
    </span>
  );
}
