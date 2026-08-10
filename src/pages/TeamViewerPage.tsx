import { useState, useRef } from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Upload, Gamepad2, FileUp, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { parseSaveFile, SaveParseResult } from '@/lib/saveParser';
import { ParsedPokemon } from '@/types/teamViewer';
import { pokedex } from '@/data/pokedex';
import { moveNames } from '@/data/moveNames';
import { itemNames } from '@/data/itemNames';

const typeColors: Record<string, string> = {
  normal: 'bg-stone-400 text-white',
  fire: 'bg-red-500 text-white',
  water: 'bg-blue-500 text-white',
  electric: 'bg-yellow-400 text-yellow-950',
  grass: 'bg-green-500 text-white',
  ice: 'bg-cyan-300 text-cyan-950',
  fighting: 'bg-orange-700 text-white',
  poison: 'bg-purple-500 text-white',
  ground: 'bg-amber-600 text-white',
  flying: 'bg-indigo-300 text-indigo-950',
  psychic: 'bg-pink-500 text-white',
  bug: 'bg-lime-500 text-lime-950',
  rock: 'bg-stone-600 text-white',
  ghost: 'bg-violet-700 text-white',
  dragon: 'bg-indigo-600 text-white',
  dark: 'bg-slate-800 text-white',
  steel: 'bg-slate-400 text-slate-950',
  fairy: 'bg-pink-300 text-pink-950'
};

const typeLabels: Record<string, string> = {
  normal: 'Normal', fire: 'Fuego', water: 'Agua', electric: 'Eléctrico',
  grass: 'Planta', ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno',
  ground: 'Tierra', flying: 'Volador', psychic: 'Psíquico', bug: 'Bicho',
  rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón', dark: 'Siniestro',
  steel: 'Acero', fairy: 'Hada'
};

const natureNames = [
  'Hardy', 'Lonely', 'Brave', 'Adamant', 'Naughty',
  'Bold', 'Docile', 'Relaxed', 'Impish', 'Lax',
  'Timid', 'Hasty', 'Serious', 'Jolly', 'Naive',
  'Modest', 'Mild', 'Quiet', 'Bashful', 'Rash',
  'Calm', 'Gentle', 'Sassy', 'Careful', 'Quirky'
];

const typeGradients: Record<string, string> = {
  normal: 'from-stone-900/40 to-stone-950/40',
  fire: 'from-red-900/40 to-red-950/40',
  water: 'from-blue-900/40 to-blue-950/40',
  electric: 'from-yellow-900/40 to-yellow-950/40',
  grass: 'from-green-900/40 to-green-950/40',
  ice: 'from-cyan-900/40 to-cyan-950/40',
  fighting: 'from-orange-900/40 to-orange-950/40',
  poison: 'from-purple-900/40 to-purple-950/40',
  ground: 'from-amber-900/40 to-amber-950/40',
  flying: 'from-indigo-900/40 to-indigo-950/40',
  psychic: 'from-pink-900/40 to-pink-950/40',
  bug: 'from-lime-900/40 to-lime-950/40',
  rock: 'from-stone-900/40 to-stone-950/40',
  ghost: 'from-violet-900/40 to-violet-950/40',
  dragon: 'from-indigo-900/40 to-indigo-950/40',
  dark: 'from-slate-900/40 to-slate-950/40',
  steel: 'from-slate-800/40 to-slate-950/40',
  fairy: 'from-pink-900/40 to-pink-950/40'
};

const typeBorders: Record<string, string> = {
  normal: 'border-stone-500/30',
  fire: 'border-red-500/30',
  water: 'border-blue-500/30',
  electric: 'border-yellow-500/30',
  grass: 'border-green-500/30',
  ice: 'border-cyan-500/30',
  fighting: 'border-orange-500/30',
  poison: 'border-purple-500/30',
  ground: 'border-amber-500/30',
  flying: 'border-indigo-500/30',
  psychic: 'border-pink-500/30',
  bug: 'border-lime-500/30',
  rock: 'border-stone-500/30',
  ghost: 'border-violet-500/30',
  dragon: 'border-indigo-500/30',
  dark: 'border-slate-500/30',
  steel: 'border-slate-500/30',
  fairy: 'border-pink-500/30'
};

