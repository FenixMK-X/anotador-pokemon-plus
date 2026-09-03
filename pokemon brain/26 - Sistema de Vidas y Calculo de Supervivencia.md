---
title: Sistema de Vidas y Calculo de Supervivencia
tags:
  - vidas
  - supervivencia
  - display
  - megalocker
type: feature-doc
updated: 2026-09-03
status: active
---

# ❤️ Sistema de Vidas y Cálculo de Supervivencia

#vidas #supervivencia #display #megalocker

Este nodo documenta la gestión de vidas globales mostrada en `src/components/common/LivesDisplay.tsx`.

---

## 📊 1. Estados de Peligro y Alertas

- **Zona Segura ($> 5$ vidas):** Indicador en verde esmeralda.
- **Zona de Alerta ($3 - 5$ vidas):** Indicador en amarillo ámbar con pulsación leve.
- **Zona Crítica ($1 - 2$ vidas):** Indicador en rojo carmesí con efecto de latido acelerado (animación CSS `pulse`).
- **Game Over ($0$ vidas):** Modal de fin de Megalocker con opción de consultar estadísticas de la aventura.

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[11 - Modos de Juego y Reglas del Megalocker]]
