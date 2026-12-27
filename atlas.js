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
const roomLinks=active=>Object.entries(rooms).map(([id,{title}])=>`<a href="#room/${id}" class="${id===active?'here':''}">${labelFor(title)}</a>`).join('');
const roomForDeck=id=>Object.keys(rooms).find(k=>rooms[k].sets.includes(id));
const roomSample={wayout:6,doorstep:8,carry:1,lounge:0,media:2,cosy:17,sleep:11,storage:0,night:6,cook:4,tableware:13,pantry:1,garden:0,outdoors:3,plants:7,workbench:1,gear:0,shed:4};
function roomShelf(){
  return `<div class="line space"><h2>${ui('走进家里的六个空间','Six rooms at home')}</h2><small class="muted">${ui('12 张场景图 · 450 张物品卡','12 scenes · 450 picture cards')}</small></div>
    <div class="houseShelf">${Object.entries(rooms).map(([key,r])=>`<a href="#room/${key}" class="card">${art(byId[r.scenes[0]])}<div class="info"><div class="line"><h3>${labelFor(r.title)}</h3>${icon('next',15)}</div><div class="meta">${ui('75 张物品卡','75 picture cards')}</div></div></a>`).join('')}</div>
    <div class="homeActions">${['moves','chores'].map((sheet,i)=>`<a href="#deck/${sheet}">${tileImage({sheet,slot:i?6:4})}<span><small>${ui('看动作学短语 · 12 张','12 action cards')}</small><b>${labelFor(roomDecks[sheet])}</b></span>${icon('arrow')}</a>`).join('')}</div>`;
}
function roomPage(id){
  const r=rooms[id];
  const list=r.scenes.map(s=>byId[s]);

  return narrow(back('atlas','看图认词')+`<div class="roomTabs">${roomLinks(id)}</div>
    <div class="line space"><h1>${labelFor(r.title)}</h1><span class="small">${ui('2 个场景 · 75 张物品卡','2 scenes · 75 picture cards')}</span></div>
    <div class="roomPair">${list.map(l=>`<a class="card" href="#${atlasUrl(l.id)}">${art(l)}<div class="info"><h3>${lessonTitle(l)}</h3><div class="meta">${maps[l.id].length} ${ui('处标记','picture labels')}</div></div></a>`).join('')}</div>
    <h3 class="roomHeading">${ui('挑一组物品练习','Choose a set')}</h3>
    <div class="roomSets">${r.sets.map(k=>`<a href="#deck/${k}">${tileImage({sheet:k,slot:roomSample[k]})}<div><b>${labelFor(roomDecks[k])}</b><small>${ui('25 张图卡','25 cards')}</small></div></a>`).join('')}</div>
    <div class="line roomHeading"><h3>${ui('看动作学短语','Everyday actions')}</h3><a class="link" href="#visual/${id}/sentence">${ui('听句找图','Listen to sentences')} ${icon('arrow')}</a></div>
    ${thumbnails(getSet(id))}
    <p class="small">${ui('先说说图里的人在做什么，再点图片听例句。','Describe the action, then tap a picture to hear a sentence.')}</p>`);
}
function gallery(){
  const attempted=new Set(illustratedWords.filter(w=>state.progress[w.key]).map(objectKey).filter(Boolean)).size;
  const tileSections=[['今天的动作','actions'],['五金工具','hardware'],['洗漱用品','bathroom'],['衣物鞋帽','closet'],['肉类与切法','butcher'],['香料调味','spices'],['汽车零件','automotive']];
  return `<section class="albumHead"><div><div class="eyebrow">${ui('图解生活','VISUAL PRACTICE')}</div><h1>${ui('看图认词','Picture library')}</h1>
    <p class="muted">${ui('点图听发音，再试试看图选词、听词找图或听句找图。','Tap a picture to hear a word. Then match pictures with words or spoken sentences.')}</p></div>
    <details class="coverage"><summary>${ui('已收录','Illustrated')} <b>${objectKeys.size.toLocaleString('en-US')}</b> / 3,000 ${ui('种物品','objects')}</summary>
      <p>${english?`You’ve practiced ${attempted} objects. The count includes ingredients and parts, combines common aliases and excludes actions.`:`你已练过 ${attempted} 种。收录数合并相同物品和常见别名，含食材与部件，动作另算。`} <a href="https://dhtm6188-dot.github.io/field-english/pictures.html">${ui("查看待补清单，参与配图","Help illustrate the next objects")}</a></p></details></section>
    <div class="line space"><h2>${ui('运动、露营与消费','Sports, dining and shopping')}</h2></div>
    <div class="errandScenes">${cards(weekendIds.map(id=>byId[id]))}</div>
    ${collectionRow(sportCovers,ui('健身与户外','Fitness and outdoors'),'activeSets dailySets freshSets')}
    ${collectionRow(diningCovers,ui('点菜与购物','Dining and shopping'),'activeSets dailySets freshSets')}
    ${collectionRow(repairCovers,ui('工具与家居维修','Tools and repairs'),'activeSets freshSets')}
    ${collectionRow(schoolCovers,ui('校园与社团','Campus and clubs'),'activeSets freshSets')}
    <div class="line space"><h2>${ui('出门办事','Everyday errands')}</h2></div>
    <div class="errandScenes">${cards(fieldTripIds.map(id=>byId[id]))}</div>
    ${collectionRow(transitCovers,ui('交通出行与汽车','Travel and vehicles'),'weekSets freshSets')}
    ${collectionRow(familyCovers,ui('就医、育儿与养宠','Health, kids and pets'),'weekSets dailySets freshSets')}
    ${collectionRow(officeCovers,ui('办公与电子设备','Office and tech'),'weekSets freshSets')}
    ${collectionRow(pantryCovers,ui('食材、调味与肉柜','Groceries and seasonings'),'pantrySets freshSets')}
    ${collectionRow(closetCovers,ui('居家收纳与穿搭','Storage and clothing'),'pantrySets dailySets freshSets')}
    ${collectionRow(householdCovers,ui('洗护、家务与厨房','Bath, home and kitchen'),'householdSets freshSets')}
    ${collectionRow(freshCovers,ui('吃穿出行与护理','Meals and daily life'),'freshSets')}
    ${collectionRow(dailyCovers,ui('每天都用得上','Everyday essentials'),'dailySets')}
    ${roomShelf()}
    ${collectionRow(foodCovers,ui('买菜与点餐','Groceries and café orders'))}
    <div class="line space"><h2>${ui('更多单图卡','More picture sets')}<small>${ui('166 张','166 cards')}</small></h2>${btn('visual/actions/find',ui('听动作找图 ','Try a listening quiz ')+icon('arrow'))}</div>
    <div class="tileSets">${tileSections.map(([name,sheet])=>`<a href="#deck/${sheet}"><div>${tileImage({sheet,slot:({actions:13,hardware:0,bathroom:6,closet:3,butcher:8,spices:11,automotive:0})[sheet]})}</div><b>${labelFor(name)}</b><small>${getSet(sheet).length} ${ui('张','cards')}</small></a>`).join('')}</div>
    ${visualThemes.map(([label,ids])=>`<div class="line section"><h2>${labelFor(label)}</h2></div>
    <div class="grid">${ids.split(' ').map(id=>`<a class="card" href="#${atlasUrl(id)}">${art(byId[id],true)}<div class="info"><h3>${lessonTitle(byId[id])}</h3><div class="meta">${maps[id].length} ${ui('处可点','labels')}${tileSets[id].length?' · '+tileSets[id].length+ui(' 张单图',' cards'):''}</div></div></a>`).join('')}</div>`).join('')}`;
}
function collectionRow(covers,title,extra=''){
  const sets=Object.entries(covers).map(([sheet,slot])=>({sheet,slot,count:getSet(sheet).length}));
  const total=sets.reduce((n,s)=>n+s.count,0);
  return `<div class="line space"><h2>${title}<small>${total} ${ui('张','cards')}</small></h2></div>
    <div class="foodSets ${extra}">${sets.map(({sheet,slot,count})=>`<a href="#deck/${sheet}">${tileImage({sheet,slot})}<div><b>${deckTitles[sheet]}</b><small>${count} ${ui('张图卡','cards')}</small></div></a>`).join('')}</div>`;
}
const sportCovers={courts:15,training:3,winterplay:4,backcountry:2,waterside:1,yardgear:8};
const diningCovers={atdiner:14,mains:4,dimsum:0,dessertcase:13,storefront:0,paydesk:3};
const repairCovers={toolbench:0,renovate:7,fastenfix:2,housefix:11};
const schoolCovers={schoolday:4,scienceclass:0,studioarts:3,craftroom:13};
const transitCovers={streetcars:3,workfleet:1,autocare:6,tripgear:2,railair:2,waterways:0,roadsigns:3,bikefix:10};
const familyCovers={examroom:1,recovery:22,nursery:14,familykit:11,petgoods:6,parkday:2};
const officeCovers={computerkit:0,avstudio:0,desktools:2,workdevices:10};
const pantryCovers={condiments:0,bakepantry:14,grains:10,produceaisle:16,fruitstand:3,meatcuts:1,seafood:0,dairycase:2};
const closetCovers={stow:3,organize:3,bedlinen:20,outfit:3,accessories:18,fasteners:21};
const householdCovers={bathline:0,washroom:6,cosmetics:4,laundryday:7,scrub:4,carehome:1,wraps:0,refills:2,hotcook:0,knifeprep:3,bakeware:4,brewcup:3};
const freshCovers={bakery:0,quickmeal:0,homemeal:1,market:20,snacks:20,commute:0,dress:6,carekit:4};
const dailyCovers={groom:0,tidy:5,packed:4,digital:0,errands:0,supplies:3};
const foodCovers={fruit:0,veg:3,groceries:21,cafe:13};
const deckTitles={...roomDecks,
  ...Object.fromEntries(Object.entries(communityTopics).map(([id,title])=>[id,labelFor(title)])),
  groom:ui('洗漱与护理','Personal care'),tidy:ui('洗衣与清洁','Laundry and cleaning'),
  packed:ui('厨房与打包','Kitchen and takeout'),digital:ui('手机与电脑','Phones and computers'),
  errands:ui('购物与出行','Errands and transit'),supplies:ui('学习与办公','School and office'),
  fruit:ui('新鲜水果','Fruit'),veg:ui('蔬菜与菌菇','Vegetables and fungi'),groceries:ui('日常食材','Pantry staples'),cafe:ui('咖啡与早餐','Café and breakfast'),actions:'今天的动作',hardware:'五金工具',bathroom:'洗漱用品',closet:'衣物鞋帽',butcher:'肉类与切法',spices:'香料调味',automotive:'汽车零件'};
