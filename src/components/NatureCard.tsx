import { memo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Nature } from '@/types/megalocker';

interface NatureCardProps {
  nature: Nature;
}

export const NatureCard = memo(function NatureCard({ nature }: NatureCardProps) {
  const isNeutral = !nature.statUp && !nature.statDown;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display font-bold text-lg">{nature.nameEs}</h3>
          <p className="text-sm text-muted-foreground">{nature.name}</p>
        </div>
        
        <div className="flex flex-col gap-1 items-end">
          {isNeutral ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Minus size={16} />
              <span className="text-sm">Neutral</span>
            </div>
          ) : (
            <>
              {nature.statUp && (
                <div className="flex items-center gap-2 text-success">
                  <ArrowUp size={16} />
                  <span className="text-sm font-medium">{nature.statUp}</span>
                </div>
              )}
              {nature.statDown && (
                <div className="flex items-center gap-2 text-danger">
                  <ArrowDown size={16} />
                  <span className="text-sm font-medium">{nature.statDown}</span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
});
