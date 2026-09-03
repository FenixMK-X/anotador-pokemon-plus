---
title: Lector Gen 5 (NDS - Black, White, B2W2)
tags:
  - save-parser
  - gen5
  - nds
  - utf16le
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎮 Lector Gen 5 (NDS: Negro, Blanco, Negro 2, Blanco 2)

#save-parser #gen5 #nds #utf16le

- **Archivo Fuente:** `src/lib/saveParser/parsers/gen5.ts`
- **Formatos:** Archivos `.sav` y `.dsv` de 512KB.

---

## 🔬 1. Estructura y Novedades de Gen 5

- **Estructura `PK5`:** 136 bytes encriptados (220 bytes en party).
- **Texto:** Gen 5 migró formalmente a codificación **UTF-16LE** para nombres de entrenadores y motes de Pokémon (con terminador `0xFFFF`).
- **Habilidades Ocultas (Hidden Abilities):** Introducidas en Gen 5, marcadas en el byte de Habilidad con el flag `0x01` en el bit de habilidad oculta.
- **Offsets de Partida:**
  - Negro / Blanco: Party en `0x18A00` / `0x21E00`.
  - Negro 2 / Blanco 2: Party en `0x1CE00` / `0x26E00`.

---

## 🔗 Vínculos Relacionados
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
