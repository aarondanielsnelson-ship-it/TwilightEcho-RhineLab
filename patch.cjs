const fs=require('fs'), path=require('path'), crypto=require('crypto'), cp=require('child_process');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex').toUpperCase();
const original='470A7218FDD05A7DB964DDEC7A4D9C612C5866C2A87ECDDB11C6B6CEF19706F7';
function base(buf){
 if(hash(buf)!==original)throw Error('Version mismatch. No changes.');
 const src=buf.toString(), nl=src.includes('\r\n')?'\r\n':'\n', a=src.split(nl);
 function edit(i,j,x=''){a[i-1]=x;for(let k=i;k<j;k++)a[k]=''}
 edit(6057,6077,'      var lastSelSeen="";');
 edit(6166,6166,`        if(e.repeat)return;
        if(e.code==="Space"){
          const album=window.__twSelAlbum||"";
          if(album!==lastSelSeen){lastSpace=0;lastSelSeen=album;}
        }`);
 edit(6731,6731,'          if(!document.hidden){');
 edit(6752,6775);
 edit(6750,6750,'          } catch(e){} }');
 edit(7141,7141,`  const introStart=Date.now();
  const introTimer=setInterval(function(){
    if(Date.now()-introStart>60000&&!introActive()){clearInterval(introTimer);return;}`);

 edit(5660,5661);
 edit(5706,5711);
 edit(5743,5743,'modeBtn.className="twpm-btn twpm-mode";modeBtn.disabled=ui.stop;modeBtn.dataset.label=LABEL[ui.mode];modeBtn.setAttribute("aria-label",modeBtn.title);');
 edit(5745,5745,'stopBtn.title=ui.stop?"队列结束后停止：开":"队列结束后停止：关";');
 edit(5746,5746,a[5745]+' stopBtn.setAttribute("aria-pressed",String(ui.stop));stopBtn.setAttribute("aria-label",stopBtn.title);');
 edit(5759,5759,'return call("player.mode",{value:ui.stop?"sequential":hostMode(ui.mode)}).catch(()=>report("模式同步失败"));');
 edit(5762,5912,"function createTransport(call,ui,load,shuffle,feedback){\n let pending=0,running=false,epoch=0,changed=ui.mode===\"shuffle\",until=0;\n const method=d=>d>0?'player.next':'player.previous';\n async function step(dir,auto){\n   const rev=epoch;\n   const state=await call('player.state');\n   if(rev!==epoch&&auto)return;\n   const id=state?.currentTrack?.id;\n   if(auto&&(id!==auto||!['idle','ended','stopped'].includes(state.transport)))return;\n   if(!id)return call(method(dir));\n   const q=await call('player.queue').catch(()=>null);if(!Array.isArray(q))return auto?undefined:call(method(dir));\n   const ids=Array.isArray(q)?q.map(x=>x?.id??x):[];\n   const i=ids.indexOf(id);\n   if(auto&&(rev!==epoch||ui.stop||ui.mode==='repeat'||(i>=0&&i<ids.length-1)))return;\n   if(!changed&&i>=0&&ids[i+dir])return call(method(dir));\n   const mode=ui.mode;\n   const all=await load(false);\n   if(auto&&rev!==epoch)return;\n   if(all.length<2||!all.includes(id))return auto?undefined:call(method(dir));\n   const order=mode==='shuffle'?shuffle(all,id):all;\n   const next=order[(order.indexOf(id)+dir+order.length)%order.length];\n   const latest=await call('player.state');\n   if(latest?.currentTrack?.id!==id||mode!==ui.mode||auto&&(rev!==epoch||ui.stop||latest.transport!==state.transport))return;\n   await call('player.play',{id:next,ids:order});\n   if(mode===ui.mode)changed=false;\n }\n async function drain(auto){\n   if(running)return;\n   running=true;\n   feedback('切换中…');\n   try{\n     if(auto)await step(1,auto);\n     while(pending){\n       const d=Math.sign(pending);pending-=d;\n       await step(d);\n     }\n     feedback('');\n   }catch(e){pending=0;feedback('切换失败，请重试');console.warn('Rhine transport',e)}\n   finally{running=false;until=Date.now()+900}\n }\n return {\n   move(d){epoch++;pending=Math.max(-4,Math.min(4,pending+d));return drain()},\n   mode(){epoch++;changed=true},\n   get revision(){return epoch},\n   get busy(){return running||Date.now()<until},\n   end(id){if(id&&!this.busy&&!ui.stop&&ui.mode!=='repeat')return drain(id)}\n };\n}\nfunction mountBar(root,mode,stop,refresh,transport){\n const style=document.createElement('style');\n style.textContent=`#twpm-root {\n --glass-tint:color-mix(in srgb,var(--surface,#efede7) 47%,transparent);\n --glint:#ffffff9c;\n --edge:#ffffff82;\n --sheen:#ffffff38;\n position:fixed;top:86px;right:var(--music-brand-right,clamp(12px,2vw,32px));\n z-index:2147482000;display:flex;align-items:center;gap:2px;padding:4px;\n color:var(--ink,#232722);font:500 12px/1.2 MiSans,system-ui,sans-serif;\n letter-spacing:.04em;\n}\n.music-app[data-theme=night] #twpm-root {\n --glass-tint:color-mix(in srgb,var(--surface) 58%,transparent);\n --glint:#e0eeff4a;--edge:#d8eaff30;--sheen:#d5ecff12;\n}\n#twpm-root,#twpm-root output:not(:empty){\n background:linear-gradient(135deg,var(--sheen),transparent 50%,var(--sheen)),var(--glass-tint);\n backdrop-filter:blur(18px) saturate(115%);\n -webkit-backdrop-filter:blur(18px) saturate(115%);\n border:1px solid var(--edge);border-radius:13px;\n box-shadow:inset 0 1px 0 var(--glint),inset 0 -1px 0 #18243609,0 1px 3px #111b2710,0 6px 22px #111b2712;\n}\n#twpm-root .twpm-btn{\n display:flex;align-items:center;justify-content:center;gap:7px;\n height:34px;width:34px;border:none;color:inherit;background:transparent;\n padding:0;border-radius:9px;font:inherit;letter-spacing:inherit;cursor:pointer;\n}\n#twpm-root svg{width:16px;height:16px;flex:none}\n#twpm-root .twpm-mode{width:auto;padding:0 12px;position:relative;margin:0 4px}\n#twpm-root .twpm-mode:after{content:attr(data-label)}\n#twpm-root .twpm-mode:before{\n content:\"\";position:absolute;inset:9px -4px;pointer-events:none;\n border-inline:1px solid var(--line,#23272233);\n}\n#twpm-root .twpm-mode svg{color:color-mix(in srgb,var(--accent,#b56834) 80%,var(--ink,#232722))}\n#twpm-root .twpm-btn:enabled:hover{background:color-mix(in srgb,currentColor 9%,transparent)}\n#twpm-root .twpm-btn:enabled:active{background:color-mix(in srgb,currentColor 16%,transparent)}\n#twpm-root .twpm-btn:focus-visible{outline:2px solid var(--accent,#b56834)}\n#twpm-root .twpm-on{background:color-mix(in srgb,var(--accent) 18%,transparent);box-shadow:inset 0 0 0 1px var(--accent)}\n#twpm-root button:disabled{opacity:.55;cursor:default}\nbody:has(.music-panel-scrim) #twpm-root{display:none}\n#twpm-root output:not(:empty){position:absolute;right:0;top:calc(100% + 7px);padding:9px 13px;white-space:nowrap;background:var(--veil,#efede7df)}\n@media(max-width:480px){#twpm-root .twpm-mode:after{display:none}#twpm-root .twpm-mode{padding:0 8px}}\n@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){#twpm-root{background:var(--surface,#efede7);backdrop-filter:none}}\n@supports not (backdrop-filter:blur(1px)){#twpm-root{background:var(--panel,#efede7)}}\r\n.music-app .music-topnav .minimal-transport:has(>#twpm-root){\n position:relative;gap:2px;padding:3px 6px 3px 12px;margin-top:-5px;\n border:0;border-radius:20px;color:var(--ink);\n background:linear-gradient(115deg,#ffffff0a,transparent),color-mix(in srgb,var(--surface) 33%,transparent);\n box-shadow:inset 0 0 0 1px var(--line),inset 0 1px 0 #fff2;\n backdrop-filter:blur(16px) saturate(110%);\n}\n.minimal-transport>#twpm-root{display:contents}\n.minimal-transport>#twpm-root .twpm-btn{\n order:5;flex:none;width:29px;height:29px;opacity:.82;border-radius:50%;color:var(--ink)\n}\n.minimal-transport>#twpm-root .twpm-btn:hover{opacity:1}\n.minimal-transport>#twpm-root .twpm-btn:first-child{order:1}\n.minimal-transport:has(>#twpm-root)>#play-pause{order:2}\n.minimal-transport>#twpm-root .twpm-btn:nth-child(2){order:3}\n.minimal-transport:has(>#twpm-root)>#stop-playback{order:4}\n.minimal-transport>#twpm-root .twpm-mode{padding:0;margin:0 0 0 9px;opacity:1}\n.minimal-transport>#twpm-root .twpm-mode:after{display:none}\n.minimal-transport>#twpm-root .twpm-mode:before{inset:7px auto 7px -6px;border-right:0}\n.minimal-transport>#twpm-root svg{width:15px;height:15px}\n.minimal-transport>#twpm-root button:disabled{opacity:.5}\n.minimal-transport>#twpm-root output{font:12px MiSans,system-ui,sans-serif}\n@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){\n .music-app .music-topnav .minimal-transport:has(>#twpm-root){background:var(--surface);backdrop-filter:none}\n}\n@media(max-width:1179px){\n #twpm-root{padding:2px 5px;border-radius:18px;gap:1px;top:var(--tw-top,86px);box-shadow:inset 0 1px 0 var(--glint)}\n #twpm-root .twpm-btn{height:29px;width:29px}\n #twpm-root .twpm-mode{width:auto}\n}\r\n`;\n document.head.append(style);\n root.setAttribute('role','group');root.setAttribute('aria-label','切歌与播放模式');\n const btn=(d,label)=>{\n   const b=document.createElement('button');b.type='button';b.className='twpm-btn';\n   b.title=label;b.setAttribute('aria-label',label);\n   b.innerHTML='<svg viewBox=\"0 0 20 20\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M4 3.5v13L14 10zM14 4h2v12h-2z\"/></svg>';\n   if(d<0)b.firstChild.style.transform='rotate(180deg)';\n   b.onclick=()=>transport.move(d);return b;\n };\n const out=document.createElement('output');out.id='twpm-status';out.setAttribute('aria-live','polite');\n refresh.setAttribute('aria-label','刷新曲库');\n root.replaceChildren(btn(-1,'上一首'),btn(1,'下一首'),mode,stop,refresh,out);\n root.addEventListener('keydown',e=>e.stopPropagation());\n document.addEventListener('click',e=>{\n   const b=e.target.closest?.('.lyrics-next,.lyrics-previous');\n   if(!b||b.disabled)return;\n   e.preventDefault();e.stopImmediatePropagation();transport.move(b.matches('.lyrics-next')?1:-1);\n },true);\n}\r\n\r\n"+String.raw`
 function report(msg){
   const el=document.getElementById("twpm-status");
   if(!el)return;
   clearTimeout(el.timer);el.textContent=msg;
   if(msg)el.timer=setTimeout(()=>el.textContent="",3000);
 }
 const transport=createTransport(call,ui,loadFullIds,shuffledOrder,report);
 `);
 edit(5968,6003);
 edit(6165,6165,a[6164]+' if(e.target.closest?.("#twpm-root"))return;');
 edit(6171,6171,'transport.move(vc==="KeyA"?-1:1);');
 edit(6500,6504,'var fullCache={ids:[],at:0},loadingIds=null;');
 edit(6510,6510,'if(loadingIds)return loadingIds;var pageSize=100;');
 edit(6527,6532,'return loadingIds=page(0,[],pageAlbums).then(ids=>{fullCache={ids:[...new Set(ids)],at:Date.now()};return fullCache.ids}).finally(()=>loadingIds=null);');
 edit(6560,6564);
 edit(6582,6718,String.raw`
 let polling=false;
 function tick(modeBtn,stopBtn){
   if(polling)return;
   polling=true;
   const rev=transport.revision;
   return Promise.resolve().then(()=>call("player.state"))
 `);
 edit(6720,6730,String.raw`
 if(!st||rev!==transport.revision)return;
 const id=st.currentTrack?.id;
 if(id&&id!==ui.lastTrackId){ui.lastTrackId=id;pushHist(id)}
 `);
 edit(6751,6844,String.raw`
 const prev=ui.sample;
 ui.sample={id,ct:st.currentTime,dur:st.duration,state:st.transport,rev};
 if(prev&&id!=null&&Number.isFinite(prev.dur)&&Number.isFinite(prev.ct)&&prev.rev===rev&&prev.id===id&&prev.state==="playing"&&
   ["idle","ended","stopped"].includes(st.transport)&&prev.dur>0&&
   prev.ct>=prev.dur-Math.min(2,prev.dur*.1))return transport.end(id);
 }).catch(()=>{}).finally(()=>{polling=false});
 `);
 edit(6854,6983);
 edit(6995,6997,'mountBar(root,modeBtn,stopBtn,refreshBtn,transport);'+"\n const deck=host.querySelector(\".music-topnav .minimal-transport\");\n const header=host.querySelector(\".music-header\");\n function dock(){\n   const wide=deck&&innerWidth>=1180&&host.dataset.layout!==\"portrait\";\n   const target=wide?deck:host;\n   if(root.parentNode!==target)target.appendChild(root);\n   if(!wide&&header)root.style.setProperty(\"--tw-top\",Math.round(header.getBoundingClientRect().bottom+9)+\"px\");\n }\n dock();\n if(header)new ResizeObserver(dock).observe(header);\n window.addEventListener(\"resize\",dock);\n");
 edit(7005,7005,'transport.mode();');
 edit(7014,7014,'if(refreshBtn.disabled)return;refreshBtn.disabled=true;report("正在刷新…");');
 edit(7018,7018,'refreshBtn.disabled=false;report(msg||"已刷新");');
 edit(7025,7026,' .then(()=>Promise.resolve(loadingIds).catch(()=>{})).then(()=>loadFullIds(true)).then(ids=>done("已刷新 · "+ids.length+" 首"))');
 edit(7027,7027,' .catch(()=>done("刷新失败，请重试"));');
 edit(7031,7031,'applyMode();');
 edit(7036,7050,String.raw`
 let timer;
 function schedule(){
   clearTimeout(timer);
   if(!root.isConnected||rhineLife.signal.aborted)return;
   tick(modeBtn,stopBtn);
   timer=setTimeout(schedule,document.hidden?1200:ui.sample?.state==="playing"?400:950);
 }
 document.addEventListener("visibilitychange",schedule);
 schedule();
 `);
 const start='jt=(window.__rhineJtRandom?',end=',window.__rhineDbg=';
 const out=a.join(nl),i=out.indexOf(start),j=out.indexOf(end,i);
 if(i<0||j<i||j-i>300)throw Error("album selector mismatch");
 return Buffer.from(out.slice(0,i)+'jt=Math.max(0,rt.findIndex(a=>a.id===e))'+out.slice(j));
}
function upgrade(s,native,archive,handler){
 const sep=s.slice(s.indexOf('归档页按 Esc'),s.indexOf('归档页按 Esc')+100).includes('\r\n')?'\r\n':'\n';
 archive=archive.replaceAll('\n',sep);
 if(s.split(native).length!==2||s.split(archive).length!==2)throw Error("Esc handler mismatch");
 return s.replace('root.addEventListener(\u0027keydown\u0027,e=>e.stopPropagation());','root.addEventListener(\u0027keydown\u0027,e=>{if(e.key!==\u0022Escape\u0022)e.stopPropagation()});').replace(archive,'').replace(native,()=> 'if(n.key==="Escape"){('+handler+')(n);return}');
}
function previous(buf){return Buffer.from(upgrade(base(buf).toString(),"if(n.key===\"Escape\"){Yt?Vi():Qt?k5():v0?L0(!1):lr(\"archive\");return}","              // 归档页按 Esc：如果正在播放，则打开当前播放歌曲的详情/歌词页\n      if (e.code === \"Escape\") {\n        e.preventDefault();\n        e.stopPropagation();\n        call(\"player.state\")\n          .then(function (st) {\n            if (st && st.currentTrack && window.__twOpenSelected) window.__twOpenSelected();\n          })\n          .catch(function () {});\n        return;\n      }","function returnToPlaying(event){\n  if(event.repeat||event.isComposing)return;\n  if(Yt){Vi();return}\n  if(v0&&!Qt){L0(false);return}\n  if(event.target?.closest?.('input,textarea,select,[contenteditable=true],[role=dialog]'))return;\n  const track=i0?.currentTrack;\n  const hasTrack=track?.id!=null;\n  const index=hasTrack?rt.findIndex(item=>item.album?.tracks?.some(t=>t.id===track.id)):-1;\n  const target=index>=0?index:hasTrack&&track.albumId!=null?rt.findIndex(item=>item.id===track.albumId):-1;\n  if(target>=0&&(Qt||Ai||!gt.openingOrDetail||Hn()!==target||jt!==target)){\n    event.preventDefault();\n    V1(rt[target].id,index>=0?track.id:undefined,{reuseOpenAlbum:true});\n    return;\n  }\n  if(Qt){k5();return}\n  if(gt.openingOrDetail){lr(\"archive\");return}\n  if(track)Oh();\n}\r\n"))}
function pace60(){
 const period=1000/60;
 let due=NaN,previous=-Infinity;
 return {
  reset(){due=NaN;previous=-Infinity},
  accept(now){
    if(now+1.6<due||now-previous<period*.62)return false;previous=now;
    if(!Number.isFinite(due)||now-due>period*.88)due=now;
    due+=period;
    return true
  }
 };
}
function fromR7(buf){
 let src=previous(buf).toString();
 function edit(key,value){
  if(src.split(key).length!==2)throw Error('Mismatch '+key);
  src=src.replace(key,()=>value)
 }
 edit('function Wh(n){if(ws=0,b0||ec)return;',pace60.toString().replaceAll('\r\n','\n')+';const rhineClock=pace60();let refreshRhineGlass;function Wh(n){if(ws=0,b0||ec)return;if(!rhineClock.accept(n)){ws=requestAnimationFrame(Wh);return}');
 edit('Ta.begin(n),sr===void 0&&(sr=n)','Ta.begin(n),refreshRhineGlass?.(),sr===void 0&&(sr=n,ul=-1)');
 edit('function tc(){ul=0,sr=void 0,hl=void 0,Ta.reset()','function tc(){rhineClock.reset(),ul=0,sr=void 0,hl=void 0,Ta.reset()');
 edit('        requestAnimationFrame(frame);','');
 edit('      requestAnimationFrame(frame);','      refreshRhineGlass=frame;');
 edit('ge("#three-scene").dataset.frameTiming=JSON.stringify(Ta.snapshot())','(()=>{const stats=Ta.snapshot();ge("#three-scene").dataset.frameTiming=JSON.stringify(stats);ge("#runtime-info").title="P50 "+stats.frameP50+" ms · P95 "+stats.frameP95+" ms · MAX "+stats.frameMax+" ms"})()');
 return Buffer.from(src)
}


