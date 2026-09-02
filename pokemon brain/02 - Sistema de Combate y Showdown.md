# ⚔️ Sistema de Combate y Showdown

#combate #showdown #mecanicas #p2p #sprites

Este nodo documenta la integración del simulador local de Pokémon Showdown, el protocolo de mensajes, el flujo P2P y las mecánicas de combate.

---

## 🏗️ Componentes Centrales

1. **Motor Local (`LocalBattleEngine.ts`):**
   - Instancia `@pkmn/sim` para ejecutar combates locales en el navegador sin backend.
   - Maneja streams de entrada/salida para Player 1 (`p1`) y Player 2 (`p2`).
   - Responde automáticamente a `teamPreview` (`team 1`) para iniciar el turno 1.

2. **Sincronización P2P (`useCombatP2P.ts`):**
   - Protocolo WebRTC / PeerJS para conectar Host y Client.
   - Mensajes clave:
     - `PREVIEW_TEAM`: Envía el equipo ordenado al oponente para la vista previa.
     - `READY_TEAM`: Envía el equipo empaquetado (`toPackedShowdownFormat`) al confirmar listo.
     - `CHOICE`: Envía las decisiones de turno (`move X`, `switch X`, `move X mega`, etc.).
     - `BATTLE_LOG`: Sincroniza chunks de log entre Host y Client.

3. **Team Preview dedicada (`CombatTeamPreviewView.tsx`):**
   - Asignación de Líder (`[👑 Hacer Líder]`).
   - Selector de mecánicas por Pokémon antes de empezar la batalla.
   - Valida si la especie tiene Mega Evolución oficial antes de permitir asignar Mega Piedras.

---

## ⚡ Mecánicas Especiales

- **★ Mega Evolución:**
  - Requiere especie con Mega oficial (`MEGA_STONE_MAP` en `mechanicsHelper.ts`).
  - Sincroniza con Showdown mediante item Mega Piedra (ej. `Lucarionite`, `Charizardite X`).
  - Comando: `move X mega`.
  - Sprites dinámicos: normalizados en `detailschange` a `charizard-megax`, `lucario-mega`, etc.

- **⚡ Movimientos Z:**
  - Requiere Cristal Z elemental (`Z_CRYSTAL_MAP`).
  - **Regla elemental estricta:** Solo se pueden convertir ataques cuyo tipo coincida con el tipo elemental del cristal Z equipado.
  - Comando: `move X zmove`.
  - Un solo uso por combate.

- **✦ Teracristalización:**
  - Asigna 1 de los 18 Teratipos elementales o Teratipo Estelar (`TERA_TYPES`).
  - Permanece durante todo el combate.
  - Resalta con `✦ TERA BOOST` exclusivamente los ataques que compartan el tipo con el Teratipo.
  - Comando: `move X terastallize`.

- **♦ Dynamax / Gigamax:**
  - Dura 3 turnos.
  - Multiplica la vida y transforma ataques en Maxi-Movimientos o Movimientos G-Max insignia (`GMAX_SIGNATURE_MOVES`).
  - Comando: `move X dynamax`.

---

## 🎨 Temas Visuales
- **Persona 5 (`P5ArenaView.tsx` / `P5RadialMenu.tsx`):** Menú radial estilizado con sonido, animaciones y menú desplegable fanned.
- **Clásica Showdown / Generacional (`GenerationalArenaView.tsx`):** Vista adaptativa con HUDs temáticos (`UniversalLifeBar.tsx`).

---

## 🔗 Vínculos Relacionados
- [[01 - Reglas de Oro y Directivas]]
- [[04 - Bitacora de Errores y Aprendizajes]]
