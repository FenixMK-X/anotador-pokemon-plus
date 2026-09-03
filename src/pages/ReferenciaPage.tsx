import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Zap, Library, Calculator } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { PokedexContent } from './PokedexPage';
import { NaturesContent } from './NaturesPage';
import { AbilitiesContent } from './AbilitiesPage';
import { DamageCalculatorModal } from '@/components/tools/DamageCalculatorModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function ReferenciaPage() {
  const [calcOpen, setCalcOpen] = useState(false);

  return (
    <Layout>
      <div className="px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/20 border border-primary/30">
              <Library className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold leading-tight">Referencia</h1>
              <p className="text-xs text-muted-foreground">Pokédex, naturalezas, habilidades y calculadora de daño</p>
            </div>
          </div>

          <Button
            onClick={() => setCalcOpen(true)}
            size="sm"
            className="gap-1.5 font-bold bg-primary text-primary-foreground shadow-lg cursor-pointer"
          >
            <Calculator size={16} /> Abrir Calculadora
          </Button>
        </motion.div>

        <Tabs defaultValue="pokedex" className="w-full">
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

          <TabsContent value="pokedex" className="mt-2">
            <PokedexContent showHero={false} />
          </TabsContent>
          <TabsContent value="natures" className="mt-2">
            <NaturesContent showHeader={false} />
          </TabsContent>
          <TabsContent value="abilities" className="mt-2">
            <AbilitiesContent showHeader={false} />
          </TabsContent>
        </Tabs>

        <DamageCalculatorModal isOpen={calcOpen} onClose={() => setCalcOpen(false)} />
      </div>
    </Layout>
  );
}
