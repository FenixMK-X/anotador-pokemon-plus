import { motion } from 'framer-motion';
import { Play, Zap, ChevronRight, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';

export default function HomePage() {
  const navigate = useNavigate();
  const { globalState } = useMegalocker();

  const hasActiveGame = !!globalState.gameMode;
  const activeModeLabel = globalState.gameMode === 'megalocker' ? 'Megalocker' : globalState.gameMode === 'unilocker' ? 'Unilocker' : '';

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="w-full max-w-md space-y-8 relative z-10">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <motion.div
            className="w-20 h-20 rounded-3xl gradient-gold flex items-center justify-center mx-auto shadow-2xl"
            animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ boxShadow: '0 8px 40px hsl(45 93% 58% / 0.4)' }}
          >
            <Zap className="text-primary-foreground" size={36} />
          </motion.div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight">Megalocker v15.5</h1>
          <p className="text-sm text-muted-foreground">Tracker offline para tus retos Pokémon</p>
        </motion.div>

        {/* Actions */}
        <div className="space-y-3">
          {/* Continuar — only when there's an active game */}
          {hasActiveGame && (
            <motion.button
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/')}
              className="w-full text-left relative overflow-hidden rounded-2xl border border-success/40 p-5 transition-all"
              style={{
                background: 'linear-gradient(135deg, hsl(142 71% 20%) 0%, hsl(142 71% 12%) 100%)',
                boxShadow: '0 4px 24px hsl(142 71% 45% / 0.25)',
              }}
            >
              <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-success/20 blur-2xl" />
              <div className="relative flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-success/30 flex items-center justify-center flex-shrink-0 border border-success/40 relative">
                  <Play size={26} className="text-success ml-1" />
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold text-success">Continuar</h3>
                  <p className="text-muted-foreground text-sm mt-0.5">Reto en curso · {activeModeLabel}</p>
                </div>
                <ChevronRight className="text-success/70" size={20} />
              </div>
            </motion.button>
          )}

          {/* Iniciar */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/select-mode')}
            className="w-full text-left relative overflow-hidden rounded-2xl border border-primary/30 p-5 transition-all"
            style={{
              background: 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 10%) 100%)',
              boxShadow: '0 4px 20px hsl(45 93% 58% / 0.15)',
            }}
          >
            <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/10 blur-2xl" />
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                <Play size={26} className="text-primary-foreground ml-1" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold text-primary">Iniciar</h3>
                <p className="text-muted-foreground text-sm mt-0.5">Comenzar un nuevo reto</p>
              </div>
            </div>
          </motion.button>

          {/* Mis partidas */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/slots')}
            className="w-full text-left relative overflow-hidden rounded-2xl border border-border/40 p-5 transition-all bg-card/40"
          >
            <div className="relative flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-muted/40 flex items-center justify-center flex-shrink-0">
                <Layers size={26} className="text-foreground/80" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-bold">Mis partidas</h3>
                <p className="text-muted-foreground text-sm mt-0.5">Guarda y cambia entre runs locales</p>
              </div>
              <ChevronRight className="text-muted-foreground" size={20} />
            </div>
          </motion.button>
        </div>
      </div>
    </div>
  );
}

