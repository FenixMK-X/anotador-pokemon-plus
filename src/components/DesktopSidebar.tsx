import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map, BookOpen, Ghost, Users, Swords, Settings, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_VERSION } from '@/lib/version';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { HudLauncherButton } from '@/components/hud/HudLauncherButton';

const allNavItems = [
  { path: '/', icon: Home, label: 'Inicio', shortcut: '1', modes: ['megalocker', 'unilocker'] },
  { path: '/regions', icon: Map, label: 'Regiones', shortcut: '2', modes: ['megalocker'] },
  { path: '/referencia', icon: BookOpen, label: 'Pokédex', shortcut: '3', modes: ['megalocker', 'unilocker'] },
  { path: '/team', icon: Users, label: 'Equipo', shortcut: '4', modes: ['megalocker', 'unilocker'] },
  { path: '/combat', icon: Swords, label: 'Combate', shortcut: '', modes: ['megalocker', 'unilocker'] },
  { path: '/graveyard', icon: Ghost, label: 'Cementerio', shortcut: '5', modes: ['megalocker', 'unilocker'] },
];

export function DesktopSidebar() {
  const location = useLocation();
  const { globalState } = useMegalocker();

  const navItems = allNavItems.filter((item) => {
    const isModeAllowed = item.modes.includes(globalState.gameMode || 'megalocker');
    if (item.path === '/combat') {
      return isModeAllowed && globalState.enableCombat === true;
    }
    return isModeAllowed;
  });

  const modeBadge = globalState.gameMode === 'unilocker' ? 'Unilocker' : 'Megalocker';

  return (
    <aside
      aria-label="Navegación de escritorio"
      className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-[236px] flex-col border-r border-white/[0.08] bg-[#0a0e17]"
    >
      {/* Marca y modo */}
      <div className="px-5 py-5 flex items-center gap-3 border-b border-white/[0.06]">
        <div className="w-9 h-9 rounded-xl gradient-gold flex items-center justify-center shrink-0">
          <Zap size={17} className="text-primary-foreground" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold text-base tracking-tight text-foreground">
              Megalocker
            </span>
            <span className="text-[11px] font-mono text-muted-foreground">v{APP_VERSION}</span>
          </div>
          <p className="text-xs text-muted-foreground truncate">Modo {modeBadge}</p>
        </div>
      </div>

      {/* Mismas pestañas exactas de main */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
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
                'flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground font-semibold'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.05]'
              )}
            >
              <span className="flex items-center gap-3 min-w-0">
                <item.icon size={18} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.shortcut && (
                <kbd
                  className={cn(
                    'text-[11px] font-mono px-1.5 py-0.5 rounded',
                    isActive
                      ? 'bg-primary-foreground/15 text-primary-foreground'
                      : 'text-muted-foreground/50'
                  )}
                >
                  {item.shortcut}
                </kbd>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Pie: Mini-HUD + Ajustes (exactamente los controles del header original) */}
      <div className="p-3 border-t border-white/[0.06] space-y-2">
        <div className="flex items-center justify-between gap-2">
          <HudLauncherButton />
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              cn(
                'flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors',
                isActive
                  ? 'bg-white/10 text-foreground border-white/20'
                  : 'bg-white/[0.03] text-muted-foreground border-white/[0.08] hover:text-foreground hover:bg-white/[0.06]'
              )
            }
          >
            <Settings size={15} />
            <span>Ajustes</span>
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
