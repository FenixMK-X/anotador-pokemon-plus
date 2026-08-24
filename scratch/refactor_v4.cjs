const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const targetStartStr = `<ArenaErrorBoundary>\n<>\n            {(() => {`;
const targetEndStr = `            })()}\n          </>\n</ArenaErrorBoundary>`;

const startIndex = code.indexOf(targetStartStr);
const endIndex = code.indexOf(targetEndStr);

if (startIndex > -1 && endIndex > -1) {
  // Extract body of the IIFE
  // It starts right after "{(() => {" which is length 9
  const bodyStart = startIndex + "<ArenaErrorBoundary>\n<>\n            {(() => {".length;
  const bodyEnd = endIndex;
  
  const iifeBody = code.substring(bodyStart, bodyEnd);
  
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
  const fullOriginalBlock = code.substring(startIndex, endIndex + targetEndStr.length);
  code = code.replace(fullOriginalBlock, newUsage.trim());
  
  fs.writeFileSync('src/pages/CombatPage.tsx', code);
  console.log("Refactored successfully.");
} else {
  console.log("Could not find the target block.", startIndex, endIndex);
}
