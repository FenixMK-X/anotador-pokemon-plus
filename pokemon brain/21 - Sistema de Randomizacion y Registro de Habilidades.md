---
title: Sistema de Randomizacion y Registro de Habilidades
tags:
  - randomizacion
  - habilidades
  - log-injection
  - rom-hacks
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎲 Sistema de Randomización y Registro de Habilidades

#randomizacion #habilidades #log-injection #rom-hacks

Este nodo documenta la integración de logs de randomización y compatibilidad con ROM Hacks (Universal Pokémon Randomizer) en **Megalocker Tracker**.

---

## 🔍 1. El Desafío de las Habilidades en Gen 3 Randomizadas

En los cartuchos originales de Game Boy Advance (Gen 3), las habilidades de los Pokémon no se guardan como un ID de habilidad explícito en la estructura de 100 bytes del Pokémon. En su lugar:
- El byte de `Miscellaneous` guarda únicamente el **Bit de Habilidad** (`0` para Habilidad 1, `1` para Habilidad 2).
- El juego consulta una tabla estática en la ROM `gBaseStats[species].ability1 / ability2` para saber qué habilidad tiene el Pokémon.

### Solución en Megalocker Tracker:
1. **Lector Base Inmutable:** Extrae el bit `abilityBit = (miscData >> 31) & 1`.
2. **Inyección de Log de Randomización:** Cuando el usuario carga un log de randomización (`.log` o `.txt` del UPRandomizer), el sistema intercepta las habilidades mapeadas por especie y las sustituye en la capa de vista (`TeamPage.tsx` / `Anotador`) **sin tocar el lector base**.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[Lectores/Lector Gen 3 (GBA - Ruby, Sapphire, Emerald, FRLG)]]
