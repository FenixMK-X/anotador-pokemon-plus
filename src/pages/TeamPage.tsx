import { useCallback, useMemo, useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, X, Skull, Users, Loader2, Copy, FileWarning, Sparkles, 
  Calculator, ShieldCheck, ChevronLeft, ChevronRight, LayoutGrid, Eye
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { parseSaveFile, type ParsedSave, type ParsedMon } from '@/lib/saveParser';
import { toShowdownFormat } from '@/lib/showdown/serializer';
import { getEffectiveMonAbility } from '@/lib/pokemonAbilities';
import { FORMS } from '@/data/forms';
import { ITEMS } from '@/data/items';
import { MOVES } from '@/data/moves';
import { NATURES } from '../lib/saveParser/natures';
import { pokedex } from '@/data/pokedex';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { TeamWeaknessMatrixModal } from '@/components/team/TeamWeaknessMatrix';
import { DamageCalculatorModal } from '@/components/tools/DamageCalculatorModal';

const TEAM_STORAGE_KEY = 'megalocker-team-save';
const VIEW_MODE_KEY = 'megalocker-team-view-mode';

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
  const { addFallenPokemon, graveyard, globalState, getRegion, regions, battles: allBattles, loseLife, randomizerData } = useMegalocker();
  const [save, setSave] = useState<ParsedSave | null>(() => loadStoredTeam());
  const [loading, setLoading] = useState(false);
  
  // Modo de visualización: 'split' (Master-Detail / Inspector) o 'grid' (Tarjetas tácticas)
  const [viewMode, setViewMode] = useState<'split' | 'grid'>(() => {
    try {
      return (localStorage.getItem(VIEW_MODE_KEY) as 'split' | 'grid') || 'split';
    } catch {
      return 'split';
    }
  });

  const handleSetViewMode = (mode: 'split' | 'grid') => {
    setViewMode(mode);
    try {
      localStorage.setItem(VIEW_MODE_KEY, mode);
    } catch {}
  };

  // Slot seleccionado por defecto: el primer slot del equipo si existe
  const [selectedSlot, setSelectedSlot] = useState<number | null>(() => {
    const initial = loadStoredTeam();
    return initial?.team?.[0]?.slot ?? 1;
  });

  const [showStats, setShowStats] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (save?.team && save.team.length > 0) {
      setSelectedSlot(prev => prev ?? (save.team[0]?.slot ?? 1));
    }
  }, [save]);

  const [killModalOpen, setKillModalOpen] = useState(false);
  const [killTarget, setKillTarget] = useState<{mon: ParsedMon, name: string} | null>(null);
  const [battleContext, setBattleContext] = useState('');
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcAttacker, setCalcAttacker] = useState<string | undefined>(undefined);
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
      const parsed = parseSaveFile(buffer);
      if (!parsed) {
        toast.error('No se pudo leer el equipo de ese archivo', {
          description: 'Formatos soportados: .sav / .dsv (Gen 3-5) y .main (Gen 6-8) sin encriptar.',
        });
        return;
      }
      setSave(parsed);
      setSelectedSlot(parsed.team?.[0]?.slot ?? 1);
      localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(parsed));
      toast.success(`Equipo cargado (${parsed.formatLabel})`, { icon: '⚔️' });
    } catch {
      toast.error('Error al leer el archivo');
    } finally {
      setLoading(false);
    }
  }, []);

  const clearTeam = () => {
    localStorage.removeItem(TEAM_STORAGE_KEY);
    setSave(null);
    setSelectedSlot(null);
  };

  // Helper para datos de Pokémon
  const getMonData = useCallback((mon: ParsedMon | undefined) => {
    if (!mon) return null;
    const data = mon.species ? speciesIndex.get(mon.species) : undefined;
    const officialName = data?.name ?? `#${mon.species}`;
    const displayName = mon.nickname || officialName;
    const formDetails = (mon.species && mon.form !== undefined && FORMS[mon.species]?.[mon.form]) 
      ? FORMS[mon.species][mon.form] 
      : null;
    const actualTypes = formDetails?.types?.length ? formDetails.types : (data?.types || ['normal']);
    const primaryType = actualTypes[0] || 'normal';
    const glowColor = TYPE_COLORS[primaryType] || 'bg-primary';
    const spriteId = formDetails ? formDetails.id : mon.species;
    const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${spriteId}.png`;
    const ballUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`;
    
    const isDead = graveyard.some(g =>
      g.species === officialName &&
      (g.nickname || '') === (mon.nickname || '') &&
      g.level === mon.level
    );

    const nat = mon.nature ? NATURES.find(n => n.name === mon.nature) : null;
    const effectiveAbility = getEffectiveMonAbility(mon, randomizerData);

    const maxHp = mon.maxHp ?? 100;
    const currentHp = mon.currentHp ?? maxHp;
    const hpPercent = mon.maxHp ? Math.max(0, Math.min(100, (currentHp / maxHp) * 100)) : 100;

    return {
      mon,
      data,
      officialName,
      displayName,
      formDetails,
      actualTypes,
      primaryType,
      glowColor,
      spriteUrl,
      ballUrl,
      isDead,
      nat,
      effectiveAbility,
      maxHp,
      currentHp,
      hpPercent,
    };
  }, [graveyard, randomizerData]);

  // Lista de slots 1 a 6 normalizada
  const teamSlots = useMemo(() => {
    return Array.from({ length: 6 }).map((_, idx) => {
      const slot = idx + 1;
      const mon = (save?.team || []).find((m, i) => m && (m.slot === slot || (m.slot === undefined && (i + 1) === slot)));
      return {
        slot,
        monInfo: getMonData(mon),
      };
    });
  }, [save, getMonData]);

  // Pokémon activo seleccionado
  const activeSlot = selectedSlot ?? teamSlots.find(s => s.monInfo)?.slot ?? 1;
  const activeSlotData = teamSlots.find(s => s.slot === activeSlot)?.monInfo ?? null;

  // Navegación cíclica entre slots
  const navigateSlot = (direction: 'prev' | 'next') => {
    const filledSlots = teamSlots.filter(s => s.monInfo).map(s => s.slot);
    if (filledSlots.length <= 1) return;
    
    const currentIndex = filledSlots.indexOf(activeSlot);
    if (currentIndex === -1) {
      setSelectedSlot(filledSlots[0]);
      return;
    }

    if (direction === 'next') {
      const nextIndex = (currentIndex + 1) % filledSlots.length;
      setSelectedSlot(filledSlots[nextIndex]);
    } else {
      const prevIndex = (currentIndex - 1 + filledSlots.length) % filledSlots.length;
      setSelectedSlot(filledSlots[prevIndex]);
    }
  };

  const copySingleMonShowdown = (mon: ParsedMon, name: string) => {
    const text = toShowdownFormat([mon], randomizerData);
    navigator.clipboard.writeText(text);
    toast.success(`Set de ${name} copiado para Pokémon Showdown`, { icon: '📋' });
  };

  return (
    <Layout maxWidth="max-w-6xl">
      <div className="space-y-6 pb-36 px-2 sm:px-4">
        {/* Encabezado */}
        <header className="space-y-1">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
              <Users className="text-primary" size={24} />
              Equipo
            </h1>

            {/* Selector de Modo Dual (Inspector vs Grid) */}
            {save && (
              <div className="flex items-center gap-1 bg-black/40 border border-white/10 p-1 rounded-xl shadow-md backdrop-blur-md">
                <button
                  onClick={() => handleSetViewMode('split')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'split' 
                      ? 'bg-orange-500 text-white shadow-sm' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                  title="Vista Ficha e Inspector táctico"
                >
                  <Eye size={13} />
                  <span>Ficha</span>
                </button>
                <button
                  onClick={() => handleSetViewMode('grid')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    viewMode === 'grid' 
                      ? 'bg-orange-500 text-white shadow-sm' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                  title="Vista Cuadrícula de 6 tarjetas simultáneas"
                >
                  <LayoutGrid size={13} />
                  <span>Cuadrícula</span>
                </button>
              </div>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Importá tu partida guardada y mirá tu equipo actual sin salir de la app.
          </p>
        </header>

        {/* Carga de partida si no hay guardado */}
        {!save && (
          <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4 border border-white/10 max-w-lg mx-auto">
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
            <Button className="w-full h-12 text-base font-bold shadow-lg" disabled={loading} onClick={() => inputRef.current?.click()}>
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
              {loading ? 'Leyendo partida…' : 'Importar archivo de guardado'}
            </Button>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Soporta <strong>.sav</strong> de GBA (Gen 3), <strong>.sav/.dsv</strong> de NDS (Gen 4-5) y{' '}
              <strong>.main</strong> desencriptado de 3DS/Switch (Gen 6-8). Todo se procesa en tu dispositivo:
              el archivo nunca se sube a ningún lado.
            </p>
          </div>
        )}

        {/* Barra Superior Táctica de Partida */}
        {save && (
          <div className="glass-card rounded-2xl p-3 sm:p-4 border border-white/10 shadow-2xl backdrop-blur-xl bg-[#090d16]/90 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-2.5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shadow-[0_0_12px_rgba(249,115,22,0.25)] shrink-0">
                  <Users size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs sm:text-sm font-black text-white tracking-wide uppercase">
                      Equipo Activo
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-mono font-bold">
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
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={clearTeam} 
                  className="h-8 w-8 rounded-lg bg-white/5 hover:bg-red-500/20 border border-white/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 cursor-pointer"
                  title="Cerrar y limpiar equipo actual"
                >
                  <X size={14} />
                </Button>
              </div>
            </div>

            {/* Acciones Tácticas Principales */}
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
                  setCalcAttacker(activeSlotData?.officialName);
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
                  toast.success('Equipo completo copiado en formato Showdown', { icon: '📋' });
                }} 
                className="h-8.5 px-2.5 sm:px-3 text-xs font-medium rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white cursor-pointer justify-center"
                title="Copiar equipo completo al portapapeles en formato Pokémon Showdown"
              >
                <Copy size={13} className="mr-1.5 opacity-70 shrink-0" /> Showdown
              </Button>
            </div>
          </div>
        )}

        {/* VISTA 1: MODO DIVIDIDO / INSPECTOR TÁCTICO (MASTER-DETAIL) */}
        {save && viewMode === 'split' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* COLUMNA IZQUIERDA: Selector de Miembros del Equipo */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs uppercase tracking-wider font-bold text-white/50">
                  Miembros del Equipo
                </span>
                <span className="text-[11px] font-mono text-white/40">
                  {save.team.length} de 6
                </span>
              </div>

              {/* Selector en Cuadrícula o Lista */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
                {teamSlots.map(({ slot, monInfo }) => {
                  const isSelected = activeSlot === slot;

                  if (!monInfo) {
                    return (
                      <div 
                        key={`empty-slot-${slot}`}
                        className="p-3 rounded-xl border border-dashed border-white/10 bg-white/[0.01] flex items-center justify-center gap-2 text-white/30 text-xs min-h-[68px]"
                      >
                        <span className="text-[10px] font-mono text-white/40">SLOT 0{slot}</span>
                        <span className="text-[11px] font-medium">• Libre</span>
                      </div>
                    );
                  }

                  const { mon, officialName, displayName, actualTypes, isDead, spriteUrl, ballUrl, hpPercent, currentHp, maxHp } = monInfo;

                  return (
                    <button
                      key={`slot-btn-${slot}`}
                      onClick={() => setSelectedSlot(slot)}
                      className={`relative w-full p-2.5 sm:p-3 rounded-2xl border text-left transition-all duration-200 flex items-center gap-3 outline-none group cursor-pointer ${
                        isSelected 
                          ? 'bg-orange-500/15 border-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.25)] ring-1 ring-orange-400/50' 
                          : 'bg-black/40 border-white/10 hover:border-white/20 hover:bg-white/[0.04]'
                      } ${isDead ? 'opacity-55 grayscale' : ''}`}
                    >
                      {/* Avatar del Pokémon con sprite real */}
                      <div className="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center overflow-hidden">
                        <img 
                          src={spriteUrl} 
                          alt={officialName}
                          loading="lazy"
                          className="w-full h-full object-contain filter drop-shadow-md scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = ballUrl;
                          }}
                        />
                        {/* Mini Badge de Pokéball en la esquina inferior */}
                        <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-black/70 rounded-full p-0.5 border border-white/10">
                          <img src={ballUrl} alt="ball" className="w-full h-full object-contain" />
                        </div>
                        {isDead && (
                          <div className="absolute inset-0 bg-red-950/60 flex items-center justify-center">
                            <Skull size={18} className="text-red-400" />
                          </div>
                        )}
                      </div>

                      {/* Información Principal del Slot */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className={`text-[10px] font-mono font-bold ${isSelected ? 'text-orange-400' : 'text-white/50'}`}>
                            SLOT 0{slot}
                          </span>
                          <span className="text-[10px] font-bold text-white/70">
                            Nv. {mon.level}
                          </span>
                        </div>

                        {/* Nombre y Especie */}
                        <div className="truncate">
                          <span className={`text-xs sm:text-sm font-black truncate block ${isSelected ? 'text-orange-400' : 'text-white'}`}>
                            {displayName}
                          </span>
                          {mon.nickname && (
                            <span className="text-[10px] text-white/50 font-semibold block truncate">
                              ({officialName})
                            </span>
                          )}
                        </div>

                        {/* Tipos y Vida */}
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <div className="flex gap-1 shrink-0">
                            {actualTypes.map(t => (
                              <span 
                                key={t} 
                                className={`text-[8px] font-bold uppercase px-1.5 py-0.2 rounded text-white ${TYPE_COLORS[t] || 'bg-gray-500'}`}
                              >
                                {TYPE_LABELS[t] || t}
                              </span>
                            ))}
                          </div>
                          
                          {/* Mini Barra de Vida */}
                          <div className="flex-1 h-1.5 rounded-full bg-black/50 overflow-hidden ml-1">
                            <div 
                              className={`h-full rounded-full ${hpPercent > 50 ? 'bg-emerald-500' : hpPercent > 20 ? 'bg-amber-500' : 'bg-red-500'}`}
                              style={{ width: `${hpPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Indicador de Selección */}
                      {isSelected && (
                        <div className="w-2 h-8 rounded-full bg-orange-500 shrink-0 hidden lg:block" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* COLUMNA DERECHA: Ficha Detallada del Pokémon Activo */}
            <div className="lg:col-span-7">
              {activeSlotData ? (
                <div className="glass-card rounded-[2rem] p-5 sm:p-6 border border-white/15 bg-black/60 shadow-2xl backdrop-blur-xl relative overflow-hidden">
                  {/* Resplandor del tipo */}
                  {!activeSlotData.isDead && (
                    <div className={`absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[100px] opacity-25 pointer-events-none ${activeSlotData.glowColor}`} />
                  )}

                  {/* Barra de Navegación Rápida entre Slots */}
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigateSlot('prev')}
                        className="h-8 px-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white cursor-pointer"
                        title="Pokémon anterior"
                      >
                        <ChevronLeft size={16} />
                      </Button>
                      
                      {/* Píldoras de Slots 1 a 6 */}
                      <div className="flex items-center gap-1 px-1">
                        {teamSlots.filter(s => s.monInfo).map(s => (
                          <button
                            key={`dot-${s.slot}`}
                            onClick={() => setSelectedSlot(s.slot)}
                            className={`w-6 h-6 rounded-md text-[11px] font-mono font-bold transition-all cursor-pointer flex items-center justify-center ${
                              activeSlot === s.slot 
                                ? 'bg-orange-500 text-white shadow-md' 
                                : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white'
                            }`}
                            title={`Ir a Slot 0${s.slot}`}
                          >
                            {s.slot}
                          </button>
                        ))}
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigateSlot('next')}
                        className="h-8 px-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white/70 hover:text-white cursor-pointer"
                        title="Pokémon siguiente"
                      >
                        <ChevronRight size={16} />
                      </Button>
                    </div>

                    {/* Acciones Rápidas del Pokémon */}
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copySingleMonShowdown(activeSlotData.mon, activeSlotData.displayName)}
                        className="h-8 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-white/80 hover:text-white cursor-pointer"
                        title="Copiar set Showdown de este Pokémon"
                      >
                        <Copy size={13} className="mr-1" /> Set
                      </Button>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setCalcAttacker(activeSlotData.officialName);
                          setCalcOpen(true);
                        }}
                        className="h-8 px-2.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-xs text-amber-300 cursor-pointer"
                        title="Abrir Calculadora de Daño con este Pokémon atacante"
                      >
                        <Calculator size={13} className="mr-1" /> Calc
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleKill(activeSlotData.mon, activeSlotData.officialName)}
                        className="h-8 w-8 rounded-lg text-muted-foreground hover:text-red-500 hover:bg-red-500/20 border border-white/5 cursor-pointer"
                        title="Reportar como caído en el Cementerio"
                      >
                        <Skull size={15} />
                      </Button>
                    </div>
                  </div>

                  {/* Cuerpo Principal de la Ficha */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 relative z-10">
                    {/* Lado Izquierdo: Sprite Grande, Habilidad y Objeto */}
                    <div className="sm:col-span-5 flex flex-col items-center justify-between text-center space-y-3">
                      <div className="relative w-36 h-36 aspect-square flex items-center justify-center">
                        <img
                          src={activeSlotData.spriteUrl}
                          alt={activeSlotData.officialName}
                          loading="lazy"
                          className="w-full h-full object-contain filter drop-shadow-2xl scale-125"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = activeSlotData.ballUrl;
                          }}
                        />
                        {activeSlotData.isDead && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <Skull size={56} className="text-red-500/70" />
                          </div>
                        )}
                      </div>

                      {/* Habilidad y Objeto */}
                      <div className="w-full space-y-2 bg-black/30 p-2.5 rounded-xl border border-white/5">
                        <div>
                          <div className="flex items-center justify-center gap-1 mb-0.5">
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground/80">Habilidad</span>
                            {activeSlotData.effectiveAbility.isRandomized && (
                              <span className="text-[9px] font-bold text-amber-400 bg-amber-500/15 border border-amber-500/30 px-1 rounded leading-tight">
                                Log
                              </span>
                            )}
                          </div>
                          <p className={`text-xs font-bold capitalize ${activeSlotData.effectiveAbility.isRandomized ? 'text-amber-300' : 'text-white'}`}>
                            {activeSlotData.effectiveAbility.name}
                          </p>
                        </div>

                        <div className="border-t border-white/5 pt-1.5">
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground/80 block mb-0.5">Objeto</span>
                          {activeSlotData.mon.heldItemId !== undefined ? (
                            <div className="flex items-center justify-center gap-1.5 bg-black/40 rounded-lg px-2 py-0.5 mx-auto w-fit border border-white/5">
                              {activeSlotData.mon.heldItemId === 0 ? (
                                <span className="text-[10px] text-white/50">Sin objeto</span>
                              ) : (
                                <>
                                  {ITEMS[activeSlotData.mon.heldItemId]?.sprite && (
                                    <img 
                                      src={ITEMS[activeSlotData.mon.heldItemId].sprite} 
                                      className="w-4 h-4 object-contain"
                                      alt="item" 
                                    />
                                  )}
                                  <span className="text-[10px] font-medium text-white/90 truncate max-w-[110px]" title={ITEMS[activeSlotData.mon.heldItemId]?.name}>
                                    {ITEMS[activeSlotData.mon.heldItemId]?.name || `Objeto #${activeSlotData.mon.heldItemId}`}
                                  </span>
                                </>
                              )}
                            </div>
                          ) : (
                            <span className="text-[9px] text-white/40 italic">Reimportar partida</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Lado Derecho: Detalles, Naturaleza, PS y Movimientos */}
                    <div className="sm:col-span-7 flex flex-col justify-between space-y-3">
                      <div>
                        {/* Nombre, Nivel y Especie */}
                        <div className="flex items-start justify-between gap-1 mb-1">
                          <div>
                            <h2 className="text-xl font-black tracking-tight uppercase text-white drop-shadow-sm">
                              {activeSlotData.displayName}
                            </h2>
                            {activeSlotData.mon.nickname && (
                              <div className="text-[11px] font-bold text-white/60 uppercase tracking-wider">
                                ({activeSlotData.officialName})
                              </div>
                            )}
                            {activeSlotData.formDetails && (
                              <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/10 text-white border border-white/20 inline-block mt-1">
                                {activeSlotData.formDetails.suffix.replace(/-/g, ' ')}
                              </span>
                            )}
                          </div>
                          <div className="text-right">
                            <span className="text-sm font-black text-orange-400">
                              Nv. {activeSlotData.mon.level}
                            </span>
                            <div className="flex items-center justify-end gap-1 mt-0.5">
                              {activeSlotData.mon.shiny && <Sparkles size={12} className="text-yellow-400" />}
                              {activeSlotData.mon.gender === 'M' && <span className="text-blue-400 font-bold text-xs">♂</span>}
                              {activeSlotData.mon.gender === 'F' && <span className="text-pink-400 font-bold text-xs">♀</span>}
                            </div>
                          </div>
                        </div>

                        {/* Tipos y Naturaleza */}
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                          <div className="flex gap-1">
                            {activeSlotData.actualTypes.map(t => (
                              <span 
                                key={t} 
                                className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md text-white shadow-sm ${TYPE_COLORS[t] || 'bg-gray-500'}`}
                              >
                                {TYPE_LABELS[t] || t}
                              </span>
                            ))}
                          </div>

                          {activeSlotData.mon.nature && (
                            <span className="text-[10px] uppercase font-medium px-2 py-0.5 rounded bg-white/5 border border-white/10 inline-flex items-center gap-1 text-white/80">
                              {activeSlotData.mon.nature}
                              {(() => {
                                const n = activeSlotData.nat;
                                if (!n || (!n.increasedStat && !n.decreasedStat)) return <span className="text-white/40 ml-1">(Neutra)</span>;
                                return (
                                  <span className="flex gap-1 ml-1 text-[9px] font-bold">
                                    {n.increasedStat && <span className="text-emerald-400">+{n.increasedStat.toUpperCase()}</span>}
                                    {n.decreasedStat && <span className="text-red-400">-{n.decreasedStat.toUpperCase()}</span>}
                                  </span>
                                );
                              })()}
                            </span>
                          )}
                        </div>

                        {/* Barra de Salud (HP) */}
                        <div className="mt-3 bg-black/30 p-2.5 rounded-xl border border-white/5">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-[10px] uppercase font-bold text-white/60">Puntos de Salud (PS)</span>
                            <span className="font-mono font-bold text-white">
                              {activeSlotData.currentHp} <span className="text-white/40">/ {activeSlotData.maxHp}</span>
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-black/60 overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-500 ${
                                activeSlotData.hpPercent > 50 ? 'bg-emerald-500' : activeSlotData.hpPercent > 20 ? 'bg-amber-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${activeSlotData.hpPercent}%` }}
                            />
                          </div>
                        </div>

                        {/* Movimientos */}
                        <div className="mt-3 space-y-1">
                          <span className="text-[10px] uppercase font-bold text-white/50 tracking-wider block mb-1">
                            Movimientos
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {activeSlotData.mon.moves && activeSlotData.mon.moves.filter(m => m > 0).map((moveId, idx) => {
                              const move = MOVES[moveId];
                              if (!move) return null;
                              return (
                                <div key={idx} className="flex items-center justify-between bg-black/40 rounded-lg px-2.5 py-1.5 border border-white/5">
                                  <span className="text-[11px] font-bold text-white uppercase tracking-wide truncate max-w-[110px]" title={move.name}>
                                    {move.name}
                                  </span>
                                  <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded text-white shadow-sm ${TYPE_COLORS[move.type] || 'bg-gray-500'}`}>
                                    {TYPE_LABELS[move.type] || move.type}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Botón Ver IVs/EVs */}
                      {(activeSlotData.mon.ivs || activeSlotData.mon.evs) && (
                        <div className="pt-2 border-t border-white/10 flex justify-center">
                          <button
                            onClick={() => setShowStats(prev => prev === activeSlotData.mon.slot ? null : (activeSlotData.mon.slot ?? 1))}
                            className="text-[10px] uppercase tracking-wider font-bold text-white/60 hover:text-white transition-colors cursor-pointer px-3 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
                          >
                            {showStats === (activeSlotData.mon.slot ?? 1) ? 'Ocultar IVs/EVs' : 'Ver IVs/EVs Detallados'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Tabla de IVs/EVs Desplegable */}
                  {showStats === (activeSlotData.mon.slot ?? 1) && (activeSlotData.mon.ivs || activeSlotData.mon.evs) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-4 bg-black/40 rounded-xl p-3 border border-white/10 overflow-x-auto"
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
                            const base = (activeSlotData.mon.species ? speciesIndex.get(activeSlotData.mon.species)?.stats?.[stat] : 0) ?? 0;
                            const iv = activeSlotData.mon.ivs?.[stat] ?? 0;
                            const ev = activeSlotData.mon.evs?.[stat] ?? 0;
                            const level = activeSlotData.mon.level || 100;
                            
                            let total = activeSlotData.mon.stats?.[stat];
                            if (!total) {
                              total = 0;
                              if (base > 0) {
                                if (stat === 'hp') {
                                  total = base === 1 ? 1 : Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + level + 10;
                                } else {
                                  let natMod = 1.0;
                                  if (activeSlotData.nat) {
                                    if (activeSlotData.nat.increasedStat === stat) natMod = 1.1;
                                    if (activeSlotData.nat.decreasedStat === stat) natMod = 0.9;
                                  }
                                  total = Math.floor((Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + 5) * natMod);
                                }
                              }
                            }

                            return (
                              <tr key={stat} className="border-b border-white/5 last:border-0">
                                <td className="py-1 text-white/60 uppercase">{stat}</td>
                                <td className="py-1 text-center text-white/50">{base || '-'}</td>
                                <td className={`py-1 text-center ${iv === 31 ? 'text-green-400 font-bold' : iv === 0 ? 'text-red-400 font-bold' : 'text-white/80'}`}>{activeSlotData.mon.ivs?.[stat] ?? '-'}</td>
                                <td className={`py-1 text-center ${ev === 252 ? 'text-yellow-400 font-bold' : 'text-white/80'}`}>{activeSlotData.mon.evs?.[stat] ?? '-'}</td>
                                <td className="py-1 text-center text-white/90 font-bold">{total || '-'}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </motion.div>
                  )}
                </div>
              ) : (
                <div className="glass-card rounded-[2rem] p-12 text-center border border-white/10 text-white/40 space-y-2">
                  <Users size={36} className="mx-auto opacity-30" />
                  <p className="text-sm font-medium">Seleccioná un Pokémon del equipo a la izquierda para inspeccionarlo.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VISTA 2: MODO CUADRÍCULA TÁCTICA (6 TARJETAS SIMULTÁNEAS) */}
        {save && viewMode === 'grid' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamSlots.map(({ slot, monInfo }) => {
              if (!monInfo) {
                return (
                  <div 
                    key={`grid-empty-${slot}`}
                    className="p-6 rounded-2xl border border-dashed border-white/10 bg-white/[0.01] flex flex-col items-center justify-center gap-2 text-white/30 aspect-[4/5]"
                  >
                    <span className="text-xs font-mono text-white/40">SLOT 0{slot}</span>
                    <div className="w-10 h-10 rounded-full border border-dashed border-white/15 flex items-center justify-center text-sm">
                      +
                    </div>
                    <span className="text-xs font-medium">Slot Libre</span>
                  </div>
                );
              }

              const { mon, officialName, displayName, actualTypes, isDead, spriteUrl, ballUrl, hpPercent, currentHp, maxHp, effectiveAbility } = monInfo;

              return (
                <div
                  key={`grid-card-${slot}`}
                  className={`glass-card rounded-2xl p-4 border transition-all duration-300 relative flex flex-col justify-between space-y-3 ${
                    isDead ? 'opacity-55 grayscale border-red-500/20 bg-black/60' : 'border-white/10 bg-black/40 hover:border-white/25 hover:bg-black/60'
                  }`}
                >
                  {/* Cabecera de la Tarjeta */}
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-mono font-bold text-white/50">SLOT 0{slot}</span>
                      <span className="text-xs font-black text-orange-400">Nv. {mon.level}</span>
                      {mon.gender === 'M' && <span className="text-blue-400 font-bold text-xs">♂</span>}
                      {mon.gender === 'F' && <span className="text-pink-400 font-bold text-xs">♀</span>}
                    </div>

                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copySingleMonShowdown(mon, displayName)}
                        className="h-6 w-6 rounded-md hover:bg-white/10 text-white/50 hover:text-white"
                        title="Copiar set Showdown"
                      >
                        <Copy size={11} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleKill(mon, officialName)}
                        className="h-6 w-6 rounded-md hover:bg-red-500/20 text-muted-foreground hover:text-red-400"
                        title="Reportar como caído"
                      >
                        <Skull size={11} />
                      </Button>
                    </div>
                  </div>

                  {/* Centro: Sprite y Nombre */}
                  <div className="flex items-center gap-3">
                    <div className="relative w-16 h-16 shrink-0 bg-black/40 rounded-xl border border-white/10 flex items-center justify-center p-1">
                      <img 
                        src={spriteUrl} 
                        alt={officialName}
                        loading="lazy"
                        className="w-full h-full object-contain filter drop-shadow-md scale-110"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = ballUrl;
                        }}
                      />
                      <img 
                        src={ballUrl} 
                        alt="ball" 
                        className="absolute bottom-1 right-1 w-3.5 h-3.5 object-contain opacity-70"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-black text-white uppercase truncate" title={displayName}>
                        {displayName}
                      </h3>
                      {mon.nickname && (
                        <span className="text-[10px] text-white/50 font-semibold block truncate">
                          ({officialName})
                        </span>
                      )}
                      <div className="flex gap-1 mt-1 flex-wrap">
                        {actualTypes.map(t => (
                          <span 
                            key={t} 
                            className={`text-[8px] font-bold uppercase px-1.5 py-0.2 rounded text-white ${TYPE_COLORS[t] || 'bg-gray-500'}`}
                          >
                            {TYPE_LABELS[t] || t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Barra de Salud */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-mono text-white/60">
                      <span>HP:</span>
                      <span className="font-bold text-white/90">{currentHp} / {maxHp}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${hpPercent > 50 ? 'bg-emerald-500' : hpPercent > 20 ? 'bg-amber-500' : 'bg-red-500'}`}
                        style={{ width: `${hpPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Habilidad y Objeto */}
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] bg-black/30 p-2 rounded-xl border border-white/5">
                    <div className="truncate">
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block">Habilidad</span>
                      <span className="font-semibold text-white/90 truncate block" title={effectiveAbility.name}>
                        {effectiveAbility.name}
                      </span>
                    </div>
                    <div className="truncate">
                      <span className="text-[9px] uppercase tracking-wider text-white/40 block">Objeto</span>
                      <span className="font-semibold text-white/90 truncate block" title={mon.heldItemId ? ITEMS[mon.heldItemId]?.name : 'Sin objeto'}>
                        {mon.heldItemId ? (ITEMS[mon.heldItemId]?.name || `#${mon.heldItemId}`) : 'Sin objeto'}
                      </span>
                    </div>
                  </div>

                  {/* 4 Movimientos en 2x2 */}
                  <div className="grid grid-cols-2 gap-1 pt-1">
                    {mon.moves && mon.moves.filter(m => m > 0).slice(0, 4).map((moveId, idx) => {
                      const move = MOVES[moveId];
                      if (!move) return null;
                      return (
                        <div key={idx} className="flex items-center justify-between bg-black/40 rounded px-1.5 py-1 border border-white/5 text-[9px]">
                          <span className="font-bold text-white/90 uppercase truncate max-w-[70px]" title={move.name}>
                            {move.name}
                          </span>
                          <span className={`text-[7px] font-bold uppercase px-1 py-0.2 rounded text-white ${TYPE_COLORS[move.type] || 'bg-gray-500'}`}>
                            {TYPE_LABELS[move.type]?.slice(0, 3) || move.type.slice(0, 3)}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Botón para ver ficha completa */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedSlot(slot);
                      handleSetViewMode('split');
                    }}
                    className="w-full h-7 text-[10px] font-bold rounded-lg bg-white/5 hover:bg-orange-500/20 hover:text-orange-300 border border-white/5 cursor-pointer"
                  >
                    Inspeccionar a fondo
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Kill Modal Overlay */}
      {killModalOpen && killTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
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

      <DamageCalculatorModal
        isOpen={calcOpen}
        onClose={() => setCalcOpen(false)}
        initialAttackerSpecies={calcAttacker}
      />

      {save && save.team && (
        <TeamWeaknessMatrixModal
          isOpen={matrixOpen}
          onClose={() => setMatrixOpen(false)}
          team={save.team}
        />
      )}
    </Layout>
  );
}
