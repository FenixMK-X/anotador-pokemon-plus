---
title: Centro de Mando de Mecanicas Especiales (Mechanics Hub)
tags:
  - mechanics-hub
  - combate
  - mega
  - z-move
  - teracristalizacion
  - dynamax
type: index
updated: 2026-09-03
status: active
---

# ⚡ Centro de Mando de Mecánicas Especiales (Mechanics Hub)

#mechanics-hub #combate #mega #z-move #teracristalizacion #dynamax

Este nodo es el centro de control que organiza, describe e interconecta todas las mecánicas especiales de combate integradas en Pokémon Showdown y en la Team Preview de **Megalocker Tracker** (`src/lib/showdown/mechanicsHelper.ts`).

---

## 🏛️ Mapa de Mecánicas Especiales

```mermaid
graph TD
    Hub["⚡ 00 - Mechanics Hub"]

    Mega["01 - Mega Evolución (Gen 6/7)"]
    Z["02 - Movimientos Z (Gen 7)"]
    Tera["03 - Teracristalización (Gen 9)"]
    DMax["04 - Dinamax y Gigamax (Gen 8)"]
    Primal["05 - Regresión Primigenia"]
    Ultra["06 - Ultra Explosión y Formas"]

    Hub --> Mega & Z & Tera & DMax & Primal & Ultra
```

---

## 📚 Índice de Nodos de Mecánicas Individuales

| Mecánica | Generación de Origen | Comando Showdown | Nodo de Documentación |
| :--- | :--- | :--- | :--- |
| **★ Mega Evolución** | Gen 6 (XY / ORAS) | `move X mega` | [[Mecanicas/01 - Mecanica Mega Evolucion (Mega Stones y Formas)]] |
| **⚡ Movimientos Z** | Gen 7 (SM / USUM) | `move X zmove` | [[Mecanicas/02 - Mecanica Movimientos Z (Cristales y Reglas Elementales)]] |
| **✦ Teracristalización** | Gen 9 (SV) | `move X terastallize` | [[Mecanicas/03 - Mecanica Teracristalizacion (Teratipos y STAB Boost)]] |
| **♦ Dinamax / Gigamax** | Gen 8 (SwSh) | `move X dynamax` | [[Mecanicas/04 - Mecanica Dinamax y Gigamax (G-Max Signature Moves)]] |
| **🌋 Regresión Primigenia** | Gen 6 (ORAS) | Automático por Objeto | [[Mecanicas/05 - Mecanica Formas Primigenias y Regresion (Groudon, Kyogre, Rayquaza)]] |
| **🌟 Ultra Explosión** | Gen 7 (USUM) | `move X ultra` | [[Mecanicas/06 - Mecanica Ultra Explosion y Formas Especiales (Ultra Necrozma, Ash-Greninja)]] |

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[02 - Sistema de Combate y Showdown]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
- [[13 - Diseno UI, Animaciones y Sistema de Temas]]
- [[04 - Bitacora de Errores y Aprendizajes]]
