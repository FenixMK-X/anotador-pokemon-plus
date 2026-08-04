---
name: Natures 5x5 cross-reference table
description: Natures are displayed as a Pokémon Champions-style 5x5 grid (stat down rows × stat up columns), not a card list
type: design
---
La sección Naturalezas (en /referencia) usa una tabla cruzada 5×5 estilo Pokémon Champions, NO una lista de tarjetas.

- Componente: `src/components/NatureTable.tsx`. `NatureCard.tsx` fue eliminado.
- Filas (rojo, ↓) = stat que baja; columnas (verde, ↑) = stat que sube. Celda = naturaleza del cruce.
- Diagonal = las 5 neutrales (Fuerte, Dócil, Seria, Tímida, Rara).
- Cada celda muestra nombre ES (principal) + nombre EN (subtítulo).
- El buscador no filtra: resalta con ring dorado las celdas que coinciden y atenúa el resto.
- Compacta a propósito (grid 68px + 5 columnas, fuentes 8-10px) para que quepan las 5 columnas sin scroll en el ancho de la app.
**Why:** el usuario pidió explícitamente este formato con imagen de referencia de Pokémon Champions.
