const assert = require('node:assert/strict');
const {lessons, journey, challenges, pictureWords, words, book, lexicon, topicText, exchanges, norm, movedKeys} = require('../tools/catalog.cjs');
const ids = new Set();
let total=0, rounds=0;
function parts(row,min,max,label) {
  const cols=row.split('|');
  assert.ok(cols.length>=min && cols.length<=max && cols.every(c=>c.trim()===c && c.length),label+' · '+row);
  return cols;
}
for(const l of lessons){
  assert.ok(/^[a-z][a-z0-9-]*$/.test(l.id) && !ids.has(l.id) && !['saved','review'].includes(l.id),l.id);
  ids.add(l.id);
  assert.ok(['生活','学习','出行','社交','数字生活','租房','医疗','银行','驾驶','职场','校园','学术研究','生活图解','居家英语'].includes(l.group),l.id);
  assert.ok([l.title,l.en,l.goal,l.tip,l.words,l.talk,challenges[l.id]].every(v=>v && !/[<>]/.test(v)),l.id);
  assert.ok(Number.isInteger(l.art)&&l.art>=0&&(l.art<44||l.art>=48&&l.art<88),l.id);
  const keys=new Set();
  for(const row of l.words.split('\n')){
    const [en]=parts(row,l.path?2:4,5,l.id);
    assert.ok(!keys.has(en.toLowerCase()),en);
    keys.add(en.toLowerCase());
    total++;
  }
  for(const row of l.talk.split('\n')){
    parts(row,4,4,l.id);
    rounds++;
  }
  const opts=parts(challenges[l.id],7,7,l.id).slice(3,6);
  assert.equal(new Set(opts).size,3,l.id);
}
assert.equal(Object.keys(challenges).length,ids.size);
assert.ok(journey.length>0 && journey.every(id=>ids.has(id)) && new Set(journey).size===journey.length);

