import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Skull, Plus, X, Ghost, MapPin, Sparkles } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { FallenPokemon } from '@/types/megalocker';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { LoadingScreen } from '@/components/LoadingScreen';

export default function GraveyardPage() {
  const { graveyard, addFallenPokemon, removeFallenPokemon, buffs, useBuff: triggerBuff, isLoading } = useMegalocker();
  const location = useLocation();
  const navigate = useNavigate();
  const reviveMode = location.state?.reviveMode as 'revives' | 'leagueRevives' | undefined;
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [revivingId, setRevivingId] = useState<string | null>(null);
  const [newFallen, setNewFallen] = useState({
    species: '',
    nickname: '',
    level: '',
    causeOfDeath: ''
  });

  if (isLoading) return <LoadingScreen />;

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFallen.species.trim()) {
      toast.error('La especie del Pokémon es obligatoria');
      return;
    }

    await addFallenPokemon({
      species: newFallen.species,
      nickname: newFallen.nickname || undefined,
      level: newFallen.level ? parseInt(newFallen.level) : undefined,
      causeOfDeath: newFallen.causeOfDeath || undefined,
    });

    toast.success('Caído registrado con honores', { icon: '🪦' });
    setShowAddModal(false);
    setNewFallen({ species: '', nickname: '', level: '', causeOfDeath: '' });
  };

  const handleRemove = async (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar la lápida de ${name}?`)) {
      await removeFallenPokemon(id);
      toast.success('Lápida removida');
    }
  };

  const handleTombstoneClick = async (pokemon: FallenPokemon) => {
    if (!reviveMode) return;
    
    const success = await triggerBuff(reviveMode);
    if (success) {
      setRevivingId(pokemon.id);
      
      // Wait for animation
      setTimeout(async () => {
        await removeFallenPokemon(pokemon.id);
        toast.success(`¡${pokemon.nickname || pokemon.species} ha vuelto a la vida!`, { icon: '✨' });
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
            {reviveMode ? 'Revivir Pokémon' : 'Cementerio'}
          </h1>
          <p className="text-muted-foreground text-sm mt-2 max-w-sm">
            {reviveMode 
              ? 'Selecciona al Pokémon que deseas traer de vuelta a la vida.' 
              : 'En memoria de los valientes camaradas que dieron su vida por la gloria de este Nuzlocke.'}
          </p>
          
          {!reviveMode && (
            <Button 
              onClick={() => setShowAddModal(true)}
              className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Plus size={16} className="mr-2" /> Registrar Caído
            </Button>
          )}
        </motion.div>

        {/* Tombstones Grid */}
        {graveyard.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 rounded-full bg-black/10 flex items-center justify-center mb-4 border border-white/5">
              <Skull className="h-10 w-10 text-muted-foreground/50" />
            </div>
            <p className="text-muted-foreground font-medium text-lg">Cementerio vacío</p>
            <p className="text-sm text-muted-foreground/60 mt-1">Aún no has perdido a ningún Pokémon.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <AnimatePresence>
              {graveyard.map((pokemon, index) => (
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
                  onClick={reviveMode && !revivingId ? () => handleTombstoneClick(pokemon) : undefined}
                  drag={!reviveMode ? "x" : false}
                  dragConstraints={{ left: -100, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, info) => {
                    if (!reviveMode && info.offset.x < -60) {
                      handleRemove(pokemon.id, pokemon.nickname || pokemon.species);
                    }
                  }}
                  whileDrag={{ scale: 0.95, opacity: 0.8 }}
                  className={`relative overflow-hidden rounded-xl bg-gradient-to-b from-gray-800/80 to-gray-900/90 border p-4 shadow-xl group text-left ${
                    reviveMode 
                      ? 'cursor-pointer border-yellow-400/30 hover:border-yellow-400/60 hover:shadow-[0_0_15px_rgba(250,204,21,0.2)]' 
                      : 'border-gray-700'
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

                  {!reviveMode && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleRemove(pokemon.id, pokemon.nickname || pokemon.species); }}
                      className="absolute top-2 right-2 p-1.5 rounded-full bg-black/40 text-muted-foreground opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:text-danger hover:bg-black/60 z-10"
                      aria-label="Borrar tumba"
                    >
                      <X size={14} />
                    </button>
                  )}
                  
                  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700" />
                  
                  <div className="flex flex-col items-center text-center space-y-2 mt-2">
                    <Skull className="text-gray-500 mb-1 drop-shadow-md" size={28} />
                    
                    <div>
                      <h3 className="font-display font-bold text-gray-200 uppercase tracking-wider text-sm line-clamp-1">
                        {pokemon.nickname || pokemon.species}
                      </h3>
                      {pokemon.nickname && (
                        <div className="text-[10px] text-gray-500 font-medium">{pokemon.species}</div>
                      )}
                    </div>

                    {(pokemon.level || pokemon.causeOfDeath) && (
                      <div className="w-full h-[1px] bg-gray-700 my-2" />
                    )}

                    <div className="space-y-1 w-full text-left">
                      {pokemon.level && (
                        <div className="text-xs text-gray-400 font-mono">
                          Niv. {pokemon.level}
                        </div>
                      )}
                      {pokemon.causeOfDeath && (
                        <div className="text-xs text-gray-400 flex items-start gap-1">
                          <MapPin size={12} className="shrink-0 mt-0.5 text-gray-500" />
                          <span className="line-clamp-2 leading-tight">{pokemon.causeOfDeath}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="glass-card-elevated w-full max-w-sm overflow-hidden flex flex-col relative"
            >
              <button 
                onClick={() => setShowAddModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-muted-foreground transition-colors z-10"
              >
                <X size={20} />
              </button>
              
              <div className="p-6 border-b border-white/10">
                <h2 className="font-display text-xl font-bold flex items-center gap-2">
                  <Skull className="text-gray-400" size={24} />
                  Registrar Lápida
                </h2>
              </div>

              <form onSubmit={handleAdd} className="p-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="species">Especie del Pokémon <span className="text-danger">*</span></Label>
                  <Input 
                    id="species" 
                    placeholder="Ej. Charizard" 
                    value={newFallen.species}
                    onChange={(e) => setNewFallen({...newFallen, species: e.target.value})}
                    required
                    className="bg-black/20"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="nickname">Mote / Apodo</Label>
                  <Input 
                    id="nickname" 
                    placeholder="Ej. Fueguito" 
                    value={newFallen.nickname}
                    onChange={(e) => setNewFallen({...newFallen, nickname: e.target.value})}
                    className="bg-black/20"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="level">Nivel al morir</Label>
                  <Input 
                    id="level" 
                    type="number" 
                    min="1" 
                    max="100"
                    placeholder="Ej. 36" 
                    value={newFallen.level}
                    onChange={(e) => setNewFallen({...newFallen, level: e.target.value})}
                    className="bg-black/20"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="cause">Causa de muerte</Label>
                  <Input 
                    id="cause" 
                    placeholder="Ej. Crítico de Miltank" 
                    value={newFallen.causeOfDeath}
                    onChange={(e) => setNewFallen({...newFallen, causeOfDeath: e.target.value})}
                    className="bg-black/20"
                  />
                </div>

                <Button type="submit" className="w-full mt-2" variant="default">
                  Cavando tumba...
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
