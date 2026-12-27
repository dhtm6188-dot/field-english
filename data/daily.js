// 常用实物按使用场景挂接，英文相同的词复用原卡和复习记录。
const dailyTiles = `
#groom
vanity|electric toothbrush|电动牙刷|Did you pack the charger for your electric toothbrush?|你带电动牙刷的充电器了吗？
vanity|toothbrush holder|牙刷架|Put your brush in the toothbrush holder.|把牙刷放到牙刷架上。
vanity|floss pick|牙线棒|Do you have a spare floss pick?|你有多余的牙线棒吗？
vanity|interdental brush|牙缝刷|Where can I find the small interdental brushes?|小号牙缝刷放在哪儿？
vanity|tongue scraper|刮舌器|Is that a tongue scraper next to the sink?|洗手池旁边那个是刮舌器吗？
vanity|hair tie|发圈|Can I borrow a hair tie?|能借根皮筋扎头发吗？
vanity|bobby pin|一字发卡|I need a bobby pin to keep my bangs back.|我得用个一字夹把刘海别起来。
vanity|headband|发带|I wear a headband when I wash my face.|我洗脸时会戴上发带。
vanity|nail file|指甲锉|I keep a nail file in my purse.|我包里放着一把指甲锉。
vanity|hair roller|卷发筒|I left my hair rollers in the bathroom.|我的卷发筒落在卫生间了。
vanity|cotton pad|化妆棉|Could you pass me a clean cotton pad?|能递给我一片干净的化妆棉吗？
vanity|cotton swab|棉签|We’re out of cotton swabs.|家里的棉签用完了。|英式英语常说 cotton bud。
vanity|cotton ball|棉球|There’s a bag of cotton balls in the cabinet.|柜子里有一袋棉球。
vanity|wet wipes|湿巾|I’ve got some wet wipes in my bag.|我包里有湿巾。
vanity|lip balm|润唇膏|Have you seen my lip balm?|你看见我的润唇膏了吗？
vanity|electric shaver|电动剃须刀|My electric shaver needs charging.|我的电动剃须刀该充电了。
vanity|shaving cream|剃须膏|I forgot to buy shaving cream.|我忘了买剃须膏。
vanity|deodorant|体香膏|Do you have any unscented deodorant?|有无香型的体香膏吗？
vanity|sunscreen|防晒霜|Did you bring the sunscreen?|防晒霜带了吗？
vanity|moisturizer|保湿霜|Could I get a small jar of moisturizer?|我想买一小罐保湿霜。
shower|shower cap|浴帽|Could I get a shower cap for my room?|能给我房间送一顶浴帽吗？
shower|soap dish|肥皂盒|Put the soap back in the soap dish.|把肥皂放回肥皂盒吧。
vanity|contact lens case|隐形眼镜盒|I left my contact lens case at home.|我的隐形眼镜盒忘带了。
shower|shower pouf|网状沐浴球|Where can I hang my shower pouf?|我的沐浴球可以挂在哪儿？
vanity|sanitary pad|卫生巾|Do you have a spare pad?|你有多余的卫生巾吗？|在已经明确的经期用品语境里，常直接说 pad。
#tidy
laundry|detergent|洗衣剂|How much detergent do you use per load?|你洗一机衣服用多少洗衣液？
laundry|laundry pod|洗衣凝珠|Do you sell laundry pods or just liquid detergent?|你们卖洗衣凝珠吗，还是只有洗衣液？
laundry|mesh bag|网眼洗衣袋|I put my socks in a mesh bag.|我把袜子放进网眼洗衣袋。
laundry|dryer balls|烘干球|Have you seen the wool dryer balls?|你看到羊毛烘干球了吗？
laundry|dryer|烘干机|Can your sweater go in the dryer?|你这件毛衣可以烘吗？
shower|rubber gloves|橡胶手套|Could you get me a pair of rubber gloves?|能帮我拿一副橡胶手套吗？
kitchen|sponge|洗碗海绵|I think it’s time for a new sponge.|洗碗海绵该换了吧。
kitchen|scouring pad|百洁布，清洁球|Do we have a scouring pad for this pan?|家里有刷这口锅用的清洁球吗？
shower|microfiber cloth|超细纤维布|I use a microfiber cloth to wipe the mirror.|我用超细纤维布擦镜子。
kitchen|bottle brush|洗瓶刷|I need a bottle brush that fits through this opening.|我需要一把能伸进这个瓶口的洗瓶刷。
vanity|trash bag|垃圾袋|Could you put a fresh trash bag in the bin?|能给垃圾桶套个新袋子吗？
kitchen|trash can|垃圾桶|The trash can is under the sink.|垃圾桶在水槽底下。|英国常说 bin，带脚踏板的可以说 pedal bin。
vanity|wastebasket|废纸篓|There’s a small wastebasket by the desk.|书桌边有个小废纸篓。
kitchen|paper towel|厨房纸|Grab a paper towel. I spilled some milk.|拿张厨房纸来，我把牛奶洒了。
shower|squeegee|玻璃刮水器|I left the squeegee by the shower door.|我把刮水器放在淋浴门旁边了。
shower|cleaning caddy|清洁用品提篮|Everything you need is in the cleaning caddy.|你需要的东西都在清洁提篮里。
vanity|toilet cleaner|洁厕剂|We need another bottle of toilet cleaner.|我们还得买一瓶洁厕剂。
vanity|stopper|水塞|The sink stopper won’t come out.|洗手池的塞子拔不出来了。
shower|hair catcher|滤发网|Can you clean the hair catcher in the shower?|能清理一下淋浴间的滤发网吗？
vanity|toilet seat|马桶座圈|The toilet seat is loose.|马桶座圈松了。
home|light bulb|灯泡|The light bulb in the hall burned out.|过道里的灯泡坏了。
repair|light switch|灯开关|The light switch is just inside the door.|一进门就是灯开关。
repair|outlet|插座|Is there an outlet near the bed?|床边有插座吗？|英国常说 socket 或 power socket。
home|air conditioner|空调|The air conditioner is blowing warm air.|空调在吹暖风。
home|smoke detector|烟雾报警器|The smoke detector keeps beeping.|烟雾报警器一直在响。
#packed
kitchen|aluminum foil|铝箔纸|Can you wrap the leftovers in aluminum foil?|能把剩菜用铝箔纸包起来吗？
kitchen|parchment paper|烘焙纸|The parchment paper is next to the foil.|烘焙纸就在铝箔纸旁边。
kitchen|plastic wrap|保鲜膜|Cover the bowl with plastic wrap, please.|请用保鲜膜把碗盖好。|英国常说 cling film。
kitchen|zip-top bag|密封袋|I packed the snacks in a zip-top bag.|我把零食装进了密封袋。
kitchen|airtight container|密封盒|I keep the crackers in an airtight container.|我把饼干放在密封盒里。
kitchen|ice cube tray|冰格|Could you refill the ice cube tray?|能给冰格再加点水吗？
kitchen|bag clip|封口夹|Where’s the clip for the bag of chips?|夹薯片袋的封口夹在哪儿？
kitchen|toothpick|牙签|Could I have a toothpick, please?|麻烦给我一根牙签。
kitchen|bottle opener|开瓶器|Do you have a bottle opener for these sodas?|有开这些汽水瓶的开瓶器吗？
kitchen|timer|计时器|Did you set the kitchen timer?|厨房计时器设好了吗？
kitchen|mixing bowl|搅拌碗|I need a bigger mixing bowl for the batter.|拌面糊得用个大一点的搅拌碗。
kitchen|casserole dish|焗烤盘|Can I borrow your glass casserole dish?|能借一下你的玻璃焗烤盘吗？
utensils|wooden spoon|木勺|Yes, with the wooden spoon, please.|好，用木勺就行。
kitchen|ice cream scoop|冰淇淋挖勺|The ice cream scoop is in the top drawer.|冰淇淋挖勺在最上层抽屉里。
kitchen|sieve|筛子|Pass me the fine-mesh sieve.|把细筛子递给我。
coffee|straw|吸管|Could I get a straw with that?|能给我一根吸管吗？
coffee|cup sleeve|隔热杯套|This cup is hot. Could I get a sleeve?|杯子烫手，能给我个杯套吗？
coffee|drink carrier|多杯打包托架|Could I get a drink carrier for these coffees?|能给我个托架装这几杯咖啡吗？
coffee|takeout box|打包盒|Could we have a takeout box for the rest?|剩下的能给我们个盒子打包吗？
coffee|lunch sack|午餐纸袋|I put your sandwich in a brown lunch sack.|我把三明治装进了棕色午餐纸袋。
produce|milk|牛奶|Could you pick up some milk on the way home?|回家路上能顺便买点牛奶吗？
coffee|toast|吐司|Would you like another slice of toast?|要再来一片烤吐司吗？
coffee|jam|果酱|Can I get some strawberry jam on the side?|可以另外给我一点草莓酱吗？
coffee|peanut butter|花生酱|Do you prefer smooth or crunchy peanut butter?|你喜欢细滑的还是带颗粒的花生酱？
produce|cereal|早餐谷物|I usually have cereal with milk for breakfast.|我早餐一般吃牛奶泡麦片。
#digital
apps|wall charger|充电头|I have the cable. Can I borrow a wall charger?|我有线，能借个充电头吗？
apps|phone case|手机壳|Will this case fit my phone?|这个壳能装下我的手机吗？
apps|wireless charger|无线充电器|I left my phone on the wireless charger.|我把手机放在无线充电器上了。
apps|phone stand|手机支架|Can you adjust the angle of this phone stand?|这个手机支架能调角度吗？
apps|SIM card|手机卡|Where can I buy a local SIM card?|在哪儿能买到当地的手机卡？
apps|wired earbuds|有线耳塞式耳机|Do you have any wired earbuds I can borrow?|有能借我用一下的有线耳塞吗？
security|headphones|头戴式耳机|I left my headphones on the plane.|我把头戴式耳机落在飞机上了。
onboarding|headset|带麦耳机|My headset works, but the microphone doesn’t.|耳机能听见，可麦克风没声音。
apps|microphone|麦克风|Which microphone should I use for the call?|打这个电话用哪个麦克风？
apps|webcam|网络摄像头|My laptop won’t recognize the webcam.|我的笔记本电脑识别不到摄像头。
onboarding|keyboard|键盘|The space bar on my keyboard is stuck.|键盘上的空格键卡住了。
onboarding|mouse pad|鼠标垫|Can I get a mouse pad for my desk?|能给我的工位配个鼠标垫吗？
onboarding|desktop computer|台式电脑|I use a desktop computer at work.|我上班用台式电脑。
apps|external hard drive|移动硬盘|Did you back up the photos to an external hard drive?|你把照片备份到移动硬盘上了吗？
onboarding|power adapter|电源适配器|I’m looking for a power adapter for this laptop.|我想给这台笔记本配个电源适配器。
security|tablet|平板电脑|Does my tablet need to go in a separate bin?|我的平板电脑需要单独放一个筐吗？
apps|stylus|触控笔|Does this tablet come with a stylus?|这款平板配触控笔吗？
security|e-reader|电子书阅读器|I put my e-reader in the front pocket.|电子书阅读器我放前面的口袋里了。
security|camera|相机|Is it okay to bring this camera inside?|可以把这台相机带进去吗？
apps|memory card|存储卡|The memory card is full.|存储卡满了。
library|printer|打印机|The printer is out of paper.|打印机没纸了。
library|scanner|扫描仪|Where’s the scanner? I need to scan a form.|扫描仪在哪儿？我得扫一张表。
apps|Wi-Fi extender|无线信号扩展器|Do we need a Wi-Fi extender for the back room?|后面那间房要不要装个无线信号扩展器？
onboarding|USB hub|USB集线器|Can I plug my keyboard into this USB hub?|我能把键盘插到这个集线器上吗？
plan|travel adapter|旅行转换插头|Did you pack a travel adapter for the trip?|出门的转换插头带了吗？
#errands
produce|shopping cart|购物车|Where do I return the shopping cart?|购物车还到哪儿？
produce|basket|购物篮|I only need a basket for a few things.|我就买几样东西，拿个篮子就行。
produce|receipt|购物小票|Could I have a printed receipt, please?|能给我一张纸质小票吗？
produce|price tag|价签|There’s no price tag on this one.|这个上面没价签。
produce|self-checkout|自助结账机|Can I pay cash at the self-checkout?|自助结账机能用现金吗？
home|stamp|邮票|How many stamps do I need for this letter?|这封信需要贴几张邮票？
home|package locker|快递柜|They left my order in a package locker.|他们把我的快递放进快递柜了。
home|collection box|邮筒|Is there a collection box for outgoing mail nearby?|附近有寄信用的邮筒吗？
produce|cash register|收银机|The cashier at the next register can help you.|旁边收银台的店员可以帮你。
produce|barcode scanner|条码扫描枪|The barcode scanner won’t read this label.|扫码枪读不出这张标签。
cash|ATM|自动取款机|Is there an ATM inside the station?|车站里有取款机吗？
cash|card reader|刷卡机|The card reader isn’t working.|刷卡机坏了。
cash|bills|纸币|Could I get that in smaller bills?|能给我换成面额小一点的纸币吗？|美式口语的 bill 在这里指钞票，英国常说 note。
account|checkbook|支票簿|How do I order a new checkbook?|怎么申领新的支票簿？
coffee|tip jar|小费罐|There’s a tip jar by the register.|收银机旁边有个小费罐。
gate|water fountain|公共饮水台|Is there a water fountain near the gate?|登机口附近有饮水台吗？
taxi|fire hydrant|消防栓|I’m standing across from the red fire hydrant.|我站在红色消防栓对面。
taxi|bus stop|公交站|Does this bus stop have a shelter?|这个公交站有候车亭吗？
taxi|parking meter|路边停车计时器|Does this parking meter take cards?|这个停车计时器能刷卡吗？
taxi|traffic light|红绿灯|Could you drop me off just past the traffic light?|过了红绿灯让我下车好吗？
taxi|crosswalk|人行横道|The entrance is right across the crosswalk.|过了人行横道就是入口。
gate|elevator|电梯|Where’s the elevator to the arrivals level?|去到达层的电梯在哪儿？
gate|escalator|自动扶梯|Take the escalator up one floor.|坐扶梯上一层。
gate|signpost|指路牌|There’s a signpost pointing to the shuttle stop.|有个指路牌指向接驳车站。
gate|vending machine|自动售货机|I bought some water from the vending machine.|我在自动售货机买了水。
#supplies
class|pencil|铅笔|Can I borrow a pencil for the quiz?|能借支铅笔给我做小测吗？
class|eraser|橡皮|Does anyone have an eraser?|谁有橡皮？
class|pencil sharpener|卷笔刀|Is there a pencil sharpener in this room?|这间教室里有卷笔刀吗？
class|ruler|直尺|Use a ruler to draw the line.|拿直尺画这条线。
class|highlighter|荧光笔|Can I use your yellow highlighter?|能用一下你的黄色荧光笔吗？
onboarding|paper clips|回形针|Where do we keep the paper clips?|回形针一般放哪儿？
onboarding|binder clips|长尾夹|I need a bigger binder clip for this stack.|这沓纸得用个大点的长尾夹。
class|thumbtacks|图钉|Are there any thumbtacks for the poster?|有钉海报的图钉吗？
onboarding|rubber bands|橡皮筋|Can you grab a few rubber bands for these folders?|能拿几根橡皮筋捆这些文件夹吗？
class|glue stick|固体胶|Do you have a glue stick I can borrow?|能借我一支固体胶吗？
class|pencil case|笔袋|I left my pencil case in the classroom.|我把笔袋忘在教室里了。
library|hole punch|打孔器|Can I use the hole punch at the front desk?|我能用一下前台的打孔器吗？
onboarding|clear tape|透明胶带|We need some clear tape to put up the sign.|我们得用点透明胶带把牌子贴起来。
class|correction tape|修正带|My correction tape has run out.|我的修正带用完了。
onboarding|staples|订书钉|The stapler is out of staples.|订书机没钉了。
class|binder|活页夹|I keep my handouts in this binder.|我把讲义放在这个活页夹里。
class|spiral notebook|螺旋装订本|I use a spiral notebook for class notes.|我用螺旋本记课堂笔记。
clinic|clipboard|写字夹板|Could I borrow a clipboard to fill out this form?|能借个写字夹板填表吗？
onboarding|in-tray|收件盘|Leave the paperwork in my in-tray.|把文件放在我的收件盘里。
onboarding|file organizer|文件架|I put the folders in the file organizer.|我把文件夹放在文件架上了。
meeting|wall calendar|挂历|I marked the deadline on the wall calendar.|我在挂历上标出了截止日期。
class|stopwatch|秒表|Can you time my presentation with a stopwatch?|能用秒表给我的报告计时吗？
welcome|bulletin board|公告栏|The club schedule is on the bulletin board.|社团活动安排贴在公告栏上。
onboarding|office chair|办公椅|Can I adjust the height of this office chair?|这把办公椅可以调高度吗？
onboarding|file cabinet|文件柜|The forms are in the top drawer of the file cabinet.|表格在文件柜最上面的抽屉里。
`.trim();

// 新词按任务放入原课程，避免在长词表末尾单独生成只有一张卡的练习。
const dailyTopics={
  produce:{milk:'牛奶面包和主食',default:'结账和优惠'},
  coffee:{'tip jar':'结账和打包',default:'外带和取餐'},
  taxi:{default:'改乘地铁'},
  gate:{default:'问路听方向'},
  kitchen:{'scouring pad':'饭后清洁','bottle brush':'饭后清洁','ice cream scoop':'盛菜摆桌',toothpick:'盛菜摆桌',default:'用量与保存'},
  home:{default:'寄件和退货'},
  clinic:{default:'前台登记'},
  cash:{default:'到柜台换零钱'},
  meeting:{default:'会前安排'},
  welcome:{default:'学年与活动'},
  laundry:{default:'准备洗衣'}
};
