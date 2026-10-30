import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';

interface LayoutProps {
  children: ReactNode;
  maxWidth?: string;
  className?: string;
}

export function Layout({ children, maxWidth = 'max-w-lg', className = '' }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">

      
      <OnlineStatusIndicator />
      <Link 
        to="/settings" 
        aria-label="Ajustes"
        title="Ajustes"
        className="fixed top-4 left-4 z-50 p-2.5 rounded-xl border border-white/5 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300 hover-lift glass-panel active:scale-95"
      >
        <Settings size={18} />
      </Link>
      <main className={`relative z-10 pb-28 ${maxWidth} mx-auto min-h-screen flex flex-col ${className}`}>
        {children}
      </main>
      <div className="relative z-50">
        <BottomNav />
      </div>
    </div>
  );
}
