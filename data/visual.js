// ! 为图片上的点击位置，按百分比记录。每个位置的词也会进入本课词卡。
const visualData = `
#生活图解
shirt|衬衫与领口|Shirts and collars|指认衣领、门襟、袖口，试衣时说清哪里紧、哪里长。|button-up 泛指前襟用纽扣扣合的衬衫。严格说 button-down 的领尖还可以用小扣子固定。
!collar衣领:44,15/shoulder肩部:70,17/sleeve袖子:20,52/cuff袖口:88,86/button纽扣:50,49/chest pocket胸前口袋:61,44/hem下摆:37,94/placket门襟:50,77
@不同上衣|dress shirt正装衬衫/blouse女式衬衣/undershirt汗衫/tank top背心/camisole吊带背心/crop top短款上衣/turtleneck高领衫/sweater毛衣/sweatshirt卫衣/jersey球衣/tunic长款上衣/vest马甲/flannel shirt法兰绒衬衫/linen shirt亚麻衬衫/short-sleeved短袖的/long-sleeved长袖的
@看版型和领型|neckline领口/crew neck圆领/V-neck鸡心领/scoop neck大圆领/stand collar立领/spread collar敞角领/buttonhole扣眼/top button最上面的扣子/back panel后片/yoke肩部过肩拼片/seam缝线/side slit侧开衩/armhole袖窿/French cuffs法式双折袖口/cufflinks袖扣/collar point领尖/breast pocket胸袋/curved hem弧形下摆/dropped shoulder落肩/sleeveless无袖的
@面料与花纹|cotton棉/linen亚麻/silk真丝/wool羊毛/cashmere羊绒/polyester聚酯纤维/nylon尼龙/blend混纺/knit针织面料/striped条纹的/plaid格纹的/polka dots圆点/floral碎花的/solid color纯色/pattern图案/print印花
@试穿时怎么说|try on试穿/fitting room试衣间/size chart尺码表/regular fit常规版型/slim fit修身版型/relaxed fit宽松版型/oversized宽大的/true to size尺码正常/too tight太紧/too loose太松/see-through透的/itchy扎人的/breathable透气的/wrinkle-resistant抗皱的/shrink缩水/stretch弹性
@穿上和整理|put on穿上/take off脱下/pull over your head从头套上/roll up your sleeves卷起袖子/roll down your sleeves放下袖子/tuck in a shirt把衬衫塞进裤腰/leave it untucked让衣摆露在外面/undo a button解开扣子/straighten the collar整理衣领/pop the collar竖起领子/smooth out抚平/fold up折好/hang up挂起来/change into换上/layer over叠穿在外面/match搭配
>How does the shirt fit?|衬衫合身吗？|The collar is a little tight.|领子有点紧。
>How about the sleeves?|袖子呢？|They’re long. The cuff covers my hand.|太长了，袖口都盖住手了。
>Would you like a different cut?|要试另一种剪裁吗？|Yes. Do you have a relaxed fit?|好，有宽松版吗？
+商店问尺码|A|This one runs small.|这款偏小。|Could I try a medium, then?|那能试试中号吗？|runs small|尺码偏小|店员常用，偏大是 runs large。
+朋友帮忙看穿搭|B|Are you wearing that to dinner?|你穿这件去吃饭吗？|Yes, I’ll dress it up with a tie.|嗯，我会加条领带，穿正式些。|dress it up|把它搭得正式些|指改变搭配。
?衬衫肩宽正好，但领口紧。|Where is it too tight?|哪里太紧？|Just around the neck.|The sleeves are too long.|It’s a bit loose at the waist.|around the neck 指脖子周围，试衬衫时即领口处。

jeans|裤子与腰围|Jeans and alterations|量腰围和裤长，请裁缝收腰、放宽或改短。|美式裤装的 W 和 L 常指腰围和内侧裤长。试穿时也可以直接折到想要的长度说 About here.
!waistband裤腰:36,6/belt loop裤袢:55,8/front pocket前袋:67,18/fly裤门襟:50,23/thigh大腿部:39,38/knee膝盖处:60,57/pant leg裤腿:36,74/hem裤脚边:64,94
@选裤型|pants裤子/trousers长裤（英）/slacks西裤/chinos斜纹棉布裤/leggings紧身打底裤/joggers束脚运动裤/sweatpants运动长裤/overalls背带工装裤/capri pants七分裤/straight-leg直筒的/skinny紧腿的/wide-leg阔腿的/bootcut微喇的/flared喇叭形的/tapered锥形的/cropped裤脚偏短的
@认裤子细节|zipper拉链/button fly纽扣门襟/coin pocket零钱袋/back pocket后袋/rivet铆钉/buckle带扣/belt hole皮带孔/elastic松紧带/drawstring抽绳/pleat褶裥/crease裤线/crotch裤裆/back rise后裆长/watch pocket怀表袋/waist measurement腰围尺寸/cuffed jeans翻边牛仔裤/seat裤臀部/side seam侧缝/inseam裤内侧长/outseam裤外侧长
@量尺寸|waist腰围/hips臀围/rise裤裆深度/high-rise高腰的/mid-rise中腰的/low-rise低腰的/leg opening裤脚口/length长度/width宽度/inch英寸/centimeter厘米/measurement尺寸/petite小个子版/tall加长版/plus size大码/size up选大一号
@试穿动作|pull them up提上裤子/do up the button扣好纽扣/zip up拉好拉链/buckle a belt系好腰带/thread the belt把腰带穿过裤袢/roll up the cuffs卷起裤脚/turn up折起/sit down坐下/bend over弯腰/squat down蹲下/ride up往上跑/slip down往下滑/pinch夹得疼/gape空出一截/bunch up堆在一起/drag on the floor拖地
@到裁缝店|tailor裁缝/alterations改衣服务/take in收窄/let out放宽/shorten改短/lengthen加长/hem the pants缝裤脚/original hem原裤脚边/keep the length保留长度/take an inch off改短一英寸/pin up用别针固定/mark the length标出长度/adjust调整/fitting试身/alteration fee改衣费/pickup date取衣日
>What needs adjusting?|想改哪里？|The waistband is loose, but the hips fit.|裤腰松，臀部合适。
>Should I shorten the legs too?|裤腿也要改短吗？|Yes, could you keep the original hem?|要，能保留原裤脚边吗？
>How much should I take off?|要改短多少？|About an inch. Can I try them with my shoes on?|大概一英寸。能穿上鞋再试吗？
+朋友试穿|B|How are the jeans?|这条牛仔裤怎么样？|They fit like a glove.|特别合身。|fit like a glove|非常合身|口语比喻，裤子和外套都能用。
+店员介绍|A|They’ll loosen up a bit.|穿穿会松一点。|Could I try the next size up anyway?|我还是想试大一号的。|loosen up|变松一些|这里说的是裤子穿着后的变化。
?裤长不用动，只收腰。|Shorter as well?|也要改短吗？|No, just take in the waist.|Yes, two inches shorter.|Please let the waist out.|take in 是收窄，let out 则是放宽。

shoes|鞋子与鞋带|Shoes and laces|找对鞋型，说出哪里磨脚，分清鞋底、鞋垫和鞋舌。|美式日常说 sneakers，英国常说 trainers。heel 既能指脚后跟，也能指鞋跟。
!tongue鞋舌:39,28/shoelaces鞋带:55,40/toe box鞋头容纳脚趾的部分:85,61/heel鞋跟部:13,57/sole鞋底:53,79/pull tab后跟提环:10,33/eyelet鞋带孔:64,48
@挑一双鞋|sneakers运动鞋/trainers运动鞋（英）/loafers乐福鞋/flats平底鞋/heels高跟鞋/pumps浅口高跟鞋/flip-flops人字拖/slides一字拖/rain boots雨靴/hiking boots登山靴/work boots工装靴/dress shoes正装鞋/slip-ons一脚蹬鞋/high-tops高帮鞋/low-tops低帮鞋/clogs木底鞋或包头拖鞋
@鞋子结构|insole鞋垫/heel cap鞋跟底盖/midfoot脚掌中部/ankle collar鞋口/tongue pad鞋舌衬垫/lace hole鞋带孔/outsole外底/midsole中底/upper鞋面/lining内衬/arch support足弓支撑/cushioning缓冲垫层/tread鞋底花纹/heel counter后跟支撑片/ankle strap踝带/buckle搭扣/hook-and-loop fastener粘扣带/zipper拉链/lace tip鞋带头/shoehorn鞋拔/shoe tree鞋撑
@买鞋试码|shoe size鞋码/half size半码/size seven七码/narrow fit窄版/wide fit宽版/extra wide加宽版/pair一双/left shoe左脚的鞋/right shoe右脚的鞋/foot length脚长/foot width脚宽/room for my toes脚趾活动空间/true to size尺码正常/go up half a size选大半码/try both on两只都试试/walk around走几步
@穿脱与松紧|slip on套上/kick off蹬掉/lace up系好鞋带/unlace松开鞋带/tighten拉紧/loosen放松/tie a knot打结/tie a bow打蝴蝶结/double knot双结/come undone自己散开/tuck in the ends把带子末端塞进去/fasten扣紧/undo解开/pull on boots把靴子拉上来/take off your shoes脱鞋/put on socks穿袜子
@磨脚和修鞋|rub摩擦/pinch挤脚/blister水泡/sore heel后跟疼/slip off不跟脚/scuff mark擦痕/worn out穿坏了/worn down磨薄了/come apart开胶分离/replace the soles换鞋底/repair shop修鞋铺/cobbler修鞋匠/polish擦亮/shoe polish鞋油/suede绒面革/waterproof防水的
>How do they feel?|穿起来感觉如何？|The toe box feels a little narrow.|鞋头有点窄。
>Do you want a longer pair?|想换长一点的吗？|The length is fine. Do you have a wide fit?|长度正好。有宽版吗？
>Try these. How’s the heel?|试试这双。后跟怎么样？|It doesn’t slip when I walk.|走路时不掉跟。
+新鞋磨脚|A|Have you broken them in yet?|新鞋穿顺脚了吗？|Not yet. They still rub.|还没有，还是磨脚。|break in new shoes|把新鞋穿软穿合脚|不表示鞋坏了。
+在门口提醒|A|Your laces are undone.|你鞋带开了。|Thanks, I’ll tie them.|谢谢，我系一下。|laces are undone|鞋带松开了|口语中可以把 shoelaces 简称 laces。
?你想要半码大的鞋，不要大整码。|What size would you like to try next?|接着想试什么码？|Can I go up half a size?|One full size smaller, please.|Same size, different color.|go up 是往大了选，half a size 是半码。

jacket|外套与配饰|Outerwear and accessories|试外套，拉上拉链，描述帽子、袖口和口袋的设计。|hood 是连在衣服上的帽子，hat 是单独佩戴的帽子。puffer jacket 形容蓬松绗缝外形，不保证填充物是羽绒。
!hood连衣帽:50,10/drawstring帽绳:39,40/zipper拉链:46,65/zipper pull拉链头:54,94/pocket口袋:67,77/cuff袖口:86,92/sleeve袖子:20,55/lining里衬:50,43
@分清外套|coat大衣/jacket夹克/windbreaker防风外套/parka派克大衣/down jacket羽绒服/fleece jacket抓绒外套/denim jacket牛仔夹克/bomber jacket飞行员夹克/overcoat长大衣/poncho斗篷式雨披/rain jacket防雨夹克/vest背心/suit jacket西装上衣/track jacket运动外套/shell外层冲锋衣/zip-up拉链式上衣
@看吊牌|outer fabric面料/filling填充物/down羽绒/synthetic fill合成填料/insulated有保温夹层的/waterproof防水的/water-resistant有一定防水性的/windproof防风的/breathable透气的/lightweight轻便的/packable可折叠收纳的/reversible双面可穿的/detachable可拆卸的/adjustable可调节的/machine washable可机洗的/dry clean only只能干洗
@外套细节|lapel驳领/snap按扣/toggle牛角扣/storm flap挡风片/inside pocket内袋/zippered pocket拉链袋/elastic cuff松紧袖口/ribbed hem罗纹下摆/seam缝线/shoulder pad垫肩/vent开衩/belted带腰带的/double-breasted双排扣的/padding衬垫/faux fur仿毛皮/reflective strip反光条
@帽子围巾和手套|brim帽檐/visor空顶遮阳帽或帽檐/bucket hat渔夫帽/sun hat遮阳帽/earmuffs耳罩/gloves分指手套/mittens连指手套/shawl披肩/wrap围巾披巾/bandana方巾/neck warmer脖套/sunglasses太阳镜/crossbody bag斜挎包/tote bag托特包/umbrella雨伞/rain boots雨靴
@穿脱动作|try it on试穿/unzip拉开拉链/button up系扣/pull the hood up戴上连衣帽/take the hood off拆下帽子/put your hood down放下连衣帽/wrap around围在周围/pull tight拉紧/tighten the cuffs收紧袖口/fasten the snaps扣上按扣/leave it open敞开穿/layer up多穿几层/take a layer off脱掉一层/hang it up挂好/turn inside out把里面翻出来/roll it up卷起来
>What kind of jacket do you need?|想要什么样的外套？|Something lightweight with a hood.|想要轻一点、带帽子的。
>Do you need pockets on the inside?|要内袋吗？|Yes, does this pocket have a zipper?|要，这个口袋有拉链吗？
>It does. How’s the fit?|有的。合身吗？|Can I try it over my sweater?|我能套在毛衣外面试一下吗？
+出门前|A|Bundle up! It’s freezing out.|多穿点，外面冷极了。|I’ll grab my scarf.|我带上围巾。|bundle up|穿暖和些|亲友间提醒。
+跟室友聊|B|Are you taking the heavy coat?|你要穿那件厚大衣吗？|No, I’ll throw on a hoodie.|不了，我套件卫衣就走。|throw on|随手穿上|强调动作快，语气随意。
?想问这件外套的帽子能不能拆。|Any questions about the hood?|帽子有什么想问的吗？|Is the hood detachable?|Is the lining warm?|Are the pockets deep?|detachable 表示可拆下，adjustable 只是可调节。

exterior|车头与驾驶座|Around the front of a car|在租车行指出刮痕和损坏位置，向店员询问部件名称。|美式说 hood 和 windshield，英国常说 bonnet 和 windscreen。说左右时可以补上驾驶员一侧或乘客一侧。
!hood引擎盖:33,44/windshield前挡风玻璃:49,30/headlight前照灯:51,54/grille进气格栅:27,57/front bumper前保险杠:32,74/tire轮胎:66,76/side mirror外后视镜:74,34/door handle车门把手:82,43/roof车顶:57,19
@车身从前往后|front end车头/fender翼子板/side panel车身侧板/driver’s door驾驶员侧车门/passenger door乘客侧车门/rear door后车门/door frame门框/window trim车窗饰条/sunroof天窗/roof rack车顶行李架/antenna天线/fog light雾灯/turn signal转向灯/running lights行车灯/number plate车牌（英）/badge车标
@坐进驾驶座|dashboard仪表台/instrument cluster仪表组/speedometer车速表/tachometer转速表/odometer里程表/fuel gauge油量表/temperature gauge温度表/warning light警示灯/horn喇叭/turn signal lever转向灯拨杆/accelerator油门踏板/brake pedal制动踏板/clutch pedal离合器踏板/parking brake驻车制动/ignition点火装置/start button启动按钮
@车内小物件|seat cushion坐垫/backrest靠背/armrest扶手/glove compartment手套箱/cup holder杯架/center console中央控制台/sun visor遮阳板/interior light车内灯/air vent出风口/floor mat脚垫/door pocket车门储物槽/charging port充电口/child seat儿童座椅/buckle插扣/window switch车窗开关/door lock门锁/seat cover座套
@描述外观问题|scratch划痕/dent凹痕/chip小缺口/crack裂缝/scuff擦痕/rust生锈/paint damage漆面损伤/peeling剥落的/faded褪色的/loose松动的/missing缺失的/bent弯曲的/broken破损的/misaligned没有对齐的/shattered碎裂的/leaking漏液的
@指位置和动作|front left左前方/rear right右后方/driver’s side驾驶员一侧/passenger side乘客一侧/under the hood引擎盖下/above the wheel车轮上方/along the edge沿着边缘/adjust the mirror调后视镜/roll down the window降下车窗/roll it up升起车窗/slide the seat back座椅往后移/tilt the wheel调方向盘倾角/fasten your seat belt系安全带/honk the horn按喇叭/lock the doors锁车门/fold in the mirrors折叠后视镜
>Where’s the scratch?|划痕在哪？|On the front bumper, just below the headlight.|前保险杠上，正好在前灯下方。
>Which side?|哪一侧？|On the passenger side.|乘客那侧。
>Anything else you noticed?|还注意到什么了？|There’s a chip in the windshield too.|前挡风玻璃也有个小缺口。
+还车时|A|Can you point it out?|你能指出来吗？|Right here, next to the grille.|就在这儿，格栅旁。|point it out|把它指出来|指给对方看比只报部件名更直观。
+问同伴|B|Is that mark new?|那道印子是新的吗？|No, it was already there when we picked it up.|不是，提车时就有了。|pick it up|把车取走|租车时 it 指租的车。
?对方要确认有缺口的是前挡玻璃。|Which window is chipped?|哪块车窗有缺口？|The windshield, near the top.|The left headlight.|The front bumper.|windshield 是前挡风玻璃，另外两项是灯和保险杠。

garage|车尾与维修零件|At the auto shop|说清车尾哪里有异响，听懂修车师傅说的零件和报价。|美式 trunk 是轿车后备箱，英式常说 boot。掀背车整个后门常叫 hatch。练习用来沟通，不凭图判断故障。
!rear window后车窗:29,27/rear wiper后雨刷:44,35/taillight尾灯:55,45/hatch掀背式后门:28,50/license plate车牌:33,66/rear bumper后保险杠:52,76/tailpipe排气尾管:20,78/rear wheel后轮:69,77/antenna天线:43,12
@后备箱里|trunk后备箱/trunk lid后备箱盖/liftgate上掀尾门/tailgate货斗尾板/cargo area载货空间/cargo cover行李遮板/rear seat后排座位/folding seats可折叠座椅/spare tire备胎/tool kit工具包/first aid kit急救包/flashlight手电筒/tow hook拖车钩/tow hitch拖挂装置/bungee cord弹力绑绳/trunk release后备箱开启开关
@发动机舱|engine发动机/radiator散热器/coolant冷却液/engine oil机油/oil filter机油滤清器/air filter空气滤清器/dipstick机油尺/alternator发电机/starter起动机/fuse保险丝/fuse box保险丝盒/hose软管/belt传动带/washer fluid玻璃水/reservoir储液罐/transmission变速箱
@车轮与制动|tread胎面花纹/sidewall胎侧/valve stem气门嘴/lug nut轮毂螺母/wheel bearing车轮轴承/brake caliper制动卡钳/brake fluid制动液/brake light刹车灯/reverse light倒车灯/suspension悬架/axle车轴/tire pressure胎压/wheel alignment车轮定位/tire rotation轮胎换位/wheel balancing车轮动平衡/puncture扎孔
@描述声音|squeak吱吱声/rattle哗啦响/grinding摩擦异响/clicking咔嗒声/humming嗡嗡声/clunk沉闷撞击声/vibration振动/jerk突然顿挫/shake抖动/pull to one side往一侧跑偏/when braking刹车时/when turning转弯时/at low speeds低速时/at idle怠速时/over bumps经过颠簸路段时/from the back从后部传来
@问维修单|estimate估价/diagnostic fee检测费/labor charge工时费/parts零部件/replacement更换/repair维修/inspection检查/second opinion另一家意见/warranty保修/aftermarket part副厂件/original part原厂件/used part二手件/in stock有现货/on back order待补货/total including tax含税总价/pickup time取车时间
>What are you hearing?|听到什么声音？|There’s a rattle coming from the back.|车后面有哗啦声。
>When do you hear it?|什么时候出现？|Mostly when I go over bumps.|主要是过颠簸路段时。
>We can take a look.|我们可以检查。|Could you give me an estimate before doing any work?|开修前能先给我报价吗？
+修车店来电|A|We’ll have to order the part.|我们得订这个零件。|How soon can you get it?|最快多久能拿到？|order the part|订购零件|先确认到货时间和费用。
+同伴问情况|B|Any news about the car?|车有消息吗？|It’s still in the shop.|车还在修理厂。|in the shop|送修中|美国口语中说车在 shop 常指在修理。
?你要确认报价包不包括工时费。|Here’s the price for the parts.|这是配件价格。|Is labor included in that price?|Is the part in stock?|When can I pick up the car?|labor 指人工费用，parts 指零件。

tools|五金店找工具|At the hardware store|辨认锤子、钳子和紧固件，拿着样品问尺寸和规格。|wrench 在美国常指扳手，英国常说 spanner。钳子说 pliers，一把钳子说 a pair of pliers。
!claw hammer羊角锤:16,14/handle手柄:15,63/pliers钳子:36,41/jaws钳口:36,11/screwdriver螺丝刀:54,22/shaft刀杆:54,51/tape measure卷尺:76,31/handsaw手锯:52,78/teeth锯齿:42,87
@螺丝刀和扳手|Phillips screwdriver十字螺丝刀/precision screwdriver精密螺丝刀/hex key内六角扳手/Allen wrench内六角匙/socket套筒/socket wrench套筒扳手/ratchet棘轮扳手/combination wrench两用扳手/pipe wrench管钳/needle-nose pliers尖嘴钳/locking pliers大力钳/wire cutters剪线钳/bit set批头套装/tip刀头尖端/grip握柄/extension bar延长杆
@配紧固件|screw螺丝/machine screw机螺钉/self-tapping screw自攻螺丝/anchor膨胀锚栓/drywall anchor石膏板锚栓/wing nut蝶形螺母/locknut锁紧螺母/rubber washer橡胶垫圈/bracket支架/hook挂钩/latch门闩/dowel木榫/chain链条/cable tie扎带/thread螺纹/screw head螺丝头
@量尺寸|length长度/width宽度/thickness厚度/diameter直径/depth深度/inner diameter内径/outer diameter外径/metric公制的/inches英寸/millimeters毫米/half an inch半英寸/quarter inch四分之一英寸/fine thread细牙螺纹/coarse thread粗牙螺纹/shorter短一点的/longer长一点的
@工作台|workbench工作台/vise台钳/clamp夹具/mallet木槌或橡胶锤/chisel凿子/file锉刀/sandpaper砂纸/carpenter’s square木工角尺/ruler直尺/pencil铅笔/pegboard洞洞板/wood glue木工胶/lumber木料/plywood胶合板/plank木板/shelf搁板
@装配动作|tighten拧紧/loosen拧松/unscrew旋下/screw in拧入/pull out拔出/line up对齐/attach装上/remove拆掉/assemble组装/take apart拆开/mark a spot标位置/hold steady扶稳/grip firmly握紧/turn clockwise顺时针转/turn counterclockwise逆时针转/fit together拼合
>What are you looking for?|您想找什么？|A screw like this one, but shorter.|跟这个一样的螺丝，短一点。
>Do you know the diameter?|知道直径吗？|No. Can you match it to this sample?|不知道，能照这个样品配吗？
>Do you need a whole box?|需要一整盒吗？|Just four. Do you sell them individually?|只要四颗。可以单买吗？
+问店员|A|Are you all set for tools?|工具都备齐了吗？|I still need a tape measure.|还差一把卷尺。|all set for|某方面准备齐全|柜台问你是否还需要其他东西。
+和室友装家具|B|Is the handle loose?|把手松吗？|Yeah, it’s a bit wobbly.|是，有点晃。|wobbly|摇摇晃晃的|桌椅不稳也能用。
?你要配的是套在螺栓上的薄金属环。|A nut or a washer?|螺母还是垫圈？|A flat washer, please.|A hex nut, please.|A longer bolt, please.|washer 是垫圈，nut 有内螺纹，bolt 是螺栓。

paint|刷墙与补漆|Painting and touch-ups|认清滚筒、漆盘和遮蔽胶带，拿色样买补漆用品。|美国店员说 finish 可能是问漆面光泽。带照片问色差时可以要求看实物色卡。
!paint tray油漆盘:16,49/paint roller油漆滚筒:45,18/roller frame滚筒架:44,39/roller handle滚筒手柄:44,71/paintbrush油漆刷:59,61/bristles刷毛:59,40/paint can油漆罐:84,60/paint油漆:84,36
@选油漆|interior paint内墙漆/exterior paint外墙漆/primer底漆/topcoat面漆/water-based水性的/oil-based油性的/finish漆面效果/flat无光的/matte哑光的/eggshell蛋壳光的/satin缎光的/semi-gloss半光的/high-gloss高光的/clear coat透明面漆/stain木材着色剂/varnish清漆
@配色和用量|paint chip小色卡/color swatch色样/sample pot试色小罐/shade色调/tint调色/undertone底色/warm white暖白/cool white冷白/off-white米白/beige米色/cream奶油色/color match配色/gallon加仑/quart夸脱/coverage覆盖面积/square foot平方英尺
@刷墙用品|painter’s tape美纹纸遮蔽胶带/masking tape遮蔽胶带/drop cloth防污罩布/plastic sheeting塑料布/tray liner漆盘内衬/roller cover滚筒套/extension pole延长杆/angled brush斜角刷/foam brush海绵刷/paint stirrer搅漆棒/can opener开罐器/paint bucket漆桶/rag抹布/scraper刮刀/putty knife油灰刀/sanding block砂磨块
@哪里需要补漆|wall墙面/ceiling天花板/corner墙角/bare wood未上漆的木材/paint splatter油漆溅点/brush mark刷痕/uneven surface不平整的表面/flaking漆膜起片/paint buildup漆层堆积/edge边缘/trim装饰线条/baseboard踢脚线/door frame门框/window sill窗台/cabinet橱柜/plaster灰泥/drywall石膏板/crack裂缝/nail hole钉眼/peeling paint掉皮的漆/water stain水渍/scuff mark擦痕
@描述动作|touch up补漆/patch a hole补洞/sand down打磨平整/wipe off擦掉/cover up盖住/tape off贴胶带遮挡/stir搅动/pour倒入/dip蘸/roll on滚涂/brush on刷涂/apply a coat涂一层/let it dry晾干/peel off揭掉/drip滴落/splatter飞溅
>What are you painting?|要刷哪里？|Just one wall in the bedroom.|只刷卧室的一面墙。
>Do you know the finish?|知道漆面光泽吗？|I think it’s matte. Can I see a sample?|应该是哑光的。能看看样品吗？
>Do you need a roller too?|还要滚筒吗？|Just a roller cover. I have the frame.|只要滚筒套，架子我有。
+问色差|B|Is that the same color?|是同个颜色吗？|It looks a shade darker.|看着稍微深一点。|a shade darker|深一点点|shade 在这里也表示细微差别。
+搬家前|A|The wall could use a touch-up.|这面墙该补补漆了。|I’ll ask what color they used.|我去问问原来用的什么颜色。|could use|需要，最好有|语气比直接要求柔和。
?你只想买小罐试色。|How much paint do you need?|要多少漆？|Just a sample pot for now.|Two full gallons.|A bigger tray, please.|sample pot 是小罐试色漆。

vanity|洗漱台与日用品|At the bathroom sink|学会向酒店要洗漱用品、向室友借东西、描述水龙头和马桶的问题。|美式 bathroom 可以指家里的卫生间。公共场合找厕所常说 Where’s the restroom?
!mirror镜子:34,18/hand towel擦手巾:67,27/toilet paper卫生纸:92,57/toilet马桶:79,78/faucet水龙头:35,44/sink洗手池:43,52/soap dispenser洗手液按压瓶:54,44/drawer抽屉:22,76/cabinet浴室柜:49,81
@牙齿护理|electric toothbrush电动牙刷/brush head刷头/bristles刷毛/toothbrush holder牙刷架/floss pick牙线棒/interdental brush牙缝刷/tongue scraper刮舌器/rinse cup漱口杯/travel size旅行装/cap盖子/tube软管/squeeze挤出/floss用牙线清洁/rinse your mouth漱口/spit out吐出/put the cap back盖回盖子
@理发和剃须|shaving cream剃须膏/razor blade剃须刀片/electric shaver电动剃须刀/beard trimmer胡须修剪器/aftershave须后水/hair tie发圈/hair clip发夹/bobby pin一字发卡/headband发带/wide-tooth comb宽齿梳/hair gel发胶/hairspray定型喷雾/part your hair给头发分缝/comb your hair梳头/shave刮胡子/trim修剪
@洗脸护肤|cleanser洁面产品/face wash洗面奶/makeup remover卸妆液/cotton pad化妆棉/cotton swab棉签/cotton ball棉球/moisturizer保湿霜/lip balm润唇膏/hand cream护手霜/sunscreen防晒霜/contact lens case隐形眼镜盒/tissue纸巾/wet wipes湿巾/pat dry轻拍吸干/apply涂抹/wipe away擦去
@卫浴设施|countertop台面/medicine cabinet镜柜/drain下水口/stopper水塞/tap水龙头（英）/towel rack毛巾架/toilet seat马桶座圈/toilet lid马桶盖/tank水箱/flush handle冲水把手/toilet bowl马桶内盆/spare roll备用卷纸/wastebasket废纸篓/trash bag垃圾袋/exhaust fan排气扇/light switch灯开关
@日常小事|turn on the faucet打开水龙头/turn it off关上它/run the water放水/fill the sink往池里放满水/unplug the sink拔掉水塞/wipe the mirror擦镜子/flush the toilet冲马桶/replace the roll换卷纸/empty the bin倒垃圾/refill the dispenser补充洗手液/clip your nails剪指甲/file your nails锉指甲/borrow借用/lend借给/run out of用完了/clogged堵了
>What’s missing from your room?|您房间缺什么？|There’s no toothpaste, and the soap dispenser is empty.|没有牙膏，洗手液瓶也是空的。
>Would you like a toothbrush too?|也需要牙刷吗？|Yes, and a clean hand towel, please.|是的，还要一条干净擦手巾。
>Anything else?|还需要什么？|The faucet keeps dripping. Could someone take a look?|龙头一直滴水。能请人看看吗？
+和室友打招呼|B|Are you heading out?|准备走吗？|I’ll just freshen up first.|我先简单洗漱一下。|freshen up|简单洗漱整理一下|出门前或刚到住处都能说。
+提醒补货|A|We’re down to our last roll.|只剩最后一卷了。|I’ll get some toilet paper today.|今天我去买卫生纸。|down to our last|只剩最后的了|后面接具体物品。
?你需要整支牙刷，不是牙膏。|What should I bring you?|要给你带什么？|A toothbrush, please.|A tube of toothpaste.|A bottle of mouthwash.|toothbrush 是刷子，toothpaste 是膏体。

shower|淋浴与浴室清洁|Showering and cleaning|找热水开关，分清浴巾、浴垫和浴帘，说清浴室哪里需要清理。|take a shower 是淋浴，take a bath 常指泡澡。rinse off 表示把泡沫等冲掉。
!showerhead淋浴喷头:46,13/handheld shower手持花洒:39,28/shower hose花洒软管:36,66/shower door淋浴房门:71,25/door handle门把手:66,47/bath mat浴垫:45,95/towel hook毛巾钩:12,17/bath towel浴巾:10,48/shower shelf淋浴置物架:54,46
@洗澡用品|shampoo洗发水/conditioner护发素/body wash沐浴露/shower gel沐浴啫喱/bubble bath泡泡浴液/bath salts浴盐/body lotion润肤乳/shower cap浴帽/washcloth洗澡小方巾/loofah沐浴球或丝瓜络/back scrubber搓背刷/bath brush沐浴刷/soap dish肥皂盒/refill补充装/pump按压头/scent香味
@淋浴动作|step into the shower走进淋浴间/turn on the shower打开淋浴/wet your hair打湿头发/lather up揉出泡沫/wash your hair洗头/rinse out冲洗干净/rinse off冲掉身上泡沫/soak泡澡/wrap up in a towel用浴巾裹住/towel off用毛巾擦干/dry your hair弄干头发/hang up the towel挂好毛巾/air-dry自然晾干/squeeze out挤出/wring out拧干/step out迈出去
@设施和水温|curtain rod浴帘杆/shower liner浴帘内衬/curtain ring浴帘环/tub spout浴缸出水口/drain cover下水盖/overflow drain溢水口/shower stall淋浴间/glass panel玻璃隔板/non-slip mat防滑垫/shower drain淋浴地漏/tub plug浴缸塞/water pressure水压/hot water热水/lukewarm微温的/freezing cold冰凉的/too hot太烫/adjust the temperature调水温/steam蒸汽
@打扫浴室|rubber gloves橡胶手套/squeegee玻璃刮水器/scrub brush硬毛刷/microfiber cloth超细纤维布/bucket桶/spray bottle喷瓶/bathroom cleaner浴室清洁剂/tile瓷砖/grout瓷砖缝填料/soap scum皂垢/water spots水渍/limescale水垢/mildew霉斑/hair catcher滤发网/puddle积水/slippery滑的
@清洁动作|wipe down擦一遍/scrub刷洗/sweep扫/mop拖地/spray喷洒/wipe dry擦干/rinse the sponge冲洗海绵/empty the bucket倒空水桶/remove hair清理头发/unclog the drain疏通下水道/clean the glass清洗玻璃/wash the mat清洗垫子/replace the liner换内衬/air out通风/leave the door open让门开着/hang to dry挂起晾干
>How was the shower?|淋浴用起来怎么样？|The water pressure is fine, but the water is lukewarm.|水压还好，就是水不够热。
>Is the sink water hot?|洗手池有热水吗？|Yes. It’s just the shower.|有，只有淋浴这样。
>We’ll have someone check it.|我们会让人检查。|Could I get a dry bath mat too?|还能给我一块干浴垫吗？
+合租日常|A|Can I hop in the shower first?|我可以先冲个澡吗？|Sure. I’m not in a rush.|行，我不赶。|hop in the shower|去冲个澡|朋友间的轻松说法。
+清理地面|B|What happened to the floor?|地上怎么了？|The water went everywhere.|水溅得到处都是。|went everywhere|洒得到处都是|也能形容饮料洒得到处都是。
?你要的是铺在浴室地上的垫子。|Which one needs replacing?|哪个要换？|The bath mat by the shower.|The curtain on the rod.|The towel on the hook.|mat 铺在地上，curtain 是帘子。

meat|肉柜点单与切法|At the butcher counter|区分鸡腿部位、带骨去骨、整块切片和绞肉，在柜台说出想要的切法。|美式 ground beef 是绞碎的牛肉，英国常说 minced beef。a cut of meat 指肉的部位或分割出来的一块肉。
!sausages香肠:32,21/hook挂钩:14,9/scale秤:84,22/display case玻璃展示柜:48,39/steak牛排:18,73/chops带骨肉排:65,71/ground meat绞肉:86,72
@牛肉部位|ribeye肋眼牛排/sirloin西冷部位/tenderloin里脊/filet mignon菲力牛排/strip steak纽约客牛排/flank steak牛腹肉/skirt steak牛横膈膜肉/chuck牛肩胛肉/brisket牛胸肉/short ribs牛小排/shank牛腱部位/oxtail牛尾/beef tongue牛舌/tripe牛肚/stew meat炖肉块/roast大块烤肉用肉
@猪羊肉部位|pork shoulder猪肩肉/pork butt猪上肩肉/pork loin猪外脊/pork tenderloin猪里脊/pork hock猪肘/pig’s feet猪蹄/ground pork猪肉馅/ham火腿/spare ribs猪腹肋排/baby back ribs猪背肋排/lamb chop羊排/leg of lamb羊腿/lamb shoulder羊肩/rack of lamb法式羊排整架/lamb shank羊小腿/ground lamb羊肉馅
@家禽和海鲜|leg quarter鸡腿连背部分/wingtip翅尖/wingette翅中/drumette翅根/chicken tender鸡里脊/gizzard鸡胗/liver肝/duck breast鸭胸/turkey breast火鸡胸/fish steak鱼横切厚片/bone鱼骨或肉骨/skin鱼皮或肉皮/scales鱼鳞/shell虾壳/tail虾尾/scallop扇贝
@让店员加工|bone-in带骨的/boneless去骨的/skin-on带皮的/skinless去皮的/lean瘦的/fatty肥的/marbled有脂肪纹理的/trim the fat修掉肥肉/remove the bones剔骨/leave the skin on留皮/grind绞碎/cut into chunks切大块/slice thinly切薄片/cut across the grain逆纹切/butterfly对剖摊开/tenderize把肉弄嫩
@分量和包装|butcher肉贩或肉铺师傅/meat counter肉柜/price per pound每磅价格/half a pound半磅/a quarter pound四分之一磅/two pounds两磅/an inch thick一英寸厚/paper-thin极薄的/even slices均匀的切片/thick-cut厚切的/wrap separately分开包/divide in half分成两半/vacuum-packed真空包装的/fresh新鲜的/frozen冷冻的/whole piece整块
>What are you making?|您打算做什么？|Hot pot. Could you slice the beef very thinly?|涮火锅。能把牛肉切得很薄吗？
>How much would you like?|要多少？|Two pounds, please.|两磅，谢谢。
>Is one package okay?|装成一包可以吗？|Could you wrap it in two one-pound portions?|能分成两包，每包一磅吗？
+店员确认重量|A|It’s a little over. Is that okay?|稍微超出了一点，可以吗？|That’s fine.|没关系。|a little over|比要求的重量多一点|也可以说 A little less, please.
+问肉柜师傅|B|Do you want the fat trimmed?|要修掉肥肉吗？|Just trim it a bit. Leave some on.|稍微修掉一点，留一些。|leave some on|在上面保留一些|这里指留一些肥肉。
?你要的是牛肉丝，准备炒菜。|How should I cut it?|要怎么切？|Into thin strips for a stir-fry, please.|Please grind it.|One thick steak, please.|strips 是条状，grind 会绞成肉馅。

spice|香料与调味|At the spice rack|辨认常用香草和整粒香料，说清少放盐、撒芝麻、酱料另装。|herbs 常指调味用的香草叶，spices 可包括籽、果实、树皮等。whole 是整粒或完整形态，ground 表示已磨碎。
!frying pan平底锅:39,32/pan handle锅柄:63,13/olive oil橄榄油:84,35/garlic大蒜:12,66/clove of garlic一瓣蒜:19,82/salt shaker撒盐瓶:41,76/red bell pepper红甜椒:68,73
@中式调料|light soy sauce生抽/dark soy sauce老抽/oyster sauce蚝油/fish sauce鱼露/rice vinegar米醋/black vinegar黑醋/sesame oil香油/chili oil辣椒油/chili crisp油辣椒/bean paste豆酱/fermented black beans豆豉/hoisin sauce海鲜酱/cooking wine料酒/five-spice powder五香粉/Sichuan peppercorns花椒/white pepper白胡椒
@西式香草和香料|parsley欧芹/cilantro香菜/coriander seeds芫荽籽/thyme百里香/oregano牛至/sage鼠尾草/chives细香葱/tarragon龙蒿/paprika甜椒粉/smoked paprika烟熏红椒粉/cayenne pepper辣椒粉/turmeric姜黄粉/garlic powder蒜粉/onion powder洋葱粉/curry powder咖喱粉/ground cinnamon肉桂粉
@瓶瓶罐罐|soy sauce酱油/hot sauce辣椒酱/mayonnaise蛋黄酱/relish酸甜碎菜酱/salad dressing沙拉酱/barbecue sauce烧烤酱/maple syrup枫糖浆/balsamic vinegar意大利香醋/wine vinegar葡萄酒醋/peanut butter花生酱/sesame paste芝麻酱/tomato paste浓缩番茄膏/vanilla extract香草精/lemon juice柠檬汁/stock高汤/bouillon cube浓汤块
@放多少怎么放|a pinch of一小撮/a dash of少许/a splash of少量液体/a drop of一滴/a handful of一把/a sprig of一小枝/a teaspoon of一茶匙/a tablespoon of一汤匙/to taste按口味适量/season调味/garnish点缀/drizzle淋上少量/grind研磨/crush压碎/stir in拌入/marinate腌制
@说口味|salty咸的/sweet甜的/sour酸的/bitter苦的/spicy辣的/tangy酸爽的/savory咸鲜的/bland寡淡的/rich浓郁的/smoky带烟熏味的/mild温和的/aromatic芳香的/too strong味道太重/less salt少盐/extra sauce多加酱/on the side另外装
>Whole or ground cumin?|要整粒孜然还是孜然粉？|Whole cumin seeds, please.|要整粒的，谢谢。
>Anything else?|还要什么？|Do you have star anise?|有八角吗？
>It’s next to the cinnamon sticks.|在肉桂棒旁边。|Thanks. I’ll take one bag.|谢谢，来一袋。
+跟朋友做饭|A|Go easy on the chili.|辣椒少放点。|Okay, I’ll add just a pinch.|好，我就加一小撮。|go easy on|少放点，别放太多|也常说 go easy on the salt。
+餐馆点单|B|Should I add the dressing?|需要我加沙拉酱吗？|Could I get it on the side?|可以另外装吗？|get it on the side|请把它分开放|适合酱汁、奶油等搭配食物的东西。
?朋友要你拿的是丁香，不是大蒜。|Can you grab the whole cloves from the spice rack?|能从香料架拿整粒丁香吗？|The little brown spices, right?|Two cloves of garlic, right?|The bottle of olive oil?|whole cloves 在香料架通常指丁香，cloves of garlic 是蒜瓣。

prep|切片、切丁与备菜|Prepping vegetables|看同一种食材切出来的形状，听懂配方里的动作，和室友一起分工做菜。|slice 重在片，dice 重在丁，mince 要切得很碎。中文的切块可以按大小说 chunks 或 cubes。
!diced carrots胡萝卜丁:29,31/zucchini rounds西葫芦圆片:71,31/pepper strips甜椒条:31,69/tomato wedges番茄瓣:72,69/plate盘子:50,93
@切成什么样|slice切片/dice切丁/chop切碎或切块/mince切末/julienne切细丝/shred切丝或撕碎/grate擦丝/cube切成立方块/halve切成两半/quarter一切四/cut into wedges切瓣/cut into chunks切成大块/cut into rings切圈/cut lengthwise纵切/cut crosswise横切/cut on the diagonal斜切
@处理果蔬|peel削皮/core去果核/pit去硬核/seed去籽/trim修掉边缘/snap off掰掉/tear撕开/break apart掰开/remove the stem去梗/pick off the leaves摘叶/scrape off刮掉/scoop out挖出/squeeze挤汁/zest擦取果皮屑/mash压成泥/purée打成泥
@洗净和沥水|rinse冲洗/wash洗净/scrub刷洗/soak浸泡/drain沥干/strain滤出/pat dry轻拍吸干/spin dry甩干/blot吸去表面水分/wring out拧干/squeeze out挤出水分/set aside放在一旁/leave to drain放着沥水/running water流动的水/cold water冷水/salad spinner蔬菜甩干篮
@描述大小和分量|thin slices薄片/thick slices厚片/bite-sized一口大小的/finely chopped切得很细的/roughly chopped粗切的/evenly sized大小均匀的/small cubes小方块/large pieces大块/matchsticks火柴棍状细条/a bunch一把/a head一颗/a stalk一根茎/a rib of celery一条芹菜梗/a floret一小朵菜花/a handful一把/diagonal slices斜切片/chunks大块/fine shreds细丝/strands丝条/small dice小丁/ribbons宽薄条/a wedge一瓣
@备菜常用物|paring knife小削皮刀/serrated knife锯齿刀/peeler削皮器/box grater多面擦丝器/garlic press压蒜器/citrus juicer柑橘榨汁器/colander滤水盆/mixing bowl搅拌碗/seeds籽/orange peel橙皮/pulp果肉/stem茎/apple core苹果核/root end根部/leafy greens绿叶菜/fresh herbs新鲜香草
>How should I cut the carrots?|胡萝卜怎么切？|Dice them into small cubes.|切成小丁。
>What about the peppers?|甜椒呢？|Thin strips, please.|请切成细条。
>Do you want the tomatoes diced too?|番茄也切丁吗？|No, cut them into wedges.|不用，切成瓣。
+跟室友分工|B|Can you help with dinner?|能帮忙做饭吗？|I’ll do the prep.|我负责备菜。|do the prep|做准备工作|厨房里通常指洗、切、量取等准备。
+做沙拉|A|Just toss it all together.|把它们都拌一起就行。|Should I add the dressing now?|现在加沙拉酱吗？|toss together|轻轻拌匀|沙拉语境里是拌匀，不是丢掉。
?对方想要圆形的西葫芦片。|Could you cut the zucchini into rounds?|能把西葫芦切成圆片吗？|Thin circles, right?|Long strips, right?|Small cubes, right?|rounds 说的是横切出来的圆形片。

laundry|洗衣、晾晒与熨烫|Doing laundry|找洗衣机的设置，问衣服能不能烘干，把洗完的衣服收好。|do the laundry 是洗衣服这件事。a load of laundry 指一机或一批衣物。护理要求要看衣服本身的标签。
!iron熨斗:15,17/laundry basket洗衣篮:17,76/washing machine洗衣机:35,74/control panel控制面板:53,18/washer door洗衣机门:52,52/drying rack晾衣架:84,43/clothes衣物:16,55
@准备洗衣|laundry room洗衣房/laundromat自助洗衣店/washer洗衣机/dryer烘干机/hamper脏衣篮/mesh bag网眼洗衣袋/detergent洗衣剂/fabric softener衣物柔顺剂/stain remover去渍剂/laundry pod洗衣凝珠/dryer sheet烘干纸/lint roller粘毛滚筒/clothesline晾衣绳/clothespin晾衣夹/hanger衣架/ironing board熨衣板
@按键和模式|cycle洗衣程序/normal常规模式/delicates轻柔模式/heavy duty强力模式/quick wash快洗/rinse漂洗/spin脱水/drain排水/prewash预洗/extra rinse额外漂洗/water temperature水温/spin speed脱水转速/load size装载量/start启动/pause暂停/time remaining剩余时间
@读洗标|care label洗护标签/machine wash机洗/hand wash手洗/wash separately分开洗/wash with like colors同色洗/cold wash冷水洗/warm wash温水洗/do not bleach不可漂白/tumble dry滚筒烘干/low heat低温/high heat高温/line dry挂晾/dry flat平摊晾干/do not wring不可拧干/do not iron不可熨烫/dry clean干洗
@洗完收衣|sort分类/empty the pockets掏空口袋/turn inside out翻到反面/load the washer把衣服放进洗衣机/run a cycle运行一次程序/transfer to the dryer转入烘干机/hang to dry挂起来晾/air-dry自然晾干/shake out抖开/fold折叠/pair up socks把袜子配成对/smooth out the wrinkles抚平褶皱/steam用蒸汽熨烫/press熨平/put away收好/clean the lint filter清理绒毛滤网
@衣服洗坏了|stain污渍/oil stain油渍/grass stain草渍/dirt污垢/odor异味/musty有霉味的/still damp还有点潮/soaking wet湿透的/wrinkled皱的/shrink缩水/fade褪色/bleed掉色串染/pilling起球/lint绒毛/static静电/stretched out变松变形的
@自助洗衣房|coin-operated投币式的/change machine换零机/quarter二十五美分硬币/laundry card洗衣卡/card reader读卡器/available空闲的/in use使用中/out of order故障中/last wash最晚开洗时间/folding table叠衣台/laundry cart洗衣推车/pickup service取件服务/wash and fold代洗代叠/price per load每机价格/extra time加时/refund退款
>Is this washing machine free?|这台洗衣机空着吗？|Yes, I just took my clothes out.|空着，我刚把衣服拿出来。
>Can your sweater go in the dryer?|你这件毛衣可以烘吗？|No, the label says dry flat.|不行，标签说要平摊晾干。
>Should I fold these shirts?|这些衬衫要我叠吗？|Thanks. Please hang the blue one up.|谢谢。蓝色那件请挂起来。
+跟室友说|B|Can I use the washer?|我能用洗衣机吗？|I’ve got a load in. It’ll be done in ten minutes.|我正在洗一机衣服。十分钟就好。|got a load in|正洗着一批衣服|非正式说法，load 是一机的量。
+出门前|A|That shirt’s a bit creased.|那件衬衫有点皱。|I’ll give it a quick iron.|我很快熨一下。|give it a quick iron|简单熨一下|英式口语，也可直接说 I’ll iron it.
?洗标写着要平摊晾干。|How should I dry this one?|这件怎么晾？|Lay it flat to dry.|Hang it on the line.|Put it in the dryer.|dry flat 说的是平放，和挂起来或滚筒烘干不同。

sewing|缝纽扣与修补|Mending clothes|学会穿针、打结、缝扣子，跟改衣店说明需要换拉链还是补破洞。|thread 是线，也可以是动词。thread a needle 表示把线穿过针眼。sew 读音和 so 相同。
!thread线:22,27/scissors剪刀:64,25/button纽扣:66,50/measuring tape软尺:26,70/needle针:74,81/spool线轴:23,10
@针线包|sewing kit针线包/eye of the needle针眼/thimble顶针/pin大头针/safety pin安全别针/pincushion针插/needle threader穿针器/seam ripper拆线器/tailor’s chalk划粉/bobbin梭芯/sewing machine缝纫机/fabric scissors裁布剪/pattern纸样/fabric布料/scrap边角布/patch补丁
@哪里开线了|hole破洞/tear撕裂口/rip裂口/snag勾丝/frayed edge磨毛的边/loose thread松线/missing button掉了的扣子/broken zipper坏拉链/split seam开裂的接缝/lining衬里/sleeve袖子/elbow肘部/pocket口袋/cuff袖口/hem下摆/waistband裤腰
@针线动作|thread a needle穿针/tie a knot打结/cut the thread剪线/double the thread把线折成双股/sew缝/stitch缝一针/sew on a button缝上扣子/mend缝补/patch up打补丁/darn织补/embroider刺绣/unpick拆线/pin together用针别在一起/trim the ends剪掉线头/pull through穿过拉出/tie off打结收尾
@量体裁衣|measure量尺寸/mark标记/trace描轮廓/cut out裁出/fold in half对折/fold over翻折/press flat熨平/turn right side out翻回正面/alter修改/shorten改短/lengthen加长/take in收窄/let out放宽/resize调整大小/replace a zipper换拉链/adjust the straps调肩带
@布料和配件|denim牛仔布/cotton棉布/silk丝绸/satin缎面/lace蕾丝/velvet天鹅绒/felt毛毡/canvas帆布/elastic松紧带/ribbon丝带/snap按扣/hook and eye钩扣/zipper pull拉链头/buckle搭扣/strap带子/buttonhole扣眼
@去改衣店|alteration shop改衣店/tailor裁缝/fitting试身/matching thread同色线/spare button备用扣子/identical一样的/matching set配套的一组/same color同色/darker深一点/lighter浅一点/visible能看见的/hidden隐藏的/stronger更牢固的/repair cost修补费/ready for pickup可以取了/rush order加急单
>What needs fixing?|哪里要修？|A button came off my coat.|我的外套掉了一颗扣子。
>Do you have a spare button?|有备用纽扣吗？|Yes. It’s in the inside pocket.|有，在里面口袋里。
>Would you like us to check the others?|要检查其他扣子吗？|Yes, one of them has a loose thread.|好，其中一颗的线松了。
+借针线|B|What do you need?|你需要什么？|Just a needle and thread.|一根针和一点线就行。|a needle and thread|针线|thread 在这里指用来缝补的线，一般不可数。
+取衣服|A|You’re good to go.|都弄好了，可以了。|That was quick. Thanks!|这么快，谢谢！|good to go|已经准备妥当|服务人员表示事情办好了。
?你要把脱落的扣子重新缝回去。|What should I do with the button?|这颗扣子怎么处理？|Could you sew it back on?|Could you cut it off?|Could you replace the zipper?|sew it back on 指把原来的东西重新缝上去。

utensils|锅铲与烹饪动作|Cooking tools in action|挑对锅勺，学会说打蛋、翻面、沥水和盛汤。|whisk 既是打蛋器，也是快速搅打。ladle 指长柄汤勺，也可以说 ladle the soup into bowls。
!whisk打蛋器:13,27/box grater四面擦丝器:33,52/ladle长柄汤勺:54,78/tongs食物夹:70,55/slotted spatula漏铲:88,77/handle手柄:89,26
@锅和容器|wok炒锅/skillet平底煎锅/saucepan长柄小锅/stockpot汤锅/Dutch oven厚壁带盖炖锅/steamer蒸锅/pressure cooker压力锅/rice cooker电饭锅/baking sheet烤盘/cake pan蛋糕模具/lid锅盖/mixing bowl搅拌碗/measuring cup量杯/colander沥水篮/strainer滤网/sieve筛子
@挑选合适工具|wooden spoon木勺/serving spoon分菜勺/slotted spoon漏勺/rubber spatula硅胶软刮刀/turner翻铲/potato masher土豆压泥器/peeler削皮器/garlic press压蒜器/can opener开罐器/bottle opener开瓶器/rolling pin擀面杖/pastry brush烘焙刷/oven mitt隔热手套/pot holder隔热垫/trivet锅垫/apron围裙
@打蛋和混合|crack an egg打破蛋壳/separate the eggs分开蛋黄蛋白/beat the eggs把蛋打散/whisk together搅打混合/whip the cream打发奶油/fold in翻拌加入/stir in拌入/mix well拌匀/blend搅打融合/knead the dough揉面/roll out擀开/sift过筛/scrape the bowl刮净碗壁/pour in倒入/measure out量取/sprinkle撒上
@开火与翻面|preheat预热/turn up the heat调大火/turn down the heat调小火/bring to a boil煮至沸腾/simmer小火煮/steam蒸/boil水煮/blanch焯水/stir-fry翻炒/sauté少油快炒/sear煎至表面焦香/flip over翻面/toss颠拌/braise焖烧/roast烤制/bake烘烤
@出锅和装盘|drain沥干/strain过滤/scoop out舀出/lift out捞出/ladle into盛入/divide evenly均匀分配/transfer to a plate盛到盘里/plate up装盘/garnish装饰点缀/drizzle淋少量/serve端上桌/pass around传给大家/help yourself随意取用/have seconds再吃一份/pack up the leftovers打包剩菜/wash up洗碗
@描述口感|crispy酥脆的/crunchy松脆的/tender嫩的/chewy有嚼劲的/juicy多汁的/fluffy松软的/sticky黏的/smooth顺滑的/lumpy有结块的/runny稀的/thick浓稠的/watery水分太多的/soggy湿软的/burnt焦了的/golden brown金黄色的/creamy绵密的
>Which spatula do you want?|你要哪把铲子？|The slotted spatula for the pancakes.|要那把翻松饼的漏铲。
>Should I stir the soup too?|还要我搅汤吗？|Yes, with the wooden spoon, please.|好，用木勺就行。
>What’s the ladle for?|那汤勺用来干什么？|We’ll use it to serve the soup.|我们用它盛汤。
+厨房分工|A|Can you take over for a minute?|能帮我接手一下吗？|Sure. What do I need to do?|当然。我需要做什么？|take over for a minute|临时接手一下|朋友做饭时交接手头的活。
+催大家来吃饭|B|Is dinner ready?|晚饭好了吗？|Almost. Can you set the table?|快了。你能摆餐具吗？|set the table|摆好碗盘餐具|通常不指移动桌子。
?你要夹起热腾腾的意面，想找夹子。|Which utensil should I get?|该拿哪个工具？|The tongs, please.|The whisk, please.|The box grater, please.|tongs 是夹子，whisk 是打蛋器，grater 是擦丝器。

babyshop|挑选母婴用品|Shopping for baby gear|问清婴儿车能否折叠、配件是否另购，出门前列好清单。|看标签时 included 表示已包含，sold separately 表示另售。买推车时可以直接请店员演示折叠方法。
!crib婴儿床:14,59/crib mobile婴儿床挂铃:35,19/high chair儿童餐椅:60,49/stroller婴儿车:86,55/teddy bear泰迪熊:30,89/play mat爬行垫:59,88
@推车与出门|fold up折叠起来/unfold展开/fold flat折平/one-handed单手操作的/carry strap提带/storage basket置物篮/sun canopy遮阳篷/rain cover防雨罩/reclining seat可后仰的座椅/footrest脚踏板/handlebar推把/wheel lock车轮锁/swivel wheel万向轮/double stroller双人婴儿车/lightweight轻便的/fit in the trunk能放进后备厢
@喂奶与换洗|feeding time喂奶时间/bottle cap奶瓶盖/bottle brush奶瓶刷/drying rack沥干架/bottle liner奶瓶内袋/slow flow慢流量的/leakproof防漏的/milk storage bag储奶袋/nursing cover哺乳巾/nursing pillow哺乳枕/high chair tray餐椅托盘/silicone spoon硅胶勺/spill打翻/wipe up擦干净/diaper尿布/baby wipes婴儿湿巾/diaper bag妈咪包/changing table换尿布台/change of clothes备用衣物
@问清尺寸与配件|newborn新生儿/infant婴儿/toddler幼儿/age range适用年龄段/weight limit承重上限/height limit身高上限/grow out of长大后穿不下或用不了/adjustable可调节的/removable可拆的/washable可洗的/machine washable可机洗的/replacement part替换零件/spare cover备用布套/assembly required需要组装/display model展示样品/in stock有现货/back order缺货待补的订单/gift receipt礼品收据/baby registry母婴礼物清单
>Can I try folding this stroller?|我能试着把这辆婴儿车折起来吗？|Of course. I'll show you how it folds.|当然。我给你演示一下。
>Will it fit in a small trunk?|小后备厢放得下吗？|Let's measure it folded up.|我们量一下它折起来的尺寸吧。
>Is the rain cover included?|包含防雨罩吗？|No, it's sold separately.|不含，防雨罩单卖。
+问店员要样品|B|The display model is over there.|样品在那边。|Could you walk me through it?|能给我一步步演示吗？|walk me through it|带我一步步了解|可以用来请对方演示操作。
+准备出门|A|We're down to two diapers.|我们只剩两片尿布了。|I'll pack a few more.|我再装几片。|down to two|只剩两个|用 down to 表示剩余的数量。
?你想确认推车的价格里有没有包含防雨罩。|What would you like to know?|你想了解什么？|Does it come with a rain cover?|Can I try a different color?|Does it fold flat?|come with 用来问买一件东西时会不会附带另一件。
petshop|宠物店与遛狗|Pet supplies and walks|给宠物挑选用品，问清尺码，在路上礼貌地询问能否靠近。|在美国常用 leash 表示牵引绳。问 May I pet your dog? 是想摸一摸对方的狗。
!birdcage鸟笼:32,20/leash牵引绳:54,23/dog crate狗笼:24,64/dog bed狗窝:58,77/cat tree猫爬架:83,37/food bowl宠物食盆:86,87
@挑选宠物用品|pet store宠物用品店/pet supplies宠物用品/pet owner宠物主人/breed品种/size chart尺码表/chest measurement胸围/neck size颈围/snug贴合的/too loose太松/too tight太紧/adjust the straps调节带子/clip on扣上/unclip解开卡扣/buckle up扣紧搭扣/try it on试穿/exchange it换货/keep the receipt保留收据/washable cover可洗外套/pet carrier宠物外出箱
@遛狗与见面|walk the dog遛狗/dog park狗公园/on a leash拴着牵引绳/off leash未拴牵引绳/leash rules牵绳规定/pick up after your dog清理狗的排泄物/give us some space给我们留点空间/keep your distance保持距离/friendly友好的/shy怕生的/nervous紧张的/bark吠叫/growl低吼/sniff嗅/wag摇摆/paw爪子/tail尾巴/fur毛皮/shed掉毛/fetch接回抛出的物品
@喂养与托管|wet food湿粮/dry food干粮/treat零食/feeding schedule喂食时间表/refill the bowl给碗里添满/fresh water干净的水/portion每份的量/scoop一勺/canned food罐装食品/pet sitter宠物看护人/dog walker遛狗员/groomer宠物美容师/grooming appointment美容预约/nail trim剪指甲/boarding寄养/overnight stay过夜照看/drop-off time送到时间/pickup time接回时间/vet兽医/vet clinic宠物诊所/adopt领养/animal shelter动物收容所
>I'm looking for a harness for my dog.|我想给狗买件胸背带。|Do you know his chest measurement?|你知道他的胸围吗？
>I'm not sure. Can he try one on?|不太清楚。他能试一件吗？|Sure. Let's try a medium.|可以，先试中号吧。
>This one's a bit loose.|这件有点松。|Let's adjust the straps.|我们调一下带子吧。
+结账换货|B|Do you still have the receipt?|收据还在吗？|Yes. Can I swap this for a smaller one?|在，可以换小一号吗？|swap this for a smaller one|换成小一号的|swap A for B 指用 A 换 B。
+路上遇见小狗|A|Is it okay if I pet her?|我能摸摸她吗？|She's a bit shy today.|她今天有点怕生。|is it okay if I|我可以……吗|做一件事前先征求同意。
?对方的狗正在靠近，你的狗怕生，你想请对方保持一点距离。|Can our dogs say hello?|可以让它们打个招呼吗？|Could you give us a little space? He's nervous.|He loves playing with other dogs.|We're looking for dog food.|give us a little space 可以礼貌地请求对方留出一点空间。
transfers|公交换乘与问路|Changing buses|认站牌、确认方向，听懂换乘提示并询问下车站点。|get on 和 get off 常用于公交车和火车，换乘可以说 transfer 或 change buses。
!bus shelter公交候车亭:21,28/bus bench车站长椅:25,72/bus stop sign公交站牌:58,49/street clock街头大钟:49,18/city bus公交车:81,52/public trash can公共垃圾桶:51,81
@看站牌找方向|route number线路编号/destination终点方向/inbound进城方向/outbound出城方向/northbound北行/southbound南行/eastbound东行/westbound西行/opposite direction反方向/on this side在这一侧/around the corner拐角那边/near side路口前一侧/far side路口另一侧/last stop终点站/next stop下一站/stop request下车请求/transfer point换乘点
@车费与换乘|one-way fare单程票价/round trip往返/day pass一日通票/monthly pass月票/reduced fare优惠票价/exact change正好的零钱/tap on刷卡上车/tap off刷卡下车/reload充值/stored value储值余额/free transfer免费换乘/valid for有效期为/change buses换公交车/get on上车/get off下车/let me know提醒我/miss my stop坐过站
@遇到延误|service alert运营提示/detour绕行/temporary stop临时车站/stop closed车站临时关闭/out of service暂停服务/express快车/local各站停靠的/skips this stop不停这站/running late晚点/ahead of schedule提前/on time准点/estimated arrival预计到达时间/last bus末班车/replacement bus接驳替代巴士
>Does this bus go to the library?|这趟车去图书馆吗？|You'll need to change buses at Pine Street.|你得在松树街换车。
>Which bus do I take from there?|到了那儿换几路？|Take the number six heading downtown.|坐开往市中心的六路车。
>Could you let me know when we get there?|到了能提醒我吗？|Sure. It's the third stop.|没问题，第三站就是。
+确认方向|B|Am I on the right side of the street?|我在街道这一侧等车对吗？|No, you want the stop across the street.|不对，去街对面的站等。|across the street|在街对面|指过街后另一边的位置。
+问到站时间|B|The next bus comes in ten minutes.|下一班车十分钟后到。|Great, I can still make it.|太好了，我还来得及。|make it|及时赶到|这里指能按时到达。
?你已经坐上公交车，想请司机到松树街提醒你。|Where are you getting off?|你在哪儿下车？|Pine Street. Could you let me know when we get there?|I'm waiting for the next bus.|Does this bus take cash?|let me know 是请对方告诉你或提醒你。
examvisit|进入诊室做检查|In the exam room|认出诊室设备，确认接下来做什么，表达不舒服并请对方解释。|听不明白时可以说 Could you explain that in plain language? 请对方换成好懂的话。这里练习沟通，具体检查请向医护人员确认。
!exam table检查床:28,47/IV pole输液架:56,45/IV bag输液袋:62,17/heart monitor心电监护仪:80,24/wheelchair轮椅:83,69/stethoscope听诊器:19,83
@进诊室先确认|exam room诊室/check in办理登记/waiting area候诊区/appointment time预约时间/full name全名/date of birth出生日期/preferred name常用称呼/interpreter口译员/in person现场的/over the phone通过电话/medical history病史/allergies过敏情况/current medications正在使用的药物/medication list用药清单/previous visit上次就诊/consent form同意书/privacy curtain隐私帘/changing area更衣处
@检查前问清楚|What is this for?这是做什么用的/roll up my sleeve卷起袖子/lie down躺下/sit up坐起来/turn over翻身/hold still保持不动/take a deep breath深呼吸/breathe out呼气/blood pressure cuff血压袖带/temperature体温/pulse脉搏/height身高/weight体重/sample样本/lab test化验/blood draw抽血/scan扫描/X-ray放射影像（X光片）
@表达感受和需求|uncomfortable不舒服的/pressure压迫感/pinch夹痛/sting刺痛/sore酸痛的/dizzy头晕的/lightheaded头昏的/numb麻木的/too tight太紧了/a little lower再低一点/need a break需要休息一下/slow down放慢速度/repeat that再说一次/write it down写下来/explain the next step解释下一步/test results检查结果/follow-up visit复诊/printed copy纸质副本/patient portal患者服务网站/contact number联系电话
>Could you confirm your date of birth?|能确认一下出生日期吗？|May twelfth, nineteen ninety.|一九九〇年五月十二日。
>Have a seat on the exam table, please.|请坐到检查床上。|Could you lower it a little first?|能先调低一点吗？
>Is this height okay?|这个高度可以吗？|Yes, thank you. What's next?|可以，谢谢。接下来做什么？
+请对方等一下|A|Could we pause for a moment?|我们能暂停一下吗？|Of course. Take your time.|当然，不着急。|pause for a moment|暂停一会儿|想先停一停时可以直接提出。
+听不懂术语|B|Do you have any questions?|你有什么问题吗？|Could you put that in plain language?|能用通俗的话解释一下吗？|in plain language|用通俗的话|请对方把术语换成日常用语。
?你没有听清下一步要做什么，想请对方慢一点再讲一遍。|Do you understand the next step?|你明白下一步了吗？|Could you go over it again more slowly?|Yes, everything is clear.|How much is the parking fee?|go over it again 是把内容再讲一遍。

gymvisit|第一次去健身房|At the gym|问清体验卡和储物柜怎么用，礼貌地和别人轮流用器械。|在健身房里 a set 是一组动作，a rep 是一次。问 Can I work in? 是想趁对方组间休息轮流用器械。
!treadmill跑步机:19,43/weight bench举重凳:61,56/stationary bike健身单车:86,35/exercise ball瑜伽球:89,71/barbell杠铃:34,80/yoga block瑜伽砖:12,84
@办卡与入场|day pass单日通行证/trial class体验课/drop-in fee单次费用/guest pass访客卡/membership会籍/monthly fee月费/sign-up fee入会费/check in签到/front desk前台/changing room更衣室/locker储物柜/bring my own lock自备锁/towel service毛巾服务/group class团体课/waitlist候补名单/book a spot预约名额
@轮流用器械|free weights自由重量器械/dumbbells哑铃/workout锻炼/warm up热身/cool down放松整理/stretch拉伸/reps重复次数/one more set再练一组/rest between sets组间休息/take turns轮流/adjust the seat调节座椅/lower the incline降低坡度/increase the speed提高速度/wipe down擦拭干净/put the weights back把配重放回原处
>Hi, do you have day passes?|你好，这儿可以办单日卡吗？|Yes. You can get one at the front desk.|可以，去前台就能办。
>Does that include a locker?|费用里包含储物柜吗？|Yes, but you'll need your own lock.|包含，不过要自带锁。
>Can I rent one here?|能在这里租一把吗？|Sure. Just bring it back before you leave.|可以，走之前还回来就行。
+等着用器械|A|Mind if I work in?|介意我和你轮流用吗？|Go ahead. I'm resting between sets.|你用吧，我正在组间休息。|work in|轮流用同一台器械|先问正在用的人，尤其是对方只是在休息时。
+确认是否用完|B|Are you still using this bench?|你还在用这张凳子吗？|No, it's all yours.|不用了，你用吧。|all yours|你用吧|表示现在可以让给对方使用。
?对方还在用深蹲架，你想趁他休息时轮流用。|I've got two sets left.|我还剩两组。|Mind if I work in?|Where do I check in?|Is the locker room open?|work in 表示加入对方的组间空档轮流练习。
campsite|露营报到与徒步|At the campground|在营地确认预订和设施，问清装备租借、路线和退营时间。|campground 通常指整片营地，campsite 常指分配给你的一块营位。可以直接用营位编号问路。
!tent帐篷:27,41/sleeping pad防潮睡垫:22,74/camping stove露营炉:81,33/picnic table野餐桌:68,52/fire pit户外火盆:53,82/firewood柴火:89,79
@入住营地|campground露营地/campsite营位/reservation预订/site number营位编号/tent site帐篷营位/RV site房车营位/walk-in site步行进入的营位/drive-in site可开车进入的营位/fully booked订满了/one night一晚/extra vehicle额外车辆/parking pass停车证/check-in time入住时间/checkout time退营时间/camp host营地接待员/ranger station护林站
@找设施与借装备|drinking water饮用水/water spigot室外水龙头/refill station饮水补充点/restroom卫生间/shower block公共淋浴间/dishwashing station洗碗区/recycling bin回收桶/trash bag垃圾袋/food locker食物储物柜/quiet hours安静时段/rental desk租借柜台/rental fee租金/return by在指定时间前归还/missing part缺少的部件/stuff sack收纳袋/stake bag地钉袋/packed size收纳尺寸
@问清步道情况|trailhead步道起点/loop trail环线步道/out and back原路往返/round trip往返全程/one way单程/distance距离/elevation gain累计爬升/steep陡峭的/muddy泥泞的/shaded有树荫的/fork in the trail步道岔口/viewpoint观景点/bridge桥/creek小溪/closed for repairs因维修关闭/trail map步道地图
>We have a reservation under Chen.|我们用陈这个姓订了营位。|You're at site twelve by the lake.|你们在湖边的十二号营位。
>Can we park next to our tent?|车能停在帐篷旁边吗？|Your site is a walk-in site. The lot is just across the path.|你们是步入式营位，停车场就在小路对面。
>Is there a cart we can borrow?|有能借用的小推车吗？|Yes, right beside the office.|有，就在办公室旁边。
+约好归还时间|A|When do you need it back?|什么时候要还给你？|By six this evening.|今晚六点前。|need it back|需要归还|借用装备时可以这样确认时间。
+确认里程|B|The overlook is two miles from here.|观景台离这里两英里。|Is that one way or round trip?|这是单程还是往返？|one way or round trip|单程还是往返|问清标出的里程是否包含回程。
?营地说空着的是步入式营位，你想弄清要搬着装备走多远。|We have one walk-in site left.|我们还剩一个步入式营位。|How far is it from the parking lot?|Can I get a later checkout?|Which trail goes to the lake?|from the parking lot 指从停车场出发，能直接问出要搬运装备的距离。
diner|在餐厅点菜与结账|At a restaurant|从等位、点菜、换配菜到分开结账，听懂服务员的追问。|美国餐馆常说 check，英国常说 bill。问 Could we get separate checks? 是希望各付各的。
!menu菜单:20,52/table number桌号牌:51,29/fried egg煎蛋:70,42/coffee cup咖啡杯:84,60/avocado toast牛油果吐司:47,81/fork餐叉:75,83
@等位与选座|party of two两人用餐/walk-in没预约的客人/wait time等位时间/booth卡座/counter seat吧台座位/patio露台/window seat靠窗座位/high chair儿童餐椅/table for four四人桌
@换配菜与口味|side dish配菜/daily special今日特餐/main course主菜/house dressing招牌沙拉酱/extra crispy特别脆/less ice少冰/no onions不要洋葱/substitute换成另一种配料/refill续杯
@打包和分账|leftovers剩菜/to-go box打包盒/itemized bill明细账单/separate checks分开的账单/split evenly平均分摊/service charge服务费/tip小费/receipt收据
>How would you like your eggs?|鸡蛋想怎么做？|Sunny-side up, please.|请做单面煎蛋。
>Would you like toast or potatoes with that?|配吐司还是土豆？|Could I swap the potatoes for fruit?|土豆可以换成水果吗？
>That's a dollar extra. Is that okay?|要多收一美元，可以吗？|That's fine. Thanks for letting me know.|可以，谢谢你提前告诉我。
+还没想好点什么|B|Are you ready to order?|可以点餐了吗？|Could we have another minute?|能再给我们一点时间吗？|another minute|再给一点时间|不用真的只等一分钟，这是常用的委婉说法。
+确认调料|B|Should I toss the salad with the dressing?|要帮你把沙拉酱拌进去吗？|On the side, please.|请另外放。|on the side|另放在旁边|可以用来要求把酱汁单独装。
?你们四个人想各付自己点的菜，不想平摊。|How would you like to pay?|想怎么结账？|Could we get separate checks, please?|Let's split it evenly.|I'll get this one.|separate checks 表示分别出账单，split it evenly 表示平均分摊。
retail|购物付款与退换|At the checkout|发现标价和结账金额不同时请店员核对，询问付款、退货和换货。|ring up 是收银员扫码计价。It rang up at ten dollars 指收银机显示十美元。
!basket购物篮:23,69/checkout divider结账分隔棒:56,69/barcode scanner条码扫描器:57,24/cash register收银机:73,24/card reader刷卡器:75,61/receipt printer小票打印机:89,48
@找货与询价|aisle货架过道/end of the aisle过道尽头/in stock有现货/sold out售罄/back in stock重新到货/unit price单位价格/price per pound每磅价格/price tag价签/clearance清仓/sale price促销价/regular price原价/member price会员价/price match匹配其他商家的低价/buy one get one free买一送一/limit per customer每位顾客限购数量
@付款与优惠|checkout line结账队伍/self-checkout自助结账/digital coupon电子优惠券/rewards points积分/scan the code扫码/discount折扣/subtotal小计/sales tax销售税/total总额/tap to pay感应付款/insert the card插卡/swipe刷卡/cash back刷卡时提取现金/change找零/paper receipt纸质小票/email receipt电子邮件收据/bring my own bag自带购物袋
@结账遇到问题|price check核价/ring up扫码计价/double charge重复扣款/missing discount未扣除的折扣/expired coupon过期优惠券/wrong item商品不对/wrong quantity数量有误/void an item取消一件商品/take it off去掉这件/split the payment分开付款/remaining balance剩余金额/declined交易被拒/try another card换一张卡试试/contactless非接触式付款/enter my PIN输入支付密码/cover the difference补差价/keep the change不用找零/count the change清点找零/receipt number小票编号/speak to a manager找经理沟通
@退换与退款|customer service desk客服台/return policy退货政策/return window可退货期限/proof of purchase购买凭证/gift receipt礼品收据/return label退货标签/original packaging原包装/unopened未拆封的/defective有瑕疵的/wrong size尺码不合适/exchange换货/refund退款/store credit店内消费额度/original payment method原付款方式/return shipping退货运费/final sale售出后不退换
>Did you find everything you needed?|要买的东西都找到了吗？|Yes, thanks. Could you check the price on this?|找到了，谢谢。能核对一下这件的价格吗？
>It's showing twelve dollars.|这边显示十二美元。|The shelf label said nine ninety-nine.|货架上的标签写的是九块九毛九。
>That's the member price. Do you have a phone number with us?|那是会员价，您在我们这儿登记过手机号吗？|Yes. Can I type it in here?|有，我能自己在这里输入吗？
+核对重复收费|B|Is there a problem with the receipt?|小票有什么问题吗？|I think I was charged twice for this.|这件好像收了我两次钱。|charged twice|被收了两次钱|用 I think 开头，方便对方先查一下。
+退换尺码|B|Would you like a refund?|您想要退款吗？|Could I exchange it for a larger size instead?|我能换大一号吗？|exchange it for|把它换成|后面接想换的东西或尺码。
?收银机上的金额比货架标价高，你想请店员查一下。|Is everything okay?|都没问题吗？|Could you check the price? It was less on the shelf.|Can I get a bag?|I'll pay by card.|check the price 是请对方核对价格，可以补充看到的标价。

musicshop|租乐器与预约琴房|Renting an instrument|问清乐器租金、随附配件和琴房的空闲时间。|按小时租用可以说 by the hour，按月租用说 by the month。问配件是否另收费时，可以问 Is that included?
!piano钢琴:23,41/piano bench琴凳:37,67/metronome节拍器:25,13/music stand谱架:59,35/cello大提琴:79,38/saxophone萨克斯管:90,66
@挑选乐器|music store乐器店/instrument乐器/string instrument弦乐器/woodwind木管乐器/brass instrument铜管乐器/percussion打击乐器/acoustic guitar原声吉他/keyboard电子键盘乐器/drum kit架子鼓/beginner初学者/full-size全尺寸的/three-quarter size四分之三尺寸/left-handed左手用的/secondhand二手的/try it out试一试/compare the sound比较音色/comfortable to hold拿着舒服
@租期与配件|rental fee租金/monthly rate月租费/one-time fee一次性费用/security deposit押金/rental agreement租赁合同/return date归还日期/renew the rental续租/late fee逾期费/normal wear and tear正常磨损/damage损坏/carrying case便携琴盒/hard case硬壳琴盒/gig bag乐器软包/shoulder rest肩托/reed哨片/mouthpiece吹嘴/spare strings备用琴弦/tuner调音器/amplifier音箱/power cable电源线
@约琴房和排练|practice room琴房/rehearsal room排练室/soundproof隔音的/time slot时段/available有空的/reserve a room预订房间/by the hour按小时/half an hour半小时/extend the booking延长预订/cancel a reservation取消预订/double-booked重复预订的/lesson上课时段/private lesson一对一课程/group lesson团体课/trial lesson体验课/instructor老师/band乐队/orchestra管弦乐团/rehearsal排练/audition试演/tune up调音/out of tune走音
>I'd like to rent a cello for a month.|我想租一把大提琴，租一个月。|Sure. Do you need a case as well?|好的，琴盒也需要吗？
>Is that included in the rent?|租金里包含琴盒吗？|Yes, the case and bow are included.|包含，琴盒和弓都在内。
>Can I try it somewhere quiet?|我能找个安静的地方试试吗？|The practice room on the left is free.|左边那间琴房正空着。
+确认琴房时段|B|How long do you need the room for?|琴房要用多久？|Could I book it for an hour?|能订一个小时吗？|book it for an hour|预订一小时|for 后接使用时长。
+排练前调音|A|Give me a minute to tune up.|给我一分钟调个音。|Sure. I'll set up the stands.|好，我去摆谱架。|give me a minute|稍等我一下|口语里不一定正好是一分钟。
?你想确认月租里是否包含琴盒。|Do you need a case?|你需要琴盒吗？|Is the case included in the monthly rate?|Where is the concert hall?|Can I change the lesson time?|included in the monthly rate 表示已经算进月租。
florist|花店订花与配送|Ordering flowers|按预算选一束花，指定颜色，确认送达时间和贺卡内容。|a stem 是一枝花，a bunch 是一把花，a bouquet 通常是一束搭配好的花。
!fiddle-leaf fig琴叶榕:11,22/rose玫瑰:28,41/tulip郁金香:53,39/lily百合花:81,37/scissors剪刀:43,86/ribbon丝带:80,84
@选花与配色|florist花艺师/flower shop花店/bouquet花束/bunch一把花/dozen一打/single stem单枝/cut flowers鲜切花/mixed flowers混合花材/centerpiece桌花/arrangement插花作品/greenery配叶/filler flowers配花/seasonal当季的/in bloom开花中/fragrant有香味的/unscented无香味的/soft colors柔和的颜色/pastel shades淡彩色调/bright colors鲜亮的颜色/mostly white以白色为主/a pop of color一抹亮色
@包装与预算|budget预算/price range价格区间/per stem每枝/by the bunch按把/under forty dollars四十美元以内/around thirty dollars三十美元左右/vase花瓶/glass jar玻璃罐/flowerpot花盆/wrapping paper包装纸/tissue paper薄包装纸/twine细绳/gift wrap礼品包装/hand-tied手绑的/wrap separately分开包装/trim the ends修剪末端/shorten the stems剪短花茎/leave out不放/substitute换用别的/extra charge额外费用
@送花与落款|same-day delivery当天配送/delivery window配送时间段/delivery fee配送费/pickup time自取时间/order confirmation订单确认/recipient收花人/sender送花人/delivery address送货地址/apartment number公寓门牌号/front desk前台/leave a note留个便条/call ahead提前打电话/sign the card在卡片上署名/blank card空白卡片/personal message个人留言/birthday生日/anniversary周年纪念日/housewarming乔迁之喜/congratulations恭喜/get well soon早日康复/thank-you gift答谢礼物/special request特殊要求
>What are the flowers for?|这花是送什么场合的？|It's my friend's birthday.|我朋友过生日。
>Do you have a budget in mind?|你有预算吗？|I'd like to stay under forty dollars.|我想控制在四十美元以内。
>How about yellow tulips with some greenery?|黄郁金香配点绿叶怎么样？|That sounds lovely. Could you add a card?|听起来很好，能加张卡片吗？
+送花上门|B|Will someone be home to take the flowers?|家里有人收花吗？|Could you leave them at the front desk?|可以交给前台吗？|leave them at the front desk|把花留在前台|them 指前面提到的 flowers。
+确认搭配|A|Can we go with the pink ones?|咱们就选粉色的好吗？|Of course. I'll wrap them up.|当然，我给你包起来。|go with the pink ones|就选粉色的|go with 在挑选商品时可以表示选定。
?你只有三十美元预算，希望这个价格已经包含花瓶。|Would you like a vase as well?|您也想要个花瓶吗？|Could you do thirty dollars including the vase?|I can pick it up at noon.|Are these in season?|including the vase 明确说明三十美元是含花瓶的总预算。
marketday|逛农夫市集|At the farmers market|问清按重量、按个还是按把计价，挑成熟度，确认今天能买到什么。|听到 each 是按个，per pound 是按磅，a bunch 是一把。标价没写明时可以直接问 Is that per pound or each?
!green bell pepper青椒:22,40/scale秤:50,44/eggplant茄子:80,42/carrot胡萝卜:17,78/broccoli西兰花:50,77/tomato番茄:82,74
@摊位与称重|farmers market农夫市集/vendor摊主/produce stand果蔬摊/stall摊位/crate板条箱/price sign价牌/price per pound每磅价格/each每个/per bag每袋/by weight按重量/a bunch一把/a head of lettuce一棵生菜/an ear of corn一根玉米/a bulb of garlic一头蒜/a clove of garlic一瓣蒜/a pint of berries一品脱莓果/half a pound半磅/a quarter pound四分之一磅/two pounds两磅/ounce盎司/weigh it称一下/round up往上凑/just under a pound差一点一磅
@挑新鲜和成熟度|in season当季的/locally grown本地种植的/freshly picked刚摘的/ripe成熟的/unripe没熟的/overripe熟过头的/firm偏硬的/soft软的/juicy多汁的/crisp脆的/tender鲜嫩的/sweet甜的/tart酸的/bitter苦的/mild味道温和的/seedless无籽的/bruised碰伤的/blemish表面瑕疵/wilted打蔫的/ready to eat现在能吃/for tonight今晚吃/last a few days能放几天/pick one out挑一个
@装袋与付款|reusable bag可重复使用的袋子/paper bag纸袋/produce bag果蔬袋/small bills小面额纸币/loose change零钱/cash only只收现金/card reader刷卡器/tap to pay感应付款/sold out卖完了/back next week下周再来/free sample免费试吃/mix and match自由搭配/separate bags分开装袋/keep the greens on保留菜叶/trim the tops剪掉顶端/cut it in half切成两半/that's enough够了/that's all就这些/altogether总共/how much do I owe you我该付多少钱
>How much are the tomatoes?|番茄怎么卖？|Three dollars a pound.|三美元一磅。
>Could you pick out a couple for tonight?|能帮我挑两个今晚吃的吗？|These two are ripe. Would you like anything else?|这两个熟了。还要别的吗？
>Just a bunch of carrots, please.|再来一把胡萝卜就好。|Would you like the tops left on?|胡萝卜叶子要留着吗？
+确认计价方式|B|Those are two dollars.|那些两美元。|Is that for the whole bunch?|是一整把两美元吗？|the whole bunch|一整把|问清价钱是单根的还是整把的。
+确认付款方式|A|Do you take cards?|可以刷卡吗？|Sorry, cash only today.|抱歉，今天只收现金。|take cards|接受刷卡|take 在这里是接受某种付款方式。
?摊主说丝瓜两美元，你想知道是每磅还是每根。|It's two dollars.|两美元。|Is that per pound or each?|Could I get a bag?|Are these local?|per pound 问每磅的价格，each 问单个的价格。
holidayvisit|节日聚会与送礼|Holiday gatherings|回应邀请，确认带什么，到了以后问礼物放哪儿，离开时向主人道谢。|What can I bring? 是在问主人希望你带点什么。具体安排听主人的回复，节日和家庭习惯各有不同。
!Christmas tree圣诞树:19,35/gift box礼盒:12,74/gingerbread house姜饼屋:43,58/candy cane拐杖糖:54,86/snow globe水晶雪景球:75,60/wreath花环:85,18
@回复邀请|invitation请柬/host主人/guest来宾/plus-one可携带的一位同伴/RSVP回复是否出席/head count出席人数/dress code着装要求/casual休闲的/dress up穿得正式些/holiday party节日派对/potluck各带一道菜的聚餐/open house开放时段内的招待会/drop by顺道拜访/stop in短暂拜访/bring a friend带朋友来/bring the kids带孩子来/come over到家里来/make it能出席/turn down an invitation婉拒邀请/running late要迟到/stay for dinner留下吃晚饭
@带一道菜|appetizer开胃小吃/main dish主菜/side dish配菜/dessert甜点/drinks饮料/nonalcoholic不含酒精的/vegetarian素食的/dietary restrictions饮食限制/food allergy食物过敏/homemade自制的/store-bought买现成的/enough for six够六个人吃/serving spoon公用分菜勺/serving tray上菜托盘/napkins餐巾纸/paper plates纸盘/ice bucket冰桶/pitcher饮料壶/baking dish烤盘/leftovers剩菜/label the dish标明菜名
@包装与交换礼物|gift exchange礼物交换/spending limit预算上限/draw names抽签决定送礼对象/wish list心愿单/host gift送给主人的礼物/gift bag礼品袋/gift tag礼物标签/gift card礼品卡/gift receipt礼品收据/wrapping paper包装纸/ribbon丝带/bow蝴蝶结/tape胶带/wrap a present包礼物/unwrap a gift拆礼物/surprise惊喜/handmade手工做的/keepsake纪念品/greeting card贺卡/stocking圣诞袜/tree topper树顶装饰
@做客与告别|doorbell门铃/coat rack衣帽架/take off my shoes脱鞋/leave my coat放外套/introduce myself自我介绍/help yourself请自取/pass the plate递盘子/make a toast举杯祝酒/group photo合影/take a picture拍照/clear the table收桌子/wash the dishes洗碗/pack up打包/head out动身离开/get going该走了/call a ride叫车/get home到家/thank-you note感谢卡/thanks for having us谢谢你招待我们/see you soon回头见/happy holidays节日快乐/keep in touch保持联系/drive home开车回家/lend a hand搭把手/let me know告诉我一声/leave a little early稍微早走一点/put on my coat穿上外套/walk you to the door送你到门口
>Are you free for dinner on Saturday?|周六有空来吃晚饭吗？|Yes, we'd love to come. What can we bring?|有，我们很想来。带点什么好呢？
>Could you bring something for dessert?|能带点甜点吗？|Sure. How many people are coming?|没问题。会来多少人？
>There'll be eight of us.|我们一共八个人。|Great, I'll bring a pie.|好，那我带个派来。
+到门口时|B|Come on in!|快进来！|Should I take my shoes off?|我要脱鞋吗？|take my shoes off|脱掉我的鞋|到别人家可以直接问主人的习惯。
+离开聚会时|A|We should head out soon.|我们差不多该走了。|Thanks for coming!|谢谢你们来！|head out soon|一会儿就走|用来告诉主人自己准备离开。
?你想答应朋友的聚餐邀请，并问对方需要你带什么。|Can you come over on Sunday?|周日能来我家吗？|I'd love to. What can I bring?|Sorry, I can't make it.|Can I have a receipt?|I'd love to 表示欣然接受邀请，接着问带什么合适。
`.trim();

