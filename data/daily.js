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
  "bakery": "面包与早餐",
  "quickmeal": "快餐与简餐",
  "homemeal": "中餐与亚洲家常菜",
  "market": "菜场与果摊",
  "snacks": "零食与甜点",
  "commute": "上下班与换乘",
  "dress": "衣橱里的常穿款",
  "carekit": "家用护理与药房"
};
