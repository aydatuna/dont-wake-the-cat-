// node build.js: kaynak + 50 oda + gömülü yazı tipi -> tek dosyalık oyun
const fs=require('fs'),p=f=>__dirname+'/'+f,o=f=>fs.readFileSync(p(f),'utf8');
const yap=(k,h)=>fs.writeFileSync(p(h),o(k).replace('/*ODALAR*/',()=>o('src/odalar.js').trim()).replace('/*BUYUK*/',()=>o('src/buyuk.js').trim()).replace('/*SURELER*/',()=>o('src/sureler.js').trim()).replace('/*YAZI*/',()=>o('src/yazi.css').trim()));
yap('src/oyun.html','docs/index.html');          // 50 oda
yap('src/kesif.html','docs/deneme/index.html');  // keşif sürümü (deneme)
