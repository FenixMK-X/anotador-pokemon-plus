import { NavLink, useLocation } from 'react-router-dom';
import { Home, Map, Sparkles, Zap, BookOpen, Settings } from 'lucide-react';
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
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-xl border-t border-border/50 safe-area-bottom">
      <div className="flex items-center justify-around py-1.5 px-2 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || 
            (item.path === '/regions' && location.pathname.startsWith('/region/')) ||
            (item.path === '/pokedex' && location.pathname === '/pokedex');
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center gap-0.5 p-1.5 min-w-[52px] flex-1"
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 rounded-lg bg-primary/10"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <item.icon
                size={20}
                className={cn(
                  "relative z-10 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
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
    </nav>
  );
}
