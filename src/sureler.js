// Keşif sürümünün oda süreleri (sn): iyi bir simüle sürücünün süresinden, odanın zorluk etiketine göre hesaplandı.
ROOMS[18].tren.n=4;ROOMS[22].ordek=[];
// 18 büyüyünce kapısı 19'un tezgâhına denk geldi, tezgâh ve saksı kenara alındı
ROOMS[18].es=ROOMS[18].es.map(f=>f.k==='tezgah'?{k:'tezgah',r:[14,72,190,46]}:f.k==='plant'?{k:'plant',c:[346,676,26]}:f);ROOMS[18].oy=ROOMS[18].oy.map(q=>q[1]===120&&q[0]===50?[50,150,q[2]]:q);
[0,28,34,34,45,28,38,38,34,91,34,37,45,37,37,43,28,90,51,94,26,34,28,36,42,29,50,85,31,88,32,29,39,80,30,32,31,33,34,96,30,31,33,79,27,36,91,67,30,116].forEach((y,i)=>{ROOMS[i].uyku=y});
