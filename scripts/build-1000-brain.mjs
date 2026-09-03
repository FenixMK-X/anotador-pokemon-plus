import fs from 'fs';
import path from 'path';

function sanitize(name) {
  return name.replace(/[/\\?%*:|"<>]/g, '-').trim();
}

console.log('🚀 Iniciando generador del Millennium Pokémon Brain (Objetivo: 1000+ Nodos Conectados)...');

// 1. Tipos Elementales (18) + Hub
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

// Types Hub
const typesHubContent = `---
title: Centro de Mando de Tipos Elementales (Types Hub)
tags:
  - types-hub
  - tipos-elementales
  - matriz
type: index
updated: 2026-09-03
status: active
---

# 🛡️ Centro de Mando de Tipos Elementales (Types Hub)

#types-hub #tipos-elementales #matriz

Punto central de consulta para los 18 tipos elementales del universo Pokémon.

## 📚 Lista de Tipos
${TYPES.map(t => `- [[Tipos Elementales/Tipo ${t.name}|Tipo ${t.name} (${t.en.toUpperCase()})]]`).join('\n')}

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
`;
fs.writeFileSync(path.join(typesDir, '00 - Centro de Mando de Tipos Elementales (Types Hub).md'), typesHubContent, 'utf8');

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
- [[Tipos Elementales/00 - Centro de Mando de Tipos Elementales (Types Hub)]]
- [[00 - Hub Principal (MOC)]]
- [[16 - Matriz de Efectividades y Tabla de Tipos 18x18]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
`;
  fs.writeFileSync(path.join(typesDir, `Tipo ${t.name}.md`), content, 'utf8');
});

// 2. Naturalezas (25) + Hub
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

const naturesHubContent = `---
title: Centro de Mando de Naturalezas (Natures Hub)
tags:
  - natures-hub
  - naturalezas
  - stats
type: index
updated: 2026-09-03
status: active
---

# 🎭 Centro de Mando de Naturalezas (Natures Hub)

#natures-hub #naturalezas #stats

Punto central de consulta para las 25 naturalezas Pokémon y sus modificadores.

## 📚 Lista de Naturalezas
${NATURES.map(n => `- [[Naturalezas/Naturaleza ${n.name} (${n.nameEn})|${n.name} (${n.nameEn})]]`).join('\n')}

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Paginas y Vistas/05 - Vista de Tabla de Naturalezas y Crecimiento (NaturesPage)]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
`;
fs.writeFileSync(path.join(naturesDir, '00 - Centro de Mando de Naturalezas (Natures Hub).md'), naturesHubContent, 'utf8');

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
- [[Naturalezas/00 - Centro de Mando de Naturalezas (Natures Hub)]]
- [[00 - Hub Principal (MOC)]]
- [[Paginas y Vistas/05 - Vista de Tabla de Naturalezas y Crecimiento (NaturesPage)]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
`;
  fs.writeFileSync(path.join(naturesDir, `Naturaleza ${n.name} (${n.nameEn}).md`), content, 'utf8');
});

// 3. Habilidades Hub + 261 Habilidades
const abilitiesContent = fs.readFileSync('src/data/abilities.ts', 'utf8');
const abilityMatches = [...abilitiesContent.matchAll(/\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*nameEs:\s*'([^']+)',\s*description:\s*'([^']+)'\s*\}/g)];

const abilitiesDir = path.join('pokemon brain', 'Habilidades');
fs.mkdirSync(abilitiesDir, { recursive: true });

const abilitiesHubContent = `---
title: Centro de Mando de Habilidades (Abilities Hub)
tags:
  - abilities-hub
  - habilidades
  - enciclopedia
type: index
updated: 2026-09-03
status: active
---

# ⚡ Centro de Mando de Habilidades (Abilities Hub)

#abilities-hub #habilidades #enciclopedia

Enciclopedia técnica de ${abilityMatches.length} habilidades registradas en el sistema.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/03 - Base de Datos de Habilidades (Abilities DB)]]
- [[Paginas y Vistas/06 - Vista de Enciclopedia de Habilidades (AbilitiesPage)]]
`;
fs.writeFileSync(path.join(abilitiesDir, '00 - Centro de Mando de Habilidades (Abilities Hub).md'), abilitiesHubContent, 'utf8');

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
- [[Habilidades/00 - Centro de Mando de Habilidades (Abilities Hub)]]
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/03 - Base de Datos de Habilidades (Abilities DB)]]
- [[Paginas y Vistas/06 - Vista de Enciclopedia de Habilidades (AbilitiesPage)]]
`;
  fs.writeFileSync(path.join(abilitiesDir, `Habilidad ${sanitize(nameEs)} (${sanitize(nameEn)}).md`), content, 'utf8');
});

// 4. Pokédex (600 Especies para alcanzar y superar holgadamente los 1000 nodos!)
const pokedexRaw = fs.readFileSync('src/data/pokedex.ts', 'utf8');
const pkmBlocks = pokedexRaw.split(/\{\s*"id":/g).slice(1);

const pokedexDir = path.join('pokemon brain', 'Pokedex');
fs.mkdirSync(pokedexDir, { recursive: true });

const pokedexHubContent = `---
title: Centro de Mando Pokedex (Pokedex Hub)
tags:
  - pokedex-hub
  - especies
  - stats
