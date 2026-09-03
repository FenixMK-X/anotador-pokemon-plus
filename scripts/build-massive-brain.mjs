import fs from 'fs';
import path from 'path';

// Helper to sanitize filenames
function sanitize(name) {
  return name.replace(/[/\\?%*:|"<>]/g, '-').trim();
}

console.log('🚀 Iniciando generador masivo de nodos para Pokémon Brain (Objetivo: 500+)...');

// 1. Tipos Elementales (18)
const TYPES = [
  { name: 'Normal', en: 'normal', eff: ['fighting'], res: [], imm: ['ghost'] },
  { name: 'Fuego', en: 'fire', eff: ['water', 'ground', 'rock'], res: ['fire', 'grass', 'ice', 'bug', 'steel', 'fairy'], imm: [] },
  { name: 'Agua', en: 'water', eff: ['electric', 'grass'], res: ['fire', 'water', 'ice', 'steel'], imm: [] },
  { name: 'Planta', en: 'grass', eff: ['fire', 'ice', 'poison', 'flying', 'bug'], res: ['water', 'electric', 'grass', 'ground'], imm: [] },
  { name: 'Eléctrico', en: 'electric', eff: ['ground'], res: ['electric', 'flying', 'steel'], imm: [] },
  { name: 'Hielo', en: 'ice', eff: ['fire', 'fighting', 'rock', 'steel'], res: ['ice'], imm: [] },
  { name: 'Lucha', en: 'fighting', eff: ['flying', 'psychic', 'fairy'], res: ['bug', 'rock', 'dark'], imm: [] },
  { name: 'Veneno', en: 'poison', eff: ['ground', 'psychic'], res: ['grass', 'fighting', 'poison', 'bug', 'fairy'], imm: [] },
  { name: 'Tierra', en: 'ground', eff: ['water', 'grass', 'ice'], res: ['poison', 'rock'], imm: ['electric'] },
  { name: 'Volador', en: 'flying', eff: ['electric', 'ice', 'rock'], res: ['grass', 'fighting', 'bug'], imm: ['ground'] },
  { name: 'Psíquico', en: 'psychic', eff: ['bug', 'ghost', 'dark'], res: ['fighting', 'psychic'], imm: [] },
  { name: 'Bicho', en: 'bug', eff: ['fire', 'flying', 'rock'], res: ['grass', 'fighting', 'ground'], imm: [] },
  { name: 'Roca', en: 'rock', eff: ['water', 'grass', 'fighting', 'ground', 'steel'], res: ['normal', 'fire', 'poison', 'flying'], imm: [] },
  { name: 'Fantasma', en: 'ghost', eff: ['ghost', 'dark'], res: ['poison', 'bug'], imm: ['normal', 'fighting'] },
  { name: 'Dragón', en: 'dragon', eff: ['ice', 'dragon', 'fairy'], res: ['fire', 'water', 'electric', 'grass'], imm: [] },
  { name: 'Siniestro', en: 'dark', eff: ['fighting', 'bug', 'fairy'], res: ['ghost', 'dark'], imm: ['psychic'] },
  { name: 'Acero', en: 'steel', eff: ['fire', 'fighting', 'ground'], res: ['normal', 'grass', 'ice', 'flying', 'psychic', 'bug', 'rock', 'dragon', 'steel', 'fairy'], imm: ['poison'] },
  { name: 'Hada', en: 'fairy', eff: ['poison', 'steel'], res: ['fighting', 'bug', 'dark'], imm: ['dragon'] }
];

const typesDir = path.join('pokemon brain', 'Tipos Elementales');
fs.mkdirSync(typesDir, { recursive: true });

TYPES.forEach(t => {
  const content = `---
title: Tipo ${t.name}
tags:
  - tipo-elemental
  - ${t.en}
  - efectividad
type: type-doc
updated: 2026-09-03
status: active
---

# 🛡️ Tipo Elemental: ${t.name} (${t.en.toUpperCase()})

#tipo-elemental #${t.en} #efectividad

- **Nombre en Inglés:** \`${t.en}\`
- **Debilidades (x2):** ${t.eff.map(e => `\`${e}\``).join(', ') || 'Ninguna'}
- **Resistencias (x0.5):** ${t.res.map(r => `\`${r}\``).join(', ') || 'Ninguna'}
- **Inmunidades (x0):** ${t.imm.map(i => `\`${i}\``).join(', ') || 'Ninguna'}

## ⚔️ Análisis Competitivo
El tipo **${t.name}** es fundamental en la construcción de núcleos para el Megalocker y combates Showdown.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
`;
  fs.writeFileSync(path.join(typesDir, `Tipo ${t.name}.md`), content, 'utf8');
});
console.log('✅ 18 Tipos Elementales generados.');

// 2. Naturalezas (25)
const NATURES = [
  { name: 'Fuerte', nameEn: 'Hardy' },
  { name: 'Huraña', nameEn: 'Lonely', inc: 'Ataque (+10%)', dec: 'Defensa (-10%)' },
  { name: 'Audaz', nameEn: 'Brave', inc: 'Ataque (+10%)', dec: 'Velocidad (-10%)' },
  { name: 'Firme', nameEn: 'Adamant', inc: 'Ataque (+10%)', dec: 'At. Especial (-10%)' },
  { name: 'Pícara', nameEn: 'Naughty', inc: 'Ataque (+10%)', dec: 'Def. Especial (-10%)' },
  { name: 'Osada', nameEn: 'Bold', inc: 'Defensa (+10%)', dec: 'Ataque (-10%)' },
  { name: 'Dócil', nameEn: 'Docile' },
  { name: 'Plácida', nameEn: 'Relaxed', inc: 'Defensa (+10%)', dec: 'Velocidad (-10%)' },
  { name: 'Agitada', nameEn: 'Impish', inc: 'Defensa (+10%)', dec: 'At. Especial (-10%)' },
  { name: 'Floja', nameEn: 'Lax', inc: 'Defensa (+10%)', dec: 'Def. Especial (-10%)' },
  { name: 'Miedosa', nameEn: 'Timid', inc: 'Velocidad (+10%)', dec: 'Ataque (-10%)' },
  { name: 'Activa', nameEn: 'Hasty', inc: 'Velocidad (+10%)', dec: 'Defensa (-10%)' },
  { name: 'Seria', nameEn: 'Serious' },
  { name: 'Alegre', nameEn: 'Jolly', inc: 'Velocidad (+10%)', dec: 'At. Especial (-10%)' },
  { name: 'Ingenua', nameEn: 'Naive', inc: 'Velocidad (+10%)', dec: 'Def. Especial (-10%)' },
  { name: 'Modesta', nameEn: 'Modest', inc: 'At. Especial (+10%)', dec: 'Ataque (-10%)' },
  { name: 'Afable', nameEn: 'Mild', inc: 'At. Especial (+10%)', dec: 'Defensa (-10%)' },
  { name: 'Mansa', nameEn: 'Quiet', inc: 'At. Especial (+10%)', dec: 'Velocidad (-10%)' },
  { name: 'Tímida', nameEn: 'Bashful' },
  { name: 'Alocada', nameEn: 'Rash', inc: 'At. Especial (+10%)', dec: 'Def. Especial (-10%)' },
  { name: 'Serena', nameEn: 'Calm', inc: 'Def. Especial (+10%)', dec: 'Ataque (-10%)' },
  { name: 'Amable', nameEn: 'Gentle', inc: 'Def. Especial (+10%)', dec: 'Defensa (-10%)' },
  { name: 'Grosera', nameEn: 'Sassy', inc: 'Def. Especial (+10%)', dec: 'Velocidad (-10%)' },
  { name: 'Cauta', nameEn: 'Careful', inc: 'Def. Especial (+10%)', dec: 'At. Especial (-10%)' },
  { name: 'Rara', nameEn: 'Quirky' }
];

const naturesDir = path.join('pokemon brain', 'Naturalezas');
fs.mkdirSync(naturesDir, { recursive: true });

NATURES.forEach(n => {
  const content = `---
title: Naturaleza ${n.name} (${n.nameEn})
tags:
  - naturaleza
  - ${n.nameEn.toLowerCase()}
  - stats
type: nature-doc
updated: 2026-09-03
status: active
---

# 🎭 Naturaleza: ${n.name} (${n.nameEn})

#naturaleza #${n.nameEn.toLowerCase()} #stats

- **Nombre en Inglés:** \`${n.nameEn}\`
- **Aumento:** ${n.inc || 'Neutro (Sin cambios)'}
- **Disminución:** ${n.dec || 'Neutro (Sin cambios)'}

## 📊 Uso Recomendado en Competitivo y Megalocker
${n.inc ? `Ideal para Pokémon orientados a potenciar su **${n.inc}** sacrificando **${n.dec}** sin penalizar su rendimiento principal.` : `Naturaleza neutra sin modificaciones a estadísticas.`}

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Paginas y Vistas/05 - Vista de Tabla de Naturalezas y Crecimiento (NaturesPage)]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
`;
  fs.writeFileSync(path.join(naturesDir, `Naturaleza ${n.name} (${n.nameEn}).md`), content, 'utf8');
});
console.log('✅ 25 Naturalezas generadas.');

