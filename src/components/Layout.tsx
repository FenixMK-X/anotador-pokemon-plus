import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import { FloatingBubble } from './FloatingBubble';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div 
          className="absolute -top-32 left-1/4 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/10 blur-[100px] opacity-40" 
        />
        <div 
          className="absolute top-1/2 -right-32 w-[400px] h-[400px] rounded-full bg-accent/10 blur-[80px] opacity-30" 
        />
      </div>
      
      <OnlineStatusIndicator />
      <Link 
        to="/settings" 
        className="fixed top-4 left-4 z-50 p-2.5 rounded-xl border border-white/5 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300 hover-lift glass-panel"
      >
        <Settings size={18} />
      </Link>
      <main className="relative z-10 pb-28 max-w-lg mx-auto min-h-screen flex flex-col">
        {children}
      </main>
      <div className="relative z-50">
        <BottomNav />
        <FloatingBubble />
      </div>
    </div>
  );
}
