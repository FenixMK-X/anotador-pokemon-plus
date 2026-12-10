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
updated: 2026-12-04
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

> [!IMPORTANT]
> **Escala de prioridades (definida por el usuario, 2026-12-09):** cada tarea pendiente lleva una etiqueta **`P0`–`P10`**. **`P0` es la prioridad máxima** (se hace antes que cualquier otra cosa) y **`P10` la mínima**. Las tareas sin etiqueta todavía no tienen prioridad asignada por el usuario.

### 🔥 Prioridad P0
- [x] **`P0` · Rediseño del login *(hecho en v52.1)* y la pantalla de bienvenida adaptado a cada dispositivo (pedido del usuario, 2026-12-09):** la pantalla actual (`WelcomeAuthPage.tsx`, rama `beta-cloud-sync`) se ve sosa, genérica y pensada para PC; en celular es la misma tarjeta de escritorio apretada.
  - **Problemas detectados:** sin identidad Pokémon (parece un login genérico de cualquier app); en celular el título y la etiqueta "Local Multi-Cuenta" se parten en dos líneas, desaparece la explicación de las funciones y la opción más usada sin internet ("Iniciar sin cuenta") queda al final; jerga técnica visible ("Supabase", "Local Multi-Cuenta", número de versión destacado); los errores se muestran como avisos flotantes en vez de junto al campo.
  - **Celular (Android / APK):** pantalla completa sin tarjeta, marca compacta arriba con ilustración Pokémon, botones grandes en la zona del pulgar ("Jugar ahora" y "Iniciar sesión / Crear cuenta"), formulario en una hoja que sube desde abajo, teclado de correo, mostrar/ocultar contraseña, respeto de la muesca y la barra de gestos, y "Continuar como @usuario" si ya hubo sesión.
  - **PC:** dos columnas con un panel ilustrado grande (sprites animados, colores por región) y el formulario a la derecha, foco automático en el primer campo y Enter para enviar.
  - **Detección de dispositivo:** combinar el tamaño de pantalla, el tipo de puntero (táctil o mouse) y `Capacitor.isNativePlatform()` para el APK.
  - **Verificación:** capturas en 375×812 (celular), 768×1024 (tablet) y 1366×768 (PC); prueba de modo sin cuenta, cuenta local y errores.

### 🎲 Randomizer y Modos de Juego
- [ ] **Log obligatorio al iniciar un Randomlocke (propuesta 2026-12-04, pendiente de validación):** paso nuevo en `ModeSelectionPage.tsx` que pide el `.log` antes de empezar, muestra un resumen (juego, semilla, entrenadores, habilidades cambiadas), no deja avanzar sin un log válido y avisa si el juego del log no coincide con la región. El log sigue pudiendo reemplazarse después desde la Pokédex o Ajustes. Va en la rama de mejoras (no en `beta-cm-combat`). Ver [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]].


### 👥 Módulo de Equipo y Guardados (`/team`)
- [ ] *Fases de expansión futura documentadas para consulta en [[29 - Plan de Fases 2, 3 y 4 del Modulo de Equipo]]:*
  - Modo Dual de tarjetas tácticas completas.
  - Copiado atómico individual de sets Showdown.
  - Comparador de estadísticas Head-to-Head.
  *(Nota: El traspaso a combate ya funciona automáticamente vía storage. El botón adicional [⚔️ Ir a Combate] fue descartado por directiva explícita del usuario para preservar la cuadrícula simétrica de 3 columnas).*

---

### ⚔️ Módulo de Combate y Simulación Showdown (`/combat`)
> [!IMPORTANT]
> **Nueva dirección (2026-12-04, pendiente de validación):** combates con un amigo en un **servidor propio de Pokémon Showdown que solo se enciende cuando el usuario lo decide**, con el módulo de combate **apagado por defecto**. Plan completo en [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]]. Reemplaza al SDD original `SDD_COMBATE_P2P.md`.

- [ ] **Fase 0 – Prueba de concepto:** servidor Showdown local + túnel de Cloudflare + combate entre dos redes distintas.
- [ ] **Fase 1 – Combates básicos:** ya en la app (v51.7 combate apagado por defecto; v51.9 pestaña nueva para copiar el equipo y abrir Showdown oficial o el servidor propio). **Falta** el script `iniciar-combate.bat` (servidor + túnel).
- [ ] **Fase 2 – Formato "Megalocker" desde el log:** tipos, estadísticas y habilidades random reales, level cap y reglas del reto.
- [ ] **Decisión pendiente del usuario:** ¿mismo log para ambos jugadores o uno cada uno? *(La otra decisión ya se tomó: el motor propio y el bot se eliminaron en v51.9.)*

**Historial del módulo:**
- [x] **Eliminado en v48.4 y restaurado en rama aislada `beta-cm-combat` (v50.4):** Recuperación total del motor de simulación Showdown (`@pkmn/sim`), WebRTC P2P (`peerjs`), vistas Persona 5 Royal / Generacionales / Clásica, mecánicas avanzadas (Megas, Z, Dinamax, Tera), serializador packed y testing exhaustivo con los 4 testers (Maxi, Valeria, Tomás, Sofi).
- [x] **Reestructuración Integral del Motor Showdown e Interfaces (v50.5):** Solución raíz al cuelgue del bot Showdown en turnos 5-10, eliminación de overlay bloqueante "TAKE YOUR TIME", distribución canónica diagonal de HUDs sin tapar sprites, diseño de tarjetas de movimientos por tipo con categoría/poder/precisión/PP, enrutamiento de ClassicArenaView, y botones de Rendirse / Reiniciar.
- [x] **Unificación Exclusiva a la Interfaz Estándar Oficial Showdown y Purga Total de Temas Gimmick (v50.6):** Eliminación total de temas fragmentados (`persona5/`, `themes/`, `CombatThemeModal.tsx`), creación del HUD oficial `ShowdownLifeBar.tsx` (tarjeta oscura translúcida, PS numéricos y porcentajes exactos, badges minimalistas de Mega/G-Max/Tera), consolidación de `ClassicArenaView.tsx` como el único renderizador oficial, migración de `TERA_ICONS` a `mechanicsHelper.ts`, limpieza de caché local `megalocker-combat-theme` y aligeramiento del bundle.
- [x] **Blindaje del Canal de Órdenes en Práctica, Bot 6v6 y Layout Canónico Showdown (v50.7):** Corrección crítica en `handleSend` para modo práctica local, conexión del evaluador inteligente `computeSmartBotChoice(req)`, equipo bot completo 6v6, contenedor de arena centrado `max-w-[860px]` con grounding de plataformas, eliminación del recorte inferior de ataques con `grid-cols-2 grid-rows-2 h-full min-h-0`, e incorporación del rastreador oficial de 6 Pokéballs de equipo, género `♂`/`♀` y stat boosts en `ShowdownLifeBar`.
- [x] **Visibilidad Condicional de Mecánicas Tácticas y Corrección de BottomNav (v50.8):** Mecánicas (Mega, Z, Dinamax) mostradas estrictamente según objetos equipados, habilitando únicamente Teracristalización por defecto si no hay objetos. Ampliación de BottomNav a `max-w-[480px]` con distribución elástica para mostrar las 6 pestañas sin truncar Cementerio a "Cer".
- [x] **Detección Profunda de Objetos Equipados, Activación Exclusiva de Mecánicas y Blindaje Anti-Recorte en BottomNav (v50.9):** Inyección de `myTeam` en la arena, detección cruzada de Mega Piedras y Cristales Z por ID y Showdown, activación de Dinamax estrictamente bajo asignación explícita, y cumplimiento estricto de la regla de oro: si un Pokémon no tiene ninguna mecánica especial ni objeto equipado, ÚNICAMENTE se activa la Teracristalización (1 sola mecánica activa por turno). Blindaje tipográfico de `BottomNav` con `whitespace-nowrap` y padding elástico para pantallas desde 320px sin recortes.
- [x] **Corregir hallazgos de auditoría v50.9 (resuelto en v51.5):** Evitar que el mapeo de Dragon Ascent detecte cualquier objeto como Mega Piedra de Rayquaza; corregir la ponderación de `versionCode` para versiones APK con segundo dígito distinto de cero; quitar accesos a `ParsedMon.name` no declarados y no sumar nuevos `any` en `ClassicArenaView.tsx`. Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 23]] y [[30 - Auditorias de Codigo y Revision de Entregas]].

