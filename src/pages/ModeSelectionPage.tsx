import { useState, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Swords, Shield, Crown, Gauge, Flame, Dices, Lock, FileText, Upload, Sparkles, CheckCircle2, X } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { INITIAL_REGIONS } from '@/data/initialData';
import { GameMode, Difficulty, LockVariant, AlolaVariant } from '@/types/megalocker';
import { ModeCard } from '@/components/mode-selection/ModeCard';
import { SetupOptionsPanel, SetupOption } from '@/components/mode-selection/SetupOptionsPanel';
import { parseRandomizerLog } from '@/lib/randomizerParser';
import type { RandomizerData } from '@/types/randomizer';
import { toast } from 'sonner';

export default function ModeSelectionPage() {
  const { setGameMode, loadRandomizerLog } = useMegalocker();
  const navigate = useNavigate();
  const [selectedMode, setSelectedMode] = useState<GameMode>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('marco');
  const [selectedVariant, setSelectedVariant] = useState<LockVariant>('randomlocke');
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedAlolaVariant, setSelectedAlolaVariant] = useState<AlolaVariant>('normal');
  const [parsedLog, setParsedLog] = useState<RandomizerData | null>(null);
  const [logFileName, setLogFileName] = useState<string | null>(null);
  const [step, setStep] = useState<'mode' | 'difficulty' | 'variant' | 'region' | 'log'>('mode');

  const handleModeSelect = (mode: GameMode) => {
    setSelectedMode(mode);
    setStep('difficulty');
  };

  const handleDifficultyConfirm = () => {
    setStep('variant');
  };

  const handleVariantConfirm = () => {
    if (selectedMode === 'megalocker') {
      setStep('log');
    } else {
      setStep('region');
    }
  };

  const handleConfirmRegion = () => {
    if (selectedRegion) {
      setStep('log');
    }
  };

  const handleFinalizeSetup = async (withLog: boolean) => {
    if (withLog && parsedLog) {
      await loadRandomizerLog(parsedLog);
    }
    if (selectedMode === 'megalocker') {
      await setGameMode('megalocker', null, selectedDifficulty, selectedVariant);
    } else if (selectedRegion) {
      await setGameMode(
        'unilocker',
        selectedRegion,
        selectedDifficulty,
        selectedVariant,
        selectedRegion === 'alola' ? selectedAlolaVariant : undefined
      );
    }
    navigate('/', { replace: true });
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
        {step === 'log' && (
          <LogUploadStep
            key="log"
            parsedLog={parsedLog}
            logFileName={logFileName}
            onParsed={(data, name) => {
              setParsedLog(data);
              setLogFileName(name);
            }}
            onClear={() => {
              setParsedLog(null);
              setLogFileName(null);
            }}
            onConfirmWithLog={() => void handleFinalizeSetup(true)}
            onSkip={() => void handleFinalizeSetup(false)}
            onBack={() => setStep(selectedMode === 'unilocker' ? 'region' : 'variant')}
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
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} onClick={onConfirm} disabled={!selectedRegion} className="flex-[2] py-3.5 rounded-2xl font-bold text-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed gradient-accent text-accent-foreground glow-accent">Continuar</motion.button>
      </div>
    </motion.div>
  );
}

