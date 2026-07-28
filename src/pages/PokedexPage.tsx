import { useState, useMemo, useDeferredValue, memo, useCallback } from 'react';
import { Layout } from '@/components/Layout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Sparkles, Filter, ChevronDown, ChevronUp, Swords, Shield, Heart, Zap, FastForward } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { pokedex, PokemonFullData } from '@/data/pokedex';

// Precompute lowercased search index once (avoids per-keystroke toLowerCase over 898 entries)
const searchIndex: string[] = pokedex.map(p =>
  `${p.name.toLowerCase()}|${p.id}|${p.abilities.map(a => a.name.toLowerCase()).join('|')}`
);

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
    <div
      className={cn(
        "relative overflow-hidden glass-card-elevated p-4 group transition-colors duration-300 bg-gradient-to-br border",
        genColors[pokemon.generation]
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      
      <div 
        className="flex items-center gap-4 relative z-10 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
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
            {pokemon.types.map(t => (
              <span key={t} className={cn("px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider", typeColors[t])}>
                {typeLabels[t] || t}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex-shrink-0">
          {expanded ? <ChevronUp className="text-muted-foreground" size={20} /> : <ChevronDown className="text-muted-foreground" size={20} />}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="relative z-10"
          >
            <div className="pt-4 mt-4 border-t border-white/10 space-y-4">
              
              {/* Stats */}
              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1">
                  <FastForward size={14} /> Estadísticas Base
                </h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <StatBar label="PS" value={pokemon.stats.hp} color="bg-green-500" icon={<Heart size={10} />} />
                  <StatBar label="Vel" value={pokemon.stats.spe} color="bg-pink-500" icon={<FastForward size={10} />} />
                  <StatBar label="Atq" value={pokemon.stats.atk} color="bg-red-500" icon={<Swords size={10} />} />
                  <StatBar label="Def" value={pokemon.stats.def} color="bg-blue-500" icon={<Shield size={10} />} />
                  <StatBar label="Atq.Esp" value={pokemon.stats.spa} color="bg-purple-500" icon={<Zap size={10} />} />
                  <StatBar label="Def.Esp" value={pokemon.stats.spd} color="bg-cyan-500" icon={<Shield size={10} />} />
                </div>
              </div>

              {/* Abilities */}
              <div>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                  Habilidades
                </h4>
                <div className="flex flex-wrap gap-2">
                  {pokemon.abilities.map((a, i) => (
                    <span 
                      key={i} 
                      className={cn(
                        "px-2.5 py-1 rounded-lg text-xs font-medium border",
                        a.isHidden 
                          ? "bg-purple-500/10 border-purple-500/30 text-purple-300" 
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

function StatBar({ label, value, color, icon }: { label: string, value: number, color: string, icon: React.ReactNode }) {
  const percentage = Math.min(100, Math.max(0, (value / 255) * 100));
  
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase">
        <span className="flex items-center gap-1">{icon}{label}</span>
        <span className="text-foreground">{value}</span>
      </div>
      <div className="flex-1 h-1.5 bg-black/40 rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full", color)} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

export function PokedexContent({ showHero = true }: { showHero?: boolean }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGen, setSelectedGen] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(50);

  const deferredSearch = useDeferredValue(searchTerm);

  const filteredPokemon = useMemo(() => {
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
  }, [deferredSearch, selectedGen, selectedType]);

  const displayedPokemon = useMemo(
    () => filteredPokemon.slice(0, visibleCount),
    [filteredPokemon, visibleCount]
  );

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setVisibleCount(50);
  }, []);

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

      <div className="px-4 mb-4 mt-2">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Buscar por nombre, ID o habilidad..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(50); // reset pagination on search
            }}
            className="pl-12 h-14 bg-white/5 border border-white/10 rounded-2xl focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium backdrop-blur-md shadow-inner text-base"
          />
        </div>
      </div>

      <div className="px-4 mb-4 space-y-3">
        {/* Generaciones */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Generación</span>
          </div>
          <div className="flex flex-wrap gap-2 pb-2">
            <button
              onClick={() => { setSelectedGen(null); setVisibleCount(50); }}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all",
                selectedGen === null
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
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
                  "px-3 py-1.5 rounded-xl text-xs font-bold transition-all",
                  selectedGen === gen
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10"
                )}
              >
                Gen {gen}
              </button>
            ))}
          </div>
        </div>

        {/* Tipos */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Tipo</span>
          </div>
          <div className="flex flex-wrap gap-2 pb-2">
            <button
              onClick={() => { setSelectedType(null); setVisibleCount(50); }}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all",
                selectedType === null
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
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
                  "px-3 py-1.5 rounded-xl text-xs font-bold transition-all border border-transparent",
                  selectedType === type
                    ? typeColors[type] + " shadow-lg ring-2 ring-white/20"
                    : "bg-white/5 text-muted-foreground border-white/10 hover:bg-white/10"
                )}
              >
                {typeLabels[type]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4">
        <AnimatePresence mode="popLayout">
          {filteredPokemon.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-16 text-center"
            >
              <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground font-medium">No se encontraron Pokémon</p>
              <p className="text-xs text-muted-foreground/60 mt-1">Intenta con otros filtros</p>
            </motion.div>
          ) : (
            <div className="space-y-3 pb-4">
              {displayedPokemon.map((pokemon) => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
              ))}
              
              {visibleCount < filteredPokemon.length && (
                <button 
                  onClick={() => setVisibleCount(prev => prev + 50)}
                  className="w-full py-4 mt-4 rounded-xl border border-white/10 bg-white/5 text-sm font-bold text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all active:scale-[0.98]"
                >
                  Cargar más Pokémon... ({filteredPokemon.length - visibleCount} restantes)
                </button>
              )}
            </div>
          )}
        </AnimatePresence>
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
