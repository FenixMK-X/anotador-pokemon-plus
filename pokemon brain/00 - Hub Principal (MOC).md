---
title: Hub Principal (MOC)
tags:
  - megalocker
  - brain
  - hub
  - moc
  - grafo
  - canvas
type: index
updated: 2026-09-03
status: active
---

# 🧠 Pokémon Brain — Hub Principal (MOC)

#megalocker #brain #hub #moc #grafo #canvas

Bienvenido a la **Memoria Central y Base de Conocimientos Suprema** de **Megalocker Tracker**.
Esta bóveda interconecta 20 nodos de dominio técnico, arquitectónico, matemático y competitivo, tableros visuales infinitos en Canvas, plantillas estandarizadas y la bitácora viva de aprendizajes del sistema.

---

## 🗺️ Lienzos Visuales Interactivos (Obsidian Canvas)
- 🗺️ **[[Megalocker Knowledge Map.canvas]]**: Tablero infinito que conecta todos los 20 nodos y módulos del Megalocker.
- ⚔️ **[[Combat Engine & Showdown Flow.canvas]]**: Diagrama de flujo visual enfocado en la máquina de estados del motor de combate Showdown, red P2P y resolución de daño.

---

## 🌐 Grafo Global de Dependencias

```mermaid
graph TD
    MOC["00 - Hub Principal (MOC)"]

    subgraph GOB["🏛️ Gobernanza y Procesos"]
        R1["01 - Reglas de Oro y Directivas"]
        R9["09 - Protocolo de Depuración y Checklist"]
        R11["11 - Modos de Juego y Reglas Megalocker"]
        R19["19 - Árbol de Decisiones IA y Troubleshooting"]
    end

    subgraph BATTLE["⚔️ Combate, Matemáticas y Red"]
        R2["02 - Sistema de Combate y Showdown"]
        R6["06 - Mecánicas Especiales y Tablas"]
        R7["07 - Audio y Sintetizadores Web Audio"]
        R12["12 - Protocolo de Red P2P WebRTC"]
        R13["13 - Diseño UI y Temas Persona 5"]
        R15["15 - Fórmula Matemática de Daño"]
        R16["16 - Matriz 18x18 de Tipos"]
        R18["18 - Pipeline de Sprites y Render"]
        R20["20 - Glosario Competitivo Smogon/VGC"]
    end

    subgraph DATA["💾 Datos, Persistencia y Regiones"]
        R3["03 - Lectores de Partidas (Save Parsers)"]
        R5["05 - Arquitectura y Persistencia"]
        R8["08 - Sistema de Formas y Variantes"]
        R10["10 - Diccionario y Mapeos Showdown"]
        R14["14 - Catálogo de Regiones y Rutas"]
        R17["17 - Arquitectura de IndexedDB"]
    end

    subgraph MEM["🧠 Memoria y Aprendizaje"]
        R4["04 - Bitácora de Errores y Aprendizajes ⭐"]
    end

    MOC --> GOB & BATTLE & DATA & MEM
    R1 --> R4 & R9 & R19
    R2 --> R6 & R7 & R12 & R13 & R15 & R18 & R20
    R15 --> R16
    R3 --> R8 & R14
    R5 --> R17
    R19 --> R4
```

---

## 📚 Índice Maestro de 20 Nodos Temáticos

### 🏛️ 1. Gobernanza, Reglas y Autonomía
- [[01 - Reglas de Oro y Directivas]]: *Normas inviolables (lectores intocables, SDD, versionado, APK/EXE condicional).*
- [[09 - Protocolo de Depuracion y Checklist Pre-Entrega]]: *Checklist de 6 pasos obligatorios antes de cada commit.*
- [[11 - Modos de Juego y Reglas del Megalocker]]: *Reglas Nuzlocke, Megalocker, Cagelocke, Dupes Clause y Shiny Clause.*
- [[19 - Arbol de Decisiones del Agente IA y Troubleshooting]]: *Manual algorítmico para depurar errores sin cometer regresiones.*

### ⚔️ 2. Motor de Combate, Simulación y Red
- [[02 - Sistema de Combate y Showdown]]: *Motor `@pkmn/sim`, streams, protocolo Showdown y Team Preview.*
- [[06 - Mecanicas Especiales y Tablas de Referencia]]: *Tablas oficiales de Mega Piedras (45), Cristales Z (18) y G-Max.*
- [[12 - Protocolo de Red P2P y Sincronizacion WebRTC]]: *Topología PeerJS, paquetes de red, heartbeat y tolerancia a desconexión.*
- [[13 - Diseno UI, Animaciones y Sistema de Temas]]: *Estética Persona 5, CSS skew, menús radiales y `UniversalLifeBar`.*
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]: *Fórmulas canónicas de daño, modificadores, stats y speed ties.*
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]: *Tabla completa de multiplicadores elementales e inmunidades.*
- [[18 - Pipeline de Sprites Animados y Renderizado]]: *Resolución de URLs de sprites animados, fallbacks y variantes.*
- [[20 - Glosario y Vocabulario Competitivo Smogon y VGC]]: *Roles tácticos (Sweeper, Wall, Pivot), Entry Hazards y objetos.*
- [[07 - Audio y Sintetizadores Web Audio]]: *Web Audio API, efectos Persona 5 y desbloqueo táctil en móvil.*

### 💾 3. Datos, Lectores, Persistencia y Regiones
- [[03 - Lectores de Partidas (Save Parsers)]]: *Estructura Gen 3 a 8a, inmutabilidad y modelo `ParsedMon`.*
- [[05 - Arquitectura y Persistencia]]: *Stack tecnológico, almacenamiento offline y flujos de datos.*
- [[08 - Sistema de Formas y Variantes Regionales]]: *Alola, Galar, Hisui, Megas, Gigamax y el byte `form`.*
- [[10 - Diccionario y Mapeos Showdown-Espanol]]: *Diccionarios bidireccionales de tipos, naturalezas, movimientos y habilidades.*
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]: *Índice de 9 regiones (Kanto a Paldea), encuentros y persistencia.*
- [[17 - Arquitectura de IndexedDB y Esquema de Datos]]: *ObjectStores, índices `by_region`, migraciones y respaldo JSON.*

### 🧠 4. Memoria Viva y Plantillas Estandarizadas
- [[04 - Bitacora de Errores y Aprendizajes]]: *⭐ Registro post-mortem de incidentes pasados, causas raíz y soluciones.*
- [[Templates/Plantilla Error y Aprendizaje]]: *Formato estándar para registrar nuevos incidentes técnicos.*
- [[Templates/Plantilla SDD (Plan de Diseno)]]: *Formato para redactar documentos de diseño previos a cambios.*
- [[Templates/Plantilla Nueva Feature]]: *Formato para documentar nuevas funciones en la base de conocimientos.*

---

## 🏷️ Etiquetas Principales (Graph Tags)
#megalocker #combate #showdown #reglas-de-oro #save-parser #errores-aprendidos #arquitectura #mecanicas #audio #formas #checklist #diccionario #p2p #ui-theme #regiones #megalocker-rules #matematicas #stats #indexeddb #sprites #troubleshooting #competitivo #plantilla #offline
