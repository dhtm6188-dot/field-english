// Regenerate public counts and worklists from the same inventory as the course.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {words,lessons,objectKeys,objectKey,illustratedWords,norm,lexicon,pictureWords}=require('./catalog.cjs');
const plan=require('../pictures-plan.js');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const fmt=n=>n.toLocaleString('en-US');
const write=process.argv.includes('--write');
function publish(name,text){
  const dest=path.join(root,name);
  if(write)fs.writeFileSync(dest,text);
  else if(!fs.existsSync(dest)||read(name)!==text)throw Error('Stale '+name+' — run node tools/pictures.cjs --write');
}
const csv=read('data/picture-plan.csv');
const all=plan(csv,objectKeys,objectKey);
const todo=all.filter(o=>!o.done),done=all.filter(o=>o.done);
const total=objectKeys.size, goal=3000;
assert.equal(all.length,1987);
all.forEach(({id},i)=>assert.equal(id,'P'+String(i+1).padStart(4,'0')));
assert.equal(todo.length,goal-total,'Review baseline changes and out-of-plan additions. Match a planned object or document a substitution in data/picture-plan.csv.');
const base='https://dhtm6188-dot.github.io/field-english/';
const board=base+'pictures.html';
const summary=`${fmt(total)} / ${fmt(goal)} · ${(total/goal*100).toFixed(1)}%`;
const groups=new Map();
for(const o of all){
  if(!groups.has(o.group))groups.set(o.group,[]);
  const list=groups.get(o.group);
  if(list.length)assert.ok(list[0].topic===o.topic&&list[0].category===o.category);
  list.push(o);
}
publish('docs/pictures-todo.csv','\ufeff'+[csv.split(/\r?\n/)[0],...todo.map(o=>o.line)].join('\n')+'\n');
const md=[
  '# 一起给生活用品补图 · Picture checklist','',
  `**${summary}**　待补 **${fmt(todo.length)}** remaining · 本期已收录 **${fmt(done.length)}** of ${fmt(all.length)} planned objects`,'',
  `[按词或编号搜索并认领 · Find a picture](${board}) · [待补 CSV · Open list](pictures-todo.csv) · [全部编号 · Full plan](../data/picture-plan.csv) · [已收录 · Completed](${board}?status=done)`,'',
  '从 1,013 种起步，按日常需要拟定了这份选题表。优先补在家里常用、出门要找或买东西时会问到的物品。可提议换题或合并同义词。只有进入课程并配了图的实物才计入进度。','',
  '选一个编号，先查有没有人认领。有帖子就在原帖补充，没有就[认领或交稿](https://github.com/dhtm6188-dot/field-english/issues/new?template=picture.md)。一张原创图、一句地道的例句或一个译名都欢迎。[投稿说明](../CONTRIBUTING.md#pictures)','',
  'Pick an ID and check open issues first. Join an existing thread or [open a picture issue](https://github.com/dhtm6188-dot/field-english/issues/new?template=picture.md). An original image, an everyday sentence or a local name helps. Only illustrated objects in the course count. Claims and text alone stay on the list.','',
  '| 分类 · Topic | 已收录 · Added | 待补 · Left |','| --- | ---: | ---: |'
];
const sections=[];
for(const [key,list] of groups){
  const {category,topic}=list[0], pending=list.filter(o=>!o.done);
  const title=category+' · '+topic;
  const url=board+'?group='+key+(pending.length?'':'&status=done');
  md.push(`| [${title}](${url}) | ${list.length-pending.length} / ${list.length} | ${pending.length} |`);
  if(pending.length)sections.push('',`### ${title}`,'',`[查认领与投稿 · Check issues and contribute](${url})`,'','| ID | English | 中文 |','| --- | --- | --- |',...pending.map(o=>`| ${o.id} | ${o.en} | ${o.zh} |`));
}
publish('docs/PICTURES-TODO.md',md.concat(sections,'').join('\n'));
const cn=read('README.zh-CN.md'),en=read('README.md');
const tiles=words.filter(w=>w.tile), actions=tiles.filter(w=>!objectKey(w)).length;
const n=fmt(total), missing=fmt(todo.length), examples=fmt(words.filter(w=>w.ex).length);
const distinct=new Set(words.map(w=>norm(w.en)));
const overlap=[...distinct].filter(s=>lexicon.has(s)).length;
const matched=words.filter(w=>lexicon.get(norm(w.en))?.some(([,z])=>z.split('、').includes(w.zh))).length;
const packs=lessons.reduce((v,l)=>v+l.packs.length,0);
const count=fmt(words.length), illustrated=fmt(illustratedWords.length), objects=fmt(tiles.length-actions);
const sceneCount=lessons.length;
const exchanges=lessons.reduce((sum,l)=>sum+l.lines.length,0);
const marks=fmt(Object.values(pictureWords).flat().length);
const groupsByName=new Map();
for(const l of lessons)groupsByName.set(l.group,(groupsByName.get(l.group)||0)+l.items.length);
function banner(text,line){
  const re=/<!-- picture-progress -->[\s\S]*?<!-- end-picture-progress -->/;
  assert.match(text,re);
  return text.replace(re,`<!-- picture-progress -->\n${line}\n<!-- end-picture-progress -->`);
}
publish('README.md',banner(en,`**${summary} objects illustrated** · [${missing} pictures still needed](docs/PICTURES-TODO.md) · [Find or claim an object](${board}) · [Open CSV](docs/pictures-todo.csv)`)
  .replace(/\d+ illustrated situations/,sceneCount+' illustrated situations')
  .replace(/\d+ scenes\*\*/,sceneCount+' scenes**')
  .replace(/\d+ conversational exchanges/,exchanges+' conversational exchanges')
  .replace(/[\d,]+ of 3,000 distinct objects/,n+' of 3,000 distinct objects')
  .replace(/Together they contain [\d,]+ cards/,'Together they contain '+count+' cards'));
