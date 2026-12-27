'use strict';
// Interface, reference language and target language are independent.
// Each locale maps to a text variant, a BCP 47 speech tag and a UI language.
const locales={
  en:['English · US','en-US',1,'gb'],gb:['English · UK','en-GB',1,'en'],
  es:['Español · España','es-ES',2,'mx'],mx:['Español · México','es-MX',2,'es'],
  ja:['日本語 · 日本','ja-JP',3],fr:['Français · France','fr-FR',4],zh:['普通话 · 中国','zh-CN',0]
};
const interfaces={zh:'简体中文',en:'English',es:'Español',ja:'日本語',fr:'Français'};
const strings={
  heading:['同一句话，在当地怎么说？','How would you say it there?','¿Cómo se dice allí?','現地ではどう言う？','Comment le dit-on sur place ?'],
  sub:['语言对照 · 试用版','Language pairs · Preview','Idiomas · Vista previa','言語比較 · お試し版','Langues · Aperçu'],
  ui:['界面语言','Interface language','Idioma de la interfaz','表示言語','Langue de l’interface'],
  from:['我熟悉的语言','I speak','Hablo','わかる言語','Je parle'],
  to:['我想学的语言','I’m learning','Estoy aprendiendo','学ぶ言語','J’apprends'],
  swap:['交换语言','Swap languages','Intercambiar idiomas','言語を入れ替える','Inverser les langues'],
  stats:['8 个场景 · 32 句对话','8 scenes · 32 lines','8 escenas · 32 frases','8 場面 · 32 フレーズ','8 scènes · 32 répliques'],
  play:['朗读','Listen','Escuchar','聞く','Écouter'],
  slow:['慢速','Slow','Despacio','ゆっくり','Lentement'],
  repeat:['两句连读','Play both','Escuchar ambas','両方を聞く','Écouter les deux'],
  show:['显示译文','Show translation','Ver traducción','訳を表示','Voir la traduction'],
  hide:['遮住译文','Hide translation','Ocultar traducción','訳を隠す','Masquer la traduction'],
  try:['先试着自己说，再听参考表达。','Say it yourself first, then check the example.','Inténtalo antes de ver la traducción.','まず自分で言ってみましょう。','Essayez de le dire avant de vérifier.'],
  prev:['上一句','Previous','Anterior','前へ','Précédent'],
  next:['下一句','Next','Siguiente','次へ','Suivant'],
  nextScene:['下一场景','Next scene','Otra escena','次の場面','Scène suivante'],
  hint:['本地说法','Local usage','Uso local','表現のヒント','Usage local'],
  more:['换个地区','Compare regions','Comparar regiones','地域を比較','Comparer les régions'],
  info:['地区用语与朗读说明','About regions and audio','Sobre las variantes y el audio','地域差と音声について','Variantes et audio'],
  explanation:[
    '示例按对话意图编写。地区标签表示一种常见说法，不排除当地的其他说法。可对照美国和英国英语，或西班牙和墨西哥西语。朗读使用设备的语音服务。缺少指定口音时会提示，部分设备需要联网。示例仍待当地使用者审校。',
    'These examples match the intent of each line. Regional labels show one common choice, not the only one. Audio uses your device’s voices and may need a connection. The app flags missing regional voices. Local review is still in progress.',
    'Los ejemplos expresan la misma intención. Cada región admite otras formas de decirlo. El audio utiliza las voces del dispositivo y puede requerir conexión. Se avisa si falta una voz regional. Los ejemplos están pendientes de revisión local.',
    '同じ意図を伝える表現の一例です。地域内でも言い方は異なります。端末の音声を使い、通信が必要な場合があります。指定した地域の音声がないときはお知らせします。各地の話者による確認はまだ済んでいません。',
    'Les exemples expriment la même intention. Chaque région admet plusieurs formulations. Les voix dépendent de votre appareil et nécessitent parfois une connexion. Une alerte signale les voix régionales indisponibles. La relecture locale reste à faire.'
  ],
  fallback:['未找到指定地区的语音，正在使用同语种其他口音。','Using a different accent for this language.','Se usará otro acento del mismo idioma.','同じ言語の別の地域の音声を使います。','Un autre accent de la même langue sera utilisé.'],
  unverified:['设备未列出可用语音，无法确认口音。','The device has not listed its voices. The accent is unconfirmed.','El dispositivo no ha indicado qué voces tiene. No se puede verificar el acento.','音声一覧を取得できないため、アクセントを確認できません。','Les voix ne sont pas encore disponibles. Accent non vérifié.'],
  unavailable:['此语种无法朗读，请检查设备语音包。','Audio unavailable. Check your device’s language voices.','Audio no disponible. Comprueba las voces del dispositivo.','再生できません。端末の音声設定を確認してください。','Lecture indisponible. Vérifiez les voix de votre appareil.'],
  license:['非商业同条件共享 · 商用需授权','Noncommercial share-alike · Commercial use by permission','Uso no comercial · Uso comercial con autorización','非営利・継承 · 商用は要許諾','Usage non commercial · Autorisation requise pour un usage commercial']
};
const scenes=[];
let scene,card;
for(const line of conversations.split('\n')){
  const [id,...fields]=line.split('|');
  if(id.startsWith('#')){
    scene={id:id.slice(1),pic:Number(fields[0]),names:fields.slice(1,6),roles:[fields.slice(6,11),fields.slice(11,16)],cards:[]};
    scenes.push(scene);
  }else if(id.startsWith('@')){
    card={id:id.slice(1),forms:{}};
    scene.cards.push(card);
  }else card.forms[id]=fields;
}
function phrase(c,lang){return c.forms[lang]||c.forms[{gb:'en',mx:'es'}[lang]]}
const el=id=>document.getElementById(id);
const key='field-english.pairs.v1';
let data={};
try{data=JSON.parse(localStorage.getItem(key))||{}}catch{}
const params=new URLSearchParams(location.search);
const is=(obj,k)=>Object.hasOwn(obj,k);
const read=(k,obj,d)=>[params.get(k),data[k]].find(v=>is(obj,v))||d;
const browserLanguage=navigator.language.toLowerCase().split('-')[0];
let ui=read('ui',interfaces,is(interfaces,browserLanguage)?browserLanguage:'en');
let from=read('from',locales,'en'),to=read('to',locales,'es');
if(from===to)to=from==='en'?'es':'en';
let page=Math.max(0,scenes.findIndex(s=>s.id===(params.get('scene')||data.scene)));
let row=Math.max(0,scenes[page].cards.findIndex(c=>c.id===(params.get('card')||data.card)));
let hide=false,serial=0;
const langIdx=()=>locales[ui][2];
const tr=k=>strings[k][langIdx()];
const textLang=l=>locales[l][1];
const svg=(name,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="${{sound:'M3 9h4l5-4v14l-5-4H3z M15.5 8.5a5 5 0 0 1 0 7 M18.5 5a9.5 9.5 0 0 1 0 14',next:'M4 12h16m-6-6 6 6-6 6',prev:'M20 12H4m6-6-6 6 6 6',play:'m7 4 12 8-12 8z'}[name]}"/></svg>`;
function stop(){
  serial++;
  if('speechSynthesis'in window)speechSynthesis.cancel();
  document.querySelectorAll('.playing').forEach(b=>b.classList.remove('playing'));
  el('status').textContent='';
}
function speak(button,queue){
  stop();
  if(!('speechSynthesis'in window))return el('status').textContent=tr('unavailable');
  const version=serial;
  button.classList.add('playing');
  const done=()=>button.classList.remove('playing');
  function next(){
    if(version!==serial)return;
    if(!queue.length)return done();
    const [lang,txt,rate]=queue.shift();
    const tag=textLang(lang),voices=speechSynthesis.getVoices(),parts=tag.toLowerCase().split('-');
    const norm=v=>v.lang.toLowerCase().replace(/_/g,'-');
    const same=voices.filter(v=>norm(v).split('-')[0]===parts[0]&&!(lang==='zh'&&/hk|yue/i.test(v.lang)));
    const exact=same.filter(v=>norm(v)===tag.toLowerCase()||norm(v).endsWith('-'+parts[1]));
    const preferred={en:'Samantha',gb:'Daniel',mx:'Paulina',es:'Mónica',ja:'Kyoko',fr:'Thomas',zh:'婷婷'};
    const voice=exact.find(v=>v.localService&&v.name.startsWith(preferred[lang]))||exact.find(v=>v.localService&&v.default)||exact.find(v=>v.localService)||exact[0]||same[0];
    const warn=key=>{el('status').textContent+=[locales[lang][0],' · ',tr(key),' '].join('')};
    if(!voice&&voices.length){warn('unavailable');next();return}
    if(!exact.length)warn(voice?'fallback':'unverified');
    const u=new SpeechSynthesisUtterance(txt);
    u.lang=voice?.lang||tag;
    if(voice)u.voice=voice;
    u.rate=rate;
    u.onend=next;
    u.onerror=()=>{if(serial===version){warn('unavailable');next()}};
    speechSynthesis.speak(u);
  }
  next();
}
function options(items,value){return Object.entries(items).map(([k,t])=>`<option value="${k}" ${value===k?'selected':''}>${Array.isArray(t)?t[0]:t}</option>`).join('')}
function paint(){
  stop();
  const sc=scenes[page],c=sc.cards[row],i=langIdx();
  document.documentElement.lang=textLang(ui);
  el('uiLang').innerHTML=options(interfaces,ui);el('uiLang').setAttribute('aria-label',tr('ui'));
  el('brand').textContent=({zh:'这怎么说？',en:'How Do You Say It?',es:'¿Cómo se dice?',fr:'Comment ça se dit ?',ja:'これ、なんて言うの？'})[ui];
  document.querySelector('.brand').href='index.html?lang='+(ui==='zh'?'zh':'en');
  document.title=el('brand').textContent+' · '+sc.names[i];
  for(const k of ['heading','sub','stats','license'])el(k).textContent=tr(k);
  for(const k of ['from','to']){
    el(k+'Label').textContent=tr(k);
    el(k).innerHTML=options(locales,k==='from'?from:to);
  }
  el('swap').title=tr('swap');el('swap').setAttribute('aria-label',tr('swap'));
  el('help').firstElementChild.textContent=tr('info');el('help').lastElementChild.textContent=tr('explanation');
  el('topics').innerHTML=scenes.map((v,n)=>`<button data-page="${n}" aria-pressed="${n===page}">${v.names[i]}</button>`).join('');
  const speaker=sc.roles[row%2][i]||['朋友','Friend','Amigo','友達','Ami'][i]+' '+(row%2?'B':'A');
  function panel(lang,target){
    const [term,sentence,note]=phrase(c,lang);
    const other=locales[lang][3];
    const alt=other&&other!==from&&other!==to&&phrase(c,other)[1]!==sentence;
    const btn=(type,title,markup)=>`<button type="button" data-speak="${type}" data-lang="${lang}" aria-label="${title} · ${locales[lang][0]}" title="${title}">${markup}</button>`;
    return `<section class="side ${target?'target':''}"><div class="line"><b class="tag">${locales[lang][0]}</b>
       ${target?`<button data-hide class="reveal">${hide?tr('show'):tr('hide')}</button>`:''}</div>
       ${target&&hide?`<button class="hidden" data-hide>${tr('try')}</button>`:`<div class="speech"><h2 lang="${textLang(lang)}">${sentence}</h2>
       <div class="player">${btn('sentence',tr('play'),svg('sound',19))}${btn('slow',tr('slow'),tr('slow'))}</div></div>
       <div class="keyword">${btn('word',tr('play')+' · '+term,'<span lang="'+textLang(lang)+'">'+term+'</span>'+svg('sound',15))}
       ${alt?`<button class="regional" data-region="${target?'to':'from'}" data-alt="${other}" title="${tr('more')}">${locales[other][0].split(' · ')[1]} · <span lang="${textLang(other)}">${phrase(c,other)[0]}</span> ↗</button>`:''}</div>
       <p lang="${textLang(lang)}">${note}</p>`}</section>`
  }
  const bilingual=[locales[from][2],locales[to][2]].sort().join('')==='12';
  const helpLang=locales[from][2]===2?'es':'en';
  el('lesson').innerHTML=`<aside><div class="picture" style="--x:${sc.pic%4*100/3}%;--y:${Math.floor(sc.pic/4)*100/3}%" role="img" aria-label="${sc.names[i]}"></div>
    <div class="menu"><div class="line"><h3>${sc.names[i]}</h3><small>${row+1} / ${sc.cards.length}</small></div>
    <div class="steps">${sc.cards.map((v,n)=>`<button data-step="${n}" aria-current="${n===row?'step':'false'}"><small>0${n+1}</small><span lang="${textLang(from)}">${phrase(v,from)[0]}</span></button>`).join('')}</div>
    </div></aside>
    <article><div class="line head"><b>${speaker} · 0${row+1}</b><button class="both" data-speak="pair">${svg('play',14)}${tr('repeat')}</button></div>
    ${panel(from,false)}${panel(to,true)}
    ${![locales[from][2],locales[to][2]].includes(i)?`<div class="bridge">${phrase(c,ui)[1]}</div>`:''}
    ${!hide&&bilingual?`<details class="contrast" lang="${helpLang}"><summary>${helpLang==='en'?'How to say it in Spanish':'Cómo decirlo en inglés'}</summary><p>${contrastNotes[c.id][helpLang]}</p></details>`:''}
    <div class="line bottom"><button data-nav="-1" ${row===0&&page===0?'disabled':''}>${svg('prev')}${tr('prev')}</button><button data-nav="1">${row===sc.cards.length-1?tr('nextScene'):tr('next')}${svg('next')}</button></div>
    </article>`;
}
function sync(){
  const cfg={from,to,ui,scene:scenes[page].id,card:scenes[page].cards[row].id};
  try{localStorage.setItem(key,JSON.stringify(cfg))}catch{}
  try{const url=new URL(location.href);for(const [k,v] of Object.entries(cfg))url.searchParams.set(k,v);history.replaceState(null,'',url)}catch{}
  paint();
}
function change(which,value){
  if(which==='from'){if(value===to)to=from;from=value}
  if(which==='to'){if(value===from)from=to;to=value}
  hide=false;
}
el('uiLang').onchange=e=>{ui=e.target.value;sync()};
for(const k of ['from','to'])el(k).onchange=e=>{change(k,e.target.value);sync()};
el('swap').onclick=()=>{[from,to]=[to,from];hide=false;sync()};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b||b.id==='swap')return;
  const d=b.dataset;
  if(d.speak){
    const c=scenes[page].cards[row];
    const req=l=>[l,phrase(c,l)[d.speak==='word'?0:1],d.speak==='slow' ? 0.65 : 0.94];
    return speak(b,d.speak==='pair'?[req(from),req(to)]:[req(d.lang)]);
  }
  if('page'in d){page=Number(d.page);row=0}
  else if('step'in d)row=Number(d.step);
  else if('hide'in d)hide=!hide;
  else if(d.region)change(d.region,d.alt);
  else if(d.nav){
    row+=Number(d.nav);
    if(row<0){page--;row=scenes[page].cards.length-1}
    if(row>=scenes[page].cards.length){page=(page+1)%scenes.length;row=0}
  }else return;
  sync();
});
window.addEventListener('pagehide',stop);
if('speechSynthesis' in window)speechSynthesis.getVoices();
paint();
