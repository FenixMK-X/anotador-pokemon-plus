const fs = require('fs');
const lines = fs.readFileSync('C:/Users/Mrhux/.gemini/antigravity/brain/d6d6922c-c9b1-42ad-8d23-dca44656fa1c/.system_generated/logs/transcript_full.jsonl', 'utf8').split('\n');

for (const line of lines) {
  if (!line) continue;
  try {
    const data = JSON.parse(line);
    if (data.type === 'USER_INPUT' && data.content.includes('borra toda la interfas de combate y la cambioemos por esta')) {
      fs.writeFileSync('scratch/original_html_full.html', data.content);
      console.log('Saved FULL to scratch/original_html_full.html');
      break;
    }
  } catch(e) {}
}
