import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Capacitor } from '@capacitor/core';
import { Check, ClipboardCopy, ExternalLink, Globe, Server, Share2, Swords, Users } from 'lucide-react';
import { toast } from 'sonner';
import { Layout } from '@/components/Layout';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useAuth } from '@/contexts/AuthContext';
import { getTeamStorageKey } from '@/hooks/megalockerDb';
import { toShowdownFormat } from '@/lib/showdown/serializer';
import { OFFICIAL_SHOWDOWN_URL, normalizeServerUrl } from '@/lib/showdown/combatLinks';
import type { ParsedSave } from '@/lib/saveParser';
import { pokedex } from '@/data/pokedex';
import { cn } from '@/lib/utils';

/**
 * Combate con amigos en Pokémon Showdown (plan 31, Fase 1).
 * Reemplaza al simulador propio que había dentro de la app: ahora se copia el equipo
 * en formato Showdown y se abre la sala, ya sea el Showdown oficial o el servidor
 * propio que el anfitrión enciende solo cuando van a jugar.
 */

const SERVER_STORAGE_KEY = 'megalocker-showdown-server';
function loadStoredTeam(storageKey: string): ParsedSave | null {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && Array.isArray(parsed.team) ? (parsed as ParsedSave) : null;
  } catch {
    return null;
  }
}

