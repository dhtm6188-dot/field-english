// 家庭六个空间，每处两课。房间图按三列四行读取。
const houseData=`
#居家英语
foyer|玄关换鞋与出门|Coming and going|出门前检查随身物品，回家放钥匙、换鞋，告诉客人东西放哪儿。|玄关可以说 entryway，正式一点也可说 foyer。hang up a coat 是挂好外套，hang up the phone 则是挂断电话。
!front door入户门:38,55/door lock门锁:52,46/doormat门垫:40,92/umbrella雨伞:13,56/umbrella stand伞架:12,81/coat hook挂衣钩:77,12/coat外套:72,37/handbag手提包:87,40/shoe rack鞋架:79,78/house slippers居家拖鞋:87,87
@认清门口位置|entryway玄关/threshold门槛/doorframe门框/doorway门口通道/door handle门把手/keyhole锁眼/lock cylinder锁芯/door panel门板/baseboard踢脚线/tile floor瓷砖地面/hallway走廊/landing楼梯平台/door closer闭门器/weather strip门缝密封条/entry light玄关灯
@出门前检查|phone手机/charger充电器/spare key备用钥匙/key card房卡/driver’s license驾照/transit pass公交卡/ID证件/household essentials居家必需品/work badge工作证/car keys车钥匙/grocery list购物清单/packed lunch打包好的午餐/headphones耳机/keys and wallet钥匙和钱包/backup battery备用电池
@开门关门|ring the bell按门铃/knock on the door敲门/turn the key转动钥匙/lock up锁好门/pull the door shut把门拉上/push the door open推门/hold the door扶住门/leave it ajar把门留条缝/close it gently轻轻关上/slam the door摔门/let someone in让某人进门/buzz someone in用门禁放行/lock yourself out把自己锁在外面/leave the keys inside把钥匙落在屋里/check the lock检查门锁
@穿鞋和放东西|slip on your shoes套上鞋/kick off your shoes一蹬脱掉鞋/change into slippers换上拖鞋/wipe your feet蹭蹭鞋底/tie your laces系鞋带/untie your shoes解鞋带/put your bag down放下包/empty your pockets掏空口袋/shake off the rain抖掉雨水/leave the umbrella open把伞撑开晾着/hang it on the hook挂在钩子上/put your shoes away把鞋收好/line them up排整齐/keep the doorway clear门口别堆东西/move it aside挪到一边
@出门前互相提醒|Did you lock up?你锁门了吗？/Have you got everything?东西带齐了吗？/I’ll be right back.我马上回来。/I forgot my keys.我忘带钥匙了。/I’ll get the door.我来开门。/Hold the door, please.请帮我扶下门。/Don’t forget your lunch.别忘了带午饭。/I’ll walk the dog.我去遛狗。/I’m running late.我要迟到了。/See you tonight.晚上见。/I’m home!我回来了！/Watch your step.当心脚下。
>Where should I put my shoes?|鞋子放哪里？|On the shoe rack by the front door.|大门边的鞋架上。
>Should I take my coat off too?|外套也要脱吗？|If you like. There’s a coat hook right behind you.|随你。你身后就有衣钩。
>What about this wet umbrella?|这把湿伞呢？|Leave it in the umbrella stand.|放伞架里吧。
+等室友出门|A|Got your keys?|带钥匙了吗？|Good catch. They’re still inside.|幸亏你提醒，还在屋里。|good catch|提醒得好|对方及时发现遗漏时可以这样感谢。
+下楼时|B|Are you ready to go?|准备走了吗？|Give me a sec. I’ll grab my bag.|等我一下，我去拿包。|give me a sec|等我一下|朋友之间用，sec 是 second 的简称。
?客人想知道进屋要不要脱鞋。|Shoes on or off?|穿鞋还是脱鞋？|Off, please. There are slippers by the door.|The door’s locked.|My shoes are too tight.|off 表示脱下。补充拖鞋的位置更周到。

porch|门廊收件与待客|At the front porch|说清快递放在门哪侧、替邻居签收，核对投递照片和门牌。|on the porch 在门廊上，at the front door 在正门口。让人把包裹放下用 leave it，带走用 take it。
!porch light门廊灯:83,12/mailbox信箱:84,41/doorbell门铃:27,38/key钥匙:39,52/parcel包裹:60,85/flowerpot花盆:24,86/railing栏杆:9,66/doorstep门前台阶:41,90/porch门廊:83,91
@认门外的物件|house number门牌号/address plaque门牌板/front steps门口台阶/handrail扶手/front gate前门院门/fence围栏/walkway步道/path小径/front yard前院/driveway车道/porch roof门廊顶棚/pillar立柱/screen door纱门/storm door外层防风门/side entrance侧门
@收信和寄件|mail carrier邮递员/letter信件/postcard明信片/stamp邮票/envelope信封/postmark邮戳/return address寄件地址/recipient收件人/junk mail广告邮件/bill账单/catalog商品目录/flyer传单/delivery notice投递通知单/tracking number物流单号/shipping label快递面单
@收件时怎么说|leave it outside放门外/behind the planter花盆后面/to the left of the door门左边/next to the steps台阶旁/under the awning雨棚下/inside the gate院门里面/around the back绕到后面/out of the rain避雨处/in plain sight显眼的地方/ring twice按两次铃/knock first先敲门/sign for a package签收包裹/hand it to me交给我/pick it up later晚点来取/bring it inside拿进屋
@拆包验货|cut the tape划开胶带/open the flap打开箱盖/unpack拆包取出/check the contents核对物品/missing item少件/wrong address地址不对/damaged box破损箱子/dented corner瘪掉的边角/torn包装撕破的/soaked湿透的/delivery photo投递照片/return label退货标签/reseal重新封好/flatten the box压平箱子/recycle the cardboard回收硬纸板
@给快递员留言|Leave it by the gate.放在门旁边。/Please knock twice.请敲两下门。/Don’t ring the bell.别按门铃。/I’ll come downstairs.我下楼来。/You’re at the wrong door.你走错门了。/Is a signature required?需要签名吗？/I’ll sign for it.我来签收。/I’m not home right now.我现在不在家。/The porch is covered.门廊有顶。/I can’t find my package.我找不到包裹。/This isn’t mine.这个不是我的。/When can I pick it up?我什么时候能取？
>Where should I leave the parcel?|包裹放哪儿？|On the porch, please, just behind the flowerpot.|请放在门廊上，花盆后面。
>Is that to the left of the door?|在门左边吗？|Yes, as you face the door.|对，面朝门时的左边。
>Should I ring the doorbell?|要按门铃吗？|No, thanks. I’ll bring it inside in a minute.|不用了，谢谢。我一会儿拿进来。
+邻居帮忙|A|A box was dropped off for you.|有人送来了你的箱子。|Thanks. I’ll pick it up after work.|谢谢，我下班去取。|drop off|顺路送到或放下|快递员说 dropped off 通常指已放下包裹。
+和快递员确认|B|I can’t see the number.|我看不到门牌号。|You’re one house over.|你在隔壁那栋了。|one house over|隔一户的地方|最好再补充正确门牌和地标。
?司机站在正门，你希望他绕到后门。|Is the front porch okay?|放门廊可以吗？|Could you take it around to the back door?|Please put it by the front steps.|The mailbox is blue.|around to the back door 表示绕到后门。

parlor|客厅布置与打扫|Getting the living room ready|请朋友入座，挪家具、找遥控器、擦茶几，再把客厅收拾好。|couch 和 sofa 常可互换。美国家里说 living room 比 parlor 更日常。tidy up 偏重收拾整齐，clean 偏重去污。
!sofa沙发:49,60/throw pillow沙发靠垫:30,53/floor lamp落地灯:14,25/framed picture装框的画:44,20/curtains窗帘:76,20/window窗户:90,14/houseplant室内绿植:92,48/coffee table茶几:36,77/vase花瓶:59,70/area rug区域地毯:53,91
@家具和位置|armchair扶手椅/sectional组合沙发/side table边几/stool小凳/footrest脚踏/seat cushion坐垫/armrest扶手/backrest靠背/slipcover沙发套/coffee table drawer茶几抽屉/windowsill窗台/corner角落/wall outlet墙上插座/light switch电灯开关/ceiling天花板
@招呼客人|come in请进/have a seat请坐/sit next to me坐我旁边/take the armchair坐扶手椅/make room腾地方/scoot over往边上挪/put your feet up把脚搭起来/pass the snacks递一下零食/offer a drink招呼喝饮料/pour some tea倒茶/top up a glass给杯子续饮料/put it down放下来/bring a cushion拿个靠垫/get comfortable坐舒服些/stay a while多待一会儿
@家具摆放|rearrange the furniture重新布置家具/push it against the wall推到靠墙处/slide it over把它滑过去/turn it around把它转过来/center the rug把地毯居中/straighten the picture把画扶正/hang a picture挂画/put up curtains挂窗帘/close the blinds合上百叶窗/dim the lights调暗灯光/let in some air通通风/face the window朝着窗户/block the doorway挡住门口/under the sofa沙发底下/between the cushions坐垫缝里
@收拾屋子|tidy up收拾整齐/pick up the toys收玩具/put things back物归原处/clear the table清理桌面/dust the shelves掸架子上的灰/wipe down the table擦桌面/brush off crumbs扫掉碎屑/remove a stain去除污渍/blot a spill吸干洒出的液体/mop the floor拖地/shake out the rug抖地毯/fold the blanket叠毯子/take out the trash倒垃圾/empty the vacuum倒掉吸尘器里的灰/wash the covers清洗套子
@客厅日常短句|Would you like some tea?想喝点茶吗？/Can I take your coat?要我帮你挂外套吗？/Grab a seat.随便坐吧。/I’ll move this.我把这个挪开。/Is this yours?这是你的吗？/Put your feet up.把脚搭起来歇歇。/Careful with the glass.当心玻璃杯。/I spilled my drink.我把饮料洒了。/I’ll wipe it up.我来擦。/Let’s open a window.咱们开扇窗吧。/It’s a bit stuffy.有点闷。/I’ll see you out.我送你到门口。
>Where should we put the sofa?|沙发摆哪儿？|Against the wall, facing the window.|靠墙，朝向窗户。
>Should I move the floor lamp?|落地灯要挪吗？|Yes, put it next to the armchair.|要，摆在扶手椅旁边。
>Does the coffee table go here?|茶几放这儿吗？|A little to the left, right in the middle of the rug.|再靠左一点，摆在地毯正中。
+朋友来做客|B|Where should I sit?|我坐哪儿？|Make yourself at home. Sit anywhere.|别客气，随便坐。|make yourself at home|别拘束，像在家一样|主人招呼客人时的常见说法。
+沙发上挤一挤|A|Can you scoot over a bit?|能往旁边挪一点吗？|Sure, there you go.|可以，给你腾出来了。|scoot over a bit|往旁边挪一点|朋友或家人间用，尤其是坐在一起时。
?朋友把饮料放在木茶几上，你想让他垫杯垫。|Can I set my drink here?|饮料能放这儿吗？|Sure. Could you use a coaster?|Can you move the bookcase?|I’ll turn the lamp on.|coaster 是杯垫，托着杯子避免桌面留下水印。

screen|电视与影音娱乐|Movie and game night|找遥控器，连接设备，调整音量、字幕和输入源，和家人商量看什么。|remote 单独说时常指遥控器。turn it down 是调小，turn it off 是关掉。想听清对白可以请人倒回几秒。
!TV电视机:52,34/speaker音箱:16,51/TV stand电视柜:12,88/game controller游戏手柄:23,77/game console游戏机:53,77/wireless router无线路由器:81,78/remote control遥控器:56,90/plant绿植:6,22
@电视菜单|power button电源键/volume音量/mute静音/input输入源/settings设置/home screen主屏幕/menu菜单/channel频道/streaming service流媒体服务/subtitles字幕/captions文字说明字幕/audio track音轨/brightness亮度/aspect ratio宽高比/full screen全屏
@播放时怎么说|press the button按键/turn it up调大声/turn it down调小声/pause暂停/resume继续播放/rewind倒回/fast-forward快进/skip the intro跳过片头/go back ten seconds倒回十秒/replay重播/change the channel换台/turn on subtitles打开字幕/cast to the TV投屏/play the next episode播放下一集/turn it off关掉
@连接和排查|plug in插上插头/unplug拔掉插头/pair配对/connect连接/disconnect断开/switch inputs切换输入源/charge the controller给手柄充电/replace the batteries换电池/no signal无信号/blank screen黑屏/keeps buffering一直缓冲/frozen screen画面卡住/out of sync不同步/crackling sound噼啪杂音/weak signal信号弱
@一起玩游戏|board game桌游/card game纸牌游戏/puzzle piece拼图片/game night游戏之夜/house rules自定的游戏规则/whose turn轮到谁/shuffle洗牌/deal the cards发牌/draw a card抽一张牌/roll the dice掷骰子/move a piece移动棋子/keep score记分/take turns轮流/team up组队/play another round再玩一局
@看电视时常说|What’s on tonight?今晚有什么节目？/Whose turn is it?轮到谁了？/You pick.你来选。/Pass me the remote.把遥控器递给我。/I missed the beginning.我错过开头了。/Pause it for a second.暂停一下。/Can we skip the ads?可以跳过广告吗？/No spoilers!别剧透！/The screen went black.屏幕突然黑了。/It’s too loud.声音太大。/I can’t hear a thing.我什么也听不见。/One more round?再来一局吗？
>Can you find the remote control?|你能找到遥控器吗？|It’s on the TV stand, next to the router.|就在电视柜上，路由器旁边。
>Why does it say no signal?|为什么显示无信号？|I think we need to switch inputs.|可能要切换一下输入源。
>Is the volume okay now?|现在音量可以吗？|Could you turn it down a little and turn on subtitles?|能调小一点，再开一下字幕吗？
+听漏一句|B|Did you catch that?|你听清了吗？|No. Can you back it up a few seconds?|没，能倒回几秒吗？|back it up|往回倒一点|看视频时指退回，谈文件时也可能指备份。
+商量看什么|A|Want to binge-watch the whole season?|想一口气看完整季吗？|Just one more episode for me.|我就再看一集。|binge-watch|连续刷剧|朋友间聊剧常用。
?画面正常，但你听不到声音。|What’s wrong with the TV?|电视怎么了？|The picture is fine, but there’s no sound.|The screen is blank.|The remote is missing.|picture 这里指电视画面，no sound 指没有声音。

bedtime|起床与铺床|Making the bed|说清床品各层，换床单、套被套、设闹钟，给留宿的朋友准备寝具。|美式 comforter 通常是一整床厚被子，duvet cover 是被套，fitted sheet 四角有松紧，flat sheet 是普通平床单。
!bed床:20,86/headboard床头板:46,17/pillow枕头:66,29/throw pillow靠枕:48,34/blanket毯子:35,58/nightstand床头柜:87,58/bedside lamp床头灯:90,15/alarm clock闹钟:83,36/slippers拖鞋:76,84/window窗户:8,21
@床铺的每一层|bedding床上用品/bed linen床品布草/mattress protector床垫保护罩/mattress topper加铺软垫/flat sheet平床单/top sheet隔被床单/duvet被芯/duvet cover被套/comforter厚被子/bedspread床罩/bed skirt床裙/pillow protector枕芯保护套/foam pillow泡沫枕/bolster长圆枕/weighted blanket重力毯
@起床与睡觉|wake up醒来/get up起床/sleep in睡懒觉/hit snooze按贪睡键/oversleep睡过头/stay up late熬夜/go to bed上床睡觉/fall asleep睡着/turn over翻身/toss and turn辗转反侧/snore打呼噜/take a nap小睡/doze off打盹/set an alarm设闹钟/turn off the alarm关掉闹钟
@换床单|strip the bed撤掉床品/change the sheets换床单/pull the sheet tight拉平床单/tuck in the corners掖好四角/flip the pillow翻个枕面/fluff up the pillows拍松枕头/shake out the duvet抖开被子/put the cover on套上被套/zip it shut拉好拉链/smooth out the wrinkles抚平褶皱/fold back the blanket翻开毯子/turn the mattress翻床垫/air out the room给房间通风/close the curtains拉上窗帘
@给客人留宿|spare room空房间/guest bed客床/pullout couch沙发床/air mattress充气床垫/spare set备用一套/twin size美式单人床尺寸/full size美式标准双人床尺寸/queen size大双人床尺寸/king size特大双人床尺寸/firm偏硬的/soft柔软的/blackout curtains遮光帘/nightstand drawer床头柜抽屉/power outlet插座/extra bedding备用床品
@起床和入睡|Time for bed.该睡觉了。/Are you still awake?你还醒着吗？/I’m wide awake.我一点都不困。/I’m getting sleepy.我开始犯困了。/Good night.晚安。/Sleep tight.睡个好觉。/What time is it?几点了？/Five more minutes.再睡五分钟。/My alarm didn’t go off.闹钟没响。/I slept through it.我睡着没听见。/I’m up.我起来了。/Did I wake you?我吵醒你了吗？
>Do you need an extra pillow?|还需要一个枕头吗？|Yes, please. Is there a spare pillowcase too?|要，谢谢。还有备用枕套吗？
>There’s one in the nightstand.|床头柜里有一个。|Great. Where can I plug in my phone?|太好了。手机能在哪里充电？
>There’s an outlet behind the bed.|床后有个插座。|Thanks. I’ll set an alarm for seven.|谢谢。我把闹钟定到七点。
+晚上告别|B|Another episode?|再看一集？|I’m going to hit the hay.|我准备睡了。|hit the hay|上床睡觉|家人朋友间很随意的说法。
+第二天早上|A|Did you sleep well?|睡得好吗？|I slept like a log.|我睡得特别沉。|sleep like a log|睡得很沉|常用来形容一觉睡到天亮。
?朋友要的是有松紧边、能包住床垫的床单。|Which sheet goes on first?|先铺哪张床单？|The fitted sheet with the elastic corners.|The duvet cover.|The pillowcase.|fitted sheet 是床笠，另外两项是被套和枕套。

wardrobe|衣柜整理与梳妆|Organizing the closet|挂好衬衫，把袜子配成对，找首饰并收纳换季衣物。|美国房间里嵌入墙内的衣橱常说 closet。独立成件的衣柜常说 wardrobe。drawer 是能拉开的抽屉，dresser 是整件抽屉柜。
!wardrobe衣柜:8,39/shelf搁板:47,16/hanger衣架:23,26/shirt衬衫:20,43/jacket夹克:65,42/drawer抽屉:40,76/laundry hamper脏衣篓:64,77/full-length mirror全身镜:89,53/folded towels叠好的毛巾:18,74
@衣橱内部|closet rod挂衣杆/top shelf顶层搁板/drawer pull抽屉拉手/compartment分隔格/cubby储物格/shoe organizer鞋子收纳架/sliding door推拉门/mirror door镜面柜门/coat hanger衣架/velvet hanger植绒衣架/shelf divider层板分隔架/hook挂钩/storage bag收纳袋/dust cover防尘罩/label标签
@早上穿衣|pick out an outfit选一套衣服/get dressed穿好衣服/try it on试穿/check the fit看看合不合身/do up the buttons扣扣子/fasten the buckle系上搭扣/adjust the strap调整带子/tuck it in把衣摆塞进去/roll up the sleeves挽袖子/pull on socks穿上袜子/put on a watch戴上手表/brush my hair梳头/look in the mirror照镜子/touch up my makeup补妆/change clothes换衣服
@分类与收纳|sort by color按颜色分/sort by season按季节分/pair up socks给袜子配对/fold neatly叠整齐/stack up码放起来/put away收好/hang on the rail挂在杆上/move to the back移到后面/pack away收起来存放/switch out换掉/label the boxes给箱子贴标签/declutter清理杂物/donate捐赠/set aside单放出来/make space腾空间
@换季时检查|out of season过季的/worn out穿坏的/faded褪色的/musty有霉味的/wrinkled起皱的/loose button松了的扣子/missing sock找不到的袜子/stain污渍/lint毛屑/pet hair宠物毛/zipper拉链/seam接缝/cuff袖口/hem下摆/spare button备用纽扣
@收衣服时常说|Where does this go?这个放哪儿？/That’s a clean shirt.那件衬衫是干净的。/These don’t match.这两个不配对。/I need another hanger.还缺一个衣架。/This drawer is stuck.这个抽屉卡住了。/This doesn’t fit anymore.这件不合身了。/Try it on.试试看。/Keep it or donate it?留着还是捐掉？/That goes on top.那个放上面。/The closet is full.衣橱满了。/I’ll put these away.这些我来收。/We’re short on space.我们空间不够。
>Where should I put these shirts?|这些衬衫放哪儿？|Hang them on the left side of the wardrobe.|挂在衣柜左边。
>What goes in the top drawer?|最上面那个抽屉放什么？|Socks and underwear. The towels go on the shelf.|袜子和内衣。毛巾放架子上。
>Are these sweaters clean?|这些毛衣是干净的吗？|No, put them in the laundry hamper.|不是，放进脏衣篓。
+出门前|B|What are you wearing tonight?|今晚穿什么？|I’m still figuring it out.|我还在想。|figure it out|想明白，决定好|可用来表示还没决定。
+整理旧衣服|A|This doesn’t fit me anymore.|这件我穿不下了。|Let’s put it in the donation pile.|放到准备捐的那堆吧。|donation pile|准备捐出去的那堆东西|家里分类时也可说 keep pile，指准备留下的那堆。
?家人想找一件已经挂好的衬衫。|Where did you put my shirt?|你把我的衬衫放哪儿了？|It’s on a hanger in the closet.|It’s folded in the drawer.|I put it in the wash.|on a hanger 表示挂在衣架上，folded 意味着已经叠好。

stove|备菜与灶台操作|Around the stove|找对厨具、分工洗切，听懂厨房里有关火候、烹调和剩菜的表达。|stove 指炉灶，burner 是灶眼，oven 是烤箱。美式 range 常指上面有灶眼、下面有烤箱的组合式炉具。
!range hood抽油烟机:37,18/microwave微波炉:64,23/faucet水龙头:11,41/sink水槽:12,57/pot锅:34,49/toaster烤面包机:60,51/electric kettle电水壶:74,49/refrigerator冰箱:92,55/oven烤箱:38,83/cabinet橱柜:67,79
@灶台与烤箱|burner灶眼/cooktop灶面/gas stove燃气灶/induction cooktop电磁炉/oven rack烤箱架/oven door烤箱门/broiler上火烤制装置/control knob旋钮/timer定时器/dial刻度盘/temperature setting温度设置/vent通风口/grease filter滤油网/backsplash防溅墙/countertop台面
@水槽与冰箱|drain排水口/dishwasher洗碗机/sink stopper水槽塞/garbage disposal厨余粉碎机/sponge海绵/scouring pad百洁布/soap dispenser洗洁精按压瓶/freezer冷冻室/crisper drawer果蔬保鲜抽屉/ice maker制冰机/ice cube tray冰格/door shelf门上置物架/leftovers剩菜/airtight container密封盒/freezer bag冷冻袋
@做饭常用动作|preheat预热/bring to a boil煮至沸腾/simmer小火慢煮/turn down the heat调小火/turn up the heat调大火/cover the pot盖上锅盖/steam蒸/stir-fry翻炒/sauté煸炒/grill炙烤/roast烤制/bake烘焙/broil上火烤/strain滤掉液体/taste尝味道
@从备料到收尾|thaw解冻/measure out量出/chop up切碎/slice thinly切成薄片/separate the eggs分开蛋清蛋黄/grate cheese刨奶酪丝/stir in拌入/mix well拌匀/pour in倒入/spoon out用勺子舀出/season to taste按口味调味/plate up装盘/let it cool放凉/portion out分成几份/put the leftovers away收好剩菜
@做饭时常说|What’s for dinner?晚饭吃什么？/Is the rice done?饭熟了吗？/I’ll chop the onions.我来切洋葱。/Can you stir this?能搅一下吗？/It’s boiling over.要溢锅了。/It smells good.闻起来真香。/Pass me the lid.把盖子递给我。/Save me a bowl.给我留一碗。/How much longer?还要多久？/Dinner’s ready!开饭啦！/I’ll put it in the fridge.我放冰箱。/Who’s on dishes tonight?今晚谁洗碗？
>What can I do to help?|我能帮忙做什么？|Could you rinse the broccoli and peel a carrot?|能洗一下西兰花，再削根胡萝卜吗？
>Should I use the pot on the stove?|用灶上那口锅吗？|Use the wok instead. I’m making a stir-fry.|换炒锅吧。我要做小炒。
>Where’s the colander?|沥水盆呢？|It’s in the cabinet under the sink.|在水槽下面的柜子里。
+室友下班回家|B|Have you eaten yet?|吃过了吗？|No, I’ll throw something together.|还没，我随便做点吃的。|throw something together|用手边的东西随手做一顿|口语，强调快和简单。
+一起做晚饭|A|Can you keep an eye on the soup?|能帮我看着汤吗？|Sure. I’ll stay here.|行，我就在这儿。|keep an eye on|帮忙留意|指持续照看，与 keep an eye out for 留神找某物不同。
?对方问要开哪一个灶眼。|Which burner are you using?|你在用哪个灶眼？|The one at the back on the left.|The top shelf of the fridge.|The middle oven rack.|back left 或 at the back on the left 表示左后方。灶眼和烤架是两样东西。

dining|摆桌、盛饭与洗碗|Setting and clearing the table|把餐具摆齐，给客人盛菜续水，饭后收桌并把碗放回柜子。|set the table 是摆餐具。clear the table 是收走碗盘。wipe the table 才是用布擦桌子。
!teapot茶壶:26,29/teacup茶杯:55,32/saucer杯碟:58,45/glass玻璃杯:80,34/bowl碗:15,62/fork叉子:28,72/dinner plate餐盘:51,68/soup spoon汤匙:73,65/napkin餐巾:87,74/dining chair餐椅:52,9
@餐桌和摆盘|dining table餐桌/tablecloth桌布/placemat餐垫/table runner桌旗/place setting一人份餐具/cutlery刀叉餐具/silverware西式餐具/side plate小餐盘/serving platter大浅盘/salad bowl沙拉碗/dipping dish蘸料碟/serving spoon公用分菜勺/chopstick rest筷架/trivet隔热垫/coaster杯垫
@开饭时说|set the table摆餐具/put out the plates摆好盘子/bring out the dishes上菜/pull up a chair拉把椅子过来/pass the salt递盐/pour a glass of water倒一杯水/serve the rice盛饭/ladle out the soup盛汤/help yourself请自取/have seconds再来一份/save some for me给我留一点/split it in half分成两半/take the last piece拿最后一块/finish up吃完/leave room for dessert留点肚子吃甜点
@收桌与清洗|clear the table收桌子/stack the plates把盘子摞起来/scrape off the scraps刮掉食物残渣/soak the pan把锅泡一泡/rinse off冲掉表面污渍/scrub the pot刷锅/load the dishwasher装洗碗机/unload the dishwasher取出洗好的餐具/run a cycle启动一次清洗程序/air-dry晾干/dry the dishes擦干餐具/put the dishes away收好餐具/wipe the counter擦台面/wring out the cloth拧干抹布/sweep up the crumbs扫掉碎屑
@收好剩菜|food container食物保鲜盒/lid盖子/plastic wrap保鲜膜/aluminum foil铝箔纸/reusable bag可重复使用的袋子/food scraps食物残渣/compost bin厨余堆肥桶/trash can垃圾桶/portion一份/second helping添的第二份/pack up leftovers打包剩菜/save for later留着晚点吃/reheat重新加热/put it in the fridge放进冰箱/make room腾地方
@饭桌上招呼客人|Help yourself.请自便。/Would you like some more?还要来点吗？/May I have a fork?能给我一把叉子吗？/Pass the bowl around.把碗传一圈。/Is this seat taken?这儿有人坐吗？/Could you pass the rice?把米饭递一下好吗？/I’ll have a little.我来一点。/That’s plenty, thanks.够了，谢谢。/Leave some for me.给我留点。/I’m full.我饱了。/That was delicious.真好吃。/I’ll clear up.我来收拾。
>How many people are coming?|有几个人来？|Four guests. Set the table for six, please.|四位客人。加上咱俩，请摆六人份。
>Do we need bowls as well as plates?|有盘子还要碗吗？|Yes. Put a soup spoon next to each bowl.|要。每个碗旁边放一把汤匙。
>Who’s doing the dishes tonight?|今晚谁洗碗？|I’ll wash the dishes if you clear the table.|你收桌子的话我来洗。
+家里招待朋友|B|Can I try some of that?|我能尝一点吗？|Of course. Dig in!|当然，开动吧！|dig in|开吃吧|熟人饭桌上热情招呼大家开动。
+添饭时|B|Would you like some more rice?|再来点饭吗？|I’m stuffed, thanks.|我吃得很饱了，谢谢。|I’m stuffed|我撑了|比较随意，正式场合可说 No, thank you. I’m full.
?主人要你把吃完的碗盘撤走。|Could you clear the table?|能帮忙收桌子吗？|Sure, I’ll take the dishes to the kitchen.|I’ll set out clean plates.|I’ll move the table outside.|clear 指把桌上的东西拿走，和布置餐桌的 set 正好相反。

green|阳台种花与养菜|Growing things on the balcony|辨认盆栽和工具，描述叶子、开花结果、换盆浇水等日常动作。|water 在这里可以是动词。water the plants 是给植物浇水。pot 既可以是厨房的锅，在阳台上又常指花盆。
!watering can浇水壶:19,70/trowel园艺小铲:42,80/potting soil盆栽土:67,75/tomato plant番茄植株:76,23/plant stake植物支撑杆:83,12/basil plant罗勒盆栽:16,28/rosemary plant迷迭香盆栽:36,28/terracotta pot红陶花盆:51,52/railing阳台栏杆:39,10
@植物的部位|root根/stem茎/leaf叶子/leaves叶子复数/branch枝条/vine藤蔓/bud花苞/flower花朵/petal花瓣/pollen花粉/seed种子/seedling幼苗/shoot嫩芽/thorn刺/fruit果实
@播种与换盆|sow seeds播种/plant a seedling栽一棵苗/dig a hole挖个坑/fill the pot往盆里填土/add soil添土/loosen the soil松土/firm the soil把土轻轻压实/move to a bigger pot换到大盆/put down roots扎根/sprout发芽/transplant移栽/tie up a vine把藤蔓绑好/support the stem支撑茎秆/label the pots给花盆做标记/pick ripe tomatoes摘熟番茄
@打理花草|trim修剪/prune修枝/pinch off掐掉/pull weeds拔杂草/mist the leaves给叶片喷雾/check the soil查看土壤/empty the saucer倒掉托盘积水/turn the pot转动花盆/wipe the leaves擦叶片/clip off dead flowers剪掉残花/pick herbs采香草/grow from seed从种子种起/bring indoors搬进屋里/move into the shade移到阴凉处/put outside搬到室外
@描述长势|sunlight阳光/direct sun直射阳光/partial shade半阴/shade阴凉处/soil土壤/drainage排水/drainage hole排水孔/dry干的/damp微湿的/soggy湿透的/wilt打蔫/droop下垂/turn yellow变黄/bloom开花/bear fruit结果
@看花草聊天|Is it in bloom?开花了吗？/It’s growing fast.长得真快。/A new leaf just came out.刚长了一片新叶。/The leaves are curling.叶子卷起来了。/The pot is cracked.花盆裂了。/Which plant is this?这是什么植物？/Did you water it?你浇过水了吗？/I’ll get the watering can.我去拿浇水壶。/Can I pick a few leaves?我能摘几片叶子吗？/It’s starting to sprout.开始发芽了。/These are ripe.这些熟了。/Smell the rosemary.闻闻迷迭香。
>What are you growing out here?|你在外面种了些什么？|Tomatoes and a few herbs.|番茄和几种香草。
>Can I borrow your watering can?|能借一下你的浇水壶吗？|Of course. It’s next to the trowel.|当然，就在小铲旁边。
>What’s the bag of potting soil for?|那袋盆栽土是做什么用的？|I’m going to repot the rosemary.|我准备给迷迭香换盆。
+邻居聊园艺|A|You’ve got a green thumb!|你真会养花！|Thanks. I’m still learning.|谢谢，我还在学呢。|a green thumb|擅长种花养草|美式夸人种植在行，英国也常说 green fingers。
+出门托人看花|B|What do you need me to do?|需要我做什么？|Could you look after the plants this weekend?|这个周末能帮我照看花草吗？|look after|照看|指一段时间内照顾，比单次浇水范围更广。
?你要把原来的植物换进大一点的花盆。|Are you starting from seed?|你是从种子开始种吗？|No, I’m repotting this plant.|Yes, I’m sowing seeds.|I’m picking tomatoes.|repot 是给已有植物换盆，sow 是播种。

patio|阳台晾晒与清扫|Laundry and balcony chores|看天气晾衣服，收起晾衣架，扫落叶，腾出地方坐坐。|balcony 多指楼上向外伸出的阳台。patio 常指地面铺好的户外休闲区。不同住宅的设施和使用规则会不一样。
!clothesline晾衣绳:14,7/clothespin晾衣夹:40,11/T-shirt短袖衫:30,24/towel毛巾:53,30/jeans牛仔裤:68,37/socks袜子:82,23/folding chair折叠椅:16,68/bistro table小圆桌:36,70/flowerpot花盆:47,56/bucket水桶:75,76/broom扫帚:90,85
@阳台设施|balcony阳台/patio露台庭院/deck木平台/sliding door推拉门/screen door纱门/door track门滑轨/railing栏杆/glass panel玻璃板/awning遮阳篷/drain地漏/floor tile地砖/outdoor mat户外垫/planter花箱/patio furniture户外家具/outdoor cushion户外坐垫
@漂洗与晾晒|spin cycle脱水程序/wet clothes湿衣服/shake out抖开/hang to dry挂起来晾干/clip to the line夹到绳子上/space them out把它们间隔摆开/turn inside out翻到反面/lay flat铺平/let it air-dry让它自然干/take down取下/bring in the laundry把衣服收进来/fold up折起来/put away收起来/take the rack down撤下架子/pair up the socks把袜子配对
@扫地和清洁|dust灰尘/pollen花粉/dried leaves干树叶/bird droppings鸟粪/soil土泥/debris杂物/puddle水洼/rainwater雨水/sweep the floor扫地/hold the dustpan拿好簸箕/scoop up铲起来/rinse the bucket冲洗水桶/wring out the mop拧干拖把/wipe the railing擦栏杆/clean the track清理滑轨
@天气和安排|sunny晴朗的/cloudy多云的/windy风大的/breezy有微风的/humid潮湿的/overcast阴天的/drizzle毛毛雨/shower阵雨/gust一阵风/still damp还潮着/dry enough足够干了/blow away被吹走/catch the sun晒到太阳/rain is coming快下雨了/clear up放晴
@收衣服常用短句|Is it raining?下雨了吗？/It’s starting to drizzle.开始飘小雨了。/It’s too windy.风太大了。/My shirt blew away.我的衬衫被风吹走了。/I need more clips.我还要几个夹子。/Are the sheets dry?床单干了吗？/They’re still wet.还湿着呢。/Leave them out longer.再晾一会儿。/Bring them in now.现在就收进来吧。/I’ll take the basket.我来拿篮子。/The floor is dusty.地上有灰。/Where’s the broom?扫帚在哪儿？
>Is the laundry dry yet?|衣服干了吗？|The T-shirts are dry, but the jeans are still damp.|短袖干了，牛仔裤还有点潮。
>Should I bring the towels in?|要把毛巾收进来吗？|Yes, it looks like rain.|收吧，看着像要下雨。
>What about the drying rack?|晾衣架呢？|Could you fold it up and put it by the door?|能把它折起来放门边吗？
+发现风大|A|The wind’s picking up.|风越来越大了。|I’ll bring the laundry in.|我去收衣服。|pick up|变强，变大|说风时是风势增强，不是捡起来。
+准备喝茶|B|Can we sit outside?|咱们能坐外面吗？|Sure. I’ll clear a spot for us.|行，我给咱俩腾个地方。|clear a spot|腾出一块位置|可以指清开座椅或桌面。
?你想请对方把晾在外面的衣服收进屋。|What should I do with the laundry?|衣服怎么处理？|Bring it in, please.|Hang it out again.|Start another wash.|bring in 是收进来，hang out 则是晾出去。

bench|车库工作台与整理|At the garage workbench|说清工具叫什么、放在哪一层，把同类物件归位，搬动和标记收纳箱。|garage sale 指在自家车库或院子里出售闲置物品。这里的 bench 是工作台，不是长椅。工具图用于认物和对话。
!workbench工作台:47,72/bench vise台钳:25,63/hammer锤子:21,30/adjustable wrench活动扳手:33,33/pliers钳子:43,33/screwdriver螺丝刀:58,31/tape measure卷尺:71,25/extension cord延长线:88,28/toolbox工具箱:71,63/stool凳子:55,89/work light工作灯:50,9
@找工具的地方|garage车库/workshop工作间/pegboard洞洞板/tool hook工具挂钩/top shelf最上层架子/bottom shelf最下层架子/drawer抽屉/tool tray工具托盘/parts bin零件盒/divider隔板/label标签/magnetic strip磁吸条/wall rack壁挂架/cabinet储物柜/work surface工作台面
@小零件|screw螺丝/nail钉子/bolt螺栓/nut螺母/washer垫圈/spring弹簧/hinge铰链/bracket支架/hook钩子/clip夹子/pin销/fastener紧固件/dowel木榫/rubber band橡皮筋/spare part备用零件
@搬运收纳|lift抬起/carry搬运/slide滑动/push推/pull拉/stack堆叠/line up排整齐/sort by size按大小分类/separate分开/bundle together捆在一起/roll up卷起/coil the cord把线盘好/mark the box在箱上做记号/put it back放回去/clear the bench清空工作台
@借还和描述|borrow借入/lend借出/return归还/hand me递给我/pass me把某物传给我/the smaller one小一点的那个/on the far right最右边/next to the vise台钳旁/behind the toolbox工具箱后面/the second drawer第二个抽屉/a pair of一把或一副/a set of一套/metric公制的/loose松动的/worn磨损的
@一起干活|Pass me the wrench.把扳手给我。/Which one?哪一个？/The one on the left.左边那个。/This one’s too big.这个太大。/It doesn’t fit.大小不合适。/Where’s the lid?盖子呢？/Do we have a spare?我们有备用的吗？/I’ll hold this end.我扶着这一头。/Is that level?那个平吗？/Let’s move it over.咱们挪过去吧。/I’ll put the tools back.我把工具放回去。/Thanks for giving me a hand.谢了，帮了大忙。
>Do you know where the tape measure is?|你知道卷尺在哪儿吗？|It’s on the pegboard above the toolbox.|在工具箱上方的洞洞板上。
>And where do these screws go?|这些螺丝放哪儿？|In the parts bin on the bottom shelf.|最下层架子的零件盒里。
>Can we move the workbench?|工作台能挪吗？|Let’s clear it off first.|咱们先把台面清空。
+一起收拾|A|Want me to give you a hand?|要我搭把手吗？|Yes, could you take the other end?|好，你能抬另一头吗？|take the other end|拿住或抬起另一头|一般用于两人搬一件较长的东西。
+找不到工具|B|Where’s the wrench?|扳手在哪儿？|It’s right under your nose.|就在你眼前呀。|right under your nose|就在眼皮底下|熟人之间带点打趣，正式场合直接指出位置。
?你要的是台钳，不是钳子。|Do you mean the pliers?|你说的是钳子吗？|No, the vise attached to the bench.|Yes, the red-handled pliers.|I mean the tape measure.|vise 是固定在台面上的夹具，pliers 是手持的钳子。

hobby|车库里的骑行和露营装备|Getting gear out of the garage|找打气筒、收好球具、打包露营装备，把挡在车道上的东西挪开。|gear 在日常聊天里常指一整套用具，通常不加 s。说两件装备可用 two pieces of gear。自行车的齿轮则可以用 gears。
!garage door车库门:23,15/bicycle自行车:34,52/handlebars车把:24,28/bike saddle自行车鞍座:47,34/front wheel前轮:14,68/basketball篮球:21,85/skateboard滑板:52,84/storage tote带盖收纳箱:74,18/rolled mat卷起来的垫子:76,45/camping lantern露营灯:93,43/cooler保冷箱:85,72
@自行车各部分|frame车架/pedal脚踏板/spoke辐条/rim轮辋/tire轮胎/inner tube内胎/valve气门嘴/handlebar grip车把套/brake lever刹把/rear wheel后轮/kickstand脚撑/reflector反光片/basket车篮/bike light车灯/water bottle cage水壶架
@周末出门|sports gear运动装备/gym bag运动包/drawstring bag抽绳袋/racket cover球拍套/ball pump球类打气筒/protective gear护具/knee pads护膝/elbow pads护肘/helmet头盔/spare tube备用内胎/repair kit修补包/lock锁/rain cover防雨罩/hiking boots登山靴/picnic blanket野餐垫
@露营整理|campsite营地/tent pole帐篷杆/tent peg帐钉/rainfly帐篷外帐/groundsheet地布/sleeping pad防潮睡垫/headlamp头灯/flashlight手电/water jug大水壶/folding table折叠桌/camping mug露营杯/ice pack冰袋/carrying case便携袋/stuff sack束口收纳袋/gear list装备清单
@拿取与归位|pump up充气/roll out铺开/roll up卷起/fold down折叠起来/pack up打包/unpack打开行李/load the car把东西装车/unload卸下/strap down捆牢/move out of the way挪开让路/clear a path清出通道/lean against the wall靠墙放/hang on the rack挂上架子/leave room留出空间/check off the list在清单上勾掉
@出门玩之前|Where’s my helmet?我的头盔在哪儿？/The tire is flat.轮胎瘪了。/I’ll get the pump.我去拿打气筒。/Let’s take the bikes.我们骑车去吧。/Have you packed the tent?帐篷装好了吗？/Do we need chairs?需要带椅子吗？/The trunk is full.后备箱满了。/This won’t fit.这个放不下。/It folds in half.它可以对折。/We’ve got room.还有空间。/Let’s load up.咱们装车吧。/Ready to go?准备好走了吗？
>Where’s the bike pump?|打气筒在哪儿？|Behind the bicycle, next to the front wheel.|自行车后面，前轮旁边。
>Should we take the cooler too?|保冷箱也带上吗？|Yes. Can you put the ice packs in it?|带。能把冰袋也放进去吗？
>Is everything ready to load?|东西都准备好装车了吗？|Almost. I still need to roll up the sleeping bag.|差不多了。我还得把睡袋卷起来。
+准备去营地|A|Are we good to go?|咱们能出发了吗？|Just let me grab the tent.|等我拿下帐篷就好了。|good to go|准备就绪，可以走了|确认人和东西都齐了。
+车库收纳|B|Can I leave the skateboard here?|我能把滑板放这儿吗？|Could you put it away? It’s in the way.|能收起来吗？它挡路了。|in the way|挡着路，碍事|on the way 则是正在路上。
?朋友想知道带什么去给车胎补气。|What should I bring for the tires?|给车胎带什么？|The bike pump, please.|The bike lock.|The camping lantern.|pump 在这里是打气筒，bike lock 是车锁。
`.trim();
const rooms={
  entryway:{title:'玄关',scenes:['foyer','porch'],sets:['wayout','doorstep','carry']},
  livingroom:{title:'客厅',scenes:['parlor','screen'],sets:['lounge','media','cosy']},
  bedroom:{title:'卧室',scenes:['bedtime','wardrobe'],sets:['sleep','storage','night']},
  kitchens:{title:'厨房',scenes:['stove','dining'],sets:['cook','tableware','pantry']},
  balcony:{title:'阳台',scenes:['green','patio'],sets:['garden','outdoors','plants']},
  garages:{title:'车库',scenes:['bench','hobby'],sets:['workbench','gear','shed']}
};
const roomDecks={
  wayout:'玄关常用物',doorstep:'门廊与收件',carry:'出门随身物',
  lounge:'家具与陈设',media:'影音和娱乐',cosy:'清洁与休闲',
  sleep:'床与床品',storage:'衣柜与梳妆',night:'睡前与收纳',
  cook:'厨房电器与锅具',tableware:'餐桌器皿',pantry:'小工具与清洗',
  garden:'花盆与园艺',outdoors:'晾晒与休闲',plants:'花草与蔬果',
  workbench:'工作台工具',gear:'运动与露营',shed:'储物与维修',
  moves:'出门、起居与睡前',chores:'下厨、晾晒与整理'
};