### 💡 Sugerencias del auditor para v50.9 *(aplicadas en v51.5)*
- **Separar objeto y movimiento para Rayquaza:** No tratar la entrada vacía de Dragon Ascent como nombre de objeto. La megaevolución de Rayquaza debe habilitarse por la condición del combate/movimiento correspondiente; agregar un caso negativo con un objeto normal equipado y un caso positivo con Dragon Ascent.
- **Alinear y validar `versionCode`:** Usar la ponderación documentada (`X * 10000 + Y * 100 + Z`) y verificar al menos `5.0.9 → 50009` y `5.1.0 → 50100`. Hacer que el script falle si no puede leer `APP_VERSION` o si no encuentra ambas propiedades Gradle para reemplazar.
- **Respetar el modelo `ParsedMon`:** Resolver especie y apodo con los campos ya declarados; no ampliar ni alterar los lectores base para acomodar esta vista. Tipar de forma explícita el Pokémon del `battleRequest` en lugar de introducir `any`.
- **Probar la lógica de producción:** Extraer la selección de mecánicas a una función pura compartida entre la arena y las pruebas. Así los tests verifican el mismo código que decide qué botón mostrar y pueden cubrir objetos normales, Rayquaza, mecánicas ya consumidas y configuraciones explícitas.
- **Desbloquear la verificación por separado:** Mantener documentado el error sintáctico preexistente de `gen4_charset.ts` como bloqueo del chequeo TypeScript; respetar la regla de parsers protegidos y verificar este cambio con una comprobación dirigida que no modifique esos lectores.

---

### 🛠️ Herramientas Tácticas (`Herramientas/`)
- [ ] Integrar filtro por tipo en la Calculadora de Daño para seleccionar movimientos más rápidamente.
- [ ] Visualizar sugerencias de coberturas ofensivas faltantes en el modal de la Matriz de Sinergia de Tipos (el cálculo ya existe en backend).

---

### 📱 PWA, Rendimiento y Persistencia
- [ ] Optimizar el code-splitting en `vite.config.ts` para reducir el tamaño del bundle principal y tiempos de carga inicial.
- [x] Exportación / importación de todos los datos de IndexedDB en archivo JSON (implementado en `SettingsPage.tsx` y `useMegalockerStorage.ts`).

---

## ✅ Planes y Tareas Terminadas (Changelog de Hitos)

### 📦 Versión 52.x (Diciembre 2026 - Rama `beta-cloud-sync`)

- [x] **v52.3 - Rama del login al día con `main` v51.9:**
  - Trae la pestaña Combate nueva (copiar equipo y abrir Showdown oficial o servidor propio), la eliminación del motor viejo y sus dependencias, el actualizador robusto (v51.8) y el combate apagado por defecto con la ruta `/combat` protegida.
  - Se conservan el login adaptado a cada dispositivo, la nube, los amigos y la barra lateral de PC.
  - Versión `52.3`, APK `5.2.3` (`50203`), Tauri `5.2.3`.

- [x] **v52.1 - `P0` Login adaptado a cada dispositivo (Rama `beta-cloud-sync`):**
  - **Celular (Android / APK):** `MobileAuthScreen.tsx` a pantalla completa, con Pokébola animada, iniciales de una región al azar, botones grandes en la zona del pulgar ("Jugar ahora" e "Iniciar sesión o crear cuenta") y formulario en una hoja inferior que se arrastra desde la cabecera, respeta la muesca y la barra de gestos, y se cierra con el botón "atrás" de Android.
  - **PC:** `DesktopAuthScreen.tsx` en dos columnas con panel ilustrado del color de la región y formulario con foco automático. **Tablet:** la misma tarjeta en una columna con campos grandes para el dedo.
  - **Formulario compartido (`AuthForm.tsx`):** errores junto al formulario en vez de avisos flotantes, mostrar/ocultar contraseña, autocompletado y teclado de correo correctos, y recuerda el último correo.
  - **Detección (`useDeviceProfile.ts`):** ancho, orientación, puntero táctil y `Capacitor.isNativePlatform()`, con tests.
  - Sin jerga técnica (se quitó "Supabase" y "Local Multi-Cuenta"); el estado de guardado se explica en lenguaje simple. Todo funciona sin internet: la Pokébola es un dibujo propio y los sprites desaparecen si no cargan.
  - Versión `52.1`, APK `5.2.1` (`50201`), Tauri `5.2.1`.

- [x] **v52.0 - Modo híbrido con Supabase listo para probar (Rama `beta-cloud-sync`):**
  - Integra los arreglos de v51.5 (`main`) con el login, la sincronización entre PC y celular, los amigos, las varias partidas y la barra lateral de PC (v51.1–v51.4).
  - **Seguridad:** amistades solo aceptables por quien recibe, permisos por columna en `friendships` y `profiles`, contraseñas locales con PBKDF2 (migración automática) y alta compatible con confirmación por correo.
  - **Modo híbrido documentado:** `AGENTS.md` y [[01 - Reglas de Oro y Directivas]] permiten Supabase como capa opcional; sin internet o sin configurar, la app funciona igual.
  - **Pendiente del usuario:** crear o elegir el proyecto de Supabase, ejecutar `supabase/schema.sql` y completar `.env` (ver `.env.example`). Hasta entonces la rama funciona en modo local.
  - Versión `52.0`, APK `5.2.0` (`50200`), Tauri `5.2.0`. Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 26]].

### 📦 Versión 51.x (Diciembre 2026)

