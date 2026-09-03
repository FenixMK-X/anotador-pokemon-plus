---
title: Hub Principal (MOC)
tags:
  - megalocker
  - brain
  - hub
  - moc
  - grafo
type: index
updated: 2026-09-03
status: active
---

# 🧠 Pokémon Brain — Hub Principal (MOC)

#megalocker #brain #hub #moc #grafo #canvas

Bienvenido a la memoria central y base de conocimientos de **Megalocker Tracker**.
Esta bóveda de Obsidian conecta la arquitectura, reglas inmutables, mecánicas de combate, tablas de datos, diseño y la bitácora de aprendizajes del proyecto en una red de nodos interconectados.

> 🗺️ **Mapa Visual Interactivo:** Puedes abrir el lienzo visual **[[Megalocker Knowledge Map.canvas]]** en Obsidian para ver las notas conectadas en un tablero infinito.

---

## 🗺️ Grafo de Dependencias Global

```mermaid
graph TD
    MOC["00 - Hub Principal (MOC)"]
    R1["01 - Reglas de Oro y Directivas"]
    R2["02 - Sistema de Combate y Showdown"]
    R3["03 - Lectores de Partidas (Save Parsers)"]
    R4["04 - Bitácora de Errores y Aprendizajes ⭐"]
    R5["05 - Arquitectura y Persistencia"]
    R6["06 - Mecánicas Especiales y Tablas"]
    R7["07 - Audio y Sintetizadores Web Audio"]
    R8["08 - Sistema de Formas y Variantes"]
    R9["09 - Protocolo de Depuración y Checklist"]
    R10["10 - Diccionario y Mapeos Showdown"]
    R11["11 - Modos de Juego y Reglas Megalocker"]
    R12["12 - Protocolo de Red P2P WebRTC"]
    R13["13 - Diseño UI y Sistema de Temas P5"]
    R14["14 - Catálogo de Regiones y Rutas"]

    MOC --> R1 & R2 & R3 & R4 & R5 & R6 & R7 & R8 & R9 & R10 & R11 & R12 & R13 & R14
    R1 --> R4 & R9 & R11
    R2 --> R6 & R7 & R10 & R12 & R13
    R3 --> R8 & R14
    R9 --> R4
    R11 --> R14
```

---

## 📚 Índice Temático de Nodos

### 🏛️ 1. Normas, Gobernanza y Depuración
- [[01 - Reglas de Oro y Directivas]]: *Reglas inviolables (lectores intocables, SDD, versionado, no APK/EXE no solicitados).*
- [[09 - Protocolo de Depuracion y Checklist Pre-Entrega]]: *Checklist de 6 pasos obligatorios antes de cada commit y entrega.*
- [[11 - Modos de Juego y Reglas del Megalocker]]: *Reglas Nuzlocke, Megalocker, Cagelocke, Dupes Clause y Shiny Clause.*

### ⚔️ 2. Combate, Red y Showdown
- [[02 - Sistema de Combate y Showdown]]: *Motor `@pkmn/sim`, streams, protocolo Showdown, Team Preview y mecánicas.*
- [[06 - Mecanicas Especiales y Tablas de Referencia]]: *Tablas oficiales de Mega Piedras (45), Cristales Z (18) y G-Max.*
- [[12 - Protocolo de Red P2P y Sincronizacion WebRTC]]: *Topología PeerJS, mensajes `PREVIEW_TEAM`, `READY_TEAM`, `CHOICE` y latencia.*
- [[13 - Diseno UI, Animaciones y Sistema de Temas]]: *Estética Persona 5, CSS skew, menús radiales y `UniversalLifeBar`.*
- [[07 - Audio y Sintetizadores Web Audio]]: *Web Audio API, efectos sonoros Persona 5 y desbloqueo táctil móvil.*

### 💾 3. Datos, Lectores y Regiones
- [[03 - Lectores de Partidas (Save Parsers)]]: *Estructura Gen 3 a 8a, inmutabilidad y modelo unificado `ParsedMon`.*
- [[08 - Sistema de Formas y Variantes Regionales]]: *Alola, Galar, Hisui, Megas, Gigamax y el byte `form`.*
- [[10 - Diccionario y Mapeos Showdown-Espanol]]: *Diccionarios bidireccionales de tipos, naturalezas, movimientos y habilidades.*
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]: *Índice de 9 regiones (Kanto a Paldea), encuentros y persistencia.*
- [[05 - Arquitectura y Persistencia]]: *Stack tecnológico, IndexedDB, LocalStorage, PWA offline y flujos de datos.*

### 🧠 4. Memoria Viva y Plantillas
- [[04 - Bitacora de Errores y Aprendizajes]]: *⭐ Registro post-mortem de incidentes pasados, causas raíz y reglas preventivas.*
- [[Templates/Plantilla Error y Aprendizaje]]: *Formato estandarizado para registrar nuevos incidentes técnicos.*
- [[Templates/Plantilla SDD (Plan de Diseno)]]: *Formato para redactar documentos de diseño previos a cambios.*
- [[Templates/Plantilla Nueva Feature]]: *Formato para documentar nuevas funciones en la base de conocimientos.*

---

## 🏷️ Etiquetas Principales (Graph Tags)
#megalocker #combate #showdown #reglas-de-oro #save-parser #errores-aprendidos #arquitectura #mecanicas #audio #formas #checklist #diccionario #p2p #ui-theme #regiones #megalocker-rules #offline
