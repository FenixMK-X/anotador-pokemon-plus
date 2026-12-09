# AGENTS.md — Reglas del proyecto

## Reglas de Oro (OBLIGATORIAS)

Las reglas completas están en [`REGLAS_DE_ORO.md`](REGLAS_DE_ORO.md) y son de cumplimiento obligatorio:

1. Los lectores base de las generaciones 3 a 8, incluidos `gen8.ts` y `gen8a.ts`, son absolutamente intocables; la única excepción es el byte `form`, con su cambio documentado explícitamente.
2. Todo cambio no trivial exige SDD: planificar antes de ejecutar, delimitar alcance y riesgos, y verificar el resultado.
3. Cada entrega al usuario debe incrementar `APP_VERSION` en `src/lib/version.ts`.
4. Los commits deben ser concisos (ej: "Cambio en módulo X"), identificar al autor (ej: Antigravity o Usuario) y ser informados en el chat. (Ver `REGLAS_DE_COMMITS.md`).
5. **Modo Autoavance:** (Mantiene el SDD inicial). Al activarlo con "activa el modo de autoavance", tras aprobar el plan, el agente ejecutará toda la tarea, resolverá preguntas (yes/all) y corregirá errores de forma 100% autónoma sin interrumpir al usuario. Se desactiva con "desactivar modo autoavance".

## Versionado (OBLIGATORIO)

Cada vez que se haga una actualización del sistema (cualquier cambio de código, funcionalidad, diseño o corrección que se entregue al usuario), se DEBE actualizar el número de versión de la app.

### Cómo funciona

- La versión vive en **un solo lugar**: `src/lib/version.ts` (`APP_VERSION`).
- La versión se muestra al final de la página de **Ajustes** (`src/pages/SettingsPage.tsx`), en la línea "Megalocker Tracker vX.Y".
- **Nunca** hardcodear la versión en otro archivo: importar siempre `APP_VERSION` desde `@/lib/version`.


Cada vez que se haga una actualización del sistema (cualquier cambio de código, funcionalidad, diseño o corrección que se entregue al usuario), se DEBE actualizar el número de versión de la app.

### Cómo funciona

- La versión vive en **un solo lugar**: `src/lib/version.ts` (`APP_VERSION`).
- La versión se muestra al final de la página de **Ajustes** (`src/pages/SettingsPage.tsx`), en la línea "Megalocker Tracker vX.Y".
- **Nunca** hardcodear la versión en otro archivo: importar siempre `APP_VERSION` desde `@/lib/version`.

### Regla de incremento

- Partimos desde la versión **15.8**.
- Cambios menores (fixes, ajustes de UI, texto): incrementar el decimal → `15.8` → `15.9` → `16.0`.
- Cambios grandes (nuevas secciones, refactors mayores): puede saltar el número entero a criterio → `15.8` → `16.0`.

### Checklist al entregar una actualización

1. Editar `src/lib/version.ts` y subir `APP_VERSION`.
2. Verificar que Ajustes muestra la nueva versión (se actualiza solo, porque importa la constante).
3. No hace falta tocar `SettingsPage.tsx` salvo que cambie el formato del texto.
4. **Si es la APK**: Actualizar la versión mapeada en `.github/workflows/build-apk.yml`.

### Regla de incremento para la APK (NUEVO)
- Al subir la versión web (ej. `31.2` a `31.3`), también se debe subir la versión del APK en `.github/workflows/build-apk.yml`.
- Equivalencia: la versión web `XX.Y` se mapea a la APK como `X.X.Y`. Por ejemplo: web `31.2` → APK `3.1.2`. Web `31.4` → APK `3.1.4`.
- **Salto de versión:** Cuando la web pasa de `31.9` a `32.0`, la APK pasa a `3.2.0` (y su versionCode será `30200`).
- Hay que actualizar tanto el `versionName` (ej. `"3.1.4"`) como el `versionCode` (incrementarlo, ej. `30104`).

### Regla de incremento para PC / .EXE (NUEVO)
- Al subir la versión web (ej. `32.5`), también se debe subir la versión del ejecutable en `src-tauri/tauri.conf.json`.
- Equivalencia: la versión del `.exe` **es exactamente la misma que la del APK** (`X.X.Y`). Por ejemplo: web `32.5` → Tauri `"3.2.5"`.

## Notas del proyecto

- **Modo híbrido (decisión del usuario, 2026-12-09):** Supabase está **permitido y es opcional** para login, sincronización entre PC y celular y amigos (rama `beta-cloud-sync`). La app **debe seguir funcionando 100% sin internet y sin Supabase configurado** (modo invitado y cuentas locales). Ninguna pantalla puede exigir conexión para jugar.
- Las claves van en `.env` (no versionado; ver `.env.example`). El esquema y la seguridad (RLS y permisos por columna) viven en `supabase/schema.sql`. No agregar otras bases de datos remotas sin pedirlo al usuario.
- Datos persistidos localmente (IndexedDB vía `src/hooks/megalockerDb.ts`).

## Memoria Central y Aprendizaje (Obsidian: `pokemon brain/`)

El proyecto cuenta con una bóveda de Obsidian en la raíz: `pokemon brain/`.

1. **Consulta Obligatoria Continua:** Antes de ejecutar cualquier tarea, SDD o plan, el agente DEBE consultar SIEMPRE la bóveda (especialmente `pokemon brain/01 - Reglas de Oro y Directivas.md`, `pokemon brain/04 - Bitacora de Errores y Aprendizajes.md` y `pokemon brain/28 - Registro Maestro de Planes, Tareas y Roadmap.md`) para evitar regresiones y no repetir errores pasados.
2. **Aprendizaje Continuo:** Cada vez que se resuelva un bug, se descubra una particularidad del sistema o se aprenda una nueva lección, el agente debe actualizar `pokemon brain/04 - Bitacora de Errores y Aprendizajes.md` vinculándolo con los nodos correspondientes.
3. **Seguimiento Maestro de Planes:** El agente debe mantener sincronizado `pokemon brain/28 - Registro Maestro de Planes, Tareas y Roadmap.md`, actualizando en cada entrega los planes concluidos y registrando los pendientes.

## Modo gstack (GTK)

Cuando el usuario diga **"GTK"**, **"gstack"**, o **"modo gstack"**, activar el modo gstack siguiendo las instrucciones en [`GSTACK_MODE.md`](GSTACK_MODE.md). Las instrucciones detalladas de cada skill están en `C:\Users\Mrhux\OneDrive\Documentos\GitHub\gstack` (leer el `SKILL.md` de la carpeta del skill específico al activarlo).

