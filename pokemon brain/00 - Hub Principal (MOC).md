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

Bienvenido a la **Base de Conocimientos Suprema y Enciclopedia Técnica** de **Megalocker Tracker**.
Esta bóveda interconecta más de **30 documentos técnicos**, 3 lienzos infinitos en Canvas, diagramas de flujo interactivos, arquitectura de bajo nivel de lectores de partidas e inteligencia de combate.

---

## 🗺️ Lienzos Visuales Interactivos (Obsidian Canvas)
- 🗺️ **[[Megalocker Knowledge Map.canvas]]**: Tablero infinito con la red completa de nodos del sistema.
- 💾 **[[Save Readers Architecture.canvas]]**: Mapa de arquitectura de bajo nivel de los lectores de partidas de Gen 3 a 8a.
- ⚔️ **[[Combat Engine & Showdown Flow.canvas]]**: Flujo de la máquina de estados del motor de combate Showdown y WebRTC.

---

## 📚 Índice Maestro de Secciones

### 💾 1. Lectores de Guardado y Desencriptación (Save Parsers)
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]: *⭐ Nodo central de control de todos los lectores.*
- [[Lectores/Lector Gen 3 (GBA - Ruby, Sapphire, Emerald, FRLG)]]: *GBA, bloques de 4KB, XOR con PV^OTID y sub-bloques GAEM.*
- [[Lectores/Lector Gen 4 (NDS - Diamond, Pearl, Platinum, HGSS)]]: *NDS, bloques general/storage y cifrado LCRNG.*
- [[Lectores/Lector Gen 5 (NDS - Black, White, B2W2)]]: *PK5, texto UTF-16LE y habilidades ocultas.*
- [[Lectores/Lector Gen 6 (3DS - XY, ORAS)]]: *PK6 de 260 bytes, superentrenamiento y extracción de byte form.*
- [[Lectores/Lector Gen 7 (3DS - Sun, Moon, USUM)]]: *PK7, formas de Alola y Cristales Z.*
- [[Lectores/Lector Gen 8 (Switch - Sword, Shield)]]: *PK8 de 328 bytes, formas de Galar y factor Gigamax.*
- [[Lectores/Lector Gen 8a (Switch - BDSP, Legends Arceus)]]: *PB8/PA8, Pokémon Alfa, Grit values y formas de Hisui.*
- [[03 - Lectores de Partidas (Save Parsers)]]: *Resumen de inmutabilidad y modelo unificado `ParsedMon`.*

### 🏛️ 2. Gobernanza, Reglas y Autonomía de la IA
- [[01 - Reglas de Oro y Directivas]]: *Reglas inviolables (lectores intocables, SDD, versionado, APK/EXE condicional).*
- [[09 - Protocolo de Depuracion y Checklist Pre-Entrega]]: *Checklist de 6 pasos obligatorios antes de cada commit.*
- [[11 - Modos de Juego y Reglas del Megalocker]]: *Reglas Nuzlocke, Megalocker, Cagelocke, Dupes Clause y Shiny Clause.*
- [[19 - Arbol de Decisiones del Agente IA y Troubleshooting]]: *Manual algorítmico para depurar errores sin cometer regresiones.*
- [[26 - Sistema de Vidas y Calculo de Supervivencia]]: *Gestión de vidas globales, estados de peligro y Game Over.*
- [[25 - Sistema de Tickets, Desafios y Ruleta]]: *Módulo de retos dinámicos y ruletas de destino.*

### ⚔️ 3. Motor de Combate, Simulación, Red y Matemáticas
- [[02 - Sistema de Combate y Showdown]]: *Motor `@pkmn/sim`, streams, protocolo Showdown y Team Preview.*
- [[06 - Mecanicas Especiales y Tablas de Referencia]]: *Tablas oficiales de Mega Piedras (45), Cristales Z (18) y G-Max.*
- [[12 - Protocolo de Red P2P y Sincronizacion WebRTC]]: *Topología PeerJS, paquetes de red, heartbeat y tolerancia a desconexión.*
- [[13 - Diseno UI, Animaciones y Sistema de Temas]]: *Estética Persona 5, CSS skew, menús radiales y `UniversalLifeBar`.*
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]: *Fórmulas canónicas de daño, modificadores, stats y speed ties.*
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]: *Tabla completa de multiplicadores elementales e inmunidades.*
- [[18 - Pipeline de Sprites Animados y Renderizado]]: *Resolución de URLs de sprites animados, fallbacks y variantes.*
- [[20 - Glosario y Vocabulario Competitivo Smogon y VGC]]: *Roles tácticos (Sweeper, Wall, Pivot), Entry Hazards y objetos.*
- [[22 - Serializador Packed de Showdown y Formato de Equipos]]: *Especificación del formato empaquetado de Showdown.*
- [[23 - Sistema de Importacion y Exportacion de Equipos (Showdown Text vs SAV)]]: *Formatos Poképaste y exportación binaria.*
- [[07 - Audio y Sintetizadores Web Audio]]: *Web Audio API, efectos Persona 5 y desbloqueo táctil en móvil.*
- [[27 - Arquitectura del Motor de Sonido y Web Audio]]: *Detalle de osciladores, síntesis y filtros paso-bajo.*

### 💾 4. Datos, Persistencia y Regiones
- [[05 - Arquitectura y Persistencia]]: *Stack tecnológico, almacenamiento offline y flujos de datos.*
- [[08 - Sistema de Formas y Variantes Regionales]]: *Alola, Galar, Hisui, Megas, Gigamax y el byte `form`.*
- [[10 - Diccionario y Mapeos Showdown-Espanol]]: *Diccionarios bidireccionales de tipos, naturalezas, movimientos y habilidades.*
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]: *Índice de 9 regiones (Kanto a Paldea), encuentros y persistencia.*
- [[17 - Arquitectura de IndexedDB y Esquema de Datos]]: *ObjectStores, índices `by_region`, migraciones y respaldo JSON.*
- [[21 - Sistema de Randomizacion y Registro de Habilidades]]: *Inyección de logs de UPRandomizer y compatibilidad ROM hacks.*
- [[24 - PWA Service Worker y Cache Offline]]: *Pre-caching con Workbox y funcionamiento offline garantizado.*

### 🧠 5. Memoria Viva y Plantillas
- [[04 - Bitacora de Errores y Aprendizajes]]: *⭐ Registro post-mortem de incidentes pasados, causas raíz y soluciones.*
- [[Templates/Plantilla Error y Aprendizaje]]: *Formato estándar para registrar nuevos incidentes técnicos.*
- [[Templates/Plantilla SDD (Plan de Diseno)]]: *Formato para redactar documentos de diseño previos a cambios.*
- [[Templates/Plantilla Nueva Feature]]: *Formato para documentar nuevas funciones.*

---

## 🏷️ Etiquetas Principales (Graph Tags)
#megalocker #combate #showdown #reglas-de-oro #save-parser #errores-aprendidos #arquitectura #mecanicas #audio #formas #checklist #diccionario #p2p #ui-theme #regiones #megalocker-rules #matematicas #stats #indexeddb #sprites #troubleshooting #competitivo #randomizacion #pwa #tickets #vidas #plantilla #offline
