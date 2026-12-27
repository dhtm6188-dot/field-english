// A topic contains whole decks or selected zero-based slots. Scene markers follow
// the single pictures. Existing card keys continue to own saves and reviews.
const flashTopics=[
  ['sports','运动篇','Sports','gear:5-14 courts training winterplay:0-16',''],
  ['shopping','购物篇','Shopping','errands:0-4 errands:8-9 errands:11 errands:24 storefront:0-20 paydesk:2',''],
  ['produce','果蔬篇','Fruit & vegetables','market veg fruit fruitstand produceaisle specialty:0-32','produce'],
  ['dining','餐饮篇','Eating out','atdiner cafe bakery quickmeal homemeal mains dimsum snacks dessertcase storefront:21-24 errands:14','coffee'],
  ['kitchen','厨房篇','Kitchen','tableware cook hotcook bakeware knifeprep brewcup packed:0-19','kitchen utensils spice stove dining'],
  ['food','食材篇','Groceries','groceries grains condiments bakepantry spices pantry butcher meatcuts seafood dairycase packed:20-24 wraps refills:15-23','meat'],
  ['travel','出行篇','Travel','tripgear commute railair waterways roadsigns carry:0-14 doorstep:17-24 errands:15-23','plan checkin security gate flight entry bags taxi'],
  ['fashion','穿搭篇','Clothing','closet dress outfit accessories fasteners doorstep:15-16 carry:17-19','shirt jeans jacket shoes wardrobe sewing foyer:handbag'],
  ['home','居家篇','Home','lounge sleep cosy night bedlinen stow storage wayout:0-19 wayout:23-24 doorstep:0-9 carry:20-24','tour dorm friends foyer porch parlor bedtime clubs'],
  ['wash','洗护篇','Personal care','groom bathline washroom cosmetics bathroom','shower vanity'],
  ['chores','家务篇','Housekeeping','laundryday scrub carehome tidy refills:10-14 utilities','laundry repair moveout'],
  ['health','就医篇','Health','examroom carekit recovery refills:5-9','clinic symptoms billing pharmacy'],
  ['driving','驾驶篇','Driving','streetcars automotive autocare workfleet:0-14','rental exterior garage road fuel breakdown'],
  ['outdoors','户外篇','Outdoors','backcountry waterside gear:15-19 yardgear:18-24 outdoors','hobby:rolled_mat'],
  ['cycling','骑行篇','Cycling','bikefix gear:0-4 workfleet:15-24 wayout:20','hobby:handlebars'],
  ['tools','维修篇','Tools & repairs','hardware toolbench renovate fastenfix housefix workbench shed gear:22-23','tools paint bench hobby:garage_door'],
  ['office','办公篇','At work','workdevices supplies organize:0-6','onboarding meeting interview handoff analysis conference revision mentor lease'],
  ['school','校园篇','School','schoolday desktools scienceclass','class library enroll'],
  ['tech','数码篇','Technology','digital computerkit avstudio media:0-19','apps screen'],
  ['money','银行篇','Banking','paydesk:0-1 paydesk:3-11 errands:10 errands:12-13','account cash cardhelp payments'],
  ['post','收发篇','Mail & luggage','errands:5-7 paydesk:12-16 doorstep:10-14 organize:7-24 refills:24','home'],
  ['family','育儿篇','Baby & play','nursery familykit refills:0-4 parkday:11-24','babyshop'],
  ['pets','宠物篇','Pets','parkday:0-10 petgoods carry:15-16 wayout:21-22','petshop'],
  ['plants','花木篇','Plants','floristcase treeline botany plants garden yardgear:0-17 gear:20-21 gear:24','green patio'],
  ['music','乐器篇','Instruments','strings winds media:24','musicshop'],
  ['hobbies','手作篇','Arts & crafts','studioarts craftroom handwork',''],
  ['leisure','聚会篇','Celebrations & games','festivities paydesk:17-24 winterplay:17-24 media:20-23','holidayvisit']
];
const ukWords=new Map(Object.entries({
  'shopping cart':'shopping trolley','soccer ball':'football','soccer goal':'football goal',
  'cleats':'football boots','jump rope':'skipping rope','zucchini':'courgette','eggplant':'aubergine',
  'cilantro':'coriander','arugula':'rocket','cotton candy':'candyfloss','potato chips':'crisps',
  'French fries':'chips','gas pump':'petrol pump','gas cap':'petrol cap','license plate':'number plate',
  'windshield':'windscreen','car hood':'bonnet','elevator':'lift',
  'crosswalk':'pedestrian crossing','diaper':'nappy','pacifier':'dummy',
  'airplane':'aeroplane','trash can':'bin','check':'cheque','sedan':'saloon','flashlight':'torch',
  'suspenders':'braces','eraser':'rubber','stroller':'pushchair',
  'faucet':'tap','cotton swab':'cotton bud'
}));
function buildFlashcards(){
  const selected=new Map(),chapters=new Map(),locations=new Map();
  const sources=new Map(),markers=new Map();
  // Match the index's choice for aliases without fetching a CSV in offline mode.
  const preferred=new Set(['bench-washer','bench-spring','bedtime-bath towel']);
  const score=w=>(w.tile?8:0)+(w.extra?4:0)+(w.ex?2:0)+(preferred.has(w.key)?1:0);
  for(const w of illustratedWords){
    const k=objectKey(w);
    if(k&&(!selected.has(k)||score(w)>score(selected.get(k))))selected.set(k,w);
  }
  for(const [id,zh,en,spec,scenes] of flashTopics){
    const chapter={id,zh,en,cards:[]};
    chapters.set(id,chapter);
    for(const [order,token] of spec.split(' ').entries()){
      const [sheet,range]=token.split(':');
      const [start,end=start]=range?range.split('-').map(Number):[0,24];
      for(let i=start;i<=end;i++){
        const key=sheet+':'+i;
        if(sources.has(key))throw Error('Repeated picture slot '+key);
        sources.set(key,{chapter,order:order*100+i});
      }
    }
    for(const scene of scenes.split(' ').filter(Boolean))markers.set(scene.replaceAll('_',' '),chapter);
  }
  for(const [k,w] of selected){
    const t=w.tile,source=t?sources.get(t.sheet+':'+t.slot):null;
    const chapter=t?source?.chapter:markers.get(w.lesson+':'+w.en)||markers.get(w.lesson);
    if(!chapter||!w.cn||!w.ex)throw Error('Incomplete flashcard '+w.key);
    const item={w,key:k,chapter,order:source?.order??10000,uk:ukWords.get(k)||ukWords.get(w.en)};
    chapter.cards.push(item);
    locations.set(k,item);
  }
  for(const chapter of chapters.values()){
    chapter.cards.sort((a,b)=>a.order-b.order);
    chapter.cards.forEach((item,i)=>{item.index=i;item.url='cards/'+chapter.id+'/'+(i+1)});
  }
  return {chapters,locations};
}
const {chapters:cardChapters,locations:cardLocations}=buildFlashcards();
