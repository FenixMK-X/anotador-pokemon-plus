import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trash2, Edit3, Save, X, Check, Layers, Loader2, Play, Heart, Trophy, Plus, Save as SaveIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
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

function getSlotMetrics(slot: GameSlot) {
  const gs: any = slot.global_state ?? {};
  const regions: any[] = (slot.regions as any[]) ?? [];
  const battles: any[] = (slot.battles as any[]) ?? [];

  let lives = 0;
  if (gs.gameMode === 'megalocker') {
    lives = gs.totalLives ?? 0;
  } else if (gs.gameMode === 'unilocker' && gs.selectedRegionId) {
    const r = regions.find(x => x.id === gs.selectedRegionId);
    lives = r?.remainingLives ?? 0;
  }

  const inScope = gs.gameMode === 'unilocker' && gs.selectedRegionId
    ? battles.filter(b => b.regionId === gs.selectedRegionId)
    : battles;
  const total = inScope.length;
  const done = inScope.filter(b => b.completed).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return { lives, done, total, pct, hasMode: !!gs.gameMode };
}

export default function SlotsPage() {
  const { slots, loading, busy, renameSlot, deleteSlot, activateSlot, createSlot, saveActive } = useGameSlots();
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [pendingDelete, setPendingDelete] = useState<GameSlot | null>(null);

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
            Lleva varios retos en paralelo (guardado local en el dispositivo).
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mb-4">
          <Button
            className="flex-1"
            disabled={busy}
            onClick={() => createSlot(`Partida ${slots.length + 1}`)}
          >
            <Plus size={16} className="mr-1" /> Nueva partida
          </Button>
          <Button
            variant="secondary"
            disabled={busy || !slots.some(s => s.is_active)}
            onClick={() => saveActive()}
          >
            <SaveIcon size={16} className="mr-1" /> Guardar
          </Button>
        </div>

        {/* Slots list */}
        {loading ? (
          <div className="flex items-center justify-center py-10 text-muted-foreground">
            <Loader2 size={20} className="animate-spin mr-2" /> Cargando partidas...
          </div>
        ) : slots.length === 0 ? (
          <div className="text-center py-10 text-sm text-muted-foreground">
            Aún no tienes partidas guardadas. Crea una nueva para empezar.
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {slots.map((slot, i) => {
                const metrics = getSlotMetrics(slot);
                const region = getRegionLabel(slot);
                return (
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
                              {slot.is_active && (
                                <Badge variant="default" className="gap-1 text-[10px]">
                                  <Check size={10} /> Activa
                                </Badge>
                              )}
                            </div>
                            {region && (
                              <p className="text-xs font-medium mt-1 flex items-center gap-1">
                                <span>{region.icon}</span>
                                <span className="text-foreground/90">{region.name}</span>
                              </p>
                            )}
                            <p className="text-xs text-muted-foreground mt-0.5">{describeSlot(slot)}</p>
                            <p className="text-[10px] text-muted-foreground/70 mt-0.5">
                              Última actividad: {new Date(slot.updated_at).toLocaleString()}
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    {renamingId !== slot.id && metrics.hasMode && (
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="flex items-center gap-1 text-destructive/90">
                            <Heart size={12} className="fill-destructive/40" />
                            <span className="font-semibold">{metrics.lives}</span>
                            <span className="text-muted-foreground">vidas</span>
                          </span>
                          <span className="flex items-center gap-1 text-primary">
                            <Trophy size={12} />
                            <span className="font-semibold">{metrics.done}/{metrics.total}</span>
                            <span className="text-muted-foreground">combates</span>
                          </span>
                          <span className="font-mono text-muted-foreground">{metrics.pct}%</span>
                        </div>
                        <Progress value={metrics.pct} className="h-1.5" />
                      </div>
                    )}

                    {renamingId !== slot.id && (
                      <div className="flex gap-2 mt-3 pt-3 border-t border-border/40">
                        <Button
                          size="sm"
                          className="flex-1"
                          variant="default"
                          disabled={busy}
                          onClick={() => activateSlot(slot.id, { skipPushCurrent: slot.is_active })}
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
                          onClick={() => setPendingDelete(slot)}
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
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
