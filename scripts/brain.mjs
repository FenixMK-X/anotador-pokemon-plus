import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BRAIN_DIR = path.resolve(__dirname, '../pokemon brain');

const args = process.argv.slice(2);
const command = args[0]?.toLowerCase() || 'help';

const TYPE_CHART = {
  normal:   { rock: 0.5, ghost: 0, steel: 0.5 },
  fire:     { fire: 0.5, water: 0.5, grass: 2, ice: 2, bug: 2, rock: 0.5, dragon: 0.5, steel: 2 },
  water:    { fire: 2, water: 0.5, grass: 0.5, ground: 2, rock: 2, dragon: 0.5 },
  grass:    { fire: 0.5, water: 2, grass: 0.5, poison: 0.5, ground: 2, flying: 0.5, bug: 0.5, rock: 2, dragon: 0.5, steel: 0.5 },
  electric: { water: 2, grass: 0.5, electric: 0.5, ground: 0, flying: 2, dragon: 0.5 },
  ice:      { fire: 0.5, water: 0.5, grass: 2, ice: 0.5, ground: 2, flying: 2, dragon: 2, steel: 0.5 },
  fighting: { normal: 2, ice: 2, poison: 0.5, flying: 0.5, psychic: 0.5, bug: 0.5, rock: 2, ghost: 0, dark: 2, steel: 2, fairy: 0.5 },
  poison:   { grass: 2, poison: 0.5, ground: 0.5, rock: 0.5, ghost: 0.5, steel: 0, fairy: 2 },
  ground:   { fire: 2, grass: 0.5, electric: 2, poison: 2, flying: 0, bug: 0.5, rock: 2, steel: 2 },
  flying:   { grass: 2, electric: 0.5, fighting: 2, bug: 2, rock: 0.5, steel: 0.5 },
  psychic:  { fighting: 2, poison: 2, psychic: 0.5, dark: 0, steel: 0.5 },
  bug:      { fire: 0.5, grass: 2, fighting: 0.5, poison: 0.5, flying: 0.5, psychic: 2, ghost: 0.5, dark: 2, steel: 0.5, fairy: 0.5 },
  rock:     { fire: 2, ice: 2, fighting: 0.5, ground: 0.5, flying: 2, bug: 2, steel: 0.5 },
  ghost:    { normal: 0, psychic: 2, ghost: 2, dark: 0.5 },
  dragon:   { dragon: 2, steel: 0.5, fairy: 0 },
  dark:     { fighting: 0.5, psychic: 2, ghost: 2, dark: 0.5, fairy: 0.5 },
  steel:    { fire: 0.5, water: 0.5, electric: 0.5, ice: 2, rock: 2, steel: 0.5, fairy: 2 },
  fairy:    { fire: 0.5, fighting: 2, poison: 0.5, dragon: 2, dark: 2, steel: 0.5 }
};

function getAllMdFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of list) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory() && !item.name.startsWith('.')) {
      results = results.concat(getAllMdFiles(fullPath));
    } else if (item.isFile() && item.name.endsWith('.md')) {
      results.push(fullPath);
    }
  }
  return results;
}

function handleSearch(query) {
  const mdFiles = getAllMdFiles(BRAIN_DIR);
  console.log(`\n🧠 [Pokémon Brain] Buscando: "${query}"...\n`);
  let matches = 0;

  for (const file of mdFiles) {
    const relName = path.relative(BRAIN_DIR, file);
    const content = fs.readFileSync(file, 'utf8');
    const lines = content.split('\n');
    const matched = [];

    lines.forEach((line, idx) => {
      if (line.toLowerCase().includes(query.toLowerCase())) {
        matched.push({ num: idx + 1, text: line.trim() });
      }
    });

    if (matched.length > 0) {
      matches += matched.length;
      console.log(`📄 [${relName}]:`);
      matched.slice(0, 4).forEach(m => console.log(`   L${m.num}: ${m.text}`));
      if (matched.length > 4) console.log(`   ...y ${matched.length - 4} más.`);
      console.log('');
    }
  }
  console.log(`Total: ${matches} coincidencias.\n`);
}

function handleErrors() {
  const errorFile = path.join(BRAIN_DIR, '04 - Bitacora de Errores y Aprendizajes.md');
  if (!fs.existsSync(errorFile)) {
    console.error('No se encontró la bitácora de errores.');
    return;
  }
  const content = fs.readFileSync(errorFile, 'utf8');
  console.log(`\n🚨 === BITÁCORA DE ERRORES Y APRENDIZAJES ===\n`);
  const lines = content.split('\n');
  lines.forEach(l => {
    if (l.startsWith('## 🚫 Error')) {
      console.log(`\n${l}`);
    } else if (l.startsWith('- **Síntoma:**') || l.startsWith('- **Solución / Regla de Aprendizaje:**')) {
      console.log(`  ${l}`);
    }
  });
  console.log('\n');
}

function handleTypes(t1, t2) {
  if (!t1 || !TYPE_CHART[t1]) {
    console.log(`Tipo inválido: "${t1}". Tipos válidos: ${Object.keys(TYPE_CHART).join(', ')}`);
    return;
  }
  console.log(`\n🛡️ === ANÁLISIS DEFENSIVO: [${t1.toUpperCase()}${t2 ? ' / ' + t2.toUpperCase() : ''}] ===\n`);
  const weaknesses = [];
  const resistances = [];
  const immunities = [];

  for (const atkType of Object.keys(TYPE_CHART)) {
    let mult = TYPE_CHART[atkType][t1] !== undefined ? TYPE_CHART[atkType][t1] : 1;
    if (t2 && TYPE_CHART[atkType]) {
      const mult2 = TYPE_CHART[atkType][t2] !== undefined ? TYPE_CHART[atkType][t2] : 1;
      mult *= mult2;
    }

    if (mult === 0) immunities.push(atkType);
    else if (mult > 1) weaknesses.push(`${atkType} (${mult}x)`);
    else if (mult < 1) resistances.push(`${atkType} (${mult}x)`);
  }

  console.log(`🔴 Debilidades: ${weaknesses.join(', ') || 'Ninguna'}`);
  console.log(`🟢 Resistencias: ${resistances.join(', ') || 'Ninguna'}`);
  console.log(`⚪ Inmunidades: ${immunities.join(', ') || 'Ninguna'}\n`);
}

function showHelp() {
  console.log(`\n🧠 === POKÉMON BRAIN CLI v2.0 ===`);
  console.log(`Uso:`);
  console.log(`  node scripts/brain.mjs search <query>    -> Buscar texto en todas las notas`);
  console.log(`  node scripts/brain.mjs errors            -> Ver resumen de errores aprendidos`);
  console.log(`  node scripts/brain.mjs types <t1> [t2]   -> Calcular debilidades y resistencias`);
  console.log(`  node scripts/brain.mjs <termino>         -> Búsqueda rápida directa\n`);
}

if (command === 'search') {
  handleSearch(args.slice(1).join(' '));
} else if (command === 'errors') {
  handleErrors();
} else if (command === 'types' || command === 'type') {
  handleTypes(args[1]?.toLowerCase(), args[2]?.toLowerCase());
} else if (command === 'help') {
  showHelp();
} else {
  handleSearch(args.join(' '));
}
