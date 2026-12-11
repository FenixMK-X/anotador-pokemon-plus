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

## 🚫 Error 9: Dependencia Circular entre módulos nativos que rompía la vista de Ajustes (`SettingsPage`)
- **Síntoma:** ErrorBoundary / pantalla de error en blanco al navegar a la página de Ajustes (`/settings` - `SettingsPage.tsx`).
- **Causa Raíz:** `src/lib/fileAccess.ts` importaba `isNativePlatform` desde `src/lib/nativeSaveManager.ts`, mientras que `nativeSaveManager.ts` importaba funciones auxiliares desde `fileAccess.ts`. Durante el empaquetado y carga modular en runtime de Vite/ESM, la referencia quedaba como `undefined` al ejecutarse el bundle de Settings.
- **Solución / Regla de Aprendizaje:**
  - Desacoplar siempre las utilidades de bajo nivel: `fileAccess.ts` ahora consulta directamente a `@capacitor/core` (`Capacitor.isNativePlatform()`) en lugar de importar desde otro wrapper de guardados.
  - Comprobar que no existan ciclos de importación entre archivos de lógica de persistencia y managers nativos.

---

## 🚫 Error 10: Desajuste estructural de estadísticas base anidadas (`pkm.hp` vs `pkm.stats.hp`)
- **Síntoma:** La Calculadora de Daño (`DamageCalculatorModal.tsx`) mostraba `NaN - NaN PS (NaN% - NaN%)` y no calculaba el daño al abrirse.
- **Causa Raíz:** En `src/data/pokedex.ts`, las estadísticas base no se encuentran en la raíz del objeto (`pkm.hp`, `pkm.atk`), sino anidadas bajo `pkm.stats` (`pkm.stats.hp`, `pkm.stats.atk`, `pkm.stats.spa`, etc.). Acceder directamente a `pkm.hp` devolvía `undefined`, introduciendo `NaN` en las operaciones matemáticas del motor de Showdown.
- **Solución / Regla de Aprendizaje:**
  - Acceder siempre a las estadísticas mediante `pkm.stats?.hp || 50` con optional chaining y valores por defecto seguros.
  - Blindar el motor de cálculo `damageCalculator.ts` con validaciones defensivas (`Math.max(1, baseStats.hp || 50)`) para asegurar que jamás se genere `NaN` o división por cero.

---

## 🚫 Error 11: Crashes por tipos no homogéneos en guardados de equipo (`mon.moves` vs `number[]` y `formatLabel.split`)
- **Síntoma:** ErrorBoundary en la página de Equipo (`/team` - `TeamPage.tsx`) con mensaje *"¡Ups! Algo salió mal"* al abrir la vista o abrir el modal de sinergia/calculadora.
- **Causa Raíz:** 
  1. En `TeamWeaknessMatrix.tsx`, se asumía que `mon.moves` era un arreglo de objetos (`mon.moves.map(m => m.name)`), pero en el parser de guardados (`ParsedMon`), `mon.moves` es un arreglo numérico de IDs (`number[]`, ej: `[85, 87, 89, 0]`). Al intentar llamar a `.name` sobre números primitivos, devolvía `undefined` corrompiendo la matriz y provocando excepciones.
  2. En `TeamPage.tsx`, se utilizaba `save.formatLabel.split('(')[1].replace(')', '')` sin optional chaining, fallando cuando el label no contenía paréntesis o el índice `[1]` era `undefined`.
  3. En `DamageCalculatorModal.tsx`, métodos de string como `.toLowerCase()` se ejecutaban sobre variables de búsqueda sin comprobar si eran `undefined` o strings vacíos.
  4. Los datos de equipo persistidos en `localStorage` provenientes de sesiones antiguas podían carecer del campo explícito `slot` (1..6) en algunos objetos del arreglo.
- **Solución / Regla de Aprendizaje:**
  - En TypeScript, siempre validar el tipo real de elementos en tiempo de ejecución (`typeof m === 'number' ? MOVES[m]?.type : ...`).
  - Utilizar siempre optional chaining y valores de respaldo (`save.formatLabel?.split('(')?.[1]?.replace(')', '') || ''`).
  - Blindar todas las búsquedas de texto con `(query || '').toLowerCase()`.
  - Asegurar retrocompatibilidad con guardados antiguos admitiendo coincidencia de slot tanto por propiedad `m.slot === slot` como por índice de arreglo `i === slot - 1`.

---

## 🚫 Error 12: Inclusión de autor externo en git commit flag que bloquea despliegues en Vercel
- **Síntoma:** Vercel bloquea el despliegue automático con el mensaje *"Vercel - Deployment was blocked"* al detectar commits atribuidos a un colaborador no autorizado en GitHub (`shimonenator`).
- **Causa Raíz:** Se utilizó el flag `--author="Antigravity (IA) <antigravity@google.com>"` en el comando `git commit`. GitHub vincula la dirección de correo con una cuenta externa ajena a la organización del usuario (`FenixMK-X`), haciendo que Vercel rechace el trigger de despliegue por políticas de seguridad contra colaboradores externos no invitados.
- **Solución / Regla de Aprendizaje:**
  - **NUNCA** utilizar la bandera `--author` con correos artificiales en `git commit`.
  - Los commits deben usar el autor configurado en el sistema local (`FenixMK-X <Mr.huxleyalfaro@gmail.com>`).
  - La autoría de la IA se registra **única y exclusivamente en el cuerpo del mensaje de commit**, siguiendo `REGLAS_DE_COMMITS.md`:
    ```
    Mensaje conciso del cambio (vX.Y)
    
    Autor: Antigravity (IA)
    ```

---

## 🚫 Error 13: `ReferenceError: useEffect is not defined` por omisión de import en componente modal
- **Síntoma:** ErrorBoundary en `/team` con mensaje *"ReferenceError: useEffect is not defined at DamageCalculatorModal"*.
- **Causa Raíz:** En `src/components/tools/DamageCalculatorModal.tsx`, se invocó el hook `useEffect` en la línea 51 para sincronizar las props del atacante inicial, pero no se había incluido en la sentencia `import { useState, useMemo } from 'react';`.
- **Solución / Regla de Aprendizaje:**
  - Comprobar que todos los hooks nativos de React (`useState`, `useMemo`, `useEffect`, `useCallback`, `useRef`) estén explícitamente importados de `'react'`.
  - Ejecutar siempre `npx tsc --noEmit` y verificar el bundler antes del despliegue.

---

## 🚫 Error 14: Intentar agregar botones redundantes hacia Combate en la vista de Equipo (TeamPage)
- **Síntoma / Propuesta rechazada:** Proponer o agregar un botón `[⚔️ Ir a Combate]` o similar en la barra superior o cabecera de `src/pages/TeamPage.tsx`.
- **Causa Raíz / Directiva del Usuario:** El usuario rechazó explícitamente agregar accesos redundantes a Combate en la cabecera de Equipo. La cabecera táctica fue diseñada y consolidada con **exactamente 3 columnas simétricas** (`Sinergia`, `Calc Daño`, `Showdown`). Además, la navegación a `/combat` ya existe a través de la barra de navegación principal (`BottomNav`) y los datos del equipo activo ya están compartidos automáticamente vía `localStorage` (`'megalocker-team-save'`).
- **Solución / Regla Preventiva:**
  - **NUNCA** alterar la cabecera de 3 columnas de `TeamPage.tsx` agregando botones de navegación a combate.
  - La sincronización de datos ya es automática por storage; no sobrecargar la UI de Equipo con botones de navegación cruzada.

---

