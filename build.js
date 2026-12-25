// src/oyun.html + src/odalar.js -> docs/index.html (tek dosya)
const fs=require('fs'),p=f=>__dirname+'/'+f;
fs.writeFileSync(p('docs/index.html'),fs.readFileSync(p('src/oyun.html'),'utf8').replace('/*ODALAR*/',()=>fs.readFileSync(p('src/odalar.js'),'utf8').trim()));