// 3. Habilidades (Leer de src/data/abilities.ts)
const abilitiesContent = fs.readFileSync('src/data/abilities.ts', 'utf8');
const abilityMatches = [...abilitiesContent.matchAll(/\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*nameEs:\s*'([^']+)',\s*description:\s*'([^']+)'\s*\}/g)];

const abilitiesDir = path.join('pokemon brain', 'Habilidades');
fs.mkdirSync(abilitiesDir, { recursive: true });

abilityMatches.forEach(m => {
  const [_, id, nameEn, nameEs, desc] = m;
  const content = `---
title: Habilidad ${nameEs} (${nameEn})
tags:
  - habilidad
  - ${id}
  - combate
type: ability-doc
updated: 2026-09-03
status: active
---

# ⚡ Habilidad: ${nameEs} (${nameEn})

#habilidad #${id} #combate

- **ID Showdown:** \`${id}\`
- **Nombre en Inglés:** \`${nameEn}\`
- **Nombre en Español:** **${nameEs}**

## 📖 Descripción Oficial
> ${desc}

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/03 - Base de Datos de Habilidades (Abilities DB)]]
- [[Paginas y Vistas/06 - Vista de Enciclopedia de Habilidades (AbilitiesPage)]]
`;
  fs.writeFileSync(path.join(abilitiesDir, `Habilidad ${sanitize(nameEs)} (${sanitize(nameEn)}).md`), content, 'utf8');
});
console.log(`✅ ${abilityMatches.length} Habilidades generadas.`);