- [x] **v51.1 - Rama experimental `beta-cloud-sync`: Login Offline-First (Supabase), Amigos y UI Dual PC / Celular:**
  - Esquema SQL con RLS (`supabase/schema.sql`), cliente opcional `src/lib/supabase.ts`, `AuthContext.tsx`, `cloudSync.ts` y `friendsService.ts`.
  - Aislamiento multi-cuenta en IndexedDB (`megalocker-db-<userId>`) y vista `/friends` con código de amigo `ML-XXXX`, solicitudes y progreso en vivo.
  - Navegación dual diferenciada: `DesktopSidebar.tsx` fija en PC (`>= 1024px`) y `BottomNav` flotante exclusiva en celular/tablet (`< 1024px`).
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 25]].
- [x] **v51.9 - Combate en Pokémon Showdown y eliminación del motor viejo (pedido del usuario):**
  - La pestaña Combate ya no abre el simulador propio: ahora muestra tu equipo, lo copia en formato Showdown (con las habilidades del log del randomizer), deja elegir **Showdown oficial** o **Nuestro servidor** (link del anfitrión), abre la sala, comparte el link y explica cómo importar el equipo y desafiar en *Custom Game*.
  - **Eliminado:** `@pkmn/sim`, `@pkmn/dex`, `@pkmn/client`, `@pkmn/data`, `@pkmn/protocol`, `@pkmn/randoms`, `peerjs`, `components/combat/`, `useCombatP2P.ts`, `LocalBattleEngine.ts`, `smartBot.ts`, `battleTypes.ts`, `mechanicsHelper.ts`, `toPackedShowdownFormat` y sus tests. La pestaña Combate pasa a pesar ~10 kB.
  - Interruptor de Ajustes renombrado a "Combate con amigos (Showdown)". Tests nuevos de `combatLinks.ts`.
  - Versión `51.9`, APK `5.1.9` (`50109`), Tauri `5.1.9`. Ver [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]].

- [x] **v51.8 - Actualizador robusto y título correcto del release:**
  - **Bug encontrado al publicar v5.1.7:** `build-exe.yml` ponía el título fijo "Megalocker Tracker v4.2.8" en el release `latest` y, como termina después del APK, pisaba el título correcto. El aviso de actualización leía la versión de ese título y no habría avisado nunca.
  - El actualizador ahora toma la versión de los archivos `Megalocker-Tracker-vX.Y.Z.apk` (el más alto) y descarga ese mismo archivo; el título queda solo como respaldo. Test con el caso real.
  - `build-exe.yml` usa la versión de `src-tauri/tauri.conf.json` para el título.
  - Versión `51.8`, APK `5.1.8` (`50108`), Tauri `5.1.8`.

- [x] **v51.7 - Combate apagado por defecto en `main` (pedido del usuario):**
  - La pestaña Combate solo aparece si se activa en Ajustes (`enableCombat === true`); antes venía encendida para todos.
  - La ruta `/combat` redirige al inicio si el combate está apagado.
  - Texto del interruptor actualizado (ya no menciona los temas Persona 5 / Generacionales, purgados en v50.6).
  - Sirve además como primera prueba real del aviso de actualización automática (5.1.6 → 5.1.7).
  - Versión `51.7`, APK `5.1.7` (`50107`), Tauri `5.1.7`.

- [x] **v51.6 - Actualización automática del APK de Android:**
  - Al abrir el APK, la app consulta el release `latest` de GitHub y, si hay una versión mayor, muestra un aviso con "Descargar" (`AppUpdatePrompt.tsx` + `appUpdater.ts`). Se instala encima y las partidas se conservan.
  - El botón de Ajustes busca la actualización en el APK; en la web sigue forzando el Service Worker.
  - APK de prueba de cualquier rama con etiquetas `apk-*` (pre-release), traído desde `beta-cloud-sync`.
  - `localStorage` en memoria para los tests (Node 26 lo deja vacío) y 8 tests nuevos del actualizador.
  - **Pendiente del usuario:** el aviso solo funciona si los releases son públicos (repo público o repo aparte solo para descargas). Ver [[Infraestructura y Build/02 - Workflow de Android APK (GitHub Actions y Capacitor)]].
  - Versión `51.6`, APK `5.1.6` (`50106`), Tauri `5.1.6`.

- [x] **v51.5 - Saneamiento de calidad en `main`: bugs ocultos, auditoría v50.9 y verificación automática:**
  - **Verificación completa:** `gen4_charset.ts` (sin uso y con un error de sintaxis preexistente) se excluyó de `tsc` y ESLint sin modificarlo. Con eso `tsc` llega a **0 errores**, `lint` a **0 errores** y aparecieron bugs reales que estaban ocultos.
  - **Bugs corregidos:**
    - Mini-HUD: vidas vacías y comodines siempre en 0 (leía campos inexistentes de `globalState`).
    - Pantalla de error: el botón `Recargar Aplicación` no hacía nada.
    - Calculadora de Daño: faltaba importar `cn` (rompía el selector del equipo rival del randomizer), grupo `Objetos Generales` vacío y objeto del rival oculto (`heldItem` → `item`, también en `BattleItem.tsx`).
    - Guardados nativos (Android): fecha de modificación en 0 (`FileInfo.mtime`).
    - **Combate online:** al rendirse se enviaba `BATTLE_ACTION`, que el rival nunca procesaba; ahora se envía `FORFEIT` y el rival ve que ganó.
  - **Auditoría v50.9 cerrada:** falso positivo de Mega Piedra con Rayquaza (con test de regresión), `ParsedMon.name` y comparación de nombres vacíos en `ClassicArenaView.tsx`, y los 30 `any` del módulo de combate reemplazados por tipos del protocolo (`src/lib/showdown/battleTypes.ts`).
  - **Zona protegida:** solo se exportó el tipo `PokemonData` en `saveParser/index.ts` (los lectores gen6–gen8a ya lo importaban); ningún lector cambió.
  - **Rendimiento:** carga diferida del Mini-HUD (~690 kB menos en cada pantalla).
  - **APK:** `set-apk-version.cjs` falla si no puede leer `APP_VERSION` o las propiedades de Gradle.
  - **Calidad continua:** nuevo workflow `.github/workflows/quality.yml` (lint, tipos, tests y build en cada push a `main`/`beta*` y en cada PR) y script `npm run typecheck`.
  - **Limpieza:** `.env` deja de versionarse (`.env.example` documenta las variables); scripts y textos temporales de la raíz eliminados; `pkhex/`, `pkhex.zip`, `scratch/` y `dist_test/` dejan de versionarse; se eliminó `src/lib/testSim.ts` (sin uso y sin compilar).
  - Versión `51.5`, APK `5.1.5` (`50105`), Tauri `5.1.5`. Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 24]].

- [x] **v51.0 - Integración en `main` de Combate (`beta-cm-combat`) y USUM Expansion 1.42 (`beta-usum-expansion`):**
  - Fusión completa del módulo de combate Showdown/P2P (`beta-cm-combat`) y del lector independiente `gen7_expanded.ts` con catálogo Pokédex `#899..#1025`, selector **Alola Normal (Gen 7) vs Expandida (Gen 8–9)** y corrección de `versionCode` APK (`5.1.0` / `50100`).
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 22]] y [[03 - Lectores de Partidas (Save Parsers)]].

### 📦 Versión 50.x (Octubre 2026; v50.4–v50.9 en rama `beta-cm-combat`)

- [x] **v50.9 - Detección Profunda de Objetos Equipados y Activación Exclusiva de Mecánicas (Rama `beta-cm-combat`):**
  - Inyección de `myTeam` en la arena y detección de Mega Piedras / Cristales Z por objeto equipado; Teracristalización como única mecánica por defecto.
  - Blindaje anti-recorte de `BottomNav` desde 320px y versionado dinámico del APK en GitHub Actions.
  - Con hallazgos de auditoría abiertos: ver [[30 - Auditorias de Codigo y Revision de Entregas]].

