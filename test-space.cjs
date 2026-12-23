const fs=require('fs'),assert=require('node:assert/strict')
const s=fs.readFileSync((process.argv[2]||'r20-space')+'/music-app-2oSjUSsj.js','utf8')
const i=s.indexOf('let pendingViewSpace='), j=s.indexOf('var lastSpace =',i)
assert(i>0&&j>i)
let events=[],timer=null,cleanup
const win=new EventTarget()
const env={Qt:false,v0:false,rt:[{id:'a'}],Hn:()=>0,i0:{playing:true,currentTrack:{id:'1'}},Gt:{toggle:()=>events.push('toggle')},Oh:()=>events.push('open'),k5:()=>events.push('back'),lastOpenAt:0,document:new EventTarget(),window:win,rhineLife:new AbortController(),rhineCleanup:fn=>cleanup=fn,inPlayingView:()=>true,rhineOverlay:()=>false,setTimeout:(fn,ms)=>{assert.equal(ms,500);timer=fn;return 1},clearTimeout:()=>timer=null}
const handle=Function('env','with(env){'+s.slice(i,j)+'return handleViewSpace}')(env)
const hit=(repeat=false)=>{let prevented=0;handle({repeat,preventDefault(){prevented++},stopImmediatePropagation(){prevented++}});assert.equal(prevented,2)}
const flush=()=>{const t=timer;timer=null;t?.()}
hit();assert.deepEqual(events,[]);hit();flush();assert.deepEqual(events.splice(0),['open'])
env.Qt=true;hit();hit(true);flush();assert.deepEqual(events.splice(0),['toggle'])
hit();hit();flush();assert.deepEqual(events.splice(0),['back'])
hit();env.i0.currentTrack.id='2';flush()
hit();env.Qt=false;flush()
hit();win.dispatchEvent(new Event('blur'));flush()
hit();cleanup();flush()
assert.deepEqual(events,[])
console.log('Space gesture, hold, navigation, track change, blur and cleanup OK')
