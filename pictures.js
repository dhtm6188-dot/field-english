(async function(){
  const get=id=>document.getElementById(id);
  const status=get('status'),query=get('query'),group=get('group'),results=get('results');
  const endpoint='https://github.com/dhtm6188-dot/field-english/issues';
  const params=new URLSearchParams(location.search);
  const format=n=>n.toLocaleString('en-US');
  const compact=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const res=await fetch('data/picture-plan.csv');
  if(!res.ok)throw Error(res.status);
  const plan=picturePlan(await res.text(),objectKeys,objectKey);
  const rows=pictureDirectory(plan,{illustratedWords,objectKey,byId,pictureWords,norm});
  const total=objectKeys.size,open=plan.filter(o=>!o.done).length;
  get('meter').textContent=`已配图 ${format(total)} / 3,000 illustrated · ${(total/30).toFixed(total===3000?0:1)}%　${open?'待补 '+format(open)+' remaining':'共建清单已完成 · Complete'}`;
  document.querySelector('progress').value=total;
  const topics=new Map(rows.map(o=>[o.group,o.category+' · '+o.topic]));
  const collections=[[],[]];
  for(const [value,label] of topics){
    const i=value.startsWith('lesson-')?1:0;
    collections[i].push(new Option(label,value));
  }
  for(const [i,items] of collections.entries()){
    const opt=document.createElement('optgroup');
    opt.label=i?'其他场景 · Other scenes':'共建主题 · Community topics';
    opt.append(...items);group.append(opt);
  }
  for(const row of rows){
    row.terms=[row.id,row.en,row.zh,...row.words.flatMap(w=>[w.en,w.zh])].filter(Boolean).map(compact);
    row.search=[...row.terms,compact(row.category),compact(row.topic)].join(' ');
  }
  if(topics.has(params.get('group')))group.value=params.get('group');
  const initial=params.get('status');
  if(['all','done','open'].includes(initial))status.value=initial;
  query.value=params.get('q')||'';
  const limit=25;
  let page=Math.max(1,parseInt(params.get('page'),10)||1);
  function link(parent,label,url){
    const a=document.createElement('a');
    a.href=url;a.textContent=label;
    parent.append(a);
  }
  function preview(row){
    const box=document.createElement('a'),w=row.card;
    box.href='index.html#'+row.dest;
    box.className='preview';box.setAttribute('aria-label',row.en+' · '+row.zh);
    if(w.tile){
      box.innerHTML=tileImage(w.tile);
      const {sheet}=spriteCell(w.tile);
      box.firstElementChild.style.backgroundImage=`url(assets/atlas/${sheet}.webp)`;
    }else{
      box.innerHTML=art(byId[w.lesson],true);
      const marker=document.createElement('i');
      marker.style.left=row.point[1]+'%';marker.style.top=row.point[2]+'%';
      box.querySelector('.photo').append(marker);
    }
    return box;
  }
  function render(){
    const q=compact(query.value.trim());
    const filtered=rows.filter(o=>(!group.value||o.group===group.value)
      &&(status.value==='all'||(status.value==='done'?o.done&&o.id:!o.done))
      &&o.search.includes(q));
    if(q){
      const rank=o=>o.terms.includes(q)?0:o.terms.some(t=>t.startsWith(q))?1:2;
      filtered.sort((a,b)=>rank(a)-rank(b));
    }
    const pages=Math.max(1,Math.ceil(filtered.length/limit));
    page=Math.min(page,pages);
    get('count').textContent=filtered.length?`${format(filtered.length)} 项 · Results`:
      !open&&status.value==='open'?'本期全部完成，选择「全部物品」查看图卡。 All done. Select All to browse.':
      '没有匹配项，可切换为「全部物品」或重置。 No matches. Try All or Reset.';
    get('prev').disabled=page===1;
    get('next').disabled=page>=pages;
    get('page').textContent=page+' / '+pages;
    results.replaceChildren();
    for(const o of filtered.slice((page-1)*limit,page*limit)){
      const row=document.createElement('article'),info=document.createElement('div'),actions=document.createElement('div');
      const title=document.createElement('strong'),meta=document.createElement('small');
      meta.textContent=(o.id?o.id+' · ':'')+topics.get(o.group);
      title.textContent=o.en+'　'+o.zh;
      info.append(meta,title);
      actions.className='actions';
      if(o.done){
        row.append(preview(o));
        const card=cardLocations.get(o.key);
        if(card)link(actions,'单词卡 · Card','index.html#'+card.url);
        link(actions,'学习 · Study →','index.html#'+o.dest);
      }else{
        link(actions,'查认领 · Issues',endpoint+'?q='+encodeURIComponent('is:issue is:open '+o.id));
        const args=new URLSearchParams({template:'picture.md',title:`[Picture ${o.id}] ${o.en} · ${o.zh}`});
        link(actions,'认领或投稿 · Help ↗',endpoint+'/new?'+args);
      }
      row.append(info,actions);
      results.append(row);
    }
    const state=new URLSearchParams();
    if(group.value)state.set('group',group.value);
    if(status.value!=='all')state.set('status',status.value);
    if(q)state.set('q',query.value.trim());
    if(page>1)state.set('page',page);
    history.replaceState(null,'',location.pathname+(state.size?'?'+state:''));
  }
  function filter(){page=1;render()}
  document.querySelector('form').onsubmit=e=>e.preventDefault();
  document.querySelector('form').onreset=()=>setTimeout(filter);
  query.oninput=group.onchange=status.onchange=filter;
  function move(delta){
    page+=delta;render();
    get('count').scrollIntoView();
  }
  get('prev').onclick=()=>move(-1);
  get('next').onclick=()=>move(1);
  render();
})().catch(err=>{
  document.getElementById('meter').textContent='图录加载失败，请刷新或下载 CSV。 Reload or download the CSV.';
  console.error(err);
});