function coverEdge(width,height,dpr){
 const shortEdge=Math.min(width,height)*Math.min(2,dpr||1);
 return shortEdge>1620?2048:shortEdge>1080?1536:1024;
}
function fromR8(buf){
 let src=fromR7(buf).toString();
 function edit(key,value){
  if(src.split(key).length!==2)throw Error('Mismatch '+key);
  src=src.replace(key,()=>value)
 }
 edit('const Oi=cn,On=2048,vb=1/64',coverEdge.toString().replaceAll('\r\n','\n')+';const Oi=cn,On=coverEdge(innerWidth,innerHeight,devicePixelRatio),vb=1/64');
 edit('this.covers?.flushUploads(this.renderer),this.composer.render()', 'this.covers?.flushUploads(this.renderer,3),this.composer.render()');
 edit('e.userData.coverDisposed=!1,this.loadDisplayImage(cs(t?.album),t).then(c=>{','e.userData.coverDisposed=!1;const cachedSnapshot=this.cachedImage(cs(t?.album));if(cachedSnapshot&&cachedSnapshot.decodedSize>=Math.min(On,Math.max(cachedSnapshot.width,cachedSnapshot.height))&&t!==this.selectedRecord)return;this.loadDisplayImage(cs(t?.album),t).then(c=>{');
 edit('+" ms · MAX "+stats.frameMax+" ms"', '+" ms · MAX "+stats.frameMax+" ms · CPU95 "+stats.cpuP95+" ms · >50 "+stats.over50ms+" · TEX "+On');
 return Buffer.from(src);
}

function handOffCover(mesh,slot,record){
 if(!record||this.selectedKey===undefined||record!==this.selectedRecord||this.selectedKey!==this.recordKey(record))return false;
 const prior={canvas:this.selectedCanvas,texture:this.selectedTexture};
 // Reveal shaders close over their original material. Preserve both bindings.
 slot.reveal.copyFrom(this.selectedReveal,prior.texture.anisotropy);
 this.selectedReveal.reset();
 for(const tex of [prior.texture,slot.texture]){
  const key=tex.rhinePreview?.record;
  if(this.printPool?.get(key)?.texture===tex)this.printPool.delete(key);
  delete tex.rhinePreview
 }
 this.selectedCanvas=slot.canvas;
 this.selectedTexture=slot.texture;
 this.selected.material.map=slot.texture;
 this.selectedReveal.original.value=slot.texture;
 this.selectedTexture.anisotropy=prior.texture.anisotropy;
 this.selectedTexture.userData.maxAnisotropy=16;
 this.selectedKey=undefined;
 this.selectedReady=false;
 slot.revision++;
 slot.record=record;
 slot.canvas=prior.canvas;
 slot.texture=prior.texture;
 mesh.material.map=prior.texture;
 if(mesh.material.transparent||!mesh.material.depthTest||!mesh.material.depthWrite||mesh.material.opacity!==1)Object.assign(mesh.material,{transparent:false,depthWrite:true,depthTest:true,opacity:1,needsUpdate:true});
 if(!slot.reveal.ready)slot.reveal.original.value=prior.texture;
 mesh.userData.coverDisposed=false;
 return true;
}
function fromR9(buf){
 let src=fromR8(buf).toString();
 function edit(key,value){
  if(src.split(key).length!==2)throw Error('Mismatch '+key);
  src=src.replace(key,()=>value)
 }
 edit('class _b{array;',handOffCover.toString().replaceAll('\r\n','\n')+';class _b{array;');
 edit('snapshot(e,t=this.selectedRecord){let i=', 'snapshot(e,t=this.selectedRecord,move=false){let i=');
 edit('this.snapshots.set(e,i)}const{canvas:s,texture:r}=i;', 'this.snapshots.set(e,i)}if(move&&handOffCover.call(this,e,i,t)){rhinePerf.swaps++;return}const{canvas:s,texture:r}=i;');
 edit('f&&this.covers?.snapshot(f);','f&&this.covers?.snapshot(f,undefined,true);');
 edit('function L9(n,e,t=!1,i=!0){window.__rhineSelect=L9;', 'function L9(...args){const start=performance.now();try{return rhineChange(...args)}finally{rhinePerf.input=Math.max(rhinePerf.input,performance.now()-start)}}function rhineChange(n,e,t=!1,i=!0){window.__rhineSelect=L9;');
 edit('this.covers?.flushUploads(this.renderer,3),this.composer.render()', 'this.covers?.flushUploads(this.renderer,3),rhinePerf.stamp=performance.now(),this.composer.render(),rhinePerf.draw=Math.max(rhinePerf.draw,performance.now()-rhinePerf.stamp)');
 edit('flushUploads(e,t=8){if(this.disposed||!this.dirtySlots.size)return 0;', 'flushUploads(e,t=8){if(this.disposed||!this.dirtySlots.size)return 0;const uploadStart=performance.now();');
 edit('finally{o?.end()}return s&&','finally{o?.end();rhinePerf.atlas=Math.max(rhinePerf.atlas,performance.now()-uploadStart)}return s&&');
 edit('function Fi(n,e,t){const i=', 'function Fi(n,e,t){const start=performance.now();try{return rhinePaint(n,e,t)}finally{rhinePerf.paint=Math.max(rhinePerf.paint,performance.now()-start)}}function rhinePaint(n,e,t){const i=');
 edit('function coverEdge(width,height,dpr){','const rhinePerf={swaps:0,input:0,draw:0,atlas:0,paint:0,cpu:0};function coverEdge(width,height,dpr){');
 edit('Ta.end(performance.now()-e)','rhinePerf.cpu=Math.max(rhinePerf.cpu,performance.now()-e),Ta.end(performance.now()-e)');
 edit('+" · TEX "+On})()', '+" · TEX "+On+" · #"+rhinePerf.swaps+" nav/paint/atlas/draw/cpu "+[rhinePerf.input,rhinePerf.paint,rhinePerf.atlas,rhinePerf.draw,rhinePerf.cpu].map(x=>x.toFixed(1)).join("/");rhinePerf.cpu=rhinePerf.input=rhinePerf.paint=rhinePerf.atlas=rhinePerf.draw=0})()');
 return Buffer.from(src);
}

