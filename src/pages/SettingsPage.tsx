import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Settings, RotateCcw, AlertTriangle, Heart, Zap, Download, Upload, FileDown, RefreshCw, Dice5, Trash2, Swords, Monitor } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { Layout } from '@/components/Layout';
import { ViewModeSwitcher } from '@/components/ViewModeSwitcher';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { APP_VERSION } from '@/lib/version';
import { checkForUpdate, isUpdaterSupported, openApkDownload } from '@/lib/appUpdater';
import {
  isNativePlatform,
  generateSaveFilename,
  saveToFile,
  getCurrentSaveFilename,
  setCurrentSaveFilename,
  clearCurrentSaveFilename,
} from '@/lib/nativeSaveManager';
import { SaveListModal } from '@/components/SaveListModal';

export default function SettingsPage() {
  const { globalState, regions, battles, resetAll, isLoading, exportData, importData, toggleCombat, randomizerData, toggleRandomizerActive, clearRandomizerLog } = useMegalocker();
  const { mode, preference, autoMode } = useViewMode();
  const navigate = useNavigate();
  const [isResetting, setIsResetting] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileHandleRef = useRef<FileSystemFileHandle | null>(null);

  const [checkingUpdate, setCheckingUpdate] = useState(false);

  if (isLoading || !globalState) {
    return <LoadingScreen />;
  }

  const handleExport = async () => {
    const dataString = await exportData();
    if (!dataString) {
      toast.error('Error al exportar los datos');
      return;
    }

    // ── APK: guardar en carpeta persistente del dispositivo ──
    if (isNativePlatform()) {
      try {
        let filename = getCurrentSaveFilename();
        if (!filename) {
          const regionName = globalState.gameMode === 'unilocker'
            ? regions.find(r => r.id === globalState.selectedRegionId)?.name
            : undefined;
          filename = generateSaveFilename(globalState.gameMode, regionName);
          setCurrentSaveFilename(filename);
        }
        await saveToFile(filename, dataString);
        toast.success(`Partida guardada: ${filename}`, { icon: '💾', duration: 3000 });
      } catch (err: unknown) {
        const e = err as { message?: string };
        toast.error(`Error nativo: ${e.message || 'Desconocido'}`, { duration: 6000 });
        console.error("Native save failed", err);
      }
      return; // Si es nativo, termine como termine, salimos de la función.
    }

    // ── Web: comportamiento original ──
    try {
      if ('showSaveFilePicker' in window) {
        if (!fileHandleRef.current) {
          fileHandleRef.current = await (window as unknown as { showSaveFilePicker: (options?: unknown) => Promise<FileSystemFileHandle> }).showSaveFilePicker({
            suggestedName: 'megalocker-save.json',
            types: [{
              description: 'JSON File',
              accept: { 'application/json': ['.json'] },
            }],
          });
        }
        
        const writable = await fileHandleRef.current.createWritable();
        await writable.write(dataString);
        await writable.close();
        toast.success('Partida guardada correctamente', { icon: '💾' });
      } else {
        // Fallback tradicional
        const blob = new Blob([dataString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'megalocker-save.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast.success('Partida exportada correctamente', { icon: '💾' });
      }
    } catch (err: unknown) {
      if ((err as { name?: string }).name !== 'AbortError') {
        toast.error('Error al guardar el archivo');
        console.error(err);
      }
    }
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

  // Importar desde el modal nativo (APK)
  const handleNativeImport = async (jsonString: string) => {
    const success = await importData(jsonString);
    if (success) {
      toast.success('Partida importada correctamente', { icon: '✅' });
      setTimeout(() => window.location.reload(), 1500);
    } else {
      toast.error('Archivo de guardado inválido o corrupto', { icon: '❌' });
    }
  };

  const handleReset = async () => {
    setIsResetting(true);
    clearCurrentSaveFilename(); // Limpiar el nombre de guardado actual al resetear
    await resetAll();
    setIsResetting(false);
    navigate('/');
  };

  const handleForceUpdate = async () => {
    // En el APK de Android: buscar una versión nueva en GitHub Releases.
    if (isUpdaterSupported()) {
      setCheckingUpdate(true);
      try {
        const result = await checkForUpdate();
        if (result.status === 'update-available') {
          toast.success(`Nueva versión ${result.info.latest} disponible`, {
            description: `Tenés la ${result.info.current}. Se instala encima y tus partidas se conservan.`,
            action: { label: 'Descargar', onClick: () => openApkDownload(result.info.downloadUrl) },
            duration: 15000,
          });
        } else if (result.status === 'up-to-date') {
          toast.success(`Ya tenés la última versión (${result.current})`);
        } else {
          toast.error('No se pudo buscar actualizaciones', { description: result.reason });
        }
      } finally {
        setCheckingUpdate(false);
      }
      return;
    }

    // En la web (PWA): forzar la descarga de la nueva versión del Service Worker.
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(function(registrations) {
        for(const registration of registrations) {
          registration.unregister();
        }
        window.location.reload();
      });
    } else {
      window.location.reload();
    }
  };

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





        {/* Entorno de Interfaz (PC / Navegador Web / Celular) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card-elevated p-4 sm:p-5 space-y-3 border-primary/25"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h2 className="font-display font-bold text-base text-white flex items-center gap-2">
                <Monitor size={18} className="text-primary" />
                Entorno de Interfaz
              </h2>
              <p className="text-xs text-muted-foreground">
                Cambiá entre <strong>PC</strong> (sidebar + doble panel), <strong>Web</strong> (barra superior horizontal) y <strong>Móvil</strong> (dock inferior táctil).
              </p>
            </div>
            <ViewModeSwitcher />
          </div>
          <p className="text-[11px] text-muted-foreground pt-2 border-t border-white/[0.06]">
            Modo activo:{' '}
            <strong className="text-primary uppercase">{mode === 'desktop' ? 'PC Escritorio' : mode === 'web' ? 'Navegador Web' : 'Celular'}</strong>
            {preference === 'auto'
              ? ` (automático según tu pantalla: ${autoMode})`
              : ' (fijado manualmente — tocá "Auto" para detección automática)'}
          </p>
        </motion.div>

        {/* Combat Setting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Swords size={18} className="text-primary" />
              Combate con amigos (Showdown)
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer" 
                checked={globalState.enableCombat === true}
                onChange={(e) => toggleCombat(e.target.checked)}
              />
              <div className="w-11 h-6 bg-black/40 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary border border-white/10"></div>
            </label>
          </h2>
          <p className="text-sm text-muted-foreground">
            Apagado por defecto. Activalo cuando quieras combatir con un amigo: muestra la pestaña Combate para copiar tu equipo y abrir la sala de Pokémon Showdown (oficial o el servidor propio).
          </p>
        </motion.div>

        {/* Randomizer Log Settings */}
        {randomizerData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card p-4 space-y-4 border-amber-500/20"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Dice5 size={18} className="text-amber-400" />
                <h2 className="font-display font-semibold text-lg">Filtro Randomizer</h2>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  className="sr-only peer" 
                  checked={randomizerData.active ?? false}
                  onChange={(e) => toggleRandomizerActive(e.target.checked)}
                />
                <div className="w-11 h-6 bg-black/40 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500 border border-white/10"></div>
              </label>
            </div>

            <div className="flex items-center justify-between bg-amber-500/10 p-3 rounded-xl border border-amber-500/20">
              <div className="text-sm">
                <span className="font-medium text-amber-200 block">Log cargado en Pokédex</span>
                <span className="text-xs text-muted-foreground">Filtrando encuentros salvajes</span>
              </div>
              <Badge variant="outline" className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs font-bold px-2.5 py-1">
                {randomizerData.wildEncounters.length} Pokémon
              </Badge>
            </div>

            <Button
              variant="destructive"
              size="sm"
              className="w-full bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30"
              onClick={async () => {
                await clearRandomizerLog();
                toast.success('Log del Randomizer eliminado. La Pokédex volvió a su estado normal.', { icon: '🗑️' });
              }}
            >
              <Trash2 size={14} className="mr-2" />
              Eliminar Log del Randomizer
            </Button>
          </motion.div>
        )}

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

        {/* Force Update PWA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
          className="glass-card p-4 space-y-4"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <RefreshCw size={18} className="text-blue-500" />
            Forzar Actualización
          </h2>
          
          <p className="text-sm text-muted-foreground mb-2">
            Si la app no muestra los últimos cambios publicados, usa este botón para forzar la descarga de la nueva versión.
          </p>

          <Button 
            onClick={handleForceUpdate}
            disabled={checkingUpdate}
            className="w-full bg-blue-500/20 text-blue-500 hover:bg-blue-500/30 border border-blue-500/30"
            variant="outline"
          >
            <RefreshCw size={16} className={checkingUpdate ? 'mr-2 animate-spin' : 'mr-2'} />
            {checkingUpdate ? 'Buscando…' : 'Buscar y Forzar Actualización'}
          </Button>
        </motion.div>

        {/* Floating Bubble Management */}
        {isNativePlatform() && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.33 }}
            className="glass-card p-4 space-y-4"
          >
            <h2 className="font-display font-semibold text-lg flex items-center gap-2">
              <RefreshCw size={18} className="text-pink-500" />
              Burbuja Flotante
            </h2>
            
            <p className="text-sm text-muted-foreground mb-2">
              Muestra tus vidas actuales en una burbuja mientras juegas.
            </p>

            <Button 
              onClick={async () => {
                const { hasPermission } = await import('@/lib/floatingBubble').then(m => m.bubble.checkPermission());
                if (hasPermission) {
                  toast.success('El permiso ya está otorgado. La burbuja aparecerá al minimizar la app.');
                } else {
                  import('@/lib/floatingBubble').then(m => m.bubble.requestPermission());
                }
              }}
              className="w-full bg-pink-500/20 text-pink-500 hover:bg-pink-500/30 border border-pink-500/30"
              variant="outline"
            >
              Otorgar Permiso de Burbuja
            </Button>
          </motion.div>
        )}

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
            
            {/* En la APK: abre modal con lista de guardados. En la web: abre selector de archivos */}
            <input 
              type="file" 
              accept=".json,.sav,.main" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImport}
            />
            <Button 
              onClick={() => isNativePlatform() ? setShowSaveModal(true) : fileInputRef.current?.click()}
              className="w-full bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30"
              variant="outline"
            >
              <Upload size={16} className="mr-2" />
              Importar
            </Button>
          </div>
        </motion.div>

        {/* External Tools */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38 }}
          className="glass-card p-4 space-y-4 border-accent/20"
        >
          <h2 className="font-display font-semibold text-lg flex items-center gap-2">
            <Zap size={18} className="text-accent" />
            Herramientas Externas
          </h2>
          
          <p className="text-sm text-muted-foreground mb-2">
            Puedes usar PKHeX Web para editar tu archivo de guardado de forma segura y luego importarlo de vuelta aquí.
          </p>

          <Button 
            onClick={() => window.open('https://pkhex-web.github.io', '_blank')}
            className="w-full bg-[#1e40af]/20 text-[#60a5fa] hover:bg-[#1e40af]/30 border border-[#3b82f6]/30"
            variant="outline"
          >
            <Settings size={16} className="mr-2" />
            Abrir PKHeX Web
          </Button>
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
          <p>Megalocker Tracker v{APP_VERSION}</p>
          <p className="mt-1">100% Offline • Datos guardados localmente</p>
        </motion.div>
      </div>

      {/* Modal de guardados nativos (solo APK) */}
      <SaveListModal
        isOpen={showSaveModal}
        onClose={() => setShowSaveModal(false)}
        onImport={handleNativeImport}
      />
    </Layout>
  );
}
