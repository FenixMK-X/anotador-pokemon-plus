import { useState, useMemo, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, Users, ChevronDown, ChevronUp } from 'lucide-react';
import type { Ability } from '@/data/abilities.types';
import { cn } from '@/lib/utils';

interface AbilityCardProps {
  ability: Ability;
}

export const AbilityCard = memo(function AbilityCard({ ability }: AbilityCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [pokedexData, setPokedexData] = useState<import('@/data/pokedex.types').PokemonFullData[]>([]);

  useEffect(() => {
    import('@/data/pokedex').then(mod => setPokedexData(mod.pokedex));
  }, []);

  // Normalizar el nombre para compararlo con el pokedex
  const normalizedAbilityName = ability.name.toLowerCase().replace(/\s+/g, '-');

  const pokemonWithAbility = useMemo(() => {
    if (!expanded) return [];
    return pokedexData.filter(p => 
      p.abilities.some(a => a.name.toLowerCase() === normalizedAbilityName)
    );
  }, [expanded, normalizedAbilityName, pokedexData]);

  return (
    <motion.div
      layout
      className={cn(
        "glass-card p-4 space-y-2 transition-all",
        ability.isHidden && "border-l-4 border-l-primary"
      )}
    >
      <div 
        className="flex items-start justify-between gap-2 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-primary flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-sm">{ability.nameEs}</h3>
            <p className="text-xs text-muted-foreground">{ability.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {ability.isHidden && (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs">
              <Eye size={12} />
              <span>Oculta</span>
            </div>
          )}
          {expanded ? <ChevronUp size={16} className="text-muted-foreground" /> : <ChevronDown size={16} className="text-muted-foreground" />}
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground leading-relaxed">
        {ability.description}
      </p>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-3 mt-3 border-t border-white/10">
              <div className="flex items-center gap-1.5 mb-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                <Users size={14} />
                Pokémon con esta habilidad ({pokemonWithAbility.length})
              </div>
              
              {pokemonWithAbility.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                  {pokemonWithAbility.map(p => {
                    const ab = p.abilities.find(a => a.name.toLowerCase() === normalizedAbilityName);
                    const isHiddenOnThisPoke = ab?.isHidden;
                    return (
                      <div 
                        key={p.id} 
                        className={cn(
                          "px-2 py-1 rounded text-[10px] font-semibold border flex items-center gap-1",
                          isHiddenOnThisPoke 
                            ? "bg-purple-500/10 border-purple-500/30 text-purple-300"
                            : "bg-white/5 border-white/10 text-gray-300"
                        )}
                      >
                        <span className="opacity-50">#{p.id.toString().padStart(3, '0')}</span>
                        {p.name}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground italic">Ningún Pokémon registrado posee esta habilidad o no coincide el nombre en inglés.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});
