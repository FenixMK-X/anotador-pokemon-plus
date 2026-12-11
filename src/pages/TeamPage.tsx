import { useCallback, useMemo, useRef, useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, X, Skull, Users, Loader2, Copy, FileWarning, Sparkles, 
  Calculator, ShieldCheck, ChevronLeft, ChevronRight, HelpCircle, ChevronDown, ChevronUp
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { parseSaveFile, type ParsedSave, type ParsedMon } from '@/lib/saveParser';
import { toShowdownFormat } from '@/lib/showdown/serializer';
import { getEffectiveMonAbility } from '@/lib/pokemonAbilities';
import { FORMS } from '@/data/forms';
import { ITEMS } from '@/data/items';
import { resolveItemInfo } from '@/data/usumExpansionData';
import { MOVES } from '@/data/moves';
import { NATURES } from '../lib/saveParser/natures';
import { pokedex } from '@/data/pokedex';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { getBossAce } from '@/data/bossAces';
import { getEffectiveBossAce, getEffectiveBossTeam, getSpeciesEvolutionsFromLog } from '@/lib/randomizerParser';
import { HudLauncherButton } from '@/components/hud/HudLauncherButton';
const TeamWeaknessMatrixModal = lazy(() => import('@/components/team/TeamWeaknessMatrix').then(m => ({ default: m.TeamWeaknessMatrixModal })));
const DamageCalculatorModal = lazy(() => import('@/components/tools/DamageCalculatorModal').then(m => ({ default: m.DamageCalculatorModal })));

const TEAM_STORAGE_KEY = 'megalocker-team-save';

const speciesIndex = new Map(pokedex.map((p) => [p.id, p]));

const TYPE_LABELS: Record<string, string> = {
  normal: 'Normal', fire: 'Fuego', water: 'Agua', electric: 'Eléctrico', grass: 'Planta',
  ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno', ground: 'Tierra', flying: 'Volador',
  psychic: 'Psíquico', bug: 'Bicho', rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón',
  dark: 'Siniestro', steel: 'Acero', fairy: 'Hada',
};

const TYPE_COLORS: Record<string, string> = {
  normal: 'bg-gray-400', fire: 'bg-orange-500', water: 'bg-blue-500', electric: 'bg-yellow-400',
  grass: 'bg-green-500', ice: 'bg-cyan-300', fighting: 'bg-red-600', poison: 'bg-purple-500',
  ground: 'bg-amber-600', flying: 'bg-indigo-300', psychic: 'bg-pink-500', bug: 'bg-lime-500',
  rock: 'bg-stone-500', ghost: 'bg-violet-600', dragon: 'bg-indigo-600', dark: 'bg-slate-800',
  steel: 'bg-slate-400', fairy: 'bg-pink-300',
};

const POKEBALL_NAMES: Record<number, string> = {
  1: 'master-ball', 2: 'ultra-ball', 3: 'great-ball', 4: 'poke-ball',
  5: 'safari-ball', 6: 'net-ball', 7: 'dive-ball', 8: 'nest-ball',
  9: 'repeat-ball', 10: 'timer-ball', 11: 'luxury-ball', 12: 'premier-ball',
  13: 'dusk-ball', 14: 'heal-ball', 15: 'quick-ball', 16: 'cherish-ball',
  17: 'fast-ball', 18: 'level-ball', 19: 'lure-ball', 20: 'heavy-ball',
  21: 'love-ball', 22: 'friend-ball', 23: 'moon-ball', 24: 'sport-ball',
  25: 'dream-ball',
};
const getPokeballName = (id?: number) => id ? (POKEBALL_NAMES[id] || 'poke-ball') : 'poke-ball';

function loadStoredTeam(): ParsedSave | null {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.team || !Array.isArray(parsed.team)) return null;
    if (!parsed.formatLabel) parsed.formatLabel = 'Partida Guardada (Personalizada)';
    return parsed as ParsedSave;
  } catch {
    return null;
  }
}

