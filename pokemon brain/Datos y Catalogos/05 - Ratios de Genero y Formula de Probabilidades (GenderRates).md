---
title: Ratios de Genero y Formula de Probabilidades (GenderRates)
tags:
  - data-db
  - gender
  - probabilidades
type: data-doc
updated: 2026-09-03
status: active
---

# ⚥ Ratios de Género y Fórmula de Probabilidades (GenderRates)

#data-db #gender #probabilidades

- **Archivo Fuente:** `src/lib/saveParser/genderRates.ts`

## 📊 Algoritmo de Determinación de Género
En Gen 3 a 5, el género se calcula a partir del byte más bajo del *Personality Value* (`PV & 0xFF`):
- `0`: 100% Macho (ej. Tauros, Nidoran♂).
- `254`: 100% Hembra (ej. Chansey, Nidoran♀).
- `255`: Sin género (ej. Magnemite, Mewtwo).
- `31`: 87.5% Macho / 12.5% Hembra (Iniciales, Eevee).
- `127`: 50% Macho / 50% Hembra.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Lectores/Lector Gen 3 (GBA - Ruby, Sapphire, Emerald, FRLG)]]
