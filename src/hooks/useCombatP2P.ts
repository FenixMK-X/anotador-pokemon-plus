import { useState, useEffect, useCallback, useRef } from 'react';
import { Peer, DataConnection } from 'peerjs';

export type ConnectionStatus = 'idle' | 'hosting' | 'connecting' | 'connected' | 'error';

export type P2PMessageType = 'CHAT' | 'CHOICE' | 'BATTLE_LOG' | 'TEAM_DATA' | 'BATTLE_START' | 'ERROR' | 'PREVIEW_TEAM' | 'READY_TEAM' | 'FORFEIT';

export interface P2PMessage {
  type: P2PMessageType;
  payload: unknown;
}

export function useCombatP2P() {
  const [status, setStatus] = useState<ConnectionStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);
  const [isHost, setIsHost] = useState(false);
  
  const peerRef = useRef<Peer | null>(null);
  const connRef = useRef<DataConnection | null>(null);

  // Callback to handle incoming messages
  const onMessageRef = useRef<(msg: P2PMessage) => void>();

  const setOnMessage = useCallback((callback: (msg: P2PMessage) => void) => {
    onMessageRef.current = callback;
  }, []);

  const cleanup = useCallback(() => {
    if (connRef.current) {
      connRef.current.close();
      connRef.current = null;
    }
    if (peerRef.current) {
      peerRef.current.destroy();
      peerRef.current = null;
    }
    setStatus('idle');
    setRoomId(null);
    setIsHost(false);
    setError(null);
  }, []);

  const hostGame = useCallback((id: string) => {
    cleanup();
    setStatus('hosting');
    setIsHost(true);
    setRoomId(id);

    // Usa el servidor público por defecto de PeerJS
    const peer = new Peer(id);
    peerRef.current = peer;

    peer.on('open', (assignedId) => {
      console.log('PeerJS Host abierto con ID:', assignedId);
    });

    peer.on('connection', (conn) => {
      console.log('Cliente conectado:', conn.peer);
      connRef.current = conn;
      
      conn.on('open', () => {
        setStatus('connected');
      });

      conn.on('data', (data) => {
        if (onMessageRef.current) {
          onMessageRef.current(data as P2PMessage);
        }
      });

      conn.on('close', () => {
        setStatus('idle');
        setError('El oponente se ha desconectado.');
      });
      
      conn.on('error', (err) => {
        setError(err.message);
      });
    });

    peer.on('error', (err) => {
      setStatus('error');
      setError(err.message);
    });
  }, [cleanup]);

  const joinGame = useCallback((id: string) => {
    cleanup();
    setStatus('connecting');
    setIsHost(false);
    setRoomId(id);

    const peer = new Peer();
    peerRef.current = peer;

    peer.on('open', () => {
      console.log('Intentando conectar al host:', id);
      const conn = peer.connect(id, { reliable: true });
      connRef.current = conn;

      conn.on('open', () => {
        console.log('Conectado al Host!');
        setStatus('connected');
      });

      conn.on('data', (data) => {
        if (onMessageRef.current) {
          onMessageRef.current(data as P2PMessage);
        }
      });

      conn.on('close', () => {
        setStatus('idle');
        setError('Se perdió la conexión con el Host.');
      });

      conn.on('error', (err) => {
        setStatus('error');
        setError(err.message);
      });
    });

    peer.on('error', (err) => {
      setStatus('error');
      setError(err.message);
    });
  }, [cleanup]);

  const sendMessage = useCallback((msg: P2PMessage) => {
    if (connRef.current && status === 'connected') {
      connRef.current.send(msg);
    } else {
      console.warn('Intentando enviar mensaje sin conexión activa');
    }
  }, [status]);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    status,
    error,
    roomId,
    isHost,
    hostGame,
    joinGame,
    sendMessage,
    setOnMessage,
    disconnect: cleanup,
  };
}
