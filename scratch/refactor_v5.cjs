const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// I will use regex to find the IIFE block!
const regex = /<ArenaErrorBoundary>[\s\S]*?{&&&}[\s\S]*?<\/ArenaErrorBoundary>/; // no
const match = code.match(/<ArenaErrorBoundary>\r?\n<>\r?\n\s*{\(\(\) => {([\s\S]*?)}\)\(\)}\r?\n\s*<\/>\r?\n<\/ArenaErrorBoundary>/);

if (match) {
  const iifeBody = match[1];
  
  const componentDeclaration = `
const BattleArenaView = ({ battleRequest, battleState, isWait, isBusy, selectedAction, menuLevel, forceSwitch, setMenuLevel, handleAction, getSpriteAnimClass }: any) => {
  ${iifeBody}
};
`;

  const newUsage = `
          <ArenaErrorBoundary>
            <BattleArenaView 
              battleRequest={battleRequest}
              battleState={battleState}
              isWait={isWait}
              isBusy={isBusy}
              selectedAction={selectedAction}
              menuLevel={menuLevel}
              forceSwitch={forceSwitch}
              setMenuLevel={setMenuLevel}
              handleAction={handleAction}
              getSpriteAnimClass={getSpriteAnimClass}
            />
          </ArenaErrorBoundary>
`;

  // 1. Insert BattleArenaView BEFORE export default function CombatPage
  code = code.replace("export default function CombatPage() {", componentDeclaration + "\nexport default function CombatPage() {");

  // 2. Replace the old ArenaErrorBoundary usage
  code = code.replace(match[0], newUsage.trim());
  
  fs.writeFileSync('src/pages/CombatPage.tsx', code);
  console.log("Refactored successfully.");
} else {
  console.log("Could not find the target block.");
}
