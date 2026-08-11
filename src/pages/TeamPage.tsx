import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Users, X, Sparkles, FileWarning, Loader2 } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { parseSaveFile, type ParsedSave } from '@/lib/saveParser';
import { pokedex } from '@/data/pokedex';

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
  const [save, setSave] = useState<ParsedSave | null>(() => loadStoredTeam());
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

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

        {save && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {save.formatLabel} · {save.team.length} miembros
            </span>
            <Button variant="ghost" size="sm" onClick={clearTeam}>
              <X size={14} /> Limpiar
            </Button>
          </div>
        )}

        {save ? (
          <div className="grid gap-3">
            {save.team.map((mon, i) => {
              const data = speciesIndex.get(mon.species);
              const name = data?.name ?? `#${mon.species}`;
              return (
                <motion.div
                  key={mon.slot}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: Math.min(i * 0.04, 0.2) }}
                  className="glass-card rounded-2xl p-4 border border-white/10 flex items-center gap-4"
                >
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${mon.species}.png`}
                    alt={name}
                    loading="lazy"
                    width={64}
                    height={64}
                    className="w-16 h-16 shrink-0 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold truncate">{mon.nickname || name}</span>
                      {mon.shiny && <Sparkles size={14} className="text-primary shrink-0" />}
                      {mon.pokeballId !== undefined && (
                        <div className="relative group flex items-center">
                          <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`}
                            alt="Pokéball"
                            className="w-5 h-5 object-contain opacity-80"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png';
                            }}
                          />
                        </div>
                      )}
                    </div>
                    {mon.nickname && mon.nickname.toLowerCase() !== name.toLowerCase() && (
                      <p className="text-xs text-muted-foreground truncate">{name}</p>
                    )}
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                        Nv. {mon.level}
                      </span>
                      {data?.types.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary"
                        >
                          {TYPE_LABELS[t] ?? t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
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