- [x] **v50.8 - Visibilidad Condicional de Mecánicas Tácticas y Corrección de BottomNav:**
  - Filtrado dinámico de la barra de mecánicas en `ClassicArenaView`: Mega Evolución, Movimiento Z y Dinamax solo aparecen si el Pokémon activo porta el objeto habilitador.
  - La Teracristalización (Gen 9) es la única mecánica activa y visible por defecto cuando no se poseen objetos especiales.
  - Ampliación de `BottomNav.tsx` a `max-w-[480px] sm:max-w-xl` con slots elásticos `flex-1 min-w-0`, eliminando el corte que dejaba "Cementerio" como "Cer".
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 20]].

- [x] **v50.7 - Blindaje del Canal de Órdenes en Práctica, Bot 6v6 y Layout Canónico Showdown:**
  - Resolución del bug de despacho en `handleSend` que impedía enviar elecciones en combates de práctica offline.
  - Conexión del motor inteligente `smartBot.ts` con selección no bloqueante de movimientos, Megas, Z-Moves, Tera y force switch.
  - Expansión del equipo del bot a 6 Pokémon competitivos balanceados (Charizard-Y, Garchomp, Gengar, Blastoise, Tyranitar, Venusaur).
  - Escenario acotado en contenedor `max-w-[860px] mx-auto` con plataformas de combate grounded y proximidad auténtica de batalla.
  - Resolución definitiva del recorte de botones de ataque: cuadrícula `grid-cols-2 grid-rows-2 h-full min-h-0` autocalibrada al espacio disponible.
  - Enriquecimiento de `ShowdownLifeBar` con el rastreador icónico de 6 Pokéballs de equipo (activas, debilitadas, con estado), género y modificaciones de estadísticas.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 19]].

- [x] **v50.6 - Unificación Exclusiva a la Interfaz Oficial Showdown y Purga de Temas Gimmick:**
  - Purga radical de todas las carpetas y componentes de temas alternativos (`persona5/`, `themes/`, `CombatThemeModal.tsx`) que generaban layouts deformados, tipografías rotas y elementos visuales disonantes.
  - Creación de `ShowdownLifeBar.tsx` con diseño fiel a Pokémon Showdown: tarjeta oscura estilizada, barras fluidas verde/amarillo/rojo, PS exactos + porcentaje, estados oficiales (`QUE`, `PAR`, `TOX`, etc.) y distintivos limpios (`★ MEGA`, `♦ G-MAX`, `✦ TERA`).
  - Estandarización de `ClassicArenaView.tsx` como la única arena de combate activa con grilla de movimientos por tipo elemental y banquillo nítido.
  - Desacoplamiento de `TERA_ICONS` en `mechanicsHelper.ts` y purga preventiva de `megalocker-combat-theme` en `localStorage`.
  - Verificación total: 17/17 tests passing en Vitest, compilación limpia sin advertencias y reducción de 64 kB en el bundle.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 18]].

- [x] **v50.5 - Reestructuración Integral del Motor Showdown y Modernización de Interfaces (Rama `beta-cm-combat`):**
  - **Estado:** Implementado, simulado de extremo a extremo y verificado (`tsc` ✅ 0 errores, `test` ✅ 17/17 pasando, `build` ✅ en 26s).
  - **Entrega Integral:**
    - **Bot IA Inteligente (`smartBot.ts`):** Elimina el error crítico `[Invalid choice] Can't move: You need a teampreview response` y los bloqueos por PP agotado. Selecciona ataques válidos, ejecuta `forceSwitch` inteligente por % de vida y arma mecánicas especiales dinámicamente.
    - **Test de Simulación Completa 6v6 (`fullSimulation.test.ts`):** Combate completo automatizado de 6 Pokémon contra 6 Pokémon ejecutado en 584ms con 0 cuelgues, 0 errores y ganador legítimo.
    - **Eliminación Total de Pantallas Negras Bloqueantes:** Sustituido el modal `absolute inset-0 bg-black/60` ("TAKE YOUR TIME..." / "Esperando al rival...") en `P5ArenaView`, `GenerationalArenaView` y `ClassicArenaView` por una elegante píldora flotante top-center no intrusiva con animaciones de turno 100% visibles.
    - **Distribución Canónica Diagonal de HUDs y Sprites:** Reubicación de la barra del rival en Top-Left y la barra del jugador en Bottom-Right en todos los temas (`BW`, `HGSS`, `XY`, `SM`, `SV`, `Cyberpunk`, `Universal` y `P5`). Cero colisiones con los sprites en móviles y pantallas grandes.
    - **Rediseño de Tarjetas de Movimientos y Banco Pokémon:** Tarjetas con gradientes cromáticos oficiales por tipo elemental, badges de categoría física/especial/estado, indicadores de Poder/Precisión y contador dinámico de PP en tiempo real. Cajón de cambios con barras de salud fluidas y datos de estado.
    - **Controles de Combate en Cabecera:** Nuevos botones de `[🔄 Reiniciar]` (recomienza la batalla contra el bot al instante) y `[🏳️ Rendirse]` (regreso limpio al lobby).
  - Versión de app subida a `50.5` en `src/lib/version.ts`, APK mapeada a `5.0.5` (`50005`) y Tauri a `5.0.5`.

- [x] **v50.4 - Restauración Integral del Motor de Combate Showdown y Vistas Tácticas en `beta-cm-combat`** *(los temas Persona 5 y Generacionales se purgaron después, en v50.6)*:
  - Creación y checkout de rama aislada `beta-cm-combat` garantizando la integridad de `beta` y `main`.
  - Recuperación completa del motor `@pkmn/sim`, `@pkmn/dex`, `@pkmn/client` y P2P WebRTC (`peerjs`).
  - Restauración de todas las interfaces de combate: Arena Persona 5 Royal (`P5ArenaView`), HUDs Generacionales (HGSS, BW, XY, SunMoon, Terastal, Universal), y Arena Clásica.
  - Soporte de mecánicas de combate (Megas, Movimientos Z, Gigamax/Dinamax, Teracristal) y serializador packed (`toPackedShowdownFormat`).
  - Keyframes y animaciones de batalla en `src/index.css`.
  - Enrutamiento `/combat` en `GameModeRouter.tsx`, enlace en `BottomNav.tsx` y switch en `SettingsPage.tsx`.
  - 100% de tests unitarios aprobados (12/12) y build de producción verificado con los 4 testers (Maxi, Valeria, Tomás, Sofi).
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 16]].

- [x] **v50.3 - Uso Interactivo de Tickets y Comodines en Mini-HUD:**
  - Integración completa de `RouletteWheel` y `WildcardFlipModal` en el Mini-HUD flotante.
  - Corrección de clave `tickets.normal`.
  - Chip interactivo en la cabecera y botón dedicado en la botonera táctica para gastar tickets (Normal, Premium, God) o voltear cartas misteriosas de UniLocke con procesamiento atómico de recompensas sin abandonar el emulador.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 15]].

- [x] **v50.2 - Sincronización Dinámica de Región en Mini-HUD Gamer:**
  - Persistencia reactiva de la región visualizada (`localStorage.setItem('megalocker-active-region', regionId)`) en `RegionDetailPage.tsx`.
  - Incorporación de selector desplegable interactivo de región en `MiniHudContent.tsx` (`📍 Johto`, `📍 Kanto`, etc.) con sincronización instantánea de combates, level caps y jefes sin salir del emulador.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 14]].

