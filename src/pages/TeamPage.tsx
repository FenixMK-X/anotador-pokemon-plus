import { useCallback, useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, Users, X, Sparkles, FileWarning, Loader2, Skull, Gamepad2, MonitorPlay } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { parseSaveFile, type ParsedSave, type ParsedMon } from '@/lib/saveParser';
import { NATURES } from '../lib/saveParser/natures';
import { pokedex } from '@/data/pokedex';
import { useMegalocker } from '@/contexts/MegalockerContext';

const TEAM_STORAGE_KEY = 'megalocker-team-save';

const speciesIndex = new Map(pokedex.map((p) => [p.id, p]));

const TYPE_LABELS: Record<string, string> = {
  normal: 'Normal', fire: 'Fuego', water: 'Agua', electric: 'Eléctrico', grass: 'Planta',
  ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno', ground: 'Tierra', flying: 'Volador',
  psychic: 'Psíquico', bug: 'Bicho', rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón',
  dark: 'Siniestro', steel: 'Acero', fairy: 'Hada',
};

const POKEBALL_NAMES: Record<number, string> = {
  1: 'master-ball', 2: 'ultra-ball', 3: 'great-ball', 4: 'poke-ball',
  5: 'safari-ball', 6: 'net-ball', 7: 'dive-ball', 8: 'nest-ball',
  9: 'repeat-ball', 10: 'timer-ball', 11: 'luxury-ball', 12: 'premier-ball',
  13: 'dusk-ball', 14: 'heal-ball', 15: 'quick-ball', 16: 'cherish-ball',
  17: 'fast-ball', 18: 'level-ball', 19: 'lure-ball', 20: 'heavy-ball',
  21: 'love-ball', 22: 'friend-ball', 23: 'moon-ball', 24: 'sport-ball',
  25: 'dream-ball',
};
const getPokeballName = (id?: number) => id ? (POKEBALL_NAMES[id] || 'poke-ball') : 'poke-ball';


function loadStoredTeam(): ParsedSave | null {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ParsedSave) : null;
  } catch {
    return null;
  }
}

