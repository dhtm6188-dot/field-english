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
// Compare phonemes within each word. Highlight vowel pairs as a unit, not
// just one character of a diphthong such as /oʊ/ versus /əʊ/.
function accentDifference(first,second){
  const units=s=>s.match(/tʃ|dʒ|oʊ|əʊ|eɪ|aɪ|ɔɪ|aʊ|eə|ɪə|ʊə|.ː|./gu);
  const a=units(first),b=units(second);
  const cost=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--){
    cost[i][j]=a[i]===b[j]?1+cost[i+1][j+1]:Math.max(cost[i+1][j],cost[i][j+1]);
  }
  let html='',diff='',i=0,j=0;
  function flush(){if(diff)html+='<b>'+escapeHtml(diff)+'</b>';diff=''}
  while(i<a.length){
    if(a[i]===b[j]){flush();html+=escapeHtml(a[i++]);j++}
    else if(j===b.length||cost[i+1][j]>=cost[i][j+1])diff+=a[i++];
    else j++;
  }
  flush();return html;
}
function ipaLabel(value,other=value){
  const alt=other.split(' ');
  const text=value.split(' ').map((word,i)=>word===alt[i]?escapeHtml(word):accentDifference(word,alt[i])).join(' ');
  return `<span class="ipa" lang="en-fonipa">/${text}/</span>`;
}
function wordVoice(text,region,phonetic=''){
  const label=region==='GB'?ui('英式发音','UK pronunciation'):ui('美式发音','US pronunciation');
  return `<button type="button" class="wordVoice" data-say="${escapeHtml(text)}" data-spoken="${escapeHtml(spokenForm(text))}" data-region="${region}" aria-pressed="${region===state.accent}" aria-label="${label} ${escapeHtml(text)}"><span class="regionalCaption">${icon('sound',17)} ${region==='GB'?'UK':'US'}</span>${phonetic}</button>`;
}
function flashPronunciation(item){
  const {en,zh}=item.w;
  const {US,GB,words}=pronunciationFor(en);
  const same=US===GB;
  const length=Math.max(US.length,GB.length);
  const voices=same?ipaLabel(US)+wordVoice(en,'US')+wordVoice(en,'GB'):
    wordVoice(en,'US',ipaLabel(US,GB))+wordVoice(en,'GB',ipaLabel(GB,US));
  return `<div class="phonetics ${same?'shared':'different'}${length>13?' longIpa':''}">${voices}</div>
    <div class="phoneticTools">
      <p class="meaning" lang="zh-CN">${escapeHtml(zh)}</p>
      <div class="ipaActions">
        ${words.length>1?`<button type="button" class="breakToggle" data-split aria-controls="wordParts" aria-expanded="false">${ui('分词听','Hear each word')} ${icon('down',16)}</button>`:''}
        ${english?`<button class="showChinese" data-translate aria-expanded="false">${icon('translate',16)} <span>Show Chinese</span></button>`:''}
      </div>
    </div>
    ${words.length>1?`<div class="wordParts" id="wordParts" hidden>${words.map(part=>{
      const text=escapeHtml(part.term);
      return `<button type="button" class="piece" data-say="${text}" data-spoken="${escapeHtml(spokenForm(part.term))}">
        <strong lang="en">${text}</strong>${icon('sound',17)}
        <span class="partDetails"><span class="partIpa" data-us="${escapeHtml(part.US)}" data-gb="${escapeHtml(part.GB)}">${ipaLabel(part[state.accent])}</span>
        <span lang="zh-CN" class="zhPart">${escapeHtml(part.zh)}</span></span>
      </button>`;
    }).join('')}</div>`:''}
    ${item.uk?`<button class="regionalWord" data-region="GB" data-say="${escapeHtml(item.uk)}">${ui('英国也常说','Also in the UK')} <b lang="en">${escapeHtml(item.uk)}</b> ${ipaLabel(pronunciationFor(item.uk).GB)} ${icon('sound',15)}</button>`:''}`;
}
function updatePartAccent(region){
  for(const part of document.querySelectorAll('.wordParts .partIpa')){
    part.querySelector('.ipa').textContent='/'+(region==='GB'?part.dataset.gb:part.dataset.us)+'/';
  }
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
      ${show?`<div class="line wordTop"><div><h2 lang="en">${word}</h2></div>${bookmark(w)}</div>
        ${flashPronunciation(a)}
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
  if('split' in d){
    const parts=el.querySelector('#wordParts');
    parts.hidden=!parts.hidden;
    b.setAttribute('aria-expanded',String(!parts.hidden));
    return;
  }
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
