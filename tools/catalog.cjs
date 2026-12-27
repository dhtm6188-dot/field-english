// Read the same data files as the static app. There is no build step for the website.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const files=['lessons.js','data/topics.js','data/conversations.js','data/paths.js','data/visual.js','data/tiles.js','data/daily.js','data/house.js','data/housecards.js','data/catalog.js','data/objects.js','data/card-examples.js','data/flashcards.js','data/ipa.js','data/pronunciation.js','data/dictionary.js'];
const code=files.map(file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8')).join('\n');
const catalog=vm.runInNewContext(code+'\n;({lessons,byId,journey,challenges,pictureWords,words,book,movedKeys,topicText,exchanges,lexicon,norm,coursePaths,artForPicture,pathData,visualData,tileData,dailyTiles,houseData,houseTiles,rooms,objectKeys,objectKey,illustratedWords,cardChapters,cardLocations,phraseMeanings,ipaLexicon,pronunciationFor,partGlosses,focusOverrides,spokenForm})');
module.exports=catalog;
if(require.main===module){
  const {lessons,lexicon,norm}=catalog;
  const columns=['板块','场景','小任务','英文','中文','对话情境','例句','例句中文','用法','卡片编号','英汉完全匹配的词网编号'];
  const csv=[columns];
  for(const l of lessons)for(const p of l.packs)for(const w of p.items){
    const ids=(lexicon.get(norm(w.en))||[]).filter(([,zh])=>zh.split('、').includes(w.zh)).map(([id])=>id);
    csv.push([l.group,l.title,p.title,w.en,w.zh,w.context,w.ex,w.cn,w.note,w.key,ids.join(' ')]);
  }
  const quote=v=>'"'+(v||'').replaceAll('"','""')+'"';
  process.stdout.write('\ufeff'+csv.map(row=>row.map(quote).join(',')).join('\r\n')+'\r\n');
}