export default function TeamPage() {
  const { addFallenPokemon, graveyard } = useMegalocker();
  const [save, setSave] = useState<ParsedSave | null>(() => loadStoredTeam());
  const [loading, setLoading] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [showStats, setShowStats] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleKill = (mon: ParsedMon, name: string) => {
    if (window.confirm(`¿Estás seguro que ${mon.nickname || name} ha muerto en combate? Se añadirá al cementerio.`)) {
      addFallenPokemon({
        species: name,
        nickname: mon.nickname || undefined,
        level: mon.level,
        causeOfDeath: 'Crítico',
      });
      toast.success(`${mon.nickname || name} ha sido enviado al cementerio.`, { icon: '🪦' });
    }
  };

  const handleFile = useCallback(async (file: File) => {
    setLoading(true);
    try {
      const buffer = await file.arrayBuffer();
      // Cede el hilo para que se pinte el spinner antes del parseo.
      await new Promise((r) => setTimeout(r, 30));
      const parsed = parseSaveFile(buffer);
      if (!parsed) {
        toast.error('No se pudo leer el equipo de ese archivo', {
          description: 'Formatos soportados: .sav / .dsv (Gen 3-5) y .main (Gen 6-8) sin encriptar.',
        });
        return;
      }
      setSave(parsed);
      localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(parsed));
      toast.success(`Equipo cargado (${parsed.formatLabel})`, { icon: '⚔️' });
    } catch {
      toast.error('Error al leer el archivo');
    } finally {
      setLoading(false);
    }
  }, []);

  // Se eliminó la selección automática inicial del primer Pokémon

  const clearTeam = () => {
    localStorage.removeItem(TEAM_STORAGE_KEY);
    setSave(null);
  };

  return (
    <Layout>
      <div className="space-y-6 pb-28">
        <header className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Users className="text-primary" size={24} />
            Equipo
          </h1>
          <p className="text-sm text-muted-foreground">
            Importá tu partida guardada y mirá tu equipo actual sin salir de la app.
          </p>
        </header>

        {!save && (
          <div className="glass-card rounded-2xl p-5 space-y-4 border border-white/10">
            <input
              ref={inputRef}
              type="file"
              accept=".sav,.dsv,.dat,.main,application/octet-stream"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
                e.target.value = '';
              }}
            />
            <Button className="w-full" disabled={loading} onClick={() => inputRef.current?.click()}>
              {loading ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
              {loading ? 'Leyendo partida…' : 'Importar archivo de guardado'}
            </Button>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Soporta <strong>.sav</strong> de GBA (Gen 3), <strong>.sav/.dsv</strong> de NDS (Gen 4-5) y{' '}
              <strong>.main</strong> desencriptado de 3DS/Switch (Gen 6-8). Todo se procesa en tu dispositivo:
              el archivo nunca se sube a ningún lado.
            </p>
          </div>
        )}

        {save && (
          <div className="flex items-center justify-between gap-2 mb-6 w-full bg-black/20 rounded-xl p-2 border border-white/5">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar whitespace-nowrap pl-2">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white/90 mr-1 shrink-0">
                Tu Equipo
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-md text-white/70 font-medium shrink-0">
                <Gamepad2 size={12} className="opacity-70" />
                {save.formatLabel.split(' (')[0]}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-md text-white/70 font-medium shrink-0">
                <MonitorPlay size={12} className="opacity-70" />
                {save.formatLabel.includes('(') ? save.formatLabel.split('(')[1].replace(')', '') : 'Desconocida'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs px-2 py-1 bg-white/5 border border-white/10 rounded-md text-white/70 font-medium shrink-0">
                <Users size={12} className="opacity-70" />
                {save.team.length} {save.team.length === 1 ? 'miembro' : 'miembros'}
              </span>
            </div>
            <Button variant="ghost" size="sm" onClick={clearTeam} className="shrink-0 h-8 px-2 text-white/50 hover:text-white hover:bg-white/10">
              <X size={14} className="mr-1" /> Limpiar
            </Button>
          </div>
        )}

        {save ? (
          <div className="space-y-12 pt-4">
            {/* Tarjeta del Pokémon Seleccionado */}
            {(() => {
              const selectedMon = selectedSlot !== null ? save.team.find(m => m.slot === selectedSlot) : null;
              if (!selectedMon) return null;
              
              const data = speciesIndex.get(selectedMon.species);
              const name = data?.name ?? `#${selectedMon.species}`;
              
              return (
                <motion.div
                  key={`card-${selectedMon.slot}`}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="relative glass-card rounded-[2rem] p-6 border border-white/20 overflow-hidden shadow-2xl mx-auto max-w-sm backdrop-blur-xl bg-black/40"
                >
                  {/* Resplandor de fondo según si es shiny o normal */}
                  <div className={`absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[80px] opacity-30 pointer-events-none ${selectedMon.shiny ? 'bg-yellow-400' : 'bg-primary'}`} />
                  
                  <div className="flex items-center gap-6 relative z-10">
                    <div className="relative">
                      <div className="absolute inset-0 bg-white/5 rounded-full blur-xl" />
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${selectedMon.shiny ? 'shiny/' : ''}${selectedMon.species}.png`}
                        alt={name}
                        loading="lazy"
                        className="w-28 h-28 object-contain drop-shadow-xl relative z-10 scale-125"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-2xl font-black tracking-tight truncate drop-shadow-sm">{selectedMon.nickname || name}</h2>
                          {selectedMon.gender === 'M' && <span className="text-blue-400 font-bold drop-shadow-sm">♂</span>}
                          {selectedMon.gender === 'F' && <span className="text-pink-400 font-bold drop-shadow-sm">♀</span>}
                          {selectedMon.shiny && <Sparkles size={18} className="text-yellow-400 shrink-0 drop-shadow-md" />}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 shrink-0 text-muted-foreground hover:text-red-500 hover:bg-red-500/20 rounded-full transition-colors"
                          onClick={() => handleKill(selectedMon, name)}
                          title="Reportar como caído"
                        >
                          <Skull size={18} />
                        </Button>
                      </div>
                      
                      {selectedMon.nickname && selectedMon.nickname.toLowerCase() !== name.toLowerCase() && (
                        <p className="text-sm font-medium text-muted-foreground mb-3">{name}</p>
                      )}
                      
                      <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md">
                          Nv. {selectedMon.level}
                        </span>
                        {data?.types.map((t) => (
                          <span
                            key={t}
                            className="text-xs font-bold px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary backdrop-blur-md"
                          >
                            {TYPE_LABELS[t] ?? t}
                          </span>
                        ))}
                      </div>
                      
                      {(selectedMon.nature || selectedMon.ability) && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {selectedMon.nature && (
                            <span className="text-xs font-medium px-3 py-1 rounded-md bg-secondary/50 border border-border inline-flex items-center gap-1">
                              {selectedMon.nature}
                              {(() => {
                                const nat = NATURES.find(n => n.name === selectedMon.nature);
                                if (!nat || (!nat.increasedStat && !nat.decreasedStat)) return <span className="text-muted-foreground ml-1">(Neutra)</span>;
                                return (
                                  <span className="flex gap-2 ml-2">
                                    {nat.increasedStat && <span className="text-red-400 font-bold">+{nat.increasedStat.toUpperCase()}</span>}
                                    {nat.decreasedStat && <span className="text-blue-400 font-bold">-{nat.decreasedStat.toUpperCase()}</span>}
                                  </span>
                                );
                              })()}
                            </span>
                          )}
                          {selectedMon.ability && (
                            <span className="text-xs font-medium px-3 py-1 rounded-md bg-purple-500/20 text-purple-200 border border-purple-500/30 inline-flex items-center capitalize">
                              {selectedMon.ability}
                            </span>
                          )}
                        </div>
                      )}
                      
                      {selectedMon.maxHp != null && selectedMon.currentHp != null && (
                        <div className="mt-4">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">HP</span>
                            <span className="text-xs font-mono font-bold">
                              {selectedMon.currentHp} / {selectedMon.maxHp}
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-black/40 border border-white/5 overflow-hidden shadow-inner">
                            <div
                              className="h-full rounded-full transition-all duration-700 ease-out relative"
                              style={{
                                width: `${(selectedMon.currentHp / selectedMon.maxHp) * 100}%`,
                                backgroundImage:
                                  selectedMon.currentHp / selectedMon.maxHp > 0.5
                                    ? 'linear-gradient(90deg, #22c55e, #4ade80)'
                                    : selectedMon.currentHp / selectedMon.maxHp > 0.2
                                    ? 'linear-gradient(90deg, #eab308, #fde047)'
                                    : 'linear-gradient(90deg, #dc2626, #ef4444)',
                                boxShadow:
                                  selectedMon.currentHp / selectedMon.maxHp > 0.5
                                    ? '0 0 10px rgba(74, 222, 128, 0.4)'
                                    : selectedMon.currentHp / selectedMon.maxHp > 0.2
                                    ? '0 0 10px rgba(250, 204, 21, 0.4)'
                                    : '0 0 10px rgba(239, 68, 68, 0.4)',
                              }}
                            >
                              <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent opacity-50" />
                            </div>
                          </div>
                        </div>
                      )}

                      {(selectedMon.ivs || selectedMon.evs) && (
                        <div className="mt-3">
                          <button
                            onClick={() => setShowStats(prev => prev === selectedMon.slot ? null : selectedMon.slot)}
                            className="w-full text-xs font-bold px-3 py-1.5 rounded-md bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                          >
                            📊 {showStats === selectedMon.slot ? 'Ocultar Stats' : 'Ver Stats'}
                          </button>
                          
                          {showStats === selectedMon.slot && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 rounded-lg bg-black/20 border border-white/10 overflow-hidden"
                            >
                              <table className="w-full text-xs">
                                <thead>
                                  <tr className="border-b border-white/10">
                                    <th className="px-2 py-1.5 text-left text-muted-foreground font-medium">Stat</th>
                                    <th className="px-2 py-1.5 text-center text-muted-foreground font-medium">IVs</th>
                                    <th className="px-2 py-1.5 text-center text-muted-foreground font-medium">EVs</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {(['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const).map((stat) => (
                                    <tr key={stat} className="border-b border-white/5">
                                      <td className="px-2 py-1 font-bold uppercase">{stat}</td>
                                      <td className="px-2 py-1 text-center">
                                        {selectedMon.ivs && (
                                          <span className={
                                            selectedMon.ivs[stat] === 31 ? 'text-green-400 font-bold' :
                                            selectedMon.ivs[stat] === 0 ? 'text-red-400 font-bold' :
                                            ''
                                          }>
                                            {selectedMon.ivs[stat]}
                                          </span>
                                        )}
                                      </td>
                                      <td className="px-2 py-1 text-center">
                                        {selectedMon.evs && (
                                          <span className={selectedMon.evs[stat] === 252 ? 'text-yellow-400 font-bold' : ''}>
                                            {selectedMon.evs[stat]}
                                          </span>
                                        )}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                              {selectedMon.evs && (
                                <div className="px-2 py-1.5 border-t border-white/10 text-xs text-muted-foreground text-right">
                                  Total EVs: <span className="font-bold text-foreground">{selectedMon.evs.hp + selectedMon.evs.atk + selectedMon.evs.def + selectedMon.evs.spa + selectedMon.evs.spd + selectedMon.evs.spe}</span> / 510
                                </div>
                              )}
                            </motion.div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })()}

            {/* Cuadrícula 3x2 de Pokéballs */}
            <div className="grid grid-cols-3 gap-y-12 gap-x-4 px-4 max-w-sm mx-auto">
              {Array.from({ length: 6 }).map((_, idx) => {
                const slot = idx + 1;
                const mon = save.team.find(m => m.slot === slot);
                const isSelected = selectedSlot === slot;
                
                let isDead = false;
                if (mon) {
                  const monName = speciesIndex.get(mon.species)?.name ?? `#${mon.species}`;
                  isDead = graveyard.some(g => 
                    g.species === monName && 
                    (g.nickname || '') === (mon.nickname || '') && 
                    g.level === mon.level
                  );
                }

                if (!mon) {
                  return (
                    <div key={`empty-${slot}`} className="flex flex-col items-center justify-end aspect-square relative">
                      <div className="absolute bottom-2 w-3/4 h-3 bg-black/20 rounded-[100%] blur-[2px]" />
                    </div>
                  );
                }

                return (
                  <button
                    key={`ball-${mon.slot}`}
                    onClick={() => setSelectedSlot(prev => prev === mon.slot ? null : mon.slot)}
                    className="relative flex flex-col items-center justify-end outline-none group focus-visible:ring-2 focus-visible:ring-primary aspect-square"
                  >
                    {/* Haz de luz si está seleccionada */}
                    {isSelected && (
                      <motion.div 
                        layoutId="beam"
                        className="absolute bottom-4 w-12 h-36 bg-gradient-to-t from-primary/50 via-primary/20 to-transparent blur-md -z-10 origin-bottom"
                      />
                    )}

                    {/* Pedestal */}
                    <div className="absolute bottom-1 w-3/4 h-4 bg-black/60 rounded-[100%] blur-[3px] transition-colors duration-500 group-hover:bg-primary/50" />
                    <div className="absolute bottom-0.5 w-2/3 h-1.5 bg-white/20 rounded-[100%] blur-[1px] shadow-[0_0_12px_rgba(255,255,255,0.2)] group-hover:bg-white/40 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-500" />
                    
                    {/* Pokéball */}
                    <motion.div
                      animate={{ 
                        y: isSelected ? -16 : 0,
                        scale: isSelected ? 1.2 : 1,
                      }}
                      whileHover={{ scale: isSelected ? 1.2 : 1.1, y: isSelected ? -16 : -4 }}
                      className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center"
                    >
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`}
                        alt="Pokéball"
                        className={`w-full h-full object-contain transition-all duration-300 ${isDead ? 'opacity-50 grayscale' : isSelected ? 'brightness-125 drop-shadow-[0_0_20px_rgba(255,255,255,0.7)]' : 'opacity-80 drop-shadow-lg grayscale-[0.2]'}`}
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png';
                        }}
                      />
                      {isDead && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <X size={48} strokeWidth={3} className="text-red-500 drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]" />
                        </div>
                      )}
                    </motion.div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          !loading && (
            <div className="text-center py-12 text-muted-foreground space-y-2">
              <FileWarning className="mx-auto opacity-40" size={40} />
              <p className="text-sm">Todavía no importaste ninguna partida.</p>
            </div>
          )
        )}
      </div>
    </Layout>
  );
}