function addForecast(src,transport,component,css){
 const edit=(key,replacement)=>{
   if(src.split(key).length!==2)throw Error('mismatch '+key);
   src=src.replace(key,()=>replacement);
 };
 const i=src.indexOf('function createTransport('),j=src.indexOf('function mountBar(',i);
 if(i<0||j<i)throw Error('transport block not found');
 src=src.slice(0,i)+transport+'\n'+component+'\n'+src.slice(j);
 edit('document.head.append(style);\n root.setAttribute', 'style.textContent+='+JSON.stringify(css)+';document.head.append(style);\n root.setAttribute');
 edit('let polling=false;', 'let forecast=null;let polling=false;');
 edit('const id=st.currentTrack?.id;\n if(id&&id!==ui.lastTrackId)', 'const id=st.currentTrack?.id;\n forecast?.update(st);\n if(id&&id!==ui.lastTrackId)');
 edit('paint(modeBtn, stopBtn);\n      applyMode();','paint(modeBtn, stopBtn);\n      forecast=mountForecast(host,root,transport,ui);\n      applyMode();');
 edit('ui.stop = !ui.stop;', 'ui.stop = !ui.stop;forecast.invalidate();');
 edit('acc.push(tracks[j].id); tids.push({ id: tracks[j].id });','acc.push(tracks[j].id); tids.push({ id:tracks[j].id,title:tracks[j].title,artist:tracks[j].artist||albums[i].artist,coverUrl:tracks[j].coverUrl||albums[i].coverUrl });');
 edit('refreshBtn.disabled=false;report(msg||"已刷新");','refreshBtn.disabled=false;forecast.invalidate();report(msg||"已刷新");');
 return src
}
function fromR10(buf){return Buffer.from(addForecast(fromR9(buf).toString(),...["function createTransport(call,ui,load,shuffle,feedback){\n let pending=0,running=false,epoch=0,changed=ui.mode===\"shuffle\",until=0;\n const rotations=new Map();let observer=()=>{},queueVersion=0;\n const method=d=>d>0?'player.next':'player.previous';\n const key=x=>x?.id??x;\n function locate(ids,st){\n   const id=st.currentTrack?.id;\n   return ids[st.currentIndex]===id?st.currentIndex:ids.indexOf(id)\n }\n function sequence(all,id,prior){\n   if(!all.includes(id)||all.length<2)return null;\n   if(ui.mode!=='shuffle')return all;\n   const saved=rotations.get(id);if(saved&&(saved.all===all||(saved.all.length===all.length&&all.every((v,k)=>saved.all[k]===v))))return saved.order;\n   const order=shuffle(all,id);\n   if(prior&&prior!==id&&order.includes(prior)){order.splice(order.indexOf(prior),1);if(order.length>2)order.unshift(prior);else order.push(prior)}\n   rotations.set(id,{all,order});if(rotations.size>5)rotations.delete(rotations.keys().next().value);\n   return order;\n }\n async function plan(st,q){\n   const id=st.currentTrack?.id;\n   if(!id)return null;\n   const ids=q.map(key),i=locate(ids,st),reorder=changed;\n   const needed=reorder||i<1||i+2>=ids.length;\n   let all=[];\n   if(needed)try{all=await load(false)}catch{}\n   function pair(where,current,offset){\n     if(!where||where.length<2)return null;\n     const index=where.indexOf(current);\n     return index<0?null:{id:where[(index+offset+where.length)%where.length],order:where}\n   }\n   let prior;\n   if(reorder&&ui.mode==='shuffle'){\n     const recent=typeof loadHist==='function'?loadHist().find(x=>x!==id&&all.includes(x)):null;\n     prior=recent;\n   }\n   const custom=reorder||i<0?sequence(all,id,prior):null;\n   const native=(index)=>ids[index]!=null?{id:ids[index],order:ids,native:true}:null;\n   const edge=()=>sequence(all,id);\n   const prev=custom?pair(custom,id,-1):i>0?native(i-1):pair(edge(),id,-1);\n   const next=custom?pair(custom,id,1):i>=0&&i+1<ids.length?native(i+1):pair(edge(),id,1);\n   let later=null;\n   if(next){\n     if(next.native){\n       later=native(i+2);\n       if(!later&&!ui.stop)later=pair(sequence(all,next.id),next.id,1);\n     }else later=pair(next.order,next.id,1);\n   }\n   return {prev,next,later,i,ids,reorder,custom,queue:q};\n }\n async function step(dir,auto){\n   const rev=epoch;\n   const state=await call('player.state');\n   if(rev!==epoch&&auto)return;\n   const id=state?.currentTrack?.id;\n   if(auto&&(id!==auto||!['idle','ended','stopped'].includes(state.transport)))return;\n   if(!id)return call(method(dir));\n\n   const q=await call('player.queue').catch(()=>null);\n   if(!Array.isArray(q))return auto?undefined:call(method(dir));\n   const mode=ui.mode;\n   const p=await plan(state,q);\n   if(mode!==ui.mode||auto&&(rev!==epoch||ui.stop||mode==='repeat'||(p.i>=0&&p.i<p.ids.length-1)))return;\n   const target=dir<0?p.prev:p.next;\n   if(!target)return auto?undefined:call(method(dir));\n   if(target.native&&dir>0)return call(method(dir));\n   if(target.native&&p.ids.indexOf(target.id)!==p.i-1)return call(method(dir));\n   const latest=await call('player.state');\n   if(latest?.currentTrack?.id!==id||mode!==ui.mode||auto&&(rev!==epoch||ui.stop||latest.transport!==state.transport))return;\n   await call('player.play',{id:target.id,ids:target.order});\n   if(mode===ui.mode)changed=false;\n }\n async function drain(auto){\n   if(running)return;\n   running=true;\n   feedback('切换中…');\n   try{\n     if(auto)await step(1,auto);\n     while(pending){const d=Math.sign(pending);pending-=d;await step(d)}\n     feedback('');\n   }catch(e){pending=0;feedback('切换失败，请重试');console.warn('Rhine transport',e)}\n   finally{running=false;until=Date.now()+900;queueVersion++;observer()}\n }\n return {\n   move(d){epoch++;pending=Math.max(-4,Math.min(4,pending+d));return drain()},\n   mode(){epoch++;changed=true;rotations.clear();queueVersion++;observer()},\n   refresh(){queueVersion++;observer()},\n   listen(fn){observer=fn},\n   get revision(){return epoch},\n   get queueVersion(){return queueVersion},\n   get busy(){return running||Date.now()<until},\n   get moving(){return running},\n   async preview(st){\n     const id=st.currentTrack?.id;\n     if(!id)return null;\n\n     const q=await call('player.queue');\n     if(!Array.isArray(q))throw Error('队列不可用');\n     const p=await plan(st,q);\n     const stop=ui.stop&&p.i>=0;\n     return {queue:q,rows:[p.prev,stop&&p.i===p.ids.length-1?null:p.next,stop&&p.i+2>=p.ids.length?null:p.later].map(x=>x?.id??null)};\n   },\n   end(id){if(id&&!this.busy&&!ui.stop&&ui.mode!=='repeat')return drain(id)}\n };\n}\r\n\r\n\r\n","function mountForecast(host,root,transport,ui){\n const button=document.createElement('button');\n button.className='twpm-btn tw-forecast-toggle';\n button.type='button';button.title='切歌预告';\n button.setAttribute('aria-label',button.title);\n button.setAttribute('aria-controls','tw-forecast');\n button.innerHTML='<svg viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 4h14M3 9h8M3 14h6\"/><path d=\"m13 10 5 3.5-5 3.5z\" fill=\"currentColor\" stroke=\"none\"/></svg>';\n root.insertBefore(button,root.querySelector('output'));\n const box=document.createElement('aside');\n box.id='tw-forecast';box.setAttribute('aria-label','切歌预告');\n box.setAttribute('aria-live','polite');box.setAttribute('aria-atomic','true');\n const slots=['上一首','下一首','再下一首'].map((label,n)=>{\n   const row=document.createElement('div');row.className='tw-song';\n   row.innerHTML='<div class=\"tw-art\"><span aria-hidden=\"true\">♪</span><img alt=\"\" decoding=\"async\" hidden></div><div class=\"tw-lines\"><div class=\"tw-caption\"><b></b><span></span></div><strong></strong></div>';\n   const img=row.querySelector('img');\n   img.onerror=()=>{img.hidden=true};\n   img.onload=()=>{img.hidden=false};\n   row.querySelector('b').textContent=label;\n   box.append(row);\n   return {row,img,title:row.querySelector('strong'),artist:row.querySelector('.tw-caption span'),label};\n });\n host.append(box);\n let open=true;\n try{open=localStorage.getItem('rhine.forecast')!=='off'}catch{}\n function setOpen(){\n   button.setAttribute('aria-expanded',String(open));box.hidden=!open;\n   button.title=open?'收起切歌预告':'展开切歌预告';\n   if(open)invalidate();\n }\n button.onclick=()=>{open=!open;try{localStorage.setItem('rhine.forecast',open?'on':'off')}catch{}setOpen()};\n function place(){\n   const edge=root.parentElement?.classList.contains('minimal-transport')?root.parentElement:root;\n   const y=Math.ceil(edge.getBoundingClientRect().bottom)+7;\n   box.style.top=y+'px';\n   host.style.setProperty('--tw-forecast-end',(y+box.offsetHeight+9)+'px');\n }\n const resize=new ResizeObserver(place);resize.observe(box);resize.observe(root);\n const header=host.querySelector('.music-header');if(header)resize.observe(header);\n window.addEventListener('resize',place);\n const info=new Map();\n let albumsSeen=null, rendered=null;\n function catalogue(){\n   let albums=[];\n   try{albums=window.rhineMusic?.library?.albums||[]}catch{}\n   if(albums===albumsSeen)return;\n   albumsSeen=albums;info.clear();\n   for(const a of albums)for(const t of a?.tracks||[]){\n     if(t?.id)info.set(t.id,{title:t.title,artist:t.artist||a.artist,art:t.coverUrl||a.coverUrl});\n   }\n }\n function paint(result,empty){\n   catalogue();\n   if(typeof fullCache!==\"undefined\")for(const a of fullCache?.albums||[])for(const t of a?.tracks||[])if(t?.id&&!info.has(t.id))info.set(t.id,{title:t.title,artist:t.artist,art:t.coverUrl});\r\n   const byId=new Map((result?.queue||[]).filter(t=>t?.id).map(t=>[t.id,t]));\n   slots.forEach(({row,title,artist,img,label},n)=>{\n     const id=result?.rows[n],meta=info.get(id),track=byId.get(id);\n     const name=empty||meta?.title||track?.title||(id?'曲目信息暂缺':ui.stop&&n?'队列结束':'暂无曲目');\n     const who=empty?'':meta?.artist||track?.artist||'';\n     const art=empty?'':meta?.art||track?.coverUrl||'';\n     if(title.textContent!==name)title.textContent=name;\n     if(artist.textContent!==who)artist.textContent=who;\n     row.title=label+' · '+name+(who?' — '+who:'');\n     row.classList.toggle('tw-empty',!id);\n     if(art!==(img.getAttribute('src')||'')){\n       img.hidden=true;\n       if(art)img.src=art;else img.removeAttribute('src');\n     }\n   });\n }\n let lastKey='',version=0,working=false,dirty=false,queued=false;\n function invalidate(){\n   lastKey='';version++;\n   if(!open||queued||document.hidden)return;\n   queued=true;\n   queueMicrotask(async()=>{\n     queued=false;\n     if(transport.moving||!box.isConnected)return;\n     try{const stamp=version,st=await call('player.state');if(stamp===version)update(st)}catch{}\n   });\n }\n function update(st){\n   if(!open||document.hidden||transport.moving||!box.isConnected)return;\n   const id=st?.currentTrack?.id;\n   const key=JSON.stringify([id,st?.currentIndex,ui.mode,ui.stop,transport.queueVersion]);\n   if(lastKey===key){\n     if(rendered&&albumsSeen!==window.rhineMusic?.library?.albums&&window.rhineMusic?.library?.albums?.length){\n       const ids=rendered.rows;\n       const albums=window.rhineMusic.library.albums;\n       if(!albumsSeen?.length||ids.some(x=>x&&!info.get(x)?.art))paint(rendered);\n       else albumsSeen=albums;\n     }\n     return;\n   }\n   if(working){dirty=true;version++;return}\n   lastKey=key;\n   if(!id){rendered=null;paint(null,'等待播放');return}\n   working=true;const stamp=++version;\n   transport.preview(st).then(result=>{\n     if(stamp!==version||transport.moving)return;\n     rendered=result;paint(result);\n   }).catch(()=>{if(stamp===version){paint(null,'队列暂不可用');lastKey=''}})\n   .finally(()=>{working=false;if(dirty){dirty=false;invalidate()}});\n }\n transport.listen(invalidate);\n try{if(typeof _u==='function')_u('queue',()=>transport.refresh())}catch{}\n paint(null,'正在读取…');setOpen();place();\n return {update,invalidate};\n}\r\n\r\n","#twpm-root .tw-forecast-toggle[aria-expanded=true]{color:var(--accent);opacity:1}\n#tw-forecast{\n --tint:color-mix(in srgb,var(--surface,#efede7) 68%,transparent);\n position:absolute;right:var(--music-brand-right,24px);z-index:7;\n width:min(825px,calc(100% - 350px));display:grid;grid-template-columns:1fr 1.12fr 1fr;\n align-items:center;box-sizing:border-box;padding:4px;\n background:linear-gradient(115deg,#ffffff14,transparent 63%),var(--tint);\n color:var(--ink,#232722);border-radius:12px;\n box-shadow:inset 0 0 0 1px var(--line,#23272229),inset 0 1px 0 #fff2;\n backdrop-filter:blur(16px) saturate(110%);font:500 12px/1.15 MiSans,system-ui,sans-serif;\n -webkit-app-region:no-drag;user-select:none;\n}\n.music-app[data-theme=night] #tw-forecast{--tint:rgba(13,25,42,.67);background:linear-gradient(125deg,#ffffff09,transparent 55%),var(--tint)}\n#tw-forecast[hidden],body:has(.music-panel-scrim) #tw-forecast,.music-app:has(.music-header[inert]) #tw-forecast{display:none}\n#tw-forecast .tw-song{position:relative;display:flex;align-items:center;gap:9px;min-width:0;padding:3px 10px;border-radius:8px;height:36px;box-sizing:border-box}\n#tw-forecast .tw-song:nth-child(2){background:color-mix(in srgb,var(--accent) 10%,transparent)}\n#tw-forecast .tw-art{position:relative;overflow:hidden;flex:0 0 29px;height:29px;border-radius:5px;background:color-mix(in srgb,var(--ink) 9%,transparent);display:grid;place-items:center;color:var(--muted)}\n#tw-forecast img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n#tw-forecast .tw-lines{min-width:0;flex:1}\n#tw-forecast .tw-caption{display:flex;align-items:center;gap:7px;line-height:12px;font-size:10px;color:color-mix(in srgb,var(--ink) 76%,transparent)}\n#tw-forecast b{flex:none;letter-spacing:.06em;font-weight:600}\n#tw-forecast .tw-song:nth-child(2) b{color:color-mix(in srgb,var(--accent) 83%,var(--ink))}\n#tw-forecast strong,#tw-forecast .tw-caption span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#tw-forecast .tw-caption span:not(:empty){border-left:1px solid var(--line);padding-left:7px}\n#tw-forecast strong{line-height:16px;margin-top:1px;font-size:12px;font-weight:550;letter-spacing:.01em}\n#tw-forecast .tw-empty strong{font-weight:400;opacity:.68}\n.music-app[data-reading=lyrics]:has(#tw-forecast:not([hidden])) .lyrics-reader{top:max(125px,var(--tw-forecast-end,125px))}\n@media(max-width:1179px){\n #tw-forecast{width:min(725px,calc(100% - 230px))}\n #tw-forecast .tw-caption span{display:none}\n #tw-forecast .tw-song{padding:3px 7px;gap:6px}\n}\n@media(max-width:800px){\n #tw-forecast{width:calc(100% - 2 * var(--music-brand-right,20px))}\n #tw-forecast .tw-song{padding-inline:6px}\n #tw-forecast .tw-art{display:none}\n #tw-forecast strong{font-size:11px}\n}\n.music-app[data-layout=portrait]:has(#tw-forecast:not([hidden])) .lyrics-reader{top:max(36%,var(--tw-forecast-end,36%))}\n@media(prefers-reduced-transparency:reduce),(prefers-contrast:more){#tw-forecast{background:var(--surface)!important;backdrop-filter:none}}\r\n"]))}
function clickable(src,css){
 function edit(a,b){
   if(src.split(a).length!==2)throw Error('mismatch '+a);
   src=src.replace(a,()=>b);
 }
 edit('async function drain(auto){','async function drain(auto,pick){');
 edit('if(auto)await step(1,auto);',`if(pick){
       const state=await call('player.state');
       if(state?.currentTrack?.id!==pick.from||pick.mode!==ui.mode||pick.version!==queueVersion){
         feedback('队列已更新，请重新选择');return;
       }
       await call('player.play',{id:pick.target.id,ids:pick.target.order});
       if(ui.mode===pick.mode)changed=false;
     }else if(auto)await step(1,auto);`);
 edit('move(d){epoch++;pending=',`pick(view,index){
     const target=view?.targets?.[index];
     if(running||!target||target.id!==view.rows[index]||!target.order.includes(target.id))return;
     if(view.version!==queueVersion||view.mode!==ui.mode){observer();return}
     epoch++;
     return drain(null,{target,from:view.from,mode:view.mode,version:view.version});
   },
   move(d){epoch++;pending=`);
 edit('async preview(st){','async preview(st){const version=queueVersion,mode=ui.mode;');
 edit('return {queue:q,rows:[p.prev,stop&&p.i===p.ids.length-1?null:p.next,stop&&p.i+2>=p.ids.length?null:p.later].map(x=>x?.id??null)};',`const targets=[p.prev,stop&&p.i===p.ids.length-1?null:p.next,stop&&p.i+2>=p.ids.length?null:p.later];
     return {queue:q,targets,from:id,mode,version,rows:targets.map(x=>x?.id??null)};`);
 edit("const row=document.createElement('div');row.className='tw-song';",`const row=document.createElement('button');row.type='button';row.className='tw-song';
   let pressed=null;
   row.addEventListener('pointerdown',()=>{pressed=rendered?.rows[n]});
   row.addEventListener('pointercancel',()=>{pressed=null});
   row.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.stopPropagation();if(e.repeat)e.preventDefault()}});
   row.addEventListener('click',async e=>{
     e.stopPropagation();
     const before=pressed;pressed=null;
     if(e.detail>1||row.disabled||!rendered||transport.moving||working||!lastKey)return;
     if(e.detail&&before!=null&&before!==rendered.rows[n])return;
     row.setAttribute('aria-busy','true');
     try{await transport.pick(rendered,n)}
     finally{row.removeAttribute('aria-busy');if(e.detail&&document.activeElement===row)row.blur()}
   });`);
 edit("img.onerror=()=>{img.hidden=true};","img.draggable=false;img.onerror=()=>{img.hidden=true};");
 edit("row.classList.toggle('tw-empty',!id);",`row.disabled=!id;
     row.setAttribute('aria-label',(id?'播放':'')+row.title);
     row.classList.toggle('tw-empty',!id);`);
 edit('if(e.target.closest?.("#twpm-root"))return;', 'if(e.target.closest?.("#twpm-root")||e.target.closest?.("#tw-forecast")&&(e.code==="Space"||e.code==="Enter"))return;');
 edit('window.__twDblLast = { x: e.clientX', 'if(e.target.closest?.("#tw-forecast"))return;window.__twDblLast = { x: e.clientX');
 edit('document.head.append(style);\n root.setAttribute','style.textContent+='+JSON.stringify(css)+';document.head.append(style);\n root.setAttribute');
 return src;
}
function fromR11(buf){return Buffer.from(clickable(fromR10(buf).toString(),"#tw-forecast button.tw-song{appearance:none;border:0;margin:0;color:inherit;background:transparent;font:inherit;text-align:left;cursor:pointer;touch-action:manipulation;transition:background-color .14s,box-shadow .14s}\n#tw-forecast button.tw-song:nth-child(2){background:color-mix(in srgb,var(--accent) 10%,transparent)}\n#tw-forecast button.tw-song:enabled:is(:hover,:focus-visible){background:color-mix(in srgb,var(--accent) 18%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 38%,transparent)}\n#tw-forecast button.tw-song:focus-visible{outline:2px solid var(--accent);outline-offset:1px}\n#tw-forecast button.tw-song:enabled:active{background:color-mix(in srgb,var(--accent) 28%,transparent)}\n#tw-forecast button.tw-song:disabled{cursor:default}\n#tw-forecast .tw-art::after{content:\"\";position:absolute;inset:0;opacity:0;background:rgba(8,16,26,.53) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath fill='white' d='M6 3L17 10 6 17Z'/%3E%3C/svg%3E\") center/17px no-repeat;transition:opacity .14s}\n#tw-forecast button:enabled:is(:hover,:focus-visible,[aria-busy=true]) .tw-art::after{opacity:1}\n#tw-forecast button[aria-busy=true]{cursor:progress}\n@media(prefers-reduced-motion:reduce){#tw-forecast button.tw-song,#tw-forecast .tw-art::after{transition:none}}\r\n"))}
function lyricsPatch(src,handler){
 const start=src.indexOf('function returnToPlaying(event){'),end=src.indexOf(')(n);return}',start);
 const old='function Ts(){const n=i0?.currentTrack;return n?rt.findIndex(e=>e.id===n.albumId||e.album?.tracks.some(t=>t.id===n.id)):-1}';
 if(start<0||end<=start||end-start>1500||src.split(old).length!==2)throw Error('Lyrics hook mismatch');
 return (src.slice(0,start)+handler+src.slice(end)).replace(old,()=>`function Ts(){
   const track=i0?.currentTrack;
   if(!track)return -1;
   const albumIndex=rt.findIndex(item=>item.id===track.albumId);
   if(track.id==null)return albumIndex;
   const contains=item=>item?.album?.tracks?.some(t=>t.id===track.id);
   if(albumIndex>=0&&contains(rt[albumIndex]))return albumIndex;
   const exact=rt.findIndex(contains);
   return exact>=0?exact:albumIndex;
 }`);
}
function fromR12(buf){return Buffer.from(lyricsPatch(fromR11(buf).toString(),"function returnToPlaying(event){\n  if(event.repeat||event.isComposing||event.defaultPrevented)return;\n  if(Yt){Vi();return}\n  if(event.target?.closest?.('input,textarea,select,[contenteditable=true],[role=dialog]'))return;\n  if(Qt){event.preventDefault();k5();return}\n  if(i0?.currentTrack&&R0){\n    event.preventDefault();\n    Oh();\n    return;\n  }\n  if(v0)L0(false);\n  else if(gt.openingOrDetail)lr(\"archive\");\n}\r\n"))}
class RhineMotion {
 constructor(owner){
  this.o=owner;this.until=0;this.frames=0;this.switches=0;this.active=false;
 }
 resize(w,h){
  if(this.failed)return;
  try {
   const o=this.o;
   if(!this.low){
    const c=this.low=new Gx(o.renderer);
    c.setPixelRatio(1);
    c.addPass(new Wx(o.scene,o.camera));
    c.addPass(this.blur=new d5(o.scene,o.camera,{focus:25,aperture:.0018,maxblur:.011}));
    c.addPass(new Xx);
    c.addPass(new TeCas(.24));
   }
   this.low.setSize(Math.max(1,Math.round(w*.75)),Math.max(1,Math.round(h*.75)));
  }catch(e){this.fail(e)}
 }
 fail(e){
  this.failed=true;this.active=false;console.warn("Rhine motion fallback",e);
  this.dispose()
 }
 dispose(){
  if(!this.low)return;
  for(const p of this.low.passes)p.dispose();
  this.glass?.dispose();this.glass=null;this.low.dispose();this.low=null;
 }
 info(){return (this.failed?"OFF":this.active?"DYN75":"HQ100")+" "+this.frames+"/"+this.switches}
 render(intro,overview){
  const o=this.o,now=performance.now();
  const moving=intro||o.musicArchiveMotion.active||o.dragging||o.outgoing.length||
    Math.abs(o.rotation-this.rotation)>.0006||Math.abs(o.detail-this.detail)>.0006||
    Math.abs(overview-this.overview)>.0006||
    Math.abs(o.rail.value-this.rail)>.001||Math.abs(o.columnCamera.value-this.col)>.001||
    Math.abs(o.shoulder.value-this.shoulder)>.001;
  this.rotation=o.rotation;this.detail=o.detail;this.overview=overview;this.lift=o.lift.value;
  this.rail=o.rail.value;this.col=o.columnCamera.value;this.shoulder=o.shoulder.value;
  if(moving)this.until=now+350;
  const use=!!this.low&&(this.warm===undefined?now<this.until:this.warm);
  if(this.active!==use){this.active=use;this.switches++}
  if(use){
   const target=o.renderer.getRenderTarget(),material=o.scene.overrideMaterial;
   try{
    this.blur.enabled=o.bokeh.enabled&&overview<.01;
    this.blur.uniforms.maxblur.value=o.bokeh.uniforms.maxblur.value;
    this.blur.uniforms.focus.value=o.bokeh.uniforms.focus.value;
    this.blur.uniforms.aperture.value=o.bokeh.uniforms.aperture.value;
    o.camera.rhinePass=this;try{this.low.render()}finally{o.camera.rhinePass=null}this.frames++;return;
   }catch(e){o.scene.overrideMaterial=material;o.renderer.setRenderTarget(target);this.fail(e)}
  }
  const enabled=o.bokeh.enabled;
  try{if(overview>=.01)o.bokeh.enabled=false;o.composer.render()}
  finally{o.bokeh.enabled=enabled}
 }
}
function fromR13(buf){
 let src=fromR12(buf).toString();
 function edit(a,b){if(src.split(a).length!==2)throw Error('mismatch '+a);src=src.replace(a,()=>b)}
 // Three caches transmission by camera. Keep both viewport sizes resident.
 const key='A.state.transmissionRenderTarget[ie.id]';
 if(src.split(key).length!==4)throw Error('transmission key');
 src=src.replaceAll(key,'A.state.transmissionRenderTarget[ie.rhinePass?-ie.id-1:ie.id]');
 edit('A.state.transmissionRenderTarget[R.id]','A.state.transmissionRenderTarget[R.rhinePass?-R.id-1:R.id]');
 edit('ze=ie.viewport||O;Pe.setSize(', 'ze=ie.viewport||O;if(ie.rhinePass)ie.rhinePass.glass=Pe;Pe.setSize(');
 const cls='class Gx{constructor(e,t){';
 edit(cls,RhineMotion.toString().replaceAll('\r\n','\n')+';'+cls);
 const size='const r=Zx(this.renderer,this.composer,this.container,this.quality);';
 edit(size,size+'if(Te)(this.rhineMotion??=new RhineMotion(this)).resize(r.width,r.height);');
 edit('this.composer.dispose(),this.scene.clear()','this.rhineMotion?.dispose(),this.composer.dispose(),this.scene.clear()');
 edit('rhinePerf.stamp=performance.now(),this.composer.render(),rhinePerf.draw=', 'rhinePerf.stamp=performance.now(),this.rhineMotion?this.rhineMotion.render(!!t,l):this.composer.render(),rhinePerf.draw=');
 const warm='for(let r=0;r<2;r++){if(this.disposed)return;this.update(performance.now()/1e3,i),await t()}';
 edit(warm,'for(let r=0;r<2;r++){if(this.disposed)return;if(this.rhineMotion)this.rhineMotion.warm=r===0;try{this.update(performance.now()/1e3,i)}finally{if(this.rhineMotion)this.rhineMotion.warm=undefined}await t()}');
 edit('+" ms · P95 "+stats.frameP95','+" ms · "+(Je?.rhineMotion?.info()??"")+" · P95 "+stats.frameP95');
 return Buffer.from(src)
}

