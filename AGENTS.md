# AGENTS.md — Reglas del proyecto

## Reglas de Oro (OBLIGATORIAS)

Las reglas completas están en [`REGLAS_DE_ORO.md`](REGLAS_DE_ORO.md) y son de cumplimiento obligatorio:

1. Los lectores base de las generaciones 3 a 8, incluidos `gen8.ts` y `gen8a.ts`, son absolutamente intocables; la única excepción es el byte `form`, con su cambio documentado explícitamente.
2. Todo cambio no trivial exige SDD: planificar antes de ejecutar, delimitar alcance y riesgos, y verificar el resultado.
3. Cada entrega al usuario debe incrementar `APP_VERSION` en `src/lib/version.ts`.

## Versionado (OBLIGATORIO)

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

## Notas del proyecto

- App 100% offline: **no** reinstalar ni re-agregar Supabase ni ninguna base de datos remota. El usuario lo rechazó explícitamente.
- Datos persistidos localmente (IndexedDB vía `src/hooks/megalockerDb.ts`).
