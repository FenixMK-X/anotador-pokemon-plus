# 🏛️ Arquitectura y Persistencia

#arquitectura #persistencia #indexeddb #localstorage #pwa #stack

Este nodo describe la infraestructura tecnológica, los métodos de almacenamiento y los flujos de datos en el cliente.

---

## 🛠️ Stack Tecnológico
- **Frontend Core:** React 18 + TypeScript + Vite.
- **Estilos & UI:** Tailwind CSS, Radix UI (shadcn/ui), Lucide Icons, Framer Motion.
- **Motor de Combate:** `@pkmn/sim` & `@pkmn/dex` (Pokémon Showdown embebido localmente).
- **Audio:** Web Audio API (`p5Audio.ts`).
- **PWA:** `vite-plugin-pwa` con Service Worker para funcionamiento 100% offline.

---

## 💾 Capas de Persistencia Local

1. **IndexedDB (`src/hooks/megalockerDb.ts`):**
   - Base de datos principal para el estado del Megalocker.
   - Tablas para:
     - `routes`: Registro de capturas, vidas y estado por ruta.
     - `graveyard`: Historial de caídos / bajas del locke.
     - `globalState`: Vidas totales, dificultad, variante de juego activa.

2. **LocalStorage:**
   - `megalocker-team-save`: Datos del equipo exportado de la partida guardada.
   - `megalocker-team-mechanics`: Configuración de mecánicas asignadas por slot (0..5).
   - `megalocker-combat-theme`: Tema visual de arena y HUD seleccionado.
   - `megalocker-combat-room`: Último código de sala generado.

---

## 🧩 Flujo de Datos

```mermaid
graph TD
    SaveFile[Archivo .sav / .dsv / .main] --> SaveParser[Save Parsers (Gen 3-8a)]
    SaveParser --> ParsedTeam[ParsedMon Array]
    ParsedTeam --> TeamPage[TeamPage / Anotador]
    ParsedTeam --> TeamPreview[CombatTeamPreviewView]
    TeamPreview --> Serializer[Showdown Packed Serializer]
    Serializer --> ShowdownEngine[LocalBattleEngine (Showdown Sim)]
    ShowdownEngine --> ArenaView[Arena de Combate (P5 / Clásica)]
```

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[03 - Lectores de Partidas (Save Parsers)]]