- [x] **v50.1 - Modo Overlay Flotante / Mini-HUD Gamer para Emuladores:**
  - Soporte triple para superposición: Document Picture-in-Picture nativo Always-on-Top (`pipManager.ts`), ventana pop-up desacoplada en `/hud` (`OverlayHudPage.tsx`) y widget flotante arrastrable in-app (`HudLauncherButton.tsx`).
  - Panel táctico centralizado con vidas/recursos, selector de transparencia (100%/85%/65%), alerta del siguiente rival con fueguito animado y level cap, botón de victoria en 1 click, barras de vida exactas de los 6 Pokémon, advertencias `⚠️ Cap`, y acceso directo a la Calculadora de Daño.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 13]].

- [x] **v50.0 - Estabilidad Total de Scroll y Activación con Fueguito del Siguiente Combate:**
  - Eliminación del tirón y salto de scroll al marcar combates con `hasAutoScrolledRef` y limpieza de hash en `RegionDetailPage.tsx`.
  - La pantalla permanece 100% estática en el combate interactuado.
  - Distintivo táctico con fueguito encendido animado (`🔥 Siguiente`) y resplandor dorado activo en la tarjeta del siguiente rival en `BattleItem.tsx`.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 12]].

### 📦 Versión 49.x (Octubre 2026)

- [x] **v49.9 - Corrección de Alcance de newBattles en Marcado de Combates:**
  - Corrección de `ReferenceError: newBattles is not defined` en `useMegalockerStorage.ts` declarando `newBattles` en el alcance superior de `toggleBattleComplete`.
  - Marcado y desmarcado de combates 100% operativo con reversión atómica de premios.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Error 10]].

- [x] **v49.8 - Reversión Atómica de Recompensas al Desmarcar Combates (Unilocke y Megalocke):**
  - Implementación de modelo `rewardGranted` en `Battle` para rastreo exacto de premios asignados.
  - Desasignación automática de Tickets (Normal, Premium, God y Campeón) en Megalocke al desmarcar combate o pulsar 'Deshacer'.
  - Desasignación automática de Comodines y Vidas recuperadas en Unilocke al desmarcar combate o pulsar 'Deshacer'.
  - Notificaciones en toast informando qué recompensa fue retirada.
  - Protección contra saldo negativo si el usuario ya consumió el premio en la ruleta antes de desmarcar.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 11]].

- [x] **v49.7 - Eliminación de Círculo Residual en Modal de Equipo:**
  - Remoción definitiva del contenedor de resplandor elíptico en `TeamPage.tsx` que provocaba un artefacto visual de disco sólido cortando la tarjeta de detalles del Pokémon.
  - Mayor nitidez, contraste y rendimiento en escritorio y móviles sin consumo innecesario de GPU.

- [x] **v49.6 - Corrección de Alcance Léxico para spriteId en Equipo Activo:**
  - Corrección de `ReferenceError: spriteId is not defined` en `TeamPage.tsx` declarando `let spriteId: number = 0;` en el ámbito superior de la función de renderizado de slots.
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Error 9]].

- [x] **v49.5 - Lector Universal de Randomizer UPR y Capa de Superposición Táctica (Overlay):**
  - **Lector Modular Tolerante:** Analizador universal para UPR que extrae {PKST} (stats/habilidades), {PKEI} (evos), {SRPK} (starters), {LVLC} (level caps) y {TRPK} (742 entrenadores) sin fallar si los salvajes no cambiaron (`Wild Pokemon: Unchanged`, ej: `Rojo.gba.log`).
  - **Superposición Táctica sin Modificar Balance:** La dificultad calculada (+50%) se preserva de forma canónica; el log superpone las especies, movimientos y habilidades de los rivales directamente en `RegionDetailPage` y `DamageCalculatorModal`.
  - **Selector de Equipo Rival en Calculadora:** Permite seleccionar individualmente cualquiera de los Pokémon del equipo del rival del log (ej: Brock con Geodude, Rhyhorn, Aron, Lileep, Onix) cargando especie, nivel y habilidad.
  - **Sprites Reales en Equipo Activo:** La cuadrícula de equipo en `TeamPage` ahora renderiza el sprite real del Pokémon con un mini-distintivo de Pokéball en la esquina inferior.
  - **Distinción de Modos al Inicio:** Selección inicial ampliada para que tanto Megalocke como Unilocke puedan configurar su variante (Nuzlocke clásico vs Randomlocke con Log).
  - Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 10]].

- [x] **v49.4 - Perfeccionamiento Maestro de Tabla 18x18, React Portals, Route Tracker y Atajos Globales (Rama `beta`):**
  - **Estado:** Implementado según SDD maestro (`sdd_plan_maestro_integral_v49_4.md`) y verificado (`tsc` ✅ 0 errores, `test` ✅ 4/4 pasando, `build` ✅).
  - **Entrega Integral:**
    - **Solución Raíz de Stacking Context:** Eliminado `z-10` de `<main>` en `Layout.tsx` y montados los modales críticos (`TeamWeaknessMatrixModal`, `DamageCalculatorModal` y `WildcardFlipModal`) directamente en `document.body` mediante `createPortal`, con padding inferior `pb-28 sm:pb-16`. Cero solapamientos posibles con `BottomNav` (`z-50`).
    - **Tabla 18x18 Pro:**
      - Cabecera fija (`sticky top-0 bg-[#0d1322] z-20`) con mini-sprites oficiales de PokéAPI, apodo del Pokémon y badges de tipos elementales.
      - Columna de tipos fija (`sticky left-0 bg-[#090d16] z-10 border-r border-white/10`) para navegación horizontal fluida.
      - Interactividad con resaltado de fila activa al hacer clic (`selectedType`) con borde y fondo resaltado.
    - **Botón "Cargar Rival Pendiente" en Calculadora de Daño:**
      - Mapeo canónico exhaustivo (`BOSS_ACES_BY_ID` en `src/data/bossAces.ts`) de Pokémon insignia y niveles para los 8 líderes, alto mando y campeones de las 8 generaciones.
      - Botón de 1-click `[⚔️ Cargar Rival: Líder (Especie)]` en la columna de Defensor que configura al instante la especie y nivel correspondiente.
    - **Atajos de Teclado Globales (PC):**
      - Teclas `1`, `2`, `3`, `4`, `5` para saltar instantáneamente entre Inicio, Región/Regiones, Pokédex, Equipo y Cementerio.
      - Tecla `Espacio` en la vista de región para tildar el siguiente combate importante pendiente.
    - **Rastreador de Rutas y Encuentros Nuzlocke (Route Tracker):**
      - Pestaña `[🗺️ Rutas de Captura (Nuzlocke)]` en `RegionDetailPage.tsx`.
      - Catálogo exhaustivo de rutas canónicas por región (`src/data/regionRoutes.ts`).
      - Checklist interactivo (`RegionRoutesTracker.tsx`) con estados (`Disponible`, `Capturado`, `Fallido`, `Dupe`), buscador en tiempo real, registro de especie con sugerencias del Pokédex y persistencia offline instantánea en `localStorage`.
    - **Celebración de Victoria con Confeti:**
      - Animación de confeti triunfal (`canvas-confetti`) disparada al vencer al Campeón de la región.
  - Versión de app subida a `49.4` en `src/lib/version.ts`, APK mapeada a `4.9.4` (`40904`) y Tauri a `4.9.4`.

