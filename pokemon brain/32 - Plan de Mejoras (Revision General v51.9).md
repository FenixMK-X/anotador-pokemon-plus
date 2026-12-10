---
title: Plan de Mejoras (Revisión General v51.9)
tags:
  - megalocker
  - plans
  - mejoras
  - calidad
type: plan-doc
updated: 2026-12-10
status: pending-validation
---

# 🧭 Plan de Mejoras (Revisión General v51.9)

#megalocker #plans #mejoras #calidad

> [!IMPORTANT]
> **ESTADO: PROPUESTA PARA LEER.** Nada de esto está empezado. El usuario lo lee y decide qué se hace, en qué orden y con qué prioridad (escala `P0` máxima – `P10` mínima, ver [[28 - Registro Maestro de Planes, Tareas y Roadmap]]).
> Las prioridades de abajo son **sugeridas** por Claude, no asignadas.

Revisión hecha sobre `main` v51.9 (y la rama del login `beta-cloud-sync` v52.3) el 2026-12-10.

---

## 📋 Resumen

| # | Mejora | Esfuerzo | Riesgo | Prioridad sugerida |
|---|---|---|---|---|
| 1 | Llave de firma propia para el APK | Medio | Alto si no se hace | P1 |
| 2 | Proteger `main` en GitHub (solo con chequeo en verde) | Bajo | Bajo | P2 |
| 3 | Compilar APK/EXE solo cuando cambia la versión | Bajo | Bajo | P2 |
| 4 | Pantalla de partidas (después del login) adaptada a celular | Medio | Bajo | P2 |
| 5 | Tests de vidas, recompensas y respaldos | Medio | Bajo | P3 |
| 6 | Recordatorio y respaldo automático antes de actualizar | Bajo | Bajo | P3 |
| 7 | Limpiar el release `latest` y mostrar novedades en el aviso | Bajo | Bajo | P3 |
| 8 | Dar de baja el Supabase viejo de Lovable | Bajo | Bajo | P3 |
| 9 | Quitar dependencias y restos que ya no se usan | Bajo | Bajo | P4 |
| 10 | Cargar menos al abrir la app (dividir datos pesados) | Medio | Medio | P4 |
| 11 | Sprites también sin internet | Medio | Bajo | P5 |
| 12 | Partir los archivos gigantes | Alto | Medio | P5 |
| 13 | Ordenar el brain (2.785 notas, muchas desactualizadas) | Medio | Bajo | P7 |
| 14 | Detalles menores (lint, archivo muerto de Gen 4) | Bajo | Bajo | P9 |

Además quedan las **funcionalidades ya planeadas** (sección F), que no son mejoras de calidad sino cosas nuevas.

---

## 🔐 A. Seguridad y distribución (ahora que el repo es público)

### 1. Llave de firma propia para el APK — sugerida P1
- **Problema:** los APK se firman con `.github/keys/debug.keystore`, que ahora es **público**. Cualquiera puede descargar esa llave y firmar un APK falso que Android aceptaría como "actualización" de Megalocker.
- **Propuesta:** crear una llave de publicación nueva, guardarla como *secret* de GitHub (no en el repo) y que `build-apk.yml` firme con ella. Sacar `debug.keystore` del repo.
- **Costo para el usuario:** al cambiar la llave, Android no deja instalar encima de la versión vieja. Hay que **exportar un respaldo, desinstalar una vez e instalar la nueva**. Después, las actualizaciones automáticas siguen igual.
- **Rama sugerida:** `mejoras-distribucion`.

### 2. Proteger `main` en GitHub — sugerida P2
- **Problema:** hoy cualquier agente (Claude o Naty) puede subir directo a `main`. Así llegaron a `main` los hallazgos de la auditoría v50.9 sin corregir.
- **Propuesta:** activar *branch protection* en `main`: solo se aceptan cambios que pasen el workflow `quality.yml` (lint, tipos, tests y build). Opcional: exigir Pull Request.
- **Lo hace el usuario** en GitHub → Settings → Branches (Claude puede dejar la guía paso a paso).

### 8. Dar de baja el Supabase viejo de Lovable — sugerida P3
- El historial público contiene la clave pública (`publishable`) de un proyecto de Supabase de la época de Lovable. No es una clave secreta, pero si ese proyecto ya no se usa conviene **borrarlo o rotar la clave** desde su panel.

---

## 📦 B. Publicación y actualizaciones

### 3. Compilar APK/EXE solo cuando cambia la versión — sugerida P2
- **Problema:** cada subida a `main` compila APK y EXE, aunque solo cambie documentación. Eso vuelve a publicar la misma versión y contradice la Regla de Oro §6.
- **Propuesta:** que `build-apk.yml` y `build-exe.yml` corran solo si cambió `src/lib/version.ts` (o al subir una etiqueta `release-*`).

### 7. Limpiar el release `latest` y mostrar novedades — sugerida P3
- **Problema:** el release `latest` acumula **39 archivos (635 MB)** de versiones desde la 4.4.
- **Propuesta:** dejar solo las últimas 3 versiones (o un release por versión `vX.Y.Z` más el `latest`). Escribir las notas de cada versión en el release y mostrarlas en el aviso "Nueva versión".

### 6. Respaldo antes de actualizar — sugerida P3
- Las actualizaciones automáticas conservan los datos, pero un cambio de llave (punto 1) o volver a una versión vieja obliga a desinstalar y se pierden las partidas.
- **Propuesta:** en el aviso de actualización, un botón "Exportar respaldo primero"; y un recordatorio en Ajustes si pasaron más de 7 días sin respaldo.

