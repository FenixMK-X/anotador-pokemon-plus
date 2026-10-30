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

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4"
        >
          <div className="flex items-center gap-3 mb-2">
            <MapIcon className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Regiones</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Selecciona una región para ver sus combates
          </p>
        </motion.div>

        {/* Regions List */}
        <div className="space-y-3">
          {regions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center space-y-3"
            >
              <div className="w-20 h-20 rounded-full bg-black/10 flex items-center justify-center mb-2 border border-white/5">
                <MapIcon className="h-10 w-10 text-muted-foreground/50" />
              </div>
              <p className="text-muted-foreground font-medium text-lg">No hay regiones disponibles</p>
              <p className="text-sm text-muted-foreground/60 max-w-xs">
                Las regiones se cargan junto con tu partida. Importá un guardado o reiniciá el reto desde Ajustes.
              </p>
            </motion.div>
          ) : (
            regions.map((region, index) => (
              <motion.div
                key={region.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index, 8) * 0.05 }}
              >
                <RegionCard 
                  region={region} 
                  battles={battlesByRegion.get(region.id) ?? []} 
                />
              </motion.div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