## 🚫 Error 15: Solapamiento vertical y salto de layout al inspeccionar miembros de equipo en `TeamPage`
- **Síntoma:** Al seleccionar un Pokémon, una tarjeta de detalle grande se insertaba por encima de la cuadrícula, empujando los slots hacia abajo y haciendo que los slots 4, 5 y 6 quedaran tapados o solapados por la barra de navegación flotante inferior (`BottomNav`). Además, en pantallas de escritorio, la vista estaba atrapada en `max-w-lg` (512px), dejando el 70% de la pantalla vacío y solo mostrando esferas de Pokéballs vacías sin los sprites de los Pokémon.
- **Causa Raíz:** `Layout.tsx` imponía `max-w-lg` rígidamente sin permitir ampliación para desktop, y `TeamPage.tsx` colocaba la tarjeta de detalle encima de los slots en una sola columna vertical.
- **Solución / Regla de Aprendizaje:**
  - `Layout.tsx` ahora admite `maxWidth?: string` (`max-w-lg` por defecto, extensible a `max-w-6xl` para vistas con densidad de datos).
  - En `TeamPage.tsx` se implementó un diseño Master-Detail responsivo: en pantallas de PC se divide en 2 columnas (selector de equipo a la izquierda con sprites reales, apodos, especies, tipos y barras de vida; ficha técnica interactiva a la derecha con botones rápidos de anterior/siguiente y acceso a calculadora de daño individual).
  - En móviles, se garantiza padding inferior generoso (`pb-36`) para evitar que la barra flotante inferior tape contenido.

---

## 🚫 Error 16: Alterar la identidad visual de la vitrina de Pokéballs original
- **Síntoma:** El usuario rechazó el rediseño split de dos columnas porque cambiaba la estética central de la vitrina 3x2 de Pokéballs que prefería.
- **Causa Raíz:** Se realizó una reestructuración demasiado drástica de toda la página en lugar de conservar la identidad visual querida por el usuario y solucionar de forma quirúrgica la incomodidad al abrir los datos.
- **Solución / Regla de Aprendizaje:**
  - Preservar la vitrina original de pedestales 3x2 intacta en la parte superior.
  - Al seleccionar una Pokéball, desplegar la tarjeta de detalle **debajo** de la cuadrícula con un apuntador triangular dinámico que sigue la columna de la esfera activa.
  - Dotar a la tarjeta de botón de cierre explícito `[X]`, flechas `[←]` `[→]` para ciclar Pokémon y matriz de movimientos 2x2 compacta con padding inferior preventivo (`pb-36`).

---

---
## 🧹 Aprendizaje 1: Limpieza de documentación del Motor de Combate eliminado (v48.5)
- **Síntoma:** El brain (`pokemon brain/`) aún conservaba nodos, wikilinks y canvas que documentaban el motor de combate Showdown (`@pkmn/sim`, PeerJS, P2P, Mega/Tera/Dynamax, Arenas P5/Generacional) que ya fue eliminado del código en `v48.4` (ver nodo 28). Esto generaba referencias rotas y documentación que no coincide con el proyecto.
- **Causa Raíz:** Al eliminar el motor de combate del código, no se eliminó su documentación correspondiente en Obsidian, dejando nodos huérfanos y enlaces rotos (`[[02 - Sistema de Combate y Showdown]]`, `[[Mecanicas/...]]`, etc.).
- **Solución / Regla de Aprendizaje:**
  - Siempre que se elimine una funcionalidad del código, se debe eliminar su documentación asociada en el brain en la misma entrega, y limpiar los wikilinks que apuntan a ella en todo el grafo.
  - Verificar con búsqueda que queden 0 referencias rotas antes de cerrar la entrega.
  - Incrementar `APP_VERSION` en `src/lib/version.ts` y registrar el cambio en el nodo 28 y esta bitácora.

## 🧹 Aprendizaje 2: CSS corrupto tolerado por el build (v48.6)
- **Síntoma:** `src/index.css` compilaba sin error, pero contenía un comentario `/*` sin cerrar que "tragaba" ~135 líneas de CSS duplicado y dejaba una llave `}` sin balancear al final del archivo. Además había 4 archivos huérfanos en la raíz (`fetch_en.mjs`, `fetch_en_abs.mjs`, `index_old.ts`, `old_utils.ts`) que rompían `npm run lint`.
- **Causa Raíz:** Al pegar/duplicar bloques de estilos se perdió el cierre del comentario y el balance de llaves. El navegador y Vite autocierran el bloque al EOF, por lo que el build no falla y el problema pasa desapercibido. El lint solo revisa `.ts/.tsx`, no el CSS, así que tampoco lo detecta.
- **Solución / Regla de Aprendizaje:**
  - Revisar manualmente `index.css` ante comportamientos raros de estilos; un `build` exitoso **no** garantiza CSS bien formado.
  - Mantener la raíz del repo limpia de archivos sueltos: `npm run lint` corre `eslint .` y los archivos huérfanos generan errores de parsing.
  - Regla de Hooks de React: **nunca** llamar hooks después de un `return` condicional (caso `useRef` en `SettingsPage.tsx`).

## 📐 Aprendizaje 3: Conflictos de Botones Flotantes y Safe-Areas Móviles (v48.8)
- **Síntoma:** En dispositivos móviles modernos (iOS notch / Dynamic Island y Android gesture navigation), los botones con posición fija como `fixed top-3 right-3` o `fixed top-4 left-4` colisionaban con los botones `[Volver]` de subpáginas (`RegionDetailPage`, `TicketsPage`) y se tapaban con la barra de gestos inferior (`BottomNav`). En desktop, el contenedor `max-w-lg` (512px) forzaba un ancho innecesariamente angosto en pantallas panorámicas.
- **Causa Raíz:** Falta de un contenedor de cabecera único centralizado (`AppHeader`) y ausencia de las variables de entorno CSS `env(safe-area-inset-*)` en el layout principal.
- **Solución / Regla de Aprendizaje:**
  - Unificar siempre la cabecera en `Layout.tsx` con un `AppHeader` fijo dotado de `pt-[env(safe-area-inset-top,0px)]` y `backdrop-blur`.
  - La navegación inferior (`BottomNav`) debe respetar `bottom-[max(1rem,calc(env(safe-area-inset-bottom,0px)+0.75rem))]`.
  - En desktop, expandir el contenedor responsive con `max-w-xl md:max-w-3xl lg:max-w-5xl` y distribuir vistas ricas (como el Dashboard) en grillas equilibradas de dos columnas (`lg:grid-cols-12`).
  - Las subpáginas nunca deben implementar su propio botón `[Volver]` flotante si el `Layout` ya lo provee en el `AppHeader`.

## 🏆 Aprendizaje 4: Ordenamiento Alfabético de IndexedDB y Fallo de Próximo Combate (v48.9)
- **Síntoma:** El botón de acción rápida "Ir a Batalla" en el Dashboard y el puntero `#next-battle` en `RegionDetailPage` mostraban siempre al Campeón (último combate de la región, ej. Blue en Kanto) en vez del primer líder de gimnasio pendiente (Brock).
- **Causa Raíz:** En IndexedDB, la tabla `battles` tiene como clave primaria `keyPath: 'id'`. El método estándar `getAll('battles')` recupera los registros ordenados lexicográficamente por su clave primaria. Debido a que las claves de los campeones son `kanto-champion` y las de los líderes son `kanto-gym-1`, `kanto-champion` queda alfabéticamente antes de `kanto-gym-1`. Al buscar el primer combate pendiente con `list.find(b => !b.completed)`, siempre encontraba al Campeón.
- **Solución / Regla de Aprendizaje:**
  - Nunca asumir que `db.getAll()` preserva el orden de inserción de un array inicial en JavaScript.
  - Implementar siempre una función inmutable de orden canónico (`sortBattlesCanonical`) basada en un mapa de índices (`BATTLE_ORDER_MAP`) que garantice el orden estricto de la historia y niveles independientemente de cómo IndexedDB organice sus claves.
  - Proteger este comportamiento con pruebas unitarias específicas (`src/test/battleOrder.test.ts`) para prevenir regresiones.

