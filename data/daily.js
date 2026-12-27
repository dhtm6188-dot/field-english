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
