# 🧠 Bitácora de Errores y Aprendizajes (Post-Mortem)

#errores-aprendidos #post-mortem #prevencion #buenas-practicas

Este nodo es el registro vivo de lecciones aprendidas de incidentes pasados. Cada agente debe consultar este registro para no repetir errores previos.

---

## 🚫 Error 1: Invocar `.find()` sobre objetos tipo Record
- **Síntoma:** `TypeError: MOVES.find is not a function` en la arena de combate.
- **Causa Raíz:** `MOVES` en `src/data/moves.ts` es un `Record<number, MoveDetails>` (Objeto), no un Array.
- **Solución / Regla de Aprendizaje:**
  - Usar siempre `Dex.moves.get(moveName)` o `Object.values(MOVES).find(...)`.
  - Nunca asumir que una estructura de datos de datos estáticos es un arreglo sin verificar su tipo TypeScript.

---

## 🚫 Error 2: Pérdida de metadatos al sobreescribir `megalocker-team-save`
- **Síntoma:** `TypeError: Cannot read properties of undefined (reading 'split')` en `TeamPage.tsx`.
- **Causa Raíz:** Al reordenar el equipo con `[👑 Hacer Líder]`, se guardaba `{ team }` en `localStorage` perdiendo `formatLabel`, `gameVersion` y metadatos del guardado original.
- **Solución / Regla de Aprendizaje:**
  - Al mutar equipos en almacenamiento, siempre combinar con el estado previo: `{ ...existing, team }`.
  - En la UI, usar siempre optional chaining defensivo: `save.formatLabel?.split(...) || 'Partida Guardada'`.

---

## 🚫 Error 3: Menú bloqueado tras debilitarse un Pokémon (`forceSwitch`)
- **Síntoma:** Cuando un Pokémon caía debilitado, no aparecían opciones para elegir el siguiente y la pantalla quedaba negra o inactiva.
- **Causa Raíz:**
  1. `P5RadialMenu.tsx` inicializaba `useState(forceSwitch ? 'pokemon' : 'none')` solo al montar. Al cambiar `forceSwitch` en combate, el estado local no se actualizaba.
  2. En vista móvil, la pestaña activa podía quedar en `'log'` ocultando el menú de acciones.
- **Solución / Regla de Aprendizaje:**
  - Sincronizar reactivamente con `useEffect` ante cambios en `forceSwitch` (`setCurrentMenu('pokemon')` / `setMobileTab('actions')`).

---

## 🚫 Error 4: Bot IA de Práctica bloqueado al debilitar su segundo Pokémon
- **Síntoma:** El combate de práctica se detenía indefinidamente tras derrotar a un Pokémon del bot.
- **Causa Raíz:** El bot tenía hardcodeado `engine.sendP2Choice('switch 2')` en lugar de buscar qué Pokémon de su equipo seguía vivo.
- **Solución / Regla de Aprendizaje:**
  - El bot debe buscar dinámicamente el primer slot vivo con `!p.condition?.includes('fnt') && !p.active`.

---

## 🚫 Error 5: Sprites de Mega Evolución y Formas no cambiaban
- **Síntoma:** Al megaevolucionar, el Pokémon mantenía el sprite de su forma base.
- **Causa Raíz:** Showdown emite `|detailschange|` como mensaje principal (sin guion inicial), pero el código buscaba `action === '-detailschange'`.
- **Solución / Regla de Aprendizaje:**
  - Escuchar `action === 'detailschange' || action === '-detailschange' || action === '-formechange'`.
  - Normalizar nombres de sprites de Showdown (`normalizeShowdownSpriteSpecies`) para manejar variantes (`charizard-megax`, `lucario-mega`, etc.).

---

## 🚫 Error 6: Variables no desestructuradas en props de componentes UI
- **Síntoma:** `ReferenceError: isMega is not defined` en `UniversalLifeBar.tsx`.
- **Causa Raíz:** Se usó la variable `isMega` en el JSX sin haberla incluido en la desestructuración de props del componente.
- **Solución / Regla de Aprendizaje:**
  - Verificar siempre que toda prop añadida al interface del componente esté presente en la lista de argumentos desestructurados.

---

## 🚫 Error 7: Conversión indiscriminada de Movimientos Z
- **Síntoma:** Cualquier ataque se transformaba a Movimiento Z sin importar el tipo del Cristal Z equipado.
- **Causa Raíz:** No se verificaba la compatibilidad elemental del Cristal Z con el ataque.
- **Solución / Regla de Aprendizaje:**
  - Usar `isMoveCompatibleWithZCrystal(moveType, zCrystal)`: solo transformar ataques del mismo tipo elemental que el Cristal Z.

---

## 🚫 Error 8: Modificar versiones de APK/Tauri sin orden explícita
- **Síntoma:** Confusión y cambios innecesarios en workflows.
- **Causa Raíz:** Se modificaban archivos de build sin que el usuario lo hubiera pedido.
- **Solución / Regla de Aprendizaje:**
  - Regla de Oro N° 6: Modificar únicamente `src/lib/version.ts` salvo que el usuario escriba explícitamente *"actualiza el apk"* o *"sube versión de tauri"*.

---

## 🔗 Vínculos Relacionados
- [[01 - Reglas de Oro y Directivas]]
- [[02 - Sistema de Combate y Showdown]]
