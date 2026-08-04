import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Nature } from '@/types/megalocker';
import { NATURES } from '@/data/initialData';
import { cn } from '@/lib/utils';

// Orden de las stats en filas (baja ↓) y columnas (sube ↑)
const STATS = ['Ataque', 'Defensa', 'At. Esp.', 'Def. Esp.', 'Velocidad'] as const;

interface NatureTableProps {
  searchQuery: string;
}

export function NatureTable({ searchQuery }: NatureTableProps) {
  // Mapa "statUp|statDown" -> naturaleza, y neutrales para la diagonal
  const { grid, neutrals } = useMemo(() => {
    const grid = new Map<string, Nature>();
    const neutrals: Nature[] = [];
    for (const nature of NATURES) {
      if (nature.statUp && nature.statDown) {
        grid.set(`${nature.statUp}|${nature.statDown}`, nature);
      } else {
        neutrals.push(nature);
      }
    }
    return { grid, neutrals };
  }, []);

  const query = searchQuery.trim().toLowerCase();

  const matches = (nature: Nature) =>
    !query ||
    nature.name.toLowerCase().includes(query) ||
    nature.nameEs.toLowerCase().includes(query) ||
    nature.statUp?.toLowerCase().includes(query) ||
    nature.statDown?.toLowerCase().includes(query);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="glass-card p-2 overflow-x-auto"
    >
      <div className="min-w-[400px]">
        {/* Cabecera: columnas = stat que SUBE */}
        <div className="grid grid-cols-[68px_repeat(5,1fr)] gap-1 mb-1">
          <div className="flex flex-col items-center justify-center text-[8px] leading-tight text-muted-foreground text-center rounded-md bg-muted/40 py-1">
            <span className="flex items-center gap-0.5 text-success"><ArrowUp size={9} /> Sube</span>
            <span className="flex items-center gap-0.5 text-danger"><ArrowDown size={9} /> Baja</span>
          </div>
          {STATS.map((stat) => (
            <div
              key={stat}
              className="flex items-center justify-center gap-0.5 text-[10px] font-semibold text-success bg-success/10 border border-success/20 rounded-md py-1.5 whitespace-nowrap"
            >
              {stat} <ArrowUp size={10} />
            </div>
          ))}
        </div>

        {/* Filas: stat que BAJA */}
        {STATS.map((statDown, rowIndex) => (
          <div key={statDown} className="grid grid-cols-[68px_repeat(5,1fr)] gap-1 mb-1 last:mb-0">
            <div className="flex items-center justify-center gap-0.5 text-[10px] font-semibold text-danger bg-danger/10 border border-danger/20 rounded-md py-1.5 whitespace-nowrap">
              {statDown} <ArrowDown size={10} />
            </div>
            {STATS.map((statUp, colIndex) => {
              const isDiagonal = rowIndex === colIndex;
              const nature = isDiagonal
                ? neutrals[rowIndex]
                : grid.get(`${statUp}|${statDown}`);

              if (!nature) {
                return <div key={statUp} className="rounded-md bg-muted/20 min-h-[40px]" />;
              }

              const isMatch = matches(nature);
              const isDimmed = query && !isMatch;

              return (
                <motion.div
                  key={statUp}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: isDimmed ? 0.25 : 1, scale: 1 }}
                  transition={{ delay: 0.2 + (rowIndex * 5 + colIndex) * 0.008 }}
                  className={cn(
                    'rounded-md border px-0.5 py-1 text-center min-h-[40px] flex flex-col items-center justify-center transition-shadow',
                    isDiagonal
                      ? 'bg-muted/40 border-border text-muted-foreground'
                      : 'bg-card border-border/60 hover:border-primary/40',
                    query && isMatch && 'ring-2 ring-primary border-primary shadow-[0_0_12px_hsl(var(--primary)/0.35)]'
                  )}
                >
                  <span className={cn('text-[10px] font-semibold leading-tight whitespace-nowrap', !isDiagonal && 'text-foreground')}>
                    {nature.nameEs}
                  </span>
                  <span className="text-[8px] text-muted-foreground leading-tight flex items-center gap-0.5 whitespace-nowrap">
                    {isDiagonal && <Minus size={7} />}
                    {nature.name}
                  </span>
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
