import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background relative">
      {/* Subtle ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/3 blur-[100px]" />
        <div className="absolute -bottom-32 right-0 w-64 h-64 rounded-full bg-accent/3 blur-[80px]" />
      </div>
      
      <OnlineStatusIndicator />
      <Link 
        to="/settings" 
        className="fixed top-4 left-4 z-50 p-2.5 rounded-xl border border-border/30 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-200"
        style={{ background: 'hsl(222 47% 11% / 0.9)', backdropFilter: 'blur(12px)' }}
      >
        <Settings size={18} />
      </Link>
      <main className="relative pb-24 max-w-lg mx-auto">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
