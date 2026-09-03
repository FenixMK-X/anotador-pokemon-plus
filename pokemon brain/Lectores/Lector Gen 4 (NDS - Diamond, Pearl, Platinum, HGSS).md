---
title: Lector Gen 4 (NDS - Diamond, Pearl, Platinum, HGSS)
tags:
  - save-parser
  - gen4
  - nds
  - lcrng-encryption
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎮 Lector Gen 4 (NDS: Diamante, Perla, Platino, HeartGold, SoulSilver)

#save-parser #gen4 #nds #lcrng-encryption

- **Archivo Fuente:** `src/lib/saveParser/parsers/gen4.ts`
- **Formatos:** Archivos `.sav` y `.dsv` de 512KB.

---

## 🔬 1. Estructura de Memoria NDS (Bloques General y Almacenamiento)

Gen 4 divide el archivo en **Small General Block** y **Big Storage Block**:
- **Diamante / Perla:** Bloque 0 en `0x00000`, Bloque 1 en `0x40000`.
- **Platino:** Bloque 0 en `0x00000`, Bloque 1 en `0x40000` (con desplazamientos internos).
- **HGSS:** Bloque 0 en `0x00000`, Bloque 1 en `0x40000` (Offsets específicos para el Party).

El parser calcula el Checksum CRC16 y valida el contador de guardado para seleccionar el bloque activo.

---

## 🔐 2. Algoritmo de Desencriptación PRNG (LCRNG)

Cada estructura de Pokémon de Gen 4 (`PK4`, 136 bytes base / 236 bytes en equipo) está cifrada con un generador de congruencia lineal:

$$\text{Seed}_{n+1} = (\text{Seed}_n \times 0\text{x}41C64E6D + 0\text{x}6073) \pmod{2^{32}}$$

1. **Clave de Desencriptación:** Se inicializa la semilla con el `Checksum` (offset `0x06`).
2. **Desplazamiento de Bloques:** Los 4 sub-bloques (A, B, C, D de 32 bytes) se reordenan según:
   $$\text{Order} = \left(\frac{\text{PV} \ \& \ 0\text{x}3E000}{0\text{x}2000}\right) \pmod{24}$$
3. **Mapeo de Caracteres NDS (`gen4_charset.ts`):** Decodificación de caracteres de 2 bytes (16 bits) específicos de Nintendo DS.

---

## 🔗 Vínculos Relacionados
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[01 - Reglas de Oro y Directivas]]
