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
  
  const engineRef = useRef<LocalBattleEngine | null>(null);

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
                    return (
                      <button 
                        key={idx}
                        className="relative flex flex-col items-center justify-center p-3 rounded-xl bg-gradient-to-b from-white/10 to-transparent border border-white/20 hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
                        onClick={() => handleSend(`team ${idx + 1}`)}
                      >
                        <div className="h-16 w-16 flex items-center justify-center mb-2 drop-shadow-md">
                          <img src={`https://play.pokemonshowdown.com/sprites/gen5/${species}.png`} alt={species} className="max-h-full max-w-full" />
                        </div>
                        <span className="text-xs font-bold">{poke.ident.substring(4)}</span>
                      </button>
                    );
                  })}
                </div>
              </>
            ) : battleRequest?.active ? (
              <>
                <div className="text-xs text-center font-bold tracking-widest text-white/50 uppercase mt-2 mb-1">
                  En Combate
                </div>
                
                {/* Sprites Activos Simulados (Opcional, pero visualmente atractivo) */}
                <div className="flex justify-between items-end bg-[url('https://play.pokemonshowdown.com/sprites/bg/nebula.jpg')] bg-cover bg-center h-32 rounded-xl border border-white/10 p-4 shadow-inner mb-2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40" />
                  {/* Jugador Actual */}
                  {battleRequest.side?.pokemon?.find((p:any) => p.active) && (
                    <div className="relative z-10 flex flex-col items-center">
                      <div className="bg-black/60 px-2 py-1 rounded text-[10px] font-bold mb-1 border border-white/10 flex items-center gap-2">
                        {battleRequest.side.pokemon.find((p:any) => p.active).ident.substring(4)}
                        <span className="text-green-400">{battleRequest.side.pokemon.find((p:any) => p.active).condition}</span>
                      </div>
                      <img 
                        src={`https://play.pokemonshowdown.com/sprites/gen5back/${battleRequest.side.pokemon.find((p:any) => p.active).details.split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '')}.png`} 
                        className="h-16 drop-shadow-lg" 
                        alt="Active" 
                      />
                    </div>
                  )}
                  {/* Enemigo (Todava no tenemos su estado completo en side, se asume por BATTLE_LOG, as que dejamos espacio) */}
                  <div className="relative z-10 flex flex-col items-center">
                     <span className="text-xs text-white/50 italic">Oponente</span>
                  </div>
                </div>

                <div className="text-xs text-center text-muted-foreground mt-2 mb-1">Ataques</div>
                <div className="grid grid-cols-2 gap-2">
                  {battleRequest.active[0]?.moves?.map((move: any, idx: number) => (
                    <Button 
                      key={idx} 
                      variant="secondary" 
                      className={`h-12 text-sm font-bold shadow-sm ${move.disabled ? 'opacity-50 grayscale' : 'bg-gradient-to-b from-white/10 to-transparent hover:from-white/20'}`}
                      onClick={() => handleSend(`move ${idx + 1}`)}
                      disabled={move.disabled}
                    >
                      {move.move}
                    </Button>
                  ))}
                </div>
                
                {battleRequest.side?.pokemon && (
                  <>
                    <div className="text-xs text-center text-muted-foreground mt-4 mb-1">Cambiar Pokémon</div>
                    <div className="grid grid-cols-3 gap-2">
                      {battleRequest.side.pokemon.map((poke: any, idx: number) => {
                        const species = poke.details.split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                        const isFainted = poke.condition === '0 fnt';
                        return (
                          <button 
                            key={idx} 
                            className={`relative flex flex-col items-center justify-center p-2 rounded-lg border transition-all ${poke.active ? 'bg-primary/20 border-primary cursor-default' : isFainted ? 'bg-red-900/20 border-red-900/50 opacity-50 grayscale' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                            onClick={() => !poke.active && !isFainted && handleSend(`switch ${idx + 1}`)}
                            disabled={poke.active || isFainted}
                          >
                            <img src={`https://play.pokemonshowdown.com/sprites/gen5/${species}.png`} alt={species} className="h-10 mb-1" />
                            <span className="text-[10px] font-bold leading-none">{poke.ident.substring(4)}</span>
                            <span className={`text-[9px] mt-1 ${isFainted ? 'text-red-400' : 'text-green-400'}`}>{poke.condition}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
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
