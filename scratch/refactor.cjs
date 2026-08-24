const fs = require('fs');
let code = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// Find the entire ArenaErrorBoundary block
const startMatch = "<ArenaErrorBoundary>\n<>\n            {(() => {";
const endMatch = "})()}\n          </>\n</ArenaErrorBoundary>";

const startIndex = code.indexOf(startMatch);
const endIndex = code.indexOf(endMatch);

if (startIndex !== -1 && endIndex !== -1) {
  const iifeBody = code.substring(startIndex + startMatch.length, endIndex);
  
  const componentCode = `
const BattleArenaView = ({ battleRequest, battleState, isWait, isBusy, selectedAction, menuLevel, forceSwitch, setMenuLevel, handleAction, getSpriteAnimClass }) => {
  ${iifeBody}
};
`;

  // Insert component before CombatPage
  code = code.replace("export default function CombatPage", componentCode + "\nexport default function CombatPage");

  // Replace the original block with the component call wrapped in ErrorBoundary
  const replacement = `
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

  code = code.substring(0, startIndex) + replacement + code.substring(endIndex + endMatch.length);
  fs.writeFileSync('src/pages/CombatPage.tsx', code);
  console.log("Refactored BattleArena into its own component.");
} else {
  console.log("Could not find the bounds.");
}