// 旧课的场景图。先匹配本课已有词条，新物件才另加词卡。
const extraPoints=`
checkin|passenger乘客:86,36/control tower塔台:6,40/airplane飞机:67,42/name tag名牌:46,72
taxi|taxi出租车:52,67/skyscraper摩天大楼:42,33/front wheel前轮:46,84/back seat window后座侧窗:69,60/headlight前照灯:32,75
class|raise your hand举手:39,14/laptop笔记本电脑:60,80/classmate同班同学:19,45/notebook笔记本:40,84/ponytail马尾辫:81,56
plan|boarding pass登机牌:76,40/barcode条形码:90,50
security|backpack双肩包:48,50/X-ray machine安检光机:79,31/indicator lights指示灯:65,10
gate|airplane飞机:63,36/jet bridge登机廊桥:89,34/engine发动机:34,47/landing gear起落架:60,55/traffic cone交通锥:81,69/seats座椅:44,83
flight|flight attendant乘务员:37,30/passenger乘客:92,51/cup杯子:55,82/window舷窗:67,53/scarf丝巾:31,49
entry|CBP officer边检官员:35,27/passport护照:57,69/traveler旅客:90,46/uniform制服:25,63/booth查验亭:23,89
bags|wheel滚轮:70,78/handle提手:43,74
coffee|barista咖啡师:47,28/croissant可颂:83,83/to-go cup外带杯:49,77/espresso machine意式咖啡机:84,34/apron围裙:48,56/vase花瓶:9,48
apps|smartphone智能手机:37,16/map pin地图定位点:54,39/river河流:59,70/thumb拇指:34,62/park公园:54,15
friends|sun hat遮阳帽:78,17/earring耳环:33,50/striped shirt条纹上衣:72,82/ponytail马尾辫:14,36/bench长椅:48,87
library|books书:18,75/desk lamp台灯:88,32/laptop笔记本电脑:47,60/bookshelf书架:12,31/chair椅子:68,52/window窗户:66,23
lease|key钥匙:13,66/key ring钥匙圈:26,24/pen钢笔:82,76/lease租约:68,25/keychain钥匙扣:42,52
repair|plumber水管工:49,24/pipe水管:84,42/work gloves劳保手套:65,66/pliers钳子:21,82/hinge铰链:16,22
moveout|cardboard box纸箱:33,53/broom扫帚:52,70/houseplant室内绿植:85,36/flowerpot花盆:85,82/window窗户:8,20
clinic|receptionist前台接待员:42,27/telephone电话:56,37/computer monitor电脑显示器:81,73/reception desk接待台:57,88/flowers鲜花:8,45
symptoms|doctor医生:36,26/stethoscope听诊器:41,66/patient患者:84,53/white coat白大褂:23,68/hand手:59,61
pharmacy|pharmacist药师:38,31/customer顾客:85,41/paper bag纸袋:55,68/shelf货架:10,54/necktie领带:41,49
billing|stethoscope听诊器:19,62/insurance card保险卡:47,79/calculator计算器:83,72/bill账单:58,33
account|banker银行工作人员:32,27/customer客户:80,33/counter柜台:49,91/scarf丝巾:35,61/backpack双肩包:93,76
cash|bank card银行卡:67,54/chip芯片:48,48/card slot插卡口:79,29/keypad数字键盘:77,90/hand手:22,65
payments|smartphone智能手机:54,49/coins硬币:51,76/arrow箭头:55,28/index finger食指:77,60
cardhelp|phone手机:36,40/credit card信用卡:75,63/lamp灯:11,27/cardholder持卡人:51,36/cushion靠垫:94,80
rental|car key车钥匙:53,76/rental agent租车专员:16,30/renter租车人:86,45/car window车窗:60,51/sunglasses太阳镜:80,18
fuel|fuel nozzle加油枪:43,58/fuel door油箱外盖:33,42/hose加油软管:68,84/taillight尾灯:9,64/gas pump加油机:80,18
breakdown|tow truck拖车:24,55/car汽车:81,57/rear wheel后轮:36,72/tow arm拖臂:49,37/road道路:48,90
interview|interviewer面试官:74,34/candidate应聘者:25,27/pen笔:43,79/blazer西装外套:89,65/notepad便笺本:55,87
meeting|whiteboard白板:50,19/sticky notes便利贴:41,38/presenter汇报人:76,28/marker白板笔:60,41/laptop笔记本电脑:59,78
handoff|folder文件夹:55,62/employee badge员工证:31,62/monitor显示器:92,79/colleague同事:77,23/plant盆栽:9,77
welcome|clock tower钟楼:64,23/backpack背包:18,79/main entrance正门:64,59/student学生:44,60/lawn草坪:76,77
enroll|academic advisor学业顾问:16,54/student学生:76,38/schedule课表:63,78/glasses眼镜:38,32/bookshelf书架:94,20
clubs|booth摊位:67,26/student学生:84,41/backpack背包:94,75/table桌子:56,86/flags彩旗:34,17
mentor|mentor导师:80,34/graduate student研究生:26,34/bookshelf书架:48,26/papers文件:53,89
analysis|scatterplot散点图:34,31/bar chart条形图:71,29/table表格:33,57/line chart折线图:69,56/monitor stand显示器支架:53,83/pencil holder笔筒:8,69/mouse鼠标:74,88
conference|presenter报告人:30,30/clicker翻页器:35,59/line chart折线图:64,21/bar chart条形图:77,36/audience听众:73,75
revision|manuscript稿件:48,35/glasses眼镜:75,55/pen笔:54,78/coffee cup咖啡杯:77,14/laptop笔记本电脑:12,23/figure图:34,50
`.trim();

