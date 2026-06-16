 import { useState, useMemo } from 'react';
 import { Layout } from '@/components/Layout';
 import { Input } from '@/components/ui/input';
 import { Badge } from '@/components/ui/badge';
 import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
 import { Search, Sparkles, ChevronRight, Filter } from 'lucide-react';
 import { pokemonEvolutions, generationNames } from '@/data/pokemonEvolutions';
 import { motion, AnimatePresence } from 'framer-motion';
 import { cn } from '@/lib/utils';
 
 const genColors: Record<number, string> = {
   1: 'from-red-500/20 to-red-600/10 border-red-500/30',
   2: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30',
   3: 'from-emerald-500/20 to-emerald-600/10 border-emerald-500/30',
   4: 'from-blue-500/20 to-blue-600/10 border-blue-500/30',
   5: 'from-gray-500/20 to-gray-600/10 border-gray-500/30',
   6: 'from-pink-500/20 to-pink-600/10 border-pink-500/30',
   7: 'from-orange-500/20 to-orange-600/10 border-orange-500/30',
   8: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
 };
 
 const genBadgeColors: Record<number, string> = {
   1: 'bg-red-500/20 text-red-400 border-red-500/30',
   2: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
   3: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
   4: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
   5: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
   6: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
   7: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
   8: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
 };
 
 export default function PokedexPage() {
   const [searchTerm, setSearchTerm] = useState('');
   const [selectedGen, setSelectedGen] = useState<number | null>(null);
 
   const filteredPokemon = useMemo(() => {
     let result = pokemonEvolutions.filter(p => p.evolvesTo);
     
     if (selectedGen !== null) {
       result = result.filter(p => p.generation === selectedGen);
     }
     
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
 
   return (
     <Layout>
       <div className="flex flex-col h-[calc(100vh-120px)]">
         {/* Hero Header */}
         <motion.div 
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           className="relative overflow-hidden rounded-2xl mx-4 mt-4 mb-4"
         >
           <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-primary/10" />
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.3),transparent_50%)]" />
           <div className="relative px-5 py-6">
             <div className="flex items-center gap-3 mb-2">
               <div className="p-2.5 rounded-xl bg-primary/20 backdrop-blur-sm border border-primary/30">
                 <Sparkles className="h-5 w-5 text-primary" />
               </div>
               <div>
                 <h1 className="text-xl font-bold text-foreground">Guía de Evoluciones</h1>
                 <p className="text-xs text-muted-foreground">Generaciones 1-8 • Sin legendarios</p>
               </div>
             </div>
             <div className="flex items-center gap-2 mt-3">
               <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                 {filteredPokemon.length} evoluciones
               </Badge>
               <Badge variant="outline" className="text-xs text-muted-foreground">
                 v3.5
               </Badge>
             </div>
           </div>
         </motion.div>
 
         {/* Search Bar */}
         <div className="px-4 mb-3">
           <div className="relative">
             <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
             <Input
               placeholder="Buscar por nombre o método..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="pl-10 h-11 bg-card/50 border-border/50 rounded-xl focus:border-primary/50 focus:ring-primary/20"
             />
           </div>
         </div>
 
         {/* Generation Filter Pills */}
         <div className="px-4 mb-3">
           <div className="flex items-center gap-2 mb-2">
             <Filter className="h-3.5 w-3.5 text-muted-foreground" />
             <span className="text-xs text-muted-foreground font-medium">Filtrar por generación</span>
           </div>
           <ScrollArea className="w-full">
             <div className="flex gap-2 pb-2">
               <button
                 onClick={() => setSelectedGen(null)}
                 className={cn(
                   "px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap",
                   selectedGen === null
                     ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                     : "bg-muted/50 text-muted-foreground hover:bg-muted"
                 )}
               >
                 Todas
               </button>
               {Object.entries(generationNames).map(([gen, name]) => (
                 <button
                   key={gen}
                   onClick={() => setSelectedGen(parseInt(gen))}
                   className={cn(
                     "px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap",
                     selectedGen === parseInt(gen)
                       ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                       : "bg-muted/50 text-muted-foreground hover:bg-muted"
                   )}
                 >
                   Gen {gen}
                 </button>
               ))}
             </div>
             <ScrollBar orientation="horizontal" className="h-1" />
           </ScrollArea>
         </div>
 
         {/* Pokemon List */}
         <ScrollArea className="flex-1 px-4">
           <AnimatePresence mode="popLayout">
             {filteredPokemon.length === 0 ? (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="flex flex-col items-center justify-center py-16 text-center"
               >
                 <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mb-4">
                   <Search className="h-6 w-6 text-muted-foreground" />
                 </div>
                 <p className="text-muted-foreground font-medium">No se encontraron Pokémon</p>
                 <p className="text-xs text-muted-foreground/60 mt-1">Intenta con otro término de búsqueda</p>
               </motion.div>
             ) : (
               <div className="space-y-2 pb-4">
                 {filteredPokemon.map((pokemon, index) => (
                   <motion.div
                     key={pokemon.id}
                     layout
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     exit={{ opacity: 0, scale: 0.95 }}
                     transition={{ delay: Math.min(index * 0.015, 0.3), duration: 0.2 }}
                   >
                     <div className={cn(
                       "relative overflow-hidden rounded-xl border bg-gradient-to-br p-3.5 transition-all hover:scale-[1.02] hover:shadow-lg",
                       genColors[pokemon.generation]
                     )}>
                       <div className="flex items-center gap-3">
                         {/* Pokemon Number Badge */}
                         <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-background/50 backdrop-blur-sm border border-border/50 flex items-center justify-center">
                           <span className="text-xs font-bold font-mono text-foreground">
                             #{pokemon.id.toString().padStart(3, '0')}
                           </span>
                         </div>
                         
                         {/* Pokemon Info */}
                         <div className="flex-1 min-w-0">
                           <div className="flex items-center gap-1.5 flex-wrap">
                             <span className="font-semibold text-sm text-foreground">{pokemon.name}</span>
                             <ChevronRight className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                             <span className="text-sm text-primary font-semibold">{pokemon.evolvesTo}</span>
                           </div>
                           <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                             {pokemon.method}
                           </p>
                         </div>
 
                         {/* Gen Badge */}
                         <Badge 
                           variant="outline" 
                           className={cn(
                             "text-[10px] font-bold flex-shrink-0",
                             genBadgeColors[pokemon.generation]
                           )}
                         >
                           G{pokemon.generation}
                         </Badge>
                       </div>
                     </div>
                   </motion.div>
                 ))}
               </div>
             )}
           </AnimatePresence>
         </ScrollArea>
       </div>
     </Layout>
   );
 }
