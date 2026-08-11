const fs = require('fs');
const content = fs.readFileSync('C:\\Users\\Mrhux\\.gemini\\antigravity\\brain\\3e4165d0-9ebb-478b-83be-4426996e17d8\\.system_generated\\steps\\2378\\content.md', 'utf8');
const lines = content.split('\n');
const tableLines = lines.filter(l => l.includes('0x01') || l.includes('0x00'));
console.log("Found", tableLines.length, "lines.");
for (let i = 0; i < Math.min(200, tableLines.length); i++) {
  console.log(tableLines[i]);
}
