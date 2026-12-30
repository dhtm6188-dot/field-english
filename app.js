'use strict';
const $ = s => document.querySelector(s);
const main = $('#main'), input = $('#q');
const paths = {
  demo:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4z',
  cards:'M7 6h14v15H7z M3 16V2h14 M11 11h6 M11 15h4',
  translate:'M3 7h17l-4-4M21 17H4l4 4',
  image:'M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M15 8h.01',
  grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  review:'M3 5v6h6 M3 11a9 9 0 1 1 2 7 M12 7v5l3 2',
  search:'M18.5 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16.5 16.5 22 22',
  sound:'M3 9h4l5-4v14l-5-4H3z M15.5 8.5a5 5 0 0 1 0 7 M18.5 5a9.5 9.5 0 0 1 0 14',
  arrow:'M4 12h16m-6-6 6 6-6 6', back:'M20 12H4m6-6-6 6 6 6',
  next:'m9 5 7 7-7 7', down:'m6 10 6 6 6-6',
  pin:'M6 3h12v18l-6-4-6 4z',check:'m5 12 4 4L20 5',
  plane:'m2 15 2-1 4 1 4-4-9-5 2-2 11 3 4-4q4-1 2 3l-4 4 2 10-2 2-4-9-5 5 1 4-2 1-2-5z',
  route:'M8 5H6a3 3 0 0 0 0 6h12a4 4 0 0 1 0 8h-4 M12 5a2 2 0 1 0-4 0 2 2 0 0 0 4 0 M14 19a2 2 0 1 0-4 0 2 2 0 0 0 4 0',
  list:'M4 6h.5M4 12h.5M4 18h.5M9 6h12M9 12h12M9 18h12',
};
function icon(name,n=18,fill=false){
  return `<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
}
const escapeHtml = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const senseLabel=english?{n:'noun',v:'verb',a:'adjective',r:'adverb'}:{n:'名词',v:'动词',a:'形容词',r:'副词'};
function dictCard(en,sid,zh){
  const key='dict:'+sid+':'+en;
  if(!book.has(key))book.set(key,{key,en,zh,lesson:'dict',note:senseLabel[sid.slice(-1)]+ui(' · 开放词网自动对齐，仅供查词参考',' · Automatic WordNet match. Check the context.')});
  return book.get(key);
}
// The supplemental dictionary is optional. Retain saved IDs for the next successful load.
const supplemental = typeof lexicon === 'undefined' ? null : lexicon;
const dictionaryNotice = supplemental ? '' : `<p class="small space" role="status">${ui('补充词典暂未加载，场景课程仍可使用。词典收藏已保留，刷新页面可重试。','The extra dictionary is unavailable. Scene lessons still work and saved entries are retained. Reload to retry.')}</p>`;
function hydrateDictionary(key){
  if(!key.startsWith('dict:'))return;
  const [,sid,en]=key.split(':');
  const row=supplemental?.get(en)?.find(([id])=>id===sid);
  if(row)dictCard(en,...row);
}
const sourceTitle=w=>w.lesson==='dict'?ui('开放词网','WordNet'):lessonTitle(byId[w.lesson]);
const lessonUrl=(id,i=0)=>'lesson/'+id+(i?'/p'+i:'');
const drillUrl=(id,i=0)=>'practice/'+id+(i?'/'+i:'');
// Keep browser progress saved before the brand change.
const storageKey='field-english.v1';
const state={saved:[],done:[],progress:{},accent:'US'};
let msgTimer, quiz, activeVoice, group='全部', localOnly=false;
function message(s){
  $('#toast').textContent=s;
  clearTimeout(msgTimer);
  msgTimer=setTimeout(()=>$('#toast').textContent='',2600);
}
try{Object.assign(state,JSON.parse(localStorage.getItem(storageKey)))}catch{localOnly=true}
for(const [oldKey,newKey] of movedKeys){
  state.saved=state.saved.map(k=>k===oldKey?newKey:k);
  if(state.progress[oldKey]){
    state.progress[newKey]??=state.progress[oldKey];
    delete state.progress[oldKey];
  }
}
state.saved=[...new Set(state.saved)];
[...state.saved,...Object.keys(state.progress)].forEach(hydrateDictionary);
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{localOnly=true}
  if(localOnly) message(ui('无法写入浏览器存储，记录只在本次打开时有效','Your browser can only keep progress for this session.'));
}
function stopSpeech(){
  if('speechSynthesis' in window) speechSynthesis.cancel();
  activeVoice?.classList.remove('playing');
  activeVoice=null;
}
function speak(el){
  stopSpeech();
  if(!('speechSynthesis' in window))return message(ui('当前浏览器不支持朗读','Speech playback is unavailable in this browser.'));
  const u=new SpeechSynthesisUtterance(el.dataset.spoken||el.dataset.say);
  u.lang='en-'+state.accent;
  const voices=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase()===u.lang.toLowerCase());
  u.voice=voices.find(v=>v.localService)||voices[0]||null;
  u.rate=.89;
  activeVoice=el;
  el.classList.add('playing');
  u.onend=u.onerror=e=>{
    if(activeVoice!==el)return;
    el.classList.remove('playing');
    activeVoice=null;
    if(e.error&&!['canceled','interrupted'].includes(e.error))message(ui('朗读失败，请检查设备英文语音包','Could not play audio. Check your device’s English voices.'));
  };
  speechSynthesis.speak(u);
}
const speakBtn = text=>`<button class="icon sound" aria-label="${ui('朗读','Play')} ${escapeHtml(text)}" data-say="${escapeHtml(text)}">${icon('sound',17)}</button>`;
function accent(){
  updatePartAccent(state.accent);
  document.querySelectorAll('.wordVoice').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.region===state.accent)));
  $('#accent').innerHTML=icon('sound',19)+(state.accent==='US'?ui('美音','US'):ui('英音','UK'))+icon('down',14);
}
$('#accent').onclick=()=>{
  stopSpeech();state.accent=state.accent==='US'?'GB':'US';accent();save();
  message(english?'Requested '+state.accent+' English. Available voices depend on your device.':'已请求使用'+(state.accent==='US'?'美式':'英式')+'英语，实际口音取决于设备');
};
accent();
$('#find').insertAdjacentHTML('afterbegin',icon('search',17));
function topNav(active){
  $('#nav').innerHTML=[['explore','grid','探索场景'],['atlas','image','看图认词'],['cards','cards','单词卡'],['saved','book','我的词本'],['review','review','今日复习']].map(([page,i,title])=>
  `<a href="#${page}" ${active===page?'class="active" aria-current="page"':''}>${icon(i)}${labelFor(title)}</a>`).join('')+
    `<a class="demoLink" aria-haspopup="dialog" href="docs/demo-zh.mp4">${icon('demo')}${ui('看演示','Watch demo')}</a>`;
}
const courseGroups=[...new Set(['全部','居家英语','生活图解','出行','生活',...coursePaths.keys(),'学习','社交','数字生活'])];
function adjacent(l){
  const route=coursePaths.get(l.group)||journey;
  const idx=route.indexOf(l.id);
  return idx<0?null:byId[route[idx+1]];
}
const btn=(href,title,light=false)=>`<a class="btn${light?' light':''}" href="#${href}">${title}</a>`;
const back=(href='explore',title='场景库')=>`<a class="back" href="#${href}">${icon('back')} ${labelFor(title)}</a>`;
const narrow=s=>'<div class="narrow">'+s+'</div>';
const done=l=>state.done.includes(l.id);
function cards(list){
  return '<div class="grid">'+list.map(l=>`<a class="card" href="#${l.group==='生活图解'||l.room?atlasUrl(l.id):lessonUrl(l.id)}">${art(l)}
    <div class="info"><div class="line"><h3>${lessonTitle(l)}</h3>${icon('next',16)}</div>
    <div class="meta"><span>${l.items.length} ${ui('条词卡','cards')}</span><i></i><span>${l.lines.length} ${ui('轮对话','exchanges')}</span><span class="category"><i></i>${labelFor(l.group)}</span></div></div>
    ${done(l)?`<span class="tag">${ui('已练习','Practiced')}</span>`:''}</a>`).join('')+'</div>';
}
function panoramaLink(){
  return `<div class="practiceLinks"><a class="panoramaLink" href="panorama.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/street-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('全景学英语 · 100 个场景','Explore 100 panoramas')}</strong>
    <small>${ui('点图练习 10,000 个学习点','Tap 10,000 spots to hear everyday English.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink dialogueLink" href="dialogue.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/rental-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('沉浸式对话 · 142 段','142 conversations')}</strong>
    <small>${ui('三档难度，六轮对话，逐轮复盘','Read, listen or speak. Six turns each.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink billsLink" href="bills.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/diner-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('在美国生活，这些英文账单和票据到底怎么看？','Reading US bills and receipts')}</strong>
    <small>${ui('40 张模拟票据 · 算应付金额、查重、开口问明细','40 sample documents. Read line items, check totals and question charges.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink formsLink" href="forms.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/immigration-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('在美国生活，这些英文表格到底怎么填？','How to fill out everyday US forms')}</strong>
    <small>${ui('32 张模拟表格 · 逐栏讲解、亲手填写和找错练习','32 interactive forms with field guides, mock profiles and error checks')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink signsLink" href="signs.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/parking-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('在美国生活，随处可见的英文标识都是什么意思？','Everyday signs in the US')}</strong>
    <small>${ui('8 类场所 · 256 张图牌，认标识，练应对','256 signs in 8 settings. Read the sign and decide what to do.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink numberLink" href="numbers.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/bakery-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('美国人日常生活中的数字到底怎么读？','Everyday numbers in the US')}</strong>
    <small>${ui('价格、时间、航班和单位 · 256 段对话，输入数字听读法','256 conversations, number dictation and a read-aloud tool')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink choicesLink" href="choices.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/airport-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('中国人最容易混淆的英语近义词','Which word fits?')}</strong>
    <small>${ui('look、see 还是 watch？50 组辨析 · 264 段对话','50 sets of easily confused words in 264 conversations')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink prepLink" href="prepositions.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/park-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('英语里的介词到底是怎么用的？','Prepositions in everyday English')}</strong>
    <small>${ui('看图辨方位和路线 · 12 个重点介词，240 段对话','12 prepositions, 240 exchanges and 20 illustrated routes')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink coreLink" href="core.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/market-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('美国人最常用的那些万能小词','Everyday verbs in American English')}</strong>
    <small>${ui('get、take、make 等 12 个动词 · 200 组对话','12 verbs, 200 conversations. One verb, many meanings.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink halfLink" href="half.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/backyard-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('美国人说话为什么总是说一半？','What goes unsaid in American English')}</strong>
    <small>${ui('省略句、半句话和言外之意 · 60 个表达，120 组对话','60 short lines in 120 conversations. What do they mean here?')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink listenLink" href="listen.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/subway-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('为什么单词都认识，<wbr>美国人说出来却听不懂？','Understanding spoken American English')}</strong>
    <small>${ui('连读、弱读、吞音与缩略 · 120 句美音精听','120 listening clips with transcripts and practice')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink repliesLink" href="replies.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/diner-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('美国人真实聊天中的高频口头禅和接话方式','Everyday American conversation')}</strong>
    <small>${ui('60 个表达 · 180 段对话 · 37 组辨析，听懂上一句，练习接下一句','60 expressions in 180 three-line conversations. Learn what to say next.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink tonesLink" href="tones.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/pizza-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('中国人天天说，<wbr>却不知道英语怎么说的那些话','One phrase, four ways')}</strong>
    <small>${ui('60 句中文 · 240 个情境，听出关系和语气的区别','60 Chinese phrases in 240 situations. Compare tone and intent.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink everydayLink" href="everyday.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/living-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('中国人最容易说错的生活英语','Everyday English for Chinese speakers')}</strong>
    <small>${ui('240 组表达对照 · 先想怎么说，再听对方怎么接','240 examples with explanations and replies')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink verbsLink" href="verbs.html?lang=${english?'en':'zh'}">
    <img src="assets/panorama/cafe-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('美国人每天都在说的短语动词','Everyday phrasal verbs')}</strong>
    <small>${ui('100 个短语 · 500 组对话 · 64 组用法辨析','100 verbs, 500 exchanges and 64 comparisons.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink subtextLink" href="dialogue.html?lang=${english?'en':'zh'}&group=subtext&level=beginner&quick=1">
    <img src="assets/panorama/park-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('美国生活中的潜台词 · 12 段','Reading between the lines · 12 conversations')}</strong>
    <small>${ui('同一句话，换个场景是什么意思？先猜一猜，再练怎么接话。','Try the same line in two situations, then practice your reply.')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink socialLink" href="dialogue.html?lang=${english?'en':'zh'}&group=social">
    <img src="assets/panorama/familymeal-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('美国生活中的人情世故 · 20 段','20 US social situations')}</strong>
    <small>${ui('朋友邀约、聚餐分账、委婉拒绝','Invitations, splitting the check and saying no')}</small></span>
    ${icon('arrow',22)}</a>
    <a class="panoramaLink problemLink" href="dialogue.html?lang=${english?'en':'zh'}&group=problems">
    <img src="assets/panorama/fastfood-sm.webp" alt="" width="160" height="80">
    <span><strong>${ui('生活小麻烦 · 10 段','10 everyday problems')}</strong>
    <small>${ui('外卖送错、航班取消、租房报修','Wrong orders, cancellations and repairs')}</small></span>
    ${icon('arrow',22)}</a></div>`;
}
function home(){
  const stage=journey.find(id=>!state.done.includes(id));
  const count=journey.filter(id=>state.done.includes(id)).length;
  return `<section class="hero">
    <div class="eyebrow">${icon('plane',19,true)} ${english?'GUIDED TRIP · '+journey.length+' STOPS':'主题路线 · '+journey.length+' 站'}</div>
    <h1>${ui('第一次去美国','First trip to the US')}</h1><p>${stage&&count?ui('下一站 · ','Next stop · ')+lessonTitle(byId[stage])+ui('　已练习 ',' · Completed ')+count+' / '+journey.length+ui(' 站',''):ui('从订机票到打车去住处，一路练习怎么说。','Practice everyday English with pictures, audio and Chinese translations. Follow the trip or pick a scene below.')}</p>
    <div class="flex">${btn('lesson/'+(stage||journey[0]),(stage?(count?ui('继续旅程','Continue'):ui('开始旅程','Start the trip')):ui('再练一次','Start again'))+icon('arrow'))}
    <a class="link" href="#route">${icon('route',20)} ${ui('查看路线','View stops')}</a></div>
  </section>
  ${panoramaLink()}
  <div class="roomRibbon"><a href="#atlas" class="link">${icon('image')} ${ui('家庭看图认词','Explore a home')}</a><div>${roomLinks()}</div></div>
  <div class="section filtersWrap"><div class="line shelfTop"><h2>${ui('场景库','Explore scenes')}<small>${lessons.filter(l=>group==='全部'||l.group===group).reduce((n,l)=>n+l.items.length,0).toLocaleString('en-US')} ${ui('条词卡','cards')}</small></h2><a class="link openAtlas" href="#atlas">${icon('image')}${ui('看图认词','Picture library')} ${icon('arrow',16)}</a></div>
  <div class="flex filters">${courseGroups.map(g=>`<button data-group="${g}" class="chip ${group===g?'active':''}" aria-pressed="${g===group}">${labelFor(g)}</button>`).join('')}</div></div>
  ${cards(lessons.filter(l=>group==='全部'||l.group===group))}`;
}
function route(){
  return narrow(back()+`<h1>${ui('第一次去美国','First trip to the US')}</h1><p class="muted">${ui('按行程选一站。完成该站的「先学这些」练习，就会在这里打勾。','Choose any stop. Finish its “Start here” cards to mark it complete.')}</p>
    <div class="tip">${ui('这是一条语言练习路线。出发前请核对自己的航班、证件和行李规定，机场流程以实际指示为准。','These are language exercises. Check your travel documents, flight and baggage rules before departure, and follow airport instructions.')}</div>
    <div class="panel">${journey.map((id,i)=>{
      const l=byId[id];return `<a class="step" href="#lesson/${id}"><span class="number">0${i+1}</span>${art(l)}<div>${lessonTitle(l)}<small>${ui(l.en,l.title)}</small></div>${done(l)?`<span class="tag">${ui('已练习','Practiced')}</span>`:''}${icon(done(l)?'check':'next')}</a>`;
    }).join('')}</div>`);
}
function bookmark(w){
  const saved=state.saved.includes(w.key);
  return `<button class="icon ${saved?'saved':''}" aria-label="${saved?ui('取消收藏','Unsave'):ui('收藏','Save')} ${escapeHtml(w.en)}" aria-pressed="${saved}" data-key="${escapeHtml(w.key)}">${icon('pin',20,saved)}</button>`;
}
function wordRow(w,source=false,expanded=false){
  const l=byId[w.lesson];
  return `<article class="word">
    <div class="line"><div class="flex">${w.tile&&!expanded?`<span class="smallTile">${tileImage(w.tile)}</span>`:''}<strong lang="en">${w.en}</strong>${speakBtn(w.en)}<span class="zh">${w.zh}</span></div>${bookmark(w)}</div>
    ${w.context?'<p class="small">'+contextFor(w)+'</p>':''}
    ${w.ex?`<p><button class="example" data-say="${escapeHtml(w.ex)}" lang="en">${w.ex} ${icon('sound',15)}</button></p>
    <div class="small">${w.cn}</div>`:''}${studyNote(w.note,w.lesson)}
    ${flashSectionLink(w)}
    ${source&&l?`<a class="link" href="#${lessonUrl(l.id,w.part)}">${lessonTitle(l)} · ${packTitle(l.packs[w.part])}${icon('next',14)}</a>`:''}</article>`;
}
function rows(list,source=false){return '<div class="panel">'+list.map(w=>wordRow(w,source)).join('')+'</div>'}
function challenge(l){
  const [task,line,zh,right,a,b,why]=challenges[l.id].split('|');
  const options=[right,a,b];
  const start=Math.floor(Math.random()*3);
  const order=[...options.slice(start),...options.slice(0,start)];
  return `<div class="panel word">
    <h3>${ui('这时候，你会怎么说？','What would you say?')}</h3><p>${ui(task,sceneEnglish[l.id].task)}</p>
    <div class="prompt"><strong lang="en">${line}</strong> ${speakBtn(line)}
      <details><summary class="small">${ui('查看中文','Show Chinese')}</summary>${zh}</details></div>
    ${order.map((o,i)=>`<button class="option" data-choice="${o===right}"><b>${'ABC'[i]}</b> ${o}</button>`).join('')}
    <div hidden role="status" class="tip result"><b></b>${ui(why,sceneEnglish[l.id].why)}<p>${right} ${speakBtn(right)}</p></div></div>
    <div class="flex section">${btn('practice/'+l.id,ui('练习词卡 ','Practice cards ')+icon('arrow'))}</div>`;
}
function packMenu(l,part){
  const items=l.packs[part].items;
  return `<div class="packMenu" aria-label="${ui('选择本课主题','Choose a topic')}">${l.packs.map((p,i)=>
    `<a href="#${lessonUrl(l.id,i)}" class="topic${i===part?' chosen':''}" ${i===part?'aria-current="page"':''}>${packTitle(p)} <small>${p.items.length}</small></a>`).join('')}</div>
    <div class="line packHead"><h3>${packTitle(l.packs[part])}</h3>
    ${btn(drillUrl(l.id,part),ui('练这组 · ','Practice · ')+items.length+ui(' 词 ',' cards ')+icon('arrow',16))}</div>
    ${rows(items)}`;
}
function lesson(l,tab){
  const part=/^p\d+$/.test(tab)&&l.packs[+tab.slice(1)]?+tab.slice(1):0;
  if(part)tab='';
  const hasPicture=!!pictureWords[l.id];
  const tabs=[['','场景词汇'],...(hasPicture?[['picture','看图认词']]:[]),['talk','情景对话'],['test','现场挑战']];
  const talk=tab==='talk', index=journey.indexOf(l.id);
  const mode=talk?`<div class="line"><p class="muted">${ui('先听对方说，再根据中文试着回答。','Listen to the first speaker. Try a reply, then compare it with the example.')}</p><button class="link" data-reveal>${ui('展开全部回答','Show all replies')}</button></div>
    ${l.lines.map(([them,zh,me,cn,context,w])=>`<div class="dialogue">
    ${context?'<h3 class="sub">'+contextFor(w)+'</h3>':''}
    <div class="bubble"><strong lang="en">${them}</strong> ${speakBtn(them)}<div class="small">${zh}</div></div>
    <div class="bubble mine"><div class="small">${ui('你 · ','You · ')}${cn}</div><button class="link" data-answer>${ui('查看参考回答','Sample reply')} ${icon('down',15)}</button><div hidden><strong lang="en">${me}</strong> ${speakBtn(me)}</div></div>
    ${w?`<div class="dialogNote" hidden><b>${w.en}</b> · ${w.zh} ${speakBtn(w.en)} ${bookmark(w)}${studyNote(w.note,w.lesson)}</div>`:''}
    </div>`).join('')}`:packMenu(l,part);
  const next=adjacent(l);
  const album=tab==='picture';
  return narrow(`<div class="line">${album?(l.room?back('room/'+l.room,rooms[l.room].title):back('atlas','看图认词')):l.path?back('group/'+encodeURIComponent(l.group),labelFor(l.group)+ui(' · 全部场景',' · All scenes')):back()}${index>=0?back('route',ui('赴美路线 · 第 ','US trip · Stop ')+(index+1)+ui(' 站','')):''}</div>
  ${album?`<section class="pictureTitle"><span class="small">${ui(l.en,l.title)}</span><h1>${lessonTitle(l)}</h1></section>`:`<section class="intro">${art(l)}<div><span class="small">${ui(l.en,l.title)}</span><h1>${lessonTitle(l)}</h1><p>${ui(l.goal,sceneEnglish[l.id].goal)}</p>
    <div class="flex"><span class="small">${l.items.length} ${ui('条词卡','cards')} · ${l.packs.length} ${ui('组','sets')} · ${l.lines.length} ${ui('轮对话','exchanges')}</span></div></div></section>`}
  <div class="tabs">${tabs.map(([name,title])=>
    `<a class="tab${(tab||'')===name?' active':''}" href="#lesson/${l.id}${name?'/'+name:''}">${labelFor(title)}</a>`).join('')}</div>
  ${tab==='picture'&&hasPicture?picture(l):tab==='test'?challenge(l):`${talk||!part?`<details class="tip" ${talk?'open':''}><summary><b>${ui('现场提示',talk?'Language tip':'Show a language tip')}</b>${!talk?ui('点开看本课用法',''):''}</summary>${ui(l.tip,englishTips[l.id])}</details>`:''}${mode}
  <div class="flex section">${talk?btn('lesson/'+l.id+'/test',ui('现场挑战 ','Try the challenge ')+icon('arrow')):part<l.packs.length-1?btn(lessonUrl(l.id,part+1),ui('下一组 · ','Next set · ')+packTitle(l.packs[part+1])):btn('lesson/'+l.id+'/talk',ui('练习对话 ','Try the dialogue ')+icon('arrow'))}
    ${next?btn('lesson/'+next.id,(l.path?ui('下一课 · ','Next lesson · '):ui('下一站 · ','Next stop · '))+lessonTitle(next),true):''}</div>`}`);
}
const savedWords=()=>state.saved.map(k=>book.get(k)).filter(Boolean);
function due(){
  return Object.keys(state.progress).map(k=>book.get(k)).filter(w=>w&&state.progress[w.key].due<=Date.now()).sort((a,b)=>state.progress[a.key].due-state.progress[b.key].due);
}
function collection(saved){
  const list=saved?savedWords():due(), n=Object.keys(state.progress).length;
  const title=saved?'我的词本':'今日复习';
  return narrow(`<div class="line space"><h1>${labelFor(title)} · ${list.length}</h1>${list.length?btn('practice/'+(saved?'saved':'review'),ui('开始练习 ','Start practice ')+icon('arrow')):''}</div>
  ${dictionaryNotice}
  ${saved?'':english?`<p class="space muted">Cards practiced: ${n}. Review intervals grow from 1 to 3, 7, 14 and 30 days. Missed cards come back once at the end of this round.</p>`:'<p class="space muted">已练过 '+n+' 个词。答对后按 1、3、7、14、30 天间隔复习，没想起来的词会在本轮再出现一次。</p>'}
  ${list.length?rows(list,true):`<div class="panel empty"><h2>${saved?ui('把想记的词放在一起','Save words for later'):n?ui('暂时没有到期的词','You’re all caught up'):ui('从第一个场景开始','Try your first scene')}</h2>
  <p class="muted">${saved?ui('点词条旁的书签图标，随时回来练习。','Use the bookmark beside any word to add it here.'):ui('练过的词会按复习时间出现在这里。','Cards will appear here when they are due for review.')}</p>${btn('explore',ui('探索场景','Explore'))}</div>`}`);
}
function startQuiz(id,part=0){
  const list=id==='saved'?savedWords():id==='review'?due():byId[id].packs[part].items.slice();
  for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
  quiz={id,part,list,initial:list.length,idx:0,revealed:false,missed:new Set(),listen:english};
}
function practice(id,part=0){
  if(!quiz||quiz.id!==id||quiz.part!==part)startQuiz(id,part);
  const {list,initial,idx,revealed,listen}=quiz;
  const l=byId[id], origin=l?lessonUrl(id,part):id, label=l?lessonTitle(l)+' · '+packTitle(l.packs[part]):id==='saved'?'我的词本':'今日复习';
  const head=back(origin,label);
  if(!initial)return narrow(head+`<p>${ui('暂无可练习的词。','No cards to practice yet.')}</p>`);
  if(idx===list.length){
    const next=l&&adjacent(l)?.id;
    return narrow(head+`<section class="panel empty"><h2>${ui('这一轮练完了','Round complete')}</h2><p>${english?`You recalled ${initial-quiz.missed.size} of ${initial} cards on your first try.`:`共练习 ${initial} 个词，第一次就想起了 ${initial-quiz.missed.size} 个。`}</p>
    <div class="flex">${l&&part&&l.packs[part+1]?btn(lessonUrl(id,part+1),ui('下一组 · ','Next set · ')+packTitle(l.packs[part+1])):next?btn('lesson/'+next,ui('下一站 · ','Next stop · ')+lessonTitle(byId[next])):btn('explore',ui('回到场景库','Explore more scenes'))}<button class="btn light" data-again>${id==='review'?ui('回到今日复习','Back to review'):ui('再练一轮','Practice again')}</button></div></section>`);
  }
  const w=list[idx];
  return narrow(head+`<div class="line"><b>${idx+1} / ${list.length} · ${sourceTitle(w)}</b><button class="link" data-mode>${ui('切换到','')}${listen?ui('看中文说英文','Use Chinese clues'):ui('听音辨义','Listen first')}</button></div>
    <progress value="${idx}" max="${list.length}"></progress><section class="panel quiz">
    <p class="muted">${listen?ui('听一听，这个词是什么意思？','Listen and repeat. Can you recognize the word or phrase?'):ui('先说出来，再核对答案','Say it in English before checking your answer.')}</p>
    <h2>${listen?speakBtn(w.en):w.zh}</h2>
    ${revealed&&w.tile?`<div class="answerTile">${tileImage(w.tile)}</div>`:''}${revealed?`<h3>${w.en} ${listen?w.zh:''} ${speakBtn(w.en)} ${bookmark(w)}</h3>${w.ex?`<p>${w.ex} ${speakBtn(w.ex)}</p><p class="small">${w.cn}</p>`:''}
    ${studyNote(w.note,w.lesson)}<div class="flex"><button class="btn light" data-rate="0">${ui('没想起来','Try again')}</button><button class="btn" data-rate="1">${ui('记住了 ','Got it ')}${icon('check')}</button></div>`:
    `<div class="flex"><button class="btn" data-flip>${ui('查看答案','Check answer')}</button></div>`}</section>`);
}
function scheduleReview(w,ok,retryDelay=0){
  const level=ok?Math.min(5,(state.progress[w.key]?.level||0)+1):0;
  const delay=ok?[1,3,7,14,30][level-1]*86400000:retryDelay;
  state.progress[w.key]={level,due:Date.now()+delay};
}
function rate(ok){
  if(!quiz?.revealed)return;
  const w=quiz.list[quiz.idx];
  if(!ok&&!quiz.missed.has(w.key)){quiz.list.push(w);quiz.missed.add(w.key)}
  scheduleReview(w,ok,quiz.idx<quiz.initial?0:600000);
  quiz.idx++;
  quiz.revealed=false;
  if(quiz.idx===quiz.list.length&&byId[quiz.id]&&!quiz.part&&!state.done.includes(quiz.id))state.done.push(quiz.id);
  save();repaintQuiz();
}
function repaintQuiz(){
  stopSpeech();
  main.innerHTML=practice(quiz.id,quiz.part);
  if(quiz.listen&&!quiz.revealed&&$('.quiz .sound'))speak($('.quiz .sound'));
}
const clean=s=>norm(s).replace(/['?!？。！.]/g,'').replace(/[\s-]+/g,'');
const lookup=[...(supplemental || [])].map(([en,senses])=>[en,clean(en),senses]);
const fields=words.map(w=>[w,[w.en,w.zh,w.ex,w.cn,w.note,w.context,...(w.extra||[]).flatMap(x=>[x.ex,x.cn,x.phrase,x.gloss]),byId[w.lesson].packs[w.part].title,topicNames[byId[w.lesson].packs[w.part].title]].filter(Boolean).map(clean)]);
function dictionarySearch(term){
  const exact=[],other=[];
  const cn=/[一-龥]/.test(term);
  for(const [en,key,senses] of lookup){
    if(!cn&&!key.includes(term))continue;
    const seen=new Set();
    for(const [sid,zh] of senses){
      if(cn&&!zh.includes(term))continue;
      const k=sid.slice(-1)+zh;
      if(seen.has(k))continue;
      seen.add(k);
      const exactMatch=cn?zh.split('、').includes(term):key===term;
      (exactMatch?exact:other).push([en,sid,zh]);
    }
  }
  return exact.concat(other.sort((a,b)=>a[0].length-b[0].length));
}
let matches={};
function results(kind,title){
  const section=matches[kind];
  const slice=section.data.slice(0,section.limit);
  const shown=kind==='dictionary'?slice.map(hit=>dictCard(...hit)):slice;
  return `<section id="${kind}"><h3 class="sub">${labelFor(title)} · ${section.data.length}</h3>
    ${kind==='dictionary'?`<p class="small space">${ui('由两个开放词网按词义自动匹配，可能缺少常用义或收录生僻义。请优先看上方场景用法。','Automatic matches between two wordnets can miss common meanings. Check the scene cards for everyday usage.')}</p>`:''}
    ${rows(shown,true)}${section.data.length>slice.length?`<button class="btn light more" data-more="${kind}">${ui('显示更多','Show more')}</button>`:''}</section>`;
}
const searchPhrases={
  foyer:'玄关 门厅 鞋柜 脱鞋 出门前找东西',porch:'玄关 门口 收件 快递',parlor:'客厅 起居室 打扫客厅',
  screen:'客厅 看电视 看电影 打游戏 电视遥控器',bedtime:'卧室 床铺 睡觉 铺床 整理床铺',wardrobe:'卧室 衣橱 梳妆 叠衣服',
  stove:'厨房 做饭 厨房电器 备菜',dining:'厨房 饭厅 洗碗 餐桌 收桌子',green:'阳台 浇花 养花 种菜 换盆 园艺',
  patio:'阳台 收衣服 晾衣服 打扫阳台',bench:'车库 修理 收拾工具',hobby:'车库 自行车打气 户外运动 露营装备',

  tools:'五金店 螺丝钉 拧螺丝 拧紧螺丝 锤子 工具箱',paint:'刷漆 补墙 装修',
  shirt:'衬衣 衣服的部位 衣领 袖口',jeans:'裤腿 改裤长 裤子 裤腰',shoes:'运动鞋 鞋带 鞋子磨脚',jacket:'外套 帽衫 拉链',
  vanity:'卫生间用品 洗漱用品 刷牙 洗手间',shower:'洗澡 浴室用品 浴巾',
  meat:'切肉 涮火锅 肉类 牛肉怎么切 买肉 肉馅',spice:'调料 调味料 香料 厨房调料 葱姜蒜',
  prep:'切菜 切丁 切丝 切肉片',utensils:'厨房用具 炒菜 做饭 炊具',laundry:'晾衣服 洗衣服 熨衣服',
  sewing:'缝衣服 缝扣子 针线活',exterior:'汽车零件 汽车部件 车灯',garage:'汽车维修 车尾 修车',
  tour:'租房子 看房子 房租多少钱 房源 合租找房',lease:'租房合同 签合同 租约续签 租房押金',
  repair:'漏水了 下水道堵了 找人修 水龙头漏水',moveout:'退押金 押金什么时候退 退房 搬家',
  clinic:'挂号 预约医生 看病 预约看病 找医生',symptoms:'看病 生病 不舒服 怎么描述症状 肚子疼',
  pharmacy:'买药 拿药 处方药 一天几次',billing:'医疗保险 看病费用 保险报销 医院账单',
  account:'办银行卡 开银行账户 银行卡开户',cash:'存钱 取钱 提款 存款 兑换零钱',
  payments:'汇款 汇钱 交房租 付账',cardhelp:'银行卡丢了 卡丢了 盗刷 银行卡被盗刷 多扣钱了 这笔钱我没刷过',
  rental:'租辆车 租车保险 提车',road:'开车 道路标志 交通标志 路牌 方向盘',fuel:'加汽油 找车位 停车场',
  breakdown:'车坏了 爆胎 抛锚 撞车 出车祸',interview:'找工作 求职 招聘 面试自我介绍',
  onboarding:'第一天上班 报到 新员工',meeting:'工作汇报 周会 开会发言',handoff:'休假 请病假 换班',
  welcome:'新生入学 大学报到 迎新',dorm:'寝室 宿舍分配 室友太吵',enroll:'抢课 退课 课程满了',
  clubs:'加入社团 校园活动 饭卡',mentor:'套磁 发邮件给导师 开题 找导师 选导师',
  analysis:'计量经济学 数据分析 回归分析 数据清洗',conference:'组会 学术会议 做报告 参会',
  revision:'回复审稿意见 返修 审稿回复 大修 小修 投期刊'
};
function search(){
  const raw=clean(input.value);
  const term=raw.replace(/(用|的)?(英文|英语)?怎么(说|讲|读|写)$/,'').replace(/^(一个|一根|一颗|一只)/,'')||raw;
  if(!term)return render(false);
  stopSpeech();drill=null;topNav('');
  const hits=fields.filter(([,f])=>f.some(v=>v.includes(term))).map(([w])=>w);
  const rank=w=>[w.en,w.zh].some(v=>clean(v)===term)?0:clean(w.en+w.zh).includes(term)?1:2;
  hits.sort((a,b)=>rank(a)-rank(b));
  const found=lessons.filter(l=>[searchPhrases[l.id]||'',l.title,l.en,l.goal,l.lines.flat().filter(v=>typeof v==='string').join(' '),l.tip,l.group,labelFor(l.group),sceneEnglish[l.id].goal,challenges[l.id].split('|')[0]].some(v=>clean(v).includes(term))||hits.some(w=>w.lesson===l.id));
  const direct=found.filter(l=>searchPhrases[l.id]?.split(' ').some(phrase=>clean(phrase)===term)||clean(labelFor(l.group))===term||clean(l.en)===term||clean(l.group)===term||clean(l.title)===term);
  const related=found.filter(l=>!direct.includes(l));
  const dictionary=dictionarySearch(term);
  matches={scene:{data:hits,limit:10},dictionary:{data:dictionary,limit:12}};
  main.innerHTML=`<div class="line space"><h2>${ui('搜索结果','Search results')}</h2><button class="link" data-exit>${ui('退出搜索','Close search')}</button></div>
    ${dictionaryNotice}
    ${direct.length?cards(direct):''}
    ${!found.length&&!dictionary.length?`<div class="panel empty">${ui('没有找到结果。试试“托运”“碗”或 pickup。','No matches. Try “bowl”, “pickup” or “check a bag”.')}</div>`:''}
    ${narrow((hits.length?results('scene','场景词卡'):'')+(dictionary.length?`<details class="lex" ${hits.length?'':'open'}><summary>${english?'WordNet · '+dictionary.length+' matches':'开放词网 · '+dictionary.length+' 条补充释义'}</summary>${results('dictionary','查词结果')}</details>`:''))}
    ${related.length?`<h3 class="sub">${ui('相关场景','Related scenes')}</h3>`+cards(related):''}`;
  window.scrollTo(0,0);
}
function render(reset=true){
  stopSpeech();
  const [page,id,tab,marker]=location.hash.slice(1).split('/');
  if($('#viewer').open)$('#viewer').close();
  if(page!=='visual')drill=null;
  if(page!=='practice')quiz=null;
  if(page==='explore'||!page)group='全部';
  if(reset){input.value='';window.scrollTo(0,0)}
  const special=['saved','review'];
  const album=['atlas','deck','visual','room'].includes(page)||tab==='picture';
  topNav(page==='cards'?'cards':album?'atlas':special.includes(page)?page:page==='practice'&&special.includes(id)?id:'explore');
  if(page==='cards'){
    const c=cardChapters.get(id);
    const pos=Number(tab)-1;
    main.innerHTML=c?visitFlashCard(c,Number.isInteger(pos)&&pos>=0&&pos<c.cards.length?pos:0):flashLibrary();
  }
  else if(page==='atlas')main.innerHTML=gallery();
  else if(page==='room'&&Object.hasOwn(rooms,id))main.innerHTML=roomPage(id);
  else if(page==='deck'&&Object.hasOwn(deckTitles,id)){
    main.innerHTML=deck(id);
    const thumb=main.querySelectorAll('[data-thumb]')[Number(tab)-1];
    if(thumb)openTile(thumb,0,false);
  }
  else if(page==='visual'&&(Object.hasOwn(maps,id)||Object.hasOwn(deckTitles,id)||Object.hasOwn(rooms,id))&&(['find','name'].includes(tab)||(tab==='sentence'&&(Object.hasOwn(deckTitles,id)||Object.hasOwn(rooms,id))))){
    main.innerHTML=visualRound(id,tab);
    if(!drill.locked)playQuestion();
  }
  else if(page==='lesson'&&Object.hasOwn(byId,id)){
    main.innerHTML=lesson(byId[id],tab);
    if(tab==='picture'&&marker){
      const spot=main.querySelectorAll('[data-spot]')[Number(marker)-1];
      if(spot){
        identifySpot(spot);
        $('#identified').scrollIntoView({block:'nearest'});
      }
    }
  }
  else if(page==='practice'&&(Object.hasOwn(byId,id)||special.includes(id)))main.innerHTML=practice(id,byId[id]?.packs[Number(tab)]?Number(tab):0);
  else if(page==='group'){
    group=courseGroups.find(g=>encodeURIComponent(g)===id)||'全部';
    main.innerHTML=home();
    $('.filtersWrap').scrollIntoView({block:'start'});
  }
  else if(page==='route')main.innerHTML=route();
  else if(special.includes(page))main.innerHTML=collection(page==='saved');
  else main.innerHTML=home();
}
function identifySpot(b){
  document.querySelectorAll('.spot').forEach(el=>el.classList.toggle('current',el===b));
  $('#identified').innerHTML=wordRow(book.get(b.dataset.spot));
}
function answer(b){
  b.hidden=true;b.nextElementSibling.hidden=false;
  const note=b.closest('.dialogue').querySelector('.dialogNote');
  if(note)note.hidden=false;
}
const tour=$('#tour'),film=$('#tour video');
$('#tourName').textContent=ui('这怎么说？ · 60 秒演示','How Do You Say It? · 60 seconds');
$('#closeTour').ariaLabel=ui('关闭演示','Close video');
$('#closeTour').onclick=()=>tour.close();
tour.addEventListener('click',e=>{
  if(e.target!==tour)return;
  const r=tour.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)tour.close();
});
tour.addEventListener('close',()=>film.pause());
window.addEventListener('pagehide',()=>film.pause());
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;
  if(b.matches('a.demoLink')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&tour.showModal){
    e.preventDefault();
    stopSpeech();
    if(!film.hasAttribute('src'))film.src=b.href;
    if(film.ended)film.currentTime=0;
    tour.showModal();
    film.play().catch(()=>{}); // Native controls remain available if autoplay is restricted.
    return;
  }
  if(b.matches('a')){
    if(b.getAttribute('href')?.startsWith('#')&&b.hash===location.hash){e.preventDefault();render()}
    return;
  }
  const d=b.dataset;
  if(d.more){
    matches[d.more].limit+=20;
    $('#'+d.more).outerHTML=results(d.more,d.more==='scene'?'场景词卡':'查词结果');
  }
  if(d.spot){
    identifySpot(b);
    speak($('#identified .sound'));
  }
  if(d.choice){
    const right=d.choice==='true';
    document.querySelectorAll('.option').forEach(el=>{
      el.disabled=true;
      if(el.dataset.choice==='true')el.classList.add('correct');
    });
    if(!right)b.classList.add('wrong');
    $('.result b').textContent=right?ui('答对了！','Correct! '):ui('再看一下语境','Check the situation. ');
    $('.result').hidden=false;
    $('.result').scrollIntoView({block:'nearest'});
  }
  if(d.say){
    if(d.region&&d.region!==state.accent&&['US','GB'].includes(d.region)){
      state.accent=d.region;accent();save();
    }
    speak(b);
  }
  if(d.group){
    group=d.group;
    history.replaceState(null,'','#group/'+encodeURIComponent(group));
    main.innerHTML=home();
  }
  if(d.key){
    const remove=state.saved.includes(d.key);
    state.saved=remove?state.saved.filter(k=>k!==d.key):[d.key,...state.saved];
    message(remove?ui('已移出词本','Removed from Saved'):ui('已加入词本','Added to Saved'));save();
    if(location.hash==='#saved'&&!input.value)render(false);
    else document.querySelectorAll('[data-key]').forEach(el=>{
      if(el.dataset.key===d.key)el.outerHTML=bookmark(book.get(d.key));
    });
  }
  if('exit'in d)render();
  if('answer'in d){answer(b);if(!document.querySelector('[data-answer]:not([hidden])'))$('[data-reveal]').hidden=true}
  if('reveal'in d){document.querySelectorAll('[data-answer]').forEach(answer);b.hidden=true}
  if('flip'in d){quiz.revealed=true;repaintQuiz()}
  if('mode'in d){quiz.listen=!quiz.listen;quiz.revealed=false;repaintQuiz()}
  if(d.rate)rate(d.rate==='1');
  if('again'in d){
    const id=quiz.id;
    if(id==='review'){location.hash='review';return}
    startQuiz(id,quiz.part);repaintQuiz();
  }
});
input.addEventListener('input',search);
document.addEventListener('keydown',e=>{
  if(tour.open)return;
  if(e.key==='Escape'&&input.value){render();input.blur()}
  if(e.key==='/'&&!$('#viewer').open&&document.activeElement!==input){e.preventDefault();input.focus()}
});
window.addEventListener('hashchange',()=>render());
render();
