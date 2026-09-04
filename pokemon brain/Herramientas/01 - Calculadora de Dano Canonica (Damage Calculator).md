---
title: Calculadora de Dano Canonica (Damage Calculator)
tags:
  - herramienta
  - calculadora-dano
  - showdown
  - math
type: tool-doc
updated: 2026-09-03
status: active
---

# 🧮 Calculadora de Daño Canónica (Damage Calculator)

#herramienta #calculadora-dano #showdown #math

Módulo táctico integrado para predecir con exactitud matemática el resultado de cualquier ataque antes de arriesgar una vida de Megalocker.

---

## 📐 Implementación Matemática
La calculadora utiliza la fórmula canónica de Pokémon Showdown / Gen 9:
$$\text{BaseDamage} = \left\lfloor \frac{\left\lfloor \frac{2 \times \text{Level}}{5} + 2 \right\rfloor \times \text{Power} \times \frac{A}{D}}{50} \right\rfloor + 2$$

Con los siguientes modificadores en serie:
- **STAB:** $1.5\times$ (o $2.0\times$ con Teracristalización doble/Adaptabilidad).
- **Efectividad de Tipos:** $0\times, 0.25\times, 0.5\times, 1\times, 2\times, 4\times$ mediante la matriz 18x18.
- **Clima:** $1.5\times$ (Sol en Fuego / Lluvia en Agua), $0.5\times$ (Sol en Agua / Lluvia en Fuego).
- **Pantallas:** $0.5\times$ (Reflejo para Físico / Pantalla de Luz para Especial).
- **Objetos:** Vidasfera ($1.3\times$), Cinta Elección ($1.5\times$ Atk), Gafas Elección ($1.5\times$ SpA).
- **Rolls Aleatorios:** 16 valores discretos de $0.85$ a $1.00$.

---

## 🔗 Vínculos Relacionados
- [[Herramientas/00 - Centro de Mando de Herramientas Tacticas (Tools Hub)]]
- [[Herramientas/03 - Base de Datos Canonica de Movimientos (Move Data Engine)]]
- [[Herramientas/04 - Base de Datos Canonica de Objetos Competitivos (Item Data Engine)]]
- [[00 - Hub Principal (MOC)]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]
- [[02 - Sistema de Combate y Showdown]]
- [[Paginas y Vistas/02 - Vista de Equipo y Anotador (TeamPage)]]
