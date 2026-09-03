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

# 🧠 Pokémon Brain — Hub Principal Universal (MOC)

#megalocker #brain #hub #moc #grafo #canvas

Bienvenido a la **Enciclopedia y Memoria Central Omnipotente** de **Megalocker Tracker**.
Esta bóveda indexa **más de 80 documentos técnicos**, 5 lienzos infinitos en Canvas, diagramas interactivos, ingeniería inversa de guardados, matemáticas de combate, catálogo de 9 regiones y componentes UI.

---

## 🗺️ Los 5 Lienzos Visuales Interactivos (Obsidian Canvas)
- 🗺️ **[[Megalocker Knowledge Map.canvas]]**: Tablero maestro de toda la arquitectura del sistema.
- 💾 **[[Save Readers Architecture.canvas]]**: Arquitectura de bajo nivel de lectores de partidas de Gen 3 a 8a.
- ⚔️ **[[Combat Engine & Showdown Flow.canvas]]**: Máquina de estados de combate Showdown, red P2P y daño.
- 🗺️ **[[Regions & Routes Master Map.canvas]]**: Mapa interactivo de las 9 regiones de Pokémon (Kanto a Paldea).
- 🖥️ **[[Full System & UI Architecture.canvas]]**: Mapa de componentes UI, páginas y pipeline de build.

---

## 📚 Índice Maestro Universal por Secciones

### 💾 1. Lectores de Guardado y Desencriptación (`Lectores/`)
- [[Lectores/00 - Centro de Mando de Lectores de Guardado (Save Parsers Hub)]]: *⭐ Hub central de lectores.*
- [[Lectores/Lector Gen 3 (GBA - Ruby, Sapphire, Emerald, FRLG)]] | [[Lectores/Lector Gen 4 (NDS - Diamond, Pearl, Platinum, HGSS)]]
- [[Lectores/Lector Gen 5 (NDS - Black, White, B2W2)]] | [[Lectores/Lector Gen 6 (3DS - XY, ORAS)]]
- [[Lectores/Lector Gen 7 (3DS - Sun, Moon, USUM)]] | [[Lectores/Lector Gen 8 (Switch - Sword, Shield)]]
- [[Lectores/Lector Gen 8a (Switch - BDSP, Legends Arceus)]]
- [[03 - Lectores de Partidas (Save Parsers)]]

### 🗺️ 2. Guías Regionales y Encuentros (`Regiones/`)
- [[Regiones/01 - Region Kanto (Gen 1, 3, 7)]] | [[Regiones/02 - Region Johto (Gen 2, 4)]]
- [[Regiones/03 - Region Hoenn (Gen 3, 6)]] | [[Regiones/04 - Region Sinnoh (Gen 4, 8)]]
- [[Regiones/05 - Region Teselia - Unova (Gen 5)]] | [[Regiones/06 - Region Kalos (Gen 6)]]
- [[Regiones/07 - Region Alola (Gen 7)]] | [[Regiones/08 - Region Galar (Gen 8)]]
- [[Regiones/09 - Region Paldea (Gen 9)]]
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]

### 🖥️ 3. Páginas y Vistas del Sistema (`Paginas y Vistas/`)
- [[Paginas y Vistas/01 - Vista Dashboard (Resumen del Megalocker)]]
- [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]]
- [[Paginas y Vistas/03 - Vista de Pokedex Interactiva (PokedexPage)]]
- [[Paginas y Vistas/04 - Vista del Cementerio y Bajas (GraveyardPage)]]
- [[Paginas y Vistas/05 - Vista de Tabla de Naturalezas y Crecimiento (NaturesPage)]]
- [[Paginas y Vistas/06 - Vista de Enciclopedia de Habilidades (AbilitiesPage)]]
- [[Paginas y Vistas/07 - Vista de Seleccion de Modos y Dificultad (ModeSelectionPage)]]
- [[Paginas y Vistas/08 - Vista de Ajustes, Respaldo y Version (SettingsPage)]]
- [[Paginas y Vistas/09 - Vista de Instalacion PWA y Soporte Offline (InstallPage)]]
- [[Paginas y Vistas/10 - Vista de Tablas de Referencia Rapida (ReferenciaPage)]]

### 🧩 4. Componentes UI y Modales (`Componentes/`)
- [[Componentes/01 - Componente Header y Navegacion]]
- [[Componentes/02 - Componente Sidebar y Menu Lateral]]
- [[Componentes/03 - Componente TeamSelector y Carga de Saves]]
- [[Componentes/04 - Componente TeamMechanicsModal (Selector de Megas y Z)]]
- [[Componentes/05 - Componente TeamExportModal (Exportador Showdown)]]
- [[Componentes/06 - Componente BattleEndModal (Pantalla de Victoria y Derrota)]]
- [[Componentes/07 - Componente UniversalLifeBar y Badges de Estado]]
- [[Componentes/08 - Componente RegionCard y Seguimiento de Rutas]]
- [[Componentes/09 - Componente P5MoveDetails (Detalle de Ataques)]]
- [[Componentes/10 - Componente themeRegistry (Registro de Temas de Arena)]]

