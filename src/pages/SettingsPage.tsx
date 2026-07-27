import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Settings, RotateCcw, AlertTriangle, Heart, Zap, Download, Upload, FileDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { LoadingScreen } from '@/components/LoadingScreen';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { INITIAL_GLOBAL_LIVES, INITIAL_REGION_LIVES } from '@/types/megalocker';

export default function SettingsPage() {
  const { globalState, regions, battles, resetAll, isLoading, exportData, importData } = useMegalocker();
  const navigate = useNavigate();
  const [isResetting, setIsResetting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const handleExport = async () => {
    const dataString = await exportData();
    if (!dataString) {
      toast.error('Error al exportar los datos');
      return;
    }
    const blob = new Blob([dataString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `megalocker-save-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success('Partida exportada correctamente', { icon: '💾' });
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        const success = await importData(content);
        if (success) {
          toast.success('Partida importada correctamente', { icon: '✅' });
          setTimeout(() => window.location.reload(), 1500); // Reload to ensure all state is clean
        } else {
          toast.error('Archivo de guardado inválido o corrupto', { icon: '❌' });
        }
      }
    };
    reader.readAsText(file);
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReset = async () => {
    setIsResetting(true);
    await resetAll();
    setIsResetting(false);
    navigate('/');
  };

  const completedBattles = battles.filter(b => b.completed).length;
  const totalLivesLost = INITIAL_GLOBAL_LIVES - globalState.totalLives;
  const regionLivesLost = regions.reduce(
    (acc, r) => acc + (r.startingLives - r.remainingLives), 
    0
  );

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
            <Settings className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Ajustes</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Configuración y estadísticas del reto
          </p>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <Zap size={18} className="text-primary" />
            Estadísticas del Reto
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-foreground">
                {completedBattles}
              </div>
              <div className="text-xs text-muted-foreground">Combates ganados</div>
            </div>
            
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-foreground">
                {battles.length - completedBattles}
              </div>
              <div className="text-xs text-muted-foreground">Combates restantes</div>
            </div>
            
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-danger">
                {regionLivesLost}
              </div>
              <div className="text-xs text-muted-foreground">Vidas región perdidas</div>
            </div>
            
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-danger">
                {totalLivesLost}
              </div>
              <div className="text-xs text-muted-foreground">Vidas globales perdidas</div>
            </div>
          </div>
        </motion.div>

        {/* Rules Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <Heart size={18} className="text-accent" />
            Reglas del Megalocker
          </h2>
          
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">1.</span>
              <span>Inicias con <strong>{INITIAL_GLOBAL_LIVES} vidas globales</strong> y <strong>{INITIAL_REGION_LIVES} vidas por región</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">2.</span>
              <span>Al perder un combate, primero se descuentan las <strong>vidas de la región</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">3.</span>
              <span>Cuando una región llega a 0, se descuentan las <strong>vidas globales</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">4.</span>
              <span>El Megalocker se pierde cuando las <strong>vidas globales llegan a 0</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">5.</span>
              <span>Debes respetar los <strong>niveles máximos</strong> indicados en cada combate.</span>
            </li>
          </ul>
        </motion.div>

        {/* Install PWA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
            <Download size={18} className="text-success" />
            Instalar App
          </h2>
          
          <p className="text-sm text-muted-foreground mb-4">
            Instala la app en tu dispositivo para acceso rápido y uso offline.
          </p>
          
          <Link to="/install">
            <Button className="w-full bg-success hover:bg-success/90 text-success-foreground">
              <Download size={18} className="mr-2" />
              Ver instrucciones de instalación
            </Button>
          </Link>
        </motion.div>

        {/* Data Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card p-4 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <FileDown size={18} className="text-primary" />
            Gestión de Datos
          </h2>
          
          <p className="text-sm text-muted-foreground mb-2">
            Crea una copia de seguridad de tu partida o carga una anterior.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={handleExport}
              className="w-full bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30"
              variant="outline"
            >
              <Download size={16} className="mr-2" />
              Exportar
            </Button>
            
            <input 
              type="file" 
              accept=".json" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImport}
            />
            <Button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30"
              variant="outline"
            >
              <Upload size={16} className="mr-2" />
              Importar
            </Button>
          </div>
        </motion.div>

        {/* Reset Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
            <RotateCcw size={18} className="text-warning" />
            Reiniciar Reto
          </h2>
          
          <p className="text-sm text-muted-foreground mb-4">
            Esto reiniciará todas las vidas, regiones y combates a su estado inicial.
          </p>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="destructive" 
                className="w-full"
                disabled={isResetting}
              >
                <AlertTriangle size={18} className="mr-2" />
                {isResetting ? 'Reiniciando...' : 'Reiniciar Todo'}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-card border-border">
              <AlertDialogHeader>
                <AlertDialogTitle className="font-display">
                  ¿Reiniciar el Megalocker?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Esta acción no se puede deshacer. Se perderá todo el progreso actual 
                  incluyendo combates completados y vidas perdidas.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-secondary border-border">
                  Cancelar
                </AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleReset}
                  className="bg-destructive text-destructive-foreground"
                >
                  Sí, reiniciar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-muted-foreground pb-4"
        >
          <p>Megalocker Tracker v9.5</p>
import { useRef } from 'react';
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-foreground">
                {completedBattles}
              </div>
              <div className="text-xs text-muted-foreground">Combates ganados</div>
            </div>
            
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-foreground">
                {battles.length - completedBattles}
              </div>
              <div className="text-xs text-muted-foreground">Combates restantes</div>
            </div>
            
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-danger">
                {regionLivesLost}
              </div>
              <div className="text-xs text-muted-foreground">Vidas región perdidas</div>
            </div>
            
            <div className="glass-card p-3 text-center">
              <div className="text-2xl font-display font-bold text-danger">
                {totalLivesLost}
              </div>
              <div className="text-xs text-muted-foreground">Vidas globales perdidas</div>
            </div>
          </div>
        </motion.div>

        {/* Rules Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <Heart size={18} className="text-accent" />
            Reglas del Megalocker
          </h2>
          
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">1.</span>
              <span>Inicias con <strong>{INITIAL_GLOBAL_LIVES} vidas globales</strong> y <strong>{INITIAL_REGION_LIVES} vidas por región</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">2.</span>
              <span>Al perder un combate, primero se descuentan las <strong>vidas de la región</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">3.</span>
              <span>Cuando una región llega a 0, se descuentan las <strong>vidas globales</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">4.</span>
              <span>El Megalocker se pierde cuando las <strong>vidas globales llegan a 0</strong>.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-0.5">5.</span>
              <span>Debes respetar los <strong>niveles máximos</strong> indicados en cada combate.</span>
            </li>
          </ul>
        </motion.div>

        {/* Install PWA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
            <Download size={18} className="text-success" />
            Instalar App
          </h2>
          
          <p className="text-sm text-muted-foreground mb-4">
            Instala la app en tu dispositivo para acceso rápido y uso offline.
          </p>
          
          <Link to="/install">
            <Button className="w-full bg-success hover:bg-success/90 text-success-foreground">
              <Download size={18} className="mr-2" />
              Ver instrucciones de instalación
            </Button>
          </Link>
        </motion.div>

        {/* Data Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card p-4 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <FileDown size={18} className="text-primary" />
            Gestión de Datos
          </h2>
          
          <p className="text-sm text-muted-foreground mb-2">
            Crea una copia de seguridad de tu partida o carga una anterior.
          </p>

          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={handleExport}
              className="w-full bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30"
              variant="outline"
            >
              <Download size={16} className="mr-2" />
              Exportar
            </Button>
            
            <input 
              type="file" 
              accept=".json" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImport}
            />
            <Button 
              onClick={() => fileInputRef.current?.click()}
              className="w-full bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30"
              variant="outline"
            >
              <Upload size={16} className="mr-2" />
              Importar
            </Button>
          </div>
        </motion.div>

        {/* Reset Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2 mb-4">
            <RotateCcw size={18} className="text-warning" />
            Reiniciar Reto
          </h2>
          
          <p className="text-sm text-muted-foreground mb-4">
            Esto reiniciará todas las vidas, regiones y combates a su estado inicial.
          </p>
          
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button 
                variant="destructive" 
                className="w-full"
                disabled={isResetting}
              >
                <AlertTriangle size={18} className="mr-2" />
                {isResetting ? 'Reiniciando...' : 'Reiniciar Todo'}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="bg-card border-border">
              <AlertDialogHeader>
                <AlertDialogTitle className="font-display">
                  ¿Reiniciar el Megalocker?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Esta acción no se puede deshacer. Se perderá todo el progreso actual 
                  incluyendo combates completados y vidas perdidas.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="bg-secondary border-border">
                  Cancelar
                </AlertDialogCancel>
                <AlertDialogAction 
                  onClick={handleReset}
                  className="bg-destructive text-destructive-foreground"
                >
                  Sí, reiniciar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </motion.div>

        {/* App Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-center text-xs text-muted-foreground pb-4"
        >
          <p>Megalocker Tracker v9.5</p>
          <p className="mt-1">100% Offline • Datos guardados localmente</p>
        </motion.div>
      </div>
    </Layout>
  );
}
