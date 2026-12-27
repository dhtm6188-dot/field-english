// 图集按行读取。每张独立图片对应一条可收藏的词卡及一个实用例句。
const tileData = `
#hardware
tools|claw hammer|羊角锤|Can I borrow your claw hammer to pull out this nail?|能借一下你的羊角锤拔这根钉子吗？
tools|tape measure|卷尺|Do you have a tape measure? I need the width of the shelf.|有卷尺吗？我得量一下搁板宽度。
tools|flathead screwdriver|一字螺丝刀|I need a flathead screwdriver, not a Phillips.|我要一字螺丝刀，不是十字的。
tools|adjustable wrench|活动扳手|Is this adjustable wrench big enough for that nut?|这把活动扳手够大，能拧那个螺母吗？
tools|pliers|钳子|Could you pass me those pliers?|能把那把钳子递给我吗？
tools|cordless drill|充电式电钻|Does this cordless drill come with a battery?|这把充电式电钻配电池吗？
tools|drill bit|钻头|Which drill bit fits this drill?|这台电钻能装哪个钻头？
tools|handsaw|手锯|Where do you keep the handsaw?|你把手锯放哪儿了？
tools|spirit level|水平尺|Can we check the shelf with a spirit level?|能用水平尺量量搁板平不平吗？
paint|utility knife|美工刀|Do you sell spare blades for this utility knife?|有这种美工刀的替换刀片吗？
tools|bolt|螺栓|This bolt is a little too short.|这根螺栓有点短。
tools|hex nut|六角螺母|I need a hex nut that fits this bolt.|我要一颗配这个螺栓的六角螺母。
tools|flat washer|平垫圈|One flat washer is missing from the bag.|袋子里少了一个平垫圈。
tools|wood screw|木螺钉|Do these wood screws come in a shorter length?|这种木螺钉有短一点的吗？
tools|nail|钉子|The head of this nail is sticking out.|这根钉子的钉帽露出来了。
tools|hinge|合页，铰链|The top hinge on the cabinet door is loose.|柜门上面的铰链松了。
tools|padlock|挂锁|Does this padlock come with two keys?|这把挂锁配两把钥匙吗？
paint|duct tape|布基胶带|I’m looking for a roll of silver duct tape.|我想买一卷银色布基胶带。
paint|paintbrush|油漆刷|I need a small paintbrush for the corners.|我需要一把刷墙角的小漆刷。
paint|paint roller|油漆滚筒|Can I get a wider paint roller?|有宽一点的滚筒吗？
tools|hard hat|安全帽|Where can I pick up a hard hat?|我在哪儿领安全帽？
tools|safety goggles|护目镜|Do these safety goggles fit over glasses?|这副护目镜能套在眼镜外面吗？
tools|work gloves|劳保手套|Do you have these work gloves in a medium?|这款劳保手套有中号吗？
tools|toolbox|工具箱|I left the wrench in the red toolbox.|我把扳手放在红色工具箱里了。
paint|stepladder|人字梯|Does this stepladder fold flat?|这架人字梯能折起来平放吗？
#bathroom
vanity|toothbrush|牙刷|Do you have a soft-bristled toothbrush?|有软毛牙刷吗？
vanity|toothpaste|牙膏|We’re almost out of toothpaste.|牙膏快用完了。
vanity|dental floss|牙线|Is the dental floss next to the toothpaste?|牙线在牙膏旁边吗？
vanity|mouthwash|漱口水|Do you sell travel-size mouthwash?|有旅行装漱口水吗？
vanity|hairbrush|发刷|Can you get my hairbrush from the bathroom?|能把卫生间里的发刷拿来吗？
vanity|comb|梳子|I need a wide-tooth comb.|我需要一把宽齿梳。
vanity|hair dryer|吹风机|Is there a hair dryer in the room?|房间里有吹风机吗？
vanity|razor|剃须刀|I forgot to pack my razor.|我忘带剃须刀了。
vanity|nail clippers|指甲剪|Have you seen my nail clippers?|你见过我的指甲剪吗？
vanity|tweezers|镊子|There’s a pair of tweezers in the drawer.|抽屉里有把镊子。
shower|bar of soap|一块香皂|Could we get another bar of soap?|能再给我们一块香皂吗？
vanity|soap dispenser|洗手液按压瓶|The soap dispenser is empty.|洗手液瓶空了。
shower|bath sponge|沐浴海绵|Where can I hang this bath sponge?|这个沐浴海绵挂在哪儿？
shower|bath towels|浴巾|Could we have two clean bath towels?|能给我们两条干净浴巾吗？
shower|bathrobe|浴袍|Is that bathrobe yours?|那件浴袍是你的吗？
vanity|toilet paper|卫生纸|Where’s the spare toilet paper?|备用卫生纸放哪儿了？
vanity|plunger|马桶吸，皮搋子|Is there a plunger under the sink?|洗手池下有马桶吸吗？
vanity|toilet brush|马桶刷|We need a new toilet brush.|我们得换把马桶刷。
vanity|toilet|马桶|The toilet won’t flush.|马桶冲不了水。
shower|bathtub|浴缸|Does the room have a bathtub or just a shower?|房间有浴缸还是只有淋浴？
shower|showerhead|淋浴喷头|Can you adjust the height of the showerhead?|喷头的高度可以调吗？
vanity|faucet|水龙头|The faucet keeps dripping.|水龙头一直滴水。|英国常说 tap。
vanity|hand mirror|手持镜|Could I use your hand mirror for a second?|能借你的手持镜照一下吗？
vanity|bathroom scale|体重秤|The bathroom scale needs new batteries.|体重秤得换电池了。
shower|shower curtain|浴帘|Please pull the shower curtain closed.|请把浴帘拉好。
#closet
shirt|T-shirt|短袖T恤|Do you have this T-shirt in white?|这件短袖有白色的吗？
shirt|polo shirt|翻领运动衫|Is a polo shirt okay for the event?|活动穿翻领运动衫可以吗？
shirt|button-up shirt|前襟系扣衬衫|I need a blue button-up shirt for work.|我上班需要一件蓝色系扣衬衫。
jacket|hoodie|连帽卫衣|I left my hoodie on the bus.|我把卫衣落在公交车上了。
shirt|cardigan|针织开衫|I keep a cardigan at my desk.|我在工位放了件针织开衫。
jacket|trench coat|风衣|Does this trench coat come with a belt?|这件风衣配腰带吗？
jacket|leather jacket|皮夹克|The leather jacket feels tight across the shoulders.|这件皮夹克肩膀有点紧。
jacket|puffer jacket|绗缝蓬松外套|Is this puffer jacket filled with down?|这件蓬松外套填充的是羽绒吗？
jacket|blazer|西装外套|I’m looking for a navy blazer.|我想买件藏蓝色西装外套。
jacket|raincoat|雨衣|Can I try on the yellow raincoat?|可以试试那件黄色雨衣吗？
jeans|jeans|牛仔裤|Do these jeans stretch at all?|这条牛仔裤有弹性吗？
jeans|cargo pants|多口袋工装裤|These cargo pants have deep pockets.|这条工装裤口袋很深。
jeans|shorts|短裤|Those shorts are a bit long on me.|那条短裤我穿有点长。
jeans|pleated skirt|百褶裙|Can you shorten this pleated skirt?|这条百褶裙能改短吗？
jeans|sundress|夏季无袖连衣裙|I packed a sundress for the beach.|我带了一条夏季连衣裙去海边穿。
shoes|socks|袜子|I need a pair of thicker socks.|我需要一双厚一点的袜子。
shoes|running shoe|跑鞋|Does this running shoe come in a wide fit?|这款跑鞋有宽版吗？
shoes|ankle boot|短靴|The zipper on my left ankle boot is stuck.|我左脚短靴的拉链卡住了。
shoes|sandal|凉鞋|The strap on this sandal broke.|这只凉鞋的带子断了。
shoes|slipper|拖鞋|I can only find one slipper.|我只找到一只拖鞋。
jacket|baseball cap|棒球帽|Is this baseball cap adjustable?|这顶棒球帽能调大小吗？
jacket|beanie|针织便帽|I left my beanie in my coat pocket.|我把针织帽放在外套口袋里了。
jacket|scarf|围巾|This scarf is a little itchy.|这条围巾有点扎。
jeans|belt|皮带|Could you add a hole to this belt?|能给这条皮带多打一个孔吗？
shirt|tie|领带|Do I need to wear a tie?|我需要打领带吗？
#butcher
meat|whole chicken|整鸡|Could you cut up this whole chicken for me?|能帮我把这只整鸡切成块吗？
meat|chicken drumstick|鸡小腿，琵琶腿|I’d like six chicken drumsticks.|我要六只鸡小腿。
meat|chicken wing|鸡翅|Can you split the chicken wings at the joints?|能把鸡翅沿关节分开吗？
meat|chicken breast|鸡胸肉|I’d like two boneless chicken breasts.|我要两块去骨鸡胸肉。
meat|chicken thigh|鸡大腿肉|Do you have skin-on chicken thighs?|有带皮鸡大腿肉吗？
meat|T-bone steak|丁骨牛排|How thick is this T-bone steak?|这块丁骨牛排有多厚？
meat|ground beef|牛肉馅|How lean is the ground beef?|这牛肉馅的瘦肉比例是多少？|英国常说 minced beef 或 beef mince。
meat|beef cubes|牛肉块|Could I get a pound of beef cubes for stew?|给我一磅炖肉用的牛肉块好吗？
meat|thinly sliced beef|薄切牛肉片|Do you have thinly sliced beef for hot pot?|有涮火锅用的薄牛肉片吗？
meat|beef strips|牛肉条|Can you cut this into beef strips for a stir-fry?|能把这块切成炒菜用的牛肉条吗？
meat|pork belly|五花肉|Please leave the skin on the pork belly.|五花肉请留皮。
meat|pork ribs|猪肋排|Can you cut these pork ribs into shorter pieces?|能帮我把猪肋排剁短些吗？
meat|pork chop|猪排|I’d like two bone-in pork chops.|我要两块带骨猪排。
meat|bacon|培根|I need four slices of bacon.|我要四片培根。
meat|sausages|香肠|Do these sausages contain pork?|这些香肠含猪肉吗？
meat|salmon fillet|三文鱼柳|Could you leave the skin on the salmon fillet?|三文鱼柳能留皮吗？
meat|whole fish|整条鱼|Could you clean this whole fish for me?|能帮我把这条鱼处理干净吗？
meat|shrimp|虾|Are these shrimp already peeled?|这些虾去过壳了吗？
meat|squid|鱿鱼|Could you cut the squid into rings?|能把鱿鱼切成圈吗？
meat|clams|蛤蜊|How much are the clams per pound?|蛤蜊一磅多少钱？
prep|cutting board|菜板|Could you pass me a clean cutting board?|能递给我一块干净的菜板吗？
prep|chef’s knife|主厨刀|Where do you keep the chef’s knife?|主厨刀放哪儿？
prep|cleaver|中式菜刀，砍刀|Do you have a smaller cleaver?|有小一号的中式菜刀吗？
prep|kitchen shears|厨房剪刀|Can I borrow the kitchen shears?|能借用一下厨房剪刀吗？
prep|meat mallet|松肉锤|I use a meat mallet to flatten the cutlets.|我用松肉锤把肉排敲薄。
#spices
spice|garlic|大蒜|Peel two cloves of garlic, please.|请剥两瓣蒜。
spice|ginger|生姜|Do we have any fresh ginger?|家里还有鲜姜吗？
spice|red chili pepper|红辣椒|One red chili pepper is enough.|放一个红辣椒就够了。
spice|scallions|小葱|Save some scallions for the garnish.|留点小葱最后撒上去。|美国也常说 green onions。
spice|red onion|紫洋葱|Can I get that without red onion?|可以不放紫洋葱吗？
spice|basil|罗勒|Could you tear up a few basil leaves?|能撕几片罗勒叶吗？
spice|rosemary|迷迭香|I put a sprig of rosemary on top.|我在上面放了一小枝迷迭香。
spice|mint|薄荷|Would you like some mint in your tea?|茶里加点薄荷吗？
spice|dill|莳萝|Is that fresh dill on the fish?|鱼上面是新鲜莳萝吗？
spice|bay leaves|香叶，月桂叶|I only need a couple of bay leaves.|我只要两片香叶。
spice|cinnamon sticks|肉桂棒|Do you have cinnamon sticks or just ground cinnamon?|有肉桂棒吗，还是只有肉桂粉？
spice|star anise|八角|I’m looking for whole star anise.|我想买完整的八角。
spice|cloves|丁香|These whole cloves smell strong.|这些整粒丁香味道很浓。|a clove of garlic 是一瓣大蒜。
spice|cardamom pods|小豆蔻荚|Do you have green cardamom pods?|有绿色小豆蔻荚吗？
spice|nutmeg|肉豆蔻|Grate a little nutmeg over the top.|在上面擦一点肉豆蔻碎。
spice|coarse salt|粗盐|Is this coarse salt or fine salt?|这是粗盐还是细盐？
spice|black peppercorns|整粒黑胡椒|We need black peppercorns for the grinder.|我们得买整粒黑胡椒装进研磨瓶。
spice|red pepper flakes|辣椒碎|Could I get some red pepper flakes on the side?|能把辣椒碎另外给我吗？
spice|sesame seeds|芝麻|Sprinkle some sesame seeds over the noodles.|在面条上撒些芝麻。
spice|cumin seeds|孜然粒|The recipe calls for whole cumin seeds.|食谱里要用整粒孜然。
spice|olive oil|橄榄油|Drizzle a little olive oil over the salad.|往沙拉上淋一点橄榄油。
spice|ketchup|番茄酱|Can I get some ketchup for my fries?|薯条能配点番茄酱吗？
spice|mustard|芥末酱|Would you like mustard on that sandwich?|三明治里要加芥末酱吗？
spice|honey|蜂蜜|I like a spoonful of honey in my tea.|我喜欢在茶里加一勺蜂蜜。
spice|butter|黄油|Is the butter salted or unsalted?|这黄油是有盐的还是无盐的？
#automotive
exterior|tire|轮胎|My front tire keeps losing air.|我前轮老是漏气。|英式拼写为 tyre。
exterior|alloy wheel|合金轮毂|There’s a scratch on the alloy wheel.|合金轮毂上有一道划痕。
garage|spark plug|火花塞|Does the estimate include new spark plugs?|报价里包含新火花塞吗？
garage|car battery|汽车电瓶|When was the car battery last replaced?|汽车电瓶上次是什么时候换的？
garage|jumper cables|搭电线|Do you have jumper cables in the trunk?|后备箱里有搭电线吗？
exterior|steering wheel|方向盘|Can I adjust the steering wheel?|方向盘可以调节吗？
exterior|gearshift|换挡杆|The gearshift feels stiff.|换挡杆有点涩。
exterior|seat belt|安全带|The seat belt won’t retract.|安全带收不回去了。
exterior|headrest|头枕|Can you raise the headrest a little?|能把头枕调高一点吗？
exterior|key fob|遥控车钥匙|The key fob isn’t working.|遥控车钥匙没反应。
exterior|side mirror|外后视镜|The passenger-side mirror is cracked.|副驾驶那边的外后视镜裂了。
exterior|rearview mirror|车内后视镜|The rearview mirror is loose.|车内后视镜松了。
exterior|wiper blade|雨刷片|How much is a pair of wiper blades?|一对雨刷片多少钱？
exterior|headlight|前照灯|The left headlight is out.|左边的前照灯不亮了。
garage|taillight|尾灯|Is it the taillight or the brake light?|是尾灯还是刹车灯？
garage|brake rotor|刹车盘|Is there a problem with the brake rotor?|刹车盘有问题吗？
garage|brake pads|刹车片|How worn are the brake pads?|刹车片磨损程度如何？
garage|coil spring|螺旋弹簧|Which coil spring needs replacing?|哪个螺旋弹簧需要换？
garage|shock absorber|减震器|Is that price for one shock absorber or two?|这个价格是一个减震器还是两个？
garage|muffler|排气消声器|The muffler sounds louder than usual.|消声器听起来比平时响。
garage|scissor jack|剪式千斤顶|Is a scissor jack included with the car?|这辆车随车配剪式千斤顶吗？
garage|lug wrench|轮胎螺母扳手|Is the lug wrench with the spare tire?|轮胎扳手和备胎放一起了吗？
garage|traffic cone|交通锥|There’s a traffic cone behind the car.|车后面有个路锥。
garage|warning triangle|三角警示牌|Is there a warning triangle in the emergency kit?|应急包里有三角警示牌吗？
garage|fuel nozzle|加油枪|This fuel nozzle keeps clicking off.|这把加油枪老是自动跳枪。
#actions
tools|measure a board|量木板|Can you measure the board before we buy it?|买之前你能量量这块木板吗？
tools|tighten a screw|拧紧螺丝|Could you tighten the screw on this handle?|能帮我拧紧这个把手上的螺丝吗？
tools|hammer in a nail|把钉子钉进去|I need to hammer in one more nail.|我还得再钉一根钉子。
paint|paint a wall|刷墙|We’re going to paint this wall yellow.|我们打算把这面墙刷成黄色。
vanity|wash your hands|洗手|Did you wash your hands?|你洗过手了吗？
vanity|brush your teeth|刷牙|I’m going to brush my teeth.|我去刷牙。
vanity|blow-dry your hair|吹干头发|Do you blow-dry your hair every day?|你每天都吹头发吗？
shower|scrub the tiles|刷洗瓷砖|I’ll scrub the tiles if you clean the mirror.|你擦镜子的话，我来刷瓷砖。
shirt|button up a shirt|扣好衬衫纽扣|I can’t button up this shirt at the neck.|这件衬衫领口的扣子我扣不上。
jacket|zip up a jacket|拉上外套拉链|Can you help me zip up my jacket?|能帮我把外套拉链拉上吗？
shoes|tie your shoelaces|系鞋带|Hang on. I need to tie my shoelaces.|等等，我要系鞋带。
laundry|iron a shirt|熨衬衫|I need to iron a shirt for tomorrow.|我得熨一件明天穿的衬衫。
prep|slice a cucumber|把黄瓜切成片|Could you slice the cucumber into thin rounds?|能把黄瓜切成薄圆片吗？
prep|dice an onion|把洋葱切成丁|Dice the onion into small cubes.|把洋葱切成小丁。
spice|sprinkle salt|撒盐|Sprinkle a little salt on top.|在上面撒一点盐。
utensils|stir the soup|搅拌汤|Could you stir the soup for me?|能帮我搅一搅汤吗？
#fruit
produce|apple|苹果|Could you cut this apple into wedges?|能把这个苹果切成瓣吗？
produce|pear|梨|This pear is still a little hard.|这个梨还有点硬。
produce|peach|桃子|Is this peach ripe enough to eat today?|这个桃子今天吃够熟了吗？
produce|plum|李子|There’s a pit in the middle of the plum.|李子中间有个核。
produce|grapes|葡萄|Are these grapes seedless?|这些葡萄无籽吗？
produce|cherries|樱桃|How much are the cherries per pound?|樱桃一磅多少钱？
produce|strawberries|草莓|I’ll take a carton of strawberries.|我要一盒草莓。
produce|blueberries|蓝莓|I put blueberries in my oatmeal.|我会在燕麦粥里加蓝莓。
produce|raspberries|覆盆子|These raspberries are a little tart.|这些覆盆子有点酸。
produce|blackberries|黑莓|We picked a whole bowl of blackberries.|我们摘了整整一碗黑莓。
produce|watermelon|西瓜|Can I buy just half a watermelon?|西瓜能只买半个吗？
produce|cantaloupe|网纹甜瓜|This cantaloupe has orange flesh.|这只网纹甜瓜是橙色果肉的。
produce|honeydew|蜜瓜|Could you cut the honeydew into chunks?|能把蜜瓜切成块吗？
produce|banana|香蕉|I’ll grab a banana for the road.|我拿根香蕉路上吃。
produce|pineapple|菠萝|Could you cut the top off the pineapple?|能把菠萝顶上的叶子切掉吗？
produce|mango|芒果|Do you want the mango sliced or diced?|芒果要切片还是切丁？
produce|avocado|牛油果|I’m looking for an avocado that’s ripe today.|我想找一个今天就能吃的牛油果。
produce|orange|橙子|Could you peel this orange for me?|能帮我剥一下这个橙子吗？
produce|grapefruit|西柚|Would you like half a grapefruit with breakfast?|早餐要不要来半个西柚？
produce|lemon|柠檬|Can I get a slice of lemon in my water?|能在水里加一片柠檬吗？
produce|lime|青柠|Squeeze a little lime over the tacos.|在墨西哥卷饼上挤点青柠汁。
produce|kiwi|猕猴桃|I cut the kiwi in half and eat it with a spoon.|我把猕猴桃对半切开，用勺子挖着吃。
produce|pomegranate|石榴|I sprinkled pomegranate seeds on the salad.|我在沙拉上撒了些石榴籽。
produce|coconut|椰子|Do you sell fresh coconuts here?|这里卖新鲜椰子吗？
produce|fig|无花果|I’ll have a fresh fig with some cheese.|我要一个新鲜无花果配点奶酪。
#veg
produce|cucumber|黄瓜|I need two cucumbers for the salad.|我做沙拉要两根黄瓜。
produce|cauliflower|花椰菜（菜花）|Do you have frozen cauliflower?|有冷冻菜花吗？
produce|cabbage|卷心菜，包菜，圆白菜|Can you shred half a head of cabbage?|能把半颗卷心菜切成丝吗？
produce|napa cabbage|大白菜|We use napa cabbage for the dumpling filling.|我们用大白菜做饺子馅。
produce|bok choy|小白菜|Do you have any baby bok choy?|你们有小棵青菜吗？
produce|spinach|菠菜|I’ll add a handful of spinach to the soup.|我往汤里加一把菠菜。
produce|kale|羽衣甘蓝|Could you remove the tough stems from the kale?|能把羽衣甘蓝的硬梗去掉吗？
produce|celery|芹菜|The recipe calls for two stalks of celery.|这个食谱需要两根芹菜。
produce|asparagus|芦笋|Is the asparagus sold by the bunch?|芦笋是按捆卖吗？
produce|Brussels sprouts|抱子甘蓝|Let’s roast the Brussels sprouts tonight.|今晚烤抱子甘蓝吧。
produce|eggplant|茄子|I’d like the long purple eggplant.|我想要那根长长的紫茄子。
produce|pumpkin|南瓜|Can we save the pumpkin seeds?|能把南瓜籽留下来吗？
produce|bitter melon|苦瓜|Is this bitter melon very bitter?|这根苦瓜苦味重吗？
produce|potato|土豆|Do you want the potato peeled?|土豆要削皮吗？
produce|sweet potato|红薯|This sweet potato is orange inside.|这个红薯的瓤是橙色的。
produce|radish|小萝卜|Can I have a few thin slices of radish?|能给我几片薄薄的小萝卜片吗？
produce|daikon|白萝卜|Could you grate a little daikon?|能擦一点白萝卜泥吗？
produce|beet|甜菜根|This beet turned my hands purple.|这个甜菜根把我的手都染紫了。
produce|lotus root|莲藕|I love how crunchy lotus root is.|我喜欢莲藕脆脆的口感。
produce|enoki mushroom|金针菇|Do you have any fresh enoki mushrooms for hot pot?|有新鲜金针菇涮火锅吗？
produce|bean sprouts|豆芽|Could you leave out the bean sprouts?|能不放豆芽吗？
produce|green beans|四季豆|I’ll trim the ends off the green beans.|我来把四季豆的两头摘掉。
produce|peas|豌豆|Do you sell fresh peas in the pod?|你们卖带荚的新鲜豌豆吗？
produce|corn|玉米|Can I get four ears of corn?|能给我四穗玉米吗？
produce|okra|秋葵|Do you have whole okra or only sliced okra?|有整根秋葵吗，还是只有切片的？
#groceries
produce|almond|杏仁|Would you like some sliced almonds on top?|上面要不要撒点杏仁片？
produce|peanut|花生|Are these peanuts still in the shell?|这些花生还带壳吗？
produce|walnut|核桃|I cracked a walnut and took out the kernel.|我敲开一颗核桃，取出了核桃仁。
produce|cashew|腰果|Do you have unsalted cashews?|有无盐腰果吗？
produce|pistachio|开心果|These pistachios are already shelled.|这些开心果已经去壳了。
produce|hazelnut|榛子|Can I get a small bag of roasted hazelnuts?|我想要一小袋烤榛子。
produce|sunflower seeds|葵花籽|Do you have sunflower seeds without the shells?|有去壳的葵花籽吗？
produce|raisins|葡萄干|Does this bread have raisins in it?|这面包里有葡萄干吗？
produce|dried apricots|杏干|I packed some dried apricots for the hike.|我带了点杏干，徒步时吃。
produce|dates|椰枣|Do these dates have pits?|这些椰枣带核吗？
produce|chickpeas|鹰嘴豆|I need a can of chickpeas to make hummus.|我得买一罐鹰嘴豆做鹰嘴豆泥。
produce|lentils|扁豆粒|There are some lentils left in the jar.|罐子里还剩一点扁豆。
produce|black beans|黑豆|Could I get a side of black beans?|可以加一份黑豆当配菜吗？
produce|edamame|毛豆|Do you want the edamame in the pods or shelled?|你想要带荚的毛豆还是毛豆仁？
produce|oats|燕麦|I’m looking for rolled oats, not instant oats.|我想找压片燕麦，不是即食燕麦。
produce|rice|大米|Could I have a small bowl of rice?|能给我一小碗米饭吗？
produce|noodles|面条|I’d like a bowl of noodles, please.|麻烦给我一碗面。
produce|pasta|意大利面|Which aisle is the dried pasta in?|干意大利面在哪条过道？
produce|flour|面粉|I need a bag of all-purpose flour.|我要一袋中筋面粉。
produce|tortilla|薄饼|Could we get a few extra tortillas?|能多给我们几张墨西哥薄饼吗？
produce|cheese|奶酪|Could you cut me a wedge of that cheese?|能把那块奶酪切一角给我吗？
produce|yogurt|酸奶|Is this yogurt plain or flavored?|这是原味酸奶还是调味酸奶？
produce|eggs|鸡蛋|I’ll take half a dozen eggs.|我要六个鸡蛋。
produce|tofu|豆腐|Do you have firm tofu for stir-frying?|有适合炒菜的老豆腐吗？
produce|whole wheat bread|全麦面包|Could you slice this loaf of whole wheat bread?|能把这条全麦面包切片吗？
#cafe
coffee|espresso|意式浓缩|I’ll have a single espresso, please.|我想要一份单份意式浓缩。
coffee|iced latte|冰拿铁|I’ll have a medium iced latte.|我要一杯中杯冰拿铁。
coffee|cappuccino|卡布奇诺|Can I get a cappuccino with extra foam?|我要一杯多加奶泡的卡布奇诺。
coffee|coffee beans|咖啡豆|Could you grind these coffee beans for me?|能帮我把这些咖啡豆磨成粉吗？
coffee|pour-over|手冲咖啡|Which beans are you using for the pour-over today?|今天手冲用的是哪款豆子？
coffee|hot chocolate|热巧克力|Do you put whipped cream on the hot chocolate?|你们的热巧克力上加打发奶油吗？
coffee|lemonade|柠檬饮料|Is the lemonade freshly made?|柠檬饮料是现做的吗？
coffee|smoothie|果昔|What fruit goes into this smoothie?|这杯果昔里放了哪些水果？
coffee|matcha latte|抹茶拿铁|Is the matcha latte sweetened?|这杯抹茶拿铁加糖了吗？
coffee|orange juice|橙汁|Can I get a small orange juice with breakfast?|早餐能配一小杯橙汁吗？
coffee|muffin|松饼蛋糕|Could you warm up this blueberry muffin?|能帮我热一下这个蓝莓玛芬吗？
coffee|scone|司康|Does the scone come with jam?|司康配果酱吗？
coffee|bagel|贝果|Could you toast my bagel, please?|能帮我把贝果烤一下吗？
coffee|donut|甜甜圈|I’d like the donut with pink frosting.|我想要那个粉色糖霜甜甜圈。
coffee|cookie|曲奇|Do you have any chocolate chip cookies left?|还有巧克力豆曲奇吗？
coffee|brownie|布朗尼|Can we split a brownie?|咱俩分一块布朗尼好吗？
coffee|cinnamon roll|肉桂卷|I’ll take a cinnamon roll to go.|我要一个肉桂卷，带走。
coffee|banana bread|香蕉面包|Can I have a slice of banana bread?|可以给我一片香蕉面包吗？
coffee|ice cream|冰淇淋|One scoop of vanilla ice cream in a cone, please.|我要一球香草冰淇淋，装蛋筒里。
coffee|apple pie|苹果派|Could I have a slice of apple pie to go?|能给我一块苹果派带走吗？
coffee|scrambled eggs|炒蛋|I’d like scrambled eggs with my toast.|我想用炒蛋配吐司。
coffee|sunny-side up|单面煎蛋|I’d like my egg sunny-side up, please.|我的鸡蛋想要单面煎的。
coffee|breakfast sandwich|早餐三明治|Could you leave the ham off my breakfast sandwich?|我的早餐三明治能不放火腿吗？
coffee|pancakes|美式松饼|How many pancakes come in a stack?|一份有几张松饼？
coffee|waffle|华夫饼|Could I get a waffle with the syrup on the side?|我要一份华夫饼，糖浆请另外放。
`.trim();
