---
title: Plan del Módulo de Combate (Servidor Showdown Bajo Demanda)
tags:
  - megalocker
  - plans
  - combate
  - showdown
  - sdd
type: plan-doc
updated: 2026-12-04
status: pending-validation
---

# ⚔️ Plan del Módulo de Combate: Servidor Showdown Bajo Demanda

#megalocker #plans #combate #showdown #sdd

> [!IMPORTANT]
> **ESTADO: PLANTEADO, PENDIENTE DE VALIDACIÓN DEL USUARIO.** No se ejecuta ninguna fase hasta que el usuario lo apruebe explícitamente (Regla de Oro #2, SDD).
> Este plan **reemplaza** al SDD original `SDD_COMBATE_P2P.md` (raíz del repositorio), que queda como registro histórico.

---

## 🎯 1. Objetivo

Poder combatir **con un amigo** usando un **servidor propio de Pokémon Showdown** que **solo se enciende cuando el usuario lo decide**: se prende para jugar, se combate y se apaga al cerrar. Nada queda corriendo ni cuesta dinero de forma permanente.

### Decisiones ya tomadas por el usuario (2026-12-04)
- El módulo de combate está **apagado por defecto** y se habilita solo cuando el usuario quiere jugar con su amigo.
- El servidor de Showdown **no está encendido todo el tiempo**: es bajo demanda.
- Los equipos se pasan a Showdown **copiando el equipo** desde la app (formato texto de Showdown).

---

## 🧭 2. Flujo propuesto

```mermaid
graph TD
    A["Anfitrión: doble clic en iniciar-combate.bat (PC)"] --> B["Servidor Showdown local (puerto 8000)"]
    B --> C["Túnel gratuito de Cloudflare → link público https"]
    C --> D["El anfitrión comparte el link con su amigo"]
    E["App: Ajustes → activar Combate"] --> F["Pestaña Combate: pegar link de la sala"]
    F --> G["Copiar mi equipo (formato Showdown, con habilidades del log)"]
    G --> H["Abrir sala → importar equipo en Showdown"]
    D --> I["Amigo abre el link (PC o celular) e importa su equipo"]
    H --> J["Combate"]
    I --> J
    J --> K["Cerrar la ventana del .bat → servidor apagado"]
```

1. **Encender:** en la PC del anfitrión, `iniciar-combate.bat` levanta el servidor de Showdown y abre un túnel gratuito de Cloudflare (`cloudflared`, sin cuenta ni configuración del router) que entrega un link público.
2. **Preparar en la app:** el usuario activa *Combate* en Ajustes. La pestaña permite pegar el link de la sala, **copiar el equipo** y **abrir la sala**.
3. **Unirse:** el amigo abre el link desde su navegador (PC o celular), importa su equipo y combaten.
4. **Apagar:** al cerrar la ventana del `.bat` el servidor y el túnel se detienen.

> [!NOTE]
> **Límite técnico:** una app web no puede iniciar un servidor por sí sola. El anfitrión necesita una **PC**. En una etapa futura, el `.exe` de Tauri podría incluir un botón "Iniciar servidor".

---

## 🗺️ 3. Fases

### Fase 0 — Prueba de concepto (~1 día) *(Ejecutada y verificada técnicamente el 2026-12-07 — pendiente prueba final del usuario entre dos redes)*
- Levantar Pokémon Showdown (repositorio oficial `smogon/pokemon-showdown`, licencia MIT) en la PC con Node.js 22+. ✅ Compiló y levantó en puerto `8000` con Node `v26.14.0` en `showdown-poc/` (excluido de Git vía `.git/info/exclude`).
- Exponerlo con un túnel rápido de Cloudflare (`cloudflared.exe` portable v2026.12.0, sin cuenta ni permisos de administrador) y verificar conectividad externa. ✅ Túnel HTTPS/WSS operativo (`*.trycloudflare.com`).
- **Verificación de cliente oficial vs propio:** ✅ **NO es necesario hostear `pokemon-showdown-client`.** Al abrir la URL del túnel, el servidor redirige automáticamente a `https://<host>.psim.us`, cargando el cliente oficial de Pokémon Showdown sin warnings de seguridad, sin errores CORS/Mixed Content y con soporte para cliente en español.
- **Login y combate E2E:** ✅ Con `noguestsecurity = true`, `noipchecks = true` y `backdoor = false` en `config.js`, dos jugadores pudieron entrar con nombre invitado (sin cuenta Showdown), desafiarse en `[Gen 9] Custom Game` con habilidades randomizadas (*Huge Power* Pikachu vs *Drought* Charizard) y completar la batalla entera por WSS a través del túnel de Cloudflare.
- **Hallazgo técnico para Fase 1 (límite DNS 63 chars):** `server/static/index.html` reemplaza `-` por `---` y `.` por `-` para construir `<host>.psim.us`. Si Cloudflare entrega 4 palabras muy largas, la etiqueta puede superar 63 caracteres y fallar DNS. Solución en Fase 1: `iniciar-combate.bat` validará `len(label) <= 63` y reiniciará `cloudflared` automáticamente (~3 s) si se excede.
- **Resultado esperado:** un combate completo entre dos dispositivos en redes distintas (servidor + túnel dejados activos para prueba en vivo del usuario desde celular en datos móviles vs PC).

### Fase 1 — Combates básicos (2–3 días)
> [!SUCCESS]
> **Parte de la app hecha en v51.7–v51.9:** combate apagado por defecto (v51.7) y pestaña Combate nueva (v51.9, `CombatPage.tsx`): muestra el equipo cargado, **Copiar mi equipo para Showdown**, elección entre **Showdown oficial** y **Nuestro servidor** (link guardado y validado con `combatLinks.ts`), **Abrir Showdown**, **Compartir link** e instrucciones para importar el equipo y desafiar en *Custom Game*. **Falta:** el script `iniciar-combate.bat` (servidor + túnel), que sale de la prueba de concepto `showdown-poc/`.

- Script `iniciar-combate.bat` (servidor + túnel + muestra el link).
- **Combate apagado por defecto:** hoy `enableCombat !== false` lo deja **encendido**; cambiarlo a opt-in explícito.
- Actualizar el texto del interruptor en `SettingsPage.tsx` (todavía menciona "Persona 5 Royal / Generacionales", purgados en v50.6).
- Pestaña *Combate*: campo para el link de la sala, botón **Copiar mi equipo** (reutiliza `toShowdownFormat` con `randomizerData`) y botón **Abrir sala**.
- Formato de combate que permita las habilidades random (equivalente a *Custom Game*).

### Fase 2 — Formato "Megalocker" desde el log (3–5 días)
- Generar un *mod* de servidor a partir del log del randomizer: tipos, estadísticas base y habilidades random reales.
- Reglas del reto en el formato: level cap y cláusulas del Megalocker.
- Depende de la decisión pendiente sobre los logs (ver §4).

### Fuera de este plan (rama de mejoras, no de combate)
- **Log obligatorio al iniciar un Randomlocke** (~medio día): paso nuevo en `ModeSelectionPage.tsx` que pide el `.log`, muestra un resumen (juego, semilla, entrenadores, habilidades cambiadas), no deja avanzar sin un log válido y avisa si el juego no coincide con la región. Registrado en [[28 - Registro Maestro de Planes, Tareas y Roadmap]].

---

## ❓ 4. Decisiones pendientes del usuario

1. **¿Mismo log o uno cada uno?** Un servidor de Showdown aplica los mismos datos a todos los jugadores de un formato.
   - **Mismo log (misma semilla):** la Fase 2 se puede hacer completa.
   - **Cada uno su log:** solo se pueden respetar las habilidades random; tipos y estadísticas quedan los originales.
2. **Motor propio y bot de práctica — DECIDIDO (2026-12-10): eliminarlos.** En v51.9 se quitaron `@pkmn/sim`, PeerJS, `LocalBattleEngine.ts`, `smartBot.ts`, `useCombatP2P.ts`, la arena (`components/combat/`), `mechanicsHelper.ts` y el serializador *packed*. El combate se juega solo en Showdown.

---

## 🔀 4b. Alternativas evaluadas (2026-12-04)

| Opción | Qué es | Esfuerzo | Ventaja | Límite |
|---|---|---|---|---|
| **A. Showdown oficial** | La app copia el equipo y abre `play.pokemonshowdown.com`; se combate en *Custom Game* | Unas horas | Jugable ya mismo, sin instalar nada | Tipos y estadísticas random no se aplican; cada jugador necesita usuario de Showdown; no hay importación por link (copiar y pegar) |
| **B. Servidor Showdown propio bajo demanda** *(elegida)* | Servidor en la PC del anfitrión, encendido solo para jugar, con túnel de Cloudflare | 1–2 semanas en fases | Formato "Megalocker" con datos reales del log y reglas propias | El anfitrión necesita PC; requiere Node.js 22 y `cloudflared` |
| **C. Motor propio de la app** | `@pkmn/sim` + PeerJS que ya existe en esta rama, cargando el log como modificación | Medio | Sin servidor; el más fiel al Randomlocke | Hay que mantener la pantalla de combate propia |

**Recomendación registrada:** la opción **A** sirve como paso intermedio (se puede jugar mientras se construye la B). La **C** queda como respaldo si el servidor propio no funciona en la Fase 0.

## 💡 4c. Ideas a futuro (no incluidas en las fases)
- **Botón "Iniciar servidor" en el `.exe` de Tauri**, para no depender del `.bat`.
- *(Sugerencia, no conversada aún)* **Validación automática del equipo** contra el level cap del próximo combate antes de entrar a la sala.

---

## ⚠️ 5. Riesgos

| Riesgo | Mitigación |
|---|---|
| El cliente oficial no se conecta a servidores no registrados | Servir el cliente propio por el túnel (se verifica en Fase 0) |
| Algunos proveedores de internet bloquean servidores caseros | El túnel de Cloudflare sale hacia afuera; no requiere abrir puertos |
| Cuentas de Showdown en un servidor no registrado | Usar nombres de invitado |
| La app deja de ser 100% offline durante el combate | Solo mientras el usuario lo enciende; no se agrega ninguna base de datos remota (respeta la directiva sobre Supabase) |
| Requisitos de instalación (Node.js 22 y `cloudflared`) | Guía paso a paso en Fase 0 |

---

## 🧹 6. Pendientes previos del módulo

Los hallazgos de la auditoría v50.9 se **resolvieron en v51.5** (Rayquaza, `ParsedMon.name`, tipos del combate y `versionCode`). Ver [[30 - Auditorias de Codigo y Revision de Entregas]].

También se corrigió en v51.5 la rendición en combates online: el rival ahora recibe el aviso (`FORFEIT`).

> [!NOTE]
> Existe una carpeta local `showdown-poc/` (no versionada) con el servidor de Showdown, `cloudflared.exe` y scripts de prueba: es el avance de la **Fase 0**. Está excluida del lint.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[23 - Sistema de Importacion y Exportacion de Equipos (Showdown Text vs SAV)]]
- [[28 - Registro Maestro de Planes, Tareas y Roadmap]]
- [[30 - Auditorias de Codigo y Revision de Entregas]]
- [[Hooks y Estado/01 - Hook useCombatP2P (Sincronizacion WebRTC)]]
