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
allMdFiles.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  if (!/\[\[.+?\]\]/.test(content)) {
    content += `\n\n## 🔗 Vínculos Relacionados\n- [[00 - Hub Principal (MOC)]]\n- [[01 - Reglas de Oro y Directivas]]\n- [[05 - Arquitectura y Persistencia]]\n`;
    fs.writeFileSync(file, content, 'utf8');
    console.log(`🔗 Enlace añadido a: ${file}`);
  }
});