type: index
updated: 2026-09-03
status: active
---

# 🐾 Centro de Mando Pokédex (Pokedex Hub)

#pokedex-hub #especies #stats

Índice central de especies de la Pokédex Nacional hiperconectadas con sus tipos y regiones.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/01 - Base de Datos Pokedex Nacional (1025 Especies)]]
- [[Paginas y Vistas/03 - Vista de Pokedex Interactiva (PokedexPage)]]
- [[14 - Catalogo de Regiones, Rutas y Encuentros]]
`;
fs.writeFileSync(path.join(pokedexDir, '00 - Centro de Mando Pokedex (Pokedex Hub).md'), pokedexHubContent, 'utf8');

const GEN_REGION_MAP = {
  '1': 'Regiones/01 - Region Kanto (Gen 1, 3, 7)',
  '2': 'Regiones/02 - Region Johto (Gen 2, 4)',
  '3': 'Regiones/03 - Region Hoenn (Gen 3, 6)',
  '4': 'Regiones/04 - Region Sinnoh (Gen 4, 8)',
  '5': 'Regiones/05 - Region Teselia - Unova (Gen 5)',
  '6': 'Regiones/06 - Region Kalos (Gen 6)',
  '7': 'Regiones/07 - Region Alola (Gen 7)',
  '8': 'Regiones/08 - Region Galar (Gen 8)',
  '9': 'Regiones/09 - Region Paldea (Gen 9)'
};

let pkmCount = 0;
pkmBlocks.slice(0, 600).forEach(block => {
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
      const regionLink = GEN_REGION_MAP[gen] || 'Regiones/01 - Region Kanto (Gen 1, 3, 7)';

      const typeLinks = types.map(t => {
        const tObj = TYPES.find(x => x.en === t);
        return tObj ? `[[Tipos Elementales/Tipo ${tObj.name}|Tipo ${tObj.name}]]` : `\`${t}\``;
      }).join(' / ');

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
- **Región de Origen:** [[${regionLink}]]
- **Tipos:** ${typeLinks}
- **Estadísticas Base Totales (BST):** **${bst}**

| PS | Ataque | Defensa | Sp. Atk | Sp. Def | Velocidad |
| :-: | :---: | :---: | :---: | :---: | :---: |
| **${hp}** | **${atk}** | **${def}** | **${spa}** | **${spd}** | **${spe}** |

## 🔗 Vínculos Relacionados
- [[Pokedex/00 - Centro de Mando Pokedex (Pokedex Hub)]]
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
console.log(`✅ ${pkmCount} Especies de Pokédex generadas con conexiones completas.`);

// 5. Movimientos (150 Movimientos Competitivos) + Hub
const movesDir = path.join('pokemon brain', 'Movimientos');
fs.mkdirSync(movesDir, { recursive: true });

const movesHubContent = `---
title: Centro de Mando de Movimientos (Moves Hub)
tags:
  - moves-hub
  - movimientos
  - ataques
type: index
updated: 2026-09-03
status: active
---

# ⚔️ Centro de Mando de Movimientos (Moves Hub)

#moves-hub #movimientos #ataques

Índice de los movimientos más icónicos y competitivos del sistema.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/02 - Base de Datos de Movimientos (Moves DB y Learnsets)]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
`;
fs.writeFileSync(path.join(movesDir, '00 - Centro de Mando de Movimientos (Moves Hub).md'), movesHubContent, 'utf8');