- [x] **v49.3 - Corrección Crítica de Render en Pedestales de Equipo (Rama `beta`):**
  - **Estado:** Corregido de forma inmediata y verificado (`test` ✅ 4/4 pasando, `build` ✅).
  - **Corrección:**
    - Subsanado el error `ReferenceError: monPkm is not defined` al renderizar los pedestales de Pokéballs con partidas cargadas en `TeamPage.tsx`. Se enlazaron correctamente los tipos elementales reales (`monTypes`) preservando las píldoras visuales de tipos bajo el apodo.
  - Versión de app subida a `49.3` en `src/lib/version.ts`, APK mapeada a `4.9.3` (`40903`) y Tauri a `4.9.3`.

- [x] **v49.2 - Refinamiento Integral de Equipo, Sinergia Ofensiva y Calculadora Táctica (Rama `beta`):**
  - **Estado:** Implementado según SDD maestro (`sdd_plan_maestro_equipo_tactica_ux.md`) y verificado (`tsc` ✅ 0 errores, `test` ✅ 4/4 pasando, `build` ✅).
  - **Entrega Integral de Funcionalidades Tácticas y UX:**
    - **Pestaña de Cobertura Ofensiva en Matriz de Sinergia:** Incorporada vista interactiva `[⚔️ Ofensiva]` en `TeamWeaknessMatrix.tsx` exponiendo los 18 tipos elementales, conteo de efectividad supereficaz (ej. 14/18 cubiertos), avatares de los Pokémon que aportan cada cobertura y aviso de puntos ciegos ofensivos.
    - **Traspaso Inteligente a la Calculadora de Daño:** Al abrir la calculadora desde la ficha de cualquier Pokémon (`[🧮 Calc]`), se transfieren automáticamente su nivel real y accesos directos de 1-click a sus 4 ataques aprendidos, además de nuevos chips de filtro rápido por tipo elemental en el catálogo de ataques.
    - **Ergonomía de Capas y Eliminación de Solapamiento:** Elevados los modales de Sinergia y Calculadora a `z-[100]` con contenedor `overflow-y-auto` y margen inferior seguro, eliminando cualquier interferencia de la barra de navegación flotante (`BottomNav`).
    - **Des-truncado de Ataques:** Eliminada la restricción de 70px en la ficha de Pokémon en `TeamPage.tsx`, permitiendo leer movimientos completos como 'Danza Espada' o 'Terremoto'.
    - **Detector de Sobre-Nivel (Overlevel Warning) y Level Cap:** Cabecera de equipo sincronizada con el combate importante pendiente (`🎯 Límite: Nv. X - Nombre Líder`) y alertas visuales en pedestales y ficha si un Pokémon supera dicho nivel.
    - **Píldoras de Tipos en Pedestales:** Visualización instantánea de los tipos elementales de cada miembro del equipo en la vitrina de Pokéballs.
  - Versión de app subida a `49.2` en `src/lib/version.ts`, APK mapeada a `4.9.2` (`40902`) y Tauri a `4.9.2`.

- [x] **v49.1 - Perfeccionamiento Visual y Corrección 3D del Comodín Misterioso (Rama `beta`):**
  - **Estado:** Implementado según validación de capturas de usuario y verificado (`tsc` ✅ 0 errores, `test` ✅ 4/4 pasando, `build` ✅).
  - **Entrega Integral del Modal de Comodín:**
    - **Eliminación Total de Ghosting 3D:** Erradicado el sangrado donde los destellos (`Sparkles`) y el signo (`❓`) de la cara frontal se transparentaban detrás del premio ("Revivir Pokémon" y "Captura Extra"). Se implementó opacidad dinámica condicional (`opacity-0 pointer-events-none`) al revelar, reverso 100% opaco (`bg-slate-900`) y soporte multiplataforma de `WebkitBackfaceVisibility`.
    - **Resolución de Colisión de Capas (`z-index`):** Elevado el modal a `z-[100]` con contenedor `overflow-y-auto` y `pb-16 sm:pb-8`, garantizando que la barra de navegación inferior flotante (`BottomNav` en `z-50`) no oculte ni obstruya los botones de acción ("Guardar para más tarde").
    - **Botón de Cierre Profesional:** Sustituido el texto plano e informal "Cerrar" por un botón circular flotante `[✕]` con desenfoque glassmorphism y micro-interacción `active:scale-90`.
    - **Claridad Didáctica para Principiantes (Tomás):** Incorporados subtítulos descriptivos debajo del nombre de cada premio (`Revivir Pokémon`, `Captura Extra`, `Huevo Random`, `Pokémon Shiny`), detallando exactamente qué hace y dónde se utiliza cada comodín.
    - **Ergonomía de Botones de Acción:** Botones centrados con ancho máximo controlado (`max-w-xs mx-auto`) y separación táctil cómoda.
  - Versión de app subida a `49.1` en `src/lib/version.ts`, APK mapeada a `4.9.1` (`40901`) y Tauri a `4.9.1`.

- [x] **v49.0 - Rediseño Integral de Alertas, Toasts y Recompensas (Rama `beta`):**
  - **Estado:** Implementado según SDD maestro (`sdd_plan_sistema_alertas_y_recompensas.md`) y verificado (`tsc` ✅ 0 errores, `test` ✅ 4/4 pasando, `build` ✅).
  - **Entrega Integral del Sistema de Notificaciones:**
    - **Ubicación ergonómica `top-center`:** Reubicación de Sonner a la parte superior central de la pantalla, evitando colisiones con la barra inferior flotante (`BottomNav`) en celular y manteniendo simetría en PC.
    - **Consolidación de recompensas:** Reemplazo de los 3 toasts simultáneos de victoria por una única alerta estructurada e informativa (`¡Combate superado! • Recompensas: ...`) que mantiene el botón `[Deshacer]` 100% visible y accesible.
    - **Estilo Glassmorphism Nativo:** Configuración de Sonner con `theme="dark"`, fondo `bg-slate-900/95 backdrop-blur-xl`, bordes suaves `border-white/10` y sombra profunda `shadow-2xl`.
    - **Limpieza de Toaster:** Eliminado `<Toaster />` residual de Radix en `App.tsx` para dejar un único motor de notificaciones.
    - **Claridad de Premios:** Estandarización de recompensas en Ruleta (`TicketsPage.tsx`) y Comodines (`WildcardFlipModal.tsx`) indicando inventario y eliminando emojis duplicados.
  - Versión de app subida a `49.0` en `src/lib/version.ts`.

### 📦 Versión 48.x (Septiembre–Octubre 2026)

