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

## 🎯 Planes y Fases Pendientes (Backlog & Roadmap)

### 👥 Plan Maestro: Rediseño Táctico y Expansión del Módulo de Equipo (`/team`)

Componente principal: `src/pages/TeamPage.tsx` | Ver [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]].

- [x] **Fase 1 (Completada): Plataforma Táctica de Pedestales y Cabecera de 3 Columnas**
  - Vitrina cyberpunk con pedestales para los 6 slots y halos luminosos por tipo elemental.
  - Cabecera responsiva de 3 columnas simétricas: `Sinergia`, `Calc Daño` y `Showdown`.
  - Eliminación de botones redundantes ("Cambiar" y botón en miniatura de calcular daño en tarjeta).
  - Blindaje defensivo contra datos heterogéneos y stack trace transparente en ErrorBoundary.

- [ ] **Fase 2 (Pendiente): Selector de Modo Dual (`🎴 Vista Tarjetas 6x1/3x2` vs `⚪ Vitrina Pedestales`)**
  - **Selector interactivo en cabecera:** Toggle switch persistente en `localStorage` para alternar entre el modo Vitrina y el modo Tarjetas Tácticas.
  - **Cuadrícula Táctica Global (Grid 3x2 / 2x3):** Despliegue simultáneo de los 6 Pokémon del equipo con sus datos completos a la vista sin requerir selección uno a uno:
    - Sprite oficial PokeAPI con resplandor neón elemental.
    - Barra de PS en tiempo real (valor numérico exacto y porcentaje con degradado dinámico verde/amarillo/rojo).
    - Chips de Habilidad y Objeto equipado con iconos identificativos.
    - Lista de los 4 movimientos con badges de Tipo y Categoría (Físico / Especial / Estado).
    - Desglose de IVs y EVs mediante micro-tabla o toggle interno.
  - **Slots Vacíos Claros:** Visualización de slots libres como ranuras tácticas disponibles con botón sutil para importar o registrar.

- [ ] **Fase 3 (Pendiente): Exportación Individual de Sets Showdown (`📋 Copiar Set`)**
  - Botón individual en cada tarjeta o modal de inspección para exportar exclusivamente el bloque Showdown de ese Pokémon al portapapeles (ej. `Pikachu @ Light Ball / Ability: Static / EVs: 252 SpA...`).
  - Permite compartir o probar Pokémon individuales en simuladores externos sin tener que exportar todo el equipo.

- [ ] **Fase 4 (Pendiente): Traspaso Directo e Inyección a la Sala de Combate P2P (`/combat`)**
  - Botón de acción rápida `[⚔️ Enviar a Combate]` para transferir e inyectar el equipo activo directamente al estado de la sala P2P multijugador o simulador contra bot sin manipulación manual de texto.
  - Sincronización automática de cambios de objetos, EVs o movimientos con la sala de batalla activa.

- [ ] **Fase 5 (Pendiente): Comparador de Estadísticas Head-to-Head (`/team/compare`)**
  - Módulo visual para enfrentar y comparar estadísticas base, IVs, EVs, coberturas ofensivas y debilidades entre dos Pokémon elegidos del equipo.

---

### ⚔️ Módulo de Combate y Simulación Showdown (`/combat`)
- [ ] Conexión bidireccional entre la Calculadora de Daño y el estado en vivo de la batalla (cargar automáticamente los Pokémon activos en el turno).
- [ ] Expandir los temas visuales de arena con más efectos climáticos interactivos (nieve, tormenta de arena con partículas animadas).
- [ ] Optimizar la sincronización de mensajes de protocolo en combates P2P con alta latencia y reconexión automática de sesión.

---

### 🛠️ Herramientas Tácticas (`Herramientas/`)
- [ ] Integrar filtro por tipo en la Calculadora de Daño para seleccionar movimientos más rápidamente.
- [ ] Agregar sugerencias automáticas de coberturas ofensivas faltantes en la Matriz de Sinergia de Tipos.

---

### 📱 PWA, Rendimiento y Persistencia
- [ ] Optimizar el code-splitting en `vite.config.ts` para reducir el tamaño del bundle principal y tiempos de carga inicial.
- [ ] Implementar exportación / importación rápida de todos los datos de IndexedDB en un único archivo de respaldo `.megalocker.json`.

---

## ✅ Planes y Tareas Terminadas (Changelog de Hitos)

### 📦 Versión 47.x (Septiembre 2026)

- [x] **v47.9 - Registro y Documentación de Fases del Rediseño Táctico:**
  - Registro pormenorizado en Obsidian de las Fases 2, 3, 4 y 5 del Rediseño Táctico de Equipo.
  - Sincronización de enlaces bidireccionales y verificación de 0 huérfanos.

- [x] **v47.8 - Blindaje y Ajuste de Interfaz de Error:**
  - Integración de consola de errores con stack trace y botón de copiado rápido en `ErrorBoundary.tsx`.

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
- [[13 - Diseno UI, Animaciones y Sistema de Temas]]
- [[22 - Serializador Packed de Showdown y Formato de Equipos]]
- [[29 - Plan de Fases 2, 3 y 4 del Modulo de Equipo]]
