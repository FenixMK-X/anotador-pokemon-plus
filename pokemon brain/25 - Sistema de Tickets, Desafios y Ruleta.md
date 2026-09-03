---
title: Sistema de Tickets, Desafios y Ruleta
tags:
  - tickets
  - desafios
  - ruleta
  - gamificacion
type: feature-doc
updated: 2026-09-03
status: active
---

# 🎟️ Sistema de Tickets, Desafíos y Ruleta

#tickets #desafios #ruleta #gamificacion

Este nodo documenta el módulo de tickets de desafío (`TicketsPage.tsx`) que introduce eventos dinámicos y ruletas de penalización durante los Megalockes.

---

## 🎯 1. Tipos de Desafíos y Tickets

1. **Tickets de Combate:** Retos específicos para el siguiente combate (ej. "Ganar sin usar movimientos de tipo Fuego", "Comenzar con el Pokémon de menor nivel").
2. **Ruleta de Destino:** Evento aleatorio tras derrotar a un gimnasio (puede otorgar una vida extra, forzar la liberación de un Pokémon o habilitar un encuentro extra en una ruta previa).
3. **Persistencia:** Almacenado en el estado global local.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[11 - Modos de Juego y Reglas del Megalocker]]
