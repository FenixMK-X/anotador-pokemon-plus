import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Backpack, RefreshCcw, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { EN_MOVES } from '@/data/englishNames';
import { MOVES } from '@/data/moves';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';

// CSS para las animaciones Persona 5
const p5Styles = `
  @keyframes attackForward {
    0% { transform: translateX(0) scale(1) rotate(0deg); }
    40% { transform: translateX(-20px) scale(0.9) rotate(-5deg); }
    100% { transform: translateX(100px) scale(1.1) rotate(10deg); opacity: 0; }
  }
  @keyframes attackBack {
    0% { transform: translateX(0) scale(1) rotate(0deg); }
    40% { transform: translateX(20px) scale(0.9) rotate(5deg); }
    100% { transform: translateX(-100px) scale(1.1) rotate(-10deg); opacity: 0; }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); filter: brightness(1); }
    20% { transform: translateX(-15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    40% { transform: translateX(15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    60% { transform: translateX(-15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    80% { transform: translateX(15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
  }
  @keyframes faintDrop {
    0% { transform: translateY(0) scale(1); opacity: 1; filter: grayscale(0); }
    100% { transform: translateY(100px) scale(0.5); opacity: 0; filter: grayscale(1); }
  }
  @keyframes slideIn {
    0% { transform: translateX(200px) skewX(20deg); opacity: 0; }
    100% { transform: translateX(0) skewX(0deg); opacity: 1; }
  }
  @keyframes p5Pulse {
    0%, 100% { transform: scale(1); box-shadow: 0 0 0px rgba(0,0,0,0); }
    50% { transform: scale(1.02); box-shadow: 0 0 15px rgba(220,38,38,0.5); }
  }
  @keyframes p5RayOut {
    0% { transform: translateX(-50px) scale(0.5); opacity: 0; }
    100% { transform: translateX(0) scale(1); opacity: 1; }
  }
  .p5-move-btn {
    clip-path: polygon(0 0, 100% 10%, 95% 100%, 5% 90%);
    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  .p5-move-btn:hover:not(:disabled) {
    transform: scale(1.1) translateX(10px) !important;
    filter: brightness(1.2);
  }
  @keyframes floatAction {
    0% { transform: translate(-50%, -50%) scale(0.8) skewX(-12deg); opacity: 0; }
    20% { transform: translate(-50%, -50%) scale(1.2) skewX(-12deg); opacity: 1; }
    80% { transform: translate(-50%, -50%) scale(1) skewX(-12deg); opacity: 1; }
    100% { transform: translate(-50%, -60%) scale(0.9) skewX(-12deg); opacity: 0; }
  }
  @keyframes p5FanOutRight {
    0% { transform: translateX(-50px) scale(0.5) skewX(-12deg); opacity: 0; }
    100% { transform: translateX(0) scale(1) skewX(-12deg); opacity: 1; }
  }
  @keyframes p5FanOutUp {
    0% { transform: translateY(50px) scale(0.5) skewX(-12deg); opacity: 0; }
    100% { transform: translateY(0) scale(1) skewX(-12deg); opacity: 1; }
  }
`;

