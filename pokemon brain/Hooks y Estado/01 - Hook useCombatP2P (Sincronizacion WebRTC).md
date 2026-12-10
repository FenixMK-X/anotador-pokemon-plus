---
title: Hook useCombatP2P (Sincronizacion WebRTC)
tags:
  - hook
  - p2p
  - webrtc
  - peerjs
type: hook-doc
updated: 2026-12-04
status: obsolete
---

# 📡 Hook useCombatP2P (Sincronización WebRTC) [ELIMINADO]

> [!WARNING]
> **ELIMINADO en v51.9** por decisión del usuario, junto con `@pkmn/sim`, PeerJS, la arena y el bot de práctica. El combate entre amigos ahora se juega en Pokémon Showdown (oficial o servidor propio). Ver [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]].

#hook #p2p #webrtc #peerjs

> [!NOTE]
> **Historial:** eliminado de `main` en **v48.4** a petición del usuario y **restaurado en v50.4** dentro de la rama aislada `beta-cm-combat`, donde sigue activo.
> **Futuro:** con el plan de servidor Showdown bajo demanda ([[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]]) el combate entre dos ya no necesitaría este hook. El usuario debe decidir si se conserva (junto al bot de práctica) o se quita.

- **Archivo:** `src/hooks/useCombatP2P.ts` (rama `beta-cm-combat`)
- **Responsabilidad:** conexión PeerJS (servidor público de señalización por defecto), funciones `hostGame` / `joinGame`, intercambio de mensajes serializados `PREVIEW_TEAM`, `READY_TEAM`, `CHOICE`, `BATTLE_LOG`, detección de liveness con Ping/Pong y eventos de conexión/desconexión.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[05 - Arquitectura y Persistencia]]
- [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]]
