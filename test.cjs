const a=require('node:assert/strict'), classify=require('./classify.cjs');
const albums=[{artist:'A',rawGenres:['J-Pop']},{artist:'A',tracks:[{genre:'邦楽ポップス'}]},{artist:'A'},{artist:'群星'},{artist:'A',title:'original soundtrack'},{tracks:[{genre:'Rock'},{genre:'JAZZ'},{genre:'ジャズ'}]},{year:2018},{rawGenres:['Unknown; Bluegrass']},{rawGenres:['K-POP']},{rawGenres:['hip hop']},{rawGenres:['R&B']}];
const res=classify({albums});a.deepEqual(res.albums.map(x=>res.genres.find(g=>g.id===x.genreId).name),['日语流行','日语流行','日语流行','未标注流派','原声','爵士','未标注 · 2010 年代','Bluegrass','韩语流行','嘻哈 / 说唱','节奏布鲁斯 / 灵魂']);a(!albums[0].genreId);a.equal(classify({albums:[]}).genres.length,0);console.log('classification OK')

const big=Array.from({length:10000},(_,id)=>({id,artist:'Artist '+(id%450),rawGenres:[['Folk','Rock','爵士','K-pop'][id%4]]}));
const groups=classify({albums:big});
a.equal(groups.genres.length,4);a.equal(groups.albums.length,10000);a.equal(groups.albums[9999].id,9999);
const mixed=classify({albums:[{artist:'Z',genre:'rock'},{artist:'Z',genre:'Jazz'},{artist:'Z'}]});
a.equal(mixed.albums.at(-1).genreId,'fallback:未标注流派');
console.log('10k albums and ambiguous artist OK');