class MotionBudget {
 constructor(){this.scale=75;this.count=this.slow=this.fast=0}
 add(delta){
  if(!Number.isFinite(delta)||delta<5||delta>100)return;
  // Judge pairs of frames to tolerate refresh quantization (e.g. 13.3 + 26.7).
  if(this.prev!=null&&delta+this.prev>43)this.slow++;
  this.prev=delta;
  if(++this.count<90)return;
  this.fast=this.slow<2?this.fast+1:0;
  if(this.slow>=9)this.scale=Math.max(55,this.scale-10);
  else if(this.fast>=3){this.scale=Math.min(85,this.scale+5);this.fast=0}
  this.count=this.slow=0;
 }
}
function preparePrint(c,record,image,edge){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=edge;
 if(edge<=512)canvas.getContext('2d',{willReadFrequently:true});
 if(image||!c.copyCover(canvas,c.recordKey(record)))Fi(canvas,record,image);
 const texture=new bs(canvas);
 texture.colorSpace=qt;texture.anisotropy=c.selectedTexture.anisotropy;
 texture.userData.maxAnisotropy=16;
 return {canvas,texture}
}
function swapPrint(c,item){
 const old=c.selectedTexture;
 c.selectedCanvas=item.canvas;
 c.selectedTexture=c.selected.material.map=item.texture;
 if(c.selectedReveal.original.value===old)c.selectedReveal.original.value=item.texture;
 old.dispose()
}
async function stagedPrint(c,record,key){
 const token=c.printRevision,gen=c.generation,url=cs(record.album);
 const valid=()=>!c.disposed&&c.generation===gen&&token===c.printRevision&&c.selectedRecord===record&&c.selectedKey===key;
 const seed=c.cachedImage(url);
 const edge=Math.min(512,On);
 swapPrint(c,preparePrint(c,record,seed,edge));
 c.selectedKey=key;c.previewHits=(c.previewHits||0)+1;
 if(!url||seed&&seed.decodedSize<=edge&&Math.max(seed.width,seed.height)<=edge)return;
 await new Promise(resolve=>setTimeout(resolve,420));
 if(!valid())return;
 const img=await c.loadDisplayImage(url,record);
 if(!valid()||!img)return;
 const size=Math.min(On,Math.max(edge,img.decodedSize||On));
 if(size>edge||!seed)swapPrint(c,preparePrint(c,record,img,size))
}
function warmNeighbors(c,renderer){
 if(c.disposed||!c.selectedRecord||!rt.length||document.hidden)return;
 const index=jt;
 if(rt[index]!==c.selectedRecord||c.warmAt===c.selectedRecord)return;
 c.printRevision??=0;c.warmAt=c.selectedRecord;
 const rev=c.printRevision,gen=c.generation,record=c.selectedRecord,lane=ni(c0(index).lane),pos=lane.indexOf(index);
 const adjacent=[1,-1].map(d=>rt[lane[_i(pos+d,lane.length)]]);if(At.length>1&&On<=1536)for(const d of [1,-1])adjacent.push(rt[W5(_i(c0(index).lane+d,At.length)).index]);const desired=[...new Set(adjacent)].filter(x=>x&&x!==record&&cs(x.album));
 const cache=c.prefetched??=new Map();
 for(const [key,item] of cache)if(!desired.includes(key)){item.texture.dispose();cache.delete(key)}
 const current=()=>rev===c.printRevision&&!c.disposed&&gen===c.generation&&record===c.selectedRecord&&c.warmAt===record;
 const idle=()=>new Promise(resolve=>setTimeout(resolve,340));
 (async()=>{
  for(const next of desired){
   if(cache.has(next))continue;
   await idle();if(!current())return;
   const img=await c.loadDisplayImage(cs(next.album),next);
   if(!current())return;
   if(!img||cache.has(next)||c.cachedImage(cs(next.album))!==img)continue;
   const {canvas,texture}=preparePrint(c,next,img,Math.min(On,Math.max(512,img.decodedSize||On)));
   try{renderer.initTexture(texture);cache.set(next,{texture,canvas})}catch(e){texture.dispose();throw e}
  }
 })().catch(e=>console.warn("Neighbor cover",e))
}
function clearNeighbors(c){
 c.warmAt=null;
 for(const entry of c.prefetched?.values()||[])entry.texture.dispose();
 c.prefetched?.clear()
}
function takeNeighbor(c,record,key){
 const entry=c.prefetched?.get(record);
 if(!entry||entry.texture.anisotropy!==c.selectedTexture.anisotropy)return false;
 c.prefetched.delete(record);
 swapPrint(c,entry);c.selectedKey=key;c.warmHits=(c.warmHits||0)+1;return true
}
function historyTracker(changed){
 const key='rhine.played.v1';
 let ids=[],serial=0;
 try{const stored=JSON.parse(localStorage.getItem(key));if(Array.isArray(stored))ids=stored.filter(x=>typeof x==='string'&&x).slice(0,2)}catch{}
 function hear(st){
  const id=st?.currentTrack?.id;
  if(!id||st.transport!=='playing'||st.loading||st.error||ids[0]===id)return;
  ids=[id,...ids.slice(0,1)];serial++;
  try{localStorage.setItem(key,JSON.stringify(ids))}catch{}
  changed()
 }
 return {hear,previous:id=>ids.find(x=>x!==id),get serial(){return serial}}
}
const tagLibrary=require("./classify.cjs");
function rhineOption(key,fallback){
 try{return localStorage.getItem('rhine.'+key)??fallback}catch{return fallback}
}
function rhineTags(){return rhineOption('universalGrouping','tags')==='tags'}
function fromR14(buf){
 let s=fromR13(buf).toString();
 function edit(a,b){if(s.split(a).length!==2)throw Error('missing '+a);s=s.replace(a,()=>b)}
 function before(a,b){edit(a,b+';'+a)}
 before(' const method=d=>d>0?',historyTracker.toString().replaceAll('\r\n','\n')+`
 const actual=historyTracker(()=>{queueVersion++;observer()});
 if(typeof _u==='function')_u('player',actual.hear)`);
 edit('const needed=reorder||i<1||i+2>=ids.length;', 'const last=actual.previous(id);const needed=reorder||i<1||i+2>=ids.length||!!last&&!ids.includes(last);');
 edit('const prev=custom?pair(custom,id,-1):i>0?native(i-1):pair(edge(),id,-1);',`
   const base=custom||ids;
   const prev=!last?null:base.includes(last)?{id:last,order:base}:all.includes(last)?{id:last,order:[last,...base]}:null;`);
 edit("if(!id)return call(method(dir));","if(!id)return dir<0?undefined:call(method(dir));");
 edit("if(!Array.isArray(q))return auto?undefined:call(method(dir));","if(!Array.isArray(q))return auto||dir<0?undefined:call(method(dir));");
 edit("if(!target)return auto?undefined:call(method(dir));","if(!target)return auto||dir<0?undefined:call(method(dir));");
 edit("if(latest?.currentTrack?.id!==id||mode!==ui.mode","if(dir<0&&actual.previous(id)!==target.id||latest?.currentTrack?.id!==id||mode!==ui.mode");
 edit('pick(view,index){','heard:actual.hear,get historySerial(){return actual.serial},pick(view,index){');
 edit('const rev=transport.revision;', 'const rev=transport.revision,histSerial=transport.historySerial;');
 edit('forecast?.update(st);','if(histSerial!==transport.historySerial)return;transport.heard(st);forecast?.update(st);');
 edit("id?'曲目信息暂缺':ui.stop&&n?", "id?'曲目信息暂缺':!n?'暂无播放历史':ui.stop&&n?");
 before('async function Ir(n,e=!1){',[tagLibrary,rhineOption,rhineTags].map(f=>f.toString().replaceAll('\r\n','\n')).join(';')+';const useRhineTags=rhineTags()');
 edit('async function Ir(n,e=!1){const t=', 'async function Ir(n,e=!1){if(useRhineTags)n=classifyLibrary(n);const t=');
 before('if(e.id==="music-sort"',`if(e.id==="rhine-grouping"){localStorage.setItem("rhine.universalGrouping",e.value);location.reload();return}
 if(e.id==="rhine-adaptive"){localStorage.setItem("rhine.adaptive",e.value);Je?.rhineMotion?.adaptive(e.value==="on");return}`);
 edit('<h3>排列与浏览</h3>', '<h3>排列与浏览</h3><label class="settings-row"><span>流派来源<small>切换后刷新，仅改变专辑分组</small></span><select id="rhine-grouping" aria-label="流派来源"><option value="tags" ${useRhineTags?"selected":""}>通用智能分类（离线）</option><option value="host" ${useRhineTags?"":"selected"}>本地自定义规则</option></select></label>');
 edit('<details class="quality-advanced">','<label class="settings-row"><span>运动分辨率<small>按实际帧时间调节，静止后恢复原画质</small></span><select aria-label="运动分辨率" id="rhine-adaptive"><option value="off">固定 75%</option><option value="on" ${rhineOption("adaptive","off")==="on"?"selected":""}>自适应 55%–85%</option></select></label><details class="quality-advanced">');
 before('class RhineMotion {',[MotionBudget,preparePrint,swapPrint,stagedPrint,warmNeighbors,clearNeighbors,takeNeighbor].map(f=>f.toString().replaceAll('\r\n','\n')).join(';'));
 edit('this.o=owner;this.until=0;', 'this.o=owner;this.auto=typeof rhineOption==="function"&&rhineOption("adaptive","off")==="on";this.budget=new MotionBudget();this.scale=75;this.until=0;');
 edit(' resize(w,h){\n  if(this.failed)',` adaptive(enabled){
  this.auto=enabled;this.budget=new MotionBudget();
  if(this.scale!==75)this.resize(this.width,this.height)
 }
 sample(now){
  if(!this.auto)return;
  if(this.active&&this.lastSample)this.budget.add(now-this.lastSample);
  this.lastSample=this.active?now:0;
  if(this.scale!==this.budget.scale&&(!this.active||this.budget.count===0))this.resize(this.width,this.height)
 }
 resize(w,h){
  this.width=w;this.height=h;this.scale=this.budget.scale;
  if(this.failed)`);
 edit('Math.round(w*.75)','Math.round(w*this.scale/100)');
 edit('Math.round(h*.75)','Math.round(h*this.scale/100)');
 edit('"DYN75":"HQ100"','"DYN"+this.scale:"HQ100"');
 edit('this.frames+"/"+this.switches','this.frames+"/"+this.switches+" C"+(this.o.covers?.warmHits||0)+"/"+(this.o.covers?.previewHits||0)');
 edit('Ta.begin(n),refreshRhineGlass?.()', 'Ta.begin(n),Je.rhineMotion?.sample(n),refreshRhineGlass?.()');
 edit('if(this.active!==use){','if(!intro&&o.covers&&!use&&this.warm===undefined)warmNeighbors(o.covers,o.renderer);if(this.active!==use){');
 edit('async select(e,t){this.selectedRecord=e;', 'async select(e,t){if(this.selectedRecord!==e){this.warmAt=null;if(this.printRevision!=null)this.printRevision++}this.selectedRecord=e;');
 edit('const r=this.generation,a=cs(e?.album),o=this.cachedImage(a);','if(takeNeighbor(this,e,i))return;if(this.printRevision!=null&&e?.album)return stagedPrint(this,e,i);const r=this.generation,a=cs(e?.album),o=this.cachedImage(a);');
 edit('this.selectedRecord=void 0,this.selectedKey=void 0', 'clearNeighbors(this),this.selectedRecord=void 0,this.selectedKey=void 0');
 edit('this.generation++,this.unpackState?.release()', 'this.generation++,clearNeighbors(this),this.unpackState?.release()');

 edit("const rev=epoch;","const rev=epoch,heardAt=actual.serial;");
 edit("if(rev!==epoch&&auto)return;","if(heardAt===actual.serial)actual.hear(state);if(rev!==epoch&&auto)return;");

 edit("await call('player.play',{id:pick.target.id","actual.hear(state);await call('player.play',{id:pick.target.id");
 edit('l.drawImage(this.selectedCanvas,0,0):Fi(s,t,','l.drawImage(this.selectedCanvas,0,0,s.width,s.height):Fi(s,t,');
 edit('this.lift.value>1e-4){const u=Te?this.copyPool.pop()', 'this.lift.value>1e-4){const u=Te?this.copyPool.pop()');
 edit('this.covers?.flushUploads(this.renderer,3)', 'this.covers?.flushUploads(this.renderer,this.rhineMotion?.active?2:l>.95?8:4)');

 // Keep atlas writes and reads in the same CPU-backed canvas. Reading a GPU
 // canvas to fill a WebGL texture can block until queued scene work finishes.
 edit('this.tileCanvas.width=this.tileWidth,this.tileCanvas.height=this.tileHeight,','this.tileCanvas.width=this.tileWidth,this.tileCanvas.height=this.tileHeight,this.atlasCanvas.getContext("2d",{willReadFrequently:true}),this.tileCanvas.getContext("2d",{willReadFrequently:true}),this.uploadCanvas.getContext("2d",{willReadFrequently:true}),');
 edit('this.dirtySlots.add(r)};c(),o||this.loadImage(cs(t?.album)).then(h=>{h&&c(h)})','this.dirtySlots.add(r)};if(o||!cs(t?.album)||!this.gpuInitialized)c();else this.dirtySlots.delete(r);if(!o)this.loadImage(cs(t?.album)).then(h=>{if(h)c(h);else if(!this.disposed&&this.generation===l&&this.tileKeys[r]===i&&!this.tileReady[r]){Fi(this.tileCanvas,t);c()}})');
 edit('if(!i&&s<0)return!1;const r=e.getContext("2d");','if(!i&&(s<0||!this.tileReady[s]&&!this.dirtySlots.has(s)))return!1;const r=e.getContext("2d");');
 return Buffer.from(s)
}

