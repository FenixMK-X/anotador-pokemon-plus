---
title: Centro de Mando de Lectores de Guardado (Save Parsers Hub)
tags:
  - save-parser
  - lectores-hub
  - ingenieria-inversa
  - decodificacion
  - inmutabilidad
type: index
updated: 2026-09-03
status: active
---

# 💾 Centro de Mando de Lectores de Guardado (Save Parsers Hub)

#save-parser #lectores-hub #ingenieria-inversa #decodificacion #inmutabilidad

Este nodo es el punto neurálgico que documenta la ingeniería inversa, offsets de memoria, desencriptación binaria y algoritmos de extracción de datos para las 7 generaciones de lectores de partidas de Pokémon (`src/lib/saveParser/parsers/`).

> 🔒 **Regla de Oro N° 1:** Todos los lectores son **absolutamente intocables**. La única modificación histórica permitida fue la extracción del byte `form` el 21 de agosto de 2026. (Ver [[01 - Reglas de Oro y Directivas#Regla 1]]).

---

## 🏛️ Mapa de Lectores por Generación

```mermaid
graph TD
    Hub["21 - Save Parsers Hub"]
    
    G3["Gen 3 (GBA: RSE / FRLG)"]
    G4["Gen 4 (NDS: DPPt / HGSS)"]
    G5["Gen 5 (NDS: BW / B2W2)"]
    G6["Gen 6 (3DS: XY / ORAS)"]
    G7["Gen 7 (3DS: SM / USUM)"]
    G8["Gen 8 (Switch: SwSh)"]
    G8a["Gen 8a (Switch: BDSP / Legends)"]

    Hub --> G3 & G4 & G5 & G6 & G7 & G8 & G8a
    
    G3 --> PM["ParsedMon Unificado"]
    G4 --> PM
    G5 --> PM
    G6 --> PM
    G7 --> PM
    G8 --> PM
    G8a --> PM
```

---

## 📚 Índice de Lectores Individuales

| Generación | Plataforma | Archivo Fuente | Nodo de Documentación |
| :--- | :--- | :--- | :--- |
| **Gen 3** | GBA (`.sav`) | `src/lib/saveParser/parsers/gen3.ts` | [[Lectores/Lector Gen 3 (GBA - Ruby, Sapphire, Emerald, FRLG)]] |
| **Gen 4** | NDS (`.sav`/`.dsv`) | `src/lib/saveParser/parsers/gen4.ts` | [[Lectores/Lector Gen 4 (NDS - Diamond, Pearl, Platinum, HGSS)]] |
| **Gen 5** | NDS (`.sav`/`.dsv`) | `src/lib/saveParser/parsers/gen5.ts` | [[Lectores/Lector Gen 5 (NDS - Black, White, B2W2)]] |
| **Gen 6** | 3DS (`.main`) | `src/lib/saveParser/parsers/gen6.ts` | [[Lectores/Lector Gen 6 (3DS - XY, ORAS)]] |
| **Gen 7** | 3DS (`.main`) | `src/lib/saveParser/parsers/gen7.ts` | [[Lectores/Lector Gen 7 (3DS - Sun, Moon, USUM)]] |
| **Gen 8** | Switch (`.main`) | `src/lib/saveParser/parsers/gen8.ts` | [[Lectores/Lector Gen 8 (Switch - Sword, Shield)]] |
| **Gen 8a** | Switch (`.main`) | `src/lib/saveParser/parsers/gen8a.ts` | [[Lectores/Lector Gen 8a (Switch - BDSP, Legends Arceus)]] |

---

## 🧬 Modelo Unificado `ParsedMon`
Todos los lectores normalizan la estructura binaria nativa a la interfaz `ParsedMon`:
- **Identidad:** `species`, `nickname`, `form`, `shiny`, `gender`.
- **Estadísticas:** `level`, `currentHp`, `maxHp`, `ivs` (0-31), `evs` (0-252).
- **Combate:** `moves` (IDs numéricos de ataques), `ability`, `nature`, `heldItemId`.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[08 - Sistema de Formas y Variantes Regionales]]