---

## ⚡ C. Rendimiento y peso

### 9. Quitar dependencias y restos sin uso — sugerida P4
- `vite-plugin-node-polyfills`: se agregó para el simulador de combate, que ya no existe; el código no usa `Buffer` ni `process`. Quitarlo achica el bundle (hay que verificar el build).
- `puppeteer` (dependencia de desarrollo): en cada compilación de GitHub descarga un Chrome completo; no lo usa ningún script.
- `lovable-tagger` y la carpeta `.lovable/`: restos de Lovable.
- `bun.lock` y `bun.lockb` junto a `package-lock.json`: dos gestores de paquetes a la vez; GitHub usa npm.

### 10. Cargar menos al abrir la app — sugerida P4
- El bloque principal pesa ~455 kB, y los datos de objetos (~450 kB) y Pokédex (~175 kB) se cargan enteros.
- **Propuesta:** separar librerías grandes en bloques propios y cargar los catálogos solo cuando se abre la pantalla que los usa. Medir antes y después.

### 11. Sprites sin internet — sugerida P5
- Los sprites salen de `raw.githubusercontent.com` (más de 2.600 enlaces a objetos y los de Pokémon). La versión web guarda en caché las imágenes ya vistas, pero un sprite que nunca se vio no aparece sin conexión.
- **Propuesta:** verificar el caché dentro del APK y, si hace falta, incluir en la app los sprites más usados (equipo, iniciales, jefes).

---

## 🧹 D. Calidad del código

### 5. Tests de la lógica crítica — sugerida P3
- Hoy hay 8 archivos de test y **ninguno cubre la persistencia**: vidas, recompensas, deshacer combates, importar/exportar respaldos.
- **Propuesta:** tests para `useMegalockerStorage` (vidas globales/región, tickets, comodines, revertir premios) y para exportar e importar un respaldo completo. Es donde un error hace perder partidas.

### 12. Partir los archivos gigantes — sugerida P5
- `TeamPage.tsx` (1.069 líneas), `DamageCalculatorModal.tsx` (816), `MiniHudContent.tsx` (756), `useMegalockerStorage.ts` (711).
- **Propuesta:** dividir en componentes y funciones más chicas (por ejemplo, la tarjeta de cada Pokémon del equipo, que además prepara el **Modo Dual** pendiente). Hacerlo después del punto 5, para tener tests que avisen si algo se rompe.

### 14. Detalles menores — sugerida P9
- 10 avisos de lint (`react-refresh`).
- `src/lib/saveParser/parsers/gen4_charset.ts`: archivo sin uso y con error de sintaxis, hoy excluido. Borrarlo requiere autorización (zona protegida, Regla de Oro #1).

---

## 📱 E. Experiencia de usuario

### 4. Pantalla de partidas adaptada a celular — sugerida P2 (rama `beta-cloud-sync`)
- El login ya se adapta a cada dispositivo, pero la pantalla siguiente (elegir o crear partida) sigue siendo la de PC.
- **Propuesta:** el mismo tratamiento que el login. Además, cambiar el `window.confirm` de "Eliminar partida" por un diálogo propio de la app.

---

## 🚀 F. Funcionalidades ya planeadas (no son mejoras de calidad)

Ya están en el roadmap; se listan para decidir el orden junto con lo anterior:
- **Log obligatorio al empezar un Randomlocke** (~medio día).
- **Combate, Fase 1 (resto):** script `iniciar-combate.bat` (servidor + túnel) a partir de `showdown-poc/`. **Fase 2:** formato "Megalocker" desde el log (falta decidir si ambos usan el mismo log). Ver [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]].
- **Login con Supabase:** crear o elegir el proyecto, ejecutar `supabase/schema.sql`, completar `.env` e integrar `beta-cloud-sync` a `main`.
- **Autodetección de capturas por ruta** desde la partida (lector de "lugar de encuentro"; tarea grande).
- **Equipo:** Modo Dual de tarjetas y comparador Head-to-Head.

---

## 📚 G. Documentación

### 13. Ordenar el brain — sugerida P7
- La bóveda tiene **2.785 notas**, la mayoría generadas automáticamente (Pokédex, movimientos, habilidades). Varias notas técnicas describían código que ya no existe (se corrigieron las de combate en diciembre).
- **Propuesta:** una nota de "estado real" por módulo, marcar las obsoletas y unificar las reglas repetidas entre `AGENTS.md`, `REGLAS_DE_ORO.md`, `CLAUDE.md` y la nota 01.

---

## 🌿 Cómo se podría ejecutar

Si el usuario aprueba, una forma ordenada sería por grupos, cada uno en su rama y con su propio APK de prueba (`apk-*`) antes de pasar a `main`:
1. `mejoras-distribucion`: puntos 1, 3, 6 y 7 (el punto 2 lo hace el usuario en GitHub).
2. `mejoras-calidad`: puntos 5, 9, 10 y 14; después el 12.
3. En `beta-cloud-sync`: punto 4, antes de integrar el login.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[28 - Registro Maestro de Planes, Tareas y Roadmap]]
- [[29 - Plan de Fases 2, 3 y 4 del Modulo de Equipo]]
- [[30 - Auditorias de Codigo y Revision de Entregas]]
- [[31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda)]]
- [[Infraestructura y Build/02 - Workflow de Android APK (GitHub Actions y Capacitor)]]
