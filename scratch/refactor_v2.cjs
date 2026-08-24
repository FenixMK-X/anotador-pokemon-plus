const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// The block to replace
const targetStart = `<ArenaErrorBoundary>\n<>`;
const targetEnd = `</>\n</ArenaErrorBoundary>`;

let startIndex = code.indexOf(targetStart);
let endIndex = code.indexOf(targetEnd);

if (startIndex > -1 && endIndex > -1) {
  // Extract the IIFE function body
  const iifeStartStr = "{(() => {";
  const iifeEndStr = "})()}";
  
  const iifeStart = code.indexOf(iifeStartStr, startIndex);
  const iifeEnd = code.indexOf(iifeEndStr, iifeStart);
  
  const iifeBody = code.substring(iifeStart + iifeStartStr.length, iifeEnd);
  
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
  const fullOriginalBlock = code.substring(startIndex, endIndex + targetEnd.length);
  code = code.replace(fullOriginalBlock, newUsage.trim());
  
  fs.writeFileSync('src/pages/CombatPage.tsx', code);
  console.log("Refactored successfully.");
} else {
  console.log("Could not find the target block.");
}
