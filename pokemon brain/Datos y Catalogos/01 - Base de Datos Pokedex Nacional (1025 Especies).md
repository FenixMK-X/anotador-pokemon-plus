---
title: Base de Datos Pokedex Nacional (1025 Especies)
tags:
  - data-db
  - pokedex
  - especies
  - gen1-9
type: data-doc
updated: 2026-09-03
status: active
---

# 📖 Base de Datos Pokédex Nacional (1025 Especies)

#data-db #pokedex #especies #gen1-9

- **Archivo Fuente:** `src/data/pokedex.ts`

## 📊 Estructura de Datos
Contiene los 1025 Pokémon oficiales desde Bulbasaur (#1) hasta Pecharunt (#1025):
```typescript
interface PokemonData {
  id: number;
  name: string;        // Nombre en español
  types: string[];     // ['grass', 'poison']
  baseStats: {
    hp: number;
    attack: number;
    defense: number;
    spAttack: number;
    spDefense: number;
    speed: number;
  };
  abilities: string[];
  hiddenAbility?: string;
  height: number;
  weight: number;
  genderRatio: number;
}
```

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Paginas y Vistas/03 - Vista de Pokedex Interactiva (PokedexPage)]]
