---
title: Base de Datos de Movimientos (Moves DB y Learnsets)
tags:
  - data-db
  - moves
  - learnsets
  - ataques
type: data-doc
updated: 2026-09-03
status: active
---

# ⚔️ Base de Datos de Movimientos (Moves DB y Learnsets)

#data-db #moves #learnsets #ataques

- **Archivos Fuente:** `src/data/moves.ts` y `src/data/learnsets.ts`

## 📊 Estructura
- **`MOVES`:** Diccionario `Record<number, MoveDetails>` indexado por ID numérico.
  - **⚠️ Lección de Oro:** `MOVES` es un Objeto, no un Array. (Ver [[04 - Bitacora de Errores y Aprendizajes#Error 1]]).
- **`LEARNSETS`:** Mapeo de movimientos aprendibles por nivel, MT/MO, tutor y huevo por especie.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[04 - Bitacora de Errores y Aprendizajes]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
