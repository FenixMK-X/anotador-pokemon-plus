---
title: Diseno UI, Animaciones y Sistema de Temas
tags:
  - ui-theme
  - persona5
  - css
  - animaciones
  - hud
  - responsive
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎭 Diseño UI, Animaciones y Sistema de Temas

#ui-theme #persona5 #css #animaciones #hud #responsive

Este nodo describe los principios estéticos, hojas de estilo CSS y componentes modulares del sistema visual de **Megalocker Tracker**.

> [!WARNING]
> **Secciones 1, 2 y 3 obsoletas (históricas):** la estética Persona 5, el menú radial y `UniversalLifeBar.tsx` pertenecían a los temas de combate, que se **purgaron en v50.6** (rama `beta-cm-combat`). Hoy el combate usa solo la interfaz estándar de Showdown (`ClassicArenaView.tsx` + `ShowdownLifeBar.tsx`), y el plan vigente lleva los combates a un servidor Showdown propio: ver [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]]. La sección 4 (diseño responsivo) sigue vigente.

---

## 🎨 1. Estética Persona 5 (Phantom Thieves Theme)

El tema insignia del sistema de combate está inspirado en la interfaz gráfica de usuario de *Persona 5*:

- **Ángulos y Geometría Agresiva:**
  - Inclinación en cajas de diálogo y botones: `transform: skewX(-12deg)`.
  - Des-inclinación de texto para legibilidad: `transform: skewX(12deg)`.
- **Paleta Cromática P5:**
  - 🔴 **Rojo Carmesí P5:** `#e60012` / `#dc2626`
  - ⚫ **Negro Profundo:** `#0d0d0d` / `#171717`
  - 🟡 **Amarillo Ámbar:** `#facc15` / `#fbbf24`
  - ⚪ **Blanco Puro:** `#ffffff`
- **Tipografía:**
  - Títulos y botones: *Exo 2* (pesos 700, 800, 900 Black).
  - Datos numéricos y texto corrido: *Inter* (pesos 500, 600).

---

## 🔘 2. Menú Radial Dinámico (`P5RadialMenu.tsx`)

El menú radial organiza las acciones de combate en 3 submenús accesibles mediante navegación o gamepad/teclado:

1. **`ataque`:** Despliega 4 botones sesgados con los movimientos del Pokémon activo, mostrando PP, tipo, badge de mecánica (Mega, Z, Tera, D-Max) y aviso de compatibilidad.
2. **`pokemon`:** Despliega en abanico (*fanned expansion*) los Pokémon de la banca con sus barras de vida y estado (activo, vivo, debilitado).
3. **`mecanicas`:** Selector modal para armar la mecánica disponible para el turno (Mega Evolución, Poder Z, Teracristalización, Dynamax).

---

## 📊 3. Sistema Modular de HUDs (`UniversalLifeBar.tsx`)

`UniversalLifeBar.tsx` unifica la visualización de la barra de vida en cualquier tema (P5, Clásico Showdown, Sun/Moon, etc.):

- **Badges de Estado:** Muestra distintivos animados para `★ MEGA`, `✦ TERA [Tipo]`, `♦ G-MAX` y `⚡ Z-MOVE`.
- **Estados Alterados:** Colores distintivos para Veneno (morado), Parálisis (amarillo), Quemadura (rojo), Sueño (azul) y Congelamiento (cian).
- **Interpolación Fluida:** Transición CSS en el ancho de la barra de vida para reflejar el daño en tiempo real.

---

## 📱 4. Diseño Responsivo y Soporte Móvil
- En pantallas pequeñas (`< 768px`), la vista se divide en pestañas (`actions` y `log`).
- **Sincronización Automática:** Cuando ocurre un evento crítico como `forceSwitch` (debilitado), el sistema conmuta automáticamente a la pestaña `actions` para evitar que el usuario quede desorientado. (Ver [[04 - Bitacora de Errores y Aprendizajes#Error 3]]).

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[07 - Audio y Sintetizadores Web Audio]]
- [[04 - Bitacora de Errores y Aprendizajes]]
