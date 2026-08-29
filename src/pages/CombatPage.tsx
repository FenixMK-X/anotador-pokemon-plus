import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Settings } from 'lucide-react';
import { Dex } from '@pkmn/dex';
import React, { Component } from 'react';

class ArenaErrorBoundary extends Component {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  render() {
    if ((this.state as any).hasError) {
      return (
        <div style={{ position: 'absolute', inset: 0, zIndex: 9999, backgroundColor: 'black', color: 'red', padding: '2rem', overflow: 'auto', fontFamily: 'monospace' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>CRASH EN BATTLE ARENA</h2>
          <p style={{ marginBottom: '1rem' }}>{(this.state as any).error?.toString()}</p>
        </div>
      );
    }
    return (this.props as any).children;
  }
}

import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { EN_MOVES } from '@/data/englishNames';
import { MOVES } from '@/data/moves';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';
import { toast } from 'sonner';
import { ClassicArenaView } from '@/components/combat/classic/ClassicArenaView';
import { P5ArenaView } from '@/components/combat/persona5/P5ArenaView';
import { CombatThemeModal, type CombatThemeConfig } from '@/components/combat/CombatThemeModal';

const DEFAULT_THEME_CONFIG: CombatThemeConfig = {
  arenaTheme: 'persona5',
  playerATheme: 'persona5',
  playerBTheme: 'persona5',
};

export default function CombatPage() {
  const navigate = useNavigate();
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();

  const [inputRoom, setInputRoom] = useState('');
  const [normalizeLevel] = useState(false);
  const [normalizeStats] = useState(false);
  const [battleRequest, setBattleRequest] = useState<any>(null);
  const [battleState, setBattleState] = useState<{ p1: any; p2: any }>({ p1: null, p2: null });
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [actionLog, setActionLog] = useState<string>('');

  const [themeConfig, setThemeConfig] = useState<CombatThemeConfig>(() => {
    try {
      const saved = localStorage.getItem('megalocker-combat-theme');
      return saved ? JSON.parse(saved) : DEFAULT_THEME_CONFIG;
    } catch {
      return DEFAULT_THEME_CONFIG;
    }
  });
  const [themeModalOpen, setThemeModalOpen] = useState(false);

  const handleUpdateThemeConfig = (newConfig: CombatThemeConfig) => {
    setThemeConfig(newConfig);
    try {
      localStorage.setItem('megalocker-combat-theme', JSON.stringify(newConfig));
    } catch (e) {
      console.error(e);
    }
  };

  const pushLog = (line: string) => {
    setActionLog(prev => {
      const next = prev ? `${prev}\n${line}` : line;
      const lines = next.split('\n');
      return lines.slice(-50).join('\n');
    });
  };

  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [actionLog]);

  const [logQueue, setLogQueue] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [spriteAnim, setSpriteAnim] = useState<{ p1: string; p2: string }>({ p1: '', p2: '' });
  const [menuLevel, setMenuLevel] = useState<'none' | 'root' | 'moves' | 'pokemon' | 'mecanicas'>('none');
  const engineRef = useRef<LocalBattleEngine | null>(null);

  const moveTypes = useRef<Record<string, string>>({});
  useEffect(() => {
    if (Object.keys(moveTypes.current).length === 0) {
      const map: Record<string, string> = {};
      for (const [id, enName] of Object.entries(EN_MOVES)) {
        const type = MOVES[Number(id)]?.type;
        if (type) map[enName.toLowerCase().replace(/[^a-z0-9]/g, '')] = type;
      }
      moveTypes.current = map;
    }
  }, []);

  const TYPE_COLORS_MAP: Record<string, string> = {
    fire: '#f08030', water: '#6890f0', grass: '#78c850', electric: '#f8d030',
    ice: '#98d8d8', fighting: '#c03028', poison: '#a040a0', ground: '#e0c068',
    flying: '#a890f0', psychic: '#f85888', bug: '#a8b820', rock: '#b8a038',
    ghost: '#705898', dragon: '#7038f8', dark: '#705848', steel: '#b8b8d0', fairy: '#ee99ac', normal: '#a8a878'
  };
  const TYPE_ICONS: Record<string, string> = {
    fire: '🔥', water: '💧', grass: '🌿', electric: '⚡', ice: '❄️', fighting: '👊', poison: '☠️', ground: '🌍',
    flying: '🌪️', psychic: '👁️', bug: '🐛', rock: '🪨', ghost: '👻', dragon: '🐉', dark: '🌙', steel: '⚙️', fairy: '✨', normal: '⭐'
  };
  const getTypeIcon = (moveNameRaw: string) => {
    if (!moveNameRaw) return null;
    const moveId = moveNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '');
    const type = moveTypes.current[moveId] || 'normal';
    return (
      <span
        className="inline-flex items-center justify-center w-6 h-6 rounded-full border-2 border-black mr-1 text-[11px]"
        style={{ backgroundColor: TYPE_COLORS_MAP[type] || TYPE_COLORS_MAP.normal }}
      >
        {TYPE_ICONS[type] || TYPE_ICONS.normal}
      </span>
    );
  };

