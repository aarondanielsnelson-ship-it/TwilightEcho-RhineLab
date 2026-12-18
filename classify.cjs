function classifyLibrary(lib){
 const aliases=new Map();
 const families={
  '流行':'pop|popular|流行音乐|ポップ|ポップス|팝|synthpop|dance pop|indie pop',
  '华语流行':'mandopop|cantopop|c-pop|中文流行|粤语流行|国语流行',
  '日语流行':'j-pop|jpop|邦楽ポップス|日本流行','韩语流行':'kpop|k-pop|가요|韩国流行',
  '摇滚':'rock|rock and roll|hard rock|rock & roll|indie rock|alternative rock|punk rock|j-rock|ロック|록|摇滚乐',
  '金属':'metal|heavy metal|black metal|death metal|メタル',
  '嘻哈 / 说唱':'hip hop|rap|hip-hop|trap|嘻哈|说唱|ヒップホップ|힙합',
  '节奏布鲁斯 / 灵魂':'r&b|rhythm and blues|rnb|soul|neo soul|灵魂乐|节奏蓝调',
  '电子':'electronic|electronica|house|techno|edm|dance|trance|dubstep|drum & bass|dnb|ambient|电子音乐|电音|氛围音乐|エレクトロニカ',
  '爵士':'jazz|smooth jazz|爵士乐|ジャズ|재즈','布鲁斯':'blues|蓝调',
  '民谣':'folk|folk rock|singer-songwriter|フォーク|民歌','乡村':'country|乡村音乐',
  '古典':'classical|baroque|symphony|opera|古典音乐|交响乐|クラシック|클래식',
  '原声':'soundtrack|original soundtrack|ost|score|电影原声|影视原声|游戏原声|サウンドトラック',
  '动漫':'anime|anison|アニメ|アニソン|动画|动画音乐','虚拟歌手':'vocaloid|ボーカロイド|ボカロ|utau|synthesizer v',
  '器乐':'instrumental|纯音乐|器乐曲|钢琴曲','拉丁':'latin|salsa|reggaeton|latino|拉丁音乐','雷鬼':'reggae|dub',
  '有声内容':'audiobook|podcast|spoken word|有声书|播客|朗读'
 };
 const norm=x=>x.normalize('NFKC').trim().replace(/\s+/g,' '),key=x=>norm(x).toLowerCase().replace(/[\s_.‐‑–-]/g,'');
 for(const [label,values] of Object.entries(families))for(const x of [label,...values.split('|')])aliases.set(key(x),label);
 const labels=new Map(),artists=new Map();
 function classify(a){
  const scores=new Map();
  function vote(tags,weight){
   const seen=new Set();
   for(const raw of tags.flat(2))if(typeof raw==='string')for(let part of raw.split(/[;；、|，,\0]|\s+\/\s+/)){
    part=norm(part);const k=key(part);
    if(!k||/^(unknown|unknown genre|other|none|null|unclassified|misc|未分类|其他|其它|未知|未知流派|无|n\/a|track|\(?\d+\)?|flac|mp3|lossless)$/i.test(part)||part.length>54)continue;
    const label=aliases.get(k)||part,id=key(label);
    if(seen.has(id))continue;
    seen.add(id);labels.set(id,labels.get(id)||label);scores.set(id,(scores.get(id)||0)+weight)
   }
  }
  vote([a.rawGenres,a.genre,a.genres],1);
  for(const t of a.tracks||[])vote([t.genre,t.genres,t.rawGenres],2);
  const top=[...scores].sort((x,y)=>y[1]-x[1])[0]?.[0];
  return top?labels.get(top):undefined
 }
 function artist(a){
  const id=key(String(a.albumArtist||a.artist||''));
  return /^(va|variousartists|various|unknownartist|unknown|群星|合集|原声带|未知歌手|未知艺术家|未知)$/.test(id)?'':id
 }
 const source=lib.albums||[];
 const direct=source.map(a=>{
  const name=classify(a),who=artist(a);
  if(who&&name){
   const stat=artists.get(who)||{name,n:0};stat.n++;if(stat.name!==name)stat.name=null;artists.set(who,stat)
  }
  return name
 });
 const groups=new Map();
 const albums=source.map((a,i)=>{
  let genre=direct[i];const hint=artists.get(artist(a));
  if(!genre&&/(?:\b(?:ost|original (?:motion picture )?soundtrack)\b|影视原声|电影原声|游戏原声|オリジナルサウンドトラック)/i.test(a.title||''))genre='原声';
  if(!genre&&hint?.n>=2&&hint.name)genre=hint.name;
  const y=parseInt(a.year,10);
  const name=genre||(y>=1000&&y<=new Date().getFullYear()+1?'未标注 · '+Math.floor(y/10)*10+' 年代':'未标注流派');
  const id=(genre?'genre:':'fallback:')+key(name);
  if(!groups.has(id))groups.set(id,{id,name});
  return {...a,genreId:id}
 });
 const genres=[...groups.values()].sort((a,b)=>Number(a.id.startsWith('fallback:'))-Number(b.id.startsWith('fallback:'))||a.name.localeCompare(b.name));
 return {...lib,albums,genres}
}

module.exports=classifyLibrary;
