// 场景 | 小任务 | 表达出现在哪一方 | 情境 | 双语问答四栏 | 表达 | 释义 | 语气
const exchanges = `
plan|机票价格|A|朋友一起挑航班|That nonstop costs an arm and a leg.|那班直飞贵得离谱。|Let’s look at flights with a layover.|看看中转航班吧。|cost an arm and a leg|贵得离谱|英美口语。跟朋友感叹票贵，向客服询价时直接问 How much is it?
plan|选航班|B|朋友商量是否订票|Should we book the red-eye?|要订那班红眼航班吗？|Let’s sleep on it.|咱们明天再决定吧。|sleep on it|先想一晚再决定|英美日常表达。这里是把决定留到明天。
checkin|找值机柜台|A|和同伴一起排队|Can you save my spot while I grab some water?|我去买水，你能帮我留一下位置吗？|Sure, but be quick. The line’s moving fast.|行，快点啊，队伍走得很快。|save my spot|帮我留个位置|美式口语。适合已经一起排队的同伴。
checkin|听懂柜台短句|B|柜台办完手续|Do you need anything else from me?|还需要我提供什么吗？|Nope, you’re all set. Here’s your boarding pass.|不用啦，手续都办好了。这是登机牌。|you’re all set|都办妥了|美国服务场景常听到。只是这一步完成了。
security|随身物品|A|排队时朋友提醒|Heads up, your backpack’s open.|提醒你一下，背包拉链开了。|Thanks for catching that.|谢谢你帮我看到。|heads up|提醒一下，当心|口语。注意后面的具体信息，紧急喊出时也有“小心”的意思。
security|拿回随身物品|A|过安检后和同伴会合|That took forever!|可算过完了！|Yeah. Let’s make sure we have everything.|是啊。看看东西拿齐没有。|take forever|花了老半天|同伴之间夸张地抱怨等得久，别用来催安检员。
gate|问路听方向|B|同伴看错登机口|I thought you said B12.|我还以为你说的是 B12。|My bad, it’s B20. Let’s go.|我弄错了，是 B20。走吧。|my bad|是我弄错了|美式口语。适合承认看错号码之类的小失误。
gate|分组登机|A|快到登机口时|We’re cutting it close. Are they still boarding?|时间快来不及了。还在登机吗？|Yes, that’s our group now.|还在，刚好轮到我们这组。|cut it close|时间卡得很紧|偏美式，常用于同伴间。英国也常说 cut it fine。
flight|身体感受|B|长途飞行后和英国朋友聊天|Fancy grabbing breakfast when we land?|落地去吃个早饭吗？|I’m knackered. I just want to sleep.|我累趴了，只想睡觉。|knackered|累坏了|英式俚语，熟人之间用。对不熟的人说 I’m exhausted 更稳妥。
flight|点餐饮料|B|邻座刚醒|Did I miss the drinks cart?|我错过饮料车了吗？|Yeah, you were out like a light.|是啊，你一下就睡熟了。|out like a light|一下就睡着了|英美口语。这里形容同伴很快睡熟。
entry|住宿与行程|A|排队时和同行朋友核对材料|Have you got the hotel address handy?|酒店地址现在能翻出来吗？|Yeah, I’ve got it right here.|能，就在这儿。|have something handy|把某物备在手边|同伴之间确认材料，handy 表示随时能取用。
entry|听懂问题|B|办完手续向朋友报平安|How did it go?|刚才顺利吗？|It went smoothly. I was a bundle of nerves, though.|挺顺利的，不过我紧张坏了。|a bundle of nerves|紧张得不行|对朋友描述自己的感受。接受问询时按真实情况回答。
bags|找到转盘|A|在转盘边请同伴帮忙|Can you keep an eye out for a red suitcase?|帮我留意一下红色箱子好吗？|Sure. Does it have a green ribbon?|行，带绿丝带的那个吗？|keep an eye out for|帮忙留意|强调留神找还没出现的东西。keep an eye on 多指照看眼前的东西。
bags|破损与遗失|B|取到迟迟没来的箱子|There it is, behind the blue one!|找到了！在蓝箱子后面！|What a relief! I thought it was lost.|终于放心了！我还以为丢了。|what a relief|总算松了口气|跟同伴分享虚惊一场后的感受。
taxi|指路和停车|B|朋友顺路捎你到家|Here you go. Is this your building?|到了，是这栋楼吗？|Yes. Cheers for the lift!|对，谢谢你捎我！|cheers|谢了|英国朋友间的随口致谢。美国更常说 Thanks for the ride!
taxi|路况与费用|A|司机碰上晚高峰|Traffic’s a nightmare. Want me to take the back roads?|堵得够呛。要我走小路吗？|Sure, as long as it’s quicker.|行，只要能快点儿。|traffic’s a nightmare|堵得够呛|司机在抱怨路况。回答时说要不要绕路即可。
produce|结账和优惠|A|和室友看草莓价格|Two boxes for three bucks? That’s a steal!|两盒三美元？太划算了！|Let’s get two, then.|那就拿两盒吧。|that’s a steal|太划算了|熟人逛街时用。美国口语里 buck 常指一美元。
produce|牛奶面包和主食|A|和室友核对购物清单|Are we out of eggs?|家里鸡蛋用完了吗？|Yeah, grab a dozen while you’re there.|对，你在那边顺手拿一打吧。|be out of|用完了，没有了|家里说 We’re out of milk，店员也会用这个说法表示卖完了。
kitchen|烹调和火候|B|室友临时张罗晚饭|There’s hardly anything in the fridge.|冰箱几乎空了。|I can whip up some fried rice.|我可以很快炒个饭。|whip up|很快做出一顿吃的|非正式口语。这里指迅速做好饭，和打发奶油的 whip 不同。
kitchen|饭后清洁|B|饭后分工|You cooked, so I’ll do the dishes.|你做的饭，那我来洗碗。|Deal. I’ll put the leftovers away.|说定了。我把剩菜收起来。|deal|说定了|朋友或室友之间表示同意刚才的安排。
coffee|选咖啡|A|下课后英国同学发来邀请|Fancy a coffee?|想喝杯咖啡吗？|Sure. Shall we try the place across the street?|好啊，去试试街对面那家？|fancy a coffee?|想喝杯咖啡吗？|英式随口邀约。美式也可说 Want to grab coffee?
coffee|结账和打包|B|朋友抢着付钱|How much do I owe you for the latte?|拿铁的钱我该给你多少？|It’s on me. You got it last time.|这回我请，上回你付的。|it’s on me|我请客|熟人间指自己来付这笔钱。对方说这句时可以答 Thanks, I’ll get the next one.
home|楼里找路|A|门禁坏了，给邻居发消息|The buzzer’s acting up again.|门禁又不太好使了。|I’ll come down and let you in.|我下楼给你开门。|act up|出毛病，时好时坏|口语。报修时再补一句具体故障，例如 The door won’t unlock.
home|收发快递|B|室友帮忙拿快递|I grabbed your package from the lobby.|我顺手把你的快递从大堂拿上来了。|You’re a lifesaver! It’s my interview outfit.|你可帮了大忙！那是我面试要穿的衣服。|you’re a lifesaver|你可帮了大忙|朋友间热情致谢，常带夸张语气。
apps|聊天和发帖|A|朋友发消息约见面|Hit me up when you get here.|到了联系我。|Will do. I’ll send you a pin.|好，到时我给你发定位。|hit me up|联系我|美式俚语。熟人私聊用，写给老师可以说 Please let me know.
apps|文件共享|B|群聊里找文件|Did you get the link I sent?|我发的链接收到了吗？|I missed it. Can you DM me?|我没看到。能私信我吗？|DM me|私信我|社交平台常用。DM 是 direct message 的缩写，常逐字母读。
friends|先学这些|B|朋友商量周五去哪吃|How about tacos on Friday?|周五吃墨西哥卷饼怎么样？|I’m down. What time?|我可以。几点？|I’m down.|我愿意去。|偏美式的随口答应。I’m feeling down 是心情低落。
friends|改时间和婉拒|B|聚餐后准备回家|Want to go somewhere else?|要不要再去别的地方？|I’m gonna head out. Early start tomorrow.|我先撤啦。明天得早起。|head out|动身，先走了|朋友间自然地告辞。gonna 是 going to 的口语读法。
class|提问和讨论|A|课后找助教|Could I pick your brain about the project?|想请教你几个项目的问题，可以吗？|Sure. What are you working on?|可以，你在做什么？|pick your brain|请教一下|口语。先征求对方同意，正式邮件可用 Could I ask you a few questions?
class|听懂课堂指令|A|和同学核对作业|I’m a bit lost. Which chapter are we on?|我有点儿跟不上了。我们到第几章了？|Chapter five. I’ll send you my notes.|第五章。我把笔记发给你。|I’m lost|我没跟上|课堂上指没听明白。在街上说则可能是真的迷路了。
library|图书馆设施|B|临近期末约同学出门|Want to grab a bite?|去吃点东西吗？|I’ve got to hit the books. My final’s tomorrow.|我得去复习了。明天期末考。|hit the books|用功看书，开始复习|常见美式口语，适合跟同学说。
library|写作与引用|B|讨论室里分配任务|I’ll check the citations. Can you proofread the draft?|我来查引用。你能校对初稿吗？|I’m on it.|这就办。|I’m on it|我这就处理|小组里接下任务时用，不表示已经做完。
`.trim();