  const handleBattleLog = (chunk: string) => {
    const lines = chunk.split('\n').filter(l => l.trim());
    setLogQueue(prev => [...prev, ...lines]);
  };

  useEffect(() => {
    if (status === 'idle' || status === 'error') {
      if (engineRef.current) { engineRef.current.destroy(); engineRef.current = null; }
      setLogQueue([]);
      setBattleState({ p1: null, p2: null });
      setBattleRequest(null);
    }
  }, [status]);

  useEffect(() => {
    return () => { if (engineRef.current) { engineRef.current.destroy(); engineRef.current = null; } };
  }, []);

  // Queue animation processor
  useEffect(() => {
    if (logQueue.length === 0 || isAnimating) return;
    setIsAnimating(true);
    const line = logQueue[0];
    let delay = 30;

    if (line.startsWith('|request|')) {
      try {
        const reqJson = JSON.parse(line.substring(9));
        setBattleRequest(reqJson);
        setSelectedAction(null);
        setMenuLevel('none');
        if (reqJson?.side?.id && reqJson?.active?.[0]) {
          const mySide = reqJson.side.id as 'p1' | 'p2';
          const active = reqJson.active[0];
          const activePoke = (reqJson.side.pokemon || []).find((p: any) => p.active);
          const hpNum = activePoke?.condition?.split(' ')[0] ?? active?.hp ?? '0/0';
          const status = activePoke?.condition?.split(' ')[1] ?? '';
          setBattleState(prev => ({
            ...prev,
            [mySide]: {
              ...(prev[mySide] || {}),
              name: activePoke?.ident?.substring(4) || activePoke?.ident || 'Player',
              species: activePoke?.details?.split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '') || '',
              level: parseInt(activePoke?.details?.match(/L(\d+)/)?.[1] || '50'),
              hp: hpNum,
              status,
              rawDetails: activePoke?.details || '',
            },
          }));
        }
      } catch (e) { console.error("Error parsing request JSON:", e); }
    } else {
      const parts = line.split('|');
      const action = parts[1];

      if (action === 'move') {
        const attackerSide = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const moveName = parts[3] || '';

        let category = 'physical';
        try {
          const moveData = Dex.moves.get(moveName);
          if (moveData && moveData.category) {
            category = moveData.category.toLowerCase();
          }
        } catch (e) {}

        pushLog(`${parts[2]?.substring(5)} usó ${moveName}!`);
        if (attackerSide === 'p1' || attackerSide === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [attackerSide]: category }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [attackerSide]: '' })), 600);
        }
        delay = 800;
      } else if (action === '-damage' || action === '-heal') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const hpRaw = parts[3] || '';
        const hp = hpRaw.split(' ')[0];
        const status = hpRaw.split(' ')[1];
        if (player === 'p1' || player === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [player]: 'hit' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 400);
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp, ...(status !== undefined ? { status } : {}) } }));
        }
        if (action === '-heal') pushLog('Se recuperó HP.');
        delay = 1200;
      } else if (action === 'switch' || action === 'drag') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const name = (parts[2]?.substring(5) || '').trim();
        const rawDetails = parts[3] || '';
        const species = rawDetails.split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '');
        const hpRaw = parts[4] || '';
        const hp = hpRaw.split(' ')[0];
        const status = hpRaw.split(' ')[1] || '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { name, species, hp, status, rawDetails } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'enter' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 600);
        }
        pushLog(`¡${name} entró al campo!`);
        delay = 900;
      } else if (action === 'faint') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp: '0 fnt' } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'faint' }));
        }
        pushLog(`${parts[2]?.substring(5)} se debilitó...`);
        delay = 1200;
      } else if (action === '-supereffective') {
        pushLog('¡Es súper efectivo!'); delay = 600;
      } else if (action === '-resisted') {
        pushLog('No es muy efectivo...'); delay = 600;
      } else if (action === '-crit') {
        pushLog('¡Golpe crítico!'); delay = 500;
      } else if (action === '-miss') {
        pushLog('¡El ataque falló!'); delay = 800;
      } else if (action === '-immune') {
        const pokeName = parts[2] ? parts[2].substring(5) : 'el objetivo';
        pushLog(`¡No afecta a ${pokeName}!`); delay = 1000;
      } else if (action === '-fail') {
        pushLog('¡Pero falló!'); delay = 800;
      } else if (action === '-block') {
        pushLog('¡El ataque fue bloqueado!'); delay = 800;
      } else if (action === '-prepare') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        const moveName = parts[3] || '';
        pushLog(`¡${pokeName} se está preparando para ${moveName}!`); delay = 1000;
      } else if (action === '-mustrecharge') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        pushLog(`¡${pokeName} debe recargar energía!`); delay = 1000;
      } else if (action === '-weather') {
        const weather = parts[2] || '';
        if (weather && weather !== 'none') {
          pushLog(`El clima cambió a ${weather}`); delay = 1000;
        } else if (weather === 'none') {
          pushLog('El clima se despejó'); delay = 1000;
        }
      } else if (action === '-fieldstart') {
        const field = parts[2] || '';
        pushLog(`Se activó ${field}`); delay = 1000;
      } else if (action === '-fieldend') {
        const field = parts[2] || '';
        pushLog(`${field} terminó`); delay = 1000;
      } else if (action === '-sidestart') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        pushLog(`${effect} afecta al equipo ${side}`); delay = 1000;
      } else if (action === '-sideend') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        pushLog(`${effect} desapareció del equipo ${side}`); delay = 1000;
      } else if (action === '-boost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        pushLog(`¡Estadísticas de ${pokeName} subieron!`); delay = 800;
      } else if (action === '-unboost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        pushLog(`¡Estadísticas de ${pokeName} bajaron!`); delay = 800;
      } else if (action === '-status') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        const status = parts[3] || '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), status } }));
        }
        pushLog(`¡${pokeName} sufre un problema de estado!`); delay = 800;
      } else if (action === '-curestatus') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), status: '' } }));
        }
        pushLog(`¡${pokeName} se ha curado!`); delay = 800;
      } else if (action === 'turn') {
        pushLog(`--- Turno ${parts[2]} ---`); delay = 400;
      } else if (action === 'start') {
        pushLog('¡Comienza la batalla!'); delay = 600;
      }
    }

    setTimeout(() => { setLogQueue(prev => prev.slice(1)); setIsAnimating(false); }, delay);
  }, [logQueue, isAnimating]);

  const getMyPackedTeam = () => {
    try {
      const stored = localStorage.getItem('megalocker-team-save');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.team) return toPackedShowdownFormat(parsed.team, { normalizeLevel, normalizeStats });
      }
    } catch (e) { console.error(e); }
    return '';
  };

  useEffect(() => {
    if (status === 'connected' && !isHost) {
      const myTeam = getMyPackedTeam();
      sendMessage({ type: 'TEAM_DATA', payload: myTeam });
    }
  }, [status, isHost, sendMessage]);

  useEffect(() => {
    setOnMessage((msg) => {
      if (msg.type === 'BATTLE_LOG') {
        handleBattleLog(String(msg.payload ?? ''));
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        engineRef.current.sendP2Choice(String(msg.payload ?? ''));
      } else if (msg.type === 'TEAM_DATA' && isHost && !engineRef.current) {
        const clientTeam = String(msg.payload ?? '');
        const hostTeam = getMyPackedTeam();
        if (!hostTeam || !clientTeam) {
          console.error('Cannot start battle: empty team.', { hostTeam: !!hostTeam, clientTeam: !!clientTeam });
          sendMessage({ type: 'ERROR', payload: !clientTeam ? 'Tu oponente no tiene equipo armado.' : 'El host no tiene equipo armado.' });
          return;
        }
        engineRef.current = new LocalBattleEngine();
        engineRef.current.setCallbacks(
          (chunk) => { handleBattleLog(chunk); },
          (chunk) => { sendMessage({ type: 'BATTLE_LOG', payload: chunk }); }
        );
        engineRef.current.startBattle("Host", "Client", hostTeam, clientTeam);
      } else if (msg.type === 'ERROR') {
        const errorMsg = String(msg.payload || 'Error en la conexión de combate');
        pushLog(errorMsg);
        toast.error(errorMsg, { duration: 4000 });
        disconnect();
      }
    });
  }, [setOnMessage, isHost, sendMessage]);

  const handleSend = (cmd: string) => {
    if (!cmd.trim()) return;
    if (isHost && engineRef.current) engineRef.current.sendP1Choice(cmd);
    else sendMessage({ type: 'CHOICE', payload: cmd });
  };

  const getSpriteAnimClass = (side: string, isBack: boolean) => {
    const anim = spriteAnim[side as 'p1' | 'p2'];
    const suffix = isBack ? 'p2' : 'p1';
    if (anim === 'physical') return `anim-physical-${suffix}`;
    if (anim === 'special') return `anim-special-${suffix}`;
    if (anim === 'status') return `anim-status-${suffix}`;
    if (anim === 'hit') return `anim-hit-${suffix}`;
    if (anim === 'faint') return `anim-faint-${suffix}`;
    if (anim === 'enter') return `anim-enter-${suffix}`;
    return '';
  };

  const handleAction = (action: string) => {
    if (selectedAction === action) { handleSend('cancel'); setSelectedAction(null); setMenuLevel('none'); return; }
    if (selectedAction) handleSend('cancel');
    setSelectedAction(action);
    handleSend(action);
  };

  const isBusy = isAnimating || logQueue.length > 0;
  const isWait = battleRequest?.wait;
  const forceSwitch = battleRequest?.forceSwitch;

  useEffect(() => {
    if (forceSwitch && menuLevel !== 'pokemon') {
      setMenuLevel('pokemon');
      if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [forceSwitch, menuLevel]);

  return (
    <div className="h-[100svh] flex flex-col bg-gray-900 text-white font-sans overflow-hidden min-h-0">
      {/* Header */}
      <div className="flex justify-between items-center p-3 sm:p-4 border-b border-white/10 bg-black z-50 shadow-lg shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-black italic tracking-wider leading-tight text-red-500">
              COMBATE P2P
            </h1>
            <span className="text-[10px] text-gray-400 font-medium">
              Tema: {themeConfig.arenaTheme === 'persona5' ? 'Persona 5 Royal' : 'Clásica Showdown'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme customizer button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setThemeModalOpen(true)}
            className="h-8 px-2 text-xs border-red-500/40 text-red-400 hover:bg-red-500/20"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-400" />
            Interfaz
          </Button>

          {(status === 'connected' || status === 'hosting') && (
            <div className="flex gap-2 sm:gap-4 items-center">
              <span className="hidden sm:inline text-xs text-gray-400 font-mono">
                Sala: {roomId} ({isHost ? 'Host' : 'Client'})
              </span>
              <Button variant="destructive" size="sm" className="h-8 px-3" onClick={disconnect}>
                Salir
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Theme Modal */}
      <CombatThemeModal
        open={themeModalOpen}
        onClose={() => setThemeModalOpen(false)}
        config={themeConfig}
        onChangeConfig={handleUpdateThemeConfig}
      />

      <div className="flex-1 flex flex-col w-full relative min-h-0 overflow-hidden">
        {/* LOBBY - Create/Join Room */}
        {status === 'idle' || status === 'error' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-y-auto min-h-0">
            <div className="w-full max-w-md space-y-6 bg-black/50 p-6 sm:p-8 rounded-2xl border border-red-500/30 shadow-2xl backdrop-blur-md">
              <div className="text-center">
                <h2 className="text-3xl font-black italic uppercase text-red-500 mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                  SALA DE COMBATE
                </h2>
                <p className="text-white/70 text-sm">Conéctate vía WebRTC para luchar.</p>
              </div>

              {!getMyPackedTeam() && (
                <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-3 text-center">
                  <p className="text-yellow-400 font-bold text-sm">⚠️ No tenés equipo armado</p>
                  <p className="text-yellow-400/70 text-xs mt-1">Andá a la pestaña "Equipo" y armá tu equipo antes de combatir.</p>
                </div>
              )}

              <Input
                placeholder="ID de la Sala (ej: mi-sala-123)"
                value={inputRoom}
                onChange={(e) => setInputRoom(e.target.value)}
                className="text-center text-lg h-14 bg-black/60 border-red-500/30 text-white placeholder:text-white/30 font-mono tracking-widest uppercase"
              />

              <div className="flex flex-col gap-3">
                <Button
                  className="w-full h-14 text-lg font-black italic uppercase bg-red-600 hover:bg-red-500 text-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={() => hostGame(inputRoom || 'SALA-' + Math.floor(Math.random() * 10000))}
                  disabled={!getMyPackedTeam()}
                >
                  Crear Sala
                </Button>
                <Button
                  className="w-full h-14 text-lg font-black italic uppercase bg-white text-black border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
                  onClick={() => joinGame(inputRoom)}
                  disabled={!inputRoom || !getMyPackedTeam()}
                >
                  Unirse
                </Button>
              </div>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setThemeModalOpen(true)}
                  className="text-xs text-amber-400/80 hover:text-amber-300 font-bold uppercase tracking-wider flex items-center justify-center gap-1 mx-auto"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Elegir tema de interfaz: <span className="underline">{themeConfig.arenaTheme === 'persona5' ? 'Persona 5' : 'Clásica'}</span>
                </button>
              </div>

              {error && <p className="text-red-500 text-sm text-center bg-red-500/10 p-3 rounded font-bold border border-red-500/20">{error}</p>}
            </div>
          </div>

        /* HOSTING - Waiting for opponent */
        ) : status === 'hosting' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6 bg-black/40 p-8 rounded-2xl border border-white/10 shadow-2xl text-center">
              <div className="w-16 h-16 mx-auto border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
              <h2 className="text-2xl font-black italic uppercase text-red-500 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">Esperando rival...</h2>
              <p className="text-white/70 text-sm">Compartí este código con tu oponente:</p>
              <div className="bg-black/60 border-2 border-red-500/50 rounded-xl p-4">
                <span className="text-3xl font-mono font-black text-white tracking-[0.3em]">{roomId}</span>
              </div>
              <p className="text-white/40 text-xs">Tu rival debe poner este código y tocar "Unirse"</p>
              <Button variant="destructive" className="w-full h-12 font-bold" onClick={disconnect}>
                Cancelar
              </Button>
            </div>
          </div>

        ) : status === 'connecting' ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-red-500 font-black italic uppercase text-2xl animate-pulse">Conectando...</div>
          </div>

        /* TEAM PREVIEW */
        ) : battleRequest?.teamPreview ? (
          <div className="flex-1 flex flex-col p-4 bg-gradient-to-br from-red-900 to-black relative overflow-y-auto min-h-0">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black italic uppercase text-red-500 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">¡Elige tu líder!</h2>
              <p className="text-sm text-white/70">Selecciona el Pokémon con el que vas a empezar.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto w-full flex-1 content-start">
              {battleRequest.side?.pokemon?.map((poke: any, idx: number) => {
                const species = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '');
                const actionName = `team ${idx + 1}`;
                const isSelected = selectedAction === actionName;
                return (
                  <button
                    key={idx}
                    className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-4 transition-all transform -skew-x-6 ${
                      isSelected
                        ? 'bg-red-600 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] scale-105'
                        : 'bg-black border-red-600 shadow-[4px_4px_0_0_rgba(220,38,38,0.5)] hover:bg-gray-900 hover:scale-105'
                    }`}
                    onClick={() => handleAction(actionName)}
                  >
                    <div className="h-20 w-20 flex items-center justify-center mb-2 drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                      <img
                        src={`https://play.pokemonshowdown.com/sprites/ani/${species}.gif`}
                        onError={(e) => {
                          e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${species}.png`;
                        }}
                        alt={species}
                        className="max-h-full max-w-full"
                      />
                    </div>
                    <span className="text-sm font-black italic uppercase tracking-wider">
                      {poke.ident?.substring(4) || '???'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        /* BATTLE ARENA */
        ) : battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch ? (
          <ArenaErrorBoundary>
            {themeConfig.arenaTheme === 'persona5' ? (
              <P5ArenaView
                actionLog={actionLog}
                logRef={logRef}
                battleRequest={battleRequest}
                battleState={battleState}
                isWait={isWait}
                isBusy={isBusy}
                selectedAction={selectedAction}
                forceSwitch={forceSwitch}
                handleAction={handleAction}
                getSpriteAnimClass={getSpriteAnimClass}
              />
            ) : (
              <ClassicArenaView
                actionLog={actionLog}
                logRef={logRef}
                battleRequest={battleRequest}
                battleState={battleState}
                isWait={isWait}
                isBusy={isBusy}
                selectedAction={selectedAction}
                menuLevel={menuLevel}
                forceSwitch={forceSwitch}
                setMenuLevel={setMenuLevel}
                handleAction={handleAction}
                getSpriteAnimClass={getSpriteAnimClass}
                getTypeIcon={getTypeIcon}
                themePlayerA={themeConfig.playerATheme}
                themePlayerB={themeConfig.playerBTheme}
              />
            )}
          </ArenaErrorBoundary>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-900">
            <span className="text-white/50 italic animate-pulse">Iniciando el encuentro...</span>
          </div>
        )}
      </div>
    </div>
  );
}