### 🪝 5. Hooks y Gestión de Estado (`Hooks y Estado/`)
- [[Hooks y Estado/01 - Hook useCombatP2P (Sincronizacion WebRTC)]]
- [[Hooks y Estado/02 - Hook useMegalockerStorage (Persistencia Local)]]
- [[Hooks y Estado/03 - Hook useTheme (Modo Oscuro y Temas Visuales)]]
- [[Hooks y Estado/04 - Modulo megalockerDb (Conector IndexedDB)]]

### ⚔️ 6. Motor de Combate y Simulación Showdown
- [[02 - Sistema de Combate y Showdown]] | [[06 - Mecanicas Especiales y Tablas de Referencia]]
- [[Combate Avanzado/01 - Protocolo Showdown Completo (Mensajes de Entrada y Salida)]]
- [[Combate Avanzado/02 - Sistema de Estados Alterados y Volatiles (Status Conditions)]]
- [[Combate Avanzado/03 - Modificadores de Stats (Stages -6 a +6 y Formulas)]]
- [[Combate Avanzado/04 - Animacion de Ataque Furtivo P5 (All-Out Attack)]]
- [[12 - Protocolo de Red P2P y Sincronizacion WebRTC]] | [[13 - Diseno UI, Animaciones y Sistema de Temas]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]] | [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]
- [[18 - Pipeline de Sprites Animados y Renderizado]] | [[20 - Glosario y Vocabulario Competitivo Smogon y VGC]]
- [[22 - Serializador Packed de Showdown y Formato de Equipos]] | [[23 - Sistema de Importacion y Exportacion de Equipos (Showdown Text vs SAV)]]
- [[07 - Audio y Sintetizadores Web Audio]] | [[27 - Arquitectura del Motor de Sonido y Web Audio]]

### ♟️ 7. Estrategia y Meta Competitivo (`Estrategia y Meta/`)
- [[Estrategia y Meta/01 - Arquetipos de Equipos (Hyper Offense, Balance, Stall, Rain, Sun)]]
- [[Estrategia y Meta/02 - Teoria de Coberturas Elementales y Resistencias]]
- [[Estrategia y Meta/03 - Gestion de PP y Desgaste en Lockes Largos]]
- [[Estrategia y Meta/04 - Optimizacion de EVs e IVs para Combates Showdown]]

### 📊 8. Bases de Datos y Catálogos (`Datos y Catalogos/`)
- [[Datos y Catalogos/01 - Base de Datos Pokedex Nacional (1025 Especies)]]
- [[Datos y Catalogos/02 - Base de Datos de Movimientos (Moves DB y Learnsets)]]
- [[Datos y Catalogos/03 - Base de Datos de Habilidades (Abilities DB)]]
- [[Datos y Catalogos/04 - Catalogo de Objetos y Objetos Equipables (Items DB)]]
- [[Datos y Catalogos/05 - Ratios de Genero y Formula de Probabilidades (GenderRates)]]
- [[Datos y Catalogos/06 - Diccionario de Nombres en Ingles y PKHeX (EnglishNames)]]
- [[08 - Sistema de Formas y Variantes Regionales]]

### 🏛️ 9. Gobernanza, Reglas y Autonomía de la IA
- [[01 - Reglas de Oro y Directivas]] | [[09 - Protocolo de Depuracion y Checklist Pre-Entrega]]
- [[11 - Modos de Juego y Reglas del Megalocker]] | [[19 - Arbol de Decisiones del Agente IA y Troubleshooting]]
- [[26 - Sistema de Vidas y Calculo de Supervivencia]] | [[25 - Sistema de Tickets, Desafios y Ruleta]]

### ⚙️ 10. Infraestructura, Persistencia y Build (`Infraestructura y Build/`)
- [[Infraestructura y Build/01 - Pipeline de Build Vite, Rollup y Code Splitting]]
- [[Infraestructura y Build/02 - Workflow de Android APK (GitHub Actions y Capacitor)]]
- [[Infraestructura y Build/03 - Configuracion de Tauri Desktop EXE]]
- [[Infraestructura y Build/04 - Estrategia de Versionado Semantico y Mapeo Triple]]
- [[05 - Arquitectura y Persistencia]] | [[17 - Arquitectura de IndexedDB y Esquema de Datos]]
- [[21 - Sistema de Randomizacion y Registro de Habilidades]] | [[24 - PWA Service Worker y Cache Offline]]

### 🧠 11. Memoria Viva y Plantillas
- [[04 - Bitacora de Errores y Aprendizajes]]: *⭐ Registro post-mortem de incidentes pasados y soluciones.*
- [[Templates/Plantilla Error y Aprendizaje]] | [[Templates/Plantilla SDD (Plan de Diseno)]] | [[Templates/Plantilla Nueva Feature]]
