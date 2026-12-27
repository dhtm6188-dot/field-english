// Read-only views share the course's card keys, pronunciation, bookmarks and review queue.
const chapterName=c=>ui(c.zh,c.en);
const flashLink=w=>objectKey(w)&&cardLocations.get(objectKey(w));
const flashHref=(c,pos)=>'#cards/'+c.id+'/'+(pos+1);
const flashPosition=c=>Math.min(c.cards.length-1,Math.max(0,Number(state.cardPositions?.[c.id])||0));
const flashSectionLink=w=>{
  if(!w.tile&&!pictureWords[w.lesson]?.some(([name])=>name===w.en))return '';
  const item=flashLink(w);
  return item?`<a class="link readCard" href="#${item.url}">${icon('cards',16)} ${ui('单词卡','Flashcard')} ${icon('next',14)}</a>`:'';
};
function cardImage(w){
  if(w.tile)return tileImage(w.tile);
  const [,x,y]=pictureWords[w.lesson].find(([en])=>w.en===en);
  return `<div class="wordScene">${art(byId[w.lesson],true)}<i style="left:${x}%;top:${y}%"></i></div>`;
}
function reviewedCount(c){
  return c.cards.filter(item=>state.progress[item.w.key]?.level>0).length;
}
function flashLibrary(){
  const last=cardChapters.get(state.lastChapter);
  const start=last||cardChapters.get('sports');
  const resume=last?ui('继续学习','Continue'):ui('开始学习','Start');
  const covers=[['basketball','tennis racket','dumbbells'],['shopping cart','receipt','gift card'],
    ['dragon fruit','avocado','eggplant'],['hamburger','dumplings','bubble tea'],['bowl','chopsticks','pressure cooker'],
    ['bread','eggs','almond'],['luggage cart','city bus','train ticket'],['hoodie','jeans','baseball cap'],
    ['sofa','armchair','closet'],['shampoo','electric toothbrush','towel'],['detergent','bucket','mop'],
    ['thermometer','first aid kit','wheelchair'],['sedan','tire','gas cap'],['tent','binoculars','backpack'],
    ['bicycle','bike helmet','bike pump'],['claw hammer','cordless drill','toolbox'],['pencil','printer','office chair'],
    ['school uniform','globe','textbook'],['headphones','camera','tablet'],['piggy bank','debit card','coins'],
    ['stamp','cardboard box','envelope'],['stroller','baby bottle','rubber duck'],['dog','kitten','goldfish'],
    ['rose','sunflower','tulip'],['grand piano','violin','saxophone'],['palette','crayon','ball of yarn'],
    ['Christmas tree','red envelope','wedding ring']];
  const topics=[...cardChapters.values()].map((c,i)=>{
    const pictures=c.cards.filter(a=>a.w.tile);
    const featured=[];
    for(const key of covers[i]||[]){
      const a=pictures.find(p=>norm(p.w.en)===key.toLowerCase());
      if(a)featured.push(a);
    }
    for(const a of pictures){
      if(featured.length===3)break;
      if(!featured.includes(a))featured.push(a);
    }
    const studied=reviewedCount(c);
    return `<a class="flashTopic" href="${flashHref(c,flashPosition(c))}">
      <div class="flashStack" aria-hidden="true">${featured.map(a=>'<span>'+tileImage(a.w.tile)+'</span>').join('')}</div>
      <div class="topicFoot"><div><h2>${chapterName(c)}</h2><small>${c.cards.length} ${ui('张','cards')}${studied?' · '+ui('已记住 ','Known ')+studied:''}</small></div>${icon('next')}</div></a>`;
  }).join('');
  return `<section class="flashLibrary"><div class="line"><div><h1>${ui('单词卡','Flashcards')}<small>${cardLocations.size.toLocaleString('en-US')} ${ui('张','cards')} · ${cardChapters.size} ${ui('个主题','topics')}</small></h1>
    <p class="muted">${ui('选一篇，逐张看图、听美音和英音，也可以先遮住答案。','Read and listen in English. Choose Show Chinese when you want a translation.')}</p></div>
    <a class="btn" href="${flashHref(start,flashPosition(start))}">${resume} · ${chapterName(start)} ${icon('arrow',16)}</a></div>
    <div class="flashGrid">${topics}</div></section>`;
}
function wordVoice(text,region,caption){
  const selected=region===state.accent;
  return `<button type="button" class="wordVoice" data-say="${escapeHtml(text)}" data-region="${region}" aria-pressed="${selected}" aria-label="${region==='GB'?ui('英式发音','UK pronunciation'):ui('美式发音','US pronunciation')} ${escapeHtml(text)}">${icon('sound',17)} ${caption}</button>`;
}
function flashSentences(w){
  return [{ex:w.ex,cn:w.cn},...w.extra||[]].map(({ex,cn,phrase,gloss},i)=>{
    const label=phrase?ui('口语','Casual'):i?ui('进阶','Longer'):ui('日常','Everyday');
    return `<div class="flashLine ${phrase?'casual':''}">
      <span class="level">${label}</span>
      <div><button class="readSentence" data-say="${escapeHtml(ex)}" lang="en"><span>${escapeHtml(ex)}</span>${icon('sound',16)}</button>
      <div class="translation" lang="zh-CN">${escapeHtml(cn)}</div>
      ${phrase?`<p class="flashGloss"><b lang="en">${escapeHtml(phrase)}</b> · ${english?escapeHtml(phraseMeanings.get(phrase)):''}<span lang="zh-CN" class="zhGloss">${escapeHtml(gloss)}</span></p>`:''}</div></div>`;
  }).join('');
}
function flashReader(c,pos,show=!state.cardRecall){
  const a=c.cards[pos],w=a.w,len=c.cards.length;
  const rate=state.progress[w.key];
  const word=escapeHtml(w.en);
  const note=w.note&&(!a.uk||!w.note.includes(a.uk))?`<div class="note" lang="zh-CN">${escapeHtml(w.note)}</div>`:'';
  const choices=c.cards.map(({w:item},i)=>`<option value="${i}" ${i===pos?'selected':''}>${i+1}${show?' · '+escapeHtml(item.en):''}</option>`).join('');
  return `<div class="flashReader" data-chapter="${c.id}" data-position="${pos}">
    <div class="line flashTop">${back('cards',ui('全部主题','All topics'))}
      <button class="recallSwitch" data-recall aria-pressed="${!!state.cardRecall}">${icon('image',16)}${ui('看图自测','Picture first')}<i></i></button></div>
    <div class="line flashTitle"><h1>${chapterName(c)}</h1>
      <label class="jump"><span>${pos+1} / ${len}</span>${icon('down',15)}
      <select aria-label="${ui('跳转单词卡','Jump to card')}" data-jump>${choices}</select></label>
    </div>
    <div class="flashTrack"><div style="width:${100*(pos+1)/len}%"></div></div>
    <section class="studySheet ${show?'':'unseen'}">
      <div class="flashArt" aria-hidden="true">${cardImage(w)}</div>
      <div class="flashBody" aria-live="polite" data-translated="${!english}">
      ${show?`<div class="line wordTop"><div><h2 lang="en">${word}</h2><p class="meaning" lang="zh-CN">${escapeHtml(w.zh)}</p></div>${bookmark(w)}</div>
        <div class="voiceRow">${wordVoice(w.en,'US','US')}${wordVoice(w.en,'GB','UK')}
        ${english?`<button class="showChinese" data-translate aria-expanded="false">${icon('translate',16)} <span>Show Chinese</span></button>`:''}</div>
        ${a.uk?`<button class="regionalWord" data-region="GB" data-say="${escapeHtml(a.uk)}">${ui('英国也常说','Also in the UK')} <b lang="en">${escapeHtml(a.uk)}</b> ${icon('sound',15)}</button>`:''}
        <div class="flashExamples">${flashSentences(w)}</div>${note}`:
        `<div class="flashPrompt"><h2>${ui('这怎么说？','How do you say it?')}</h2><p class="muted">${ui('看图试着说出这个词，再核对答案。','Name the picture, then check your answer.')}</p>
        <button class="btn" data-show-card>${ui('查看答案','Show answer')} ${icon('down',16)}</button></div>`}
      </div>
    </section>
    <div class="flashBottom">
      <button class="btn light prevCard" data-card-step="-1">${icon('back',17)} ${ui('上一张','Previous')}</button>
      <div class="flashRating">${show?`<button data-remember="0" class="${rate&&rate.level===0?'marked':''}">${icon('review',16)} ${ui('再练','Review')}</button>
      <button data-remember="1" class="${rate?.level?'marked':''}">${icon('check',16)} ${ui('记住了','Got it')}</button>`:''}</div>
      <button class="btn nextCard" data-card-step="1">${ui('下一张','Next')} ${icon('arrow',17)}</button>
    </div>
    <div class="flashHints">${ui('左右切换 · 点例句听整句 · 口音随设备语音库而定','Navigate with ← → · Tap a sentence to listen · Voices depend on your device')}</div>
  </div>`;
}
function visitFlashCard(c,pos){
  state.cardPositions??={};
  if(state.cardPositions[c.id]!==pos||state.lastChapter!==c.id){
    state.cardPositions[c.id]=pos;
    state.lastChapter=c.id;
    save();
  }
  return flashReader(c,pos);
}
function moveCard(c,pos){
  const n=(pos+c.cards.length)%c.cards.length;
  history.replaceState(null,'',flashHref(c,n));
  render();
}
function currentFlash(){
  const el=document.querySelector('.flashReader');
  if(!el)return null;
  return {el,c:cardChapters.get(el.dataset.chapter),pos:Number(el.dataset.position)};
}
document.addEventListener('click',event=>{
  const b=event.target.closest('.flashReader button');if(!b)return;
  const {el,c,pos}=currentFlash(),d=b.dataset;
  if('translate' in d){
    const body=el.querySelector('.flashBody');
    const next=body.dataset.translated!=='true';
    body.dataset.translated=String(next);
    b.setAttribute('aria-expanded',String(next));
    b.querySelector('span').textContent=next?'Hide Chinese':'Show Chinese';
    return;
  }
  if('cardStep' in d)return moveCard(c,pos+Number(d.cardStep));
  if('remember' in d){
    const ok=d.remember==='1';
    scheduleReview(c.cards[pos].w,ok);
    save();
    message(ok?ui('已记住，已安排复习','Got it. Review scheduled.'):ui('已加入今日复习','Added to today’s review'));
    return moveCard(c,pos+1);
  }
  if('recall' in d){
    state.cardRecall=!state.cardRecall;save();stopSpeech();
    el.outerHTML=flashReader(c,pos);
  }
  if('showCard' in d)el.outerHTML=flashReader(c,pos,true);
});
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-jump]'))return;
  moveCard(currentFlash().c,Number(e.target.value));
});
document.addEventListener('keydown',e=>{
  const f=currentFlash();
  if(!f||e.target.closest('input,select,textarea,dialog')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();moveCard(f.c,f.pos+(e.key==='ArrowRight'?1:-1));
  }else if(e.code==='Space'&&!e.target.closest('button,a')&&f.el.querySelector('[data-show-card]')){
    e.preventDefault();f.el.querySelector('[data-show-card]').click();
  }
});
let cardTouch;
document.addEventListener('touchstart',e=>{
  cardTouch=e.touches.length===1&&e.target.closest('.studySheet')?e.touches[0]:null;
},{passive:true});
document.addEventListener('touchend',e=>{
  const f=currentFlash(),start=cardTouch;cardTouch=null;
  if(!f||!start||!e.changedTouches.length)return;
  const end=e.changedTouches[0],dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))moveCard(f.c,f.pos+(dx<0?1:-1));
},{passive:true});
