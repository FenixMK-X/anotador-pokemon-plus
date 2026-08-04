import { useState, useMemo, useDeferredValue, memo, useCallback, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Sparkles, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { PokemonFullData } from '@/data/pokedex.types';

const genColors: Record<number, string> = {
  1: 'from-red-500/20 to-red-600/10 border-red-500/30',
  2: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30',
  3: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30',
  4: 'from-blue-500/20 to-blue-600/10 border-blue-500/30',
  5: 'from-gray-500/20 to-gray-600/10 border-gray-500/30',
  6: 'from-pink-500/20 to-pink-600/10 border-pink-500/30',
  7: 'from-orange-500/20 to-orange-600/10 border-orange-500/30',
  8: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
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

const PokemonCard = memo(function PokemonCard({ pokemon }: { pokemon: PokemonFullData }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      onClick={() => setExpanded(!expanded)}
      className={cn(
        "relative overflow-hidden glass-card-elevated rounded-2xl p-2.5 flex flex-col items-center justify-center transition-all duration-300 border bg-gradient-to-br h-[110px] w-full group",
        genColors[pokemon.generation]
      )}
    >
      {/* Background glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      {/* ID */}
      <div className="absolute top-1.5 left-2 text-[9px] font-black text-muted-foreground/60 tracking-tighter">
        #{pokemon.id.toString().padStart(3, '0')}
      </div>
      
      {/* Content */}
      <div className="mt-2 text-center w-full flex-1 flex flex-col justify-center">
        <h3 className="font-bold text-[12px] leading-tight truncate px-1 text-foreground">{pokemon.name}</h3>
        
        <div className="flex justify-center gap-1 mt-2 flex-wrap">
          {pokemon.types.map(t => (
            <span key={t} className={cn("px-1.5 py-0.5 rounded text-[8px] font-bold uppercase", typeColors[t])}>
              {typeLabels[t]?.substring(0, 3) || t.substring(0,3)}
            </span>
          ))}
        </div>
      </div>

      {/* Abilities Overlay */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 z-20 p-2 flex flex-col justify-center items-center backdrop-blur-xl bg-black/70 rounded-2xl border border-white/10"
          >
            <h4 className="text-[9px] font-bold text-white/90 uppercase tracking-wider mb-1.5">Habilidades</h4>
            <div className="flex flex-col gap-1 w-full max-h-full overflow-y-auto hide-scrollbar">
              {pokemon.abilities.map((a, i) => (
                <div key={i} className={cn("text-[9px] text-center py-1 px-1 rounded-md leading-none flex items-center justify-center min-h-[22px]", a.isHidden ? "bg-purple-500/40 text-purple-100 border border-purple-500/30" : "bg-white/10 text-gray-200")}>
                  <span className="truncate">{a.name.split('-').join(' ')}</span>
                  {a.isHidden && <span className="ml-1 opacity-70 text-[8px] flex-shrink-0">(O)</span>}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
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

  const deferredSearch = useDeferredValue(searchTerm);

  const filteredPokemon = useMemo(() => {
    if (isDataLoading) return [];
    const search = deferredSearch.trim().toLowerCase();
    const result: PokemonFullData[] = [];
    for (let i = 0; i < pokedex.length; i++) {
      const p = pokedex[i];
      if (selectedGen !== null && p.generation !== selectedGen) continue;
      if (selectedType !== null && !p.types.includes(selectedType)) continue;
      if (search && !searchIndex[i].includes(search)) continue;
      result.push(p);
    }
    return result;
  }, [deferredSearch, selectedGen, selectedType, pokedex, searchIndex, isDataLoading]);

  const groupedPokemon = useMemo(() => {
    const groups: Record<number, PokemonFullData[]> = {};
    filteredPokemon.forEach(p => {
      if (!groups[p.generation]) groups[p.generation] = [];
      groups[p.generation].push(p);
    });
    return groups;
  }, [filteredPokemon]);

  const [activeTabGen, setActiveTabGen] = useState<number>(1);
  const isSearching = searchTerm.trim().length > 0 || selectedType !== null || selectedGen !== null;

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
                <p className="text-sm font-medium text-muted-foreground mt-1">Generaciones 1-8 • {pokedex.length} Pokémon</p>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <Badge className="bg-primary/20 text-primary border border-primary/30 text-xs px-3 py-1 font-semibold backdrop-blur-md">
                {filteredPokemon.length} Resultados
              </Badge>
              <Badge variant="outline" className="text-xs text-muted-foreground border-white/10 bg-white/5">v4.0</Badge>
            </div>
          </div>
        </motion.div>
      )}

      <div className="sticky top-[3.5rem] z-40 px-4 py-3 bg-background/90 backdrop-blur-xl border-b border-white/10 mb-2 shadow-sm">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Buscar por nombre, ID o habilidad..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="pl-12 h-14 bg-white/5 border border-white/10 rounded-2xl focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium backdrop-blur-md shadow-inner text-base"
          />
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md">
          <div className="flex items-center gap-2 mb-3">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Filtros</span>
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
          <div className="pb-8">
            {isSearching ? (
              <div className="space-y-4">
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                  {filteredPokemon.slice(0, visibleCount).map((pokemon) => (
                    <PokemonCard key={pokemon.id} pokemon={pokemon} />
                  ))}
                </div>
                {visibleCount < filteredPokemon.length && (
                  <button
                    onClick={() => setVisibleCount(prev => prev + 50)}
                    className="w-full py-4 mt-4 rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all active:scale-[0.98]"
                  >
                    Cargar más Pokémon... ({filteredPokemon.length - visibleCount} restantes)
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                {/* Selector de Generaciones */}
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(gen => (
                    <button
                      key={gen}
                      onClick={() => { setActiveTabGen(gen); setVisibleCount(50); }}
                      className={cn(
                        "py-2.5 rounded-xl font-bold text-[11px] uppercase tracking-wider transition-all flex flex-col items-center justify-center gap-0.5",
                        activeTabGen === gen 
                          ? cn("text-primary-foreground shadow-md shadow-primary/20", genBadgeColors[gen].replace('text-', 'bg-').split(' ')[0])
                          : "bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10"
                      )}
                    >
                      <span>Gen {gen}</span>
                      {activeTabGen === gen && (
                        <span className="text-[9px] opacity-80 font-medium normal-case">
                          {groupedPokemon[gen]?.length || 0} PKMN
                        </span>
                      )}
                    </button>
                  ))}
                </div>

                {/* Lista de Pokémon Activa */}
                <motion.div
                  key={activeTabGen}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {groupedPokemon[activeTabGen]?.slice(0, visibleCount).map(pokemon => (
                      <PokemonCard key={pokemon.id} pokemon={pokemon} />
                    ))}
                  </div>
                  
                  {(groupedPokemon[activeTabGen]?.length || 0) > visibleCount && (
                    <button
                      onClick={() => setVisibleCount(prev => prev + 50)}
                      className="w-full py-4 rounded-xl border border-dashed border-white/20 bg-white/[0.02] text-sm font-bold text-primary hover:bg-white/5 transition-all"
                    >
                      Cargar más de Gen {activeTabGen}... ({(groupedPokemon[activeTabGen]?.length || 0) - visibleCount} restantes)
                    </button>
                  )}
                </motion.div>
              </div>
            )}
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
