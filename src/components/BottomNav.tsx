import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map, BookMarked, BookOpen, User, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useMegalocker } from '@/contexts/MegalockerContext';

const allNavItems = [
  { path: '/', icon: Home, label: 'Inicio', modes: ['megalocker', 'unilocker'] },
  { path: '/regions', icon: Map, label: 'Regiones', modes: ['megalocker'] },
  { path: '/pokedex', icon: BookOpen, label: 'Pokédex', modes: ['megalocker', 'unilocker'] },
  { path: '/pokedata', icon: BookMarked, label: 'Datos', modes: ['megalocker', 'unilocker'] },
  { path: '/friends', icon: Users, label: 'Amigos', modes: ['megalocker', 'unilocker'] },
  { path: '/profile', icon: User, label: 'Perfil', modes: ['megalocker', 'unilocker'] },
];

export function BottomNav() {
  const location = useLocation();
  const { globalState } = useMegalocker();
  
  const navItems = allNavItems.filter(item => 
    item.modes.includes(globalState.gameMode || 'megalocker')
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="relative mx-auto overflow-hidden border-t border-border/20"
        style={{
          background: 'linear-gradient(180deg, hsl(222 47% 11% / 0.97) 0%, hsl(222 47% 9% / 0.99) 100%)',
          backdropFilter: 'blur(20px) saturate(180%)',
        }}
      >
        {/* Top shine line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
        
        <div className="flex items-center justify-around py-2 px-2 max-w-lg mx-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || 
              (item.path === '/regions' && location.pathname.startsWith('/region/'));
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="relative flex flex-col items-center gap-0.5 p-2 min-w-[52px] flex-1"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-6 h-1 rounded-full"
                    style={{ background: 'linear-gradient(90deg, hsl(45 93% 58%), hsl(38 92% 50%))' }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                {isActive && (
                  <motion.div
                    layoutId="nav-bg"
                    className="absolute inset-1 rounded-xl bg-primary/8"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <item.icon
                  size={20}
                  className={cn(
                    "relative z-10 transition-all duration-200",
                    isActive ? "text-primary scale-110 drop-shadow-sm" : "text-muted-foreground"
                  )}
                />
                <span
                  className={cn(
                    "relative z-10 text-[10px] font-medium transition-colors truncate",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
