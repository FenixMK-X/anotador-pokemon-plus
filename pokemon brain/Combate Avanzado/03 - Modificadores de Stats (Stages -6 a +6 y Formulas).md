---
title: Modificadores de Stats (Stages -6 a +6 y Formulas)
tags:
  - combate
  - stat-stages
  - modificadores
type: domain-reference
updated: 2026-09-03
status: active
---

# 📈 Modificadores de Stats (Stages -6 a +6 y Fórmulas)

#combate #stat-stages #modificadores

## 🧮 1. Multiplicadores de Ataque, Defensa, SpA, SpD y Velocidad

$$\text{Multiplicador} = \begin{cases} 
\frac{2 + \text{Stage}}{2} & \text{si } \text{Stage} \ge 0 \\
\frac{2}{2 - \text{Stage}} & \text{si } \text{Stage} < 0 
\end{cases}$$

| Stage | Multiplicador | Porcentaje |
| :---: | :---: | :---: |
| **+6** | $8/2 = 4.0\times$ | +300% |
| **+2** (Danza Espada) | $4/2 = 2.0\times$ | +100% |
| **+1** (Danza Dragón) | $3/2 = 1.5\times$ | +50% |
| **0** (Neutro) | $2/2 = 1.0\times$ | 100% |
| **-1** (Intimidación) | $2/3 \approx 0.67\times$ | -33.3% |
| **-2** | $2/4 = 0.5\times$ | -50% |
| **-6** | $2/8 = 0.25\times$ | -75% |

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