function rhineTrial(){
 let run,button,summary='',replay;
 function stop(){
  if(!run)return;
  if(run.fixture){
   const {host,initial,scroll,article}=run.fixture;
   host.replaceChildren(...initial);article.scrollTop=scroll
  }
  replay=null;run=null;button.textContent='连切测试';button.setAttribute('aria-pressed','false')
 }
 function start(){
  if(run){stop();return}
  const tracks=gt.phase==='detail';
  let rows=tracks?[...document.querySelectorAll('#album-tab-content .track-row:not(:disabled)')]:[];
  if(document.querySelector('#rl-controller .pad-veil:not([hidden])')||!R0||Yt||Qt||v0||!Je?.musicArchiveReady||(!tracks&&(gt.phase!=='archive'||ni(c0(jt).lane).length<2))||tracks&&!rows.length){Lt('请在多专辑架或多曲歌单测试');return}
  let fixture;
  if(tracks&&rows.length<20){
   const host=rows[0].parentElement,article=document.querySelector('#album-detail-content');
   fixture={host,article,initial:[...host.childNodes],scroll:article.scrollTop};
   const frag=document.createDocumentFragment();
   rows=Array.from({length:60},(_,i)=>{
    if(i%20===0){const h=document.createElement('div');h.className='disc-heading';h.textContent='R17 TEST   /   DISC 0'+(1+i/20);frag.append(h)}
    const row=rows[i%rows.length].cloneNode(true);
    row.classList.remove('playing','rl-chosen');row.removeAttribute('aria-current');
    row.dataset.track='test-'+i;row.querySelector('.track-name strong').textContent='测试曲目  /  '+String(i+1).padStart(2,'0');
    row.querySelector('.track-number').textContent=String(1+i%20).padStart(2,'0');frag.append(row);return row
   });
   host.replaceChildren(frag)
  }
  const lane=ni(c0(jt).lane);
  run={fixture,tracks,rows,initial:jt,dir:lane.indexOf(jt)<lane.length/2?1:-1,last:0,count:0,gaps:[],prev:jt,start:0};
  replay={id:'R17 test',index:0,connected:true,mapping:'standard',axes:[0,0,0,0],buttons:Array.from({length:16},()=>({value:0,pressed:false}))};
  button.textContent='停止测试';button.setAttribute('aria-pressed','true');button.blur()
 }
 function tick(n){
  if(!button){
   button=document.getElementById('rhine-bench');if(!button)return;
   button.onclick=start;button.title='R17 · 手柄快速浏览测试 F8 · 不改变播放';
   document.addEventListener('visibilitychange',stop);
   window.addEventListener('keydown',e=>{
    if(e.key==='F8'&&e.repeat)return;
    if(e.key==='F8'&&!e.repeat&&!e.target?.matches?.('input,textarea,[contenteditable=true]')){e.preventDefault();start()}else stop()
   },true);
   window.addEventListener('pointerdown',e=>{if(e.target!==button)stop()},true);
   window.addEventListener('wheel',stop,true);window.addEventListener('blur',stop)
  }
  const t=run;if(!t)return;
  if(Yt||Qt||v0||gt.phase!==(t.tracks?'detail':'archive')||document.hidden||!document.hasFocus()){stop();return}
  if(!t.start)t.start=n;
  const elapsed=n-t.start;
  if(t.last)t.gaps.push(n-t.last);
  t.last=n;
  const cur=t.tracks?document.querySelector('#album-tab-content .rl-chosen'):jt;
  if(cur!==t.prev){if(!t.tracks||t.prev?.classList)t.count++;t.prev=cur}
  if(elapsed<150)return;
  if(elapsed<10150){
   if(t.tracks){
    if(cur===t.rows.at(-1))t.dir=-1;else if(cur===t.rows[0])t.dir=1;
    replay.axes[3]=t.dir
   }else{
    const cycle=Math.floor((elapsed-150)/100);
    const dir=(cycle%10<5?1:-1)*t.dir;
    for(const i of [12,13])replay.buttons[i].pressed=i===(dir>0?13:12)&&(elapsed-150)%100<50
   }
   return
  }
  const g=t.gaps.sort((a,b)=>a-b);
  summary='R17 '+(t.fixture?'RS60 ':t.tracks?'RS ':'PAD ')+t.count+' · '+(1000*g.length/elapsed).toFixed(2)+' FPS · P95 '+g[Math.floor(.95*g.length)].toFixed(1)+' · MAX '+g.at(-1).toFixed(1)+' ms · >25 '+g.filter(v=>v>25).length;
  button.title=summary;
  if(!t.tracks&&jt!==t.initial)qn(t.initial,void 0,false);
  stop();Lt(summary)
 }
 return {tick,get label(){return summary},get replay(){return replay}}
}

