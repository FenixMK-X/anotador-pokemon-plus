import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, Ticket, Search, Plus } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';

export function FloatingBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { globalState } = useMegalocker();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Do not show bubble if no game mode is selected (meaning we are on ModeSelectionPage)
  if (!globalState.gameMode) return null;

  const isUnilocker = globalState.gameMode === 'unilocker';

  const menuItems = [
    { icon: Home, label: 'Inicio', path: '/' },
    { icon: Search, label: 'Pokedex', path: '/pokedex' },
    ...(!isUnilocker ? [{ icon: Ticket, label: 'Tickets', path: '/tickets' }] : []),
  ];

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col items-end gap-3 pointer-events-none" ref={menuRef}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="flex flex-col gap-2 pointer-events-auto"
          >
            {menuItems.map((item, i) => (
              <motion.button
                key={item.path}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: (menuItems.length - 1 - i) * 0.05 }}
                onClick={() => {
                  navigate(item.path);
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 bg-card/80 backdrop-blur-xl border border-white/10 shadow-lg rounded-2xl p-3 text-foreground hover:bg-white/10 hover:border-white/20 transition-all group"
              >
                <span className="font-display font-medium text-sm pr-2 group-hover:text-primary transition-colors">{item.label}</span>
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:scale-110 transition-transform">
                  <item.icon size={18} className="text-primary" />
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        drag
        dragConstraints={{ left: -100, right: 0, top: -400, bottom: 0 }}
        dragElastic={0.2}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`pointer-events-auto relative flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-colors ${
          isOpen ? 'bg-accent border border-accent-foreground/20 text-accent-foreground glow-accent' : 'gradient-gold border border-white/20 text-primary-foreground glow-gold'
        }`}
      >
        <motion.div
          animate={{ rotate: isOpen ? 135 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <Plus size={28} />
        </motion.div>
      </motion.button>
    </div>
  );
}