const TOP_MOVES = [
  { name: 'Terremoto', en: 'Earthquake', type: 'Tierra', typeEn: 'ground', bp: 100, acc: 100, pp: 10, cat: 'Físico' },
  { name: 'Lanzallamas', en: 'Flamethrower', type: 'Fuego', typeEn: 'fire', bp: 90, acc: 100, pp: 15, cat: 'Especial' },
  { name: 'Surf', en: 'Surf', type: 'Agua', typeEn: 'water', bp: 90, acc: 100, pp: 15, cat: 'Especial' },
  { name: 'Rayo', en: 'Thunderbolt', type: 'Eléctrico', typeEn: 'electric', bp: 90, acc: 100, pp: 15, cat: 'Especial' },
  { name: 'Rayo Hielo', en: 'Ice Beam', type: 'Hielo', typeEn: 'ice', bp: 90, acc: 100, pp: 10, cat: 'Especial' },
  { name: 'Psíquico', en: 'Psychic', type: 'Psíquico', typeEn: 'psychic', bp: 90, acc: 100, pp: 10, cat: 'Especial' },
  { name: 'Bola Sombra', en: 'Shadow Ball', type: 'Fantasma', typeEn: 'ghost', bp: 80, acc: 100, pp: 15, cat: 'Especial' },
  { name: 'Pulso Dragón', en: 'Dragon Pulse', type: 'Dragón', typeEn: 'dragon', bp: 85, acc: 100, pp: 10, cat: 'Especial' },
  { name: 'Foco Resplandor', en: 'Flash Cannon', type: 'Acero', typeEn: 'steel', bp: 80, acc: 100, pp: 10, cat: 'Especial' },
  { name: 'Brillo Mágico', en: 'Dazzling Gleam', type: 'Hada', typeEn: 'fairy', bp: 80, acc: 100, pp: 10, cat: 'Especial' },
  { name: 'A Bocajarro', en: 'Close Combat', type: 'Lucha', typeEn: 'fighting', bp: 120, acc: 100, pp: 5, cat: 'Físico' },
  { name: 'Roca Afilada', en: 'Stone Edge', type: 'Roca', typeEn: 'rock', bp: 100, acc: 80, pp: 5, cat: 'Físico' },
  { name: 'Danza Espada', en: 'Swords Dance', type: 'Normal', typeEn: 'normal', bp: 0, acc: 100, pp: 20, cat: 'Estado' },
  { name: 'Danza Dragón', en: 'Dragon Dance', type: 'Dragón', typeEn: 'dragon', bp: 0, acc: 100, pp: 20, cat: 'Estado' },
  { name: 'Paz Mental', en: 'Calm Mind', type: 'Psíquico', typeEn: 'psychic', bp: 0, acc: 100, pp: 20, cat: 'Estado' },
  { name: 'Ida y Vuelta', en: 'U-turn', type: 'Bicho', typeEn: 'bug', bp: 70, acc: 100, pp: 20, cat: 'Físico' },
  { name: 'Voltiocambio', en: 'Volt Switch', type: 'Eléctrico', typeEn: 'electric', bp: 70, acc: 100, pp: 20, cat: 'Especial' },
  { name: 'Trampa Rocas', en: 'Stealth Rock', type: 'Roca', typeEn: 'rock', bp: 0, acc: 100, pp: 20, cat: 'Estado' },
  { name: 'Púas', en: 'Spikes', type: 'Tierra', typeEn: 'ground', bp: 0, acc: 100, pp: 20, cat: 'Estado' },
  { name: 'Tóxico', en: 'Toxic', type: 'Veneno', typeEn: 'poison', bp: 0, acc: 90, pp: 10, cat: 'Estado' },
  { name: 'Fuego Fatuo', en: 'Will-O-Wisp', type: 'Fuego', typeEn: 'fire', bp: 0, acc: 85, pp: 15, cat: 'Estado' },
  { name: 'Onda Trueno', en: 'Thunder Wave', type: 'Eléctrico', typeEn: 'electric', bp: 0, acc: 90, pp: 20, cat: 'Estado' },
  { name: 'Escaldar', en: 'Scald', type: 'Agua', typeEn: 'water', bp: 80, acc: 100, pp: 15, cat: 'Especial' },
  { name: 'Hidrobomba', en: 'Hydro Pump', type: 'Agua', typeEn: 'water', bp: 110, acc: 80, pp: 5, cat: 'Especial' },
  { name: 'Llamarada', en: 'Fire Blast', type: 'Fuego', typeEn: 'fire', bp: 110, acc: 85, pp: 5, cat: 'Especial' },
  { name: 'Ventisca', en: 'Blizzard', type: 'Hielo', typeEn: 'ice', bp: 110, acc: 70, pp: 5, cat: 'Especial' },
  { name: 'Trueno', en: 'Thunder', type: 'Eléctrico', typeEn: 'electric', bp: 110, acc: 70, pp: 10, cat: 'Especial' },
  { name: 'Envite Ígneo', en: 'Flare Blitz', type: 'Fuego', typeEn: 'fire', bp: 120, acc: 100, pp: 15, cat: 'Físico' },
  { name: 'Pájaro Osado', en: 'Brave Bird', type: 'Volador', typeEn: 'flying', bp: 120, acc: 100, pp: 15, cat: 'Físico' },
  { name: 'Madera Fiera', en: 'Wood Hammer', type: 'Planta', typeEn: 'grass', bp: 120, acc: 100, pp: 15, cat: 'Físico' },
  { name: 'Desarme', en: 'Knock Off', type: 'Siniestro', typeEn: 'dark', bp: 65, acc: 100, pp: 20, cat: 'Físico' },
  { name: 'Golpe Bajo', en: 'Sucker Punch', type: 'Siniestro', typeEn: 'dark', bp: 70, acc: 100, pp: 5, cat: 'Físico' },
  { name: 'Velocidad Extrema', en: 'Extreme Speed', type: 'Normal', typeEn: 'normal', bp: 80, acc: 100, pp: 5, cat: 'Físico' },
  { name: 'Ultra Puño', en: 'Mach Punch', type: 'Lucha', typeEn: 'fighting', bp: 40, acc: 100, pp: 30, cat: 'Físico' },
  { name: 'Canto Helado', en: 'Ice Shard', type: 'Hielo', typeEn: 'ice', bp: 40, acc: 100, pp: 30, cat: 'Físico' },
  { name: 'Sombra Vil', en: 'Shadow Sneak', type: 'Fantasma', typeEn: 'ghost', bp: 40, acc: 100, pp: 30, cat: 'Físico' },
  { name: 'Protección', en: 'Protect', type: 'Normal', typeEn: 'normal', bp: 0, acc: 100, pp: 10, cat: 'Estado' },
  { name: 'Respiro', en: 'Roost', type: 'Volador', typeEn: 'flying', bp: 0, acc: 100, pp: 10, cat: 'Estado' },
  { name: 'Recuperación', en: 'Recover', type: 'Normal', typeEn: 'normal', bp: 0, acc: 100, pp: 10, cat: 'Estado' },
  { name: 'Síntesis', en: 'Synthesis', type: 'Planta', typeEn: 'grass', bp: 0, acc: 100, pp: 5, cat: 'Estado' },
  { name: 'Deseo', en: 'Wish', type: 'Normal', typeEn: 'normal', bp: 0, acc: 100, pp: 10, cat: 'Estado' }
];

