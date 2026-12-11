import { Monitor, Globe, Smartphone } from 'lucide-react';
import { useViewMode, type ViewMode } from '@/contexts/ViewModeContext';
import { cn } from '@/lib/utils';

interface ViewModeSwitcherProps {
  compact?: boolean;
  className?: string;
}

const OPTIONS: { id: ViewMode; label: string; shortLabel: string; icon: typeof Monitor; title: string }[] = [
  { id: 'desktop', label: 'PC', shortLabel: 'PC', icon: Monitor, title: 'Vista PC Escritorio (Sidebar + Doble Panel)' },
  { id: 'web', label: 'Web', shortLabel: 'Web', icon: Globe, title: 'Vista Navegador Web (Barra Horizontal)' },
  { id: 'mobile', label: 'Móvil', shortLabel: 'Móvil', icon: Smartphone, title: 'Vista Celular (Dock Táctil)' },
];

export function ViewModeSwitcher({ compact = false, className }: ViewModeSwitcherProps) {
  const { mode, preference, setPreference } = useViewMode();

  return (
    <div
      role="group"
      aria-label="Selector de interfaz (PC, Navegador Web, Móvil)"
      className={cn(
        'inline-flex items-center p-0.5 rounded-xl bg-[#09090d] border border-white/[0.1] gap-0.5',
        className
      )}
    >
      {OPTIONS.map((opt) => {
        const active = mode === opt.id;
        const Icon = opt.icon;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setPreference(opt.id)}
            title={opt.title}
            aria-pressed={active}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-lg font-semibold transition-all cursor-pointer active:scale-95',
              compact ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs flex-1',
              active
                ? 'bg-primary text-white shadow-[0_0_14px_hsl(351_86%_56%/0.4)]'
                : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.05]'
            )}
          >
            <Icon size={compact ? 12 : 13} className="shrink-0" />
            <span>{compact ? opt.shortLabel : opt.label}</span>
          </button>
        );
      })}
      {preference !== 'auto' && !compact && (
        <button
          type="button"
          onClick={() => setPreference('auto')}
          title="Volver a detección automática según dispositivo"
          className="px-1.5 py-1.5 rounded-lg text-[10px] font-mono text-muted-foreground hover:text-foreground hover:bg-white/[0.05] transition-colors cursor-pointer"
        >
          Auto
        </button>
      )}
    </div>
  );
}
