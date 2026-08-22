import { useState, useEffect, useRef } from 'react';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';

export default function CombatPage() {
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();
  
  const [inputRoom, setInputRoom] = useState('');
  const [battleRequest, setBattleRequest] = useState<any>(null);
  const [battleState, setBattleState] = useState<{ p1: any, p2: any }>({ p1: null, p2: null });
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  // Animation states
  const [spriteAnim, setSpriteAnim] = useState<{ p1: string, p2: string }>({ p1: '', p2: '' });
  const [actionLog, setActionLog] = useState<string>('');
  // Queue system
  const [logQueue, setLogQueue] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const engineRef = useRef<LocalBattleEngine | null>(null);

  useEffect(() => {
    setSelectedAction(null);
  }, [battleRequest]);

  // Re-click to cancel (like Showdown)
  const handleAction = (action: string) => {
    if (selectedAction === action) {
      // Already selected → cancel
      setSelectedAction(null);
      handleSend('cancel');
    } else {
      // If something else was selected, cancel first then pick new
      if (selectedAction) {
        handleSend('cancel');
      }
      setSelectedAction(action);
      handleSend(action);
    }
  };

  useEffect(() => {
    if (status === 'idle' || status === 'error') {
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
    }
  }, [status]);

  useEffect(() => {
    return () => {
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
    };
  }, []);

  // Queue-based battle log handler
  const handleBattleLog = (chunk: string) => {
    const lines = chunk.split('\n').filter(l => l.trim());
    setLogQueue(prev => [...prev, ...lines]);
  };

  // Process queue one line at a time with delays for animation
  useEffect(() => {
    if (logQueue.length === 0 || isAnimating) return;
    
    setIsAnimating(true);
    const line = logQueue[0];
    let delay = 30; // default fast skip

    if (line.startsWith('|request|')) {
      try {
        const reqJson = JSON.parse(line.substring(9));
        setBattleRequest(reqJson);
        setSelectedAction(null);
      } catch(e) {
        console.error("Error parsing request JSON:", e);
      }
    } else {
      const parts = line.split('|');
      const action = parts[1];

      if (action === 'move') {
        // |move|p1a: Charizard|Flamethrower|p2a: Blastoise
        const attackerSide = parts[2]?.substring(0, 2) || '';
        const moveName = parts[3] || '';
        setActionLog(`${parts[2]?.substring(5)} usó ${moveName}!`);
        // Animate attacker sprite
        setSpriteAnim(prev => ({ ...prev, [attackerSide]: 'attack' }));
        setTimeout(() => setSpriteAnim(prev => ({ ...prev, [attackerSide]: '' })), 500);
        delay = 800;
      } else if (action === '-damage' || action === '-heal') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const hp = parts[3] || '';
        // Animate the target getting hit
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
        const species = (parts[3] || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        const hp = parts[4] || '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { name, species, hp } }));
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
        setActionLog('¡Es súper efectivo!');
        delay = 600;
      } else if (action === '-resisted') {
        setActionLog('No es muy efectivo...');
        delay = 600;
      } else if (action === '-crit') {
        setActionLog('¡Golpe crítico!');
        delay = 500;
      } else if (action === '-immune') {
        setActionLog('No afecta al Pokémon rival...');
        delay = 600;
      } else if (action === '-miss' || action === '-fail') {
        setActionLog('¡El ataque falló!');
        delay = 600;
      } else if (action === 'turn') {
        setActionLog(`— Turno ${parts[2]} —`);
        delay = 400;
      }
    }

    setLogQueue(prev => prev.slice(1));
    setTimeout(() => setIsAnimating(false), delay);
  }, [logQueue, isAnimating]);

  const getMyPackedTeam = () => {
    try {
      const stored = localStorage.getItem('megalocker-team-save');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.team) {
          return toPackedShowdownFormat(parsed.team);
        }
      }
    } catch(e) {
      console.error(e);
    }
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
    if (isHost && engineRef.current) {
      engineRef.current.sendP1Choice(cmd);
    } else {
      sendMessage({ type: 'CHOICE', payload: cmd });
    }
  };

  // Helper: get sprite animation class
  const getSpriteAnimClass = (side: string, isBack: boolean) => {
    const anim = spriteAnim[side as 'p1' | 'p2'];
    if (anim === 'attack') return isBack ? 'animate-[attackForward_0.4s_ease-out]' : 'animate-[attackBack_0.4s_ease-out]';
    if (anim === 'hit') return 'animate-[shake_0.3s_ease-in-out]';
    if (anim === 'faint') return 'animate-[faintDrop_0.8s_ease-in_forwards]';
    if (anim === 'enter') return 'animate-[slideIn_0.5s_ease-out]';
    return '';
  };

  // HP bar renderer component
  const HpBar = ({ hp, name, isOpponent }: { hp: string, name: string, isOpponent: boolean }) => {
    const safeHp = hp || '';
    const hpMatch = safeHp.match(/^(\d+)\/(\d+)/);
    const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (safeHp.includes('fnt') ? 0 : 100);
    const hpColor = hpPct > 50 ? 'bg-green-400' : hpPct > 20 ? 'bg-yellow-400' : 'bg-red-500';
    const hpText = hpMatch ? `${hpMatch[1]}/${hpMatch[2]}` : safeHp.includes('fnt') ? 'FNT' : '???';

    return (
      <div className={`transform -skew-x-6 border-[3px] border-black shadow-[4px_4px_0_0_rgba(0,0,0,0.8)] z-20 ${isOpponent ? 'bg-red-600 w-36 sm:w-44' : 'bg-white w-44 sm:w-52'}`}>
        <div className="skew-x-6 px-2 py-1">
          {/* Name row */}
          <div className="flex items-baseline justify-between gap-1">
            <span className={`text-xs sm:text-sm font-black italic uppercase tracking-wide truncate ${isOpponent ? 'text-white' : 'text-black'}`}>
              {name}
            </span>
          </div>
          {/* HP label + bar */}
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className={`text-[9px] sm:text-[10px] font-black italic ${isOpponent ? 'text-yellow-300' : 'text-red-600'}`}>HP</span>
            <div className="flex-1 bg-black h-2.5 sm:h-3 overflow-hidden border border-gray-800">
              <div className={`${hpColor} h-full transition-all duration-1000 ease-out`} style={{ width: `${hpPct}%` }} />
            </div>
          </div>
          {/* HP numbers */}
          <div className={`text-right text-[10px] sm:text-xs font-black italic mt-0.5 ${isOpponent ? 'text-white' : safeHp.includes('fnt') ? 'text-red-600' : 'text-gray-800'}`}>
            {hpText}
          </div>
        </div>
      </div>
    );
  };

  const isBusy = logQueue.length > 0 || isAnimating;

  return (
    <div className="p-4 space-y-4 pt-20">
      {/* Keyframe animations */}
      <style>{`
        @keyframes attackForward { 0% { transform: translateX(0); } 30% { transform: translateX(30px) translateY(-10px); } 100% { transform: translateX(0); } }
        @keyframes attackBack { 0% { transform: scaleX(-1); } 30% { transform: scaleX(-1) translateX(30px) translateY(-10px); } 100% { transform: scaleX(-1); } }
        @keyframes shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-8px); } 40% { transform: translateX(8px); } 60% { transform: translateX(-4px); } 80% { transform: translateX(4px); } }
        @keyframes faintDrop { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(30px); } }
        @keyframes slideIn { 0% { opacity: 0; transform: translateX(-40px) scale(0.5); } 100% { opacity: 1; transform: translateX(0) scale(1); } }
      `}</style>

      <h1 className="text-2xl font-bold text-center">Combate P2P Offline</h1>
      
      {status === 'idle' || status === 'error' ? (
        <div className="space-y-4 flex flex-col h-[60vh] justify-center items-center">
          <div className="text-center mb-4">
            <h2 className="text-2xl font-bold text-primary mb-2 tracking-widest">SALA DE COMBATE</h2>
            <p className="text-muted-foreground text-sm">Conéctate vía WebRTC para luchar.</p>
          </div>
          <Input 
            placeholder="ID de la Sala (ej: mi-sala-123)"
            value={inputRoom}
            onChange={(e) => setInputRoom(e.target.value)}
            className="text-center text-lg h-12 bg-black/40 border-primary/30"
          />
          <div className="flex gap-4 w-full mt-4">
            <Button className="w-full h-12 text-lg font-bold shadow-lg" onClick={() => hostGame(inputRoom || 'SALA-' + Math.floor(Math.random()*10000))}>
              Crear Sala
            </Button>
            <Button className="w-full h-12 text-lg font-bold shadow-lg bg-gray-800 hover:bg-gray-700" variant="outline" onClick={() => joinGame(inputRoom)} disabled={!inputRoom}>
              Unirse
            </Button>
          </div>
          {error && <p className="text-red-500 text-sm text-center mt-4 bg-red-500/10 p-2 rounded w-full border border-red-500/20">{error}</p>}
        </div>
      ) : (
        <div className="flex flex-col max-h-[calc(100svh-120px)] overflow-y-auto max-w-md mx-auto relative bg-black/20 rounded-2xl p-2 shadow-2xl border border-white/5">
          
          {/* Room header */}
          <div className="flex justify-between items-center mb-2 bg-white/5 p-2 rounded-xl border border-white/10">
            <div>
              <div className="text-[10px] text-muted-foreground">Sala</div>
              <div className="font-bold text-sm text-primary tracking-widest">{roomId}</div>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-muted-foreground">Rol</div>
              <div className="font-bold text-sm">{isHost ? 'Host' : 'Invitado'}</div>
            </div>
            <Button variant="destructive" size="sm" onClick={disconnect}>
              Salir
            </Button>
          </div>

          <div className="flex flex-col gap-1">
            {battleRequest?.teamPreview ? (
              <>
                <div className="text-xs text-center text-muted-foreground bg-black/40 py-2 rounded-lg mb-2 border border-white/10 shadow-inner">
                  Elige a tu líder para comenzar
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {battleRequest.side?.pokemon?.map((poke: any, idx: number) => {
                    const species = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                    const actionName = `team ${idx + 1}`;
                    const isSelected = selectedAction === actionName;
                    return (
                      <button 
                        key={idx}
                        className={`relative flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${isSelected ? 'bg-primary/30 border-primary ring-2 ring-primary scale-105' : 'bg-gradient-to-b from-white/10 to-transparent border-white/20 hover:bg-white/20'}`}
                        onClick={() => handleAction(actionName)}
                      >
                        <div className="h-16 w-16 flex items-center justify-center mb-2 drop-shadow-md">
                          <img src={`https://play.pokemonshowdown.com/sprites/ani/${species}.gif`} onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${species}.png`; }} alt={species} className="max-h-full max-w-full" />
                        </div>
                        <span className="text-xs font-bold">{poke.ident?.substring(4) || '???'}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch) ? (
              <>
                {/* ===== ARENA ===== */}
                <div className="relative bg-[url('https://play.pokemonshowdown.com/sprites/bg/nebula.jpg')] bg-cover bg-center h-52 sm:h-60 rounded-xl border border-white/10 shadow-inner overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                  
                  {(() => {
                    const myId = battleRequest.side?.id || 'p1';
                    const oppId = myId === 'p1' ? 'p2' : 'p1';
                    const myState = battleState[myId as 'p1'|'p2'];
                    const oppState = battleState[oppId as 'p1'|'p2'];
                    
                    return (
                      <>
                        {/* OPPONENT (Top Right) */}
                        <div className="absolute top-2 right-1 sm:right-4 z-10 flex flex-col items-end">
                          {oppState ? (
                            <>
                              <HpBar hp={oppState.hp} name={oppState.name} isOpponent={true} />
                              <img 
                                src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`} 
                                onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`; }}
                                className={`h-16 sm:h-24 drop-shadow-[0_0_12px_rgba(255,50,50,0.4)] mt-1 mr-2 sm:mr-6 transform -scale-x-100 ${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(oppId, false)}`} 
                                alt="Opponent" 
                              />
                            </>
                          ) : (
                            <span className="text-xs font-black italic text-white/50 uppercase tracking-widest">Esperando...</span>
                          )}
                        </div>

                        {/* PLAYER (Bottom Left) */}
                        <div className="absolute bottom-1 left-1 sm:left-4 z-10 flex flex-col items-start">
                          {myState && (
                            <>
                              <img 
                                src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`} 
                                onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5back/${myState.species}.png`; }}
                                className={`h-20 sm:h-28 drop-shadow-[0_0_12px_rgba(50,100,255,0.4)] mb-0 ml-1 sm:ml-4 ${myState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(myId, true)}`} 
                                alt="Active" 
                              />
                              <HpBar hp={myState.hp} name={myState.name} isOpponent={false} />
                            </>
                          )}
                        </div>
                      </>
                    );
                  })()}

                  {/* Action log overlay */}
                  {actionLog && isBusy && (
                    <div className="absolute bottom-0 left-0 right-0 bg-black/80 border-t-2 border-red-500 px-3 py-1.5 z-30">
                      <p className="text-white text-xs sm:text-sm font-black italic tracking-wide text-center drop-shadow-md">{actionLog}</p>
                    </div>
                  )}
                </div>

                {/* ===== CONTROLS ===== */}
                <div className="flex flex-col gap-1.5 mt-1">
                  {isBusy ? (
                    <div className="text-center py-3 bg-black/60 border-2 border-red-500 text-white font-black italic tracking-widest text-base uppercase transform -skew-x-3 shadow-[4px_4px_0_0_rgba(220,38,38,1)]">
                      <span className="block skew-x-3">⚔ Acción en curso...</span>
                    </div>
                  ) : (
                    <>
                      {battleRequest.wait && !selectedAction && (
                        <div className="text-center py-3 bg-white/5 rounded-lg border border-white/10 text-muted-foreground animate-pulse text-sm">
                          Esperando a que el oponente elija...
                        </div>
                      )}
                      {battleRequest.forceSwitch && !selectedAction && (
                        <div className="text-center py-2 bg-red-900/20 rounded-lg border border-red-500/50 text-red-400 font-bold animate-pulse text-sm">
                          ¡Tu Pokémon se debilitó! Elige a un reemplazo.
                        </div>
                      )}

                      {selectedAction && (
                        <div className="text-center py-1.5 bg-green-900/30 rounded-lg border border-green-500/50 text-green-400 text-xs font-bold">
                          Elegiste: <span className="uppercase tracking-wider">{selectedAction}</span> — Toca de nuevo para cambiar
                        </div>
                      )}

                      {!(battleRequest.wait && !selectedAction) && (
                        <div className="flex flex-col bg-gradient-to-b from-gray-900/80 to-black/90 rounded-xl border-2 border-red-600/50 p-2 shadow-[inset_0_0_20px_rgba(200,0,0,0.1)]">
                          
                          {/* MOVES - Vertical list like P5 */}
                          {!battleRequest.forceSwitch && (
                            <>
                              <div className="flex items-center gap-2 mb-1.5">
                                <div className="w-5 h-5 rounded-full bg-red-600 border-2 border-black flex items-center justify-center">
                                  <span className="text-[8px] font-black text-white">⚔</span>
                                </div>
                                <span className="text-[10px] font-black italic text-red-400 uppercase tracking-[0.2em]">Ataques</span>
                              </div>
                              <div className="flex flex-col gap-1.5 mb-3 pl-1">
                                {battleRequest.active?.[0]?.moves?.map((move: any, idx: number) => {
                                  const actionName = `move ${idx + 1}`;
                                  const isSelected = selectedAction === actionName;
                                  return (
                                    <button 
                                      key={idx} 
                                      className={`relative flex items-center h-11 sm:h-12 border-[3px] border-black transition-all transform overflow-hidden
                                        ${isSelected 
                                          ? 'bg-white text-black shadow-[5px_5px_0_0_rgba(220,38,38,1)] -translate-x-1 -translate-y-0.5 scale-[1.02]' 
                                          : move.disabled 
                                            ? 'bg-gray-800 text-gray-600 grayscale shadow-none translate-y-0.5'
                                            : 'bg-red-600 text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] hover:bg-red-500 active:translate-y-0.5 active:shadow-none'
                                        }
                                        -skew-x-6
                                      `}
                                      onClick={() => handleAction(actionName)}
                                      disabled={move.disabled}
                                    >
                                      <span className="block skew-x-6 w-full text-left pl-4 text-sm sm:text-base font-black italic uppercase tracking-wider drop-shadow-sm">
                                        {move.move}
                                      </span>
                                      <span className="skew-x-6 pr-3 text-[9px] sm:text-[10px] font-bold opacity-70 shrink-0">
                                        {move.pp}/{move.maxpp}
                                      </span>
                                    </button>
                                  );
                                })}
                              </div>
                            </>
                          )}
                          
                          {/* POKEMON SWITCH - Grid */}
                          {battleRequest.side?.pokemon && (
                            <>
                              <div className="flex items-center gap-2 mb-1.5">
                                <div className="w-5 h-5 rounded-full bg-white border-2 border-black flex items-center justify-center">
                                  <span className="text-[8px] font-black text-red-600">↔</span>
                                </div>
                                <span className="text-[10px] font-black italic text-white/50 uppercase tracking-[0.2em]">Pokémon</span>
                              </div>
                              <div className="grid grid-cols-3 gap-2 pl-1">
                                {battleRequest.side.pokemon.map((poke: any, idx: number) => {
                                  const species = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                  const isFainted = poke.condition === '0 fnt';
                                  const isCurrentActive = poke.active && !isFainted;
                                  const actionName = `switch ${idx + 1}`;
                                  const isSelected = selectedAction === actionName;
                                  
                                  return (
                                    <button 
                                      key={idx} 
                                      className={`relative flex flex-col items-center justify-center py-1 border-[3px] border-black transition-all transform overflow-hidden -skew-x-3
                                        ${isSelected 
                                          ? 'bg-white text-black shadow-[4px_4px_0_0_rgba(220,38,38,1)] scale-105' 
                                          : isCurrentActive 
                                            ? 'bg-blue-600/30 text-white cursor-default shadow-none border-blue-400'
                                            : isFainted 
                                              ? 'bg-gray-900 text-red-500 opacity-50 shadow-none'
                                              : 'bg-red-600 hover:bg-red-500 text-white shadow-[3px_3px_0_0_rgba(0,0,0,1)] active:translate-y-0.5 active:shadow-none'
                                        }
                                      `}
                                      onClick={() => !isCurrentActive && !isFainted && handleAction(actionName)}
                                      disabled={isCurrentActive || isFainted}
                                    >
                                      <div className="skew-x-3 flex flex-col items-center">
                                        <img src={`https://play.pokemonshowdown.com/sprites/dex/${species}.png`} alt={species} className={`h-10 sm:h-11 -mb-1 drop-shadow-md ${isFainted ? 'grayscale' : ''}`} />
                                        <span className="text-[9px] sm:text-[10px] font-black italic uppercase leading-tight">{poke.ident?.substring(4) || '???'}</span>
                                        <span className={`text-[8px] font-bold ${isFainted ? 'text-red-400' : isCurrentActive ? 'text-blue-300' : 'text-green-300'}`}>
                                          {isCurrentActive ? 'EN CAMPO' : poke.condition}
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
