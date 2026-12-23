const fs=require('fs'),a=require('node:assert/strict')
const s=fs.readFileSync(process.argv[2]+'/music-app-2oSjUSsj.js','utf8')
const code=s.slice(s.indexOf('function createTransport('),s.indexOf('function mountForecast('))
async function run(mode,buttons){
 let id='D',q=['A','B','C','D','E','F'],all=q.slice(),failure=false
 const saved=new Map(),store={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
 const make=Function('localStorage',code+';return createTransport')(store)
 const state=()=>({transport:'playing',currentIndex:q.indexOf(id),currentTrack:{id}})
 const call=async(method,p)=>{
  if(method==='player.state')return state()
  if(method==='player.queue')return q
  if(failure)throw Error('mock')
  if(method==='player.play'){id=p.id;q=p.ids}
  else if(method==='player.next')id=q[q.indexOf(id)+1]
  else a.fail(method)
  ctl.heard(state())
 }
 const init=()=>make(call,{mode},async()=>all.slice(),(ids,id)=>[id,...ids.filter(x=>x!==id).reverse()],()=>{})
 let ctl=init()
 for(const track of ['A','B','C','D']){id=track;ctl.heard(state())}
 const preview=()=>ctl.preview(state())
 async function go(dir,expected){
  const v=await preview(),index=dir<0?0:1
  a.equal(v.rows[index],expected,'from '+id+' '+dir+' preview '+v.rows)
  if(buttons)await ctl.pick(v,index);else await ctl.move(dir)
  a.equal(id,expected)
 }
 await go(-1,'C');await go(1,'D');await go(-1,'C');await go(-1,'B')
 ctl=init();ctl.heard(state())
 await go(-1,'A');a.equal((await preview()).rows[0],null)
 await ctl.move(-1);a.equal(id,'A')
 await go(1,'B');await go(1,'C');await go(1,'D')
 await go(-1,'C');id='F';ctl.heard(state());await go(-1,'C')
 await go(-1,'B');await go(1,'C');await go(1,'F')
 console.log(mode,buttons?'preview buttons':'transport','history OK')
}
;(async()=>{for(const m of ['shuffle','sequential'])for(const b of [false,true])await run(m,b)})()