- [x] **v48.9 - Corrección de Orden Canónico de Combates, Auto-Scroll y Mejoras UX (Rama `beta`):**
  - **Estado:** Implementado según SDD maestro (`sdd_plan_correccion_combates_y_ux_roles.md`) y verificado (`tsc` ✅ 0 errores, `test` ✅ 4/4 pasando, `build` ✅).
  - **Corrección Fundamental (Bug del Campeón):**
    - Causa: IndexedDB devuelve `getAll('battles')` ordenado alfabéticamente por `keyPath: 'id'`, provocando que `kanto-champion` (Blue) quedara en el índice 0 antes de `kanto-gym-1` (Brock).
    - Solución: Implementado `sortBattlesCanonical` en `src/data/initialData.ts` y aplicado en todos los accesos de `useMegalockerStorage.ts`. Nuevo test unitario de regresión en `src/test/battleOrder.test.ts`.
  - **Segunda Vuelta por Roles de Usuario:**
    - **Maxi (Speedrunner):** Auto-scroll suave centrado directo a la tarjeta del combate pendiente al pulsar `[Ir a Batalla]` en Dashboard (`#next-battle`); insignia `[⚡ Siguiente]` y borde activo dorado en `BattleItem.tsx`.
    - **Sofi (Móvil):** Barra de filtros pegajosa translúcida (`sticky top-14 z-20 backdrop-blur-xl bg-background/85`) en `RegionDetailPage.tsx` con margen de scroll seguro (`scroll-mt-28`).
    - **Valeria (Diseño):** Refinamiento visual en checkboxes, contrastes y micro-interacciones táctiles `active:scale-95`.
    - **Tomás (Principiante):** Etiqueta explícita `Nv. Límite: X` para clarificar la regla de Level Cap; estado vacío enriquecido con celebración al completar todos los combates de la sección.
  - Versión de app subida a `48.9` en `src/lib/version.ts`.

- [x] **v48.8 - Rediseño Integral de Interfaz, Safe-Areas y Experiencia Táctica (Rama `beta`):**
  - **Estado:** Implementado según SDD maestro (`sdd_rediseño_interfaz_general.md`), validado con 6 personalidades de usuario y verificado (`tsc` ✅ 0 errores, `test` ✅ 2/2, `build` ✅).
  - **Entrega Integral por Personalidades:**
    - **Valeria (UI/UX Purista):** Reemplazo de botones flotantes superpuestos por cabecera unificada (`AppHeader` en `Layout.tsx`), contenedor adaptativo responsive expandido de `max-w-lg` a `max-w-5xl` en desktop, barras de desplazamiento nativas reemplazadas por scrollbars delgadas y translúcidas de tema oscuro (`::-webkit-scrollbar` en `index.css`).
    - **Maxi (Speedrunner / Apurado):** Tarjeta "🎯 Siguiente Desafío" en el Dashboard con botón 1-click directo al combate pendiente y nivel cap; filtros rápidos de combates en `RegionDetailPage.tsx` (`[Todos]`, `[Pendientes]`, `[Líderes]`, `[Liga Pokémon]`).
    - **Tomás (Principiante / "Si no entiendo me voy"):** Renombrado de pestaña ambigua "Referencia" a "Pokédex" en la barra inferior (`BottomNav.tsx`); insignia y resplandor `[📍 En curso]` en la tarjeta de la región activa en `RegionsPage.tsx`.
    - **Sofi (Jugadora Mobile):** Protección contra notch/isla dinámica (`pt-[env(safe-area-inset-top)]`) y barra de gestos inferior (`bottom-[max(1rem,calc(env(safe-area-inset-bottom)+0.75rem))]`); eliminación de dobles botones "Volver" redundantes en `RegionHeader.tsx` y `TicketsPage.tsx`.
    - **Marcos & Lucía (Estratega & Offline Data):** Chip tranquilizador de persistencia local offline ("100% Offline • Guardado local en tu dispositivo IndexedDB"); armonización de buscadores con botón `[✕]` en `NaturesPage.tsx` y `AbilitiesPage.tsx`.
  - Versión de app subida a `48.8` en `src/lib/version.ts`.

- [x] **v48.7 - Mejora Integral UX, SEO, Accesibilidad y Rendimiento (Rama `beta`):**
  - **Estado:** Implementado según SDD aprobado y verificado (`tsc` ✅ 0 errores, `test` ✅ 2/2, `build` ✅).
  - **Entrega por Roles de Usuario y Sistemas:**
    - **El Apurado y Atolondrado:** Botón de acción `[Deshacer]` (Undo) interactivo en toasts de combate y descuento de vidas (`RegionDetailPage.tsx`). Botón de limpieza rápida `[✕]` en el buscador de Pokédex (`PokedexPage.tsx`).
    - **El Amante del Diseño:** Reemplazo del `window.confirm()` nativo del navegador en `GraveyardPage.tsx` por un `AlertDialog` estilizado en glassmorphism y tema de advertencia/peligro.
    - **El que si no entiende se va:** Guía expandible e interactiva de rutas de guardado por emulador (PC: mGBA/MelonDS, Android: MyBoy/Pizzaboy/DraStic, Consolas: Checkpoint/JKSV) en `TeamPage.tsx`. Explicación explícita de "Dificultad Marco (+50% Niveles)" en `ModeSelectionPage.tsx`. Modal interactivo de "Guía rápida del Reto" (`¿Cómo funciona?`) en `Dashboard.tsx`.
    - **SEO & Accesibilidad:** Corrección de viewport restrictivo (`user-scalable=no`) por viewport accesible estándar en `index.html`. Metadatos OpenGraph, Twitter Cards y Structured Data Schema.org (`SoftwareApplication` en JSON-LD). Limpieza de metadatos residuales de plantilla.
    - **Rendimiento:** *Code-splitting* con `React.lazy()` y `Suspense` para `DamageCalculatorModal` y `TeamWeaknessMatrixModal` en `TeamPage.tsx`, reduciendo el bundle de Equipo en ~137 kB.
  - Versión de app subida a `48.7` en `src/lib/version.ts`.


