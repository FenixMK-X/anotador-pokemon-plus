import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Map as MapIcon } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { Layout } from '@/components/Layout';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Battle } from '@/types/megalocker';
import { cn } from '@/lib/utils';

export default function RegionsPage() {
  const { regions, battles, isLoading } = useMegalocker();
  const { isDesktop, isWeb } = useViewMode();

  const battlesByRegion = useMemo(() => {
    const map = new Map<string, Battle[]>();
    for (const b of battles) {
      const list = map.get(b.regionId);
      if (list) list.push(b);
      else map.set(b.regionId, [b]);
    }
    return map;
  }, [battles]);

  const activeRegionId = useMemo(() => {
    for (const r of regions) {
      const list = battlesByRegion.get(r.id) ?? [];
      const done = list.filter((b) => b.completed).length;
      if (list.length > 0 && done < list.length) {
        return r.id;
      }
    }
    return null;
  }, [regions, battlesByRegion]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Layout>
      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between gap-3 flex-wrap"
        >
          <div>
            <div className="flex items-center gap-2.5">
              <MapIcon className="text-primary" size={22} />
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-white">
                Regiones
              </h1>
            </div>
            <p className="text-muted-foreground text-xs mt-1">
              Selecciona una región para ver y registrar sus combates y rutas
            </p>
          </div>
          <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-xl bg-[#111116] border border-white/[0.08] text-muted-foreground">
            {regions.length} regiones
          </span>
        </motion.div>

        {regions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#111116] flex items-center justify-center border border-white/[0.08]">
              <MapIcon className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <p className="text-muted-foreground font-medium text-base">No hay regiones disponibles</p>
            <p className="text-xs text-muted-foreground/60 max-w-xs">
              Las regiones se cargan junto con tu partida. Importá un guardado o reiniciá el reto desde Ajustes.
            </p>
          </div>
        ) : (
          <div
            className={cn(
              'grid gap-3.5',
              isDesktop ? 'grid-cols-3' : isWeb ? 'grid-cols-2' : 'grid-cols-1'
            )}
          >
            {regions.map((region, index) => (
              <motion.div
                key={region.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index, 8) * 0.03 }}
              >
                <RegionCard
                  region={region}
                  battles={battlesByRegion.get(region.id) ?? []}
                  isActive={region.id === activeRegionId}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
