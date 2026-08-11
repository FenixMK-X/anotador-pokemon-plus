const resp = await fetch('https://raw.githubusercontent.com/kwsch/PKHeX/master/PKHeX.Core/Resources/text/other/en_msg_0214.txt');
const text = await resp.text();
console.log(text.substring(0, 500));
