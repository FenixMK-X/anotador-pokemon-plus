import fs from 'fs';
import path from 'path';

function getFiles(dir) {
  let files = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      if (!file.startsWith('.')) files = files.concat(getFiles(fullPath));
    } else if (file.endsWith('.md')) {
      files.push(fullPath);
    }
  });
  return files;
}

const allMdFiles = getFiles('pokemon brain');
console.log(`🔍 Verificando conectividad en ${allMdFiles.length} archivos Markdown...`);

let orphanCount = 0;
allMdFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  // Check if it has at least one wikilink [[...]]
  const hasWikilink = /\[\[.+?\]\]/.test(content);
  if (!hasWikilink) {
    console.log(`⚠️ Posible nodo huérfano sin enlaces salientes: ${file}`);
    orphanCount++;
  }
});

console.log(`✅ Nodos sin enlaces salientes (Huérfanos): ${orphanCount}`);
