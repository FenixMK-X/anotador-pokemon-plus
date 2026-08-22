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
  const [command, setCommand] = useState('');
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

  const appendLog = (msg: string) => {
    setLogs(prev => [...prev, msg].slice(-100)); // Keep last 100 lines
  };

  const handleBattleLog = (chunk: string) => {
    appendLog(chunk);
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
          // Necesitamos importar toPackedShowdownFormat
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
      // Si somos cliente y nos conectamos, mandamos nuestro equipo
      const myTeam = getMyPackedTeam();
      sendMessage({ type: 'TEAM_DATA', payload: myTeam });
      appendLog('> Esperando a que el Host inicie la batalla...');
    }
  }, [status, isHost, sendMessage]);

  useEffect(() => {
    setOnMessage((msg) => {
      console.log("[CombatPage] Received WebRTC message:", msg);
      if (msg.type === 'BATTLE_LOG') {
        handleBattleLog(msg.payload);
      } else if (msg.type === 'CHAT') {
        appendLog(msg.payload);
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        appendLog(`> Recibiste del oponente: ${msg.payload}`);
        engineRef.current.sendP2Choice(msg.payload);
      } else if (msg.type === 'TEAM_DATA' && isHost && !engineRef.current) {
        // Recibimos el equipo del cliente, ahora s iniciamos la batalla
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
    
    appendLog(`> Enviaste: ${cmd}`);
    
    if (isHost && engineRef.current) {
      engineRef.current.sendP1Choice(cmd);
      // Avisarle al Cliente que el Host ya jugó (para que no piense que se trabó)
      sendMessage({ type: 'CHAT', payload: '> El Host ya eligió su jugada. ¡Te toca!' });
    } else {
      sendMessage({ type: 'CHOICE', payload: cmd });
    }
    
    setCommand('');
  };

  return (
    <div className="p-4 space-y-4 pt-20">
      <h1 className="text-2xl font-bold text-center">Combate P2P Offline</h1>
      
      {status === 'idle' || status === 'error' ? (
        <div className="space-y-4">
          <p className="text-sm text-center text-muted-foreground">
            Elige si quieres crear una sala (Host) o unirte a una existente.
          </p>
          <div className="flex gap-2">
            <Input 
              placeholder="Ej: PIKACHU-123" 
              value={inputRoom} 
              onChange={e => setInputRoom(e.target.value.toUpperCase())}
            />
          </div>
          <div className="flex gap-2">
            <Button className="w-full" onClick={() => hostGame(inputRoom || 'SALA-' + Math.floor(Math.random()*10000))}>
              Crear Sala
            </Button>
            <Button className="w-full" variant="outline" onClick={() => joinGame(inputRoom)} disabled={!inputRoom}>
              Unirse
            </Button>
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>
      ) : (
        <div className="space-y-4 flex flex-col h-[60vh]">
          <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border border-white/10">
            <div>
              <p className="text-xs text-muted-foreground">Sala actual</p>
              <p className="font-bold">{roomId}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Estado</p>
              <p className="font-bold text-primary capitalize">{status}</p>
            </div>
            <Button size="sm" variant="destructive" onClick={disconnect}>Desconectar</Button>
          </div>
          
          <div className="flex-1 bg-black/50 rounded-xl p-3 overflow-y-auto font-mono text-[10px] whitespace-pre-wrap border border-white/10">
            {logs.map((log, i) => (
              <div key={i}>{log}</div>
            ))}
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
                <div className="flex justify-between items-end bg-[url('https://play.pokemonshowdown.com/sprites/bg/nebula.jpg')] bg-cover bg-center h-48 rounded-xl border border-white/10 p-4 shadow-inner mb-2 relative overflow-hidden">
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
                        <div className="absolute top-4 right-8 z-10 flex flex-col items-end">
                          {oppState ? (
                            (() => {
                              const hpMatch = oppState.hp.match(/^(\d+)\/(\d+)/);
                              const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (oppState.hp.includes('fnt') ? 0 : 100);
                              const hpColor = hpPct > 50 ? 'bg-green-500' : hpPct > 20 ? 'bg-yellow-500' : 'bg-red-500';
                              return (
                                <>
                                  <div className="bg-gradient-to-r from-gray-800 to-gray-900 px-3 py-1.5 rounded-l-lg border border-gray-600 shadow-xl flex flex-col gap-1 w-40">
                                    <div className="text-xs font-bold text-white drop-shadow-md">{oppState.name}</div>
                                    <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden border border-gray-900">
                                      <div className={`${hpColor} h-full transition-all duration-500`} style={{ width: `${hpPct}%` }} />
                                    </div>
                                    <div className={`text-[10px] text-right font-bold ${oppState.hp.includes('fnt') ? 'text-red-400' : 'text-gray-300'}`}>
                                      {oppState.hp.split(' ')[0]}
                                    </div>
                                  </div>
                                  <img 
                                    src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`} 
                                    onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`; }}
                                    className={`h-20 drop-shadow-2xl mt-4 mr-8 ${oppState.hp.includes('fnt') ? 'opacity-0' : ''}`} 
                                    alt="Opponent" 
                                  />
                                </>
                              );
                            })()
                          ) : (
                            <span className="text-xs text-white/50 italic mb-4">Esperando...</span>
                          )}
                        </div>

                        {/* JUGADOR (Abajo Izquierda) */}
                        <div className="absolute bottom-4 left-8 z-10 flex flex-col items-start">
                          {myState && (
                            (() => {
                              const hpMatch = myState.hp.match(/^(\d+)\/(\d+)/);
                              const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (myState.hp.includes('fnt') ? 0 : 100);
                              const hpColor = hpPct > 50 ? 'bg-green-500' : hpPct > 20 ? 'bg-yellow-500' : 'bg-red-500';
                              return (
                                <>
                                  <img 
                                    src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`} 
                                    onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5back/${myState.species}.png`; }}
                                    className={`h-24 drop-shadow-2xl mb-2 ml-4 ${myState.hp.includes('fnt') ? 'opacity-0' : ''}`} 
                                    alt="Active" 
                                  />
                                  <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-3 py-1.5 rounded-r-lg border border-gray-600 shadow-xl flex flex-col gap-1 w-48">
                                    <div className="text-xs font-bold text-white drop-shadow-md flex justify-between">
                                      <span>{myState.name}</span>
                                      <span className={myState.hp.includes('fnt') ? 'text-red-400' : 'text-gray-300'}>{myState.hp}</span>
                                    </div>
                                    <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden border border-gray-900">
                                      <div className={`${hpColor} h-full transition-all duration-500`} style={{ width: `${hpPct}%` }} />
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

                {battleRequest.wait && !selectedAction ? (
                  <div className="text-center py-4 bg-white/5 rounded-xl border border-white/10 text-muted-foreground animate-pulse">
                    Esperando a que el oponente elija...
                  </div>
                ) : battleRequest.forceSwitch && !selectedAction ? (
                  <div className="text-center py-2 bg-red-900/20 rounded-xl border border-red-500/50 text-red-400 font-bold animate-pulse">
                    ¡Tu Pokémon se debilitó! Elige a un reemplazo.
                  </div>
                ) : (
                  <div className="flex flex-col bg-black/40 rounded-xl border border-white/10 p-3 shadow-inner">
                    {!battleRequest.forceSwitch && (
                      <>
                        <div className="text-xs font-bold text-white/50 mb-2">Ataques</div>
                        <div className="grid grid-cols-2 gap-2 mb-4">
                          {battleRequest.active?.[0]?.moves?.map((move: any, idx: number) => {
                            const actionName = `move ${idx + 1}`;
                            const isSelected = selectedAction === actionName;
                            return (
                              <button 
                                key={idx} 
                                className={`h-12 rounded-lg text-sm font-bold shadow-sm transition-all border ${isSelected ? 'bg-primary border-primary text-primary-foreground ring-2 ring-primary ring-offset-1 ring-offset-black' : move.disabled ? 'bg-gray-800/50 border-gray-700 text-gray-500 grayscale' : 'bg-gradient-to-b from-gray-700 to-gray-800 border-gray-600 text-white hover:from-gray-600 hover:to-gray-700'} ${selectedAction && !isSelected ? 'opacity-50' : ''}`}
                                onClick={() => handleAction(actionName)}
                                disabled={move.disabled || (selectedAction !== null && !isSelected)}
                              >
                                {move.move}
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}
                    
                    {battleRequest.side?.pokemon && (
                      <>
                        <div className="text-xs font-bold text-white/50 mb-2">Pokémon</div>
                        <div className="grid grid-cols-3 gap-2">
                          {battleRequest.side.pokemon.map((poke: any, idx: number) => {
                            const species = poke.details.split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                            const isFainted = poke.condition === '0 fnt';
                            const isCurrentActive = poke.active && !isFainted;
                            const actionName = `switch ${idx + 1}`;
                            const isSelected = selectedAction === actionName;
                            
                            return (
                              <button 
                                key={idx} 
                                className={`relative flex flex-col items-center justify-center p-1 rounded-lg border transition-all ${isSelected ? 'bg-primary border-primary ring-2 ring-primary' : isCurrentActive ? 'bg-primary/20 border-primary cursor-default' : isFainted ? 'bg-red-900/20 border-red-900/50 opacity-50 grayscale' : 'bg-gray-800 border-gray-600 hover:bg-gray-700'} ${selectedAction && !isSelected ? 'opacity-50' : ''}`}
                                onClick={() => !isCurrentActive && !isFainted && handleAction(actionName)}
                                disabled={isCurrentActive || isFainted || (selectedAction !== null && !isSelected)}
                              >
                                <img src={`https://play.pokemonshowdown.com/sprites/dex/${species}.png`} alt={species} className="h-8 mb-1" />
                                <span className="text-[9px] font-bold leading-none mb-1">{poke.ident.substring(4)}</span>
                                <span className={`text-[8px] ${isFainted ? 'text-red-400' : 'text-green-400'}`}>{poke.condition}</span>
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </>
            ) : null}
            
            <div className="flex gap-2 mt-4">
              <Input 
                placeholder="Comando manual (Ej: switch 2)"
                value={command}
                onChange={e => setCommand(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend(command)}
              />
              <Button onClick={() => handleSend(command)}>Enviar</Button>
            </div>
            
            {isHost && (
              <Button 
                variant="destructive" 
                onClick={() => {
                  if (engineRef.current) {
                    appendLog('> [DEBUG] Forzando turnos (move 1) para P1 y P2 simultáneamente...');
                    engineRef.current.sendP1Choice('move 1');
                    engineRef.current.sendP2Choice('move 1');
                  }
                }}
              >
                [Debug Host] Forzar Turno (Ambos move 1)
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
