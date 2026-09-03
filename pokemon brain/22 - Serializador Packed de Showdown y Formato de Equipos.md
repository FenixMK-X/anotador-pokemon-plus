---
title: Serializador Packed de Showdown y Formato de Equipos
tags:
  - showdown
  - packed-format
  - serializacion
  - combate
type: technical-architecture
updated: 2026-09-03
status: active
---

# 📦 Serializador Packed de Showdown y Formato de Equipos

#showdown #packed-format #serializacion #combate

Este nodo describe la especificación del string empaquetado (*Packed Team Format*) generado por `toPackedShowdownFormat()` en `src/lib/showdown/mechanicsHelper.ts` para inicializar combates en `@pkmn/sim`.

---

## 📄 1. Estructura de un Pokémon Packed

Cada Pokémon se serializa como un string delimitado por tuberías (`|`):

```
Nickname|Species|Item|Ability|Moves|Nature|EVs|Gender|IVs|Shiny|Level|Happiness,Pokeball,HPType,TeraType
```

### Ejemplo Concreto:
```
Charizard||charizarditex|blaze|flamethrower,dragonclaw,earthquake,roost|jolly|0,252,4,0,0,252|M|31,31,31,31,31,31|S|50|,,,Dragon
```

### Mapeo de Campos:
- **`Nickname`:** Mote del Pokémon (vacío si no tiene).
- **`Species`:** Nombre en inglés de la especie Showdown.
- **`Item`:** Objeto equipado (ej. `charizarditex`, `firiumz`, `lifeorb`).
- **`Ability`:** Nombre en inglés de la habilidad.
- **`Moves`:** Lista de 4 movimientos separados por comas.
- **`Nature`:** Naturaleza (ej. `jolly`, `modest`, `adamant`).
- **`EVs`:** 6 números separados por comas (`HP,Atk,Def,SpA,SpD,Spe`).
- **`Gender`:** `M`, `F`, o vacío (sin género).
- **`IVs`:** 6 números (`HP,Atk,Def,SpA,SpD,Spe`).
- **`Shiny`:** `S` para shiny, vacío si no lo es.
- **`Level`:** Nivel numérico (1 a 100).
- **`TeraType`:** Cuarto sub-campo tras la coma final (ej. `Dragon`, `Fire`, `Fairy`).

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[02 - Sistema de Combate y Showdown]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
