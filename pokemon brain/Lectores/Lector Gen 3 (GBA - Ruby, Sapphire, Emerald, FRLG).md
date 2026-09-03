---
title: Lector Gen 3 (GBA - Ruby, Sapphire, Emerald, FRLG)
tags:
  - save-parser
  - gen3
  - gba
  - xor-encryption
  - personality-value
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎮 Lector Gen 3 (GBA: Rubí, Zafiro, Esmeralda, Rojo Fuego, Verde Hoja)

#save-parser #gen3 #gba #xor-encryption #personality-value

- **Archivo Fuente:** `src/lib/saveParser/parsers/gen3.ts`
- **Formatos:** Archivos `.sav` de 128KB (Flash de Game Boy Advance).

---

## 🔬 1. Estructura de Memoria de GBA

El guardado de 3ª generación divide la memoria en **dos slots de 14 bloques** (cada bloque mide $4096$ bytes = 4KB):
- **Slot A:** Bloques 0 a 13 ($0\text{x}00000 - 0\text{x}0DFFF$).
- **Slot B:** Bloques 14 a 27 ($0\text{x}0E000 - 0\text{x}1BFFF$).

El parser recorre todos los bloques y selecciona el slot con el **número de guardado (*Save Index*) más alto** en el footer de cada bloque (offset `0x0FFC`).

---

## 🔐 2. Desencriptación de la Estructura PKM (100 Bytes)

Cada Pokémon en el equipo o caja mide 100 bytes (80 bytes de datos encriptados + 20 bytes de estadísticas no encriptadas en party).

```mermaid
graph TD
    PKM[100 Bytes Raw] --> Header[PV: Personality Value (4B) + OTID (4B)]
    Header --> Key["Clave XOR = PV ^ OTID"]
    PKM --> SubBlocks[4 Sub-bloques de 12 Bytes: G, A, E, M]
    Key --> XOR["Desencriptación XOR con Key"]
    XOR --> Unshuffled["Reordenar Sub-bloques según PV % 24"]
```

### Los 4 Sub-bloques (12 bytes cada uno):
1. **G (Growth):** Especie (`uint16`), Objeto equipado (`uint16`), Experiencia (`uint32`), Amistad (`uint8`).
2. **A (Attacks):** 4 Movimientos (`uint16` $\times 4$) y sus PPs (`uint8` $\times 4$).
3. **E (EVs & Condición):** Puntos de Esfuerzo (PS, Atk, Def, Spe, SpA, SpD) y estadísticas de Concurso.
4. **M (Miscellaneous):** Pokerús, Localización, IVs (empaquetados bit a bit en 32 bits), Habilidad (bit 31) y Ribbon.

---

## 🔤 3. Tabla de Caracteres Propietaria de GBA (`charmaps.ts`)
GBA no usa ASCII ni UTF-8: utiliza una tabla de caracteres propia (ej. `0xBB` = 'A', `0x00` = espacio, `0xFF` = terminador de string). El parser mapea cada byte al carácter correspondiente en español.

---

## 🔗 Vínculos Relacionados
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[01 - Reglas de Oro y Directivas]]
