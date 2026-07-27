import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Settings } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import { FloatingBubble } from './FloatingBubble';
import { motion } from 'framer-motion';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Immersive animated ambient background glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.06, 0.03],
            x: [0, 20, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-1/4 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.02, 0.05, 0.02],
            x: [0, -30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 -right-32 w-[400px] h-[400px] rounded-full bg-accent/20 blur-[100px]" 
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