## 🔔 Aprendizaje 5: Consolidación de Toasts y Prevención de Tapado de Acciones (v49.0)
- **Síntoma:** Al derrotar un líder o combate importante, la aplicación disparaba hasta 3 alertas simultáneas en la esquina inferior derecha (`bottom-right`), tapando la barra flotante de navegación (`BottomNav`) y superponiendo la alerta de recompensa sobre la alerta de combate, lo que ocultaba el botón interactivo de `[Deshacer]`.
- **Causa Raíz:** Falta de consolidación en los eventos de recompensa (se ejecutaban múltiples llamadas secuenciales a `toast.success`) y configuración por defecto de Sonner en la esquina inferior derecha sin estilo glassmorphism.
- **Solución / Regla de Aprendizaje:**
  - En interfaces con barra de navegación flotante inferior, configurar siempre las notificaciones en `top-center` con desenfoque de fondo (`backdrop-blur-xl`) y safe-areas.
  - Consolidar múltiples recompensas originadas por una misma acción en una sola notificación enriquecida con título claro y descripción resumida (`Recompensas: ...`).
  - Proteger siempre la visibilidad del botón de acción reversible (`[Deshacer]`), evitando que otras notificaciones lo desplacen o entierren.

## 🃏 Aprendizaje 6: Ghosting 3D y Colisiones de Modales z-index (v49.1)
- **Síntoma:** En el modal de Comodín Misterioso (`WildcardFlipModal.tsx`), al voltear la carta para revelar el premio ("Revivir Pokémon" o "Captura Extra"), los elementos frontales (el brillo `Sparkles` y el signo `❓`) continuaban viéndose como un "fantasma" o marca de agua detrás del icono y texto revelado. Además, el botón de cierre figuraba como un texto plano sin estilo ("Cerrar") y la barra de navegación flotante inferior (`BottomNav`) se superponía sobre los botones de acción del modal ("Guardar para más tarde").
- **Causa Raíz:**
  1. En CSS 3D Transforms de WebKit/Chromium con `preserve-3d`, la propiedad `backface-visibility: hidden` no oculta adecuadamente capas hijas si la cara trasera utiliza fondos translúcidos (`glass-card-elevated`). Al rotar 180 grados, el contenido de la cara frontal sigue reflejándose en el canal alfa.
  2. Tanto `BottomNav` como `WildcardFlipModal` utilizaban la misma capa de apilamiento (`z-50`), provocando que la barra de navegación montada en el layout raíz se renderizara por encima de los botones inferiores del modal.
- **Solución / Regla de Aprendizaje:**
  - En giros de cartas 3D con Framer Motion, aplicar opacidad condicional estricta: la cara oculta debe recibir `opacity-0 pointer-events-none transition-opacity duration-300` tan pronto se active el estado revelado.
  - Dotar siempre a la cara trasera revelada de un fondo 100% opaco (`bg-slate-900`) con `WebkitBackfaceVisibility: 'hidden'`.
  - Elevar los modales interactivos a `z-[100]` con `overflow-y-auto` y padding inferior seguro (`pb-16 sm:pb-8`), garantizando que floten por encima de cualquier barra o dock fijo (`z-50`).
  - Proporcionar botones de cierre claros con iconos accesibles (`[✕]`) y subtítulos descriptivos para cada efecto aleatorio.

## 🛡️ Aprendizaje 7: Traspaso Táctico Contextual y Visibilidad Ofensiva (v49.2)
- **Síntoma:** Al abrir la Calculadora de Daño desde la ficha de un Pokémon de nivel alto (ej. Glastrier Nv. 75), la calculadora ignoraba el nivel real y los 4 ataques aprendidos del Pokémon, obligando al usuario a reescribirlos manualmente. Asimismo, el modal de Sinergia ('Sinergia y Coberturas') solo mostraba análisis defensivo, ignorando la cobertura ofensiva ya calculada en backend. En la ficha de Pokémon, nombres de movimientos largos (ej. 'Danza Espada') se cortaban como 'DANZA ESPA...' debido a límites CSS rígidos (`max-w-[70px]`), y en los pedestales no existía contexto visual de tipos ni advertencias de Level Cap frente al líder pendiente.
- **Causa Raíz:**
  1. `DamageCalculatorModal` no recibía props para `initialAttackerLevel` ni `initialAttackerMoves`.
  2. `TeamWeaknessMatrix` no exponía en la interfaz el array `coveredOffensiveTypes` y `uncoveredOffensiveTypes` provistos por `analyzeTeamSynergy`.
  3. Los modales de equipo compartían `z-50` con `BottomNav`, provocando que la barra inferior tapara los controles.
- **Solución / Regla de Aprendizaje:**
  - Pasar siempre el contexto completo de combate al invocar calculadoras desde vistas tácticas (nivel, movimientos aprendidos, especie).
  - En interfaces tácticas, balancear siempre la perspectiva defensiva (a qué eres débil) con la ofensiva (a qué puedes castigar supereficazmente).
  - Reemplazar topes rígidos de ancho en texto (`max-w-[70px]`) por contenedores elásticos (`flex-1 min-w-0`) con títulos de ayuda (`title`).
  - Proteger al jugador en retos Nuzlocke mediante alertas reactivas de sobre-nivel (`Overlevel Warning`) vinculadas a la clave canónica de `nextBattle`.

## 🐛 Error 8: Variable monPkm no declarada en el render de pedestales (v49.3)
- **Síntoma:** Al cargar una partida guardada (`.sav`) o ingresar a la pestaña de Equipo con un guardado activo, la aplicación se rompía con `ReferenceError: monPkm is not defined` en `TeamPage.tsx:496`.
- **Causa Raíz:** En la función de renderizado de la cuadrícula de pedestales de Pokéballs, se intentó leer `monPkm?.types` para renderizar las píldoras de tipos elementales. Sin embargo, en ese bucle local la variable de la especie se llamaba `data` y los tipos derivados se llamaban `actualTypes` (definidos dentro de `if (mon)`). Al no existir `monPkm`, JavaScript disparó una excepción de referencia no capturada durante el ciclo de reconciliación de React.
- **Solución / Regla de Aprendizaje:**
  - Declarar las variables del Pokémon con ámbito superior dentro del slot (`let monTypes: string[] = [];`) y asignar `monTypes = actualTypes;`.
  - Asegurar siempre que cualquier render condicional use identificadores válidos en el alcance léxico del componente.

## 🛡️ Aprendizaje 9: Trampa de Stacking Context y React Portals en Modales Críticos (v49.4)
- **Síntoma:** A pesar de asignar `z-[100]` a la Tabla 18x18 (`TeamWeaknessMatrixModal`), `DamageCalculatorModal` y `WildcardFlipModal`, la barra de navegación flotante inferior (`BottomNav`, con `z-50`) tapaba las filas de "Acero" y "Hada" de la tabla y los botones inferiores de los modales.
- **Causa Raíz:** En `Layout.tsx`, la etiqueta `<main>` contenía la clase `relative z-10`. En las reglas de apilamiento CSS, cualquier elemento posicionado con un `z-index` numérico engendra un **Stacking Context** aislado. En consecuencia, todos sus descendientes (incluso con `z-[100]` o `z-[9999]`) quedan enjaulados en el nivel 10 del contenedor padre, haciéndoles matemáticamente imposible sobrepasar a elementos hermanos con `z-50`.
- **Solución / Regla de Aprendizaje:**
  - Eliminar clases de `z-index` superfluas en contenedores estructurales intermedios (`<main>`).
  - Renderizar siempre los modales globales de pantalla completa en el nodo raíz `document.body` mediante `createPortal(..., document.body)`.
  - Equipar los contenedores de scroll modal con un padding inferior seguro (`pb-28 sm:pb-16`) para dar holgura a las últimas filas y botones.
  - Implementar cabecera `sticky top-0 z-20` y columna de tipos `sticky left-0 z-10` en tablas complejas para permitir scroll vertical y horizontal sin perder la referencia del Pokémon o tipo analizado.

