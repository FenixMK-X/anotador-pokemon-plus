---
title: Lector Gen 7 (3DS - Sun, Moon, USUM)
tags:
  - save-parser
  - gen7
  - 3ds
  - pk7
  - alola-forms
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎮 Lector Gen 7 (3DS: Sol, Luna, Ultra Sol, Ultra Luna)

#save-parser #gen7 #3ds #pk7 #alola-forms

- **Archivo Fuente:** `src/lib/saveParser/parsers/gen7.ts`
- **Formatos:** Archivos `.main` de 3DS (~440KB a 480KB).

---

## 🔬 1. Estructura `PK7` y Formas Regionales de Alola

- Mantiene el formato base de 260 bytes de Gen 6.
- **Formas de Alola:** Se leen mediante el byte de forma en el offset `0x1D` (ej. Raichu de Alola, Marowak de Alola, Vulpix de Alola).
- **Movimientos Z:** Equipamiento de Cristales Z en el offset del objeto equipado `heldItemId` (`0x0A`).

---

## 🔗 Vínculos Relacionados
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[08 - Sistema de Formas y Variantes Regionales]]
