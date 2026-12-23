// Twilight Echo 1.3.1 Windows x64, renderer-only addition. No new filesystem or IPC grants.
const fs=require('fs'),crypto=require('crypto'),assert=require('assert/strict')
const sha=b=>crypto.createHash('sha256').update(b).digest('hex')
function localRecord(player,experience,args,music){
 if(experience.pluginId!=='com.twilightecho.experience.rhine-lab')throw Error('Unavailable')
 const t=player.currentTrack.value
 if(!t||!t.id||args?.id!==t.id||t.source&&t.source!=='local'||t.networkSource)return null
 const file=t.filePath; if(!music.tracks.value.some(x=>x.id===t.id&&x.filePath===file))return null
 if(typeof file!=='string'||!/^(?:[A-Za-z]:[\\/]|[\\/]{2}[^\\/?\.])/.test(file)||file.includes('\0'))return null
 const slash=Math.max(file.lastIndexOf('/'),file.lastIndexOf('\\'))
 if(slash<1||slash===file.length-1)return null
 return {id:t.id,file,folder:file.slice(0,slash===2?3:slash)}
}
function patch(src){
 assert.equal(sha(src),'3783cfd75150334a1c15936fa2f0bd803fe9742156fc61716da66bd158b5a197')
 const start=8+src.readUInt32LE(4),header=JSON.parse(src.toString('utf8',16,16+src.readUInt32LE(12)))
 const entries=[],parts=[]
 function walk(dir,prefix=''){
  for(const [key,node] of Object.entries(dir.files)){
   if(node.files)walk(node,prefix+key+'/')
   else if(node.offset!=null&&!node.unpacked)entries.push([prefix+key,node])
  }
 }
 walk(header);entries.sort((a,b)=>+a[1].offset- +b[1].offset)
 let off=0,count=0
 for(const [name,v] of entries){
  const pos=start+Number(v.offset)
  let bytes=src.subarray(pos,pos+v.size)
  assert.equal(bytes.length,v.size)
  function inject(anchor,replacement){
   const s=bytes.toString('utf8');assert.equal(s.split(anchor).length,2,name)
   bytes=Buffer.from(s.replace(anchor,()=>replacement));count++
   v.size=bytes.length
   if(v.integrity){
    const h=v.integrity;assert.equal(h.algorithm,'SHA256');h.hash=sha(bytes);h.blocks=[]
    for(let j=0;j<bytes.length;j+=h.blockSize)h.blocks.push(sha(bytes.subarray(j,j+h.blockSize)))
   }
  }
  if(name==='out/renderer/assets/index-CNis6xSz.js')inject('"player.state": "player:observe",','"player.state": "player:observe",\n  "player.currentFolder": "library:read",')
  if(name==='out/renderer/assets/ExperienceView-kBukaljK.js')inject('case "player.state":',[
   'case "player.currentFolder": {',localRecord.toString(),
   'assertExperienceMethod("player.state", experience.permissions);',
   'const record=localRecord(player,experience,args,music);',
   'if(!record)return null;',
   'if(args.reveal===true){',
   ' assertExperienceMethod("player.play",experience.permissions);',
   ' await window.api.shell.showItemInFolder(record.file);',
   '}',
   'return {id:record.id,folder:record.folder};','}','case "player.state":'
  ].join('\n'))
  v.offset=String(off);off+=bytes.length;parts.push(bytes)
 }
 assert.equal(count,2)
 const json=Buffer.from(JSON.stringify(header)),head=Buffer.alloc(16+Math.ceil(json.length/4)*4)
 head.writeUInt32LE(4,0);head.writeUInt32LE(head.length-8,4);head.writeUInt32LE(head.length-12,8);head.writeUInt32LE(json.length,12);json.copy(head,16)
 return Buffer.concat([head,...parts])
}
module.exports={patch,localRecord}
if(require.main===module){const [input,output]=process.argv.slice(2);assert(input&&output&&input!==output);fs.writeFileSync(output,patch(fs.readFileSync(input)),{flag:'wx'})}

