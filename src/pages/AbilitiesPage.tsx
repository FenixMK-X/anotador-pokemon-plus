import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Zap, Search, Filter } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { AbilityCard } from '@/components/AbilityCard';
import { ABILITIES } from '@/data/abilities';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type FilterType = 'all' | 'normal' | 'hidden';

export default function AbilitiesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredAbilities = useMemo(() => {
    // Remove duplicates by id
    const uniqueAbilities = ABILITIES.filter((ability, index, self) => 
      index === self.findIndex(a => a.id === ability.id)
    );

    return uniqueAbilities.filter(ability => {
      const matchesSearch = 
        ability.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ability.nameEs.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ability.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = 
        filter === 'all' ||
        (filter === 'hidden' && ability.isHidden) ||
        (filter === 'normal' && !ability.isHidden);
      
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filter]);

  const filterButtons: { value: FilterType; label: string }[] = [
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
            <Zap className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Habilidades</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            {filteredAbilities.length} habilidades disponibles
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            type="text"
            placeholder="Buscar habilidad..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-2"
        >
          <Filter size={16} className="text-muted-foreground" />
          {filterButtons.map((btn) => (
            <Button
              key={btn.value}
              variant={filter === btn.value ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(btn.value)}
              className={cn(
                "text-xs",
                filter === btn.value && "bg-primary text-primary-foreground"
              )}
            >
              {btn.label}
            </Button>
          ))}
        </motion.div>

        {/* Abilities List */}
        <div className="space-y-3">
          {filteredAbilities.map((ability, index) => (
            <motion.div
              key={ability.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.02 }}
            >
              <AbilityCard ability={ability} />
            </motion.div>
          ))}

          {filteredAbilities.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-muted-foreground"
            >
              <Zap size={48} className="mx-auto mb-4 opacity-50" />
              <p>No se encontraron habilidades</p>
              <p className="text-sm">Prueba con otro término de búsqueda</p>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}
