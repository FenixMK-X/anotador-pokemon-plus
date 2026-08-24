const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// We need to modify BattleArenaView to accept actionLog
code = code.replace("const BattleArenaView = ({ battleRequest, battleState, isWait, isBusy, selectedAction, menuLevel, forceSwitch, setMenuLevel, handleAction, getSpriteAnimClass }: any) => {", 
"const BattleArenaView = ({ actionLog, battleRequest, battleState, isWait, isBusy, selectedAction, menuLevel, forceSwitch, setMenuLevel, handleAction, getSpriteAnimClass }: any) => {");

// And we need to declare myName and oppName inside BattleArenaView!
// We can insert them right after uiMenu logic
const insertTarget = "              if (!isWait && !isBusy && !selectedAction) {\n                if (menuLevel === 'root') uiMenu = forceSwitch ? 'pokemon' : 'ataque';\n                else if (menuLevel === 'pokemon') uiMenu = 'pokemon';\n              }";

const injection = `
              const myName = myState?.name || '???';
              const oppName = oppState?.name || 'ENEMIGO';
`;

code = code.replace(insertTarget, insertTarget + injection);

// And we need to pass actionLog when rendering BattleArenaView
code = code.replace("<BattleArenaView \n              battleRequest={battleRequest}", "<BattleArenaView \n              actionLog={actionLog}\n              battleRequest={battleRequest}");

fs.writeFileSync('src/pages/CombatPage.tsx', code);
console.log("Fixed missing variables!");
