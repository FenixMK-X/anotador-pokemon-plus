import { useState, useEffect, useRef } from 'react';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';

export default function CombatPage() {
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();
  
  const [inputRoom, setInputRoom] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const [battleRequest, setBattleRequest] = useState<any>(null);
  const [battleState, setBattleState] = useState<{ p1: any, p2: any }>({ p1: null, p2: null });
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  
  const engineRef = useRef<LocalBattleEngine | null>(null);

  useEffect(() => {
    setSelectedAction(null);
  }, [battleRequest]);

  const handleAction = (action: string) => {
    setSelectedAction(action);
    handleSend(action);
  };

  const handleCancel = () => {
    setSelectedAction(null);
    handleSend('cancel');
  };

  useEffect(() => {
    if (status === 'idle' || status === 'error') {
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
      setLogs([]); // clear logs on disconnect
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

  const handleBattleLog = (chunk: string) => {
    const lines = chunk.split('\n');
    for (const line of lines) {
      if (line.startsWith('|request|')) {
        try {
          const reqJson = JSON.parse(line.substring(9));
          console.log("[CombatPage] Parsed Battle Request:", reqJson);
          setBattleRequest(reqJson);
        } catch(e) {
          console.error("Error parsing request JSON:", e);
        }
      }
      
      const parts = line.split('|');
      if (parts[1] === 'switch' || parts[1] === 'drag') {
        const player = parts[2].substring(0, 2);
        const name = parts[2].substring(5);
        const species = parts[3].split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
        const hp = parts[4];
        setBattleState(prev => ({ ...prev, [player]: { name, species, hp } }));
      } else if (parts[1] === '-damage' || parts[1] === '-heal') {
        const player = parts[2].substring(0, 2);
        const hp = parts[3];
        setBattleState(prev => ({ ...prev, [player]: { ...prev[player], hp } }));
      } else if (parts[1] === 'faint') {
        const player = parts[2].substring(0, 2);
        setBattleState(prev => ({ ...prev, [player]: { ...prev[player], hp: '0 fnt' } }));
      }
    }
  };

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
      console.log("[CombatPage] Received WebRTC message:", msg);
      if (msg.type === 'BATTLE_LOG') {
        handleBattleLog(msg.payload);
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        engineRef.current.sendP2Choice(msg.payload);
      } else if (msg.type === 'TEAM_DATA' && isHost && !engineRef.current) {
        console.log("[CombatPage] Received Client Team, Initializing LocalBattleEngine");
        const clientTeam = msg.payload;
        const hostTeam = getMyPackedTeam();
        
        engineRef.current = new LocalBattleEngine();
        engineRef.current.setCallbacks(
          (chunk) => {
            handleBattleLog(chunk);
          },
          (chunk) => {
            sendMessage({ type: 'BATTLE_LOG', payload: chunk });
          }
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

  return (
    <div className="p-4 space-y-4 pt-20">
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
          
          <div className="flex justify-between items-center mb-4 bg-white/5 p-3 rounded-xl border border-white/10">
            <div>
              <div className="text-xs text-muted-foreground">Sala actual</div>
              <div className="font-bold text-lg text-primary tracking-widest">{roomId}</div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Rol</div>
              <div className="font-bold">{isHost ? 'Host' : 'Invitado'}</div>
            </div>
            <Button variant="destructive" size="sm" onClick={disconnect}>
              Salir
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            {battleRequest?.teamPreview ? (
              <>
                <div className="text-xs text-center text-muted-foreground bg-black/40 py-2 rounded-lg mb-2 border border-white/10 shadow-inner">
                  Elige a tu líder para comenzar
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {battleRequest.side?.pokemon?.map((poke: any, idx: number) => {
                    const species = poke.details.split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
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
                        <span className="text-xs font-bold">{poke.ident.substring(4)}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch) ? (
              <>
                <div className="text-xs text-center font-bold tracking-widest text-white/50 uppercase mt-2 mb-1">
                  En Combate
                </div>
                
                {/* Sprites Activos Simulados */}
                <div className="flex justify-between items-end bg-[url('https://play.pokemonshowdown.com/sprites/bg/nebula.jpg')] bg-cover bg-center h-56 sm:h-64 rounded-xl border border-white/10 p-2 sm:p-4 shadow-inner mb-2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40" />
                  
                  {/* P1 (Nosotros) y P2 (Oponente) */}
                  {(() => {
                    const myId = battleRequest.side?.id || 'p1';
                    const oppId = myId === 'p1' ? 'p2' : 'p1';
                    const myState = battleState[myId as 'p1'|'p2'];
                    const oppState = battleState[oppId as 'p1'|'p2'];
                    
                    return (
                      <>
                        {/* OPONENTE (Arriba Derecha) */}
                        <div className="absolute top-2 right-2 sm:top-4 sm:right-8 z-10 flex flex-col items-end">
                          {oppState ? (
                            (() => {
                              const hpMatch = oppState.hp.match(/^(\d+)\/(\d+)/);
                              const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (oppState.hp.includes('fnt') ? 0 : 100);
                              const hpColor = hpPct > 50 ? 'bg-green-500' : hpPct > 20 ? 'bg-yellow-500' : 'bg-red-500';
                              return (
                                <>
                                  <div className="bg-red-600 px-2 sm:px-3 py-1 sm:py-1.5 border-[3px] border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col gap-1 w-36 sm:w-44 transform -skew-x-6 z-20">
                                    <div className="skew-x-6 flex justify-between items-end">
                                      <span className="text-[10px] sm:text-xs font-black italic text-white uppercase tracking-wider truncate drop-shadow-md">{oppState.name}</span>
                                      <span className={`text-[9px] sm:text-[10px] font-black italic ${oppState.hp.includes('fnt') ? 'text-black' : 'text-white'}`}>
                                        {oppState.hp.split(' ')[0]}
                                      </span>
                                    </div>
                                    <div className="w-full bg-black h-2 sm:h-2.5 overflow-hidden border border-gray-900 skew-x-6">
                                      <div className={`${hpColor} h-full transition-all duration-1000 ease-out`} style={{ width: `${hpPct}%` }} />
                                    </div>
                                  </div>
                                  <img 
                                    src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`} 
                                    onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`; }}
                                    className={`h-16 sm:h-24 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] mt-2 sm:mt-4 mr-4 sm:mr-8 ${oppState.hp.includes('fnt') ? 'opacity-0' : ''} transform -scale-x-100`} 
                                    alt="Opponent" 
                                  />
                                </>
                              );
                            })()
                          ) : (
                            <span className="text-xs font-black italic text-white/50 uppercase tracking-widest mb-4">Esperando...</span>
                          )}
                        </div>

                        {/* JUGADOR (Abajo Izquierda) */}
                        <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-6 z-10 flex flex-col items-start">
                          {myState && (
                            (() => {
                              const hpMatch = myState.hp.match(/^(\d+)\/(\d+)/);
                              const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (myState.hp.includes('fnt') ? 0 : 100);
                              const hpColor = hpPct > 50 ? 'bg-green-400' : hpPct > 20 ? 'bg-yellow-400' : 'bg-red-500';
                              return (
                                <>
                                  <img 
                                    src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`} 
                                    onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5back/${myState.species}.png`; }}
                                    className={`h-20 sm:h-32 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] mb-1 sm:mb-2 ml-2 sm:ml-4 ${myState.hp.includes('fnt') ? 'opacity-0' : ''}`} 
                                    alt="Active" 
                                  />
                                  <div className="bg-white px-2 sm:px-3 py-1 sm:py-1.5 border-[3px] border-black shadow-[4px_4px_0_0_rgba(220,38,38,1)] flex flex-col gap-1 w-40 sm:w-52 transform -skew-x-6 z-20">
                                    <div className="skew-x-6 flex justify-between items-end">
                                      <span className="text-[10px] sm:text-sm font-black italic text-black uppercase tracking-wider truncate pr-1">{myState.name}</span>
                                      <span className={`shrink-0 text-[10px] sm:text-xs font-black italic ${myState.hp.includes('fnt') ? 'text-red-600' : 'text-gray-900'}`}>{myState.hp}</span>
                                    </div>
                                    <div className="w-full bg-black h-2 sm:h-2.5 overflow-hidden border border-gray-900 skew-x-6">
                                      <div className={`${hpColor} h-full transition-all duration-1000 ease-out`} style={{ width: `${hpPct}%` }} />
                                    </div>
                                  </div>
                                </>
                              );
                            })()
                          )}
                        </div>
                      </>
                    );
                  })()}
                </div>

                <div className="flex flex-col gap-2 mt-2">
                  {(() => {
                    const isBusy = logQueue.length > 0 || isAnimating;
                    if (isBusy) {
                      return (
                        <div className="text-center py-4 bg-black/60 rounded-xl border-2 border-red-500 text-white font-black italic tracking-widest text-lg uppercase skew-x-3 shadow-[4px_4px_0_0_rgba(220,38,38,1)]">
                          <span className="block -skew-x-3 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]">¡Acción en curso!</span>
                        </div>
                      );
                    }
                    return (
                      <>
                        {battleRequest.wait && !selectedAction && (
                          <div className="text-center py-3 bg-white/5 rounded-xl border border-white/10 text-muted-foreground animate-pulse">
                      Esperando a que el oponente elija...
                    </div>
                  )}
                  {battleRequest.forceSwitch && !selectedAction && (
                    <div className="text-center py-3 bg-red-900/20 rounded-xl border border-red-500/50 text-red-400 font-bold animate-pulse">
                      ¡Tu Pokémon se debilitó! Elige a un reemplazo.
                    </div>
                  )}

                  {selectedAction && !battleRequest.wait && (
                    <div className="flex justify-center my-2">
                      <button 
                        className="bg-red-600 hover:bg-red-500 text-white font-black italic px-8 py-3 rounded-lg shadow-[4px_4px_0_0_rgba(0,0,0,1)] border-2 border-black transform transition-all active:scale-95 uppercase tracking-widest -skew-x-12"
                        onClick={handleCancel}
                      >
                        <span className="block skew-x-12">Cancelar Elección</span>
                      </button>
                    </div>
                  )}

                  {!(battleRequest.wait && !selectedAction) && (
                    <div className="flex flex-col bg-white/5 rounded-xl border border-white/10 p-3 shadow-inner backdrop-blur-sm">
                      {!battleRequest.forceSwitch && (
                        <>
                          <div className="text-xs font-bold text-white/50 mb-2">Ataques</div>
                          <div className="grid grid-cols-2 gap-3 mb-6 transform -skew-x-3 px-2">
                            {battleRequest.active?.[0]?.moves?.map((move: any, idx: number) => {
                              const actionName = `move ${idx + 1}`;
                              const isSelected = selectedAction === actionName;
                              return (
                                <button 
                                  key={idx} 
                                  className={`relative h-14 text-sm sm:text-base font-black italic transition-all border-[3px] border-black transform active:translate-y-1 active:shadow-none uppercase tracking-wider overflow-hidden ${isSelected ? 'bg-white text-black scale-105 shadow-[6px_6px_0_0_rgba(220,38,38,1)]' : move.disabled ? 'bg-gray-800 text-gray-600 grayscale shadow-none translate-y-1' : 'bg-red-600 text-white shadow-[4px_4px_0_0_rgba(0,0,0,1)] hover:bg-red-500'} ${selectedAction && !isSelected ? 'opacity-50' : ''}`}
                                  onClick={() => handleAction(actionName)}
                                  disabled={move.disabled || (selectedAction !== null && !isSelected)}
                                >
                                  <span className="block skew-x-3 drop-shadow-md">{move.move}</span>
                                </button>
                              );
                            })}
                          </div>
                        </>
                      )}
                      
                      {battleRequest.side?.pokemon && (
                        <>
                          <div className="text-xs font-bold text-white/50 mb-2">Pokémon</div>
                          <div className="grid grid-cols-3 gap-3 px-2">
                            {battleRequest.side.pokemon.map((poke: any, idx: number) => {
                              const species = poke.details.split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                              const isFainted = poke.condition === '0 fnt';
                              const isCurrentActive = poke.active && !isFainted;
                              const actionName = `switch ${idx + 1}`;
                              const isSelected = selectedAction === actionName;
                              
                              return (
                                <button 
                                  key={idx} 
                                  className={`relative flex flex-col items-center justify-center p-1 border-[3px] border-black transition-all transform active:translate-y-1 active:shadow-none overflow-hidden ${isSelected ? 'bg-white text-black scale-105 shadow-[6px_6px_0_0_rgba(220,38,38,1)]' : isCurrentActive ? 'bg-white/20 text-white cursor-default shadow-none translate-y-1 grayscale' : isFainted ? 'bg-gray-900 text-red-500 opacity-60 shadow-none translate-y-1' : 'bg-red-600 hover:bg-red-500 text-white shadow-[4px_4px_0_0_rgba(0,0,0,1)]'} ${selectedAction && !isSelected ? 'opacity-50' : ''} -skew-x-3`}
                                  onClick={() => !isCurrentActive && !isFainted && handleAction(actionName)}
                                  disabled={isCurrentActive || isFainted || (selectedAction !== null && !isSelected)}
                                >
                                  <div className="skew-x-3 flex flex-col items-center">
                                    <img src={`https://play.pokemonshowdown.com/sprites/dex/${species}.png`} alt={species} className="h-10 sm:h-12 -mb-2 drop-shadow-md" />
                                    <span className="text-[10px] sm:text-xs font-black italic uppercase tracking-wider">{poke.ident.substring(4)}</span>
                                    <span className={`text-[9px] font-bold ${isFainted ? 'text-red-400' : 'text-green-300'}`}>{poke.condition}</span>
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
                    );
                  })()}
                </div>
              </>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
