const fs = require('fs');
let css = fs.readFileSync('src/index.css', 'utf8');

const missingCSS = `
.mecanicas-full .main-title { color: #fff; text-shadow: 2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000; }

.mecanicas-menu { position: absolute; left: calc(50% + 75px); top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; z-index: 200; }
.mecanicas-menu .menu-item { position: absolute; left: 0; top: 0; height: 38px; margin-top: -19px; transform-origin: 0px center; opacity: 0; transform: rotate(0deg) translateY(0px); transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); pointer-events: none; }
.mecanicas-menu.active .menu-item { pointer-events: auto; }
.mec-wrapper { display: flex; gap: 4px; height: 100%; cursor: pointer; transition: transform 0.2s ease-out; }
.mec-wrapper:hover { transform: scale(1.03) translateX(10px); z-index: 220; }
.mec-box-small, .mec-box-large { background-color: #1a1a1a; border: 4px solid #000; transform: skewX(-15deg); box-shadow: 2px 2px 0 rgba(0,0,0,0.6); transition: background-color 0.2s ease, border-color 0.2s ease; }
.mec-box-small { width: 38px; display: flex; justify-content: center; align-items: center; }
.mec-box-large { width: 170px; display: flex; align-items: center; padding-left: 15px; }
.mec-wrapper:hover .mec-box-small, .mec-wrapper:hover .mec-box-large { background-color: #fff; border-color: #fff; }
.mec-text-unskew { transform: skewX(15deg); }
.mec-wrapper:hover .mec-text { color: #000; text-shadow: none; }
.mec-text { color: white; font-size: 16px; font-style: italic; letter-spacing: 1px; text-shadow: 1px 1px 0 #000, -1px -1px 0 #000; transition: color 0.2s, text-shadow 0.2s; }
.mecanicas-menu.active .mec-1 { transform: translateY(-75px) rotate(-10deg); opacity: 1; transition-delay: 0.0s; z-index: 4; }
.mecanicas-menu.active .mec-2 { transform: translateY(-25px) rotate(-5deg); opacity: 1; transition-delay: 0.1s; z-index: 3; }
.mecanicas-menu.active .mec-3 { transform: translateY(25px) rotate(5deg); opacity: 1; transition-delay: 0.2s; z-index: 2; }
.mecanicas-menu.active .mec-4 { transform: translateY(75px) rotate(10deg); opacity: 1; transition-delay: 0.3s; z-index: 1; }
`;

fs.writeFileSync('src/index.css', css + missingCSS);
console.log("Added missing CSS");
