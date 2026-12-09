---
title: Sistema de Importacion y Exportacion de Equipos (Showdown Text vs SAV)
tags:
  - exportacion
  - importacion
  - pokepaste
  - showdown-text
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🔄 Sistema de Importación y Exportación de Equipos

#exportacion #importacion #pokepaste #showdown-text

Este nodo documenta los flujos de entrada y salida de datos de equipos en formato texto Poképaste estándar y binario `.sav`.

---

## 📝 1. Formato Poképaste Estándar (Showdown Text)

```text
Charizard @ Charizardite X
Ability: Tough Claws
Level: 50
Shiny: Yes
Tera Type: Dragon
EVs: 252 Atk / 4 SpD / 252 Spe
Jolly Nature
- Flamethrower
- Dragon Claw
- Earthquake
- Roost
```

El parser de texto (`src/lib/showdown/`) utiliza expresiones regulares para extraer especies, objetos, estadísticas y ataques en inglés o español.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]]
- [[03 - Lectores de Partidas (Save Parsers)]]
