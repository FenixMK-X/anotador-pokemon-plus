---
title: Plan Detallado Fases 2, 3 y 4 - Módulo de Equipo (TeamPage)
tags:
  - megalocker
  - plans
  - roadmap
  - team-page
  - combat-p2p
  - showdown
  - dual-view
type: plan-doc
updated: 2026-09-04
status: pending-execution
---

# ⚔️ Plan de Fases 2, 3 y 4: Expansión Táctica del Módulo de Equipo (TeamPage)

#megalocker #plans #roadmap #team-page #combat-p2p #showdown #dual-view

Este documento define la especificación técnica completa y la guía de implementación para las **Fases 2, 3 y 4** del rediseño del módulo de equipo (`src/pages/TeamPage.tsx`), tras la consolidación de la Fase 1 (Vitrina de Pedestales y Cabecera de 3 Columnas).

---

## 🗺️ Mapa de Arquitectura y Fases del Plan

```mermaid
graph TD
    A["Módulo de Equipo (/team)"] --> B["Fase 1: Vitrina y Header 3-Col (Completada)"]
    A --> C["Fase 2: Modo Dual Tarjetas 3x2 vs Vitrina (Pendiente)"]
    A --> D["Fase 3: Exportación Individual Showdown (Pendiente)"]
    A --> E["Fase 4: Inyección Directa a Combate P2P (Pendiente)"]
    
    C --> C1["State viewMode: 'stage' | 'grid'"]
    C --> C2["Cuadrícula 6 Pokémon Simultáneos"]
    C --> C3["Slots Vacíos Interactivos"]
    
    D --> D1["Serializador Unitario Showdown"]
    D --> D2["Botón Copiar Set con Toast"]
    
    E --> E1["Storage Transfer megalocker-active-battle-team"]
    E --> E2["Navegación Fluida a /combat"]
```

---

## 🎴 Fase 2: Selector de Modo Dual (`🎴 Vista Tarjetas` vs `⚪ Vitrina Pedestales`)

### 1. Diagnóstico y Objetivo
Actualmente la **Vitrina con Pedestales** ofrece una experiencia inmersiva e interactiva, pero requiere hacer clic sobre cada esfera individual para inspeccionar a fondo las estadísticas, ataques u objetos de un Pokémon. 
El **Modo Dual** permite al entrenador alternar instantáneamente con una **Vista de Tarjetas Tácticas (Grid 3x2)** para supervisar al equipo completo en una sola pantalla.

### 2. Especificación Técnica de la Fase 2

#### A. Estado y Persistencia
- **Clave en localStorage:** `megalocker-team-view-mode` (`'stage'` | `'grid'`, por defecto `'stage'`).
- **Control UI:** Segmented Control / Toggle Switch en el encabezado de `TeamPage.tsx` junto al badge de conteo de miembros.

#### B. Maquetación del Modo Tarjetas (Grid 3x2 / 2x3 / 1x6)
```text
┌──────────────────────────────────────────────────────────────────────────────┐
│  👥 EQUIPO ACTIVO    [Rojo Fuego • Gen 3] [4/6 Miembros]    [🎴 Tarjetas | ⚪ Vitrina] │
│  [🛡️ Sinergia de Tipos]          [🧮 Calc Daño]            [📋 Showdown]      │
└──────────────────────────────────────────────────────────────────────────────┘

┌───────────────────────┐ ┌───────────────────────┐ ┌───────────────────────┐
│ #025 PIKACHU  Nv.50 ♂ │ │ #130 GYARADOS Nv.50 ♂ │ │ #006 CHARIZARD Nv.50♂ │
│ [Sprite HD] [Electric]│ │ [Sprite HD] [Water/Fl]│ │ [Sprite HD] [Fire/Fly]│
│ PS: 120/120 [████████]│ │ PS: 195/195 [████████]│ │ PS: 153/153 [████████]│
│ 🎒 Bola Luminosa      │ │ 🎒 Restos             │ │ 🎒 Vidasfera          │
│ • Rayo    • Trueno    │ │ • Cascada • Terremoto │ │ • Lanzallamas • Vuelo │
│ • Hierba Lazo • OndaT │ │ • Danza Dragón • Colm │ │ • Tajo Aéreo • PulsoD │
│ [📊 Ver IVs/EVs]      │ │ [📊 Ver IVs/EVs]      │ │ [📊 Ver IVs/EVs]      │
└───────────────────────┘ └───────────────────────┘ └───────────────────────┘
┌───────────────────────┐ ┌───────────────────────┐ ┌───────────────────────┐
│ #143 SNORLAX  Nv.50 ♂ │ │     SLOT 05 DISPONIBLE│ │     SLOT 06 DISPONIBLE│
│ [Sprite HD] [Normal]  │ │                       │ │                       │
│ PS: 240/240 [████████]│ │   [ ➕ Cargar Guardado]│ │   [ ➕ Cargar Guardado]│
└───────────────────────┘ └───────────────────────┘ └───────────────────────┘
```

