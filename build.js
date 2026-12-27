// node build.js: kaynak + 50 oda + gömülü yazı tipi -> tek dosyalık oyun
const fs=require('fs'),p=f=>__dirname+'/'+f,o=f=>fs.readFileSync(p(f),'utf8');
const yap=(k,h)=>fs.writeFileSync(p(h),o(k).replace('/*ODALAR*/',()=>o('src/odalar.js').trim()).replace('/*YAZI*/',()=>o('src/yazi.css').trim()));
yap('src/oyun.html','docs/index.html');
yap('src/eski/kesif.html','docs/deneme/index.html');  // önceki deneme, eski link çalışsın diye duruyor
