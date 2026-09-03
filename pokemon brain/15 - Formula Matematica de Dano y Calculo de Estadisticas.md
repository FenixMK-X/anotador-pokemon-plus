---
title: Formula Matematica de Dano y Calculo de Estadisticas
tags:
  - matematicas
  - combate
  - stats
  - formula-dano
  - showdown
type: domain-reference
updated: 2026-09-03
status: active
---

# 📐 Fórmula Matemática de Daño y Cálculo de Estadísticas

#matematicas #combate #stats #formula-dano #showdown

Este nodo detalla los algoritmos matemáticos exactos utilizados por Pokémon Showdown (`@pkmn/sim`) para calcular estadísticas y resolver el daño en cada turno.

---

## ⚔️ 1. Fórmula Canónica de Daño (Generaciones 5 a 9)

El daño final infligido por un ataque físico o especial se calcula mediante:

$$Daño = \left( \left\lfloor \frac{\left\lfloor \frac{2 \times Nivel}{5} + 2 \right\rfloor \times Poder \times \frac{Ataque}{Defensa}}{50} \right\rfloor + 2 \right) \times Modificadores$$

Donde **$Modificadores$** es el producto encadenado de:

$$Modificadores = Targets \times PB \times Weather \times GlaiveRush \times Critical \times random \times STAB \times Type \times Burn \times other$$

### Desglose de Factores:
- **$Targets$:** `0.75` si el ataque golpea a múltiples objetivos en combates dobles; `1.0` en individuales.
- **$PB$ (Parental Bond):** `0.25` para el segundo golpe de Mega Kangaskhan.
- **$Weather$ (Clima):** `1.5` (Fuego en Sol / Agua en Lluvia); `0.5` (Agua en Sol / Fuego en Lluvia).
- **$Critical$ (Golpe Crítico):** `1.5` (ignora aumentos de defensa del rival y caídas de ataque del usuario).
- **$random$ (Factor de Aleatoriedad):** Entero uniforme entre `85` y `100` dividido por `100` (rango: $0.85$ a $1.00$).
- **$STAB$ (Same Type Attack Bonus):**
  - Normal: `1.5` si el ataque coincide con uno de los tipos del Pokémon.
  - Habilidad Adaptable (*Adaptability*): `2.0`.
  - **Teracristalización:**
    - Mismo tipo original (STAB previo + Teratipo idéntico): `2.0` (o `2.25` con Adaptable).
    - Teratipo diferente a los tipos base: `1.5` en ataques del nuevo Teratipo y mantiene `1.5` en los tipos originales.
- **$Type$ (Efectividad Elemental):** `0.0` (Inmune), `0.25` (Muy poco eficaz doble), `0.5` (Poco eficaz), `1.0` (Neutral), `2.0` (Súper eficaz), `4.0` (Súper eficaz doble).
- **$Burn$ (Quemadura):** `0.5` en ataques físicos (a menos que el atacante tenga la habilidad *Agallas / Guts*).

---

## 📊 2. Fórmula de Cálculo de Estadísticas

### A. Puntos de Salud (PS / HP):
$$HP = \left\lfloor \frac{(2 \times Base + IV + \lfloor \frac{EV}{4} \rfloor) \times Nivel}{100} \right\rfloor + Nivel + 10$$
*(Excepción: Shedinja siempre tiene $HP = 1$).*

### B. Otras Estadísticas (Ataque, Defensa, SpA, SpD, Velocidad):
$$Stat = \left\lfloor \left( \left\lfloor \frac{(2 \times Base + IV + \lfloor \frac{EV}{4} \rfloor) \times Nivel}{100} \right\rfloor + 5 \right) \times Naturaleza \right\rfloor$$

Donde **$Naturaleza$** vale:
- `1.1` si la naturaleza es favorable al stat (ej. Firme para Ataque).
- `0.9` si la naturaleza es desfavorable (ej. Firme para SpA).
- `1.0` si la naturaleza es neutra o no afecta al stat.

---

## ⏱️ 3. Prioridad de Movimientos y Resolución de Turno

Showdown ordena las acciones de cada turno siguiendo esta jerarquía:
1. **Bracket de Prioridad:** De $+5$ (Refuerzo) hasta $-7$ (Espacio Raro). Ataques comunes como *Velocidad Extrema* (+2), *Ataque Rápido* / *Golpe Bajo* (+1), ataques estándar (0), *Contador* / *Manto Espejo* (-5).
2. **Velocidad Efectiva:** El Pokémon con mayor stat de Velocidad tras aplicar modificadores (Parálisis $0.5\times$, *Pañuelo Elegido / Choice Scarf* $1.5\times$, *Viento Afín / Tailwind* $2.0\times$).
3. **Speed Tie:** Si dos Pokémon tienen exactamente la misma Velocidad efectiva y prioridad, Showdown realiza un sorteo aleatorio ($50\% / 50\%$).

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[02 - Sistema de Combate y Showdown]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
- [[10 - Diccionario y Mapeos Showdown-Espanol]]
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]
