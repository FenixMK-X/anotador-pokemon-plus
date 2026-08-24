const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const start = code.indexOf('<style>{`');
const end = code.indexOf('`}</style>') + '`}</style>'.length;

if (start !== -1 && end !== -1) {
  // Extract CSS
  let cssContent = code.substring(start + 9, end - 10);
  
  // Clean up the CSS a bit (remove the dynamic string interpolation artifacts if any, but there shouldn't be any)
  fs.appendFileSync('src/index.css', '\n/* PERSONA 5 COMBAT UI */\n' + cssContent);
  
  // Remove from component
  code = code.substring(0, start) + code.substring(end);
  fs.writeFileSync('src/pages/CombatPage.tsx', code);
  console.log("Moved CSS to index.css");
} else {
  console.log("Could not find style tag.");
}
