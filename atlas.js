// The 5×5 illustrations have individual row boundaries, measured in source pixels.
// They stay on a single sheet so both the standalone and web editions work offline.
const boundaries={
  hardware:[0,265,527,756,1006,1254],
  closet:[0,255,522,786,996,1254],
  bathroom:[0,263,511,756,997,1254],
  spices:[0,256,507,756,987,1254],
  butcher:[0,256,503,747,978,1254],
  automotive:[0,270,531,753,1000,1254]
};
const columnEdges={
  hardware:[0,251,492,757,1003,1254],
  closet:[0,253,502,748,997,1254],
  bathroom:[0,252,504,752,1003,1254],
  spices:[0,256,505,751,994,1254],
  butcher:[0,254,509,748,1003,1254],
  automotive:[0,253,506,750,1000,1254]
};
function tileImage({sheet,slot}){
  if(['moves','chores'].includes(sheet))return `<span class="tile sceneAction ${sheet}" style="--left:${slot%3*50}%;--top:${Math.floor(slot/3)*100/3}%"></span>`;
  if(sheet==='actions')return `<span class="tile actions" style="--left:${slot%4*100/3}%;--top:${Math.floor(slot/4)*100/3}%"></span>`;
  const i=slot%5,j=Math.floor(slot/5);
  const rowOverrides={
    automotive:{0:[0,253,506,746,994,1254],2:[0,253,506,750,999,1254],3:[0,253,506,750,971,1254],4:[0,268,519,751,969,1254]},
    spices:{0:[0,255,506,755,1008,1254]},closet:{4:[0,246,505,747,991,1254]},
    butcher:{2:[0,259,508,750,1004,1254]}
  };
  const x=houseCuts[sheet]?.[j+1]||rowOverrides[sheet]?.[j]||columnEdges[sheet],y=houseCuts[sheet]?.[0]||boundaries[sheet];
  const start=sheet==='automotive'&&slot===13?730:x[i];
  const width=x[i+1]-start,height=y[j+1]-y[j];
  return `<span class="tile ${sheet} slot${slot}" style="aspect-ratio:${width}/${height};--wide:${125400/width}%;--tall:${125400/height}%;--left:${100*start/(1254-width)}%;--top:${100*y[j]/(1254-height)}%"></span>`;
}
const visualThemes=[
  ['穿衣与缝补','shirt jeans shoes jacket laundry sewing'],
  ['五金与汽车','tools paint exterior garage'],
  ['洗漱与卫浴','vanity shower'],
  ['买菜与下厨','meat spice prep utensils produce kitchen'],
  ['机场与打车','plan checkin security gate flight entry bags taxi'],
  ['居住与租房','home tour lease repair moveout'],
  ['就医与银行','clinic symptoms pharmacy billing account cash payments cardhelp'],
  ['驾驶与出行','rental road fuel breakdown'],
  ['职场与沟通','interview onboarding meeting handoff apps coffee friends'],
  ['大学与研究','welcome dorm enroll clubs class library mentor analysis conference revision']
];
const maps=Object.fromEntries(Object.entries(pictureWords).map(([id,points])=>[id,points.map(([en,x,y],index)=>({
  w:book.get(cardKey(id,en)),x,y,index
}))]));
const tileSets=Object.fromEntries(lessons.map(l=>[l.id,l.items.filter(w=>w.tile).map(w=>({w,tile:w.tile}))]));
const visualSet=id=>[...maps[id],...tileSets[id]];
const visualCount=Object.keys(maps).reduce((sum,id)=>sum+visualSet(id).length,0);
const atlasUrl=id=>'lesson/'+id+'/picture';
const roomLinks=active=>Object.entries(rooms).map(([id,{title}])=>`<a href="#room/${id}" class="${id===active?'here':''}">${title}</a>`).join('');
const roomForDeck=id=>Object.keys(rooms).find(k=>rooms[k].sets.includes(id));
const roomSample={wayout:6,doorstep:8,carry:1,lounge:0,media:2,cosy:17,sleep:11,storage:0,night:6,cook:4,tableware:13,pantry:1,garden:0,outdoors:3,plants:7,workbench:1,gear:0,shed:4};
function roomShelf(){
  return `<div class="line space"><h2>走进家里的六个空间</h2><small class="muted">12 张场景图 · 450 张物品卡</small></div>
    <div class="houseShelf">${Object.entries(rooms).map(([key,r])=>`<a href="#room/${key}" class="card">${art(byId[r.scenes[0]])}<div class="info"><div class="line"><h3>${r.title}</h3>${icon('next',15)}</div><div class="meta">75 张物品卡</div></div></a>`).join('')}</div>
    <div class="homeActions">${['moves','chores'].map((sheet,i)=>`<a href="#deck/${sheet}">${tileImage({sheet,slot:i?6:4})}<span><small>看动作学短语 · 12 张</small><b>${roomDecks[sheet]}</b></span>${icon('arrow')}</a>`).join('')}</div>`;
}
function roomPage(id){
  const r=rooms[id];
  const list=r.scenes.map(s=>byId[s]);

  return narrow(back('atlas','看图认词')+`<div class="roomTabs">${roomLinks(id)}</div>
    <div class="line space"><h1>${r.title}</h1><span class="small">2 个场景 · 75 张物品卡</span></div>
    <div class="roomPair">${list.map(l=>`<a class="card" href="#${atlasUrl(l.id)}">${art(l)}<div class="info"><h3>${l.title}</h3><div class="meta">点图认词 · ${maps[l.id].length} 处标记</div></div></a>`).join('')}</div>
    <h3 class="roomHeading">挑一组物品练习</h3>
    <div class="roomSets">${r.sets.map(k=>`<a href="#deck/${k}">${tileImage({sheet:k,slot:roomSample[k]})}<div><b>${roomDecks[k]}</b><small>25 张图卡</small></div></a>`).join('')}</div>
    <div class="line roomHeading"><h3>看动作学短语</h3><a class="link" href="#visual/${id}/sentence">听句找图 ${icon('arrow')}</a></div>
    ${thumbnails(getSet(id))}
    <p class="small">先说说图里的人在做什么，再点图片听例句。</p>`);
}
function gallery(){
  const attempted=new Set(illustratedWords.filter(w=>state.progress[w.key]).map(objectKey).filter(Boolean)).size;
  const tileSections=[['今天的动作','actions'],['五金工具','hardware'],['洗漱用品','bathroom'],['衣物鞋帽','closet'],['肉类与切法','butcher'],['香料调味','spices'],['汽车零件','automotive']];
  return `<section class="albumHead"><div><div class="eyebrow">图解生活</div><h1>看图认词</h1>
    <p class="muted">点图听发音，再试试看图选词、听词找图或听句找图。</p></div>
    <details class="coverage"><summary>已收录 <b>${objectKeys.size}</b> / 3,000 种物品</summary>
      <p>你已练过 ${attempted} 种。收录数合并相同物品和常见别名，含食材与部件，动作另算。</p></details></section>
    ${roomShelf()}
    <div class="line space"><h2>更多单图卡<small>166 张</small></h2>${btn('visual/actions/find','听动作找图 '+icon('arrow'))}</div>
    <div class="tileSets">${tileSections.map(([name,sheet])=>`<a href="#deck/${sheet}"><div>${tileImage({sheet,slot:({actions:13,hardware:0,bathroom:6,closet:3,butcher:8,spices:11,automotive:0})[sheet]})}</div><b>${name}</b><small>${getSet(sheet).length} 张</small></a>`).join('')}</div>
    ${visualThemes.map(([label,ids])=>`<div class="line section"><h2>${label}</h2></div>
    <div class="grid">${ids.split(' ').map(id=>`<a class="card" href="#${atlasUrl(id)}">${art(byId[id],true)}<div class="info"><h3>${byId[id].title}</h3><div class="meta">${maps[id].length} 处可点${tileSets[id].length?' · '+tileSets[id].length+' 张单图':''}</div></div></a>`).join('')}</div>`).join('')}`;
}
const deckTitles={...roomDecks,actions:'今天的动作',hardware:'五金工具',bathroom:'洗漱用品',closet:'衣物鞋帽',butcher:'肉类与切法',spices:'香料调味',automotive:'汽车零件'};
function getSet(id){
  if(Object.hasOwn(rooms,id))return rooms[id].scenes.flatMap(s=>tileSets[s].filter(p=>isMotion(p.tile)));
  return Object.hasOwn(deckTitles,id)?words.filter(w=>w.tile?.sheet===id).sort((a,b)=>a.tile.slot-b.tile.slot).map(w=>({w,tile:w.tile})):visualSet(id);
}
const setTitle=id=>rooms[id]?.title||deckTitles[id]||byId[id].title;
const setUrl=id=>Object.hasOwn(rooms,id)?'room/'+id:Object.hasOwn(deckTitles,id)?'deck/'+id:atlasUrl(id);
const trainButtons=id=>`<div class="flex atlasBtns">${btn('visual/'+id+'/name','看图选词 '+icon('arrow',16))}${btn('visual/'+id+'/find',icon('sound',16)+' 听词找图',true)}${Object.hasOwn(deckTitles,id)?btn('visual/'+id+'/sentence','听句找图',true):''}</div>`;
function deck(id){
  const list=getSet(id);
  const room=roomForDeck(id);
  return narrow((room?back('room/'+room,rooms[room].title):back('atlas','看图认词'))+`<div class="line"><h1>${deckTitles[id]}</h1>${trainButtons(id)}</div><p class="muted subline">先试着说英文，再点图听答案。点开后可以切换上一张、下一张。</p>${thumbnails(list)}`);
}
function thumbnails(list){
  return `<div class="thumbs ${['actions','moves','chores'].includes(list[0].tile.sheet)?'motion':''}">${list.map(({w,tile},i)=>`<button class="thumb" data-thumb="${escapeHtml(w.key)}" aria-label="查看第 ${i+1} 张图"><span class="num">${i+1}</span>${tileImage(tile)}</button>`).join('')}</div>`;
}
let viewer;
function openTile(button,shift=0){
  if(button){
    viewer={list:[...button.closest('.thumbs').querySelectorAll('[data-thumb]')],origin:button};
    viewer.index=viewer.list.indexOf(button);
  }
  const list=viewer.list,dialog=$('#viewer');
  viewer.index=(viewer.index+shift+list.length)%list.length;
  const w=book.get(list[viewer.index].dataset.thumb);
  dialog.innerHTML=`<div class="line modalHead"><b>${sourceTitle(w)} · ${viewer.index+1} / ${list.length}</b><button class="icon" data-close aria-label="关闭">×</button></div>
    <div class="bigTile">${tileImage(w.tile)}</div>${wordRow(w,false,true)}
    <div class="line modalFoot"><button class="btn light" data-shift="-1">${icon('back',16)}上一张</button>
    <button class="btn" data-shift="1">下一张${icon('arrow',16)}</button></div>`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  dialog.querySelector('[data-close]').focus({preventScroll:true});
  speak(dialog.querySelector('.sound'));
}
function renderMap(l,mode='learn',point){
  return `<div class="map">${art(l,true)}${maps[l.id].map(({w,x,y,index})=>{
    const pos=`style="left:${x}%;top:${y}%"`;
    if(mode==='name')return point.index===index?`<span class="spot pointer" ${pos}>?</span>`:'';
    const data=mode==='learn'?'data-spot':'data-pick';
    return `<button class="spot" ${pos} ${data}="${escapeHtml(w.key)}" aria-label="图中第 ${index+1} 个位置">${index+1}</button>`;
  }).join('')}</div>`;
}
function picture(l){
  const list=tileSets[l.id];
  return `<div class="line pictureBar"><button class="link" data-marks aria-pressed="false">隐藏标记，看原图</button>${trainButtons(l.id)}</div>
    <div class="panel picture">${renderMap(l)}<div id="identified" aria-live="polite"><div class="word">试着说英文，点图上 ${maps[l.id].length} 个数字核对。</div></div></div>
    ${[true,false].map(motion=>{const part=list.filter(p=>isMotion(p.tile)===motion);return part.length?`<h3 class="sub">${motion?'看动作学短语':'看图认物'} · ${part.length}</h3>${thumbnails(part)}`:''}).join('')}
    <div class="line section">${btn('atlas','更多图解',true)}${btn('lesson/'+l.id+'/talk','练习对话 '+icon('arrow'))}</div>`;
}
const isMotion=tile=>['actions','moves','chores'].includes(tile.sheet);
function mixed(list){
  const a=list.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
}
let drill;
function beginVisual(id,mode,misses=false){
  const pool=getSet(id);
  const unique=[...new Map(mixed(pool).map(p=>[p.w.key,p])).values()];
  const seen=new Set(state.visualSeen||[]);
  const list=misses?[...drill.missed]:mixed(unique).sort((a,b)=>Number(seen.has(a.w.key))-Number(seen.has(b.w.key))).slice(0,10);
  drill={id,mode,pool,list,n:0,missed:new Set(),locked:false};
}
function visualRound(id,mode){
  if(!drill||drill.id!==id||drill.mode!==mode)beginVisual(id,mode);
  const {list,pool,n}=drill;
  const head=back(setUrl(id),setTitle(id));
  if(n===list.length){
    const missed=[...drill.missed];
    return narrow(head+`<div class="panel empty"><h2>答对 ${n-missed.length} / ${n}</h2>
      <p>${missed.length?'答错的词已加入今日复习。':'这轮全部答对了！'}</p>
      <div class="flex">${missed.length?'<button class="btn" data-retry>重练错题</button>':''}<button class="btn light" data-morepics>再来一轮</button>${btn('atlas','回到图解',true)}</div>
      </div>${missed.length?rows(missed.map(p=>p.w),true):''}`);
  }
  const item=list[n],w=item.w;
  const sentence=mode==='sentence';
  const find=mode==='find'||sentence;
  let peers=item.tile?pool.filter(p=>p.tile&&isMotion(p.tile)===isMotion(item.tile)):maps[id];
  if(item.tile&&peers.length<4)peers=getSet(item.tile.sheet);
  const candidates=mixed(peers.filter(p=>p.w.key!==w.key));
  if(sentence)candidates.sort((a,b)=>Number(norm(w.ex).includes(norm(a.w.en)))-Number(norm(w.ex).includes(norm(b.w.en))));
  const options=mixed([item,...candidates.slice(0,3)]);
  const tiles=find&&item.tile;
  const choices=options.map((p,i)=>`<button data-pick="${escapeHtml(p.w.key)}" class="${tiles?'thumb':'option'}" ${tiles?'aria-label="选择图片 '+(i+1)+'"':''}>${tiles?tileImage(p.tile):escapeHtml(p.w.en)}</button>`).join('');
  const question=find?`<div class="audioTask">${speakBtn(sentence?w.ex:w.en)} <button class="link" data-hint>显示英文</button><b hidden>${escapeHtml(sentence?w.ex:w.en)}</b></div>`:'';
  const content=find&&!item.tile?renderMap(byId[id],'find'):(find?'':item.tile?`<div class="bigTile">${tileImage(item.tile)}</div>`:renderMap(byId[id],'name',item))+`<div class="${tiles?'chooseTiles':'chooseNames'}">${choices}</div>`;
  return narrow(head+`<div class="line"><h2>${sentence?'听句找图':find?'听词找图':'看图选词'}</h2><b>${n+1} / ${list.length}</b></div>
    <progress max="${list.length}" value="${n}"></progress>
    <div class="visualTask">${question}${content}<div id="vResult" aria-live="polite"></div></div>`);
}
function checkPicture(b){
  if(!drill||drill.locked)return;
  drill.locked=true;
  const target=drill.list[drill.n],w=target.w,ok=b.dataset.pick===w.key;
  document.querySelectorAll('[data-pick]').forEach(el=>{
    el.disabled=true;
    if(el.dataset.pick===w.key)el.classList.add('rightPick');
  });
  if(!ok){
    b.classList.add('badPick');drill.missed.add(target);
    state.progress[w.key]={level:0,due:Date.now()};
  }else{
    const old=state.progress[w.key]?.level||0;
    const level=Math.min(old+1,5);
    state.progress[w.key]={level,due:Date.now()+[1,3,7,14,30][level-1]*86400000};
  }
  state.visualSeen=[...new Set([...(state.visualSeen||[]),w.key])];
  save();
  $('#vResult').innerHTML=`<div class="line"><b class="${ok?'yes':'no'}">${ok?'答对了！':'你选的是 '+escapeHtml(book.get(b.dataset.pick).en)}</b>
    <button class="btn" data-vnext>${drill.n+1===drill.list.length?'看看成绩':'下一题'} ${icon('arrow')}</button></div>${wordRow(w)}`;
  speak($('#vResult .sound'));
  $('#vResult .line').scrollIntoView({block:'nearest'});
}
function nextVisual(){
  stopSpeech();
  main.innerHTML=visualRound(drill.id,drill.mode);
  window.scrollTo(0,0);
  playQuestion();
}
function playQuestion(){
  const audio=$('.audioTask .sound');
  if(audio)speak(audio);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const d=b.dataset;
  if('marks'in d){
    const hidden=$('.picture .map').classList.toggle('cleanPhoto');
    b.textContent=hidden?'显示标记，点图学词':'隐藏标记，看原图';
    b.setAttribute('aria-pressed',String(hidden));
  }
  if(d.thumb)openTile(b);
  if(d.shift)openTile(null,Number(d.shift));
  if('close' in d)$('#viewer').close();
  if('hint'in d){b.hidden=true;b.nextElementSibling.hidden=false}
  if(d.pick)checkPicture(b);
  if('vnext'in d){drill.n++;drill.locked=false;nextVisual()}
  if('retry'in d||'morepics'in d){beginVisual(drill.id,drill.mode,'retry'in d);nextVisual()}
});
document.addEventListener('keydown',e=>{
  if(!$('#viewer').open)return;
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();openTile(null,e.key==='ArrowRight'?1:-1)}
});
document.addEventListener('DOMContentLoaded',()=>{
  $('#viewer').addEventListener('close',()=>{stopSpeech();viewer?.origin?.focus({preventScroll:true})});
});
