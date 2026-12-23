function classifyLibrary(lib){
 if(!lib||typeof lib!=="object")lib={};
 const listOf=value=>Array.isArray(value)?value:[];
 const aliases=new Map();
 const families={
  '流行':'pop|popular|流行音乐|ポップ|ポップス|팝|synthpop|dance pop|ballad|抒情|流行乐|欧美流行|city pop|dream pop|indie pop',
  '华语流行':'mandopop|cantopop|c-pop|中文流行|粤语流行|国语流行|华语|国语|粤语|华语乐坛|国风|古风|中国风',
  '日语流行':'j-pop|jpop|邦楽ポップス|日本流行|日语|日系流行|邦楽','韩语流行':'kpop|k-pop|가요|韩国流行|韩语|韩流',
  '摇滚':'rock|rock and roll|hard rock|rock & roll|indie rock|alternative rock|punk rock|j-rock|ロック|록|摇滚乐|classic rock|post-rock|后摇|alternative|punk|朋克|britpop|grunge',
  '金属':'metal|heavy metal|black metal|death metal|メタル',
  '嘻哈 / 说唱':'hip hop|rap|hip-hop|trap|嘻哈|说唱|ヒップホップ|힙합',
  '节奏布鲁斯 / 灵魂':'r&b|rhythm and blues|rnb|soul|neo soul|灵魂乐|节奏蓝调',
  '电子':'electronic|electronica|house|techno|edm|dance|trance|dubstep|drum & bass|dnb|ambient|电子音乐|电音|氛围音乐|synthwave|lo-fi|chillout|chill|future bass|disco|舞曲|电音舞曲|エレクトロニカ',
  '爵士':'jazz|smooth jazz|爵士乐|ジャズ|재즈','布鲁斯':'blues|蓝调',
  '民谣':'folk|folk rock|singer-songwriter|フォーク|民歌','乡村':'country|乡村音乐',
  '古典':'classical|baroque|symphony|opera|古典音乐|交响乐|クラシック|클래식',
  '原声':'soundtrack|original soundtrack|ost|score|电影原声|影视原声|游戏原声|game|游戏音乐|影视|配乐|bgm|stage & screen|soundtrack & score|サウンドトラック',
  '动漫':'anime|anison|アニメ|アニソン|动画|动画音乐|acg|二次元|动漫音乐|同人音乐','虚拟歌手':'vocaloid|ボーカロイド|ボカロ|utau|synthesizer v',
  '器乐':'instrumental|纯音乐|器乐曲|钢琴曲|轻音乐|纯音|new age|新世纪|easy listening|solo piano|钢琴','拉丁':'latin|salsa|reggaeton|latino|拉丁音乐','雷鬼':'reggae|dub',
  '有声内容':'audiobook|podcast|spoken word|speech|有声书|播客|朗读'
 };
 const norm=x=>x.normalize('NFKC').trim().replace(/\s+/g,' '),key=x=>norm(x).toLowerCase().replace(/[\s_.‐‑–-]/g,'');
 for(const [label,values] of Object.entries(families))for(const x of [label,...values.split('|')])aliases.set(key(x),label);
 const labels=new Map(),artists=new Map();
 const codes='Blues|Classic Rock|Country|Dance|Disco|Funk|Grunge|Hip-Hop|Jazz|Metal|New Age|Oldies|Other|Pop|R&B|Rap|Reggae|Rock|Techno|Industrial|Alternative|Ska|Death Metal|Pranks|Soundtrack|Euro-Techno|Ambient|Trip-Hop|Vocal|Jazz+Funk|Fusion|Trance|Classical|Instrumental|Acid|House|Game|Sound Clip|Gospel|Noise|Alternative Rock|Bass|Soul|Punk|Space|Meditative|Instrumental Pop|Instrumental Rock|Ethnic|Gothic|Darkwave|Techno-Industrial|Electronic|Pop-Folk|Eurodance|Dream|Southern Rock|Comedy|Cult|Gangsta|Top 40|Christian Rap|Pop/Funk|Jungle|Native American|Cabaret|New Wave|Psychedelic|Rave|Showtunes|Trailer|Lo-Fi|Tribal|Acid Punk|Acid Jazz|Polka|Retro|Musical|Rock & Roll|Hard Rock|Folk|Folk-Rock|National Folk|Swing|Fast Fusion|Bebop|Latin|Revival|Celtic|Bluegrass|Avantgarde|Gothic Rock|Progressive Rock|Psychedelic Rock|Symphonic Rock|Slow Rock|Big Band|Chorus|Easy Listening|Acoustic|Humour|Speech|Chanson|Opera|Chamber Music|Sonata|Symphony|Booty Bass|Primus|Porn Groove|Satire|Slow Jam|Club|Tango|Samba|Folklore|Ballad|Power Ballad|Rhythmic Soul|Freestyle|Duet|Punk Rock|Drum & Bass|A Cappella|Euro-House|Dance Hall|Goa|Drum Solo|Club-House|Hardcore|Terror|Indie|Britpop|Negerpunk|Polsk Punk|Beat|Christian Gangsta Rap|Heavy Metal|Black Metal|Crossover|Contemporary Christian|Christian Rock|Merengue|Salsa|Thrash Metal|Anime|JPop|Synthpop'.split('|');
 const host=new Map(listOf(lib.genres).filter(g=>g?.id!=null).map(g=>[String(g.id),g.name]));
 function lookup(id){
  if(id==null||/^fallback:/i.test(id))return '';
  return host.get(String(id))||(/^(genre:|source-)/i.test(id)?'':String(id))
 }
 function clean(input){
  let part=norm(String(input));
  const code=/^\((\d+)\)\s*(.*)$/.exec(part)||/^(\d+)$/.exec(part);
  if(code)part=code[2]&&!/^(other|unknown|未分类)$/i.test(code[2])?code[2]:codes[+code[1]]||'';
  const exact=aliases.get(key(part));if(exact)return [exact];
  part=norm(part.replace(/[(\[（【][^)\]）】]*[)\]）】]/g,' '));
  if(!part||/^(unknown(?: genre)?|other|none|null|unclassified|misc|未分类|其他|其它|未知|未知流派|无|n\/a|track|\d+|flac|mp3|lossless|fallback:.*)$/i.test(part))return [];
  if(part.includes('/')&&!aliases.has(key(part)))return part.split('/').flatMap(clean);
  return part.length>54?[]:[aliases.get(key(part))||part]
 }
 function classify(a){
  const scores=new Map();
  function vote(tags,weight){
   const seen=new Set();
   for(const raw of tags.flat(2)){
    const value=typeof raw==='object'?raw?.name:raw;
    if(typeof value!=='string'&&typeof value!=='number')continue;
    for(const label of String(value).split(/[;；、|，,\0]/).flatMap(clean)){
     const id=key(label);
     if(!id||seen.has(id))continue;
     seen.add(id);labels.set(id,labels.get(id)||label);scores.set(id,(scores.get(id)||0)+weight)
    }
   }
  }
  vote([a.rawGenres,a.genre,a.genres],1);
  for(const t of a.tracks)vote([t.genre,t.genres,t.rawGenres,lookup(t.genreId)],2);
  if(!scores.size)vote([lookup(a.genreId)],1);
  const top=[...scores].sort((x,y)=>y[1]-x[1])[0]?.[0];
  return top?labels.get(top):undefined
 }
 function artist(a){
  const id=key(String(a.albumArtist||a.artist||''));
  return /^(va|variousartists|various|unknownartist|unknown|群星|合集|原声带|未知歌手|未知艺术家|未知)$/.test(id)?'':id
 }
 const source=listOf(lib.albums).filter(a=>a&&typeof a==='object').map(a=>{
  const tracks=listOf(a.tracks);
  if(tracks===a.tracks&&tracks.every(t=>t&&typeof t==='object')&&Object.keys(tracks).length===tracks.length)return a;
  return {...a,tracks:tracks.filter(t=>t&&typeof t==='object')}
 });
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