/* ── Randomizer Log Step (Opcional) ── */
function LogUploadStep({
  parsedLog,
  logFileName,
  onParsed,
  onClear,
  onConfirmWithLog,
  onSkip,
  onBack,
}: {
  parsedLog: RandomizerData | null;
  logFileName: string | null;
  onParsed: (data: RandomizerData, fileName: string) => void;
  onClear: () => void;
  onConfirmWithLog: () => void;
  onSkip: () => void;
  onBack: () => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [parsing, setParsing] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setParsing(true);
    try {
      const text = await file.text();
      const data = parseRandomizerLog(text);
      onParsed(data, file.name);
      toast.success(`Log cargado: ${file.name}`, { icon: '📜' });
    } catch {
      toast.error('No se pudo leer el archivo de log');
    } finally {
      setParsing(false);
      if (e.target) e.target.value = '';
    }
  };

  const evoCount = parsedLog?.overrides
    ? Object.values(parsedLog.overrides).reduce((acc, o) => acc + (o.evolutions?.length || 0), 0)
    : 0;
  const trainerCount = parsedLog?.trainersById ? Object.keys(parsedLog.trainersById).length : 0;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -20 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="w-full max-w-md space-y-5 relative z-10"
    >
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto text-primary">
          <FileText size={26} />
        </div>
        <h2 className="font-display text-3xl font-black text-gradient bg-gradient-to-br from-white to-white/70">
          Log del Randomizador
        </h2>
        <p className="text-muted-foreground text-sm">
          Cargá tu archivo <code className="text-primary">.log</code> ahora para ver iniciales, evoluciones modificadas y jefes desde el arranque (opcional).
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".log,.txt,text/plain"
        onChange={handleFileChange}
        className="hidden"
      />

      {!parsedLog ? (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={parsing}
          className="w-full rounded-3xl border-2 border-dashed border-primary/35 bg-primary/[0.04] hover:bg-primary/[0.08] p-7 text-center space-y-2.5 transition-all cursor-pointer"
        >
          <Upload size={28} className="mx-auto text-primary" />
          <p className="font-display font-bold text-base text-foreground">
            {parsing ? 'Analizando log...' : 'Seleccionar archivo .log'}
          </p>
          <p className="text-xs text-muted-foreground">
            Compatible con UPR FVX 1.6+, UPR ZX y UPR ZX-Expansion (Gen 1–9).
          </p>
        </button>
      ) : (
        <div className="glass-card-elevated rounded-3xl border border-emerald-500/30 bg-emerald-500/[0.05] p-5 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <p className="font-bold text-sm text-foreground truncate">{logFileName}</p>
                <p className="text-[11px] text-muted-foreground truncate">
                  {parsedLog.gameVersion || 'Juego detectado'} {parsedLog.randomizerVersion ? `• ${parsedLog.randomizerVersion}` : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClear}
              aria-label="Quitar log"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>

          {parsedLog.starters && parsedLog.starters.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                <Sparkles size={12} /> Iniciales detectados
              </p>
              <div className="grid grid-cols-3 gap-2">
                {parsedLog.starters.slice(0, 3).map((st) => (
                  <div
                    key={st.slot}
                    className="rounded-2xl bg-black/40 border border-white/10 p-2 text-center"
                  >
                    {st.speciesId && (
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${st.speciesId}.png`}
                        alt={st.species}
                        className="w-11 h-11 mx-auto object-contain"
                      />
                    )}
                    <p className="text-[11px] font-bold text-foreground truncate">{st.species}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-black/30 border border-white/5 p-2">
              <p className="text-sm font-black text-primary">{evoCount}</p>
              <p className="text-[10px] text-muted-foreground">Evoluciones</p>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/5 p-2">
              <p className="text-sm font-black text-accent">{trainerCount}</p>
              <p className="text-[10px] text-muted-foreground">Entrenadores</p>
            </div>
            <div className="rounded-xl bg-black/30 border border-white/5 p-2">
              <p className="text-sm font-black text-emerald-400">{parsedLog.wildEncounters.length}</p>
              <p className="text-[10px] text-muted-foreground">Salvajes</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2.5">
        {parsedLog ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onConfirmWithLog}
            className="w-full py-3.5 rounded-2xl font-bold text-base gradient-gold text-primary-foreground shadow-lg cursor-pointer"
          >
            Comenzar partida con Log
          </motion.button>
        ) : null}

        <div className="flex gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="flex-1 py-3 rounded-2xl border border-white/10 bg-white/5 text-muted-foreground font-semibold hover:bg-white/10 transition-colors cursor-pointer"
          >
            Atrás
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            onClick={onSkip}
            className="flex-[2] py-3 rounded-2xl font-bold text-sm border border-white/15 bg-white/10 hover:bg-white/15 text-foreground transition-colors cursor-pointer"
          >
            {parsedLog ? 'Empezar sin Log' : 'Omitir por ahora y Comenzar'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

