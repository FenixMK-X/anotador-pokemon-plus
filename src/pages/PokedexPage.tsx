import { useState, useMemo, useDeferredValue, memo, useCallback, useEffect, useRef } from 'react';
import { Layout } from '@/components/Layout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Search, Sparkles, Filter, ChevronDown, ChevronUp, Upload, Dice5, Trash2, GitFork, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { parseRandomizerLog } from '@/lib/randomizerParser';
import { pokemonEvolutions } from '@/data/pokemonEvolutions';
import type { PokemonFullData } from '@/data/pokedex.types';
import type { RandomizerPokemonOverride } from '@/types/randomizer';

const genColors: Record<number, string> = {
  1: 'from-red-500/20 to-red-600/10 border-red-500/30',
  2: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30',
  3: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30',
  4: 'from-blue-500/20 to-blue-600/10 border-blue-500/30',
  5: 'from-gray-500/20 to-gray-600/10 border-gray-500/30',
  6: 'from-pink-500/20 to-pink-600/10 border-pink-500/30',
  7: 'from-orange-500/20 to-orange-600/10 border-orange-500/30',
  8: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
  9: 'from-rose-500/20 to-violet-600/10 border-rose-500/30',
};

const genBadgeColors: Record<number, string> = {
  1: 'bg-red-500/20 text-red-400 border-red-500/30',
  2: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  3: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  4: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  5: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  6: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  7: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  8: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  9: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
};

const typeColors: Record<string, string> = {
  normal: 'bg-stone-400 text-white',
  fire: 'bg-red-500 text-white',
  water: 'bg-blue-500 text-white',
  electric: 'bg-yellow-400 text-yellow-950',
  grass: 'bg-green-500 text-white',
  ice: 'bg-cyan-300 text-cyan-950',
  fighting: 'bg-orange-700 text-white',
  poison: 'bg-purple-500 text-white',
  ground: 'bg-amber-600 text-white',
  flying: 'bg-indigo-300 text-indigo-950',
  psychic: 'bg-pink-500 text-white',
  bug: 'bg-lime-500 text-lime-950',
  rock: 'bg-stone-600 text-white',
  ghost: 'bg-violet-700 text-white',
  dragon: 'bg-indigo-600 text-white',
  dark: 'bg-slate-800 text-white',
  steel: 'bg-slate-400 text-slate-950',
  fairy: 'bg-pink-300 text-pink-950'
};

const typeLabels: Record<string, string> = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  electric: 'Eléctrico',
  grass: 'Planta',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada'
};

