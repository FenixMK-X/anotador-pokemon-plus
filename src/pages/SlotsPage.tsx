import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus, Trash2, Edit3, Save, X, Check, Layers, Loader2, Play, Users, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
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
import { useAuth } from '@/hooks/useAuth';
import { useGameSlots, GameSlot } from '@/hooks/useGameSlots';
import { INITIAL_REGIONS } from '@/data/initialData';
import { cn } from '@/lib/utils';

function getRegionLabel(slot: GameSlot): { name: string; icon: string } | null {
  const gs: any = slot.global_state ?? {};
  if (gs.gameMode === 'megalocker') return { name: 'Todas las regiones', icon: '🌍' };
  const id = gs.selectedRegionId;
  if (!id) return null;
  const r = INITIAL_REGIONS.find(x => x.id === id);
  return r ? { name: r.name, icon: r.icon } : null;
}

function describeSlot(slot: GameSlot): string {
  const gs: any = slot.global_state ?? {};
  if (!gs.gameMode) return 'Sin modo seleccionado';
  const mode = gs.gameMode === 'megalocker' ? 'Megalocker' : 'Unilocker';
  const diff = gs.difficulty === 'marco' ? 'Marco' : 'Normal';
  const variant = gs.lockVariant === 'nuzlocke' ? 'Nuzlocke' : 'Randomlocke';
  return `${mode} · ${diff} · ${variant}`;
}

function isDualSlot(slot: GameSlot): boolean {
  const gs: any = slot.global_state ?? {};
  return gs.playMode === 'dual';
}

export default function SlotsPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { slots, loading, busy, createSlot, renameSlot, deleteSlot, activateSlot } = useGameSlots();
  const [newName, setNewName] = useState('');
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [pendingDelete, setPendingDelete] = useState<GameSlot | null>(null);

  if (!authLoading && !user) return <Navigate to="/auth" replace />;

  const handleCreate = async () => {
    const name = newName.trim() || `Partida ${slots.length + 1}`;
    await createSlot(name, false);
    setNewName('');
  };

  const handleRename = async (slot: GameSlot) => {
    const name = renameValue.trim();
    if (!name || name === slot.slot_name) { setRenamingId(null); return; }
    await renameSlot(slot.id, name);
    setRenamingId(null);
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full mx-auto flex-1 flex flex-col"
      >
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-3 shadow-lg">
            <Layers className="text-primary-foreground" size={28} />
          </div>
          <h1 className="font-display text-2xl font-bold mb-1">Mis partidas</h1>
          <p className="text-sm text-muted-foreground">
            Lleva varios retos en paralelo. Cambia entre ellos cuando quieras.
          </p>
        </div>

        {/* Create new */}
        <div className="glass-card p-4 mb-4">
          <label className="text-xs uppercase tracking-wider text-muted-foreground mb-2 block">
            Nueva partida
          </label>
          <div className="flex gap-2">
            <Input
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder={`Partida ${slots.length + 1}`}
              maxLength={40}
              onKeyDown={e => { if (e.key === 'Enter') handleCreate(); }}
            />
            <Button onClick={handleCreate} disabled={busy} className="flex-shrink-0">
              <Plus size={16} className="mr-1" /> Crear
            </Button>
          </div>
          <p className="text-[11px] text-muted-foreground mt-2">
            Se crea vacía. Actívala y elige modo desde "Iniciar".
          </p>
        </div>

        {/* Slots list */}
        {loading ? (
          <div className="flex items-center justify-center py-10 text-muted-foreground">
            <Loader2 size={20} className="animate-spin mr-2" /> Cargando partidas...
          </div>
        ) : slots.length === 0 ? (
          <div className="text-center py-10 text-sm text-muted-foreground">
            Aún no tienes partidas guardadas.
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {slots.map((slot, i) => (
                <motion.div
                  key={slot.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: i * 0.03, type: 'spring', stiffness: 300, damping: 24 }}
                  className={cn(
                    'glass-card p-4 transition-all',
                    slot.is_active && 'ring-2 ring-primary/60 shadow-lg shadow-primary/10'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      'w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-lg',
                      slot.is_active ? 'gradient-gold text-primary-foreground' : 'bg-muted/40 text-muted-foreground'
                    )}>
                      {slot.slot_order + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      {renamingId === slot.id ? (
                        <div className="flex gap-2">
                          <Input
                            value={renameValue}
                            onChange={e => setRenameValue(e.target.value)}
                            maxLength={40}
                            autoFocus
                            onKeyDown={e => {
                              if (e.key === 'Enter') handleRename(slot);
                              if (e.key === 'Escape') setRenamingId(null);
                            }}
                          />
                          <Button size="icon" variant="ghost" onClick={() => handleRename(slot)}>
                            <Save size={14} />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={() => setRenamingId(null)}>
                            <X size={14} />
                          </Button>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold truncate">{slot.slot_name}</h3>
                            {(slot.global_state as any)?.gameMode && (
                              isDualSlot(slot) ? (
                                <Badge variant="secondary" className="gap-1 text-[10px] border-success/40 bg-success/15 text-success">
                                  <Users size={10} /> Dual
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="gap-1 text-[10px] text-muted-foreground">
                                  <User size={10} /> Solo
                                </Badge>
                              )
                            )}
                            {slot.is_active && (
                              <Badge variant="default" className="gap-1 text-[10px]">
                                <Check size={10} /> Activa
                              </Badge>
                            )}
                          </div>
                          {(() => {
                            const region = getRegionLabel(slot);
                            return region ? (
                              <p className="text-xs font-medium mt-1 flex items-center gap-1">
                                <span>{region.icon}</span>
                                <span className="text-foreground/90">{region.name}</span>
                              </p>
                            ) : null;
                          })()}
                          <p className="text-xs text-muted-foreground mt-0.5">{describeSlot(slot)}</p>
                          <p className="text-[10px] text-muted-foreground/70 mt-0.5">
                            Última actividad: {new Date(slot.updated_at).toLocaleString()}
                          </p>
                        </>
                      )}
                    </div>
                  </div>

                  {renamingId !== slot.id && (
                    <div className="flex gap-2 mt-3 pt-3 border-t border-border/40">
                      <Button
                        size="sm"
                        className="flex-1"
                        variant="default"
                        disabled={busy}
                        onClick={() => activateSlot(slot.id, { skipPushCurrent: true })}
                      >
                        {busy ? <Loader2 size={14} className="animate-spin mr-1" /> : <Play size={14} className="mr-1" />}
                        {slot.is_active ? 'Continuar' : 'Activar'}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => { setRenamingId(slot.id); setRenameValue(slot.slot_name); }}
                      >
                        <Edit3 size={14} />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-destructive hover:text-destructive"
                        disabled={slots.length <= 1}
                        onClick={() => setPendingDelete(slot)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        <p className="text-[11px] text-muted-foreground text-center mt-6">
          Al cambiar de partida, el progreso actual se guarda automáticamente
          en la partida activa antes de cargar la nueva.
        </p>
      </motion.div>

      <AlertDialog open={!!pendingDelete} onOpenChange={open => !open && setPendingDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar "{pendingDelete?.slot_name}"?</AlertDialogTitle>
            <AlertDialogDescription>
              Se borrará todo el progreso de esta partida. Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={async () => {
                if (pendingDelete) await deleteSlot(pendingDelete.id);
                setPendingDelete(null);
              }}
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