export default function CombatPage() {
  const navigate = useNavigate();
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();
  
  const [inputRoom, setInputRoom] = useState('');
  const [battleRequest, setBattleRequest] = useState<any>(null);
  const [battleState, setBattleState] = useState<{ p1: any, p2: any }>({ p1: null, p2: null });
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [actionLog, setActionLog] = useState<string>('');
  const [logQueue, setLogQueue] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [spriteAnim, setSpriteAnim] = useState<{ p1: string, p2: string }>({ p1: '', p2: '' });
  const [menuLevel, setMenuLevel] = useState<'root'|'moves'|'pokemon'>('root');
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
    const moveId = moveNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '');
    const type = moveTypes.current[moveId] || 'normal';
    return <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border-2 border-black mr-1 text-[11px]" style={{backgroundColor: TYPE_COLORS_MAP[type] || TYPE_COLORS_MAP.normal}}>{TYPE_ICONS[type] || TYPE_ICONS.normal}</span>;
  };

  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = p5Styles;
    document.head.appendChild(styleSheet);
    return () => { document.head.removeChild(styleSheet); };
  }, []);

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
        setMenuLevel('root');
      } catch(e) { console.error("Error parsing request JSON:", e); }
    } else {
      const parts = line.split('|');
      const action = parts[1];

            if (action === 'move') {
        const attackerSide = (parts[2]?.substring(0, 2) || '') as 'p1'|'p2';
        const moveName = parts[3] || '';
        setActionLog(`${parts[2]?.substring(5)} usó ${moveName}!`);
        if (attackerSide === 'p1' || attackerSide === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [attackerSide]: 'attack' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [attackerSide]: '' })), 500);
        }
        delay = 800;
      } else if (action === '-damage' || action === '-heal') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const hp = parts[3] || '';
        if (player === 'p1' || player === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [player]: 'hit' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 400);
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp } }));
        }
        if (action === '-heal') setActionLog('Se recuperó HP.');
        delay = 1200;
      } else if (action === 'switch' || action === 'drag') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const name = parts[2]?.substring(5) || '';
        const rawDetails = parts[3] || '';
        const species = rawDetails.split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        const hp = parts[4] || '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { name, species, hp, rawDetails } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'enter' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 600);
        }
        setActionLog(`¡${name} entró al campo!`);
        delay = 900;
      } else if (action === 'faint') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp: '0 fnt' } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'faint' }));
        }
        setActionLog(`${parts[2]?.substring(5)} se debilitó...`);
        delay = 1200;
      } else if (action === '-supereffective') {
        setActionLog('¡Es súper efectivo!'); delay = 600;
      } else if (action === '-resisted') {
        setActionLog('No es muy efectivo...'); delay = 600;
      } else if (action === '-crit') {
        setActionLog('¡Golpe crítico!'); delay = 500;
      } else if (action === '-miss') {
        setActionLog('¡El ataque falló!'); delay = 800;
      } else if (action === '-immune') {
        const pokeName = parts[2] ? parts[2].substring(5) : 'el objetivo';
        setActionLog(`¡No afecta a ${pokeName}!`); delay = 1000;
      } else if (action === '-fail') {
        setActionLog('¡Pero falló!'); delay = 800;
      } else if (action === '-block') {
        setActionLog('¡El ataque fue bloqueado!'); delay = 800;
      } else if (action === '-prepare') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        const moveName = parts[3] || '';
        setActionLog(`¡${pokeName} se está preparando para ${moveName}!`); delay = 1000;
      } else if (action === '-mustrecharge') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡${pokeName} debe recargar energía!`); delay = 1000;
      } else if (action === '-weather') {
        const weather = parts[2] || '';
        if (weather && weather !== 'none') {
          setActionLog(`El clima cambió a ${weather}`); delay = 1000;
        } else if (weather === 'none') {
          setActionLog('El clima se despejó'); delay = 1000;
        }
      } else if (action === '-fieldstart') {
        const field = parts[2] || '';
        setActionLog(`Se activó ${field}`); delay = 1000;
      } else if (action === '-fieldend') {
        const field = parts[2] || '';
        setActionLog(`${field} terminó`); delay = 1000;
      } else if (action === '-sidestart') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        setActionLog(`${effect} afecta al equipo ${side}`); delay = 1000;
      } else if (action === '-sideend') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        setActionLog(`${effect} desapareció del equipo ${side}`); delay = 1000;
      } else if (action === '-boost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡Estadísticas de ${pokeName} subieron!`); delay = 800;
      } else if (action === '-unboost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡Estadísticas de ${pokeName} bajaron!`); delay = 800;
      } else if (action === '-status') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡${pokeName} sufre un problema de estado!`); delay = 800;
      } else if (action === '-curestatus') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(`¡${pokeName} se ha curado!`); delay = 800;
      } else if (action === 'turn') {
        setActionLog(`--- Turno ${parts[2]} ---`); delay = 400;
      } else if (action === 'start') {
        setActionLog('¡Comienza la batalla!'); delay = 600;
      }
    }

    setTimeout(() => { setLogQueue(prev => prev.slice(1)); setIsAnimating(false); }, delay);
  }, [logQueue, isAnimating]);

  const getMyPackedTeam = () => {
    try {
      const stored = localStorage.getItem('megalocker-team-save');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.team) return toPackedShowdownFormat(parsed.team);
      }
    } catch(e) { console.error(e); }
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
        handleBattleLog(msg.payload);
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        engineRef.current.sendP2Choice(msg.payload);
      } else if (msg.type === 'TEAM_DATA' && isHost && !engineRef.current) {
        const clientTeam = msg.payload;
        const hostTeam = getMyPackedTeam();
        engineRef.current = new LocalBattleEngine();
        engineRef.current.setCallbacks(
          (chunk) => { handleBattleLog(chunk); },
          (chunk) => { sendMessage({ type: 'BATTLE_LOG', payload: chunk }); }
        );
        engineRef.current.startBattle("Host", "Client", hostTeam, clientTeam);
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
    if (anim === 'attack') return isBack ? 'animate-[attackForward_0.4s_ease-out]' : 'animate-[attackBack_0.4s_ease-out]';
    if (anim === 'hit') return 'animate-[shake_0.3s_ease-in-out]';
    if (anim === 'faint') return 'animate-[faintDrop_0.8s_ease-in_forwards]';
    if (anim === 'enter') return 'animate-[slideIn_0.5s_ease-out]';
    return '';
  };

  const handleAction = (action: string) => {
    if (selectedAction === action) { handleSend('cancel'); setSelectedAction(null); setMenuLevel('root'); return; }
    if (selectedAction) handleSend('cancel');
    setSelectedAction(action);
    handleSend(action);
  };

  const HpBar = ({ hp, name, rawDetails, isOpponent }: { hp: string, name: string, rawDetails: string, isOpponent: boolean }) => {
    const safeHp = hp || '';
    const hpMatch = safeHp.match(/^(\d+)\/(\d+)/);
    const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (safeHp.includes('fnt') ? 0 : 100);
    const hpColor = hpPct > 50 ? 'bg-[#55ff55]' : hpPct > 20 ? 'bg-yellow-400' : 'bg-red-500';
    const hpText = hpMatch ? `${hpMatch[1]}/${hpMatch[2]}` : safeHp.includes('fnt') ? '0/0' : '???';
    const matchLvl = rawDetails?.match(/L(\d+)/);
    const level = matchLvl ? matchLvl[1] : '50';

    return (
      <div className={`relative ${isOpponent ? 'w-56 sm:w-64' : 'w-64 sm:w-72'} transform -skew-x-12 z-20`}>
        <div className="absolute inset-0 bg-red-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] z-0" 
             style={{ clipPath: 'polygon(0 15%, 100% 0, 95% 85%, 5% 100%)' }} />
        <div className="relative z-10 p-2 sm:p-3">
          <div className="flex justify-between items-baseline mb-1 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
            <span className="text-white font-black italic uppercase text-lg sm:text-xl tracking-wider leading-none truncate pr-2">{name}</span>
            <span className="text-yellow-400 font-black italic text-sm sm:text-base leading-none">L{level}</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-[#55ff55] font-black italic text-sm sm:text-base drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">HP</span>
            <div className="flex-1 h-3 sm:h-4 bg-gray-900 border-2 border-black rounded-r-md overflow-hidden relative">
              <div className={`${hpColor} h-full transition-all duration-1000 ease-out`} style={{ width: `${hpPct}%` }} />
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/30" />
            </div>
          </div>
          <div className="text-right mt-1">
            <span className="text-white font-black italic text-xl sm:text-2xl drop-shadow-[2px_2px_0_rgba(0,0,0,1)] tracking-widest">{hpText}</span>
          </div>
        </div>
      </div>
    );
  };

  const isBusy = isAnimating || logQueue.length > 0;
  const isWait = battleRequest?.wait;
  const forceSwitch = battleRequest?.forceSwitch;
  if (forceSwitch && menuLevel !== 'pokemon') setMenuLevel('pokemon');

  return (
    <div className="h-[100svh] flex flex-col bg-gray-900 text-white font-sans overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black z-50 shadow-lg">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold italic tracking-wider">COMBATE P2P</h1>
        </div>
        {status === 'connected' && (
          <div className="flex gap-4 items-center">
            <span className="text-xs text-gray-400 font-mono">Sala: {roomId} ({isHost ? 'Host' : 'Client'})</span>
            <Button variant="destructive" size="sm" onClick={disconnect}>Salir</Button>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col w-full relative">
        {/* LOBBY - Create/Join Room */}
        {(status === 'idle' || status === 'error') ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6 bg-black/40 p-8 rounded-2xl border border-white/10 shadow-2xl">
              <div className="text-center">
                <h2 className="text-3xl font-black italic uppercase text-red-500 mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">SALA DE COMBATE</h2>
                <p className="text-white/70">Conéctate vía WebRTC para luchar.</p>
              </div>
              <Input 
                placeholder="ID de la Sala (ej: mi-sala-123)"
                value={inputRoom}
                onChange={(e) => setInputRoom(e.target.value)}
                className="text-center text-lg h-14 bg-black/60 border-red-500/30 text-white placeholder:text-white/30 font-mono tracking-widest uppercase"
              />
              <div className="flex flex-col gap-3">
                <Button className="w-full h-14 text-lg font-black italic uppercase bg-red-600 hover:bg-red-500 text-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none" 
                  onClick={() => hostGame(inputRoom || 'SALA-' + Math.floor(Math.random()*10000))}>
                  Crear Sala
                </Button>
                <Button className="w-full h-14 text-lg font-black italic uppercase bg-white text-black border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none hover:bg-gray-200" 
                  onClick={() => joinGame(inputRoom)} disabled={!inputRoom}>
                  Unirse
                </Button>
              </div>
              {error && <p className="text-red-500 text-sm text-center bg-red-500/10 p-3 rounded font-bold border border-red-500/20">{error}</p>}
            </div>
          </div>
        ) : status === 'connecting' ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-red-500 font-black italic uppercase text-2xl animate-pulse">Conectando...</div>
          </div>

        /* TEAM PREVIEW */
        ) : battleRequest?.teamPreview ? (
          <div className="flex-1 flex flex-col p-4 bg-gradient-to-br from-red-900 to-black relative">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black italic uppercase text-red-500 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">¡Elige tu líder!</h2>
              <p className="text-sm text-white/70">Selecciona el Pokémon con el que vas a empezar.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto w-full flex-1 content-start">
              {battleRequest.side?.pokemon?.map((poke: any, idx: number) => {
                const species = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                const actionName = `team ${idx + 1}`;
                const isSelected = selectedAction === actionName;
                return (
                  <button key={idx}
                    className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-4 transition-all transform -skew-x-6 ${isSelected ? 'bg-red-600 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] scale-105' : 'bg-black border-red-600 shadow-[4px_4px_0_0_rgba(220,38,38,0.5)] hover:bg-gray-900 hover:scale-105'}`}
                    onClick={() => handleAction(actionName)}>
                    <div className="h-20 w-20 flex items-center justify-center mb-2 drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                      <img src={`https://play.pokemonshowdown.com/sprites/ani/${species}.gif`} onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${species}.png`; }} alt={species} className="max-h-full max-w-full" />
                    </div>
                    <span className="text-sm font-black italic uppercase tracking-wider">{poke.ident?.substring(4) || '???'}</span>
                  </button>
                );
              })}
            </div>
          </div>

                /* BATTLE ARENA */
        ) : (battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch) ? (
          <>
            {(() => {
              const myId = battleRequest.side?.id || 'p1';
              const oppId = myId === 'p1' ? 'p2' : 'p1';
              const myState = battleState[myId as 'p1'|'p2'];
              const oppState = battleState[oppId as 'p1'|'p2'];
              const myName = myState?.name || '???';
              const oppName = oppState?.name || 'ENEMIGO';
              
              // Header instruction text
              const headerText = menuLevel === 'pokemon' 
                ? `¡ELIGE UN POKÉMON PARA INTERCAMBIAR! (SELECCIÓN DE EQUIPO)`
                : `¡ELIGE TU ATAQUE USANDO EL CÍRCULO CENTRAL DE ${myName.toUpperCase()}! (CÍRCULO DE ATAQUE)`;

              return (
                <div className="flex-1 flex flex-col w-full relative bg-[#0a0a0a] overflow-hidden">
                  
                  {/* TOP INSTRUCTION BAR */}
                  <div className="w-full bg-[#111] border-b-[3px] border-gray-700 py-1.5 px-4 z-50 flex items-center justify-center">
                    <p className="text-white font-black italic uppercase text-xs sm:text-sm md:text-base tracking-wider drop-shadow-[1px_1px_0_rgba(0,0,0,1)]">{headerText}</p>
                  </div>

                  {/* MAIN CONTENT AREA */}
                  <div className="flex-1 flex w-full relative overflow-hidden">

                    {/* Action Log Central Overlay */}
                    <AnimatePresence>
                      {actionLog && (
                        <motion.div 
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: [1.15, 1], opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="absolute top-1/2 left-[30%] -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none w-[60%] max-w-lg"
                        >
                          <div className="bg-black/90 border-[4px] border-red-600 p-4 sm:p-6 text-center shadow-[8px_8px_0_0_rgba(220,38,38,1)] transform -skew-x-12" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                            <span className="text-white font-black italic uppercase text-xl sm:text-3xl lg:text-4xl tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{actionLog}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* LEFT PANEL: 60% BATTLE FIELD */}
                    <div className="w-[60%] h-full relative bg-[url('https://play.pokemonshowdown.com/sprites/bg-default.png')] bg-cover bg-center border-r-[6px] border-black z-10 shadow-[10px_0_20px_rgba(0,0,0,0.8)]">
                      <div className="absolute inset-0 bg-red-900/30 mix-blend-multiply" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      
                      {/* PLAYER HUD (Top Left) */}
                      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-30 w-64 sm:w-80">
                        {myState && (
                          <div className="relative transform origin-top-left hover:scale-105 transition-transform duration-300">
                            {/* Shadow Layer */}
                            <div className="absolute inset-0 bg-black translate-x-2 translate-y-2" style={{ clipPath: 'polygon(0 0, 100% 10%, 95% 100%, 5% 90%)' }} />
                            {/* Main Red Layer */}
                            <div className="relative bg-[#E60012] p-2 sm:p-3 text-white border-2 border-black" style={{ clipPath: 'polygon(0 0, 100% 10%, 95% 100%, 5% 90%)' }}>
                              <div className="flex justify-between items-baseline drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                                <span className="font-black italic text-xl sm:text-2xl tracking-widest truncate">{myName.toUpperCase()}</span>
                                <span className="font-black italic text-yellow-400 text-sm sm:text-base">L{myState.rawDetails?.match(/L(\d+)/)?.[1] || '50'}</span>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[#55ff55] font-black italic drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">HP</span>
                                <div className="flex-1 h-3 sm:h-4 bg-gray-900 border-2 border-black transform -skew-x-12 relative overflow-hidden">
                                  <div className="h-full bg-yellow-400 transition-all duration-500" style={{ width: `${(() => {
                                    const m = (myState.hp||'').match(/^(\d+)\/(\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (myState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%` }} />
                                </div>
                              </div>
                              <div className="text-right font-black italic text-xl sm:text-2xl mt-1 tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                                {(myState.hp||'').match(/^(\d+)\/(\d+)/)?.[0] || (myState.hp?.includes('fnt') ? '0' : '???')}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* ENEMY HUD (Bottom Left) */}
                      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 w-56 sm:w-72">
                        {oppState ? (
                          <div className="relative transform origin-bottom-left hover:scale-105 transition-transform duration-300">
                            <div className="absolute inset-0 bg-black translate-x-2 translate-y-2" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }} />
                            <div className="relative bg-teal-700 p-2 sm:p-3 text-white border-2 border-black" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                              <div className="font-black italic text-lg sm:text-xl tracking-widest mb-1 drop-shadow-[2px_2px_0_rgba(0,0,0,1)] truncate">{oppName.toUpperCase()}</div>
                              <div className="flex items-center gap-2">
                                <span className="text-[#55ff55] font-black italic drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">HP</span>
                                <div className="flex-1 h-3 sm:h-4 bg-gray-900 border-2 border-black transform -skew-x-12 relative overflow-hidden">
                                  <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${(() => {
                                    const m = (oppState.hp||'').match(/^(\d+)\/(\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (oppState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%` }} />
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : <span className="text-xs font-black italic text-white/50 uppercase tracking-widest bg-black/50 p-2 rounded">Esperando...</span>}
                      </div>

                      {/* BATTLE SPRITES - Persona 5 Layout (Player=Right/Front, Enemy=Left/Back) */}
                      <div className="absolute inset-0 pointer-events-none overflow-visible">
                        {/* Enemy (Left Foreground, Back Sprite) */}
                        {oppState && (
                          <div className="absolute left-[5%] bottom-[10%] sm:bottom-[15%] z-20">
                            <img src={`https://play.pokemonshowdown.com/sprites/ani-back/${oppState.species}.gif`}
                                 onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5back/${oppState.species}.png`; }}
                                 className={`h-40 sm:h-56 md:h-72 lg:h-80 drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] ${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(oppId, true)}`}
                                 alt="Opponent" />
                          </div>
                        )}
                        
                        {/* Player (Right Background, Front Sprite) */}
                        {myState && (
                          <div className="absolute right-[5%] top-[15%] sm:top-[20%] z-10">
                            <img src={`https://play.pokemonshowdown.com/sprites/ani/${myState.species}.gif`}
                                 onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${myState.species}.png`; }}
                                 className={`h-32 sm:h-48 md:h-64 lg:h-72 drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] ${myState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(myId, false)}`}
                                 alt="Active" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* RIGHT PANEL: 40% COMMAND MENU */}
                    <div className="w-[40%] h-full bg-[#111] relative flex flex-col z-20 overflow-visible">
                      {/* Background Jagged Patterns for Right Panel */}
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute inset-0 bg-[#E60012] opacity-80" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 80% 100%, 60% 60%, 20% 40%)' }} />
                        <div className="absolute inset-0 bg-black opacity-90" style={{ clipPath: 'polygon(100% 50%, 100% 100%, 0 100%, 0 70%, 40% 50%)' }} />
                      </div>

                      {(!isWait && !isBusy) ? (
                        <motion.div 
                          initial={{ x: 200, opacity: 0 }} 
                          animate={{ x: 0, opacity: 1 }} 
                          transition={{ type: "spring", stiffness: 350, damping: 28 }}
                          className="w-full h-full relative flex flex-col justify-between"
                        >
                          {/* THE COMMAND CIRCLE (Overlapping the exact border between 60/40 panels) */}
                          {/* We position it absolute relative to the right panel, so left: -width/2 centers it on the border */}
                          <div className="absolute left-[-70px] sm:left-[-100px] top-1/2 -translate-y-1/2 w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] cursor-pointer select-none z-40 group"
                               onClick={() => menuLevel !== 'root' && !forceSwitch ? setMenuLevel('root') : null}>
                            {/* Outer Red Ring */}
                            <div className="absolute inset-0 bg-[#E60012] rounded-full border-[6px] sm:border-[10px] border-black shadow-[0_0_30px_rgba(230,0,18,0.5)] group-hover:scale-105 transition-transform duration-300" />
                            {/* Inner Black Ring */}
                            <div className="absolute inset-[8px] sm:inset-[12px] bg-black rounded-full border-[4px] sm:border-[6px] border-white flex flex-col items-center justify-center">
                              <span className="text-white font-black italic text-xl sm:text-3xl md:text-4xl tracking-tighter leading-none text-center" style={{textShadow: '2px 2px 0 #000'}}>
                                {menuLevel === 'pokemon' ? 'SELECCIÓN' : 'ATAQUE'}
                              </span>
                              <span className="text-white font-black text-[7px] sm:text-[10px] md:text-xs tracking-widest mt-1 bg-[#E60012] px-2 py-0.5 border border-black rounded-sm">
                                {menuLevel === 'pokemon' ? 'DE EQUIPO' : forceSwitch ? '⚠ CAMBIO' : '⊗ ACTIVO'}
                              </span>
                            </div>
                          </div>

                          {/* MOVES LIST (Fan out to the right from circle) */}
                          <div className="flex-1 relative z-30 flex items-center">
                            {menuLevel === 'root' && !forceSwitch && (
                              <div className="w-full pl-[50px] sm:pl-[80px] pr-2 sm:pr-6 flex flex-col justify-center gap-3 sm:gap-5">
                                {battleRequest?.active?.[0]?.moves.map((move: any, idx: number) => {
                                  const actionName = `move ${idx + 1}`;
                                  const isSelected = selectedAction === actionName;
                                  const isDisabled = move.disabled;
                                  const isTop = idx < 2; // Top 2 are Red, Bottom 2 are Black in mockup
                                  const bgColor = isDisabled ? 'bg-gray-800' : isSelected ? 'bg-white' : isTop ? 'bg-[#E60012]' : 'bg-black';
                                  const textColor = isDisabled ? 'text-gray-500' : isSelected ? 'text-black' : 'text-white';
                                  
                                  // Slanted polygons for each button
                                  const clipPaths = [
                                    'polygon(5% 0, 100% 0, 95% 100%, 0 100%)',
                                    'polygon(0 0, 100% 5%, 98% 100%, 2% 95%)',
                                    'polygon(2% 5%, 98% 0, 100% 95%, 0 100%)',
                                    'polygon(0 0, 100% 0, 95% 100%, 5% 100%)'
                                  ];
                                  const clipPath = clipPaths[idx % 4];
                                  const rotate = `rotate(${(idx - 1.5) * 6}deg)`;

                                  return (
                                    <motion.button key={idx}
                                      initial={{ x: -100, opacity: 0 }}
                                      animate={{ x: 0, opacity: 1 }}
                                      transition={{ type: "spring", stiffness: 400, damping: 20, delay: idx * 0.1 }}
                                      whileHover={!isDisabled ? { scale: 1.05, x: 10, filter: 'brightness(1.2)' } : {}}
                                      onClick={() => { if(!isDisabled) { handleAction(actionName); setMenuLevel('root'); } }}
                                      disabled={isDisabled}
                                      className={`relative w-full py-3 sm:py-4 px-4 sm:px-6 text-left border-[3px] sm:border-[4px] border-black ${bgColor} ${textColor} shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center justify-between`}
                                      style={{ clipPath, transform: rotate, transformOrigin: 'left center' }}>
                                      <div className="flex items-center flex-1 min-w-0">
                                        {getTypeIcon(move.move)}
                                        <span className="font-black italic uppercase text-base sm:text-xl md:text-2xl ml-2 tracking-wider drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)] truncate block">{move.move}</span>
                                      </div>
                                      {!isDisabled && (
                                        <div className="text-[10px] sm:text-xs md:text-sm font-black bg-white text-black px-1.5 py-0.5 border-2 border-black transform skew-x-6 shrink-0 ml-2 shadow-[2px_2px_0_rgba(0,0,0,1)]">
                                          {move.pp}/{move.maxpp}
                                        </div>
                                      )}
                                    </motion.button>
                                  );
                                })}
                              </div>
                            )}

                            {/* POKEMON MENU */}
                            <AnimatePresence>
                              {menuLevel === 'pokemon' && (
                                <motion.div 
                                  initial={{ opacity: 0, x: 100 }} 
                                  animate={{ opacity: 1, x: 0 }} 
                                  exit={{ opacity: 0, x: 100 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                  className="w-full pl-[50px] sm:pl-[80px] pr-2 sm:pr-4 flex flex-col justify-start gap-3 overflow-y-auto max-h-[80vh] py-4"
                                >
                                  {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                    const pSpecies = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                    const isFainted = poke.condition === '0 fnt';
                                    const isCurrentActive = poke.active && !isFainted;
                                    const actionName = `switch ${idx + 1}`;
                                    const pokeHp = poke.condition || '???';
                                    const hpMatch = pokeHp.match(/^(\d+)\/(\d+)/);
                                    const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (pokeHp.includes('fnt') ? 0 : 100);
                                    
                                    return (
                                      <motion.button key={idx}
                                        initial={{ x: -50, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: idx * 0.08 }}
                                        whileHover={!isCurrentActive && !isFainted ? { scale: 1.05, x: 10 } : {}}
                                        onClick={() => { if(!isCurrentActive && !isFainted) { handleAction(actionName); setMenuLevel('root'); } }}
                                        disabled={isCurrentActive || isFainted}
                                        className={`relative flex items-center p-2 sm:p-3 border-[3px] sm:border-[4px] border-black ${isCurrentActive ? 'bg-blue-900/80 text-white' : isFainted ? 'bg-gray-800 text-red-500 opacity-60 grayscale' : 'bg-[#E60012] text-white hover:bg-white hover:text-black'} shadow-[4px_4px_0_rgba(0,0,0,1)] transition-colors w-full`}
                                        style={{ clipPath: idx % 2 === 0 ? 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' : 'polygon(0 5%, 95% 0, 100% 95%, 5% 100%)' }}>
                                        <img src={`https://play.pokemonshowdown.com/sprites/dex/${pSpecies}.png`} alt={pSpecies} className={`h-12 sm:h-16 drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)] ${isFainted ? 'grayscale' : ''}`} />
                                        <div className="ml-2 flex-1 min-w-0 text-left">
                                          <div className="font-black italic uppercase text-sm sm:text-xl md:text-2xl leading-tight truncate drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)]">{poke.ident?.substring(4) || '???'}</div>
                                          <div className="flex items-center gap-1 mt-1">
                                            <span className="text-[10px] sm:text-xs font-black italic text-[#55ff55] drop-shadow-[1px_1px_0_rgba(0,0,0,1)]">HP</span>
                                            <div className="flex-1 h-2 sm:h-3 bg-gray-900 border-2 border-black transform -skew-x-12 overflow-hidden">
                                              <div className="bg-green-500 h-full" style={{ width: `${hpPct}%` }} />
                                            </div>
                                          </div>
                                          <div className="text-[10px] sm:text-sm font-black text-right mt-0.5 tracking-widest">{hpMatch ? `${hpMatch[1]}/${hpMatch[2]}` : isFainted ? 'KO' : '???'}</div>
                                        </div>
                                      </motion.button>
                                    );
                                  })}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* BOTTOM ACTION BAR */}
                          <div className="w-full bg-[#0a0a0a] border-t-[4px] border-[#E60012] py-2 sm:py-3 px-2 flex justify-end gap-2 sm:gap-4 z-40 shadow-[0_-5px_15px_rgba(230,0,18,0.3)]">
                            <motion.button whileHover={{ scale: 1.1, rotate: -3 }} className="flex items-center gap-1 sm:gap-2 bg-white text-black border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-gray-200" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                              <Backpack className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                              <span>OBJETO</span>
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.1, rotate: 3 }} onClick={() => setMenuLevel('pokemon')} className={`flex items-center gap-1 sm:gap-2 ${menuLevel === 'pokemon' ? 'bg-[#E60012]' : 'bg-black'} text-white border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-[#cc0000]`} style={{ clipPath: 'polygon(0 5%, 95% 0, 100% 95%, 5% 100%)' }}>
                              <RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                              <span>CAMBIAR</span>
                            </motion.button>
                            {menuLevel === 'pokemon' ? (
                              <motion.button whileHover={{ scale: 1.1, rotate: -3 }} onClick={() => !forceSwitch && setMenuLevel('root')} className="flex items-center gap-1 sm:gap-2 bg-white text-black border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-gray-200" style={{ clipPath: 'polygon(5% 5%, 95% 0, 100% 95%, 0 100%)' }}>
                                <span>VOLVER</span>
                              </motion.button>
                            ) : (
                              <motion.button whileHover={{ scale: 1.1, rotate: -3 }} className="flex items-center gap-1 sm:gap-2 bg-[#E60012] text-white border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-[#cc0000]" style={{ clipPath: 'polygon(5% 5%, 95% 0, 100% 95%, 0 100%)' }}>
                                <Settings className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                                <span>MECÁNICA</span>
                              </motion.button>
                            )}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="flex-1 flex items-center justify-center">
                          <div className="text-[#E60012] font-black italic uppercase text-2xl animate-pulse tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">Esperando...</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
          </>
        ) : (          <div className="flex-1 flex items-center justify-center bg-gray-900">
            <span className="text-white/50 italic animate-pulse">Iniciando el encuentro...</span>
          </div>
        )}
      </div>
    </div>
  );
}
