// Shared by the community page and the repository export. Fields are plain text without commas.
function picturePlan(csv, included, keyFor) {
  const ids=new Set(), keys=new Set();
  return csv.trim().split(/\r?\n/).slice(1).map(line=>{
    const fields=line.split(',');
    const [id,en,zh,topic,category,group]=fields;
    if(fields.length!==6 || fields.some(s=>!s || s!==s.trim() || /[<>|]/.test(s) || /^[=+@-]/.test(s)) ||
      !/^P\d{4}$/.test(id) || !/^[a-z]+$/.test(group) || !/[a-z]/i.test(en) || !/[一-龥]/.test(zh))
      throw Error('Invalid picture plan row '+line);
    const key=keyFor({en});
    if(!key || ids.has(id) || keys.has(key))throw Error('Duplicate or excluded object '+id+' '+en);
    ids.add(id);
    keys.add(key);
    return {id,en,zh,topic,category,group,key,done:included.has(key),line};
  });
}
if(typeof module!=='undefined')module.exports=picturePlan;
