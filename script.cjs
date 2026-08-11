const fs = require('fs');
const lines = fs.readFileSync('pkhex/PKHeX-master/PKHeX.Core/PKM/Strings/StringConverter4Util.cs', 'utf8').split('\n');
let inTable = false;
let chars = [];
for (let l of lines) {
    if (l.includes('TableINT =>')) {
        inTable = true;
        continue;
    }
    if (inTable && l.includes('];')) break;
    if (inTable && l.trim().startsWith('//')) continue;
    if (inTable) {
        let m = l.match(/'(\\\\u[0-9A-Fa-f]{4}|\\\\?[^']|[^']+)'|NUL|EMP|HGM|HGF/g);
        if (m) chars.push(...m);
    }
}
let table = chars.map(c => {
    if (c === 'NUL' || c === 'EMP') return '""';
    if (c === 'HGM') return '"♂"';
    if (c === 'HGF') return '"♀"';
    if (c === "'\\\\''") return '"\'"';
    if (c === "'\\\\\"'") return '"\\""';
    if (c === "'\\\\\\\\'") return '"\\\\"';
    return c.replace(/^'|'$/g, '`');
});
fs.writeFileSync('src/lib/saveParser/parsers/gen4_charset.ts', 'export const GEN4_CHARS = [\n  ' + table.join(', ') + '\n];\n');
console.log('Done, length: ' + table.length);
