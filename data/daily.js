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
#bakery
coffee|baguette|法棍|Could you slice this baguette for me?|这根法棍能帮我切片吗？
coffee|white bread|白面包|White bread or whole wheat?|要白面包还是全麦面包？
coffee|pretzel|碱水扭结面包|Can I get a pretzel without salt?|能给我一个不撒盐的碱水扭结面包吗？
coffee|English muffin|英式麦芬面包|Could you toast my English muffin?|能帮我烤一下英式麦芬面包吗？
coffee|bread roll|小餐包|Does the soup come with a bread roll?|汤配小餐包吗？
coffee|pita bread|皮塔饼|Can I get some extra pita bread for the hummus?|能多给点皮塔饼蘸鹰嘴豆泥吗？
coffee|naan|印度烤饼|Let's split an order of naan.|咱俩分一份印度烤饼吧。
coffee|raisin bread|葡萄干面包|Does this raisin bread have nuts in it?|这款葡萄干面包里有坚果吗？
coffee|garlic bread|蒜香面包|The garlic bread is still in the oven.|蒜香面包还在烤箱里。
coffee|cornbread|玉米面包|Save me a piece of cornbread.|给我留块玉米面包。
produce|oatmeal|燕麦粥|I like my oatmeal with a little milk.|我喜欢在燕麦粥里加一点牛奶。
coffee|granola|烘烤燕麦脆|Could I get the granola on the side?|燕麦脆能单独放吗？
coffee|omelet|煎蛋卷|Can I add mushrooms to my omelet?|我的煎蛋卷能加蘑菇吗？
coffee|poached egg|水波蛋|I'd like a poached egg on toast.|我想要一份吐司配水波蛋。
coffee|hash browns|煎薯饼|Could you make the hash browns extra crispy?|薯饼能煎脆一点吗？
coffee|French toast|法式吐司|Do you serve French toast all day?|法式吐司全天都供应吗？
coffee|quiche|法式咸派|Could you warm up this slice of quiche?|能把这块法式咸派加热一下吗？
coffee|yogurt parfait|酸奶水果杯|What's in the yogurt parfait?|酸奶水果杯里都放了什么？
coffee|fruit salad|水果沙拉|Can I swap the fries for fruit salad?|我能把薯条换成水果沙拉吗？
coffee|crepes|可丽饼|Do you have any savory crepes?|有咸口的可丽饼吗？
coffee|maple syrup|枫糖浆|Can you pass the maple syrup?|能把枫糖浆递给我吗？
produce|cream cheese|奶油奶酪|Just a little cream cheese on my bagel, please.|我的贝果上抹一点奶油奶酪就好。
coffee|whipped cream|打发奶油|No whipped cream for me, thanks.|我的不要打发奶油，谢谢。
coffee|tea bag|茶包|Could I have another tea bag?|能再给我一个茶包吗？
coffee|coffee filter|咖啡滤纸|We're out of coffee filters.|家里的咖啡滤纸用完了。
#quickmeal
coffee|hamburger|汉堡包|I'd like a hamburger with no onions.|我要一个汉堡，不加洋葱。
coffee|hot dog|热狗|Just mustard on my hot dog, please.|我的热狗只放芥末酱就好。
coffee|pizza|披萨|Can I get two slices of pizza to go?|我要打包两片披萨。
coffee|French fries|薯条|Want to split some French fries?|一起分份薯条吗？
coffee|onion rings|洋葱圈|Can I get onion rings instead of fries?|薯条能换成洋葱圈吗？
coffee|chicken nuggets|鸡块|How many chicken nuggets come in a box?|一盒有几块鸡块？
coffee|fried chicken|炸鸡|Is the fried chicken spicy?|炸鸡辣吗？
coffee|fish and chips|炸鱼薯条|I'll have the fish and chips.|我要炸鱼薯条。
coffee|grilled cheese sandwich|烤奶酪三明治|Can you cut the grilled cheese sandwich in half?|烤奶酪三明治能对半切吗？
coffee|club sandwich|总汇三明治|Does the club sandwich have bacon in it?|总汇三明治里有培根吗？
coffee|taco|墨西哥塔可|Can I get a fish taco on a corn tortilla?|我要一个用玉米饼做的鱼肉塔可，可以吗？
coffee|burrito|墨西哥卷饼|Could you wrap the burrito in foil?|能用锡纸把卷饼包起来吗？
coffee|nachos|玉米片配料拼盘|Let's share a plate of nachos.|咱们一起吃一盘玉米片拼盘吧。
coffee|quesadilla|墨西哥芝士夹饼|Can you make a cheese quesadilla for the kids?|能给孩子们做个芝士夹饼吗？
coffee|salsa|番茄辣酱|Is this the mild salsa?|这是微辣的番茄辣酱吗？
coffee|spaghetti|意大利细长面|I'll have spaghetti with meat sauce.|我要肉酱意大利面。
coffee|lasagna|千层面|Is the lasagna big enough for two?|这份千层面够两个人吃吗？
coffee|macaroni and cheese|芝士通心粉|Do you have macaroni and cheese as a side?|配菜可以选芝士通心粉吗？|美国菜单上常写 mac and cheese。
coffee|ravioli|意大利方饺|What's inside the ravioli?|意大利方饺是什么馅儿的？
coffee|meatballs|肉丸|Can we get a side of meatballs?|能单点一小份肉丸吗？
coffee|Caesar salad|凯撒沙拉|Could I get a Caesar salad with dressing on the side?|凯撒沙拉的酱汁可以另放吗？
coffee|coleslaw|卷心菜丝沙拉|Does that come with coleslaw?|那份餐配卷心菜丝沙拉吗？
coffee|mashed potatoes|土豆泥|I'd like gravy on my mashed potatoes.|请在我的土豆泥上浇点肉汁。
coffee|baked potato|烤土豆|What toppings can I get on the baked potato?|烤土豆可以加哪些配料？
coffee|tomato soup|番茄汤|A cup of tomato soup, please.|请给我一小杯番茄汤。
#homemeal
kitchen|dumplings|水饺|Are the dumplings boiled or pan-fried?|饺子是水煮的还是煎的？
kitchen|steamed bun|包子|What's in this steamed bun?|这个包子是什么馅儿？
kitchen|spring rolls|春卷|How many spring rolls come in an order?|一份有几个春卷？
kitchen|congee|白粥|Can I get a bowl of plain congee?|能来一碗白粥吗？
kitchen|fried rice|炒饭|Could you leave the egg out of the fried rice?|炒饭能不放鸡蛋吗？
kitchen|wonton soup|馄饨汤|Is there shrimp in the wonton soup?|馄饨汤里有虾吗？
kitchen|hot pot|火锅|Let's get two kinds of broth for the hot pot.|我们点个鸳鸯锅吧。
kitchen|stir-fried noodles|炒面|I'll have the stir-fried noodles with beef.|我要一份牛肉炒面。
kitchen|scallion pancake|葱油饼|Can you cut the scallion pancake into wedges?|能把葱油饼切成三角块吗？
kitchen|fried dough stick|油条|I dip my fried dough stick in soy milk.|我吃油条喜欢蘸豆浆。|也可以直接说 youtiao。
kitchen|sushi|寿司|Can we order sushi by the piece?|寿司可以按个点吗？
kitchen|ramen|日式拉面|Can I get an extra egg in my ramen?|我的拉面能多加一个蛋吗？
kitchen|rice ball|饭团|Is this rice ball filled with salmon?|这个饭团是三文鱼馅的吗？
kitchen|tempura|天妇罗|Could we get a mix of shrimp and vegetable tempura?|能来一份虾和蔬菜拼的天妇罗吗？
kitchen|miso soup|味噌汤|Does lunch include miso soup?|午餐含味噌汤吗？
kitchen|curry rice|咖喱饭|How spicy is the curry rice?|这份咖喱饭有多辣？
kitchen|kimchi|韩式泡菜|Can we get some more kimchi?|能再来点韩式泡菜吗？
kitchen|bibimbap|韩式拌饭|Do I mix the sauce into the bibimbap?|这个酱要拌进韩式拌饭里吗？
kitchen|pho|越南河粉|I'll have a small bowl of beef pho.|我要一小碗越南牛肉河粉。
kitchen|satay|沙爹肉串|Does the chicken satay come with peanut sauce?|沙爹鸡肉串配花生酱吗？
kitchen|rice noodles|米粉|Can I get rice noodles instead of egg noodles?|鸡蛋面能换成米粉吗？
kitchen|glass noodles|粉丝|These glass noodles really soak up the broth.|这种粉丝特别吸汤。
kitchen|seaweed|海苔|Wrap the rice in a sheet of seaweed.|用一张海苔把米饭包起来。
produce|bamboo shoots|竹笋|Are these bamboo shoots fresh or canned?|这些竹笋是新鲜的还是罐头的？
kitchen|tofu skin|豆腐皮|Let's add some tofu skin to the hot pot.|往火锅里下点豆腐皮吧。
#market
produce|romaine lettuce|罗马生菜|Is one head of romaine lettuce enough for the salad?|做沙拉一棵罗马生菜够吗？
produce|iceberg lettuce|球生菜|Can I get shredded iceberg lettuce on my burger?|汉堡里能加点球生菜丝吗？
produce|arugula|芝麻菜|Could you swap the arugula for spinach?|能把芝麻菜换成菠菜吗？|英国常叫 rocket。
produce|Swiss chard|瑞士甜菜|Do you use the stems of Swiss chard too?|瑞士甜菜的梗你也用吗？
produce|watercress|西洋菜|Is the watercress sold by the bunch?|西洋菜是按把卖吗？
produce|leek|韭葱|We need one leek for the soup.|煮汤要用一根韭葱。
produce|shallot|红葱头|Can I use a shallot instead of an onion?|我可以用红葱头代替洋葱吗？
produce|parsley|欧芹|Is that parsley or cilantro?|那是欧芹还是香菜？
produce|cilantro|香菜|No cilantro on mine, please.|我这份请别放香菜。|英国常把香菜叶叫 coriander。
produce|thyme|百里香|Do you have fresh thyme?|有新鲜百里香吗？
produce|button mushroom|白蘑菇|I'll take half a pound of button mushrooms.|我要半磅白蘑菇。
produce|shiitake|香菇|Where do you keep the dried shiitake mushrooms?|干香菇放在哪儿？
produce|oyster mushroom|平菇|Can I buy just one cluster of oyster mushrooms?|平菇我能只买一小簇吗？
produce|wood ear|木耳|Is that wood ear in the salad?|凉拌菜里那是木耳吗？
produce|snow peas|荷兰豆|Do you trim the ends off snow peas?|荷兰豆的两头你会摘掉吗？
produce|taro|芋头|Does the taro come peeled?|芋头是削好皮的吗？
produce|turnip|芜菁|Is this a turnip or a radish?|这是芜菁还是萝卜？
produce|parsnip|欧防风根|A parsnip looks like a pale carrot.|欧防风根长得像浅色的胡萝卜。
produce|butternut squash|奶油南瓜|Do you sell butternut squash already cut up?|有切好的奶油南瓜卖吗？
produce|winter melon|冬瓜|Can you cut me a smaller piece of winter melon?|能给我切块小一点的冬瓜吗？
produce|dragon fruit|火龙果|Is this dragon fruit white or red inside?|这个火龙果是白心的还是红心的？
produce|lychee|荔枝|Could I try a lychee?|我能尝一颗荔枝吗？
produce|papaya|木瓜|Is this papaya ripe enough to eat today?|这个木瓜今天就能吃了吗？
produce|persimmon|柿子|Should I wait for this persimmon to soften?|这个柿子要等软了再吃吗？
produce|mandarin|柑橘|Are these mandarins seedless?|这些橘子无籽吗？
#snacks
coffee|potato chips|薯片|Could you grab a bag of potato chips?|能顺手买包薯片吗？|英国常说 crisps。
coffee|popcorn|爆米花|Let's split a large popcorn.|咱们分一大桶爆米花吧。
flight|crackers|薄脆饼干|Do you have any crackers to go with the cheese?|有可以配奶酪吃的饼干吗？
coffee|trail mix|混合干果|Does this trail mix contain peanuts?|这包混合干果含花生吗？
coffee|rice crackers|米饼|Are these rice crackers sweet or salty?|这些米饼是甜的还是咸的？
coffee|chocolate bar|巧克力板|Want half of my chocolate bar?|我这块巧克力分你一半吗？
coffee|marshmallows|棉花软糖|We brought marshmallows to roast over the fire.|我们带了棉花软糖，准备在火上烤。
coffee|gummy bears|小熊软糖|Save me a few gummy bears.|给我留几颗小熊软糖。
coffee|lollipop|棒棒糖|What flavor is that lollipop?|那根棒棒糖是什么口味的？
coffee|chewing gum|口香糖|Do you have any sugar-free chewing gum?|有无糖口香糖吗？
coffee|hard candy|硬糖|I found a piece of hard candy in my pocket.|我在口袋里摸到了一颗硬糖。
coffee|mints|薄荷糖|Want one of these mints?|来颗薄荷糖吗？
coffee|cotton candy|棉花糖|Where did you get the cotton candy?|你在哪儿买的棉花糖？|英国常说 candyfloss。
coffee|jelly beans|彩色豆形糖|Which jelly beans taste like lemon?|哪种彩色豆形糖是柠檬味的？
coffee|cheesecake|芝士蛋糕|Can we get one slice of cheesecake and two forks?|能给我们一块芝士蛋糕和两把叉子吗？
coffee|chocolate cake|巧克力蛋糕|Could you box up the rest of the chocolate cake?|剩下的巧克力蛋糕能打包吗？
coffee|cupcake|纸杯蛋糕|Can you put a candle on the cupcake?|能在纸杯蛋糕上插根蜡烛吗？
coffee|pudding|布丁|Is there caramel on the pudding?|布丁上有焦糖吗？
coffee|fruit tart|水果挞|I'll take the fruit tart in the front.|我要前面那个水果挞。
coffee|popsicle|冰棒|Your popsicle is melting!|你的冰棒快化了！
coffee|bubble tea|珍珠奶茶|Can I get my bubble tea with half the usual sugar?|我的珍珠奶茶能做半糖吗？|美国一些地方也叫 boba。
coffee|milkshake|奶昔|Could I get a vanilla milkshake?|能来杯香草奶昔吗？
coffee|iced tea|冰茶|Is the iced tea sweetened?|冰茶里加糖了吗？
coffee|soda|汽水|Does the meal come with a soda?|套餐带汽水吗？
coffee|sandwich cookies|夹心饼干|I always twist sandwich cookies apart.|我吃夹心饼干总会先把两片拧开。
#commute
taxi|city bus|公交车|Does this city bus go downtown?|这趟公交车去市中心吗？
taxi|double-decker bus|双层巴士|Let's sit upstairs on the double-decker bus.|我们坐双层巴士的上层吧。
taxi|subway train|地铁列车|Is this the subway train to Brooklyn?|这是去布鲁克林的地铁吗？
taxi|tram|有轨电车|Where do I catch the tram?|我在哪儿坐有轨电车？
taxi|ferry|渡轮|When's the last ferry back?|回去的末班渡轮几点开？
taxi|minivan|小型厢式车|Can we fit six people in the minivan?|这辆厢式车坐得下六个人吗？
rental|pickup truck|皮卡|Let's borrow a pickup truck to move the couch.|借辆皮卡搬沙发吧。
taxi|motorcycle|摩托车|Is there parking for my motorcycle?|这儿有地方停摩托车吗？
taxi|electric scooter|电动滑板车|How do I unlock this electric scooter?|这辆电动滑板车怎么解锁？
taxi|e-bike|电动自行车|My e-bike is almost out of battery.|我的电动自行车快没电了。
taxi|train ticket|火车票|Can I show my train ticket on my phone?|我能出示手机上的火车票吗？
bags|ticket machine|售票机|Does this ticket machine take cash?|这台售票机收现金吗？
taxi|turnstile|旋转闸门|My card won't work at the turnstile.|我的卡在闸机上刷不过去。
taxi|grab strap|公交拉环|I can't reach the grab strap.|我够不到车上的拉环。
taxi|route map|线路图|Can you show me our stop on the route map?|能在线路图上指一下我们在哪站下吗？
taxi|stop sign|停车让行标志|Turn right at the stop sign.|到停车让行标志那儿右转。
road|yield sign|让行标志|Did you see the yield sign back there?|你看到刚才那个让行标志了吗？
road|no parking sign|禁止停车标志|There's a no parking sign right behind us.|我们身后就有个禁止停车的标志。
road|one-way sign|单行道标志|Which way is the one-way sign pointing?|单行道标志指的是哪个方向？
road|speed bump|减速带|There's a speed bump up ahead.|前面有个减速带。
road|manhole cover|井盖|That manhole cover is loose.|那个井盖松了。
road|bollard|路桩|Watch out for the bollard on your right.|小心你右边的路桩。
road|parking curb|停车挡块|My front tire is touching the parking curb.|我的前轮碰到停车挡块了。
road|parking barrier|停车场道闸|The parking barrier won't go up.|停车场的道闸抬不起来。
road|bike rack|自行车停放架|Is there a bike rack near the entrance?|入口附近有自行车停放架吗？
#dress
shirt|tank top|背心|I wear a tank top under this shirt.|我在这件衬衫里穿一件背心。
shirt|camisole|吊带背心|Does this camisole have adjustable straps?|这件吊带背心的肩带能调吗？
shirt|blouse|女式衬衣|Does this blouse come in a smaller size?|这件女衬衫有小一号的吗？
shirt|turtleneck|高领衫|This turtleneck feels tight around my neck.|这件高领衫领口有点勒。
shirt|sweater|毛衣|Can I put this sweater in the dryer?|这件毛衣能放烘干机吗？
shirt|sweatshirt|卫衣|I left my sweatshirt at the gym.|我把卫衣落在健身房了。
jacket|denim jacket|牛仔夹克|Try the denim jacket with that dress.|试试用牛仔夹克配那条裙子。
shirt|vest|马甲|The vest goes under your jacket.|马甲穿在外套里面。
shirt|baseball jersey|棒球衫|Can I get a name printed on this baseball jersey?|这件棒球衫可以印名字吗？
jacket|poncho|斗篷式雨披|Do you sell rain ponchos here?|这儿卖雨披吗？
jeans|leggings|紧身打底裤|Do these leggings have pockets?|这条打底裤有口袋吗？
jeans|sweatpants|运动长裤|I'm changing into sweatpants for the flight.|我要换上运动长裤坐飞机。
jeans|slacks|西裤|Can you hem these slacks by Friday?|周五之前能改好这条西裤的裤脚吗？
jeans|overalls|背带工装裤|One strap on my overalls keeps slipping off.|我背带裤的一条带子老往下掉。
shirt|swimsuit|连体泳衣|Where can I try on this swimsuit?|我可以在哪儿试穿这件泳衣？
shirt|briefs|三角内裤|Do these briefs come in a three-pack?|这种三角内裤有三条装的吗？
shirt|bra|文胸|The straps on this bra dig into my shoulders.|这件文胸的肩带勒肩。
shirt|tights|连裤袜|I got a run in my tights.|我的连裤袜抽丝了。
shirt|suspenders|背带|Can you help me adjust these suspenders?|能帮我调一下这副背带吗？|美式英语说 suspenders，英国常说 braces。
shirt|boxer shorts|宽松平角内裤|I packed an extra pair of boxer shorts.|我多带了一条平角内裤。
shoes|loafers|乐福鞋|Do these loafers come in a wide fit?|这双乐福鞋有宽版的吗？
shoes|flip-flops|人字拖|I packed flip-flops for the beach.|我带了人字拖去海边。
shoes|high heels|高跟鞋|I can't walk that far in high heels.|穿高跟鞋我走不了那么远。
shoes|flats|平底鞋|I keep a pair of flats at work.|我在办公室放了一双平底鞋。
jacket|mittens|连指手套|Where's the other one of my mittens?|我的另一只连指手套在哪儿？
#carekit
pharmacy|thermometer|体温计|Do you have a thermometer I could borrow?|我能借一下体温计吗？
pharmacy|adhesive bandage|创可贴|Could I have an adhesive bandage for my finger?|能给我一张创可贴贴手指吗？|美国口语中也常听到 Band-Aid。
pharmacy|gauze|纱布|Where do you keep the gauze?|你们把纱布放在哪儿？
pharmacy|elastic bandage|弹力绷带|Do you have a wider elastic bandage?|有宽一点的弹力绷带吗？
garage|first aid kit|急救包|Is there a first aid kit at the front desk?|前台有急救包吗？
pharmacy|face mask|口罩|Could I get a face mask at reception?|我能在接待处领个口罩吗？
pharmacy|disposable gloves|一次性手套|Do you have disposable gloves in medium?|有中号的一次性手套吗？
pharmacy|ice bag|冰袋|Could you fill this ice bag for me?|能帮我往冰袋里装点冰吗？
pharmacy|heating pad|电热垫|Does this heating pad shut off automatically?|这个电热垫会自动断电吗？
pharmacy|medical tape|医用胶带|Is this medical tape easy to tear by hand?|这种医用胶带用手好撕吗？
pharmacy|pill organizer|分格药盒|I'm looking for a weekly pill organizer.|我想买一个按星期分格的药盒。
pharmacy|blister pack|泡罩包装|Does it come in a bottle or a blister pack?|这个是瓶装的还是一板一板的？
pharmacy|capsule|胶囊|Is that a tablet or a capsule?|那是药片还是胶囊？
pharmacy|medicine bottle|药瓶|The label came off my medicine bottle.|我的药瓶标签掉了。
pharmacy|medicine cup|量药杯|Does this bottle come with a medicine cup?|这瓶药配量药杯吗？
pharmacy|eye drops|滴眼液|Which aisle are the eye drops in?|滴眼液在第几排货架？
pharmacy|nasal spray|鼻喷剂|Can you show me how this nasal spray works?|能演示一下这个鼻喷剂怎么用吗？
pharmacy|inhaler|吸入器|I left my inhaler in my other bag.|我的吸入器落在另一个包里了。
pharmacy|dropper|滴管|Does this bottle have a dropper?|这个瓶子带滴管吗？
pharmacy|oral syringe|口服量药器|Can I get an oral syringe at the pharmacy counter?|我能在药房柜台拿个口服量药器吗？
pharmacy|blood pressure monitor|血压计|Does this blood pressure monitor come with a large cuff?|这台血压计配大号袖带吗？
checkin|wheelchair|轮椅|Could we borrow a wheelchair at the entrance?|我们可以在入口处借轮椅吗？
pharmacy|crutches|拐杖|I'm on crutches. Is there an elevator?|我拄着拐杖，这里有电梯吗？
pharmacy|walker|助行架|Does this walker fold up?|这个助行架能折起来吗？
pharmacy|cane|手杖|I think I left my cane in the waiting room.|我的手杖好像落在候诊室了。
#bathline
shower|shampoo|洗发水|Do you have a travel-size bottle of shampoo?|有旅行装的洗发水吗？|shampoo 洗头发，conditioner 护发丝，body wash 洗身体。买旅行装时可以问 Do you have this in a travel size?
shower|conditioner|护发素|I grabbed the conditioner instead of the shampoo.|我本来要拿洗发水，结果拿成了护发素。
shower|body wash|沐浴露|Does the hotel provide body wash?|酒店提供沐浴露吗？
shower|hand soap|洗手液|We're out of hand soap by the sink.|洗手池旁的洗手液用完了。|洗手液用 hand soap，免洗消毒凝胶常说 hand sanitizer。
vanity|hand cream|护手霜|Can I borrow a little hand cream?|能借我一点护手霜吗？
vanity|face wash|洗面奶|I'm looking for a fragrance-free face wash.|我想找一款无香的洗面奶。
vanity|makeup remover|卸妆液|Will this makeup remover take off waterproof mascara?|这款卸妆液能卸防水睫毛膏吗？
shower|body lotion|润肤乳|I put on body lotion after I shower.|我洗完澡会抹身体乳。
shower|bath salts|浴盐|Who left the bath salts on the edge of the tub?|谁把浴盐放在浴缸边上了？
shower|bubble bath|泡泡浴液|Did you use up all the bubble bath?|你把泡泡浴液全用完了吗？
vanity|razor blade|剃须刀片|Does this razor blade fit my razor?|这个刀片能装在我的剃须刀上吗？
vanity|beard trimmer|胡须修剪器|Where's the charger for my beard trimmer?|我胡须修剪器的充电器在哪儿？
vanity|aftershave|须后水|That aftershave smells like cedar.|那款须后水有股雪松味。
vanity|hair gel|发胶|This hair gel makes my hair feel stiff.|这个发胶让我的头发摸起来硬邦邦的。|抹在头发上的凝胶叫 hair gel，喷雾定型产品叫 hairspray。
vanity|hairspray|定型喷雾|Can you finish with a little hairspray?|最后能喷点定型喷雾吗？
vanity|hair mousse|定型摩丝|I work a little hair mousse into my curls.|我会在卷发上抹一点定型摩丝。
vanity|shaving brush|剃须刷|I use a shaving brush to work up a lather.|我用剃须刷打出泡沫。
vanity|nose hair trimmer|鼻毛修剪器|Does this nose hair trimmer run on batteries?|这款鼻毛修剪器是装电池的吗？
vanity|hair straightener|直发夹板|Did I unplug the hair straightener?|我拔掉直发夹板的插头了吗？
vanity|curling iron|卷发棒|What size curling iron do you use for loose curls?|烫大卷你用多粗的卷发棒？
shower|washcloth|洗澡小方巾|Could we get two clean washcloths, please?|能给我们两条干净的洗浴小方巾吗？|美国酒店常把洗脸或洗澡用的小方巾叫 washcloth，英国也叫 flannel。
shower|back scrubber|搓背刷|I need a back scrubber with a longer handle.|我想要一把手柄长一点的搓背刷。
shower|soap refill|洗手液补充袋|Can I fill the bottle twice with this soap refill?|这袋洗手液够把瓶子灌满两次吗？
shower|shower sandals|浴室拖鞋|I wear shower sandals in the dorm showers.|我在宿舍浴室穿洗澡拖鞋。
shower|bath pillow|浴缸枕|The bath pillow won't stick to the tub.|浴缸枕吸不住浴缸壁了。
#washroom
vanity|toilet lid|马桶盖|Could you put the toilet lid down?|能把马桶盖放下来吗？|toilet lid 是上盖，坐的那一圈叫 toilet seat。
vanity|toilet tank|马桶水箱|The toilet tank takes forever to fill up.|马桶水箱半天才蓄满水。
vanity|flush handle|冲水把手|The flush handle keeps getting stuck.|冲水把手老是卡住。
vanity|towel ring|毛巾环|The towel ring is coming loose.|毛巾环有点松了。
vanity|toilet paper holder|厕纸架|The toilet paper holder is too far from the toilet.|厕纸架离马桶太远了。
vanity|toothbrush head|牙刷替换头|Do you sell replacement toothbrush heads for this model?|你们卖这款牙刷的替换刷头吗？|买替换装时可直接说 replacement heads。
vanity|water flosser|冲牙器|Does this water flosser come with extra tips?|这台冲牙器配有备用喷头吗？
vanity|mouth guard|护齿套|I left my mouth guard in my gym bag.|我的护齿套落在健身包里了。
vanity|dentures|假牙|Where's the case for Grandpa's dentures?|爷爷装假牙的盒子在哪儿？
vanity|tampon|卫生棉条|Do you have a spare tampon?|你有多余的卫生棉条吗？
vanity|menstrual cup|月经杯|Does the menstrual cup come with a pouch?|这个月经杯配收纳袋吗？
vanity|panty liner|护垫|Are these panty liners individually wrapped?|这些护垫是独立包装的吗？
vanity|foot file|磨脚板|Is this foot file double-sided?|这把磨脚板是双面的吗？
vanity|pumice stone|浮石|Where can I find a pumice stone?|请问磨脚用的浮石在哪儿？
dorm|shower caddy|洗浴用品提篮|My shampoo keeps tipping over in the shower caddy.|我的洗发水在洗浴篮里老是倒。
shower|soap pump|洗手液泵头|The soap pump is clogged again.|洗手液的泵头又堵了。
shower|drain stopper|排水塞|The drain stopper won't hold the water in.|排水塞塞不严，水一直往下漏。
shower|bathtub tray|浴缸置物板|Does this bathtub tray extend to fit a wider tub?|这块置物板能拉长到适合更宽的浴缸吗？
shower|non-slip mat|防滑垫|Let's get a non-slip mat for the shower.|咱们给淋浴间买张防滑垫吧。
shower|hair towel|干发帽|I wrap my hair in a hair towel while I get dressed.|我穿衣服时用干发帽把头发包起来。
shower|bath bomb|泡澡球|The bath bomb turned the water purple.|泡澡球把水染成紫色了。
shower|hair removal cream|脱毛膏|Do you carry hair removal cream?|你们卖脱毛膏吗？
shower|wax strip|脱毛蜡纸|These wax strips come in two sizes.|这种脱毛蜡纸有两种尺寸。
shower|shower curtain ring|浴帘环|One of the shower curtain rings broke.|浴帘有个挂环坏了。
vanity|medicine cabinet|镜柜|The spare toothpaste is in the medicine cabinet.|备用牙膏在浴室镜柜里。
#cosmetics
vanity|foundation|粉底液|Could you help me find a foundation that matches my skin tone?|能帮我选一款适合我肤色的粉底吗？
vanity|concealer|遮瑕膏|This concealer is a shade too light.|这款遮瑕膏浅了一个色号。
vanity|face powder|散粉|The lid came off my face powder in my bag.|散粉盒的盖子在包里掉了。
vanity|blush|腮红|Could you go a little lighter on the blush?|腮红能再淡一点吗？
vanity|eyeshadow palette|眼影盘|Can I see that eyeshadow palette up close?|我能凑近看看那盘眼影吗？
vanity|eyebrow pencil|眉笔|I need to sharpen my eyebrow pencil.|我的眉笔该削了。
vanity|eyeliner|眼线笔|My eyeliner always smudges by lunchtime.|我的眼线到中午就会晕开。
vanity|mascara|睫毛膏|Does this mascara come in brown?|这款睫毛膏有棕色的吗？
vanity|lip gloss|唇彩|This lip gloss feels sticky.|这款唇彩涂起来黏黏的。
vanity|lip liner|唇线笔|Which lip liner goes with this lipstick?|哪支唇线笔跟这支口红搭？
vanity|eyelash curler|睫毛夹|Do you have replacement pads for this eyelash curler?|有这款睫毛夹的替换胶垫吗？
vanity|makeup sponge|美妆蛋|My makeup sponge is still damp.|我的美妆蛋还没干。
vanity|powder puff|粉扑|Does the compact come with a powder puff?|这个粉盒里有粉扑吗？
vanity|false eyelashes|假睫毛|I'd like a more natural set of false eyelashes.|我想要一副更自然的假睫毛。
vanity|makeup bag|化妆包|I left my makeup bag in the hotel bathroom.|我的化妆包落在酒店卫生间了。
vanity|nail polish|指甲油|My nail polish is starting to chip.|我的指甲油开始掉了。
vanity|nail polish remover|洗甲水|We're almost out of nail polish remover.|洗甲水快用完了。
vanity|cuticle scissors|死皮剪|Where did you put the cuticle scissors?|你把死皮剪放哪儿了？
vanity|hair clippers|理发推剪|These hair clippers come with four guards.|这把理发推剪配四个限位梳。|整把电推剪通常用复数 hair clippers，也可以说 a pair of hair clippers。
vanity|hair dye|染发剂|What shade of hair dye did you use?|你用的是哪个色号的染发剂？
vanity|shampoo brush|洗头刷|Is the shampoo brush made of silicone?|这把洗头刷是硅胶的吗？
vanity|compact mirror|折叠化妆镜|Can I borrow your compact mirror for a second?|能借你的小镜子照一下吗？
vanity|sheet mask|面膜贴|This sheet mask keeps slipping off my face.|这张面膜老是从我脸上往下滑。
vanity|eyebrow razor|修眉刀|Does the eyebrow razor have a cap?|这把修眉刀带保护盖吗？
vanity|magnifying mirror|放大镜面化妆镜|Could you tilt the magnifying mirror toward me?|能把放大化妆镜朝我这边倾一点吗？
#laundryday
laundry|fabric softener|衣物柔顺剂|Does this machine have a separate slot for fabric softener?|这台洗衣机有单独放柔顺剂的槽吗？|fabric softener 是柔顺剂，洗衣液则可以说 liquid laundry detergent。
home|bleach|漂白剂|I got bleach on my black jeans.|我把漂白剂溅到黑牛仔裤上了。
laundry|stain remover|去渍剂|Did the stain remover get the coffee out?|去渍剂把咖啡渍洗掉了吗？
laundry|dryer sheet|烘干纸|I found a dryer sheet stuck to my sock.|我发现袜子上粘着一张烘干纸。|dryer sheet 是放进烘干机的薄片，不是擦拭机身的清洁湿巾。
laundry|laundry powder|洗衣粉|Do you prefer laundry powder or liquid detergent?|你更喜欢用洗衣粉还是洗衣液？|在美国也常说 powdered laundry detergent。
home|lint filter|绒毛滤网|Where's the lint filter on this dryer?|这台烘干机的绒毛滤网在哪儿？
laundry|washboard|搓衣板|I scrubbed the cuffs on a washboard.|我用搓衣板搓了搓袖口。
laundry|laundry cart|洗衣推车|Is anyone using this laundry cart?|这辆洗衣推车有人用吗？
laundry|clothesline pole|晾衣竿|The clothesline pole is leaning to one side.|晾衣竿歪到一边了。
laundry|garment rack|落地挂衣杆|Can we roll the garment rack over by the window?|咱们能把挂衣架推到窗边吗？
laundry|coin slot|投币口|My quarter got stuck in the coin slot.|我的二十五美分硬币卡在投币口了。
laundry|change machine|换零机|Does the change machine take ten-dollar bills?|换零钱的机器收十美元纸币吗？|自助洗衣店常用 change machine 把纸币换成硬币。这里的 change 指零钱。
laundry|detergent dispenser|洗衣液投放盒|How do I pull out the detergent dispenser?|洗衣液投放盒怎么抽出来？
laundry|washing machine drum|洗衣机内筒|A sock got left in the washing machine drum.|洗衣机内筒里落了一只袜子。
laundry|laundry net|洗衣网兜|I put my delicates in a laundry net.|我把怕洗坏的衣物放进洗衣网袋里。|美式口语也常说 mesh laundry bag。
laundry|color catcher|防串色片|Look how pink the color catcher turned!|快看，防串色片染得这么粉！
laundry|clothesline reel|伸缩晾衣绳盒|The clothesline reel won't wind back in.|伸缩晾衣绳收不回去了。
laundry|lint brush|除毛刷|Can I use your lint brush on my jacket?|能借你的除毛刷刷一下我的夹克吗？
laundry|pressing cloth|熨衣垫布|Do you use a pressing cloth when you iron wool?|你熨羊毛衣物时会垫块布吗？
laundry|ironing board cover|熨衣板套|This ironing board cover keeps slipping off.|这块熨衣板套老是滑下来。
laundry|spray starch|熨衣喷浆|I use spray starch on my shirt collars.|我熨衬衫领子时会喷点熨衣浆。
laundry|mothballs|樟脑丸|This sweater smells like mothballs.|这件毛衣有股樟脑丸味。
laundry|cedar block|防蛀香杉木块|I found a cedar block in the sweater drawer.|我在放毛衣的抽屉里找到一块防蛀香杉木。
laundry|laundry tag|洗涤标签|What does this symbol on the laundry tag mean?|洗涤标签上这个符号是什么意思？|衣服上的洗护标签也常叫 care label。
laundry|dry cleaning ticket|干洗取件单|I've lost my dry cleaning ticket. Can you look me up by phone number?|我的干洗取件单丢了，能用手机号查一下吗？
#scrub
laundry|dishwasher tablet|洗碗块|Are there any dishwasher tablets left under the sink?|水槽下面还有洗碗块吗？
laundry|dishwasher rack|洗碗机碗架|The top dishwasher rack won't slide out.|洗碗机上层碗架拉不出来了。
laundry|rinse aid|漂洗剂|The dishwasher says we're low on rinse aid.|洗碗机提示漂洗剂快用完了。|包装上常写 rinse aid，指洗碗机用的漂洗剂。
laundry|hand broom|小扫把|I'll get the hand broom for those crumbs.|我去拿小扫把扫掉那些碎屑。
laundry|mop bucket|带绞干器拖把桶|Where should I empty the mop bucket?|拖把桶里的水该倒在哪儿？
laundry|mop head|拖把头|Can you get a replacement mop head for this model?|能买到这种拖把的替换头吗？
laundry|floor brush|地刷|I need a stiff floor brush for the tiles.|我得找把硬毛地刷刷瓷砖。
laundry|floor cloth|擦地布|Can you wring out the floor cloth?|能把擦地布拧干吗？
laundry|chamois|麂皮擦布|I use a chamois to dry the car.|我用麂皮布擦干车身。
laundry|steel wool|钢丝棉|Do you sell steel wool in small packs?|有小包装的钢丝棉吗？
laundry|drain snake|管道疏通条|The drain snake pulled out a big clump of hair.|疏通条从下水道里勾出了一大团头发。
laundry|plunger holder|马桶吸底座|The plunger holder goes behind the toilet.|马桶吸的底座放在马桶后面。
laundry|trash picker|垃圾夹|Can I borrow a trash picker for the cleanup?|打扫卫生时我能借个垃圾夹吗？
laundry|dust mask|防尘口罩|Where did you put the box of dust masks?|你把那盒防尘口罩放哪儿了？
laundry|cleaning wipes|清洁湿巾|We're down to our last few cleaning wipes.|清洁湿巾只剩最后几张了。|表示快用完了，可以用 be down to the last few。
laundry|air freshener|空气清新剂|Could you unplug the air freshener? The smell's a bit strong.|能拔掉空气清新剂的插头吗？味道有点重。
laundry|odor absorber|除味盒|I put an odor absorber in the shoe cabinet.|我在鞋柜里放了个除味盒。
laundry|carpet cleaner|地毯清洗机|Can I rent a carpet cleaner for the weekend?|我能租一台地毯清洗机周末用吗？
laundry|vacuum bag|吸尘器集尘袋|Which vacuum bags fit this model?|这款吸尘器用哪种集尘袋？
laundry|vacuum hose|吸尘器软管|Something's stuck in the vacuum hose.|吸尘器的软管被东西堵住了。
laundry|crevice tool|缝隙吸嘴|I use the crevice tool between the couch cushions.|我用缝隙吸嘴清理沙发坐垫之间的缝。
laundry|steam mop|蒸汽拖把|The steam mop isn't producing any steam.|蒸汽拖把不出蒸汽了。
laundry|carpet sweeper|地毯清扫器|This carpet sweeper doesn't need to be plugged in.|这台地毯清扫器不用插电。
laundry|flat mop|平板拖把|The flat mop fits under the couch.|平板拖把能伸进沙发底下。
laundry|dust mop|除尘拖把|I ran a dust mop over the floor before everyone arrived.|大家来之前，我用除尘拖把拖了一遍地。
#carehome
repair|toilet auger|马桶疏通器|Can I rent a toilet auger here?|这里能租到马桶疏通器吗？
dining|compost bin|厨余堆肥桶|The coffee grounds go in the compost bin.|咖啡渣放进厨余堆肥桶。
repair|garbage disposal|水槽垃圾处理器|The garbage disposal just hums when I switch it on.|水槽垃圾处理器一开就嗡嗡响，却不转。|美式英语里，家里谈到水槽时常把 garbage disposal 简称为 disposal。
repair|garbage chute|垃圾滑槽|Is there a garbage chute on every floor?|每层楼都有垃圾投放口吗？
repair|over-door hook|门背挂钩|The door won't close with this over-door hook on it.|装上这个门背挂钩后门就关不上了。
shoes|leather conditioner|皮革护理油|Do you have leather conditioner for these boots?|有适合这双靴子的皮革护理油吗？
shoes|shoe stretcher|扩鞋器|Can a shoe stretcher make these a little wider?|扩鞋器能把这双鞋撑宽一点吗？
shoes|heel pad|后跟垫|The heel pad keeps sliding forward.|后跟垫一直往前滑。
shoes|shoe cover|鞋套|Would you mind putting on shoe covers?|麻烦您套一下鞋套，好吗？
shoes|boot shaper|靴撑|I use boot shapers to keep my tall boots upright.|我用靴撑让长筒靴立着。
shoes|shoe deodorizer|鞋用除臭剂|Where can I find shoe deodorizer?|鞋用除臭剂在哪儿？
shoes|waterproofing spray|防水喷雾|Does this waterproofing spray work on canvas shoes?|这种防水喷雾能用在帆布鞋上吗？
shoes|suede brush|麂皮刷|Do you have a suede brush for these shoes?|有能刷这双鞋的麂皮刷吗？
repair|clothes rail|挂衣杆|The clothes rail in my closet is sagging.|我衣柜里的挂衣杆往下弯了。
wardrobe|shoe organizer|鞋子收纳架|How many pairs fit in this shoe organizer?|这个鞋子收纳袋能装几双鞋？
repair|water heater|热水器|There's a puddle under the water heater.|热水器下面积了一摊水。
repair|dehumidifier|除湿机|The tank on the dehumidifier is full.|除湿机的水箱满了。
repair|exhaust fan|排气扇|The bathroom exhaust fan is making a rattling noise.|浴室的排风扇一直咔嗒响。
repair|air filter|空气滤网|What size air filter does our furnace take?|家里的暖气炉用多大的空气滤网？
repair|water valve|水阀|Where's the water valve for the washing machine?|洗衣机的水阀在哪儿？
repair|pipe elbow|弯头管|The plumber replaced the pipe elbow under the sink.|水管工换了水槽下面的弯头。
repair|drainpipe|排水管|There's a leak in the drainpipe.|排水管有个地方在漏水。
repair|P-trap|水槽下存水弯|I think my ring is stuck in the P-trap.|我的戒指可能卡在水槽下的存水弯里了。|P-trap 指排水管下面那段能存水的弯管。
repair|faucet aerator|龙头起泡器|Does this faucet aerator screw on from the outside?|这个龙头起泡器是从外面拧上去的吗？
shower|shower drain|淋浴地漏|The shower drain is clogged again.|淋浴间的地漏又堵了。|报修时也可以说 The water isn’t draining.（水排不下去。）
#hotcook
utensils|pressure cooker|压力锅|Is the pressure cooker big enough for a whole chicken?|这个压力锅能放得下一整只鸡吗？
utensils|bread maker|面包机|I set the bread maker to have a loaf ready by seven.|我把面包机设好了，七点就有面包吃。
utensils|hand mixer|手持打蛋机|Where are the beaters for the hand mixer?|手持打蛋机的搅拌头放哪儿了？|hand mixer 有打蛋头，immersion blender 的刀头可以直接伸进锅里。
utensils|immersion blender|手持搅拌棒|I blend the soup right in the pot with an immersion blender.|我用手持搅拌棒直接在锅里把汤打成浓汤。|也常叫 stick blender。
utensils|waffle maker|华夫饼机|Can you take the plates out of the waffle maker to wash them?|华夫饼机的烤盘能拆下来洗吗？
utensils|sandwich press|三明治机|The cheese leaked out onto the sandwich press.|奶酪流到三明治机的烤盘上了。
utensils|toaster oven|小烤箱|I'll warm up the pizza in the toaster oven.|我用小烤箱把披萨热一下。|toaster oven 是小烤箱，toaster 通常指弹出式烤面包机。
stove|induction cooktop|电磁炉|Will this pan work on an induction cooktop?|这口锅能在电磁炉上用吗？
stove|gas stove|燃气灶|Does the apartment have a gas stove?|这套公寓用的是燃气灶吗？
kitchen|burner|炉头|The front left burner won't light.|左前方的炉头打不着火。
utensils|griddle|平底烤板|I can fit four pancakes on this griddle.|这块平底烤板一次能煎四张松饼。
utensils|electric griddle|电煎盘|Can we put the electric griddle near an outlet?|咱们能把电煎盘放在插座附近吗？
utensils|hot plate|电热炉|Are hot plates allowed in the dorm?|宿舍允许用电热炉吗？
utensils|food dehydrator|食物烘干机|I made these apple chips in a food dehydrator.|这些苹果干是我用食物烘干机做的。
utensils|ice cream maker|冰淇淋机|Do we have to freeze the bowl of this ice cream maker first?|这台冰淇淋机的内胆要先冷冻吗？
utensils|dough hook|揉面钩|Can you swap the whisk for the dough hook?|能把打蛋头换成揉面钩吗？
utensils|egg cooker|煮蛋器|How many eggs fit in the egg cooker?|这个煮蛋器一次能放几个蛋？
utensils|electric steamer|电蒸锅|The electric steamer has three tiers.|这个电蒸锅有三层。
utensils|sauté pan|直边煎锅|I need a sauté pan with straight sides and a lid.|我想要一口带盖的直边煎锅。
utensils|wire skimmer|笊篱|Use the wire skimmer to lift the dumplings out.|用笊篱把饺子捞出来。|这种长柄网勺在美国厨具店也叫 spider。
utensils|rice paddle|饭勺|I left the rice paddle next to the rice cooker.|我把饭勺放在电饭锅旁边了。
utensils|soup ladle|汤勺|Could you pass me the soup ladle?|能把盛汤的大勺递给我吗？|ladle 的勺头深，适合舀汤。分菜的大勺通常叫 serving spoon。
utensils|serving spoon|分菜勺|We need another serving spoon for the potatoes.|土豆还需要配一把公用分菜勺。
utensils|wooden spatula|木锅铲|I use a wooden spatula to stir the vegetables.|我用木锅铲翻炒蔬菜。
utensils|kitchen thermometer|厨房温度计|Can you check the oil temperature with the kitchen thermometer?|能用厨房温度计测一下油温吗？
#knifeprep
prep|salad spinner|蔬菜甩干篮|Give the lettuce a spin in the salad spinner.|用蔬菜甩干篮把生菜上的水甩掉。
prep|paring knife|小削皮刀|I use a paring knife to peel apples.|我用小削皮刀削苹果。
prep|bread knife|面包刀|The bread knife is the one with the serrated edge.|带锯齿的那把是面包刀。
prep|knife block|刀座|Is there an empty slot in the knife block?|刀座上还有空位吗？
prep|knife sharpener|磨刀器|Does this knife sharpener work on serrated knives?|这种磨刀器能磨锯齿刀吗？
prep|pizza cutter|披萨滚刀|I can't find the pizza cutter. Let's use a knife.|我找不到披萨滚刀了，咱们用刀切吧。
prep|melon baller|挖球器|I use a melon baller to scoop out little balls of watermelon.|我用挖球勺挖小西瓜球。
prep|apple corer|去苹果核器|The apple core got stuck in the apple corer.|苹果核卡在去核器里了。
prep|egg slicer|切蛋器|I use the egg slicer to get even slices.|我用切蛋器把鸡蛋切得一样厚。
prep|mortar and pestle|研钵与杵|Could you crush the spices with a mortar and pestle?|能用研钵和杵把香料捣碎吗？
prep|funnel|漏斗|We'll need a funnel to get the oil into this bottle.|往这个瓶里灌油得用漏斗。
prep|oil dispenser|油壶|The spout on the oil dispenser drips.|油壶的壶嘴会滴油。
prep|spice rack|调料架|The cumin is on the top shelf of the spice rack.|孜然在调料架最上层。
prep|bread box|面包箱|I put the rest of the loaf in the bread box.|我把剩下的面包放进面包箱了。
utensils|pot holder|隔热垫|Hand me a pot holder, please. The handle's hot.|请递给我一块防烫布垫，锅柄烫。|pot holder 用来隔热拿锅。放在桌面上垫热锅的垫子常叫 trivet。
prep|mandoline|切片器|Can you adjust the thickness on this mandoline?|这个切片器能调厚薄吗？|厨房里的 mandoline 是切片器。拼作 mandolin 时通常指曼陀林琴。
prep|nutcracker|坚果夹|Do we have a nutcracker for these walnuts?|咱们有能夹开这些核桃的坚果夹吗？
prep|cherry pitter|樱桃去核器|This cherry pitter does six cherries at a time.|这个去核器一次能给六颗樱桃去核。
prep|cheese slicer|奶酪切片器|Could you cut me a thin slice with the cheese slicer?|能用奶酪切片器给我切薄薄一片吗？
prep|meat grinder|绞肉机|Does the meat grinder come apart for cleaning?|这台绞肉机能拆开洗吗？
prep|meat thermometer|肉类温度计|Where did you put the meat thermometer after the barbecue?|上次烧烤后你把肉类温度计放哪儿了？
prep|basting brush|刷油刷|I brushed on the sauce with a basting brush.|我用刷油刷把酱汁刷了上去。
prep|skewer|烤签|How many mushrooms should I put on each skewer?|每根烤签上串几个蘑菇？
prep|dumpling mold|饺子模具|These wrappers are too small for the dumpling mold.|这些饺子皮配这个模具太小了。
prep|sushi mat|寿司帘|Can I borrow your sushi mat to make a few rolls?|我能借你的寿司帘做几个卷吗？
#bakeware
utensils|cake pan|蛋糕模具|What size cake pan does the recipe call for?|食谱上说要用多大的蛋糕模？
utensils|pie dish|派盘|I baked the apple pie in a glass pie dish.|我用玻璃派盘烤了苹果派。
utensils|springform pan|活底蛋糕模|The latch on my springform pan won't close.|我的活扣蛋糕模扣不上了。|springform pan 的侧面有活扣，可以拆掉外圈。
utensils|piping bag|裱花袋|I filled the piping bag with frosting.|我把糖霜装进了裱花袋。|piping bag 是裱花袋，接在袋口的花嘴叫 piping tip。
utensils|muffin liner|纸杯蛋糕托|We're out of muffin liners.|做麦芬用的纸托用完了。
utensils|cookie cutter|饼干模具|Do you have a star-shaped cookie cutter?|你有星形饼干模具吗？
utensils|trivet|锅垫|Put a trivet under the hot pan.|在热锅下面放个隔热锅垫。
stove|oven rack|烤箱架|Can you move the oven rack up one level?|能把烤箱架往上挪一层吗？
utensils|ramekin|烤盅|I made a little soufflé in each ramekin.|我在每个小烤盅里做了一个舒芙蕾。
utensils|bundt pan|环形蛋糕模|How do I get the cake out of the Bundt pan in one piece?|怎么把蛋糕从环形模具里完整地取出来？
utensils|tart pan|挞模|Does this tart pan have a removable bottom?|这个挞模的底能拆下来吗？
utensils|piping tip|裱花嘴|Which piping tip did you use for those flowers?|那些花是用哪个裱花嘴挤的？
utensils|pastry blender|酥皮切拌器|I cut the butter into the flour with a pastry blender.|我用酥皮切拌器把黄油切碎混进面粉里。
dining|chopstick rest|筷架|Rest your chopsticks on the chopstick rest.|筷子搁在筷架上吧。
utensils|chopstick holder|筷筒|There are clean chopsticks in the chopstick holder.|筷筒里有干净的筷子。
kitchen|placemat|餐垫|Could you put a placemat at each seat?|每个座位前能铺一张餐垫吗？
dining|tablecloth|桌布|This tablecloth is too short for the dining table.|这块桌布铺在餐桌上有点短。
kitchen|steak knife|牛排刀|Could I have a steak knife, please?|能给我一把牛排刀吗？
utensils|butter knife|黄油刀|There's a butter knife next to the bread.|面包旁边有把黄油刀。
utensils|dessert fork|甜点叉|Can we get two dessert forks for the cake?|能给我们两把甜点叉分着吃蛋糕吗？
utensils|serving dish|公用菜盘|Let's put the vegetables in a large serving dish.|咱们把蔬菜装进一个大菜盘里吧。
utensils|bread basket|面包篮|Can we get a refill on the bread basket?|能给面包篮再添点面包吗？
utensils|sauce dish|蘸碟|Could I get a little sauce dish for the soy sauce?|能给我个小蘸碟装酱油吗？
utensils|gravy boat|酱汁壶|Pass the gravy boat this way, please.|麻烦把肉汁壶往这边传一下。
utensils|napkin ring|餐巾环|Slide the rolled napkin through the napkin ring.|把卷好的餐巾穿过餐巾环。
#brewcup
coffee|tea infuser|泡茶球|Can I put loose tea in this tea infuser?|这个泡茶球能装散茶吗？
coffee|ice bucket|冰桶|Could you bring up an ice bucket to our room?|能给我们房间送个冰桶吗？
coffee|French press|法压壶|I make my coffee in a French press.|我用法压壶泡咖啡。
coffee|moka pot|摩卡壶|Is this a three-cup or a six-cup moka pot?|这是三杯份还是六杯份的摩卡壶？
coffee|milk frother|奶泡器|Where's the little milk frother I use for lattes?|我做拿铁用的小奶泡器在哪儿？
coffee|coffee grinder|咖啡磨豆机|Can you set the coffee grinder to a coarser grind?|能把咖啡磨豆机调粗一点吗？|a coarser grind 是磨粗一点，磨细一点用 a finer grind。
coffee|vacuum flask|保温瓶|I packed some hot tea in a vacuum flask.|我用保温瓶装了点热茶带着。|在美国日常也会说 a thermos。
coffee|thermos lid|保温壶盖|My thermos lid doubles as a cup.|我的保温壶盖还能当杯子用。
coffee|drink dispenser|饮料桶|Let's fill the drink dispenser with lemonade.|咱们给饮料桶装满柠檬水吧。
coffee|water dispenser|饮水机|The water dispenser needs a new bottle.|饮水机该换桶水了。
stove|ice maker|制冰机|The ice maker stopped making ice last night.|制冰机昨晚就不出冰了。
coffee|water filter|滤芯|When did we last change the water filter?|我们上次换滤芯是什么时候？
coffee|soda fountain|汽水机|Can I get a free refill at the soda fountain?|我能在汽水机那儿免费续杯吗？
coffee|pour-over dripper|手冲滤杯|Does this pour-over dripper take cone-shaped filters?|这款手冲滤杯用锥形滤纸吗？
coffee|tamper|咖啡压粉锤|Is this tamper the right size for my espresso machine?|这个压粉锤的尺寸适合我的咖啡机吗？
coffee|portafilter|咖啡机手柄|The portafilter won't lock into place.|咖啡机的手柄拧不到位。
coffee|tea cozy|茶壶保温套|Put the tea cozy over the pot to keep it warm.|给茶壶罩上保温套保温吧。
coffee|tea tin|茶叶罐|I keep the loose tea in a tea tin.|我把散装茶叶放在茶叶罐里。
coffee|champagne flute|香槟杯|Could we get two more champagne flutes?|能再给我们两个香槟杯吗？
coffee|beer mug|啤酒杯|This beer mug is heavier than it looks.|这个啤酒杯比看上去沉。
coffee|shot glass|小酒杯|Can I borrow a shot glass to measure the syrup?|我能借个小酒杯量糖浆吗？
coffee|cocktail shaker|摇酒壶|The lid is stuck on the cocktail shaker.|摇酒壶的盖子卡住了。
coffee|bottle stopper|酒瓶塞|Have you seen the bottle stopper for the wine?|你看到那个葡萄酒瓶塞了吗？
coffee|espresso cup|浓缩咖啡杯|These espresso cups come with matching saucers.|这些浓缩咖啡杯配有同款杯碟。
coffee|milk pitcher|奶缸|Could you rinse out the milk pitcher?|能把奶缸冲一下吗？
#wraps
produce|egg carton|鸡蛋盒|One of the eggs cracked in the egg carton.|鸡蛋盒里有个鸡蛋裂了。
produce|milk carton|牛奶纸盒|There's a little milk left in the milk carton.|牛奶盒里还剩一点奶。
produce|cereal box|麦片盒|Please close the cereal box when you're done.|倒完麦片记得把盒子盖好。
produce|bread bag|面包袋|There's a hole in the bread bag.|装面包的袋子破了个洞。
produce|bread clip|面包袋封口夹|Did you throw away the bread clip?|你把面包袋的封口夹扔了吗？
produce|twist tie|扎口铁丝|I closed the bag with a twist tie.|我用扎口铁丝把袋口扎上了。
coffee|takeout cup|外带饮料杯|Can I get that in a takeout cup?|能给我装在外带杯里吗？|点饮料时也常说 Can I get that to go?
coffee|dome lid|圆顶杯盖|Could I get a dome lid so it won't squash the whipped cream?|能给我个圆顶杯盖吗？这样就不会把奶油压扁了。
coffee|straw wrapper|吸管纸套|You left your straw wrapper on the table.|你的吸管包装纸落在桌上了。
coffee|sauce packet|调料包|Could you throw in a couple of extra sauce packets?|能再给我放两包酱吗？|点餐时 throw in 可以表示顺手多给一点。
produce|mason jar|密封玻璃罐|I make overnight oats in a mason jar.|我用密封玻璃罐做隔夜燕麦。
produce|canister|储物罐|We keep the flour in the big canister.|面粉放在那个大储物罐里。
produce|flip-top bottle|搭扣瓶|I like flip-top bottles for homemade lemonade.|我喜欢用搭扣瓶装自制柠檬水。
produce|can lid|罐头盖|The can lid has a sharp edge.|罐头盖的边缘很锋利。
produce|tamper seal|防拆封条|The tamper seal was already broken when I bought it.|我买的时候防拆封条就已经破了。
produce|foil seal|铝箔封口|Peel back the foil seal on the yogurt.|把酸奶的铝箔封口揭开。
produce|price sticker|价格贴|Could you take the price sticker off? It's a gift.|能把价格贴撕掉吗？这是送人的。
produce|produce sticker|水果标签|There's still a produce sticker on this apple.|这个苹果上的标签还没撕。
produce|nutrition label|营养成分标签|According to the nutrition label, how many servings are in this bag?|营养成分标签上写着这一袋有几份？|serving 是一份，一包食品可以含好几份。
produce|desiccant packet|干燥剂包|I found a desiccant packet in the box.|我在盒子里发现了一包干燥剂。
coffee|paper cup|纸杯|Are there any paper cups by the water cooler?|饮水机旁边还有纸杯吗？
coffee|plastic cup|塑料杯|Could we get a plastic cup for the little one?|能给小朋友拿个塑料杯吗？|买一摞杯子可以说 a stack of cups。
coffee|cup lid|杯盖|This cup lid doesn't fit. Is there a smaller one?|这个杯盖扣不上，有小一号的吗？
coffee|stirrer|搅拌棒|Do you have a stirrer for my coffee?|有搅咖啡用的搅拌棒吗？
coffee|paper straw|纸吸管|My paper straw went soggy.|我的纸吸管泡软了。
#refills
pharmacy|diaper|尿布|Do you have a spare diaper in your bag?|你包里有备用的纸尿裤吗？|英国常说 nappy。
pharmacy|training pants|拉拉裤|Do these training pants pull up like underwear?|这种拉拉裤能像内裤一样直接提上去吗？
pharmacy|baby wipes|婴儿湿巾|I'll grab a fresh pack of baby wipes.|我去拿一包新的婴儿湿巾。
pharmacy|baby powder|爽身粉|Where's the baby powder in this store?|这家店的婴儿爽身粉放在哪儿？
pharmacy|baby lotion|婴儿润肤露|Do you have unscented baby lotion?|有无香型的婴儿润肤露吗？
pharmacy|alcohol pad|酒精棉片|Are the alcohol pads individually wrapped?|酒精棉片是独立包装的吗？
pharmacy|cough drops|润喉糖|Can you pick up some cough drops on your way home?|回家路上能顺手买点润喉糖吗？
pharmacy|ointment|软膏|Do you sell this ointment in a smaller tube?|这种药膏有小管装的吗？
pharmacy|medicated patch|药贴|How many medicated patches come in a box?|这种药贴一盒有几片？
pharmacy|contact solution|隐形眼镜护理液|I forgot to pack my contact solution.|我忘带隐形眼镜护理液了。
tools|electrical tape|绝缘胶带|Have you seen the roll of electrical tape?|你看到那卷绝缘胶带了吗？
tools|double-sided tape|双面胶|Is this double-sided tape easy to remove?|这种双面胶好撕下来吗？
tools|plumber's tape|生料带|Which aisle is the plumber's tape in?|缠水管螺纹的生料带在第几排？
tools|superglue|瞬间胶|The cap on the superglue is stuck.|瞬间胶的盖子粘住了。
tools|button cell|纽扣电池|What size button cell does this watch take?|这块表用多大号的纽扣电池？
produce|bottle cap|瓶盖|I dropped the bottle cap under the fridge.|瓶盖掉到冰箱底下了。
produce|cork|软木塞|The cork broke in half.|软木塞断成了两截。
produce|glass bottle|玻璃瓶|Can I return these glass bottles for a deposit refund?|我能退这些玻璃瓶拿回押金吗？
produce|carton|纸盒|Fold the empty carton flat, please.|请把空纸盒压扁。
produce|tin can|罐头盒|We use an old tin can to hold pencils.|我们拿旧罐头盒当笔筒。
produce|six-pack|六联装饮料|Let's get a six-pack of sparkling water.|咱们买一组六罐装的气泡水吧。|a six-pack 常用来指六罐或六瓶装的饮料。
produce|squeeze bottle|挤压瓶|I put the sauce in a squeeze bottle.|我把酱汁装进了挤压瓶。
produce|carton of juice|盒装果汁|I packed a small carton of juice with your lunch.|我在你的午餐里放了一小盒果汁。
produce|sugar packet|糖包|Can I have two sugar packets, please?|能给我两包糖吗？
tools|packing peanuts|泡沫填充粒|The box was full of packing peanuts.|箱子里塞满了泡沫填充粒。|这里的 peanuts 指形状像花生的包装填充物。
#condiments
spice|soy sauce|酱油|Could I get some low-sodium soy sauce?|能给我点低钠酱油吗？
spice|oyster sauce|蚝油|Do you use oyster sauce in the stir-fried greens?|这道炒青菜里放蚝油吗？
spice|fish sauce|鱼露|Could you leave out the fish sauce?|可以不放鱼露吗？
spice|rice vinegar|米醋|Is this rice vinegar seasoned or plain?|这瓶米醋是调过味的还是原味的？
spice|sesame oil|香油|I finish the noodles with a few drops of sesame oil.|面条出锅后我会滴几滴香油。
spice|chili oil|辣椒油|Could I have the chili oil on the side?|辣椒油能单独放吗？
spice|chili crisp|油辣椒|I like the crunchy bits in chili crisp.|我喜欢油辣椒里那些脆脆的小颗粒。|chili oil 侧重辣油，chili crisp 强调里面有香脆的配料。
spice|hoisin sauce|海鲜酱|Can we get more hoisin sauce for the duck?|能再给点蘸烤鸭的海鲜酱吗？
spice|bean paste|豆酱|Is this bean paste sweet or salty?|这种豆酱是甜口还是咸口？
spice|mayonnaise|蛋黄酱|No mayonnaise on my sandwich, please.|我的三明治请别放蛋黄酱。|点餐时常把 mayonnaise 简称为 mayo。
spice|hot sauce|辣椒酱|Do you have a milder hot sauce?|有没有辣味淡一点的辣椒酱？
spice|barbecue sauce|烧烤酱|Could you brush on some extra barbecue sauce?|能再多刷点烧烤酱吗？
spice|tomato paste|浓缩番茄膏|I only need a tablespoon of tomato paste.|我只需要一汤匙浓缩番茄膏。|tomato paste 很浓稠，蘸薯条的番茄酱一般叫 ketchup。
spice|salad dressing|沙拉酱|What kinds of salad dressing do you have?|你们的沙拉酱有哪些口味？
spice|pickles|腌黄瓜|Could you add extra pickles to my burger?|我的汉堡能多加点腌黄瓜吗？
spice|olives|橄榄|Are these olives pitted?|这些橄榄去核了吗？
spice|capers|刺山柑|Are the capers near the pickles?|刺山柑在腌黄瓜旁边吗？
spice|pesto|青酱|Does your pesto have pine nuts in it?|你们的青酱里有松子吗？
spice|hummus|鹰嘴豆泥|Let's get some hummus to go with the pita.|买点鹰嘴豆泥配皮塔饼吧。
spice|tahini|芝麻酱|The oil in my tahini has separated.|我的芝麻酱上面浮了一层油。
spice|sage|鼠尾草|Do you sell fresh sage by the bunch?|新鲜鼠尾草是按把卖的吗？
spice|tarragon|龙蒿|The chicken comes with a tarragon sauce.|鸡肉配的是龙蒿酱汁。
spice|oregano|牛至|Do you want any dried oregano on your pizza?|披萨上要撒点干牛至吗？
spice|shiso|紫苏|Can I get a few extra shiso leaves with the sashimi?|刺身可以多配几片紫苏叶吗？
spice|horseradish|辣根|Is that grated horseradish next to the roast beef?|烤牛肉旁边那是磨碎的辣根吗？
#bakepantry
kitchen|sugar|糖|Just a little sugar in my coffee, please.|咖啡里请只放一点糖。
kitchen|brown sugar|棕糖|We've run out of brown sugar for the cookies.|做饼干用的棕糖没了。
kitchen|powdered sugar|糖粉|Dust the top with powdered sugar.|在上面筛一层糖粉。|英国常写 icing sugar，美国也常见 confectioners’ sugar。
kitchen|sugar cubes|方糖|How many sugar cubes do you take in your tea?|你喝茶放几块方糖？
kitchen|yeast|酵母|Is this instant yeast or active dry yeast?|这是即发酵母还是活性干酵母？
kitchen|baking powder|泡打粉|How much baking powder goes into the batter?|面糊里要加多少泡打粉？
kitchen|baking soda|小苏打|The recipe calls for baking soda, not baking powder.|食谱上写的是小苏打，不是泡打粉。|baking soda 是小苏打，baking powder 是泡打粉。买的时候看清第二个词。
produce|cornstarch|玉米淀粉|Do we have any cornstarch to thicken the sauce?|家里有玉米淀粉勾芡吗？|英国包装上常写 cornflour。
kitchen|cocoa powder|可可粉|I'm looking for unsweetened cocoa powder.|我在找无糖可可粉。
kitchen|chocolate chips|巧克力豆|Can we add chocolate chips to half the batch?|这批面糊能分一半出来加巧克力豆吗？
kitchen|vanilla extract|香草精|Was that a teaspoon of vanilla extract or a tablespoon?|香草精是放一茶匙还是一汤匙来着？
kitchen|vanilla bean|香草荚|Do you sell vanilla beans individually?|香草荚可以单根买吗？
spice|white pepper|白胡椒|I like a pinch of white pepper in my soup.|我喜欢在汤里加一小撮白胡椒。
spice|curry powder|咖喱粉|Is this curry powder spicy?|这种咖喱粉辣吗？
spice|turmeric|姜黄粉|The turmeric stained my cutting board yellow.|姜黄把我的砧板染黄了。
spice|Sichuan peppercorns|花椒|Are those whole Sichuan peppercorns in the dish?|菜里那些是整粒花椒吗？|说花椒的麻可以用 numbing，例如 a numbing sensation。
spice|paprika|甜椒粉|Do you want sweet or smoked paprika?|你要甜椒粉还是烟熏红椒粉？
spice|coriander seeds|芫荽籽|I need whole coriander seeds for this recipe.|这道菜要用整粒的芫荽籽。
spice|bouillon cube|浓汤块|I used half a bouillon cube for the rice.|我煮饭用了半块浓汤块。
kitchen|corn syrup|玉米糖浆|Does this syrup contain corn syrup?|这瓶糖浆里含玉米糖浆吗？
kitchen|panko|日式面包糠|I coated the chicken in panko for extra crunch.|我给鸡肉裹了层日式面包糠，吃起来更脆。
kitchen|baking chocolate|烘焙巧克力|Where do you keep the baking chocolate?|烘焙巧克力放在哪儿？
kitchen|almond flour|杏仁粉|Is that almond flour in the crust?|饼底里用的是杏仁粉吗？
kitchen|gelatin sheets|吉利丁片|How many gelatin sheets are in a pack?|一包有几片吉利丁片？
kitchen|food coloring|食用色素|A drop of food coloring turned the icing pink.|加了一滴食用色素，糖霜就变粉了。
#grains
produce|brown rice|糙米|Can I get brown rice instead of white rice?|能把白米饭换成糙米饭吗？
produce|glutinous rice|糯米|Is glutinous rice the same as sticky rice?|糯米也叫 sticky rice 吗？|两种叫法都指糯米，菜单上常见 sticky rice。
produce|black rice|黑米|Do you have black rice in smaller bags?|黑米有小袋装的吗？
produce|millet|小米|We have millet porridge for breakfast.|我们早餐喝小米粥。
produce|barley|大麦|Does the beef soup have barley in it?|牛肉汤里有大麦吗？
produce|buckwheat|荞麦|Are these noodles made with buckwheat?|这种面是用荞麦做的吗？
produce|quinoa|藜麦|Can I swap the rice for quinoa?|我能把米饭换成藜麦吗？
produce|wheat|小麦|Does this bread contain wheat?|这个面包含小麦吗？
produce|cornmeal|玉米粉|Do you have finely ground cornmeal?|有磨得细一点的玉米粉吗？|cornmeal 是磨碎的玉米粒，勾芡用的玉米淀粉叫 cornstarch。
produce|sago|西米|I'd like a bowl of mango sago.|我要一碗芒果西米露。
produce|kidney beans|红腰豆|Can you pick up a can of kidney beans?|能顺手买一罐红腰豆吗？
produce|mung beans|绿豆|I'm soaking the mung beans for tomorrow.|我在泡绿豆，明天要用。
produce|adzuki beans|红豆|Is the filling made from adzuki beans?|这个馅儿是红豆做的吗？
produce|broad beans|蚕豆|Do you sell frozen broad beans?|有冷冻蚕豆吗？|美国也常叫 fava beans。
produce|soybeans|大豆|These soybeans are for making soy milk.|这些黄豆是拿来打豆浆的。
produce|black-eyed peas|黑眼豆|Where can I find dried black-eyed peas?|干黑眼豆在哪儿？
produce|pumpkin seeds|南瓜籽|Are these pumpkin seeds already shelled?|这些南瓜籽已经去壳了吗？
produce|pine nuts|松子|Could you leave the pine nuts off my salad?|我的沙拉可以不撒松子吗？
produce|pecan|碧根果|How much are the pecans per pound?|碧根果一磅多少钱？
produce|almond butter|杏仁酱|I spread almond butter on my toast.|我在吐司上抹了杏仁酱。
produce|hazelnut spread|榛子酱|Do you want hazelnut spread in your crepe?|你的可丽饼要抹榛子酱吗？
produce|apple butter|苹果浓酱|We got this apple butter at the farmers market.|这个苹果浓酱是在农夫市集买的。|apple butter 是把苹果慢慢熬浓制成的抹酱。
produce|orange marmalade|橙皮果酱|Does the orange marmalade have bits of peel in it?|这个橙子果酱里有橙皮丝吗？
produce|fruit preserves|果肉果酱|What kinds of fruit preserves come with the biscuits?|美式松饼配哪几种果肉果酱？
produce|lemon curd|柠檬凝乳酱|Can I have a little more lemon curd for my scone?|能再给我一点柠檬凝乳酱配司康吗？
#produceaisle
produce|Chinese yam|山药|Could you cut this Chinese yam in half for me?|能帮我把这根山药对半切吗？
produce|water chestnut|荸荠|Are these water chestnuts fresh or canned?|这些荸荠是新鲜的还是罐装的？
produce|garlic scapes|蒜薹|Do you still have garlic scapes this week?|这周还有蒜薹卖吗？
spice|chives|细香葱|Could you sprinkle some chives on my baked potato?|能在我的烤土豆上撒一点细香葱吗？
produce|Chinese chives|韭菜|I use Chinese chives and eggs for the dumpling filling.|我用韭菜和鸡蛋做饺子馅。|也常说 garlic chives。叶片扁平，普通 chives 的叶子细而中空。
produce|pea shoots|豌豆苗|How much are the pea shoots per pound?|豌豆苗一磅多少钱？
produce|snap peas|甜脆豌豆|I packed some snap peas for a snack.|我带了点甜脆豌豆当零食。|snap peas 的豆荚饱满，snow peas 的豆荚扁平。
produce|green bell pepper|青椒|I only need one green bell pepper.|我只要一个青椒。
produce|jalapeño|墨西哥辣椒|Could I get the jalapeños on the side?|墨西哥辣椒可以另放吗？
produce|artichoke|洋蓟|Are these artichokes sold by weight or by the piece?|这些洋蓟是称重卖还是按个卖？
produce|fennel|茴香头|Does the recipe call for fennel seeds or a fennel bulb?|食谱要的是茴香籽还是茴香头？
produce|kohlrabi|球茎甘蓝|How do you usually cook kohlrabi?|你平时怎么做球茎甘蓝？|中文也叫苤蓝。
produce|endive|苦苣|Do you have any Belgian endive for the salad?|有做沙拉用的比利时苦苣吗？
produce|rhubarb|食用大黄|Is rhubarb in season yet?|现在到吃大黄的季节了吗？
produce|beet greens|甜菜叶|Can you leave the beet greens on?|甜菜叶能帮我留着吗？
produce|lemongrass|香茅|Do you have fresh lemongrass or just the paste?|有新鲜香茅吗，还是只有香茅酱？
produce|king oyster mushroom|杏鲍菇|I cut the king oyster mushrooms into thick slices.|我把杏鲍菇切成厚片。
produce|portobello mushroom|大褐菇|Let's grill some portobello mushrooms for the sandwiches.|咱们烤几个大褐菇做三明治吧。
produce|pumpkin blossom|南瓜花|Do you ever sell pumpkin blossoms here?|你们这里有时候卖南瓜花吗？
produce|coconut milk|椰浆|I need a can of coconut milk for the curry.|我需要一罐椰浆做咖喱。|做咖喱常用 coconut milk，椰子里清甜的汁水叫 coconut water。
produce|coconut flakes|椰片|I like toasted coconut flakes on my oatmeal.|我喜欢在燕麦粥上撒烤椰片。
produce|shredded coconut|椰蓉|Is this shredded coconut sweetened?|这种椰蓉加糖了吗？
produce|evaporated milk|淡奶|I meant to buy evaporated milk, not condensed milk.|我要买的是淡奶，结果买成了炼乳。|罐头上写 sweetened condensed milk 指加糖炼乳。
produce|molasses|糖蜜|I need a tablespoon of molasses for the gingerbread.|做姜饼要一汤匙糖蜜。
produce|agave syrup|龙舌兰糖浆|Could you sweeten it with agave syrup instead?|能改用龙舌兰糖浆调甜吗？
#fruitstand
produce|apricot|杏|Are the apricots ripe enough to eat today?|这些杏今天就能吃了吗？
produce|nectarine|油桃|I'd like a couple of firm nectarines.|我想要两个硬一点的油桃。
produce|guava|番石榴|Is this guava pink inside?|这种番石榴是红心的吗？
produce|passion fruit|百香果|How do you know when a passion fruit is ripe?|怎么看百香果熟没熟？
produce|pomelo|柚子|Can we split this pomelo? It's huge.|咱们分一个柚子吧？这个好大。
produce|longan|龙眼|Are these longans sold by the bunch?|这些龙眼是按串卖吗？
produce|durian|榴莲|Can I buy just one piece of durian?|榴莲我能只买一块吗？
produce|mangosteen|山竹|How much is a box of mangosteens?|一盒山竹多少钱？
produce|star fruit|杨桃|Look at the shape of the star fruit when you slice it.|你看杨桃切开后是什么形状。
produce|jackfruit|菠萝蜜|Do you sell jackfruit that's already peeled?|有剥好的菠萝蜜吗？
produce|cranberries|蔓越莓|I need fresh cranberries for the sauce.|我需要新鲜蔓越莓做酱。
produce|gooseberries|醋栗|Are the gooseberries sweet or tart?|这些醋栗是甜的还是偏酸的？
produce|blackcurrants|黑加仑|Have you ever made jam with blackcurrants?|你用黑加仑做过果酱吗？
produce|mulberries|桑葚|These mulberries stain your fingers.|这些桑葚会把手指染上颜色。
produce|custard apple|番荔枝|Should I wait until this custard apple feels soft?|这个番荔枝要等摸起来软了再吃吗？
produce|loquat|枇杷|When do you usually get fresh loquats?|你们一般什么时候有新鲜枇杷到货？
produce|jujube|鲜枣|I'm looking for fresh jujubes, not the dried ones.|我在找鲜枣，不是干枣。
produce|rambutan|红毛丹|Can I try a rambutan before I buy a bag?|我买一袋之前能尝个红毛丹吗？
produce|dried mango|芒果干|Does the dried mango have any added sugar?|这个芒果干额外加糖了吗？
produce|prunes|西梅干|Do you have pitted prunes?|有去核西梅干吗？
flight|sparkling water|气泡水|Could I have sparkling water with a slice of lemon?|能给我一杯加柠檬片的气泡水吗？|问 Still or sparkling? 是问要不带气的水还是气泡水。
produce|mineral water|矿泉水|Is this mineral water still or sparkling?|这种矿泉水带气吗？
coffee|soy milk|豆奶|Could you make that latte with soy milk?|这杯拿铁可以用豆奶做吗？
coffee|oat milk|燕麦奶|Could I get that with oat milk?|可以换成燕麦奶吗？
produce|coconut water|椰子水|Is that plain coconut water or is it flavored?|这是原味椰子水还是调味的？
#meatcuts
meat|lamb chop|羊排|Could I get four lamb chops, please?|麻烦给我四块羊排。
meat|rack of lamb|法式羊排整架|Could you cut this rack of lamb into individual chops?|能帮我把这整架羊排切成单块吗？|连着多根肋骨的一整架叫 rack of lamb，切开的一块叫 a lamb chop。
meat|lamb shank|羊小腿|I'll take one lamb shank per person.|羊小腿给我按每人一只拿。
meat|veal|小牛肉|Is this cutlet made with veal or pork?|这块肉排是小牛肉还是猪肉做的？
meat|duck breast|鸭胸|Do you sell duck breast with the skin on?|有带皮鸭胸卖吗？
meat|whole duck|整鸭|Do I need to order a whole duck in advance?|整只鸭子需要提前订吗？
produce|turkey|火鸡|How much does that turkey weigh?|那只火鸡有多重？
meat|brisket|牛胸肉|Could you trim some of the fat off this brisket?|能帮我把牛胸肉上的肥油修掉一些吗？
meat|sirloin|西冷部位|Can I get two sirloin steaks about an inch thick?|请给我切两块一英寸左右厚的西冷牛排。
meat|ribeye|肋眼牛排|Do you have a boneless ribeye?|有无骨肋眼牛排吗？
meat|short ribs|牛小排|Can you cut the short ribs across the bone for Korean barbecue?|这些牛小排能横着骨头切成韩式烤肉用的薄片吗？
meat|oxtail|牛尾|Could you cut the oxtail into smaller pieces?|能把牛尾切成小段吗？
meat|beef tongue|牛舌|Is the beef tongue already sliced?|牛舌已经切好片了吗？
meat|tripe|牛肚|Do you have honeycomb tripe for hot pot?|有涮火锅用的金钱肚吗？|tripe 泛指食用的胃，蜂窝状的牛肚常叫 honeycomb tripe。
meat|beef shank|牛腱|I'm looking for bone-in beef shank for soup.|我在找带骨牛腱煲汤。
meat|pork shoulder|猪肩肉|I'd like three pounds of pork shoulder.|我要三磅猪肩肉。
meat|pork tenderloin|猪里脊|Is that pork tenderloin or pork loin?|那是猪小里脊还是大里脊？|tenderloin 是细长的小里脊，loin 通常更宽厚。
meat|pork hock|猪肘|Do you sell fresh pork hocks or only smoked ones?|有鲜猪肘吗，还是只有熏过的？
meat|pig’s feet|猪蹄|Can you split the pig's feet lengthwise?|猪蹄能从中间纵向劈开吗？|菜单上也可能写 pig’s trotters。
meat|ham|火腿|Could you slice the ham a little thinner?|火腿能再切薄一点吗？
meat|salami|萨拉米香肠|I'll take a quarter pound of salami.|我要四分之一磅萨拉米香肠。
meat|prosciutto|意式生火腿|Could you put paper between the slices of prosciutto?|能在每片意式生火腿之间垫张纸吗？
meat|liver|肝|Is that chicken liver or beef liver?|那是鸡肝还是牛肝？
meat|gizzard|鸡胗|Can I get a pound of chicken gizzards?|能给我一磅鸡胗吗？
meat|chicken feet|鸡爪|Do you have chicken feet on the dim sum menu?|你们的点心菜单上有凤爪吗？
#seafood
meat|crab|螃蟹|Could you crack the crab claws for us?|能帮我们把蟹钳敲开吗？
meat|lobster|龙虾|How much is the lobster per pound today?|今天龙虾一磅多少钱？
produce|mussel|贻贝|Do the mussels come with bread for the broth?|贻贝这道菜会配面包蘸汤吗？
meat|oyster|生蚝|Can we order half a dozen oysters?|我们能点半打生蚝吗？
meat|scallop|扇贝|Are these scallops fresh or frozen?|这些扇贝是新鲜的还是冷冻的？
meat|octopus|章鱼|Is the octopus grilled or fried?|章鱼是烤的还是炸的？
produce|tuna|金枪鱼|Could you cut me two tuna steaks?|能帮我切两块金枪鱼排吗？
produce|cod|鳕鱼|Does this cod fillet still have the skin on?|这块鳕鱼柳还带皮吗？
meat|eel|鳗鱼|I'd like the grilled eel over rice.|我要一份烤鳗鱼盖饭。
meat|sardines|沙丁鱼|Are the sardines packed in oil or water?|这罐沙丁鱼是油浸的还是水浸的？
meat|fish roe|鱼籽|Can you leave the fish roe off my sushi?|我的寿司可以不放鱼籽吗？
meat|anchovies|鳀鱼|Does the Caesar dressing contain anchovies?|凯撒沙拉酱里有鳀鱼吗？
meat|dried shrimp|虾米|Where do you keep the dried shrimp?|虾米摆在哪儿？
meat|fish balls|鱼丸|Can I add fish balls to my noodle soup?|我的汤面能加鱼丸吗？
meat|sea cucumber|海参|Is this sea cucumber already soaked?|这海参已经泡发了吗？
meat|abalone|鲍鱼|How many pieces of abalone come in one order?|一份有几只鲍鱼？
meat|crayfish|小龙虾|Do you sell crayfish by the pound?|小龙虾是按磅卖吗？|美国南部也常说 crawfish。
meat|tilapia|罗非鱼|Can I get the tilapia cleaned and scaled?|这条罗非鱼能帮我去内脏、刮鱼鳞吗？
meat|mackerel|鲭鱼|Is this mackerel already salted?|这条鲭鱼已经腌过了吗？
meat|trout|鳟鱼|Can you take the bones out of this trout?|能帮我把这条鳟鱼的骨头去掉吗？
meat|duck eggs|鸭蛋|Do you carry duck eggs?|你们卖鸭蛋吗？
meat|quail eggs|鹌鹑蛋|How many quail eggs are in this tray?|这一托有多少个鹌鹑蛋？
meat|salted egg|咸蛋|Can I get a salted egg with my congee?|我的粥能配个咸蛋吗？
meat|duck leg|鸭腿|Can I order just a duck leg instead of half a duck?|我能只点一只鸭腿，不点半只鸭吗？
meat|pepperoni|意式辣香肠|Could you put pepperoni on just half the pizza?|能只在半边披萨上放意式辣香肠吗？|美国菜单上的 pepperoni 指辣香肠片。
#dairycase
produce|mozzarella|马苏里拉奶酪|Could you add fresh mozzarella to the sandwich?|三明治里能加点新鲜马苏里拉奶酪吗？
produce|feta|菲达奶酪|Can I get the feta on the side?|菲达奶酪可以单独放吗？
produce|brie|布里奶酪|I'd like a small wedge of brie.|我要一小块楔形的布里奶酪。
produce|cottage cheese|茅屋奶酪|I eat cottage cheese with fruit for breakfast.|我早餐吃茅屋奶酪配水果。
produce|sour cream|酸奶油|Can I get a little extra sour cream for my tacos?|能多给我点酸奶油配塔可吗？
produce|heavy cream|高脂淡奶油|Do you have a small carton of heavy cream?|有小盒装的淡奶油吗？|美国超市里也会看到 heavy whipping cream。
produce|condensed milk|炼乳|Is this condensed milk sweetened?|这个炼乳加糖了吗？
produce|milk powder|奶粉|We keep milk powder in the pantry.|我们把奶粉放在食品储藏柜里。
kitchen|egg yolk|蛋黄|The egg yolk broke when I cracked the egg.|我打鸡蛋的时候把蛋黄弄破了。
kitchen|egg white|蛋白|Could I get an egg white omelet?|我可以要一份只用蛋白做的煎蛋卷吗？
produce|buttermilk|酪乳|Do you use buttermilk in your pancakes?|你们做松饼会加酪乳吗？
coffee|half-and-half|牛奶与稀奶油混合物|Can I get a splash of half-and-half in my coffee?|能给我的咖啡加点牛奶和奶油的混合物吗？|美国咖啡店常见 half-and-half，指牛奶和奶油的混合物。
produce|cheddar|切达奶酪|Would you like mild or sharp cheddar?|切达奶酪您想要味道温和的还是浓郁的？
produce|Parmesan|帕玛森奶酪|Could I get some grated Parmesan on top?|可以在上面撒点帕玛森奶酪碎吗？
produce|blue cheese|蓝纹奶酪|Does the salad come with blue cheese?|这份沙拉里有蓝纹奶酪吗？
produce|ricotta|乳清奶酪|We need a tub of ricotta for the lasagna.|做千层面要买一盒乳清奶酪。
produce|Swiss cheese|瑞士多孔奶酪|I'd like Swiss cheese on my sandwich.|我的三明治要配瑞士奶酪。
produce|string cheese|奶酪条|I packed some string cheese for the kids.|我给孩子们带了几根可以撕着吃的奶酪条。
coffee|black tea|红茶|Could I get a pot of black tea with milk on the side?|请给我一壶红茶，牛奶另放。|英语里红茶通常叫 black tea。
coffee|green tea|绿茶|Is the green tea sweetened?|这款绿茶加糖了吗？
coffee|flower tea|花草茶|What kinds of flower tea do you have?|你们有哪些花茶？
coffee|iced coffee|冰咖啡|Can I get an iced coffee with less ice?|能给我一杯少冰的冰咖啡吗？
coffee|tea leaves|茶叶|Do you sell loose tea leaves by weight?|你们的散茶是按重量卖的吗？
coffee|coffee grounds|咖啡渣|Where should I put the used coffee grounds?|用过的咖啡渣应该倒在哪儿？|冲泡前的咖啡粉常说 ground coffee，冲泡后剩下的渣常说 coffee grounds。
coffee|coffee pod|咖啡胶囊|Which coffee pods fit this machine?|这台机器适合用哪种咖啡胶囊？
#outfit
shirt|dress shirt|正装衬衫|Do you have this dress shirt in a longer sleeve length?|这款正装衬衫有袖子长一点的吗？
shirt|undershirt|汗衫|I usually wear an undershirt under a white shirt.|我穿白衬衫时里面一般会加件汗衫。
shirt|knit vest|针织背心|Would this knit vest look good over a button-down?|这件针织背心配扣领衬衫好看吗？
jacket|windbreaker|防风外套|Pack a windbreaker for the boat ride.|坐船记得带件防风衣。
jacket|parka|派克大衣|Does the hood come off this parka?|这件派克大衣的帽子能拆下来吗？
jacket|fleece jacket|抓绒外套|Can I try this fleece jacket in a medium?|我能试试这件抓绒外套的中码吗？
jacket|bomber jacket|飞行员夹克|This bomber jacket feels tight across the shoulders.|这件飞行夹克肩膀有点紧。
shirt|suit|西装套装|Can I buy the suit jacket and pants in different sizes?|这套西装的上衣和裤子能买不同尺码吗？
shirt|tuxedo|男士晚礼服|Do you rent tuxedos for weddings?|你们出租婚礼穿的男士晚礼服吗？|口语常简称 tux，例如 rent a tux。
shirt|jumpsuit|连体裤|How do you undo the zipper on this jumpsuit?|这件连体裤的拉链怎么拉开？
shirt|wedding dress|婚纱|How far in advance should I order my wedding dress?|我应该提前多久订婚纱？
shirt|evening gown|晚礼服|Can you shorten this evening gown a little?|这件晚礼服能改短一点吗？
shirt|cheongsam|旗袍|I'd like a cheongsam with a lower collar.|我想要一件领子低一点的旗袍。|英语中也常直接用 qipao。
shirt|kimono|和服|Where can I rent a kimono for the day?|哪儿能租一天和服？
jeans|lounge pants|家居裤|I'm going to change into my lounge pants.|我准备换上家居裤。
jeans|pencil skirt|铅笔裙|Can I sit down comfortably in this pencil skirt?|穿这条铅笔裙坐下会不会太紧？
jeans|denim skirt|牛仔裙|Does this denim skirt have any stretch?|这条牛仔裙有弹性吗？
jeans|sarong|沙滩裹裙|How do you tie this sarong around your waist?|这条沙滩裹裙怎么系在腰上？
jeans|bikini|比基尼|Can I buy the bikini top separately?|比基尼上装能单买吗？
jeans|swim trunks|泳裤|I forgot to pack my swim trunks.|我忘记带泳裤了。
jeans|tracksuit|运动套装|Does the tracksuit come as a set?|这身运动服是成套卖的吗？
jeans|cycling shorts|骑行短裤|Do these cycling shorts have padding?|这条骑行短裤带骑行垫吗？
jeans|leg warmers|腿套|I wear leg warmers to dance class.|我上舞蹈课时会戴腿套。
jeans|stockings|长筒袜|Are these stockings sold in pairs?|这些长筒袜是成双卖的吗？|stockings 左右分开，tights 通常是连裤袜。
jeans|knee-high socks|及膝袜|These knee-high socks keep sliding down.|这双及膝袜老往下滑。
#accessories
jacket|thermal underwear|保暖内衣|I'm wearing thermal underwear under my jeans.|我在牛仔裤里面穿了保暖内衣。
jacket|nightgown|睡裙|Do you have a cotton nightgown with short sleeves?|有短袖的纯棉睡裙吗？
jacket|slip|衬裙|This dress is a bit see-through. I'll wear a slip under it.|这件裙子有点透，我会在里面加件衬裙。
jacket|corset|紧身胸衣|Does this corset lace up in the back?|这件束身衣是从背后系带的吗？
jacket|earmuffs|耳罩|I left my earmuffs on the bus.|我把耳罩落在公交车上了。
jacket|beret|贝雷帽|How do you get your beret to stay in place?|你是怎么让贝雷帽戴稳的？
jacket|bucket hat|渔夫帽|Can I fold this bucket hat and put it in my bag?|这顶渔夫帽可以折起来放包里吗？
jacket|visor|空顶遮阳帽|I wear a visor when I play tennis.|我打网球时戴空顶遮阳帽。
jacket|headscarf|头巾|Could you show me how to tie this headscarf?|能教我怎么系这条头巾吗？
jacket|shawl|披肩|I'll bring a shawl in case it gets chilly.|我带条披肩，免得一会儿冷。
jacket|bow tie|领结|Is this bow tie pre-tied?|这个领结是已经打好的吗？
shirt|cufflinks|袖扣|Do I need cufflinks for this shirt?|穿这件衬衫需要袖扣吗？
jacket|brooch|胸针|The pin on my brooch is bent.|我胸针背面的针弯了。
jacket|ring|戒指|Could you resize this ring for me?|能帮我改一下这枚戒指的尺寸吗？
jacket|pendant|吊坠|Does the pendant come with a chain?|这个吊坠配链子吗？
jacket|anklet|脚链|Is the length of this anklet adjustable?|这条脚链能调长度吗？
jacket|hair bow|发蝴蝶结|Would you like a hair bow to match your dress?|你想配个和裙子搭的蝴蝶结发饰吗？
shoes|dress shoes|正装鞋|Do I need dress shoes for the interview?|面试要穿正装皮鞋吗？
shoes|hiking boots|登山靴|I'm still breaking in my hiking boots.|我的登山靴还没穿惯。|break in a pair of shoes 指把新鞋穿到合脚。
shoes|snow boots|雪地靴|Are these snow boots waterproof?|这双雪地靴防水吗？
shoes|clogs|木底鞋|Do these clogs come with a heel strap?|这双木底鞋带后跟带吗？|clogs 也可以指前面包脚、后面敞开的拖鞋。
shoes|ballet shoes|芭蕾舞鞋|Can I try the ballet shoes on with tights?|我能穿着连裤袜试芭蕾舞鞋吗？
jacket|hair stick|发簪|She put her hair up with a hair stick.|她用一支发簪把头发盘了起来。
jacket|money belt|贴身腰包|My passport fits in this money belt.|我的护照装得进这个贴身腰包。
jacket|kneepad|护膝|I need a pair of kneepads for volleyball.|我需要一副打排球用的护膝。
#fasteners
sewing|buttonhole|扣眼|This buttonhole is too small for the button.|这个扣眼太小，纽扣穿不过去。
jacket|lapel|驳领|Can you pin this flower to my lapel?|能帮我把这朵花别在西装驳领上吗？
shirt|neckline|领口|I'd like a slightly higher neckline.|我想要领口稍高一点的。
shirt|armhole|袖窿|The armhole feels tight when I lift my arm.|我抬胳膊时觉得袖窿有点紧。
sewing|epaulet|肩章|A button came off the epaulet on my coat.|我外套肩章上的一颗扣子掉了。
wardrobe|seam|接缝|The seam on my sleeve is coming apart.|我袖子的接缝开线了。|也可以说 My sleeve is coming apart at the seam.
jeans|pleat|褶裥|Can you press the pleats back into this skirt?|能把这条裙子的褶子重新熨出来吗？
shirt|side slit|侧开衩|Could you sew up the side slit a little?|能把侧开衩往下缝一点吗？
jeans|rivet|铆钉|A rivet fell off my jeans.|我牛仔裤上掉了颗铆钉。
sewing|elastic|松紧带|The elastic in the waistband is stretched out.|裤腰的松紧带已经松掉了。
sewing|ribbon|丝带|Can you tie the ribbon in a bow?|能把丝带系成蝴蝶结吗？
sewing|snap|按扣|The snap on my jacket won't stay closed.|我夹克上的按扣老是弹开。
sewing|hook and eye|钩扣|Can you add a hook and eye above the zipper?|能在拉链上方加一副钩扣吗？
sewing|buckle|搭扣|The buckle on my belt broke.|我的皮带扣坏了。
sewing|Velcro strip|粘扣带|The Velcro strip no longer sticks.|这条粘扣带已经粘不住了。|通用名称是 hook-and-loop fastener。
sewing|thimble|顶针|I need a thimble to push the needle through this denim.|我要用顶针才能把针顶过这层牛仔布。
sewing|safety pin|安全别针|Do you have a safety pin? My button just popped off.|你有安全别针吗？我的纽扣刚崩掉了。
sewing|pincushion|针插|Put the pins back in the pincushion.|把大头针插回针插里吧。
sewing|needle threader|穿针器|Can you show me how to use this needle threader?|能教我怎么用这个穿针器吗？
sewing|seam ripper|拆线器|I used a seam ripper to take the pocket off.|我用拆线器把口袋拆了下来。
sewing|bobbin|梭芯|The bobbin is out of thread.|梭芯上的底线用完了。
sewing|sewing machine|缝纫机|Can I borrow your sewing machine to hem some pants?|能借你的缝纫机改几条裤脚吗？
sewing|fabric patch|布补丁|I sewed a fabric patch over the hole.|我在破洞上缝了块布补丁。
sewing|zipper teeth|拉链齿|A few zipper teeth are missing.|拉链少了几颗齿。
sewing|tailor’s chalk|划粉|Mark the new hemline with tailor's chalk.|用裁缝粉笔标出新的下摆线。
#bedlinen
dining|dining table|餐桌|Can we fit six people around this dining table?|这张餐桌能坐下六个人吗？
parlor|side table|边几|I left your keys on the side table by the couch.|我把你的钥匙放在沙发旁的边桌上了。
bedtime|bedside shelf|床头搁板|Can I clip this bedside shelf onto a bunk bed?|这个床头搁板能夹在上下铺的床沿上吗？
parlor|sofa bed|沙发床|How do you pull out the sofa bed?|这张沙发床怎么拉开？
bedtime|futon|日式铺垫床|We roll up the futon during the day.|我们白天把日式床垫卷起来。|美国商店里 futon 也常指能展开当床的沙发。
parlor|daybed|坐卧两用床|The daybed doubles as a couch.|这张坐卧两用床也可以当沙发。
dorm|loft bed|高架床|Is there room for a desk under the loft bed?|高架床下面放得下一张书桌吗？
bedtime|mattress protector|床垫保护罩|Is this mattress protector waterproof?|这款床垫保护罩防水吗？
bedtime|mattress topper|加铺软垫|I got a mattress topper to make the bed softer.|我加了一层软垫，让床睡起来软一些。|mattress topper 是加铺的舒适垫，mattress protector 主要保护床垫。
bedtime|bed skirt|床裙|The bed skirt hides the boxes under the bed.|床裙把床下的箱子挡住了。
bedtime|duvet|被芯|Does the duvet come with a cover?|买被芯带被套吗？
bedtime|duvet cover|被套|Can you help me put the duvet cover on?|能帮我套一下被套吗？
bedtime|flat sheet|平床单|Does this sheet set include a flat sheet?|这套床品里有平床单吗？|flat sheet 是平床单，四角有松紧带、能套住床垫的是 fitted sheet。
bedtime|bedspread|床罩|The bedspread barely covers the sides of the bed.|这床罩勉强能盖住床的两侧。
bedtime|bolster|长圆枕|I put a bolster behind my back when I read in bed.|我在床上看书时会在背后垫个长圆枕。
bedtime|weighted blanket|重力毯|How much does this weighted blanket weigh?|这条重力毯有多重？
bedtime|pillow protector|枕芯保护套|The pillow protector goes under the pillowcase.|枕芯保护套套在枕套里面。
bedtime|bed canopy|床幔|Does the bed canopy hang from the ceiling?|这个床幔是从天花板上垂下来的吗？
bedtime|mosquito net|蚊帐|There's a small hole in the mosquito net.|蚊帐上有个小洞。
bedtime|bedside rail|床边护栏|Can you fold the bedside rail down?|这个床边护栏能往下折吗？
parlor|sectional sofa|组合转角沙发|Can we get this sectional sofa with the chaise on the other side?|这款组合沙发有贵妃位在另一侧的吗？|美国家具店常把这种组合沙发简称为 a sectional。
parlor|chaise longue|贵妃椅|I'd like to put a chaise longue by the window.|我想在窗边放一张贵妃椅。|美国也常写 chaise lounge，口语里常简称 chaise。
parlor|bar stool|高脚吧凳|Is this bar stool too tall for our counter?|这把吧凳配咱们的台面是不是太高了？
hobby|folding table|折叠桌|Can we borrow a folding table for the party?|聚会能借张折叠桌吗？
parlor|dining bench|餐桌长凳|The dining bench slides under the table.|这张餐桌长凳能推到桌子下面。
#stow
parlor|writing desk|写字台|Does this writing desk have a drawer for pens?|这张写字台有放笔的抽屉吗？
parlor|standing desk|升降桌|Can I lower the standing desk enough to sit at it?|这张升降桌能降到适合坐着用的高度吗？
parlor|sideboard|餐边柜|The extra napkins are in the sideboard.|备用餐巾在餐边柜里。
parlor|china cabinet|餐具柜|We keep the good dishes in the china cabinet.|我们把待客用的好餐具放在餐具柜里。|这里的 china 指瓷器，china cabinet 常有玻璃柜门。
wardrobe|coat closet|大衣橱|Can I hang my jacket in the coat closet?|我能把夹克挂在门口的衣帽柜里吗？
wardrobe|shoe cabinet|鞋柜|Will my boots fit in the shoe cabinet?|我的靴子能放进鞋柜吗？
wardrobe|key cabinet|钥匙柜|The spare keys are in the key cabinet.|备用钥匙在钥匙柜里。
parlor|wall shelf|壁挂架|Can we put up a wall shelf above the desk?|能在书桌上方装一块壁挂搁板吗？
parlor|corner shelf|转角架|This corner shelf makes good use of the space.|这个转角架把角落的空间利用得很好。
parlor|floating shelf|悬浮搁板|How much weight can this floating shelf hold?|这块悬浮搁板能承重多少？|floating shelf 的支架藏在搁板里面，从正面看不到。
wardrobe|belt hanger|皮带架|I hang my belts on a belt hanger behind the door.|我把皮带挂在门后的皮带架上。
wardrobe|drawer pull|抽屉拉手|One of the drawer pulls came loose.|有个抽屉拉手松了。
wardrobe|umbrella cover|伞套|I lost the cover for my umbrella. Do you sell umbrella covers separately?|我的伞套丢了，你们单卖伞套吗？
wardrobe|blanket chest|被褥箱|The spare quilts are in the blanket chest.|备用被子放在被褥箱里。
wardrobe|jewelry stand|首饰架|This jewelry stand keeps my necklaces from getting tangled.|这个首饰架能让我的项链不缠在一起。
wardrobe|hat box|帽盒|Do you have a hat box big enough for a wide brim?|有没有装得下宽檐帽的帽盒？
wardrobe|suitcase cover|行李箱套|Which suitcase cover fits a 26-inch suitcase?|哪款行李箱套适合二十六英寸的箱子？
parlor|cable organizer|理线盒|The power strip fits inside this cable organizer.|这个理线盒放得下插线板。
parlor|felt furniture pad|家具脚垫|I stuck felt furniture pads under the chair legs.|我在椅子腿底下贴了毛毡脚垫。
wardrobe|cabinet lock|橱柜安全锁|How do you release this cabinet lock?|这个橱柜安全锁怎么打开？
wardrobe|S-hook|双头弯钩|I use S-hooks to hang mugs under the shelf.|我用双头弯钩把杯子挂在搁板下面。
wardrobe|watch box|手表盒|How many watches does this watch box hold?|这个手表盒能放几块表？
wardrobe|ring box|戒指盒|Could I get a ring box with that?|能配个戒指盒吗？
wardrobe|safe|保险柜|Does the safe have room for a laptop?|保险柜里放得下笔记本电脑吗？
wardrobe|crate|板条箱|Let's use a wooden crate to store the records.|咱们用木板箱收纳唱片吧。
#organize
class|sheet protector|文件保护套|Slide the receipt into a sheet protector.|把收据装进透明文件保护套里。
class|accordion folder|风琴包|I sort my bills by month in an accordion folder.|我把账单按月份收在风琴包里。
class|file box|档案盒|Put last year's paperwork in the file box.|把去年的文件放进档案盒吧。
class|desk organizer|桌面收纳架|I keep paper clips in the desk organizer.|我把回形针放在桌面收纳架里。
library|locker|储物柜|Do I need my own lock for the locker?|用储物柜要自带锁吗？
class|laptop stand|笔记本支架|Can you adjust the angle of this laptop stand?|这款笔记本支架能调角度吗？
class|keyboard cover|键盘膜|Does this keyboard cover fit my laptop model?|这款键盘膜适配我这款笔记本电脑吗？
home|camera bag|相机包|Can I fit a second lens in this camera bag?|这个相机包能再装一个镜头吗？
home|cash drawer|钱箱|The cash drawer won't open.|收银机的钱箱打不开了。
home|money clip|钱夹|He uses a money clip instead of a wallet.|他用钱夹夹钞票，不用钱包。
home|cash box|现金盒|Where's the key to the cash box?|现金盒的钥匙在哪儿？
home|mailing tube|邮寄纸筒|Do you have a mailing tube for this poster?|有没有能寄这张海报的纸筒？
home|packing strap|打包带|Can you put another packing strap around this box?|能给这个箱子再加一道打包带吗？
bags|luggage strap|行李带|My luggage strap makes my suitcase easy to spot.|这条行李带让我一眼就能认出自己的箱子。
bags|passport holder|护照夹|Can I keep my boarding pass in this passport holder?|我能把登机牌放进这个护照夹吗？
bags|travel bottle|分装瓶|Do these travel bottles leak?|这些旅行分装瓶会漏吗？
bags|luggage lock|行李锁|I forgot the combination to my luggage lock.|我忘了行李锁的密码。
bags|luggage stand|行李架|Could we get a second luggage stand in our room?|能给我们房间再送一个行李架吗？
home|gift box|礼盒|Can you put it in a gift box?|能帮我装进礼盒吗？
home|book sleeve|书套|I use a book sleeve to protect my paperbacks.|我用书套保护平装书。
home|tackle box|渔具盒|The fishing line is in the top tray of the tackle box.|鱼线放在渔具盒最上层。
home|diaper bag|妈咪包|Did you put the wipes in the diaper bag?|你把湿巾装进妈咪包了吗？
checkin|pet carrier|宠物航空箱|Will this pet carrier fit under the seat in front of me?|这个宠物航空箱能放进前排座位下面吗？
home|carabiner|快挂扣|I clip my keys to my backpack with a carabiner.|我用快挂扣把钥匙挂在背包上。
home|cable reel|电缆卷盘|Wind the extension cord back onto the cable reel.|把延长线重新绕回卷线盘上。
#streetcars
rental|sedan|轿车|Will two large suitcases fit in the trunk of a sedan?|轿车后备厢放得下两个大行李箱吗？
rental|hatchback|掀背车|I'd prefer a hatchback for city driving.|在市区开，我更喜欢掀背车。
rental|station wagon|旅行车|Can we get a station wagon with roof rails?|能租辆带车顶纵杆的旅行车吗？|英国常叫 estate car。
rental|SUV|运动型多用途车|Is this SUV a five-seater or a seven-seater?|这辆SUV是五座还是七座？
rental|convertible|敞篷车|How do you put the top down on this convertible?|这辆敞篷车的顶篷怎么收起来？
rental|coupe|双门轿跑车|Getting into the back of this coupe is tricky.|这辆双门轿跑车的后排不太好进。
rental|limousine|加长礼宾车|We booked a limousine for the wedding.|我们给婚礼订了辆加长礼宾车。|口语常简称 limo。
rental|sports car|跑车|That sports car sits really low to the ground.|那辆跑车的底盘真低。
rental|golf cart|高尔夫球车|Can we rent a golf cart for the afternoon?|我们可以租一辆高尔夫球车用一下午吗？
rental|go-kart|卡丁车|How much is one lap in a go-kart?|开卡丁车跑一圈多少钱？
rental|ambulance|救护车|Someone's already called an ambulance.|已经有人叫救护车了。
rental|fire engine|消防车|A fire engine just pulled up outside.|一辆消防车刚停在外面。|美国口语里也常听到 fire truck。
rental|police car|警车|There's a police car by the entrance.|入口旁边停着一辆警车。
rental|garbage truck|垃圾车|The garbage truck comes early on Tuesdays.|垃圾车每周二一大早就来。
rental|street sweeper|扫路车|What time does the street sweeper come by?|扫路车几点经过？
rental|snowplow|除雪车|The snowplow hasn't been down our street yet.|除雪车还没来我们这条街。
rental|mail truck|邮车|I just saw the mail truck turn the corner.|我刚看见邮车拐过街角。
rental|delivery van|送货面包车|A delivery van is blocking our driveway.|一辆送货车堵住了我家的车道。
friends|food truck|餐车|Let's grab lunch from that food truck.|咱们去那辆餐车买点午饭吧。
rental|school bus|校车|Where does the school bus pick up the kids?|校车在哪儿接孩子？
rental|motorhome|自行式房车|Is there space to park a motorhome here?|这里有地方停自行式房车吗？|美国常说 RV，范围也包括一些拖挂式房车。
rental|camper trailer|拖挂式房车|Does the campsite have room for a camper trailer?|营地能停下拖挂式房车吗？
rental|sidecar|摩托车边斗|I've never ridden in a sidecar.|我没坐过摩托车边斗。
rental|moped|轻便摩托车|Do you rent mopeds by the hour?|你们的轻便摩托车按小时出租吗？
rental|cargo bike|载货自行车|We use a cargo bike to bring groceries home.|我们用载货自行车把买的东西运回家。
#workfleet
road|tractor|拖拉机|We got stuck behind a tractor on a country road.|我们在乡间小路上跟在一辆拖拉机后面，没法超车。
road|dump truck|自卸卡车|A dump truck dropped off the gravel.|一辆自卸卡车把碎石送来了。
road|cement mixer|混凝土搅拌车|That's the second cement mixer I've seen today.|这是我今天看到的第二辆混凝土搅拌车了。
road|tanker truck|罐车|A tanker truck is delivering fuel to the gas station.|一辆油罐车正在给加油站送油。
road|semi-truck|半挂卡车|The semi-truck needs room to turn.|那辆半挂卡车转弯得留出空间。|美国口语常简称 semi。
road|crane|起重机|They're using a crane to lift the beams.|他们正用起重机吊横梁。
road|excavator|挖掘机|The excavator is digging a trench.|挖掘机正在挖沟。
road|bulldozer|推土机|A bulldozer cleared the lot.|推土机把那块地清出来了。
road|steamroller|压路机|The steamroller is flattening the new pavement.|压路机正在压平新铺的路面。
road|backhoe|反铲装载机|There's a backhoe parked by the construction fence.|施工围栏旁停着一辆反铲装载机。
moveout|dolly|搬运手推车|Can we borrow a dolly to move these boxes?|能借辆平板手推车搬这些箱子吗？
road|pallet|货运托盘|The boxes came stacked on a wooden pallet.|这些箱子送来时堆在一个木托盘上。
road|forklift|叉车|Do we need a forklift to unload this?|卸这批货需要叉车吗？
road|pallet jack|手动液压搬运车|Where do you keep the pallet jack?|手动液压搬运车放在哪儿？
road|shipping container|集装箱|Our furniture came over in a shipping container.|我们的家具是装在集装箱里运来的。
hobby|tandem bike|双人自行车|Want to try a tandem bike together?|想一起试试双人自行车吗？
hobby|mountain bike|山地车|Do you rent mountain bikes here?|这里出租山地车吗？
hobby|folding bike|折叠自行车|Can I take a folding bike on the train?|折叠自行车可以带上火车吗？
hobby|unicycle|独轮脚踏车|How long did it take you to learn to ride a unicycle?|你学骑独轮车花了多久？
hobby|pedicab|人力三轮车|How much is a pedicab ride to the pier?|坐人力三轮车到码头多少钱？
hobby|bike basket|自行车车筐|My bag fits in the bike basket.|我的包放得进车筐。
hobby|rear rack|自行车后架|Can you fit a rear rack on this bike?|这辆自行车能装后货架吗？
hobby|child bike seat|自行车儿童座椅|Does this child bike seat fit my bike?|这个儿童座椅能装在我的自行车上吗？
hobby|bike trailer|自行车拖车|We've got a bike trailer for the kids.|我们有辆带孩子用的自行车拖车。
hobby|training wheels|辅助轮|She's ready to ride without training wheels.|她已经可以不用辅助轮骑车了。
#autocare
garage|gas cap|油箱盖|I left the gas cap at the pump.|我把油箱盖落在加油机旁了。
fuel|charging station|充电站|Is there a charging station in the parking garage?|停车楼里有充电桩吗？
garage|car jack|千斤顶|Does this rental come with a car jack?|这辆租来的车配千斤顶吗？
garage|jack stand|千斤顶支架|Do you sell jack stands in pairs?|千斤顶支架是成对卖的吗？|jack 用来顶起车辆，jack stand 指支架。
garage|tire gauge|胎压计|Could I borrow your tire gauge?|能借用一下你的胎压计吗？
garage|spare tire|备胎|Is the spare tire under the trunk floor?|备胎在后备厢底板下面吗？
garage|hubcap|轮毂盖|I lost a hubcap on the way home.|回家路上我掉了一个轮毂盖。
garage|lug nut|轮毂螺母|One lug nut is missing from this wheel.|这个车轮上少了一颗轮毂螺母。
garage|valve stem|气门嘴|I think the valve stem is leaking.|我怀疑气门嘴在漏气。
garage|tire tread|轮胎花纹|Could you check the tire tread while I'm here?|能顺便帮我检查一下轮胎花纹吗？
garage|exhaust pipe|排气管|There's a rattle coming from the exhaust pipe.|排气管那儿有哗啦哗啦的响声。
garage|catalytic converter|三元催化器|Does the estimate include a new catalytic converter?|报价里包含更换三元催化器吗？
garage|oil filter|机油滤清器|Does the oil change include a new oil filter?|换机油包括换机油滤芯吗？
garage|dipstick|机油尺|Can you show me where the dipstick is?|能指给我看机油尺在哪儿吗？
garage|fuse box|保险丝盒|Where's the fuse box in this car?|这辆车的保险丝盒在哪儿？
garage|coolant|冷却液|The mechanic found a coolant leak.|修车师傅发现冷却液有泄漏。
garage|motor oil|机油|What kind of motor oil does this car take?|这辆车用哪种机油？
garage|washer fluid|玻璃水|We're running low on washer fluid.|玻璃水快用完了。|也常说 windshield washer fluid。
exterior|sun visor|遮阳板|The sun visor won't stay up.|遮阳板翻上去又掉下来。
exterior|glove compartment|手套箱|The registration is in the glove compartment.|车辆登记证在手套箱里。|也常叫 glove box。
exterior|center console|中央控制台|Check inside the center console for the charging cable.|到中央扶手箱里找找充电线。
exterior|cup holder|杯架|My water bottle won't fit in the cup holder.|我的水瓶放不进杯架。
exterior|floor mat|脚垫|Do these floor mats fit the back seat too?|这些脚垫后排也能用吗？
exterior|parking brake|驻车制动|How do I release the parking brake?|驻车制动怎么解除？
garage|parking pay station|停车缴费机|Do I enter my plate number at the parking pay station?|要在停车缴费机上输入车牌号吗？
#tripgear
checkin|baggage tag|行李条|Could you print a new baggage tag? This one's torn.|能重新打印一张行李条吗？这张破了。
checkin|baggage claim ticket|行李提取凭证|Do you need to see my baggage claim ticket?|需要看我的行李提取凭证吗？
bags|luggage cart|行李推车|Where can I get a luggage cart?|哪里可以拿到行李推车？
security|metal detector|金属探测门|Is this the line for the metal detector?|这是排队过金属探测门的队伍吗？
checkin|windsock|风向袋|You can see the windsock from our gate.|从咱们的登机口能看到风向袋。
flight|airport shuttle|机场接驳车|Where do I catch the airport shuttle to the hotel?|在哪儿坐去酒店的机场接驳车？
flight|overhead bin|头顶行李舱|Is there room in the overhead bin?|头顶行李舱还有空位吗？
flight|tray table|小桌板|Please put your tray table up.|请收起小桌板。
flight|armrest|扶手|Does this armrest lift up?|这个扶手能抬起来吗？
flight|window shade|遮光板|Would you mind pulling down the window shade?|能麻烦你把遮光板拉下来吗？
flight|seat pocket|座椅靠背袋|I left my tablet in the seat pocket.|我的平板电脑落在座椅背袋里了。
flight|air sickness bag|晕机袋|Could I get an air sickness bag, please?|能给我一个晕机袋吗？
flight|life vest|救生衣|Where's the life vest for this seat?|这个座位的救生衣在哪儿？
flight|reading light|阅读灯|How do I turn on my reading light?|我座位上的阅读灯怎么开？
flight|safety card|安全须知卡|There's no safety card in my seat pocket.|我的座椅背袋里没有安全须知卡。
gate|boarding stairs|登机梯|Are we using boarding stairs today?|今天要走登机梯吗？
plan|luggage scale|行李秤|Can I borrow your luggage scale for a minute?|能借你的行李秤用一下吗？
plan|room key card|酒店房卡|My room key card stopped working.|我的房卡刷不开门了。
plan|do not disturb sign|请勿打扰挂牌|I put the do not disturb sign on the door.|我把请勿打扰的牌子挂在门上了。
plan|service bell|服务铃|Ring the service bell if nobody's at the desk.|前台没人就按一下服务铃。
plan|minibar|迷你吧|Is the water in the minibar complimentary?|迷你吧里的水是免费的吗？
plan|valet ticket|代客泊车凭条|I can't find my valet ticket.|我找不到代客泊车的取车凭条了。
plan|housekeeping cart|客房清洁推车|There's a housekeeping cart outside our room.|我们房间外面停着一辆客房清洁推车。
plan|room service tray|送餐托盘|Could someone pick up our room service tray?|能来个人收一下送餐托盘吗？
flight|runway light|跑道灯|Is that a runway light out there?|外面那盏是跑道灯吗？
#railair
transfers|locomotive|火车头|The locomotive is at the other end of the train.|火车头在列车的另一端。
transfers|freight train|货运列车|We had to wait for a freight train to pass.|我们得等一列货运列车过去。
transfers|high-speed train|高铁列车|Is there a high-speed train to the capital?|有去首都的高铁吗？
transfers|monorail|单轨列车|Does the monorail stop at both terminals?|这趟单轨列车在两个航站楼都停吗？
transfers|cable car|缆车|Where's the best place to catch the cable car?|在哪儿坐缆车最方便？|在旧金山，cable car 也特指靠地下缆索牵引的街车。
transfers|gondola lift|吊厢式缆车|Can we take the gondola lift back down?|我们能坐吊厢缆车下去吗？
transfers|railroad track|铁轨|Our hotel room faces the railroad tracks.|我们的酒店房间正对着铁轨。
transfers|railroad crossing gate|铁路道口栏杆|The railroad crossing gate is still down.|铁路道口的栏杆还没抬起来。
transfers|platform screen door|站台屏蔽门|The platform screen doors didn't open on this side.|这边的站台屏蔽门没开。
transfers|ticket validator|验票机|Where's the ticket validator?|验票机在哪儿？
transfers|helicopter|直升机|How long is the helicopter ride?|直升机飞一圈要多久？
transfers|hot-air balloon|热气球|Have you ever been up in a hot-air balloon?|你坐过热气球吗？
transfers|glider|滑翔机|That glider doesn't have an engine.|那架滑翔机没有发动机。
transfers|parachute|降落伞|I saw a bright orange parachute in the sky.|我看见天上有一顶亮橙色的降落伞。
transfers|seaplane|水上飞机|Can we take a seaplane to the island?|我们能坐水上飞机去岛上吗？
transfers|propeller|螺旋桨|You can see the propeller from my seat.|从我的座位能看见螺旋桨。
transfers|jet engine|喷气发动机|Our seats are right next to the jet engine.|我们的座位就在喷气发动机旁边。
transfers|airplane wing|机翼|The airplane wing is blocking my view.|机翼挡住我的视线了。
transfers|bus shelter|公交候车亭|Let's wait in the bus shelter until it stops raining.|咱们在公交候车亭里等雨停吧。
transfers|bus stop sign|公交站牌|I'll meet you by the bus stop sign.|我在公交站牌旁边等你。
transfers|bus bench|公交站长椅|I left my umbrella on the bus bench.|我把伞落在公交站的长椅上了。
transfers|bike lane divider|自行车道隔离桩|Part of the bike lane divider is missing.|自行车道的隔离设施缺了一段。
transfers|street clock|街头大钟|Meet me under the street clock at noon.|中午在街边大钟下面见。
transfers|elevator button|电梯按钮|Could you press the elevator button for me?|能帮我按一下电梯按钮吗？
transfers|wheelchair ramp|轮椅坡道|Is there a wheelchair ramp at the side entrance?|侧门有轮椅坡道吗？
#waterways
transfers|cruise ship|邮轮|Which pier does the cruise ship leave from?|邮轮从哪个码头出发？
transfers|cargo ship|货轮|That cargo ship is loaded with containers.|那艘货轮上装满了集装箱。
transfers|tugboat|拖船|A tugboat helped the ship into the harbor.|一艘拖船把大船引进了港。
transfers|yacht|游艇|Is that your yacht out by the dock?|码头边那艘游艇是你的吗？
transfers|sailboat|帆船|Can we rent a sailboat for the day?|我们能租一天帆船吗？
transfers|speedboat|快艇|How long does it take to get there by speedboat?|坐快艇到那儿要多久？
transfers|rowboat|划艇|Is there room for three in the rowboat?|这艘划艇能坐下三个人吗？
transfers|submarine|潜水艇|There's a submarine on display at the museum.|博物馆里展出了一艘潜水艇。
transfers|hovercraft|气垫船|Have you ever taken a hovercraft across the bay?|你坐过气垫船过海湾吗？
transfers|jet ski|水上摩托|How much is it to rent a jet ski for half an hour?|租半小时水上摩托多少钱？
transfers|anchor|船锚|We dropped anchor in a quiet bay.|我们在一个安静的海湾抛了锚。|船上说 drop anchor 是抛锚。说汽车抛锚用 break down。
transfers|buoy|浮标|Can you see the red buoy near the pier?|你看得见码头附近那个红色浮标吗？
transfers|life ring|救生圈|There's a life ring on the railing.|栏杆上挂着一个救生圈。
transfers|lifeboat|救生艇|Is that orange boat a lifeboat?|那艘橙色的船是救生艇吗？
transfers|oar|船桨|One of the oars fell in the water.|有一支船桨掉进水里了。
transfers|sail|船帆|The wind filled the sail.|风把帆吹鼓了。
transfers|mast|桅杆|There's a light at the top of the mast.|桅杆顶上有盏灯。
transfers|rudder|船舵|The boat has a wooden rudder.|这艘船装的是木舵。
transfers|ship's wheel|船舵轮|The kids wanted a turn at the ship's wheel.|孩子们想轮流试试掌舵。
transfers|inflatable raft|充气筏|Does the inflatable raft come with a pump?|充气筏配打气筒吗？
transfers|surfboard|冲浪板|Can I bring a surfboard on the shuttle?|我能带冲浪板上接驳车吗？
transfers|paddleboard|桨板|Do you have a wider paddleboard for beginners?|有适合新手的宽一点的桨板吗？
transfers|kayak|皮划艇|Can we get a two-person kayak?|能租一艘双人皮划艇吗？
transfers|canoe|独木舟|We paddled a canoe across the lake.|我们划独木舟穿过了湖面。
transfers|snorkel|呼吸管|Does the mask come with a snorkel?|买面镜会配呼吸管吗？
#roadsigns
transfers|guardrail|护栏|There's a dent in the guardrail.|护栏上有一处凹痕。
transfers|road barrier|路障|A road barrier is blocking the entrance.|入口被路障挡住了。
transfers|reflector post|反光柱|I can barely see the reflector posts in the fog.|雾里我几乎看不清反光柱。
transfers|street sign|路名牌|I can't read the street sign from here.|我从这儿看不清路牌上的街名。
transfers|traffic camera|交通摄像头|Is that a traffic camera above the intersection?|路口上面那是交通摄像头吗？
transfers|streetlight|路灯|The streetlight outside our building is out.|我们楼外的路灯坏了。
transfers|storm drain|雨水篦子|Leaves are blocking the storm drain.|落叶堵住了雨水口。
transfers|newspaper box|报刊箱|There's a newspaper box outside the café.|咖啡馆门外有个自动售报箱。
transfers|mail collection box|公共邮筒|Is there a mail collection box nearby?|附近有公共邮筒吗？
transfers|phone booth|电话亭|Let's meet by the red phone booth.|咱们在红色电话亭旁边见。
transfers|payphone|公用电话|I haven't seen a payphone in years.|我好多年没见过公用电话了。
transfers|public trash can|公共垃圾桶|Is there a public trash can around here?|这附近有公共垃圾桶吗？
transfers|drinking fountain|直饮水台|Where's the nearest drinking fountain?|最近的直饮水台在哪儿？
porch|handrail|扶手|The handrail on these steps is loose.|这几级台阶的扶手松了。
transfers|emergency exit sign|安全出口标志|I can see the emergency exit sign from here.|我从这里能看见安全出口标志。
transfers|fire alarm|火灾警报器|The fire alarm went off during our meeting.|我们开会时火灾警报响了。|警报器 go off 指响起来。
transfers|fire hose|消防水带|The fire hose is behind the glass door.|消防水带在玻璃门后面。
transfers|fire sprinkler|消防喷淋头|There's a fire sprinkler above the doorway.|门口上方有个消防喷淋头。
transfers|emergency light|应急灯|The emergency lights came on when the power went out.|停电时应急灯亮了。
transfers|security camera|监控摄像头|Does the security camera cover the bike rack?|监控摄像头拍得到自行车架吗？
transfers|convex mirror|道路凸面镜|They put a convex mirror at the blind corner.|他们在那个视线受阻的拐角装了凸面镜。
transfers|wet floor sign|小心地滑警示牌|There's a wet floor sign by the elevator.|电梯旁放着小心地滑的警示牌。
transfers|warning tape|警戒带|The steps are blocked off with warning tape.|台阶被警戒带围起来了。
transfers|traffic baton|交通指挥棒|The attendant waved us through with a traffic baton.|工作人员挥着交通指挥棒示意我们通过。
transfers|billboard|广告牌|Turn left just past the big billboard.|过了那块大广告牌就往左转。
#bikefix
hobby|handlebar grip|车把套|The handlebar grip on the left keeps slipping.|左边的车把套老是滑动。
hobby|brake lever|刹把|Can you move the brake lever closer to the handlebar?|能把刹把调得离车把近一点吗？
hobby|shifter|变速手柄|The shifter on the right is stuck.|右边的变速手柄卡住了。
hobby|bike light|车灯|Is this bike light rechargeable?|这盏自行车灯能充电吗？
hobby|mudguard|挡泥板|Can you fit a mudguard over the rear wheel?|能在后轮上装个挡泥板吗？|美国自行车店也常说 fender。
hobby|kickstand|脚撑|My kickstand won't stay up.|我的脚撑收上去又掉下来了。
hobby|seat post|座管|Can you raise the seat post a little?|能把座管调高一点吗？
hobby|pedal|脚踏板|There's a clicking sound near the left pedal.|左脚踏板附近有咔嗒声。
hobby|crank|曲柄|How long is the crank on this bike?|这辆车的曲柄有多长？
hobby|chainring|牙盘|A tooth broke off the chainring.|牙盘上掉了一颗齿。
hobby|derailleur|拨链器|Could you check the rear derailleur?|能帮我检查一下后拨链器吗？
hobby|spoke|辐条|I've got a broken spoke on my front wheel.|我前轮有一根辐条断了。
hobby|wheel rim|轮圈|Is the wheel rim bent?|轮圈是不是变形了？
hobby|inner tube|内胎|Do you have a spare inner tube in this size?|有这个尺寸的备用内胎吗？
hobby|tire lever|撬胎棒|Can I borrow a tire lever?|能借我一把撬胎棒吗？
hobby|patch kit|补胎套装|I carry a patch kit in my bag.|我包里带着一套补胎工具。
hobby|chain lubricant|链条油|Where do you keep the chain lubricant?|链条润滑油放在哪儿？|骑车的人也常说 chain lube。
hobby|spoke wrench|辐条扳手|Which spoke wrench fits this wheel?|这个轮子该用哪把辐条扳手？
hobby|bottle cage|水壶架|Will this bottle cage hold a larger bottle?|这个水壶架放得下更大的水壶吗？
hobby|saddlebag|车座包|My keys are in the saddlebag.|我的钥匙在车座包里。
hobby|bike stand|自行车维修架|Is that bike stand free to use?|那个自行车维修架可以免费用吗？
hobby|bike computer|自行车码表|My bike computer isn't showing my speed.|我的自行车码表不显示速度了。
hobby|electric motor|电动机|How noisy is the electric motor on this e-bike?|这辆电动自行车的电机声音大吗？
hobby|gear|齿轮|This little gear is worn down.|这个小齿轮磨损了。
hobby|toggle switch|拨动开关|Is that toggle switch for the lights?|那个拨动开关是控制车灯的吗？
#examroom
examvisit|tongue depressor|压舌板|Is that wooden stick a tongue depressor?|那根小木片是压舌板吗？
examvisit|otoscope|耳镜|Is the otoscope for looking inside my ear?|耳镜是用来看耳朵里面的吗？
examvisit|reflex hammer|叩诊锤|What's that little reflex hammer for?|那个小叩诊锤是做什么用的？
examvisit|exam table|检查床|Could you lower the exam table a bit?|能把检查床调低一点吗？
examvisit|hospital gown|病号服|Where can I change into the hospital gown?|我可以在哪儿换上病号服？
examvisit|wristband|患者腕带|The name on my wristband is spelled wrong.|我腕带上的名字拼错了。
examvisit|stretcher|担架|They brought him in on a stretcher.|他们用担架把他送了进来。
examvisit|hospital bed|病床|How do I raise the head of this hospital bed?|这张病床的床头怎么升起来？
examvisit|bedpan|便盆|Could you bring me a bedpan, please?|能麻烦您拿个便盆来吗？
examvisit|syringe|注射器|Does this syringe come in a smaller size?|这种注射器有小一号的吗？
pharmacy|vial|小药瓶|The label on this vial is hard to read.|这个小药瓶的标签看不清。
examvisit|ampoule|安瓿瓶|Is the ampoule made of glass or plastic?|这支安瓿是玻璃的还是塑料的？
examvisit|IV bag|输液袋|The IV bag is almost empty. Could you check it?|输液袋快空了，能帮我看一下吗？|IV 通常按两个字母读。口语中 an IV 也可指输液。
examvisit|IV pole|输液架|One of the wheels on the IV pole is stuck.|输液架有个轮子卡住了。
examvisit|tourniquet|止血带|The tourniquet feels tight on my arm.|我觉得胳膊上的止血带勒得紧。
examvisit|specimen cup|标本杯|Where should I leave the specimen cup?|标本杯应该放在哪儿？
examvisit|swab|采样拭子|Will you use a swab for this test?|这次检查会用拭子采样吗？
examvisit|pulse oximeter|指夹血氧仪|Is that little clip a pulse oximeter?|那个小夹子是指夹血氧仪吗？
examvisit|glucose meter|血糖仪|Does this glucose meter come with a case?|这台血糖仪配收纳包吗？
examvisit|test strip|试纸|Which test strips go with this meter?|这台仪器用哪种试纸？
examvisit|lancet|采血针|Are the lancets sold separately?|采血针是单独卖的吗？
examvisit|nebulizer|雾化器|Can you show me what comes with the nebulizer?|能给我看一下雾化器配哪些东西吗？
examvisit|oxygen tank|氧气瓶|Could someone bring over the portable oxygen tank?|能请人把便携氧气瓶拿过来吗？
examvisit|oxygen mask|氧气面罩|The strap on my oxygen mask is twisted.|我的氧气面罩带子扭了。
examvisit|CPAP machine|睡眠呼吸机|Does the CPAP machine come with a travel bag?|这台睡眠呼吸机有配旅行包吗？
#recovery
examvisit|defibrillator|除颤器|Where's the nearest defibrillator in this building?|这栋楼里最近的除颤器在哪儿？|公共场所的 AED 指 automated external defibrillator，即自动体外除颤器。
examvisit|heart monitor|心电监护仪|Could you check why the heart monitor is beeping?|能看看心电监护仪为什么一直响吗？
examvisit|splint|夹板|Is this splint for the left hand or the right?|这块夹板是左手用还是右手用的？
examvisit|cast|石膏固定套|When do I come back to get the cast taken off?|我什么时候回来拆石膏？
examvisit|arm sling|吊臂带|Could you help me adjust the arm sling?|能帮我调一下吊臂带吗？
examvisit|wrist brace|护腕|Do you have a smaller wrist brace?|有小一号的护腕吗？
examvisit|ankle brace|护踝|Will this ankle brace fit inside my shoe?|戴着这个护踝还穿得进鞋吗？
examvisit|neck brace|颈托|The neck brace is rubbing against my chin.|这个颈托磨下巴。
examvisit|compression socks|压力袜|Where can I get fitted for compression socks?|我可以在哪儿量尺寸配压力袜？
examvisit|shower chair|洗澡椅|Does the hotel have a shower chair I can borrow?|酒店有能借用的洗澡椅吗？
examvisit|grab bar|安全扶手|Is there a grab bar next to the toilet?|马桶旁边有安全扶手吗？
pharmacy|cough syrup|止咳糖浆|Does this cough syrup come with a measuring cup?|这瓶止咳糖浆配量杯吗？
pharmacy|gel cap|软胶囊|Is this a gel cap or a tablet?|这是软胶囊还是药片？
examvisit|reading glasses|老花镜|I've misplaced my reading glasses.|我找不到老花镜了。
examvisit|contact lens|隐形眼镜|I think I dropped a contact lens.|我好像掉了一片隐形眼镜。
examvisit|lens cloth|眼镜布|Can I get a lens cloth with these glasses?|配这副眼镜能给我块眼镜布吗？
examvisit|eyeglass frame|眼镜框|Can you straighten my eyeglass frame?|能帮我把眼镜框调正吗？
examvisit|nose pad|眼镜鼻托|One of the nose pads fell off my glasses.|我眼镜上有个鼻托掉了。
examvisit|eye chart|视力表|I can't make out the bottom line on the eye chart.|我看不清视力表最下面那一行。|make out 在这里指勉强辨认出来。
clinic|hearing aid|助听器|I wear a hearing aid in my left ear.|我左耳戴着助听器。
examvisit|eye patch|眼罩贴|Is this eye patch adhesive?|这种眼罩贴自带黏胶吗？
examvisit|dental mirror|口镜|Can I see that tooth in the dental mirror?|我能从口镜里看看那颗牙吗？
examvisit|dental chair|牙科椅|Could you bring the dental chair back up?|能把牙科椅调回坐起的位置吗？
examvisit|braces|牙套|How often do I need to come in to have my braces adjusted?|我多久要来调一次牙套？
examvisit|retainer|保持器|My retainer doesn't fit anymore.|我的保持器已经戴不合适了。
#nursery
babyshop|changing pad|换尿布垫|Does the changing pad fit in the diaper bag?|这块换尿布垫能装进妈咪包吗？
babyshop|diaper pail|尿布桶|Which bags fit this diaper pail?|这个尿布桶用哪种垃圾袋？
babyshop|baby bathtub|婴儿浴盆|Can we borrow a baby bathtub during our stay?|我们住店期间能借个婴儿浴盆吗？
babyshop|bath thermometer|水温计|Where did you put the bath thermometer?|你把水温计放哪儿了？
babyshop|crib|婴儿床|Does the room have space for a crib?|房间里放得下婴儿床吗？|美式英语常说 crib，英式英语常说 cot。
babyshop|bassinet|婴儿摇篮床|I'd like to request a bassinet for the flight.|我想为这趟航班申请婴儿摇篮。
babyshop|crib mobile|婴儿床挂铃|Does the crib mobile play music?|这个婴儿床挂铃会放音乐吗？
babyshop|playpen|围栏床|How small does the playpen fold up?|这个围栏床折起来有多大？
babyshop|baby monitor|婴儿监视器|Is the baby monitor rechargeable?|这个婴儿监视器能充电吗？
babyshop|swaddle|襁褓|Do you have a cotton swaddle?|有纯棉襁褓吗？
babyshop|sleep sack|婴儿睡袋|Does this sleep sack zip from the bottom?|这款婴儿睡袋能从底下拉开吗？
babyshop|onesie|婴儿连体衣|I packed an extra onesie in case we need it.|我多带了一件婴儿连体衣备用。|这种衣服也常叫 baby bodysuit。
babyshop|booties|婴儿软鞋|One of the baby's booties is missing.|宝宝的软鞋少了一只。
babyshop|baby gate|儿童安全门|How wide does this baby gate open?|这扇儿童安全门打开有多宽？
checkin|stroller|婴儿车|Can I check the stroller at the gate?|我能在登机口托运婴儿车吗？|gate-check a stroller 指在登机口办理婴儿车托运。
babyshop|baby carrier|婴儿背带|Can I try on this baby carrier?|我能试背一下这款婴儿背带吗？
checkin|car seat|儿童安全座椅|Can I add a car seat to my rental reservation?|我的租车订单能加个儿童安全座椅吗？
babyshop|booster seat|增高坐垫|Do you have a booster seat for my daughter?|有给我女儿用的增高坐垫吗？
babyshop|high chair|儿童餐椅|Could we get a high chair for the baby?|能给宝宝拿一把儿童餐椅吗？
babyshop|potty|儿童便盆|Does this potty have a removable bowl?|这个儿童便盆的内胆能取出来吗？
babyshop|corner protector|防撞角|How many corner protectors come in a pack?|一包里有几个防撞角？
babyshop|play mat|爬行垫|Can we take this play mat apart to store it?|这张爬行垫能拆开收起来吗？
babyshop|pacifier|安抚奶嘴|Did you see where the pacifier fell?|你看见安抚奶嘴掉到哪儿了吗？|英国常叫 dummy。
babyshop|baby bottle|奶瓶|There's a clean baby bottle in the side pocket.|侧袋里有个干净的奶瓶。
babyshop|teether|磨牙胶|Do you have a silicone teether?|有硅胶磨牙胶吗？
#familykit
pharmacy|saline solution|生理盐水|Where can I find saline solution?|生理盐水放在哪儿？
pharmacy|pregnancy test|验孕棒|Do you sell pregnancy tests here?|这里卖验孕棒吗？
pharmacy|condom|避孕套|Which aisle are the condoms in?|避孕套在第几排货架？
babyshop|bottle nipple|奶嘴|Does this bottle nipple fit the wide-neck bottle?|这个奶嘴配宽口奶瓶吗？|英国也常把奶瓶上的奶嘴叫 teat。
babyshop|bottle warmer|温奶器|Does this bottle warmer fit glass bottles?|这个温奶器能放玻璃奶瓶吗？
babyshop|breast pump|吸奶器|Is there a private space where I can use my breast pump?|有能用吸奶器的私密空间吗？
babyshop|formula|婴儿配方奶粉|Do you have this formula in a smaller can?|这款婴儿配方奶粉有小罐装的吗？|在母婴店说 formula 常指婴儿配方奶，课堂里则可以指公式。
babyshop|sippy cup|学饮杯|The sippy cup leaked in my bag.|学饮杯在我包里漏水了。
babyshop|bib|围嘴|Can you pass me a clean bib?|能递给我一条干净围嘴吗？
babyshop|burp cloth|拍嗝巾|There's a burp cloth over my shoulder.|我肩膀上搭着一条拍嗝巾。
babyshop|rattle|婴儿摇铃|The baby dropped the rattle again.|宝宝的摇铃又掉地上了。
babyshop|rubber duck|小黄鸭|We left the rubber duck in the bathtub.|我们把小黄鸭落在浴缸里了。
babyshop|doll|洋娃娃|She takes that doll everywhere.|她走到哪儿都带着那个洋娃娃。
babyshop|dollhouse|娃娃屋|Does the dollhouse come with furniture?|这个娃娃屋配家具吗？
babyshop|puppet|手偶|Can you make the puppet wave?|你能让手偶挥挥手吗？
babyshop|toy car|玩具汽车|The toy car rolled under the couch.|玩具汽车滚到沙发底下了。
babyshop|train set|玩具火车套装|Let's set up the train set on the floor.|咱们在地板上搭玩具火车轨道吧。
babyshop|action figure|人偶模型|Do the arms on this action figure move?|这个人偶模型的胳膊能动吗？
babyshop|stacking rings|套圈塔|We're missing one of the stacking rings.|套圈塔少了一个圈。
babyshop|spinning top|陀螺|How do you get the spinning top to spin that long?|你怎么让陀螺转那么久的？
babyshop|yo-yo|悠悠球|The string on my yo-yo got tangled.|我的悠悠球绳子缠住了。
babyshop|marbles|玻璃弹珠|We kept our marbles in a jar.|我们把玻璃弹珠装在罐子里。
babyshop|kite|风筝|Is it windy enough to fly a kite?|风够大吗？能放风筝吗？
babyshop|bubble wand|吹泡泡棒|Dip the bubble wand in the little bottle.|把吹泡泡棒伸到小瓶子里蘸一下。
babyshop|kaleidoscope|万花筒|Turn the kaleidoscope and watch the colors change.|转一转万花筒，看看颜色怎么变。
#petgoods
petshop|dog crate|狗笼|Will this dog crate fit in the back of my car?|这个狗笼放得进我的车后厢吗？
petshop|kennel|狗屋|Is that kennel meant for outdoor use?|那个狗屋是放在室外用的吗？|kennel 也可指寄养狗的地方，美国家用小狗屋还常叫 doghouse。
petshop|dog bed|狗窝|Does the dog bed have a washable cover?|这个狗窝的外套能拆洗吗？
petshop|litter box|猫砂盆|The litter box is in the laundry room.|猫砂盆在洗衣房。
petshop|cat litter|猫砂|We're almost out of cat litter.|猫砂快用完了。
petshop|litter scoop|猫砂铲|Where do you keep the litter scoop?|你把猫砂铲放在哪儿？
petshop|cat tree|猫爬架|How tall is this cat tree once it's put together?|这个猫爬架装好以后有多高？
petshop|scratching post|猫抓柱|Our cat finally started using the scratching post.|我家猫终于开始用猫抓柱了。
petshop|pet gate|宠物围栏|Will this pet gate fit a wide doorway?|这个宠物围栏适合宽门口吗？
petshop|leash|牵引绳|Could you hold the leash for a second?|能帮忙拿一下牵引绳吗？|英国遛狗时也常把牵引绳叫 lead。
petshop|dog tag|宠物身份牌|Can you put my phone number on the dog tag?|能把我的电话号码刻在狗牌上吗？
petshop|harness|胸背带|Can I try this harness on my dog?|我能给狗试一下这件胸背带吗？
petshop|muzzle|嘴套|Do you have this muzzle in another size?|这款嘴套有别的尺寸吗？
petshop|flea comb|除蚤梳|Is this a flea comb or a regular comb?|这是除蚤梳还是普通梳子？
petshop|pet brush|宠物毛刷|Which pet brush would you recommend for a long-haired cat?|长毛猫你推荐哪种宠物毛刷？
petshop|poop bag|拾便袋|Do you have an extra poop bag?|你有多余的拾便袋吗？
petshop|puppy pad|宠物尿垫|How many puppy pads are in this pack?|这包宠物尿垫有多少片？
petshop|recovery cone|宠物防舔圈|My dog keeps bumping into things with the recovery cone on.|我的狗戴上防舔圈就老撞到东西。|口语中常简称 the cone。
petshop|kibble|宠物干粮|Do you sell this kibble in a smaller bag?|这款宠物干粮有小袋装吗？
petshop|chew toy|磨牙玩具|How long did that chew toy last?|那个磨牙玩具用了多久？
petshop|cat wand|逗猫棒|The kitten loves chasing the cat wand.|小猫特别爱追逗猫棒。
petshop|catnip|猫薄荷|Is there catnip inside this toy?|这个玩具里有猫薄荷吗？
petshop|food bowl|宠物食盆|Can this food bowl go in the dishwasher?|这个宠物食盆能放进洗碗机吗？
petshop|fish food|鱼食|Do you have fish food in flakes?|你们有薄片状的鱼食吗？
petshop|birdcage|鸟笼|Does the birdcage come with a perch?|这个鸟笼配栖木吗？
#parkday
petshop|dog|狗|Is it okay if I pet your dog?|我可以摸摸你的狗吗？|pet 作动词时指轻轻抚摸动物。
petshop|cat|猫|Our cat likes to sit by the window.|我家猫喜欢坐在窗边。
petshop|puppy|小狗|How old is your puppy?|你家小狗多大了？
petshop|kitten|小猫|We adopted a kitten last weekend.|我们上周末领养了一只小猫。
petshop|hamster|仓鼠|Our hamster comes out at night.|我家的仓鼠晚上才出来。
petshop|rabbit|兔子|Is that a rabbit under the bench?|长椅下面那是一只兔子吗？
petshop|guinea pig|豚鼠|What's your guinea pig's name?|你家豚鼠叫什么名字？
petshop|parakeet|长尾小鹦鹉|My parakeet has a bright yellow head.|我养的长尾小鹦鹉脑袋是亮黄色的。
petshop|goldfish|金鱼|Can you spot the goldfish in the pond?|你能找到池塘里的金鱼吗？
petshop|turtle|龟|There's a turtle on that log.|那根木头上趴着一只龟。
petshop|dog biscuit|狗饼干|May I give your dog a dog biscuit?|我可以给你的狗一块狗饼干吗？
petshop|hula hoop|呼啦圈|Can you keep the hula hoop spinning?|你能让呼啦圈一直转吗？
petshop|tricycle|三轮童车|He's learning to pedal his tricycle.|他在学蹬三轮童车。
petshop|wagon|儿童拉车|Can we pull the wagon across the grass?|咱们能拉着小拖车穿过草地吗？
petshop|balance bike|儿童平衡车|Her balance bike doesn't have pedals.|她的平衡车没有脚踏板。
petshop|sand mold|沙滩模具|Can I borrow your sand mold to make a castle?|能借你的沙滩模具做个城堡吗？
petshop|sandbox|沙坑|The kids are playing in the sandbox.|孩子们正在沙坑里玩。
petshop|swing|秋千|Can you give me a push on the swing?|我荡秋千时你能推我一下吗？
petshop|slide|滑梯|It's your turn to go down the slide.|轮到你滑滑梯了。
petshop|seesaw|跷跷板|Want to go on the seesaw with me?|想跟我一起玩跷跷板吗？
petshop|monkey bars|攀爬横梯|Can you make it across the monkey bars?|你能从攀爬横梯这头荡到那头吗？
petshop|trampoline|蹦床|Does the trampoline have a net around it?|蹦床周围有网吗？
petshop|wind-up toy|发条玩具|This wind-up toy doesn't need batteries.|这个发条玩具不用电池。
petshop|toy drum|玩具鼓|Who gave him that toy drum?|谁送了他那个玩具鼓？
petshop|balloon|气球|My balloon floated away.|我的气球飘走了。
#computerkit
onboarding|computer tower|电脑主机箱|The computer tower is under my desk.|电脑主机箱在我的桌子底下。
onboarding|motherboard|主板|Does the motherboard have a spare memory slot?|这块主板还有空闲的内存插槽吗？
onboarding|processor|处理器|Which processor does this laptop use?|这台笔记本用的是什么处理器？
onboarding|RAM module|内存条|Is there room for another RAM module?|还有位置加一根内存条吗？|也常说 a stick of RAM。
onboarding|graphics card|显卡|Does this computer have a dedicated graphics card?|这台电脑有独立显卡吗？
onboarding|hard drive|硬盘|My external hard drive isn't showing up.|电脑上找不到我的移动硬盘。
onboarding|solid-state drive|固态硬盘|Can I upgrade to a solid-state drive?|能升级成固态硬盘吗？|固态硬盘常简称 SSD。
onboarding|cooling fan|散热风扇|The cooling fan gets loud during video calls.|视频通话时散热风扇声音很大。
onboarding|power supply|电源模块|How much would it cost to replace the power supply?|换个电源模块要多少钱？
onboarding|trackpad|触控板|Can I turn off the trackpad when I use a mouse?|用鼠标时能关掉触控板吗？
onboarding|space bar|空格键|My space bar keeps sticking.|我的空格键老卡住。
onboarding|mouse wheel|鼠标滚轮|The mouse wheel won't scroll down.|鼠标滚轮没法往下滚了。
onboarding|wrist rest|腕托|Do you have a wrist rest for this keyboard?|有没有配这款键盘的腕托？
onboarding|docking station|扩展坞|Can I connect two monitors to this docking station?|这个扩展坞能接两台显示器吗？
onboarding|charging dock|充电底座|Did I leave my phone on the charging dock?|我是不是把手机落在充电底座上了？
apps|modem|调制解调器|Is the modem included in the monthly fee?|月费里包含调制解调器的费用吗？
onboarding|network switch|网络交换机|We need a network switch with more ports.|我们需要一台端口更多的网络交换机。
onboarding|Ethernet cable|网线|Could I borrow a longer Ethernet cable?|能借我一根长一点的网线吗？
onboarding|coaxial cable|同轴电缆|Does the modem come with a coaxial cable?|这个调制解调器配同轴电缆吗？|口语里常简称 coax。
onboarding|adapter plug|转换插头|Do I need an adapter plug for this outlet?|这个插座需要用转换插头吗？
onboarding|USB port|USB 接口|Is there a free USB port on your laptop?|你笔记本上有空闲的USB接口吗？
onboarding|headphone jack|耳机插孔|Does this phone still have a headphone jack?|这款手机还有耳机插孔吗？
onboarding|circuit board|电路板|The repair shop replaced the circuit board.|维修店换了电路板。
onboarding|smart plug|智能插座|Can I control this smart plug from my phone?|我能用手机控制这个智能插座吗？
onboarding|outlet timer|定时插座|I put the desk lamp on an outlet timer.|我给台灯接了个定时插座。
#avstudio
meeting|digital camera|数码相机|Can I borrow your digital camera for the event?|活动时能借用你的数码相机吗？
meeting|instant camera|拍立得相机|Does this instant camera come with film?|这台即时成像相机附带相纸吗？
meeting|action camera|运动相机|Can I mount an action camera on this bike?|这辆自行车能装运动相机吗？
meeting|film camera|胶片相机|My dad still uses a film camera.|我爸现在还用胶片相机。
meeting|drone|无人机|Did you shoot that overhead view with a drone?|那段俯拍是用无人机拍的吗？
meeting|tripod|三脚架|Can you lower the tripod a little?|能把三脚架调低一点吗？
meeting|camera lens|相机镜头|Does this camera lens fit my camera body?|这个镜头适配我的机身吗？
meeting|lens cap|镜头盖|I left the lens cap in my pocket.|我把镜头盖放在口袋里了。
meeting|camera strap|相机背带|Can you shorten the camera strap for me?|能帮我把相机背带调短一点吗？
meeting|film roll|胶卷|Where can I get this film roll developed?|这卷胶卷在哪儿能冲洗？|也常说 a roll of film。
meeting|photo booth strip|大头贴照片条|Can we get another copy of the photo booth strip?|能再印一份大头贴照片条吗？
meeting|flash unit|外置闪光灯|Does the flash unit need separate batteries?|这个外置闪光灯需要单独装电池吗？
meeting|reflector|反光板|Could you hold the reflector a little higher?|能把反光板举高一点吗？
meeting|ring light|环形补光灯|I use a ring light for video calls.|我视频通话时用环形补光灯。
meeting|softbox|柔光箱|Let's put the softbox to the left of the camera.|把柔光箱放在相机左边吧。
meeting|backdrop|摄影背景布|Do you have a plain white backdrop?|你们有纯白的背景布吗？
meeting|gimbal|手持云台|Will this gimbal work with my phone?|这个云台适配我的手机吗？
meeting|teleprompter|提词器|Can you slow down the teleprompter?|能把提词器调慢一点吗？
meeting|microphone stand|麦克风支架|The microphone stand keeps sliding down.|麦克风支架老是往下滑。
conference|lapel mic|领夹麦克风|Could I get a lapel mic instead?|能换成领夹麦克风吗？|现场也可能听到 lav mic，指领夹式麦克风。
meeting|mixing console|调音台|Who's running the mixing console today?|今天谁负责调音台？
meeting|amplifier|功放|Is the amplifier switched on?|功放开了吗？
meeting|subwoofer|低音炮|There's a low hum coming from the subwoofer.|低音炮里传出低沉的嗡嗡声。
meeting|cassette tape|盒式磁带|I found an old cassette tape in a drawer.|我在抽屉里发现了一盘旧磁带。
meeting|CD player|光盘播放器|Does this car have a CD player?|这辆车有CD播放器吗？
#desktools
class|ink cartridge|墨囊|Which ink cartridges fit this fountain pen?|这支钢笔用哪种墨囊？
class|ink bottle|墨水瓶|The cap on my ink bottle is stuck.|我的墨水瓶盖拧不开了。
class|gel pen|中性笔|Can I borrow a black gel pen?|能借支黑色中性笔吗？
class|ballpoint pen|圆珠笔|This ballpoint pen has run out of ink.|这支圆珠笔没油了。
class|mechanical pencil|自动铅笔|What size lead does this mechanical pencil take?|这支自动铅笔用多粗的笔芯？
class|pencil lead|替换铅芯|Do you have any extra pencil lead?|有多余的铅笔芯吗？
class|pencil grip|握笔器|This pencil grip keeps slipping off.|这个握笔器老往下滑。
class|correction fluid|涂改液|Has the correction fluid dried yet?|涂改液干了吗？
class|staple remover|起钉器|Does anyone have a staple remover?|谁有起钉器？
class|paper fastener|两脚钉|I used a brass paper fastener to hold the pages together.|我用黄铜两脚钉把这几页纸固定在一起。
class|paper cutter|裁纸刀|Where's the paper cutter in this office?|办公室的裁纸刀在哪儿？
class|graph paper|方格纸|Can I get a sheet of graph paper?|能给我一张方格纸吗？
class|loose-leaf paper|活页纸|We need more loose-leaf paper for the binders.|活页夹得再添点活页纸。
class|construction paper|彩色卡纸|Do you have blue construction paper?|有蓝色的手工卡纸吗？
class|tracing paper|描图纸|I put tracing paper over the drawing.|我把描图纸盖在图上。
class|graphing calculator|图形计算器|Can I use a graphing calculator on the test?|考试可以用图形计算器吗？
class|compass|圆规|I need a compass to draw a circle.|我需要圆规画个圆。|在文具店里 compass 可以指圆规，在户外也可以指指南针。
class|protractor|量角器|Can I borrow your protractor to measure this angle?|能借你的量角器量一下这个角吗？
class|set square|三角尺|Use a set square to draw a right angle.|用三角尺画一个直角。
class|stencil|镂空模板|Do you have a stencil with different shapes?|有带不同形状的镂空模板吗？
class|index tab|索引贴|I marked the page with an index tab.|我在那一页贴了索引贴。
class|file divider|分隔页|Put a file divider between the two sections.|在这两部分之间放一张分隔页。
class|bookmark|书签|I left my bookmark in the library book.|我把书签落在图书馆借的书里了。
class|chalk|粉笔|We're out of chalk in this classroom.|这间教室没粉笔了。
class|hourglass|沙漏|Flip the hourglass over when you're ready.|准备好了就把沙漏倒过来。
#workdevices
onboarding|SIM ejector tool|取卡针|Does anyone have a SIM ejector tool?|谁有取卡针？
onboarding|phone grip|手机指环扣|My phone grip came off the case.|手机指环扣从壳上掉下来了。
onboarding|selfie stick|自拍杆|Could you fold up the selfie stick?|能把自拍杆收起来吗？
onboarding|fitness tracker|运动手环|My fitness tracker isn't syncing with my phone.|我的运动手环和手机同步不了。
onboarding|digital photo frame|电子相框|Can I send pictures to this digital photo frame from my phone?|我能从手机往这个电子相框里发照片吗？
conference|podium|讲台|I left my notes on the podium.|我把讲稿落在讲台上了。
onboarding|projector screen|投影幕|Can you pull down the projector screen?|能把投影幕拉下来吗？
conference|laser pointer|激光笔|The laser pointer needs a new battery.|激光笔该换电池了。
onboarding|flip chart|挂纸板|Let's write everyone's ideas on the flip chart.|把大家的想法写到挂纸板上吧。
onboarding|nameplate|姓名牌|My name is spelled wrong on the nameplate.|桌牌上我的名字拼错了。
onboarding|photocopier|复印机|The photocopier is out of paper.|复印机没纸了。|办公室里常直接说 the copier。
onboarding|shredder|碎纸机|The shredder is jammed again.|碎纸机又卡纸了。
onboarding|laminator|塑封机|Is the laminator warmed up yet?|塑封机预热好了吗？
onboarding|time clock|打卡机|The time clock didn't register my punch.|打卡机没记上我这次打卡。
onboarding|desk calendar|台历|I'll mark the deadline on my desk calendar.|我把截止日期标在台历上。
conference|business card|名片|May I have your business card?|能给我一张您的名片吗？
onboarding|rubber stamp|橡皮印章|Do we have a rubber stamp for incoming mail?|我们有收件用的橡皮印章吗？
onboarding|ink pad|印台|The ink pad has dried out.|印台干了。
onboarding|portable radio|便携收音机|Does this portable radio run on batteries?|这台便携收音机用电池吗？
cash|receipt printer|凭条打印机|The receipt printer needs a new roll of paper.|小票打印机要换一卷纸。
onboarding|self-checkout kiosk|自助结账机|The self-checkout kiosk won't scan this item.|自助结账机扫不出这件商品。
onboarding|battery charger|电池充电器|Can I borrow your battery charger overnight?|能借你的电池充电器用一晚吗？
onboarding|alligator clip|鳄鱼夹|I need a pair of small alligator clips.|我需要一对小鳄鱼夹。
onboarding|LED|发光二极管|The green LED is blinking.|绿色指示灯在闪。|LED 在电子设备里指发光二极管，按字母逐个读。
onboarding|battery holder|电池座|One of the springs in the battery holder is loose.|电池座里有根弹簧松了。
#courts
gymvisit|basketball hoop|篮球筐|Can you lower the basketball hoop for the kids?|能把篮球筐调低点，方便孩子们投篮吗？
gymvisit|backboard|篮板|The ball bounced off the backboard.|球撞到篮板弹了回来。
gymvisit|scoreboard|计分牌|What's the score? I can't see the scoreboard.|比分多少了？我看不见计分牌。
gymvisit|whistle|哨子|I didn't hear the referee's whistle.|我没听见裁判的哨声。
gymvisit|soccer goal|足球门|Let's meet behind the soccer goal.|咱们在足球门后面碰头吧。
gymvisit|shin guards|护胫板|Do you sell shin guards in kids' sizes?|你们有儿童尺码的护胫板吗？
gymvisit|goalkeeper gloves|守门员手套|Can I try on these goalkeeper gloves?|我能试戴这副守门员手套吗？
gymvisit|cleats|钉鞋|Are these cleats for grass or turf?|这双钉鞋适合天然草地还是人造草地？|美式英语里足球钉鞋常叫 soccer cleats，英国常说 football boots。
gymvisit|baseball|棒球|Can you toss me that baseball?|能把那个棒球扔给我吗？
gymvisit|batting helmet|击球头盔|This batting helmet is a little loose.|这顶击球头盔有点松。
gymvisit|home plate|本垒板|Our seats are right behind home plate.|我们的座位就在本垒板后面。
gymvisit|softball|垒球|Is that a baseball or a softball?|那是棒球还是垒球？
gymvisit|football helmet|橄榄球头盔|Where can I pick up my football helmet?|我在哪儿领美式橄榄球头盔？
gymvisit|shoulder pads|护肩|Can you help me adjust my shoulder pads?|能帮我调一下护肩吗？
gymvisit|rugby ball|英式橄榄球|Who brought the rugby ball?|谁带了英式橄榄球？
gymvisit|tennis racket|网球拍|Can I rent a tennis racket here?|这里能租网球拍吗？
gymvisit|tennis net|网球网|The tennis net is sagging in the middle.|网球网中间有点下垂。
gymvisit|table tennis paddle|乒乓球拍|Can I borrow a table tennis paddle?|我能借个乒乓球拍吗？
gymvisit|ping-pong ball|乒乓球|The ping-pong ball rolled under the bench.|乒乓球滚到长凳下面了。
gymvisit|volleyball|排球|Does anyone have a volleyball we can use?|谁有排球可以借我们用一下吗？
gymvisit|pickleball paddle|匹克球拍|Which pickleball paddle would you recommend for a beginner?|你推荐新手用哪款匹克球拍？
gymvisit|squash racket|壁球拍|Can I get my squash racket restrung here?|这里能给壁球拍重新穿线吗？
gymvisit|golf club|高尔夫球杆|Can I rent a set of golf clubs?|我能租一套高尔夫球杆吗？
gymvisit|golf ball|高尔夫球|Did you see where my golf ball landed?|你看见我的高尔夫球落在哪儿了吗？
gymvisit|golf tee|高尔夫球座|Do you have a spare golf tee?|你有多余的高尔夫球座吗？
#training
gymvisit|barbell|杠铃|How much does the barbell weigh on its own?|这根杠铃杆本身有多重？
gymvisit|weight plate|杠铃片|Are you still using these weight plates?|这些杠铃片你还在用吗？
gymvisit|weight bench|举重凳|Can I use this weight bench when you're done?|你用完以后我可以用这张举重凳吗？
gymvisit|squat rack|深蹲架|How many sets do you have left on the squat rack?|这个深蹲架你还要用几组？|在健身房问 How many sets do you have left? 就是在问对方还要练几组。
gymvisit|pull-up bar|引体向上杆|Is there a pull-up bar in this gym?|这个健身房有引体向上杆吗？
gymvisit|resistance band|弹力带|Do you have a lighter resistance band?|有没有阻力小一点的弹力带？
gymvisit|medicine ball|健身实心球|Which medicine ball is the lightest?|哪个健身实心球最轻？
gymvisit|exercise ball|瑜伽球|Can I borrow an exercise ball for class?|我能借个瑜伽球上课吗？
clubs|treadmill|跑步机|Is there a time limit on the treadmill?|跑步机有使用时限吗？
gymvisit|elliptical|椭圆机|Is anyone using this elliptical?|这台椭圆机有人用吗？
gymvisit|stationary bike|健身单车|How do I adjust the seat on this stationary bike?|这台健身单车的座椅怎么调？
gymvisit|rowing machine|划船机|Is the rowing machine out of order?|这台划船机坏了吗？
gymvisit|stair climber|登阶机|Where's the stair climber?|登阶机在哪儿？
gymvisit|foam roller|泡沫轴|Do you keep the foam rollers by the mats?|泡沫轴是放在垫子旁边吗？
gymvisit|yoga block|瑜伽砖|Will we need one yoga block or two?|我们要用一块还是两块瑜伽砖？
gymvisit|ankle weights|负重脚环|Are these ankle weights sold in pairs?|这种负重脚环是成对卖的吗？
gymvisit|punching bag|拳击沙袋|Can I use the punching bag after class?|下课后我能用拳击沙袋吗？
gymvisit|wrestling mat|摔跤垫|Where do we put the wrestling mats after practice?|训练完把摔跤垫放在哪儿？
gymvisit|baton|接力棒|I dropped the baton on the last leg of the relay.|我在接力赛最后一棒掉棒了。|leg 在接力赛里指一段赛程。
gymvisit|hurdle|跨栏架|How high is this hurdle?|这个栏架有多高？
gymvisit|starting block|起跑器|Can I move my starting blocks back a bit?|我能把起跑器往后挪一点吗？
gymvisit|balance beam|平衡木|She did her routine on the balance beam.|她在平衡木上完成了整套动作。
gymvisit|gymnastic rings|吊环|Can you lower the gymnastic rings?|能把吊环放低一点吗？
gymvisit|discus|铁饼|How far did he throw the discus?|他把铁饼扔了多远？
gymvisit|vaulting horse|跳马|Where do we store the vaulting horse?|跳马器械平时收在哪儿？
#winterplay
gymvisit|skis|双板滑雪板|Can I rent skis for half a day?|双板能租半天吗？
gymvisit|ski poles|滑雪杖|Does the rental include ski poles?|租金包含滑雪杖吗？
gymvisit|ski boots|滑雪靴|These ski boots pinch my toes.|这双滑雪靴挤脚趾。
gymvisit|ski goggles|滑雪镜|My ski goggles keep fogging up.|我的滑雪镜老是起雾。
gymvisit|snowboard|单板滑雪板|Can I swap these skis for a snowboard?|我能把这副双板换成单板吗？
gymvisit|sled|雪橇|Can we take the sled down that hill?|咱们能坐雪橇从那个坡滑下去吗？
gymvisit|snowshoes|雪地鞋|Where can we rent snowshoes for the trail?|走这条雪道穿的雪地鞋在哪儿能租到？
gymvisit|ice skates|冰鞋|Can I try these ice skates in a size eight?|我能试试这款八码的冰鞋吗？
gymvisit|hockey stick|冰球杆|I left my hockey stick in the locker room.|我的冰球杆落在更衣室了。
gymvisit|hockey puck|冰球|The hockey puck went over the boards.|冰球飞过了场边的挡板。
gymvisit|golf bag|高尔夫球包|Can I leave my golf bag at the front desk?|我能把高尔夫球包存在前台吗？
gymvisit|bowling ball|保龄球|Do you have a lighter bowling ball?|有没有轻一点的保龄球？
gymvisit|bowling pin|保龄球瓶|I only knocked down one bowling pin.|我只打倒了一个保龄球瓶。
gymvisit|pool cue|台球杆|Is there a shorter pool cue?|有短一点的台球杆吗？
gymvisit|pool table|台球桌|Can we book a pool table for an hour?|我们能订一小时台球桌吗？
gymvisit|dartboard|飞镖盘|How far are we supposed to stand from the dartboard?|我们应该站在离飞镖盘多远的地方？
gymvisit|dart|飞镖|One of my darts hit the outer ring.|我的一支飞镖扎中了外圈。
gymvisit|chessboard|国际象棋棋盘|Let's set up the chessboard by the window.|咱们把国际象棋棋盘摆在窗边吧。
gymvisit|pawn|兵棋子|You left your pawn behind.|你落了一颗兵没拿。
gymvisit|dominoes|多米诺骨牌|Who wants to play dominoes?|谁想玩多米诺骨牌？
gymvisit|checkers|西洋跳棋|Do you know how to play checkers?|你会下西洋跳棋吗？|英国常把这种棋叫 draughts。
gymvisit|mahjong tiles|麻将牌|We're missing one of the mahjong tiles.|我们少了一张麻将牌。
gymvisit|bingo card|宾果卡|Where do I get a bingo card?|我在哪儿领宾果卡？
gymvisit|puzzle cube|魔方|How fast can you solve a puzzle cube?|你能多快还原一个魔方？
gymvisit|beanbag|沙包|Try tossing the beanbag through the hole.|试试把沙包从那个洞扔过去。
#backcountry
hobby|tent pole|帐篷杆|One of the tent poles is bent.|有根帐篷杆弯了。
hobby|tent peg|地钉|We're missing two tent pegs.|我们少了两根地钉。|在美国户外用品店也常说 tent stakes。
hobby|rainfly|帐篷外帐|Does the tent come with a rainfly?|这顶帐篷配防雨外帐吗？
hobby|groundsheet|帐篷地布|Is the groundsheet sold separately?|帐篷地布要单买吗？
bedtime|air mattress|充气床垫|The air mattress went flat overnight.|充气床垫睡了一夜就瘪了。
hobby|sleeping pad|防潮睡垫|Does this sleeping pad roll up small enough for my backpack?|这块睡垫卷起来能塞进我的背包吗？
campsite|camping stove|露营炉|Do you rent camping stoves?|你们出租露营炉吗？
campsite|mess kit|野餐餐具套装|Does this mess kit include a cup?|这套野餐餐具有杯子吗？
campsite|canteen|军用水壶|Where can I fill up my canteen?|我在哪儿能把水壶灌满？
campsite|hydration pack|水袋背包|How much water does this hydration pack hold?|这个水袋背包能装多少水？
campsite|trekking pole|登山杖|Can I adjust the length of this trekking pole?|这根登山杖能调长度吗？
campsite|binoculars|双筒望远镜|Can I borrow your binoculars for a minute?|能借你的双筒望远镜看一下吗？
campsite|trail marker|步道标记|I haven't seen a trail marker for a while.|我好一会儿没看到步道标记了。
campsite|climbing rope|攀岩绳|How long is this climbing rope?|这根攀岩绳有多长？
campsite|climbing harness|攀岩安全带|Is a climbing harness included in the rental?|租金里包含攀岩安全带吗？
campsite|chalk bag|攀岩粉袋|I left my chalk bag at the climbing gym.|我的攀岩粉袋落在攀岩馆了。
campsite|pocketknife|折叠小刀|My pocketknife has a bottle opener.|我的折叠小刀上有个开瓶器。
campsite|firewood|柴火|Does the campground sell firewood?|营地有柴火卖吗？
campsite|bug spray|驱虫喷雾|Did anyone pack bug spray?|有人带驱虫喷雾了吗？
campsite|fire pit|户外火盆|Does each campsite have a fire pit?|每个营位都有火坑吗？
campsite|picnic table|野餐桌|Let's eat at the picnic table by the lake.|咱们去湖边那张野餐桌吃吧。
campsite|pine cone|松果|A pine cone landed on the tent.|一颗松果掉在了帐篷上。
campsite|log|原木|There's a fallen log across the path.|一根倒下的树干横在小路上。
campsite|bark|树皮|The bark is peeling off this tree.|这棵树的树皮在脱落。|这里 bark 是树皮。说狗叫时也会用 bark。
campsite|solar light|太阳能灯|The solar lights come on at dusk.|这些太阳能灯一到黄昏就会亮。
#waterside
campsite|swim cap|泳帽|Do I need a swim cap to use this pool?|进这个泳池要戴泳帽吗？
campsite|swim goggles|泳镜|My swim goggles are leaking.|我的泳镜进水了。
campsite|swim fins|脚蹼|Are these swim fins adjustable?|这副脚蹼能调大小吗？
campsite|diving mask|潜水面镜|Can I try on a smaller diving mask?|我能试试小一号的潜水面镜吗？
campsite|kickboard|浮板|Can I borrow a kickboard from the pool desk?|我能在泳池前台借块浮板吗？
campsite|pool noodle|泡沫浮条|Where do the pool noodles go after class?|下课后泡沫浮条放哪儿？
campsite|beach ball|沙滩球|Could you toss our beach ball back?|能把我们的沙滩球扔回来吗？
campsite|beach umbrella|沙滩伞|How much is it to rent a beach umbrella for the day?|租一把沙滩伞一天多少钱？
campsite|beach chair|沙滩椅|Are the beach chairs included in that price?|这个价格包含沙滩椅吗？
campsite|sandcastle|沙堡|The waves washed away our sandcastle.|海浪冲走了我们堆的沙堡。
campsite|seashell|贝壳|Look at the pattern on this seashell.|看看这个贝壳上的花纹。
campsite|driftwood|浮木|There's a lot of driftwood on the beach today.|今天海滩上有很多浮木。
campsite|fishing reel|渔线轮|The handle on my fishing reel is loose.|我的渔线轮手柄松了。
campsite|fishing line|鱼线|My fishing line got tangled.|我的鱼线缠住了。
campsite|fishing hook|鱼钩|Do you sell fishing hooks in smaller sizes?|你们有小一号的鱼钩吗？
campsite|lure|拟饵|What kind of lure is that?|那是哪种拟饵？
campsite|bobber|鱼漂|I can't see my bobber in the glare.|水面反光，我看不清鱼漂。
campsite|landing net|抄网|Could you pass me the landing net?|能把抄网递给我吗？
campsite|waders|涉水裤|Do you rent waders here?|这里出租涉水裤吗？
campsite|bait|鱼饵|Where's the nearest bait shop?|最近的鱼饵店在哪儿？
campsite|reed|芦苇|There's a duck hiding in the reeds.|芦苇丛里藏着一只鸭子。
campsite|cattail|香蒲|Those brown spikes are cattails.|那些长着棕色棒状花穗的是香蒲。
campsite|acorn|橡子|I found an acorn under the oak tree.|我在橡树下捡到一颗橡子。
campsite|fern|蕨类植物|There's a fern growing between the rocks.|石缝里长着一株蕨类植物。
campsite|moss|苔藓|The rocks by the creek are covered in moss.|溪边的石头上长满了苔藓。
#atdiner
diner|menu|菜单|Could we see the kids' menu?|能给我们看看儿童菜单吗？
diner|menu board|点餐牌|I can't read the menu board from back here.|我站在后面看不清点餐牌。
diner|reservation sign|预订桌牌|There's a reservation sign on that table.|那张桌上有个预订牌。
diner|table number|桌号牌|What's our table number?|我们是几号桌？
diner|restaurant pager|取餐呼叫器|The restaurant pager just buzzed. Our table's ready.|餐厅的呼叫器振动了，轮到我们入座了。
diner|check holder|账单夹|I left my card in the check holder.|我的卡落在账单夹里了。
diner|pizza box|披萨盒|Can I get a smaller pizza box for the leftovers?|能给我个小一点的披萨盒打包剩下的吗？
diner|wine list|酒单|Could we have the wine list, please?|能给我们看看酒单吗？
diner|chafing dish|自助餐保温炉|What's in the last chafing dish?|最后那个保温餐炉里是什么菜？
diner|salad bar|沙拉台|Is the salad bar included in the price?|这个价格包含自助沙拉吗？
diner|sneeze guard|食物防护罩|The plates are right next to the sneeze guard.|盘子就在食物防护罩旁边。|自助餐台上挡飞沫的透明罩常叫 sneeze guard。
diner|soup kettle|保温汤桶|Is there any soup left in the soup kettle?|保温汤桶里还有汤吗？
diner|coffee urn|大容量咖啡桶|Which coffee urn has the decaf?|哪个咖啡桶里是低因咖啡？
diner|breakfast burrito|早餐卷饼|Can I get a breakfast burrito without cheese?|能给我来个不加奶酪的早餐卷饼吗？
diner|eggs Benedict|班尼迪克蛋|I'll have the eggs Benedict with the sauce on the side.|我要班尼迪克蛋，酱汁另放。
diner|hard-boiled egg|水煮蛋|Could I get a hard-boiled egg with my salad?|我的沙拉能配个全熟水煮蛋吗？
diner|fried egg|煎蛋|Can you put a fried egg on top?|上面能加个煎蛋吗？
diner|avocado toast|牛油果吐司|Does the avocado toast come with anything else?|牛油果吐司还配别的吗？
diner|breakfast sausage|早餐肠|Do you have chicken breakfast sausage?|你们有鸡肉早餐肠吗？
diner|biscuits and gravy|美式松饼配肉汁|Is that a full order of biscuits and gravy?|那是一整份美式松饼配肉汁吗？|美国这里的 biscuits 是咸口松软的小圆饼，英式英语中的 biscuits 常指饼干。
diner|crab cakes|蟹肉饼|How many crab cakes come in an order?|一份有几个蟹肉饼？
diner|clam chowder|蛤蜊浓汤|I'd like a cup of clam chowder, please.|请来一小杯蛤蜊浓汤。|美式餐厅点汤常选 cup 或 bowl，前者通常是小份。
diner|fish sticks|鱼条|Are the fish sticks on the kids' menu?|儿童菜单上有炸鱼条吗？
diner|fish tacos|鱼肉塔可|Can I mix and match the fish tacos?|一份鱼肉塔可里能搭配不同口味吗？
diner|lobster roll|龙虾卷|Is the lobster roll served warm or cold?|龙虾卷是热的还是冷的？
#mains
diner|shrimp cocktail|鸡尾酒虾|Let's split a shrimp cocktail to start.|我们先点份鸡尾酒虾分着吃吧。
diner|grilled salmon|烤三文鱼|What sides come with the grilled salmon?|烤三文鱼配什么菜？
diner|tuna sandwich|金枪鱼三明治|Could you toast the bread for my tuna sandwich?|我的金枪鱼三明治能把面包烤一下吗？
diner|seafood platter|海鲜拼盘|Is the seafood platter enough for two?|这份海鲜拼盘够两个人吃吗？
diner|paella|西班牙海鲜饭|How long does the paella take?|西班牙海鲜饭要等多久？
diner|chicken tenders|鸡柳|Do the chicken tenders come with a dipping sauce?|鸡柳配蘸酱吗？
diner|rotisserie chicken|旋转烤鸡|Can I get half a rotisserie chicken?|旋转烤鸡能买半只吗？
diner|barbecue ribs|烤肋排|Can we get a half rack of barbecue ribs?|能给我们来半扇烤肋排吗？
diner|pulled pork|手撕猪肉|I'd like the pulled pork on a bun.|我想要手撕猪肉夹面包。
diner|meatloaf|烤肉糜卷|Is there pork in the meatloaf?|这份烤肉糜卷里有猪肉吗？
diner|pot roast|慢炖牛肉|Is the pot roast today's special?|今天的特餐是慢炖牛肉吗？
diner|chili con carne|辣味炖肉|Does your chili con carne have beans in it?|你们的辣味炖肉里有豆子吗？
diner|shepherd's pie|牧羊人派|Is the shepherd's pie made with lamb?|这份牧羊人派用的是羊肉吗？
diner|beef stew|炖牛肉块|Can I get some bread with my beef stew?|能给我的炖牛肉配点面包吗？
diner|falafel|炸豆丸子|Can I get the falafel in a wrap?|炸豆丸子能做成卷饼吗？
diner|guacamole|鳄梨酱|Is there an extra charge for guacamole?|加鳄梨酱要另外收费吗？
diner|potato salad|土豆沙拉|Can I swap the fries for potato salad?|我能把薯条换成土豆沙拉吗？
diner|Greek salad|希腊沙拉|Please leave the olives off the Greek salad.|希腊沙拉请别放橄榄。
diner|bruschetta|意式烤面包片|How many pieces of bruschetta do we get?|这份意式烤面包片有几片？
diner|mozzarella sticks|炸芝士条|Could we get extra sauce for the mozzarella sticks?|炸芝士条能多配点酱吗？
diner|risotto|意大利烩饭|Is the mushroom risotto made with vegetable stock?|蘑菇烩饭是用蔬菜高汤做的吗？
diner|gnocchi|意式土豆团子|What sauce comes with the gnocchi?|意式土豆团子配什么酱？
diner|summer roll|越南生春卷|Does the summer roll have shrimp in it?|越南生春卷里有虾吗？
diner|samosa|咖喱角|Is the samosa filled with potatoes?|这个咖喱角是土豆馅的吗？
diner|biryani|印度香饭|Could we share a chicken biryani?|我们可以分着吃一份鸡肉香饭吗？
#dimsum
diner|soup dumplings|小笼包|Do the soup dumplings come in baskets of six?|小笼包是一笼六个吗？
diner|potstickers|锅贴|Could we get an order of pork potstickers?|能给我们来份猪肉锅贴吗？
diner|shrimp dumplings|虾饺|Have the shrimp dumplings come out yet?|虾饺出笼了吗？|点心菜单上也常写 har gow。
diner|siu mai|烧卖|Is the siu mai made with pork and shrimp?|烧卖是猪肉虾仁馅的吗？
diner|rice noodle rolls|肠粉|I'd like the rice noodle rolls with beef.|我要牛肉肠粉。
diner|egg tart|蛋挞|Could you box up two egg tarts for me?|能给我打包两个蛋挞吗？
diner|sesame balls|芝麻球|What's inside the sesame balls?|芝麻球里是什么馅？
diner|turnip cake|萝卜糕|Can you pan-fry the turnip cake until it's crispy?|萝卜糕能煎得脆一点吗？
diner|sticky rice dumpling|粽子|Is this sticky rice dumpling sweet or savory?|这个粽子是甜的还是咸的？|介绍粽子也可以直接用 zongzi，再补一句 wrapped in leaves。
diner|mooncake|月饼|Could you cut the mooncake into quarters?|能把月饼切成四等份吗？
diner|roast duck|烤鸭|Can we get a half order of roast duck?|烤鸭能点半份吗？
diner|barbecued pork|叉烧|I'll have the barbecued pork over rice.|我要一份叉烧饭。|在粤菜馆也常听到 char siu。
diner|sweet and sour pork|咕咾肉|Could we have the sweet and sour pork without pineapple?|咕咾肉可以不放菠萝吗？
diner|mapo tofu|麻婆豆腐|How spicy is the mapo tofu?|麻婆豆腐有多辣？
diner|kung pao chicken|宫保鸡丁|Does the kung pao chicken come with peanuts?|宫保鸡丁里有花生吗？
diner|tomato and egg stir-fry|番茄炒蛋|I make tomato and egg stir-fry when I'm short on time.|我赶时间时会做番茄炒蛋。
diner|beef noodle soup|牛肉面|Can I get the beef noodle soup with wide noodles?|牛肉面能换成宽面吗？
diner|tea egg|茶叶蛋|Could I add a tea egg to that?|能再加个茶叶蛋吗？
diner|steamed egg|蒸蛋|Does the steamed egg have anything on top?|蒸蛋上面有配料吗？
diner|pickled mustard greens|酸菜|Could you put the pickled mustard greens in a separate bowl?|能把酸菜单独放在小碗里吗？
diner|sashimi|刺身|Can we order the sashimi by the piece?|刺身可以按片点吗？
diner|udon|乌冬面|Do you have udon in a smaller size?|乌冬面有小份的吗？
diner|soba|荞麦面|Can I get the soba served cold?|荞麦面能做成凉的吗？
diner|pork cutlet|炸猪排|Does the pork cutlet come with shredded cabbage?|炸猪排配卷心菜丝吗？
diner|octopus balls|章鱼烧|How many octopus balls are in a tray?|一盒有几个章鱼烧？|菜单上常写 takoyaki。
#dessertcase
diner|mochi|麻糬|What flavors of mochi do you have?|麻糬有哪些口味？
diner|pad thai|泰式炒河粉|Can I get pad thai with tofu instead of shrimp?|泰式炒河粉里的虾能换成豆腐吗？
diner|pecan pie|碧根果派|Can I get a slice of pecan pie to go?|能给我打包一块碧根果派吗？
diner|pumpkin pie|南瓜派|Is pumpkin pie still on the menu?|现在还有南瓜派吗？
diner|lemon bar|柠檬方糕|How tart is the lemon bar?|这块柠檬方糕有多酸？
diner|carrot cake|胡萝卜蛋糕|Does your carrot cake have walnuts in it?|你们的胡萝卜蛋糕里有核桃吗？
diner|sponge cake|海绵蛋糕|Is this a sponge cake or a cheesecake?|这是海绵蛋糕还是芝士蛋糕？
diner|pound cake|磅蛋糕|Could you cut me a thin slice of pound cake?|能给我切一薄片磅蛋糕吗？
diner|fruitcake|果干蛋糕|We brought a fruitcake to the party.|我们带了个果干蛋糕去聚会。
diner|éclair|闪电泡芙|What's the éclair filled with?|这个闪电泡芙里是什么馅？
diner|cream puff|奶油泡芙|Can you pack the cream puffs separately?|奶油泡芙能分开装吗？
diner|macarons|马卡龙|Can I pick six different macarons for the box?|这盒马卡龙可以挑六种不同的口味吗？
diner|tiramisu|提拉米苏|Does the tiramisu contain alcohol?|提拉米苏里有酒吗？
diner|churros|西班牙油条|Do the churros come with chocolate sauce?|西班牙油条配巧克力酱吗？
diner|baklava|果仁蜜饼|I'd like a small piece of baklava.|我想要一小块果仁蜜饼。
diner|bread pudding|面包布丁|Is the bread pudding served warm?|面包布丁是热着上的吗？
diner|rice pudding|米布丁|Could I get some cinnamon on my rice pudding?|我的米布丁能撒点肉桂粉吗？
diner|crème brûlée|焦糖炖蛋|Let's share a crème brûlée.|咱们分一份焦糖炖蛋吧。
diner|gelatin dessert|果冻|What flavor is the gelatin dessert?|这个果冻是什么口味的？
diner|sundae|圣代|Can you make the sundae without nuts?|圣代可以不放坚果吗？
diner|ice cream sandwich|冰淇淋三明治|My ice cream sandwich is melting.|我的冰淇淋三明治快化了。
coffee|sorbet|雪葩|What flavors of sorbet do you have today?|今天的雪葩有什么口味？
diner|frozen yogurt|冻酸奶|Is the frozen yogurt priced by weight?|冻酸奶是称重计价吗？
diner|shaved ice|刨冰|Can I get two flavors on the shaved ice?|刨冰可以选两种口味吗？
diner|sprinkles|彩色糖针|Could I get rainbow sprinkles on top?|上面能撒点彩色糖针吗？
#storefront
retail|checkout counter|收银台|Is that checkout counter open?|那个收银台开着吗？
retail|checkout divider|结账分隔棒|Could you pass me the checkout divider?|能把结账分隔棒递给我吗？
retail|security tag|防盗扣|The security tag is still on my jacket.|我夹克上的防盗扣还没取下来。
retail|shelf label|货架标签|The shelf label showed a lower price.|货架标签上的价格更低。
produce|coupon|优惠券|Can I use this coupon on sale items?|打折商品可以用这张优惠券吗？
retail|gift card|礼品卡|Could you check the balance on this gift card?|能帮我查一下这张礼品卡的余额吗？
produce|loyalty card|会员卡|Can you look up my loyalty card by phone number?|能用手机号查到我的会员卡吗？
retail|store flyer|商店传单|I saw this deal in your store flyer.|我在你们的商店传单上看到了这个优惠。
retail|mannequin|服装模特道具|Do you have the jacket on that mannequin in a medium?|模特身上那件夹克有中码吗？
retail|display rack|陈列架|There's another size on the display rack.|陈列架上还有别的尺码。
retail|freezer case|冷冻展示柜|The frozen dumplings are in the last freezer case.|速冻饺子在最后一个冷柜里。
retail|banner|横幅|The banner says the sale ends today.|横幅上说促销今天结束。
retail|awning|遮阳篷|I'll wait under the striped awning.|我在条纹遮阳篷下面等。
retail|shop sign|店铺招牌|Look for the shop sign with a loaf of bread on it.|找一下画着面包的店铺招牌。
retail|sandwich board|人字广告牌|The lunch specials are on the sandwich board outside.|午餐特价菜写在门外的人字广告牌上。|sandwich board 这里指两面都可以写字的广告牌。
retail|greeting card|贺卡|Do you sell greeting cards near the register?|收银台附近有贺卡卖吗？
retail|wrapping paper|礼品包装纸|Is there enough wrapping paper for this box?|包装纸够包这个盒子吗？
retail|gift bow|礼物蝴蝶结|Can you add a gift bow?|可以加个礼物蝴蝶结吗？
retail|gift tag|礼物标签|Can I write a message on the gift tag?|我能在礼物标签上写句话吗？
retail|birthday candle|生日蜡烛|I forgot to buy birthday candles.|我忘了买生日蜡烛。
retail|cake topper|蛋糕插牌|Is the cake topper included in the price?|价格里包含蛋糕插牌吗？
diner|wafer|威化饼|Could I get an extra wafer with my ice cream?|我的冰淇淋能多配一片威化饼吗？
diner|fortune cookie|幸运饼干|What does your fortune cookie say?|你的幸运饼干里写的是什么？
diner|fudge|软巧克力糖|Can I sample the chocolate fudge?|我能尝尝巧克力软糖吗？
diner|granola bar|谷物棒|Is this granola bar sold individually?|这个谷物棒可以单买吗？
#paydesk
cash|check|支票|Would you like to cash this check?|您要把这张支票兑现吗？|美国英语里银行的支票和餐馆的账单都可以叫 check。
cash|deposit slip|存款单|Where can I get a deposit slip?|我在哪儿能拿到存款单？
apps|debit card|借记卡|Can I pay with a debit card?|能用借记卡付款吗？
cash|piggy bank|存钱罐|I put my spare change in a piggy bank.|我把零钱放进存钱罐。
cash|penny|一美分硬币|I'm one penny short.|我还差一美分。
cash|nickel|五美分硬币|Have you got a nickel?|你有一枚五美分硬币吗？
cash|dime|十美分硬币|I found a dime in my pocket.|我在口袋里发现一枚十美分硬币。
cash|quarter|二十五美分硬币|Can I get four quarters for a dollar?|我能用一美元换四枚二十五美分硬币吗？
cash|coin roll|硬币卷|Can I get a coin roll with ten dollars in quarters?|可以给我一卷总值十美元的二十五美分硬币吗？
lease|money order|汇票|Where can I buy a money order?|我能在哪儿买汇票？
lease|bank statement|银行对账单|Can I get a printed copy of my bank statement?|能给我打印一份银行对账单吗？
cash|safe deposit box|银行保管箱|Do you have any small safe deposit boxes available?|还有空的小号银行保管箱吗？
porch|postcard|明信片|How much is it to mail this postcard?|寄这张明信片多少钱？
home|packing slip|装箱单|The packing slip lists three items, but I only got two.|装箱单上写着三件，我只收到两件。
home|shipping label|快递面单|Can you print the return shipping label for me?|能帮我打印退货面单吗？
home|moving blanket|搬家保护毯|We wrapped the table in a moving blanket.|我们用搬家保护毯把桌子裹了起来。
home|shrink wrap|热缩膜|Is there any shrink wrap left?|还剩热缩膜吗？
retail|invitation|请柬|Did you get the invitation in the mail?|你收到邮寄的请柬了吗？
retail|piñata|彩罐|Does the piñata come filled with candy?|这个彩罐里面已经装好糖了吗？
retail|bouquet|花束|Can you put together a bouquet for around thirty dollars?|能帮我搭一束三十美元左右的花吗？
retail|corsage|胸花或腕花|Do I need to order the corsage in advance?|我需要提前订腕花吗？
retail|wedding ring|婚戒|Could you resize my wedding ring?|能把我的婚戒改一下尺寸吗？
retail|engagement ring|订婚戒指|Does the engagement ring come with a matching band?|这枚订婚戒指有配套的戒圈吗？
retail|guest book|宾客签到簿|Where do we sign the guest book?|我们在哪儿签宾客签到簿？
retail|red envelope|红包|Can I buy a pack of red envelopes?|我能买一包红包吗？
#toolbench
tools|jigsaw|曲线锯|Can I rent a jigsaw for the day?|我能租一天曲线锯吗？|五金店里的 jigsaw 指曲线锯，玩具店里的 jigsaw puzzle 是拼图。
tools|miter saw|斜切锯|Does the miter saw come with a stand?|这台斜切锯带支架吗？
tools|chainsaw|链锯|Is that chainsaw battery-powered?|那台链锯是用电池的吗？
tools|hand plane|木刨|Do you have a smaller hand plane?|有小一点的木刨吗？
tools|chisel|凿子|What width is this chisel?|这把凿子有多宽？
tools|file|锉刀|I'm looking for a flat file for metal.|我想找一把锉金属用的平锉。|在工具箱里 file 指锉刀，在电脑上则是文件。
tools|rasp|粗齿锉|Is that a file or a rasp?|那是普通锉刀还是粗齿锉？
tools|crowbar|撬棍|Has anyone seen the crowbar?|有人看见撬棍了吗？
tools|sledgehammer|大锤|How heavy is this sledgehammer?|这把大锤有多重？
tools|torque wrench|扭矩扳手|Can I borrow your torque wrench?|能借用一下你的扭矩扳手吗？
tools|ratchet|棘轮扳手|Does this socket fit my ratchet?|这个套筒配我的棘轮扳手吗？
tools|hex bit|六角批头|Do you have a four-millimeter hex bit?|你们有四毫米的六角批头吗？
tools|locking pliers|大力钳|Where are the locking pliers?|大力钳放在哪儿了？
tools|wire stripper|剥线钳|Do you have a wire stripper with a built-in cutter?|有带剪线功能的剥线钳吗？
tools|bolt cutters|断线钳|How much is it to rent bolt cutters?|租断线钳多少钱？
tools|tin snips|铁皮剪|Are these tin snips for straight cuts?|这把铁皮剪是用来直剪的吗？
tools|caliper|卡尺|Can I check the diameter with your caliper?|能借你的卡尺量一下直径吗？
tools|stud finder|墙体探测器|I need a stud finder for the wall shelves.|我要装壁架，需要个墙体探测器。|美国家装里 stud 指墙内的竖向龙骨。
tools|laser level|激光水平仪|Does this laser level come with a tripod?|这个激光水平仪带三脚架吗？
tools|plumb bob|线坠|Is that a plumb bob hanging from the string?|绳子上吊着的是线坠吗？
tools|chalk line|墨斗|Where can I get refill chalk for this chalk line?|这个弹线墨斗用的补充粉在哪儿买？
tools|combination square|组合角尺|Can I borrow a combination square to check the angle?|能借把组合角尺量一下角度吗？
tools|multimeter|万用表|Are the test leads included with the multimeter?|万用表附带表笔吗？
tools|voltage tester|测电笔|Is this a non-contact voltage tester?|这是非接触式测电笔吗？
tools|soldering iron|电烙铁|Do you sell replacement tips for this soldering iron?|有这款电烙铁的替换烙铁头吗？
#renovate
paint|solder|焊锡|Do you sell lead-free solder?|有无铅焊锡吗？
paint|paint stirrer|搅漆棒|Could I get a paint stirrer with this can?|买这桶漆能给我根搅漆棒吗？
paint|putty knife|油灰刀|I need a wider putty knife.|我需要宽一点的油灰刀。
paint|wallpaper scraper|墙纸刮刀|Does the wallpaper scraper have a replaceable blade?|这把墙纸刮刀能换刀片吗？
paint|drop cloth|防污罩布|We laid a drop cloth over the floor.|我们在地板上铺了防尘布。
paint|orbital sander|轨道砂光机|What size sanding discs fit this orbital sander?|这台轨道砂光机用多大的砂纸圆片？
paint|heat gun|热风枪|Does this heat gun have different settings?|这把热风枪有不同的档位吗？
paint|glue gun|热熔胶枪|We're out of sticks for the glue gun.|热熔胶枪的胶棒用完了。
paint|tool belt|工具腰带|The tape measure is on my tool belt.|卷尺挂在我的工具腰带上。
paint|face shield|防护面屏|Is there a replacement visor for this face shield?|这种防护面屏有替换面罩吗？
paint|coveralls|连体工作服|Do these coveralls come in a shorter length?|这款连体工作服有短一点的吗？
paint|extension ladder|伸缩梯|Do you deliver extension ladders?|伸缩梯可以送货吗？
paint|scaffolding|脚手架|How long will the scaffolding be up?|脚手架还要搭多久？
paint|shop vacuum|工业吸尘器|Which filter fits this shop vacuum?|这台工业吸尘器用哪种滤芯？|北美口语里也常说 shop vac。
paint|caulk|填缝胶|The caulk around the bathtub is peeling.|浴缸边的填缝胶翘起来了。
tools|lumber|木料|Can you cut the lumber to length here?|你们能把木料按需要的长度切好吗？
tools|plywood|胶合板|I need half a sheet of plywood.|我要半张胶合板。
paint|drywall|石膏板|There's a hole in the drywall behind the door.|门后的石膏板上有个洞。
paint|brick|砖头|Can I buy just a few bricks?|我能只买几块砖吗？
paint|cinder block|空心砌块|How heavy is one cinder block?|一块空心砌块有多重？
paint|cement|水泥|How much does a bag of cement cost?|一袋水泥多少钱？
paint|gravel|碎石|Can you deliver the gravel on Friday?|碎石能周五送到吗？
paint|sand|沙子|Where do you keep the bags of sand?|袋装沙子放在哪儿？
paint|insulation|隔热棉|Does the attic have any insulation?|阁楼有隔热层吗？
paint|roof shingle|屋面瓦|A roof shingle came loose in the storm.|暴风雨把屋顶的一片瓦刮松了。
#fastenfix
tools|anchor bolt|地脚螺栓|Do you have a longer anchor bolt?|有更长一点的地脚螺栓吗？
tools|wall plug|膨胀管|Are these wall plugs included with the shelf?|这些膨胀管是买搁板附送的吗？|在美国，固定在墙里的这种配件也常叫 wall anchors。
tools|wing nut|蝶形螺母|I dropped the wing nut under the workbench.|我把蝶形螺母掉在工作台下面了。
tools|locknut|锁紧螺母|Does this locknut fit the bolt?|这个防松螺母配这根螺栓吗？
bench|washer|垫圈|I'm missing a washer for this bolt.|这根螺栓少了一个垫圈。|五金里的 washer 是垫圈，洗衣房里的 washer 是洗衣机。
tools|eye bolt|吊环螺栓|What size is the opening in this eye bolt?|这个吊环螺栓的孔有多大？
tools|thumbscrew|手拧螺丝|One of the thumbscrews is missing.|少了一颗手拧螺丝。
tools|dowel|木榫|The wooden dowel is stuck in the hole.|木榫卡在孔里了。
tools|bracket|支架|The shelf bracket is bent.|搁板支架弯了。
tools|hose clamp|喉箍|Can I get a smaller hose clamp?|能给我拿个小一号的喉箍吗？
bench|spring|弹簧|The spring popped out when I opened the lid.|我一打开盖子，弹簧就蹦了出来。
tools|chain|链条|Is this chain sold by the foot?|这条链子是按英尺卖吗？
tools|pulley|滑轮|The pulley squeaks when it turns.|滑轮一转就吱吱响。
tools|caster|万向轮|One caster on my chair won't roll.|我椅子上的一个万向轮不转了。
tools|rubber foot|橡胶脚垫|The blender is missing a rubber foot.|搅拌机少了一个橡胶脚垫。
tools|shackle|卸扣|Do you have a replacement pin for this shackle?|这种卸扣有替换销吗？
tools|epoxy|环氧胶|Does this epoxy dry clear?|这种环氧胶干了以后是透明的吗？
wardrobe|sliding door|推拉门|The sliding door keeps coming off the track.|这扇推拉门老是脱轨。
porch|screen door|纱门|There's a tear in the screen door.|纱门破了个口子。
porch|storm door|外层防风门|The storm door won't close all the way.|外面的防风门关不严。
foyer|doorframe|门框|Can you measure the inside of the doorframe?|能量一下门框内侧的尺寸吗？
foyer|door closer|闭门器|The door closer slams the door shut.|闭门器会让门砰地关上。
repair|door latch|门闩|The door latch won't catch.|门闩扣不上。
foyer|threshold|门槛|The rug keeps catching on the threshold.|地毯老是卡在门槛上。
repair|weather stripping|密封条|The weather stripping is coming loose around the door.|门边的密封条松脱了。
#housefix
repair|door sweep|门底挡风条|There's a gap under the door sweep.|门底挡风条下面有条缝。
repair|window screen|纱窗|Could you replace the torn window screen?|能换一下破了的纱窗吗？
repair|window latch|窗扣|The window latch is broken.|窗扣坏了。
parlor|windowsill|窗台|There's water pooling on the windowsill.|窗台上有积水。
repair|window frame|窗框|Cold air is coming in around the window frame.|冷风从窗框周围灌进来。
repair|curtain rod|窗帘杆|Does this curtain rod extend to six feet?|这根窗帘杆能拉到六英尺长吗？
repair|curtain ring|窗帘环|How many curtain rings come in a pack?|一包有几个窗帘环？
repair|curtain tieback|窗帘绑带|I can't find the other curtain tieback.|我找不到另一条窗帘绑带了。
repair|roller shade|卷帘|The roller shade won't roll back up.|卷帘收不上去了。
repair|blackout curtain|遮光帘|Do these blackout curtains come as a pair?|这种遮光窗帘是两片一组卖吗？
repair|skylight|天窗|The skylight leaks when it rains.|下雨时天窗漏水。
repair|thermostat|温控器|Can we turn the thermostat down a couple of degrees?|我们能把温控器调低几度吗？
repair|radiator|暖气片|The radiator in the bedroom is cold.|卧室的暖气片不热。
repair|space heater|便携取暖器|Are space heaters allowed in the building?|楼里允许用便携取暖器吗？
repair|vent cover|风口盖板|The vent cover keeps rattling.|风口盖板一直哗啦响。
repair|circuit breaker|断路器|The circuit breaker keeps tripping.|断路器老是跳闸。
repair|electrical panel|配电箱|Where's the electrical panel for this unit?|这套公寓的配电箱在哪儿？
repair|fuse|保险丝|Is this a blown fuse?|这个保险丝是不是熔断了？
repair|electric meter|电表|I need a photo of the electric meter.|我需要一张电表的照片。
repair|water meter|水表|Could you check the water meter reading?|能帮忙看一下水表读数吗？
repair|gas meter|燃气表|Which gas meter belongs to our apartment?|哪个燃气表是我们这户的？
repair|light fixture|固定灯具|The light fixture above the mirror is flickering.|镜子上方的灯具在闪。
repair|dimmer switch|调光开关|Is this switch a dimmer switch?|这个开关能调节亮度吗？
repair|motion sensor|感应器|The motion sensor isn't picking up any movement.|感应器检测不到移动。
repair|doorbell chime|门铃响铃器|I can barely hear the doorbell chime upstairs.|我在楼上几乎听不见门铃声。
#schoolday
welcome|school uniform|校服|Where do we buy the school uniform?|我们去哪儿买校服？
welcome|combination lock|密码锁|I forgot the code for my combination lock.|我忘了密码锁的密码。
welcome|diploma|毕业证书|When will I get my diploma in the mail?|我的毕业证书什么时候能寄到？
welcome|graduation gown|毕业礼服|Can I rent a graduation gown?|我能租一件毕业礼服吗？
welcome|mortarboard|学位帽|Which side of the mortarboard does the tassel go on?|学位帽上的流苏放哪边？|典礼上常把学位帽和毕业袍合称 cap and gown。
welcome|yearbook|毕业纪念册|Will you sign my yearbook?|你愿意在我的毕业纪念册上签个名吗？
welcome|student ID|学生证|Can I pick up my student ID there too?|我也能在那里领学生证吗？
class|textbook|教科书|Is the older edition of the textbook okay?|课本用旧版可以吗？
welcome|workbook|练习册|Do we write our answers in the workbook?|答案直接写在练习册里吗？
library|dictionary|词典|Can we use a dictionary during the exam?|考试时可以用词典吗？
library|atlas|地图集|Could you show me where it is in the atlas?|能在地图册上指给我看它在哪儿吗？
welcome|globe|地球仪|Can you find our city on the globe?|你能在地球仪上找到我们的城市吗？
welcome|report card|成绩单|When do report cards come out?|成绩单什么时候发？
welcome|answer sheet|答题卡|I marked the wrong row on the answer sheet.|我在答题卡上涂错行了。
welcome|flashcards|单词卡|I made flashcards for the new words.|我给这些生词做了单词卡。
welcome|abacus|算盘|Can you show me how to count on an abacus?|你能教我用算盘数数吗？
welcome|chalkboard|黑板|I can't see the chalkboard from the back row.|我坐最后一排看不清黑板。
welcome|board eraser|板擦|Has anyone seen the board eraser?|谁看见黑板擦了？
welcome|trophy|奖杯|Our team took home the trophy.|我们队捧回了奖杯。
welcome|medal|奖牌|She won a silver medal in the relay.|她在接力赛中拿了银牌。
welcome|flagpole|旗杆|Let's meet by the flagpole after school.|放学后我们在旗杆旁边见。
welcome|statue|雕像|Turn right at the statue in front of the library.|到图书馆前的雕像那儿右转。
welcome|fountain|喷泉|I'll wait by the fountain in the courtyard.|我在院子里的喷泉旁边等。
welcome|book light|阅读夹灯|Can I borrow your book light? My roommate's asleep.|我室友睡了，能借一下你的阅读夹灯吗？
welcome|model airplane|飞机模型|We built a model airplane for the science fair.|我们为科学展做了一架飞机模型。
#scienceclass
class|microscope|显微镜|Is it my turn to use the microscope?|轮到我用显微镜了吗？
class|microscope slide|载玻片|Where do the clean microscope slides go?|干净的载玻片放哪儿？
class|magnifying glass|放大镜|I need a magnifying glass to read the tiny print.|我得用放大镜才能看清这些小字。
class|telescope|望远镜|Can I look through the telescope?|我能用望远镜看一下吗？
class|prism|三棱镜|Look at the rainbow the prism makes.|快看棱镜折射出的彩虹。
class|convex lens|凸透镜|Which one is the convex lens?|哪一个是凸透镜？
class|horseshoe magnet|马蹄形磁铁|Did you bring the horseshoe magnet?|你带马蹄形磁铁了吗？
class|tuning fork|音叉|Can you still hear the tuning fork?|你还能听到音叉的声音吗？
class|pendulum|摆锤|The pendulum is still swinging.|摆锤还在摆动。
class|beaker|烧杯|Is this your beaker or mine?|这个烧杯是你的还是我的？
class|graduated cylinder|量筒|Where's the graduated cylinder?|量筒在哪儿？
class|flask|烧瓶|Is this the flask you were looking for?|这是你要找的烧瓶吗？
class|test tube|试管|There's a crack in this test tube.|这支试管有条裂纹。
class|test tube rack|试管架|Can you pass me the test tube rack?|能把试管架递给我吗？
class|glass rod|玻璃棒|I put the glass rod on the tray.|我把玻璃棒放在托盘上了。
class|lab coat|实验服|Do I need my own lab coat for this class?|上这门课要自备实验服吗？
class|balance scale|天平|Is the balance scale level?|天平放平了吗？
class|solar panel|太阳能板|Our model car has a little solar panel on top.|我们的模型车顶部有一块小太阳能板。
class|resistor|电阻器|What do the stripes on this resistor mean?|这个电阻器上的色环是什么意思？
class|capacitor|电容器|Which symbol on the diagram stands for a capacitor?|图中哪个符号代表电容器？
class|magnet wire|漆包线|How much magnet wire is left on the spool?|线轴上还剩多少漆包线？
class|fluorescent tube|日光灯管|The fluorescent tube above my desk is flickering.|我书桌上方的日光灯管一直闪。
class|halogen bulb|卤素灯泡|Is that a halogen bulb or an LED bulb?|那是卤素灯泡还是LED灯泡？
class|LED strip|灯带|How long is this LED strip?|这条灯带有多长？
class|lantern battery|方形手提灯电池|Do you sell a six-volt lantern battery?|有六伏的手提灯电池吗？
#studioarts
class|sketchbook|素描本|Do I need a new sketchbook for this course?|这门课需要新的素描本吗？
class|easel|画架|Could you move the easel closer to the window?|能把画架挪到窗边一点吗？
class|canvas|画布|What size canvas should I bring?|我该带多大尺寸的画布？
class|palette|调色板|I mixed the colors on my palette.|我在调色板上调了颜色。
class|palette knife|调色刀|Have you seen my palette knife?|你看见我的调色刀了吗？
class|watercolors|水彩颜料|We're painting with watercolors today.|我们今天画水彩。
class|acrylic paint|丙烯颜料|Do you sell acrylic paint by the tube?|丙烯颜料可以单支买吗？
class|charcoal stick|炭条|My charcoal stick snapped in half.|我的炭条断成两截了。
class|pastels|粉彩棒|Are these oil pastels or soft pastels?|这些是油画棒还是软粉彩棒？
class|crayon|蜡笔|Could I use your green crayon?|我能用一下你的绿色蜡笔吗？
class|colored pencil|彩色铅笔|I need a sharper colored pencil for the details.|画细节我需要一支削得更尖的彩铅。
class|felt-tip pen|水彩笔|This felt-tip pen has dried out.|这支水彩笔干了。
class|calligraphy brush|毛笔|How do you hold a calligraphy brush?|毛笔怎么握？
class|inkstone|砚台|This inkstone belonged to my grandfather.|这方砚台是我爷爷以前用的。
class|kneaded eraser|可塑橡皮|Can I borrow a kneaded eraser?|能借我一块可塑橡皮吗？
class|blending stump|擦笔|Do you use a blending stump for the shadows?|画阴影时你会用擦笔吗？
class|craft knife|手工刻刀|Where do we put the craft knives after class?|下课后手工刻刀放在哪儿？
class|paper punch|手工打花器|I need a star-shaped paper punch.|我想要一个星形的打花器。
class|origami paper|折纸用纸|Is the origami paper colored on both sides?|这种折纸两面都有颜色吗？
class|paper crane|千纸鹤|Can you teach me to fold a paper crane?|你能教我折千纸鹤吗？
class|pom-pom|绒球|I glued a pom-pom to the top of the hat.|我把一个绒球粘在了帽子顶上。
class|pipe cleaner|扭扭棒|We made the legs out of pipe cleaners.|我们用扭扭棒做了腿。|手工课里的 pipe cleaners 指可以弯折的绒毛铁丝。
class|glitter|亮粉|I got glitter all over my sleeves.|我的袖子上沾满了亮粉。
class|sequins|亮片|How many sequins do you need for the costume?|这套演出服要用多少亮片？
class|beads|串珠|Let's sort the beads by color.|咱们把串珠按颜色分一分吧。
#craftroom
clubs|feather|羽毛|I found a feather on the playground.|我在操场上捡到一根羽毛。
clubs|popsicle stick|雪糕棒|We built a bridge out of popsicle sticks.|我们用雪糕棒搭了一座桥。
clubs|craft foam|泡沫手工纸|Does this craft foam have a sticky back?|这种手工泡沫片背面带胶吗？
clubs|pottery wheel|拉坯机|How do I reserve a pottery wheel?|我怎么预约拉坯机？
clubs|clay|陶土|Is the clay included in the class fee?|课费里包含陶土吗？
clubs|kiln|陶窑|When will my bowl come out of the kiln?|我的碗什么时候能出窑？
clubs|mosaic|马赛克拼画|Our class made a mosaic for the school entrance.|我们班给校门口做了一幅马赛克拼画。
clubs|cross-stitch|十字绣|I'm learning cross-stitch at the craft club.|我在手工社学十字绣。
clubs|tassel|流苏|The tassel came off my bookmark.|书签上的流苏掉了。
clubs|paper lantern|纸灯笼|We're making paper lanterns for the festival.|我们在给节日做纸灯笼。
clubs|wreath|花环|Let's hang the wreath on the door.|我们把花环挂在门上吧。
clubs|garland|装饰彩串|Is the garland long enough to go across the stage?|这条装饰彩串够长吗？能横跨舞台吗？
clubs|confetti|五彩纸屑|Who brought the confetti?|谁带了五彩纸屑？
clubs|play dough|彩泥|The play dough dried out overnight.|彩泥放了一夜变干了。
clubs|finger paint|手指画颜料|Does this finger paint wash out of clothes?|这种手指画颜料沾到衣服上能洗掉吗？
clubs|coloring book|涂色本|Pick a page in the coloring book.|在涂色本里选一页吧。
clubs|party hat|派对帽|Do we have enough party hats for everyone?|派对帽够每人一顶吗？
clubs|party horn|派对吹卷|The party horn unrolls when you blow into it.|一吹这个派对喇叭，纸卷就展开了。
clubs|scrapbook|剪贴簿|I'm putting together a scrapbook of our school trip.|我在做一本学校旅行剪贴簿。
clubs|photo corner|照片角贴|Can I get a pack of photo corners?|能给我拿一包照片角贴吗？
clubs|stamp album|集邮册|There's a blank page in my stamp album.|我的集邮册里还有一页空白。
clubs|beading wire|串珠线|Will this beading wire fit through those beads?|这根串珠线能穿过那些珠子吗？
clubs|embroidery floss|绣线|I need two more colors of embroidery floss.|我还需要两种颜色的绣线。
sewing|fabric scissors|裁布剪|Which of these are the fabric scissors?|哪一把是裁布剪？
clubs|iron-on patch|熨烫布贴|Is this an iron-on patch or a sew-on patch?|这块布贴是熨上去的还是缝上去的？
#yardgear
green|seedling|幼苗|How often do you water these seedlings?|你多久给这些幼苗浇一次水？
green|compost|堆肥|Can I buy compost by the bag?|堆肥能按袋买吗？
green|mulch|覆盖碎木|We spread mulch around the trees.|我们在树周围铺了覆盖用的碎木。
green|fertilizer|肥料|Is the fertilizer included in the price?|价钱里包括肥料吗？
green|peat moss|泥炭藓|Do you sell potting mix without peat moss?|有不含泥炭藓的盆栽土吗？
green|plant label|植物标签|The writing on the plant label has faded.|植物标签上的字褪色了。
green|raised bed|高架种植床|We grow herbs in a raised bed.|我们在高架种植床里种香草。
green|tomato cage|番茄支架|Is this tomato cage tall enough?|这个番茄支架够高吗？
green|greenhouse|温室|The seedlings are in the greenhouse.|幼苗在温室里。
green|rain barrel|集雨桶|How much water does this rain barrel hold?|这个集雨桶能装多少水？
green|hose reel|水管卷盘|The handle on the hose reel broke.|水管卷盘的手柄坏了。
green|sprinkler|洒水器|The sprinkler comes on at six.|洒水器六点开启。
green|drip line|滴灌管|There's a leak in the drip line.|滴灌管有一处漏水。
green|garden fork|园艺叉|Can I borrow a garden fork?|能借我一把园艺叉吗？
green|pitchfork|干草叉|Where do you keep the pitchfork for the hay?|叉干草用的叉子放在哪里？
green|string trimmer|打草机|Does the string trimmer come with a battery?|这台打草机带电池吗？|在美国口语中也可能听到 weed whacker。
green|stepping stone|踏脚石|One of the stepping stones is loose.|有块踏脚石松了。
green|garden arch|花园拱门|We hung lights on the garden arch.|我们在花园拱门上挂了灯。
campsite|dry bag|防水袋|Can I put my phone in your dry bag?|能把手机放进你的防水袋吗？
hobby|picnic blanket|野餐垫|Let's spread the picnic blanket under that tree.|咱们把野餐垫铺在那棵树下吧。
campsite|folding shovel|折叠铲|I packed a folding shovel in the trunk.|我在后备厢放了一把折叠铲。
campsite|guyline|帐篷防风绳|One of the guylines on our tent came loose.|我们帐篷的一根防风绳松了。
campsite|camping cot|折叠行军床|Would you rather sleep on a camping cot or a sleeping pad?|你想睡折叠行军床还是睡垫？
campsite|bear canister|防熊食物罐|Can we rent a bear canister at the visitor center?|游客中心能租到防熊食物罐吗？
campsite|gaiters|防护绑腿|Do these gaiters fit over hiking boots?|这副防护绑腿能套在登山靴外面吗？
#strings
musicshop|piano|钢琴（图为立式）|Is there a piano in the practice room?|练习室里有钢琴吗？|图中这种是立式钢琴，常说 upright piano。
musicshop|grand piano|三角钢琴|Can we book the room with the grand piano?|我们能预约有三角钢琴的那间房吗？
musicshop|digital piano|电钢琴|Can I plug headphones into this digital piano?|这台电钢琴能插耳机吗？
musicshop|accordion|手风琴|How heavy is this accordion?|这架手风琴有多重？
musicshop|organ|管风琴|Is that a pipe organ at the back of the hall?|大厅后面那是管风琴吗？
musicshop|synthesizer|合成器|Can I try the synthesizer on display?|我能试试展出的这台合成器吗？
musicshop|metronome|节拍器|Could you slow the metronome down a little?|能把节拍器调慢一点吗？
musicshop|music stand|谱架|Do I need to bring my own music stand?|我需要自己带谱架吗？
musicshop|piano bench|琴凳|Is the piano bench adjustable?|这张琴凳能调高度吗？
musicshop|sheet music|乐谱|Where can I buy the sheet music for the concert?|在哪儿可以买到这场音乐会用的乐谱？|说一份乐谱可以用 a copy of the sheet music。
musicshop|violin|小提琴|Do you rent violins by the month?|你们的小提琴可以按月租吗？
musicshop|viola|中提琴|Is this case for a violin or a viola?|这个琴盒是装小提琴还是中提琴的？
musicshop|cello|大提琴|Can I leave my cello here during lunch?|午饭时我能把大提琴放在这儿吗？
musicshop|double bass|低音提琴|Will the double bass fit in the car?|车里放得下这把低音提琴吗？
musicshop|harp|竖琴|Do you offer beginner harp lessons?|你们有竖琴入门课吗？
musicshop|banjo|班卓琴|Is that a five-string banjo?|那是五弦班卓琴吗？
musicshop|ukulele|尤克里里|Do you have a smaller ukulele for a child?|有没有小一点、适合孩子的尤克里里？
musicshop|electric guitar|电吉他|Can I try this electric guitar with an amp?|我能接上音箱试一下这把电吉他吗？|amp 是 amplifier 的口语简称。
musicshop|bass guitar|贝斯|My brother plays bass guitar in a band.|我哥哥在乐队里弹贝斯。
musicshop|mandolin|曼陀林|Does the mandolin come with a case?|买这把曼陀林琴附带琴盒吗？
musicshop|guitar pick|吉他拨片|Can I borrow a guitar pick?|能借我一枚吉他拨片吗？
musicshop|capo|变调夹|Will this capo fit a classical guitar?|这个变调夹能用在古典吉他上吗？
musicshop|violin bow|小提琴弓|Can you rehair a violin bow here?|你们这儿能给小提琴弓换弓毛吗？
musicshop|tuning peg|弦钮|One of the tuning pegs keeps slipping.|有个弦轴老是打滑。
musicshop|guitar strap|吉他背带|Can you shorten the guitar strap for me?|能帮我把吉他背带调短一点吗？
#winds
musicshop|flute|长笛|Do you have a flute I can try?|有可以让我试吹的长笛吗？
musicshop|clarinet|单簧管|I need a new reed for my clarinet.|我的单簧管需要换个哨片。
musicshop|oboe|双簧管|Who plays the oboe in your orchestra?|你们乐团里谁吹双簧管？
musicshop|bassoon|巴松管|Can I rent a bassoon for the school year?|我能租一支巴松管用一学年吗？
musicshop|saxophone|萨克斯管|Is that an alto saxophone or a tenor?|那是中音萨克斯还是次中音萨克斯？
musicshop|recorder|竖笛|Does my child need a recorder for music class?|孩子上音乐课需要带竖笛吗？|在音乐课上 recorder 指竖笛，录音设备常叫 voice recorder。
musicshop|harmonica|口琴|Do you sell harmonicas in different keys?|你们卖不同调的口琴吗？
musicshop|bagpipes|风笛|I could hear the bagpipes from across the street.|我在街对面都能听到风笛声。
musicshop|pan flute|排箫|What's this pan flute made of?|这支排箫是什么材料做的？
musicshop|ocarina|陶笛|How many holes does this ocarina have?|这个陶笛有几个孔？
musicshop|trumpet|小号|Does this trumpet come with a mouthpiece?|这把小号带吹嘴吗？
musicshop|trombone|长号|The slide on my trombone is sticking.|我的长号伸缩管有点卡。
musicshop|tuba|大号|Can I store my tuba in the band room?|我能把大号存在乐队排练室里吗？
musicshop|French horn|圆号|Is there a spare French horn at school?|学校有备用的圆号吗？
musicshop|cornet|短号|Can I use a cornet instead of a trumpet?|我能用短号代替小号吗？
musicshop|cymbals|铜钹|Which pair of cymbals should I bring?|我该带哪一副铜钹？
musicshop|snare drum|小军鼓|I need a new head for my snare drum.|我的小军鼓要换一张鼓皮。
musicshop|bass drum|大鼓|Who's bringing the bass drum to rehearsal?|谁把大鼓带来排练？
musicshop|tambourine|铃鼓|Can I borrow your tambourine for a minute?|我能借你的铃鼓用一下吗？
musicshop|xylophone|木琴|Where are the mallets for the xylophone?|木琴的琴槌放在哪儿了？
musicshop|gong|锣|Did you hear the gong at the start of the show?|你听到开场时的锣声了吗？
musicshop|triangle|三角铁|Who's playing the triangle today?|今天谁敲三角铁？
musicshop|maracas|沙锤|Do these maracas come as a pair?|这款沙锤是成对卖的吗？
musicshop|castanets|响板|She brought her castanets to dance class.|她把响板带到了舞蹈课上。
musicshop|drumsticks|鼓槌|I left my drumsticks in the practice room.|我的鼓槌落在练习室了。|排练时 drumsticks 指鼓槌，点餐时也可能指鸡腿。
#treeline
florist|oak|橡树|Let's meet under the big oak by the entrance.|咱们在入口那棵大橡树下见吧。
florist|maple|枫树|The maple outside our window is turning red.|窗外的枫树开始变红了。
florist|pine|松树|There's a pine tree right behind our tent.|帐篷后面就有棵松树。
florist|spruce|云杉|Is the tree by the fence a spruce?|篱笆旁那棵是云杉吗？
florist|fir|冷杉|We picked out a fir for Christmas.|我们挑了一棵冷杉当圣诞树。
florist|cedar|雪松|Is that a cedar at the end of the path?|小路尽头那棵是雪松吗？
florist|willow|柳树|There's a bench under the willow by the pond.|池塘边的柳树下有张长椅。
florist|birch|桦树|Look at the white bark on that birch.|看看那棵桦树白色的树皮。
florist|elm|榆树|The old elm shades most of the yard.|那棵老榆树给院子大半的地方遮了阳。
florist|poplar|杨树|There's a row of poplars along the road.|路边有一排杨树。
florist|palm tree|棕榈树|Our room overlooks a row of palm trees.|从我们房间望出去能看到一排棕榈树。
florist|bamboo|竹子|Can you see the path through the bamboo?|你看得到穿过竹林的那条路吗？
florist|ginkgo|银杏树|The ginkgo leaves turn yellow in the fall.|银杏叶到了秋天会变黄。
florist|cherry tree|樱花树|Are the cherry trees in bloom yet?|樱花树开花了吗？|in bloom 表示正在开花。
florist|magnolia|木兰树|The magnolia in our yard smells wonderful.|我们院里的木兰花真香。
florist|sycamore|悬铃木（美）|Is that a sycamore with the patchy bark?|那棵树皮斑驳的是悬铃木吗？|这里按美国用法。英国说 sycamore 也可能指一种槭树。
florist|cypress|柏树|They planted tall cypress trees along the driveway.|他们沿着车道种了高高的柏树。
florist|redwood|红杉树|Which trail leads to the redwood grove?|哪条步道通往红杉林？
florist|eucalyptus|桉树|I love the smell of eucalyptus leaves.|我喜欢桉树叶的味道。
florist|olive tree|橄榄树|Can I grow an olive tree in a pot?|橄榄树能种在花盆里吗？
florist|tree stump|树桩|We used a tree stump as a seat.|我们拿树桩当凳子坐。
florist|branch|树枝|A branch fell across the path last night.|昨晚有根树枝掉下来横在小路上。|说树时 branch 是树枝，银行里的 branch 则是分行或网点。
florist|tree trunk|树干|There's a trail marker on the tree trunk.|树干上有一个步道标记。
florist|root|树根|I tripped over a tree root.|我被树根绊了一下。
florist|leaf|树叶|What kind of tree is this leaf from?|这片叶子是哪种树的？
#floristcase
florist|rose|玫瑰|Could I get a dozen red roses?|能给我拿一打红玫瑰吗？
florist|tulip|郁金香|Do you have any yellow tulips left?|还有黄郁金香吗？
florist|lily|百合花|Could you leave the lilies out of the bouquet?|花束里能不放百合吗？
florist|carnation|康乃馨|How much are the carnations per stem?|康乃馨一枝多少钱？|鲜花按枝卖可以说 per stem，按把卖说 per bunch。
florist|peony|牡丹|Are peonies in season right now?|现在是牡丹的花季吗？
florist|daffodil|水仙花|The daffodils by the gate are opening up.|大门旁的水仙花开了。
florist|iris|鸢尾花|Do you have purple irises?|你们有紫色的鸢尾花吗？
florist|chrysanthemum|菊花|Can I order a bunch of white chrysanthemums?|我能订一束白菊花吗？|美国花店也常把 chrysanthemums 简称为 mums。
florist|poppy|罂粟花|The field is full of red poppies.|田野里开满了红罂粟花。
florist|violet|堇菜|Are those little purple flowers violets?|那些紫色的小花是堇菜吗？
florist|pansy|三色堇|Do you sell pansies in trays?|三色堇有整托卖的吗？
florist|marigold|万寿菊|We planted marigolds around the vegetable garden.|我们在菜园四周种了万寿菊。
florist|petunia|矮牵牛|How much is that hanging basket of petunias?|那盆吊挂的矮牵牛多少钱？
florist|jasmine|茉莉花|Is that jasmine I can smell?|我闻到的是茉莉花香吗？
florist|lotus|莲花|The lotus flowers are just starting to bloom.|荷花刚开始开。
florist|water lily|睡莲|There are water lilies floating on the pond.|池塘水面上漂着睡莲。
florist|camellia|山茶花|My camellia has lots of buds this year.|我的山茶花今年长了好多花苞。
florist|hibiscus|扶桑花|Do you have a hibiscus with red flowers?|有开红花的扶桑吗？
florist|lilac|丁香花|The lilac by the window is in bloom.|窗边的丁香开花了。
florist|azalea|杜鹃花|Is that pink shrub an azalea?|那丛开粉花的灌木是杜鹃吗？
florist|wisteria|紫藤|Where can we see the wisteria in the garden?|花园里哪儿可以看到紫藤？
florist|morning glory|牵牛花|The morning glories have climbed up the fence.|牵牛花已经爬上篱笆了。
florist|dahlia|大丽花|Could you put a few dahlias in the center?|能在中间加几枝大丽花吗？
florist|snapdragon|金鱼草|I'd like some tall snapdragons for this vase.|我想买几枝高一点的金鱼草插这个花瓶。
florist|flower basket|花篮|Can you deliver a flower basket to this address?|你们能把花篮送到这个地址吗？
#botany
florist|twig|细枝|A twig got caught in my hair.|一根细树枝挂在了我头发上。
florist|hedge|树篱|The hedge needs a trim.|树篱该修剪一下了。
florist|ivy|常春藤|Ivy is growing up the brick wall.|常春藤正顺着砖墙往上爬。
florist|clover|三叶草|I found a four-leaf clover in the grass.|我在草地里找到了一株四叶草。
florist|dandelion|蒲公英|The yard is full of dandelions.|院子里长满了蒲公英。
florist|thistle|蓟|That thistle has little purple flowers.|那株蓟开着紫色的小花。
florist|mistletoe|槲寄生|Where should we hang the mistletoe?|咱们把槲寄生挂在哪儿好？
florist|spider plant|吊兰|My spider plant has little plants hanging off it.|我的吊兰垂下来好几棵小苗。
florist|rubber plant|橡皮树|The rubber plant has a new leaf.|橡皮树长了片新叶子。
florist|peace lily|白掌|Do you have a smaller peace lily for my desk?|有没有小一点的白掌放我桌上？
florist|jade plant|玉树|I got this jade plant from a friend.|这盆玉树是朋友送的。
florist|fiddle-leaf fig|琴叶榕|How tall is the fiddle-leaf fig in the window?|橱窗里那盆琴叶榕有多高？
florist|petal|花瓣|The rose petals are starting to fall.|玫瑰花瓣开始往下掉了。
florist|stem|茎|Could you cut the stems a little shorter?|花茎能再剪短一点吗？
florist|bud|花苞|This bud is just about to open.|这个花苞马上就要开了。
florist|thorn|刺|There's a thorn caught in my glove.|我手套上扎了一根刺。
florist|pollen|花粉|Look at all the pollen on that bee.|看那只蜜蜂身上沾了多少花粉。
florist|seed|种子|I saved the seeds from last year's tomatoes.|我留了去年种的番茄的种子。
florist|pod|豆荚|How many peas are in that pod?|那个豆荚里有几颗豌豆？
florist|bulb|鳞茎|Do you sell tulip bulbs in the fall?|你们秋天卖郁金香种球吗？|园艺里的 bulb 指鳞茎或种球。灯泡叫 light bulb。
florist|stamen|雄蕊|Can you see the pollen on the stamen?|你看得到雄蕊上的花粉吗？
florist|vine|藤蔓|The vine has grown over the fence.|这根藤已经爬过篱笆了。
#specialty
marketday|kumquat|金橘|Can I try a kumquat before I buy a bag?|买一袋之前能尝个金橘吗？
marketday|plantain|大蕉|Are these plantains or bananas?|这些是大蕉还是香蕉？|在杂货店里，plantain 通常指常用来煎炸或烹煮的大蕉。
marketday|quince|榅桲|Do you have any quince for making jelly?|有做果冻用的榅桲吗？
marketday|radicchio|红菊苣|Is that radicchio or red cabbage?|那是红菊苣还是紫甘蓝？
marketday|mustard greens|芥菜|How much is a bunch of mustard greens?|芥菜一把多少钱？
marketday|luffa|丝瓜|Do you sell fresh luffa here?|这里卖新鲜丝瓜吗？|买菜时也可以问 sponge gourd。洗澡用的丝瓜络常写作 loofah。
marketday|bottle gourd|葫芦|Can you cut this bottle gourd in half?|这个葫芦能切一半卖给我吗？
marketday|chayote|佛手瓜|What's the price per pound for chayote?|佛手瓜一磅多少钱？
marketday|cassava|木薯|Do you have frozen cassava as well as fresh?|除了新鲜木薯，你们还有冷冻的吗？|美国一些超市会标作 yuca。
marketday|jicama|凉薯|I'd like a small jicama for a salad.|我想挑一个小点的凉薯做沙拉。
marketday|yardlong beans|豇豆|Are these yardlong beans sold by the bunch?|这些豇豆是按把卖的吗？|在菜市场也常说 long beans。
marketday|water spinach|空心菜|Did you get any water spinach in today?|你们今天进空心菜了吗？
marketday|Chinese celery|细芹菜|I'm looking for Chinese celery with the thin stalks.|我想找那种茎细的中国芹菜。
marketday|baby corn|玉米笋|Do you have fresh baby corn or just canned?|有新鲜玉米笋吗，还是只有罐装的？
marketday|morel|羊肚菌|How much are the dried morels?|干羊肚菌怎么卖？
marketday|chanterelle|鸡油菌|Are these chanterelles from a local farm?|这些鸡油菌是本地农场出的吗？
marketday|shimeji mushroom|蟹味菇|I'll take two packs of shimeji mushrooms.|我要两包蟹味菇。
marketday|lion's mane mushroom|猴头菇|Do you sell lion's mane mushrooms by weight?|猴头菇是按重量卖的吗？
marketday|porcini|牛肝菌|Where can I find dried porcini?|干牛肝菌放在哪儿？
marketday|truffle|松露|Is that fresh truffle on top of the pasta?|意面上刨的是新鲜松露吗？
marketday|straw mushroom|草菇|Are the straw mushrooms in the canned food aisle?|草菇在罐头食品那一排吗？
marketday|snow fungus|银耳|Do you carry dried snow fungus?|你们有干银耳吗？|包装上也可能写 white fungus。
marketday|poblano pepper|波布拉诺椒|I'll take three large poblano peppers.|我要三个大一点的波布拉诺椒。
marketday|habanero|哈瓦那辣椒|Does the salsa have habaneros in it?|这款莎莎酱里有哈瓦那辣椒吗？
marketday|serrano pepper|塞拉诺椒|Are those serrano peppers in the green basket?|绿篮子里的是塞拉诺椒吗？
marketday|pepperoncini|意式腌辣椒|Could I get some pepperoncini on the side?|能给我另放点意式腌辣椒吗？
marketday|spaghetti squash|金丝瓜|Is this a spaghetti squash?|这是金丝瓜吗？|这种瓜的果肉熟后能分成细丝，名字就来自这种形状。
marketday|acorn squash|橡果南瓜|That acorn squash is just the right size for two.|那个橡果南瓜正好够两个人吃。
marketday|tamarind|罗望子|Do you have whole tamarind pods or just the paste?|有整荚的罗望子吗，还是只有罗望子酱？
marketday|elderberry|接骨木莓|Is this jam made with elderberries?|这果酱是用接骨木莓做的吗？
marketday|prickly pear|仙人掌果|How much is each prickly pear?|仙人掌果一个多少钱？
marketday|celeriac|根芹|Is celeriac the same as celery root?|celeriac 就是根芹吗？|美国菜场也常写 celery root。
marketday|rutabaga|芜菁甘蓝|Is this a turnip or a rutabaga?|这是芜菁还是芜菁甘蓝？|英国常把 rutabaga 叫作 swede。
#handwork
vanity|hair extension|接发片|How much do you charge for hair extensions?|你们接发怎么收费？
vanity|wig|假发|Can I try this wig on in a lighter shade?|这顶假发能试试浅一点的颜色吗？
vanity|barber cape|理发围布|Could you loosen the barber cape around my neck?|理发围布领口能松一点吗？
vanity|shower mirror|浴室镜|Does this shower mirror fog up?|这面浴室镜子会起雾吗？|想找防雾镜，可以问有没有 fog-free shower mirror。
sewing|ball of yarn|毛线球|How many balls of yarn will I need for a scarf?|织一条围巾需要几团毛线？
sewing|knitting needle|毛衣针|What size knitting needles are you using?|你用的是几号毛衣针？
sewing|crochet hook|钩针|Can I borrow a crochet hook?|能借我一根钩针吗？
sewing|embroidery hoop|绣绷|Do you have a smaller embroidery hoop?|有没有小一点的绣绷？
sewing|lace trim|蕾丝花边|Is this lace trim sold by the yard?|这种蕾丝花边是按码卖的吗？
sewing|denim|牛仔布|Does this denim stretch?|这块牛仔布有弹性吗？
sewing|velvet|天鹅绒|I'd like a yard of dark blue velvet.|我要一码深蓝色天鹅绒。
sewing|felt|毛毡|Do you sell felt in individual sheets?|毛毡能单张买吗？|在手工店里 felt 是毛毡。它也可以是 feel 的过去式。
sewing|magnifying lamp|放大镜灯|Can you move the magnifying lamp a little closer?|能把放大镜灯挪近一点吗？
sewing|knitting loom|编织架|I made this hat on a knitting loom.|我用编织架做了这顶帽子。
sewing|rotary cutter|滚轮裁刀|Do you have replacement blades for this rotary cutter?|这种滚轮裁刀有替换刀片吗？
sewing|quilting ruler|拼布尺|Is this quilting ruler marked in inches?|这把拼布尺是英寸刻度的吗？
#utilities
repair|surge protector|浪涌保护器|Does this power strip have a built-in surge protector?|这个插线板有内置浪涌保护器吗？
repair|outlet cover|插座保护盖|Do you sell outlet covers in packs of ten?|你们卖十个一包的插座保护盖吗？
repair|light socket|灯座|What size bulb fits this light socket?|这个灯座配多大规格的灯泡？
repair|pull chain|拉链式开关|The pull chain on the light broke off.|灯的拉链开关断了。
repair|ceiling light|吸顶灯|The ceiling light in the hallway keeps flickering.|走廊里的吸顶灯一直闪。
repair|wall sconce|壁灯|The wall sconce by the bed won't turn on.|床边的壁灯打不开了。
repair|recessed light|嵌入式筒灯|One of the recessed lights has gone out.|有一盏嵌入式筒灯不亮了。
repair|track light|轨道灯|Can you point the track light at the painting?|能把轨道灯对准那幅画吗？
repair|boiler|锅炉|Who should I call about the boiler?|锅炉出了问题我该联系谁？
repair|furnace|暖气炉|The furnace is running, but the house is still cold.|暖气炉在运转，可屋里还是很冷。
repair|sump pump|集水坑排水泵|There's a loud noise coming from the sump pump.|集水坑排水泵发出的声音很大。
repair|water softener|软水机|Does this house have a water softener?|这套房子有软水机吗？
repair|septic tank|化粪池|Is the house connected to the city sewer, or does it have a septic tank?|房子接了市政下水道，还是用化粪池？
repair|air duct|通风管道|There's a rattling sound coming from the air duct.|通风管道里有咔嗒咔嗒的响声。
parlor|floor lamp|落地灯|Should I move the floor lamp?|需要我挪一下落地灯吗？
laundry|iron|熨斗|Could I borrow an iron to press my shirt?|能借我个熨斗熨衬衫吗？
laundry|washing machine|洗衣机|Is this washing machine free?|这台洗衣机现在空着吗？|这里的 free 指没人占用。问是否收费可以说 Is there a charge?
stove|refrigerator|冰箱|Is the refrigerator included in the rent?|房租里包含冰箱吗？
stove|oven|烤箱|Does the oven show Fahrenheit or Celsius?|烤箱显示的是华氏度还是摄氏度？
stove|range hood|抽油烟机|The fan in the range hood is really loud.|抽油烟机的风扇声音特别大。
#festivities
holidayvisit|wedding veil|婚纱头纱|Does the wedding veil come with the dress?|婚纱配头纱吗？
holidayvisit|Christmas tree|圣诞树|When are you putting up your Christmas tree?|你们打算什么时候把圣诞树摆起来？
holidayvisit|ornament|圣诞挂饰|We buy a new ornament every year.|我们每年都会买个新的圣诞挂饰。
holidayvisit|candy cane|拐杖糖|Would you like a candy cane?|要不要来根拐杖糖？
holidayvisit|gingerbread house|姜饼屋|We decorated a gingerbread house together.|我们一起装饰了一座姜饼屋。
holidayvisit|snow globe|水晶雪景球|I brought back a snow globe from my trip.|我旅行回来带了个水晶雪景球。
holidayvisit|jack-o'-lantern|南瓜灯|We put a jack-o'-lantern on the front steps.|我们在门前台阶上放了盏南瓜灯。
holidayvisit|Easter egg|复活节彩蛋|How many Easter eggs did you find?|你找到了几个复活节彩蛋？
holidayvisit|sparkler|仙女棒|Are sparklers allowed at the venue?|这个场地可以用仙女棒吗？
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

