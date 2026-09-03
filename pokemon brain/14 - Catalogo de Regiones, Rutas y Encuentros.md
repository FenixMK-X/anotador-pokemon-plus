---
title: Catalogo de Regiones, Rutas y Encuentros
tags:
  - regiones
  - rutas
  - encuentros
  - gen1-9
  - pokedex
type: domain-data
updated: 2026-09-03
status: active
---

# 🗺️ Catálogo de Regiones, Rutas y Encuentros

#regiones #rutas #encuentros #gen1-9 #pokedex

Este nodo documenta la organización de las 9 regiones del mundo Pokémon en `src/data/regions/` y su interacción con el sistema de rastreo de rutas de **Megalocker Tracker**.

---

## 🌍 1. Índice de Regiones Soportadas

| Región | Generación Principal | Archivo de Datos | Total Rutas / Zonas |
| :--- | :--- | :--- | :--- |
| **Kanto** | Gen 1 / Gen 3 (FRLG) / Gen 7 (LGPE) | `src/data/regions/kanto.ts` | ~45 zonas |
| **Johto** | Gen 2 / Gen 4 (HGSS) | `src/data/regions/johto.ts` | ~48 zonas |
| **Hoenn** | Gen 3 (RSE) / Gen 6 (ORAS) | `src/data/regions/hoenn.ts` | ~55 zonas |
| **Sinnoh** | Gen 4 (DPPt) / Gen 8 (BDSP) | `src/data/regions/sinnoh.ts` | ~60 zonas |
| **Teselia (Unova)** | Gen 5 (BW / B2W2) | `src/data/regions/unova.ts` | ~62 zonas |
| **Kalos** | Gen 6 (XY) | `src/data/regions/kalos.ts` | ~42 zonas |
| **Alola** | Gen 7 (SM / USUM) | `src/data/regions/alola.ts` | ~50 zonas |
| **Galar** | Gen 8 (SwSh) + Área Silvestre | `src/data/regions/galar.ts` | ~58 zonas |
| **Paldea** | Gen 9 (SV) + Provincias | `src/data/regions/paldea.ts` | ~50 zonas |

---

## 📍 2. Estructura de Datos de una Ruta

Cada archivo regional define un arreglo de zonas con identificadores únicos:

```typescript
export interface RouteData {
  id: string;          // Identificador canónico (ej. 'kanto-route-1')
  name: string;        // Nombre en español (ej. 'Ruta 1')
  region: string;      // ID de región ('kanto')
  order: number;       // Orden cronológico sugerido en la historia
  encounters?: {       // Lista de Pokémon salvajes posibles
    species: number;
    minLevel?: number;
    maxLevel?: number;
    rate?: number;     // Probabilidad de aparición
  }[];
  isStatic?: boolean;  // Encuentros fijos (ej. Snorlax, iniciales, fósiles)
  isWater?: boolean;   // Zonas de surf/pesca
}
```

---

## 🚦 3. Estados de Captura por Ruta en IndexedDB

Cada entrada de ruta en la tabla `routes` almacena:
- `status`: `'available'` (sin visitar) | `'captured'` (capturado con éxito) | `'fainted'` (el encuentro murió antes de atrapar) | `'missed'` (huyó o sin pokéballs) | `'locked'` (bloqueado por historia).
- `pokemon`: Objeto con apodo, especie, nivel y fecha de captura.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[05 - Arquitectura y Persistencia]]
- [[11 - Modos de Juego y Reglas del Megalocker]]
