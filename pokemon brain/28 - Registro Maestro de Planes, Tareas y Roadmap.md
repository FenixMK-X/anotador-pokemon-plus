---
title: Registro Maestro de Planes, Tareas y Roadmap
tags:
  - megalocker
  - plans
  - roadmap
  - tasks
  - tracking
  - governance
type: tracker
updated: 2026-09-04
status: active
---

# 📋 Registro Maestro de Planes, Tareas y Roadmap

#megalocker #plans #roadmap #tasks #tracking #governance

Este nodo es el **Centro de Control Operativo y Registro de Planes** de **Megalocker Tracker**.
Mantiene el inventario vivo y actualizado de todos los planes concluidos, las tareas en progreso y el backlog pendiente del proyecto.

---

## 🧭 Protocolo de Consulta Obligatoria de Obsidian

> [!IMPORTANT]
> **REGLA DE CONSULTA OBLIGATORIA PARA LA IA / AGENTE:**
> 1. **Antes de planificar o ejecutar cualquier cambio**, el agente **DEBE consultar siempre la bóveda** (`pokemon brain/`), revisando especialmente este nodo (`28 - Registro Maestro de Planes, Tareas y Roadmap`), las [[01 - Reglas de Oro y Directivas]] y la [[04 - Bitacora de Errores y Aprendizajes]].
> 2. **Al finalizar cualquier tarea o entrega**, el agente debe:
>    - Mover las tareas completadas a la sección de **Planes Terminados**.
>    - Agregar nuevas tareas o requerimientos solicitados por el usuario a **Planes Pendientes**.
>    - Registrar cualquier lección o error en [[04 - Bitacora de Errores y Aprendizajes]].
>    - Incrementar la versión en `src/lib/version.ts` y sincronizar el registro.

---

## 🎯 Planes y Tareas Pendientes (Backlog & Roadmap)

### 🖥️ Módulo de Equipo y Guardados (`/team`)
- [ ] Implementar soporte para exportar individualmente el set de un Pokémon a formato Showdown desde su tarjeta.
- [ ] Añadir filtro o selector de generación en la visualización de sprites si la partida contiene formas retrocompatibles.
- [ ] Explorar vista comparativa de estadísticas entre dos Pokémon del equipo activo.

### ⚔️ Combate y Simulación Showdown (`/combat`)
- [ ] Conexión bidireccional entre la Calculadora de Daño y el estado en vivo de la batalla (cargar automáticamente los Pokémon activos en el combate).
- [ ] Expandir los temas visuales de arena con más efectos climáticos interactivos (nieve, tormenta de arena con partículas).
- [ ] Optimizar la sincronización de mensajes de protocolo en combates P2P con alta latencia.

### 🛠️ Herramientas Tácticas (`Herramientas/`)
- [ ] Integrar filtro por tipo en la Calculadora de Daño para seleccionar movimientos más rápidamente.
- [ ] Agregar sugerencias automáticas de coberturas ofensivas faltantes en la Matriz de Sinergia.

### 📱 PWA, Rendimiento y Persistencia
- [ ] Optimizar el code-splitting en `vite.config.ts` para reducir el tamaño del bundle principal.
- [ ] Implementar exportación / importación rápida de todos los datos de IndexedDB en un único archivo `.megalocker.json`.

---

## ✅ Planes y Tareas Terminadas (Changelog de Hitos)

### 📦 Versión 47.x (Septiembre 2026)

- [x] **v47.7 - Ajuste de Cuadrícula Táctica en Equipo:**
  - Eliminación del botón "Cambiar" a petición del usuario.
  - Distribución simétrica en 3 columnas de los botones de acción: `Sinergia`, `Calc Daño` y `Showdown`.
  - Componente: `src/pages/TeamPage.tsx` | Ver [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]].

- [x] **v47.6 - Reorganización del Panel Táctico de Equipo:**
  - Rediseño a 2 niveles del header para evitar recortes o scrolls horizontales en cualquier resolución.
  - Eliminación del botón de calcular daño en la tarjeta del Pokémon para una vista más limpia.
  - Centralización del botón de visualización de IVs/EVs.
  - Componente: `src/pages/TeamPage.tsx`.

- [x] **v47.5 - Corrección de Importación de Hooks:**
  - Se solucionó el error `ReferenceError: useEffect is not defined` en `DamageCalculatorModal.tsx`.
  - Registro de la causa y regla preventiva en [[04 - Bitacora de Errores y Aprendizajes#Error 13]].
  - Componente: `src/components/tools/DamageCalculatorModal.tsx`.

- [x] **v47.4 - Transparencia Total en ErrorBoundary:**
  - `ErrorBoundary.tsx` ahora muestra siempre el mensaje de error técnico exacto, el stack trace y un botón "Copiar Error".
  - Se incorporó un botón "Limpiar Equipo Guardado" para resetear `localStorage` ante datos corruptos.
  - Componente: `src/components/ErrorBoundary.tsx`.

- [x] **v47.3 - Corrección de Autoría en Commits para Vercel:**
  - Eliminación de banderas `--author` con correos artificiales que provocaban bloqueo de despliegue en Vercel (`shimonenator`).
  - Estandarización de autoría local `FenixMK-X` con mención en el mensaje según `REGLAS_DE_COMMITS.md`.
  - Registro en [[04 - Bitacora de Errores y Aprendizajes#Error 12]].

- [x] **v47.2 - Blindaje Defensivo Total del Módulo de Equipo:**
  - Prevención de excepciones por tipos heterogéneos en `mon.moves` (`number[]` vs `name`).
  - Protección de `save.formatLabel` y compatibilidad de slots numéricos con partidas heredadas.
  - Sanitización de strings en `DamageCalculatorModal.tsx`.
  - Registro en [[04 - Bitacora de Errores y Aprendizajes#Error 11]].

- [x] **v47.1 - Rediseño Visual de Plataformas Tácticas de Equipo:**
  - Interfaz de Glassmorphism estilo Cyberpunk con resplandor según el tipo elemental.
  - Visualización de Pokéballs reales y pedestales de slots vacíos.
  - Componente: `src/pages/TeamPage.tsx` | Ver [[13 - Diseno UI, Animaciones y Sistema de Temas]].

- [x] **v47.0 - Calculadora de Daño Canónica y Matriz de Tipos:**
  - Implementación del modal `DamageCalculatorModal.tsx` con motor de Showdown y catálogo de objetos/movimientos.
  - Implementación de la matriz de sinergia y coberturas de equipo `TeamWeaknessMatrixModal.tsx`.
  - Ver [[Herramientas/01 - Calculadora de Dano Canonica (Damage Calculator)]] y [[Herramientas/02 - Matriz de Coberturas y Sinergia de Equipo (Team Weakness Matrix)]].

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[04 - Bitacora de Errores y Aprendizajes]]
- [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]]
- [[Herramientas/00 - Centro de Mando de Herramientas Tacticas (Tools Hub)]]
- [[Herramientas/01 - Calculadora de Dano Canonica (Damage Calculator)]]
- [[Herramientas/02 - Matriz de Coberturas y Sinergia de Equipo (Team Weakness Matrix)]]
