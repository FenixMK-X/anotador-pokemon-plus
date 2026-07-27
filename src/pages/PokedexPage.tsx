import { useState, useMemo } from 'react';
import { Layout } from '@/components/Layout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Search, Sparkles, ChevronRight, Filter } from 'lucide-react';
import { pokemonEvolutions, generationNames } from '@/data/pokemonEvolutions';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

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

export function PokedexContent({ showHero = true }: { showHero?: boolean }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGen, setSelectedGen] = useState<number | null>(null);

  const filteredPokemon = useMemo(() => {
    let result = pokemonEvolutions.filter(p => p.evolvesTo);
    if (selectedGen !== null) result = result.filter(p => p.generation === selectedGen);
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(search) ||
        (p.evolvesTo && p.evolvesTo.toLowerCase().includes(search)) ||
        (p.method && p.method.toLowerCase().includes(search))
      );
    }
    return result;
  }, [searchTerm, selectedGen]);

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
                <h1 className="font-display text-2xl font-black text-foreground tracking-tight">Guía de Evoluciones</h1>
                <p className="text-sm font-medium text-muted-foreground mt-1">Generaciones 1-8 • Sin legendarios</p>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-4">
              <Badge className="bg-primary/20 text-primary border border-primary/30 text-xs px-3 py-1 font-semibold backdrop-blur-md">
                {filteredPokemon.length} evoluciones
              </Badge>
              <Badge variant="outline" className="text-xs text-muted-foreground border-white/10 bg-white/5">v3.5</Badge>
            </div>
          </div>
        </motion.div>
      )}

      <div className="px-4 mb-4 mt-2">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            placeholder="Buscar por nombre o método..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-12 h-14 bg-white/5 border border-white/10 rounded-2xl focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all font-medium backdrop-blur-md shadow-inner text-base"
          />
        </div>
      </div>

      <div className="px-4 mb-3">
        <div className="flex items-center gap-2 mb-2">
          <Filter className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="text-xs text-muted-foreground font-medium">Filtrar por generación</span>
        </div>
        <ScrollArea className="w-full">
          <div className="flex gap-2 pb-2">
            <button
              onClick={() => setSelectedGen(null)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap",
                selectedGen === null
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted"
              )}
            >
              Todas
            </button>
            {Object.entries(generationNames).map(([gen]) => (
              <button
                key={gen}
                onClick={() => setSelectedGen(parseInt(gen))}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap",
                  selectedGen === parseInt(gen)
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted"
                )}
              >
                Gen {gen}
              </button>
            ))}
          </div>
          <ScrollBar orientation="horizontal" className="h-1" />
        </ScrollArea>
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
              <p className="text-xs text-muted-foreground/60 mt-1">Intenta con otro término de búsqueda</p>
            </motion.div>
          ) : (
            <div className="space-y-2 pb-4">
              {filteredPokemon.map((pokemon, index) => (
                <motion.div
                  key={pokemon.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: Math.min(index * 0.015, 0.3), duration: 0.2 }}
                >
                  <div className={cn(
                    "relative overflow-hidden glass-card-elevated p-4 group",
                    genColors[pokemon.generation]
                  )}>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-background/50 backdrop-blur-sm border border-border/50 flex items-center justify-center">
                        <span className="text-xs font-bold font-mono text-foreground">
                          #{pokemon.id.toString().padStart(3, '0')}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-sm text-foreground">{pokemon.name}</span>
                          <ChevronRight className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                          <span className="text-sm text-primary font-semibold">{pokemon.evolvesTo}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                          {pokemon.method}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-[10px] font-bold flex-shrink-0",
                          genBadgeColors[pokemon.generation]
                        )}
                      >
                        G{pokemon.generation}
                      </Badge>
                    </div>
                  </div>
                </motion.div>
              ))}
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