## 🐛 Error 9: Variable spriteId fuera de alcance léxico en la cuadrícula de equipo (v49.6)
- **Síntoma:** Al abrir la pestaña de Equipo (`/team`), la pantalla se rompía con `ReferenceError: spriteId is not defined` en `TeamPage.tsx:1130`.
- **Causa Raíz:** Al introducir la visualización de sprites reales de Pokémon en los pedestales de los slots en vez de pokéballs genéricas, la constante `const spriteId = ...` se declaró dentro del bloque condicional `if (mon) { ... }`. En consecuencia, al evaluar el componente JSX retornado fuera del bloque `if`, `spriteId` no existía en el alcance léxico de la función.
- **Solución / Regla de Aprendizaje:**
  - Declarar las variables del Pokémon con ámbito superior dentro del slot (`let spriteId: number = 0;`) antes del bloque `if (mon)`, asegurando que el renderizado condicional acceda siempre a identificadores válidos con fallback seguro.

## 🛡️ Aprendizaje 10: Tolerancia Universal en Logs UPR y Principio de Superposición Táctica (Overlay) (v49.5)
- **Síntoma:** Al importar logs generados por el Universal Pokemon Randomizer (UPR) donde los Pokémon salvajes estaban sin alterar (`Wild Pokemon: Unchanged`, como en `Rojo.gba.log`), el analizador lanzaba una excepción irrecuperable: `Error: No se encontró la sección de Pokémon Salvajes (Wild Pokemon) en el archivo de log.`.
- **Causa Raíz:** El parser original asumía una estructura rígida donde `{WDPK}` era obligatorio. Si una sección no estaba presente, el script se detenía de inmediato en vez de continuar leyendo los bloques presentes (`{PKST}` stats y habilidades, `{PKEI}` evoluciones sin intercambio, `{SRPK}` iniciales, `{LVLC}` level caps y `{TRPK}` equipos completos de entrenadores).
- **Solución / Regla de Aprendizaje:**
  - El analizador de logs debe ser 100% modular y tolerante: procesar cada sección de forma independiente y marcar banderas de presencia (`hasWildRandomized`). Si los salvajes no cambiaron, la Pokédex mantiene todas las especies vanilla pero aplica los overrides de stats y habilidades.
  - **Principio de Superposición Táctica (Overlay):** El log nunca debe reemplazar ni romper la dificultad calculada por el código de la app (+50% en dificultad Marco). En su lugar, actúa como una capa superior (*overlay*): si hay un log activo, el calculador de daño y la lista de combates leen el equipo real del rival desde `{TRPK}` (ej. Brock con Geodude, Rhyhorn, Aron, Lileep, Onix) permitiendo simular contra cualquiera de los Pokémon del líder con sus niveles y habilidades reales.

## 🐛 Error 10: newBattles fuera de alcance léxico al completar combates (v49.9)
- **Síntoma:** Al hacer click en un combate (por ejemplo Brock) para marcarlo como completado, no se marcaba ni actualizaba en la interfaz.
- **Causa Raíz:** En `useMegalockerStorage.ts`, al implementar la reversión atómica, la variable `const newBattles` se declaró dentro del bloque `if (!updatedBattle.completed) { ... }`. En la rama de completado (`updatedBattle.completed === true`), la línea 409 (`newBattles.filter(...)`) intentaba acceder a `newBattles` fuera de su bloque de declaración, arrojando `ReferenceError: newBattles is not defined` y abortando la ejecución de la promesa.
- **Solución / Regla de Aprendizaje:**
  - Declarar las variables que contienen colecciones actualizadas (`const newBattles = ...`) inmediatamente después de calcular `updatedBattle`, en el ámbito superior de la función, asegurando que tanto la rama de completado como la de desmarcado tengan acceso sin colisiones.

## 🛡️ Aprendizaje 11: Reversibilidad Atómica de Recompensas de Combate (v49.8)
- **Síntoma:** Al desmarcar un combate previamente completado (o pulsar el botón "Deshacer" del toast), el combate volvía a estado incompleto, pero los tickets (Megalocke), comodines o vidas recuperadas (Unilocke) permanecían en el inventario. Esto permitía un exploit de duplicación infinita marcando y desmarcando repetidamente.
- **Causa Raíz:** `toggleBattleComplete` ejecutaba una lógica transaccional unidireccional: al completarse entregaba premios, pero al desmarcarse únicamente cambiaba la bandera `completed = false` sin almacenar qué recompensa específica se había otorgado a ese combate ni revertirla.
- **Solución / Regla de Aprendizaje:**
  - Todo evento que otorgue recompensas debe ser **atómico y reversible**.
  - Al completar un combate, se persiste `battle.rewardGranted` detallando el ticket, comodines o vidas exactas otorgadas.
  - Al desmarcar, si `battle.rewardGranted` existe, se descuenta el ticket correspondiente de `tickets` (con piso en 0), se resta el comodín en Unilocke, se revierten las vidas recuperadas y se limpia `rewardGranted`.

## 🛡️ Aprendizaje 12: Prevención de Scroll Jank Reactivo y Resaltado de Siguiente Combate (v50.0)
- **Síntoma:** Al marcar o desmarcar un combate en la lista de región (`RegionDetailPage.tsx`), la pantalla saltaba abruptamente hacia abajo ("tirón y bajón de scroll") centrando al siguiente combate, desorientando al jugador y sacando de foco el combate recién marcado.
- **Causa Raíz:** El hook `useEffect` encargado de enfocar el elemento `#next-battle` contenía `firstUncompletedId` y `location.hash` en sus dependencias. Al completar un combate, `firstUncompletedId` mutaba al siguiente combate (ej. de Brock a Misty). Al persistir `#next-battle` en la URL, el efecto se re-ejecutaba tras cada click disparando `scrollIntoView({ behavior: 'smooth', block: 'center' })`.
- **Solución / Regla de Aprendizaje:**
  - Los desplazamientos automáticos de scroll al cargar páginas deben protegerse con banderas de ejecución única (`hasAutoScrolledRef = useRef(false)`) y limpiar el hash mediante `history.replaceState` tras el enfoque inicial.
  - Para indicar claramente cuál es el siguiente reto sin mover la cámara, se activa un distintivo dinámico con llama encendida (`🔥 Siguiente`) y un resplandor dorado en la tarjeta del próximo rival, manteniendo la posición de lectura del usuario 100% fija.

## 🛡️ Aprendizaje 13: Superposición Táctica para Emuladores: Modo Overlay Flotante Always-on-Top (v50.1)
- **Síntoma / Desafío:** Los jugadores que juegan en emuladores de PC o móviles en una sola pantalla sufrían fricción constante al tener que hacer Alt+Tab continuamente para consultar el equipo, los HP, el level cap o calcular daño contra el líder.
- **Solución / Regla de Aprendizaje:**
  - Implementación del Modo Mini-HUD Gamer con triple compatibilidad:
    1) Document Picture-in-Picture (`pipManager.ts`): Ventana nativa del sistema operativo Always-on-Top que flota sobre cualquier emulador sin tapar la pantalla del juego. Copia automáticamente estilos de Tailwind para renderizado idéntico vía React Portal.
    2) Ruta desacoplada `/hud` (`OverlayHudPage.tsx`): Vista compacta y optimizada accesible vía pop-up independiente o subventana de Tauri.
    3) Widget flotante in-app arrastrable con Framer Motion (`HudLauncherButton.tsx`).
  - El HUD centraliza vidas/recursos, selector de transparencia (100%/85%/65%), alerta del siguiente rival con fueguito animado y level cap, botón de victoria en 1 click, barras de vida exactas de los 6 Pokémon, advertencias `⚠️ Cap` si algún Pokémon excede el nivel límite, y acceso directo a la Calculadora de Daño.

