import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Search } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { NatureTable } from '@/components/NatureTable';
import { Input } from '@/components/ui/input';

export function NaturesContent({ showHeader = true }: { showHeader?: boolean }) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-4 space-y-6">
      {showHeader && (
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
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar naturaleza o stat..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-card border-border"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card p-3 flex items-center justify-around text-sm"
      >
        <div className="flex items-center gap-2 text-success">
          <span className="font-semibold">↑</span><span>+10%</span>
        </div>
        <div className="flex items-center gap-2 text-danger">
          <span className="font-semibold">↓</span><span>-10%</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <span>—</span><span>Neutral</span>
        </div>
      </motion.div>

      <NatureTable searchQuery={searchQuery} />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-xs text-muted-foreground text-center"
      >
        Cruza la fila (stat que baja) con la columna (stat que sube) para encontrar la naturaleza.
      </motion.p>
    </div>
  );
}

export default function NaturesPage() {
  return (
    <Layout>
      <NaturesContent />
    </Layout>
  );
}
