---
title: Centro de Mando de Regiones y Rutas (Regions Hub)
tags:
  - region-hub
  - regiones
  - rutas
  - kanto-paldea
type: index
updated: 2026-09-03
status: active
---

# 🗺️ Centro de Mando de Regiones y Rutas (Regions Hub)

#region-hub #regiones #rutas #kanto-paldea

Este nodo es el punto central que conecta y organiza las 9 regiones del mundo Pokémon implementadas en `src/data/regions/` para el sistema de rastreo de rutas y encuentros de **Megalocker Tracker**.

---

## 🏛️ Mapa de las 9 Regiones Pokémon

```mermaid
graph TD
    Hub["🗺️ 00 - Regions Hub"]

    Kanto["01 - Región Kanto (Gen 1/3/7)"]
    Johto["02 - Región Johto (Gen 2/4)"]
    Hoenn["03 - Región Hoenn (Gen 3/6)"]
    Sinnoh["04 - Región Sinnoh (Gen 4/8)"]
    Teselia["05 - Región Teselia / Unova (Gen 5)"]
    Kalos["06 - Región Kalos (Gen 6)"]
    Alola["07 - Región Alola (Gen 7)"]
    Galar["08 - Región Galar (Gen 8)"]
    Paldea["09 - Región Paldea (Gen 9)"]

    Hub --> Kanto & Johto & Hoenn & Sinnoh & Teselia & Kalos & Alola & Galar & Paldea
```

---

## 📚 Índice de Nodos Regionales

| Generación | Región | Archivo de Datos | Nodo de Documentación |
| :--- | :--- | :--- | :--- |
| **Gen 1 / 3 / 7** | Kanto | `src/data/regions/kanto.ts` | [[Regiones/01 - Region Kanto (Gen 1, 3, 7)]] |
| **Gen 2 / 4** | Johto | `src/data/regions/johto.ts` | [[Regiones/02 - Region Johto (Gen 2, 4)]] |
| **Gen 3 / 6** | Hoenn | `src/data/regions/hoenn.ts` | [[Regiones/03 - Region Hoenn (Gen 3, 6)]] |
| **Gen 4 / 8** | Sinnoh | `src/data/regions/sinnoh.ts` | [[Regiones/04 - Region Sinnoh (Gen 4, 8)]] |
| **Gen 5** | Teselia (Unova) | `src/data/regions/unova.ts` | [[Regiones/05 - Region Teselia - Unova (Gen 5)]] |
| **Gen 6** | Kalos | `src/data/regions/kalos.ts` | [[Regiones/06 - Region Kalos (Gen 6)]] |
| **Gen 7** | Alola | `src/data/regions/alola.ts` | [[Regiones/07 - Region Alola (Gen 7)]] |
| **Gen 8** | Galar | `src/data/regions/galar.ts` | [[Regiones/08 - Region Galar (Gen 8)]] |
| **Gen 9** | Paldea | `src/data/regions/paldea.ts` | [[Regiones/09 - Region Paldea (Gen 9)]] |

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]
- [[17 - Arquitectura de IndexedDB y Esquema de Datos]]
- [[11 - Modos de Juego y Reglas del Megalocker]]
