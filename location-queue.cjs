const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]+'/music-app-2oSjUSsj.js','utf8');
const make=Function('loadHist',src.slice(src.indexOf('function createTransport('),src.indexOf('function mountForecast('))+';return createTransport')(()=>['a','b','c']);
(async()=>{
 const ui={mode:'shuffle'}, all=['a','b','c','d','e'];
 let id='a',q=all.slice(),n=0;
 const call=async(m,a)=>{
  if(m==='player.state')return {currentTrack:{id},currentIndex:q.indexOf(id),transport:'paused'};
  if(m==='player.queue')return q;
  if(m==='player.play'){id=a.id;q=a.ids;return}
  if(m==='player.next'){id=q[q.indexOf(id)+1];return}
  assert.fail(m);
 };
 const c=make(call,ui,async()=>all.slice(),(list,first)=>{n++;return [first,...list.filter(x=>x!==first)]},()=>{});
 c.heard({transport:'playing',currentTrack:{id:'b'}});c.heard({transport:'playing',currentTrack:{id:'a'}});const rows=async()=> (await c.preview(await call('player.state'))).rows;
 assert.deepEqual(await rows(),['b','c','d']);
 await c.move(-1);assert.equal(id,'b');assert.equal(n,1);
 c.heard({transport:'playing',currentTrack:{id}});assert.deepEqual(await rows(),[null,'a','c']);await c.move(1);assert.equal(id,'a');c.heard({transport:'playing',currentTrack:{id}});
 assert.deepEqual(await rows(),['b','c','d']);
 id=q.at(-1);ui.stop=true;assert.deepEqual((await rows()).slice(1),[null,null]);
 assert.equal(await c.preview({currentTrack:null}),null);
 console.log('history, reverse, cache, stop and empty OK');
 for(const mode of ['shuffle','sequential']){
  const ui={mode}; let current='a',queue=all.slice(),moves=0,transport='ended';
  const state=()=>({transport,currentTrack:{id:current},currentIndex:queue.indexOf(current),currentTime:100,duration:100})
  const engine=async(method,args)=>{
   if(method==='player.state')return state()
   if(method==='player.queue')return queue
   if(method==='player.play'){current=args.id;queue=args.ids;moves++;return}
   if(method==='player.next'){current=queue[(queue.indexOf(current)+1)%queue.length];moves++;return}
   throw Error(method)
  }
  const ctl=make(engine,ui,async()=>all.slice(),(list,first)=>[first,...list.filter(x=>x!==first)],m=>{if(/失败|不可用/.test(m))throw Error(m)})
  for(let i=0;i<100;i++){
   current=queue.at(-1);const before=current;ctl.heard({...state(),transport:'playing'})
   const forecast=await ctl.preview(state())
   if(mode==='shuffle'&&i>0)assert.notEqual(forecast.rows[0],forecast.rows[1])
   await Promise.all([ctl.end(before),ctl.end(before)])
   assert.equal(moves,i+1)
   assert.equal(current,forecast.rows[1])
   await ctl.end(before)
   assert.equal(moves,i+1)
  }
  ui.mode='repeat';await ctl.end(current);assert.equal(moves,100)
  ui.mode=mode;ui.stop=true;await ctl.end(current);assert.equal(moves,100)
  console.log(mode,'100 double-ended events, stale events, preview, repeat and stop OK')
 }
})();