function openExternal(url: string) {
  if (Capacitor.isNativePlatform()) {
    // En el APK, Capacitor abre los enlaces externos en el navegador del sistema.
    window.location.href = url;
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export default function CombatPage() {
  const { randomizerData } = useMegalocker();
  const { user, activeSlotId } = useAuth();
  // Cada cuenta y cada partida guarda su propio equipo (misma clave que la pantalla Equipo).
  const teamStorageKey = getTeamStorageKey(user?.id ?? null, activeSlotId);
  const [save] = useState<ParsedSave | null>(() => loadStoredTeam(teamStorageKey));
  const [mode, setMode] = useState<'official' | 'own'>(() => {
    try {
      return localStorage.getItem(SERVER_STORAGE_KEY) ? 'own' : 'official';
    } catch {
      return 'official';
    }
  });
  const [serverInput, setServerInput] = useState(() => {
    try {
      return localStorage.getItem(SERVER_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [copied, setCopied] = useState(false);

  const team = useMemo(() => (save?.team || []).filter((m) => m && m.species), [save]);
  const ownUrl = normalizeServerUrl(serverInput);
  const roomUrl = mode === 'official' ? OFFICIAL_SHOWDOWN_URL : ownUrl;

  const saveServer = (value: string) => {
    setServerInput(value);
    try {
      const url = normalizeServerUrl(value);
      if (url) localStorage.setItem(SERVER_STORAGE_KEY, url);
      else if (!value.trim()) localStorage.removeItem(SERVER_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const copyTeam = async () => {
    if (team.length === 0) return;
    const text = toShowdownFormat(team, randomizerData);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Equipo copiado', { description: 'Pegalo en Showdown: Teambuilder → New Team → Import.' });
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error('No se pudo copiar el equipo');
    }
  };

  const shareRoom = async () => {
    if (!roomUrl) return;
    const shareData = { title: 'Combate Megalocker', text: '¡Entrá a combatir conmigo en Showdown!', url: roomUrl };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(roomUrl);
      toast.success('Link copiado para tu amigo');
    } catch {
      // el usuario canceló el menú de compartir
    }
  };

  return (
    <Layout>
      <div className="p-4 pb-28 space-y-5 max-w-2xl mx-auto">
        <motion.header initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="pt-4 space-y-1">
          <div className="flex items-center gap-3">
            <Swords className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Combate con amigos</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Copiá tu equipo, abrí la sala de Pokémon Showdown y desafiá a tu amigo.
          </p>
        </motion.header>

        {/* Paso 1: equipo */}
        <section className="glass-card rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full gradient-gold text-primary-foreground text-sm font-black flex items-center justify-center">1</span>
            <h2 className="font-display font-bold text-lg">Tu equipo</h2>
            {save?.formatLabel && <span className="ml-auto text-[11px] text-muted-foreground">{save.formatLabel}</span>}
          </div>

          {team.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 p-5 text-center space-y-3">
              <p className="text-sm text-muted-foreground">Todavía no cargaste tu partida. Cargala en Equipo y volvé.</p>
              <Link
                to="/team"
                className="inline-flex items-center justify-center h-11 px-5 rounded-2xl bg-primary/15 border border-primary/30 text-primary font-bold"
              >
                Ir a Equipo
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {team.slice(0, 6).map((mon, i) => {
                  const name = pokedex.find((p) => p.id === mon.species)?.name || `#${mon.species}`;
                  return (
                    <div key={`${mon.species}-${i}`} className="rounded-2xl bg-black/30 border border-white/10 p-2 flex flex-col items-center">
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${mon.species}.png`}
                        alt=""
                        className="w-14 h-14 object-contain [image-rendering:pixelated]"
                        onError={(e) => {
                          e.currentTarget.style.visibility = 'hidden';
                        }}
                      />
                      <span className="text-[11px] font-semibold text-foreground truncate max-w-full">{mon.nickname || name}</span>
                      <span className="text-[10px] text-muted-foreground">Nv. {mon.level}</span>
                    </div>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={copyTeam}
                className="w-full h-12 rounded-2xl gradient-gold text-primary-foreground font-extrabold flex items-center justify-center gap-2 active:scale-[0.98] transition-transform cursor-pointer"
              >
                {copied ? <Check size={18} /> : <ClipboardCopy size={18} />}
                {copied ? '¡Copiado!' : 'Copiar mi equipo para Showdown'}
              </button>
              {randomizerData?.active && (
                <p className="text-[11px] text-muted-foreground">Incluye las habilidades random de tu log del randomizer.</p>
              )}
            </>
          )}
        </section>

        {/* Paso 2: sala */}
        <section className="glass-card rounded-3xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full gradient-gold text-primary-foreground text-sm font-black flex items-center justify-center">2</span>
            <h2 className="font-display font-bold text-lg">Sala de combate</h2>
          </div>

          <div role="radiogroup" aria-label="Servidor" className="grid grid-cols-2 gap-2">
            {([
              { id: 'official', label: 'Showdown oficial', icon: Globe },
              { id: 'own', label: 'Nuestro servidor', icon: Server },
            ] as const).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={mode === id}
                onClick={() => setMode(id)}
                className={cn(
                  'h-12 rounded-2xl border text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer',
                  mode === id ? 'border-primary bg-primary/15 text-primary' : 'border-white/10 bg-white/[0.04] text-muted-foreground',
                )}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>

          {mode === 'own' && (
            <div className="space-y-1.5">
              <label htmlFor="showdown-server" className="text-xs font-semibold text-muted-foreground">
                Link del servidor (te lo pasa quien lo encendió)
              </label>
              <input
                id="showdown-server"
                type="url"
                inputMode="url"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="https://algo.trycloudflare.com"
                value={serverInput}
                onChange={(e) => saveServer(e.target.value)}
                className="w-full h-12 rounded-2xl bg-black/40 border border-white/10 px-4 text-sm text-foreground focus:outline-none focus:border-primary"
              />
              {serverInput.trim() && !ownUrl && <p className="text-xs text-accent">Ese link no parece válido.</p>}
              <p className="text-[11px] text-muted-foreground">
                El servidor propio solo existe mientras el anfitrión lo tiene encendido en su PC.
              </p>
            </div>
          )}

          <div className="grid grid-cols-[1fr_auto] gap-2">
            <button
              type="button"
              disabled={!roomUrl}
              onClick={() => roomUrl && openExternal(roomUrl)}
              className="h-12 rounded-2xl bg-white/[0.07] border border-white/15 text-foreground font-bold flex items-center justify-center gap-2 disabled:opacity-40 cursor-pointer"
            >
              <ExternalLink size={17} /> Abrir Showdown
            </button>
            <button
              type="button"
              disabled={!roomUrl}
              onClick={shareRoom}
              aria-label="Compartir link con un amigo"
              className="h-12 w-12 rounded-2xl bg-white/[0.07] border border-white/15 text-foreground flex items-center justify-center disabled:opacity-40 cursor-pointer"
            >
              <Share2 size={17} />
            </button>
          </div>
        </section>

        {/* Paso 3: en Showdown */}
        <section className="glass-card rounded-3xl p-5 space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-full gradient-gold text-primary-foreground text-sm font-black flex items-center justify-center">3</span>
            <h2 className="font-display font-bold text-lg">En Showdown</h2>
            <Users size={16} className="ml-auto text-muted-foreground" />
          </div>
          <ol className="space-y-2 text-sm text-muted-foreground list-decimal pl-5">
            <li>Elegí un nombre de usuario (puede ser de invitado).</li>
            <li>
              Entrá a <strong className="text-foreground">Teambuilder → New Team → Import from text</strong>, pegá tu equipo y guardalo.
            </li>
            <li>
              Buscá a tu amigo por su nombre, tocá <strong className="text-foreground">Challenge</strong> y elegí el formato{' '}
              <strong className="text-foreground">Custom Game</strong> (acepta las habilidades random).
            </li>
          </ol>
        </section>
      </div>
    </Layout>
  );
}
