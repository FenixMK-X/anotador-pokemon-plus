import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Zap } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import PokedexPage from './PokedexPage';
import NaturesPage from './NaturesPage';
import AbilitiesPage from './AbilitiesPage';

type TabKey = 'pokedex' | 'natures' | 'abilities';

export default function CompendiumPage() {
  const [tab, setTab] = useState<TabKey>('pokedex');

  return (
    <Layout>
      <div className="px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3"
        >
          <h1 className="font-display text-2xl font-bold">Compendio</h1>
          <p className="text-xs text-muted-foreground">Pokédex, naturalezas y habilidades en un solo lugar</p>
        </motion.div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as TabKey)} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-card/60 border border-border/50 h-11 rounded-xl">
            <TabsTrigger value="pokedex" className="gap-1.5 text-xs data-[state=active]:bg-primary/20 data-[state=active]:text-primary rounded-lg">
              <BookOpen size={14} /> Pokédex
            </TabsTrigger>
            <TabsTrigger value="natures" className="gap-1.5 text-xs data-[state=active]:bg-primary/20 data-[state=active]:text-primary rounded-lg">
              <Sparkles size={14} /> Naturalezas
            </TabsTrigger>
            <TabsTrigger value="abilities" className="gap-1.5 text-xs data-[state=active]:bg-primary/20 data-[state=active]:text-primary rounded-lg">
              <Zap size={14} /> Habilidades
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="-mt-2">
        {tab === 'pokedex' && <PokedexPage />}
        {tab === 'natures' && <NaturesPage />}
        {tab === 'abilities' && <AbilitiesPage />}
      </div>
    </Layout>
  );
}
