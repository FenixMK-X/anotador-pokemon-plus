import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Search, Zap, Filter, BookMarked } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { NatureCard } from '@/components/NatureCard';
import { AbilityCard } from '@/components/AbilityCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { NATURES } from '@/data/initialData';
import { ABILITIES } from '@/data/abilities';
import { cn } from '@/lib/utils';

type AbilityFilter = 'all' | 'normal' | 'hidden';

export default function PokedataPage() {
  const [tab, setTab] = useState<'natures' | 'abilities'>('natures');
  const [natureSearch, setNatureSearch] = useState('');
  const [abilitySearch, setAbilitySearch] = useState('');
  const [abilityFilter, setAbilityFilter] = useState<AbilityFilter>('all');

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

  const filterButtons: { value: AbilityFilter; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'normal', label: 'Normales' },
    { value: 'hidden', label: 'Ocultas' },
  ];

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4"
        >
          <div className="flex items-center gap-3 mb-2">
            <BookMarked className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Datos Pokémon</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Naturalezas y habilidades de referencia
          </p>
        </motion.div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as 'natures' | 'abilities')}>
          <TabsList className="grid grid-cols-2 w-full">
            <TabsTrigger value="natures" className="gap-2">
              <Sparkles size={14} /> Naturalezas
            </TabsTrigger>
            <TabsTrigger value="abilities" className="gap-2">
              <Zap size={14} /> Habilidades
            </TabsTrigger>
          </TabsList>

          {/* ── Naturalezas ── */}
          <TabsContent value="natures" className="space-y-4 mt-4">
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
              <div className="flex items-center gap-2 text-success">
                <span className="font-semibold">↑</span><span>+10%</span>
              </div>
              <div className="flex items-center gap-2 text-danger">
                <span className="font-semibold">↓</span><span>-10%</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span>—</span><span>Neutral</span>
              </div>
            </div>

            <div className="grid gap-3">
              {filteredNatures.map((nature, index) => (
                <motion.div
                  key={nature.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <NatureCard nature={nature} />
                </motion.div>
              ))}
              {filteredNatures.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No se encontraron naturalezas
                </div>
              )}
            </div>
          </TabsContent>

          {/* ── Habilidades ── */}
          <TabsContent value="abilities" className="space-y-4 mt-4">
            <p className="text-xs text-muted-foreground">
              {filteredAbilities.length} habilidades disponibles
            </p>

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
              {filterButtons.map((btn) => (
                <Button
                  key={btn.value}
                  variant={abilityFilter === btn.value ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setAbilityFilter(btn.value)}
                  className={cn('text-xs', abilityFilter === btn.value && 'bg-primary text-primary-foreground')}
                >
                  {btn.label}
                </Button>
              ))}
            </div>

            <div className="space-y-3">
              {filteredAbilities.map((ability, index) => (
                <motion.div
                  key={ability.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                >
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
