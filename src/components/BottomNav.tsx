import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map as MapIcon, BookOpen, Ghost, Users, Swords } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';

const allNavItems = [
  { path: '/', icon: Home, label: 'Inicio', modes: ['megalocker', 'unilocker'] },
  { path: '/regions', icon: MapIcon, label: 'Regiones', modes: ['megalocker'] },
  { path: '/referencia', icon: BookOpen, label: 'Pokédex', modes: ['megalocker', 'unilocker'] },
  { path: '/team', icon: Users, label: 'Equipo', modes: ['megalocker', 'unilocker'] },
  { path: '/combat', icon: Swords, label: 'Combate', modes: ['megalocker', 'unilocker'] },
  { path: '/graveyard', icon: Ghost, label: 'Cementerio', modes: ['megalocker', 'unilocker'] },
];

export function BottomNav() {
  const location = useLocation();
  const { globalState } = useMegalocker();
  const { isMobile, isSimulatedMobile } = useViewMode();

  if (!isMobile) return null;

  const navItems = allNavItems.filter((item) => {
    const isModeAllowed = item.modes.includes(globalState.gameMode || 'megalocker');
    if (item.path === '/combat') {
      return isModeAllowed && globalState.enableCombat === true;
    }
    return isModeAllowed;
  });

  return (
    <div
      className={cn(
        'fixed bottom-0 z-50 pointer-events-none px-2.5 pb-[calc(env(safe-area-inset-bottom,0px)+10px)] pt-2',
        isSimulatedMobile ? 'left-1/2 -translate-x-1/2 w-full max-w-[430px]' : 'left-0 right-0'
      )}
    >
      <nav
        aria-label="Navegación táctil de celular"
        className="pointer-events-auto max-w-md mx-auto rounded-2xl border border-white/[0.11] bg-[#0c0c11]/95 backdrop-blur-xl shadow-[0_14px_36px_rgba(0,0,0,0.88)] px-1.5 py-1.5"
      >
        <div className="flex items-center justify-around gap-0.5">
          {navItems.map((item) => {
            const isActive =
              location.pathname === item.path ||
              (item.path === '/regions' && location.pathname.startsWith('/region/')) ||
              (item.path === '/referencia' && location.pathname === '/pokedex');

            return (
              <NavLink
                key={item.path}
                to={item.path}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'flex-1 min-w-0 flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl transition-all active:scale-95',
                  isActive
                    ? 'bg-primary text-white shadow-[0_4px_16px_hsl(351_86%_56%/0.5)]'
                    : 'text-muted-foreground hover:text-white'
                )}
              >
                <item.icon size={19} strokeWidth={isActive ? 2.4 : 1.9} />
                <span className="text-[10px] font-semibold leading-none whitespace-nowrap truncate max-w-full">
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
