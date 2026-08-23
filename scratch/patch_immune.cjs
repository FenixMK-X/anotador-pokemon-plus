const fs = require('fs');

let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf-8');

// Add immune and fail parsing
const immuneCode = `
        } else if (action === '-miss') {
          setActionLog('¡El ataque falló!'); delay = 800;
        } else if (action === '-immune') {
          const pokeName = parts[2] ? parts[2].substring(5) : 'el objetivo';
          setActionLog(\`¡No afecta a \${pokeName}!\`); delay = 1000;
        } else if (action === '-fail') {
          setActionLog('¡Pero falló!'); delay = 800;
        } else if (action === '-block') {
          setActionLog('¡El ataque fue bloqueado!'); delay = 800;
`;
// We need to replace the original `-miss` logic
content = content.replace(/\} else if \(action === '-miss'\) \{\s*setActionLog\('¡El ataque falló!'\); delay = 800;/g, immuneCode.trim());

fs.writeFileSync('src/pages/CombatPage.tsx', content);
