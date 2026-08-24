const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// Replace the specific line in handleBattleLog
// We can use a regex to be safe with line endings
code = code.replace(/setSelectedAction\(null\);\s*setMenuLevel\('root'\);/g, "setSelectedAction(null);\n        setMenuLevel('none');");

fs.writeFileSync('src/pages/CombatPage.tsx', code);
console.log("Patched setMenuLevel in handleBattleLog.");
