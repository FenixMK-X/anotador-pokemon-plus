---
title: Lector Gen 8 (Switch - Sword, Shield)
tags:
  - save-parser
  - gen8
  - switch
  - pk8
  - galar-forms
  - gigamax
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎮 Lector Gen 8 (Nintendo Switch: Espada y Escudo)

#save-parser #gen8 #switch #pk8 #galar-forms #gigamax

- **Archivo Fuente:** `src/lib/saveParser/parsers/gen8.ts`
- **Formatos:** Archivos `.main` de Switch (~1MB a 2MB).

---

## 🔬 1. Estructura `PK8` (328 Bytes)

- **Estructura ampliada a 328 bytes** (sub-bloques de 72 bytes).
- **Factor Gigamax:** Almacenado en el byte `0x16` (bit `0x01` indica si el Pokémon tiene el factor G-Max).
- **Nivel de Dinamax:** Offset `0x16` (bits `0x0E` >> 1, rango 0 a 10).
- **Formas de Galar:** Mapeadas mediante el byte `form` combinado con el diccionario de `forms.ts`.

---

## 🔗 Vínculos Relacionados
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[08 - Sistema de Formas y Variantes Regionales]]
