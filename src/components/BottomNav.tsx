import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map, BookOpen, Ghost, Users, Swords } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMegalocker } from '@/contexts/MegalockerContext';

const allNavItems = [
  { path: '/', icon: Home, label: 'Inicio', modes: ['megalocker', 'unilocker'] },
  { path: '/regions', icon: Map, label: 'Regiones', modes: ['megalocker'] },
  { path: '/referencia', icon: BookOpen, label: 'Pokédex', modes: ['megalocker', 'unilocker'] },
  { path: '/team', icon: Users, label: 'Equipo', modes: ['megalocker', 'unilocker'] },
  { path: '/combat', icon: Swords, label: 'Combate', modes: ['megalocker', 'unilocker'] },
  { path: '/graveyard', icon: Ghost, label: 'Cementerio', modes: ['megalocker', 'unilocker'] },
];

export function BottomNav() {
  const location = useLocation();
  const { globalState } = useMegalocker();

  const navItems = allNavItems.filter((item) => {
    const isModeAllowed = item.modes.includes(globalState.gameMode || 'megalocker');
    if (item.path === '/combat') {
      return isModeAllowed && globalState.enableCombat === true;
    }
    return isModeAllowed;
  });

  return (
    <nav
      aria-label="Navegación móvil"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.08] bg-[#0a0e17]/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="max-w-lg mx-auto flex items-center justify-around px-1 py-1.5">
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
                'flex-1 min-w-0 flex flex-col items-center justify-center gap-1 py-1.5 px-0.5 rounded-xl transition-colors active:scale-95',
                isActive
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <item.icon size={20} strokeWidth={isActive ? 2.3 : 1.8} />
              <span className="text-[11px] font-semibold leading-none truncate max-w-full">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
