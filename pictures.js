(async function(){
  const get=id=>document.getElementById(id);
  const status=get('status'),query=get('query'),group=get('group'),results=get('results');
  const endpoint='https://github.com/dhtm6188-dot/field-english/issues';
  const params=new URLSearchParams(location.search);
  const format=n=>n.toLocaleString('en-US');
  const compact=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const res=await fetch('data/picture-plan.csv');
  if(!res.ok)throw Error(res.status);
  const rows=picturePlan(await res.text(),objectKeys,objectKey);
  // Prefer the numbered tile when the same object is also a hotspot in a scene.
  const lookup=new Map(), byTerm=new Map();
  for(const w of illustratedWords){
    const key=objectKey(w);
    if(key && (w.tile || !lookup.has(key)))lookup.set(key,w);
    if(key && w.tile)byTerm.set(norm(w.en),w);
  }
  const total=objectKeys.size,open=rows.filter(o=>!o.done).length;
  get('meter').textContent=`已配图 ${format(total)} / 3,000 illustrated · ${(total/30).toFixed(1)}%　待补 ${format(open)} remaining`;
  document.querySelector('progress').value=total;
  const topics=new Map(rows.map(o=>[o.group,o.category+' · '+o.topic]));
  for(const [value,label] of topics)group.add(new Option(label,value));
  if(topics.has(params.get('group')))group.value=params.get('group');
  if(['all','done','open'].includes(params.get('status')))status.value=params.get('status');
  query.value=params.get('q')||'';
  const limit=25;
  let page=1;
  function link(parent,label,url){
    const a=document.createElement('a');
    a.href=url;a.textContent=label;
    parent.append(a);
  }
  function render(){
    const q=compact(query.value.trim());
    const filtered=rows.filter(o=>(!group.value||o.group===group.value)
      &&(status.value==='all'||(status.value==='done')===o.done)
      &&compact([o.id,o.en,o.zh,o.category,o.topic].join(' ')).includes(q));
    const pages=Math.max(1,Math.ceil(filtered.length/limit));
    page=Math.min(page,pages);
    get('count').textContent=filtered.length?`${format(filtered.length)} 项 · Results`:'没有匹配项，可切换为「全部」或重置。 No matches. Try All or Reset.';
    get('prev').disabled=page===1;
    get('next').disabled=page>=pages;
    get('page').textContent=page+' / '+pages;
    results.replaceChildren();
    for(const o of filtered.slice((page-1)*limit,page*limit)){
      const row=document.createElement('article'),info=document.createElement('div'),actions=document.createElement('div');
      const title=document.createElement('strong'),meta=document.createElement('small');
      meta.textContent=o.id+' · '+topics.get(o.group);
      title.textContent=o.en+'　'+o.zh;
      info.append(meta,title);
      actions.className='actions';
      if(o.done){
        const w=byTerm.get(norm(o.en))||lookup.get(o.key);
        const dest=w.tile?'deck/'+w.tile.sheet:'lesson/'+w.lesson+'/picture';
        link(actions,'已收录 · Study'+(w.tile?' #'+(w.tile.slot+1):'')+' →','index.html#'+dest);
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
    if(status.value!=='open')state.set('status',status.value);
    if(q)state.set('q',query.value.trim());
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
  document.getElementById('meter').textContent='清单加载失败，请刷新或下载 CSV。 Reload or download the CSV.';
  console.error(err);
});