#### C. Micro-componentes de la Tarjeta Táctica (`TeamMemberTacticalCard.tsx`):
1. **Cabecera:** Número nacional, Apodo / Especie oficial, Nivel y Género (con color azul/rosa según corresponda).
2. **Avatar y Halo:** Sprite oficial de PokeAPI con resplandor neón derivado de la paleta de sus tipos elementales.
3. **Barra de PS en Tiempo Real:** Componente universal con degradado dinámico (verde > 50%, amarillo > 20%, rojo <= 20%) y cifras exactas `PS_actual / PS_max`.
4. **Chips Tácticos:** Objeto equipado con mini-icono y Habilidad activa.
5. **Matriz de Ataques 2x2:** 4 slots de movimientos con etiquetas de Tipo elemental y categoría (Físico, Especial o Estado).
6. **Slot Libre (`SlotEmptyCard`):** Tarjeta con borde punteado cyberpunk, icono de Pokéball tenue e indicativo `Slot Disponible`.

---

## 📋 Fase 3: Exportación Individual de Sets Showdown (`📋 Copiar Set`)

### 1. Diagnóstico y Objetivo
En el flujo actual, exportar a Showdown vuelca obligatoriamente el equipo de los 6 Pokémon en bloque. La Fase 3 añade la capacidad de exportar un único Pokémon de forma atómica para compartirlo, importarlo en calculadoras externas o probar configuraciones aisladas.

### 2. Especificación Técnica de la Fase 3

#### A. Función Serializadora Unitaria
Se implementa una función pura `exportSingleMonToShowdown(mon: ParsedPokemon): string` que procesa los datos normalizados:

```typescript
export function exportSingleMonToShowdown(mon: ParsedPokemon): string {
  const name = mon.species || 'Unknown';
  const item = mon.heldItem ? ' @ ' + mon.heldItem : '';
  let text = name + item + '\n';
  
  if (mon.ability) text += 'Ability: ' + mon.ability + '\n';
  if (mon.level) text += 'Level: ' + mon.level + '\n';
  if (mon.shiny) text += 'Shiny: Yes\n';
  if (mon.nature) text += mon.nature + ' Nature\n';
  
  if (mon.evs) {
    const evParts = [];
    if (mon.evs.hp) evParts.push(`${mon.evs.hp} HP`);
    if (mon.evs.atk) evParts.push(`${mon.evs.atk} Atk`);
    if (mon.evs.def) evParts.push(`${mon.evs.def} Def`);
    if (mon.evs.spa) evParts.push(`${mon.evs.spa} SpA`);
    if (mon.evs.spd) evParts.push(`${mon.evs.spd} SpD`);
    if (mon.evs.spe) evParts.push(`${mon.evs.spe} Spe`);
    if (evParts.length > 0) text += `EVs: ${evParts.join(' / ')}\n`;
  }
  
  if (mon.ivs) {
    const ivParts = [];
    if (mon.ivs.hp !== undefined && mon.ivs.hp !== 31) ivParts.push(`${mon.ivs.hp} HP`);
    if (mon.ivs.atk !== undefined && mon.ivs.atk !== 31) ivParts.push(`${mon.ivs.atk} Atk`);
    if (mon.ivs.def !== undefined && mon.ivs.def !== 31) ivParts.push(`${mon.ivs.def} Def`);
    if (mon.ivs.spa !== undefined && mon.ivs.spa !== 31) ivParts.push(`${mon.ivs.spa} SpA`);
    if (mon.ivs.spd !== undefined && mon.ivs.spd !== 31) ivParts.push(`${mon.ivs.spd} SpD`);
    if (mon.ivs.spe !== undefined && mon.ivs.spe !== 31) ivParts.push(`${mon.ivs.spe} Spe`);
    if (ivParts.length > 0) text += `IVs: ${ivParts.join(' / ')}\n`;
  }
  
  const moves = Array.isArray(mon.moves) ? mon.moves : [];
  for (const move of moves) {
    const moveName = typeof move === 'string' ? move : (move?.name || '');
    if (moveName) text += '- ' + moveName + '\n';
  }
  
  return text.trim();
}
```