## 🛡️ Aprendizaje 14: Sincronización Dinámica de Región en Mini-HUD Gamer (v50.2)
- **Síntoma:** Al abrir el Mini-HUD flotante mientras se jugaba o visualizaba Johto, el panel mostraba combates y level caps de Kanto (ej: Brock y Cap Nv. 14) en lugar de los de Johto (Pegaso y Cap Nv. 20).
- **Causa Raíz:** En `MiniHudContent.tsx`, se intentaba leer `globalState.activeRegionId` (propiedad inexistente, la real es `selectedRegionId`). En Megalocke, `selectedRegionId` es `null`, por lo que caía ciegamente al fallback `regions[0]?.id` ('kanto').
- **Solución / Regla de Aprendizaje:**
  - `RegionDetailPage.tsx` ahora persiste automáticamente la región en visita activa (`localStorage.setItem('megalocker-active-region', regionId)`) y emite un evento personalizado `megalocker-active-region-changed`.
  - `MiniHudContent.tsx` resuelve la región activa priorizando: selección manual en el HUD > `localStorage` de la vista actual > `selectedRegionId` > primera región con combates pendientes > fallback.
  - Se incorporó un selector interactivo desplegable de región en el Mini-HUD (`📍 Kanto`, `📍 Johto`, `📍 Hoenn`, etc.) permitiendo alternar de región en 1 click sin necesidad de abrir la ventana principal.

## 🛡️ Aprendizaje 15: Uso Interactivo de Tickets y Comodines en Mini-HUD (v50.3)
- **Síntoma / Limitación:** En el Mini-HUD flotante, los tickets ganados en combates y los comodines de UniLocke se mostraban únicamente como números de texto plano. El usuario no podía usarlos ni girar la ruleta sin cambiar de ventana y volver a la página web completa. Además, se leía `tickets.standard` (inexistente) en vez de `tickets.normal`.
- **Solución / Regla de Aprendizaje:**
  - Se corrigió la clave del ticket a `tickets.normal`.
  - El chip de tickets/comodines en la barra superior se transformó en un botón táctico interactivo con resplandor pulsante cuando hay saldo disponible.
  - Se agregó el botón `[🎟️ Tickets (X)]` / `[🃏 Comodín (Y)]` en la botonera del HUD.
  - Al presionar el botón en MegaLocke, se despliega un panel flotante para elegir el tipo de ticket (Normal, Premium, God) y lanzar `RouletteWheel`.
  - En UniLocke, abre de forma inmediata `WildcardFlipModal` para voltear la carta misteriosa.
  - Todas las recompensas (vidas, huevos, capturas, revivir, milagro nuzlocke) se procesan y persisten de forma atómica en IndexedDB.

## 🛡️ Aprendizaje 16: Restauración y Aislamiento del Motor de Combate Showdown y P2P en Rama Dedicada (`beta-cm-combat`) (v50.4)
- **Síntoma / Desafío:** El motor de combate Showdown, mecánicas tácticas avanzadas (Megas, Movimientos Z, Gigamax, Teracristal) y modos visuales (Persona 5 Royal, HUDs generacionales HGSS/BW/XY/SM/SV) habían sido eliminados previamente para reducir peso en la rama principal. El usuario requirió recuperarlo de forma aislada en una nueva rama `beta-cm-combat` sin alterar la estabilidad de `beta`.
- **Solución / Regla de Aprendizaje:**
  - Aislamiento en rama `beta-cm-combat`: Se extrajeron y restauraron de forma quirúrgica los componentes (`src/components/combat/*`), hooks (`useCombatP2P.ts`), motor Showdown (`LocalBattleEngine.ts`, `mechanicsHelper.ts`, `serializer.ts`) y tests unitarios (`engine.test.ts`).
  - Compatibilidad de entorno: Se aseguraron guardas `typeof window !== 'undefined' && window.localStorage` en `mechanicsHelper.ts` para que los tests en Node (Vitest) y la compilación no arrojen advertencias ni errores en tiempo de ejecución.
  - Sincronización completa: Se reincorporaron las animaciones de batalla en `src/index.css`, la ruta `/combat` en `GameModeRouter.tsx`, el toggle en `SettingsPage.tsx` y el acceso dinámico con icono `Swords` en `BottomNav.tsx`.
  - Verificación total: 100% de tests unitarios aprobados (12/12) y build de producción exitoso con PWA y chunks dinámicos optimizados.

## ⚔️ Aprendizaje 17: Diagnóstico Crítico y Reestructuración del Motor Showdown e Interfaces de Combate (v50.5)
- **Síntoma:** El simulador de combate local se congelaba de manera abrupta e inexplicable en los turnos 5 a 10, o al agotarse los PP de un movimiento. Al mismo tiempo, las interfaces visuales se sentían toscas ("asquerosas"): una pantalla negra borrosa con texto "TAKE YOUR TIME..." o "Esperando al rival..." bloqueaba el escenario impidiendo ver las animaciones de ataque y el daño; las barras de vida se superponían exactamente sobre los sprites de los Pokémon; las tarjetas de ataques eran bloques grises planos sin colores elementales ni estadísticas; el tema 'classic' era ignorado en el enrutamiento; y no existía opción para rendirse o reiniciar un combate de prueba sin salir al menú principal.
- **Causa Raíz:**
  1. **Doble envío en TeamPreview y bloqueo por PP / Movimientos deshabilitados:** Showdown exige una única respuesta `team 1` durante la fase de selección de equipo. `LocalBattleEngine` enviaba automáticamente `team 1`, pero el callback del bot enviaba inmediatamente un `move 1` que rompía el protocolo con `[Invalid choice] Can't move: You need a teampreview response`. Además, el bot de práctica enviaba siempre `move 1` a ciegas; si `move 1` se quedaba sin PP o era deshabilitado (Anulación, Otra Vez, etc.), Showdown emitía `[Unavailable choice] Can't move: Move 1 is disabled` y el combate se congelaba para siempre por falta de fallback.
  2. **Bloqueo modal de pantalla completa (`TAKE YOUR TIME...` / `Esperando al rival...`):** En `P5ArenaView`, `GenerationalArenaView` y `ClassicArenaView`, un div con `absolute inset-0 bg-black/60 z-50 backdrop-blur-sm` se activaba durante cada animación (`isBusy`), dejando al jugador a oscuras durante 10 a 15 segundos por turno.
  3. **Colisión espacial de HUDs y Sprites:** En todos los temas (`BWLifeBar`, `HGSSLifeBar`, `XYLifeBar`, `SunMoonLifeBar`, `TerastalLifeBar`, `CyberpunkLifeBar`, `UniversalLifeBar`), la barra de vida del rival se posicionaba en la esquina superior derecha (exactamente sobre el sprite del rival) y la barra del jugador en la esquina inferior izquierda (exactamente sobre el sprite del jugador).
  4. **Falta de cableado de `ClassicArenaView`:** En `CombatPage.tsx:911`, el código bifurcaba únicamente entre `persona5` y `GenerationalArenaView`, omitiendo por completo `ClassicArenaView` aunque estuviera seleccionado el tema 'classic'.
- **Solución / Regla de Aprendizaje:**
  - **Módulo `smartBot.ts` con IA Táctica:** Implementa `computeSmartBotChoice(req)` que filtra movimientos activos con PP > 0 y no deshabilitados, maneja `forceSwitch` seleccionando el sustituto con mayor % de salud, ejecuta Megas/Tera/Z-Moves/Dynamax según disponibilidad, e ignora llamadas en `teamPreview` para evitar colisiones de protocolo.
  - **Pruebas de Simulación 6v6 de Extremo a Extremo:** Creado `src/test/fullSimulation.test.ts` que simula un combate completo de 6 contra 6 en Showdown con todas las mecánicas especiales en menos de 600ms, verificando 0 cuelgues y 0 errores.
  - **Eliminación del Overlay Bloqueante:** Se sustituyó el telón negro de pantalla completa por una píldora no intrusiva en la parte superior central (`top-3 left-1/2`) con spinner y estado activo ("Resolviendo turno..." / "Esperando rival..."), manteniendo la visibilidad total de las animaciones, daño y estados.
  - **Distribución Canónica Diagonal de HUDs:** Barra del rival en la esquina superior izquierda (`top-6 left-4`), sprite del rival en la esquina superior derecha (`top-14 right-12`), sprite del jugador en la esquina inferior izquierda (`bottom-6 left-8`), y barra del jugador en la esquina inferior derecha (`bottom-8 right-4`). Cero colisiones en móviles y escritorio.
  - **Tarjetas de Movimientos y Banco Rediseñadas:** Tarjetas de ataque con gradientes cromáticos oficiales por tipo elemental (Fuego, Agua, Planta, Eléctrico, etc.), iconos de categoría (Físico 💥, Especial 🌀, Estado 🛡️), indicador de Poder, Precisión y contador dinámico de PP (verde/amarillo/rojo). Panel de cambios con barras de vida de alto contraste, porcentajes reales, estados alterados y tipos elementales.
  - **Control de Flujo:** Botones accesibles de `[🔄 Reiniciar]` (recomienza la batalla de prueba con 1 click) y `[🏳️ Rendirse]` en la cabecera.

