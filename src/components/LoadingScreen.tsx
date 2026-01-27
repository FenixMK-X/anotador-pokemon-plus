import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="text-5xl">⚡</div>
        <h1 className="font-display text-2xl font-bold text-primary">Megalocker</h1>
        <Loader2 className="animate-spin text-primary" size={24} />
        <p className="text-muted-foreground text-sm">Cargando datos...</p>
      </motion.div>
    </div>
  );
}
