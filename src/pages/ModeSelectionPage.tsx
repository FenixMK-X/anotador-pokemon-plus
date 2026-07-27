import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Swords, ChevronRight, Shield, Crown, Gauge, Flame, Dices, Lock } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { INITIAL_REGIONS } from '@/data/initialData';
import { GameMode, Difficulty, LockVariant } from '@/types/megalocker';

export default function ModeSelectionPage() {
  const { setGameMode } = useMegalocker();
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('marco');
  const [selectedVariant, setSelectedVariant] = useState<LockVariant>('randomlocke');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [step, setStep] = useState<'mode' | 'difficulty' | 'variant' | 'region'>('mode');

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setStep('difficulty');
  };

  const handleDifficultyConfirm = () => {
    if (selectedMode === 'megalocker') {
      setGameMode('megalocker', null, selectedDifficulty);
    } else {
      setStep('variant');
    }
  };

  const handleVariantConfirm = () => {
    setStep('region');
  };

  const handleConfirmRegion = () => {
    if (selectedRegion) {
      setGameMode('unilocker', selectedRegion, selectedDifficulty, selectedVariant);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-60 h-60 rounded-full bg-primary/5 blur-[80px]" />
        <div className="absolute bottom-1/4 -right-20 w-60 h-60 rounded-full bg-accent/5 blur-[80px]" />
      </div>

      <AnimatePresence mode="wait">
        {step === 'mode' && <ModeStep key="mode" onSelect={handleModeSelect} />}
        {step === 'difficulty' && (
          <DifficultyStep key="difficulty" selected={selectedDifficulty} onSelect={setSelectedDifficulty} onConfirm={handleDifficultyConfirm} onBack={() => { setStep('mode'); setSelectedMode(null); }} />
        )}
        {step === 'variant' && (
          <VariantStep key="variant" selected={selectedVariant} onSelect={setSelectedVariant} onConfirm={handleVariantConfirm} onBack={() => setStep('difficulty')} />
        )}
        {step === 'region' && (
          <RegionStep key="region" selectedRegion={selectedRegion} onSelect={setSelectedRegion} onConfirm={handleConfirmRegion} onBack={() => setStep('variant')} />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Mode Step ── */
function ModeStep({ onSelect }: { onSelect: (mode: GameMode) => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-full max-w-md space-y-8 relative z-10">
      <div className="text-center space-y-3">
        <motion.div className="w-20 h-20 rounded-[2rem] gradient-gold flex items-center justify-center mx-auto shadow-lg" animate={{ rotate: [0, 5, -5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} style={{ boxShadow: '0 8px 40px hsl(45 93% 58% / 0.4)' }}>
          <Zap className="text-primary-foreground" size={36} />
        </motion.div>
        <div>
          <h1 className="font-display text-4xl font-black tracking-tight text-gradient bg-gradient-to-br from-white to-white/70">Megalocker</h1>
          <p className="text-muted-foreground mt-2 font-medium">Elige tu modo de juego</p>
        </div>
      </div>

      <div className="space-y-4">
        <motion.button whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('megalocker')} className="w-full text-left relative overflow-hidden p-6 transition-all glass-card-elevated group" style={{ boxShadow: '0 8px 32px hsl(45 93% 58% / 0.15)' }}>
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-primary/10 blur-[50px] group-hover:bg-primary/20 transition-colors" />
          <div className="relative flex items-center gap-5 z-10">
            <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
              <Crown size={26} className="text-primary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-bold text-primary group-hover:text-primary/90 transition-colors">Megalocker</h3>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">El reto completo. Todas las regiones, vidas globales, tickets y premios.</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-semibold tracking-wide uppercase">Todas las regiones</span>
              </div>
            </div>
            <ChevronRight size={24} className="text-primary/50 group-hover:text-primary group-hover:translate-x-1 transition-all flex-shrink-0" />
          </div>
        </motion.button>

        <motion.button whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('unilocker')} className="w-full text-left relative overflow-hidden p-6 transition-all glass-card-elevated group" style={{ boxShadow: '0 8px 32px hsl(350 80% 60% / 0.15)' }}>
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent/10 blur-[50px] group-hover:bg-accent/20 transition-colors" />
          <div className="relative flex items-center gap-5 z-10">
            <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center flex-shrink-0 border border-accent/40 shadow-lg group-hover:scale-110 transition-transform">
              <Swords size={26} className="text-accent" />
            </div>
            <div className="flex-1">
              <h3 className="font-display text-xl font-bold text-accent group-hover:text-accent/90 transition-colors">Unilocker</h3>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">Una sola región. Sin tickets ni premios. Puro desafío.</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20 font-semibold tracking-wide uppercase">1 Región</span>
              </div>
            </div>
            <ChevronRight size={24} className="text-accent/50 group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0" />
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
}

/* ── Difficulty Step ── */
function DifficultyStep({ selected, onSelect, onConfirm, onBack }: { selected: Difficulty; onSelect: (d: Difficulty) => void; onConfirm: () => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-full max-w-md space-y-8 relative z-10">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl font-black text-gradient bg-gradient-to-br from-white to-white/70">Dificultad</h2>
        <p className="text-muted-foreground font-medium">Elige el nivel de desafío</p>
      </div>

      <div className="space-y-4">
        <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('normal')} className={`w-full text-left relative overflow-hidden p-6 transition-all glass-card group ${selected === 'normal' ? 'border-success/50 ring-1 ring-success/30' : 'border-white/5'}`}>
          <div className="relative flex items-center gap-5 z-10">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${selected === 'normal' ? 'bg-success/20 border border-success/40' : 'bg-white/5 border border-white/10 group-hover:bg-white/10'}`}>
              <Gauge size={26} className={selected === 'normal' ? 'text-success' : 'text-muted-foreground group-hover:text-white'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-xl font-bold transition-colors ${selected === 'normal' ? 'text-success' : 'text-foreground'}`}>Normal</h3>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">Niveles originales. Ideal para disfrutar la aventura.</p>
            </div>
            {selected === 'normal' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-6 h-6 rounded-full bg-success flex items-center justify-center flex-shrink-0"><Shield size={14} className="text-success-foreground" /></motion.div>}
          </div>
        </motion.button>

        <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('marco')} className={`w-full text-left relative overflow-hidden p-6 transition-all glass-card group ${selected === 'marco' ? 'border-warning/50 ring-1 ring-warning/30' : 'border-white/5'}`}>
          <div className="relative flex items-center gap-5 z-10">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${selected === 'marco' ? 'bg-warning/20 border border-warning/40' : 'bg-white/5 border border-white/10 group-hover:bg-white/10'}`}>
              <Flame size={26} className={selected === 'marco' ? 'text-warning' : 'text-muted-foreground group-hover:text-white'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-xl font-bold transition-colors ${selected === 'marco' ? 'text-warning' : 'text-foreground'}`}>Marco</h3>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">Niveles +50%. El verdadero desafío.</p>
            </div>
            {selected === 'marco' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-6 h-6 rounded-full bg-warning flex items-center justify-center flex-shrink-0"><Shield size={14} className="text-warning-foreground" /></motion.div>}
          </div>
        </motion.button>
      </div>

      <div className="flex gap-4">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-muted-foreground font-semibold hover:bg-white/10 transition-colors backdrop-blur-lg">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} className="flex-[2] py-3.5 rounded-2xl font-bold text-lg transition-all gradient-gold text-primary-foreground glow-gold">Continuar</motion.button>
      </div>
    </motion.div>
  );
}

/* ── Variant Step (Nuzlocke / Randomlocke) ── */
function VariantStep({ selected, onSelect, onConfirm, onBack }: { selected: LockVariant; onSelect: (v: LockVariant) => void; onConfirm: () => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-full max-w-md space-y-8 relative z-10">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl font-black text-gradient bg-gradient-to-br from-white to-white/70">Tipo de Reto</h2>
        <p className="text-muted-foreground font-medium">¿Cómo quieres jugar tu Unilocker?</p>
      </div>

      <div className="space-y-4">
        {/* Nuzlocke */}
        <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('nuzlocke')} className={`w-full text-left relative overflow-hidden p-6 transition-all glass-card group ${selected === 'nuzlocke' ? 'border-primary/50 ring-1 ring-primary/30' : 'border-white/5'}`}>
          <div className="relative flex items-center gap-5 z-10">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${selected === 'nuzlocke' ? 'bg-primary/20 border border-primary/40' : 'bg-white/5 border border-white/10 group-hover:bg-white/10'}`}>
              <Lock size={26} className={selected === 'nuzlocke' ? 'text-primary' : 'text-muted-foreground group-hover:text-white'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-xl font-bold transition-colors ${selected === 'nuzlocke' ? 'text-primary' : 'text-foreground'}`}>Nuzlocke</h3>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">Clásico. Capturas el primer Pokémon de cada ruta.</p>
            </div>
            {selected === 'nuzlocke' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0"><Shield size={14} className="text-primary-foreground" /></motion.div>}
          </div>
        </motion.button>

        {/* Randomlocke */}
        <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} onClick={() => onSelect('randomlocke')} className={`w-full text-left relative overflow-hidden p-6 transition-all glass-card group ${selected === 'randomlocke' ? 'border-accent/50 ring-1 ring-accent/30' : 'border-white/5'}`}>
          <div className="relative flex items-center gap-5 z-10">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${selected === 'randomlocke' ? 'bg-accent/20 border border-accent/40' : 'bg-white/5 border border-white/10 group-hover:bg-white/10'}`}>
              <Dices size={26} className={selected === 'randomlocke' ? 'text-accent' : 'text-muted-foreground group-hover:text-white'} />
            </div>
            <div className="flex-1">
              <h3 className={`font-display text-xl font-bold transition-colors ${selected === 'randomlocke' ? 'text-accent' : 'text-foreground'}`}>Randomlocke</h3>
              <p className="text-muted-foreground text-sm mt-1 leading-relaxed">Nuzlocke con Pokémon aleatorios.</p>
            </div>
            {selected === 'randomlocke' && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0"><Shield size={14} className="text-accent-foreground" /></motion.div>}
          </div>
        </motion.button>
      </div>

      <div className="flex gap-4">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-muted-foreground font-semibold hover:bg-white/10 transition-colors backdrop-blur-lg">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} className="flex-[2] py-3.5 rounded-2xl font-bold text-lg transition-all gradient-accent text-accent-foreground glow-accent">Continuar</motion.button>
      </div>
    </motion.div>
  );
}

/* ── Region Step ── */
function RegionStep({ selectedRegion, onSelect, onConfirm, onBack }: { selectedRegion: string | null; onSelect: (id: string) => void; onConfirm: () => void; onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-full max-w-md space-y-6 relative z-10">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl font-black text-gradient bg-gradient-to-br from-white to-white/70">Elige tu Región</h2>
        <p className="text-muted-foreground font-medium">Selecciona la región para tu Unilocker</p>
      </div>

      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar p-1">
        {INITIAL_REGIONS.map((region, i) => (
          <motion.button key={region.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => onSelect(region.id)} className={`w-full text-left rounded-2xl border p-4 transition-all glass-card group ${selectedRegion === region.id ? 'border-accent/50 ring-1 ring-accent/30 bg-accent/5' : 'border-white/5 hover:bg-white/5'}`}>
            <div className="flex items-center gap-4">
              <span className="text-3xl drop-shadow-md group-hover:scale-110 transition-transform">{region.icon}</span>
              <div className="flex-1">
                <h3 className={`font-display text-lg font-bold transition-colors ${selectedRegion === region.id ? 'text-accent' : 'text-foreground'}`}>{region.name}</h3>
                <p className="text-muted-foreground text-xs">{region.game}</p>
              </div>
              {selectedRegion === region.id && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shadow-lg"><Shield size={14} className="text-accent-foreground" /></motion.div>}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="flex gap-4">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-muted-foreground font-semibold hover:bg-white/10 transition-colors backdrop-blur-lg">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} disabled={!selectedRegion} className="flex-[2] py-3.5 rounded-2xl font-bold text-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed gradient-accent text-accent-foreground glow-accent">Comenzar</motion.button>
      </div>
    </motion.div>
  );
}
