// kontrol: ulaşılmayan yer/oyuncak, eşya içinde kalan oyuncak
const {chromium}=require('/opt/node22/lib/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:720}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+require('path').resolve(__dirname,'../docs/index.html')+'');await p.waitForTimeout(200);
const o=await p.evaluate(()=>{window.__stop=1;const k=window.__k,out=[k.n+' oda'];for(let L=0;L<k.n;L++){k.load(L);const key=(a,b)=>a*1000+b,S=new Set(k.ok().map(p=>key(...p)));const st=k.ok().slice().sort((a,b)=>Math.hypot(a[0]-k.s.x,a[1]-k.s.y)-Math.hypot(b[0]-k.s.x,b[1]-k.s.y))[0];const C=new Set([key(...st)]),Q=[st];while(Q.length){const[a,b]=Q.pop();for(const[u,v]of[[6,0],[-6,0],[0,6],[0,-6]]){const z=key(a+u,b+v);if(S.has(z)&&!C.has(z)){C.add(z);Q.push([a+u,b+v])}}}
 const comp=k.ok().filter(p=>C.has(key(...p))),t=[];if(k.ok().length-comp.length)t.push('kopuk '+(k.ok().length-comp.length));if(!k.freeAt(k.s.x,k.s.y,28))t.push('baslangic dolu');
 for(const i of k.its()){if(!comp.some(p=>Math.hypot(p[0]-i.x,p[1]-i.y)<56))t.push('ulasilmaz '+[i.x|0,i.y|0,i.k]);else if(!k.freeAt(i.x,i.y,[2,5,9,18][i.s]))t.push('esyada '+[i.x|0,i.y|0,i.k])}
 for(const d of [...k.duckies().map(d=>[d,13]),...k.balon().map(d=>[d,19])])if(!k.freeAt(d[0].x,d[0].y,d[1]))t.push('ordek/balon esyada '+[d[0].x|0,d[0].y|0]);
 if(t.length)out.push((L+1)+': '+t.join(' | '))}return out});console.log(o.join('\n'));await b.close()})()
