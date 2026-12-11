import { useCallback, useMemo, useRef, useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  X,
  Skull,
  Users,
  Loader2,
  Copy,
  FileWarning,
  Calculator,
  ShieldCheck,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { parseSaveFile, type ParsedSave, type ParsedMon } from '@/lib/saveParser';
import { toShowdownFormat } from '@/lib/showdown/serializer';
import { FORMS } from '@/data/forms';
import { pokedex } from '@/data/pokedex';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { getEffectiveBossAce, getEffectiveBossTeam } from '@/lib/randomizerParser';
import { HudLauncherButton } from '@/components/hud/HudLauncherButton';
import {
  TeamMonDetailCard,
  TEAM_TYPE_COLORS,
  TEAM_TYPE_LABELS,
  getPokeballName,
} from '@/components/team/TeamMonDetailCard';
import { cn } from '@/lib/utils';

const TeamWeaknessMatrixModal = lazy(() =>
  import('@/components/team/TeamWeaknessMatrix').then((m) => ({ default: m.TeamWeaknessMatrixModal }))
);
const DamageCalculatorModal = lazy(() =>
  import('@/components/tools/DamageCalculatorModal').then((m) => ({ default: m.DamageCalculatorModal }))
);

const TEAM_STORAGE_KEY = 'megalocker-team-save';
const speciesIndex = new Map(pokedex.map((p) => [p.id, p]));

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

function getFirstSlot(save: ParsedSave | null): number | null {
  if (!save?.team || save.team.length === 0) return null;
  const first = save.team[0];
  return first?.slot ?? 1;
}

export default function TeamPage() {
  const {
    addFallenPokemon,
    graveyard,
    globalState,
    setAlolaVariant,
    getRegion,
    regions,
    battles: allBattles,
    loseLife,
    randomizerData,
  } = useMegalocker();
  const { isDesktop, isWeb, isMobile } = useViewMode();

  const [save, setSave] = useState<ParsedSave | null>(() => loadStoredTeam());
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(() => getFirstSlot(loadStoredTeam()));
  const [showStats, setShowStats] = useState<number | null>(null);
  const [showSaveGuide, setShowSaveGuide] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // En PC y Web siempre mantenemos un slot seleccionado (Master-Detail / Panorámico sin popups);
  // en Celular arranca cerrado para mostrar primero los 6 slots cómodamente.
  useEffect(() => {
    if (!save || save.team.length === 0) {
      setSelectedSlot(null);
      return;
    }
    if (!isMobile && selectedSlot === null) {
      setSelectedSlot(getFirstSlot(save));
    }
  }, [save, isMobile, selectedSlot]);

  const [killModalOpen, setKillModalOpen] = useState(false);
  const [killTarget, setKillTarget] = useState<{ mon: ParsedMon; name: string } | null>(null);
  const [battleContext, setBattleContext] = useState('');
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcAttacker, setCalcAttacker] = useState<string | undefined>(undefined);
  const [calcAttackerLevel, setCalcAttackerLevel] = useState<number | undefined>(undefined);
  const [calcAttackerMoves, setCalcAttackerMoves] = useState<number[] | undefined>(undefined);
  const [matrixOpen, setMatrixOpen] = useState(false);

  const activeRegion = useMemo(() => {
    if (globalState.selectedRegionId) {
      const r = getRegion(globalState.selectedRegionId);
      return r ? { id: r.id, name: r.name } : null;
    }
    for (const r of regions) {
      const regionBattles = allBattles.filter((b) => b.regionId === r.id);
      if (regionBattles.length > 0 && regionBattles.some((b) => !b.completed)) {
        return { id: r.id, name: r.name };
      }
    }
    return null;
  }, [globalState.selectedRegionId, getRegion, regions, allBattles]);

  const activeRegionName = activeRegion?.name;

  const nextBattle = useMemo(() => {
    if (!activeRegion) return null;
    const regionBattles = allBattles.filter((b) => b.regionId === activeRegion.id);
    return regionBattles.find((b) => !b.completed) || null;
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
    const dexNum = pokedex.find((p) => p.name.toLowerCase() === name.toLowerCase())?.id || undefined;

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

    toast.success(`${mon.nickname || name} ha sido enviado al cementerio y se ha restado una vida.`, {
      icon: '🪦',
    });

    setKillModalOpen(false);
    setKillTarget(null);
  };

  const handleFile = useCallback(
    async (file: File) => {
      setLoading(true);
      try {
        const buffer = await file.arrayBuffer();
        await new Promise((r) => setTimeout(r, 30));
        const parseOpts =
          globalState.alolaVariant === 'expanded' ? { alolaVariant: 'expanded' as const } : undefined;
        const parsed = parseSaveFile(buffer, parseOpts);
        if (!parsed) {
          toast.error('No se pudo leer el equipo de ese archivo', {
            description:
              'Formatos soportados: .sav / .dsv (Gen 3-5) y .main (Gen 6-8 / USUM Expandido) sin encriptar.',
          });
          return;
        }
        if (parsed.format === 'gen7_expanded' && globalState.alolaVariant !== 'expanded') {
          void setAlolaVariant('expanded');
        }
        setSave(parsed);
        setSelectedSlot(isMobile ? null : getFirstSlot(parsed));
        setShowStats(null);
        localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(parsed));
        toast.success(`Equipo cargado (${parsed.formatLabel})`, { icon: '⚔️' });
      } catch {
        toast.error('Error al leer el archivo');
      } finally {
        setLoading(false);
      }
    },
    [globalState.alolaVariant, setAlolaVariant, isMobile]
  );

  const clearTeam = () => {
    localStorage.removeItem(TEAM_STORAGE_KEY);
    setSave(null);
    setSelectedSlot(null);
    setShowStats(null);
  };

  const cycleSlot = useCallback(
    (direction: 'prev' | 'next') => {
      if (!save?.team || save.team.length === 0) return;
      const validSlots = Array.from({ length: 6 })
        .map((_, i) => i + 1)
        .filter((slot) =>
          (save.team || []).some((m, idx) => m.slot === slot || (m.slot === undefined && idx + 1 === slot))
        );

      if (validSlots.length <= 1) return;
      const currentIdx = validSlots.indexOf(selectedSlot ?? validSlots[0]);
      if (currentIdx === -1) {
        setSelectedSlot(validSlots[0]);
        return;
      }
      if (direction === 'next') {
        setSelectedSlot(validSlots[(currentIdx + 1) % validSlots.length]);
      } else {
        setSelectedSlot(validSlots[(currentIdx - 1 + validSlots.length) % validSlots.length]);
      }
    },
    [save, selectedSlot]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedSlot === null) return;
      if (e.key === 'Escape' && isMobile) {
        setSelectedSlot(null);
      } else if (e.key === 'ArrowLeft') {
        cycleSlot('prev');
      } else if (e.key === 'ArrowRight') {
        cycleSlot('next');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSlot, cycleSlot, isMobile]);

  const selectedMon = useMemo(() => {
    if (!save || selectedSlot === null) return null;
    return (
      (save.team || []).find(
        (m, i) => m && (m.slot === selectedSlot || (m.slot === undefined && i + 1 === selectedSlot))
      ) || null
    );
  }, [save, selectedSlot]);

  const isMonDead = useCallback(
    (mon: ParsedMon, speciesName: string) =>
      graveyard.some(
        (g) =>
          g.species === speciesName &&
          (g.nickname || '') === (mon.nickname || '') &&
          g.level === mon.level
      ),
    [graveyard]
  );

  const renderSlotCard = (idx: number, compactHorizontal = false) => {
    const slot = idx + 1;
    const mon = (save?.team || []).find(
      (m, i) => m && (m.slot === slot || (m.slot === undefined && i + 1 === slot))
    );
    const effectiveSlot = mon?.slot ?? slot;
    const isSelected = selectedSlot === effectiveSlot;

    if (!mon) {
      return (
        <div
          key={`empty-${slot}`}
          className={cn(
            'rounded-2xl border border-dashed border-white/[0.1] bg-[#0b0b10] flex flex-col items-center justify-center gap-1 text-white/30',
            compactHorizontal ? 'p-2.5 min-h-[106px]' : 'p-3 aspect-square'
          )}
        >
          <span className="text-[10px] font-mono text-white/40">0{slot}</span>
          <span className="text-[11px] text-white/35">Libre</span>
        </div>
      );
    }

    const data = mon.species ? speciesIndex.get(mon.species) : undefined;
    const monName = data?.name ?? `#${mon.species}`;
    const formDetails =
      mon.species && mon.form !== undefined && FORMS[mon.species]?.[mon.form]
        ? FORMS[mon.species][mon.form]
        : null;
    const monTypes = formDetails?.types?.length ? formDetails.types : data?.types || ['normal'];
    const spriteId = formDetails ? Number(formDetails.id) : mon.species || 0;
    const dead = isMonDead(mon, monName);
    const overCap = Boolean(nextBattle && mon.level > nextBattle.maxLevel);

    return (
      <button
        key={`slot-${effectiveSlot}`}
        type="button"
        onClick={() =>
          setSelectedSlot((prev) => (isMobile && prev === effectiveSlot ? null : effectiveSlot))
        }
        className={cn(
          'relative rounded-2xl border transition-all duration-200 flex flex-col items-center justify-between text-center cursor-pointer outline-none',
          compactHorizontal ? 'p-2.5 min-h-[112px]' : 'p-3 aspect-square',
          isSelected
            ? 'bg-primary/[0.14] border-primary shadow-[0_0_24px_-6px_hsl(351_86%_56%/0.6)] ring-1 ring-primary/60'
            : 'bg-[#111116] border-white/[0.08] hover:border-primary/45 hover:bg-[#16161d]'
        )}
      >
        <div className="w-full flex items-center justify-between text-[11px] font-mono">
          <span className={isSelected ? 'text-primary font-extrabold' : 'text-muted-foreground'}>
            #{effectiveSlot}
          </span>
          <span
            className={cn(
              'font-bold tabular-nums',
              overCap ? 'text-warning' : 'text-white/85'
            )}
            title={overCap && nextBattle ? `Supera límite Nv.${nextBattle.maxLevel}` : undefined}
          >
            Nv.{mon.level}
            {overCap ? ' ⚠' : ''}
          </span>
        </div>

        <div className={cn('relative flex items-center justify-center', compactHorizontal ? 'w-11 h-11' : 'w-14 h-14')}>
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${spriteId}.png`}
            alt={monName}
            className={cn(
              'w-full h-full object-contain transition-transform',
              dead ? 'opacity-35 grayscale' : isSelected ? 'scale-110' : ''
            )}
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`;
            }}
          />
          {dead && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <X size={30} strokeWidth={3} className="text-primary" />
            </div>
          )}
        </div>

        <div className="w-full truncate">
          <span
            className={cn(
              'block text-xs font-bold truncate',
              dead ? 'text-primary/70 line-through' : 'text-white'
            )}
          >
            {mon.nickname || monName}
          </span>
          {!compactHorizontal && (
            <div className="flex items-center justify-center gap-1 mt-1">
              {monTypes.map((t) => (
                <span
                  key={t}
                  className={cn(
                    'text-[9px] font-bold uppercase px-1.5 py-0.5 rounded text-white',
                    TEAM_TYPE_COLORS[t] || 'bg-zinc-600'
                  )}
                >
                  {TEAM_TYPE_LABELS[t]?.slice(0, 3) || t.slice(0, 3)}
                </span>
              ))}
            </div>
          )}
        </div>
      </button>
    );
  };

  return (
    <Layout>
      {/* Input oculto compartido para importar o reimportar .sav/.dsv/.main */}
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

      <div className="space-y-5">
        {/* Cabecera + Acciones tácticas */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              <Users className="text-primary" size={23} />
              Equipo Activo
            </h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              {isDesktop
                ? 'Vista Estación PC: elegí cualquier Pokémon a la izquierda para inspeccionarlo sin popups.'
                : isWeb
                  ? 'Vista Web: seleccioná un slot de la barra superior para ver su ficha panorámica.'
                  : 'Tocá cualquier Pokémon para abrir su ficha táctica.'}
            </p>
          </div>

          {save && (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                onClick={() => inputRef.current?.click()}
                disabled={loading}
                className="h-9 px-3.5 text-xs font-bold rounded-xl bg-primary hover:bg-primary/90 text-white cursor-pointer"
              >
                {loading ? <Loader2 size={14} className="mr-1.5 animate-spin" /> : <Upload size={14} className="mr-1.5" />}
                Actualizar Save
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMatrixOpen(true)}
                className="h-9 px-3 text-xs font-semibold rounded-xl bg-[#111116] hover:bg-emerald-500/15 border border-white/[0.1] hover:border-emerald-500/40 text-emerald-400 cursor-pointer"
              >
                <ShieldCheck size={14} className="mr-1.5" /> Sinergia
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
                className="h-9 px-3 text-xs font-semibold rounded-xl bg-[#111116] hover:bg-warning/15 border border-white/[0.1] hover:border-warning/40 text-warning cursor-pointer"
              >
                <Calculator size={14} className="mr-1.5" /> Calc. Daño
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const text = toShowdownFormat(save.team, randomizerData);
                  navigator.clipboard.writeText(text);
                  toast.success('Equipo copiado en formato Showdown', { icon: '📋' });
                }}
                className="h-9 px-3 text-xs font-semibold rounded-xl bg-[#111116] hover:bg-white/[0.08] border border-white/[0.1] text-white/90 cursor-pointer"
              >
                <Copy size={13} className="mr-1.5" /> Showdown
              </Button>
              {isMobile && <HudLauncherButton />}
              <Button
                variant="ghost"
                size="icon"
                onClick={clearTeam}
                aria-label="Limpiar equipo actual"
                title="Limpiar equipo actual"
                className="h-9 w-9 rounded-xl bg-[#111116] hover:bg-primary/20 border border-white/[0.1] hover:border-primary/40 text-muted-foreground hover:text-primary cursor-pointer"
              >
                <X size={15} />
              </Button>
            </div>
          )}
        </header>

        {/* Barra de metadatos del save cargado */}
        {save && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-[#111116] border border-white/[0.08] text-xs">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-primary">{save.formatLabel || 'Partida Guardada'}</span>
              <span className="text-muted-foreground">•</span>
              <span className="font-mono text-white font-semibold">{save.team.length}/6 Pokémon</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {activeRegionName && (
                <span className="px-2.5 py-1 rounded-lg bg-[#09090d] border border-white/[0.07] text-white/85 font-medium">
                  📍 {activeRegionName}
                </span>
              )}
              {nextBattle && (
                <span className="px-2.5 py-1 rounded-lg bg-primary/15 border border-primary/30 text-primary font-bold">
                  🎯 Límite Nv.{nextBattle.maxLevel} ({nextBattle.name})
                </span>
              )}
            </div>
          </div>
        )}

        {/* Estado SIN partida importada */}
        {!save ? (
          <div className="glass-card-elevated p-6 space-y-4 max-w-lg mx-auto">
            <div className="flex flex-col items-center text-center space-y-2 pb-2">
              <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                <FileWarning size={26} />
              </div>
              <h2 className="font-display text-lg font-bold text-white">Importá tu partida guardada</h2>
              <p className="text-xs text-muted-foreground max-w-sm">
                Soporta <strong>.sav</strong> (GBA/NDS), <strong>.dsv</strong> (NDS) y <strong>.main</strong> desencriptado (3DS/Switch/USUM Expandido). Todo se lee 100% local en tu dispositivo.
              </p>
            </div>

            <Button
              className="w-full h-11 font-bold bg-primary hover:bg-primary/90 text-white rounded-xl cursor-pointer shadow-[0_8px_24px_-6px_hsl(351_86%_56%/0.6)]"
              disabled={loading}
              onClick={() => inputRef.current?.click()}
            >
              {loading ? <Loader2 className="animate-spin mr-2" size={18} /> : <Upload className="mr-2" size={18} />}
              {loading ? 'Leyendo partida…' : 'Importar archivo de guardado'}
            </Button>

            {/* Selector rápido Alola Normal / Expandida */}
            <div className="flex items-center justify-between gap-2 rounded-xl bg-[#09090d] border border-white/[0.08] px-3 py-2">
              <span className="text-xs font-semibold text-muted-foreground">Alola (3DS):</span>
              <div className="inline-flex rounded-lg bg-[#14141b] p-0.5 border border-white/[0.08] text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setAlolaVariant('normal')}
                  className={cn(
                    'px-2.5 py-1 rounded-md transition-colors cursor-pointer',
                    (globalState.alolaVariant ?? 'normal') === 'normal'
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:text-white'
                  )}
                >
                  Normal (Gen 7)
                </button>
                <button
                  type="button"
                  onClick={() => setAlolaVariant('expanded')}
                  className={cn(
                    'px-2.5 py-1 rounded-md transition-colors cursor-pointer',
                    globalState.alolaVariant === 'expanded'
                      ? 'bg-primary text-white'
                      : 'text-muted-foreground hover:text-white'
                  )}
                >
                  Expandida (Gen 8–9)
                </button>
              </div>
            </div>

            {/* Guía desplegable */}
            <div className="pt-2 border-t border-white/[0.07]">
              <button
                type="button"
                onClick={() => setShowSaveGuide((prev) => !prev)}
                className="w-full flex items-center justify-between text-xs font-semibold text-primary hover:text-primary/85 py-1 cursor-pointer"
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
                    className="overflow-hidden text-xs text-muted-foreground space-y-2 mt-2 pt-2 border-t border-white/[0.06]"
                  >
                    <p><strong className="text-white">💻 PC:</strong> mGBA/VBA/MelonDS guardan un <code className="text-primary font-mono">.sav</code> junto a tu ROM.</p>
                    <p><strong className="text-white">📱 Android:</strong> MyBoy/Pizzaboy en <code className="text-primary font-mono">MyBoy/save</code>; DraStic en <code className="text-primary font-mono">DraStic/backup</code> (<code className="text-primary font-mono">.dsv</code>).</p>
                    <p><strong className="text-white">🎮 3DS / Switch:</strong> Extraé el archivo <code className="text-primary font-mono">main</code> desencriptado con Checkpoint o JKSV.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ) : isDesktop ? (
          /* ── MODO PC ESCRITORIO: Master-Detail Real (5 cols Grilla 2x3 + 7 cols Ficha Permanente) ── */
          <div className="grid grid-cols-12 gap-5 items-start">
            <div className="col-span-5 grid grid-cols-2 gap-3">
              {Array.from({ length: 6 }).map((_, idx) => renderSlotCard(idx, false))}
            </div>
            <div className="col-span-7 sticky top-6">
              {selectedMon ? (
                <TeamMonDetailCard
                  mon={selectedMon}
                  slotNumber={selectedMon.slot ?? selectedSlot ?? 1}
                  saveFormat={save.format}
                  randomizerData={randomizerData}
                  nextBattle={nextBattle}
                  isDead={isMonDead(
                    selectedMon,
                    speciesIndex.get(selectedMon.species)?.name ?? `#${selectedMon.species}`
                  )}
                  layout="panel"
                  showStats={showStats === (selectedMon.slot ?? selectedSlot)}
                  onToggleStats={() => {
                    const s = selectedMon.slot ?? selectedSlot ?? 1;
                    setShowStats((prev) => (prev === s ? null : s));
                  }}
                  onCycleSlot={cycleSlot}
                  onOpenCalc={(speciesName, level, moves) => {
                    setCalcAttacker(speciesName);
                    setCalcAttackerLevel(level);
                    setCalcAttackerMoves(moves);
                    setCalcOpen(true);
                  }}
                  onKill={handleKill}
                />
              ) : (
                <div className="glass-card p-10 text-center text-sm text-muted-foreground">
                  Seleccioná un Pokémon de la izquierda para ver su ficha táctica.
                </div>
              )}
            </div>
          </div>
        ) : isWeb ? (
          /* ── MODO NAVEGADOR WEB: Tira Horizontal 6 Slots + Ficha Panorámica 3 Columnas ── */
          <div className="space-y-4">
            <div className="grid grid-cols-6 gap-2.5">
              {Array.from({ length: 6 }).map((_, idx) => renderSlotCard(idx, true))}
            </div>
            {selectedMon && (
              <TeamMonDetailCard
                mon={selectedMon}
                slotNumber={selectedMon.slot ?? selectedSlot ?? 1}
                saveFormat={save.format}
                randomizerData={randomizerData}
                nextBattle={nextBattle}
                isDead={isMonDead(
                  selectedMon,
                  speciesIndex.get(selectedMon.species)?.name ?? `#${selectedMon.species}`
                )}
                layout="wide"
                showStats={showStats === (selectedMon.slot ?? selectedSlot)}
                onToggleStats={() => {
                  const s = selectedMon.slot ?? selectedSlot ?? 1;
                  setShowStats((prev) => (prev === s ? null : s));
                }}
                onCycleSlot={cycleSlot}
                onOpenCalc={(speciesName, level, moves) => {
                  setCalcAttacker(speciesName);
                  setCalcAttackerLevel(level);
                  setCalcAttackerMoves(moves);
                  setCalcOpen(true);
                }}
                onKill={handleKill}
              />
            )}
          </div>
        ) : (
          /* ── MODO CELULAR: Grilla Táctil 3x2 + Hoja Modal al Tocar ── */
          <div className="grid grid-cols-2 xs:grid-cols-3 gap-2.5">
            {Array.from({ length: 6 }).map((_, idx) => renderSlotCard(idx, false))}
          </div>
        )}
      </div>

      {/* Modal Táctico exclusivo del Modo Celular */}
      <AnimatePresence>
        {isMobile && selectedMon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSlot(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-3 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md"
            >
              <TeamMonDetailCard
                mon={selectedMon}
                slotNumber={selectedMon.slot ?? selectedSlot ?? 1}
                saveFormat={save?.format}
                randomizerData={randomizerData}
                nextBattle={nextBattle}
                isDead={isMonDead(
                  selectedMon,
                  speciesIndex.get(selectedMon.species)?.name ?? `#${selectedMon.species}`
                )}
                layout="modal"
                showStats={showStats === (selectedMon.slot ?? selectedSlot)}
                onToggleStats={() => {
                  const s = selectedMon.slot ?? selectedSlot ?? 1;
                  setShowStats((prev) => (prev === s ? null : s));
                }}
                onCycleSlot={cycleSlot}
                onOpenCalc={(speciesName, level, moves) => {
                  setCalcAttacker(speciesName);
                  setCalcAttackerLevel(level);
                  setCalcAttackerMoves(moves);
                  setCalcOpen(true);
                }}
                onKill={handleKill}
                onClose={() => setSelectedSlot(null)}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kill Modal Overlay */}
      {killModalOpen && killTarget && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111116] border border-white/[0.12] rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4"
          >
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-1">
                <Skull size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">¿Confirmar Muerte?</h3>
              <p className="text-sm text-muted-foreground">
                Estás por enviar a <strong className="text-white">{killTarget.mon.nickname || killTarget.name}</strong> al cementerio. Esta acción no se puede deshacer.
              </p>
            </div>

            {activeRegionName && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#09090d] border border-white/[0.08]">
                <span className="text-xs text-muted-foreground">📍 Región actual:</span>
                <span className="text-xs font-semibold text-white">{activeRegionName}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Contexto del combate (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej: vs Líder Misty, vs Salvaje..."
                value={battleContext}
                onChange={(e) => setBattleContext(e.target.value)}
                className="w-full bg-[#09090d] border border-white/[0.12] rounded-xl px-3 py-2 text-sm text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary"
                maxLength={60}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1 bg-transparent border-white/[0.12] hover:bg-white/[0.06]"
                onClick={() => setKillModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                className="flex-1 bg-primary hover:bg-primary/90 text-white border-0"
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
