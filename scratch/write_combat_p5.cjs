const fs = require('fs');

const code = String.raw`import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Music } from 'lucide-react';
import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';

// CSS para las animaciones Persona 5
const p5Styles = ` + '`' + String.raw`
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
    0%, 100% { transform: scale(1); box-shadow: 0 0 15px rgba(220,38,38,0.8); }
    50% { transform: scale(1.05); box-shadow: 0 0 30px rgba(220,38,38,1); }
  }
  @keyframes p5FanOutRight {
    0% { transform: translateX(-50px) scale(0.5) skewX(-12deg); opacity: 0; }
    100% { transform: translateX(0) scale(1) skewX(-12deg); opacity: 1; }
  }
  @keyframes p5FanOutUp {
    0% { transform: translateY(50px) scale(0.5) skewX(-12deg); opacity: 0; }
    100% { transform: translateY(0) scale(1) skewX(-12deg); opacity: 1; }
  }
` + '`' + String.raw`;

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
  const [showSpotify, setShowSpotify] = useState(true);
  const [menuLevel, setMenuLevel] = useState<'root'|'moves'|'pokemon'>('root');
  const engineRef = useRef<LocalBattleEngine | null>(null);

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
        setActionLog(` + '`${parts[2]?.substring(5)} usó ${moveName}!`' + String.raw`);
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
        setActionLog(action === '-damage' ? '¡Golpe directo!' : 'Se recuperó HP.');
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
        setActionLog(` + '`¡${name} entró al campo!`' + String.raw`);
        delay = 900;
      } else if (action === 'faint') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp: '0 fnt' } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'faint' }));
        }
        setActionLog(` + '`${parts[2]?.substring(5)} se debilitó...`' + String.raw`);
        delay = 1200;
      } else if (action === '-supereffective') {
        setActionLog('¡Es súper efectivo!'); delay = 600;
      } else if (action === '-resisted') {
        setActionLog('No es muy efectivo...'); delay = 600;
      } else if (action === '-crit') {
        setActionLog('¡Golpe crítico!'); delay = 500;
      } else if (action === '-miss') {
        setActionLog('¡El ataque falló!'); delay = 800;
      } else if (action === 'turn') {
        setActionLog(` + '`--- Turno ${parts[2]} ---`' + String.raw`); delay = 400;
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
    const hpText = hpMatch ? ` + '`${hpMatch[1]}/${hpMatch[2]}`' + String.raw` : safeHp.includes('fnt') ? '0/0' : '???';
    const matchLvl = rawDetails?.match(/L(\d+)/);
    const level = matchLvl ? matchLvl[1] : '50';

    return (
      <div className={` + '`relative ${isOpponent ? \'w-56 sm:w-64\' : \'w-64 sm:w-72\'} transform -skew-x-12 z-20`' + String.raw`}>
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
              <div className={` + '`${hpColor} h-full transition-all duration-1000 ease-out`' + String.raw`} style={{ width: ` + '`${hpPct}%`' + String.raw` }} />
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
                const actionName = ` + '`team ${idx + 1}`' + String.raw`;
                const isSelected = selectedAction === actionName;
                return (
                  <button key={idx}
                    className={` + '`relative flex flex-col items-center justify-center p-4 rounded-xl border-4 transition-all transform -skew-x-6 ${isSelected ? \'bg-red-600 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] scale-105\' : \'bg-black border-red-600 shadow-[4px_4px_0_0_rgba(220,38,38,0.5)] hover:bg-gray-900 hover:scale-105\'}`' + String.raw`}
                    onClick={() => handleAction(actionName)}>
                    <div className="h-20 w-20 flex items-center justify-center mb-2 drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                      <img src={` + '`https://play.pokemonshowdown.com/sprites/ani/${species}.gif`' + String.raw`} onError={(e) => { e.currentTarget.src = ` + '`https://play.pokemonshowdown.com/sprites/gen5/${species}.png`' + String.raw`; }} alt={species} className="max-h-full max-w-full" />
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
            {/* Spotify Widget */}
            {showSpotify && (
              <div className="absolute top-2 left-2 z-50 opacity-50 hover:opacity-100 transition-opacity flex items-center gap-2">
                <iframe style={{borderRadius: '12px'}} src="https://open.spotify.com/embed/track/3znIACSXPLn3HFCf7moZ28?utm_source=generator&theme=0" width="250" height="80" frameBorder="0" allowFullScreen={false} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                <button onClick={() => setShowSpotify(false)} className="bg-black text-white p-2 rounded-full border border-gray-700">X</button>
              </div>
            )}
            {!showSpotify && (
              <button onClick={() => setShowSpotify(true)} className="absolute top-2 left-2 z-50 bg-black p-2 rounded-full border border-gray-700 opacity-50"><Music size={16}/></button>
            )}

            <div className="flex-1 relative bg-[url('https://play.pokemonshowdown.com/sprites/bg-default.png')] bg-cover bg-center overflow-hidden flex flex-col justify-between">
              <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
              
              {/* Busy/Wait overlay */}
              {(isWait || isBusy) && (
                <div className="absolute inset-0 bg-black/40 z-30 flex items-center justify-center backdrop-blur-sm pointer-events-none">
                  <div className="text-red-500 font-black italic uppercase text-3xl sm:text-5xl tracking-widest animate-pulse drop-shadow-[4px_4px_0_rgba(0,0,0,1)] transform -skew-x-12">
                    {isBusy ? 'Procesando...' : 'Esperando Oponente...'}
                  </div>
                </div>
              )}

              {(() => {
                const myId = battleRequest.side?.id || 'p1';
                const oppId = myId === 'p1' ? 'p2' : 'p1';
                const myState = battleState[myId as 'p1'|'p2'];
                const oppState = battleState[oppId as 'p1'|'p2'];
                return (
                  <>
                    {/* OPPONENT */}
                    <div className="absolute top-4 sm:top-8 right-2 sm:right-8 z-10 flex flex-col items-end">
                      {oppState ? (
                        <>
                          <HpBar hp={oppState.hp} name={oppState.name} rawDetails={oppState.rawDetails || ''} isOpponent={true} />
                          <img src={` + '`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`' + String.raw`}
                            onError={(e) => { e.currentTarget.src = ` + '`https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`' + String.raw`; }}
                            className={` + '`h-24 sm:h-32 drop-shadow-[0_0_15px_rgba(255,50,50,0.6)] mt-4 mr-6 sm:mr-12 transform -scale-x-100 ${oppState.hp?.includes(\'fnt\') ? \'opacity-0\' : \'\'} ${getSpriteAnimClass(oppId, false)}`' + String.raw`}
                            alt="Opponent" />
                        </>
                      ) : <span className="text-xs font-black italic text-white/50 uppercase tracking-widest">Esperando...</span>}
                    </div>

                    {/* Action Log */}
                    {actionLog && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none w-11/12 max-w-lg">
                        <div className="bg-black/80 border-[3px] border-red-600 p-3 sm:p-4 text-center shadow-[4px_4px_0_0_rgba(220,38,38,0.5)] transform -skew-x-12">
                          <span className="text-white font-black italic uppercase text-lg sm:text-2xl tracking-wider animate-pulse">{actionLog}</span>
                        </div>
                      </div>
                    )}

                    {/* PLAYER */}
                    <div className="absolute bottom-32 sm:bottom-40 left-8 sm:left-16 z-10 flex flex-col items-start">
                      {myState && (
                        <>
                          <img src={` + '`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`' + String.raw`}
                            onError={(e) => { e.currentTarget.src = ` + '`https://play.pokemonshowdown.com/sprites/gen5back/${myState.species}.png`' + String.raw`; }}
                            className={` + '`h-32 sm:h-48 drop-shadow-[0_0_15px_rgba(50,100,255,0.6)] mb-4 ml-8 sm:ml-12 ${myState.hp?.includes(\'fnt\') ? \'opacity-0\' : \'\'} ${getSpriteAnimClass(myId, true)}`' + String.raw`}
                            alt="Active" />
                          <HpBar hp={myState.hp} name={myState.name} rawDetails={myState.rawDetails || ''} isOpponent={false} />
                        </>
                      )}
                    </div>

                    {/* P5 RADIAL MENU */}
                    {(!isWait && !isBusy) && (
                      <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-12 z-40">
                        <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                          <div className={` + '`absolute inset-0 bg-red-600 rounded-full border-4 sm:border-8 border-black shadow-[0_0_15px_rgba(255,0,0,0.8)] ${menuLevel === \'root\' ? \'animate-[p5Pulse_2s_infinite]\' : \'scale-90 opacity-90\'}`' + String.raw`} />
                          <div className="absolute inset-0 flex flex-col items-center justify-center transform -skew-x-6 -rotate-3 cursor-pointer select-none"
                            onClick={() => menuLevel !== 'root' && !forceSwitch ? setMenuLevel('root') : null}>
                            <span className="text-white font-black italic uppercase text-2xl sm:text-3xl tracking-tighter leading-none drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">COMMAND</span>
                            <span className="text-black font-black italic text-[10px] sm:text-xs mt-1 bg-white px-2 rounded-sm border-2 border-black truncate max-w-full">
                              {forceSwitch ? '⚠ CAMBIO' : menuLevel === 'root' ? '⊗ ACTIVE' : '⊗ BACK'}
                            </span>
                          </div>

                          {/* Root options */}
                          {menuLevel === 'root' && !forceSwitch && (
                            <>
                              <button onClick={() => setMenuLevel('moves')}
                                className="absolute -top-4 -right-16 sm:-right-24 bg-black text-white border-4 border-red-600 px-4 py-2 transform -skew-x-12 hover:scale-110 transition-transform animate-[p5FanOutRight_0.3s_ease-out_both] shadow-[4px_4px_0_0_rgba(220,38,38,1)] z-10"
                                style={{ animationDelay: '0.1s' }}>
                                <span className="font-black italic uppercase text-lg sm:text-xl">ATAQUES</span>
                              </button>
                              <button onClick={() => setMenuLevel('pokemon')}
                                className="absolute top-16 -right-20 sm:-right-32 bg-black text-white border-4 border-red-600 px-4 py-2 transform -skew-x-12 hover:scale-110 transition-transform animate-[p5FanOutRight_0.3s_ease-out_both] shadow-[4px_4px_0_0_rgba(220,38,38,1)] z-10"
                                style={{ animationDelay: '0.2s' }}>
                                <span className="font-black italic uppercase text-lg sm:text-xl">POKÉMON</span>
                              </button>
                            </>
                          )}

                          {/* Moves menu */}
                          {menuLevel === 'moves' && (
                            <div className="absolute top-1/2 left-full -translate-y-1/2 ml-4 flex flex-col gap-2 w-48 sm:w-64 z-10">
                              {battleRequest?.active?.[0]?.moves.map((move: any, idx: number) => {
                                const actionName = ` + '`move ${idx + 1}`' + String.raw`;
                                const isSelected = selectedAction === actionName;
                                const isDisabled = move.disabled;
                                return (
                                  <button key={idx}
                                    onClick={() => { if(!isDisabled) { handleAction(actionName); setMenuLevel('root'); } }}
                                    disabled={isDisabled}
                                    className={` + '`relative p-2 pl-4 text-left border-[3px] border-black transform -skew-x-12 transition-all origin-left animate-[p5FanOutRight_0.3s_ease-out_both] ${isDisabled ? \'bg-gray-800 text-gray-500 shadow-none\' : isSelected ? \'bg-white text-black scale-105 shadow-[4px_4px_0_0_rgba(220,38,38,1)]\' : \'bg-red-600 text-white shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:-translate-y-1 hover:scale-105\'}`' + String.raw`}
                                    style={{ animationDelay: ` + '`${idx * 0.05}s`' + String.raw` }}>
                                    <div className="font-black italic uppercase text-sm sm:text-lg truncate">{move.move}</div>
                                    {!isDisabled && <div className="absolute top-1 right-2 text-[10px] sm:text-xs font-bold text-black/50 bg-white/80 px-1 rounded">{move.pp}/{move.maxpp}</div>}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Pokemon menu */}
                          {menuLevel === 'pokemon' && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 grid grid-cols-2 sm:grid-cols-3 gap-2 w-72 sm:w-96 z-10">
                              {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                const pSpecies = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                const isFainted = poke.condition === '0 fnt';
                                const isCurrentActive = poke.active && !isFainted;
                                const actionName = ` + '`switch ${idx + 1}`' + String.raw`;
                                const isSelected = selectedAction === actionName;
                                return (
                                  <button key={idx}
                                    onClick={() => { if(!isCurrentActive && !isFainted) { handleAction(actionName); setMenuLevel('root'); } }}
                                    disabled={isCurrentActive || isFainted}
                                    className={` + '`relative p-1 border-[3px] border-black transform -skew-x-6 animate-[p5FanOutUp_0.3s_ease-out_both] flex flex-col items-center justify-center ${isSelected ? \'bg-white text-black scale-110 shadow-[4px_4px_0_0_rgba(220,38,38,1)] z-20\' : isCurrentActive ? \'bg-blue-600/50 text-white shadow-none border-blue-400\' : isFainted ? \'bg-gray-900 text-red-500 opacity-70 shadow-none\' : \'bg-red-600 hover:bg-red-500 hover:scale-105 text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)]\'}`' + String.raw`}
                                    style={{ animationDelay: ` + '`${idx * 0.05}s`' + String.raw` }}>
                                    <img src={` + '`https://play.pokemonshowdown.com/sprites/dex/${pSpecies}.png`' + String.raw`} alt={pSpecies} className={` + '`h-12 -mb-2 drop-shadow-md ${isFainted ? \'grayscale\' : \'\'}`' + String.raw`} />
                                    <span className="text-[10px] sm:text-xs font-black italic uppercase leading-tight truncate w-full text-center">{poke.ident?.substring(4) || '???'}</span>
                                    <span className={` + '`text-[9px] font-bold ${isFainted ? \'text-red-400\' : isCurrentActive ? \'text-blue-300\' : \'text-green-300\'}`' + String.raw`}>
                                      {isCurrentActive ? 'EN CAMPO' : poke.condition}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-900">
            <span className="text-white/50 italic animate-pulse">Iniciando el encuentro...</span>
          </div>
        )}
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/pages/CombatPage.tsx', code);
console.log('CombatPage.tsx written successfully! Lines:', code.split('\n').length);
