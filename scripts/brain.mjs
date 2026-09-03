import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BRAIN_DIR = path.resolve(__dirname, '../pokemon brain');

const query = process.argv.slice(2).join(' ').trim().toLowerCase();

function searchBrain() {
  if (!fs.existsSync(BRAIN_DIR)) {
    console.error(`[Brain] No se encontro el directorio: ${BRAIN_DIR}`);
    return;
  }

  const files = fs.readdirSync(BRAIN_DIR, { withFileTypes: true });
  const mdFiles = files.filter(f => f.isFile() && f.name.endsWith('.md'));

  console.log(`\n🧠 === POKÉMON BRAIN SEARCH ===`);
  if (!query) {
    console.log(`Bóveda: ${BRAIN_DIR}`);
    console.log(`Nodos disponibles (${mdFiles.length}):`);
    mdFiles.forEach(f => console.log(`  - ${f.name}`));
    console.log(`\nUso: node scripts/brain.mjs <termino_de_busqueda>\n`);
    return;
  }

  console.log(`Buscando: "${query}"...\n`);
  let matches = 0;

  for (const f of mdFiles) {
    const fullPath = path.join(BRAIN_DIR, f.name);
    const content = fs.readFileSync(fullPath, 'utf8');
    const lines = content.split('\n');

    const matchingLines = [];
    lines.forEach((line, idx) => {
      if (line.toLowerCase().includes(query)) {
        matchingLines.push({ num: idx + 1, text: line.trim() });
      }
    });

    if (matchingLines.length > 0) {
      matches += matchingLines.length;
      console.log(`📄 [${f.name}]:`);
      matchingLines.slice(0, 5).forEach(m => {
        console.log(`   L${m.num}: ${m.text}`);
      });
      if (matchingLines.length > 5) {
        console.log(`   ...y ${matchingLines.length - 5} coincidencias más.`);
      }
      console.log('');
    }
  }

  if (matches === 0) {
    console.log(`No se encontraron coincidencias para "${query}".`);
  } else {
    console.log(`Total: ${matches} coincidencias encontradas.`);
  }
}

searchBrain();
