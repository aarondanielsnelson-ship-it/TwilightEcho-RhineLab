const a=require('node:assert/strict'), classify=require('./classify.cjs');
const albums=[{artist:'A',rawGenres:['J-Pop']},{artist:'A',tracks:[{genre:'邦楽ポップス'}]},{artist:'A'},{artist:'群星'},{artist:'A',title:'original soundtrack'},{tracks:[{genre:'Rock'},{genre:'JAZZ'},{genre:'ジャズ'}]},{year:2018},{rawGenres:['Unknown; Bluegrass']},{rawGenres:['K-POP']},{rawGenres:['hip hop']},{rawGenres:['R&B']}];
const res=classify({albums});a.deepEqual(res.albums.map(x=>res.genres.find(g=>g.id===x.genreId).name),['日语流行','日语流行','日语流行','未标注流派','原声','爵士','未标注 · 2010 年代','Bluegrass','韩语流行','嘻哈 / 说唱','节奏布鲁斯 / 灵魂']);a(!albums[0].genreId);a.equal(classify({albums:[]}).genres.length,0);console.log('classification OK')

const big=Array.from({length:10000},(_,id)=>({id,artist:'Artist '+(id%450),rawGenres:[['Folk','Rock','爵士','K-pop'][id%4]]}));
const groups=classify({albums:big});
a.equal(groups.genres.length,4);a.equal(groups.albums.length,10000);a.equal(groups.albums[9999].id,9999);
const mixed=classify({albums:[{artist:'Z',genre:'rock'},{artist:'Z',genre:'Jazz'},{artist:'Z'}]});
a.equal(mixed.albums.at(-1).genreId,'fallback:未标注流派');
console.log('10k albums and ambiguous artist OK');
const classifyIsolated=Function('return ('+classify.toString()+')')();
const cases=[{genreId:'Pop',rawGenres:[]},{genreId:'J-Pop'},{genreId:'未分类',year:2024},{genreId:'source-123'},{genreId:'source-124'},{genreId:'Pop',rawGenres:['Jazz']},...['(13)','17','(145)Anime','9999','J-Pop (Japan)','未分类/Pop','ACG/二次元','Pop/Rock','R&B'].map(genre=>({genre})),...['Pop','Pop','未分类'].map(genreId=>({artist:'Q',genreId})),{tracks:[{}, {genreId:'source-123'}]}]
const library={genres:[{id:'source-123',name:'J-Rock'},{id:'Pop',name:'Pop'}],albums:cases}
const snapshot=JSON.stringify(library),result=classifyIsolated(library)
a.deepEqual(result.albums.map(x=>result.genres.find(g=>g.id===x.genreId).name),['流行','日语流行','未标注 · 2020 年代','摇滚','未标注流派','爵士','流行','摇滚','动漫','未标注流派','日语流行','流行','动漫','流行','节奏布鲁斯 / 灵魂','流行','流行','流行','摇滚'])
a.deepEqual(classifyIsolated(result),result);a.equal(JSON.stringify(library),snapshot)
console.log('host IDs, ID3, aliases, voting and fallback OK')
const fs=require('node:fs'),code=fs.readFileSync(__dirname+'/patch.cjs','utf8')
function extract(start,end){const i=code.indexOf(start),j=code.indexOf(end,i+start.length);a(i>=0&&j>i);return Function('return ('+code.slice(i,j).trim()+')')()}
const Pad=extract('function padState(){','function padView(')
const poll=Pad(),press=[],p={connected:true,index:2,id:'raw',mapping:'',axes:[0,.09,0,-1,0,0,0,0,0,3.28],buttons:Array.from({length:16},()=>({value:0}))}
let t=0;function frame(){poll(p,t+=17,x=>press.push(x))}
frame();p.buttons[0].value=1;frame();frame();p.buttons[0].value=0;frame();p.axes[9]=-1;frame();p.axes[9]=3.28;frame();a.deepEqual(press,['accept','up'])
const Clock=extract('function pace60(){','function fromR7'),Budget=extract('class MotionBudget {','function preparePrint')
for(const hz of [60,75,90,120,144,165,240]){
 const clock=Clock(),budget=new Budget();let last=0,n=0
 for(let i=0;i<hz*12;i++){const now=i*1000/hz;if(clock.accept(now)){budget.add(now-last);last=now;n++}}
 a(Math.abs(n-720)<2,hz+' Hz, frames '+n);a(budget.scale>=75,'scale '+hz)
}
const slow=new Budget();for(let i=0;i<180;i++)slow.add(32);a.equal(slow.scale,55)
const give=extract('function handOffCover(','function fromR9(')
const rec={},tex=()=>({userData:{},anisotropy:2,rhinePreview:{record:rec}}),ta=tex(),tb=tex()
const mesh={userData:{},material:{map:tb,transparent:true}},slot={texture:tb,revision:0,reveal:{original:{value:tb},copyFrom(){}}}
const ctx={recordKey:()=>1,selectedKey:1,selectedRecord:rec,selectedTexture:ta,selected:{material:{map:ta,transparent:false}},selectedReveal:{original:{value:ta},reset(){}},printPool:new Map([[rec,{texture:ta}]])}
a(give.call(ctx,mesh,slot,rec));a.equal(mesh.material.map,ta);a.equal(ctx.selected.material.map,tb);a(!mesh.material.transparent&&mesh.material.depthTest&&mesh.material.depthWrite&&!ctx.selected.material.transparent);a(!ta.rhinePreview&&!tb.rhinePreview&&!ctx.printPool.size)
console.log('raw controller, hat, high refresh, slow frames and material transfer OK')



a.equal(classify({albums:[{genre:'127'}]}).genres[0].name,'Drum Solo')
function fragment(start,end){const i=code.indexOf(start),j=code.indexOf(end,i);a(i>=0&&j>i);return code.slice(i,j)}
const scroll=Function('M0',fragment('function moveLyric(d)','function menu(){')+';return moveLyric')({lines:[{}]})
a.doesNotThrow(()=>scroll(1))
const pads=[{index:0,buttons:[{}]},{index:1,buttons:[{pressed:true}]}]
const active=Function('controllers','pad','let seek=null,lyric=-1,context="";function mark(){}function releaseList(){};'+fragment('const pressedPad=','if(!pad?.connected)')+'return pad')
a.equal(active(new Map(pads.map(device=>[device.index,{device}])),pads[0]),pads[1])
console.log('R20 active pad, missing lyric offsets, ID3 127 OK')

for(const func of [classify,classifyIsolated]){
 a.deepEqual(func(null).albums,[]);
 const sparse=func({genres:{},albums:[null,{tracks:[null,...Array(1),{genre:'Rock'}]},{tracks:7}]});
 a.equal(sparse.albums.length,2);
 a.equal(sparse.albums[0].tracks.length,1);
 a.deepEqual(sparse.albums[1].tracks,[]);
}
const pollBoth=Function(fragment('function poll(p,t,send,detail)','let panel,pad,check=')+
 ';const controllers=new Map();let seek=null,pad;function releaseList(){}function mark(){};return (devices,send)=>{pad=devices[0];for(const device of devices)controllers.set(device.index,{device,poll:(p,t,emit)=>{if(p.pressed)emit("lane+")}});poll(pad,1,send,false)}')();
let emitted=0;
pollBoth([{index:0,pressed:true},{index:1,pressed:true}],()=>emitted++);
a.equal(emitted,1);
console.log('Sparse library, injected classifier and mirrored gamepad OK');
