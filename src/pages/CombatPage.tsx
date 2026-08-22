import { useState, useEffect, useRef } from 'react';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function CombatPage() {
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();
  
  const [inputRoom, setInputRoom] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const [command, setCommand] = useState('');
  
  const engineRef = useRef<LocalBattleEngine | null>(null);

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

  useEffect(() => {
    setOnMessage((msg) => {
      if (msg.type === 'BATTLE_LOG') {
        appendLog(msg.payload);
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        engineRef.current.sendP2Choice(msg.payload);
      }
    });
  }, [setOnMessage, isHost]);

  useEffect(() => {
    if (status === 'connected' && isHost) {
      // Initialize the engine!
      engineRef.current = new LocalBattleEngine();
      engineRef.current.setCallbacks(
        (chunk) => {
          // P1 (Host) logs
          appendLog(chunk);
        },
        (chunk) => {
          // P2 (Client) logs - send over network
          sendMessage({ type: 'BATTLE_LOG', payload: chunk });
        }
      );
      engineRef.current.startBattle("Host", "Client");
    }
  }, [status, isHost, sendMessage]);

  const handleSend = () => {
    if (!command.trim()) return;
    
    appendLog(`> Enviaste: ${command}`);
    
    if (isHost && engineRef.current) {
      engineRef.current.sendP1Choice(command);
    } else {
      sendMessage({ type: 'CHOICE', payload: command });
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

          <div className="flex gap-2">
            <Input 
              placeholder="Ej: move 1 / switch 2"
              value={command}
              onChange={e => setCommand(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <Button onClick={handleSend}>Enviar</Button>
          </div>
        </div>
      )}
    </div>
  );
}
