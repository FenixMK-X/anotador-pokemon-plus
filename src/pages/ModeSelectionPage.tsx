import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Map, Swords, ChevronRight, Shield, Crown } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { INITIAL_REGIONS } from '@/data/initialData';
import { GameMode } from '@/types/megalocker';

export default function ModeSelectionPage() {
  const { setGameMode } = useMegalocker();
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [step, setStep] = useState<'mode' | 'region'>('mode');

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    if (mode === 'megalocker') {
      setGameMode('megalocker', null);
    } else {
      setStep('region');
    }
  };

  const handleRegionSelect = (regionId: string) => {
    setSelectedRegion(regionId);
  };

  const handleConfirmRegion = () => {
    if (selectedRegion) {
      setGameMode('randomlocke', selectedRegion);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background ambient glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-60 h-60 rounded-full bg-primary/5 blur-[80px]" />
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 rounded-full bg-accent/5 blur-[80px]" />
      </div>

      <AnimatePresence mode="wait">
        {step === 'mode' ? (
          <motion.div
            key="mode"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md space-y-6 relative z-10"
          >
            {/* Logo */}
            <div className="text-center space-y-2">
              <motion.div
                className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto shadow-lg"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ boxShadow: '0 4px 30px hsl(45 93% 58% / 0.3)' }}
              >
                <Zap className="text-primary-foreground" size={28} />
              </motion.div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight">
                Megalocker
              </h1>
              <p className="text-muted-foreground text-sm">Elige tu modo de juego</p>
            </div>

            {/* Mode cards */}
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleModeSelect('megalocker')}
                className="w-full text-left relative overflow-hidden rounded-2xl border border-primary/30 p-5 transition-all"
                style={{
                  background: 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 10%) 100%)',
                  boxShadow: '0 4px 20px hsl(45 93% 58% / 0.1)',
                }}
              >
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-primary/5 blur-2xl" />
                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                    <Crown size={22} className="text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-primary">Megalocker</h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      El reto completo. Todas las regiones, vidas globales, tickets y premios.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                        Todas las regiones
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                        Tickets & Premios
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                        50 Vidas
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-primary/50 mt-1 flex-shrink-0" />
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleModeSelect('randomlocke')}
                className="w-full text-left relative overflow-hidden rounded-2xl border border-accent/30 p-5 transition-all"
                style={{
                  background: 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 10%) 100%)',
                  boxShadow: '0 4px 20px hsl(262 83% 58% / 0.1)',
                }}
              >
                <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-accent/5 blur-2xl" />
                <div className="relative flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0 border border-accent/30">
                    <Swords size={22} className="text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-bold text-accent">Randomlocke</h3>
                    <p className="text-muted-foreground text-sm mt-1">
                      Una sola región. Sin tickets ni premios. Puro desafío.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                        1 Región
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                        Sin tickets
                      </span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">
                        10 Vidas
                      </span>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-accent/50 mt-1 flex-shrink-0" />
                </div>
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="region"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md space-y-5 relative z-10"
          >
            <div className="text-center space-y-1">
              <h2 className="font-display text-2xl font-bold">Elige tu Región</h2>
              <p className="text-muted-foreground text-sm">Selecciona la región para tu Randomlocke</p>
            </div>

            <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1 custom-scrollbar">
              {INITIAL_REGIONS.map((region, i) => (
                <motion.button
                  key={region.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleRegionSelect(region.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-all ${
                    selectedRegion === region.id
                      ? 'border-accent bg-accent/10'
                      : 'border-border/30 hover:border-border/60'
                  }`}
                  style={{
                    background: selectedRegion === region.id
                      ? undefined
                      : 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{region.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-display font-bold text-sm">{region.name}</h3>
                      <p className="text-muted-foreground text-xs">{region.game}</p>
                    </div>
                    {selectedRegion === region.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full bg-accent flex items-center justify-center"
                      >
                        <Shield size={12} className="text-accent-foreground" />
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="flex gap-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => { setStep('mode'); setSelectedRegion(null); }}
                className="flex-1 py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm transition-colors hover:border-border/60"
              >
                Atrás
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleConfirmRegion}
                disabled={!selectedRegion}
                className="flex-1 py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-accent text-accent-foreground"
                style={selectedRegion ? { boxShadow: '0 4px 20px hsl(262 83% 58% / 0.3)' } : {}}
              >
                Comenzar
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}