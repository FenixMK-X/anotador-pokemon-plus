# 🧠 Pokémon Brain — Hub Principal (MOC)

#megalocker #brain #hub #moc #grafo

Bienvenido a la memoria central y base de conocimientos de **Megalocker Tracker**.
Esta bóveda de Obsidian conecta la arquitectura, reglas inmutables, mecánicas de combate, tablas de datos y la bitácora de aprendizajes del proyecto en una red de nodos interconectados.

---

## 🗺️ Mapa de Nodos Centrales

```mermaid
graph TD
    MOC["00 - Hub Principal (MOC)"]
    R1["01 - Reglas de Oro y Directivas"]
    R2["02 - Sistema de Combate y Showdown"]
    R3["03 - Lectores de Partidas (Save Parsers)"]
    R4["04 - Bitácora de Errores y Aprendizajes"]
    R5["05 - Arquitectura y Persistencia"]
    R6["06 - Mecánicas Especiales y Tablas"]
    R7["07 - Audio y Sintetizadores Web Audio"]
    R8["08 - Sistema de Formas y Variantes"]
    R9["09 - Protocolo de Depuración y Checklist"]
    R10["10 - Diccionario y Mapeos Showdown"]

    MOC --> R1
    MOC --> R2
    MOC --> R3
    MOC --> R4
    MOC --> R5
    MOC --> R6
    MOC --> R7
    MOC --> R8
    MOC --> R9
    MOC --> R10

    R2 --> R6
    R2 --> R10
    R3 --> R8
    R1 --> R4
    R9 --> R4
```

---

## 📚 Índice de Nodos

### 🏛️ Normas y Gobernanza
- [[01 - Reglas de Oro y Directivas]]: *Reglas inviolables (lectores intocables, SDD, versionado, no APK/EXE no solicitados).*
- [[09 - Protocolo de Depuracion y Checklist Pre-Entrega]]: *Checklist de 6 pasos obligatorios antes de cada commit y entrega.*

### ⚔️ Combate y Showdown
- [[02 - Sistema de Combate y Showdown]]: *Motor `@pkmn/sim`, streams, protocolo Showdown, sincronización P2P WebRTC.*
- [[06 - Mecanicas Especiales y Tablas de Referencia]]: *Tablas canónicas de Mega Piedras, Cristales Z y Movimientos G-Max.*
- [[07 - Audio y Sintetizadores Web Audio]]: *Web Audio API, efectos sonoros Persona 5 y desbloqueo en móviles.*

### 💾 Datos y Lectores
- [[03 - Lectores de Partidas (Save Parsers)]]: *Estructura Gen 3 a 8a, inmutabilidad y modelo `ParsedMon`.*
- [[08 - Sistema de Formas y Variantes Regionales]]: *Alola, Galar, Hisui, Megas, Gigamax y el byte `form`.*
- [[10 - Diccionario y Mapeos Showdown-Espanol]]: *Diccionarios bidireccionales de tipos, naturalezas, movimientos y habilidades.*
- [[05 - Arquitectura y Persistencia]]: *Stack tecnológico, IndexedDB, LocalStorage, PWA offline y flujos de datos.*

### 🧠 Memoria y Aprendizaje Continuo
- [[04 - Bitacora de Errores y Aprendizajes]]: *⭐ Registro post-mortem de errores pasados, causas raíz y reglas preventivas.*

---

## 🏷️ Etiquetas Principales (Graph Tags)
#megalocker #combate #showdown #reglas-de-oro #save-parser #errores-aprendidos #arquitectura #mecanicas #audio #formas #checklist #diccionario #offline