function padState(){
 const edges=['accept','back','toggle','lyrics','lane-','lane+','','','help','menu','','center'];
 let id='',armed=false,last=0,lock='',held='',since=0,due=0,right=0,retry=0;
 let trigger=0,seekAt=0,seeking=false;
 let rest=[];
 function axis(p,i){
  const v=p.axes?.[i]||0;
  if(rest[i]===-1){
   if(Math.abs(v)<.25)rest[i]=0;
   return 0
  }
  return Math.abs(v)<.18?0:v
 }
 function reset(){armed=false;last=trigger=right=0;held=lock='';seeking=false}
 return (p,t,send,detail=false)=>{
  if(!p?.connected||!p.buttons?.length){reset();id='';return}
  const identity=p.index+' '+p.id;
  if(id!==identity){
   reset();id=identity;
   rest=Array.from(p.axes||[],v=>p.mapping!=='standard'&&v<=-.98?-1:0)
  }
  let mask=0;
  for(let i=0;i<16;i++)if(p.buttons[i]?.pressed||p.buttons[i]?.value>.65)mask|=1<<i;
  const x=axis(p,0),y=axis(p,1),z=axis(p,3),ax=Math.abs(x),ay=Math.abs(y);
  if(p.mapping!=='standard'&&p.axes?.length>=10&&p.axes[9]!==rest[9]){
   const hat=p.axes[9];if(hat>1)rest[9]=null;const d=Math.round((hat+1)*3.5);
   if(Number.isFinite(hat)&&d>=0&&d<=7&&Math.abs(hat-(d/3.5-1))<.035)
    mask|=[4096,36864,32768,40960,8192,24576,16384,20480][d]
  }
  const lt=p.buttons[6]?.value??(p.buttons[6]?.pressed?1:0),rt=p.buttons[7]?.value??(p.buttons[7]?.pressed?1:0);
  if(!armed){armed=!mask&&Math.max(ax,ay,Math.abs(z),lt,rt)<.44;return}
  if(lt>.35&&rt>.35){reset();return}
  const pressed=mask&~last;last=mask;
  for(let i of [1,8,9,3,0,2,4,5,11])if(pressed&(1<<i)){
   send(edges[i]);return
  }
  if(!trigger&&(lt>=.62||rt>=.62)){
   trigger=lt>=.62?-1:1;seekAt=t+410;seeking=false;send('arm',trigger)
  }
  if(trigger){
   if(t>=seekAt){send('seek',trigger,seeking);seeking=true;seekAt=t+180}
   if((trigger<0?lt:rt)<.26){
    if(!seeking)send('skip',trigger);
    send('release');trigger=0;seeking=false
   }
   return
  }
  if(Math.max(ax,ay)<.32)lock='';
  if(!lock&&Math.max(ax,ay)>.6){
   if(ay>=ax)lock='y';
   else if(ax>=ay*1.73)lock='x'
  }
  let move='';
  if(mask&4096)move='up';else if(mask&8192)move='down';
  else if(mask&16384)move='left';else if(mask&32768)move='right';
  else if(lock==='y'&&ay>.40)move=y<0?'up':'down';
  else if(lock==='x'&&ax>.40)move=x<0?'left':'right';
  if(move!==held){
   held=move;since=t;due=t+310;
   if(move)send(move)
  }else if((move==='up'||move==='down')&&t>=due){
   send(move,0,true);due=t+Math.max(92,202-Math.max(0,t-since-400)*.14)
  }

  const mag=Math.abs(z),d=!move&&mag>(detail?.25:right?.36:.58)?Math.sign(z):0;
  if(d&&(d!==right||t>=retry)){
   send('scroll',d,d===right);
   const speed=Math.min(1,(mag-.25)/.75);
   retry=t+(detail?1000/(3+14*speed*speed):d===right?115:250)
  }
  right=d
 }
}
function padView(){
 const root=document.createElement('div');
 root.id='rl-controller';
 root.innerHTML='<div class="pad-tips"></div><div class="pad-veil" hidden><section role="dialog" aria-modal="true" aria-label="手柄操作"><header><span>RHINE LAB　 /　 CONTROLLER</span><button aria-label="关闭">×</button></header><h2></h2><div class="pad-content"></div><footer></footer></section></div>';
 const style=document.createElement('style');
 style.textContent=`
 #rl-controller{position:fixed;inset:0;z-index:2147483640;pointer-events:none;color:#f1fcfb;font:14px/1.5 "Microsoft YaHei",system-ui,sans-serif;--line:#d0f9f426}
 #rl-controller[hidden],#rl-controller [hidden]{display:none!important}
 #rl-controller .pad-tips,#rl-controller section{background:linear-gradient(125deg,#183232eb,#102128e6);border:1px solid #d8fffc3d;box-shadow:0 12px 45px #08171632,inset 0 1px #ffffff1a;backdrop-filter:blur(24px) saturate(130%);border-radius:17px}
 #rl-controller .pad-tips{position:absolute;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:flex;flex-wrap:wrap;justify-content:center;gap:8px 19px;width:max-content;max-width:93vw;padding:8px 15px;font-size:12px}
 #rl-controller .pad-veil{pointer-events:auto;display:grid;place-items:center;position:absolute;inset:0;background:#0515134d}
 #rl-controller section{box-sizing:border-box;width:min(680px,92vw);max-height:88vh;overflow:auto;padding:20px 26px}
 #rl-controller header,#rl-controller footer,#rl-controller .pad-row,#rl-controller .pad-tips>span{display:flex;align-items:center;gap:6px}
 #rl-controller header{justify-content:space-between;font:11px Consolas,monospace;letter-spacing:.16em;color:#a3d6cd}
 #rl-controller h2{font-weight:600;line-height:1.4;font-size:24px;margin:0 0 14px}
 #rl-controller kbd{display:inline-flex;justify-content:center;align-items:center;min-width:23px;height:23px;padding:0 5px;box-sizing:border-box;border-radius:7px;border:1px solid #dff9fa61;border-bottom-width:2px;background:#c8eae912;color:#e4fffc;font:600 12px system-ui}
 #rl-controller kbd[data-k=A]{color:#a9ebbe}#rl-controller kbd[data-k=B]{color:#ffb0ab}#rl-controller kbd[data-k=X]{color:#96d6ff}#rl-controller kbd[data-k=Y]{color:#ffe5a0}
 #rl-controller .pad-content.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));column-gap:22px}
 #rl-controller .pad-row{border-top:1px solid var(--line);padding:11px 0;font-size:13px}
 #rl-controller .pad-row span{margin-left:4px}
 #rl-controller footer{border-top:1px solid var(--line);padding-top:14px;color:#bde0da;font-size:12px;flex-wrap:wrap}
 #rl-controller button{cursor:pointer;color:inherit;background:none;border:0;font:inherit;padding:6px 10px;border-radius:8px}
 #rl-controller header button{font-size:22px}
 #rl-controller .pad-content button{width:100%;text-align:left;padding:12px 16px;margin-bottom:6px}
 #rl-controller .pad-content button[aria-current=true],#rl-controller button:hover{color:#d4fff5;background:#88efda26;box-shadow:inset 0 0 0 1px #9cefd75e}
 
 #rl-controller .pad-tips{transition:opacity .24s;backdrop-filter:none;background:linear-gradient(115deg,#192e32eb,#18292de0)}
 #rl-controller .pad-tips[data-idle]{opacity:0}
 #rl-controller .pad-tips output{font:11px Consolas,monospace;align-self:center;color:#b6eae1;letter-spacing:.05em}
 #rl-controller .pad-tips output:empty{display:none}
 #album-detail-content .track-row.rl-chosen{border-radius:7px;background:linear-gradient(105deg,#83d4c525,#cce7e610)!important;box-shadow:inset 2px 0 #72c6b6,inset 0 0 0 1px #a6d6ca44}
 #album-detail-content .track-row.playing .track-name strong{color:var(--accent,#38ac98)}
 #album-detail-content .music-tabs .rl-chosen{outline:1px solid #68c4b3;outline-offset:2px;border-radius:5px}
 @media(prefers-reduced-motion:reduce){#rl-controller .pad-tips{transition:none}}
 .lyric-row.rl-chosen,#music-panel-root .rl-chosen{outline:2px solid #5acdb5!important;outline-offset:-3px;background:#74dcc32b!important;border-radius:8px}
 @media(max-height:510px){#rl-controller .pad-row{padding:4px 0}#rl-controller section{padding:10px 18px}#rl-controller h2{margin:0;font-size:19px}}
 `;
 document.head.append(style);document.body.append(root);
 root.hidden=true;const el=s=>root.querySelector(s),tips=el('.pad-tips'),veil=el('.pad-veil'),content=el('.pad-content');
 const keys=k=>k.split(' ').map(v=>'<kbd data-k="'+v+'">'+v+'</kbd>').join('');
 const hint=([k,name])=>'<span>'+keys(k)+'<span>'+name+'</span></span>';
 const rows=[
 ['LS ↑↓','翻专辑 / 选曲目 / 选歌词'],['← →','切换页面 · 顶部切换栏目'],
 ['LB RB','切分类 · 详情页切专辑'],['LT RT','轻按切歌 · 按住快退 / 快进'],
 ['A','打开专辑 / 播放曲目 / 跳到歌词'],['B','返回上一级 / 关闭浮层'],
 ['X','播放高亮专辑 / 播放或暂停'],['Y','定位当前歌曲和歌词'],
 ['RS ↑↓','快翻 / 变速选曲 / 滚动歌词'],['RS','定位播放曲目或歌词'],
 ['Menu','设置、排序、搜索'],['View','显示 / 收起按键说明']];
 const context={
  shelf:[['↑↓','翻专辑'],['LB RB','分类'],['A','打开'],['X','播放 / 暂停']],
  
  tracks:[['A','播放'],['X','播放 / 暂停'],['RS','定位'],['B','返回']],
  tabs:[['← →','切换栏目'],['↓','进入歌单'],['LB RB','换专辑'],['B','返回']],
  about:[['↑↓','阅读'],['←','歌单'],['LB RB','换专辑'],['B','返回']],
  lyrics:[['RS','居中'],['A','跳到选行'],['X','播放 / 暂停'],['B','返回']],
  panel:[['↑↓','选择'],['← →','调整'],['A','确认'],['B','关闭']]
 };
 let last='',mode='',index=0,options=[];
 function close(){mode='';veil.hidden=true;last='';tips.hidden=true}
 function paint(){
  content.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',String(i===index)))
 }
 function open(kind,items=[]){
  mode=kind;options=items;index=0;tips.hidden=true;veil.hidden=false;
  el('h2').textContent=kind==='help'?'手柄操作':kind==='sort'?'排列方式':'快捷菜单';
  content.className='pad-content'+(kind==='help'?' grid':'');
  if(kind==='help')content.innerHTML=rows.map(([k,n])=>'<div class="pad-row">'+keys(k)+'<span>'+n+'</span></div>').join('');
  else{
   content.replaceChildren();
   for(const [label,fn] of items){const b=document.createElement('button');b.textContent=label;b.onclick=fn;content.append(b)}
   paint()
  }
  el('footer').innerHTML=kind==='help'?keys('B View')+' 关闭　·　左摇杆与十字键通用，长按纵向加速':keys('↑↓')+' 选择　'+keys('A')+' 确认　'+keys('B')+' 返回';
  el('section').scrollTop=0
 }
 el('header button').onclick=close;veil.onclick=e=>{if(e.target===veil)close()};
 window.addEventListener('keydown',e=>{if(mode&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();close()}},{capture:true,signal:rhineLife.signal});
 return {open,close,get mode(){return mode},hide(){root.hidden=true;close()},update(key,info,idle){
  if(root.hidden)root.hidden=false;
  if(mode)return;
  if(idle!==tips.hasAttribute('data-idle')){if(idle)tips.setAttribute('data-idle','');else tips.removeAttribute('data-idle')}
  if(key===last){const out=tips.lastElementChild;if(key&&out&&out.textContent!==info)out.textContent=info;return}
  last=key;
  tips.hidden=!key;if(key)tips.innerHTML=context[key].map(hint).join('')+'<output>'+info+'</output>'
 },move(d){
  if(mode==='help'){el('section').scrollTop+=d*60;return}
  if(!options.length)return;index=(index+d+options.length)%options.length;paint();content.children[index]?.scrollIntoView({block:'nearest'})
 },confirm(){options[index]?.[1]()}}
}

