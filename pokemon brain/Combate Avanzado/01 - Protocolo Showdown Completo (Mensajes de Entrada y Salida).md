---
title: Protocolo Showdown Completo (Mensajes de Entrada y Salida)
tags:
  - combate
  - showdown-protocol
  - stream
  - parser
type: technical-reference
updated: 2026-09-03
status: active
---

# 📜 Protocolo Showdown Completo (Mensajes de Entrada y Salida)

#combate #showdown-protocol #stream #parser

Este nodo documenta la gramática de eventos y comandos del simulador `@pkmn/sim`.

## 📥 1. Mensajes de Entrada (Choices del Jugador)
- `move 1` / `move 2 mega` / `move 1 zmove` / `move 1 dynamax` / `move 1 terastallize`
- `switch 2` / `switch 3`
- `team 1` (Respuesta a Team Preview)

## 📤 2. Eventos de Salida Clave
- `|request|{...}`: Objeto JSON con el estado activo, movimientos disponibles y flag `forceSwitch`.
- `|detailschange|p1a: Charizard|Charizard-Mega-X, L50`: Megaevolución / cambio de forma.
- `|-damage|p1a: ...|120/200`: Actualización de PS.
- `|faint|p1a: ...`: Debilitamiento.
- `|win|PlayerName`: Fin de combate.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[02 - Sistema de Combate y Showdown]]
- [[04 - Bitacora de Errores y Aprendizajes#Error 5]]