const PokemonCard = memo(function PokemonCard({ 
  pokemon,
  overrides,
  defaultEvolutions
}: { 
  pokemon: PokemonFullData;
  overrides?: RandomizerPokemonOverride;
  defaultEvolutions?: Array<{ evolvesTo: string; method: string }>;
}) {
  const [expanded, setExpanded] = useState(false);

  const effectiveTypes = overrides?.types?.length ? overrides.types : pokemon.types;
  const effectiveAbilities = overrides?.abilities?.length ? overrides.abilities : pokemon.abilities;
  const effectiveEvolutions = overrides?.evolutions?.length ? overrides.evolutions : (defaultEvolutions || []);

  return (
    <div
      className={cn(
        "relative overflow-hidden glass-card-elevated p-4 group transition-colors duration-300 bg-gradient-to-br border",
        genColors[pokemon.generation]
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      <button 
        className="w-full text-left flex items-center gap-4 relative z-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-background/50 backdrop-blur-sm border border-border/50 flex flex-col items-center justify-center">
          <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Nº</span>
          <span className="text-sm font-black font-mono text-foreground leading-none">
            {pokemon.id.toString().padStart(3, '0')}
          </span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-lg text-foreground truncate">{pokemon.name}</span>
            <Badge variant="outline" className={cn("text-[10px] font-bold flex-shrink-0", genBadgeColors[pokemon.generation])}>
              G{pokemon.generation}
            </Badge>
          </div>
          
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {effectiveTypes.map(t => (
              <span key={t} className={cn("px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider", typeColors[t] || "bg-stone-500 text-white")}>
                {typeLabels[t] || t}
              </span>
            ))}
          </div>

          {effectiveEvolutions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
              {effectiveEvolutions.map((evo, idx) => (
                <span
                  key={`${evo.evolvesTo}-${idx}`}
                  className={cn(
                    "inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold border",
                    overrides?.evolutions?.length
                      ? "bg-amber-500/15 border-amber-500/35 text-amber-300"
                      : "bg-primary/10 border-primary/25 text-primary"
                  )}
                >
                  <GitFork className="h-2.5 w-2.5 shrink-0" />
                  <span>→ {evo.evolvesTo}</span>
                  <span className="opacity-80">({evo.method})</span>
                </span>
              ))}
            </div>
          )}
        </div>
        
        <div className="flex-shrink-0">
          {expanded ? <ChevronUp className="text-muted-foreground" size={20} /> : <ChevronDown className="text-muted-foreground" size={20} />}
        </div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative z-10"
          >
            <div className="pt-4 mt-4 border-t border-white/10 space-y-3.5">
              {/* Evolución con niveles */}
              {effectiveEvolutions.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <GitFork className="h-3.5 w-3.5 text-primary" />
                    Evolución
                    {overrides?.evolutions?.length ? (
                      <span className="text-[10px] text-amber-400 font-semibold">(Modificada por Log)</span>
                    ) : null}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {effectiveEvolutions.map((evo, i) => (
                      <div 
                        key={i} 
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs shadow-sm"
                      >
                        <span className="font-bold text-foreground">{evo.evolvesTo}</span>
                        <span className="text-[11px] font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-md">
                          {evo.method}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Habilidades */}
              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  Habilidades
                  {overrides?.abilities?.length ? (
                    <span className="text-[10px] text-amber-400 font-semibold">(Randomizadas por Log)</span>
                  ) : null}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {effectiveAbilities.map((a, i) => (
                    <span 
                      key={i} 
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-xs font-medium border",
                        a.isHidden 
                          ? "bg-purple-500/10 border-purple-500/30 text-purple-300" 
                          : overrides?.abilities?.length
                            ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                            : "bg-white/5 border-white/10 text-gray-200"
                      )}
                    >
                      {a.name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                      {a.isHidden && <span className="ml-1 opacity-70 text-[10px]">(Oculta)</span>}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export function PokedexContent({ showHero = true }: { showHero?: boolean }) {
  const [pokedex, setPokedex] = useState<PokemonFullData[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);

  useEffect(() => {
    import('@/data/pokedex').then(mod => {
      setPokedex(mod.pokedex);
      setIsDataLoading(false);
    });
  }, []);

  const searchIndex = useMemo(() => 
    pokedex.map(p => `${p.name.toLowerCase()}|${p.id}|${p.abilities.map(a => a.name.toLowerCase()).join('|')}`),
    [pokedex]
  );

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGen, setSelectedGen] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(50);

  const { randomizerData, loadRandomizerLog, clearRandomizerLog, toggleRandomizerActive } = useMegalocker();
  const [showStarters, setShowStarters] = useState(false);
  const logFileInputRef = useRef<HTMLInputElement>(null);

  const defaultEvolutionsMap = useMemo(() => {
    const map = new Map<number, Array<{ evolvesTo: string; method: string }>>();
    for (const evo of pokemonEvolutions) {
      if (evo.evolvesTo) {
        const list = map.get(evo.id) || [];
        list.push({ evolvesTo: evo.evolvesTo, method: evo.method || 'Evolución' });
        map.set(evo.id, list);
      }
    }
    return map;
  }, []);

  const handleLogImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        try {
          const parsed = parseRandomizerLog(content);
          await loadRandomizerLog(parsed);
          const trainerCount = Object.keys(parsed.trainersById || {}).length;
          if (parsed.hasWildRandomized && parsed.wildEncounters.length > 0) {
            toast.success(`Log Universal cargado: ${parsed.wildEncounters.length} salvajes y ${trainerCount} rivales detectados`, { icon: '🎲' });
          } else {
            toast.success(`Log FVX cargado: ${trainerCount} entrenadores y stats tácticos activados`, { icon: '🎲' });
          }
        } catch (err: unknown) {
          const e = err as { message?: string };
          toast.error(e.message || 'Error al procesar el archivo de log');
        }
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const randomizerIds = useMemo(() => {
    if (randomizerData?.active && randomizerData.hasWildRandomized && Array.isArray(randomizerData.wildEncounters) && randomizerData.wildEncounters.length > 0) {
      return new Set(randomizerData.wildEncounters);
    }
    return null;
  }, [randomizerData]);

  const deferredSearch = useDeferredValue(searchTerm);

  const filteredPokemon = useMemo(() => {
    if (isDataLoading) return [];
    const search = deferredSearch.trim().toLowerCase();
    const result: PokemonFullData[] = [];
    for (let i = 0; i < pokedex.length; i++) {
      const p = pokedex[i];
      if (randomizerIds !== null && !randomizerIds.has(p.id)) continue;
      if (selectedGen !== null && p.generation !== selectedGen) continue;
      if (selectedType !== null && !p.types.includes(selectedType)) continue;
      if (search && !searchIndex[i].includes(search)) continue;
      result.push(p);
    }
    return result;
  }, [deferredSearch, selectedGen, selectedType, pokedex, searchIndex, isDataLoading, randomizerIds]);

  const groupedPokemon = useMemo(() => {
    const groups: Record<number, PokemonFullData[]> = {};
    filteredPokemon.forEach(p => {
      if (!groups[p.generation]) groups[p.generation] = [];
      groups[p.generation].push(p);
    });
    return groups;
  }, [filteredPokemon]);

  const [openGens, setOpenGens] = useState<Record<number, boolean>>({});

  useEffect(() => {
    if (searchTerm || selectedType !== null || selectedGen !== null) {
      const newOpen: Record<number, boolean> = {};
      Object.keys(groupedPokemon).forEach(g => newOpen[Number(g)] = true);
      setOpenGens(newOpen);
    }
  }, [searchTerm, selectedType, selectedGen, groupedPokemon]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setVisibleCount(50);
  }, []);

  if (isDataLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
        <p className="text-muted-foreground font-medium">Cargando Pokédex...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {showHero && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-[2rem] mx-4 mt-4 mb-4 glass-panel border border-primary/20 shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/5" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.2),transparent_60%)]" />
          <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-primary/20 blur-[60px]" />
          <div className="relative px-6 py-8">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-2xl gradient-gold flex items-center justify-center shadow-lg">
                <Sparkles className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-black text-foreground tracking-tight">Pokédex Nacional</h1>
                <p className="text-sm font-medium text-muted-foreground mt-1">Generaciones 1-9 • {pokedex.length} Pokémon</p>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <Badge className="bg-primary/20 text-primary border border-primary/30 text-xs px-3 py-1 font-semibold backdrop-blur-md">
                {filteredPokemon.length} Resultados
              </Badge>
              {randomizerData?.active && randomizerData.wildEncounters?.length > 0 && (
                <Badge variant="outline" className="text-xs text-amber-400 border-amber-500/30 bg-amber-500/10 font-semibold">
                  <Dice5 className="h-3 w-3 mr-1" />
                  Randomizer ({randomizerData.wildEncounters.length})
                </Badge>
              )}
              <Badge variant="outline" className="text-xs text-muted-foreground border-white/10 bg-white/5">v4.0</Badge>
            </div>
          </div>
        </motion.div>
      )}

      <div className="sticky top-[3.5rem] z-40 px-4 py-3 bg-background/90 backdrop-blur-xl border-b border-white/10 mb-2 shadow-sm">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors pointer-events-none" />
          <Input
            placeholder="Buscar por nombre, ID o habilidad..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="pl-12 pr-12 h-14 bg-white/5 border border-white/10 rounded-2xl focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium backdrop-blur-md shadow-inner text-base"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setVisibleCount(50);
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors active:scale-90"
              aria-label="Limpiar búsqueda"
              title="Limpiar búsqueda"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 mb-4 space-y-3">
        {/* Iniciales del Log (colapsable: achicado por defecto, el usuario decide cuándo verlo) */}
        {randomizerData?.active && randomizerData.starters && randomizerData.starters.length > 0 && (
          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] backdrop-blur-md overflow-hidden">
            <button
              type="button"
              onClick={() => setShowStarters((prev) => !prev)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer hover:bg-amber-500/10 transition-colors"
              aria-expanded={showStarters}
            >
              <span className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                Iniciales del Log ({randomizerData.starters.length})
              </span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-amber-200/80">
                {showStarters ? 'Ocultar' : 'Mostrar'}
                {showStarters ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </span>
            </button>

            <AnimatePresence>
              {showStarters && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden border-t border-amber-500/15"
                >
                  <div className="p-3 grid grid-cols-3 gap-2">
                    {randomizerData.starters.map((st) => (
                      <div
                        key={`${st.slot}-${st.species}`}
                        className="rounded-xl bg-black/40 border border-white/10 p-2 text-center"
                      >
                        {st.speciesId && (
                          <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${st.speciesId}.png`}
                            alt={st.species}
                            className="w-12 h-12 mx-auto object-contain"
                          />
                        )}
                        <p className="text-xs font-bold text-foreground truncate">{st.species}</p>
                        {st.item && (
                          <p className="text-[9px] text-muted-foreground truncate" title={st.item}>
                            {st.item}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Filter className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Filtros</span>
            </div>

            {randomizerData && (
              <div className="flex items-center gap-1.5">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => toggleRandomizerActive(!randomizerData.active)}
                  className={cn(
                    "h-7 text-xs border transition-colors px-2.5 font-semibold",
                    randomizerData.active 
                      ? "border-amber-500/40 text-amber-400 bg-amber-500/10 hover:bg-amber-500/20" 
                      : "border-white/10 text-muted-foreground bg-white/5 hover:bg-white/10 line-through opacity-70"
                  )}
                  title={randomizerData.active ? "Pausar filtro de log" : "Activar filtro de log"}
                >
                  <Dice5 className="h-3 w-3 mr-1.5" />
                  {randomizerData.active 
                    ? (randomizerData.hasWildRandomized && randomizerData.wildEncounters.length > 0 
                        ? `Log (${randomizerData.wildEncounters.length})` 
                        : `Log Activo (${Object.keys(randomizerData.trainersById || {}).length} Rivales)`)
                    : 'Log Pausado'}
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    await clearRandomizerLog();
                    toast.success('Log del Randomizer eliminado correctamente', { icon: '🗑️' });
                  }}
                  className="h-7 w-7 p-0 text-xs border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-400"
                  title="Eliminar log y restaurar Pokédex completa"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            {/* Generaciones */}
            <div className="flex flex-nowrap overflow-x-auto items-center gap-2 pb-2 hide-scrollbar snap-x">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex-shrink-0 mr-2">Gen</span>
              <button
                onClick={() => { setSelectedGen(null); setVisibleCount(50); }}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all",
                  selectedGen === null
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10"
                )}
              >
                Todas
              </button>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((gen) => (
                <button
                  key={gen}
                  onClick={() => { setSelectedGen(gen); setVisibleCount(50); }}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all",
                    selectedGen === gen
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                      : "bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10"
                  )}
                >
                  Gen {gen}
                </button>
              ))}
            </div>

            {/* Tipos */}
            <div className="flex flex-nowrap overflow-x-auto items-center gap-2 pb-2 hide-scrollbar snap-x">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex-shrink-0 mr-2">Tipo</span>
              <button
                onClick={() => { setSelectedType(null); setVisibleCount(50); }}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all",
                  selectedType === null
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10"
                )}
              >
                Todos
              </button>
              {Object.keys(typeLabels).map((type) => (
                <button
                  key={type}
                  onClick={() => { setSelectedType(type); setVisibleCount(50); }}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all border border-transparent",
                    selectedType === type
                      ? typeColors[type] + " shadow-md ring-1 ring-white/20"
                      : "bg-white/5 text-muted-foreground border-white/10 hover:bg-white/10"
                  )}
                >
                  {typeLabels[type]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="px-4">
        {filteredPokemon.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground font-medium">No se encontraron Pokémon</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Intenta con otros filtros</p>
          </div>
        ) : (
          <div className="space-y-4 pb-8">
            {Object.keys(groupedPokemon)
              .map(Number)
              .sort((a, b) => a - b)
              .map(gen => {
                const pokemons = groupedPokemon[gen];
                const isOpen = openGens[gen];
                return (
                  <div key={gen} className="space-y-2">
                    <button 
                      onClick={() => setOpenGens(prev => ({ ...prev, [gen]: !prev[gen] }))}
                      className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-sm"
                    >
                      <div className="flex items-center gap-3">
                         <span className={cn("px-2.5 py-1 rounded-md text-xs font-bold shadow-sm", genBadgeColors[gen])}>
                           G{gen}
                         </span>
                         <span className="font-bold text-sm tracking-wide">Generación {gen}</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <span className="text-xs text-muted-foreground font-medium bg-black/20 px-2 py-1 rounded-full">{pokemons.length} Pokémon</span>
                         {isOpen ? <ChevronUp size={18} className="text-primary" /> : <ChevronDown size={18} className="text-muted-foreground" />}
                      </div>
                    </button>
                    
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3 pt-2 pb-2">
                            {pokemons.slice(0, visibleCount).map(pokemon => (
                              // cv-auto: el browser saltea layout/paint de las
                              // cards fuera de pantalla (listas largas en mobile).
                              <div key={pokemon.id} className="cv-auto">
                                <PokemonCard 
                                  pokemon={pokemon}
                                  overrides={randomizerData?.active ? randomizerData.overrides?.[pokemon.id] : undefined}
                                  defaultEvolutions={defaultEvolutionsMap.get(pokemon.id)}
                                />
                              </div>
                            ))}
                            
                            {pokemons.length > visibleCount && (
                              <button
                                onClick={() => setVisibleCount(prev => prev + 50)}
                                className="w-full py-4 rounded-xl border border-dashed border-white/20 bg-white/[0.02] text-sm font-bold text-primary hover:bg-white/5 transition-all"
                              >
                                Cargar más de Gen {gen}... ({pokemons.length - visibleCount} restantes)
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function PokedexPage() {
  return (
    <Layout>
      <PokedexContent />
    </Layout>
  );
}