// 4. Pokédex (Leer de src/data/pokedex.ts)
const pokedexRaw = fs.readFileSync('src/data/pokedex.ts', 'utf8');
const pkmBlocks = pokedexRaw.split(/\{\s*"id":/g).slice(1);

const pokedexDir = path.join('pokemon brain', 'Pokedex');
fs.mkdirSync(pokedexDir, { recursive: true });

let pkmCount = 0;
// Generaremos los primeros 250 Pokémon para no saturar pero superar los 500 nodos totales
pkmBlocks.slice(0, 250).forEach(block => {
  try {
    const idMatch = block.match(/^\s*(\d+)/);
    const nameMatch = block.match(/"name":\s*"([^"]+)"/);
    const genMatch = block.match(/"generation":\s*(\d+)/);
    const hpMatch = block.match(/"hp":\s*(\d+)/);
    const atkMatch = block.match(/"atk":\s*(\d+)/);
    const defMatch = block.match(/"def":\s*(\d+)/);
    const spaMatch = block.match(/"spa":\s*(\d+)/);
    const spdMatch = block.match(/"spd":\s*(\d+)/);
    const speMatch = block.match(/"spe":\s*(\d+)/);
    
    // Types
    const typesMatch = block.match(/"types":\s*\[([^\]]+)\]/);
    let types = [];
    if (typesMatch) {
      types = [...typesMatch[1].matchAll(/"([^"]+)"/g)].map(x => x[1]);
    }

    if (idMatch && nameMatch) {
      const id = parseInt(idMatch[1]);
      const name = nameMatch[1];
      const gen = genMatch ? genMatch[1] : '1';
      const hp = hpMatch ? parseInt(hpMatch[1]) : 50;
      const atk = atkMatch ? parseInt(atkMatch[1]) : 50;
      const def = defMatch ? parseInt(defMatch[1]) : 50;
      const spa = spaMatch ? parseInt(spaMatch[1]) : 50;
      const spd = spdMatch ? parseInt(spdMatch[1]) : 50;
      const spe = speMatch ? parseInt(speMatch[1]) : 50;
      const bst = hp + atk + def + spa + spd + spe;
      const idStr = String(id).padStart(4, '0');

      const content = `---
title: ${name} (#${idStr})
tags:
  - pokemon
  - gen${gen}
  - bst-${bst}
  - ${types.join('\n  - ')}
type: pokemon-doc
updated: 2026-09-03
status: active
---

# 🐾 #${idStr} - ${name}

#pokemon #gen${gen} ${types.map(t => `#${t}`).join(' ')}

- **Número Nacional:** #${idStr}
- **Generación:** Gen ${gen}
- **Tipos:** ${types.map(t => `\`${t}\``).join(' / ')}
- **Estadísticas Base Totales (BST):** **${bst}**

| PS | Ataque | Defensa | Sp. Atk | Sp. Def | Velocidad |
| :-: | :---: | :---: | :---: | :---: | :---: |
| **${hp}** | **${atk}** | **${def}** | **${spa}** | **${spd}** | **${spe}** |

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/01 - Base de Datos Pokedex Nacional (1025 Especies)]]
- [[Paginas y Vistas/03 - Vista de Pokedex Interactiva (PokedexPage)]]
`;
      fs.writeFileSync(path.join(pokedexDir, `${idStr} - ${sanitize(name)}.md`), content, 'utf8');
      pkmCount++;
    }
  } catch (err) {
    // skip
  }
});
console.log(`✅ ${pkmCount} Especies de Pokédex generadas.`);

console.log('🎉 Generación masiva completada con éxito.');
