import { motion } from 'framer-motion';
import { Zap, LogIn, Play, Plus, Trash2, Heart, MapPin, LogOut } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { useDeviceProfile } from '@/hooks/useDeviceProfile';
import { MobileAuthScreen } from '@/components/auth/MobileAuthScreen';
import { DesktopAuthScreen } from '@/components/auth/DesktopAuthScreen';

export default function WelcomeAuthPage() {
  const {
    user,
    guestModeEntered,
    slots,
    exitToAuthScreen,
    selectSlot,
    createNewSlot,
    deleteSlot,
    signOut,
  } = useAuth();
  const device = useDeviceProfile();

  const isInSlotHub = Boolean(user || guestModeEntered);

  const handleStartNewGame = () => {
    createNewSlot();
  };

  const handleDeleteSlot = async (slotId: string, slotName: string) => {
    if (!window.confirm(`¿Eliminar la partida "${slotName}"? Esta acción borra el progreso de ese slot.`)) {
      return;
    }
    await deleteSlot(slotId);
    toast.success(`Partida "${slotName}" eliminada`);
  };

  if (!isInSlotHub) {
    // Paso 1: login adaptado al dispositivo (celular, tablet o PC).
    if (device.kind === 'phone') return <MobileAuthScreen />;
    return <DesktopAuthScreen compact={device.kind === 'tablet'} touch={device.isTouch} />;
  }

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden flex items-center justify-center p-4 sm:p-6 lg:p-10">
      {/* Fondos suaves ambientales */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-24 w-72 h-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute bottom-1/4 -right-24 w-72 h-72 rounded-full bg-accent/10 blur-[100px]" />
      </div>

      {(
        /* ── PASO 2: HUB DE PARTIDAS SIMULTÁNEAS (CONTINUAR / NUEVA PARTIDA) ── */
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl space-y-6 relative z-10"
        >
          {/* Cabecera del Hub */}
          <div className="glass-card-elevated rounded-3xl p-5 sm:p-6 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {user ? (
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${user.avatarDexId}.png`}
                  alt={user.username}
                  className="w-14 h-14 rounded-2xl bg-black/40 border border-primary/30 object-contain p-1 shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center shrink-0">
                  <Zap size={26} className="text-primary-foreground" />
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="font-display text-2xl font-extrabold text-foreground">
                    {user ? `¡Hola, @${user.username}!` : 'Modo Invitado (Offline)'}
                  </h1>
                  {user && (
                    <span className="text-[11px] px-2 py-0.5 rounded-lg bg-primary/15 border border-primary/30 text-primary font-mono font-bold">
                      {user.friendCode}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Elegí una partida para continuar o iniciá una nueva en paralelo.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={signOut}
                  className="rounded-xl border-white/10 bg-white/5 hover:bg-red-500/15 hover:text-red-400 hover:border-red-500/30 gap-1.5 cursor-pointer"
                >
                  <LogOut size={14} /> Cambiar cuenta
                </Button>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={exitToAuthScreen}
                  className="rounded-xl border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 gap-1.5 cursor-pointer"
                >
                  <LogIn size={14} /> Iniciar sesión
                </Button>
              )}
            </div>
          </div>

          {/* Botón Nueva Partida: 1 click directo a elegir MegaLocke / UniLocke */}
          <div className="glass-card rounded-3xl p-5 border border-primary/25 bg-primary/[0.04]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display font-bold text-base text-foreground">Iniciar nueva partida</h2>
                <p className="text-xs text-muted-foreground">
                  Elegí MegaLocke o UniLocke, dificultad, tipo de reto y región como siempre (sin borrar tus otras partidas).
                </p>
              </div>
              <Button
                onClick={handleStartNewGame}
                className="rounded-2xl gradient-gold text-primary-foreground font-bold gap-2 px-6 py-5 cursor-pointer shrink-0"
              >
                <Plus size={18} /> Iniciar nueva partida
              </Button>
            </div>
          </div>

          {/* Lista de partidas guardadas (Continuar partida) */}
          <div className="space-y-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-muted-foreground px-1">
              Continuar partida ({slots.length})
            </h2>

            {slots.length === 0 ? (
              <div className="glass-card rounded-3xl p-8 border border-dashed border-white/10 text-center space-y-3">
                <p className="font-semibold text-sm text-foreground">Todavía no tenés partidas registradas en este perfil</p>
                <p className="text-xs text-muted-foreground">
                  Si ya tenías una partida guardada en este dispositivo antes de esta actualización, podés abrir el slot clásico directo.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <Button
                    onClick={() => selectSlot('default')}
                    variant="outline"
                    className="rounded-xl border-white/15 bg-white/5 hover:bg-white/10 gap-2 cursor-pointer"
                  >
                    <Play size={14} className="text-primary" /> Abrir partida local existente
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slots.map((slot) => (
                  <div
                    key={slot.id}
                    className="glass-card-elevated rounded-3xl p-5 border border-white/10 hover:border-primary/35 transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display font-extrabold text-lg text-foreground">{slot.name}</h3>
                          <div className="flex items-center gap-1.5 flex-wrap mt-1">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25">
                              {slot.gameMode === 'unilocker'
                                ? 'Unilocker'
                                : slot.gameMode === 'megalocker'
                                  ? 'Megalocker'
                                  : 'Sin configurar'}
                            </span>
                            {slot.alolaVariant === 'expanded' && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/25">
                                Alola Expandida Gen 8–9
                              </span>
                            )}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSlot(slot.id, slot.name)}
                          title="Eliminar partida"
                          className="p-2 rounded-xl text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin size={13} className="text-primary" />
                          {slot.regionName || 'Listo para empezar'}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-rose-400">
                          <Heart size={13} />
                          {slot.remainingLives} vidas
                        </span>
                      </div>

                      <div className="space-y-1">
                        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                          <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${Math.min(100, slot.progressPct)}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[10px] text-muted-foreground">
                          <span>Progreso: {slot.progressPct}%</span>
                          <span>Actualizado: {new Date(slot.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => selectSlot(slot.id)}
                      className="w-full rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold gap-2 cursor-pointer"
                    >
                      <Play size={15} /> Continuar partida
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
