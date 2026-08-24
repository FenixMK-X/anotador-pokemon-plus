const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// 1. Change useState
code = code.replace(
  "const [menuLevel, setMenuLevel] = useState<'root'|'moves'|'pokemon'>('root');",
  "const [menuLevel, setMenuLevel] = useState<'none'|'root'|'moves'|'pokemon'>('none');"
);

// 2. Change |request| reset
code = code.replace(
  "setSelectedAction(null);\n        setMenuLevel('root');",
  "setSelectedAction(null);\n        setMenuLevel('none');"
);

// 3. Change handleAction reset
code = code.replace(
  "if (selectedAction === action) { handleSend('cancel'); setSelectedAction(null); setMenuLevel('root'); return; }",
  "if (selectedAction === action) { handleSend('cancel'); setSelectedAction(null); setMenuLevel('none'); return; }"
);

// 4. Change click-top
code = code.replace(
  "<div className=\"click-zone click-top\" onClick={() => !forceSwitch && setMenuLevel('root')}></div>",
  "<div className=\"click-zone click-top\" onClick={() => !forceSwitch && setMenuLevel(menuLevel === 'root' ? 'none' : 'root')}></div>"
);

// 5. Change click-bottom
code = code.replace(
  "<div className=\"click-zone click-bottom\" onClick={() => setMenuLevel('pokemon')}></div>",
  "<div className=\"click-zone click-bottom\" onClick={() => !forceSwitch && setMenuLevel(menuLevel === 'pokemon' ? 'none' : 'pokemon')}></div>"
);

// 6. Change split-star (central logo click when closed)
code = code.replace(
  "<div className=\"split-star\" onClick={() => setMenuLevel('root')}>",
  "<div className=\"split-star\" onClick={() => !forceSwitch && setMenuLevel('root')}>"
);

// 7. Change view-full ataque-full click to close
code = code.replace(
  "<div className={`view-full ataque-full ${uiMenu === 'ataque' ? 'active' : ''}`} onClick={() => setMenuLevel('root')}>",
  "<div className={`view-full ataque-full ${uiMenu === 'ataque' ? 'active' : ''}`} onClick={() => setMenuLevel('none')}>"
);

// 8. Change view-full pokemon-full click to close
code = code.replace(
  "<div className={`view-full pokemon-full ${uiMenu === 'pokemon' ? 'active' : ''}`} onClick={() => !forceSwitch && setMenuLevel('root')}>",
  "<div className={`view-full pokemon-full ${uiMenu === 'pokemon' ? 'active' : ''}`} onClick={() => !forceSwitch && setMenuLevel('none')}>"
);

fs.writeFileSync('src/pages/CombatPage.tsx', code);
console.log("Patched menu UI logic to support 'none' state (toggling).");
