---
title: Arbol de Decisiones del Agente IA y Troubleshooting
tags:
  - troubleshooting
  - agent-guidelines
  - decisiones
  - depuracion
  - reglas-de-oro
type: process-guide
updated: 2026-09-03
status: active
---

# 🤖 Árbol de Decisiones del Agente IA y Troubleshooting

#troubleshooting #agent-guidelines #decisiones #depuracion #reglas-de-oro

Este nodo es el manual de navegación y protocolo heurístico para que cualquier agente de IA diagnostique y resuelva problemas en **Megalocker Tracker** sin cometer errores ni regresiones.

---

## 🌳 1. Árbol de Decisión Algorítmico

```mermaid
graph TD
    Start["Reporte de Bug / Nueva Tarea"] --> CheckDomain{¿Qué área del sistema afecta?}

    CheckDomain -->|Lectores de Guardado| L1["¿Pide modificar un archivo en src/lib/saveParser/?"]
    L1 -->|SÍ| STOP1["🚨 ALTO TOTAL: Regla de Oro 1. Los lectores son INTOCABLES."]
    L1 -->|NO| L2["Modificar Serializador o Adaptador Externo"]

    CheckDomain -->|Sistema de Combate| C1["¿Error de interacción o sincronización?"]
    C1 -->|Debilitado/Faint| C2["Verificar useEffect de forceSwitch en P5RadialMenu"]
    C1 -->|Sprites/Megas| C3["Verificar detalles en |detailschange| y normalizar"]
    C1 -->|Poder Z o Tera| C4["Verificar isMoveCompatibleWithZCrystal y Tera STAB"]
    C1 -->|Bot de Práctica| C5["Verificar búsqueda dinámica de slot vivo"]

    CheckDomain -->|Interfaz / UI| U1["¿Crash en runtime?"]
    U1 -->|TypeError: find is not a function| U2["Recordar que MOVES es Record, usar Dex.moves.get"]
    U1 -->|ReferenceError: X is not defined| U3["Verificar desestructuración completa de props"]
    U1 -->|undefined formatLabel| U4["Preservar metadatos en megalocker-team-save"]

    CheckDomain -->|Build y Entrega| B1["Ejecutar Checklist de 6 Pasos"]
    B1 --> B2["Verificar npm run build == 0"]
    B2 --> B3["Subir APP_VERSION en src/lib/version.ts"]
    B3 --> B4["¿Pidió APK/Tauri explícitamente?"]
    B4 -->|NO| B5["NO TOCAR workflows de APK ni Tauri (Regla 6)"]
    B4 -->|SÍ| B6["Actualizar versionCode y build-apk.yml"]
```

---

## 🛠️ 2. Matriz de Síntomas y Acciones Inmediatas

| Síntoma Observado | Diagnóstico Inmediato | Acción Correctiva Obligatoria |
| :--- | :--- | :--- |
| Pantalla congelada tras debilitar un mon | `forceSwitch` no activó el submenú de relevo | Agregar o revisar `useEffect(() => { if (forceSwitch) setCurrentMenu('pokemon'); }, [forceSwitch])`. |
| Sprite no cambia al megaevolucionar | Analizador buscando `'-detailschange'` en vez de `'detailschange'` | Normalizar especie con `normalizeShowdownSpriteSpecies()`. |
| Error al guardar orden de equipo en Team Preview | Sobrescritura de `localStorage` sin propagar metadatos | Hacer `{ ...existingSave, team: newTeam }`. |
| Ataque Z activo en movimiento de otro tipo | Falta validación elemental | Usar `isMoveCompatibleWithZCrystal(moveType, zCrystal)`. |

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[04 - Bitacora de Errores y Aprendizajes]]
- [[09 - Protocolo de Depuracion y Checklist Pre-Entrega]]
