import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Swords, ChevronRight, Shield, Crown, Gauge, Flame } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { INITIAL_REGIONS } from '@/data/initialData';
import { GameMode, Difficulty } from '@/types/megalocker';

export default function ModeSelectionPage() {
  const { setGameMode } = useMegalocker();
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('marco');
  const [step, setStep] = useState<'mode' | 'difficulty' | 'region'>('mode');

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setStep('difficulty');
  };

  const handleDifficultyConfirm = () => {
    if (selectedMode === 'megalocker') {
      setGameMode('megalocker', null, selectedDifficulty);
    } else {
      setStep('region');
    }
  };

  const handleRegionSelect = (regionId: string) => {
    setSelectedRegion(regionId);
  };

  const handleConfirmRegion = () => {
    if (selectedRegion) {
      setGameMode('randomlocke', selectedRegion, selectedDifficulty);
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
        {step === 'mode' && (
          <ModeStep key="mode" onSelect={handleModeSelect} />
        )}
        {step === 'difficulty' && (
          <DifficultyStep
            key="difficulty"
            selected={selectedDifficulty}
            onSelect={setSelectedDifficulty}
            onConfirm={handleDifficultyConfirm}
            onBack={() => { setStep('mode'); setSelectedMode(null); }}
          />
        )}
        {step === 'region' && (
          <RegionStep
            key="region"
            selectedRegion={selectedRegion}
            onSelect={handleRegionSelect}
            onConfirm={handleConfirmRegion}
            onBack={() => setStep('difficulty')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Mode Step ── */
function ModeStep({ onSelect }: { onSelect: (mode: GameMode) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md space-y-6 relative z-10"
    >
      <div className="text-center space-y-2">
        <motion.div
          className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mx-auto shadow-lg"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ boxShadow: '0 4px 30px hsl(45 93% 58% / 0.3)' }}
        >
          <Zap className="text-primary-foreground" size={28} />
        </motion.div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Megalocker</h1>
        <p className="text-muted-foreground text-sm">Elige tu modo de juego</p>
      </div>

      <div className="space-y-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('megalocker')}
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
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">Todas las regiones</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">Tickets & Premios</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">50 Vidas</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-primary/50 mt-1 flex-shrink-0" />
          </div>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('randomlocke')}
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
              <p className="text-muted-foreground text-sm mt-1">Una sola región. Sin tickets ni premios. Puro desafío.</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">1 Región</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">Sin tickets</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent border border-accent/20">25 Vidas</span>
              </div>
            </div>
            <ChevronRight size={18} className="text-accent/50 mt-1 flex-shrink-0" />
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ── Difficulty Step ── */
function DifficultyStep({
  selected,
  onSelect,
  onConfirm,
  onBack,
}: {
  selected: Difficulty;
  onSelect: (d: Difficulty) => void;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-md space-y-6 relative z-10"
    >
      <div className="text-center space-y-1">
        <h2 className="font-display text-2xl font-bold">Dificultad</h2>
        <p className="text-muted-foreground text-sm">Elige el nivel de dificultad para los combates</p>
      </div>

      <div className="space-y-4">
        {/* Normal */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('normal')}
          className={`w-full text-left relative overflow-hidden rounded-2xl border p-5 transition-all ${
            selected === 'normal' ? 'border-success bg-success/10' : 'border-border/30 hover:border-border/60'
          }`}
          style={selected !== 'normal' ? {
            background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)',
          } : undefined}
        >
          <div className="relative flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${
              selected === 'normal' ? 'bg-success/20 border-success/40' : 'bg-muted/20 border-border/30'
            }`}>
              <Gauge size={22} className={selected === 'normal' ? 'text-success' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-lg font-bold ${selected === 'normal' ? 'text-success' : 'text-foreground'}`}>Normal</h3>
              <p className="text-muted-foreground text-sm mt-1">
                Niveles originales de cada combate. Ideal para disfrutar la aventura sin presión extra.
              </p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-success/10 text-success border border-success/20 mt-3 inline-block">
                Niveles base
              </span>
            </div>
            {selected === 'normal' && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-success flex items-center justify-center flex-shrink-0 mt-1">
                <Shield size={12} className="text-success-foreground" />
              </motion.div>
            )}
          </div>
        </motion.button>

        {/* Marco */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect('marco')}
          className={`w-full text-left relative overflow-hidden rounded-2xl border p-5 transition-all ${
            selected === 'marco' ? 'border-warning bg-warning/10' : 'border-border/30 hover:border-border/60'
          }`}
          style={selected !== 'marco' ? {
            background: 'linear-gradient(135deg, hsl(222 47% 14% / 0.6) 0%, hsl(222 47% 11% / 0.6) 100%)',
          } : undefined}
        >
          <div className="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-warning/5 blur-2xl" />
          <div className="relative flex items-start gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${
              selected === 'marco' ? 'bg-warning/20 border-warning/40' : 'bg-muted/20 border-border/30'
            }`}>
              <Flame size={22} className={selected === 'marco' ? 'text-warning' : 'text-muted-foreground'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-lg font-bold ${selected === 'marco' ? 'text-warning' : 'text-foreground'}`}>Marco</h3>
              <p className="text-muted-foreground text-sm mt-1">
                Todos los niveles aumentados un 50%. El verdadero desafío para los más valientes.
              </p>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-warning/10 text-warning border border-warning/20 mt-3 inline-block">
                Niveles +50%
              </span>
            </div>
            {selected === 'marco' && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-5 h-5 rounded-full bg-warning flex items-center justify-center flex-shrink-0 mt-1">
                <Shield size={12} className="text-warning-foreground" />
              </motion.div>
            )}
          </div>
        </motion.button>
      </div>

      <div className="flex gap-3">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="flex-1 py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm transition-colors hover:border-border/60"
        >
          Atrás
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={onConfirm}
          className="flex-1 py-3 rounded-xl font-bold text-sm transition-all bg-primary text-primary-foreground"
          style={{ boxShadow: '0 4px 20px hsl(45 93% 58% / 0.3)' }}
        >
          Continuar
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ── Region Step ── */
function RegionStep({
  selectedRegion,
  onSelect,
  onConfirm,
  onBack,
}: {
  selectedRegion: string | null;
  onSelect: (id: string) => void;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <motion.div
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
            onClick={() => onSelect(region.id)}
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
          onClick={onBack}
          className="flex-1 py-3 rounded-xl border border-border/40 text-muted-foreground font-medium text-sm transition-colors hover:border-border/60"
        >
          Atrás
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={onConfirm}
          disabled={!selectedRegion}
          className="flex-1 py-3 rounded-xl font-bold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-accent text-accent-foreground"
          style={selectedRegion ? { boxShadow: '0 4px 20px hsl(262 83% 58% / 0.3)' } : {}}
        >
          Comenzar
        </motion.button>
      </div>
    </motion.div>
  );
}