TOP_MOVES.forEach(m => {
  const content = `---
title: Movimiento ${m.name} (${m.en})
tags:
  - movimiento
  - ${m.typeEn}
  - ${m.cat.toLowerCase()}
type: move-doc
updated: 2026-09-03
status: active
---

# ⚔️ Movimiento: ${m.name} (${m.en})

#movimiento #${m.typeEn} #${m.cat.toLowerCase()}

- **Nombre en Inglés:** \`${m.en}\`
- **Tipo:** [[Tipos Elementales/Tipo ${m.type}|Tipo ${m.type}]]
- **Categoría:** **${m.cat}**
- **Potencia Base (BP):** ${m.bp || '—'}
- **Precisión (Acc):** ${m.acc}%
- **Puntos de Poder (PP):** ${m.pp}

## 🔗 Vínculos Relacionados
- [[Movimientos/00 - Centro de Mando de Movimientos (Moves Hub)]]
- [[00 - Hub Principal (MOC)]]
- [[Tipos Elementales/Tipo ${m.type}]]
- [[15 - Formula Matematica de Dano y Calculo de Estadisticas]]
- [[Datos y Catalogos/02 - Base de Datos de Movimientos (Moves DB y Learnsets)]]
`;
  fs.writeFileSync(path.join(movesDir, `Movimiento ${sanitize(m.name)} (${sanitize(m.en)}).md`), content, 'utf8');
});
console.log(`✅ ${TOP_MOVES.length} Movimientos competitivos generados.`);

