import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skull, X, Ghost, MapPin, Sparkles, Pencil, Quote, Map, ChevronDown, ChevronRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { FallenPokemon } from '@/types/megalocker';
import { Layout } from '@/components/Layout';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Button } from '@/components/ui/button';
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

export default function GraveyardPage() {
  const { graveyard, removeFallenPokemon, updateFallenPokemon, buffs, useBuff: triggerBuff, isLoading, globalState, getRegion, regions, battles: allBattles } = useMegalocker();
  const { isDesktop, isWeb } = useViewMode();
  const location = useLocation();
  const navigate = useNavigate();
  const reviveMode = location.state?.reviveMode as 'revives' | 'leagueRevives' | undefined;
  
  const [revivingId, setRevivingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);

  // Epitaph edit state
  const [editingEpitaphId, setEditingEpitaphId] = useState<string | null>(null);
  const [epitaphText, setEpitaphText] = useState('');
  
  // Collapsed regions state
  const [collapsedRegions, setCollapsedRegions] = useState<Record<string, boolean>>({});

  // Derive active region: Unilocker uses selectedRegionId, Megalocker uses first region with incomplete battles
  const activeRegionName = useMemo(() => {
    if (globalState.selectedRegionId) {
      return getRegion(globalState.selectedRegionId)?.name;
    }
    for (const r of regions) {
      const regionBattles = allBattles.filter(b => b.regionId === r.id);
      if (regionBattles.length > 0 && regionBattles.some(b => !b.completed)) {
        return r.name;
      }
    }
    return undefined;
  }, [globalState.selectedRegionId, getRegion, regions, allBattles]);

  const groupedGraveyard = useMemo(() => {
    const groups: Record<string, FallenPokemon[]> = {};
    graveyard.forEach(p => {
      const r = p.region || 'Región Desconocida';
      if (!groups[r]) groups[r] = [];
      groups[r].push(p);
    });
    return groups;
  }, [graveyard]);

  // Initialize collapsed state for closed regions
  useEffect(() => {
    setCollapsedRegions(prev => {
      const newState = { ...prev };
      let hasChanges = false;
      Object.keys(groupedGraveyard).forEach(regionName => {
        if (!(regionName in newState)) {
          newState[regionName] = activeRegionName ? regionName !== activeRegionName : false;
          hasChanges = true;
        }
      });
      return hasChanges ? newState : prev;
    });
  }, [groupedGraveyard, activeRegionName]);

  // Stats
  const mostDeadlyRegion = useMemo(() => {
    if (graveyard.length === 0) return null;
    const counts: Record<string, number> = {};
    let max = 0;
    let maxRegion = '';
    graveyard.forEach(p => {
      const r = p.region || 'Desconocida';
      counts[r] = (counts[r] || 0) + 1;
      if (counts[r] > max) {
        max = counts[r];
        maxRegion = r;
      }
    });
    return { name: maxRegion, count: max };
  }, [graveyard]);

  if (isLoading) return <LoadingScreen />;

  const handleSaveEpitaph = async () => {
    if (!editingEpitaphId) return;
    await updateFallenPokemon(editingEpitaphId, { epitaph: epitaphText.trim() || undefined });
    toast.success('Epitafio guardado');
    setEditingEpitaphId(null);
  };

  const handleRemove = (id: string, name: string) => {
    setDeleteTarget({ id, name });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await removeFallenPokemon(deleteTarget.id);
    toast.success(`Lápida de ${deleteTarget.name} removida`, { icon: '🪦' });
    setDeleteTarget(null);
  };

  const handleTombstoneClick = async (pokemon: FallenPokemon) => {
    if (!reviveMode) return;
    
    const success = await triggerBuff(reviveMode);
    if (success) {
      setRevivingId(pokemon.id);
      
      // Wait for animation
      setTimeout(async () => {
        await removeFallenPokemon(pokemon.id);
        toast.success(`Â¡${pokemon.nickname || pokemon.species} ha vuelto a la vida!`, { icon: 'âœ¨' });
        setRevivingId(null);
        
        // Check if we still have buffs of this type
        if (buffs[reviveMode] <= 1) {
          navigate(-1);
        }
      }, 2000);
    } else {
      toast.error("No tienes revivires disponibles.");
    }
  };

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4 relative"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-black/20 blur-[60px]" />
          <h1 className="font-display text-3xl font-bold flex items-center gap-3 text-white drop-shadow-md">
            {reviveMode ? <Sparkles className="text-yellow-400" size={32} /> : <Ghost className="text-gray-400" size={32} />}
            {reviveMode ? 'Revivir PokÃ©mon' : 'Cementerio'}
          </h1>
          <p className="text-muted-foreground text-sm mt-2 max-w-sm">
            {reviveMode 
              ? 'Selecciona al PokÃ©mon que deseas traer de vuelta a la vida.' 
              : 'En memoria de los valientes camaradas que dieron su vida por la gloria de este Nuzlocke.'}
          </p>
        </motion.div>

        {!reviveMode && graveyard.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-4 p-4 rounded-xl bg-black/20 border border-white/5"
          >
            <div className="flex-1 space-y-1">
              <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Total de CaÃ­dos</div>
              <div className="text-2xl font-bold text-white">{graveyard.length}</div>
            </div>
            {mostDeadlyRegion && (
              <div className="flex-1 space-y-1 border-l border-white/5 pl-4">
                <div className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Peor RegiÃ³n</div>
                <div className="text-sm font-medium text-white flex items-center gap-1.5">
                  <Map size={14} className="text-red-400" />
                  {mostDeadlyRegion.name} ({mostDeadlyRegion.count})
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Tombstones Grid by Region */}
        {graveyard.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center space-y-3"
          >
            <div className="w-20 h-20 rounded-full bg-black/10 flex items-center justify-center mb-2 border border-white/5">
              <Skull className="h-10 w-10 text-muted-foreground/50" />
            </div>
            <p className="text-muted-foreground font-medium text-lg">Cementerio vacÃ­o</p>
            <p className="text-sm text-muted-foreground/60 max-w-xs">
              AÃºn no has perdido a ningÃºn PokÃ©mon. Â¡Excelente trabajo! Las caÃ­das aparecerÃ¡n aquÃ­ cuando reports una muerte desde la ficha de equipo.
            </p>
          </motion.div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedGraveyard).map(([regionName, pokemons]) => {
              const isClosed = activeRegionName ? regionName !== activeRegionName : false;
              const isCollapsed = collapsedRegions[regionName] ?? isClosed;

              return (
                <div key={regionName} className="space-y-3 bg-black/10 rounded-2xl p-4 border border-white/5">
                  <div 
                    className="flex items-center gap-2 px-1 cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => setCollapsedRegions(prev => ({ ...prev, [regionName]: !isCollapsed }))}
                  >
                    {isCollapsed ? <ChevronRight size={20} className="text-muted-foreground" /> : <ChevronDown size={20} className="text-muted-foreground" />}
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                      {regionName}
                    </h2>
                    <span className="text-sm text-muted-foreground bg-black/30 px-2 py-0.5 rounded-full border border-white/5">
                      {pokemons.length}
                    </span>
                    {isClosed && (
                      <div className="flex items-center gap-1.5 text-xs text-warning bg-warning/10 border border-warning/25 px-2 py-0.5 rounded-full ml-auto">
                        <span>Cerrado</span>
                        <span title="Región Cerrada">🔒</span>
                      </div>
                    )}
                  </div>
                  
                  {!isCollapsed && (
                    <div className={cn('grid gap-3 pt-2', isDesktop ? 'grid-cols-4' : isWeb ? 'grid-cols-3' : 'grid-cols-2')}>
                      <AnimatePresence>
                      {pokemons.map((pokemon, index) => (
                        <motion.button
                          key={pokemon.id}
                          layout
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={revivingId === pokemon.id ? { 
                            y: -20, 
                            scale: 1.05, 
                            opacity: [1, 1, 0],
                            filter: ['brightness(1)', 'brightness(1.5)', 'brightness(2)'],
                          } : { opacity: 1, scale: 1, y: 0, filter: 'brightness(1)' }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={revivingId === pokemon.id ? { duration: 2, ease: "easeInOut" } : { delay: index * 0.05 }}
                          onClick={reviveMode && !revivingId && !isClosed ? () => handleTombstoneClick(pokemon) : undefined}
                          drag={!reviveMode && !isClosed ? "x" : false}
                          dragConstraints={{ left: -100, right: 0 }}
                          dragElastic={0.2}
                          onDragEnd={(e, info) => {
                            if (!reviveMode && !isClosed && info.offset.x < -60) {
                              handleRemove(pokemon.id, pokemon.nickname || pokemon.species);
                            }
                          }}
                          whileDrag={!isClosed ? { scale: 0.95, opacity: 0.8 } : undefined}
                          className={`relative overflow-hidden rounded-xl border p-4 shadow-xl group text-left ${
                            isClosed 
                              ? 'bg-gradient-to-b from-gray-900/90 to-gray-950 border-gray-800 opacity-75 cursor-not-allowed'
                              : reviveMode 
                                ? 'bg-gradient-to-b from-gray-800/80 to-gray-900/90 cursor-pointer border-yellow-400/30 hover:border-yellow-400/60 hover:shadow-[0_0_15px_rgba(250,204,21,0.2)]' 
                                : 'bg-gradient-to-b from-gray-800/80 to-gray-900/90 border-gray-700'
                          }`}
                        >
                  {/* Glowing overlay during revive */}
                  <AnimatePresence>
                    {revivingId === pokemon.id && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-yellow-400/20 z-20 flex items-center justify-center backdrop-blur-[2px]"
                      >
                        <motion.div
                          animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                          transition={{ rotate: { duration: 3, repeat: Infinity, ease: "linear" }, scale: { duration: 1, repeat: Infinity } }}
                        >
                          <Sparkles className="text-yellow-300 w-16 h-16 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!reviveMode && !isClosed && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleRemove(pokemon.id, pokemon.nickname || pokemon.species); }}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 text-muted-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:text-danger hover:bg-black/60 z-10 active:scale-90"
                      aria-label="Borrar tumba"
                    >
                      <X size={14} />
                    </button>
                  )}
                  
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700" />
                  
                  <div className="flex flex-col items-center text-center space-y-2 mt-2">
                    {pokemon.dexNumber ? (
                      <div className="w-14 h-14 relative flex items-center justify-center mb-1">
                        <img 
                          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.dexNumber}.png`}
                          alt={pokemon.species}
                          className="w-full h-full object-contain filter grayscale-[100%] brightness-[0.6] contrast-125 drop-shadow-md"
                        />
                      </div>
                    ) : (
                      <Skull className="text-gray-500 mb-1 drop-shadow-md" size={28} />
                    )}
                    
                    <div>
                      <h3 className="font-display font-bold text-gray-200 uppercase tracking-wider text-sm line-clamp-1">
                        {pokemon.nickname || pokemon.species}
                      </h3>
                      {pokemon.nickname && (
                        <div className="text-[10px] text-gray-500 font-medium">{pokemon.species}</div>
                      )}
                    </div>

                    {(pokemon.level || pokemon.region || pokemon.battleContext || pokemon.causeOfDeath) && (
                      <div className="w-full h-[1px] bg-gray-700 my-2" />
                    )}

                    <div className="space-y-1.5 w-full text-left">
                      <div className="flex items-center justify-between">
                        {pokemon.level && (
                          <div className="text-xs text-gray-400 font-mono">
                            Niv. {pokemon.level}
                          </div>
                        )}
                        {pokemon.region && (
                          <div className="text-[10px] px-1.5 py-0.5 rounded-sm bg-white/5 border border-white/10 text-gray-400 font-medium">
                            {pokemon.region}
                          </div>
                        )}
                      </div>

                      {pokemon.battleContext && (
                        <div className="text-xs text-gray-400 flex items-start gap-1">
                          <MapPin size={12} className="shrink-0 mt-0.5 text-red-500/70" />
                          <span className="line-clamp-2 leading-tight italic">{pokemon.battleContext}</span>
                        </div>
                      )}

                      {pokemon.causeOfDeath && !pokemon.battleContext && (
                        <div className="text-xs text-gray-400 flex items-start gap-1">
                          <Skull size={12} className="shrink-0 mt-0.5 text-gray-500" />
                          <span className="line-clamp-2 leading-tight">{pokemon.causeOfDeath}</span>
                        </div>
                      )}

                      {pokemon.epitaph && (
                        <div className="mt-2 text-[10px] text-gray-500 italic bg-black/20 p-1.5 rounded border border-white/5 flex gap-1 relative group/epitaph">
                          <Quote size={10} className="shrink-0 text-gray-600" />
                          <span className="line-clamp-3 leading-tight">{pokemon.epitaph}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {!reviveMode && !isClosed && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEpitaphText(pokemon.epitaph || '');
                        setEditingEpitaphId(pokemon.id);
                      }}
                      className="absolute bottom-2 right-2 p-1.5 rounded-full bg-black/40 text-muted-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:text-white hover:bg-black/60 z-10"
                      title="Editar epitafio"
                    >
                      <Pencil size={12} />
                    </button>
                  )}
                </motion.button>
              ))}
                    </AnimatePresence>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Epitaph Modal */}
      {editingEpitaphId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0f172a] border border-white/10 rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4"
          >
            <div className="flex flex-col space-y-1">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Quote size={18} className="text-primary" />
                Epitafio
              </h3>
              <p className="text-xs text-muted-foreground">
                EscribÃ­ unas Ãºltimas palabras en memoria de este PokÃ©mon (mÃ¡x. 120 caracteres).
              </p>
            </div>

            <textarea
              value={epitaphText}
              onChange={(e) => setEpitaphText(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none h-24"
              placeholder="Siempre serÃ¡s recordado..."
              maxLength={120}
            />

            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                className="flex-1 bg-transparent border-white/10 hover:bg-white/5"
                onClick={() => setEditingEpitaphId(null)}
              >
                Cancelar
              </Button>
              <Button
                className="flex-1"
                onClick={handleSaveEpitaph}
              >
                Guardar
              </Button>
            </div>
          </motion.div>
        </div>
      )}
      {/* Diálogo de Confirmación para eliminar lápida (Reemplazo accesible de window.confirm) */}
      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => !open && setDeleteTarget(null)}>
        <AlertDialogContent className="glass-card-elevated border-danger/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-danger">
              <Skull className="h-5 w-5" /> ¿Eliminar lápida?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              ¿Estás seguro de que deseas retirar la lápida de{' '}
              <strong className="text-foreground">{deleteTarget?.name}</strong> del cementerio?
              Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-white/10 hover:bg-white/5">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-danger hover:bg-danger/90 text-danger-foreground font-semibold"
            >
              Eliminar Lápida
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Layout>
  );
}
