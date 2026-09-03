---
title: Lector Gen 8a (Switch - BDSP, Legends Arceus)
tags:
  - save-parser
  - gen8a
  - switch
  - bdsp
  - hisui
  - pa8
  - pb8
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎮 Lector Gen 8a (Switch: BDSP y Leyendas Pokémon Arceus)

#save-parser #gen8a #switch #bdsp #hisui #pa8 #pb8

- **Archivo Fuente:** `src/lib/saveParser/parsers/gen8a.ts`
- **Formatos:** Archivos `.main` de Switch (BDSP / PLA).

---

## 🔬 1. Estructura `PB8` (BDSP) y `PA8` (Legends Arceus)

- **Pokémon Alfa:** Flag específico de tamaño y aura en Leyendas Arceus.
- **Valores de Rendimiento (Grit Values):** Sistema de esfuerzo alternativo de PLA (niveles de esfuerzo de 0 a 10 por stat) mapeado a EVs tradicionales.
- **Formas de Hisui:** Variantes regionales exclusivas (Zoroark de Hisui, Typhlosion de Hisui, Decidueye de Hisui, Arcanine de Hisui).

---

## 🔗 Vínculos Relacionados
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[08 - Sistema de Formas y Variantes Regionales]]
