import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, BookOpen, ChevronRight, Filter } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  EVOLUTION_LINES, 
  formatEvolutionMethod, 
  TYPE_COLORS,
  GENERATION_NAMES,
  EvolutionLine,
} from '@/data/pokemon';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function PokedexPage() {
  const [search, setSearch] = useState('');
  const [genFilter, setGenFilter] = useState<string>('all');

  const filteredLines = useMemo(() => {
    return EVOLUTION_LINES.filter(line => {
      // Search filter
      const matchesSearch = search === '' || 
        line.pokemon.some(p => 
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.nameEs.toLowerCase().includes(search.toLowerCase())
        );
      
      // Generation filter
      const matchesGen = genFilter === 'all' || 
        line.pokemon.some(p => p.generation === parseInt(genFilter));
      
      return matchesSearch && matchesGen;
    });
  }, [search, genFilter]);

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4"
        >
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Pokédex</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Guía de evoluciones • {EVOLUTION_LINES.length} líneas evolutivas
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              placeholder="Buscar Pokémon..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-secondary border-border"
            />
          </div>
          <Select value={genFilter} onValueChange={setGenFilter}>
            <SelectTrigger className="w-[130px] bg-secondary border-border">
              <Filter size={16} className="mr-1" />
              <SelectValue placeholder="Gen" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {Object.entries(GENERATION_NAMES).map(([gen, name]) => (
                <SelectItem key={gen} value={gen}>Gen {gen}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </motion.div>

        {/* Results count */}
        <p className="text-xs text-muted-foreground">
          {filteredLines.length} líneas evolutivas encontradas
        </p>

        {/* Evolution Lines */}
        <div className="space-y-3 pb-20">
          {filteredLines.map((line, index) => (
            <EvolutionLineCard key={line.id} line={line} index={index} />
          ))}
        </div>
      </div>
    </Layout>
  );
}

function EvolutionLineCard({ line, index }: { line: EvolutionLine; index: number }) {
  const basePokemon = line.pokemon[0];
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(index * 0.02, 0.5) }}
      className="glass-card p-3"
    >
      {/* Pokemon chain */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {line.pokemon.map((pokemon, pIndex) => {
          const evolution = line.evolutions.find(e => e.to === pokemon.id);
          
          return (
            <div key={pokemon.id} className="flex items-center gap-2 flex-shrink-0">
              {pIndex > 0 && evolution && (
                <div className="flex flex-col items-center gap-0.5">
                  <ChevronRight size={14} className="text-muted-foreground" />
                  <span className="text-[10px] text-primary font-medium max-w-[60px] text-center leading-tight">
                    {formatEvolutionMethod(evolution.method)}
                  </span>
                </div>
              )}
              
              <div className="flex flex-col items-center gap-1 min-w-[70px]">
                <span className="text-xs font-semibold text-center leading-tight">
                  {pokemon.nameEs}
                </span>
                <div className="flex gap-1">
                  {pokemon.types.map(type => (
                    <span 
                      key={type}
                      className={`text-[9px] px-1.5 py-0.5 rounded text-white ${TYPE_COLORS[type] || 'bg-gray-500'}`}
                    >
                      {type}
                    </span>
                  ))}
                </div>
                {pokemon.isRegionalForm && (
                  <Badge variant="outline" className="text-[8px] px-1 py-0 h-4">
                    {pokemon.region}
                  </Badge>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