export default function TeamPage() {
  const { addFallenPokemon, graveyard, globalState, setAlolaVariant, getRegion, regions, battles: allBattles, loseLife, randomizerData } = useMegalocker();
  const [save, setSave] = useState<ParsedSave | null>(() => loadStoredTeam());
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [showStats, setShowStats] = useState<number | null>(null);
  const [showSaveGuide, setShowSaveGuide] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setSelectedSlot(null);
    setShowStats(null);
  }, [save]);

  const [killModalOpen, setKillModalOpen] = useState(false);
  const [killTarget, setKillTarget] = useState<{mon: ParsedMon, name: string} | null>(null);
  const [battleContext, setBattleContext] = useState('');
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcAttacker, setCalcAttacker] = useState<string | undefined>(undefined);
  const [calcAttackerLevel, setCalcAttackerLevel] = useState<number | undefined>(undefined);
  const [calcAttackerMoves, setCalcAttackerMoves] = useState<number[] | undefined>(undefined);
  const [matrixOpen, setMatrixOpen] = useState(false);

  // Derive active region
  const activeRegion = useMemo(() => {
    if (globalState.selectedRegionId) {
      const r = getRegion(globalState.selectedRegionId);
      return r ? { id: r.id, name: r.name } : null;
    }
    for (const r of regions) {
      const regionBattles = allBattles.filter(b => b.regionId === r.id);
      if (regionBattles.length > 0 && regionBattles.some(b => !b.completed)) {
        return { id: r.id, name: r.name };
      }
    }
    return null;
  }, [globalState.selectedRegionId, getRegion, regions, allBattles]);

  const activeRegionName = activeRegion?.name;

  const nextBattle = useMemo(() => {
    if (!activeRegion) return null;
    const regionBattles = allBattles.filter(b => b.regionId === activeRegion.id);
    return regionBattles.find(b => !b.completed) || null;
  }, [activeRegion, allBattles]);

  const bossAce = useMemo(() => getEffectiveBossAce(nextBattle, randomizerData), [nextBattle, randomizerData]);
  const bossTeam = useMemo(() => getEffectiveBossTeam(nextBattle, randomizerData), [nextBattle, randomizerData]);

  const handleKill = (mon: ParsedMon, name: string) => {
    setKillTarget({ mon, name });
    setBattleContext('');
    setKillModalOpen(true);
  };

  const confirmKill = async () => {
    if (!killTarget) return;
    
    const { mon, name } = killTarget;
    const dexNum = pokedex.find(p => p.name.toLowerCase() === name.toLowerCase())?.id || undefined;

    addFallenPokemon({
      species: name,
      nickname: mon.nickname || undefined,
      level: mon.level,
      causeOfDeath: 'Crítico',
      dexNumber: dexNum,
      region: activeRegionName,
      battleContext: battleContext.trim() || undefined,
    });
    
    if (activeRegion?.id) {
      await loseLife(activeRegion.id);
    }
    
    toast.success(`${mon.nickname || name} ha sido enviado al cementerio y se ha restado una vida.`, { icon: '🪦' });
    
    setKillModalOpen(false);
    setKillTarget(null);
  };

  const handleFile = useCallback(async (file: File) => {
    setLoading(true);
    try {
      const buffer = await file.arrayBuffer();
      await new Promise((r) => setTimeout(r, 30));
      const parseOpts =
        globalState.alolaVariant === 'expanded'
          ? { alolaVariant: 'expanded' as const }
          : undefined;
      const parsed = parseSaveFile(buffer, parseOpts);
      if (!parsed) {
        toast.error('No se pudo leer el equipo de ese archivo', {
          description: 'Formatos soportados: .sav / .dsv (Gen 3-5) y .main (Gen 6-8 / USUM Expandido) sin encriptar.',
        });
        return;
      }
      if (parsed.format === 'gen7_expanded' && globalState.alolaVariant !== 'expanded') {
        void setAlolaVariant('expanded');
      }
      setSave(parsed);
      setSelectedSlot(null);
      localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(parsed));
      toast.success(`Equipo cargado (${parsed.formatLabel})`, { icon: '⚔️' });
    } catch {
      toast.error('Error al leer el archivo');
    } finally {
      setLoading(false);
    }
  }, [globalState.alolaVariant, setAlolaVariant]);

  const clearTeam = () => {
    localStorage.removeItem(TEAM_STORAGE_KEY);
    setSave(null);
    setSelectedSlot(null);
  };

  // Navegar al siguiente o anterior Pokémon del equipo
  const cycleSlot = useCallback((direction: 'prev' | 'next') => {
    if (!save?.team || save.team.length === 0) return;
    const validSlots = Array.from({ length: 6 })
      .map((_, i) => i + 1)
      .filter(slot => (save.team || []).some((m, idx) => (m.slot === slot || (m.slot === undefined && (idx + 1) === slot))));
    
    if (validSlots.length <= 1) return;
    const currentIdx = validSlots.indexOf(selectedSlot ?? validSlots[0]);
    if (currentIdx === -1) {
      setSelectedSlot(validSlots[0]);
      return;
    }
    if (direction === 'next') {
      const nextIdx = (currentIdx + 1) % validSlots.length;
      setSelectedSlot(validSlots[nextIdx]);
    } else {
      const prevIdx = (currentIdx - 1 + validSlots.length) % validSlots.length;
      setSelectedSlot(validSlots[prevIdx]);
    }
  }, [save, selectedSlot]);

  // Soporte de teclado (Escape para cerrar, flechas izquierda/derecha para navegar)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedSlot === null) return;
      if (e.key === 'Escape') {
        setSelectedSlot(null);
      } else if (e.key === 'ArrowLeft') {
        cycleSlot('prev');
      } else if (e.key === 'ArrowRight') {
        cycleSlot('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSlot, cycleSlot]);

  return (
    <Layout>
      <div className="space-y-6 pb-28 px-2 sm:px-4">
        <header className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Users className="text-primary" size={24} />
            Equipo
          </h1>
          <p className="text-sm text-muted-foreground">
            Importá tu partida guardada y mirá tu equipo actual sin salir de la app.
          </p>
        </header>

        {!save && (
          <div className="glass-card rounded-2xl p-5 space-y-4 border border-white/10 max-w-md mx-auto">
            <input
              ref={inputRef}
              type="file"
              accept=".sav,.dsv,.dat,.main,application/octet-stream"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
                e.target.value = '';
              }}
            />
            <Button className="w-full h-11 font-bold shadow-lg" disabled={loading} onClick={() => inputRef.current?.click()}>
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
              {loading ? 'Leyendo partida…' : 'Importar archivo de guardado'}
            </Button>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Soporta <strong>.sav</strong> de GBA (Gen 3), <strong>.sav/.dsv</strong> de NDS (Gen 4-5) y{' '}
              <strong>.main</strong> desencriptado de 3DS/Switch (Gen 6-8). Todo se procesa en tu dispositivo:
              el archivo nunca se sube a ningún lado.
            </p>

            {/* Selector rápido de lector Alola (Normal vs Expandida Gen 8-9) */}
            <div className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.03] border border-white/10 px-3 py-2">
              <span className="text-[11px] font-semibold text-muted-foreground">Alola (3DS):</span>
              <div className="inline-flex rounded-lg bg-black/40 p-0.5 border border-white/10 text-[10px] font-semibold">
                <button
                  type="button"
                  onClick={() => setAlolaVariant('normal')}
                  className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                    (globalState.alolaVariant ?? 'normal') === 'normal'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Normal (Gen 7)
                </button>
                <button
                  type="button"
                  onClick={() => setAlolaVariant('expanded')}
                  className={`px-2 py-1 rounded-md transition-all cursor-pointer ${
                    globalState.alolaVariant === 'expanded'
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Expandida (Gen 8–9)
                </button>
              </div>
            </div>

            {/* Guía interactiva de rutas de guardado */}
            <div className="pt-2 border-t border-white/5">
              <button
                type="button"
                onClick={() => setShowSaveGuide(prev => !prev)}
                className="w-full flex items-center justify-between text-xs font-semibold text-primary hover:text-primary/80 transition-colors py-1 cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <HelpCircle size={14} /> ¿Dónde encuentro mi archivo de guardado?
                </span>
                {showSaveGuide ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>

              <AnimatePresence>
                {showSaveGuide && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden text-[11px] text-muted-foreground space-y-2 mt-2 pt-2 border-t border-white/5"
                  >
                    <div className="space-y-0.5">
                      <p className="font-bold text-foreground">💻 Emuladores en PC:</p>
                      <ul className="list-disc pl-4 space-y-0.5">
                        <li><strong>mGBA / VBA:</strong> En la misma carpeta que tu ROM con extensión <code className="text-primary font-mono">.sav</code>.</li>
                        <li><strong>MelonDS / DeSmuME:</strong> Carpeta de la ROM o en <code className="text-primary font-mono">battery/</code>.</li>
                      </ul>
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-foreground">📱 Emuladores en Android:</p>
                      <ul className="list-disc pl-4 space-y-0.5">
                        <li><strong>MyBoy / Pizzaboy / RetroArch:</strong> Carpeta <code className="text-primary font-mono">MyBoy/save</code> o en Descargas.</li>
                        <li><strong>DraStic:</strong> Almacenamiento &gt; <code className="text-primary font-mono">DraStic/backup</code> (<code className="text-primary font-mono">.dsv</code>).</li>
                      </ul>
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-bold text-foreground">🎮 Consolas (3DS / Switch):</p>
                      <p>Extraé el archivo <code className="text-primary font-mono">main</code> desencriptado usando <strong>Checkpoint</strong> o <strong>JKSV</strong>.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {save && (
          <div className="glass-card rounded-2xl p-3 sm:p-4 border border-white/10 shadow-2xl backdrop-blur-xl bg-[#090d16]/90 space-y-3 mb-6 max-w-md mx-auto">
            {/* Fila Superior: Info de Partida y Región */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.25)] shrink-0">
                  <Users size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs sm:text-sm font-black text-white tracking-wide uppercase">
                      Equipo Activo
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-white/10 text-slate-300 font-mono font-bold">
                      {save.team.length} / 6
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-white/60">
                    <span className="text-orange-400 font-semibold">{save.formatLabel?.split(' (')?.[0] || 'Partida Guardada'}</span>
                    {save.formatLabel?.includes('(') && (
                      <span className="text-white/40 font-mono text-[10px]">
                        ({save.formatLabel.split('(')?.[1]?.replace(')', '') || ''})
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {activeRegionName && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-slate-300">
                    <span className="text-orange-400">📍</span> {activeRegionName}
                  </div>
                )}
                {nextBattle && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/25 text-xs text-primary font-medium" title={`Próximo combate importante: ${nextBattle.name}`}>
                    <span>🎯 Límite:</span>
                    <span className="font-bold text-foreground">Nv. {nextBattle.maxLevel}</span>
                    <span className="text-muted-foreground hidden sm:inline">({nextBattle.name})</span>
                  </div>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={clearTeam} 
                  aria-label="Limpiar equipo actual"
                  className="h-7 w-7 rounded-lg bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 cursor-pointer active:scale-95"
                  title="Limpiar equipo actual"
                >
                  <X size={13} />
                </Button>
              </div>
            </div>

            {/* Fila Inferior: Botones de Acción Tácticos */}
            <div className="grid grid-cols-3 gap-2 pt-0.5">
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setMatrixOpen(true)} 
                className="h-8.5 px-2.5 sm:px-3 text-xs font-bold rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 hover:text-emerald-200 shadow-[0_0_10px_rgba(16,185,129,0.15)] cursor-pointer justify-center"
              >
                <ShieldCheck size={14} className="mr-1.5 text-emerald-400 shrink-0" /> Sinergia
              </Button>

              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  setCalcAttacker(undefined);
                  setCalcAttackerLevel(undefined);
                  setCalcAttackerMoves(undefined);
                  setCalcOpen(true);
                }} 
                className="h-8.5 px-2.5 sm:px-3 text-xs font-bold rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 hover:text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.15)] cursor-pointer justify-center"
              >
                <Calculator size={14} className="mr-1.5 text-amber-400 shrink-0" /> Calc Daño
              </Button>

              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => {
                  const text = toShowdownFormat(save.team, randomizerData);
                  navigator.clipboard.writeText(text);
                  toast.success('Equipo copiado en formato Showdown', { icon: '📋' });
                }} 
                className="h-8.5 px-2.5 sm:px-3 text-xs font-medium rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white cursor-pointer justify-center"
                title="Copiar equipo al portapapeles en formato Pokémon Showdown"
              >
                <Copy size={13} className="mr-1.5 opacity-70 shrink-0" /> Showdown
              </Button>

              <HudLauncherButton />
            </div>
          </div>
        )}

        {save ? (
          <div className="pt-2">
            {/* Cuadrícula 3x2 de Pokéballs Original - SIEMPRE VISIBLE Y CENTRADA */}
            <div className="grid grid-cols-3 gap-y-5 sm:gap-y-6 gap-x-3 sm:gap-x-4 px-2 sm:px-4 max-w-md mx-auto">
              {Array.from({ length: 6 }).map((_, idx) => {
                const slot = idx + 1;
                const mon = (save.team || []).find((m, i) => m && (m.slot === slot || (m.slot === undefined && (i + 1) === slot)));
                const isSelected = selectedSlot === slot;
                
                let isDead = false;
                let monName = '';
                let primaryType = 'normal';
                let monTypes: string[] = [];
                let spriteId: number = 0;
                
                if (mon) {
                  const data = mon.species ? speciesIndex.get(mon.species) : undefined;
                  monName = data?.name ?? `#${mon.species}`;
                  const formDetails = (mon.species && mon.form !== undefined && FORMS[mon.species]?.[mon.form]) ? FORMS[mon.species][mon.form] : null;
                  const actualTypes = formDetails?.types?.length ? formDetails.types : (data?.types || ['normal']);
                  primaryType = actualTypes[0] || 'normal';
                  monTypes = actualTypes;
                  spriteId = formDetails ? Number(formDetails.id) : (mon.species || 0);

                  isDead = graveyard.some(g => 
                    g.species === monName && 
                    (g.nickname || '') === (mon.nickname || '') && 
                    g.level === mon.level
                  );
                }

                const glowColor = TYPE_COLORS[primaryType] || 'bg-primary';

                if (!mon) {
                  return (
                    <div 
                      key={`empty-${slot}`} 
                      className="p-3 rounded-2xl border border-dashed border-white/10 bg-white/[0.01] flex flex-col items-center justify-center gap-1.5 aspect-square text-white/30 transition-all hover:border-white/20"
                    >
                      <span className="text-[9px] font-mono text-white/40 tracking-wider">SLOT 0{slot}</span>
                      <div className="w-8 h-8 rounded-full border border-dashed border-white/15 flex items-center justify-center text-white/30 text-xs">
                        +
                      </div>
                      <span className="text-[10px] text-white/40 font-medium">Libre</span>
                    </div>
                  );
                }

                const effectiveSlot = mon.slot ?? slot;

                return (
                  <button
                    key={`ball-${effectiveSlot}`}
                    onClick={() => {
                      setSelectedSlot(prev => prev === effectiveSlot ? null : effectiveSlot);
                    }}
                    className={`relative p-2.5 rounded-2xl border transition-all duration-300 flex flex-col items-center justify-between outline-none group focus-visible:ring-2 focus-visible:ring-primary aspect-square cursor-pointer ${
                      isSelected 
                        ? 'bg-orange-500/15 border-orange-400 shadow-[0_0_22px_rgba(249,115,22,0.35)] scale-105 ring-1 ring-orange-400/50' 
                        : 'bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.05]'
                    }`}
                  >
                    {/* Badge Slot */}
                    <div className="w-full flex items-center justify-between text-[9px] font-mono text-white/50 mb-1">
                      <span className={isSelected ? 'text-orange-400 font-bold' : ''}>SLOT 0{effectiveSlot}</span>
                      <div className="flex items-center gap-1">
                        {nextBattle && mon.level > nextBattle.maxLevel && (
                          <span className="text-[8px] font-black text-red-400 bg-red-500/20 border border-red-500/30 px-1 rounded animate-pulse" title={`Supera el límite de ${nextBattle.name} (Nv. ${nextBattle.maxLevel})`}>
                            ⚠️ Cap
                          </span>
                        )}
                        <span className={`text-[9px] font-bold ${nextBattle && mon.level > nextBattle.maxLevel ? 'text-red-400' : 'text-white/60'}`}>
                          Nv.{mon.level}
                        </span>
                      </div>
                    </div>

                    {/* Resplandor del tipo */}
                    {!isDead && isSelected && (
                      <div className={`absolute inset-0 rounded-2xl blur-xl opacity-30 pointer-events-none ${glowColor}`} />
                    )}

                    {/* Sprite del Pokémon con Mini-Pokéball */}
                    <motion.div
                      animate={{ 
                        y: isSelected ? -5 : 0,
                        scale: isSelected ? 1.18 : 1,
                      }}
                      whileHover={{ scale: isSelected ? 1.18 : 1.08, y: isSelected ? -5 : -2 }}
                      className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center my-auto"
                    >
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${spriteId}.png`}
                        alt={monName}
                        className={`w-full h-full object-contain transition-all duration-300 ${isDead ? 'opacity-40 grayscale' : isSelected ? 'brightness-110 drop-shadow-[0_0_15px_rgba(255,255,255,0.7)]' : 'opacity-90 drop-shadow-md'}`}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`;
                        }}
                      />
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`}
                        alt="Ball"
                        className="absolute -bottom-1 -right-1 w-4 h-4 object-contain opacity-80 drop-shadow pointer-events-none"
                      />
                      {isDead && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <X size={36} strokeWidth={3} className="text-red-500 drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" />
                        </div>
                      )}
                    </motion.div>

                    {/* Placa con Nombre y Tipos */}
                    <div className="w-full text-center truncate pt-1">
                      <span className={`text-[11px] font-bold truncate block ${isDead ? 'text-red-400/80 line-through' : isSelected ? 'text-orange-400' : 'text-white/90'}`}>
                        {mon.nickname || monName}
                      </span>
                      {monTypes && monTypes.length > 0 && (
                        <div className="flex items-center justify-center gap-1 mt-0.5">
                          {monTypes.map(t => (
                            <span key={t} className={`text-[7px] font-bold uppercase px-1 rounded text-white ${TYPE_COLORS[t] || 'bg-gray-500'}`}>
                              {TYPE_LABELS[t]?.slice(0, 3) || t.slice(0, 3)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {isSelected && (
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-400 shadow-[0_0_8px_rgba(249,115,22,0.8)] absolute -bottom-1" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          !loading && (
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
              <div className="w-20 h-20 rounded-full bg-black/10 flex items-center justify-center mb-2 border border-white/5">
                <FileWarning className="h-10 w-10 text-muted-foreground/50" />
              </div>
              <p className="text-muted-foreground font-medium text-lg">Todavía no importaste ninguna partida.</p>
              <p className="text-sm text-muted-foreground/60 max-w-xs">
                Importá tu archivo .sav/.dsv/.main para ver tu equipo, sinergias y calcular daño. Todo se procesa en tu dispositivo.
              </p>
              <Button
                onClick={() => inputRef.current?.click()}
                className="mt-4 px-6 py-2.5 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors"
              >
                <Upload className="mr-2 h-4 w-4" /> Importar archivo de guardado
              </Button>
            </div>
          )
        )}
      </div>

      {/* MODAL TÁCTICO FLOTANTE CENTRADO (Ni arriba ni abajo, con backdrop blur, z-[70]) */}
      <AnimatePresence>
        {(() => {
          const selectedMon = selectedSlot !== null 
            ? (save?.team || []).find((m, i) => m && (m.slot === selectedSlot || (m.slot === undefined && (i + 1) === selectedSlot))) 
            : null;
          if (!selectedMon) return null;
          
          const data = selectedMon.species ? speciesIndex.get(selectedMon.species) : undefined;
          const name = data?.name ?? `#${selectedMon.species}`;
          
          const formDetails = (selectedMon.species && selectedMon.form !== undefined && FORMS[selectedMon.species]?.[selectedMon.form]) 
            ? FORMS[selectedMon.species][selectedMon.form] 
            : null;
            
          const actualTypes = formDetails?.types?.length ? formDetails.types : (data?.types || ['normal']);
          const primaryType = actualTypes[0] || 'normal';
          const nat = selectedMon.nature ? NATURES.find(n => n.name === selectedMon.nature) : null;
          const isDead = graveyard.some(g =>
            g.species === name &&
            (g.nickname || '') === (selectedMon.nickname || '') &&
            g.level === selectedMon.level
          );
            
          const spriteId = formDetails ? formDetails.id : selectedMon.species;
          const currentSlotNum = selectedMon.slot ?? selectedSlot ?? 1;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSlot(null)}
              className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 15 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                className={`relative w-full max-w-sm sm:max-w-md max-h-[88vh] overflow-y-auto rounded-[2rem] p-5 sm:p-6 border shadow-2xl backdrop-blur-2xl bg-[#0c121e]/98 transition-all duration-300 ${
                  isDead ? 'grayscale opacity-60 border-red-500/20' : 'border-white/20'
                }`}
              >
                {/* Barra Superior del Modal: Navegación entre slots y Cierre */}
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 relative z-20">
                  {/* Controles de cambio de Pokémon */}
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => cycleSlot('prev')}
                      className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white cursor-pointer"
                      title="Pokémon anterior"
                    >
                      <ChevronLeft size={16} />
                    </Button>
                    <span className="text-xs font-mono font-black text-orange-400 bg-orange-500/10 px-2.5 py-1 rounded-lg border border-orange-500/20">
                      SLOT 0{currentSlotNum}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => cycleSlot('next')}
                      className="h-8 w-8 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white cursor-pointer"
                      title="Pokémon siguiente"
                    >
                      <ChevronRight size={16} />
                    </Button>
                  </div>

                  {/* Acciones y Botón de Cierre [X] */}
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const text = toShowdownFormat([selectedMon], randomizerData);
                        navigator.clipboard.writeText(text);
                        toast.success(`Set de ${selectedMon.nickname || name} copiado`, { icon: '📋' });
                      }}
                      className="h-8 px-2.5 text-[11px] font-bold rounded-lg bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 cursor-pointer"
                      title="Copiar set Showdown"
                    >
                      <Copy size={12} className="mr-1" /> Set
                    </Button>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setCalcAttacker(name);
                        setCalcAttackerLevel(selectedMon.level);
                        setCalcAttackerMoves(selectedMon.moves?.filter(m => typeof m === 'number' && m > 0) as number[]);
                        setCalcOpen(true);
                      }}
                      className="h-8 px-2.5 text-[11px] font-bold rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 cursor-pointer"
                      title="Calcular Daño con este Pokémon"
                    >
                      <Calculator size={12} className="mr-1" /> Calc
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleKill(selectedMon, name)}
                      className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-500/20 rounded-lg transition-colors border border-white/5 cursor-pointer"
                      title="Reportar como caído"
                    >
                      <Skull size={14} />
                    </Button>

                    {/* Botón de Cierre Destacado [X] */}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSelectedSlot(null)}
                      aria-label="Cerrar ficha"
                      className="h-8 w-8 rounded-lg bg-white/10 hover:bg-red-500/20 hover:text-red-400 text-white/70 ml-1 cursor-pointer border border-white/10 active:scale-95"
                      title="Cerrar ficha (Escape)"
                    >
                      <X size={16} />
                    </Button>
                  </div>
                </div>

                {/* Overlay si está caído */}
                {isDead && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none rounded-[2rem] z-30">
                    <div className="flex flex-col items-center gap-1 opacity-40">
                      <Skull size={56} className="text-white" />
                    </div>
                  </div>
                )}
                
                {/* Contenido principal de la ficha */}
                <div className="flex gap-4 relative z-10">
                  {/* Lado Izquierdo: Sprite, Habilidad y Objeto */}
                  <div className="flex flex-col items-center justify-between w-[38%] shrink-0">
                    <div className="relative w-full aspect-square flex items-center justify-center mb-1">
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${selectedMon.shiny ? 'shiny/' : ''}${spriteId}.png`}
                        alt={name}
                        loading="lazy"
                        className="w-32 h-32 object-contain drop-shadow-2xl scale-110"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(selectedMon.pokeballId)}.png`;
                        }}
                      />
                    </div>

                    {/* Habilidad y Objeto */}
                    <div className="text-center w-full bg-black/30 p-2 rounded-xl border border-white/5 space-y-1.5">
                      <div>
                        {(() => {
                          const effectiveAbility = getEffectiveMonAbility(selectedMon, randomizerData);
                          return (
                            <>
                              <div className="flex items-center justify-center gap-1 mb-0.5">
                                <p className="text-[9px] uppercase tracking-wider text-muted-foreground/80">Habilidad</p>
                                {effectiveAbility.isRandomized && (
                                  <span className="text-[8px] font-bold text-amber-400 bg-amber-500/15 border border-amber-500/30 px-1 rounded leading-tight" title="Randomizada por Log">
                                    Log
                                  </span>
                                )}
                              </div>
                              <p className={`text-[11px] font-bold capitalize leading-tight ${effectiveAbility.isRandomized ? 'text-amber-300' : 'text-white/95'}`}>
                                {effectiveAbility.name}
                              </p>
                            </>
                          );
                        })()}
                      </div>
                      
                      <div className="border-t border-white/5 pt-1.5">
                        <p className="text-[9px] uppercase tracking-wider text-muted-foreground/80 mb-0.5">Objeto</p>
                        {selectedMon.heldItemId !== undefined ? (
                          <div className="flex items-center justify-center gap-1 bg-black/40 rounded-full px-2 py-0.5 mx-auto w-fit border border-white/5">
                            {selectedMon.heldItemId === 0 ? (
                              <span className="text-[10px] text-white/50">Sin objeto</span>
                            ) : (() => {
                              const itemInfo = resolveItemInfo(selectedMon.heldItemId, save?.format) ?? ITEMS[selectedMon.heldItemId];
                              return (
                                <>
                                  {itemInfo?.sprite && (
                                    <img 
                                      src={itemInfo.sprite} 
                                      className="w-3.5 h-3.5 object-contain filter drop-shadow-sm"
                                      alt="item" 
                                    />
                                  )}
                                  <span className="text-[10px] font-medium text-white/90 truncate max-w-[85px]" title={itemInfo?.name}>
                                    {itemInfo?.name || `#${selectedMon.heldItemId}`}
                                  </span>
                                </>
                              );
                            })()}
                          </div>
                        ) : (
                          <span className="text-[9px] text-white/40 italic">Reimportar partida</span>
                        )}
                      </div>

                      {(() => {
                        const logEvos = getSpeciesEvolutionsFromLog(selectedMon.species, randomizerData);
                        if (logEvos.length === 0) return null;
                        return (
                          <div className="border-t border-white/5 pt-1.5">
                            <p className="text-[9px] uppercase tracking-wider text-amber-400/90 font-bold mb-1">
                              Evolución (Log)
                            </p>
                            <div className="space-y-1">
                              {logEvos.map((ev, i) => (
                                <div
                                  key={`${ev.evolvesTo}-${i}`}
                                  className="text-[10px] leading-tight bg-amber-500/10 border border-amber-500/25 rounded-lg px-2 py-1 text-amber-200"
                                >
                                  <span className="font-bold text-white">→ {ev.evolvesTo}</span>
                                  <span className="block text-[9px] text-amber-300/90">{ev.method}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Lado Derecho: Nombre, Tipos, Naturaleza, PS y Movimientos */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      {/* Nombre y Nivel */}
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <div className="flex flex-col min-w-0">
                          <h2 className="text-base sm:text-lg font-black tracking-tight uppercase truncate drop-shadow-sm text-white/95" title={name}>
                            {selectedMon.nickname || name}
                          </h2>
                          {selectedMon.nickname && (
                            <div className="text-[10px] font-bold text-white/60 truncate uppercase tracking-widest mt-0.5">
                              ({name})
                            </div>
                          )}
                          {formDetails && (
                            <div className="mt-1 flex">
                              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/20 text-white shadow-sm border border-white/30 backdrop-blur-sm">
                                {formDetails.suffix.replace(/-/g, ' ')}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="text-right shrink-0 flex flex-col items-end">
                          <span className="text-xs sm:text-sm font-black text-orange-400">
                            Nv. {selectedMon.level}
                          </span>
                          {nextBattle && selectedMon.level > nextBattle.maxLevel && (
                            <span className="text-[9px] font-bold text-red-400 bg-red-500/20 border border-red-500/30 px-1.5 py-0.5 rounded-full mt-0.5 animate-pulse" title={`Supera el límite de ${nextBattle.name} (Nv. ${nextBattle.maxLevel})`}>
                              ⚠️ Límite ({nextBattle.maxLevel})
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Tipos, Género y Shiny */}
                      <div className="flex items-center gap-1.5 flex-wrap mt-1">
                        {actualTypes.map(t => (
                          <span 
                            key={t}
                            className={`text-[8px] font-black uppercase px-2 py-0.5 rounded text-white shadow-sm ${TYPE_COLORS[t] || 'bg-gray-500'}`}
                          >
                            {TYPE_LABELS[t] || t}
                          </span>
                        ))}
                        {selectedMon.shiny && <Sparkles size={12} className="text-yellow-400 ml-0.5" />}
                        {selectedMon.gender === 'M' && <span className="text-blue-400 font-bold text-xs">♂</span>}
                        {selectedMon.gender === 'F' && <span className="text-pink-400 font-bold text-xs">♀</span>}
                      </div>
                      
                      {/* Naturaleza */}
                      {selectedMon.nature && (
                        <div className="mt-2">
                          <span className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded bg-white/5 border border-white/10 inline-flex items-center gap-1 text-white/80">
                            {selectedMon.nature}
                            {(() => {
                              if (!nat || (!nat.increasedStat && !nat.decreasedStat)) return <span className="text-white/40 ml-1">(Neutra)</span>;
                              return (
                                <span className="flex gap-1 ml-1 text-[9px] font-bold">
                                  {nat.increasedStat && <span className="text-emerald-400">+{nat.increasedStat.toUpperCase()}</span>}
                                  {nat.decreasedStat && <span className="text-red-400">-{nat.decreasedStat.toUpperCase()}</span>}
                                </span>
                              );
                            })()}
                          </span>
                        </div>
                      )}

                      {/* Barra de Salud (HP) */}
                      <div className="mt-2.5 bg-black/30 p-2 rounded-xl border border-white/5">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="text-[10px] uppercase font-bold text-white/50">HP:</span>
                          <span className="text-xs font-mono font-bold text-white/95">
                            {selectedMon.currentHp ?? '?'} <span className="text-white/50 text-[10px]">/ {selectedMon.maxHp ?? '?'}</span>
                          </span>
                        </div>
                        {selectedMon.maxHp != null && selectedMon.currentHp != null && (
                          <div className="w-full h-1.5 rounded-full bg-black/50 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${Math.max(0, Math.min(100, (selectedMon.currentHp / selectedMon.maxHp) * 100))}%`,
                                backgroundColor: selectedMon.currentHp / selectedMon.maxHp > 0.5 ? '#10b981' : selectedMon.currentHp / selectedMon.maxHp > 0.2 ? '#facc15' : '#ef4444'
                              }}
                            />
                          </div>
                        )}
                      </div>
                      
                      {/* Movimientos en cuadrícula compacta 2x2 */}
                      {selectedMon.moves && selectedMon.moves.length > 0 && (
                        <div className="grid grid-cols-2 gap-1.5 mt-2.5">
                          {selectedMon.moves.filter(m => m > 0).map((moveId, i) => {
                            const move = MOVES[moveId];
                            if (!move) return null;
                            return (
                              <div key={i} className="flex items-center justify-between bg-black/40 rounded-lg px-2 py-1 border border-white/5 overflow-hidden">
                                <span className="text-[9px] font-bold text-white/90 uppercase tracking-wide truncate flex-1 min-w-0 pr-1" title={move.name}>
                                  {move.name}
                                </span>
                                <span className={`text-[7px] font-bold uppercase px-1 py-0.2 rounded text-white shadow-sm shrink-0 ${TYPE_COLORS[move.type] || 'bg-gray-500'}`}>
                                  {TYPE_LABELS[move.type]?.slice(0, 3) || move.type.slice(0, 3)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Botón Ver IVs/EVs */}
                {(selectedMon.ivs || selectedMon.evs) && (
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-center">
                    <button 
                      onClick={() => {
                        const monSlot = selectedMon.slot ?? selectedSlot ?? 1;
                        setShowStats(prev => prev === monSlot ? null : monSlot);
                      }}
                      className="text-[10px] uppercase tracking-wider font-bold text-white/50 hover:text-white/90 transition-colors cursor-pointer px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5"
                    >
                      {showStats === (selectedMon.slot ?? selectedSlot) ? 'Ocultar IVs/EVs' : 'Ver IVs/EVs'}
                    </button>
                  </div>
                )}

                {/* Tabla Desplegable de IVs/EVs */}
                {showStats === (selectedMon.slot ?? selectedSlot) && (selectedMon.ivs || selectedMon.evs) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 bg-black/40 rounded-xl p-3 border border-white/5"
                  >
                    <table className="w-full text-[10px] font-mono">
                      <thead>
                        <tr className="text-white/40 border-b border-white/10">
                          <th className="text-left pb-1">STAT</th>
                          <th className="text-center pb-1">BASE</th>
                          <th className="text-center pb-1">IV</th>
                          <th className="text-center pb-1">EV</th>
                          <th className="text-center pb-1 font-bold text-white/60">TOTAL</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const).map(stat => {
                          const base = (selectedMon.species ? speciesIndex.get(selectedMon.species)?.stats?.[stat] : 0) ?? 0;
                          const iv = selectedMon.ivs?.[stat] ?? 0;
                          const ev = selectedMon.evs?.[stat] ?? 0;
                          const level = selectedMon.level || 100;
                          
                          let total = selectedMon.stats?.[stat];
                          if (!total) {
                            total = 0;
                            if (base > 0) {
                              if (stat === 'hp') {
                                total = base === 1 ? 1 : Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + level + 10;
                              } else {
                                let natMod = 1.0;
                                if (nat) {
                                  if (nat.increasedStat === stat) natMod = 1.1;
                                  if (nat.decreasedStat === stat) natMod = 0.9;
                                }
                                total = Math.floor((Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + 5) * natMod);
                              }
                            }
                          }

                          return (
                            <tr key={stat} className="border-b border-white/5 last:border-0">
                              <td className="py-1 text-white/60 uppercase">{stat}</td>
                              <td className="py-1 text-center text-white/50">{base || '-'}</td>
                              <td className={`py-1 text-center ${iv === 31 ? 'text-green-400 font-bold' : iv === 0 ? 'text-red-400 font-bold' : 'text-white/80'}`}>{selectedMon.ivs?.[stat] ?? '-'}</td>
                              <td className={`py-1 text-center ${ev === 252 ? 'text-yellow-400 font-bold' : 'text-white/80'}`}>{selectedMon.evs?.[stat] ?? '-'}</td>
                              <td className="py-1 text-center text-white/90 font-bold">{total || '-'}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      {/* Kill Modal Overlay */}
      {killModalOpen && killTarget && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4"
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 mb-2">
                <Skull size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">¿Confirmar Muerte?</h3>
              <p className="text-sm text-muted-foreground">
                Estás por enviar a <strong className="text-gray-200">{killTarget.mon.nickname || killTarget.name}</strong> al cementerio. Esta acción no se puede deshacer.
              </p>
            </div>

            {activeRegionName && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                <span className="text-xs text-muted-foreground">📍 Región actual:</span>
                <span className="text-xs font-semibold text-white">{activeRegionName}</span>
              </div>
            )}

            <div className="space-y-2 pt-2">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Contexto del combate (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej: vs Líder Misty, vs Salvaje..."
                value={battleContext}
                onChange={(e) => setBattleContext(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/50 transition-all"
                maxLength={60}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                className="flex-1 bg-transparent border-white/10 hover:bg-white/5"
                onClick={() => setKillModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                className="flex-1 bg-red-600 hover:bg-red-700 text-white border-0"
                onClick={confirmKill}
              >
                Confirmar
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      {calcOpen && (
        <Suspense fallback={null}>
          <DamageCalculatorModal
            isOpen={calcOpen}
            onClose={() => setCalcOpen(false)}
            initialAttackerSpecies={calcAttacker}
            initialAttackerLevel={calcAttackerLevel}
            initialAttackerMoves={calcAttackerMoves}
            pendingBossName={nextBattle?.name}
            pendingBossPokemon={bossAce?.species}
            pendingBossLevel={bossAce?.level}
            pendingBossTeam={bossTeam?.pokemon}
          />
        </Suspense>
      )}

      {save && save.team && (
        <Suspense fallback={null}>
          <TeamWeaknessMatrixModal
            isOpen={matrixOpen}
            onClose={() => setMatrixOpen(false)}
            team={save.team}
          />
        </Suspense>
      )}
    </Layout>
  );
}