function mountPad(transport){
 const controllers=new Map();
 rhineCleanup(()=>{window.rhinePadTick=null;reset()});
 function poll(p,t,send,detail){
  if(!p){controllers.clear();return}
  // Each device tracks its own baseline and edges. An idle virtual pad never claims focus.
  let owner=seek==null?null:pad?.index;
  for(const [index,c] of controllers){
   c.poll(c.device,t,(...args)=>{
    // Keep every device's edge history current, including mirrored inputs.
    if(owner!=null&&owner!==index)return;
    owner=index;
    if(pad!==c.device&&pad?.index!==index){
     if(seek!=null)return;
     pad=c.device;lyric=-1;mark(null);releaseList();context=''
    }
    send(...args)
   },detail)
  }
 }
 let panel,pad,check=0,active=false,chosen=null,context='',seek=null,lyric=-1,deadline=0,lastTrack,seenAlbum,albumBusy=false;
 const page=()=>Yt?'panel':Qt?'lyrics':gt.openingOrDetail?'tracks':'shelf';
 function mark(node,scroll=true){
  if(chosen!==node){chosen?.classList.remove('rl-chosen');chosen=node;chosen?.classList.add('rl-chosen')}
  if(scroll)chosen?.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 function reset(){releaseList();poll(null);seek=null;mark(null);lyric=-1;context='';panel?.hide();check=0}
 function pulse(){
  if(ee.reduced)return;
  const motor=pad?.vibrationActuator,alt=pad?.hapticActuators?.[0]||motor;
  const fallback=()=>{try{alt?.pulse?.(.28,38)?.catch?.(()=>{})}catch{}};
  if(!motor?.playEffect)return fallback();
  try{motor.playEffect('dual-rumble',{duration:38,startDelay:0,strongMagnitude:.16,weakMagnitude:.32})?.catch?.(fallback)}catch{fallback()}
 }
 function follow(){lyric=-1;mark(null);M0.resumeFollow()}
 function moveLyric(d){
  if(!M0.lines?.length||!M0.heights?.offsets?.length||!M0.viewport)return;
  M0.manual();M0.scrollMotion=undefined;
  const i=lyric>=0?lyric:Math.max(0,M0.anchor||0);
  lyric=Math.min(M0.lines.length-1,Math.max(0,i+d));deadline=performance.now()+5000;
  const offsets=M0.heights?.offsets;if(!offsets||!Number.isInteger(lyric)||lyric<0||lyric>=offsets.length)return;
  const top=offsets[lyric];
  if(Number.isFinite(top)){M0.viewport.scrollTop=top;M0.scroll=M0.viewport.scrollTop;M0.renderWindow()}
  mark(M0.rows?.get(lyric)?.node,false)
 }
 function menu(){
  const open=n=>{panel.close();cl(n)};
  panel.open('menu',[['音乐库设置',()=>open('library')],['画面与声音',()=>{open('settings');Ql('display',true)}],['排列方式',sort],['搜索专辑与歌曲',()=>open('search')]])
 }
 function sort(){
  panel.open('sort',['genre','artist','album'].map(k=>[(ee.sortMode===k?'✓  ':'')+R5[k].name+(ee.sortMode===k?'':'　·　应用后刷新'),()=>{
   panel.close();if(ee.sortMode!==k){ee.sortMode=k;n0();location.reload()}
  }]))
 }
 function system(k){
  if(k==='back'||k==='menu'){Vi();return}
  const nodes=[...document.querySelectorAll('#music-panel-root button:not(:disabled),#music-panel-root select:not(:disabled),#music-panel-root input:not(:disabled),#music-panel-root summary')].filter(el=>!el.closest('[hidden],[inert]')&&el.getClientRects().length);
  if(!nodes.length)return;
  const focused=nodes.includes(chosen)?chosen:document.activeElement;
  const d=k==='up'||k==='left'?-1:1;
  if(k==='up'||k==='down'){
   const i=nodes.indexOf(focused),el=nodes[(i+d+nodes.length)%nodes.length];if(el){mark(el);el.focus({preventScroll:true})}
  }else if(k==='accept'&&nodes.includes(focused))focused.click();
  else if(k==='left'||k==='right'){
   if(focused?.tagName==='SELECT'){
    const opts=[...focused.options].filter(o=>!o.disabled);
    if(!opts.length)return;const cur=opts.indexOf(focused.selectedOptions?.[0]);const target=opts[cur<0?0:Math.max(0,Math.min(opts.length-1,cur+d))];
    if(target&&target!==focused.selectedOptions?.[0]){focused.value=target.value;focused.dispatchEvent(new Event('change',{bubbles:true}))}
   }else if(focused?.type==='range'){
    if(d>0)focused.stepUp();else focused.stepDown();
    for(const event of ['input','change'])focused.dispatchEvent(new Event(event,{bubbles:true}))
   }else if(Yt==='settings')Ql(d<0?'library':'display',true)
  }
 }
 // The model keeps primitive keys only. DOM handles live for one rendered tab.
 const places=new Map();
 let list=null,position=null,box=null,goal=null,previousTime=0;
 function releaseList(){
  list?.watch?.disconnect();list=null;position=null;box=null;goal=null
 }
 function details(id){
  const key=id??rt[jt]?.album?.id??jt;
  if(!position){if(key==='R17-test-list')places.delete(key);
   position=places.get(key)||{tab:'tracks',zone:'rows',track:null,tracks:0,about:0};
   places.delete(key);places.set(key,position);
   if(places.size>160)places.delete(places.keys().next().value);
   box=document.querySelector('#album-detail-content');
   if(position.tab!==H0)Zl(position.tab)
  }
  if(list&&list.tab===H0&&list.root?.isConnected&&!list.dirty&&(!list.watch||!list.watch.takeRecords().length)&&list.rows[0]?.isConnected&&list.rows.at(-1)?.isConnected)return;
  list?.watch?.disconnect();
  if(position.tab!==H0){position.tab=H0;position.zone='tabs';goal=null}
  const root=document.querySelector('#album-tab-content');
  if(!root){list=null;return}
  const rows=[...root.querySelectorAll('.track-row:not(:disabled)')];
  let disc=0;
  const discs=rows.map(row=>{if(row.previousElementSibling?.classList.contains('disc-heading'))disc++;return disc});
  let index=rows.findIndex(b=>b.dataset.track===position.track);
  if(index<0)index=Math.max(0,rows.findIndex(b=>b.dataset.track===i0?.currentTrack?.id));
  list={root,tab:H0,rows,discs,index};
  if(typeof MutationObserver!=='undefined'){
   const current=list;
   current.watch=new MutationObserver(()=>{current.dirty=true});
   current.watch.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:['disabled','data-track']})
  }
  if(box)box.scrollTop=position[H0]??0;
  if(position.zone==='tabs'||H0==='about'||!rows.length){
   position.zone='tabs';mark(document.querySelector('#tab-'+H0),false)
  }else selectRow(index,position.track==null?'center':'restore')
 }
 function selectRow(index,mode){
  const {rows,discs}=list;
  const i=Math.max(0,Math.min(rows.length-1,index)),row=rows[i];
  if(!row)return;
  if(!mode&&i===list.index&&chosen===row)return;
  if(!mode&&discs[i]!==discs[list.index])pulse();
  list.index=i;position.zone='rows';position.track=row.dataset.track;
  mark(row,false);
  if(!box||!box.clientHeight)return;
  const h=box.clientHeight,b=box.getBoundingClientRect(),r=row.getBoundingClientRect();
  const top=r.top-b.top+box.scrollTop,margin=Math.max(0,Math.min(r.height*1.4,(h-r.height)*.32));
  let dest=goal??box.scrollTop;
  if(!i&&top+r.height<=h)dest=0;
  else if(mode==='center')dest=top-(h-r.height)/2;
  else dest=Math.max(top+r.height+margin-h,Math.min(dest,top-margin));
  goal=Math.max(0,Math.min(box.scrollHeight-h,dest));
  if(mode||ee.reduced||r.top<b.top||r.bottom>b.bottom){box.scrollTop=goal;goal=null}
 }
 function glide(time){
  const dt=Math.max(1,Math.min(48,time-previousTime));previousTime=time;
  if(!box||!position)return;
  if(goal!==null){
   const delta=goal-box.scrollTop;
   if(Math.abs(delta)<2||ee.reduced){box.scrollTop=goal;goal=null}
   else box.scrollTop+=delta*(1-Math.exp(-dt/33))
  }
  position[H0]=box.scrollTop
 }
 function switchTab(tab){
  if(box)position[H0]=box.scrollTop;
  position.zone='tabs';position.tab=tab;goal=null;
  Zl(tab);list=null;details(seenAlbum);
  if(box)box.scrollTop=0
 }
 function tracks(k,d,repeat){
  if(gt.phase!=='detail'||!position||!list)return;
  const {index,rows}=list;
  if(k==='center'){
   if(H0!=='tracks')switchTab('tracks');
   selectRow(Math.max(0,list.rows.findIndex(b=>b.dataset.track===i0?.currentTrack?.id)),'center');return
  }
  if(position.zone==='tabs'){
   if(k==='left'||k==='right')return switchTab(k==='left'?'tracks':'about');
   if(k==='up'||k==='scroll'&&d<0){
    if(H0==='tracks'&&k==='scroll')return;
    if(box)box.scrollTop=Math.max(0,box.scrollTop-90);return
   }
   if(H0==='tracks'){
    if(rows.length&&(k==='down'||k==='accept'||k==='scroll')&&!repeat)selectRow(index,'center');
    return
   }
  }
  if(H0==='about'){
   if(box&&(k==='scroll'||k==='down'))box.scrollTop+=k==='down'?75:d*65;
   return
  }
  if(!rows.length)return;
  if(k==='accept'||k==='play'){rows[index].click();return}
  if(k==='up'&&index===0&&!repeat){
   position.zone='tabs';goal=null;mark(document.querySelector('#tab-tracks'),false);
   if(box)box.scrollTop=0;return
  }
  if(k==='up'||k==='down'||k==='scroll')selectRow(index+(k==='scroll'?d:k==='up'?-1:1))
 }

 function turn(d){
  const before=Hn(),count=ni(c0(before).lane).length;
  if(count<2)return;
  Pr(Math.sign(d)*Math.min(Math.abs(d),count-1));if(Hn()!==before)pulse()
 }
 function toggle(){
  if(Qt||gt.openingOrDetail){if(i0?.currentTrack)Gt.toggle();else if(!Qt&&H0==='tracks'&&list?.rows.length)tracks('play');else Lt('请先选择歌曲');return}
  const a=rt[Hn()]?.album||kt(),ids=a?.tracks?.map(t=>t.id).filter(Boolean)||[];
  if(i0?.currentTrack&&(a?.id===i0.currentTrack.albumId||ids.includes(i0.currentTrack.id)))return Gt.toggle();
  if(!ids.length||a.offline)return Lt('这张专辑当前不可播放');
  if(albumBusy)return;
  albumBusy=true;
  Promise.resolve().then(()=>rr('player.play',{id:ids[0],ids})).catch(()=>Lt('无法播放该专辑')).finally(()=>albumBusy=false)
 }
 let touched=0;
 function send(k,d,repeat){
  touched=performance.now();
  if(!R0||$t?.active)return;
  if(k==='help'){seek=null;if(panel.mode==='help')panel.close();else panel.open('help');return}
  if(panel.mode){
   if(k==='back'||k==='menu'){if(panel.mode==='sort'&&k==='back')menu();else panel.close()}
   else if(k==='up'||k==='down'||k==='scroll')panel.move(d||(k==='up'?-1:1));
   else if(k==='accept')panel.confirm();
   return
  }
  if(Yt)return system(k);
  if(document.activeElement?.matches('input,textarea,select,[contenteditable=true]'))return;
  if(k==='menu'){seek=null;menu();return}
  if(k==='arm'){seek={id:i0?.currentTrack?.id,from:i0?.currentTime||0,view:page()};return}
  if(k==='release'){seek=null;return}
  if(k==='seek'||k==='skip'){
   if(!seek||seek.view!==page()||seek.id!==i0?.currentTrack?.id)return;
   if(k==='skip')return transport.move(d);
   const total=Number(i0?.duration||i0?.currentTrack?.duration);
   if(!seek.id||!(total>0&&Number.isFinite(total))){if(!repeat)Lt('当前歌曲无法快进或快退');return}
   seek.from=Math.max(0,Math.min(Math.max(0,total-.25),seek.from+d*(repeat?2:5)));
   if(Qt){M0.seek(seek.from);follow()}else Gt.seek(seek.from);
   if(!repeat)Lt((d<0?'快退':'快进')+' · '+Ph(seek.from));return
  }
  if(k==='back'){if(Qt)k5();else if(v0)L0(false);else if(gt.openingOrDetail)lr('archive');return}
  if(k==='lyrics'){if(Qt)follow();else if(i0?.currentTrack)Oh();else Lt('请先播放歌曲');return}
  if(k==='toggle')return toggle();
  if(k==='lane-'||k==='lane+'){
   const dir=k==='lane-'?-1:1;
   if(Qt){
    const pos=Ts();if(pos<0||At.length<2)return;
    const dest=W5(_i(c0(pos).lane+dir,At.length));if(rt[dest.index])V1(rt[dest.index].id)
   }else if(gt.openingOrDetail){if(gt.phase==='detail')turn(dir)}else qa(dir);
   return
  }
  if(k==='center'){
   if(Qt)return follow();if(gt.openingOrDetail)return tracks(k);
   const i=Ts();if(i>=0){if(v0)L0(false);qn(i,void 0,gt.openingOrDetail);mark(null)}else if(!gt.openingOrDetail&&rt.length)qn(Hn(),void 0,false);return
  }
  if(!Qt&&gt.openingOrDetail&&position?.zone==='tabs'&&(k==='left'||k==='right'))return tracks(k);
  if(k==='left'){
   if(Qt){const pos=Ts();if(pos>=0)V1(rt[pos].id,i0.currentTrack.id);else k5()}
   else if(gt.openingOrDetail)lr('archive');else if(v0)L0(false);
   return
  }
  if(k==='right'){
   if(Qt)return;
   if(gt.openingOrDetail){if(i0?.currentTrack)Oh();else Lt('请先播放歌曲')}
   else lr('detail');return
  }
  if(Qt){
   if(k==='up'||k==='down'||k==='scroll')moveLyric(d||(k==='up'?-1:1));
   if(k==='accept'){
    const line=M0.lines?.[lyric<0?M0.anchor:lyric];
    if(line?.time!=null){M0.seek(line.time);follow()}else Lt('此行没有时间标记')
   }
   return
  }
  if(gt.openingOrDetail){
   tracks(k,d,repeat);return
  }
  if(k==='accept')lr('detail');
  else if(k==='scroll')turn(d*4);
  else if(k==='up'||k==='down')turn(k==='up'?-1:1)
 }
 window.addEventListener('gamepadconnected',()=>{check=0},{signal:rhineLife.signal});
 window.addEventListener('gamepaddisconnected',reset,{signal:rhineLife.signal});
 window.addEventListener('blur',reset,{signal:rhineLife.signal});
 document.addEventListener('visibilitychange',reset,{signal:rhineLife.signal});
 return time=>{
  const replay=trial15.replay;if(pad?.id==='R17 test'&&!replay){reset();active=false;pad=null}
  if(!replay&&time<check)return;
  if(document.hidden||!document.hasFocus()){if(active)reset();active=false;check=time+200;return}
  let pads;
  try{pads=replay?[replay]:navigator.getGamepads()}catch{reset();active=false;pad=null;check=time+1000;window.rhinePadInfo='手柄接口不可用';return}
  for(const [index,c] of controllers)if(!pads[index]?.connected||pads[index].id!==c.device.id){controllers.delete(index);if(pad?.index===index){seek=null;pad=null;releaseList();mark(null)}}
  for(const device of pads){
   if(!device?.connected||!device.buttons?.length)continue;
   if(!controllers.has(device.index))controllers.set(device.index,{poll:padState()});
   controllers.get(device.index).device=device
  }
  const pressedPad=Array.from(controllers.values()).find(c=>c.device.buttons.some(b=>b?.pressed||b?.value>.65))?.device;
  if(pressedPad&&pressedPad.index!==pad?.index&&seek==null){pad=pressedPad;lyric=-1;mark(null);releaseList();context=''}
  pad=controllers.get(pad?.index)?.device||controllers.values().next().value?.device;
  if(!pad?.connected){if(active)reset();active=false;window.rhinePadInfo='等待手柄';check=time+750;return}
  if(pad.id==='R17 test'&&active&&window.rhinePadInfo!=='R17 输入回放')reset();if(!active){touched=performance.now();if(!replay)Lt('手柄已连接 · View 查看按键')}
  active=true;window.rhinePadInfo=replay?'R17 输入回放':'手柄已连接'+(pad.vibrationActuator||pad.hapticActuators?.length?'':' · 无震动接口');panel??=padView();
  const view=page(),album=replay&&view==='tracks'?'R17-test-list':rt[jt]?.id;
  if(lastTrack!==i0?.currentTrack?.id){
   lastTrack=i0?.currentTrack?.id;seek=null;lyric=-1;if(view==='lyrics')mark(null)
  }
  if(context!==view||view==='tracks'&&album!==seenAlbum){
   touched=performance.now();seek=null;lyric=-1;mark(null);releaseList();context=view;seenAlbum=album
  }
  if(view==='tracks'&&gt.phase==='detail')details(album);
  if(view==='lyrics'&&lyric>=0&&performance.now()>deadline)follow();
  if(view==='lyrics'&&lyric>=0&&M0.rows?.get(lyric)?.node!==chosen)mark(M0.rows?.get(lyric)?.node,false);
  poll(pad,time,send,view==='tracks'&&!panel.mode);
  if(view==='tracks')glide(time);
  const tab=view==='tracks'&&position?.zone==='tabs';
  const key=tab?(H0==='about'?'about':'tabs'):view;
  let info='';
  if(view==='tracks'&&!tab&&list?.rows.length){
   const disc=list.discs[list.index];
   info=(disc?'DISC '+String(disc).padStart(2,'0')+' · ':'')+(list.index+1)+' / '+list.rows.length
  }
  panel.update(R0&&!$t?.active?key:'',info,time-touched>3400)
 }
}

