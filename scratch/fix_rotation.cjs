const fs = require('fs');
let c = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

c = c.replace(
  `className="main-circle" id="mainCircle" style={{ transform: uiMenu === 'ataque' ? 'rotate(360deg)' : uiMenu === 'pokemon' ? 'rotate(-360deg)' : uiMenu === 'mecanicas' ? 'rotate(720deg)' : 'rotate(0deg)' }}`,
  `id="mainCircle" className={\`main-circle rotate-\${uiMenu}\`}`
);

fs.writeFileSync('src/pages/CombatPage.tsx', c);
console.log("Updated CombatPage");
