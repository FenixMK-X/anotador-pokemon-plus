import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Map as MapIcon } from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Battle } from '@/types/megalocker';

export default function RegionsPage() {
  const { regions, battles, isLoading } = useMegalocker();

  // Group battles by region once (memoized) instead of filtering per card
  const battlesByRegion = useMemo(() => {
    const map = new Map<string, Battle[]>();
    for (const b of battles) {
      const list = map.get(b.regionId);
      if (list) list.push(b);
      else map.set(b.regionId, [b]);
    }
    return map;
  }, [battles]);

  // Find currently active region (first region with remaining uncompleted battles)
  const activeRegionId = useMemo(() => {
    for (const r of regions) {
      const list = battlesByRegion.get(r.id) ?? [];
      const done = list.filter(b => b.completed).length;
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
      <div className="p-4 space-y-5">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-2"
        >
          <div className="flex items-center gap-2.5 mb-1">
            <MapIcon className="text-primary" size={24} />
            <h1 className="font-display text-2xl font-bold tracking-tight">Regiones</h1>
          </div>
          <p className="text-muted-foreground text-xs">
            Selecciona una región para ver y registrar sus combates
          </p>
        </motion.div>

        {/* Regions Responsive Grid */}
        <div>
          {regions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center space-y-3"
            >
              <div className="w-16 h-16 rounded-full bg-black/10 flex items-center justify-center mb-2 border border-white/5">
                <MapIcon className="h-8 w-8 text-muted-foreground/50" />
              </div>
              <p className="text-muted-foreground font-medium text-base">No hay regiones disponibles</p>
              <p className="text-xs text-muted-foreground/60 max-w-xs">
                Las regiones se cargan junto con tu partida. Importá un guardado o reiniciá el reto desde Ajustes.
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {regions.map((region, index) => (
                <motion.div
                  key={region.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index, 8) * 0.04 }}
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
      </div>
    </Layout>
  );
}
