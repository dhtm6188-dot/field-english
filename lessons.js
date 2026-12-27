// 每个场景一条记录。词条为「英文 | 中文 | 现场例句 | 例句中文」，最后一列可选用法提示。
// 对话按「对方 | 中文 | 我 | 中文」填写。顺序、图片和路线分别维护。
const journey = ['plan','checkin','security','gate','flight','entry','bags','taxi'];
const lessons = [
{
 id:'checkin', art:0, group:'出行', title:'机场值机', en:'At the check-in counter',
 goal:'托运一个箱子，选个靠过道的座位，确认行李托运到哪一站。',
 tip:'check in 是办理值机，check a bag 才是托运行李。柜台问 Any bags to check? 是问有没有行李要托运。想叫住工作人员，用 Excuse me 就够了。',
 words:`check-in counter|值机柜台|Where’s the check-in counter for my flight?|我的航班在哪个柜台办值机？
check-in agent|值机员|The check-in agent printed my boarding pass.|值机员帮我打印了登机牌。
check a bag|托运行李|I’d like to check one bag.|我想托运一件行李。
carry-on|随身行李|Can I take this as a carry-on?|这件能随身带上飞机吗？|英国也常说 hand luggage。
personal item|随身小件物品|Does my backpack count as a personal item?|我的背包算随身小件吗？
aisle seat|靠过道的座位|Could I get an aisle seat?|我可以坐过道边吗？|aisle 里的 s 不发音。
window seat|靠窗的座位|Is there a window seat available?|还有靠窗的座位吗？
boarding pass|登机牌|Could you print my boarding pass?|能帮我打印登机牌吗？
bag tag|行李标签|Can I see the destination on the bag tag?|我能看一下行李标签上的目的地吗？
overweight|超重的|How much over the limit is it?|超重了多少？`,
 talk:`Are you checking any bags today?|今天有行李要托运吗？|Just this suitcase. I’m taking the backpack on board.|就这个箱子。背包我随身带。
Window or aisle?|靠窗还是靠过道？|Aisle, please. Is my bag checked through to Boston?|过道，谢谢。我的行李托运到波士顿吗？
Yes, it is. Here’s your boarding pass.|是的。这是您的登机牌。|Thanks. Do I need to pick it up during my layover?|谢谢。中转时需要先把它取出来吗？`
},
{
 id:'produce', art:1, group:'生活', title:'超市买菜', en:'In the produce section',
 goal:'分清西葫芦和黄瓜，买一颗西兰花，确认标价按磅还是按个算。',
 tip:'美式英语常用 zucchini，英国常说 courgette。买一根可以说 one zucchini。西兰花通常按量说 some broccoli，一整颗说 a head of broccoli。',
 words:`zucchini|西葫芦|Is this a zucchini or a cucumber?|这是西葫芦还是黄瓜？|英式英语里常叫 courgette。
broccoli|西兰花|Could you grab a head of broccoli?|你能拿一颗西兰花吗？|切开的一小朵叫 a floret。
carrot|胡萝卜|Could you grab a bag of carrots?|能帮我拿一袋胡萝卜吗？
tomato|番茄，西红柿|Are these tomatoes ripe?|这些番茄熟了吗？
cucumber|黄瓜|I need two cucumbers for the salad.|我做沙拉要两根黄瓜。
cauliflower|花椰菜（菜花）|Do you have frozen cauliflower?|有冷冻菜花吗？
cilantro|香菜|Could I get a bunch of cilantro?|我想要一把香菜。|英国常把香菜叶叫做 coriander。
scallion|小葱|Where can I find scallions?|小葱在哪儿？|美国也常说 green onion，英国常说 spring onion。
produce section|果蔬区|The fresh herbs are in the produce section.|新鲜香草在果蔬区。
per pound|每磅|Is that price per pound or per item?|这是每磅的价格还是每个的价格？|价签上的 /lb 表示每磅。
checkout|收银台|Is this the line for the checkout?|这是排队结账的地方吗？
paper bag|纸袋|Could I get a paper bag, please?|能给我一个纸袋吗？`,
 talk:`Finding everything okay?|东西都找得到吗？|Actually, where can I find zucchini?|正想问呢，西葫芦在哪儿？
Right over there, next to the cucumbers.|就在那边，黄瓜旁边。|Thanks. Is the broccoli priced by the pound?|谢谢。西兰花是按磅卖的吗？
No, that’s the price per head.|不是，那是一颗的价格。|Great, I’ll take two.|好的，我拿两颗。`
},
{
 id:'taxi', art:2, group:'出行', title:'打车去住处', en:'Getting a ride',
 goal:'司机找不到我。说清上车点、目的地，再告诉司机在哪儿停。',
 tip:'说位置先报航站楼和楼层，再报门号和身边的地标。出租车候车区和网约车上车点可能分开。门号只是练习示例，按现场标识和叫车软件核对。',
 words:`taxi stand|出租车候车区|Where’s the nearest taxi stand?|最近的出租车候车区在哪？|英国常说 taxi rank。
rideshare pickup|网约车上车点|How do I get to rideshare pickup?|网约车上车点怎么走？|在机场找 Uber 或 Lyft 时可留意这类标识。
arrivals level|到达层|I’m on the arrivals level, outside Door 4.|我在到达层，4 号门外面。
curb|路边的道沿|I’m standing by the curb in a blue jacket.|我穿着蓝外套，站在路边。|英式拼写为 kerb。
across from|在……正对面|I’m right across from the coffee shop.|我就在咖啡店正对面。
trunk|汽车后备箱|Could you pop the trunk?|能打开后备箱吗？|英式常说 boot。pop 在这里是随口说的“打开”。
address|地址|Could you take me to this address, please?|麻烦您送我到这个地址。
intersection|十字路口|It’s just past the next intersection.|就在过了下个路口的地方。
drop me off|让我下车|Could you drop me off by the main entrance?|能让我在正门旁边下车吗？
right here|就在这儿|Right here is fine, thanks.|停这儿就行，谢谢。`,
 talk:`I’m outside. Where exactly are you?|我到了。你具体在哪儿？|Terminal 2, outside Door 4. I’m wearing a blue jacket.|2 号航站楼，4 号门外。我穿着蓝外套。
Got it. Where to?|看到了。去哪儿？|To 125 Oak Street, please. It’s across from the library.|请去橡树街 125 号，就在图书馆对面。
Do you want me to pull up to the front?|要我开到正门吗？|Yes, please. Right here is perfect.|好，谢谢。停在这儿正好。`
},
{
 id:'class', art:3, group:'学习', title:'课堂提问', en:'Speaking up in class',
 goal:'没听懂最后一步，礼貌打断，请老师换个例子，再复述确认。',
 tip:'问具体卡在哪一步比只说 I don’t understand 更容易让人帮上忙。称呼可以沿用老师自我介绍时的说法。office hours 是老师留给学生答疑的时间。',
 words:`syllabus|课程大纲|Is the grading policy in the syllabus?|评分规则在课程大纲里吗？
lecture|讲座式授课|Can I record the lecture?|我可以给这堂课录音吗？
seminar|研讨课|Do we need to prepare anything for the seminar?|研讨课需要提前准备什么吗？
go over|再讲一遍|Could you go over that last step again?|能再讲一下最后那一步吗？
clarify|澄清，讲清楚|Could you clarify what you mean by “cost”?|您说的“成本”具体指什么？
example|例子|Could you give us another example?|能再举个例子吗？
office hours|课外答疑时间|Can I stop by during office hours?|我能在答疑时间去找您吗？
teaching assistant|助教|Should I email the TA about this?|这件事我应该发邮件问助教吗？|TA 通常逐个字母读。
due date|截止日期|What’s the due date for the first assignment?|第一次作业哪天交？`,
 talk:`Any questions so far?|到这里大家有什么问题吗？|Could we go over the last step again?|能再讲一下最后一步吗？
Sure. Which part is confusing?|可以。哪一部分不清楚？|Why did we divide by twelve here?|为什么这里要除以十二？
We’re converting the annual cost to a monthly cost.|我们把一年的成本换算成每月的成本。|So this number is the cost per month, right?|所以这个数字是每个月的成本，对吗？`
},
{
 id:'plan', art:4, group:'出行', title:'订票与行前准备', en:'Planning the trip',
 goal:'选航班，读懂转机时间和行李额度，找到预订信息。',
 tip:'订票时看清机场代码和当地日期，保存航班号、预订编号和住宿地址。nonstop 明确表示中途不停站。行李额度及所需证件要按自己的行程单独核对。',
 words:`one-way ticket|单程票|I’m looking for a one-way ticket to Boston.|我在找去波士顿的单程票。
round trip|往返行程|How much is it for a round trip?|往返多少钱？|英式常用 return ticket 表示往返票。
nonstop flight|中途不停的航班|Is there a nonstop flight to San Francisco?|有直飞旧金山的航班吗？
layover|中转停留|I have a two-hour layover in Seattle.|我要在西雅图中转两小时。
connecting flight|转机要搭的下一班飞机|What if I miss my connecting flight?|要是我没赶上下一班飞机怎么办？
baggage allowance|行李额度|What’s the baggage allowance for this fare?|这个票价包括多少行李额度？
confirmation number|预订确认号|Here’s my confirmation number.|这是我的预订确认号。
itinerary|行程单|Could you email me the itinerary?|能把行程单发到我的邮箱吗？
sunglasses|太阳镜|I packed my sunglasses in my carry-on.|我把太阳镜放在随身行李里了。
passport|护照|My name matches the name on my passport.|我的姓名和护照上的一致。`,
 talk:`When are you looking to fly out?|你打算什么时候出发？|Next Friday. Are there any nonstop flights?|下周五。有直飞的吗？
The cheapest option has a layover in Seattle.|最便宜的那班要在西雅图中转。|How long is the layover?|中转要等多久？
Three hours. The nonstop is a little more expensive.|三小时。直飞的贵一点。|I’ll take the nonstop. Does that include a checked bag?|我选直飞的。票价含一件托运行李吗？`
},
{
 id:'security', art:5, group:'出行', title:'过安检', en:'Going through security',
 goal:'找到安检入口，听懂放进托盘和留在包里这两种相反的指令。',
 tip:'各机场和设备的要求可能不同。留意 take out（取出）和 leave in（留在里面）。没听清就先问一句，按当场指示操作。',
 words:`security checkpoint|安检口|Which way is the security checkpoint?|安检口往哪边走？
security officer|安检员|The security officer asked me to wait.|安检员让我等一下。
line|队伍|Is this the end of the line?|这是队尾吗？|英国常说 queue。
bin|安检托盘|Do I need a separate bin for my laptop?|我的电脑需要单独放一个托盘吗？|这里也可以说 tray。
conveyor belt|传送带|Put the bin on the conveyor belt.|把托盘放上传送带。
empty your pockets|掏空口袋|Please empty your pockets.|请把口袋里的东西都拿出来。
take out|取出|Should I take my laptop out?|我要把笔记本电脑拿出来吗？
leave it in|把它留在里面|Can I leave it in my bag?|可以把它留在包里吗？
step aside|往旁边站|Could you step aside for a moment?|请到旁边等一下好吗？`,
 talk:`Please put your bag on the belt.|请把包放在传送带上。|Should I take my laptop out?|电脑需要拿出来吗？
Leave it in your bag. Empty your pockets, please.|留在包里就好。请把口袋掏空。|Do my keys go in the bin too?|钥匙也放进托盘吗？
Yes. Step through when you’re ready.|是的。准备好了就走过来。|Sorry, could you say that last part again?|抱歉，最后那句能再说一遍吗？`
},
{
 id:'gate', art:6, group:'出行', title:'找登机口', en:'Finding your gate',
 goal:'看懂出发屏，确认登机口变更，找到洗手间并听懂分组登机。',
 tip:'terminal 是一整座航站楼，gate 是具体登机口。看屏幕时用航班号核对。boarding time 是开始登机的时间，departure time 是计划起飞的时间。',
 words:`terminal|航站楼|How do I get to Terminal 3?|3 号航站楼怎么走？
departures board|航班出发信息屏|Let’s check the departures board.|我们看一下出发信息屏吧。
gate|登机口|Is this the gate for the flight to Boston?|这是飞波士顿的登机口吗？
gate agent|登机口工作人员|Ask the gate agent about the delay.|问问登机口工作人员延误的情况。
gate change|登机口变更|There’s been a gate change.|登机口变了。
restroom|公共洗手间|Is there a restroom nearby?|附近有洗手间吗？|英国日常常说 toilets。
water fountain|公共饮水台|Is there a water fountain near the gate?|登机口附近有饮水台吗？
boarding group|登机组别|Which boarding group are they calling?|现在叫到哪一组登机了？
delayed|延误了|Our flight has been delayed by an hour.|我们的航班延误了一小时。
final call|最后一次登机广播|This is the final call for Flight 218.|这是 218 次航班的最后一次登机广播。`,
 talk:`Which flight are you on?|你坐哪趟航班？|Flight 218. Is it still leaving from B12?|218 次。还是在 B12 登机吗？
It’s been moved to B20, just past the restrooms.|换到 B20 了，过了洗手间就是。|Thanks. Have they started boarding yet?|谢谢。已经开始登机了吗？
Yes, they’re boarding Group 2 now.|是的，现在是第 2 组。|I’m in Group 3. I’ll wait here.|我是第 3 组的。我在这儿等。`
},
{
 id:'flight', art:7, group:'出行', title:'机舱里开口', en:'On board',
 goal:'找到座位，请邻座借过，向乘务员要水或毛毯。',
 tip:'flight attendant 是乘务员的职业名。需要帮助时，用 Excuse me, could I get…? 比直接喊职业名自然。想走出座位时可以说 Could I squeeze by?',
 words:`flight attendant|乘务员|I’ll ask a flight attendant.|我去问一下乘务员。
row|一排座位|Are we in the right row?|我们找对排了吗？
overhead bin|头顶行李舱|Is there room in the overhead bin?|头顶行李舱还有位置吗？
seat belt|安全带|Please fasten your seat belt.|请系好安全带。
tray table|小桌板|Please put your tray table up.|请收起小桌板。
squeeze by|侧身借过|Excuse me, could I squeeze by?|不好意思，能让我过去吗？
still water|无气饮用水|Still water, please. No ice.|请给我无气水，不加冰。
blanket|毛毯|Could I get an extra blanket?|能再给我一条毛毯吗？
lavatory|飞机上的洗手间|Is the lavatory occupied?|洗手间有人吗？`,
 talk:`Can I get you something to drink?|您想喝点什么？|Water, please.|请给我水。
Still or sparkling?|无气的还是气泡水？|Still, please. And could I get a blanket?|无气的，谢谢。能再给我一条毛毯吗？
Of course. Anything else?|当然。还需要别的吗？|That’s all, thank you.|就这些，谢谢。`
},
{
 id:'entry', art:8, group:'出行', title:'入境问答', en:'At passport control',
 goal:'听出对方在问来意、停留时间还是住宿地点，没听清时请对方重说。',
 tip:'这里演练的是一位参会旅客的虚构行程。只练听懂问题和组织语言，实际回答要符合自己的真实情况。passport control 查验人员证件，customs 涉及携带的物品。',
 words:`passport control|护照查验处|Which way is passport control?|护照查验处往哪边走？
CBP officer|美国海关与边境保护局官员|The CBP officer asked for my passport.|边检官员要看我的护照。
purpose of your trip|旅行目的|What’s the purpose of your trip?|你这次来是做什么的？
conference|会议|I’m here for a conference.|我是来参加会议的。
length of stay|停留时长|How long will you be staying?|你会停留多久？
hotel reservation|酒店预订|Here’s my hotel reservation.|这是我的酒店预订信息。
return flight|返程航班|My return flight is on Sunday.|我的返程航班是周日的。
customs|海关|Where do I go for customs?|去海关往哪儿走？
declare|申报|I have some food to declare.|我有一些食品要申报。
more slowly|再慢一点|Could you repeat that more slowly, please?|能麻烦您慢一点再说一遍吗？`,
 talk:`What brings you to the United States?|这次来美国是做什么的？|I’m attending a conference in Boston.|我来波士顿参加一个会议。
How long are you staying?|你要待多久？|Six days. I fly back on Sunday.|六天。周日飞回去。
Where will you be staying?|你住在哪儿？|At a hotel near the conference center. Here’s the address.|住在会议中心附近的酒店。这是地址。`
},
{
 id:'bags', art:9, group:'出行', title:'取行李与转机', en:'At baggage claim',
 goal:'找对行李转盘，描述没到的箱子，问清转机要不要重新托运。',
 tip:'以旧金山机场常规国际转机为例，过完入境检查通常要提取托运行李、过海关，再按指示交运行李。出发地已预先清关等情况有差别，按实际路线核对。',
 words:`baggage claim|行李提取处|How do I get to baggage claim?|行李提取处怎么走？|英国常见 baggage reclaim。
carousel|行李转盘|Which carousel is for Flight 218?|218 次航班在哪个转盘取行李？
luggage cart|行李推车|Where can I get a luggage cart?|在哪能找到行李推车？|英式常说 luggage trolley。
suitcase|行李箱|It’s a red hard-shell suitcase.|是个红色硬壳行李箱。
claim check|托运行李凭条|Here’s my baggage claim check.|这是我的托运行李凭条。
baggage service office|行李服务处|Where’s the airline’s baggage service office?|这家航空公司的行李服务处在哪？
missing bag|找不到的行李|I need to report a missing bag.|我要登记一件没找到的行李。
recheck|重新托运|Where do I recheck my bag?|在哪重新托运行李？
shuttle|接驳车|Is there a shuttle to the other terminal?|有去另一个航站楼的接驳车吗？`,
 talk:`Can I help you?|有什么能帮您的吗？|My bag didn’t come out on the carousel.|我的行李一直没从转盘上出来。
Can you describe it?|能描述一下吗？|It’s a red suitcase with a green ribbon on the handle.|是个红箱子，提手上有根绿丝带。
Do you have your claim check?|有行李凭条吗？|Yes, here it is. Could I get a reference number for the report?|有，在这儿。能给我一个登记编号吗？`
},
{
 id:'kitchen', art:10, group:'生活', title:'厨房做饭', en:'In the kitchen',
 goal:'和室友一起做晚饭，借一只碗，把蔬菜洗净、切片、沥干。',
 tip:'a bowl 是一只碗，a bowl of rice 是一碗饭。说切菜时加上形状很实用。slice 是切片，dice 是切丁，chop 是切碎或切块。',
 words:`bowl|碗|Could you pass me a bowl?|能递给我一个碗吗？
plate|盘子|Put the toast on a plate.|把吐司放在盘子上。
cutting board|砧板，菜板|Where’s the cutting board?|菜板在哪儿？|英国常说 chopping board。
colander|滤水盆|Drain the pasta in a colander.|用滤水盆把意面沥干。
knife|刀|Could you pass me the kitchen knife?|能把菜刀递给我吗？
peeler|削皮器|Do we have a vegetable peeler?|我们有蔬菜削皮器吗？
skillet|平底煎锅|Heat a little oil in the skillet.|在平底锅里热一点油。
lid|锅盖，盖子|Does this pot have a lid?|这个锅有盖子吗？
rinse|用水冲洗|Could you rinse the broccoli?|能把西兰花冲一下吗？
slice|切成片|Slice the zucchini into thin rounds.|把西葫芦切成薄圆片。
leftovers|剩饭剩菜|I’ll put the leftovers in the fridge.|我来把剩菜放进冰箱。`,
 talk:`What do you need?|你要什么？|Could you grab a bowl for me?|能帮我拿只碗吗？
The big one or the little one?|大的还是小的？|The big one. I’m making a salad.|大的。我要做沙拉。
Want me to chop the vegetables?|要我帮忙切菜吗？|Yes, please. Could you slice the zucchini really thin?|好啊。能把西葫芦切得薄一点吗？`
},
{
 id:'coffee', art:11, group:'生活', title:'咖啡店点单', en:'At a coffee shop',
 goal:'选大小杯、换燕麦奶，听懂堂食还是外带，再问取餐位置。',
 tip:'店员问 For here or to go? 是问堂食还是外带。英国常听到 Eat in or take away? 想结束点单，用 That’s it, thanks 就很自然。',
 words:`barista|咖啡师|The barista will call your name.|咖啡师会叫你的名字。
drip coffee|滴滤咖啡|Can I get a small drip coffee?|能给我一小杯滴滤咖啡吗？
iced latte|冰拿铁|I’ll have a medium iced latte.|我要一杯中杯冰拿铁。
oat milk|燕麦奶|Could I get that with oat milk?|可以换成燕麦奶吗？
decaf|低咖啡因咖啡|Can you make that decaf?|那杯能做成低咖啡因的吗？
for here|在店里吃喝|For here, please.|堂食，谢谢。
to go|外带|Can I get that to go?|可以做成外带的吗？
on the side|另外分开放|Could I get the cream on the side?|奶油能另外放吗？
pickup counter|取餐台|Is that the pickup counter?|那是取餐台吗？`,
 talk:`What can I get started for you?|您要点什么？|A medium iced latte with oat milk, please.|一杯中杯燕麦奶冰拿铁，谢谢。
For here or to go?|堂食还是外带？|To go, please. That’s it.|外带。就这些。
Can I get a name for the order?|留个取餐的名字好吗？|Lin. L-I-N. Where do I pick it up?|Lin，拼作 L-I-N。在哪儿取？`
},
{
 id:'apps', art:12, group:'数字生活', title:'地图与常用软件', en:'Maps and messaging',
 goal:'朋友让你发定位、查路线、加群。分清公司名、产品名和具体操作。',
 tip:'Google 提供搜索、地图和邮箱等服务。Meta 是 Facebook、Instagram、WhatsApp 等产品背后的公司。约人时问清在哪个应用联系，没必要一次装全。',
 words:`Google Search|谷歌搜索|Let me google the opening hours.|我搜一下营业时间。|口语中 google 也能作动词。
Google Maps|谷歌地图|Can you send me a Google Maps link?|能发给我一个谷歌地图链接吗？
Gmail|谷歌邮箱|I’ll check my Gmail for the confirmation.|我去谷歌邮箱里查一下确认邮件。
Meta|科技公司名|Is Instagram part of Meta?|Instagram 是 Meta 旗下的吗？|这里是公司名。发消息要说清用哪个应用。
WhatsApp|即时通信应用|Are you on WhatsApp?|你用 WhatsApp 吗？
Instagram|图片与视频社交平台|What’s your Instagram handle?|你的 Instagram 用户名是什么？|handle 是账号名。私信常说 DM。
Facebook group|脸书群组|Is there a Facebook group for the neighborhood?|这个社区有脸书群组吗？
drop a pin|在地图上标个点|Could you drop a pin and send it to me?|你能在地图上标个点发给我吗？
directions|路线指引|How do I get walking directions?|怎么看步行路线？
group chat|群聊|Can you add me to the group chat?|你能拉我进群吗？`,
 talk:`Want me to text you the address?|要我发短信告诉你地址吗？|Could you send me a pin instead? There are two entrances.|能发个定位吗？那儿有两个入口。
Sure. Are you on WhatsApp?|行。你用 WhatsApp 吗？|Yes. Could you add me to the group chat too?|用。能顺便拉我进群吗？
Just sent you the link. Did you get it?|刚把链接发给你了。收到了吗？|Got it. I’ll meet you at the north entrance.|收到了。北门见。`
},
{
 id:'friends', art:13, group:'社交', title:'和朋友约饭', en:'Making plans',
 goal:'听懂朋友临时发出的邀请，能答应、婉拒，也能再约个时间。',
 tip:'How’s it going? 在擦肩而过时常是打招呼，简短回应再问回去就好。答应邀约可以说 I’m down。想改天再聚，就提一个具体时间，让对方知道你确实想去。',
 words:`How’s it going?|最近怎么样？|Pretty good. How about you?|挺好的。你呢？
I’m down.|我愿意去。|I’m down for pizza.|我愿意去吃披萨。|偏美式，朋友间。I’m feeling down 则是心情低落。
take a rain check|这次先不了，改天吧|Can I take a rain check?|能改天再约吗？|常见于美式口语。真想再约可以提个日期。
grab dinner|一起随便吃顿晚饭|Want to grab dinner after class?|下课后要不要一起吃个晚饭？|美式日常邀约，语气随意。
work for me|对我来说合适|Friday works for me.|周五我可以。
count me in|算我一个|If you’re getting pizza, count me in!|你们要吃披萨的话算我一个！
book a table|订座|Should I book a table for four?|要不要我订四个人的位子？
under my name|用我的名字订的|The reservation’s under my name.|位子是用我的名字订的。|到店报预订姓名时用。比如 It’s under Lin.
split the bill|分摊餐费|Shall we split the bill?|咱们分摊餐费好吗？|如果想各自付各自点的，可以向店员要 separate checks。
no worries|没事，别担心|No worries. We can go another time.|没关系。我们可以下次去。`,
 talk:`Hey, how’s it going?|嘿，最近怎么样？|Pretty good. How about you?|挺好的。你呢？
Good! A few of us are grabbing dinner. Wanna join?|挺好！我们几个人要去吃饭。一起吗？|Can I take a rain check? I’ve got class tonight.|能改天吗？今晚我有课。
No worries. How about Friday?|没事。周五呢？|Friday works for me. What time?|周五可以。几点？`
},
{
 id:'home', art:14, group:'生活', title:'公寓收快递', en:'Getting a delivery',
 goal:'告诉快递员怎么进楼，分清楼层和房号，找回显示已送达的包裹。',
 tip:'美国的 first floor 通常指地面这一层，英国常把这一层叫 ground floor，再往上一层叫 first floor。实际以楼内标识为准。说地址时带上楼号和房号。',
 words:`apartment|公寓|I’m in Apartment 3B.|我住在 3B 室。|英国常说 flat，地址上 Apt. 是 apartment 的缩写。
unit number|房号|What’s your unit number?|你的房号是多少？
doormat|门垫|The package is on the doormat.|包裹就在门垫上。
front door|正门|Could you leave it at the front door?|能把它放在正门口吗？
lobby|大堂|I’ll meet you in the lobby.|我到大堂找你。
buzzer|门禁呼叫器|Press the buzzer for 3B.|按 3B 的门铃。
buzz you in|遥控开门让你进来|I’ll buzz you in.|我给你开门。
elevator|电梯|The elevator is on your left.|电梯在你左手边。|英国常说 lift。
package|包裹|I’m expecting a package.|我在等一个包裹。|英国也常说 parcel。
mailroom|收发室|Did you check the mailroom?|你去收发室找过吗？
delivered|已送达|It says delivered, but I can’t find it.|上面显示已送达，可是我找不到。`,
 talk:`I’m at the front door. Which unit is it?|我在正门。您是哪一户？|3B. Could you ring the buzzer?|3B。能按一下门铃吗？
Is it okay to leave it in the lobby?|可以放大堂吗？|Could you leave it in the mailroom instead?|能帮忙放收发室吗？
Where’s that?|在哪儿呢？|Just past the elevators, on your right. Thanks!|过了电梯就在右边。谢谢！`
},
{
 id:'library', art:15, group:'学习', title:'图书馆借书', en:'At the campus library',
 goal:'按索书号找书，遇到书被借走时预约，顺便订一间小组讨论室。',
 tip:'check out 在图书馆可以指借出，在酒店则是退房。看到 on hold 要结合上下文判断，借书时通常指已被预约。借期和续借条件看本馆说明。',
 words:`student ID|学生证|Can I use my student ID to check out books?|可以用学生证借书吗？
circulation desk|借还书服务台|Where’s the circulation desk?|借还书服务台在哪儿？
catalog|馆藏目录|I found the title in the online catalog.|我在网上的馆藏目录里找到了这本书。
call number|索书号|Here’s the call number.|这是索书号。
stacks|书架区|Are the stacks upstairs?|书架区在楼上吗？
checked out|已被借出|All the copies are checked out.|所有复本都被借走了。
place a hold|预约借书|Could I place a hold on this book?|我能预约这本书吗？
renew|续借|Can I renew it online?|能在网上续借吗？
study room|自习室，研讨室|Can we book a group study room for two hours?|我们能订两小时的小组研讨室吗？`,
 talk:`Do you have the call number?|你有索书号吗？|Yes, but I couldn’t find the book on the shelf.|有，但我在架子上没找到这本书。
It’s checked out. Would you like to place a hold?|被借走了。你要预约吗？|Yes, please. How will I know when it’s ready?|好的。书到了我怎么知道？
We’ll email you when you can pick it up.|可以来取的时候我们会发邮件。|Great. Where do I pick it up?|好。到哪里取呢？`
}
];

