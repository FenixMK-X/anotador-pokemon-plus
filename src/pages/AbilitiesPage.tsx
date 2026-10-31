import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, Search, Filter, X } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { AbilityCard } from '@/components/AbilityCard';
import type { Ability } from '@/data/abilities.types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'normal' | 'hidden';

export function AbilitiesContent({ showHeader = true }: { showHeader?: boolean }) {
  const [abilities, setAbilities] = useState<Ability[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);

  useEffect(() => {
    import('@/data/abilities').then(mod => {
      setAbilities(mod.ABILITIES);
      setIsDataLoading(false);
    });
  }, []);

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [visibleCount, setVisibleCount] = useState(30);

  const filteredAbilities = useMemo(() => {
    if (isDataLoading) return [];
    const query = searchQuery.toLowerCase().trim();
    return abilities.filter(ability => {
      const matchesSearch = query === '' ||
        ability.name.toLowerCase().includes(query) ||
        ability.nameEs.toLowerCase().includes(query);
      const matchesFilter =
        filter === 'all' ||
        (filter === 'hidden' && ability.isHidden) ||
        (filter === 'normal' && !ability.isHidden);
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter, abilities, isDataLoading]);

  const filterButtons: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Todas' },
    { value: 'normal', label: 'Normales' },
    { value: 'hidden', label: 'Ocultas' },
  ];

  if (isDataLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
        <p className="text-muted-foreground font-medium">Cargando habilidades...</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-5">
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-2"
        >
          <div className="flex items-center gap-2.5 mb-1">
            <Zap className="text-primary" size={24} />
            <h1 className="font-display text-2xl font-bold tracking-tight">Habilidades</h1>
          </div>
          <p className="text-muted-foreground text-xs">
            {filteredAbilities.length} habilidades disponibles
          </p>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" size={18} />
        <Input
          type="text"
          placeholder="Buscar habilidad..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setVisibleCount(30);
          }}
          className="pl-10 pr-9 bg-card/60 backdrop-blur-md border-border/40 focus:border-primary/50 transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setVisibleCount(30);
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs p-1 rounded-full hover:bg-white/10 active:scale-90 transition-all cursor-pointer"
            aria-label="Limpiar búsqueda"
          >
            <X size={14} />
          </button>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex flex-wrap items-center gap-2"
      >
        <Filter size={15} className="text-muted-foreground" />
        {filterButtons.map((btn) => (
          <Button
            key={btn.value}
            variant={filter === btn.value ? "default" : "outline"}
            size="sm"
            onClick={() => {
              setFilter(btn.value);
              setVisibleCount(30);
            }}
            className={cn(
              "text-xs h-7 px-2.5 rounded-full",
              filter === btn.value ? "bg-primary text-primary-foreground font-semibold" : "bg-white/5 border-white/5 text-muted-foreground hover:bg-white/10"
            )}
          >
            {btn.label}
          </Button>
        ))}
      </motion.div>

      <div className="space-y-3">
        {filteredAbilities.slice(0, visibleCount).map((ability) => (
          <motion.div
            key={ability.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
          >
            <AbilityCard ability={ability} />
          </motion.div>
        ))}
        {visibleCount < filteredAbilities.length && (
          <button 
            onClick={() => setVisibleCount(prev => prev + 30)}
            className="w-full py-3.5 mt-3 rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all active:scale-[0.98] cursor-pointer"
          >
            Cargar más habilidades... ({filteredAbilities.length - visibleCount} restantes)
          </button>
        )}
        {filteredAbilities.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-8 text-muted-foreground">
            <Zap size={40} className="mx-auto mb-3 opacity-40" />
            <p className="font-medium text-sm">No se encontraron habilidades</p>
            <p className="text-xs text-muted-foreground/80 mt-1">Prueba con otro término de búsqueda</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function AbilitiesPage() {
  return (
    <Layout>
      <AbilitiesContent />
    </Layout>
  );
}
