const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const regex = /<ArenaErrorBoundary>[\s\S]*?{&&&}[\s\S]*?<\/ArenaErrorBoundary>/;
// Wait, I will just extract it by looking for "})()}"
const iifeStart = code.indexOf("{(() => {");
const iifeEnd = code.indexOf("})()}");

if (iifeStart > -1 && iifeEnd > -1) {
  const iifeBody = code.substring(iifeStart + 9, iifeEnd);
  
  const componentDeclaration = `
const BattleArenaView = ({ battleRequest, battleState, isWait, isBusy, selectedAction, menuLevel, forceSwitch, setMenuLevel, handleAction, getSpriteAnimClass }: any) => {
  ${iifeBody}
};
`;

  // 1. Insert BattleArenaView BEFORE export default function CombatPage
  code = code.replace("export default function CombatPage() {", componentDeclaration + "\nexport default function CombatPage() {");

  // 2. Find the whole block from <ArenaErrorBoundary> to </ArenaErrorBoundary>
  const boundaryStart = code.indexOf("<ArenaErrorBoundary>");
  const boundaryEnd = code.indexOf("</ArenaErrorBoundary>") + "</ArenaErrorBoundary>".length;
  
  const fullOriginalBlock = code.substring(boundaryStart, boundaryEnd);
  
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

  code = code.replace(fullOriginalBlock, newUsage.trim());
  
  fs.writeFileSync('src/pages/CombatPage.tsx', code);
  console.log("Refactored successfully via indexOf.");
} else {
  console.log("Could not find the target block.");
}