// 现场挑战。任务 | 对方的话 | 中文 | 合适的回答 | 干扰项一 | 干扰项二 | 解析
const challenges = {
  plan:'你还在订票。要问清机票包不包含托运行李。|This is our lowest fare.|这是我们最低的票价。|Does that include a checked bag?|Where do I pick up my bags?|Can I get a window seat?|fare 指票价。问包含什么，用 Does that include…? 另外两句在问取行李和选座。',
  checkin:'背包随身带，只托运箱子。|Are you checking both bags?|两件都托运吗？|Just the suitcase. I’ll carry the backpack on.|Yes, both of them.|No, I’m not checking anything.|Just 限定只托运箱子。both 是两件都托运，not checking anything 是一件也不托运。',
  security:'电脑还在背包里。你不确定自己有没有听对，想复述确认。|You can leave your laptop in your bag.|你可以把电脑留在包里。|So I can keep it in my backpack, right?|So it needs a separate bin, right?|So I have to take it out, right?|leave it in 和 keep it in 都表示留在里面。separate bin 和 take it out 都涉及把电脑取出来。',
  gate:'你在 B12，想确认下一步往哪边走。|The gate has changed from B12 to B20.|登机口从 B12 换到了 B20。|Which way is B20?|Is this the line for B12?|What time do we land?|from 是原位置，to 是新位置。Which way is…? 可以直接问方向。',
  flight:'你只想要不带气、不加冰的水。|Still or sparkling?|要无气的还是气泡水？|Still, no ice, please.|Sparkling, no ice, please.|Still, with extra ice, please.|still 在点水时指无气的。sparkling 指带气，extra ice 是多加冰。',
  entry:'按本次练习设定，你住六天，来参加会议。只回答对方问的那件事。|How long will you be staying?|你会停留多久？|Six days.|At a hotel near the conference center.|I’m here for a conference.|How long 问时长，Where 问地点，What brings you here 问来意。实际交流按自己的情况如实回答。',
  bags:'行李没到。工作人员现在想知道箱子长什么样。|What does your bag look like?|你的包是什么样的？|It’s red with a ribbon on the handle.|I got in at six.|I checked it in Seattle.|look like 问外观。颜色和显眼的标记比抵达时间、托运地点更能帮对方辨认箱子。',
  taxi:'司机还没接到你。你在 2 号航站楼，穿蓝外套，想让对方找到你。|I can’t see you. Where are you standing?|我看不到你。你站在哪儿？|Terminal 2, outside Door 4. Blue jacket.|I’m going to 125 Oak Street.|Right here is fine, thanks.|先说航站楼和门号，再给衣服颜色。第二句回答 Where to?，第三句用在已经快到、请司机停车时。',
  produce:'你看到西兰花标价 $2.49/lb，想确认自己理解得对不对。|Can I help you with anything?|有什么需要帮忙的吗？|Is that $2.49 per pound?|Is that $2.49 per head?|Is that $2.49 a bag?|lb 是 pound 的缩写。per head 指每颗，a bag 指每袋。同样的数字，计价单位可能不同。',
  kitchen:'室友已经洗好了西葫芦。你希望切成薄薄的圆片。|How do you want me to cut this?|你想让我怎么切？|Could you slice it into thin rounds?|Could you dice it?|Could you peel it?|slice into thin rounds 是切薄圆片，dice 是切丁，peel 是削皮。',
  coffee:'店员已经记下你要冰拿铁。你赶着上课，需要带走。|For here or to go?|堂食还是外带？|To go, please.|For here, please.|With oat milk, please.|to go 是外带。with oat milk 说明换什么奶，没有回答在哪儿喝。',
  apps:'东西两扇门共用一个街道地址。你要朋友发具体的碰面点。|Should I text you the street address?|要我发街道地址给你吗？|Could you send me a pin for the east entrance?|Can I have the ZIP code?|What’s your Instagram handle?|pin 表示地图上的一个点。ZIP code 是邮编，handle 是账号名。',
  home:'你的包裹到了。你想让快递员放收发室。|Where should I leave the package?|包裹放在哪儿好？|In the mailroom, please.|I’ll be home tomorrow.|I’m expecting a package.|对方问放置地点，直接用 In the mailroom 即可。后两句只说明时间或你在等包裹。',
  friends:'朋友约你今晚聚餐。你今晚有课，但想改约周五。|Wanna grab dinner tonight?|今晚要不要一起吃饭？|Can I take a rain check? How about Friday?|I’m down. See you tonight!|I’m on my way.|take a rain check 可以委婉改约。I’m down 在这里表示答应了，on my way 则是已经在路上。',
  class:'你听清了每个词，但没懂为什么要除以十二。|Which part should we go over?|我们需要再讲哪部分？|Why do we divide by twelve here?|Could you speak a little louder?|When is the assignment due?|直接说出卡住的步骤。louder 是请对方大声些，due 是问什么时候交。',
  library:'书被别人借走了。你想等对方归还后借阅。|All our copies are checked out.|我们所有的复本都借出去了。|Could I place a hold?|Can I renew my copy?|Can I book a study room?|place a hold 是排队预约，renew 是续借已经在手里的书，book a study room 是订研讨室。'
};

// [词条英文, 在整张场景图中的横向百分比, 纵向百分比]
const pictureWords = {
  produce:[['zucchini',59,32],['broccoli',22,29],['carrot',75,42],['tomato',38,63],['paper bag',59,83]],
  kitchen:[['bowl',57,60],['colander',78,50],['cutting board',38,82],['knife',69,81]],
  checkin:[['check-in agent',32,28],['check-in counter',76,88]],
  security:[['bin',66,68],['conveyor belt',30,85]],
  bags:[['suitcase',54,53],['carousel',27,86]],
  home:[['package',76,77],['doormat',44,90],['front door',45,40]],
  plan:[['passport',27,47],['sunglasses',63,80]],
};
