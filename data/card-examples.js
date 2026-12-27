// Bilingual sentences for objects that previously appeared only as scene markers.
const markerSentences = `
checkin-airplane|Is that our airplane at the gate?|登机口那架是我们的飞机吗？
checkin-name tag|I couldn't read the name tag on his jacket.|我没看清他夹克上的名牌。
taxi-taxi|Can you call me a taxi to the airport?|能帮我叫辆去机场的出租车吗？
taxi-front wheel|The front wheel is rubbing against the curb.|前轮蹭到了路缘石。
taxi-back seat window|Can you roll down the back seat window a little?|能把后座车窗降下来一点吗？
class-laptop|Do I need to bring my laptop to class?|上课要带笔记本电脑吗？
class-notebook|I wrote the page number in my notebook.|我把页码记在笔记本里了。
plan-boarding pass|Can I show you my boarding pass on my phone?|我能给你看手机上的登机牌吗？
security-x-ray machine|Does this bag go through the X-ray machine too?|这个包也要过安检机吗？
security-indicator lights|What do those indicator lights mean?|那几个指示灯是什么意思？
gate-jet bridge|We're waiting for the jet bridge to connect.|我们在等登机廊桥对接。
gate-engine|My seat is right next to the engine.|我的座位就在发动机旁边。
gate-landing gear|Did you hear the landing gear come down?|你听见起落架放下来的声音了吗？
gate-seats|Could we get two seats together?|能给我们安排两个挨着的座位吗？
flight-window|I'd love to sit by the window.|我想坐在靠窗的位置。
entry-uniform|Look for someone in a blue uniform.|找一位穿蓝色制服的工作人员。
bags-handle|The handle broke off my suitcase.|我行李箱的提手断了。
coffee-croissant|Could you warm up the croissant for me?|能帮我把可颂加热一下吗？
coffee-to-go cup|Can I get this in a to-go cup?|能把这个装在外带杯里吗？
coffee-apron|There's a coffee stain on my apron.|我的围裙上有块咖啡渍。
apps-smartphone|Can I do that without a smartphone?|没有智能手机也能办吗？
friends-sun hat|I left my sun hat on the bench.|我把遮阳帽落在长椅上了。
friends-striped shirt|I'm the one in the striped shirt.|穿条纹上衣的那个就是我。
friends-bench|Let's meet at the bench by the fountain.|咱们在喷泉旁的长椅那儿见。
library-books|Where can I return these books?|我在哪儿还这几本书？
library-chair|Is anyone using this chair?|这把椅子有人用吗？
tour-armchair|Does the armchair come with the apartment?|租这套公寓带这把扶手椅吗？
tour-houseplant|Would a houseplant get enough light here?|这里的光照够养室内绿植吗？
lease-pen|Can I borrow a pen to sign this?|能借支笔让我签个字吗？
lease-keychain|The spare key is on the same keychain.|备用钥匙在同一个钥匙扣上。
repair-pipe|There's a leak in the pipe under the sink.|水槽下面的管子漏水了。
moveout-cardboard box|Do you have a cardboard box big enough for these books?|有能装下这些书的大纸箱吗？
clinic-telephone|Is there a telephone I can use?|有电话能借我用一下吗？
clinic-computer monitor|Could you turn the computer monitor toward me?|能把电脑显示器转向我这边吗？
clinic-reception desk|Please check in at the reception desk.|请在接待台登记。
clinic-flowers|Where can I put these flowers?|这些花放哪儿合适？
symptoms-stethoscope|The stethoscope feels a little cold.|听诊器有点凉。
symptoms-white coat|The doctor in the white coat just called my name.|穿白大褂的医生刚叫了我的名字。
billing-insurance card|Do you need a copy of my insurance card?|需要我的保险卡复印件吗？
billing-calculator|Could I borrow your calculator to check the total?|能借你的计算器核对一下总额吗？
account-counter|Which counter should I go to?|我该去哪个柜台？
cash-keypad|Can I enter the number on this keypad?|我能在这个数字键盘上输入号码吗？
cash-bank card|The machine kept my bank card.|机器把我的银行卡吞了。
cash-chip|The reader can't read the chip on my card.|读卡器读不出我卡上的芯片。
cash-card slot|I don't see a card slot on this machine.|我没看到这台机器的插卡口。
payments-coins|Do you take coins here?|你们这儿收硬币吗？
rental-car key|Where should I drop off the car key?|我该把车钥匙交到哪儿？
rental-car window|The car window won't roll back up.|车窗升不上去了。
road-dashboard|I noticed a warning light on the dashboard.|我注意到仪表台上亮了个警示灯。
road-air vent|Can you point the air vent away from me?|能把出风口调开一点，别对着我吗？
fuel-hose|The hose won't reach the other side of the car.|油管够不到车的另一边。
fuel-fuel door|How do I open the fuel door on this car?|这辆车的油箱外盖怎么开？
fuel-gas pump|Which gas pump did you use?|你用的是哪台加油机？
breakdown-tow truck|How long will it take for the tow truck to get here?|拖车多久能到？
breakdown-car|My car broke down on the way to work.|我的车在上班路上抛锚了。
breakdown-tow arm|The driver lowered the tow arm.|司机放下了拖臂。
interview-notepad|Can I use my notepad during the interview?|面试时我可以用便笺本做记录吗？
onboarding-stapler|Is there a stapler I can borrow?|有订书机能借我用一下吗？
onboarding-envelope|Put the signed form in this envelope.|把签好字的表放进这个信封。
onboarding-sticky notes|We're almost out of sticky notes.|便利贴快用完了。
onboarding-tape dispenser|There's a tape dispenser on my desk.|我桌上有个胶带座。
meeting-whiteboard|Can I take a picture of the whiteboard?|我能把白板上的内容拍下来吗？
meeting-marker|This marker has dried out.|这支白板笔干了。
handoff-folder|I put the receipts in the blue folder.|我把收据放进蓝色文件夹了。
handoff-employee badge|I left my employee badge at home.|我把员工证忘在家里了。
dorm-closet|Which side of the closet is mine?|衣橱哪边归我用？
enroll-glasses|I can't read that without my glasses.|不戴眼镜我看不清那个。
clubs-table|Is this table taken?|这张桌子有人坐了吗？
clubs-flags|Look for the table with the colorful flags.|找那张挂着彩旗的桌子。
mentor-papers|I left my papers in your office.|我把文件落在你办公室了。
analysis-monitor stand|Can I adjust the height of this monitor stand?|这个显示器支架能调高度吗？
analysis-pencil holder|The spare pens are in the pencil holder.|备用笔在笔筒里。
analysis-mouse|My mouse stopped working this morning.|我的鼠标今天早上不管用了。
conference-clicker|Can I test the clicker before my talk?|报告开始前我能试一下翻页器吗？
revision-manuscript|I brought a printed copy of the manuscript.|我带了一份打印出来的稿子。
shirt-shoulder|The shoulder seam sits too low on me.|这件衣服的肩线对我来说太靠下了。
shirt-sleeve|Could you shorten this sleeve a little?|能帮我把这只袖子改短一点吗？
shirt-button|A button came off my shirt.|我衬衫上掉了颗扣子。
shirt-chest pocket|I keep my pen in the chest pocket.|我把笔放在胸前口袋里。
shirt-hem|The hem is coming undone.|下摆开线了。
shirt-placket|The buttons are hidden under the placket.|扣子藏在门襟下面。
jeans-belt loop|One of the belt loops has torn off.|有个裤袢扯掉了。
jeans-front pocket|My phone barely fits in the front pocket.|我的手机勉强能塞进前袋。
jeans-fly|The zipper on the fly is stuck.|裤门襟的拉链卡住了。
jeans-thigh|These jeans are tight around the thighs.|这条牛仔裤的大腿部分有点紧。
jeans-knee|There's a hole in the knee of my jeans.|我牛仔裤的膝盖处破了个洞。
jeans-pant leg|One pant leg looks longer than the other.|一条裤腿看起来比另一条长。
shoes-tongue|The tongue of my shoe keeps sliding to one side.|我的鞋舌老是滑向一边。
shoes-shoelaces|I need a longer pair of shoelaces.|我要一副长一点的鞋带。
shoes-sole|The sole is coming off my left shoe.|我左脚那只鞋的鞋底快掉了。
shoes-pull tab|The pull tab on the back of my boot ripped.|我靴子后面的提环扯破了。
shoes-eyelet|The lace won't go through this eyelet.|鞋带穿不过这个鞋带孔。
jacket-drawstring|The drawstring came out of my hood.|帽绳从帽子里抽出来了。
jacket-zipper pull|The zipper pull broke off.|拉链头上的拉片断了。
jacket-lining|Is the lining removable?|这件衣服的里衬能拆下来吗？
exterior-hood|How do I open the hood on this car?|这辆车的引擎盖怎么打开？
exterior-grille|There's a crack in the front grille.|车头的进气格栅裂了。
exterior-door handle|The driver's side door handle feels loose.|驾驶座这边的车门把手有点松。
exterior-roof|Can we put a bike rack on the roof?|车顶上能装自行车架吗？
garage-rear window|I can't see out of the rear window.|我从后车窗看不清外面。
garage-rear wiper|The rear wiper isn't working.|后雨刷不动了。
garage-hatch|Could you open the hatch for me?|能帮我打开车尾门吗？
garage-license plate|What's the license plate number?|车牌号是多少？
garage-rear bumper|There's a scratch on the rear bumper.|后保险杠上有道划痕。
garage-tailpipe|There's smoke coming out of the tailpipe.|排气尾管在冒烟。
garage-antenna|The antenna snapped off in the car wash.|洗车时天线断了。
tools-jaws|How wide do the jaws open?|钳口能张开多大？
tools-screwdriver|Do you have a smaller screwdriver?|你有小一点的螺丝刀吗？
tools-shaft|I need a screwdriver with a longer shaft.|我需要一把刀杆长一点的螺丝刀。
tools-teeth|A few teeth on the saw are bent.|这把锯子有几颗锯齿弯了。
paint-paint tray|Could you grab a paint tray from the garage?|你能去车库拿个油漆盘吗？
paint-roller frame|Does this roller cover fit my roller frame?|这个滚筒套配我的滚筒架吗？
paint-roller handle|The roller handle is loose.|滚筒手柄松了。
paint-bristles|The brush is losing bristles.|这把刷子在掉毛。
paint-paint can|Where's the lid for this paint can?|这桶油漆的盖子在哪儿？
paint-paint|How much paint do I need for one wall?|刷一面墙需要多少油漆？
vanity-mirror|The mirror fogs up after every shower.|每次洗完澡镜子都会起雾。
vanity-sink|I left my glasses by the sink.|我把眼镜落在洗手池旁了。
vanity-drawer|My comb is in the top drawer.|我的梳子在最上面的抽屉里。
vanity-cabinet|There are clean towels in the bathroom cabinet.|浴室柜里有干净毛巾。
shower-handheld shower|Does this room have a handheld shower?|这个房间有手持花洒吗？
shower-shower hose|The shower hose is leaking.|花洒软管漏水了。
shower-shower door|The shower door won't close all the way.|淋浴房的门关不严。
shower-towel hook|One of the towel hooks fell off.|有个毛巾钩掉了。
shower-shower shelf|I left my shampoo on the shower shelf.|我的洗发水落在淋浴置物架上了。
meat-scale|Can you put that on the scale for me?|能帮我把那个放到秤上称一下吗？
meat-display case|I'll take the steak at the front of the display case.|我要展示柜最前面的那块牛排。
spice-pan handle|The pan handle is still hot.|锅柄还烫着呢。
spice-salt shaker|Could you pass the salt shaker?|能把撒盐瓶递给我吗？
spice-red bell pepper|I'll slice up a red bell pepper for the salad.|我切一个红甜椒做沙拉。
laundry-control panel|The control panel won't light up.|控制面板不亮了。
laundry-washer door|The washer door is still locked.|洗衣机门还锁着。
sewing-needle|Can you help me thread this needle?|你能帮我穿一下这根针吗？
utensils-box grater|Which side of the box grater should I use?|四面擦丝器该用哪一面？
foyer-door lock|The key won't turn in the door lock.|钥匙插进门锁里转不动。
foyer-handbag|I hung my handbag by the door.|我把手提包挂在门边了。
porch-railing|The railing on the front steps is loose.|门前台阶的栏杆松了。
porch-doorstep|They left the package on the doorstep.|他们把包裹放在了门前台阶上。
wardrobe-jacket|I'll grab my jacket on the way out.|我出门时顺手拿上夹克。
dining-glass|Could I have a glass of water?|能给我一杯水吗？
dining-napkin|Can I get another napkin?|能再给我一张餐巾纸吗？
dining-dining chair|One of the dining chairs wobbles.|有一把餐椅晃悠。
bench-stool|Pull up a stool and sit with us.|搬个凳子过来跟我们一起坐吧。
hobby-garage door|The garage door is stuck halfway open.|车库门开到一半就卡住了。
hobby-handlebars|Can you raise the handlebars a bit?|能把车把调高一点吗？
hobby-rolled mat|The rolled mat is behind the bike.|卷起来的垫子在自行车后面。
`.trim();