#### B. Integración UI
- Botón `[📋 Copiar Set]` ubicado en el modal de inspección detallada y como acción rápida en el menú contextual de cada tarjeta.
- Notificación interactiva tipo toast con confirmación instantánea: `✓ Set de [Pokémon] copiado al portapapeles`.

---

## ⚔️ Fase 4: Traspaso Directo e Inyección a Sala de Combate P2P (`/combat`)

### 1. Diagnóstico y Objetivo
Permitir que el jugador lleve su equipo activo de la partida guardada directamente a la arena de combate P2P o contra bots sin tener que exportar a texto y pegar manualmente en el simulador.

### 2. Especificación Técnica de la Fase 4

#### A. Flujo de Datos y Puente de Estado
```mermaid
sequenceDiagram
    participant U as Usuario (TeamPage)
    participant LS as LocalStorage / State
    participant C as CombatEngine (/combat)
    
    U->>LS: Clic en [⚔️ Enviar a Combate]
    LS->>LS: Guardar equipo packed en megalocker-battle-team-p1
    U->>C: Redirección mediante useNavigate('/combat?source=teampage')
    C->>LS: Leer megalocker-battle-team-p1
    C->>C: Inicializar Side P1 con el equipo activo
    C-->>U: Renderizar Arena de Batalla lista
```

#### B. Sanitización Defensiva Pre-Combate
Antes de transferir a la sala de combate:
1. Validar que al menos haya **1 Pokémon no debilitado** con movimientos válidos.
2. Rellenar stats base o EVs omitidos para evitar desincronizaciones en el motor Showdown.
3. Asegurar compatibilidad con las reglas de formato seleccionadas (ej. Gen 3 / Gen 8 / NatDex).

---

## 🛡️ Reglas de Oro y Restricciones Obligatorias

1. **Intocabilidad de Lectores:** Los archivos `src/lib/saveParser/parsers/*` (Gen 3 a Gen 8a) son absolutamente intocables.
2. **Preservación de Metadatos:** Nunca destruir `formatLabel`, `gameVersion` ni `saveType` al guardar o transferir datos.
3. **100% Offline:** No introducir dependencias remotas, APIs externas ni bases de datos en la nube.
4. **Respeto de Versiones:** Incrementar `APP_VERSION` en `src/lib/version.ts`, `src-tauri/tauri.conf.json` y `.github/workflows/build-apk.yml` con cada entrega.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[04 - Bitacora de Errores y Aprendizajes]]
- [[28 - Registro Maestro de Planes, Tareas y Roadmap]]
- [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]]
- [[02 - Sistema de Combate y Showdown]]
- [[22 - Serializador Packed de Showdown y Formato de Equipos]]
- [[Herramientas/01 - Calculadora de Dano Canonica (Damage Calculator)]]
- [[Herramientas/02 - Matriz de Coberturas y Sinergia de Equipo (Team Weakness Matrix)]]
