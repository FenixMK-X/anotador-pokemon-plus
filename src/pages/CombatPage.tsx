import { useState, useEffect } from 'react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { showdownClient } from '@/lib/showdown/client';
import { Sword, Loader2, Wifi, WifiOff } from 'lucide-react';
import { toast } from 'sonner';

export default function CombatPage() {
  const [status, setStatus] = useState(showdownClient.status);
  const [logs, setLogs] = useState<string[]>([]);
  const [, setUpdateTick] = useState(0);
  
  useEffect(() => {
    showdownClient.onStatusChange = (s) => setStatus(s);
    showdownClient.onMessage = (msg) => {
      setLogs(prev => [...prev, msg].slice(-20)); // Keep last 20 messages
    };
    showdownClient.onUpdate = () => {
      setUpdateTick(t => t + 1);
    };
    
    return () => {
      showdownClient.onStatusChange = undefined;
      showdownClient.onMessage = undefined;
      showdownClient.onUpdate = undefined;
    };
  }, []);

  const handleConnect = () => {
    if (status === 'disconnected') {
      showdownClient.connect();
    } else {
      showdownClient.disconnect();
    }
  };

  const [friendName, setFriendName] = useState('');

  const handleSearch = () => {
    if (status === 'connected') {
      showdownClient.searchBattle('gen8randombattle');
    } else if (status === 'searching') {
      showdownClient.cancelSearch();
    }
  };

  const handleChallenge = () => {
    if (status === 'connected' && friendName.trim()) {
      showdownClient.challengeUser(friendName.trim(), 'gen8randombattle');
    }
  };

  return (
    <Layout>
      <div className="space-y-6 pb-28">
        <header className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
            <Sword className="text-primary" size={24} />
            Combate
          </h1>
          <p className="text-sm text-muted-foreground">
            Encuentra partidas en Pokémon Showdown y pelea con tu equipo.
          </p>
        </header>

        <div className="glass-card rounded-2xl p-5 space-y-4 border border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {status === 'disconnected' ? (
                <WifiOff className="text-red-400" size={20} />
              ) : status === 'connecting' ? (
                <Loader2 className="text-yellow-400 animate-spin" size={20} />
              ) : (
                <Wifi className="text-green-400" size={20} />
              )}
              <span className="font-medium text-white/90 capitalize">{status}</span>
            </div>
            <Button 
              variant={status === 'disconnected' ? 'default' : 'secondary'} 
              size="sm" 
              onClick={handleConnect}
              disabled={status === 'connecting'}
            >
              {status === 'disconnected' ? 'Conectar' : 'Desconectar'}
            </Button>
          </div>
          
          {(status === 'connected' || status === 'searching') && (
            <div className="space-y-4 pt-4 border-t border-white/10">
              <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                <p className="text-xs text-muted-foreground mb-1">Tu nombre de usuario:</p>
                <p className="font-mono text-sm text-primary">{showdownClient.username}</p>
              </div>
              
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Usuario amigo..."
                  value={friendName}
                  onChange={e => setFriendName(e.target.value)}
                  className="flex-1 bg-black/40 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary/50"
                />
                <Button 
                  onClick={handleChallenge}
                  disabled={status === 'searching' || !friendName.trim()}
                >
                  Desafiar
                </Button>
              </div>

              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-white/10"></div>
                <span className="flex-shrink-0 mx-4 text-xs text-muted-foreground uppercase tracking-wider">O también</span>
                <div className="flex-grow border-t border-white/10"></div>
              </div>

              <Button 
                variant="secondary"
                className="w-full" 
                onClick={handleSearch}
              >
                {status === 'searching' ? 'Cancelar Búsqueda' : 'Buscar Aleatorio (Gen 8 Random)'}
              </Button>
            </div>
          )}
        </div>

        {logs.length > 0 && (
          <div className="glass-card rounded-2xl p-4 border border-white/10 bg-black/40 overflow-hidden">
            <h3 className="text-xs font-bold text-white/50 mb-2 uppercase tracking-wider">Últimos mensajes (Consola)</h3>
            <div className="space-y-1 font-mono text-[10px] text-white/70 h-64 overflow-y-auto no-scrollbar flex flex-col-reverse">
              {logs.map((log, i) => (
                <div key={i} className="break-all border-b border-white/5 pb-1 mb-1">
                  {log.split('\n').map((l, j) => <div key={j}>{l}</div>)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
