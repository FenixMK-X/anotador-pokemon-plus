import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Search } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { NatureCard } from '@/components/NatureCard';
import { Input } from '@/components/ui/input';
import { NATURES } from '@/data/initialData';

export default function NaturesPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNatures = useMemo(() => {
    if (!searchQuery.trim()) return NATURES;
    
    const query = searchQuery.toLowerCase();
    return NATURES.filter(nature => 
      nature.name.toLowerCase().includes(query) ||
      nature.nameEs.toLowerCase().includes(query) ||
      nature.statUp?.toLowerCase().includes(query) ||
      nature.statDown?.toLowerCase().includes(query)
    );
  }, [searchQuery]);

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
            <Sparkles className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Naturalezas</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Consulta las 25 naturalezas Pokémon
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <Search 
            size={18} 
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
          />
          <Input
            placeholder="Buscar naturaleza o stat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card p-3 flex items-center justify-around text-sm"
        >
          <div className="flex items-center gap-2 text-success">
            <span className="font-semibold">↑</span>
            <span>+10%</span>
          </div>
          <div className="flex items-center gap-2 text-danger">
            <span className="font-semibold">↓</span>
            <span>-10%</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>—</span>
            <span>Neutral</span>
          </div>
        </motion.div>

        {/* Natures Grid */}
        <div className="grid gap-3">
          {filteredNatures.map((nature, index) => (
            <motion.div
              key={nature.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.02 }}
            >
              <NatureCard nature={nature} />
            </motion.div>
          ))}
          
          {filteredNatures.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-muted-foreground"
            >
              No se encontraron naturalezas
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}
