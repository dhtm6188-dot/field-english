// 每行含一张图片的词条、英文例句和中文释义。图集名与场景 ID 分开维护。
const houseTiles=`
#wayout
foyer|house key|家门钥匙|Did you bring your house key?|带家门钥匙了吗？
foyer|key ring|钥匙圈|Can you put this spare key on my key ring?|能把这把备用钥匙挂在我的钥匙圈上吗？
foyer|wallet|钱包|I left my wallet by the door.|我把钱包落在门口了。
foyer|access card|门禁卡|My access card won’t open the lobby door.|我的门禁卡打不开大堂门。
foyer|canvas tote|帆布手提袋|Grab the canvas tote for groceries.|拿上帆布袋去买菜。
foyer|folding umbrella|折叠伞|Is there a folding umbrella in your bag?|你包里有折叠伞吗？
foyer|umbrella stand|伞架|Leave the wet umbrella in the umbrella stand.|把湿伞放进伞架吧。
foyer|shoe rack|鞋架|My sneakers are on the bottom of the shoe rack.|我的运动鞋在鞋架底层。
foyer|shoehorn|鞋拔|Could I borrow your shoehorn?|能借一下鞋拔吗？
foyer|shoe brush|鞋刷|Use the shoe brush to get the mud off.|用鞋刷把泥刷掉。
foyer|shoe polish|鞋油|Do you have any brown shoe polish?|有棕色鞋油吗？
foyer|doormat|门垫|Wipe your feet on the doormat, please.|请在门垫上蹭蹭鞋底。
foyer|coat hook|挂衣钩|Hang your jacket on that coat hook.|把夹克挂在那个衣钩上吧。
foyer|coat rack|落地衣帽架|The coat rack is full.|衣帽架挂满了。
foyer|doorstop|门挡|Can you put the doorstop under the door?|能把门挡塞到门底下吗？
foyer|doorbell|门铃|I didn’t hear the doorbell.|我没听见门铃。
foyer|door knocker|门环|Use the door knocker if the bell doesn’t work.|门铃不响就敲门环。
foyer|doorknob|圆形门把手|The doorknob is loose again.|圆门把手又松了。
foyer|door chain|防盗链|The door chain is still on.|门链还挂着。
foyer|intercom|门禁对讲机|The intercom is buzzing.|门禁对讲机响了。
foyer|bike helmet|自行车头盔|Have you seen my bike helmet?|看到我的骑行头盔了吗？
foyer|retractable leash|伸缩狗绳|Where’s the retractable leash?|伸缩牵引绳在哪儿？
foyer|dog collar|狗项圈|His name tag is on his collar.|它的名字牌在项圈上。
foyer|shopping trolley|买菜拉杆车|Take the shopping trolley if you’re buying rice.|买米的话带上买菜拉杆车。
foyer|lunch bag|便当袋|Your lunch bag is by your backpack.|你的便当袋在背包旁。
#doorstep
porch|porch light|门廊灯|Can you turn the porch light on?|你能把门廊灯打开吗？
porch|mailbox|信箱|I’ll check the mailbox on my way in.|我进来时顺便看一下信箱。
porch|parcel|包裹|There’s a parcel for you at the door.|门口有你的包裹。|美式英语里也常说 package。
porch|video doorbell|可视门铃|I can see the driver on the video doorbell.|我能从可视门铃里看到司机。
porch|boot tray|靴子沥水托盘|Put your muddy boots on the boot tray.|把沾泥的靴子放在托盘里。
porch|wicker basket|柳条编织篮|We keep the scarves in that wicker basket.|我们把围巾放在那个编织篮里。
porch|console table|玄关桌|The mail is on the console table.|信件在玄关桌上。
porch|shoe bench|换鞋凳|You can sit on the shoe bench.|你可以坐换鞋凳上。
porch|full-length mirror|全身镜|Is there room for a full-length mirror here?|这里摆得下全身镜吗？
porch|key tray|钥匙托盘|Check the key tray by the door.|看看门边的钥匙盘。
porch|letter opener|拆信刀|Where’s the letter opener?|拆信刀在哪儿？
porch|packing tape|封箱胶带|We need another roll of packing tape.|还需要一卷封箱胶带。
porch|postal scale|包裹秤|Weigh the box on the postal scale.|把箱子放在包裹秤上称一下。
porch|padded envelope|气泡信封|Would this fit in a padded envelope?|这能装进气泡信封吗？
porch|bubble wrap|气泡膜|Save the bubble wrap for the move.|气泡膜留着搬家用。
porch|rain boots|雨靴|Leave your rain boots outside.|雨靴放外面吧。
porch|rain poncho|雨披|I’ll take a rain poncho instead of an umbrella.|我带雨披，不带伞了。
porch|shoulder bag|单肩包|There’s a receipt in my shoulder bag.|我单肩包里有张收据。
porch|rolling suitcase|拉杆旅行箱|Is that rolling suitcase yours?|那个拉杆箱是你的吗？
porch|duffel bag|旅行软包|I can fit everything in one duffel bag.|一个旅行袋就能装下所有东西。
porch|travel mug|随行杯|Could you bring me my travel mug?|能帮我把随行杯拿来吗？
porch|water bottle|水瓶|I’ll fill my water bottle before we go.|走之前我把水瓶灌满。
porch|power bank|充电宝|Is the power bank charged?|充电宝充好电了吗？
porch|earbud case|耳机盒|I can’t find my earbud case.|我找不到耳机盒了。
porch|pocket tissues|便携纸巾|Toss some pocket tissues in your bag.|包里塞点纸巾吧。
#lounge
parlor|sofa|沙发|There’s room for three on the sofa.|沙发能坐三个人。|在美国口语里也常说 couch。
parlor|recliner|躺椅|How do I lean back in this recliner?|这把躺椅怎么往后放？
parlor|ottoman|软脚凳|I use the ottoman as a footrest.|我用这个软凳垫脚。
parlor|coffee table|茶几|Could you clear the coffee table?|能收拾一下茶几吗？
parlor|bookcase|书柜|Can we put the bookcase against this wall?|书柜可以靠这面墙放吗？
parlor|TV stand|电视柜|The spare cables are in the TV stand.|备用线都在电视柜里。
parlor|bookends|书挡|These bookends keep the books upright.|这对书挡能让书立稳。
parlor|throw blanket|沙发盖毯|There’s a throw blanket if you get cold.|冷的话那儿有条盖毯。
parlor|throw pillow|沙发靠垫|Could you move that throw pillow?|能挪一下那个靠垫吗？
parlor|area rug|区域地毯|The area rug goes under the coffee table.|地毯铺在茶几下面。
parlor|framed picture|装框的画|That framed picture is hanging crooked.|那幅画挂歪了。
parlor|wall clock|挂钟|The wall clock is five minutes fast.|挂钟快了五分钟。
parlor|vase|花瓶|I’ll put the flowers in a vase.|我把花插到瓶里。
parlor|potted fern|盆栽蕨类|I moved the fern away from the heater.|我把蕨类盆栽搬离了暖气。
parlor|fish tank|鱼缸|When did you clean the fish tank?|你什么时候清理的鱼缸？
parlor|table lamp|台灯|Could you switch on the table lamp?|能把台灯打开吗？
parlor|chandelier|枝形吊灯|Is the chandelier too low?|这盏吊灯会不会太低？
parlor|curtains|窗帘|Let’s open the curtains and let some light in.|把窗帘拉开透点光吧。
parlor|blinds|百叶窗|Tilt the blinds a little.|把百叶窗叶片稍微转一下。
parlor|wall mirror|壁镜|The wall mirror makes the room look bigger.|这面壁镜让房间显得更大。
parlor|tissue box|纸巾盒|Pass me the tissue box, please.|请把纸巾盒递给我。
parlor|coaster|杯垫|Could you put a coaster under your mug?|能在杯子下面垫个杯垫吗？
parlor|magazine rack|杂志架|The newspaper is in the magazine rack.|报纸在杂志架上。
parlor|remote holder|遥控器收纳盒|The remote holder goes next to the sofa.|遥控器收纳盒放沙发旁。
parlor|serving tray|托盘|Put the drinks on the serving tray.|把饮料放托盘上。
#media
screen|TV|电视机|Would you mind turning down the TV?|能把电视音量调低点吗？
screen|remote control|遥控器|I found the remote control between the cushions.|我在靠垫缝里找到了遥控器。
screen|soundbar|条形音箱|Is the soundbar connected to the TV?|条形音箱连上电视了吗？
screen|speaker|音箱|Sound is only coming from one speaker.|只有一个音箱在响。
screen|projector|投影仪|Let’s use the projector for movie night.|电影之夜咱们用投影仪吧。
screen|game controller|游戏手柄|Is there a second controller?|还有第二个手柄吗？
screen|game console|游戏机|Have you turned off the game console?|游戏机关了吗？
screen|VR headset|虚拟现实头显|The VR headset feels a bit heavy.|这副头显有点重。
screen|handheld console|掌上游戏机|I’m taking my handheld console on the train.|我准备带掌机上火车。
screen|radio|收音机|What station is the radio on?|收音机调到哪个台了？
screen|record player|唱机|Does the record player work?|唱机还能用吗？
screen|vinyl record|黑胶唱片|Put on a different record.|换张唱片放吧。
screen|disc|光盘|There’s a scratch on the disc.|光盘上有一道划痕。
screen|camcorder|摄像机|We filmed the party on a camcorder.|我们用摄像机录了聚会。
screen|photo album|相册|Would you like to see our photo album?|想看看我们的相册吗？
screen|wireless router|无线路由器|The wireless router is on the shelf.|无线路由器在架子上。
screen|power strip|插线板|We need a power strip with more outlets.|我们需要插孔多一点的插线板。
screen|HDMI cable|高清影音连接线|Do you have a longer HDMI cable?|有长一点的 HDMI 线吗？
screen|USB flash drive|U盘|The photos are on this USB flash drive.|照片在这个U盘上。
screen|batteries|电池|The remote needs new batteries.|遥控器该换电池了。
screen|jigsaw puzzle|拼图|We’re missing one piece of the puzzle.|这副拼图少了一块。
screen|chess set|一副国际象棋|Who put away the chess set?|谁把国际象棋收起来了？
screen|dice|骰子|It’s your turn to roll the dice.|轮到你掷骰子了。
screen|playing cards|扑克牌|Do we have a deck of playing cards?|咱们有扑克牌吗？
screen|acoustic guitar|原声吉他|Is that your acoustic guitar?|那把原声吉他是你的吗？
#sleep
bedtime|single bed|单人床|Is there a single bed in the guest room?|客房有单人床吗？
bedtime|mattress|床垫|This mattress is too soft for me.|这张床垫对我来说太软了。
bedtime|headboard|床头板|The headboard bumps against the wall.|床头板老是撞墙。
bedtime|bed frame|床架|The bed frame comes apart.|这个床架可以拆开。
bedtime|bunk bed|上下铺|Who gets the top bunk?|谁睡上铺？
bedtime|pillow|枕头|Could I get an extra pillow?|能再给我一个枕头吗？
bedtime|neck pillow|颈枕|Take a neck pillow for the flight.|坐飞机带个颈枕吧。
bedtime|body pillow|长抱枕|I need a longer cover for this body pillow.|这个长抱枕需要长一点的枕套。
bedtime|quilt|绗缝被|There’s an extra quilt in the closet.|壁橱里还有一床绗缝被。
bedtime|fitted sheet|床笠|The fitted sheet keeps slipping off.|床笠老是滑脱。
bedtime|nightstand|床头柜|My glasses are on the nightstand.|眼镜在床头柜上。
bedtime|alarm clock|闹钟|I set the alarm clock for seven.|我把闹钟定在七点。
bedtime|bedside lamp|床头灯|Could you switch off the bedside lamp?|能把床头灯关了吗？
bedtime|tissue box|纸巾盒|Could you put a tissue box by the bed?|能在床边放盒纸巾吗？
bedtime|water carafe|玻璃水壶|I filled the carafe before bed.|我睡前给水壶加满了水。
bedtime|sleep mask|眼罩|I use a sleep mask when it’s bright.|太亮时我会戴眼罩。
bedtime|earplugs|耳塞|Did you pack your earplugs?|耳塞带了吗？
bedtime|hot water bottle|热水袋|Where’s the cover for the hot water bottle?|热水袋的套子在哪儿？
bedtime|humidifier|加湿器|Can you refill the humidifier?|可以给加湿器加水吗？
bedtime|desk fan|台扇|Can you point the fan away from the bed?|能把风扇转个方向，别对着床吗？
bedtime|slippers|拖鞋|Your slippers are under the bed.|你的拖鞋在床底。
bedtime|pajamas|睡衣裤|I’ll change into my pajamas.|我去换睡衣。
bedtime|teddy bear|泰迪熊玩偶|She sleeps with her teddy bear.|她抱着小熊睡觉。
bedtime|storybook|故事书|Pick a storybook for tonight.|选本今晚要读的故事书吧。
bedtime|bedside rug|床边毯|I put a rug next to the bed.|我在床边铺了块地毯。
#storage
wardrobe|wardrobe|衣柜|The wardrobe doors won’t close.|衣柜门关不上。
wardrobe|chest of drawers|多屉柜|The socks are in the chest of drawers.|袜子在抽屉柜里。
wardrobe|hanging organizer|悬挂式收纳袋|I keep my scarves in a hanging organizer.|我把围巾放在悬挂收纳袋里。
wardrobe|under-bed storage bin|床底收纳箱|Slide the storage bin under the bed.|把收纳箱推进床底。
wardrobe|room divider|屏风|Could we move the room divider?|能挪一下屏风吗？
wardrobe|wooden hanger|木衣架|Hang the jacket on a wooden hanger.|把外套挂在木衣架上。
wardrobe|pants hanger|裤夹衣架|This pants hanger has two clips.|这个裤架有两个夹子。
wardrobe|garment bag|衣服防尘袋|Put your suit in a garment bag.|把西装放进防尘袋里。
wardrobe|storage cube|方形收纳盒|These storage cubes fit on the shelf.|这些方盒正好能放上架子。
wardrobe|laundry hamper|脏衣篓|Put the socks in the hamper.|把袜子放进脏衣篓。
wardrobe|jewelry box|首饰盒|I left my ring in the jewelry box.|我把戒指放首饰盒了。
wardrobe|wristwatch|手表|My wristwatch is a minute slow.|我的手表慢了一分钟。
wardrobe|necklace|项链|Could you help me fasten this necklace?|能帮我扣上项链吗？
wardrobe|earrings|耳环|I can only find one of my earrings.|我的耳环只找到一只。
wardrobe|bracelet|手链|The clasp on this bracelet broke.|这条手链的搭扣断了。
wardrobe|dressing table|梳妆台|I left the comb on the dressing table.|梳子在梳妆台上。
wardrobe|lipstick|口红|That’s my favorite shade of lipstick.|这是我最喜欢的口红色号。
wardrobe|makeup brush|化妆刷|I need to wash my makeup brushes.|我得洗洗化妆刷。
wardrobe|perfume|香水|What perfume are you wearing?|你用的是什么香水？
wardrobe|claw clip|抓夹|I put my hair up with a claw clip.|我用抓夹把头发盘起来。
wardrobe|lint roller|粘毛滚筒|There’s cat hair all over my coat. Where’s the lint roller?|外套上全是猫毛，粘毛滚筒在哪儿？
wardrobe|garment steamer|挂烫机|Can I borrow your garment steamer?|能借用一下你的挂烫机吗？
wardrobe|ironing board|熨衣板|I fold the ironing board up after use.|熨衣板用完我就折起来。
wardrobe|clothespins|晾衣夹|I need two more clothespins.|我还差两个晾衣夹。
wardrobe|fabric shaver|衣物去球器|I used the fabric shaver on my sweater.|我用去球器清理了毛衣。
#cook
stove|toaster|烤面包机|There’s still a slice in the toaster.|烤面包机里还有一片。
stove|microwave|微波炉|Does the kitchen have a microwave?|厨房有微波炉吗？
stove|coffee maker|咖啡机|I’ll set up the coffee maker tonight.|我今晚先把咖啡机准备好。
stove|electric kettle|电水壶|Could you fill the electric kettle?|能往电水壶里加点水吗？
stove|blender|搅拌机|I use the blender to make smoothies.|我用搅拌机做果昔。
stove|rice cooker|电饭锅|Is there any rice left in the rice cooker?|电饭锅里还有米饭吗？
stove|slow cooker|慢炖锅|I made the stew in a slow cooker.|我用慢炖锅炖的肉。
stove|air fryer|空气炸锅|The basket comes out of the air fryer.|空气炸锅的炸篮可以拿出来。
stove|stand mixer|厨师机|Does the stand mixer come with a dough hook?|这台厨师机带揉面钩吗？
stove|food processor|食物料理机|I chopped the nuts in a food processor.|我用料理机把坚果打碎了。
stove|wok|炒锅|This wok has a flat bottom.|这是一口平底炒锅。
stove|saucepan|长柄小锅|I’ll warm the milk in a saucepan.|我用小锅热牛奶。
stove|stockpot|大汤锅|Is the stockpot big enough for the soup?|那口汤锅够煮这些汤吗？
stove|frying pan|平底煎锅|The frying pan is in the bottom drawer.|平底锅在最下面的抽屉里。
stove|pot lid|锅盖|Which pot does this lid fit?|这盖子配哪口锅？
stove|colander|沥水盆|Can you put the colander in the sink?|能把沥水盆放水槽里吗？
stove|citrus juicer|柑橘榨汁器|Use the juicer for the lemons.|用这个榨汁器榨柠檬。
stove|rolling pin|擀面杖|I need a rolling pin for the dough.|我需要擀面杖来擀面。
stove|kitchen scale|厨房秤|Could you weigh the flour on the kitchen scale?|能用厨房秤称一下面粉吗？
stove|measuring jug|带把量杯|Pour the water into the measuring jug.|把水倒进量杯。
stove|baking sheet|烤盘|The baking sheet is in the oven.|烤盘在烤箱里。
stove|muffin tin|多孔松饼模|This muffin tin makes twelve muffins.|这套模具一次能做十二个松饼。
stove|loaf pan|长条面包模|I baked banana bread in this loaf pan.|我用这个模具烤了香蕉面包。
stove|oven mitt|隔热手套|Where’s the other oven mitt?|另一只隔热手套在哪儿？
stove|cooling rack|晾凉架|Put the cookies on the cooling rack.|把曲奇放在晾凉架上。
#tableware
dining|bowl|碗|Could I have a bigger bowl for my noodles?|能给我一个大点的碗装面吗？
dining|dinner plate|正餐盘|We need one more dinner plate.|还差一个餐盘。
dining|saucer|杯碟|Put the cup back on the saucer.|把杯子放回杯碟上。
dining|mug|马克杯|The blue mug is mine.|蓝色的杯子是我的。
dining|teacup|茶杯|Would you like a fresh teacup?|要换个干净的茶杯吗？
dining|fork|叉子|Can I get another fork?|能再给我一把叉子吗？
dining|soup spoon|汤匙|There should be a soup spoon by your bowl.|你碗边应该有一把汤匙。
dining|table knife|餐刀|I need a table knife to spread the butter.|我需要一把餐刀来抹黄油。
dining|chopsticks|筷子|Could I have a pair of chopsticks?|能给我一双筷子吗？
dining|teaspoon|茶匙|Do you have a teaspoon for the tea?|有搅茶用的小勺吗？
dining|pitcher|大水壶|Could you bring a pitcher of water?|可以拿一壶水来吗？
dining|wine glass|高脚酒杯|This wine glass has a chip in it.|这个酒杯有个小缺口。
dining|tumbler|无柄平底杯|Can I get a tumbler for some water?|能给我个平底杯喝水吗？
dining|teapot|茶壶|There’s more tea in the teapot.|茶壶里还有茶。
dining|lunch box|饭盒|Did you wash your lunch box?|你洗饭盒了吗？
dining|water filter pitcher|滤水壶|The filter pitcher is in the fridge.|滤水壶在冰箱里。
dining|glass jar|玻璃罐|I keep dried beans in a glass jar.|我用玻璃罐装干豆子。
dining|butter dish|黄油碟|Put the lid back on the butter dish.|把黄油碟盖好。
dining|egg cup|蛋杯|Is there an egg cup for my boiled egg?|有没有放水煮蛋的蛋杯？
dining|napkin holder|餐巾架|Can you refill the napkin holder?|能给餐巾架补点纸巾吗？
dining|pepper mill|胡椒研磨器|Pass the pepper mill, please.|请把胡椒研磨器递给我。
dining|sugar bowl|糖罐|Is there a spoon in the sugar bowl?|糖罐里有勺子吗？
dining|cake stand|蛋糕架|The cake stand is on the top shelf.|蛋糕架在最上层。
dining|salad servers|沙拉分餐勺叉|Use the salad servers to toss the salad.|用沙拉勺叉把沙拉拌匀。
dining|soup tureen|带盖大汤盆|There’s more soup in the tureen.|汤盆里还有汤。
#garden
green|watering can|浇水壶|Fill the watering can halfway.|浇水壶装半壶水就好。
green|trowel|园艺小铲|I use a trowel to scoop out soil.|我用园艺小铲舀土。
green|hand fork|园艺手叉|The hand fork is in the tool basket.|园艺手叉在工具篮里。
green|pruning shears|修枝剪|Can I borrow your pruning shears?|能借一下修枝剪吗？
green|garden hose|花园水管|Can you roll up the garden hose?|能把水管盘起来吗？
green|spray bottle|喷壶|Is there water in this spray bottle?|这个喷壶里装的是水吗？
green|potting soil|盆栽土|We’re out of potting soil.|盆栽土用完了。
green|gardening gloves|园艺手套|My gardening gloves are on the balcony.|我的园艺手套在阳台上。
green|seed packet|种子袋|I saved the seed packet.|我把种子袋留着了。
green|seedling tray|育苗盘|The seedling tray fits on the windowsill.|育苗盘可以放在窗台上。
green|terracotta pot|红陶花盆|I’d like a bigger terracotta pot.|我想要个大一点的红陶盆。
green|plant saucer|花盆托盘|Do you have a saucer for this pot?|有配这个花盆的托盘吗？
green|hanging basket|悬挂花篮|The hanging basket is full of flowers.|吊篮里开满了花。
green|window box|窗台长花箱|I’m growing herbs in a window box.|我在窗台花箱里种香草。
green|trellis|藤蔓攀爬架|The vines are climbing up the trellis.|藤蔓正顺着架子往上爬。
green|succulent|多肉植物|That succulent has grown a lot.|那盆多肉长大了不少。
green|cactus|仙人掌|The cactus is starting to bloom.|仙人掌开始开花了。
green|orchid|兰花|My orchid has two new buds.|我的兰花长了两个新花苞。
green|tomato plant|番茄植株|The tomato plant is taller than I expected.|这棵番茄比我想的高。
green|strawberry plant|草莓苗|The strawberry plant is bearing fruit.|这棵草莓开始结果了。
green|garden rake|耙子|I left the rake in the garage.|我把耙子放车库里了。
green|plant stake|植物支撑杆|This plant needs a taller stake.|这株植物需要更高的支撑杆。
green|garden twine|园艺绑绳|Can you cut a piece of twine for me?|能帮我剪一段绑绳吗？
green|kneeling pad|园艺跪垫|The kneeling pad is behind the pots.|跪垫在花盆后面。
green|wheelbarrow|独轮手推车|Can we move the soil in a wheelbarrow?|能用独轮车运这些土吗？
#outdoors
patio|folding chairs|折叠椅|Let’s take the folding chairs outside.|把折叠椅搬到外面吧。
patio|bistro table|小圆餐桌|A bistro table would fit in that corner.|那个角落能摆一张小圆桌。
patio|lounge chair|休闲躺椅|Can I move the lounge chair into the shade?|我能把躺椅移到阴凉处吗？
patio|patio umbrella|户外遮阳伞|Can you close the patio umbrella?|能把遮阳伞收起来吗？
patio|hammock|吊床|I fell asleep in the hammock.|我在吊床上睡着了。
patio|bird feeder|喂鸟器|I filled the bird feeder this morning.|我早上给喂鸟器添了食。
patio|wind chime|风铃|I can hear the wind chime from here.|我在这儿都能听见风铃响。
patio|string lights|串灯|Shall we put up some string lights?|我们挂些串灯好吗？
patio|lantern|提灯|There’s a lantern on the balcony table.|阳台桌上有盏提灯。
patio|birdbath|鸟浴盆|A sparrow landed on the birdbath.|一只麻雀落在鸟浴盆上。
patio|drying rack|晾衣架|Could you fold up the drying rack?|能把晾衣架收起来吗？
patio|clothesline|晾衣绳|The sheets are still on the clothesline.|床单还挂在晾衣绳上。
patio|clothespin bag|晾衣夹收纳袋|Check the clothespin bag for more clips.|看看袋子里还有没有晾衣夹。
patio|laundry basket|洗衣篮|Bring the laundry basket out, please.|请把洗衣篮拿出来。
patio|collapsible bucket|折叠水桶|The bucket folds flat when it’s empty.|水桶空的时候能折平。
patio|dustpan|簸箕|Can you hold the dustpan for me?|帮我扶一下簸箕好吗？
patio|broom|扫帚|The broom is behind the door.|扫帚在门后。
patio|mop|拖把|The mop is still wet.|拖把还没干。
patio|floor squeegee|刮水扫把|I use a floor squeegee to clear the puddles.|我用刮水扫把清积水。
patio|scrub brush|硬毛刷|I need a scrub brush for the tiles.|我需要一把刷地砖的硬毛刷。
patio|charcoal grill|炭烤炉|We keep the charcoal grill in the yard.|我们的炭烤炉放在院子里。
patio|picnic basket|野餐篮|Did you put the cups in the picnic basket?|杯子放野餐篮里了吗？
patio|cooler|保冷箱|Grab a drink from the cooler.|从保冷箱里拿瓶饮料吧。
patio|deck box|户外储物箱|The cushions go in the deck box.|坐垫放进户外储物箱。
patio|privacy screen|遮挡视线的围屏|I’m looking for a privacy screen for the balcony.|我想给阳台找块遮挡视线的围屏。
#workbench
bench|workbench|工作台|Can you clear a space on the workbench?|能在工作台上腾块地方吗？
bench|bench vise|台钳|Is the vise attached to the bench?|台钳固定在工作台上吗？
bench|C-clamp|C形夹|I need a larger C-clamp.|我需要个大一号的C形夹。
bench|rubber mallet|橡胶锤|Where did you put the rubber mallet?|橡胶锤放哪儿了？
bench|metal file|金属锉刀|Do you have a file for these rough edges?|有锉这些毛边的锉刀吗？
bench|wood chisel|木工凿|I keep the wood chisels in a case.|我的木工凿收在盒里。
bench|carpenter’s square|木工角尺|Let me check that corner with a square.|我用角尺量量这个角。
bench|combination wrench|两用扳手|I’m missing a combination wrench.|我的两用扳手少了一把。
bench|socket wrench|套筒扳手|Does this socket wrench come with extra sockets?|这把套筒扳手附带其他套筒吗？
bench|hex keys|内六角扳手组|These hex keys came with the bookshelf.|这套内六角扳手是书架附送的。|也常叫 Allen keys。
bench|needle-nose pliers|尖嘴钳|Pass me the needle-nose pliers, please.|请把尖嘴钳递给我。
bench|wire cutters|剪线钳|Who borrowed the wire cutters?|谁把剪线钳借走了？
bench|pipe wrench|管钳|The pipe wrench is on the wall.|管钳挂在墙上。
bench|Phillips screwdriver|十字螺丝刀|I need a Phillips screwdriver for these screws.|这几颗螺丝要用十字螺丝刀。
bench|bit set|螺丝批头套装|Does this bit set include a small Phillips bit?|这套批头里有小十字批头吗？
bench|extension cord|延长线|Is the extension cord long enough?|延长线够长吗？
bench|work light|工作灯|Can you point the work light this way?|能把工作灯朝这边照吗？
bench|flashlight|手电筒|The flashlight needs new batteries.|手电筒该换电池了。
bench|cable ties|扎带|I tied the loose cables together with cable ties.|我用扎带把散着的线捆在一起了。
bench|masking tape|遮蔽胶带|I used masking tape to label the boxes.|我用遮蔽胶带给箱子做了标记。
bench|sawhorse|木工支架|Can you move the sawhorse out of the way?|能把挡路的木工架挪开吗？
bench|plank|长木板|How wide is this plank?|这块长木板有多宽？
bench|sanding block|砂磨块|There’s a sanding block on the shelf.|架子上有块砂磨块。
bench|caulking gun|打胶枪|Can I borrow your caulking gun?|能借一下你的打胶枪吗？
bench|wood glue|木工胶|We’re almost out of wood glue.|木工胶快用完了。
#gear
hobby|bicycle|自行车|Can I park my bicycle here?|我可以把自行车停这儿吗？
hobby|kick scooter|脚蹬滑板车|Put the scooter against the wall.|把滑板车靠墙放。
hobby|skateboard|滑板|Whose skateboard is this?|这是谁的滑板？
hobby|roller skates|双排轮滑鞋|Do these roller skates still fit?|这双轮滑鞋还合脚吗？
hobby|bike pump|自行车打气筒|The bike pump is by the garage door.|打气筒在车库门边。
hobby|basketball|篮球|Let’s take the basketball to the park.|咱们带上篮球去公园吧。
hobby|soccer ball|足球|The soccer ball rolled under the car.|足球滚到车底了。
hobby|baseball glove|棒球手套|Can you help me find my baseball glove?|能帮我找一下棒球手套吗？
hobby|badminton racket|羽毛球拍|Do we have a spare badminton racket?|我们有多余的羽毛球拍吗？
hobby|jump rope|跳绳|Can you adjust the length of the jump rope?|这根跳绳能调长度吗？
hobby|dumbbells|哑铃|How heavy are those dumbbells?|那对哑铃有多重？
hobby|yoga mat|瑜伽垫|Roll up the yoga mat when you’re done.|用完把瑜伽垫卷好。
hobby|kettlebell|壶铃|Where should I put the kettlebell?|壶铃放哪儿？
hobby|boxing gloves|拳击手套|I left my boxing gloves in my gym bag.|拳击手套还在我的健身包里。
hobby|tennis ball|网球|The dog ran off with a tennis ball.|狗叼着网球跑了。
hobby|tent|帐篷|How many people can sleep in this tent?|这顶帐篷能睡几个人？
hobby|sleeping bag|睡袋|Can you roll up your sleeping bag?|能把睡袋卷起来吗？
hobby|camping lantern|露营灯|Did you pack the camping lantern?|露营灯装好了吗？
hobby|camp chair|露营椅|How many camp chairs should we bring?|我们该带几把露营椅？
hobby|fishing rod|钓鱼竿|The fishing rod won’t fit in the trunk.|后备箱放不下这根钓竿。
hobby|lawn mower|割草机|The lawn mower is taking up too much space.|割草机太占地方了。
hobby|leaf blower|吹叶机|Was that the neighbor’s leaf blower?|刚才是邻居的吹叶机在响吗？
hobby|snow shovel|雪铲|Could you bring the snow shovel over?|能把雪铲拿过来吗？
hobby|gas can|便携油桶|Which one is the gas can?|哪个是油桶？
hobby|recycling bin|回收桶|The recycling bin is full.|回收桶满了。
#moves
foyer|unlock the door|开门锁|Could you unlock the door? My hands are full.|能帮我开门吗？我两手都拿着东西。
foyer|take off your shoes|脱鞋|You can take off your shoes here.|鞋子可以在这儿脱。
foyer|hang up your coat|挂好外套|Let me hang up your coat.|我帮你挂外套吧。
screen|turn on the TV|打开电视|Can you turn on the TV? The game’s starting.|能打开电视吗？比赛要开始了。
parlor|vacuum the rug|用吸尘器吸地毯|I’ll vacuum the rug after lunch.|我午饭后吸地毯。
parlor|fluff the cushions|拍松靠垫|Could you fluff the cushions before everyone gets here?|大家来之前能把靠垫拍拍松吗？
bedtime|make the bed|整理床铺|I make the bed after I get up.|我起床后会把床铺好。
bedtime|turn off the lamp|关掉台灯|Can you turn off the lamp on your side?|能关掉你那边的灯吗？
bedtime|open the curtains|拉开窗帘|Open the curtains and let some light in.|拉开窗帘，透点光吧。
wardrobe|hang up a shirt|把衬衫挂起来|I’ll hang up your shirt so it doesn’t wrinkle.|我把你的衬衫挂好，免得起皱。
wardrobe|fold a towel|叠毛巾|Could you fold the towels in half?|能把毛巾对折一下吗？
wardrobe|open a drawer|拉开抽屉|I can’t open this drawer. It’s stuck.|这个抽屉拉不开，卡住了。
#chores
stove|peel a carrot|削胡萝卜皮|Can you peel a carrot for the salad?|能削根胡萝卜做沙拉吗？
stove|crack an egg|打鸡蛋|Crack an egg into the bowl.|往碗里打个鸡蛋。
stove|rinse the broccoli|冲洗西兰花|I’ll rinse the broccoli in the colander.|我把西兰花放在沥水盆里冲一下。
stove|whisk the eggs|把蛋打散|Whisk the eggs until they’re well mixed.|把鸡蛋搅打均匀。
stove|flip a pancake|给松饼翻面|I flipped the pancake with a spatula.|我用锅铲给松饼翻了个面。
dining|wash the dishes|洗碗|You cook, I’ll wash the dishes.|你做饭，我洗碗。
green|water the plants|给植物浇水|Could you water the plants while I’m away?|我出门这几天你能帮我浇花吗？
green|repot a plant|给植物换盆|It’s time to repot this plant.|这盆植物该换盆了。
patio|hang out the laundry|晾衣服|I’ll hang out the laundry while it’s sunny.|我趁有太阳把衣服晾出去。
patio|sweep up the leaves|扫落叶|Let’s sweep up the leaves on the balcony.|把阳台上的落叶扫一下吧。
hobby|pump up a tire|给轮胎打气|I need to pump up my front tire.|我的前轮得打点气。
bench|carry a box|搬箱子|Can you help me carry this box into the garage?|能帮我把这个箱子搬进车库吗？
#carry
foyer|crossbody bag|斜挎包|I’ll take the smaller crossbody bag.|我就带小一点的斜挎包。
foyer|backpack|双肩包|Hang your backpack on the lower hook.|把书包挂在下面的钩子上。
foyer|lanyard|挂绳|My badge is on the blue lanyard.|我的工牌挂在蓝色挂绳上。
foyer|coin purse|零钱包|My change is in the coin purse.|零钱放在零钱包里。
foyer|passport|护照|Double-check that you have your passport.|再确认一下带没带护照。
foyer|badge holder|证件套|I need a new badge holder.|我得换一个证件套。
foyer|card case|卡包|My bus pass is in my card case.|公交卡在卡包里。
foyer|sunglasses|太阳镜|Where did I leave my sunglasses?|我把太阳镜落哪儿了？
foyer|glasses case|眼镜盒|My glasses case is in the side pocket.|眼镜盒在侧袋里。
foyer|charging cable|充电线|Did you remember your charging cable?|你记得带充电线了吗？
foyer|keychain flashlight|钥匙扣小手电|This little flashlight clips onto my keys.|这个小手电可以扣在钥匙上。
foyer|hand sanitizer|免洗洗手液|There’s hand sanitizer in my bag.|我包里有免洗洗手液。
foyer|street map|街道地图|Let’s take a paper map just in case.|我们带张纸质地图以防万一。
foyer|bus pass|公交卡|I can’t find my bus pass.|我的公交卡找不到了。
foyer|earplugs|耳塞|I keep earplugs in a little case.|我把耳塞放在小盒子里。
foyer|dog waste bags|狗便袋|Do we have any dog waste bags left?|还有狗便袋吗？
foyer|dog harness|狗胸背带|Let me put the harness on the dog.|我给狗套上胸背带。
foyer|rubber overshoes|橡胶防水鞋套|Leave the wet overshoes on the mat.|湿鞋套留在垫子上吧。
foyer|shoe tree|鞋撑|I put shoe trees in my dress shoes.|我在皮鞋里放了鞋撑。
foyer|boot jack|脱靴器|I use a boot jack to pull off these boots.|我用脱靴器脱这双靴子。
porch|peephole|门镜，猫眼|I looked through the peephole.|我从猫眼看了一下。
porch|deadbolt|门闩锁|Did you lock the deadbolt?|你把门闩锁锁好了吗？
porch|door hinge|门铰链|The top hinge squeaks.|上面的门铰链吱吱响。
porch|slide bolt|插销|The slide bolt is stuck.|插销卡住了。
porch|suction cup hook|吸盘挂钩|The suction cup hook fell off again.|吸盘挂钩又掉了。
#cosy
parlor|rocking chair|摇椅|I like to read in the rocking chair.|我喜欢坐在摇椅上看书。
parlor|beanbag chair|懒人沙发|The kids love that beanbag chair.|孩子们喜欢那张懒人沙发。
parlor|loveseat|双人小沙发|The loveseat fits under the window.|窗下正好放得下双人小沙发。
parlor|nesting tables|套叠边几|These tables slide under one another.|这几张小桌子能套在一起。
parlor|display cabinet|展示柜|The glass bowls are in the display cabinet.|玻璃碗在展示柜里。
parlor|pendant light|吊灯|The pendant light hangs over the table.|吊灯挂在桌子上方。
parlor|jar candle|杯装蜡烛|Is that candle scented?|那支蜡烛带香味吗？
parlor|reed diffuser|藤条香薰|The scent is coming from the reed diffuser.|香味是藤条香薰散发出来的。
parlor|ceiling fan|吊扇|Could you turn the ceiling fan down?|能把吊扇调慢一点吗？
parlor|air purifier|空气净化器|The air purifier is on the lowest setting.|空气净化器开的是最低挡。
parlor|fireplace|壁炉|Let’s put the chairs near the fireplace.|咱们把椅子摆在壁炉旁。
parlor|fire poker|拨火棍|The poker belongs next to the fireplace.|拨火棍放在壁炉旁边。
parlor|mantel clock|壁炉台座钟|The mantel clock stopped last night.|座钟昨晚停了。
parlor|log basket|柴篮|The log basket is empty.|柴篮空了。
parlor|photo frame|相框|What size photo fits this frame?|这个相框能放多大的照片？
parlor|feather duster|鸡毛掸子|Pass me the feather duster.|把掸子递给我。
parlor|vacuum cleaner|吸尘器|Where do you keep the vacuum cleaner?|吸尘器平时放哪儿？
parlor|handheld vacuum|手持吸尘器|I’ll use the handheld vacuum on the couch.|我用手持吸尘器吸一下沙发。
parlor|robot vacuum|扫地机器人|The robot vacuum got stuck under the couch.|扫地机器人卡在沙发下面了。
parlor|spray mop|喷水拖把|Can you refill the spray mop?|能给喷水拖把加点水吗？
screen|board game|棋盘游戏|Pick a board game for us to play.|挑个桌游一起玩吧。
screen|building blocks|积木|Can you put the blocks back in the bin?|把积木放回收纳箱好吗？
screen|toy train|玩具火车|The toy train is missing a wheel.|玩具火车少了一个轮子。
screen|rocking horse|摇摇马|She’s outgrown the rocking horse.|她长大了，坐不下摇摇马了。
screen|toy robot|玩具机器人|Does the toy robot make any sounds?|这个玩具机器人会发声吗？
#night
bedtime|platform bed|平台床|We’re looking for a low platform bed.|我们想找张矮平台床。
bedtime|canopy bed|四柱帷幔床|The canopy bed has curtains on all sides.|那张四柱床四周都有帷幔。
bedtime|trundle bed|抽拉式子母床|We can pull the extra bed out for guests.|来客人时可以把下面的床拉出来。
bedtime|travel crib|便携婴儿床|Does the hotel have a travel crib?|酒店有便携婴儿床吗？
bedtime|cradle|摇篮|The cradle rocks back and forth.|摇篮前后摇晃。
bedtime|bedroom bench|床尾凳|Leave the blanket on the bench.|把毯子放在床尾凳上。
bedtime|blanket ladder|梯形毯架|I hang the blankets on this ladder.|我把毯子搭在这个梯架上。
bedtime|clip-on reading light|夹式阅读灯|The reading light clips onto my book.|阅读灯能夹在书上。
bedtime|night-light|小夜灯|Leave the night-light on, please.|请把小夜灯开着。
bedtime|bed tray|床上托盘桌|The legs on this bed tray fold up.|这个床桌的腿能折起来。
wardrobe|scrunchies|布艺发圈|I keep my scrunchies on the dresser.|我把发圈放在抽屉柜上。
bedtime|sleep bonnet|睡帽|Where did I leave my sleep bonnet?|我的睡帽放在哪儿了？
bedtime|bath towel|浴巾|I left you a clean towel on the bed.|我在床上给你留了条干净浴巾。
bedtime|pillowcase|枕套|I changed the pillowcases yesterday.|我昨天换了枕套。
bedtime|hot water bottle cover|热水袋套|This cover is nice and soft.|这个热水袋套手感很软。
wardrobe|clothes brush|衣刷|Use the clothes brush on the jacket.|用衣刷刷刷外套吧。
wardrobe|lavender sachet|薰衣草香包|I put a lavender sachet in the drawer.|我在抽屉里放了个薰衣草香包。
wardrobe|sewing basket|针线篮|The spare buttons are in the sewing basket.|备用扣子在针线篮里。
wardrobe|measuring tape|软尺|Can you measure my waist with this tape?|能用这把软尺量量我的腰围吗？
wardrobe|toiletry bag|洗漱包|I keep a spare toothbrush in my toiletry bag.|我在洗漱包里备了一把牙刷。
wardrobe|dress form|裁缝人台|The tailor pinned the fabric to the dress form.|裁缝把布料别在人台上。
wardrobe|tie rack|领带架|This tie rack holds six ties.|这架子能挂六条领带。
wardrobe|drawer organizer|抽屉分隔盒|This drawer organizer keeps my socks in pairs.|这个分隔盒能把袜子成双放好。
wardrobe|packing cube|旅行分装袋|I use a packing cube for shirts.|我用一个旅行分装袋装衬衫。
wardrobe|vacuum storage bag|真空压缩袋|The blankets are in a vacuum storage bag.|毯子在真空压缩袋里。
#pantry
stove|steamer basket|蒸屉|Does this steamer basket fit my pot?|这个蒸屉配我的锅吗？
stove|bamboo steamer|竹蒸笼|I’m using the bamboo steamer for the buns.|我用竹蒸笼蒸包子。
stove|Dutch oven|厚壁炖锅|I cooked the stew in a Dutch oven.|我用厚壁锅炖的肉。
stove|grill pan|条纹煎锅|I like the marks this grill pan leaves.|我喜欢这口锅煎出的条纹。
stove|roasting pan|深烤盘|This roasting pan comes with a rack.|这个深烤盘配一个架子。
stove|potato masher|土豆压泥器|Pass me the potato masher.|把土豆压泥器递给我。
stove|slotted spoon|漏勺|Scoop the dumplings out with a slotted spoon.|用漏勺把饺子捞出来。
stove|garlic press|压蒜器|Is the garlic press in the dishwasher?|压蒜器在洗碗机里吗？
stove|can opener|开罐器|I need a can opener for the beans.|我得用开罐器开这罐豆子。
dining|corkscrew|螺旋开瓶器|Do you have a corkscrew for this bottle?|有能开这瓶酒的螺旋开瓶器吗？
stove|whisk|打蛋器|I’ll use a whisk to mix the batter.|我用打蛋器把面糊搅匀。
stove|zester|果皮刨|I need the zester for the lemon.|我要用果皮刨刨柠檬皮。
dining|ladle|长柄汤勺|Put the ladle next to the soup.|把汤勺搁在汤旁边。
dining|tongs|食物夹|Use the tongs to serve the pasta.|用夹子给大家分意面。
stove|measuring spoons|量勺|The measuring spoons are on a ring.|量勺都串在一个环上。
stove|vegetable peeler|削皮器|Where’s the vegetable peeler?|削皮器放哪儿了？
stove|silicone spatula|硅胶刮刀|Scrape the bowl with a silicone spatula.|用硅胶刮刀把碗边刮干净。
stove|pastry brush|烘焙刷|I use a pastry brush for the egg wash.|我用烘焙刷刷蛋液。
dining|tea strainer|滤茶器|Can I get a tea strainer for these leaves?|能给我个滤茶叶的小滤网吗？
stove|flour sifter|面粉筛|I keep the flour sifter with the baking supplies.|面粉筛和烘焙用品放在一起。
dining|paper towel holder|厨房纸架|The paper towel holder needs a new roll.|厨房纸架该换卷纸了。
dining|dish rack|碗碟沥水架|Let the plates dry on the dish rack.|把盘子放在沥水架上晾干。
dining|sink strainer|水槽滤网|Could you empty the sink strainer?|能把水槽滤网里的东西倒了吗？
dining|dish soap|洗洁精|There’s no dish soap left.|洗洁精用完了。
dining|dish towel|擦碗布|Grab a dry dish towel.|拿条干的擦碗布。
#plants
green|lavender|薰衣草|The lavender smells lovely.|薰衣草真香。
green|sunflower|向日葵|That sunflower grew taller than the railing.|向日葵长得比栏杆还高了。
green|geranium|天竺葵|The red geranium is blooming again.|红色天竺葵又开花了。
green|hydrangea|绣球花|Look at those blue hydrangeas.|看那些蓝色绣球花。
green|daisy|雏菊|I put some daisies in a vase.|我把几枝雏菊插进花瓶。
green|aloe vera|芦荟|The aloe vera is in the smaller pot.|芦荟在小一点的盆里。
green|snake plant|虎尾兰|The snake plant has a new leaf.|虎尾兰长了片新叶。
green|monstera|龟背竹|The monstera is taking over the corner.|龟背竹快把整个角落占满了。
green|bonsai|盆景|Is that a real bonsai tree?|那棵盆景树是真的吗？
green|pothos|绿萝|The pothos is trailing down the shelf.|绿萝从架子上垂下来了。
green|lemon tree|柠檬树|We picked three lemons from our tree.|我们从自家的树上摘了三个柠檬。
green|chili plant|辣椒植株|The chili plant is finally covered in red peppers.|辣椒终于结满红果了。
green|basil plant|罗勒盆栽|Snip a few leaves off the basil plant.|从罗勒盆栽上剪几片叶子。
green|mint plant|薄荷盆栽|I picked some mint for our drinks.|我摘了点薄荷放饮料里。
green|rosemary plant|迷迭香盆栽|I brought the rosemary plant inside.|我把那盆迷迭香搬进来了。
green|bamboo stakes|竹支撑杆|These bamboo stakes are too short.|这些竹支撑杆太短了。
green|hose nozzle|水管喷头|This nozzle fits our garden hose.|这个喷头能装在咱家的水管上。
green|rain gauge|雨量计|How much rain did the gauge collect?|雨量计里接了多少雨？
green|soil scoop|铲土勺|Hand me the soil scoop.|把铲土勺递给我。
green|plant mister|植物喷雾壶|Can you refill the mister?|能给喷雾壶加点水吗？
patio|birdhouse|鸟屋|There’s a birdhouse outside our window.|窗户外面有个鸟屋。
patio|solar garden light|太阳能庭院灯|That solar light comes on at dusk.|那盏太阳能灯天黑就亮。
patio|garden gnome|花园小矮人摆件|Who moved the garden gnome?|谁挪了那个小矮人摆件？
patio|pinwheel|小风车|The pinwheel is spinning again.|小风车又转起来了。
patio|rope|绳子|I coiled up the rope.|我把绳子盘了起来。
#shed
bench|utility bucket|多用途提桶|Use the bucket with the handle.|用那个带提手的桶。
bench|shelving unit|多层置物架|This shelving unit holds all our paint.|我们的油漆都放在这个置物架上。
bench|step stool|踏脚凳|I’ll get the step stool.|我去拿踏脚凳。
bench|rolling tool chest|带轮工具柜|The tool chest has a drawer for sockets.|这个工具柜有个抽屉专门放套筒。
bench|hand truck|两轮搬运车|Let’s move these boxes with the hand truck.|咱们用搬运车搬这些箱子吧。
hobby|storage tote|带盖收纳箱|The camping gear is in the blue storage tote.|露营装备在蓝色收纳箱里。
bench|wire spool|金属线轴|There’s a spool of wire on the bench.|台上有一卷金属丝。
bench|work apron|工作围裙|My pencil is in my apron pocket.|铅笔在围裙口袋里。
bench|tool case|硬壳工具箱|Put the drill back in its case.|把电钻放回工具箱里。
bench|air compressor|空气压缩机|Is the air compressor still in the garage?|空压机还在车库里吗？
bench|hacksaw|钢锯|I need a new blade for this hacksaw.|这把钢锯需要换锯条。
bench|pruning saw|修枝锯|Do we still have the pruning saw?|那把修枝锯还在吗？
bench|hedge shears|篱笆剪|The hedge shears have long handles.|篱笆剪的把手很长。
bench|hoe|锄头|Is that your garden hoe?|那是你家的锄头吗？
bench|spade|铁锹|I left the spade by the shed.|我把铁锹放在工具棚旁边了。
hobby|bike chain|自行车链条|My bike chain came off.|我的自行车掉链子了。
hobby|bike saddle|自行车鞍座|The saddle is a bit high for me.|车座对我来说有点高。
hobby|bike bell|自行车铃|The bell on my bike is broken.|我的自行车铃坏了。
hobby|U-lock|U形锁|I left the U-lock in my bag.|我把U形锁放包里了。
hobby|cycling gloves|骑行手套|These cycling gloves fit perfectly.|这副骑行手套正合手。
hobby|flying disc|飞盘|Let’s take the flying disc to the park.|咱们带飞盘去公园吧。
hobby|football|美式橄榄球|Want to throw a football around?|想传会儿橄榄球吗？|美国这里指美式橄榄球，英国 football 通常指足球。
hobby|baseball bat|棒球棒|The baseball bat is by the door.|棒球棒在门边。
hobby|beach towel|沙滩巾|Did you pack the beach towels?|沙滩巾装好了吗？
hobby|shuttlecock|羽毛球|Do we have any spare shuttlecocks?|还有备用的羽毛球吗？
`.trim();
