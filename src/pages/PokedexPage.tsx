// Unified reference page: Evolutions + Natures + Abilities, organized by tabs.
import { useState, useMemo } from 'react';
import { Layout } from '@/components/Layout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, ChevronRight, Filter, BookOpen, Zap } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { pokemonEvolutions, generationNames } from '@/data/pokemonEvolutions';
import { NATURES } from '@/data/initialData';
import { ABILITIES } from '@/data/abilities';
import { NatureCard } from '@/components/NatureCard';
import { AbilityCard } from '@/components/AbilityCard';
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

type AbilityFilter = 'all' | 'normal' | 'hidden';
type TabKey = 'evolutions' | 'natures' | 'abilities';

export default function PokedexPage() {
  const [params, setParams] = useSearchParams();
  const initialTab = (params.get('tab') as TabKey) || 'evolutions';
  const [tab, setTab] = useState<TabKey>(initialTab);

  // Evolutions
  const [evoSearch, setEvoSearch] = useState('');
  const [selectedGen, setSelectedGen] = useState<number | null>(null);
  // Natures
  const [natureSearch, setNatureSearch] = useState('');
  // Abilities
  const [abilitySearch, setAbilitySearch] = useState('');
  const [abilityFilter, setAbilityFilter] = useState<AbilityFilter>('all');

  const filteredPokemon = useMemo(() => {
    let result = pokemonEvolutions.filter(p => p.evolvesTo);
    if (selectedGen !== null) result = result.filter(p => p.generation === selectedGen);
    if (evoSearch) {
      const s = evoSearch.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(s) ||
        (p.evolvesTo && p.evolvesTo.toLowerCase().includes(s)) ||
        (p.method && p.method.toLowerCase().includes(s))
      );
    }
    return result;
  }, [evoSearch, selectedGen]);

  const filteredNatures = useMemo(() => {
    if (!natureSearch.trim()) return NATURES;
    const q = natureSearch.toLowerCase();
    return NATURES.filter(n =>
      n.name.toLowerCase().includes(q) ||
      n.nameEs.toLowerCase().includes(q) ||
      n.statUp?.toLowerCase().includes(q) ||
      n.statDown?.toLowerCase().includes(q)
    );
  }, [natureSearch]);

  const filteredAbilities = useMemo(() => {
    const q = abilitySearch.toLowerCase().trim();
    return ABILITIES.filter(a => {
      const matchesSearch = q === '' ||
        a.name.toLowerCase().includes(q) ||
        a.nameEs.toLowerCase().includes(q);
      const matchesFilter =
        abilityFilter === 'all' ||
        (abilityFilter === 'hidden' && a.isHidden) ||
        (abilityFilter === 'normal' && !a.isHidden);
      return matchesSearch && matchesFilter;
    });
  }, [abilitySearch, abilityFilter]);

  const onTabChange = (v: string) => {
    setTab(v as TabKey);
    setParams({ tab: v }, { replace: true });
  };

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Hero header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.3),transparent_50%)]" />
          <div className="relative px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/20 backdrop-blur-sm border border-primary/30">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Pokédex</h1>
                <p className="text-xs text-muted-foreground">Evoluciones, naturalezas y habilidades</p>
              </div>
            </div>
          </div>
        </motion.div>

        <Tabs value={tab} onValueChange={onTabChange}>
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="evolutions" className="gap-2 text-xs">
              <Sparkles size={14} /> Evoluciones
            </TabsTrigger>
            <TabsTrigger value="natures" className="gap-2 text-xs">
              <Sparkles size={14} /> Naturalezas
            </TabsTrigger>
            <TabsTrigger value="abilities" className="gap-2 text-xs">
              <Zap size={14} /> Habilidades
            </TabsTrigger>
          </TabsList>

          {/* ── Evolutions ── */}
          <TabsContent value="evolutions" className="space-y-3 mt-4">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o método..."
                value={evoSearch}
                onChange={(e) => setEvoSearch(e.target.value)}
                className="pl-10 h-11 bg-card/50 border-border/50 rounded-xl"
              />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <Filter className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground font-medium">Filtrar por generación</span>
              </div>
              <ScrollArea className="w-full">
                <div className="flex gap-2 pb-2">
                  <button
                    onClick={() => setSelectedGen(null)}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap',
                      selectedGen === null ? 'bg-primary text-primary-foreground' : 'bg-muted/50 text-muted-foreground'
                    )}
                  >Todas</button>
                  {Object.entries(generationNames).map(([gen]) => (
                    <button
                      key={gen}
                      onClick={() => setSelectedGen(parseInt(gen))}
                      className={cn(
                        'px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap',
                        selectedGen === parseInt(gen) ? 'bg-primary text-primary-foreground' : 'bg-muted/50 text-muted-foreground'
                      )}
                    >Gen {gen}</button>
                  ))}
                </div>
                <ScrollBar orientation="horizontal" className="h-1" />
              </ScrollArea>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredPokemon.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground text-sm">No se encontraron Pokémon</div>
              ) : (
                <div className="space-y-2 pb-4">
                  {filteredPokemon.map((p, index) => (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: Math.min(index * 0.015, 0.3), duration: 0.2 }}
                    >
                      <div className={cn('relative overflow-hidden rounded-xl border bg-gradient-to-br p-3.5', genColors[p.generation])}>
                        <div className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-background/50 border border-border/50 flex items-center justify-center">
                            <span className="text-xs font-bold font-mono">#{p.id.toString().padStart(3, '0')}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-semibold text-sm">{p.name}</span>
                              <ChevronRight className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                              <span className="text-sm text-primary font-semibold">{p.evolvesTo}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{p.method}</p>
                          </div>
                          <Badge variant="outline" className={cn('text-[10px] font-bold flex-shrink-0', genBadgeColors[p.generation])}>
                            G{p.generation}
                          </Badge>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </AnimatePresence>
          </TabsContent>

          {/* ── Natures ── */}
          <TabsContent value="natures" className="space-y-3 mt-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar naturaleza o stat..."
                value={natureSearch}
                onChange={(e) => setNatureSearch(e.target.value)}
                className="pl-10 bg-card border-border"
              />
            </div>
            <div className="glass-card p-3 flex items-center justify-around text-sm">
              <div className="flex items-center gap-2 text-success"><span className="font-semibold">↑</span><span>+10%</span></div>
              <div className="flex items-center gap-2 text-danger"><span className="font-semibold">↓</span><span>-10%</span></div>
              <div className="flex items-center gap-2 text-muted-foreground"><span>—</span><span>Neutral</span></div>
            </div>
            <div className="grid gap-3">
              {filteredNatures.map((nature, index) => (
                <motion.div key={nature.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.02 }}>
                  <NatureCard nature={nature} />
                </motion.div>
              ))}
              {filteredNatures.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">No se encontraron naturalezas</div>
              )}
            </div>
          </TabsContent>

          {/* ── Abilities ── */}
          <TabsContent value="abilities" className="space-y-3 mt-4">
            <p className="text-xs text-muted-foreground">{filteredAbilities.length} habilidades disponibles</p>
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar habilidad..."
                value={abilitySearch}
                onChange={(e) => setAbilitySearch(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Filter size={16} className="text-muted-foreground" />
              {[
                { value: 'all', label: 'Todas' },
                { value: 'normal', label: 'Normales' },
                { value: 'hidden', label: 'Ocultas' },
              ].map((btn) => (
                <Button
                  key={btn.value}
                  variant={abilityFilter === btn.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setAbilityFilter(btn.value as AbilityFilter)}
                  className={cn('text-xs', abilityFilter === btn.value && 'bg-primary text-primary-foreground')}
                >
                  {btn.label}
                </Button>
              ))}
            </div>
            <div className="space-y-3">
              {filteredAbilities.map((ability, index) => (
                <motion.div key={ability.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.02 }}>
                  <AbilityCard ability={ability} />
                </motion.div>
              ))}
              {filteredAbilities.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <Zap size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No se encontraron habilidades</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