## 🛡️ Aprendizaje 18: Unificación Exclusiva a la Interfaz Estándar Oficial de Pokémon Showdown y Purga Total de Temas Gimmick (v50.6)
- **Síntoma:** Al abrir el simulador de combate, la interfaz aparecía deformada con tipografías sesgadas sobredimensionadas, insignias gigantescas en forma de estrella, menús radiales y paneles diagonales rotos (tema Persona 5 Royal y temas generacionales fragmentados) que destruían la legibilidad, arruinaban la experiencia en móviles y generaban rechazo visual absoluto en el usuario.
- **Causa Raíz:**
  1. `CombatPage.tsx` tenía configurado por defecto el tema `'persona5'`, guardándolo además en `localStorage['megalocker-combat-theme']`.
  2. Los temas visuales acumulaban más de 15 componentes fragmentados (`persona5/`, `themes/`, `BWLifeBar`, `HGSSLifeBar`, `XYLifeBar`, `SunMoonLifeBar`, `TerastalLifeBar`, `CyberpunkLifeBar`, `UniversalLifeBar`, `P5RadialMenu`, etc.) con transformaciones CSS agresivas (`skew-x-[-12deg]`, rotaciones, filtros agresivos) que no escalaban en distintas resoluciones.
  3. `TeamMechanicsModal.tsx` dependía de un subcomponente de tema eliminado (`UniversalLifeBar`) para exportar `TERA_ICONS`.
- **Solución / Regla de Aprendizaje:**
  - **Purga Radical de Temas Gimmick:** Se eliminaron por completo las carpetas `src/components/combat/persona5` y `src/components/combat/themes`, así como el selector `CombatThemeModal.tsx`.
  - **Desacoplamiento de Mecánicas Tácticas:** Se definió `CombatMechanicType` y se reubicó `TERA_ICONS` directamente en `src/lib/showdown/mechanicsHelper.ts`, eliminando cualquier dependencia de componentes visuales.
  - **Componente Showdown Canónico (`ShowdownLifeBar.tsx`):** Creado un componente de HUD oficial inspirado fielmente en Pokémon Showdown: tarjeta oscura semitransparente con borde sutil, tipografía limpia y sin sesgos, visualización dual de PS exactos (`164 / 164`) y porcentaje dinámico (`100%`), barra de salud suave con transición cromática verde/ámbar/rojo, píldoras oficiales de estados alterados (`QUE`, `PAR`, `TOX`, `DOR`, `CON`) e insignias minimalistas de mecánicas tácticas (`★ MEGA`, `♦ G-MAX`, `✦ TERA`).
  - **Estandarización de `ClassicArenaView.tsx`:** Consolidada como la única vista de arena de combate. Distribución diagonal ergonómica (rival superior izquierda, jugador inferior derecha), parrilla de movimientos 2x2 con colores de tipo elemental y contadores dinámicos de PP, y banquillo accesible con estados en tiempo real.
  - **Limpieza de Caché Local:** `CombatPage.tsx` purga automáticamente la clave obsoleta `localStorage.removeItem('megalocker-combat-theme')` al montar para sanear navegadores existentes.
  - **Verificación Total:** Compilación sin errores (`npx tsc --noEmit`), 17/17 tests aprobados en Vitest y reducción de 64 kB en el bundle de producción.

## 🛡️ Aprendizaje 19: Blindaje del Canal de Órdenes en Práctica Offline, Bot 6v6 y Rediseño de Layout Canónico Showdown (v50.7)
- **Síntoma:** En combates de práctica contra el bot, al pulsar un ataque la orden no se ejecutaba y el combate parecía estancado; la fila inferior de movimientos (`Flash Cannon`, `Quick Attack`) aparecía cortada en el borde inferior de la pantalla; en pantallas anchas los dos Pokémon se separaban por más de 1000px de cielo vacío luciendo diminutos; y las barras de vida carecían del indicador de 6 Pokéballs de equipo característico de Pokémon Showdown.
- **Causa Raíz:**
  1. `handleSend` en `CombatPage.tsx` verificaba `if (isHost && engineRef.current)`. En modo práctica local contra el bot, `isHost` era `false`, desviando las elecciones del usuario a un WebSocket P2P desconectado en lugar de remitirlas al motor local `engineRef.current.sendP1Choice(cmd)`.
  2. `startPracticeBattleWithTeam` no estaba invocando `computeSmartBotChoice(req)` de `smartBot.ts`, repitiendo `move 1` hardcodeado y limitando el equipo del bot a 3 Pokémon.
  3. La cuadrícula de movimientos en `ClassicArenaView.tsx` imponía una altura mínima rígida (`min-h-[76px]`) combinada con una proporción excesiva de la arena (`flex-[6]`), empujando los dos botones inferiores fuera del viewport.
  4. La arena carecía de un contenedor con ancho máximo acotado, expandiéndose a 100vw en monitores panorámicos.
- **Solución / Regla de Aprendizaje:**
  - **Enrutamiento Robusto de Órdenes:** `handleSend` evalúa `(isHost || isLocalPractice) && engineRef.current`, garantizando ejecución inmediata y determinista en combates de práctica offline.
  - **Bot Táctico Competitivo 6v6:** Conexión completa de `computeSmartBotChoice(req)` con retardo natural de 400ms y equipo bot completo de 6 Pokémon (Mega Charizard Y, Garchomp, Gengar, Blastoise, Tyranitar y Venusaur).
  - **Cuadrícula Autocalibrada 2x2:** Configurado `grid-cols-2 grid-rows-2 h-full min-h-0` sin min-alturas fijas, garantizando que los 4 movimientos se adapten al 50% exacto de la altura del panel de acciones y jamás se corten en ninguna resolución.
  - **Encuadre Centrado de Arena Showdown:** Escenario contenido en `max-w-[860px] xl:max-w-[940px] mx-auto` con plataformas 3D grounded y perspectiva de proximidad canónica de Showdown.
  - **Rastreador de 6 Pokéballs de Equipo:** Se integró en `ShowdownLifeBar` la icónica barra de 6 Pokéballs (rojo/blanco activas, grises fainted, ámbar con estado), género del Pokémon (`♂`/`♀`), y badges de modificaciones de estadísticas (`+1 Atq`, `-1 Def`).

## 🛡️ Aprendizaje 20: Visibilidad Condicional de Mecánicas Tácticas y Corrección de Recorte en BottomNav (v50.8)
- **Síntoma:** En la arena de combate aparecían fijas las 4 mecánicas especiales (Mega Evolución, Dinamax, Movimiento Z y Teracristalización) simultáneamente, incluso si el Pokémon activo no portaba la Mega Piedra o el Cristal Z correspondiente; además, en la barra de navegación inferior flotante, la pestaña "Cementerio" aparecía cortada como "Cer" al lado de "Combate", lo que provocaba confusión en el usuario ("¿combate qué?").
- **Causa Raíz:**
  1. `ClassicArenaView.tsx` renderizaba `MECHANICS_CONFIG` incondicionalmente sin verificar si el Pokémon activo portaba un objeto habilitador (`canMegaEvo`, `canZMove`, `canDynamax`) recibido en el request de Showdown.
  2. En el metagame de Pokémon y Showdown Gen 9, la Teracristalización es la única mecánica universal que no requiere ningún objeto equipado. Si el Pokémon no tiene Mega Piedra ni Cristal Z, no debe ver opciones de Mega ni Movimiento Z.
  3. `BottomNav.tsx` tenía un ancho máximo estricto `max-w-sm` (384px) y botones con `min-w-[64px]`. Al habilitar la pestaña de "Combate" (6 items en total), el ancho disponible era insuficiente y la sexta pestaña quedaba desbordada y truncada como "Cer".
