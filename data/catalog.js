// 词卡按场景和小任务分组。原始词条的收藏键不随分组改变。
// 新场景按文件中的主题和任务顺序加载。核心词与扩展词使用同一词对格式。
function readPairs(list){
  return list.split('/').map(pair=>{
    const boundary=pair.search(/[一-龥]/);
    if(boundary<1)throw Error('缺少英汉词对 '+pair);
    return {en:pair.slice(0,boundary),zh:pair.slice(boundary)};
  });
}
// Each new sheet adds four scenes after the original 16 visual and 12 home scenes.
const fieldTripIds=['babyshop','petshop','transfers','examvisit'];
const weekendIds=['gymvisit','campsite','diner','retail'];
const neighborhoodIds=['musicshop','florist','marketday','holidayvisit'];
const extraArtIds=[...fieldTripIds,...weekendIds,...neighborhoodIds];
const coursePaths=new Map();
const inContext=[];
let current,groupName;
for(const line of (pathData+'\n'+visualData+'\n'+houseData).split('\n').filter(Boolean)){
  const [key,...fields]=line.slice(1).split('|');
  switch(line[0]){
    case '#':
      groupName=key;
      coursePaths.set(key,[]);
      break;
    case '!': {
      const items=[];
      pictureWords[current.id]=line.slice(1).split('/').map(def=>{
        const [pair,coords]=def.split(':');
        const [item]=readPairs(pair);
        items.push(item);
        return [item.en,...coords.split(',').map(Number)];
      });
      current.packs.push({title:'先学这些',items});
      current.words=items.map(w=>w.en+'|'+w.zh).join('\n');
      break;
    }
    case '@': {
      const items=readPairs(fields[0]);
      current.packs.push({title:key,items});
      if(current.packs.length===1)current.words=items.map(w=>w.en+'|'+w.zh).join('\n');
      break;
    }
    case '>':
      current.lines.push([key,...fields]);
      current.talk=current.lines.map(v=>v.join('|')).join('\n');
      break;
    case '+':
      inContext.push([current.id,'先学这些',fields[0],key,...fields.slice(1)]);
      break;
    case '?':
      challenges[current.id]=line.slice(1);
      break;
    default:{
      const [id,title,en,goal,tip]=line.split('|');
      coursePaths.get(groupName).push(id);
      const idx=extraArtIds.indexOf(id);
      const position=coursePaths.get(groupName).length;
      let art=lessons.length;
      if(idx>=0)art=76+idx;
      else if(groupName==='居家英语')art=63+position;
      else if(groupName==='生活图解')art=47+position;
      current={id,title,en,goal,tip,group:groupName,art,packs:[],lines:[],path:true};
      lessons.push(current);
    }
  }
}
for(const l of lessons.filter(l=>l.path)){
  for(const w of l.packs.flatMap(p=>p.items)){
    for(const [a,b,c,d] of l.lines){
      if(w.ex)break;
      for(const [ex,cn] of [[a,b],[c,d]]){
        if((' '+ex.toLowerCase().replace(/[.,?!]/g,' ')+' ').includes(' '+w.en.toLowerCase()+' ')){
          Object.assign(w,{ex,cn});
          break;
        }
      }
    }
  }
}
const artForPicture={tour:44,road:45,onboarding:46,dorm:47};
Object.assign(pictureWords,{
  tour:[['sofa',36,41],['armchair',89,67],['floor lamp',73,15],['coffee table',49,71],['rug',27,89],['houseplant',8,39]],
  road:[['steering wheel',29,71],['rearview mirror',78,10],['gearshift',77,82],['dashboard',43,46],['air vent',72,44]],
  onboarding:[['stapler',22,25],['sticky notes',57,27],['scissors',81,26],['envelope',25,63],['pen',35,86],['tape dispenser',80,79]],
  dorm:[['bed',14,60],['closet',67,31],['backpack',55,71],['chair',75,83],['desk',91,72],['desk lamp',87,38]]
});
const byId = Object.fromEntries(lessons.map(l => [l.id,l]));
const parse = s => s.trim().split('\n').map(row => row.split('|'));
const norm = s => s.trim().toLowerCase().replace(/[’‘]/g,"'");
const cardKey = (id,en) => id+'-'+en.toLowerCase();
for(const l of lessons){
  if(l.path)continue;
  l.packs = [{title:'先学这些',items:parse(l.words).map(([en,zh,ex,cn,note])=>({en,zh,ex,cn,note}))}];
  l.lines = parse(l.talk);
}
for(const [id,title,list] of parse(topicText)){
  const items = readPairs(list);
  byId[id].packs.push({title,items});
}
// 补充对话中可收藏的说法，放到相应的任务中练习。
for(const [id,title,side,context,a,b,c,d,en,zh,note] of [...parse(exchanges),...inContext]){
  const l=byId[id];
  const pack=l.packs.find(p=>p.title===title);
  const previous=pack.items.find(w=>norm(w.en)===norm(en));
  const inQuestion=side==='A';
  const item={en,zh,ex:inQuestion?a:c,cn:inQuestion?b:d,note,context};
  if(previous)Object.assign(previous,item);
  else pack.items.push(item);
  l.lines.push([a,b,c,d,context,previous||item]);
}
for(const [id,positions] of parse(extraPoints)){
  const l=byId[id];
  const added=[];
  const points=pictureWords[id]??=[];
  for(const entry of positions.split('/')){
    const [pair,location]=entry.split(':');
    const [item]=readPairs(pair);
    const existing=l.packs.flatMap(p=>p.items).find(w=>norm(w.en)===norm(item.en));
    if(!existing)added.push(item);
    points.push([(existing||item).en,...location.split(',').map(Number)]);
  }
  if(added.length)l.packs.push({title:'图中细节',items:added});
}
// Pictures may illustrate an existing word. Keep one bookmark and review record per lesson.
const dailySets=new Set(dailyTiles.split('\n').filter(line=>line.startsWith('#')).map(line=>line.slice(1)));
let sheetName,slotIndex;
for(const line of (tileData+'\n'+houseTiles+'\n'+dailyTiles).split('\n')){
  if(line.startsWith('#')){sheetName=line.slice(1);slotIndex=0;continue}
  const [id,en,zh,ex,cn,note]=line.split('|');
  const l=byId[id];
  let item=l.packs.flatMap(p=>p.items).find(w=>norm(w.en)===norm(en));
  if(!item){
    const topic=communityTopics[sheetName];
    const category=!topic&&dailySets.has(sheetName)&&dailyTopics[id];
    const title=topic || (category?(category[en]||category.default):
      ['actions','moves','chores'].includes(sheetName)?'看动作学短语':l.group==='居家英语'?roomDecks[sheetName]:'看图认物');
    let pack=l.packs.find(p=>p.title===title);
    if(!pack&&category)throw Error(id+' · 未找到词组 '+title);
    if(!pack){pack={title,items:[]};l.packs.push(pack)}
    item={en,zh};pack.items.push(item);
  }
  if(item.tile)throw Error('重复配图 '+en);
  Object.assign(item,{ex,cn,note:note||item.note,tile:{sheet:sheetName,slot:slotIndex++}});
}
for(const [id,room] of Object.entries(rooms)){
  for(const scene of room.scenes){
    byId[scene].room=id;
  }
}
const words=lessons.flatMap(l=>{
  l.items=l.packs.flatMap((pack,i)=>pack.items.map(w=>Object.assign(w,{
    lesson:l.id,part:i,key:cardKey(l.id,w.en)
  })));
  return l.items;
});
const book=new Map(words.map(w=>[w.key,w]));
const movedKeys=Object.entries({'hit me up':'apps','my bad':'gate','fancy a coffee?':'coffee','cheers':'taxi','knackered':'flight'})
  .map(([en,id])=>[cardKey('friends',en),cardKey(id,en)]);

for(const [id,en,ex,cn] of [...weekendExamples,...neighborhoodExamples]){
  const item=book.get(cardKey(id,en));
  if(!item||item.tile)throw Error('Unexpected scene marker '+id+' '+en);
  Object.assign(item,{ex,cn});
}
