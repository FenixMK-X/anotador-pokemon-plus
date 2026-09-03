---
title: Pipeline de Sprites Animados y Renderizado
tags:
  - sprites
  - render
  - showdown
  - animaciones
  - assets
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🖼️ Pipeline de Sprites Animados y Renderizado

#sprites #render #showdown #animaciones #assets

Este nodo documenta el pipeline de resolución de sprites de Pokémon Showdown, normalización de variantes y manejo de fallbacks en la arena de combate.

---

## 🌐 1. Jerarquía de Servidores de Sprites

Los sprites se obtienen dinámicamente mediante URLs construidas según el contexto de la batalla:

```mermaid
graph TD
    SpeciesName[Especie / Variante Normalizada] --> CheckFacing{¿Posición?}
    
    CheckFacing -->|Frente / Rival| FrontAni["/sprites/ani/{species}.gif (Animado Front)"]
    CheckFacing -->|Espalda / Jugador| BackAni["/sprites/ani-back/{species}.gif (Animado Back)"]

    FrontAni -->|Error 404| Gen5Front["/sprites/gen5/{species}.png (Estático Gen 5)"]
    BackAni -->|Error 404| Gen5Back["/sprites/gen5-back/{species}.png (Estático Back)"]

    Gen5Front -->|Error 404| DexIcon["/sprites/dex/{id}.png (Icono Pokédex)"]
    Gen5Back -->|Error 404| DexIcon
```

---

## 🧩 2. Normalización de Nombres Especiales (`normalizeShowdownSpriteSpecies`)

Para que las variantes carguen sus sprites correctos en Showdown, los nombres deben formatearse con sufijos exactos:

| Estado / Forma | Entrada en Log Showdown | String Normalizado para Sprite |
| :--- | :--- | :--- |
| **Mega Estándar** | `Lucario-Mega` | `lucario-mega` |
| **Mega X** | `Charizard-Mega-X, L50` | `charizard-megax` |
| **Mega Y** | `Mewtwo-Mega-Y` | `mewtwo-megay` |
| **Forma Gigamax** | `Gengar-Gmax` | `gengar-gmax` |
| **Forma Alola** | `Raichu-Alola` | `raichu-alola` |
| **Forma Galar** | `Weezing-Galar` | `weezing-galar` |
| **Forma Hisui** | `Zoroark-Hisui` | `zoroark-hisui` |
| **Forma Paldea** | `Wooper-Paldea` | `wooper-paldea` |

---

## 🛡️ 3. Reglas de Renderizado en CSS
- **Sprites de Espalda (Player 1):** Tienen un escalado mayor (`scale-125` a `scale-150`) para dar sensación de perspectiva en profundidad.
- **Sombra Dinámica:** Se aplica un `filter: drop-shadow(0 10px 8px rgba(0,0,0,0.6))` bajo cada sprite para anclar visualmente al Pokémon a la plataforma de combate.
- **Animación de Entrada:** Keyframe CSS `fadeInScale` al entrar o relevar un Pokémon al campo.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[02 - Sistema de Combate y Showdown]]
- [[08 - Sistema de Formas y Variantes Regionales]]
- [[13 - Diseno UI, Animaciones y Sistema de Temas]]
- [[04 - Bitacora de Errores y Aprendizajes#Error 5]]