// Examples for scene markers that do not already have a tile in the same lesson.
const weekendExamples=[
  ['gymvisit','treadmill','Is anyone using this treadmill?','这台跑步机有人用吗？'],
  ['campsite','sleeping pad','I left my sleeping pad inside the tent.','我把睡垫落在帐篷里了。'],
  ['diner','coffee cup','Could I get a clean coffee cup?','能给我换个干净的咖啡杯吗？'],
  ['diner','fork','Could we get another fork, please?','麻烦再给我们一把叉子好吗？'],
  ['retail','basket','Where should I put the empty basket?','空购物篮放哪儿？'],
  ['retail','barcode scanner',"The barcode scanner isn't picking this up.",'条码扫描器扫不出这件东西。'],
  ['retail','cash register','Is this cash register open?','这台收银机可以结账吗？'],
  ['retail','card reader','The card reader says to try again.','刷卡器提示再试一次。'],
  ['retail','receipt printer','The receipt printer is out of paper.','小票打印机没纸了。']
];

const neighborhoodExamples=[
  ['florist','scissors','Could I borrow your scissors to cut the ribbon?','我能借你的剪刀剪一下丝带吗？'],
  ['florist','ribbon','Can you tie it with a red ribbon?','能用红丝带把它扎起来吗？'],
  ['marketday','green bell pepper','I only need one green bell pepper.','我只需要一个青椒。'],
  ['marketday','scale','Could you put these on the scale for me?','能把这些放到秤上帮我称一下吗？'],
  ['marketday','eggplant','Can I get two of the long, thin eggplants?','能给我拿两根细长的茄子吗？'],
  ['marketday','carrot','Could I buy just one carrot?','我能只买一根胡萝卜吗？'],
  ['marketday','broccoli','Is that price for one head of broccoli?','这个价格是一颗西兰花的价钱吗？'],
  ['marketday','tomato','Are these tomatoes ripe enough for tonight?','这些番茄够熟吗？我想今晚就吃。'],
  ['holidayvisit','gift box','Is there room for one more gift box under the tree?','树下还放得下一个礼盒吗？'],
  ['holidayvisit','wreath','How did you hang the wreath on the door?','你是怎么把花环挂到门上的？']
];