function cachePrint(c,old){
 const rec=old.rhinePreview;
 if(c.disposed||!rec||rec.gen!==c.generation||old.image.width>512){old.dispose();return}
 const pool=c.printPool??=new Map();
 pool.get(rec.record)?.texture.dispose();pool.delete(rec.record);
 pool.set(rec.record,{canvas:old.image,texture:old});
 if(pool.size>14){
  const first=pool.keys().next().value;
  pool.get(first).texture.dispose();pool.delete(first)
 }
}
function reusePrint(c,record,seed,edge){
 const pool=c.printPool;
 let item=pool?.get(record);
 if(item){
  pool.delete(record);c.reuses=(c.reuses||0)+1;
  if(item.texture.anisotropy!==c.selectedTexture.anisotropy){item.texture.anisotropy=c.selectedTexture.anisotropy;item.texture.needsUpdate=true}
 }else{
  item=preparePrint(c,record,seed,edge);
  if(seed||c.tileReady[c.keyTiles.get(c.recordKey(record))])item.texture.rhinePreview={record,gen:c.generation};
 }
 swapPrint(c,item)
}
function fastSwitch(s,edit){
 edit('function swapPrint(c,item){',cachePrint.toString().replaceAll('\r\n','\n')+';'+reusePrint.toString().replaceAll('\r\n','\n')+';function swapPrint(c,item){');
 edit('old.dispose()\n}', 'cachePrint(c,old)\n}');
 edit('swapPrint(c,preparePrint(c,record,seed,edge));','reusePrint(c,record,seed,edge);');
 edit('c.prefetched?.clear()','c.prefetched?.clear();for(const p of c.printPool?.values()||[])p.texture.dispose();c.printPool?.clear()');
 edit('+(this.o.covers?.previewHits||0)','+(this.o.covers?.previewHits||0)+" R"+(this.o.covers?.reuses||0)');
 edit('await new Promise(resolve=>setTimeout(resolve,420));','await new Promise(resolve=>setTimeout(resolve,540));');
}

function avoidBounce(order,current,recent){
 if(!order||!recent||current===recent||order.length<3)return order;
 const i=order.indexOf(current);
 if(i<0||order[(i+1)%order.length]!==recent||!order.some(x=>x!==recent&&x!==current))return order;
 const result=order.filter(x=>x!==recent);
 result.splice(result.indexOf(current),0,...order.filter(x=>x===recent));
 return result
}
function sequencePatch(edit){

 edit('if(!later&&!ui.stop)later=pair(sequence(all,next.id),next.id,1);','if(!later&&!ui.stop)later=pair(avoidBounce(sequence(all,next.id),next.id,st.transport==="playing"?id:actual.previous(next.id)),next.id,1);');
 edit('}else later=pair(next.order,next.id,1);',`
     }else{
       let order=next.order;
       if(order.indexOf(next.id)===order.length-1){
         if(!ui.stop)later=pair(avoidBounce(sequence(all,next.id),next.id,st.transport==="playing"?id:actual.previous(next.id)),next.id,1)
       }else later=pair(avoidBounce(order,next.id,id),next.id,1);
     }`);
 edit('function locate(ids,st){',avoidBounce.toString().replaceAll('\r\n','\n')+';function locate(ids,st){');
 edit('const prev=!last?null:base.includes(last)?{id:last,order:base}:all.includes(last)?{id:last,order:[last,...base]}:null;',`
   const back=base.includes(last)?base:all.includes(last)?[last,...base]:null;
   const prev=last&&back?{id:last,order:avoidBounce(back,last,id)}:null;`);
 edit('const next=custom?pair(custom,id,1):','let next=custom?pair(custom,id,1):');
 edit('let later=null;\n   if(next){',`if(next&&next.id===last&&(!ui.stop||i+2<ids.length)){
     const fixed=avoidBounce(next.order,id,last);
     if(fixed!==next.order)next=pair(fixed,id,1);
   }
   let later=null;
   if(next){`);
}
function patch(buf){
 let s=fromR14(buf).toString();
 function edit(a,b){if(s.split(a).length!==2)throw Error('missing '+a);s=s.replace(a,()=>b)}
 edit('const rhineClock=pace60();','const trial15={replay:null};const rhineClock=pace60();');
 fastSwitch(s,edit);sequencePatch(edit);
 edit("  }, 1000);\n})();","  }, 1000);\n  rhineCleanup(()=>clearInterval(introTimer));\n})();");
 edit("for(const a of albums)for(const t of a?.tracks||[]){","for(const a of Array.isArray(albums)?albums:[])for(const t of Array.isArray(a?.tracks)?a.tracks:[]){");
 edit("for(const a of fullCache?.albums||[])for(const t of a?.tracks||[])","for(const a of Array.isArray(fullCache?.albums)?fullCache.albums:[])for(const t of Array.isArray(a?.tracks)?a.tracks:[])");
 edit("(result?.queue||[]).filter(t=>t?.id)","(Array.isArray(result?.queue)?result.queue:[]).filter(t=>t?.id)");
 edit("id=result?.rows[n]","id=result?.rows?.[n]");
 edit('function twKeyBindings() {','function twKeyBindings() {'+padState.toString().replaceAll('\r\n','\n')+';'+padView.toString().replaceAll('\r\n','\n')+';'+mountPad.toString().replaceAll('\r\n','\n')+';const readPad=mountPad(transport);let padRetryAt=0;window.rhinePadTick=n=>{if(n<padRetryAt)return;try{readPad(n)}catch(err){padRetryAt=n+1500;console.warn("Gamepad",err)}};');
 edit('Ta.begin(n),Je.rhineMotion','Ta.begin(n),window.rhinePadTick?.(n),Je.rhineMotion');
 edit('+" ms · CPU95 "+stats.cpuP95','+" ms · "+(window.rhinePadInfo||"")+" · CPU95 "+stats.cpuP95');
 edit('if(header)new ResizeObserver(dock).observe(header);','if(header){const observer=new ResizeObserver(dock);observer.observe(header);rhineCleanup(()=>observer.disconnect())}');
 edit('window.addEventListener("resize",dock);','window.addEventListener("resize",dock,{signal:rhineLife.signal});');
 edit("window.addEventListener('resize',place);","window.addEventListener('resize',place,{signal:rhineLife.signal});rhineCleanup(()=>resize.disconnect());");
 edit('document.addEventListener("visibilitychange",schedule);','document.addEventListener("visibilitychange",schedule,{signal:rhineLife.signal});rhineCleanup(()=>clearTimeout(timer));');
 edit('e.style.cursor=u?"pointer":"default",this.onHover?.(u?u.instanceId!==void 0?ir(this.cells[u.instanceId]):la(this.selectedSlot):null)', 'const hover=u?u.instanceId!==void 0?ir(this.cells[u.instanceId]):la(this.selectedSlot):null;if(this.rhineHover!==hover){this.rhineHover=hover;e.style.cursor=u?"pointer":"default";this.onHover?.(hover)}');
 edit('this.onHover?.(null)','this.rhineHover=null,this.onHover?.(null)');
 return Buffer.from(`const rhineLife=new AbortController();
 window.__rhineR17Life?.abort();window.__rhineR17Life=rhineLife;
 const rhineCleanup=fn=>rhineLife.signal.addEventListener('abort',fn,{once:true});
 window.addEventListener('pagehide',e=>{if(!e.persisted)rhineLife.abort()},{signal:rhineLife.signal});
 `+s)
}


module.exports=patch;
if(require.main===module){
 if(process.argv[2]==='test'){
  const fixture=process.argv[3]||path.join(__dirname,'../test.mjs.original-470a7218.bak');
  if(fs.existsSync(fixture)){
   const output=patch(fs.readFileSync(fixture));
   cp.execFileSync(process.execPath,['--input-type=module','--check'],{input:output});
   console.log('Original hash, anchors and ESM OK')
  }else if(process.argv[3])throw Error('Missing original fixture');
  else console.log('Bundle check skipped: supply original file as second argument');
  require('./test.cjs');process.exit(0)
 }
 if(!['install','restore'].includes(process.argv[2]))throw Error('Expected install, restore or test');
 const test=process.argv[3]==='test', undo=process.argv[2]==='restore';
 const file=test?'test.mjs':path.join(process.env.APPDATA,'TwilightEcho/plugins/com.twilightecho.experience.rhine-lab/0.2.9/dist/assets/music-app-2oSjUSsj.js');
 if(!test){
 const list=cp.execFileSync(path.join(process.env.SystemRoot,'System32/tasklist.exe'),['/FI','IMAGENAME eq TwilightEcho.exe','/FO','CSV','/NH'],{encoding:'utf8',windowsHide:true,timeout:10000});
 if(/TwilightEcho\.exe/i.test(list))throw Error('Exit TwilightEcho first, including tray.');
 }
 const bak=file+'.original-470a7218.bak', current=fs.readFileSync(file);
 const source=fs.existsSync(bak)?fs.readFileSync(bak):current, result=patch(source);
 const desired=undo?source:result;
 if(current.equals(desired)){console.log('Already in requested state');process.exit(0)}
 if(!['306270D0DDAA941E29B11CFCEED78A112C6D1CEAEE0D1AD78DA1B42EA26EB34C','A4A2297BE47B00C81AF5D43CEF7E99DE7B5C7E0D2AE882172BCAB40469BE19CF'].includes(hash(current))&&hash(current)!=='CB19B6BA18706618E6E254D41C3EE51ECD164EE101D086EA0D70F8262285FF13'&&hash(current)!=="FF31971507EE1FFF0B571EA13922D3B3AA4F892AAEA8D34278024FABF764CE8F"&&hash(current)!=="E35FDFB09A9C39AB1772AE2ECFCC4BF2B57520AA5BEFEB3DE6291B1A14109256"&&hash(current)!=="DAC105C6659935F21148909ECF1C2695EDC7D7A04219636A80B8A39AD63BD134"&&hash(current)!=="1914E923E06DB3C5ABC8D683091D7EEED3C3E419C46CE649ED367BC0054DF012"&&hash(current)!=="3EE1F64FD1291E42496499F91F72C98BB44784D40DA7CC92467C67F61BEA9AAD"&&hash(current)!=="22703496578BB4B40A230F80722B26740847CA9057E0C76C141FD9ED547152C9"&&hash(current)!=="94FD97DD8D484D2EC83985192DC5DA323F6A3163DC3F03CC705E9EB5C2969CDC"&&hash(current)!=="75C9EC998991DBD81F3BEA70B77361075AC59C9A1306842B597B02B2577C7D84"&&hash(current)!=="B9EE99F23992C9C4FA0523AD9DBA2160FEB094D1BD72E683070953184F40E185"&&hash(current)!=="A6B6EB95C12EB44451C420DFC1E5346CFF13F8895EC1FCCE9C5154269DCA4965"&&hash(current)!=="99E7E0CED945815F1475C949F0F2AC8DEA8FE929EBF47BF0F15C98A15B9DE4D3"&&hash(current)!=="8CF374D8DD1879C0F2FE4B645FD728D3402F021DE4F95D05751225795E0C600B"&&hash(current)!=="2871D916C4A748C5A64D1CB09C27775C24AAE9A3B71735BB73F5D4858B41D036"&&hash(current)!=="C4DA208E6912865825CDFE3C90C7BDA0ABB3173644B4BFF90566BADFF5A8A984"&&hash(current)!=="6829D419B45E5BB468D665561BD5D154710FEA4BC79E0340E250AC9CB68BD670"&&hash(current)!=="11183215A05A71C6B5628770FEF4AA2D91005F95176D8CB18952D20E11810916"&&hash(current)!=="1757CE0AF18B5B2ABE26208DCD18CDD75B1DF89BFC605EAE7D1219405A4D5972"&&hash(current)!=="B5346A1F84344314C482DA9DFEB29CB75890EFD57294C2ABFD8738EC7323FB93"&&hash(current)!=="E4361B3E74A23B3496BDDBD9BA872E87AC3974ACCC0A9283ACB88270EFBD9D0B"&&hash(current)!=="6298E01244AC2721E5AD43C069712DB381D2E02E3328A78241C492B258E815D7"&&hash(current)!=="9FBD34DAF6F806B2294594B50F86D68111CBD2CA749184C34F64B5CC7735E445"&&hash(current)!=="F95694E6D31E9B1625FBF1B4B62C147210EFFEC26C71141734D1CFFE8A23F6A9"&&hash(current)!=="130910BEE9837D4B6278A56308816492C66F9D13D7A5979FDEF309B1B68ED93D"&&hash(current)!=="4EC4B55586C469C165D31918C4CB339EE054643E71CD31C992FC25C17CD15F0B"&&!current.equals(undo?result:source))throw Error('Unexpected file. Stopped.');
 cp.execFileSync(process.execPath,['--input-type=module','--check'],{input:desired,stdio:['pipe','ignore','inherit']});
 if(!fs.existsSync(bak))fs.writeFileSync(bak,source,{flag:'wx'});
 if(hash(fs.readFileSync(bak))!==original)throw Error('Backup verification failed');
 const tmp=file+'.'+crypto.randomUUID()+'.tmp';
 try{
 fs.writeFileSync(tmp,desired,{flag:'wx'});
 if(!fs.readFileSync(tmp).equals(desired)||!fs.readFileSync(file).equals(current))throw Error('File changed');
 for(let n=0;;n++){
   if(!fs.readFileSync(file).equals(current))throw Error('File changed before replace');
   try{fs.renameSync(tmp,file);break}catch(err){
    if(n>=4||!['EBUSY','EPERM','EACCES'].includes(err.code))throw err;
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,50*2**n)
   }
 }
 }finally{fs.rmSync(tmp,{force:true,maxRetries:3})}
 if(!fs.readFileSync(file).equals(desired))throw Error('Verification failed');
 console.log(undo?'Restored OK':'Installed OK');
}
