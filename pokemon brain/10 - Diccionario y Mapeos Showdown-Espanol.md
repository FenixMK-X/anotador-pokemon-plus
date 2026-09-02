# 📖 Diccionario y Mapeos Showdown-Español

#diccionario #traducciones #tipos #habilidades #movimientos #naturalezas #items

Este nodo recopila los diccionarios de conversión bidireccional entre los nombres en español utilizados en la interfaz y los identificadores en inglés requeridos por Pokémon Showdown.

---

## 🎨 1. Mapeo de Tipos Elementales (`TYPE_TRANSLATIONS`)

| Español | Inglés (Showdown) |
| :--- | :--- |
| `normal` | `normal` |
| `fuego` | `fire` |
| `agua` | `water` |
| `planta` | `grass` |
| `eléctrico` / `electrico` | `electric` |
| `hielo` | `ice` |
| `lucha` | `fighting` |
| `veneno` | `poison` |
| `tierra` | `ground` |
| `volador` | `flying` |
| `psíquico` / `psiquico` | `psychic` |
| `bicho` | `bug` |
| `roca` | `rock` |
| `fantasma` | `ghost` |
| `dragón` / `dragon` | `dragon` |
| `siniestro` | `dark` |
| `acero` | `steel` |
| `hada` | `fairy` |
| `estelar` | `stellar` |

---

## 🎭 2. Naturalezas y Modificadores (`NATURES`)

| Naturaleza | Stat Aumentado (+10%) | Stat Reducido (-10%) | Name Showdown |
| :--- | :--- | :--- | :--- |
| **Firme** (Adamant) | Ataque | Ataque Especial | `Adamant` |
| **Alegre** (Jolly) | Velocidad | Ataque Especial | `Jolly` |
| **Modesta** (Modest) | Ataque Especial | Ataque | `Modest` |
| **Miedosa** (Timid) | Velocidad | Ataque | `Timid` |
| **Cauta** (Careful) | Defensa Especial | Ataque Especial | `Careful` |
| **Agitada** (Impish) | Defensa | Ataque Especial | `Impish` |
| **Serena** (Calm) | Defensa Especial | Ataque | `Calm` |
| **Osada** (Bold) | Defensa | Ataque | `Bold` |

---

## ⚔️ 3. Movimientos y Habilidades
- **Movimientos:** `src/data/moves.ts` (`MOVES`: Record ID -> MoveDetails).
- **Traductor de Ataques:** `src/data/englishNames.ts` (`EN_MOVES`: Record ID -> English Name).
- **Habilidades:** `src/data/abilities.ts` (`ABILITIES`: Array de objetos con `name`, `nameEs`, etc.).

---

## 🔗 Vínculos Relacionados
- [[02 - Sistema de Combate y Showdown]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
