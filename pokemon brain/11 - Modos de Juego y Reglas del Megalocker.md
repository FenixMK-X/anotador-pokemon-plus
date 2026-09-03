---
title: Modos de Juego y Reglas del Megalocker
tags:
  - megalocker-rules
  - locke
  - cementerio
  - vidas
  - clausulas
type: domain-guide
updated: 2026-09-03
status: active
---

# 🏆 Modos de Juego y Reglas del Megalocker

#megalocker-rules #locke #cementerio #vidas #clausulas

Este nodo documenta las reglas de juego, restricciones y cláusulas que gobiernan las partidas en **Megalocker Tracker**.

---

## 📜 1. Reglas Fundamentales del Nuzlocke

1. **Primer Pokémon de Ruta:** Solo se puede intentar capturar el primer Pokémon encontrado en cada zona, ruta, cueva o ciudad.
2. **Muerte Permanente:** Si un Pokémon cae debilitado en cualquier momento (batalla salvaje, combate contra NPC o combate PvP), se considera muerto y debe ser enviado al **Cementerio** (`GraveyardPage.tsx`).
3. **Motes Obligatorios:** Todos los Pokémon deben tener un apodo para fomentar el vínculo emocional y la trazabilidad.

---

## 🎖️ 2. Reglas Específicas del Megalocker

El modo **Megalocker** expande el Nuzlocke tradicional conectando múltiples generaciones y combates inter-regionales:

- **Fondo Global de Vidas:** El jugador dispone de un contador de vidas (`LivesDisplay.tsx`). Si el contador llega a cero, el Megalocker se considera perdido.
- **Pérdida de Vidas:**
  - Derrota en combate de gimnasio / jefe: -1 vida.
  - Derrota total en combate PvP: -1 vida (o penalización configurada).
- **Banco de Campeones:** Los Pokémon supervivientes de una región pueden transferirse a la reserva intergeneracional para futuros combates Showdown.

---

## ⚖️ 3. Cláusulas Especiales Configurables

| Cláusula | Descripción | Manejo en el Sistema |
| :--- | :--- | :--- |
| **Cláusula de Especies (Dupes Clause)** | Si el primer Pokémon de ruta ya fue capturado previamente (o su línea evolutiva), el jugador puede repetir encuentros hasta encontrar una especie nueva. | La Pokédex marca las especies ya registradas. |
| **Cláusula Variocolor (Shiny Clause)** | Todo Pokémon Shiny puede capturarse y usarse sin importar si es el primer encuentro de la ruta. | El lector de partidas extrae el flag `shiny: true` automáticamente. |
| **Límite de Nivel (Level Cap)** | Ningún Pokémon puede superar el nivel del Pokémon más fuerte del siguiente Líder de Gimnasio. | Se muestra advertencia visual en el equipo si un mon excede el tope de la región. |
| **Restricción de Objetos en Batalla** | No usar objetos curativos desde la bolsa durante el combate (solo objetos equipados). | Se respeta de forma estricta en el motor Showdown. |

---

## 💾 4. Persistencia en Base de Datos Local
- Tabla `routes`: Guarda estado por ruta (`captured`, `fainted`, `missed`, `available`).
- Tabla `graveyard`: Registra especie, causa de muerte, nivel y fecha de defunción.
- Tabla `globalState`: Almacena vidas restantes, dificultad y variante activa.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[05 - Arquitectura y Persistencia]]
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]
