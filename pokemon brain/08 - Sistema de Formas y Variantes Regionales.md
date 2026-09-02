# 🧬 Sistema de Formas y Variantes Regionales

#formas #alola #galar #hisui #megas #gigamax #forms-data

Este nodo describe el manejo de formas alternas, variantes regionales (Alola, Galar, Hisui) y formas especiales en `src/data/forms.ts` y en los lectores de partidas.

---

## 🧭 Estructura de `FORMS` (`src/data/forms.ts`)

Las formas se indexan por número de Pokédex y número de forma interna:

```typescript
export const FORMS: Record<number, Record<number, FormDetails>> = {
  // Ejemplo: Raichu (26)
  26: {
    1: { id: 10100, suffix: 'alola', name: 'Raichu de Alola', types: ['electric', 'psychic'] }
  },
  // Ejemplo: Charizard (6)
  6: {
    1: { id: 10034, suffix: 'mega-x', name: 'Mega Charizard X', types: ['fire', 'dragon'] },
    2: { id: 10035, suffix: 'mega-y', name: 'Mega Charizard Y', types: ['fire', 'flying'] },
    3: { id: 10196, suffix: 'gmax', name: 'Charizard Gigamax', types: ['fire', 'flying'] }
  }
};
```

---

## 🔒 Regla de Oro N° 1 y el Byte `form`
- El byte de forma (`mon.form`) es el **único campo** que se extrajo con excepción explícita en los lectores base para permitir distinguir formas regionales (ej. Vulpix de Alola vs Vulpix de Kanto) directamente desde el archivo de guardado sin alterar la lógica central del lector.
- El valor numérico del byte `form` se mapea a través del diccionario `FORMS[mon.species][mon.form]`.

---

## 🖼️ Mapeo de Sprites para Showdown
- Las formas deben convertirse al identificador exacto de Showdown:
  - Formas regionales: `vulpix-alola`, `zigzagoon-galar`, `growlithe-hisui`.
  - Mega evoluciones: `charizard-megax`, `charizard-megay`, `lucario-mega`.
  - Gigamax: `charizard-gmax`, `gengar-gmax`.

---

## 🔗 Vínculos Relacionados
- [[01 - Reglas de Oro y Directivas]]
- [[03 - Lectores de Partidas (Save Parsers)]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
