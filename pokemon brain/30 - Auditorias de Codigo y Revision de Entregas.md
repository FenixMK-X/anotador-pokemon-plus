---
title: Auditorías de Código y Revisión de Entregas
tags:
  - megalocker
  - auditoria
  - supervisor
  - revision
  - calidad
type: index
updated: 2026-10-09
status: active
---

# 🛡️ Auditorías de Código y Revisión de Entregas

Registro cronológico de las revisiones supervisor/auditor sobre el código entregado en cada versión. Cada auditoría documenta: alcance, verificación ejecutada, hallazgos confirmados y recomendaciones pendientes.

- Bitácora de aprendizajes derivada: [[04 - Bitacora de Errores y Aprendizajes]]
- Tareas pendientes derivadas: [[28 - Registro Maestro de Planes, Tareas y Roadmap]]

---

## 📋 Auditoría v50.9 — Commits `5b5a00da` y `a9f6de4a` (rama `beta-cm-combat`)

**Auditor:** Devin (rol supervisor/auditor)
**Alcance:** Detección de mecánicas por objeto equipado, versionado dinámico del APK (`set-apk-version.cjs` + `build-apk.yml`), bump a `APP_VERSION = '50.9'`.

### ✅ Verificación ejecutada

| Check | Resultado |
|---|---|
| `npm run build` | ✅ Pasa (solo warnings) |
| `npm run test` | ✅ 9 archivos, 26/26 tests (incluye los 9 nuevos de `mechanicsDetection.test.ts`) |
| `npm run lint` | ❌ 36 errores / 10 warnings — 35 de deuda previa `no-explicit-any` + **1 nuevo** en `ClassicArenaView.tsx` |
| `npx tsc --noEmit` | Bloqueado por errores sintácticos **preexistentes** en `src/lib/saveParser/parsers/gen4_charset.ts` (área protegida) |

### 🔴 Hallazgos confirmados

**1. `isMegaStoneItem()` — falso positivo para Rayquaza**
`MEGA_STONE_MAP[384]` (Mega Evolución de Rayquaza) usa `itemShowdown: ''` porque Dragon Ascent es un movimiento, no un objeto. La comparación `clean.includes(stoneClean)` con `stoneClean === ''` devuelve `true` para cualquier texto → **cualquier objeto equipado por Rayquaza se clasifica como Mega Piedra**.
- Archivo: `src/lib/showdown/mechanicsHelper.ts` (~línea 326)
- Verificado con test ad-hoc (`src/test/temp_edge.test.ts`, archivo temporal).

**2. `versionCode` mal ponderado en `set-apk-version.cjs`**
La fórmula `m1*10000 + m2*1000 + minor` produce `51000` para web `51.0`, pero la convención documentada es `X*10000 + Y*100 + Z` → `50100`. Con la versión actual `50.9` → `50009` sale correcto por casualidad (`m2 = 0`).
- Archivo: `.github/scripts/set-apk-version.cjs:15`

**3. Acceso a propiedad no declarada `ParsedMon.name`**
`ClassicArenaView.tsx` (~línea 209) usa `slotMon.name`, pero la interfaz `ParsedMon` (`src/lib/saveParser/index.ts:12`) no la declara — solo `nickname`, `species`, etc. Además introduce un nuevo `(p: any)` que suma un error de lint.
- Efecto runtime: `(slotMon.name || '')` degrada a `''` → `includes('')` = `true` → **falso positivo en el matching de `matchingParsedMon`**.

### ⚠️ Bloqueo preexistente (no introducido por estos commits)

`src/lib/saveParser/parsers/gen4_charset.ts:2` contiene `HGM, HGF` **sin comillas** dentro del array de strings de ~2474 chars — rompe el parseo de TypeScript y ESLint. Es la causa raíz de que `tsc` completo no sirva como verificación. Archivo en área protegida de parsers (Regla de Oro #1): requiere corrección autorizada por el usuario.

### 💡 Recomendaciones del auditor

1. **Separar objeto y movimiento para Rayquaza:** filtrar entradas con `itemShowdown`/`name` vacíos antes de comparar en `isMegaStoneItem()`; la Mega de Rayquaza debe habilitarse por la condición del combate/movimiento (Dragon Ascent). Agregar test negativo (objeto normal) y positivo (Dragon Ascent).
2. **Alinear `versionCode`:** usar `X*10000 + Y*100 + Z`; validar `5.0.9 → 50009` y `5.1.0 → 50100`. Hacer que el script falle si no puede leer `APP_VERSION` o no encuentra las propiedades Gradle.
3. **Respetar el modelo `ParsedMon`:** resolver especie/apodo solo con campos declarados; no ampliar lectores base. Tipar el Pokémon del `battleRequest` en lugar de `any`.
4. **Probar la lógica de producción:** extraer la selección de mecánicas a una función pura compartida entre la arena y los tests.
5. **Desbloquear verificación por separado:** documentar el error de `gen4_charset.ts` como bloqueo; verificar con chequeo dirigido que no modifique parsers protegidos.

### 📌 Estado

- Registrado en [[04 - Bitacora de Errores y Aprendizajes#Aprendizaje 23]]
- **Resuelto en v51.5** (`main`): Rayquaza con test de regresión, `ParsedMon.name`, tipos del módulo de combate y validación de `versionCode`. El bloqueo de `gen4_charset.ts` se resolvió excluyéndolo de `tsc`/ESLint sin modificarlo (`tsc` en 0 errores).

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[04 - Bitacora de Errores y Aprendizajes]]
- [[28 - Registro Maestro de Planes, Tareas y Roadmap]]