// Existing card key | longer sentence + translation | optional informal line, translation, phrase and gloss
const moreSentences = `
hobby-basketball|If you bring the basketball, I'll save us a spot on the court.|你带上篮球，我去球场给咱们占个位置。|Grab your basketball. Let's shoot some hoops!|拿上篮球，咱们去投会儿篮吧！|shoot some hoops|随便打会儿篮球，常用来约朋友。
hobby-soccer ball|The soccer ball that rolled into your yard belongs to my son.|滚进您院子里的那个足球是我儿子的。|Bring a soccer ball and we'll have a kickabout.|带个足球，咱们随便踢踢吧。|have a kickabout|英式口语，指随便踢踢球。
hobby-baseball glove|If your baseball glove is still wet, you can use mine.|要是你的棒球手套还没干，可以用我的。|Grab your glove. Let's play catch.|拿上手套，咱们去玩传接球吧。|play catch|两人来回投球、接球。
hobby-badminton racket|The badminton racket I borrowed is lighter than the one I own.|我借来的羽毛球拍比我自己的轻。|I'll bring the rackets. You bring the birdies.|我带球拍，你带羽毛球。|birdie|北美口语中羽毛球也叫 birdie。
hobby-jump rope|I keep a jump rope in my bag so I can work out when I travel.|我包里常放根跳绳，出门也能锻炼。|Got a spare jump rope? I left mine at home.|有多的跳绳吗？我的忘在家里了。|Got a spare …?|口语里省略了 Have you，问对方有没有多余的。
hobby-dumbbells|When you're done with those dumbbells, could you put them back on the rack?|用完那副哑铃，能把它们放回架子上吗？|Are you still on those dumbbells, or can I grab them?|那副哑铃你还在用吗？我能拿来练吗？|grab|这里是随手拿来用的意思。
hobby-yoga mat|I rolled up my yoga mat as soon as the class ended.|课一结束我就把瑜伽垫卷了起来。|Scoot over a bit so I can fit my mat in.|往旁边挪一点吧，好让我铺下垫子。|scoot over|随口请人往旁边挪挪。
hobby-kettlebell|I can't tell how heavy this kettlebell is because the number has worn off.|这只壶铃上的数字磨掉了，我看不出它有多重。
hobby-boxing gloves|Do I need to buy boxing gloves before I come to the trial class?|来上体验课之前要先买好拳击手套吗？
hobby-tennis ball|I found the tennis ball we lost while we were playing yesterday.|我找到昨天打球时弄丢的网球了。
gymvisit-basketball hoop|The basketball hoop we ordered won't fit in the driveway.|我们订的篮球架放不下，车道不够大。|Let's shoot some hoops before it gets dark.|趁天还没黑，咱们去投会儿篮吧。|shoot some hoops|随便打会儿篮球。
gymvisit-backboard|The ball hit the backboard so hard that the whole hoop shook.|球砸在篮板上，整个篮筐都晃了。
gymvisit-scoreboard|By the time I looked up at the scoreboard, we were already down by ten.|等我抬头看记分牌时，我们已经落后十分了。|We're down by ten, but we're still in it.|咱们落后十分，但还有机会。|still in it|比赛还没失去悬念，依然有机会赢。
gymvisit-whistle|Nobody heard the whistle because the crowd was cheering so loudly.|观众欢呼声太大，谁都没听见哨声。
gymvisit-soccer goal|Would you help me move the soccer goal before practice starts?|训练开始前能帮我挪一下足球门吗？
gymvisit-shin guards|I need shin guards that fit under these socks without sliding down.|我需要能穿在这双袜子里面又不会往下滑的护胫板。
gymvisit-goalkeeper gloves|If the goalkeeper gloves don't fit, can I exchange them after practice?|守门员手套如果不合适，训练后能换吗？
gymvisit-cleats|I left my cleats outside because they were covered in mud.|我的钉鞋沾满了泥，所以放在了外面。
gymvisit-baseball|The baseball that landed in our yard came from the park next door.|掉进我家院子的棒球是从隔壁公园飞来的。
gymvisit-batting helmet|Can I swap this batting helmet for one that fits over my glasses?|能把这顶击球头盔换成一顶戴眼镜也能用的吗？
gymvisit-home plate|From where we were sitting, we could see every play at home plate.|从我们的座位能看到本垒板附近的每一次攻防。
gymvisit-softball|I didn't realize how big a softball was until I held one.|拿在手里我才发现垒球原来这么大。
gymvisit-football helmet|Is a football helmet included in the equipment fee we paid last week?|我们上周交的装备费里包含橄榄球头盔吗？
gymvisit-shoulder pads|The shoulder pads I rented are a little too wide for me.|我租的护肩对我来说有点宽。
gymvisit-rugby ball|If you see a rugby ball with my name on it, could you bring it back?|如果看到写着我名字的橄榄球，能帮我带回来吗？
gymvisit-tennis racket|I'll pick up my tennis racket after the shop has replaced the strings.|等店里给球拍换好线，我就去取。|Want to hit a few balls before dinner?|晚饭前想去打会儿球吗？|hit a few balls|在网球场边这样说，就是约人随便练几拍。
gymvisit-tennis net|The ball clipped the tennis net before it landed on my side.|球擦了一下网，落到了我这边。
gymvisit-table tennis paddle|I prefer a table tennis paddle that feels a little heavier in my hand.|我喜欢拿在手里稍微沉一点的乒乓球拍。
gymvisit-ping-pong ball|I heard the ping-pong ball bounce twice before I saw where it went.|我听见乒乓球弹了两下，才看清它滚到了哪儿。
gymvisit-volleyball|We can play on the beach if somebody brings a volleyball.|要是有人带排球，咱们就能在沙滩上打了。
gymvisit-pickleball paddle|Could I try your pickleball paddle before I decide which one to buy?|决定买哪款之前，我能试试你的匹克球拍吗？
gymvisit-squash racket|How long will it take to restring my squash racket if I leave it here today?|要是今天把壁球拍留在这儿，重新穿线要多久？
gymvisit-golf club|I rented a set of golf clubs because I didn't want to fly with mine.|我不想带着自己的球杆坐飞机，所以租了一套。
gymvisit-golf ball|I lost sight of the golf ball as soon as it went past the trees.|高尔夫球一飞过那排树，我就看不见它了。
gymvisit-golf tee|I found a golf tee in the pocket of a jacket I hadn't worn in months.|我在一件几个月没穿的夹克口袋里发现了一个高尔夫球座。
gymvisit-barbell|I forgot to count the weight of the barbell when I added everything up.|算总重量时，我忘了把杠铃杆本身的重量算进去。
gymvisit-weight plate|Could you let me know when you're finished with the smaller weight plates?|小杠铃片用完了能告诉我一声吗？
gymvisit-weight bench|I wiped down the weight bench before the next person used it.|下一个人用之前，我把举重凳擦了一遍。|Is this bench taken, or can I hop on?|这张凳子有人占着吗？我能用一下吗？|hop on|在健身房里可以用来问能否上器械练一会儿。
gymvisit-squat rack|If you're resting between sets, would you mind sharing the squat rack?|如果你在组间休息，介意和我轮流用深蹲架吗？|Mind if I work in?|介意我和你轮流练吗？|work in|趁对方组间休息轮流用器械。
gymvisit-pull-up bar|I joined this gym because it has a pull-up bar I can actually reach.|我选这家健身房是因为它有一根我够得着的单杠。
gymvisit-resistance band|I packed a resistance band so I could exercise in my hotel room.|我带了根弹力带，这样在酒店房间里也能锻炼。
gymvisit-medicine ball|Which medicine ball did the instructor say we'd need for this exercise?|教练说做这个动作用哪个实心球来着？
gymvisit-exercise ball|The exercise ball kept rolling away whenever I stood up.|我每次一起身，瑜伽球就滚走了。
clubs-treadmill|I usually watch a show while I'm walking on the treadmill.|我在跑步机上走路时通常会追剧。|I was going to hit the treadmill, but every single one was taken.|我本想去跑一会儿，结果跑步机全有人用了。|hit the treadmill|口语里指去跑步机上锻炼。
gymvisit-elliptical|The elliptical next to the window is the only one that's free.|只有窗边那台椭圆机空着。
gymvisit-stationary bike|I booked a stationary bike in the back row so I could follow the others.|我订了后排的一辆健身单车，方便跟着别人练。
gymvisit-rowing machine|I didn't know the rowing machine folded up until someone showed me.|有人演示给我看，我才知道这台划船机能折起来。
gymvisit-stair climber|I got off the stair climber as soon as my class was called.|听到叫我们班集合，我就从登阶机上下来了。
gymvisit-foam roller|Could you show me where to put the foam roller when I'm done?|能告诉我泡沫轴用完后要放到哪儿吗？
gymvisit-yoga block|I left a yoga block by your mat in case you need it.|我在你垫子旁放了块瑜伽砖，万一你要用呢。
gymvisit-ankle weights|Is the weight on the label for both ankle weights or just one?|标签上的重量是两个负重脚环加起来的，还是单个的？
gymvisit-punching bag|I waited until the class was over before I used the punching bag.|我等到下课才去打沙袋。
gymvisit-wrestling mat|Once we roll up the wrestling mats, we'll have room for the chairs.|把摔跤垫卷起来，就有地方放椅子了。
gymvisit-baton|She was already running when I handed her the baton.|我把接力棒交给她时，她已经跑起来了。|I'm moving to a new team, so it's time to pass the baton.|我要换团队了，该把工作交给别人接手了。|pass the baton|从交接棒引申为交接工作或责任。
gymvisit-hurdle|He knocked over the last hurdle but still won the race.|他碰倒了最后一个栏架，但还是赢了比赛。|Getting everyone together was our biggest hurdle.|把大家凑到一起是我们最大的难关。|hurdle|从栏架引申为需要克服的困难。
gymvisit-starting block|The runners adjusted their starting blocks before the race began.|比赛开始前，选手们调整了起跑器。
gymvisit-balance beam|She smiled as soon as she landed her jump on the balance beam.|她在平衡木上跳跃落稳后马上笑了。
gymvisit-gymnastic rings|Are the gymnastic rings still available when there's a class in here?|这里上课时，吊环还能用吗？
gymvisit-discus|The discus landed farther away than anyone expected.|铁饼落得比所有人预想的都远。
gymvisit-vaulting horse|We moved the vaulting horse so the next group could set up.|我们挪开了跳马器械，好让下一组布置场地。
gymvisit-skis|Can I switch to shorter skis if these feel too long?|如果这副滑雪板太长，我能换短一点的吗？
gymvisit-ski poles|The rental shop charged me for ski poles even though I brought my own.|我明明自带了滑雪杖，租赁店还是收了我滑雪杖的钱。
gymvisit-ski boots|I need ski boots that are a little wider around the toes.|我需要鞋头稍微宽一点的滑雪靴。
gymvisit-ski goggles|I couldn't see the trail once my ski goggles fogged up.|滑雪镜一起雾，我就看不清雪道了。
gymvisit-snowboard|I'd like to reserve a snowboard for the weekend if you have any left.|如果还有空余的单板，我想预订周末用。
gymvisit-sled|We took turns pulling the sled back up the hill.|我们轮流把雪橇拉回坡顶。
gymvisit-snowshoes|The snowshoes we rented came with a pair of poles.|我们租的雪地鞋配了一对手杖。
gymvisit-ice skates|Are ice skates included in the price of admission?|门票里包含冰鞋租金吗？
gymvisit-hockey stick|Have you seen the hockey stick I left by the door?|你看见我放在门边的冰球杆了吗？
gymvisit-hockey puck|The goalie stopped the hockey puck just before it crossed the line.|冰球眼看就要过线，守门员把它挡住了。
gymvisit-golf bag|I need a golf bag that I can carry without a cart.|我需要一款不靠球车也能自己背的高尔夫球包。
gymvisit-bowling ball|Try a bowling ball that fits your fingers a little better.|试试拿个指孔更合手的保龄球。
gymvisit-bowling pin|I thought I'd knocked them all down, but one bowling pin was still standing.|我以为全打倒了，可还有一个瓶子立着。
gymvisit-pool cue|Can I swap this pool cue for one that isn't bent?|能把这根台球杆换成一根直的吗？
gymvisit-pool table|We'll grab a bite while we wait for a pool table to open up.|咱们等台球桌空出来的时候先吃点东西。|Fancy a game of pool?|想打局台球吗？|Fancy a …?|英国常用的随口邀约。
gymvisit-dartboard|Let's sit somewhere we can see the dartboard.|咱们坐个能看见飞镖盘的地方吧。
gymvisit-dart|I found the dart that went behind the sofa.|我找到那支掉在沙发后面的飞镖了。
produce-shopping cart|Could you watch my shopping cart while I go back for the milk?|我回去拿牛奶时，能帮我看一下购物车吗？|My cart's got a wonky wheel. Let's swap it out.|我这辆车有个轮子不太对劲，咱们换一辆吧。|wonky|口语，指歪歪扭扭或不太好用。
produce-basket|I should've taken a cart because this basket is getting heavy.|早知道该推辆车，这篮子越来越沉了。|I only popped in for milk, and now my basket's full.|我本来只想顺路买点牛奶，结果篮子都装满了。|pop in|顺道进来一下。
produce-receipt|Could you email me the receipt in case I need to return this?|能把收据发到我邮箱吗？万一要退货还能用。|Hang on to the receipt until you know it fits.|先把收据留着，等确定合身了再说。|hang on to|把东西保留下来。
produce-price tag|The price tag says $15, but it rang up at $20.|价签上写十五美元，结账时却扫出了二十。|At that price, it's a steal!|这个价钱，真是捡到便宜了！|a steal|特别划算的东西，口语用法。
produce-self-checkout|If the line gets any longer, let's try the self-checkout.|队伍再长点，咱们就去试试自助结账吧。|The self-checkout is acting up again.|自助结账机又不太好使了。|act up|机器出毛病、运转不正常。
produce-cash register|I didn't notice the discount was missing until I got to the cash register.|到了收银台，我才发现没打折。
produce-barcode scanner|The barcode scanner couldn't read the label because it was torn.|标签破了，条码扫描器读不出来。
cash-card reader|If the card reader still isn't working, can I pay in cash?|如果刷卡器还是不好用，我可以付现金吗？|Can I just tap it?|我直接碰一下就行吗？|tap|付款时指用卡或手机靠近读卡器感应支付。
gate-vending machine|The vending machine took my money, but nothing came out.|自动售货机扣了钱，东西却没掉出来。|The machine ate my dollar.|这台机器吞了我一美元。|ate my dollar|口语里把机器吞钱说成 ate my dollar。
retail-checkout counter|I think I left a bag at the checkout counter when I paid.|我结账时好像把一个袋子落在收银台了。
retail-checkout divider|I put a checkout divider down so our groceries wouldn't get mixed up.|我放了根分隔棒，免得咱俩买的东西混在一起。
retail-security tag|I came back because the security tag was still attached when I got home.|我到家发现防盗扣没取下来，所以又回来了。
retail-shelf label|Could you check whether the shelf label is for the smaller size?|能查一下货架上的标签是不是小号商品的吗？
produce-coupon|Can I use this coupon even if the item is already on sale?|就算商品已经打折了，我还能用这张优惠券吗？|Can I stack these coupons?|这几张优惠券能叠加用吗？|stack coupons|口语里指同一次购买叠加多张优惠券。
retail-gift card|If the gift card doesn't cover the whole amount, can I pay the rest in cash?|如果礼品卡余额不够，剩下的我可以付现金吗？
produce-loyalty card|I forgot my loyalty card, but I know the phone number on the account.|我忘带会员卡了，但我记得账户绑定的手机号。
retail-store flyer|Is the offer in the store flyer still good if I order online?|我在网上下单也能享受传单上的优惠吗？|Is this deal still on?|这个优惠还在吗？|still on|指活动仍在进行。
retail-mannequin|I'd like to try on the coat that the mannequin in the window is wearing.|我想试试橱窗里模特身上那件大衣。
retail-display rack|Are there any more in the back, or is everything on the display rack?|仓库里还有吗，还是全摆在陈列架上了？
retail-freezer case|I couldn't find the ice cream because they'd moved it to another freezer case.|他们把冰淇淋挪到了另一个冷柜，我没找着。
retail-banner|The banner says half off, but I can't tell which items are included.|横幅上写着五折，但我看不出哪些商品参加活动。|Is everything half off, or just this rack?|全场五折，还是只有这架上的商品？|half off|原价减半，中文说打五折。
retail-awning|I'll wait under the awning while you bring the car around.|你把车开过来的时候，我在遮阳篷下等。
retail-shop sign|The shop sign is so small that I walked right past it.|店招太小了，我直接走过头了。
retail-sandwich board|The sandwich board outside says there's a lunch deal until two.|外面的人字广告牌上写着午餐优惠到两点。
retail-greeting card|Could you help me find a greeting card that's blank inside?|能帮我找一张内页空白的贺卡吗？
retail-wrapping paper|I bought two rolls of wrapping paper because the box was bigger than I expected.|盒子比我想的要大，所以我买了两卷包装纸。
retail-gift bow|Could you put the gift bow on after you've wrapped the box?|盒子包好以后能再加个蝴蝶结吗？
retail-gift tag|I left the gift tag blank so you could write your own message.|我把礼物标签留白了，好让你自己写祝福。
retail-birthday candle|Do you have birthday candles that spell out a name?|有能拼出名字的生日蜡烛吗？
retail-cake topper|Can I return the cake topper if it turns out to be too big?|如果蛋糕插牌太大，我能退吗？
apps-debit card|I used my debit card, but the receipt says I paid in cash.|我用的是借记卡，小票上却写着现金支付。
produce-zucchini|Could you slice the zucchini while I get the rest of the vegetables ready?|我准备其他蔬菜时，你能把西葫芦切成片吗？
produce-broccoli|I'd like two heads of broccoli if you've got any fresh ones left.|还有新鲜的西兰花的话，我要两颗。|I'll grab the broccoli. You get the carrots.|我去拿西兰花，你去拿胡萝卜。|grab|在超市里指顺手去拿或去买。
dining-bowl|Could I get an extra bowl so we can split the soup?|能多给我一个碗吗？我们想分着喝这份汤。|Mind passing me that bowl?|能把那个碗递给我吗？|Mind …?|熟人之间常用的简短请求，省略了 Would you。
produce-romaine lettuce|If they're out of romaine lettuce, could you pick up some spinach instead?|要是罗马生菜卖完了，你能改买点菠菜吗？|We're out of romaine. Is iceberg okay?|罗马生菜没了，球生菜行吗？|be out of|东西用完了或店里卖光了。
diner-menu|Could you bring us another menu so we don't have to share?|能再拿份菜单吗？这样我们就不用合看一份了。|What's good here? The menu's huge!|这家有什么好吃的？菜单也太长了！|What's good here?|向店员或熟客打听推荐菜。
produce-almond|Can you check whether the dressing contains almonds?|能帮我确认一下酱汁里有没有杏仁吗？|I'll pass on the almonds, thanks.|杏仁我就不要了，谢谢。|pass on|这里指婉拒别人提供的东西。
checkin-baggage tag|Could you check whether the airport code on this baggage tag is right?|能帮我核对一下行李条上的机场代码吗？|Hang on, this tag has somebody else's name on it.|等一下，这张行李条上写的是别人的名字。|hang on|请对方稍等一下。
shirt-t-shirt|I bought this T-shirt yesterday, but I'd like to exchange it for a larger size.|这件T恤是我昨天买的，想换大一号。|This tee runs small. I'd go up a size.|这件T恤偏小，我会选大一码。|run small|衣服实际穿起来比标注的尺码小。
parlor-sofa|If we move the sofa over a little, we can fit a lamp next to it.|沙发往旁边挪一点，旁边就能放盏灯了。|You're welcome to crash on my couch tonight.|今晚你可以在我家沙发上凑合睡一晚。|crash on someone's couch|在别人家沙发上临时借宿，适合熟人之间。
vanity-electric toothbrush|I left my electric toothbrush in the bathroom when we checked out.|我们退房时，我把电动牙刷落在浴室了。
laundry-fabric softener|I bought fabric softener by mistake when I meant to buy detergent.|我本想买洗衣液，结果买成了柔顺剂。
examvisit-tongue depressor|Could you explain what the tongue depressor is for before we start?|开始前能告诉我压舌板是做什么用的吗？
rental-sedan|I'd prefer a sedan if there's one available at the same rate.|如果同价位有轿车，我更想租轿车。|Let's stick with the sedan. It's cheaper.|咱们就选轿车吧，便宜些。|stick with|沿用之前的选择。
hobby-tent pole|Could we get another tent pole before we leave the rental office?|离开租借处之前，能换根帐篷杆吗？
hobby-handlebar grip|Do you have a handlebar grip that won't slip when my hands get sweaty?|有没有一种车把套，手心出汗也不容易滑？
tools-claw hammer|Could you put the claw hammer back in the toolbox when you're done?|用完羊角锤能放回工具箱吗？
onboarding-sim ejector tool|I need a SIM ejector tool so I can move my SIM card to my new phone.|我需要一根取卡针，把手机卡换到新手机上。
welcome-school uniform|Do we have to order the school uniform before the term starts?|我们得在开学前订好校服吗？
apps-wall charger|Is there a wall charger I can borrow while I'm waiting for my train?|我等火车的时候能借用一下充电头吗？|My phone's about to die. Got a charger?|我手机快没电了，有充电器吗？|about to die|说手机快没电了，常用这种口语表达。
cash-check|Could you tell me who I should make the check out to?|能告诉我支票上的收款人写谁吗？|Who do I make it out to?|抬头写谁？|make a check out to|把支票开给某个人或机构。
home-stamp|Could you check whether this envelope needs an extra stamp?|能帮我看看这个信封需不需要多贴一张邮票吗？
babyshop-changing pad|I'd like a changing pad that folds up small enough to fit in this bag.|我想要一种折好后能塞进这个包的换尿布垫。
petshop-dog|Could you hold my dog's leash while I tie my shoe?|我系鞋带时能帮我牵一下狗吗？|My dog's a little shy. Mind giving him some space?|我的狗有点怕生，能稍微离远一点吗？|give someone some space|给对方留点空间，这里是请人别靠得太近。
florist-rose|Could you wrap the roses separately so I can give one to each guest?|能把玫瑰分别包起来吗？我想给每位客人送一枝。
musicshop-piano|Could I book the room with the piano for an hour after school?|能预约放学后用一小时那间有钢琴的琴房吗？|I'm a bit rusty. I haven't played the piano in ages.|我手有点生，好久没弹琴了。|a bit rusty|好久没练，技能有点生疏。
class-sketchbook|I always take a sketchbook with me in case I see something I want to draw.|我总随身带着素描本，万一看到想画的东西呢。
holidayvisit-wedding veil|Can I try the wedding veil on with the dress before I decide?|我能先把头纱和婚纱一起试穿再决定吗？
`.trim();

