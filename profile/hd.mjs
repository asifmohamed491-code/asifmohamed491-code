import sharp from "sharp";
const S="C:/Users/acer/AppData/Local/Temp/claude/s/706160461496/scratchpad/shots/";
const still=async f=>{const {readFile}=await import("node:fs/promises");return sharp(Buffer.from((await readFile(f,"utf8")).replace(/\.off\{[^}]*\}/,".off{display:none}").replace(/opacity:0/g,"opacity:1"))).resize(1100).png().toBuffer()};
const a=await sharp("avatar.png").flatten({background:"#00ff00"}).resize(360).png().toBuffer(),d=await still("cards/header-dark.svg"),l=await still("cards/header-light.svg");
await sharp({create:{width:1100,height:1100,channels:3,background:"#777"}}).composite([{input:a,left:0,top:0},{input:d,left:0,top:365},{input:l,left:0,top:730}]).png().toFile(S+"asif-h.png");