publish('README.zh-CN.md',banner(cn,`**已配图 ${summary}** · [待补 ${missing} 种](docs/PICTURES-TODO.md) · [搜索、查认领和投稿](${board}) · [待补 CSV](docs/pictures-todo.csv)`)
  .replace(/[\d,]+ \/ 3,000 种配图物品/,n+' / 3,000 种配图物品')
  .replace(/\d+ 个生活场景/,sceneCount+' 个生活场景')
  .replace(/\d+ 张场景图/,sceneCount+' 张场景图')
  .replace(/\d+ 个场景共/,sceneCount+' 个场景共')
  .replace(/\d+ 轮对话、\d+ 道现场挑战/,exchanges+' 轮对话、'+sceneCount+' 道现场挑战')
  .replace(/当前合计 [\d,]+ 种/,'当前合计 '+n+' 种')
  .replace(/[\d,]+ 个可点标记。另有 [\d,]+ 张物品图卡和 [\d,]+ 张动作图卡/,`${marks} 个可点标记。另有 ${objects} 张物品图卡和 ${actions} 张动作图卡`)
  .replace(/合计对应 [\d,]+ 张课程词卡/,'合计对应 '+illustrated+' 张课程词卡')
  .replace(/共 [\d,]+ 组、[\d,]+ 条场景词卡，按英文写法去重后是 [\d,]+ 个/,`共 ${packs} 组、${count} 条场景词卡，按英文写法去重后是 ${fmt(distinct.size)} 个`)
  .replace(/[\d,]+ 张卡另配双语例句/,examples+' 张卡另配双语例句')
  .replace(/^\| ([^|\n]+) \| [\d,]+ \|/gm,(line,group)=>groupsByName.has(group)?`| ${group} | ${fmt(groupsByName.get(group))} |`:line));
publish('docs/INVENTORY.md',read('docs/INVENTORY.md').replace(/^当前有 .*$/m,
  `当前有 ${illustrated} 张配图课程词卡，对应 ${n} 种物品，距离 3,000 种还差 ${missing} 种。独立图卡中包括 ${objects} 张物品图和 ${actions} 张动作图。另有 ${lessons.length} 张场景图、${marks} 处可点击标记。不同入口可能指向同一张词卡。`));
publish('docs/SOURCES.md',read('docs/SOURCES.md')
  .replace(/[\d,]+ 个场景写法中有 [\d,]+ 个同样收录在词网，合并去重为 [\d,]+ 个英文写法/,`${fmt(distinct.size)} 个场景写法中有 ${fmt(overlap)} 个同样收录在词网，合并去重为 ${fmt(distinct.size+lexicon.size-overlap)} 个英文写法`)
  .replace(/导出表中有 [\d,]+ 行同时匹配/,'导出表中有 '+fmt(matched)+' 行同时匹配'));
console.log(summary,'·',done.length,'completed ·',todo.length,'open');