const communityTopics={
  "strings": "键盘、弦乐与配件",
  "winds": "管乐与打击乐",
  "treeline": "公园里的树",
  "floristcase": "花店选花",
  "botany": "绿植与花草细节",
  "specialty": "菜场选购",
  "handwork": "理发与手作",
  "utilities": "灯具与家用设备",
  "festivities": "节日与聚会",
  "courts": "球场与球具",
  "training": "健身房与田径",
  "winterplay": "冰雪与休闲运动",
  "backcountry": "露营与徒步",
  "waterside": "戏水与钓鱼",
  "atdiner": "餐厅点单与早午餐",
  "mains": "主菜与配菜",
  "dimsum": "点心与亚洲菜",
  "dessertcase": "甜品与小吃",
  "storefront": "购物与结账",
  "paydesk": "付款、寄件与送礼",
  "toolbench": "维修工具与量具",
  "renovate": "施工与修补材料",
  "fastenfix": "五金与门件",
  "housefix": "门窗与家用设施",
  "schoolday": "校园与毕业季",
  "scienceclass": "科学课与实验器材",
  "studioarts": "画室与美术用品",
  "craftroom": "手工课与社团",
  "yardgear": "庭院与户外装备",
  "streetcars": "街头常见车型",
  "workfleet": "工程车与骑行出行",
  "autocare": "汽车零件与养护",
  "tripgear": "机场、客舱与酒店",
  "railair": "换乘与飞行",
  "waterways": "船只与水上出行",
  "roadsigns": "街道设施与路标",
  "bikefix": "自行车零件与维修",
  "examroom": "诊室与医院用品",
  "recovery": "康复、眼耳与牙科",
  "nursery": "宝宝洗护与出门",
  "familykit": "家庭用品与幼儿玩具",
  "petgoods": "养宠日用品",
  "parkday": "宠物与户外玩耍",
  "computerkit": "电脑与网络设备",
  "avstudio": "摄影与音视频",
  "desktools": "书写与办公文具",
  "workdevices": "办公室与随身设备",
  "condiments": "酱料与香草",
  "bakepantry": "调味粉与烘焙原料",
  "grains": "杂粮豆类与抹酱",
  "produceaisle": "蔬菜菌菇与配料",
  "fruitstand": "水果与饮品",
  "meatcuts": "肉铺选购与切块",
  "seafood": "海鲜与蛋肉",
  "dairycase": "乳品与茶咖",
  "outfit": "通勤与日常穿搭",
  "accessories": "鞋帽与配饰",
  "fasteners": "衣物细节与缝补",
  "bedlinen": "家具与床品",
  "stow": "衣柜与家中收纳",
  "organize": "桌面与随身收纳",
  "bathline": "洗澡与护发",
  "washroom": "浴室与口腔护理",
  "cosmetics": "化妆与修容",
  "laundryday": "洗衣与烘干",
  "scrub": "刷洗与清扫",
  "carehome": "家务与鞋履护理",
  "hotcook": "灶台与小家电",
  "knifeprep": "切配与备菜",
  "bakeware": "烘焙与摆桌",
  "brewcup": "茶饮与咖啡器具",
  "wraps": "食品包装与外带",
  "refills": "家庭日用补给",
  "bakery": "面包与早餐",
  "quickmeal": "快餐与简餐",
  "homemeal": "中餐与亚洲家常菜",
  "market": "菜场与果摊",
  "snacks": "零食与甜点",
  "commute": "上下班与换乘",
  "dress": "衣橱里的常穿款",
  "carekit": "家用护理与药房"
};
