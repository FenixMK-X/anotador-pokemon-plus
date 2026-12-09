---
title: Vista de Equipo y Anotador (TeamPage)
tags:
  - ui-view
  - team-page
  - anotador
  - parsedmon
type: view-doc
updated: 2026-09-03
status: active
---

# ⚔️ Vista de Equipo y Anotador (TeamPage)

#ui-view #team-page #anotador #parsedmon

- **Componente:** `src/pages/TeamPage.tsx`
- **Ruta:** `/team`

## 🎯 Propósito y Funcionalidades
- Gestión de los 6 Pokémon activos del equipo del jugador.
- Carga y procesamiento de partidas guardadas (`.sav`, `.dsv`, `.main`) conectándose con los lectores de `src/lib/saveParser/`.
- Permite exportar a Showdown Text o transferir el equipo al sistema de combate P2P.
- **Lección Crítica:** Nunca sobreescribir `megalocker-team-save` sin conservar los metadatos `formatLabel`. (Ver [[04 - Bitacora de Errores y Aprendizajes#Error 2]]).

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]
- [[23 - Sistema de Importacion y Exportacion de Equipos (Showdown Text vs SAV)]]
- [[28 - Registro Maestro de Planes, Tareas y Roadmap]]
- [[29 - Plan de Fases 2, 3 y 4 del Modulo de Equipo]]