function getSet(id){
  if(Object.hasOwn(rooms,id))return rooms[id].scenes.flatMap(s=>tileSets[s].filter(p=>isMotion(p.tile)));
  return Object.hasOwn(deckTitles,id)?words.filter(w=>w.tile?.sheet===id).sort((a,b)=>a.tile.slot-b.tile.slot).map(w=>({w,tile:w.tile})):visualSet(id);
}
const setTitle=id=>labelFor(rooms[id]?.title||deckTitles[id]||lessonTitle(byId[id]));
const setUrl=id=>Object.hasOwn(rooms,id)?'room/'+id:Object.hasOwn(deckTitles,id)?'deck/'+id:atlasUrl(id);
const trainButtons=id=>`<div class="flex atlasBtns">${btn('visual/'+id+'/name',ui('看图选词 ','Match words ')+icon('arrow',16))}${btn('visual/'+id+'/find',icon('sound',16)+ui(' 听词找图','Match audio'),true)}${Object.hasOwn(deckTitles,id)?btn('visual/'+id+'/sentence',ui('听句找图','Match sentences'),true):''}</div>`;
function deck(id){
  const list=getSet(id);
  const room=roomForDeck(id);
  return narrow((room?back('room/'+room,rooms[room].title):back('atlas','看图认词'))+`<div class="line"><h1>${labelFor(deckTitles[id])}</h1>${trainButtons(id)}</div><p class="muted subline">${ui('先试着说英文，再点图听答案。点开后可以切换上一张、下一张。','Name each item aloud, then tap it to hear the answer. Use Previous and Next to browse.')}</p>${thumbnails(list)}`);
}
function thumbnails(list){
  return `<div class="thumbs ${['actions','moves','chores'].includes(list[0].tile.sheet)?'motion':''}">${list.map(({w,tile},i)=>`<button class="thumb" data-thumb="${escapeHtml(w.key)}" aria-label="${ui('查看第 ','Picture ')}${i+1}${ui(' 张图','')}" ><span class="num">${i+1}</span>${tileImage(tile)}</button>`).join('')}</div>`;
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
  dialog.innerHTML=`<div class="line modalHead"><b>${sourceTitle(w)} · ${viewer.index+1} / ${list.length}</b><button class="icon" data-close aria-label="${ui('关闭','Close')}" >×</button></div>
    <div class="bigTile">${tileImage(w.tile)}</div>${wordRow(w,false,true)}
    <div class="line modalFoot"><button class="btn light" data-shift="-1">${icon('back',16)}${ui('上一张','Previous')}</button>
    <button class="btn" data-shift="1">${ui('下一张','Next')}${icon('arrow',16)}</button></div>`;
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
    return `<button class="spot" ${pos} ${data}="${escapeHtml(w.key)}" aria-label="${ui('图中第 ','Spot ')}${index+1}${ui(' 个位置','')}" >${index+1}</button>`;
  }).join('')}</div>`;
}
function picture(l){
  const list=tileSets[l.id];
  return `<div class="line pictureBar"><button class="link" data-marks aria-pressed="false">${ui('隐藏标记，看原图','Hide markers')}</button>${trainButtons(l.id)}</div>
    <div class="panel picture">${renderMap(l)}<div id="identified" aria-live="polite"><div class="word">${english?`Name an item, then tap one of the ${maps[l.id].length} numbers to check.`:`试着说英文，点图上 ${maps[l.id].length} 个数字核对。`}</div></div></div>
    ${[true,false].map(motion=>{const part=list.filter(p=>isMotion(p.tile)===motion);return part.length?`<h3 class="sub">${motion?ui('看动作学短语','Actions'):ui('看图认物','Objects')} · ${part.length}</h3>${thumbnails(part)}`:''}).join('')}
    <div class="line section">${btn('atlas',ui('更多图解','More pictures'),true)}${btn('lesson/'+l.id+'/talk',ui('练习对话 ','Try the dialogue ')+icon('arrow'))}</div>`;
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
    return narrow(head+`<div class="panel empty"><h2>${ui('答对','Correct')} ${n-missed.length} / ${n}</h2>
      <p>${missed.length?ui('答错的词已加入今日复习。','Missed cards are ready in Review.'):ui('这轮全部答对了！','You got every one right!')}</p>
      <div class="flex">${missed.length?`<button class="btn" data-retry>${ui('重练错题','Retry missed cards')}</button>`:''}<button class="btn light" data-morepics>${ui('再来一轮','Another round')}</button>${btn('atlas',ui('回到图解','Back to pictures'),true)}</div>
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
  const choices=options.map((p,i)=>`<button data-pick="${escapeHtml(p.w.key)}" class="${tiles?'thumb':'option'}" ${tiles?'aria-label="'+ui('选择图片 ','Choose picture ')+(i+1)+'"':''}>${tiles?tileImage(p.tile):escapeHtml(p.w.en)}</button>`).join('');
  const question=find?`<div class="audioTask">${speakBtn(sentence?w.ex:w.en)} <button class="link" data-hint>${ui('显示英文','Show text')}</button><b hidden>${escapeHtml(sentence?w.ex:w.en)}</b></div>`:'';
  const content=find&&!item.tile?renderMap(byId[id],'find'):(find?'':item.tile?`<div class="bigTile">${tileImage(item.tile)}</div>`:renderMap(byId[id],'name',item))+`<div class="${tiles?'chooseTiles':'chooseNames'}">${choices}</div>`;
  return narrow(head+`<div class="line"><h2>${sentence?ui('听句找图','Match sentences'):find?ui('听词找图','Match audio'):ui('看图选词','Match words')}</h2><b>${n+1} / ${list.length}</b></div>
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
  $('#vResult').innerHTML=`<div class="line"><b class="${ok?'yes':'no'}">${ok?ui('答对了！','Correct!'):ui('你选的是 ','You chose ')+escapeHtml(book.get(b.dataset.pick).en)}</b>
    <button class="btn" data-vnext>${drill.n+1===drill.list.length?ui('看看成绩','See results'):ui('下一题','Next')} ${icon('arrow')}</button></div>${wordRow(w)}`;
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
    b.textContent=hidden?ui('显示标记，点图学词','Show markers'):ui('隐藏标记，看原图','Hide markers');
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
  const dialog=$('#viewer');
  dialog.addEventListener('close',()=>{stopSpeech();viewer?.origin?.focus({preventScroll:true})});
  if('closedBy' in dialog)return;
  // The dialog is the target for both backdrop clicks and clicks on its inner padding.
  const onBackdrop=e=>{
    if(e.target!==dialog)return false;
    const r=dialog.getBoundingClientRect();
    return e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom;
  };
  let startedOutside=false;
  dialog.addEventListener('pointerdown',e=>{startedOutside=onBackdrop(e)});
  dialog.addEventListener('pointercancel',()=>{startedOutside=false});
  dialog.addEventListener('click',e=>{
    if(startedOutside&&onBackdrop(e))dialog.close();
    startedOutside=false;
  });
});
