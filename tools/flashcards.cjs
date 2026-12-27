// UTF-8 export of the actual cards, including alternate sentences and study links.
const {cardChapters,pronunciationFor}=require('./catalog.cjs');
const fields=['主题','Topic','篇内序号','英文','中文','英国也常说','日常例句','例句中文','进阶例句','进阶中文','口语','口语中文','表达','用法','补充说明','词卡编号','学习链接','US IPA','UK IPA','分词（词义及美音、英音）'];
const quote=v=>'"'+String(v??'').replaceAll('"','""')+'"';
const row=values=>values.map(quote).join(',')+'\r\n';
let output='\ufeff'+row(fields);
for(const {cards,zh,en} of cardChapters.values()){
  for(const {w,uk,index,url} of cards){
    const [longer={},casual={}]=w.extra||[];
    const ipa=pronunciationFor(w.en);
    const parts=ipa.words.length===1?'':ipa.words.map(p=>p.term+' '+p.zh+' /'+p.US+'/ /'+p.GB+'/').join(' · ');
    output+=row([zh,en,index+1,w.en,w.zh,uk,w.ex,w.cn,longer.ex,longer.cn,casual.ex,
      casual.cn,casual.phrase,casual.gloss,w.note,w.key,'https://dhtm6188-dot.github.io/field-english/#'+url,'/'+ipa.US+'/','/'+ipa.GB+'/',parts]);
  }
}
process.stdout.write(output);
