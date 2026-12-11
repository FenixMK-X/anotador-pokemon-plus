import { useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map as MapIcon, BookOpen, Ghost, Users, Swords, Settings, Zap, Heart, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_VERSION } from '@/lib/version';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { HudLauncherButton } from '@/components/hud/HudLauncherButton';
import { ViewModeSwitcher } from '@/components/ViewModeSwitcher';
import { INITIAL_GLOBAL_LIVES, UNILOCKER_REGION_LIVES } from '@/types/megalocker';

export function DesktopSidebar() {
  const location = useLocation();
  const { globalState, regions, battles } = useMegalocker();
  const { isDesktop } = useViewMode();

  const isUnilocker = globalState.gameMode === 'unilocker';

  const telemetry = useMemo(() => {
    const activeRegions =
      isUnilocker && globalState.selectedRegionId
        ? regions.filter((r) => r.id === globalState.selectedRegionId)
        : regions;

    let total = 0;
    let done = 0;
    let activeRegion = activeRegions[0];
    let nextBattle = null as (typeof battles)[number] | null;

    for (const r of activeRegions) {
      const list = battles.filter((b) => b.regionId === r.id);
      const completed = list.filter((b) => b.completed).length;
      total += list.length;
      done += completed;
      if (!nextBattle && completed < list.length) {
        activeRegion = r;
        nextBattle = list.find((b) => !b.completed) || null;
      }
    }

    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const lives = isUnilocker && activeRegion ? activeRegion.remainingLives : globalState.totalLives;
    const maxLives = isUnilocker ? UNILOCKER_REGION_LIVES : INITIAL_GLOBAL_LIVES;

    return { pct, lives, maxLives, activeRegion, nextBattle };
  }, [isUnilocker, globalState.selectedRegionId, globalState.totalLives, regions, battles]);

  if (!isDesktop) return null;

  const adventureItems = [
    { path: '/', icon: Home, label: 'Inicio', shortcut: '1' },
    isUnilocker && globalState.selectedRegionId
      ? { path: `/region/${globalState.selectedRegionId}`, icon: MapIcon, label: telemetry.activeRegion?.name || 'Mi Región', shortcut: '2' }
      : { path: '/regions', icon: MapIcon, label: 'Regiones', shortcut: '2' },
    { path: '/team', icon: Users, label: 'Equipo', shortcut: '4' },
  ];

  const challengeItems = [
    { path: '/referencia', icon: BookOpen, label: 'Pokédex', shortcut: '3' },
    ...(globalState.enableCombat === true
      ? [{ path: '/combat', icon: Swords, label: 'Combate', shortcut: '' }]
      : []),
    { path: '/graveyard', icon: Ghost, label: 'Cementerio', shortcut: '5' },
  ];

  const renderNavItem = (item: { path: string; icon: typeof Home; label: string; shortcut: string }) => {
    const isActive =
      location.pathname === item.path ||
      (item.path === '/regions' && location.pathname.startsWith('/region/')) ||
      (item.path === '/referencia' && location.pathname === '/pokedex');

    return (
      <NavLink
        key={item.path}
        to={item.path}
        aria-current={isActive ? 'page' : undefined}
        className={cn(
          'group relative flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
          isActive
            ? 'bg-primary text-white font-semibold shadow-[0_6px_20px_-6px_hsl(351_86%_56%/0.65)]'
            : 'text-muted-foreground hover:text-white hover:bg-white/[0.05]'
        )}
      >
        <span className="flex items-center gap-3 min-w-0">
          <item.icon size={17} className="shrink-0" />
          <span className="truncate">{item.label}</span>
        </span>
        {item.shortcut && (
          <kbd
            className={cn(
              'text-[10px] font-mono px-1.5 py-0.5 rounded border',
              isActive
                ? 'bg-black/25 border-white/20 text-white'
                : 'bg-white/[0.03] border-white/[0.07] text-muted-foreground/60'
            )}
          >
            {item.shortcut}
          </kbd>
        )}
      </NavLink>
    );
  };

  const modeBadge = isUnilocker ? 'Unilocker' : 'Megalocker';

  return (
    <aside
      aria-label="Estación de mando PC"
      className="fixed inset-y-0 left-0 z-40 w-[260px] flex flex-col border-r border-white/[0.08] bg-[#09090d]"
    >
      {/* Cabecera Marca Obsidian + Crimson */}
      <div className="px-4 py-4 flex items-center gap-3 border-b border-white/[0.07]">
        <div className="w-10 h-10 rounded-xl gradient-crimson flex items-center justify-center shrink-0 shadow-[0_0_20px_hsl(351_86%_56%/0.45)]">
          <Zap size={19} className="text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold text-base tracking-tight text-white">
              Megalocker
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-primary/15 text-primary border border-primary/30 font-bold">
              PC
            </span>
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {modeBadge} · v{APP_VERSION}
          </p>
        </div>
      </div>

      {/* Telemetría en Vivo (Exclusiva de Estación PC) */}
      <div className="px-3.5 pt-3.5">
        <div className="p-3 rounded-2xl bg-[#111117] border border-white/[0.08] space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-white/90">
              <Heart size={13} className="text-primary fill-primary" />
              Vidas
            </span>
            <span className="font-mono font-extrabold text-primary tabular-nums">
              {telemetry.lives} / {telemetry.maxLives}
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="truncate">{telemetry.activeRegion?.name || 'Progreso'}</span>
              <span className="font-mono font-bold text-white tabular-nums">{telemetry.pct}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-black/60 overflow-hidden border border-white/[0.06]">
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{ width: `${telemetry.pct}%` }}
              />
            </div>
          </div>

          {telemetry.nextBattle && (
            <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2 text-[11px]">
              <span className="flex items-center gap-1 text-muted-foreground truncate">
                <Flame size={12} className="text-warning shrink-0" />
                <span className="truncate">{telemetry.nextBattle.name}</span>
              </span>
              <span className="font-mono font-bold text-warning bg-warning/10 border border-warning/25 px-1.5 py-0.5 rounded shrink-0">
                Nv.{telemetry.nextBattle.maxLevel}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Navegación Agrupada PC */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-4 space-y-5">
        <div className="space-y-1">
          <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
            Aventura
          </p>
          {adventureItems.map(renderNavItem)}
        </div>

        <div className="space-y-1">
          <p className="px-2.5 pb-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
            Reto y Consulta
          </p>
          {challengeItems.map(renderNavItem)}
        </div>
      </nav>

      {/* Pie Workstation: Mini-HUD + Ajustes + Selector de Entorno */}
      <div className="p-3.5 border-t border-white/[0.07] space-y-2.5 bg-[#07070a]">
        <div className="flex items-center gap-2">
          <HudLauncherButton />
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              cn(
                'flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors',
                isActive
                  ? 'bg-primary/15 text-primary border-primary/40'
                  : 'bg-[#121218] text-muted-foreground border-white/[0.08] hover:text-white hover:border-white/20'
              )
            }
          >
            <Settings size={14} />
            <span>Ajustes</span>
          </NavLink>
        </div>

        <div className="space-y-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70 px-0.5">
            Entorno de Interfaz
          </p>
          <ViewModeSwitcher className="w-full" />
        </div>
      </div>
    </aside>
  );
}
