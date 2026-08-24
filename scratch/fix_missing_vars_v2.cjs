const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const target = "let uiMenu = 'none';";
const injection = `let uiMenu = 'none';\n              const myName = myState?.name || '???';\n              const oppName = oppState?.name || 'ENEMIGO';`;

code = code.replace(target, injection);

fs.writeFileSync('src/pages/CombatPage.tsx', code);
console.log("Injected oppName and myName!");
