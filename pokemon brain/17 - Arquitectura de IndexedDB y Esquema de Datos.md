---
title: Arquitectura de IndexedDB y Esquema de Datos
tags:
  - indexeddb
  - persistencia
  - offline
  - schema
  - backup
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🗄️ Arquitectura de IndexedDB y Esquema de Datos

#indexeddb #persistencia #offline #schema #backup

Este nodo documenta la estructura de base de datos relacional local en IndexedDB implementada en `src/hooks/megalockerDb.ts` y las operaciones de almacenamiento seguro.

---

## 🏛️ 1. Estructura de ObjectStores (Tablas)

Base de Datos: `megalocker_tracker_db` (Versión actual: `3`)

```mermaid
erDiagram
    GLOBAL_STATE ||--o{ ROUTES : tracks
    GLOBAL_STATE ||--o{ GRAVEYARD : records
    ROUTES ||--o| POKEMON : contains

    GLOBAL_STATE {
        string id PK "main"
        int totalLives "Vidas restantes"
        string activeRegion "Región activa (ej. 'kanto')"
        string difficulty "Modo (normal, hard, custom)"
        boolean dupesClause "Flag de duplicados"
        boolean shinyClause "Flag de variocolor"
    }

    ROUTES {
        string id PK "region-routeId (ej. 'kanto-route-1')"
        string region "kanto, johto, etc."
        string routeName "Nombre de ruta"
        string status "available, captured, fainted, missed"
        int capturedPokemonSpecies "ID Dex de especie"
        string nickname "Mote asignado"
        string captureDate "Timestamp ISO"
    }

    GRAVEYARD {
        string id PK "UUID autogenerado"
        int species "ID Dex"
        string nickname "Mote del caído"
        int level "Nivel al morir"
        string causeOfDeath "Gimnasio, combate PvP, etc."
        string date "Timestamp ISO"
        string region "Región donde murió"
    }
```

---

## 🔍 2. Índices de Búsqueda Rápida

| ObjectStore | Nombre de Índice | Clave Indexada | Propósito |
| :--- | :--- | :--- | :--- |
| `routes` | `by_region` | `region` | Filtrar rutas rápidamente al cambiar de región en el mapa. |
| `routes` | `by_status` | `status` | Contar capturas exitosas y rutas disponibles. |
| `graveyard` | `by_region` | `region` | Consultar caídos por región en el Cementerio. |

---

## 💾 3. Exportación y Respaldo JSON

La app permite exportar e importar el estado completo en un archivo JSON estructurado:

```json
{
  "version": "45.6",
  "exportedAt": "2026-09-03T22:00:00.000Z",
  "globalState": { ... },
  "routes": [ ... ],
  "graveyard": [ ... ],
  "teamSave": { ... }
}
```

> **🔒 Garantía Offline:** Toda la base de datos se ejecuta 100% en el cliente sin realizar peticiones de red externas. (Ver [[01 - Reglas de Oro y Directivas#Directiva Offline]]).

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[05 - Arquitectura y Persistencia]]
- [[11 - Modos de Juego y Reglas del Megalocker]]
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]
