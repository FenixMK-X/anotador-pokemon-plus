import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Search, X } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { NatureTable } from '@/components/NatureTable';
import { Input } from '@/components/ui/input';

export function NaturesContent({ showHeader = true }: { showHeader?: boolean }) {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="p-4 space-y-5">
      {showHeader && (
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-2"
        >
          <div className="flex items-center gap-2.5 mb-1">
            <Sparkles className="text-primary" size={24} />
            <h1 className="font-display text-2xl font-bold tracking-tight">Naturalezas</h1>
          </div>
          <p className="text-muted-foreground text-xs">
            Consulta las 25 naturalezas Pokémon y sus modificadores de estadísticas
          </p>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Buscar naturaleza o estadística..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-9 bg-card/60 backdrop-blur-md border-border/40 focus:border-primary/50 transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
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
        className="glass-card p-3 flex items-center justify-around text-xs font-medium"
      >
        <div className="flex items-center gap-1.5 text-success">
          <span className="font-bold text-sm">↑</span><span>+10% Stat</span>
        </div>
        <div className="flex items-center gap-1.5 text-danger">
          <span className="font-bold text-sm">↓</span><span>-10% Stat</span>
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <span className="font-bold">—</span><span>Neutral</span>
        </div>
      </motion.div>

      <NatureTable searchQuery={searchQuery} />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="text-[11px] text-muted-foreground text-center"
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
