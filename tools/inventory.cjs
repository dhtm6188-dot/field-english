// One row per canonical, illustrated, physical object. No textual-only terms or actions.
const {illustratedWords,objectKey,byId,pictureWords}=require('./catalog.cjs');
const all=new Map();
for(const word of illustratedWords){
  const id=objectKey(word);
  if(!id)continue;
  if(!all.has(id))all.set(id,[]);
  all.get(id).push(word);
}
const unique=(list)=>[...new Set(list)].join(' / ');
const rows=[['归并键','英文写法','中文释义','所在场景','图片位置','本轮家庭新增','例句','例句中文']];
for(const [id,list] of [...all].sort(([a],[b])=>a.localeCompare(b,'en'))){
  const ex=list.find(w=>w.ex);
  const images=list.flatMap(w=>{
    const pos=pictureWords[w.lesson].findIndex(([en])=>en===w.en);
    return [pos<0?'':byId[w.lesson].title+' #'+(pos+1),w.tile?w.tile.sheet+' #'+(w.tile.slot+1):''].filter(Boolean);
  });
  rows.push([id,unique(list.map(w=>w.en)),unique(list.map(w=>w.zh)),unique(list.map(w=>byId[w.lesson].title)),
    unique(images),list.every(w=>byId[w.lesson].room)?'是':'否',ex?.ex||'',ex?.cn||'']);
}
const quote=v=>'"'+v.replaceAll('"','""')+'"';
process.stdout.write('\ufeff'+rows.map(r=>r.map(quote).join(',')).join('\r\n')+'\r\n');
