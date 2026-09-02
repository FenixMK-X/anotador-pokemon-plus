# 💾 Lectores de Partidas (Save Parsers)

#save-parser #inmutabilidad #lectores #gen3 #gen8 #parsedmon

Este nodo describe la arquitectura de los lectores de partidas de Pokémon y las garantías de inmutabilidad del sistema.

---

## 🏛️ Arquitectura de Lectores

Los lectores están ubicados en `src/lib/saveParser/`:

| Generación | Archivo | Formatos Soportados | Notas |
| :--- | :--- | :--- | :--- |
| **Gen 3** | `parsers/gen3.ts` | `.sav` (GBA: Ruby, Sapphire, Emerald, FireRed, LeafGreen) | Offset de memoria y ataques decodificados. |
| **Gen 4** | `parsers/gen4.ts` | `.sav` / `.dsv` (NDS: Diamond, Pearl, Platinum, HGSS) | Soporta bloques pequeños y grandes. |
| **Gen 5** | `parsers/gen5.ts` | `.sav` / `.dsv` (NDS: Black, White, B2W2) | Checksums y encriptación NDS. |
| **Gen 6** | `parsers/gen6.ts` | `.main` (3DS: XY, ORAS) | Desencriptado. |
| **Gen 7** | `parsers/gen7.ts` | `.main` (3DS: Sun, Moon, USUM) | Desencriptado. |
| **Gen 8** | `parsers/gen8.ts` | `.main` (Switch: Sword, Shield) | Formato PK8. |
| **Gen 8a** | `parsers/gen8a.ts` | `.main` (Switch: BDSP, Legends Arceus) | Formato PA8 / PB8. |

---

## 🛡️ Garantía de Inmutabilidad
- **Inviolabilidad:** Bajo la **Regla de Oro N° 1**, ningún archivo dentro de `src/lib/saveParser/` puede ser modificado.
- Todos los cambios de UI, serialización o combate deben hacerse **fuera** de los lectores (en adaptadores, serializers o componentes de página).

---

## 📦 Modelo `ParsedMon`
Estructura unificada de datos devuelta por los lectores:
```typescript
interface ParsedMon {
  slot: number;
  species: number;
  nickname?: string;
  level: number;
  currentHp?: number;
  maxHp?: number;
  ability?: string;
  heldItemId?: number;
  nature?: string;
  gender?: 'M' | 'F' | 'N';
  shiny?: boolean;
  form?: number;
  moves?: number[]; // IDs de movimientos
  ivs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
  evs?: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
}
```

---

## 🔗 Vínculos Relacionados
- [[01 - Reglas de Oro y Directivas]]
- [[05 - Arquitectura y Persistencia]]
