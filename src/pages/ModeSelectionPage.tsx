import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Swords, Shield, Crown, Gauge, Flame, Dices, Lock, ArrowLeft } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useAuth } from '@/contexts/AuthContext';
import { INITIAL_REGIONS } from '@/data/initialData';
import { GameMode, Difficulty, LockVariant, AlolaVariant } from '@/types/megalocker';
import { ModeCard } from '@/components/mode-selection/ModeCard';
import { SetupOptionsPanel, SetupOption } from '@/components/mode-selection/SetupOptionsPanel';

export default function ModeSelectionPage() {
  const { setGameMode } = useMegalocker();
  const { returnToSlotHub } = useAuth();
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('marco');
  const [selectedVariant, setSelectedVariant] = useState<LockVariant>('randomlocke');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedAlolaVariant, setSelectedAlolaVariant] = useState<AlolaVariant>('normal');
  const [step, setStep] = useState<'mode' | 'difficulty' | 'variant' | 'region'>('mode');

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setStep('difficulty');
  };

  const handleDifficultyConfirm = () => {
    setStep('variant');
  };

  const handleVariantConfirm = () => {
    if (selectedMode === 'megalocker') {
      setGameMode('megalocker', null, selectedDifficulty, selectedVariant);
    } else {
      setStep('region');
    }
  };

  const handleConfirmRegion = () => {
    if (selectedRegion) {
      setGameMode(
        'unilocker',
        selectedRegion,
        selectedDifficulty,
        selectedVariant,
        selectedRegion === 'alola' ? selectedAlolaVariant : undefined
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <button
        type="button"
        onClick={returnToSlotHub}
        className="fixed top-4 left-4 z-20 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
      >
        <ArrowLeft size={14} /> Mis Partidas
      </button>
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
          <RegionStep
            key="region"
            selectedRegion={selectedRegion}
            alolaVariant={selectedAlolaVariant}
            onSelect={setSelectedRegion}
            onSelectAlolaVariant={setSelectedAlolaVariant}
            onConfirm={handleConfirmRegion}
            onBack={() => setStep('variant')}
          />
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
        <ModeCard
          title="Megalocker"
          description="El reto completo. Todas las regiones, vidas globales, tickets y premios."
          icon={<Crown size={26} className="text-primary-foreground" />}
          tags={['Todas las regiones']}
          colorClass="primary"
          onClick={() => onSelect('megalocker')}
        />
        <ModeCard
          title="Unilocker"
          description="Una sola región. Sin tickets ni premios. Puro desafío."
          icon={<Swords size={26} className="text-accent" />}
          tags={['1 Región']}
          colorClass="accent"
          onClick={() => onSelect('unilocker')}
        />
      </div>
    </motion.div>
  );
}

/* ── Difficulty Step ── */
function DifficultyStep({ selected, onSelect, onConfirm, onBack }: { selected: Difficulty; onSelect: (d: Difficulty) => void; onConfirm: () => void; onBack: () => void }) {
  const options = useMemo<SetupOption<Difficulty>[]>(() => [
    {
      id: 'normal',
      title: 'Normal',
      description: 'Niveles estándar de los juegos originales.',
      icon: <Gauge size={26} />,
      colorTheme: 'success'
    },
    {
      id: 'marco',
      title: 'Marco (+50% Niveles)',
      description: 'Desafío extremo: Líderes y Campeón tienen +50% de nivel.',
      icon: <Flame size={26} />,
      colorTheme: 'warning'
    }
  ], []);

  return (
    <SetupOptionsPanel
      title="Dificultad"
      subtitle="Elige el nivel de desafío"
      options={options}
      selectedId={selected}
      onSelect={onSelect}
      onConfirm={onConfirm}
      onBack={onBack}
      confirmLabel="Continuar"
      confirmTheme="gold"
    />
  );
}

/* ── Variant Step (Nuzlocke / Randomlocke) ── */
function VariantStep({ selected, onSelect, onConfirm, onBack }: { selected: LockVariant; onSelect: (v: LockVariant) => void; onConfirm: () => void; onBack: () => void }) {
  const options = useMemo<SetupOption<LockVariant>[]>(() => [
    {
      id: 'nuzlocke',
      title: 'Nuzlocke',
      description: 'Clásico. Capturas el primer Pokémon de cada ruta.',
      icon: <Lock size={26} />,
      colorTheme: 'primary'
    },
    {
      id: 'randomlocke',
      title: 'Randomlocke',
      description: 'Nuzlocke con Pokémon aleatorios.',
      icon: <Dices size={26} />,
      colorTheme: 'accent'
    }
  ], []);

  return (
    <SetupOptionsPanel
      title="Tipo de Reto"
      subtitle="¿Cómo quieres jugar tu Unilocker?"
      options={options}
      selectedId={selected}
      onSelect={onSelect}
      onConfirm={onConfirm}
      onBack={onBack}
      confirmLabel="Continuar"
      confirmTheme="accent"
    />
  );
}

/* ── Region Step ── */
function RegionStep({
  selectedRegion,
  alolaVariant,
  onSelect,
  onSelectAlolaVariant,
  onConfirm,
  onBack,
}: {
  selectedRegion: string | null;
  alolaVariant: AlolaVariant;
  onSelect: (id: string) => void;
  onSelectAlolaVariant: (variant: AlolaVariant) => void;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-full max-w-md space-y-6 relative z-10">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl font-black text-gradient bg-gradient-to-br from-white to-white/70">Elige tu Región</h2>
        <p className="text-muted-foreground font-medium">Selecciona la región para tu Unilocker</p>
      </div>

      <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar p-1">
        {INITIAL_REGIONS.map((region, i) => (
          <div key={region.id} className="space-y-2">
            <motion.button initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={() => onSelect(region.id)} className={`w-full text-left rounded-2xl border p-4 transition-all glass-card group ${selectedRegion === region.id ? 'border-accent/50 ring-1 ring-accent/30 bg-accent/5' : 'border-white/5 hover:bg-white/5'}`}>
              <div className="flex items-center gap-4">
                <span className="text-3xl drop-shadow-md group-hover:scale-110 transition-transform">{region.icon}</span>
                <div className="flex-1">
                  <h3 className={`font-display text-lg font-bold transition-colors ${selectedRegion === region.id ? 'text-accent' : 'text-foreground'}`}>{region.name}</h3>
                  <p className="text-muted-foreground text-xs">{region.game}</p>
                </div>
                {selectedRegion === region.id && <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-6 h-6 rounded-full bg-accent flex items-center justify-center shadow-lg"><Shield size={14} className="text-accent-foreground" /></motion.div>}
              </div>
            </motion.button>
            {region.id === 'alola' && selectedRegion === 'alola' && (
              <div className="rounded-xl border border-accent/30 bg-accent/5 p-2.5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-foreground">Versión de ROM:</span>
                <div className="inline-flex rounded-lg bg-black/40 p-0.5 border border-white/10 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => onSelectAlolaVariant('normal')}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      alolaVariant === 'normal'
                        ? 'bg-primary text-primary-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Normal (Gen 7)
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectAlolaVariant('expanded')}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      alolaVariant === 'expanded'
                        ? 'bg-accent text-accent-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    Expandida (Gen 8–9)
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-4">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-muted-foreground font-semibold hover:bg-white/10 transition-colors backdrop-blur-lg">Atrás</motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} disabled={!selectedRegion} className="flex-[2] py-3.5 rounded-2xl font-bold text-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed gradient-accent text-accent-foreground glow-accent">Comenzar</motion.button>
      </div>
    </motion.div>
  );
}

