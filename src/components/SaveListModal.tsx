import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SaveFileInfo,
  listSaves,
  loadFromFile,
  deleteSaveFile,
  setCurrentSaveFilename,
} from '@/lib/nativeSaveManager';
import { Trash2, X, FolderOpen, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface SaveListModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (jsonString: string) => void;
}

export function SaveListModal({ isOpen, onClose, onImport }: SaveListModalProps) {
  const [saves, setSaves] = useState<SaveFileInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      loadSavesList();
    }
  }, [isOpen]);

  const loadSavesList = async () => {
    setIsLoading(true);
    const files = await listSaves();
    setSaves(files);
    setIsLoading(false);
  };

  const handleSelect = async (save: SaveFileInfo) => {
    const data = await loadFromFile(save.name);
    if (data) {
      setCurrentSaveFilename(save.name);
      onImport(data);
      onClose();
    } else {
      toast.error('Error al leer el archivo de guardado');
    }
  };

  const handleExternalFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      if (content) {
        // Al cargar un archivo externo, limpiamos el nombre actual para que no lo sobrescriba
        // por error a menos que el usuario vuelva a exportar de forma manual.
        setCurrentSaveFilename(''); 
        onImport(content);
        onClose();
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const success = await deleteSaveFile(deleteTarget);
    if (success) {
      setSaves(prev => prev.filter(s => s.name !== deleteTarget));
      toast.success('Guardado eliminado', { icon: '🗑️' });
    } else {
      toast.error('Error al eliminar el guardado');
    }
    setDeleteTarget(null);
  };

  const formatDate = (timestamp: number) => {
    if (!timestamp) return 'Fecha desconocida';
    const date = new Date(timestamp);
    return date.toLocaleDateString('es', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getGameModeLabel = (save: SaveFileInfo) => {
    if (save.gameMode === 'unilocker') {
      return `Unilocker${save.regionName ? ` · ${save.regionName}` : ''}`;
    }
    if (save.gameMode === 'megalocker') return 'Megalocker';
    if (save.name.startsWith('Unilocker')) return 'Unilocker';
    if (save.name.startsWith('Megalocker')) return 'Megalocker';
    return 'Guardado';
  };

  const getGameModeEmoji = (save: SaveFileInfo) => {
    if (save.gameMode === 'unilocker') return '🟡';
    return '🔴';
  };

  const getGameModeColor = (save: SaveFileInfo) => {
    if (save.gameMode === 'unilocker') return 'text-yellow-400';
    return 'text-red-400';
  };

  if (!isOpen) return null;

  return (
    <>
      <AnimatePresence>
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-md max-h-[80vh] bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden flex flex-col"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-700">
              <div className="flex items-center gap-2">
                <FolderOpen size={20} className="text-primary" />
                <h2 className="font-display font-semibold text-lg">Cargar Partida</h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Cerrar"
                className="text-slate-400 hover:text-white transition-colors active:scale-95"
              >
                <X size={20} />
              </button>
            </div>

            {/* Lista de guardados */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {isLoading ? (
                <div className="text-center py-8 text-slate-400">
                  <p>Cargando guardados...</p>
                </div>
              ) : saves.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <FolderOpen size={40} className="mx-auto mb-3 opacity-50" />
                  <p>No hay guardados de la App</p>
                  <p className="text-xs mt-1">Usa "Archivo Externo" para importar desde PC</p>
                </div>
              ) : (
                saves.map((save, i) => (
                  <motion.div
                    key={save.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-primary/50 active:border-primary/70 transition-colors"
                  >
                    <button
                      className="flex-1 text-left"
                      onClick={() => handleSelect(save)}
                    >
                      <div className={`font-semibold text-sm ${getGameModeColor(save)}`}>
                        {getGameModeEmoji(save)} {getGameModeLabel(save)}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {formatDate(save.modifiedDate)}
                      </div>
                      {save.totalLives !== undefined && (
                        <div className="text-xs text-slate-500 mt-0.5">
                          {save.totalLives} vidas
                          {save.gameMode === 'megalocker' && save.regionCount
                            ? ` · ${save.regionCount} regiones activas`
                            : ''}
                        </div>
                      )}
                    </button>

                    <button
                      onClick={() => setDeleteTarget(save.name)}
                      className="p-2 text-slate-500 hover:text-red-400 active:text-red-300 transition-colors"
                      aria-label="Eliminar guardado"
                    >
                      <Trash2 size={16} />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-slate-700 flex gap-2">
              <input 
                type="file" 
                accept=".json" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleExternalFile}
              />
              <Button
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
                className="flex-1 bg-primary/10 text-primary border-primary/30 hover:bg-primary/20"
              >
                <Upload size={16} className="mr-2" />
                Archivo Externo
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                className="flex-1 border-slate-600"
              >
                Cancelar
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Diálogo de confirmación para borrar */}
      <AlertDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display">
              ¿Eliminar este guardado?
            </AlertDialogTitle>
            <AlertDialogDescription>
              El archivo <strong>{deleteTarget}</strong> se eliminará permanentemente
              de la carpeta de guardados del dispositivo.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-secondary border-border">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground"
            >
              Sí, eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
