const fs = require('fs');
let c = fs.readFileSync('src/index.css', 'utf8');
c = c.replace("@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');", '');
c = "@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');\n" + c;
fs.writeFileSync('src/index.css', c);
console.log("Fixed index.css");