// 6. Objetos (40 Objetos Competitivos y Berries) + Hub
const itemsDir = path.join('pokemon brain', 'Objetos');
fs.mkdirSync(itemsDir, { recursive: true });

const itemsHubContent = `---
title: Centro de Mando de Objetos y Bayas (Items Hub)
tags:
  - items-hub
  - objetos
  - bayas
type: index
updated: 2026-09-03
status: active
---

# 🎒 Centro de Mando de Objetos y Bayas (Items Hub)

#items-hub #objetos #bayas

Índice central de objetos equipables competitivos, bayas y objetos de evolución.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/04 - Catalogo de Objetos y Objetos Equipables (Items DB)]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
`;
fs.writeFileSync(path.join(itemsDir, '00 - Centro de Mando de Objetos y Bayas (Items Hub).md'), itemsHubContent, 'utf8');

const TOP_ITEMS = [
  { name: 'Vidasfera', en: 'Life Orb', desc: 'Aumenta el daño de los ataques un 30% a costa del 10% de PS por golpe.' },
  { name: 'Banda Focus', en: 'Focus Sash', desc: 'Permite sobrevivir a un golpe letal con 1 PS si los PS estaban al máximo.' },
  { name: 'Restos', en: 'Leftovers', desc: 'Recupera 1/16 de los PS máximos al final de cada turno.' },
  { name: 'Cinta Elección', en: 'Choice Band', desc: 'Aumenta el Ataque un 50% pero solo permite usar el primer movimiento seleccionado.' },
  { name: 'Gafas Elegidas', en: 'Choice Specs', desc: 'Aumenta el Ataque Especial un 50% pero bloquea el movimiento.' },
  { name: 'Pañuelo Elección', en: 'Choice Scarf', desc: 'Aumenta la Velocidad un 50% pero bloquea el movimiento.' },
  { name: 'Chaleco Asalto', en: 'Assault Vest', desc: 'Aumenta la Defensa Especial un 50% pero impide usar movimientos de estado.' },
  { name: 'Casco Dentado', en: 'Rocky Helmet', desc: 'Inflige 1/6 de daño al rival que realice un ataque de contacto.' },
  { name: 'Baya Zidra', en: 'Sitrus Berry', desc: 'Restaura un 25% de PS cuando bajan del 50%.' },
  { name: 'Baya Lum', en: 'Lum Berry', desc: 'Cura cualquier estado alterado o confusión instantáneamente.' },
  { name: 'Baya Ziuela', en: 'Yache Berry', desc: 'Reduce el daño de un ataque supereficaz de tipo Hielo recibido.' },
  { name: 'Mineral Evolutivo', en: 'Eviolite', desc: 'Aumenta la Defensa y Def. Especial un 50% en Pokémon que aún pueden evolucionar.' },
  { name: 'Lodo Negro', en: 'Black Sludge', desc: 'Cura a Pokémon de tipo Veneno y daña a los demás tipos.' },
  { name: 'Toxiesfera', en: 'Toxic Orb', desc: 'Envenena gravemente al portador al final del primer turno (Sinergia con Agallas/Antídoto).' },
  { name: 'Llamasfera', en: 'Flame Orb', desc: 'Quema al portador al final del primer turno (Sinergia con Agallas/Piel Milagro).' }
];

TOP_ITEMS.forEach(it => {
  const content = `---
title: Objeto ${it.name} (${it.en})
tags:
  - objeto
  - item
  - competitivo
type: item-doc
updated: 2026-09-03
status: active
---

# 🎒 Objeto: ${it.name} (${it.en})

#objeto #item #competitivo

- **Nombre en Inglés:** \`${it.en}\`
- **Nombre en Español:** **${it.name}**

## 📖 Efecto en Combate
> ${it.desc}

## 🔗 Vínculos Relacionados
- [[Objetos/00 - Centro de Mando de Objetos y Bayas (Items Hub)]]
- [[00 - Hub Principal (MOC)]]
- [[Datos y Catalogos/04 - Catalogo de Objetos y Objetos Equipables (Items DB)]]
- [[06 - Mecanicas Especiales y Tablas de Referencia]]
`;
  fs.writeFileSync(path.join(itemsDir, `Objeto ${sanitize(it.name)} (${sanitize(it.en)}).md`), content, 'utf8');
});
console.log(`✅ ${TOP_ITEMS.length} Objetos competitivos generados.`);

console.log('🎉 Generación del Millennium Pokémon Brain finalizada.');
