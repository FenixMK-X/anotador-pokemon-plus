import { motion } from 'framer-motion';
import { BookOpen, Sparkles, Zap, Library, Gamepad2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { PokedexContent } from './PokedexPage';
import { NaturesContent } from './NaturesPage';
import { AbilitiesContent } from './AbilitiesPage';

export default function ReferenciaPage() {
  return (
    <Layout>
      <div className="px-4 pt-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 flex items-center gap-3"
        >
          <div className="p-2.5 rounded-xl bg-primary/20 border border-primary/30">
            <Library className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold leading-tight">Referencia</h1>
            <p className="text-xs text-muted-foreground">Pokédex, naturalezas, habilidades y más</p>
          </div>
        </motion.div>

        {/* Team Viewer Link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4"
        >
          <Link to="/team-viewer">
            <div className="glass-card-elevated p-4 flex items-center gap-4 group hover:border-primary/40 transition-all duration-300 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
              <div className="p-3 rounded-xl bg-primary/20 border border-primary/30 group-hover:scale-110 transition-transform">
                <Gamepad2 className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-display font-semibold text-base">Visor de Equipo</h3>
                <p className="text-xs text-muted-foreground">Cargá tu save (.dsv, .sav, .main) y mirá tu equipo</p>
              </div>
              <div className="text-muted-foreground group-hover:text-primary transition-colors">
                →
              </div>
            </div>
          </Link>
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
      </div>
    </Layout>
  );
}