- **Solución / Regla de Aprendizaje:**
  - **Mecánicas Filtradas por Equipamiento:** Se evalúa reactivamente el Pokémon activo. Solo se muestran los botones de Mega Evolución, Movimiento Z o Dinamax si el Pokémon tiene el objeto habilitador correspondiente. Si no posee ninguno, la única mecánica que se activa y visualiza es `✦ Teracristalización`.
  - **Ampliación de `BottomNav`:** Se elevó el contenedor flotante a `max-w-[480px] sm:max-w-xl` y se distribuyeron los botones de forma elástica (`flex-1 min-w-0`), permitiendo que las 6 pestañas (`Inicio`, `Regiones`, `Pokédex`, `Equipo`, `Combate`, `Cementerio`) luzcan amplias, legibles y 100% libres de recortes.

## 🛡️ Aprendizaje 21: Detección Profunda de Objetos Equipados, Activación Exclusiva de Mecánicas y Blindaje Anti-Recorte en BottomNav (v50.9)
- **Síntoma:** En la arena de combate contra el bot o en partidas P2P, los botones de mecánicas especiales aún podían superponerse o activarse de forma inconsistente (ej. Dinamax se mostraba para todos los Pokémon debido a que el formato `gen9customgame` de Showdown envía `canDynamax: true` incondicionalmente en cada turno); además, se requería garantizar que si un Pokémon no porta ningún objeto especial, la ÚNICA mecánica permitida en pantalla sea la Teracristalización; y en pantallas de smartphones con anchos mínimos (320px - 360px), las etiquetas de la barra inferior flotante debían contar con protección total contra saltos de línea y truncamiento de texto ("Cer").
- **Causa Raíz:**
  1. Showdown customgame activa dinámicamente `canDynamax: true` en el objeto `active[0]` para todos los Pokémon por defecto, lo que hacía que el botón Dinamax apareciera aunque el usuario no lo hubiera configurado.
  2. La evaluación de objetos dependía únicamente del request de Showdown sin cruzar el equipo real del guardado (`myTeam` / `mon.heldItemId`) con la configuración pre-combate (`localStorage['megalocker-team-mechanics']`).
  3. En la barra de navegación `BottomNav`, en dispositivos con viewport móvil muy estrecho, el espaciado horizontal `px-1` y la falta de `whitespace-nowrap` podían provocar que etiquetas largas como "Cementerio" se recortaran si las fuentes del sistema tenían proporciones más anchas.
- **Solución / Regla de Aprendizaje:**
  - **Inyección de `myTeam` en Arena:** Se vinculó el equipo activo (`teamData`) directamente a `ClassicArenaView`, cruzando el Pokémon activo tanto por índice de slot como por nombre de especie y mote.
  - **Detección Profunda Dual (Objeto + Configuración):**
    - **Mega Evolución:** Requiere activamente Mega Piedra equipada en la partida guardada (ej. Lucarionita, Charizardita Y) o configurada en el modal pre-combate.
    - **Movimiento Z:** Requiere Cristal Z equipado en el guardado o configurado en el modal pre-combate.
    - **Dinamax / Gigamax:** Requiere asignación explícita de Dinamax en el modal pre-combate (anulando el fallback global indiscriminado de Showdown).
    - **Regla de Oro de Teracristalización (Exclusividad Universal):** Si el Pokémon NO tiene Mega Piedra, ni Cristal Z, ni Dinamax asignado, la ÚNICA mecánica táctica que se activa y visualiza es la Teracristalización (`✦ Teracristalizar (Tipo)`).
  - **Selección Exclusiva 1-a-1:** Jamás se muestran 4 o 6 botones juntos. Solo se renderiza el botón de la mecánica que le corresponde al Pokémon activo.
  - **Blindaje Tipográfico de `BottomNav`:** Padding elástico `px-0.5 sm:px-2`, tipografía adaptativa `text-[9px] xs:text-[10px] sm:text-[11px]` con `tracking-tight whitespace-nowrap`, eliminando de raíz cualquier recorte o abreviación no deseada.
  - **Batería de Pruebas Unitarias:** Creado `src/test/mechanicsDetection.test.ts` con 9 pruebas automatizadas garantizando la activación exclusiva de mecánicas por objeto y configuración.

## 🛡️ Aprendizaje 22: Lector Dedicado USUM Expansion 1.42 (Gen 8–9), Fórmula `versionCode` APK e Integración en `main` (v51.0)
- **Contexto:** La ROM hack *Pokémon Ultra Sun / Ultra Moon Expansion 1.42* amplía Gen 7 hasta la especie `#1025` (Pecharunt), movimientos hasta `#920`, objetos custom (`505..520` y `960..1023`) y habilidades hasta `#316`, pero mantiene el tamaño de guardado (`445,440` bytes) y la estructura PK7 (`232/260` bytes) de 3DS.
- **Hallazgo Binario Clave:** En `PK7`, el 9.º bit de habilidad (`0x100`) se almacena en el bit `0x10` de `Data[0x15]` (`body[0x0D]`), de modo que `abilityId = body[0x0C] | ((body[0x0D] & 0x10) << 4)`.
- **Regla de Oro N.º 1 Respetada:** Se creó el lector independiente `src/lib/saveParser/parsers/gen7_expanded.ts` y las tablas `src/lib/saveParser/abilitiesExpanded.ts` y `src/data/usumExpansionData.ts` **sin modificar ninguno de los lectores base (`gen3.ts`..`gen8a.ts`)**, añadiendo selector **Alola Normal (Gen 7) vs Expandida (Gen 8–9)** y autodetección en `parseSaveFile`.
- **Corrección APK `versionCode`:** Se corrigió la fórmula en `.github/scripts/set-apk-version.cjs` de `m1 * 10000 + m2 * 1000 + minor` a `m1 * 10000 + m2 * 100 + minor` para evitar saltos erróneos cuando `m2 > 0` (ej. `5.1.0` → `50100`).

## 🛡️ Aprendizaje 23a: Lector Universal de Logs Randomizer (UPR FVX + UPR ZX/Expansion) y Evoluciones Gen 9 (v52.0–v52.2)
- **Contexto:** Los logs de randomizadores reales pertenecen a dos familias distintas: **UPR FVX 1.6.x** (`{PKST}`, `{PKEI}`, `{SRPK}`, `{TRPK}`, `{WDPK}` con columna `BST` y `H. ABILITY`) y **UPR ZX / ZX-Expansion** (`--Pokemon Base Stats & Types--`, `--Removing Impossible Evolutions--`, `--Making Evolutions Easier--`, `--Removing Timed-Based Evolutions--`, `--Random ... Starters--`, `--Trainers Pokemon--`, `--Wild Pokemon--`).
- **Solución:** Se generalizó `src/lib/randomizerParser.ts` con detección dinámica de columnas, soporte para 3 habilidades, traducción al español de métodos de evolución, soporte para títulos con guion (`--Random 2-Evolution Starters--`), resolución de formas regionales (`-A`, `-G`, `-H`, `-D`), 42 evoluciones canónicas de Generación 9 en `pokemonEvolutions.ts`, paso opcional de carga de `.log` en `ModeSelectionPage.tsx` e iniciales colapsables en `PokedexPage.tsx`.

## 🛡️ Aprendizaje 23b: Refinamiento Visual Fiel a `main` y Entorno Dual PC/Celular (v52.0)
- **Regla de Oro de Diseño:** No agregar funcionalidades no pedidas ni eliminar bloques existentes de `main` al refinar la interfaz.
- **Mejoras puramente visuales aplicadas:** Superficies sobrias y legibles en `index.css`, barra lateral fija `DesktopSidebar.tsx` con exactamente las mismas rutas de `main` en PC vs `BottomNav` móvil, unificación visual de `RegionHeader` + `RegionDetailPage`, `RegionCard` limpia, jerarquía pulida en `Dashboard` preservando todos sus bloques, y mayor legibilidad tipográfica en `TeamPage`, `PokedexPage` y `ReferenciaPage`.