// Resolve by lesson + word so a homonym never receives the wrong examples.
for(const line of markerSentences.split('\n')){
  const [key,ex,cn]=line.split('|');
  const w=book.get(key);
  if(!w||w.ex||!ex||!cn)throw Error('Invalid picture example '+key);
  Object.assign(w,{ex,cn});
}
for(const line of moreSentences.split('\n')){
  const [key,ex,cn,casual,translation,phrase,gloss]=line.split('|');
  const w=book.get(key);
  if(!w?.ex||w.extra||!ex||!cn)throw Error('Invalid extra example '+key);
  w.extra=[{ex,cn}];
  if(casual)w.extra.push({ex:casual,cn:translation,phrase,gloss});
}

// Explain the informal sense in English before the learner asks for a translation.
const phraseMeanings=new Map(Object.entries({
  'hang on':'Wait a moment.',
  'grab':'Pick something up or get it quickly.',
  'be out of':'Have none left.',
  'wonky':"Wobbly or not working as it should.",
  'pop in':'Make a quick visit.',
  'a steal':'A very good deal.',
  'stack coupons':'Use more than one coupon on the same purchase.',
  'act up':'Stop working properly.',
  'hang on to':'Keep something for later.',
  'pass on':'Politely decline something.',
  'ate my dollar':'Took my money without giving me anything.',
  'Mind …?':'A short way to ask “Would you mind …?”',
  'about to die':'Almost out of battery power.',
  "crash on someone's couch":'Spend the night on a friend’s sofa.',
  'make a check out to':'Write the name of the person or business receiving the money.',
  'tap':'Hold a card or phone near the reader to pay.',
  'stick with':'Keep your original choice.',
  'hit the treadmill':'Go for a walk or run on the treadmill.',
  'run small':'Fit more tightly than the size suggests.',
  'give someone some space':'Step back so they feel comfortable.',
  'hop on':'Start using a piece of gym equipment.',
  'shoot some hoops':'Play basketball for fun.',
  'still in it':'Still have a chance to win.',
  'hit a few balls':'Play a little tennis for practice.',
  'work in':'Take turns using the same equipment between sets.',
  'pass the baton':'Hand a task or responsibility over to someone else.',
  'hurdle':'A problem you have to overcome.',
  'Fancy a …?':'An informal British way to ask “Would you like a …?”',
  "What's good here?":'What would you recommend?',
  'still on':'Still happening or available.',
  'half off':'Half the usual price.',
  'a bit rusty':'Out of practice.',
  'have a kickabout':'Play a casual game of football.',
  'play catch':'Throw a ball back and forth.',
  'birdie':'An informal North American word for a shuttlecock.',
  'Got a spare …?':'Do you have an extra one I could use?',
  'scoot over':'Move a little to make room.'
}));
