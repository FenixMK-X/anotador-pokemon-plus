---
title: Lector Gen 6 (3DS - XY, ORAS)
tags:
  - save-parser
  - gen6
  - 3ds
  - pk6
  - mega-evolution
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎮 Lector Gen 6 (3DS: X, Y, Rubí Omega, Zafiro Alfa)

#save-parser #gen6 #3ds #pk6 #mega-evolution

- **Archivo Fuente:** `src/lib/saveParser/parsers/gen6.ts`
- **Formatos:** Archivos `.main` de Nintendo 3DS (~440KB a 470KB).

---

## 🔬 1. Estructura `PK6` (260 Bytes)

- **Estructura expandida:** 260 bytes por Pokémon.
- **Sub-bloques de 56 bytes:** 4 bloques ($A, B, C, D$).
- **Byte de Forma:**
  - Offset `0x1D`: `formId = (data[0x1D] >> 3) & 0x1F`.
  - Permite identificar formas como Mega Charizard X/Y o formas de Vivillon directamente desde el guardado.
- **Superentrenamiento y EVs:** Valores de EVs de hasta 252 por estadística.

---

## 🔗 Vínculos Relacionados
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
