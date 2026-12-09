# 📜 Reglas de Oro y Directivas del Proyecto

#reglas-de-oro #directivas #inmutabilidad #versionado

Este nodo contiene las normas inviolables de ingeniería para el desarrollo en **Megalocker Tracker**. Cualquier agente de IA debe adherirse estrictamente a estas pautas.

---

## 🔒 Regla de Oro N° 1: Inmutabilidad de Lectores Base
> **Los lectores base de las generaciones 3 a 8, incluidos `gen8.ts` y `gen8a.ts`, son absolutamente intocables.**
> La única excepción histórica permitida fue el byte `form`, debidamente documentado.

- **Ubicación:** `src/lib/saveParser/parsers/`
- **Estado:** Congelados desde el 21 de agosto de 2026.
- **Vínculo relacionado:** [[03 - Lectores de Partidas (Save Parsers)]]

---

## 📋 Regla de Oro N° 2: SDD Obligatorio
> **Todo cambio no trivial exige Software Design Document (SDD): planificar antes de ejecutar, delimitar alcance y riesgos, y verificar el resultado.**
- Detallar causas raíz y archivos afectados antes de modificar código.

---

## 🏷️ Regla de Oro N° 3: Versionado Único y Centralizado
> **Cada entrega al usuario debe incrementar `APP_VERSION` en `src/lib/version.ts`.**
- La versión vive en **un solo lugar**: `src/lib/version.ts`.
- Se muestra en Ajustes (`SettingsPage.tsx`) importando la constante.
- Nunca hardcodear la versión en otros archivos.

---

## 📝 Regla de Oro N° 4: Formato de Commits
> **Los commits deben ser concisos, identificar al autor (ej. `Antigravity (IA)`) y ser informados en el chat.**
- Formato: `<Mensaje conciso del cambio>` + salto de línea + `Autor: Antigravity (IA)` (Ver `REGLAS_DE_COMMITS.md`).

---

## 🤖 Regla de Oro N° 5: Modo Autoavance
- Se activa con la frase *"activa el modo de autoavance"*.
- Tras aprobar el plan inicial (SDD), la IA ejecuta todas las tareas, corrige errores y resuelve dudas sin interrupciones hasta completar la entrega.

---

## 🚫 Regla de Oro N° 6: Restricción de APK y Tauri
> **NO tocar workflows de APK (`.github/workflows/build-apk.yml`) ni Tauri (`src-tauri/tauri.conf.json`) salvo que el usuario lo ordene explícitamente en el prompt.**
- Solo cuando el usuario diga *"actualiza el apk"* o *"sube la versión de tauri/exe"*, se procederá a sincronizar esas versiones.

---

## 🧠 Regla de Oro N° 7: Consulta Obligatoria de Obsidian y Registro de Planes
> **En CADA sesión y antes de ejecutar cualquier cambio, el agente DEBE consultar la bóveda de Obsidian (`pokemon brain/`).**
- **Consulta previa:** Revisar [[01 - Reglas de Oro y Directivas]], [[04 - Bitacora de Errores y Aprendizajes]] y [[28 - Registro Maestro de Planes, Tareas y Roadmap]] para no repetir errores pasados ni generar regresiones.
- **Sincronización de planes:** Al completar tareas o ante nuevos requerimientos, actualizar siempre [[28 - Registro Maestro de Planes, Tareas y Roadmap]] (marcando ítems completados o agregando al backlog).

---

## 🌐 Directiva Offline Primero (Modo Híbrido)
- La aplicación **debe funcionar 100% sin internet**: modo invitado, cuentas locales y partidas en IndexedDB / `localStorage`.
- **Supabase está permitido como capa opcional** (decisión del usuario, 2026-12-09) para login, sincronización entre PC y celular y amigos. Si no está configurado o no hay conexión, nada se bloquea.
- La seguridad de la nube vive en `supabase/schema.sql` (RLS + permisos por columna). Ver [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 26]].
- No agregar otras bases de datos remotas sin pedirlo al usuario.
- **Vínculo relacionado:** [[05 - Arquitectura y Persistencia]]