for(const [id,points] of Object.entries(pictureWords)){
  const l=lessons.find(s=>s.id===id);
  assert.ok(l,id);
  for(const [name,x,y] of points){
    assert.ok(l.items.some(w=>w.en===name),name);
    assert.ok(x>0&&x<100&&y>0&&y<100,name);
  }
}
console.log('看图认词 · '+Object.keys(pictureWords).length+' 张图 / '+Object.values(pictureWords).flat().length+' 个标注');
for(const row of topicText.split('\n'))parts(row,3,3,'主题');
for(const row of exchanges.split('\n')){
  const fields=parts(row,11,11,'对话');
  assert.ok(['A','B'].includes(fields[2]));
}
assert.equal(book.size,words.length);
const groups={},english=new Set();
let packs=0;
for(const l of lessons){
  assert.ok(l.packs.length>1 && l.lines.length>l.talk.split('\n').length,l.id);
  assert.equal(l.packs.length,new Set(l.packs.map(p=>p.title)).size,l.id);
  assert.equal(l.items.length,new Set(l.items.map(w=>norm(w.en))).size,l.id);
  groups[l.group]=(groups[l.group]||0)+l.items.length;
  packs+=l.packs.length;
  for(const w of l.items){
    assert.ok(w.en.trim()===w.en&&w.zh.trim()===w.zh&&/[a-z]/i.test(w.en)&&/[一-龥]/.test(w.zh),w.key);
    assert.ok(!/[<>]/.test(JSON.stringify(w)),w.en);
    assert.ok(!!w.ex===!!w.cn,w.key);
    assert.ok(l.packs[w.part].items.includes(w)&&book.get(w.key)===w,w.key);
    english.add(norm(w.en));
  }
  for(const [a,,b,,context,w] of l.lines.slice(l.talk.split('\n').length)){
    assert.ok(context&&w.note&&book.has(w.key)&&(a===w.ex||b===w.ex),l.id);
  }
}
for(const [oldKey,newKey] of movedKeys)assert.ok(!book.has(oldKey)&&book.has(newKey),oldKey);
for(const [key,senses] of lexicon){
  assert.ok(/^[a-z][a-z '-]{1,39}$/.test(key)&&senses.length,key);
  for(const [id,zh] of senses)assert.ok(/^\d{8}-[nvar]$/.test(id)&&/^[一-龥、]+$/.test(zh),key);
}
const common=[...english].filter(w=>lexicon.has(w)).length;
console.log(groups);
console.log({scenes:lessons.length,packs,core:total,cards:words.length,distinct:english.size,
  dialogues:lessons.reduce((n,l)=>n+l.lines.length,0),withExamples:words.filter(w=>w.ex).length,
  dictionary:lexicon.size,overlap:common,union:english.size+lexicon.size-common});
const {coursePaths,artForPicture,pathData}=require('../tools/catalog.cjs');
for(const [group,route] of coursePaths){
  assert.ok(route.length>=4,group);
  for(const id of route){
    const l=lessons.find(v=>v.id===id);
    assert.equal(l.group,group,id);
    assert.ok(l.items.length>=100&&l.packs[0].title==='先学这些',id);
    assert.ok(l.lines.length>=5&&l.lines.filter(v=>v[4]).length>=2,id);
  }
}
for(const line of pathData.split('\n').filter(Boolean)){
  if(line[0]==='#')continue;
  const count=({'@':2,'>':4,'+':9,'?':7})[line[0]]||5;
  parts(line,count,count,line.slice(0,16));
  if(line[0]==='+')assert.ok(['A','B'].includes(line.split('|')[1]));
}
assert.equal(new Set(lessons.map(l=>l.art)).size,lessons.length);
for(const [id,n] of Object.entries(artForPicture)){
  assert.ok(pictureWords[id]&&n>=44&&n<48,id);
}
// Parse the scripts together, catching accidental global collisions before opening a browser.
const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..');
assert.ok(fs.existsSync(path.join(root,'assets/atlas/fieldtrips.webp')));
assert.ok(fs.existsSync(path.join(root,'assets/atlas/weekend.webp')));
assert.ok(fs.existsSync(path.join(root,'assets/atlas/neighborhood.webp')));
for(const [i,id] of ['babyshop','petshop','transfers','examvisit','gymvisit','campsite','diner','retail','musicshop','florist','marketday','holidayvisit'].entries()){
  assert.equal(lessons.find(l=>l.id===id).art,76+i,id);
  assert.equal(pictureWords[id].length,6,id);
}
const scripts=[...fs.readFileSync(path.join(root,'index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)];
new (require('node:vm').Script)(scripts.map(m=>fs.readFileSync(path.join(root,m[1]),'utf8')).join('\n'));
const {visualData,tileData,dailyTiles,houseData,houseTiles,rooms}=require('../tools/catalog.cjs');
for(const line of (visualData+'\n'+houseData).split('\n').filter(Boolean)){
  if(line[0]==='#')continue;
  const count=({'!':1,'@':2,'>':4,'+':9,'?':7})[line[0]]||5;
  parts(line,count,count,line.slice(0,16));
}
const tiles=words.filter(w=>w.tile);
assert.equal(tiles.length,(tileData+'\n'+houseTiles+'\n'+dailyTiles).split('\n').filter(l=>l[0]!=='#').length);
const {houseCuts:cuts,spriteCell}=require('node:vm').runInNewContext(
  fs.readFileSync(path.join(root,'data/crops.js'),'utf8')+'\n;({houseCuts,spriteCell})');
assert.ok(tiles.every(w=>w.cn&&w.ex));
const physical=Array.from(tiles,w=>spriteCell(w.tile));
const sheets=new Set(physical.map(t=>t.sheet));
for(const sheet of [...sheets,'plates']){
  const dir=path.join(root,'assets','atlas');
  assert.ok(fs.existsSync(path.join(dir,sheet+'.webp')),sheet);
  if(sheet==='plates')continue;
  const slots=physical.filter(t=>t.sheet===sheet).map(t=>t.slot).sort((a,b)=>a-b);
  const size=sheet==='actions'?16:['moves','chores'].includes(sheet)?12:25;
  assert.deepEqual(slots,Array.from({length:size},(_,i)=>i),sheet);
}
for(const l of lessons){
  const points=pictureWords[l.id];
  assert.ok(points.length>=3,l.id);
  assert.equal(new Set(points.map(p=>p[0])).size,points.length,l.id);
  for(const [,x,y] of points){
    assert.ok(x>=5&&x<=95&&y>=5&&y<=95,l.id);
  }
}
console.log('单图卡',tiles.length,'配图的场景词卡',words.filter(w=>w.tile||pictureWords[w.lesson].some(p=>p[0]===w.en)).length);

const {illustratedWords,objectKey,objectKeys}=require('../tools/catalog.cjs');
assert.equal(Object.keys(rooms).length,6);
for(const [id,room] of Object.entries(rooms)){
  assert.equal(room.scenes.length,2);
  assert.equal(room.sets.length,3);
  const localCards=tiles.filter(w=>room.scenes.includes(w.lesson));
  assert.equal(localCards.filter(w=>room.sets.includes(w.tile.sheet)).length,75,id);
  assert.ok(localCards.filter(w=>['moves','chores'].includes(w.tile.sheet)).length>=2);
}
const actions=tiles.filter(w=>['actions','moves','chores'].includes(w.tile.sheet));
assert.ok(actions.every(w=>!objectKey(w)));
assert.equal(new Set(illustratedWords.map(objectKey).filter(Boolean)).size,objectKeys.size);
assert.equal(objectKey(book.get('porch-parcel')),objectKey(book.get('home-package')));
assert.notEqual(objectKey(book.get('jacket-hood')),objectKey(book.get('exterior-hood')));
console.log('配图物品去重后',objectKeys.size,'动作单图',actions.length);
// Large inline assets plus var() in a single CSS shorthand can lose their
// sprite offsets in Chromium. Keep these declarations independent.
const css=fs.readFileSync(path.join(root,'style.css'),'utf8');
assert.doesNotMatch(css,/background\s*:[^;{}]*url\([^)]+\)[^;{}]*var\(/);

// The English UI and the original Chinese interface share the same lesson IDs.
const enSources=['data/topics-en.js','data/scenes-en.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n');
const {topicNames,sceneEnglish,englishTips}=require('node:vm').runInNewContext(enSources+'\n;({topicNames,sceneEnglish,englishTips})');
for(const l of lessons){
  const en=sceneEnglish[l.id];
  assert.ok(en,l.id);
  assert.equal(en.contexts.length,l.lines.slice(3).length,l.id);
  for(const value of [en.goal,en.task,en.why,...en.contexts,englishTips[l.id],...l.packs.map(p=>topicNames[p.title])]){
    assert.ok(typeof value==='string' && /[a-z]/i.test(value)&&!/[<>一-龥]/.test(value),l.id+' · '+String(value));
  }
}
console.log('English UI coverage:',lessons.length,'scenes,',packs,'sets');

// Check both published entry points and the separate multilingual preview.
for(const page of ['index.html','compare.html']){
  const html=fs.readFileSync(path.join(root,page),'utf8');
  assert.ok(html.includes('assets/brand/chairs.webp')&&html.includes('assets/brand/favicon.svg'),page);
  for(const [,ref] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
    if(!/^(?:https?:|mailto:|#)/.test(ref)) assert.ok(fs.existsSync(path.join(root,ref.split('?')[0])),ref);
  }
}
const sample=fs.readFileSync(path.join(root,'data/expressions.js'),'utf8');
const {conversations,contrastNotes}=require('node:vm').runInNewContext(sample+'\n;({conversations,contrastNotes})');
const cardsByScene=new Map(),variants=new Map();
let sceneId,cardId;
for(const row of conversations.split('\n')){
  const [id,...fields]=row.split('|');
  if(id.startsWith('#')){
    sceneId=id.slice(1);
    assert.ok(!cardsByScene.has(sceneId)&&lessons.some(l=>l.id===sceneId&&l.art===+fields[0]),sceneId);
    assert.ok(fields.length===6||fields.length===16,sceneId);
    cardsByScene.set(sceneId,[]);
  }else if(id.startsWith('@')){
    cardId=id.slice(1);
    assert.ok(!variants.has(cardId)&&contrastNotes[cardId]?.en&&contrastNotes[cardId]?.es,cardId);
    cardsByScene.get(sceneId).push(cardId);
    variants.set(cardId,new Set());
  }else{
    assert.ok(['en','gb','es','mx','fr','ja','zh'].includes(id)&&!variants.get(cardId).has(id),cardId);
    assert.ok(fields.length===3&&fields.every(v=>v.trim()&&!/[<>]/.test(v)),cardId);
    variants.get(cardId).add(id);
  }
}
assert.equal(cardsByScene.size,8);
for(const [id,list] of cardsByScene)assert.equal(list.length,4,id);
for(const [id,set] of variants)for(const v of ['en','es','fr','ja','zh'])assert.ok(set.has(v),id+' '+v);
console.log('Language pairs:',cardsByScene.size,'scenes,',variants.size,'lines');

// Both language editions point to the same tour and the appropriate scene form.
for(const [doc,template] of [['README.md','scene.md'],['README.en.md','scene-en.md']]){
  const text=fs.readFileSync(path.join(root,doc),'utf8');
  assert.ok(text.includes('issues/new?template='+template+')'),doc+' '+template);
  assert.ok(fs.existsSync(path.join(root,'.github/ISSUE_TEMPLATE',template)),template);
  assert.ok(text.includes(objectKeys.size.toLocaleString('en-US')),doc+' inventory count');
  for(const ext of ['webp','mp4','gif','srt']){
    const asset='docs/demo-zh.'+ext;
    assert.ok(text.includes(asset)&&fs.statSync(path.join(root,asset)).size,asset);
  }
  assert.ok(!text.includes('compare.html'),doc);
}

// Some logical decks span multiple sheets. Check all their physical cells.
const everyday=new Set(dailyTiles.split('\n').filter(row=>row.startsWith('#')).map(h=>h.slice(1)));
for(const id of new Set(tiles.filter(w=>everyday.has(w.tile.sheet)).map(w=>spriteCell(w.tile).sheet))){
  assert.ok(css.includes('assets/atlas/'+id+'.webp'),id);
  assert.equal(cuts[id].length,6,id);
  for(const edges of cuts[id]){
    assert.equal(edges.length,6,id);
    assert.ok(edges[0]===0&&edges[5]===1254&&edges.slice(1).every((e,i)=>e>edges[i]),id);
  }
}

// The community page, both READMEs and the downloadable queue use the live inventory.
require('../tools/pictures.cjs');
const plan=require('../pictures-plan.js');
const planText=fs.readFileSync(path.join(root,'data/picture-plan.csv'),'utf8');
const open=keys=>plan(planText,keys,objectKey).filter(o=>!o.done).map(o=>o.id);
const before=open(objectKeys);
const planned=plan(planText,objectKeys,objectKey);
const directory=plan.pictureDirectory(planned,require('../tools/catalog.cjs')).filter(o=>o.done);
assert.equal(directory.length,objectKeys.size);
assert.equal(new Set(directory.map(row=>row.dest)).size,objectKeys.size);
for(const {key,card,dest} of directory){
  const [view,target,tab,index]=dest.split('/');
  assert.equal(objectKey(card),key);
  if(view==='deck'){
    assert.equal(card.tile.sheet,target);
    assert.equal(card.tile.slot+1,Number(tab));
  }else{
    assert.equal(view,'lesson');
    assert.equal(tab,'picture');
    assert.equal(pictureWords[target][Number(index)-1][0],card.en);
  }
}
const completed=planned.find(o=>o.done);
const withoutOne=new Set(objectKeys);
withoutOne.delete(completed.key);
assert.ok(open(withoutOne).includes(completed.id));
const next=planned.find(o=>!o.done);
if(next){
  const trial=new Set(objectKeys);
  trial.add(next.key);
  assert.deepEqual(open(trial),before.filter(id=>id!==next.id));
  trial.delete(next.key);
  assert.deepEqual(open(trial),before);
}
const header='ID,English,中文,Topic,分类,Group\n';
const item='P0001,parcel,包裹,Mail,邮寄,mail';
assert.ok(plan(header+item,objectKeys,objectKey)[0].done);
assert.throws(()=>plan(header+item+'\nP0002,package,快递,Mail,邮寄,mail',objectKeys,objectKey));
assert.throws(()=>plan(header+item+'\nP0001,stamp,邮票,Mail,邮寄,mail',objectKeys,objectKey));
assert.ok(fs.existsSync(path.join(root,'.github/ISSUE_TEMPLATE/picture.md')));
const boardHtml=fs.readFileSync(path.join(root,'pictures.html'),'utf8');
const boardScripts=[...boardHtml.matchAll(/<script src="([^"]+)"/g)].map(m=>fs.readFileSync(path.join(root,m[1]),'utf8'));
new (require('node:vm').Script)(boardScripts.join('\n'));

// A spelling match in another lesson must not attach art to the wrong sense.
for(const [key,sheet,other] of [
  ['babyshop-formula','familykit','class-formula'],
  ['babyshop-rattle','familykit','garage-rattle'],
  ['petshop-slide','parkday','conference-slide'],
  ['transfers-anchor','waterways','tools-anchor'],
  ['meeting-reflector','avstudio','hobby-reflector'],
  ['onboarding-led','workdevices','interview-led']
]){
  assert.equal(book.get(key).tile.sheet,sheet,key);
  assert.notEqual(book.get(other).tile?.sheet,sheet,other);
}

for(const id of ['gymvisit','campsite','diner','retail','musicshop','florist','marketday','holidayvisit']){
  for(const [en] of pictureWords[id]){
    const w=book.get(id+'-'+en.toLowerCase());
    assert.ok(w.ex&&w.cn,id+' '+en);
  }
}
for(const [key,sheet,other] of [
  ['campsite-bark','backcountry','petshop-bark'],
  ['tools-file','toolbench','apps-file'],
  ['bench-washer','fastenfix','laundry-washer'],
  ['cash-check','paydesk','coffee-check'],
  ['class-canvas','studioarts','sewing-canvas']
]){
  assert.equal(book.get(key).tile.sheet,sheet,key);
  assert.notEqual(book.get(other).tile?.sheet,sheet,other);
}

// Every illustrated object has exactly one topic card with its own review key.
// The picture index and flashcards must lead to the same sense of each word.
const {cardChapters,cardLocations,phraseMeanings}=require('../tools/catalog.cjs');
assert.equal(cardLocations.size,objectKeys.size);
const cardRoutes=new Set();
for(const {key,card} of directory){
  const item=cardLocations.get(key);
  assert.equal(item.w,card,key);
  assert.equal(item.chapter.cards[item.index],item,key);
  assert.equal(book.get(item.w.key),item.w,key);
  assert.ok(!cardRoutes.has(item.url),item.url);
  cardRoutes.add(item.url);
  assert.ok(card.cn&&card.ex&&card.zh&&card.en,key);
  const extra=card.extra||[];
  assert.ok(extra.length<=2,key);
  for(const row of extra){
    assert.ok(row.ex&&row.cn&&/[一-龥]/.test(row.cn),key);
    assert.equal(!!row.phrase,!!row.gloss,key);
    if(row.phrase)assert.ok(phraseMeanings.get(row.phrase),key);
  }
  if(['sports','shopping'].includes(item.chapter.id))assert.ok(extra.length,key);
}
for(const chapter of cardChapters.values()){
  assert.ok(chapter.cards.length&&chapter.zh&&chapter.en,chapter.id);
}
assert.equal(cardChapters.get('sports').cards[0].w.en,'basketball');
assert.equal(cardChapters.get('shopping').cards[0].uk,'shopping trolley');
assert.equal(cardLocations.get('zucchini').uk,'courgette');
console.log('Flashcards:',cardLocations.size,'cards in',cardChapters.size,'topics');

const {pronunciationFor,ipaLexicon,partGlosses,focusOverrides,spokenForm}=require('../tools/catalog.cjs');
const spellings=new Set();
let splitCards=0, sharedCards=0;
function checkIPA(value,term){
  assert.match(value,/^[abdefhijklmnoprstuvwzæðŋɑɒɔəɚɜɝɡɪʃʊʌʒˈˌː̃θ. ]+$/u,term);
  assert.doesNotMatch(value,/^ | $|  |[.ˌˈ]{2}|[.ˌˈ]( |$)|undefined/,term);
}
for(const {w,uk} of cardLocations.values()){
  const main=pronunciationFor(w.en);
  if(main.words.length>1)splitCards++;
  if(main.US===main.GB)sharedCards++;
  for(const term of [w.en,uk].filter(Boolean)){
    const spelling=term.replaceAll('’',"'");
    spellings.add(spelling);
    const p=pronunciationFor(term);
    assert.equal(p.words.map(w=>w.term).join(' '),spelling);
    for(const region of ['US','GB']){
      checkIPA(p[region],term);
      assert.equal(p[region].split(' ').length,p.words.length,term);
      if(p.words.length>1)assert.equal(p[region].split('ˈ').length,2,term);
      for(const part of p.words){
        checkIPA(part[region],term);
        if(p.words.length>1)assert.match(part.zh,/[一-龥]/,term);
      }
    }
  }
}
for(const [term,gloss] of partGlosses){
  assert.ok(spellings.has(term),term);
  assert.equal(gloss.split('|').length,term.split(' ').length,term);
}
for(const [term,focus] of focusOverrides){
  assert.ok(spellings.has(term)&&Number.isInteger(focus)&&focus>=0&&focus<term.split(' ').length,term);
}
for(const [term,us,gb=us] of [
  ['yoga mat','ˈjoʊ.ɡə mæt','ˈjəʊ.ɡə mæt'],
  ['dumbbells','ˈdʌm.belz'],
  ['basketball','ˈbæs.kət.bɑːl','ˈbɑː.skɪt.bɔːl'],
  ['ice cream scoop','ˈaɪs kriːm skuːp'],
  ['pencil lead','ˈpen.səl led'],
  ['bow tie','ˈboʊ taɪ','ˈbəʊ taɪ']
]){
  assert.equal(pronunciationFor(term).US,us,term);
  assert.equal(pronunciationFor(term).GB,gb,term);
}
assert.equal(pronunciationFor('bass guitar').words[0].US,'beɪs');
assert.equal(pronunciationFor('hot water bottle cover').words.length,4);
assert.equal(pronunciationFor('nail file').words[1].zh,'锉刀');
assert.equal(pronunciationFor('file cabinet').words[0].zh,'文件');
assert.equal(pronunciationFor('chest of drawers').words[0].zh,'柜子');
assert.equal(spokenForm('USB flash drive'),'U S B flash drive');
console.log('IPA:',ipaLexicon.size,'word forms,',splitCards,'multiword cards,',sharedCards,'shared US/UK forms');

// Panorama points may recur in different places. Each scene has its own
// coordinates, word list and five listening pools.
{
  const fs=require('node:fs'),path=require('node:path');
  const file=name=>fs.readFileSync(path.join(__dirname,'..',name));
  const scenes=require('node:vm').runInNewContext(file('data/panoramas.js')+'\n;panoramas');
  const seen=new Set(),terms=new Set();
  let points=0;
  for(const {id,en,zh,image,thumb,rows,categories} of scenes){
    assert.ok(!seen.has(id)&&/^[a-z-]+$/.test(id)&&en&&zh,id);
    seen.add(id);
    for(const src of [image,thumb]){
      const bytes=file(src);
      assert.equal(bytes.toString('ascii',8,12),'WEBP',src);
    }
    assert.equal(categories.length,5,id);
    const labels=new Set(),positions=new Set();
    for(const [x,y,cat,term,meaning,ex,cn,us,uk] of rows){
      assert.ok(x>0&&x<1774&&y>0&&y<887&&categories[cat],id+' '+term);
      assert.ok(!positions.has(x+','+y)&&!labels.has(term),id+' '+term);
      assert.match(meaning,/[一-龥]/,term);
      assert.match(cn,/[一-龥]/,term);
      assert.match(ex,/[a-z]/i,term);
      checkIPA(us,term);
      if(uk!==undefined)checkIPA(uk,term);
      labels.add(term);positions.add(x+','+y);terms.add(term.toLowerCase());points++;
    }
    categories.forEach((c,i)=>assert.ok(c.length===2&&/^[A-Za-z]/.test(c[0])&&/[一-龥]/.test(c[1])&&rows.filter(r=>r[2]===i).length>=4,id));
    assert.ok(rows.length>=100,id);
  }
  const homeScenes = 'entryway living bedroom bathroom laundry kids study balcony garage backyard'.split(' ');
  const academicScenes = 'classroom library dorm dininghall professor lab conference defense bookstore stadium'.split(' ');
  const healthScenes = 'hospital emergency ward dental vision checkup imaging rehab baby vet'.split(' ');
  const shoppingScenes = 'mall clothing shoes furniture hardware electronics convenience farmers salon laundromat'.split(' ');
  const foodScenes = 'chinese bistro fastfood pizza bakery dessert pub buffet kitchenpro familymeal'.split(' ');
  const leisureScenes = 'beach camping trail ski pool cinema museum zoo fair concert'.split(' ');
  const civicScenes = 'immigration dmv police cityhall community realty moving rental parcels publiclibrary'.split(' ');
  const workScenes = 'reception meeting interview factory construction mechanic warehouse studio farm firehouse'.split(' ');
  const expected='street market airport kitchen diner campus clinic office gym park subway station fuel bank post hotel pharmacy cafe parking homes';
  const themedScenes=[...homeScenes, ...academicScenes, ...healthScenes, ...shoppingScenes,
    ...foodScenes, ...workScenes, ...leisureScenes, ...civicScenes];
  for(const id of [...expected.split(' '), ...themedScenes])assert.ok(seen.has(id),id);
  for(const id of themedScenes){
    const s=scenes.find(s=>s.id===id);
    assert.equal(s.categories[4][0],'Actions',id);
    for(let i=0;i<5;i++)assert.ok(s.rows.filter(row=>row[2]===i).length>=20,id);
  }
  for(const [id,term,meaning] of [
    ['bank','check','支票'],['diner','check','账单'],['pharmacy','tablet','药片'],
    ['campus','tablet','平板电脑'],['hotel','check in','办理入住'],
    ['airport','check in','办理登机手续'],['homes','gate','院门'],
    ['kids','gate','城堡大门'],['backyard','gate','院门'],
    ['bedroom','compass','指南针'],['garage','washer','垫圈'],
    ['laundry','hose','吸尘器软管'],['laundry','whites','白色衣物'],
    ['study','tablet','平板电脑'],
    ['classroom','slide','幻灯片'],['defense','slide','幻灯片'],
    ['stadium','fan','球迷，支持者'],['dorm','fan','电扇'],
    ['lab','terminal','接线端子'],['library','volume','卷，册'],
    ['library','return a book','还书'],['bookstore','return a book','退书'],
    ['conference','check in','会议签到'],['professor','triangle','三角形'],
    ['dental','bracket','牙套托槽'],['dental','hose','软管'],
    ['vet','tongue','舌头'],['imaging','button','按钮'],
    ['imaging','opening','扫描孔'],['checkup','spine','脊柱'],
    ['checkup','weight','体重'],['vision','lens','晶状体'],
    ['salon','pump','按压泵头'],['clothing','collar','衣领'],
    ['electronics','key','按键'],['shoes','tongue','鞋舌'],
    ['hardware','shade','色调'],['furniture','catalog','商品目录'],
    ['laundromat','change','零钱'],['convenience','change','找零'],
    ['farmers','zucchini','西葫芦'],['farmers','broccoli','西兰花'],
    ['chinese','lazy Susan','餐桌转盘'],['chinese','push a cart','推点心车'],
    ['bistro','host','迎宾员'],['familymeal','host','主人'],
    ['fastfood','nozzle','饮料机出液嘴'],['pizza','thermometer','烤炉温度计'],
    ['bakery','thermometer','烤箱温度计'],['pub','foam','啤酒泡沫'],
    ['buffet','rice','米饭'],['kitchenpro','pass','出餐台'],
    ['dessert','topping','冰淇淋配料'],
    ['reception','company directory','公司名录'],['meeting','dip','小幅下滑'],
    ['interview','candidate','求职者'],['factory','shaft','转轴'],
    ['construction','track','履带'],['mechanic','repair estimate','维修报价单'],
    ['warehouse','load','货物'],['studio','model','模特'],['studio','filter','滤镜'],
    ['farm','calf','小牛'],['farm','lamb','小羊羔'],['firehouse','nozzle','消防水枪喷嘴'],
    ['beach','wave','海浪'],['beach','leash','冲浪板脚绳'],
    ['camping','compass','指南针'],['trail','compass','指南针'],['trail','bank','河岸'],
    ['ski','basket','雪杖挡雪圈'],['pool','lane','泳道'],['pool','shower','淋浴'],
    ['cinema','wrapper','包装袋'],['cinema','self-service kiosk','自助售票机'],
    ['museum','spine','脊柱'],['zoo','trunk','象鼻'],['zoo','calf','幼象'],
    ['fair','carousel','旋转木马'],['concert','keyboard','电子键盘'],['concert','beam','光束'],
    ['immigration','wing','机翼'],['immigration','tail','飞机尾部'],
    ['dmv','license photo','驾照照片'],['police','two-way radio','对讲机'],
    ['cityhall','permit application','许可申请表'],['community','paddle','乒乓球拍'],
    ['community','senior','老年人'],['realty','roof','屋顶'],
    ['moving','cab','驾驶室'],['rental','hood','引擎盖'],
    ['rental','ask about a hold','询问预授权金额'],['parcels','return slip','退货单'],
    ['publiclibrary','place a hold','预约借阅'],['publiclibrary','self-checkout kiosk','自助借书机']
  ]){
    const target=scenes.find(s=>s.id===id).rows.find(row=>row[3]===term);
    assert.equal(target?.[4],meaning,id+' '+term);
  }
  for(const [id,term,reading] of [
    ['imaging','CT scan','ˌsiːˈtiː skæn'],['ward','IV bag','ˌaɪˈviː bæɡ'],
    ['vet','X-ray','ˈeks.reɪ'],['concert','play bass','pleɪ beɪs'],
    ['dmv','DMV','ˌdiː.emˈviː'],['publiclibrary','DVDs','ˌdiː.viːˈdiːz']
  ]){
    const row=scenes.find(s=>s.id===id).rows.find(r=>r[3]===term);
    assert.equal(row[7],reading,term);
    assert.equal(row[8]||row[7],reading,term);
  }
  console.log('Panoramas:',scenes.length,'scenes,',points,'points,',terms.size,'distinct labels');
}

require('./verbs.cjs');

require('./everyday.cjs');

require('./tones.cjs');

require('./replies.cjs');

require('./listening.cjs');
require('./half.cjs');
require('./core.cjs');
require('./prepositions.cjs');
require('./choices.cjs');
require('./numbers.cjs');
require('./signs.cjs');
require('./forms.cjs');
require('./bills.cjs');
