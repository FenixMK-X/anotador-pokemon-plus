---
title: Protocolo de Red P2P y Sincronizacion WebRTC
tags:
  - p2p
  - webrtc
  - peerjs
  - combate
  - sincronizacion
type: technical-architecture
updated: 2026-09-03
status: active
---

# 📡 Protocolo de Red P2P y Sincronización WebRTC

#p2p #webrtc #peerjs #combate #sincronizacion

Este nodo detalla la capa de comunicación en tiempo real entre jugadores a través de **PeerJS (WebRTC)** implementada en `src/hooks/useCombatP2P.ts`.

---

## 🌐 1. Topología y Arquitectura Host-Client

La conexión es **punto a punto (P2P)** sin servidor intermedio para la lógica del juego (100% descentralizado).

```mermaid
sequenceDiagram
    autonumber
    participant Host as Jugador 1 (Host)
    participant PeerJS as Servidor PeerJS (Signaling)
    participant Client as Jugador 2 (Client)

    Host->>PeerJS: Registrar ID de Sala (ej. "megalocker-4821")
    Client->>PeerJS: Conectar a "megalocker-4821"
    PeerJS-->>Host: Notificar conexión de Cliente
    Note over Host,Client: Conexión WebRTC directa establecida (DataChannel)

    Host->>Client: PREVIEW_TEAM (Lista de Pokémon)
    Client->>Host: PREVIEW_TEAM (Lista de Pokémon)
    Note over Host,Client: Ambos jugadores configuran Líder y Mecánicas

    Host->>Client: READY_TEAM (Showdown Packed String)
    Client->>Host: READY_TEAM (Showdown Packed String)

    Note over Host: Host inicializa LocalBattleEngine (@pkmn/sim)
    Host->>Client: BATTLE_LOG (Inicialización y Turno 1)

    loop Cada Turno de Combate
        Client->>Host: CHOICE (ej. "move 1" o "switch 2")
        Note over Host: Host ejecuta engine.sendChoices(p1Choice, p2Choice)
        Host->>Client: BATTLE_LOG (Resultados, daño, animaciones)
    end
```

---

## 📦 2. Estructura de Paquetes de Datos

Todos los mensajes se serializan como objetos JSON sobre el canal de datos WebRTC:

```typescript
interface P2PMessage {
  type: 'PREVIEW_TEAM' | 'READY_TEAM' | 'CHOICE' | 'BATTLE_LOG' | 'SURRENDER' | 'PING' | 'PONG';
  payload: any;
  timestamp: number;
}
```

### Detalle de Paquetes:
1. **`PREVIEW_TEAM`:** Envía la lista básica de especies y apodos `{ species: number, name: string, form?: number }[]` para que el rival vea la preview sin revelar estadísticas ni ataques.
2. **`READY_TEAM`:** Envía el string empaquetado de Showdown generado por `toPackedShowdownFormat()` con las mecánicas asignadas (Mega Piedras, Cristales Z, Teratipo).
3. **`CHOICE`:** String con el comando exacto de Showdown (`move 1`, `move 2 mega`, `switch 3`, `move 1 zmove`, `move 1 dynamax`).
4. **`BATTLE_LOG`:** Fragmento de texto emitido por `@pkmn/sim` (delimitado por barras verticales `|action|...`).

---

## 🛡️ 3. Manejo de Desconexiones y Tolerancia a Fallos
- **Heartbeat (Ping/Pong):** Envío periódico cada 5 segundos para verificar liveness.
- **Detección de Caída:** Si el canal se cierra abruptamente, se muestra un modal de reconexión o aviso de desconexión sin bloquear el estado local de la app.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[02 - Sistema de Combate y Showdown]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
