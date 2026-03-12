import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map, Sparkles, Zap, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: Home, label: 'Inicio' },
  { path: '/regions', icon: Map, label: 'Regiones' },
  { path: '/pokedex', icon: BookOpen, label: 'Pokédex' },
  { path: '/natures', icon: Sparkles, label: 'Natur.' },
  { path: '/abilities', icon: Zap, label: 'Habil.' },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-area-bottom">
      <div className="bg-card/95 backdrop-blur-xl border-t border-border/30 mx-auto">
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
                    className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-5 h-1 rounded-full bg-primary"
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
                    isActive ? "text-primary scale-110" : "text-muted-foreground"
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
