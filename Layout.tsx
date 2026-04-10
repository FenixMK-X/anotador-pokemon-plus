import { motion } from 'framer-motion';
import { Sparkles, Eye } from 'lucide-react';
import { Ability } from '@/data/abilities';
import { cn } from '@/lib/utils';

interface AbilityCardProps {
  ability: Ability;
}

export function AbilityCard({ ability }: AbilityCardProps) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      className={cn(
        "glass-card p-4 space-y-2",
        ability.isHidden && "border-l-4 border-l-primary"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={18} className="text-primary flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-sm">{ability.nameEs}</h3>
            <p className="text-xs text-muted-foreground">{ability.name}</p>
          </div>
        </div>
        {ability.isHidden && (
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs">
            <Eye size={12} />
            <span>Oculta</span>
          </div>
        )}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {ability.description}
      </p>
    </motion.div>
  );
}
