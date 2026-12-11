import { BookOpen, Sparkles, Zap, Library } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { PokedexContent } from './PokedexPage';
import { NaturesContent } from './NaturesPage';
import { AbilitiesContent } from './AbilitiesPage';

export default function ReferenciaPage() {
  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/15 border border-primary/30 shadow-[0_0_16px_hsl(351_86%_56%/0.25)]">
            <Library className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold leading-tight text-white">Referencia</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">Pokédex (Gen 1–9), naturalezas y habilidades</p>
          </div>
        </div>

        <Tabs defaultValue="pokedex" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 bg-[#111116] border border-white/[0.08] h-11 rounded-xl p-1">
            <TabsTrigger value="pokedex" className="gap-1.5 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg cursor-pointer">
              <BookOpen size={14} /> Pokédex
            </TabsTrigger>
            <TabsTrigger value="natures" className="gap-1.5 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg cursor-pointer">
              <Sparkles size={14} /> Naturalezas
            </TabsTrigger>
            <TabsTrigger value="abilities" className="gap-1.5 text-xs font-semibold data-[state=active]:bg-primary data-[state=active]:text-white rounded-lg cursor-pointer">
              <Zap size={14} /> Habilidades
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pokedex" className="mt-3">
            <PokedexContent showHero={false} />
          </TabsContent>
          <TabsContent value="natures" className="mt-3">
            <NaturesContent showHeader={false} />
          </TabsContent>
          <TabsContent value="abilities" className="mt-3">
            <AbilitiesContent showHeader={false} />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}