- [x] **v48.6 - Calidad y Estética: rama `beta` (fixes de lint, CSS corrupto, accesibilidad y estados vacíos):**
  - **Estado:** Implementado y verificado (`build` ✅, `test` 2/2 ✅, `lint` limpio en `src/` salvo parser intocable).
  - **Entrega:**
    - **Bug real corregido:** `SettingsPage.tsx` llamaba `useRef` después de un `return` temprano (violación de las Reglas de Hooks de React). Movido antes del guard de carga.
    - Eliminados 6 `no-explicit-any` en `nativeSaveManager.ts`, `fileAccess.ts` (nuevo tipo `FileInfo`), `TeamWeaknessMatrix.tsx`, `DamageCalculatorModal.tsx`, `PokedexPage.tsx` y `SettingsPage.tsx`; `prefer-const` en `showdown/serializer.ts`; catch vacío en `ErrorBoundary.tsx`. **No se tocó `src/lib/saveParser/` (Regla de Oro #1).**
    - **Bug real de CSS corregido:** `src/index.css` tenía un bloque duplicado y corrupto (comentario sin cerrar que "comía" ~135 líneas de CSS duplicado + llave `}` sin balancear al EOF). Se eliminó el bloque muerto y se dejó `.cv-auto` en un `@layer utilities` correcto.
    - Eliminados archivos huérfanos en la raíz que rompían el lint: `fetch_en.mjs`, `fetch_en_abs.mjs`, `index_old.ts`, `old_utils.ts`.
    - **Accesibilidad:** `aria-label`/`aria-current` en botones solo-icono (Ajustes, nav inferior, perder vida, usar buff, cerrar modales de Sinergia/Calc. Daño/Reglas/Guardados, limpiar equipo, cerrar ficha) y tarjeta del comodín con `role="button"` + teclado. Foco visible global para navegación por teclado en `index.css`.
    - **Estética/UX:** estados vacíos pulidos y consistentes en Equipo, Cementerio y Regiones (ilustración + copy + CTA); micro-interacciones `active:scale-95` en nav y botones clave.
    - **Regla de Oro nueva:** `REGLAS_DE_ORO.md` §8 (Build/Lint limpios obligatorios + sincronización brain-código).
  - Versión de app subida a `48.6` en `src/lib/version.ts`; APK `4.8.6` (versionCode `40806`) y Tauri `4.8.6`.
  - Trabajo realizado en rama `beta` para no comprometer `main` hasta validación del usuario.

- [x] **v48.5 - Limpieza del Brain: eliminación de documentación del Motor de Combate (ya eliminado en v48.4):**
  - **Estado:** Implementado y verificado (0 referencias rotas).
  - **Entrega:**
    - Eliminación de nodos del brain que documentaban el motor de combate inexistente: `02 - Sistema de Combate y Showdown`, carpeta `Combate Avanzado/`, `12 - Protocolo de Red P2P y Sincronizacion WebRTC`, `06 - Mecanicas Especiales y Tablas de Referencia`, carpeta `Mecanicas/`, `Combat Engine & Showdown Flow.canvas` y `SDD_COMBATE_P2P.md` (raíz).
    - Ajuste de `05 - Arquitectura y Persistencia` (quitada referencia a `@pkmn/sim` & `@pkmn/dex` y diagrama de flujo de combate eliminado).
    - Ajuste de `15 - Formula Matematica de Dano y Calculo de Estadisticas` (referencia ahora a la Calculadora de Daño del módulo de Equipo).
    - Eliminación del nodo `22 - Serializador Packed de Showdown` (refería a `mechanicsHelper.ts` / `@pkmn/sim`, ya inexistentes).
    - Limpieza de wikilinks rotos `[[02 - Sistema de Combate y Showdown]]`, `[[06 - ...]]`, `[[12 - ...]]`, `[[Combate Avanzado/...]]` y `[[Mecanicas/...]]` en todo el grafo (543 archivos, 0 huérfanos).
    - Ajuste del MOC (`00 - Hub Principal`): se quitó la sección vacía de Mecánicas y la sección 13 se reorientó a Fórmula de Daño.
    - Limpieza del canvas `Megalocker Knowledge Map` (quitados nodos de combate, mecánicas y P2P).
  - Versión de app subida a `48.5` en `src/lib/version.ts`.

- [x] **v48.4 - Eliminación Completa del Motor y Módulo de Combate** *(revertido en v50.4 dentro de la rama `beta-cm-combat`)*:
  - **Estado:** Implementado por solicitud del usuario y verificado (`0 errores`).
  - **Entrega:**
    - Eliminación de todo el código de simulación de batallas Showdown (`LocalBattleEngine.ts`, `mechanicsHelper.ts`, `testSim.ts`, `engine.test.ts`).
    - Eliminación completa de la UI de combate (`CombatPage.tsx`, `src/components/combat/`), temas (Persona 5, Generational, Classic), HUDs y P2P hook (`useCombatP2P.ts`).
    - Desinstalación de librerías `@pkmn/sim`, `@pkmn/dex`, `@pkmn/client`, `@pkmn/protocol`, `@pkmn/randoms`, `@pkmn/data` y `peerjs`, reduciendo el bundle de la aplicación en ~10 MB.
    - Limpieza de rutas (`/combat`), navegación inferior (`BottomNav`) y toggle de ajustes (`SettingsPage`).
    - Preservación limpia del exportador de texto de Showdown (`toShowdownFormat` en `serializer.ts`) para la vista de Equipo (`TeamPage.tsx`).
  - Ver [[01 - Reglas de Oro y Directivas]].

- [x] **v48.3 - Restauración del Diseño Original de Equipo y Apertura Ergonómica de Ficha:**
  - **Estado:** Implementado según solicitud del usuario y verificado con compilación limpia (`0 errores`).
  - **Entrega:**
    - Restauración completa del diseño original centrado de la vitrina 3x2 de Pokéballs sobre pedestales con apodos y niveles.
    - La tarjeta de detalle ahora se despliega de forma fluida **debajo** de la cuadrícula, eliminando por completo el desplazamiento brusco y evitando que las Pokéballs queden ocultas bajo la barra inferior.
    - Conector triangular dinámico en el borde superior de la tarjeta que apunta automáticamente a la columna del Pokémon seleccionado.
    - Inclusión de controles de navegación rápida `[← Anterior]`, `[Siguiente →]`, botón de cierre explícito `[X]`, matriz compacta de movimientos 2x2 y padding inferior anti-solapamiento (`pb-36`).
  - Componente: `src/pages/TeamPage.tsx` | Ver [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]].

- [x] **v48.2 - Ergonomía Táctica y Rediseño Master-Detail de Equipo (TeamPage):**
  - **Estado:** Implementado y verificado con compilación limpia en Vite (`0 errores`).
  - **Entrega:**
    - Arquitectura responsiva Master-Detail en desktop (`max-w-6xl` en `Layout.tsx`): selector de miembros a la izquierda con sprites reales, apodos, especies, tipos y barras de vida; panel de inspección fijo a la derecha sin saltos bruscos de pantalla ni empujes verticales.
    - Eliminación total del solapamiento con la barra de navegación inferior (`BottomNav`) mediante distribución horizontal en PC y padding inferior de 144px (`pb-36`).
    - Navegación rápida y fluida con botones `[← Anterior]`, `[Siguiente →]` y botones de acceso directo a slots (1 a 6).
    - Modo Dual: alternador entre vista de Ficha/Inspector y Cuadrícula táctica de 6 tarjetas completas simultáneas (`localStorage` persistido).
    - Copiado individual de sets Showdown (`[📋 Set]`) y apertura de Calculadora de Daño con el Pokémon atacante preconfigurado.
  - Componentes: `src/pages/TeamPage.tsx`, `src/components/Layout.tsx`.

- [x] **v48.1 - Conclusión del Rediseño Táctico de Equipo (TeamPage) y Documentación de Fases:**
  - **Estado:** Aprobado y finalizado por el usuario.
  - **Entrega:** Pantalla de equipo con vitrina interactiva de pedestales de Pokéballs, cabecera simétrica de 3 columnas (`Sinergia`, `Calc Daño`, `Showdown`), sanitización defensiva, consola de stack trace en `ErrorBoundary.tsx` y eliminación de botones redundantes.
  - **Documentación de Fases Futuras:** Detalladas en [[29 - Plan de Fases 2, 3 y 4 del Modulo de Equipo]] para futura referencia.
  - Componente: `src/pages/TeamPage.tsx` | Ver [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]].

- [x] **v48.0 - Especificación Técnica de Fases en Obsidian:**
  - Creación del nodo maestro de especificación [[29 - Plan de Fases 2, 3 y 4 del Modulo de Equipo]].
  - Conexión del grafo de conocimiento con 0 huérfanos.

### 📦 Versión 47.x (Septiembre 2026)

- [x] **v47.9 - Registro y Documentación de Fases del Rediseño Táctico:**
  - Registro pormenorizado en Obsidian de las Fases del Rediseño Táctico de Equipo.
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
- [[23 - Sistema de Importacion y Exportacion de Equipos (Showdown Text vs SAV)]]
- [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]]
- [[29 - Plan de Fases 2, 3 y 4 del Modulo de Equipo]]
