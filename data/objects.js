// 覆盖统计按可辨认的实物、食材与零部件计。人物、动作、地点、图表和抽象符号不计。
// 词典释义和纯文字课也不计。保持词卡原文与收藏键，仅在覆盖统计中合并常见别名。
const nonObjects=new Set(`academic advisor|arrow|audience|banker|bar chart|barcode|barista|candidate|cardholder|cbp officer|check-in agent|classmate|clock tower|colleague|control tower|customer|doctor|figure|flight attendant|graduate student|hand|index finger|interviewer|lawn|line chart|main entrance|map pin|mentor|park|passenger|patient|pharmacist|plumber|ponytail|porch|presenter|receptionist|rental agent|renter|river|road|scatterplot|skyscraper|student|thumb|traveler|schedule|lease|booth`.split('|'));
const sameThing = new Map();
for(const line of [
  'coil spring|spring','flat washer|washer','wood chisel|chisel','metal file|file',
  'clip-on reading light|book light','solar garden light|solar light','potted fern|fern',
  'memory stick|ram module','hair clipper|hair clippers','paper bag|lunch sack','parcel|package','clothespins|clothespin','slippers|slipper|house slippers','earrings|earring',
  'bath towels|bath towel','suitcase|rolling suitcase','hinge|door hinge','tie|necktie','smartphone|phone',
  'houseplant|plant','throw pillow|cushion','rug|area rug|bedside rug','folding chair|folding chairs',
  'hand towel|towel|folded towels','computer monitor|monitor','pot lid|lid','dinner plate|plate',
  'house key|key','lamp|table lamp|desk lamp|bedside lamp','bookcase|bookshelf','basil|basil plant',
  'mint|mint plant','rosemary|rosemary plant','tomato|tomato wedges','carrot|diced carrots',
  'zucchini|zucchini rounds','red bell pepper|pepper strips','garlic|clove of garlic',
  'wooden hanger|hanger','claw hammer|hammer','cup|teacup|coffee cup','storage tote|storage bin',
  'nightstand|bedside table','credit card|bank card','sliding door|sliding glass door',
  'cordless drill|drill','steak|t-bone steak','beef cubes|thinly sliced beef|beef strips',
  'chops|pork chop','ground beef|ground meat','shirt|button-up shirt','bed|single bed',
  'camping lantern|lantern','flowerpot|terracotta pot','wheel|front wheel|rear wheel',
  'bench vise|vise','bucket|utility bucket','watering can|water can','spray bottle|plant mister',
  'coffee maker|espresso machine','blanket|throw blanket','pitcher|water carafe',
  'headlight|headlamp','plant stake|bamboo stakes','wallet|card wallet','shelf|shelving unit',
  'work gloves|gardening gloves','toolbox|tool case','spool|wire spool','flashlight|keychain flashlight',
  'umbrella|folding umbrella','coat hook|hook','scissors|kitchen shears'
]){
  const [root,...others]=line.split('|');
  for(const other of others)if(!sameThing.has(other))sameThing.set(other,root);
}
const objectKey=w=>{
  const k=norm(w.en);
  if(nonObjects.has(k)||w.en==='raise your hand'||['actions','moves','chores'].includes(w.tile?.sheet))return '';
  if(w.lesson==='analysis'&&k==='table')return '';
  if(k==='hood')return w.lesson==='jacket'?'jacket hood':'car hood';
  if(k==='sink')return w.lesson==='vanity'?'washbasin':'kitchen sink';
  return sameThing.get(k)||k;
};
const illustratedWords=words.filter(w=>w.tile||pictureWords[w.lesson]?.some(p=>p[0]===w.en));
const objectKeys=new Set(illustratedWords.map(objectKey).filter(Boolean));