export default function TeamViewerPage() {
  const [isDragging, setIsDragging] = useState(false);
  const [parseResult, setParseResult] = useState<SaveParseResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (file: File) => {
    try {
      const buffer = await file.arrayBuffer();
      const result = parseSaveFile(buffer, file.name);
      
      if (!result.success) {
        toast.error(result.error || 'Error al procesar el archivo');
        return;
      }

      setParseResult(result);
      toast.success('Archivo cargado correctamente');
    } catch (err) {
      console.error(err);
      toast.error('Ocurrió un error al leer el archivo.');
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      handleFileChange(file);
    }
  };

  const getHpColor = (percent: number) => {
    if (percent > 50) return 'bg-green-500';
    if (percent > 20) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Layout>
      <div className="container max-w-6xl py-8">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
              <Gamepad2 className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                Visor de Equipo
              </h1>
              {parseResult?.game && (
                <div className="mt-2 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                  {parseResult.game}
                </div>
              )}
            </div>
          </div>

          {parseResult && (
            <Button
              variant="outline"
              onClick={() => setParseResult(null)}
              className="glass-card shrink-0 hover:bg-white/5"
            >
              Cargar otro archivo
            </Button>
          )}
        </header>

        {!parseResult ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "w-full max-w-2xl mx-auto mt-12 rounded-3xl border-2 border-dashed transition-all duration-200 ease-out",
              isDragging
                ? "border-indigo-500 bg-indigo-500/10 scale-105"
                : "border-white/10 glass-card hover:border-white/20"
            )}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
          >
            <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
              <div className={cn(
                "w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors duration-200",
                isDragging ? "bg-indigo-500/20 text-indigo-400" : "bg-white/5 text-white/40"
              )}>
                {isDragging ? <Upload className="w-10 h-10" /> : <FileUp className="w-10 h-10" />}
              </div>
              <h3 className="text-xl font-medium text-white mb-2">Cargar archivo de guardado</h3>
              <p className="text-white/50 max-w-sm mb-8">
                Arrastra aquí tu archivo .dsv, .sav o .main, o haz clic para seleccionarlo manualmente.
              </p>
              
              <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    handleFileChange(e.target.files[0]);
                  }
                }}
                accept=".dsv,.sav,.main"
                className="hidden"
              />
              
              <Button
                size="lg"
                onClick={() => fileInputRef.current?.click()}
                className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl"
              >
                Seleccionar archivo
              </Button>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {parseResult.party?.map((pokemon: ParsedPokemon, index: number) => {
              const dexData = pokedex.find(p => p.id === pokemon.speciesId);
              const primaryType = dexData?.types[0]?.toLowerCase() || 'normal';
              const bgGradient = typeGradients[primaryType] || typeGradients.normal;
              const borderColor = typeBorders[primaryType] || typeBorders.normal;
              
              // Determine species name for display
              let speciesNameDisplay = '';
              if (pokemon.nickname && dexData && pokemon.nickname !== dexData.name) {
                speciesNameDisplay = dexData.name;
              }

              // Sprite URL
              const spriteBase = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';
              const spriteUrl = pokemon.shiny 
                ? `${spriteBase}/shiny/${pokemon.speciesId}.png`
                : `${spriteBase}/${pokemon.speciesId}.png`;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  className={cn(
                    "glass-card-elevated relative overflow-hidden rounded-2xl border bg-gradient-to-br",
                    bgGradient,
                    borderColor
                  )}
                >
                  <div className="p-5 flex flex-col h-full z-10 relative">
                    
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-white truncate max-w-[160px]">
                            {pokemon.nickname || dexData?.name || 'Desconocido'}
                          </h3>
                          {pokemon.shiny && (
                            <Sparkles className="w-4 h-4 text-yellow-400" />
                          )}
                        </div>
                        {speciesNameDisplay && (
                          <p className="text-sm text-white/60">{speciesNameDisplay}</p>
                        )}
                      </div>
                      <div className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-sm font-bold text-white">
                        Nv. {pokemon.level}
                      </div>
                    </div>

                    {/* Sprite and Types */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="relative w-24 h-24 shrink-0 rounded-full bg-black/20 border border-white/10 flex items-center justify-center">
                        <img 
                          src={spriteUrl} 
                          alt={pokemon.nickname || dexData?.name || 'Pokemon'}
                          className="w-20 h-20 object-contain drop-shadow-md pixelated"
                          onError={(e) => {
                            // Fallback if sprite not found
                            (e.target as HTMLImageElement).src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';
                          }}
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {dexData?.types.map((type) => {
                            const t = type.toLowerCase();
                            return (
                              <span 
                                key={type}
                                className={cn(
                                  "px-2 py-0.5 rounded text-[11px] font-semibold tracking-wide uppercase",
                                  typeColors[t] || typeColors.normal
                                )}
                              >
                                {typeLabels[t] || type}
                              </span>
                            );
                          })}
                        </div>
                        
                        {pokemon.nature !== undefined && natureNames[pokemon.nature] && (
                          <div className="text-sm text-white/70">
                            <span className="text-white/40 text-xs">Naturaleza:</span> {natureNames[pokemon.nature]}
                          </div>
                        )}
                        
                        {pokemon.heldItem !== undefined && pokemon.heldItem > 0 && itemNames[pokemon.heldItem] && (
                          <div className="text-sm text-white/70">
                            <span className="text-white/40 text-xs">Objeto:</span> {itemNames[pokemon.heldItem]}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Stats/HP Bar (Optional: Display if HP data is available in ParsedPokemon, else skip or mock) */}
                    {pokemon.hp !== undefined && pokemon.maxHp !== undefined && (
                      <div className="mb-5">
                        <div className="flex justify-between text-xs mb-1 text-white/70">
                          <span>PS</span>
                          <span>{pokemon.hp} / {pokemon.maxHp}</span>
                        </div>
                        <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full transition-all duration-500", getHpColor((pokemon.hp / pokemon.maxHp) * 100))}
                            style={{ width: `${Math.max(0, Math.min(100, (pokemon.hp / pokemon.maxHp) * 100))}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Moves */}
                    <div className="mt-auto">
                      <div className="text-xs text-white/40 mb-2 uppercase tracking-wider font-semibold">Movimientos</div>
                      <div className="grid grid-cols-2 gap-2">
                        {pokemon.moves?.map((moveId, mIdx) => {
                          const moveName = moveId > 0 ? (moveNames[moveId] || `Movimiento ${moveId}`) : '-';
                          return (
                            <div 
                              key={mIdx}
                              className="px-2.5 py-1.5 rounded-md bg-black/30 border border-white/5 text-sm text-white/90 truncate text-center shadow-inner"
                            >
                              {moveName}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
}