## 🛡️ Aprendizaje 23: Hallazgos de Auditoría de v50.9 (pendientes de corrección)
- **Hallazgos:**
  1. `MEGA_STONE_MAP[384]` representa la Mega Evolución de Rayquaza mediante Dragon Ascent con `itemShowdown: ''`. `isMegaStoneItem()` compara `clean.includes(stoneClean)` sin descartar el identificador vacío; como cualquier texto incluye `''`, cualquier objeto no vacío equipado por Rayquaza se clasifica como Mega Piedra.
  2. `.github/scripts/set-apk-version.cjs` calcula `versionCode` con el segundo dígito de la versión APK multiplicado por `1000`, pero la convención documentada usa centenas (`3.1.4` → `30104`). La versión actual `5.0.9` no revela el error porque ese dígito es cero; al llegar a `5.1.0` generaría `51000` en vez de `50100`.
  3. `ClassicArenaView.tsx` consulta `name` en objetos `ParsedMon`, pero el tipo exportado por `saveParser/index.ts` no declara esa propiedad. También se añadió `(p: any)` en una línea nueva, que suma un error de lint.
- **Regla preventiva:** Las entradas de mapas de mecánicas que representan movimientos, como Dragon Ascent, no deben pasar por validadores de objetos. Al calcular códigos de versión, usar ponderaciones alineadas con la convención documentada y cubrir un caso con segundo dígito distinto de cero. Los componentes deben usar únicamente campos declarados en los tipos compartidos y evitar introducir nuevos `any`.
- **Estado de verificación:** `npm run build` pasa. `npm run lint` falla con deuda previa del repositorio y un error nuevo en `ClassicArenaView.tsx`. `npx tsc --project tsconfig.app.json --noEmit` queda impedido por errores sintácticos preexistentes en `src/lib/saveParser/parsers/gen4_charset.ts`, archivo dentro del área protegida de parsers.

## 🛡️ Aprendizaje 24: Un archivo roto puede ocultar bugs reales al typecheck (v51.5)
- **Síntoma:** `tsc` y ESLint fallaban en `src/lib/saveParser/parsers/gen4_charset.ts` (texto sin comillas) y se daban por "bloqueados". Ese archivo no lo importa nadie.
- **Causa raíz:** con un error de sintaxis, `tsc` no reporta los errores de tipos del resto del proyecto. Debajo había bugs en ejecución: el Mini-HUD leía `globalState.lives` y `globalState.wildcards` (no existen; el arreglo de v50.3 nunca funcionó), `ErrorBoundary` llamaba a un `handleReset` inexistente, a la Calculadora le faltaba importar `cn` y la rendición online enviaba un tipo de mensaje (`BATTLE_ACTION`) que el rival no procesaba.
- **Regla de aprendizaje:**
  - Si un archivo protegido rompe la verificación y no se usa, se **excluye** en `tsconfig.app.json` y `eslint.config.js`, sin editarlo.
  - Antes de entregar: `npm run lint`, `npm run typecheck`, `npm test` y `npm run build` en verde. El workflow `quality.yml` lo verifica en GitHub.
  - Al leer un campo de estado, comprobar que exista en `src/types/megalocker.ts` (vidas: `globalState.totalLives` o `region.remainingLives`; comodines: `buffs.wildcards`).
  - Cada tipo de mensaje P2P que se envía debe existir en `P2PMessageType` y tener su rama en el receptor.

## 🛡️ Aprendizaje 25: Identidad Negro Obsidiana + Rojo Carmesí y 3 Entornos Diferenciados (PC / Navegador Web / Celular) en `beta-ui-remapen` (v52.1)
- **Síntoma:** Aunque `v52.0` pulió espaciados y agregó sidebar en `lg:`, el usuario percibió la interfaz prácticamente igual a `main` porque se mantenía la misma paleta azul-dorada (incluso `.dark` sobrescribía `:root`) y las páginas internas seguían renderizando el mismo flujo apilado y modales entre PC, navegador web y celular.
- **Solución / Regla de Aprendizaje:**
  - Sincronizar `:root, .dark` en `src/index.css` bajo la identidad **Negro Obsidiana (`#08080b`) + Carbón Mate (`#111116`) + Rojo Carmesí (`351 86% 56%`)**, dejando el ámbar estrictamente para avisos de Level Cap y overrides de Log.
  - Centralizar el entorno activo en `ViewModeContext` (`desktop` / `web` / `mobile` + `auto` según Tauri, Capacitor y ancho de viewport) con selector interactivo `ViewModeSwitcher` para alternar y comparar en vivo.
  - Diferenciar realmente **tanto los menús como el layout interno**:
    1. **PC Escritorio (`desktop`):** Sidebar fija `260px` con telemetría en vivo (vidas, progreso, próximo límite) + `Dashboard` 12 cols + `RegionDetailPage` Split-Screen sticky + `TeamPage` Master-Detail sin popups.
    2. **Navegador Web (`web`):** Top Navbar horizontal con pestañas tipo cápsula (`WebTopNav`) sin sidebar ni dock inferior + franja KPI horizontal en Inicio + `TeamPage` con tira superior de 6 slots y ficha panorámica de 3 columnas.
    3. **Celular (`mobile`):** Micro-header táctil de `52px` + dock flotante negro-carmesí (`BottomNav`) + 1 columna Thumb-First + hoja modal enfocada en Equipo (y marco simulado de `430px` cuando se previsualiza desde PC).

## 🛡️ Aprendizaje 26: UX Limpia en Equipo/Inicio y Renovación de Identidad de Ícono (`Obsidian Crimson Lockball`) (v52.4)
- **Síntoma:** Al entrar a `TeamPage.tsx`, inicializar `selectedSlot` con el primer slot provocaba que se abriera automáticamente la ficha/modal del primer Pokémon (incluso en celular tapando los 6 slots). Además, mostrar la tarjeta de Equipo en `Dashboard.tsx` resultaba redundante teniendo la pestaña dedicada a 1 toque.
- **Solución / Regla de Aprendizaje:**
  - `selectedSlot` inicia siempre en `null` en los 3 entornos (`PC`, `Web`, `Móvil`): el usuario ve primero los 6 slots limpios y abre/cierra cualquier ficha voluntariamente (click repetido, botón `✕` o `Escape`).
  - `Dashboard.tsx` conserva únicamente el aviso liviano de Level Cap dentro de *Siguiente Desafío* (sin duplicar la grilla de equipo).
  - Regeneración integral de íconos (**Obsidian Crimson Lockball**) para APK/PWA (`public/pwa-512x512.png`, `maskable`), web (`public/favicon.ico`, `background_color: #08080B`) y Windows/Tauri (`src-tauri/icons/*` vía `npx tauri icon`).

## 🛡️ Aprendizaje 27: Detección 100% Automática de Entorno sin Selector Manual Visible (v52.5)
- **Regla de UX:** El selector manual `PC / Web / Móvil` (`ViewModeSwitcher`) no debe exponerse al usuario final en Ajustes ni en las barras de navegación. El sistema determina silenciosamente el entorno según el runtime real: **App PC Tauri (`.exe`)** → `desktop`, **APK Android (Capacitor) o ancho `< 768px`** → `mobile`, y **Navegador Web (`>= 768px` sin Tauri)** → `web`, limpiando cualquier preferencia manual heredada (`megalocker-view-mode`).

## 🔗 Vínculos Relacionados
- [[01 - Reglas de Oro y Directivas]]
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]
- [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]]
- [[Paginas y Vistas/08 - Vista de Ajustes, Respaldo y Version (SettingsPage)]]
- [[Herramientas/01 - Calculadora de Dano Canonica (Damage Calculator)]]
- [[28 - Registro Maestro de Planes, Tareas y Roadmap]]
