// A shared link can choose a language without changing a visitor's saved preference.
const languageKey='field-english.language';
const requestedLanguage=new URLSearchParams(location.search).get('lang')?.toLowerCase();
let preferredLanguage;
try{preferredLanguage=localStorage.getItem(languageKey)}catch{}
const language=['zh','zh-cn','en'].includes(requestedLanguage)?requestedLanguage:
  preferredLanguage||(/^zh/i.test(navigator.language)?'zh':'en');
const english=language==='en';
const ui=(zh,en)=>english?en:zh;
const englishNames={
 '全部':'All','居家英语':'At home','生活图解':'Everyday objects','出行':'Travel','生活':'Daily life',
 '租房':'Renting','医疗':'Health','银行':'Banking','驾驶':'Driving','职场':'Work','校园':'Campus',
 '学术研究':'Research','学习':'Study','社交':'Social','数字生活':'Online',
 '玄关':'Entryway','客厅':'Living room','卧室':'Bedroom','厨房':'Kitchen','阳台':'Balcony','车库':'Garage',
 '穿衣与缝补':'Clothes and sewing','五金与汽车':'Tools and car parts','洗漱与卫浴':'In the bathroom',
 '买菜与下厨':'Shopping and cooking','机场与打车':'At the airport and on the road',
 '居住与租房':'Finding a place to live','就医与银行':'Clinics and banks','驾驶与出行':'Driving',
 '职场与沟通':'Work and everyday conversations','大学与研究':'Campus and research',
 '今天的动作':'Daily actions','五金工具':'Tools','洗漱用品':'Toiletries','衣物鞋帽':'Clothing',
 '肉类与切法':'Cuts of meat','香料调味':'Seasonings','汽车零件':'Car parts',
 '出门、起居与睡前':'Coming home and getting ready for bed','下厨、晾晒与整理':'Cooking, laundry and chores',
 '场景词汇':'Words','看图认词':'Pictures','情景对话':'Dialogue','现场挑战':'Challenge',
 '单词卡':'Flashcards','探索场景':'Explore','我的词本':'Saved','今日复习':'Review','场景库':'All scenes',
 '场景词卡':'Scene cards','查词结果':'Dictionary matches'
};
const labelFor=s=>english?(englishNames[s]||topicNames[s]||s):s;
const lessonTitle=l=>ui(l.title,l.en);
const packTitle=p=>labelFor(p.title);
const contextFor=w=>w.context&&english?sceneEnglish[w.lesson].contexts[byId[w.lesson].lines.slice(3).findIndex(row=>row[5]===w)]:w.context;
const studyNote=(note,lesson)=>!note?'':english&&lesson!=='dict'?`<details class="note" lang="zh-CN"><summary lang="en">Usage note in Chinese</summary>${note}</details>`:`<div class="note">${note}</div>`;
function configureLanguage(){
  document.documentElement.lang=ui('zh-CN','en');
  const toggle=document.querySelector('#language');
  toggle.textContent=ui('English','中文');
  toggle.lang=ui('en','zh-CN');
  toggle.setAttribute('aria-label',ui('切换到英文界面','Switch to Chinese'));
  toggle.onclick=()=>{
    const next=ui('en','zh');
    const url=new URL(location.href);
    url.searchParams.set('lang',next);
    try{localStorage.setItem(languageKey,next)}catch{}
    location.replace(url.href);
  };
  if(!english)return;
  document.title='How Do You Say It? · Everyday English for Chinese speakers';
  const brand=document.querySelector('.brand');
  brand.querySelector('span').textContent='How Do You Say It?';
  brand.setAttribute('aria-label','How Do You Say It? home');
  const search=document.querySelector('#q');
  search.placeholder='Search words';
  search.setAttribute('aria-label','Search English or Chinese words, examples and scenes');
  document.querySelector('#accent').title='Switch between US and UK pronunciation';
  document.querySelector('#viewer').setAttribute('aria-label','Picture card');
  const links=document.querySelectorAll('footer a');
  links[0].textContent='How Do You Say It? · GitHub';
  links[1].textContent='Noncommercial license';
  links[2].textContent='Commercial licensing';
  links[3].href='mailto:dht6331@163.com?subject=How%20Do%20You%20Say%20It%3F%20%E2%80%94%20commercial%20license';
  document.querySelector('footer>span').textContent='Progress stays in this browser.';
}
configureLanguage();
