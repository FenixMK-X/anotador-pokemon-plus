import { useState, useMemo } from 'react';
import { Layout } from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import { pokemonEvolutions, generationNames } from '@/data/pokemonEvolutions';
import { motion } from 'framer-motion';

export default function PokedexPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGen, setSelectedGen] = useState<string>('all');

  const filteredPokemon = useMemo(() => {
    let result = pokemonEvolutions;
    
    // Filter by generation
    if (selectedGen !== 'all') {
      result = result.filter(p => p.generation === parseInt(selectedGen));
    }
    
    // Filter by search term
    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(search) ||
        (p.evolvesTo && p.evolvesTo.toLowerCase().includes(search)) ||
        (p.method && p.method.toLowerCase().includes(search))
      );
    }
    
    return result;
  }, [searchTerm, selectedGen]);

  // Only show pokemon that have evolutions
  const pokemonWithEvolutions = filteredPokemon.filter(p => p.evolvesTo);

  return (
    <Layout>
      <div className="space-y-4 pb-4">
        {/* Header Card */}
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-primary/20">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">Guía de Evoluciones</CardTitle>
                <p className="text-sm text-muted-foreground">Gen 1-8 (sin legendarios)</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="text-xs">
                {pokemonWithEvolutions.length} evoluciones
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar Pokémon..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Generation Tabs */}
        <Tabs value={selectedGen} onValueChange={setSelectedGen}>
          <ScrollArea className="w-full">
            <TabsList className="inline-flex w-max gap-1 bg-muted/50 p-1">
              <TabsTrigger value="all" className="text-xs px-3">
                Todas
              </TabsTrigger>
              {Object.entries(generationNames).map(([gen, name]) => (
                <TabsTrigger key={gen} value={gen} className="text-xs px-3 whitespace-nowrap">
                  Gen {gen}
                </TabsTrigger>
              ))}
            </TabsList>
          </ScrollArea>

          <TabsContent value={selectedGen} className="mt-4">
            <ScrollArea className="h-[calc(100vh-380px)]">
              <div className="space-y-2 pr-4">
                {pokemonWithEvolutions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No se encontraron Pokémon
                  </div>
                ) : (
                  pokemonWithEvolutions.map((pokemon, index) => (
                    <motion.div
                      key={pokemon.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.02, duration: 0.2 }}
                    >
                      <Card className="overflow-hidden">
                        <CardContent className="p-3">
                          <div className="flex items-center gap-3">
                            {/* Pokemon Number */}
                            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                              <span className="text-xs font-mono text-muted-foreground">
                                #{pokemon.id.toString().padStart(3, '0')}
                              </span>
                            </div>
                            
                            {/* Pokemon Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-medium text-sm">{pokemon.name}</span>
                                <ArrowRight className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                                <span className="text-sm text-primary font-medium">{pokemon.evolvesTo}</span>
                              </div>
                              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                                {pokemon.method}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))
                )}
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
