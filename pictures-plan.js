// Shared by the community page and the repository export. Fields are plain text without commas.
function picturePlan(csv, included, keyFor) {
  const ids=new Set(), keys=new Set();
  return csv.trim().split(/\r?\n/).slice(1).map(line=>{
    const fields=line.split(',');
    const [id,en,zh,topic,category,group]=fields;
    if(fields.length!==6 || fields.some(s=>!s || s!==s.trim() || /[<>|]/.test(s) || /^[=+@-]/.test(s)) ||
      !/^P\d{4}$/.test(id) || !/^[a-z]+$/.test(group) || !/[a-z]/i.test(en) || !/[一-龥]/.test(zh))
      throw Error('Invalid picture plan row '+line);
    const key=keyFor({en});
    if(!key || ids.has(id) || keys.has(key))throw Error('Duplicate or excluded object '+id+' '+en);
    ids.add(id);
    keys.add(key);
    return {id,en,zh,topic,category,group,key,done:included.has(key),line};
  });
}

// Join the permanent IDs to the whole course, including objects from before the plan.
function pictureDirectory(plan,{illustratedWords,objectKey,byId,pictureWords,norm}){
  const entries=new Map(plan.map(row=>[row.key,{...row,words:[]}]));
  for(const w of illustratedWords){
    const key=objectKey(w);
    if(!key)continue;
    if(!entries.has(key)){
      const lesson=byId[w.lesson];
      entries.set(key,{key,id:'',en:w.en,zh:w.zh,category:lesson.title,topic:lesson.en,
        group:'lesson-'+lesson.id,done:true,words:[]});
    }
    entries.get(key).words.push(w);
  }
  for(const row of entries.values()){
    if(!row.done)continue;
    const w=row.words.find(w=>w.tile&&norm(w.en)===norm(row.en))
      ||row.words.find(w=>w.tile)||row.words[0];
    if(!w)throw Error('Missing picture for '+row.key);
    row.card=w;
    if(w.tile)row.dest='deck/'+w.tile.sheet+'/'+(w.tile.slot+1);
    else{
      const point=pictureWords[w.lesson].findIndex(([en])=>en===w.en);
      if(point===-1)throw Error('Missing scene marker '+w.key);
      row.point=pictureWords[w.lesson][point];
      row.dest='lesson/'+w.lesson+'/picture/'+(point+1);
    }
  }
  return [...entries.values()];
}
if(typeof module!=='undefined'){
  module.exports=picturePlan;
  module.exports.pictureDirectory=pictureDirectory;
}
