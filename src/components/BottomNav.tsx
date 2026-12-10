import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map, BookOpen, Ghost, Users, Swords } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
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
  
  const navItems = allNavItems.filter(item => {
    const isModeAllowed = item.modes.includes(globalState.gameMode || 'megalocker');
    if (item.path === '/combat') {
      // Apagado por defecto: solo aparece si el usuario lo activó en Ajustes.
      return isModeAllowed && globalState.enableCombat === true;
    }
    return isModeAllowed;
  });

  return (
    <nav className="fixed bottom-[max(1rem,calc(env(safe-area-inset-bottom,0px)+0.75rem))] left-1/2 -translate-x-1/2 z-50 w-full max-w-[480px] sm:max-w-xl px-2 sm:px-4 pointer-events-auto">
      <div className="relative mx-auto overflow-hidden rounded-3xl border border-white/10 shadow-2xl glass-card-elevated"
        style={{
          background: 'linear-gradient(180deg, hsl(226 47% 12% / 0.85) 0%, hsl(226 47% 7% / 0.9) 100%)',
          backdropFilter: 'blur(24px) saturate(200%)',
        }}
      >
        {/* Top subtle shine */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        <div className="flex items-center justify-around py-2 sm:py-2.5 px-1.5 sm:px-3 gap-0.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || 
              (item.path === '/regions' && location.pathname.startsWith('/region/'));
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                aria-label={item.label}
                aria-current={isActive ? 'page' : undefined}
                className="relative flex-1 min-w-0 flex flex-col items-center gap-1 py-1.5 sm:py-2 px-0.5 sm:px-2 rounded-2xl group transition-all active:scale-95"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-bg"
                    className="absolute inset-0 rounded-2xl bg-white/5 border border-white/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  />
                )}
                <item.icon
                  size={20}
                  className={cn(
                    "relative z-10 transition-all duration-300",
                    isActive ? "text-primary scale-110 drop-shadow-md" : "text-muted-foreground group-hover:text-foreground/80 group-hover:scale-105"
                  )}
                />
                <span
                  className={cn(
                    "relative z-10 text-[9px] xs:text-[10px] sm:text-[11px] font-bold transition-all duration-300 tracking-tight whitespace-nowrap text-center",
                    isActive ? "text-primary" : "text-muted-foreground opacity-70 group-hover:opacity-100"
                  )}
                >
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator-dot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
