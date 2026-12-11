import { useMemo } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Home, Map as MapIcon, BookOpen, Ghost, Users, Swords, Settings, Zap, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { APP_VERSION } from '@/lib/version';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { HudLauncherButton } from '@/components/hud/HudLauncherButton';
import { ViewModeSwitcher } from '@/components/ViewModeSwitcher';

export function WebTopNav() {
  const location = useLocation();
  const { globalState, regions, battles } = useMegalocker();
  const { isWeb } = useViewMode();

  const isUnilocker = globalState.gameMode === 'unilocker';

  const statusSummary = useMemo(() => {
    const activeRegion =
      isUnilocker && globalState.selectedRegionId
        ? regions.find((r) => r.id === globalState.selectedRegionId)
        : regions.find((r) => {
            const list = battles.filter((b) => b.regionId === r.id);
            return list.length > 0 && list.some((b) => !b.completed);
          }) || regions[0];

    const lives = isUnilocker && activeRegion ? activeRegion.remainingLives : globalState.totalLives;
    return { lives, regionName: activeRegion?.name || '' };
  }, [isUnilocker, globalState.selectedRegionId, globalState.totalLives, regions, battles]);

  if (!isWeb) return null;

  const navItems = [
    { path: '/', icon: Home, label: 'Inicio' },
    isUnilocker && globalState.selectedRegionId
      ? { path: `/region/${globalState.selectedRegionId}`, icon: MapIcon, label: statusSummary.regionName || 'Región' }
      : { path: '/regions', icon: MapIcon, label: 'Regiones' },
    { path: '/referencia', icon: BookOpen, label: 'Pokédex' },
    { path: '/team', icon: Users, label: 'Equipo' },
    ...(globalState.enableCombat === true ? [{ path: '/combat', icon: Swords, label: 'Combate' }] : []),
    { path: '/graveyard', icon: Ghost, label: 'Cementerio' },
  ];

  return (
    <header
      aria-label="Navegación horizontal de navegador web"
      className="sticky top-0 z-40 w-full border-b border-white/[0.08] bg-[#0a0a0f]/92 backdrop-blur-xl"
    >
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
        {/* Marca Izquierda */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl gradient-crimson flex items-center justify-center shadow-[0_0_18px_hsl(351_86%_56%/0.4)]">
            <Zap size={17} className="text-white" />
          </div>
          <div className="hidden xl:block leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-extrabold text-sm text-white">Megalocker</span>
              <span className="text-[10px] font-mono text-primary bg-primary/15 border border-primary/30 px-1.5 py-0.5 rounded font-bold">
                WEB
              </span>
            </div>
            <span className="text-[11px] text-muted-foreground font-mono">v{APP_VERSION}</span>
          </div>
        </Link>

        {/* Navegación Horizontal de Pestañas en Cápsula */}
        <nav className="flex items-center gap-1 p-1 rounded-2xl bg-[#121218] border border-white/[0.08] overflow-x-auto hide-scrollbar">
          {navItems.map((item) => {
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
                  'relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap',
                  isActive ? 'text-white' : 'text-muted-foreground hover:text-white'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="web-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-primary shadow-[0_0_16px_hsl(351_86%_56%/0.45)]"
                  />
                )}
                <item.icon size={15} className="relative z-10 shrink-0" />
                <span className="relative z-10">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Derecha: Estado rápido + Switcher + Mini-HUD + Ajustes */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#121218] border border-white/[0.08] text-xs font-bold"
            title="Vidas restantes"
          >
            <Heart size={13} className="text-primary fill-primary" />
            <span className="font-mono text-white tabular-nums">{statusSummary.lives}</span>
          </div>

          <ViewModeSwitcher compact />

          <HudLauncherButton />

          <Link
            to="/settings"
            aria-label="Ajustes"
            title="Ajustes"
            className={cn(
              'p-2 rounded-xl border transition-colors',
              location.pathname === '/settings'
                ? 'bg-primary/15 text-primary border-primary/40'
                : 'bg-[#121218] text-muted-foreground border-white/[0.08] hover:text-white hover:border-white/20'
            )}
          >
            <Settings size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
