// Pairs contrast two uses. Stars mark the full phrase. Panorama points are one-based.
// Anchor positions use the original 1774 x 887 image. Optional paths use the 448 x 224 preview.
const prepositionGroups = [
  {"id":"in","ipa":["ɪn","ɪn"],"pairs":[
    {"id":"in/place","title":"容器和表面","note":["In puts something inside a container. On puts it in contact with a surface.","找东西先想它在容器里面，还是贴着表面。冰箱里用 in，冰箱门上用 on。"],"examples":[
      {"scene":"kitchen","point":1,"anchor":["refrigerator","冰箱，冷藏柜"],"xy":[148,195],"meaning":["inside a container","在里面"],"lead":["Where's the milk?","牛奶在哪儿？"],"line":["It's *in the fridge*, behind the juice.","在冰箱里，果汁后面。"],"word":"in"},
      {"scene":"study","point":66,"anchor":["glasses","眼镜"],"xy":[1342,775],"meaning":["on a surface","在表面上"],"lead":["Have you seen my glasses?","看到我眼镜了吗？"],"line":["They're *on your desk*.","在你书桌上。"],"word":"on"}
    ]},
    {"id":"in/vehicle","title":"上车之后","note":["Use in for a taxi or car. We normally say on a train, bus or plane as passengers.","坐小汽车或出租车常说 in，乘火车、公交车和飞机通常说 on。上车的动作也相应说 get in 或 get on。"],"examples":[
      {"scene":"street","point":41,"anchor":["taxi","出租车"],"xy":[511,570],"meaning":["inside a small vehicle","坐在出租车里"],"lead":["Need a ride home?","要搭车回家吗？"],"line":["Thanks, I'm already *in a cab*.","谢谢，我已经坐上出租车了。"],"word":"in"},
      {"scene":"station","point":4,"anchor":["train car","车厢"],"xy":[1359,313],"meaning":["aboard public transport","已经上车"],"lead":["Did you make the train?","赶上火车了吗？"],"line":["Yeah, I'm *on the train* now.","赶上了，我已经在车上了。"],"word":"on"}
    ]},
    {"id":"in/building","title":"楼里与碰头点","note":["In highlights the interior. At treats a location as a meeting point without saying which side of the door.","in 明确人在里面。at 可以把建筑物当会合地点，还得再问是在门里还是门外。"],"examples":[
      {"scene":"library","point":10,"anchor":["bookcase","书柜"],"xy":[771,298],"meaning":["inside a building","在建筑内"],"lead":["Are you outside the library?","你在图书馆外面吗？"],"line":["No, I'm *in the library*, by the shelves.","不，我在图书馆里面，靠书架这边。"],"word":"in"},
      {"scene":"campus","point":2,"anchor":["entrance","入口"],"xy":[276,220],"meaning":["a meeting point","约定地点"],"lead":["Where should we meet?","在哪儿碰头？"],"line":["Let's meet *at the entrance*.","咱们在入口碰头吧。"],"word":"at"}
    ]},
    {"id":"in/motion","title":"位置和进入","note":["In answers where. Into emphasizes crossing a boundary. With put, in is also very natural.","in 回答东西在哪里。into 突出从外到内。说 put it in the bag 也很自然，有动作不代表非用 into 不可。"],"examples":[
      {"scene":"park","point":2,"anchor":["cooler","保冷箱"],"xy":[542,676],"meaning":["already inside","已经在里面"],"lead":["Where are the drinks?","饮料呢？"],"line":["They're *in the cooler*.","在保冷箱里。"],"word":"in"},
      {"scene":"market","point":42,"anchor":["shopping basket","购物篮"],"xy":[1204,476],"meaning":["movement inside","从外面放进去"],"lead":["Do we need these apples?","要买这几个苹果吗？"],"line":["Yes, drop them *into the basket*.","要，放进篮子里吧。"],"word":"into"}
    ]},
    {"id":"in/time","title":"多久后和持续多久","note":["In with a future event counts forward from now. For measures the length of an activity.","问什么时候来，in ten minutes 指十分钟后。问能待多久，for ten minutes 指持续十分钟。"],"examples":[
      {"scene":"subway","point":41,"anchor":["subway train","地铁列车"],"xy":[1590,189],"meaning":["time until arrival","多久以后"],"lead":["When's the next train?","下一班车什么时候到？"],"line":["It'll be here *in ten minutes*.","十分钟后到。"],"word":"in"},
      {"scene":"parking","point":15,"anchor":["parking lot","停车场"],"xy":[1020,404],"meaning":["duration","持续多久"],"lead":["Are we staying long?","咱们要待很久吗？"],"line":["No, we're only parking *for ten minutes*.","不，就停十分钟。"],"word":"for"}
    ]},
    {"id":"in/date","title":"月份与日期","note":["Use in for the month as a whole. When the day is specified, switch to on.","只说月份用 in。具体到某一天就用 on，哪怕后面也有月份。"],"examples":[
      {"scene":"bedroom","point":1,"anchor":["bed","床"],"xy":[863,463],"meaning":["during a month","在某个月"],"lead":["When did you buy the bed?","床什么时候买的？"],"line":["We bought it *in May*.","五月买的。"],"word":"in"},
      {"scene":"hotel","point":3,"anchor":["front desk","酒店前台"],"xy":[1516,440],"meaning":["a specific date","具体日期"],"lead":["When do you check out?","哪天退房？"],"line":["We check out *on May fifth*.","五月五号退房。"],"word":"on"}
    ]},
    {"id":"in/dress","title":"穿着与特征","note":["In introduces what someone is wearing. With picks out a feature or something they carry.","按衣着认人用 in，按特征或随身物品认人常用 with。"],"examples":[
      {"scene":"professor","point":7,"anchor":["jacket","夹克"],"xy":[1363,489],"meaning":["wearing","穿着"],"lead":["Which one is Dr. Lee?","哪位是李教授？"],"line":["The woman *in the jacket*.","穿夹克的那位女士。"],"word":"in"},
      {"scene":"clinic","point":7,"anchor":["backpack","双肩包"],"xy":[373,646],"meaning":["carrying","带着"],"lead":["Who's next?","下一位是谁？"],"line":["The guy *with the backpack*.","背着双肩包的那位。"],"word":"with"}
    ]},
    {"id":"in/language","title":"语言和工具","note":["In names a language or medium. With names the tool in your hand.","用什么语言或媒介写常用 in，手里拿什么工具用 with。in ink 和 with a pen 都可以说。"],"examples":[
      {"scene":"classroom","point":2,"anchor":["chalkboard","黑板"],"xy":[899,150],"meaning":["language used","使用某种语言"],"lead":["Can I write the answer in Chinese?","我能用中文写答案吗？"],"line":["Please write it *in English* on the board.","请用英语写在黑板上。"],"word":"in"},
      {"scene":"post","point":34,"anchor":["pen","钢笔"],"xy":[572,730],"meaning":["writing tool","用某种工具"],"lead":["Should I use a pencil?","要用铅笔吗？"],"line":["I'd address the envelope *with a pen*.","我会用钢笔在信封上写地址。"],"word":"with"}
    ]},
    {"id":"in/line","title":"排队与前后顺序","note":["In line means part of a queue in everyday American English. Behind locates you relative to another person.","美式英语里排队常说 in line。说明排在谁后面，用 behind。"],"examples":[
      {"scene":"subway","point":99,"anchor":["wait in line","排队等候"],"xy":[708,369],"meaning":["part of a queue","在队伍中"],"lead":["Are you waiting for someone?","你在等人吗？"],"line":["No, I'm *in line* for a ticket.","不是，我在排队买票。"],"word":"in"},
      {"scene":"airport","point":44,"anchor":["suitcase","行李箱"],"xy":[1019,682],"meaning":["farther back","在某人后面"],"lead":["Where are you in line?","你排在哪儿？"],"line":["I'm *behind the man* with the red suitcase.","我在拉红箱子的男士后面。"],"word":"behind"}
    ]},
    {"id":"in/region","title":"区域和街道","note":["Use in for a neighborhood. Use on for a street when giving a location in the US.","说在哪个街区常用 in。美式英语里说店开在哪条街上常用 on，再具体到门牌号就常用 at。"],"examples":[
      {"scene":"homes","point":1,"anchor":["front door","正门"],"xy":[1016,319],"meaning":["within an area","在某个区域内"],"lead":["Did you move far?","你搬得远吗？"],"line":["No, we're still *in the same neighborhood*.","不远，还在同一个街区。"],"word":"in"},
      {"scene":"street","point":17,"anchor":["street sign","路牌"],"xy":[695,217],"meaning":["on a named street","在某条街上"],"lead":["Where's the new bakery?","新面包店在哪儿？"],"line":["It's *on Oak Street*, near the light.","在橡树街上，红绿灯附近。"],"word":"on"}
    ]},
  ]},
  {"id":"on","ipa":["ɑːn","ɒn"],"pairs":[
    {"id":"on/wall","title":"贴在表面与悬在上方","note":["On suggests attachment or contact. Above gives a higher position, even if both objects touch a wall.","on 说明附着在哪个表面，above 说明比什么高。同一幅画可以既 on the wall 又 above the sofa。"],"examples":[
      {"scene":"kitchen","point":2,"anchor":["fridge magnet","冰箱贴"],"xy":[126,145],"meaning":["attached to a surface","吸附在表面"],"lead":["Where did you stick the magnet?","磁贴贴哪儿了？"],"line":["It's *on the fridge door*.","贴在冰箱门上。"],"word":"on"},
      {"scene":"living","point":1,"anchor":["sofa","沙发"],"xy":[860,459],"meaning":["higher than","在上方"],"lead":["Where should we hang the painting?","画挂在哪儿合适？"],"line":["How about *above the sofa*?","放沙发上方怎么样？"],"word":"above"}
    ]},
    {"id":"on/page","title":"页码和内容","note":["Find material on a page or in a book. Think of a visible page versus a whole work.","找某一页的内容用 on，提到整本书里的内容用 in。"],"examples":[
      {"scene":"library","point":8,"anchor":["page","书页"],"xy":[686,582],"meaning":["page reference","在某一页"],"lead":["Where's that chart?","那张图表在哪儿？"],"line":["It's *on page twelve*.","在第十二页。"],"word":"on"},
      {"scene":"bookstore","point":2,"anchor":["textbook","教材"],"xy":[167,297],"meaning":["inside a work","书里有"],"lead":["Do we need separate readings?","还要另外买阅读材料吗？"],"line":["Most of them are *in the textbook*.","大多数都在课本里。"],"word":"in"}
    ]},
    {"id":"on/day","title":"某天的早晨","note":["A named day takes on even with morning. A general part of the day usually takes in.","morning 前有具体哪一天就用 on。泛指早上常用 in the morning。"],"examples":[
      {"scene":"clinic","point":90,"anchor":["wait for an appointment","等候就诊"],"xy":[207,592],"meaning":["a particular morning","某天上午"],"lead":["When's your appointment?","你约的什么时候？"],"line":["It's *on Friday morning*.","周五上午。"],"word":"on"},
      {"scene":"bathroom","point":1,"anchor":["bathtub","浴缸"],"xy":[284,526],"meaning":["a part of the day","泛指早上"],"lead":["When do you usually take a bath?","你一般什么时候泡澡？"],"line":["Usually *in the morning*.","通常早上。"],"word":"in"}
    ]},
    {"id":"on/punctual","title":"准点与来得及","note":["On time means on schedule. In time means early enough for something, even after a delay.","on time 看有没有按时。in time 看有没有赶上要做的事，晚点了也可能还来得及。"],"examples":[
      {"scene":"airport","point":4,"anchor":["on time","准点"],"xy":[360,150],"meaning":["as scheduled","准时"],"lead":["Was your flight delayed?","你的航班晚点了吗？"],"line":["No, we left *on time*.","没有，准点起飞。"],"word":"on"},
      {"scene":"station","point":97,"anchor":["catch a train","赶火车"],"xy":[1060,384],"meaning":["early enough","及时赶上"],"lead":["Did you miss the train?","你没赶上车吗？"],"line":["We got there just *in time* to board.","我们刚好来得及上车。"],"word":"in"}
    ]},
    {"id":"on/device","title":"通话与渠道","note":["On the phone describes an activity. By phone tells you which method to use.","on the phone 说正在通话，by phone 则说明通过电话这种方式。by 后通常不加 the。"],"examples":[
      {"scene":"office","point":81,"anchor":["answer the phone","接电话"],"xy":[412,306],"meaning":["engaged in a call","正在通话"],"lead":["Can Pat look at my laptop?","帕特能看看我的电脑吗？"],"line":["Pat's *on the phone* right now.","帕特在打电话。"],"word":"on"},
      {"scene":"dental","point":96,"anchor":["book a cleaning","预约洗牙"],"xy":[1467,206],"meaning":["means of contact","通过电话"],"lead":["Do I have to book online?","我必须网上预约吗？"],"line":["You can also book *by phone*.","你也可以打电话预约。"],"word":"by"}
    ]},
    {"id":"on/floor","title":"楼层与房间","note":["Use on for a floor and in for an enclosed room on that floor.","楼层常看成一层平面用 on，具体房间看成内部空间用 in。"],"examples":[
      {"scene":"hotel","point":35,"anchor":["elevator","电梯"],"xy":[1122,218],"meaning":["level of a building","在第几层"],"lead":["Where's the gym?","健身房在哪儿？"],"line":["It's *on the third floor*, near the elevator.","在三楼电梯旁。"],"word":"on"},
      {"scene":"dorm","point":4,"anchor":["pillow","枕头"],"xy":[175,318],"meaning":["inside a room","在房间内"],"lead":["Where did I leave my pillow?","我的枕头落哪儿了？"],"line":["It's *in your room*, by the headboard.","在你屋里，靠床头板那儿。"],"word":"in"}
    ]},
    {"id":"on/menu","title":"菜单与盘子里","note":["On the menu lists a choice. In a dish identifies an ingredient.","on the menu 表示菜单上有这道菜。in the salad 是沙拉里含有什么。"],"examples":[
      {"scene":"diner","point":1,"anchor":["cheeseburger","芝士汉堡"],"xy":[1140,713],"meaning":["listed as an option","菜单上有"],"lead":["Do they still serve burgers?","他们还卖汉堡吗？"],"line":["Yep, they're *on the menu*.","卖，菜单上还有。"],"word":"on"},
      {"scene":"dininghall","point":7,"anchor":["olive","橄榄"],"xy":[280,310],"meaning":["part of a dish","菜里包含"],"lead":["Are those grapes?","那是葡萄吗？"],"line":["No, there are olives *in the salad*.","不是，沙拉里放的是橄榄。"],"word":"in"}
    ]},
    {"id":"on/side","title":"在左边与往左边","note":["On your left describes a position. To your left can indicate a direction of movement or a relative position.","on your left 说东西在左边。跟 move 这样的动作时，to your left 表示往左挪。"],"examples":[
      {"scene":"subway","point":5,"anchor":["escalator","自动扶梯"],"xy":[890,206],"meaning":["located on one side","在左手边"],"lead":["Where's the escalator?","扶梯在哪儿？"],"line":["It's *on your left*.","在你左手边。"],"word":"on"},
      {"scene":"studio","point":1,"anchor":["photographer","摄影师"],"xy":[246,205],"meaning":["shift in a direction","向左移动"],"lead":["Am I in the shot?","我入镜了吗？"],"line":["Move a little *to your left*.","往你左边挪一点。"],"word":"to"}
    ]},
    {"id":"on/price","title":"打折和售价","note":["On sale often means discounted in the US. For plus a price tells you the amount charged.","美式购物语境里 on sale 常指打折。for 加金额说花了多少钱买到。for sale 则是待售。"],"examples":[
      {"scene":"shoes","point":2,"anchor":["high-top sneaker","高帮运动鞋"],"xy":[1348,603],"meaning":["discounted","正在打折"],"lead":["Are these sneakers full price?","运动鞋是原价吗？"],"line":["No, they're *on sale* today.","不是，今天打折。"],"word":"on"},
      {"scene":"clothing","point":5,"anchor":["dress shirt","正装衬衫"],"xy":[826,204],"meaning":["amount paid","成交价格"],"lead":["How much was that shirt?","那件衬衫多少钱？"],"line":["I got it *for fifteen dollars*.","十五美元买的。"],"word":"for"}
    ]},
    {"id":"on/topic","title":"主题和听众","note":["On introduces a talk's subject. For tells you who it is designed for.","讲座 on 后接内容，for 后面可以是适合的听众。例如 a workshop for students on housing，给学生的住房讲座。"],"examples":[
      {"scene":"conference","point":96,"anchor":["attend a talk","听报告"],"xy":[1619,284],"meaning":["subject matter","围绕某主题"],"lead":["What's the next talk about?","下一场讲什么？"],"line":["It's a talk *on urban housing*.","讲城市住房。"],"word":"on"},
      {"scene":"campus","point":1,"anchor":["library","图书馆"],"xy":[302,90],"meaning":["intended audience","面向谁"],"lead":["Who's the library tour for?","图书馆参观面向谁？"],"line":["It's *for new students*.","面向新生。"],"word":"for"}
    ]},
  ]},
  {"id":"at","ipa":["æt","æt"],"pairs":[
    {"id":"at/meeting","title":"在门口与在里面","note":["At the gate gives a precise meeting point. In the lobby puts you inside an area.","碰头用 at 把位置当成一个点。进了大厅再报位置，用 in 强调内部。"],"examples":[
      {"scene":"airport","point":34,"anchor":["boarding gate","登机口"],"xy":[1263,390],"meaning":["at a meeting point","在指定地点"],"lead":["Where should I wait?","我在哪儿等？"],"line":["Meet me *at the gate*.","在登机口碰头吧。"],"word":"at"},
      {"scene":"hotel","point":21,"anchor":["lobby","酒店大堂"],"xy":[736,523],"meaning":["inside an area","在区域里面"],"lead":["Are you still outside?","你还在外面吗？"],"line":["No, I'm *in the lobby*.","我已经进大堂了。"],"word":"in"}
    ]},
    {"id":"at/time","title":"几点与截止时间","note":["At gives the scheduled time. By sets the latest acceptable time and allows an earlier arrival.","at 是约定的那个时间点。by 是最迟到这个时间，可以提前。"],"examples":[
      {"scene":"interview","point":4,"anchor":["interviewer","面试官"],"xy":[1277,352],"meaning":["scheduled time","约定时间"],"lead":["When do I meet the interviewer?","几点见面试官？"],"line":["Your interview starts *at ten*.","面试十点开始。"],"word":"at"},
      {"scene":"conference","point":2,"anchor":["registration desk","签到台"],"xy":[284,510],"meaning":["arrival deadline","最迟到达时间"],"lead":["When should I check in?","我得几点签到？"],"line":["Please be here *by nine*.","请最迟九点到这里。"],"word":"by"}
    ]},
    {"id":"at/address","title":"门牌号与街名","note":["At locates an exact address. On names a street without a house number.","完整地址前用 at，只给街名时美式说法通常用 on。"],"examples":[
      {"scene":"realty","point":8,"anchor":["showing schedule","看房日程"],"xy":[732,140],"meaning":["street address","具体门牌号"],"lead":["What's the address for the showing?","看房地址是哪儿？"],"line":["Meet me *at 24 Pine Street*.","松树街24号见。"],"word":"at"},
      {"scene":"post","point":4,"anchor":["address","收件地址"],"xy":[649,787],"meaning":["street name","所在街道"],"lead":["Is the office on Main Street?","办公室在主街吗？"],"line":["No, it's *on Pine Street*.","不，在松树街。"],"word":"on"}
    ]},
    {"id":"at/table","title":"坐在桌旁与放在桌面","note":["A person eating at a table is using it. A dish on the table rests on its surface.","坐在餐桌边吃饭用 at。菜放在桌面上用 on。说 sit on the table 就成了坐在桌面上。"],"examples":[
      {"scene":"familymeal","point":1,"anchor":["roast turkey","烤火鸡"],"xy":[933,509],"meaning":["seated for a meal","在桌边用餐"],"lead":["Should I carve the turkey here?","火鸡在这儿切吗？"],"line":["Let's carve it *at the table*.","咱们到餐桌边切吧。"],"word":"at"},
      {"scene":"backyard","point":3,"anchor":["patio table","露台餐桌"],"xy":[319,543],"meaning":["resting on top","放在桌面"],"lead":["Where are the paper plates?","纸盘在哪儿？"],"line":["I left them *on the patio table*.","我放在露台桌上了。"],"word":"on"}
    ]},
    {"id":"at/look","title":"看向和寻找","note":["Look at directs your eyes. Look for describes a search.","look at 是把目光投向已知对象。look for 是还没找到，正在找。"],"examples":[
      {"scene":"vision","point":1,"anchor":["eye chart","视力表"],"xy":[470,142],"meaning":["direct your gaze","看向"],"lead":["Where should I look?","眼睛往哪看？"],"line":["Look *at the eye chart*.","看视力表。"],"word":"at"},
      {"scene":"entryway","point":8,"anchor":["doormat","门垫"],"xy":[1062,631],"meaning":["search for","寻找"],"lead":["Why are you checking the mat?","你翻门垫干吗？"],"line":["I'm looking *for my spare key*.","我在找备用钥匙。"],"word":"for"}
    ]},
    {"id":"at/voice","title":"交流与冲人喊","note":["Shout to often aims to be heard over distance. Shout at can sound angry. Tone matters too.","隔着距离喊话常用 shout to，shout at 容易让人听出责备。语气也很重要。"],"examples":[
      {"scene":"gym","point":2,"anchor":["squat rack","深蹲架"],"xy":[1559,121],"meaning":["direct anger toward","冲着人喊"],"lead":["Why did you walk away from the rack?","怎么从深蹲架那儿走了？"],"line":["That guy was yelling *at me* again.","那个人又在冲我吼。"],"word":"at"},
      {"scene":"stadium","point":5,"anchor":["finish line","终点线"],"xy":[1275,540],"meaning":["make yourself heard","隔空喊话"],"lead":["How did you find your coach?","怎么找到教练的？"],"line":["He called out *to me* from the finish line.","他在终点线那儿喊我。"],"word":"to"}
    ]},
    {"id":"at/work","title":"工作地点与负责项目","note":["At work describes being on the job. Work on introduces the task.","at work 是在上班，work on 后面则是手头的任务。一个说状态，一个说做的事。"],"examples":[
      {"scene":"factory","point":4,"anchor":["machine","机器"],"xy":[146,217],"meaning":["at your job","正在上班"],"lead":["Can you talk right now?","现在方便说话吗？"],"line":["I'm *at work*. I'll call later.","我在上班，晚点打给你。"],"word":"at"},
      {"scene":"lab","point":2,"anchor":["waveform","波形"],"xy":[90,437],"meaning":["task in progress","正在处理的事"],"lead":["What are you doing with the readings?","你拿读数在做什么？"],"line":["I'm working *on a graph* for class.","我在为上课做一张图表。"],"word":"on"}
    ]},
    {"id":"at/good","title":"擅长与有帮助","note":["Good at introduces a skill. Good for points to a benefit or use.","good at 加擅长的活动，接动词时用 -ing。good for 说对谁有好处或适合做什么。"],"examples":[
      {"scene":"bakery","point":2,"anchor":["sourdough","酸种面包"],"xy":[799,157],"meaning":["a skill","擅长"],"lead":["Who baked this sourdough?","这酸面包谁烤的？"],"line":["Jo's really good *at baking*.","乔特别擅长烘焙。"],"word":"at"},
      {"scene":"library","point":1,"anchor":["atlas","地图集"],"xy":[908,658],"meaning":["useful for a purpose","适合某个用途"],"lead":["Should I keep this atlas?","这本地图册要留吗？"],"line":["Yes, it's good *for planning road trips*.","留着，规划自驾游很好用。"],"word":"for"}
    ]},
    {"id":"at/price","title":"定价与实际支出","note":["At can give a listed rate. For can introduce what a particular buyer paid.","标价常见 priced at。说成交价常见 bought it for 或 got it for。"],"examples":[
      {"scene":"electronics","point":1,"anchor":["laptop","笔记本电脑"],"xy":[898,401],"meaning":["listed price","标价"],"lead":["What's the sticker price?","标签上是多少钱？"],"line":["It's listed *at eight hundred dollars*.","标价八百美元。"],"word":"at"},
      {"scene":"furniture","point":2,"anchor":["reading chair","阅读椅"],"xy":[98,596],"meaning":["purchase price","买入价"],"lead":["Was the chair expensive?","这把椅子贵吗？"],"line":["No, I got it *for forty bucks*.","不贵，四十美元买的。"],"word":"for"}
    ]},
    {"id":"at/event","title":"到场与参与","note":["At a show can mean attending. In a show suggests taking part in the performance.","at the show 可以是到场看演出。in the show 通常指参与表演。看上下文里的身份。"],"examples":[
      {"scene":"concert","point":1,"anchor":["lead singer","主唱"],"xy":[1060,230],"meaning":["attend an event","到现场观看"],"lead":["Did you see the opening act?","你看到暖场表演了吗？"],"line":["Yes, I was *at the concert* early.","看了，我很早就到现场了。"],"word":"at"},
      {"scene":"fair","point":8,"anchor":["big top","马戏大帐篷"],"xy":[1096,136],"meaning":["perform in a show","参与演出"],"lead":["Why is your brother backstage?","你哥怎么在后台？"],"line":["He's *in the show* tonight.","今晚他要上台表演。"],"word":"in"}
    ]},
  ]},
  {"id":"by","ipa":["baɪ","baɪ"],"pairs":[
    {"id":"by/near","title":"紧靠和附近","note":["By usually places you close to a landmark. Near can allow a little more distance.","by 常表示就在旁边，near 是附近，范围可以稍大。两者没有固定米数。"],"examples":[
      {"scene":"street","point":2,"anchor":["mailbox","邮筒"],"xy":[770,721],"meaning":["right beside","就在旁边"],"lead":["Which mailbox do you mean?","你说哪个邮筒？"],"line":["The one *by the fire hydrant*.","消防栓旁边那个。"],"word":"by"},
      {"scene":"campus","point":6,"anchor":["clock tower","钟楼"],"xy":[902,161],"meaning":["in the vicinity","在附近"],"lead":["Where's the student center?","学生活动中心在哪儿？"],"line":["It's *near the clock tower*.","在钟楼附近。"],"word":"near"}
    ]},
    {"id":"by/until","title":"最迟与一直到","note":["By gives a deadline for one action. Until keeps a state or activity going to an endpoint.","by 问最迟何时完成，until 问一直持续到几点。交钥匙和留在房间里是两个动作。"],"examples":[
      {"scene":"rental","point":8,"anchor":["car key","车钥匙"],"xy":[302,422],"meaning":["deadline for return","最迟归还"],"lead":["When do you need the keys back?","钥匙什么时候得还？"],"line":["Please return them *by noon*.","最迟中午还。"],"word":"by"},
      {"scene":"ward","point":1,"anchor":["hospital bed","病床"],"xy":[1040,520],"meaning":["continuing to a cutoff","持续到某时"],"lead":["How long can you stay with me?","你能陪我到几点？"],"line":["I can stay *until noon*.","我可以待到中午。"],"word":"until"}
    ]},
    {"id":"by/train","title":"交通方式与身处车上","note":["By train names a means of travel, usually without the. On the train locates a passenger.","说出行方式用 by train，不加 the。说人在特定那趟车上用 on the train。"],"examples":[
      {"scene":"station","point":1,"anchor":["locomotive","火车头"],"xy":[1666,390],"meaning":["means of travel","交通方式"],"lead":["Are you driving to Boston?","你开车去波士顿吗？"],"line":["No, we're going *by train*.","不，我们坐火车去。"],"word":"by"},
      {"scene":"subway","point":47,"anchor":["train car","车厢"],"xy":[1310,268],"meaning":["aboard a vehicle","在车厢里"],"lead":["Can you hear me?","你听得到吗？"],"line":["Barely. I'm *on the subway*.","有点听不清，我在地铁上。"],"word":"on"}
    ]},
    {"id":"by/pay","title":"支付方式与支付工具","note":["Pay by card names the method. With my card points to the particular card used.","by card 讲支付方式。with my card 明确用了哪张卡。现金支付常说 in cash。"],"examples":[
      {"scene":"fuel","point":4,"anchor":["card slot","插卡口"],"xy":[347,429],"meaning":["payment method","支付方式"],"lead":["Can I pay at the pump?","能在加油机上付款吗？"],"line":["Yes, you can pay *by card*.","可以，能刷卡。"],"word":"by"},
      {"scene":"bank","point":3,"anchor":["card slot","插卡口"],"xy":[385,305],"meaning":["specific instrument","具体用哪张卡"],"lead":["Whose card did you use?","你用谁的卡？"],"line":["I paid *with my own card*.","用我自己的卡付的。"],"word":"with"}
    ]},
    {"id":"by/author","title":"谁做的与用什么做","note":["By names the creator. With names a tool or material.","作品出自谁用 by。手里拿什么工具完成用 with。拍摄者和相机可以同时出现在一句话里。"],"examples":[
      {"scene":"studio","point":1,"anchor":["photographer","摄影师"],"xy":[246,205],"meaning":["creator","创作者"],"lead":["Who took this portrait?","这幅肖像谁拍的？"],"line":["It was taken *by my sister*.","我姐姐拍的。"],"word":"by"},
      {"scene":"hardware","point":4,"anchor":["paintbrush","油漆刷"],"xy":[437,577],"meaning":["tool used","使用的工具"],"lead":["Did you use a roller?","你用滚筒刷的吗？"],"line":["No, I painted it *with a brush*.","不，我用刷子刷的。"],"word":"with"}
    ]},
    {"id":"by/amount","title":"变化幅度与结果","note":["By gives the amount of change. To gives the new total. Ask for the starting price if you're unsure.","降了多少用 by，降到多少用 to。原价五十，降十元是 by ten，降到四十是 to forty。"],"examples":[
      {"scene":"clothing","point":1,"anchor":["dress","连衣裙"],"xy":[740,318],"meaning":["amount of change","减少了多少"],"lead":["Wasn't this dress fifty dollars?","这连衣裙原来不是五十吗？"],"line":["Yes, they cut the price *by ten dollars*.","对，降了十美元。"],"word":"by"},
      {"scene":"shoes","point":1,"anchor":["running shoe","跑鞋"],"xy":[1242,656],"meaning":["new price","降到了多少"],"lead":["How much are the shoes now?","鞋子现在多少钱？"],"line":["They dropped the price *to forty dollars*.","降到四十美元了。"],"word":"to"}
    ]},
    {"id":"by/alone","title":"独自与为自己","note":["By myself emphasizes no companion or help. For myself emphasizes who benefits.","by myself 强调一个人或没找人帮忙。for myself 强调给自己。"],"examples":[
      {"scene":"moving","point":6,"anchor":["stack of boxes","一摞箱子"],"xy":[1170,216],"meaning":["without help","独自完成"],"lead":["Did someone help pack those boxes?","有人帮你装那些箱子吗？"],"line":["No, I packed them *by myself*.","没有，我自己装的。"],"word":"by"},
      {"scene":"dessert","point":1,"anchor":["double scoop","双球冰淇淋"],"xy":[464,232],"meaning":["for your own use","给自己"],"lead":["Are both scoops for the kids?","两球冰淇淋都给孩子吗？"],"line":["I bought one *for myself*.","有一球是给我自己买的。"],"word":"for"}
    ]},
    {"id":"by/unit","title":"按单位与每份","note":["By the pound tells you how the seller measures the goods. Per pound attaches a rate to that unit.","by the pound 是按磅计价。per pound 说每磅多少钱。口语也常说 two dollars a pound。"],"examples":[
      {"scene":"farmers","point":1,"anchor":["zucchini","西葫芦"],"xy":[99,561],"meaning":["unit of sale","按重量卖"],"lead":["Is the zucchini sold individually?","西葫芦按个卖吗？"],"line":["We sell it *by the pound*.","我们按磅卖。"],"word":"by"},
      {"scene":"market","point":1,"anchor":["broccoli","西兰花"],"xy":[199,599],"meaning":["price per unit","每单位价格"],"lead":["How much is the broccoli?","西兰花多少钱？"],"line":["It's two dollars *per pound*.","每磅两美元。"],"word":"per"}
    ]},
    {"id":"by/method","title":"做事方式与原因","note":["By doing something explains how. Because of plus a noun gives a cause.","by 后接动名词可以交代怎么做到的。because of 加名词说明原因。"],"examples":[
      {"scene":"laundromat","point":4,"anchor":["mesh laundry bag","网眼洗衣袋"],"xy":[397,785],"meaning":["method","通过某个动作"],"lead":["How do you keep socks together?","怎么让袜子不散开？"],"line":["*By putting them* in a mesh bag.","我把它们放进网袋里。"],"word":"By"},
      {"scene":"airport","point":1,"anchor":["departures board","航班出发信息屏"],"xy":[242,109],"meaning":["cause","由于"],"lead":["Why did the flight change?","航班怎么变了？"],"line":["It was delayed *because of the fog*.","因为大雾延误了。"],"word":"because of"}
    ]},
    {"id":"by/pass","title":"经过与停在某处","note":["Walk by can mean pass without stopping. Stop at puts the stop at a specific point.","walk by 是从旁边走过，不一定停留。stop at 把停下来的地点说清楚。"],"examples":[
      {"scene":"post","point":41,"anchor":["post office","邮局"],"xy":[945,97],"meaning":["pass a place","从旁边经过"],"lead":["Can you mail this envelope?","能帮我寄这封信吗？"],"line":["Sure, I walk *by the post office* every day.","行，我每天都路过邮局。"],"word":"by"},
      {"scene":"street","point":52,"anchor":["bus stop","公交站"],"xy":[1536,243],"meaning":["stopping point","停靠点"],"lead":["How far did you walk?","你走到哪儿了？"],"line":["I stopped *at the bus stop* to rest.","我在公交站停下来歇脚。"],"word":"at"}
    ]},
  ]},
  {"id":"for","ipa":["fɔːr","fɔː"],"pairs":[
    {"id":"for/gift","title":"为谁和交给谁","note":["Buy something for a person. Hand it to the person who receives it. They might be different people.","for 说为谁准备，to 说递到谁手里。给孩子买礼物可以交到家长手上。"],"examples":[
      {"scene":"kids","point":9,"anchor":["night-light","小夜灯"],"xy":[218,338],"meaning":["intended user","为谁准备"],"lead":["Who's the night-light for?","小夜灯是买给谁的？"],"line":["It's *for my daughter*.","给我女儿的。"],"word":"for"},
      {"scene":"parcels","point":3,"anchor":["courier","快递员"],"xy":[280,174],"meaning":["recipient","交到谁手里"],"lead":["Who did you give the package to?","你把包裹交给谁了？"],"line":["I handed it *to the courier*.","我交给快递员了。"],"word":"to"}
    ]},
    {"id":"for/duration","title":"时长与起点","note":["For takes a length of time. Since takes a starting point and often pairs with the present perfect.","for 接持续时长，since 接起点。一直到现在的经历常搭配完成时。"],"examples":[
      {"scene":"salon","point":1,"anchor":["barber","理发师"],"xy":[326,109],"meaning":["length of time","持续时长"],"lead":["How long have you been a barber?","你做理发师多久了？"],"line":["I've been a barber *for six years*.","我做了六年了。"],"word":"for"},
      {"scene":"mechanic","point":2,"anchor":["engine","发动机"],"xy":[695,480],"meaning":["starting point","从某时开始"],"lead":["How long have you worked on engines?","你从什么时候开始修发动机的？"],"line":["I've worked on them *since 2018*.","从2018年开始。"],"word":"since"}
    ]},
    {"id":"for/use","title":"用途与材料","note":["For plus an activity names a purpose. Of can name what an object is made of.","for 加动名词说用途，made of 加材料说用什么制成。留意 for baking 和 to bake 两种结构。"],"examples":[
      {"scene":"kitchenpro","point":9,"anchor":["oven","烤箱"],"xy":[572,264],"meaning":["purpose","物品的用途"],"lead":["What do you use that oven for?","那个烤箱用来做什么？"],"line":["It's *for baking bread*.","用来烤面包。"],"word":"for"},
      {"scene":"furniture","point":4,"anchor":["coffee table","茶几"],"xy":[551,636],"meaning":["material","制作材料"],"lead":["Is that coffee table plastic?","那张茶几是塑料的吗？"],"line":["No, it's made *of wood*.","不是，是木头做的。"],"word":"of"}
    ]},
    {"id":"for/order","title":"要几人份与和谁吃","note":["For two describes the size of the party. With names the companion.","订位说 a table for two。说和谁吃饭用 with，两者可以同时出现。"],"examples":[
      {"scene":"bistro","point":1,"anchor":["steak","牛排"],"xy":[807,767],"meaning":["number served","供几个人用"],"lead":["How many people tonight?","今晚几位？"],"line":["A table *for two*, please.","请给我们一张两人桌。"],"word":"for"},
      {"scene":"pub","point":5,"anchor":["mocktail","无酒精鸡尾酒"],"xy":[843,569],"meaning":["companion","和谁一起"],"lead":["Are you here alone?","你一个人来的吗？"],"line":["I'm here *with a friend*.","我和朋友一起来的。"],"word":"with"}
    ]},
    {"id":"for/thanks","title":"谢什么和向谁致歉","note":["Thank someone for something. Apologize to someone for something. Notice where the person goes.","感谢谁用 thank someone，感谢什么用 for。向谁道歉用 apologize to，原因仍用 for。"],"examples":[
      {"scene":"moving","point":9,"anchor":["mover","搬家工人"],"xy":[712,226],"meaning":["reason for thanks","因什么道谢"],"lead":["That's the last box.","这是最后一箱了。"],"line":["Thanks *for helping me* move.","谢谢你帮我搬家。"],"word":"for"},
      {"scene":"meeting","point":3,"anchor":["team lead","团队负责人"],"xy":[533,355],"meaning":["person addressed","向谁道歉"],"lead":["Did you clear things up?","事情解释清楚了吗？"],"line":["I apologized *to the team lead* for being late.","我为迟到向组长道歉了。"],"word":"to"}
    ]},
    {"id":"for/work","title":"雇主与同事","note":["Work for often identifies your employer. Work with describes collaboration, without specifying who is in charge.","work for 常说为谁工作。work with 说跟谁共事，不能只凭 with 判断上下级。"],"examples":[
      {"scene":"zoo","point":41,"anchor":["zookeeper","动物饲养员"],"xy":[678,506],"meaning":["employer","受雇于"],"lead":["Are you a volunteer?","你是志愿者吗？"],"line":["No, I work *for the zoo*.","不是，我是动物园的员工。"],"word":"for"},
      {"scene":"checkup","point":6,"anchor":["nurse","护士"],"xy":[307,192],"meaning":["colleague","合作对象"],"lead":["Do you work alone?","你一个人工作吗？"],"line":["I work *with two nurses*.","我和两名护士搭班。"],"word":"with"}
    ]},
    {"id":"for/exchange","title":"交换与附带","note":["Trade A for B exchanges one thing for another. Come with B means B is included.","trade A for B 是拿 A 换 B。come with B 表示还附带 B，无需拿原物换。"],"examples":[
      {"scene":"fastfood","point":3,"anchor":["French fries","薯条"],"xy":[775,562],"meaning":["in exchange for","换成另一种"],"lead":["Do you want the fries?","你要薯条吗？"],"line":["Can I trade them *for onion rings*?","能换成洋葱圈吗？"],"word":"for"},
      {"scene":"pizza","point":1,"anchor":["pepperoni pizza","意式辣香肠披萨"],"xy":[1023,613],"meaning":["included item","套餐附带"],"lead":["Does the pizza come with anything?","披萨还送别的吗？"],"line":["It comes *with two drinks*.","还带两杯饮料。"],"word":"with"}
    ]},
    {"id":"for/wait","title":"等候与询问","note":["Wait for names who or what hasn't arrived. Ask about introduces a subject you need information on.","wait for 是等人或东西到来。ask about 是打听相关信息。想要某件东西可以说 ask for it。"],"examples":[
      {"scene":"pharmacy","point":87,"anchor":["pick up a prescription","取处方药"],"xy":[1151,309],"meaning":["object of waiting","等待的对象"],"lead":["Why are you still here?","怎么还在这儿？"],"line":["I'm waiting *for my prescription*.","我在等取药。"],"word":"for"},
      {"scene":"dmv","point":2,"anchor":["queue display","叫号屏"],"xy":[1484,88],"meaning":["subject of a question","打听的事情"],"lead":["What did you ask the clerk?","你问了办事员什么？"],"line":["I asked *about the wait time*.","我问了要等多久。"],"word":"about"}
    ]},
    {"id":"for/occasion","title":"为活动和活动期间","note":["For can show preparation for an event. During places something inside the event's time span.","for 可以表示为某场活动作准备，during 表示事情发生在活动进行中。"],"examples":[
      {"scene":"defense","point":7,"anchor":["projection screen","投影幕"],"xy":[866,62],"meaning":["preparing for","为某事做准备"],"lead":["Why are you testing the screen?","为什么要试屏幕？"],"line":["I'm getting ready *for my defense*.","我在准备答辩。"],"word":"for"},
      {"scene":"cinema","point":5,"anchor":["ticket","票"],"xy":[188,388],"meaning":["during an event","在活动期间"],"lead":["When did you lose your ticket?","你什么时候弄丢票的？"],"line":["Sometime *during the movie*.","看电影的时候。"],"word":"during"}
    ]},
    {"id":"for/destination","title":"出发去和抵达","note":["Leave for names the destination. Arrive at often names the building you reached. Leave without for can name the place you left.","leave for 后面是要去的地方，leave 后直接加地点则是离开那里。到达某个场馆可以用 arrive at。"],"examples":[
      {"scene":"airport","point":9,"anchor":["airplane","飞机"],"xy":[1581,249],"meaning":["headed for","动身去往"],"lead":["Is he still in Denver?","他还在丹佛吗？"],"line":["No, he left *for Seattle* this morning.","不，他今早动身去西雅图了。"],"word":"for"},
      {"scene":"museum","point":10,"anchor":["gallery","展馆"],"xy":[1322,184],"meaning":["arrived at","已抵达"],"lead":["Are you still on the road?","你还在路上吗？"],"line":["We just arrived *at the museum*.","我们刚到博物馆。"],"word":"at"}
    ]},
  ]},
  {"id":"to","ipa":["tuː","tuː"],"pairs":[
    {"id":"to/goal","title":"终点和方向","note":["To usually names a destination. Toward gives a direction without promising arrival.","to 把某处当目的地。toward 只说朝那个方向，可能走到一半就转弯。"],"examples":[
      {"scene":"park","point":69,"anchor":["bridge","桥"],"xy":[1542,213],"meaning":["destination","走到目的地"],"lead":["Where does this path take us?","顺着这条路去哪儿？"],"line":["It leads *to the bridge*.","这条路通到桥边。"],"word":"to","route":[260,92,284,55,332,44,379,52]},
      {"scene":"beach","point":5,"anchor":["pier","栈桥"],"xy":[676,178],"meaning":["direction","朝那个方向"],"lead":["Do we go all the way to the pier?","要一直走到码头吗？"],"line":["Walk *toward the pier*. I'll meet you halfway.","朝码头走，我们在半路碰头。"],"word":"toward","route":[59,102,85,88,101,75,138,62]}
    ]},
    {"id":"to/origin","title":"去向与来源","note":["To is the destination on a ticket or label. From points back to the origin.","问去哪里看 to，问从哪里来看 from。看票和快递单时先认这两个词。"],"examples":[
      {"scene":"station","point":13,"anchor":["platform","站台"],"xy":[1519,651],"meaning":["bound for","开往"],"lead":["Which train is this?","这是哪一趟？"],"line":["It's the train *to Portland*.","开往波特兰的车。"],"word":"to"},
      {"scene":"parcels","point":1,"anchor":["delivery van","送货面包车"],"xy":[168,150],"meaning":["origin","来自哪里"],"lead":["What's in the van?","货车里是什么？"],"line":["A delivery *from Boston*.","从波士顿来的货。"],"word":"from"}
    ]},
    {"id":"to/range","title":"起止与区间","note":["Pair from with to. Pair between with and, even when speaking about time.","起止搭配 from ... to ...，两端之间用 between ... and ...。别混成 between ... to ...。"],"examples":[
      {"scene":"community","point":2,"anchor":["class schedule","课程表"],"xy":[228,98],"meaning":["end of a range","结束时间"],"lead":["When's the art class?","美术课几点？"],"line":["It runs from two *to four*.","从两点到四点。"],"word":"to"},
      {"scene":"realty","point":6,"anchor":["agent","经纪人"],"xy":[240,200],"meaning":["window of time","某个时段内"],"lead":["When can the agent call?","中介什么时候能打来？"],"line":["Anytime *between two and four*.","两点到四点之间都行。"],"word":"between"}
    ]},
    {"id":"to/send","title":"传递给与代劳","note":["Send a file to its recipient. Do something for someone when you are helping them.","send it to me 是东西发给我，send it for me 是替我发出去。换个介词，收件人可能就变了。"],"examples":[
      {"scene":"office","point":8,"anchor":["laptop","笔记本电脑"],"xy":[437,529],"meaning":["receive a file","收件人"],"lead":["Where should I send the file?","文件发到哪里？"],"line":["Email it *to me*, please.","麻烦发给我。"],"word":"to"},
      {"scene":"post","point":7,"anchor":["padded envelope","气泡信封"],"xy":[995,719],"meaning":["on someone's behalf","代人办事"],"lead":["Are you mailing this yourself?","你打算自己寄吗？"],"line":["Could you mail it *for me* instead?","能不能请你替我寄？"],"word":"for"}
    ]},
    {"id":"to/listen","title":"听的对象与听到的消息","note":["Listen to is intentional. Hear about means find out about an event or topic.","有意听用 listen to。听说某件事用 hear about。直接听见一个声音则可以说 hear a sound。"],"examples":[
      {"scene":"concert","point":6,"anchor":["electric guitar","电吉他"],"xy":[810,288],"meaning":["direct attention","留神听"],"lead":["Which part should I listen for?","我要注意听哪一段？"],"line":["Listen *to the guitar* after the chorus.","听听副歌后面的吉他。"],"word":"to"},
      {"scene":"campus","point":1,"anchor":["library","图书馆"],"xy":[302,90],"meaning":["news or information","听说某事"],"lead":["Why is the library empty?","图书馆怎么没人？"],"line":["Didn't you hear *about the closure*?","你没听说闭馆的事吗？"],"word":"about"}
    ]},
    {"id":"to/belong","title":"归属与随身携带","note":["Belong to identifies the owner. With can identify the person who has something right now.","belong to 说所有权，with 可以表示东西现在在谁手里。拿着东西的人未必是物主。"],"examples":[
      {"scene":"garage","point":9,"anchor":["tire","轮胎"],"xy":[717,584],"meaning":["ownership","属于谁"],"lead":["Is this tire yours?","这个轮胎是你的吗？"],"line":["It belongs *to my neighbor*.","是邻居的。"],"word":"to"},
      {"scene":"rental","point":8,"anchor":["car key","车钥匙"],"xy":[302,422],"meaning":["in someone's care","现在由谁拿着"],"lead":["Where are the keys?","车钥匙在哪儿？"],"line":["They're *with the rental agent*.","在租车柜台的工作人员手里。"],"word":"with"}
    ]},
    {"id":"to/access","title":"使用权限和门锁密码","note":["Access to names the thing you may use. A code for something tells you what the code opens.","有权进入或使用说 have access to。问某个门的密码常用 the code for。这里 to 后面是名词。"],"examples":[
      {"scene":"pool","point":1,"anchor":["swimming pool","游泳池"],"xy":[990,420],"meaning":["permission to use","可以使用"],"lead":["Can guests swim here?","客人能在这里游泳吗？"],"line":["Guests have access *to the pool*.","客人可以使用泳池。"],"word":"to"},
      {"scene":"entryway","point":2,"anchor":["deadbolt","门闩锁"],"xy":[946,302],"meaning":["what a code opens","密码对应的门"],"lead":["Which code do you need?","你需要哪个密码？"],"line":["The one *for the front door*.","前门那个。"],"word":"for"}
    ]},
    {"id":"to/attached","title":"连接与固定工具","note":["Attach A to B names the attachment point. With names the fastener or tool.","attach A to B 中 B 是固定的位置。with 则交代用什么固定。"],"examples":[
      {"scene":"moving","point":1,"anchor":["moving truck","搬家货车"],"xy":[1104,144],"meaning":["attachment point","连接到哪里"],"lead":["Where should the trailer go?","拖车要挂在哪儿？"],"line":["It attaches *to the truck*.","挂到货车上。"],"word":"to"},
      {"scene":"hardware","point":10,"anchor":["masking tape","遮蔽胶带"],"xy":[202,565],"meaning":["means of fastening","固定工具"],"lead":["How did you secure the paper?","纸是怎么固定的？"],"line":["I stuck it down *with tape*.","我用胶带粘住了。"],"word":"with"}
    ]},
    {"id":"to/used","title":"习惯与兴奋","note":["In be used to, to is a preposition. Like about in excited about, it can take an -ing form.","be used to 的 to 是介词，跟 excited about 的 about 一样，后接动作要用 -ing。注意区分 used to ride，表示过去常坐。"],"examples":[
      {"scene":"ski","point":4,"anchor":["chairlift","吊椅索道"],"xy":[1106,124],"meaning":["accustomed to","习惯于"],"lead":["Does the chairlift still scare you?","你还怕坐滑雪缆车吗？"],"line":["I'm used *to riding it* now.","我现在习惯坐了。"],"word":"to"},
      {"scene":"camping","point":27,"anchor":["dome tent","圆顶帐篷"],"xy":[474,462],"meaning":["excited about an activity","为活动兴奋"],"lead":["Why are you so excited?","你怎么这么兴奋？"],"line":["I'm excited *about sleeping outside*.","想到能睡在户外我就兴奋。"],"word":"about"}
    ]},
    {"id":"to/response","title":"回应和话题","note":["Reply to names the message being answered. A question about something names its topic.","reply to 后面是回复的对象。a question about 后面是想问的内容。动词 answer 直接接 the email。"],"examples":[
      {"scene":"reception","point":1,"anchor":["company directory","公司名录"],"xy":[615,201],"meaning":["respond to","回复对象"],"lead":["Did you see the office directory I sent?","看到我发的公司通讯录了吗？"],"line":["Yes, I replied *to your email*.","看到了，我回复你的邮件了。"],"word":"to"},
      {"scene":"cityhall","point":1,"anchor":["city hall","市政厅"],"xy":[1410,160],"meaning":["topic","问题涉及的内容"],"lead":["What brings you to City Hall?","你来市政厅办什么？"],"line":["I have a question *about my permit*.","我想问一下许可证的事。"],"word":"about"}
    ]},
  ]},
  {"id":"with","ipa":["wɪð","wɪð"],"pairs":[
    {"id":"with/company","title":"同行与独自","note":["With names a companion. By yourself means alone or without help, depending on the activity.","with 加同伴，by yourself 表示独自或没有帮助。问同行者也可以说 Who are you with?"],"examples":[
      {"scene":"vet","point":3,"anchor":["pet owner","宠物主人"],"xy":[126,272],"meaning":["accompanied by","有人陪同"],"lead":["Did you bring the cat alone?","你一个人带猫来的？"],"line":["No, I came *with my brother*.","不，我跟哥哥一起来的。"],"word":"with"},
      {"scene":"emergency","point":2,"anchor":["ambulance","救护车"],"xy":[121,208],"meaning":["without company","独自一人"],"lead":["Was anyone with you when the ambulance arrived?","救护车来时有人陪你吗？"],"line":["I was *by myself*.","只有我自己。"],"word":"by"}
    ]},
    {"id":"with/food","title":"加料与不加","note":["With includes an ingredient. Without leaves it out. On the side is different again, asking for it separately.","with 是加，without 是不加。要另放一边则说 on the side，和不要不同。"],"examples":[
      {"scene":"cafe","point":1,"anchor":["latte","拿铁"],"xy":[496,690],"meaning":["including","加上"],"lead":["How do you like your latte?","拿铁想怎么做？"],"line":["I'd like it *with oat milk*.","我想换成燕麦奶。"],"word":"with"},
      {"scene":"fastfood","point":9,"anchor":["red onion","紫洋葱"],"xy":[588,720],"meaning":["excluding","不加"],"lead":["The usual burger?","还是老样子的汉堡？"],"line":["Yes, but *without onions* today.","对，不过今天不要洋葱。"],"word":"without"}
    ]},
    {"id":"with/tool","title":"工具与做法","note":["With a noun gives the tool. By plus -ing describes the method, including actions done without tools.","with 加工具名，by 加动名词说明做法。用刀切和用手撕的重点就不同。"],"examples":[
      {"scene":"pizza","point":7,"anchor":["pizza cutter","披萨滚刀"],"xy":[1363,771],"meaning":["tool","使用工具"],"lead":["How should I slice it?","怎么切这个？"],"line":["Cut it *with the pizza cutter*.","用披萨滚刀切。"],"word":"with"},
      {"scene":"laundry","point":1,"anchor":["washing machine","洗衣机"],"xy":[417,355],"meaning":["method","采用的办法"],"lead":["How do you save water?","你怎么节水？"],"line":["*By washing full loads*.","攒够一整桶再洗。"],"word":"By"}
    ]},
    {"id":"with/person","title":"辨认人物与衣着","note":["With points out a distinctive feature. In followed by clothing or a color tells you what the person is wearing.","with 可以指出外貌特征或配饰。in 加颜色或衣服说穿着。戴眼镜的人常说 the person with glasses。"],"examples":[
      {"scene":"salon","point":4,"anchor":["beard","胡子"],"xy":[441,290],"meaning":["a physical feature","外貌特征"],"lead":["Which barber cut your hair?","哪位理发师给你剪的？"],"line":["The one *with the beard*.","留胡子那位。"],"word":"with"},
      {"scene":"interview","point":6,"anchor":["blazer","西装外套"],"xy":[243,355],"meaning":["clothing worn","身上穿的"],"lead":["Who interviewed you?","谁面试的你？"],"line":["The woman *in the blue blazer*.","穿蓝色西装外套的女士。"],"word":"in"}
    ]},
    {"id":"with/help","title":"需要帮忙与擅长","note":["Help with introduces a task or problem. Good at introduces a skill someone has.","请人帮忙说 help me with something。评价能力说 be good at something。"],"examples":[
      {"scene":"checkup","point":8,"anchor":["clipboard","写字夹板"],"xy":[368,287],"meaning":["a task needing help","需要帮忙的事"],"lead":["What do you need a hand with?","你需要我帮什么？"],"line":["Can you help me *with this form*?","能帮我看看这张表吗？"],"word":"with"},
      {"scene":"lab","point":6,"anchor":["multimeter","万用表"],"xy":[541,568],"meaning":["skill","擅长的事"],"lead":["Who knows how to use the meter?","谁会用万用表？"],"line":["Sam's good *at using it*.","萨姆很会用。"],"word":"at"}
    ]},
    {"id":"with/agree","title":"同意某人与谈妥某事","note":["Agree with a person or opinion. Agree on a plan or time when people settle it together.","赞同人或观点用 agree with。共同商定某个方案、时间用 agree on。"],"examples":[
      {"scene":"meeting","point":5,"anchor":["manager","经理"],"xy":[1387,343],"meaning":["share an opinion","认同某人"],"lead":["Do you think we need more time?","你觉得我们需要更多时间吗？"],"line":["I agree *with the manager*. We do.","我同意经理，确实需要。"],"word":"with"},
      {"scene":"realty","point":8,"anchor":["showing schedule","看房日程"],"xy":[732,140],"meaning":["reach a shared decision","共同商定"],"lead":["Is the showing confirmed?","看房约好了吗？"],"line":["We agreed *on a time* for the showing.","我们商定好看房时间了。"],"word":"on"}
    ]},
    {"id":"with/book","title":"与谁预约和约在何时","note":["An appointment with someone names the person. For Friday gives the scheduled day, not when you booked it.","appointment with 指跟谁约。booked for Friday 说约在周五，booked on Friday 则可能指周五做了预约这个动作。"],"examples":[
      {"scene":"imaging","point":1,"anchor":["CT scanner","CT扫描仪"],"xy":[911,152],"meaning":["person you will see","预约对象"],"lead":["Who are you here to see about the scan?","你来找谁谈扫描结果？"],"line":["I have an appointment *with Dr. Park*.","我约了帕克医生。"],"word":"with"},
      {"scene":"mechanic","point":10,"anchor":["service appointment","维修预约"],"xy":[1019,338],"meaning":["scheduled for","预定的时间"],"lead":["When are they looking at the car?","他们什么时候检查车？"],"line":["It's booked *for Friday*.","约在周五。"],"word":"for"}
    ]},
    {"id":"with/filled","title":"装满和满是","note":["Filled takes with for the contents. Full takes of. The picture can stay exactly the same.","同一只装满东西的容器，filled 后面接 with，full 后面接 of。"],"examples":[
      {"scene":"warehouse","point":6,"anchor":["storage bin","收纳箱"],"xy":[284,166],"meaning":["contents after filled","装满的东西"],"lead":["What's in that bin?","那个箱子里是什么？"],"line":["It's filled *with spare parts*.","里面装满了备用零件。"],"word":"with"},
      {"scene":"market","point":41,"anchor":["shopping cart","购物车"],"xy":[873,650],"meaning":["contents after full","满是某物"],"lead":["Do we need more groceries?","还要买东西吗？"],"line":["Our cart's already full *of food*.","购物车里已经塞满吃的了。"],"word":"of"}
    ]},
    {"id":"with/deal","title":"处理与谈论","note":["Deal with means handle a situation. Talk about only describes a conversation, not a solution.","deal with 是处理问题，talk about 只是讨论。表示处理某件事时别漏掉 with。"],"examples":[
      {"scene":"police","point":62,"anchor":["report form","报案表"],"xy":[1126,488],"meaning":["handle an issue","处理问题"],"lead":["Who handles lost-property reports?","失物报案谁管？"],"line":["That officer deals *with those reports*.","那位警官负责处理。"],"word":"with"},
      {"scene":"garage","point":2,"anchor":["engine","发动机"],"xy":[121,350],"meaning":["discuss a topic","谈论问题"],"lead":["What did you and the mechanic discuss?","你和修车师傅聊了什么？"],"line":["We talked *about the engine noise*.","聊了发动机的异响。"],"word":"about"}
    ]},
    {"id":"with/care","title":"做事方式与原因","note":["With care describes how you act. Out of concern explains why you act.","with care 说做事小心。out of concern 表示出于担心，说明动机。"],"examples":[
      {"scene":"parcels","point":3,"anchor":["courier","快递员"],"xy":[280,174],"meaning":["manner","做事方式"],"lead":["There's glass in this box.","这箱里有玻璃制品。"],"line":["I'll handle it *with care*.","我会小心拿的。"],"word":"with"},
      {"scene":"ward","point":9,"anchor":["call button","呼叫按钮"],"xy":[809,442],"meaning":["motivation","出于某个原因"],"lead":["Why did you press the call button?","你怎么按了呼叫铃？"],"line":["I did it *out of concern* for Dad.","我是担心爸爸。"],"word":"out of"}
    ]},
  ]},
  {"id":"over","ipa":["ˈoʊvɚ","ˈəʊvə"],"pairs":[
    {"id":"over/cross","title":"越过与穿过","note":["Over takes you above an obstacle. Through keeps you within an opening or space for part of the route.","over 的路线在障碍物上方，through 则从开口或空间内部穿行。先看路线和障碍物的关系。"],"examples":[
      {"scene":"stadium","point":2,"anchor":["hurdle","跨栏架"],"xy":[444,415],"meaning":["clear an obstacle","从上面跃过"],"lead":["What do we do at the hurdle?","到栏架那儿怎么办？"],"line":["Jump *over the hurdle*.","跳过栏架。"],"word":"over","route":[70,124,76,51,133,45,158,115]},
      {"scene":"hospital","point":11,"anchor":["automatic door","自动门"],"xy":[124,360],"meaning":["pass through an opening","穿过开口"],"lead":["Which way is the exit?","出口怎么走？"],"line":["Go *through the automatic doors*.","穿过自动门。"],"word":"through","route":[112,150,75,147,46,127,35,88]}
    ]},
    {"id":"over/above","title":"正上方和高度","note":["Over often suggests something directly overhead or spanning an object. Above only needs a higher position.","over 常有在正上方、跨在上方的感觉。above 只需位置更高。两者有时都可以。"],"examples":[
      {"scene":"baby","point":5,"anchor":["crib mobile","婴儿床挂饰"],"xy":[734,152],"meaning":["directly overhead","在正上方"],"lead":["Where's the mobile?","吊饰在哪儿？"],"line":["It's hanging *over the crib*.","挂在婴儿床正上方。"],"word":"over"},
      {"scene":"farm","point":2,"anchor":["hayloft","干草阁楼"],"xy":[684,151],"meaning":["at a higher level","位置较高"],"lead":["Where's the hayloft?","干草阁楼在哪儿？"],"line":["It's *above the barn floor*.","在谷仓底层上方。"],"word":"above"}
    ]},
    {"id":"over/cover","title":"盖住和下面","note":["Over can describe a covering even when it touches the surface. Under puts something beneath it.","over 表覆盖时可以有接触。under 则换到被遮盖物的角度。"],"examples":[
      {"scene":"moving","point":5,"anchor":["moving blankets","搬家保护毯"],"xy":[1238,190],"meaning":["covering something","覆盖在上面"],"lead":["How do we protect the dresser?","怎么保护这个斗柜？"],"line":["Put a blanket *over it*.","拿毯子盖住它。"],"word":"over"},
      {"scene":"bedroom","point":7,"anchor":["quilt","绗缝被"],"xy":[738,496],"meaning":["beneath a cover","在覆盖物下面"],"lead":["Where's the remote?","遥控器在哪儿？"],"line":["Check *under the quilt*.","看看被子下面。"],"word":"under"}
    ]},
    {"id":"over/amount","title":"超过与不到","note":["Over and under compare quantities to a threshold. They usually exclude the number itself.","over 和 under 表示高于或低于一个数。over ten 不含十，ten or more 包含十。"],"examples":[
      {"scene":"zoo","point":7,"anchor":["elephant","大象"],"xy":[1556,228],"meaning":["more than","超过"],"lead":["How many elephants live here?","这里有多少头大象？"],"line":["There are *over ten* now.","现在有十多头。"],"word":"over"},
      {"scene":"publiclibrary","point":1,"anchor":["children's section","儿童区"],"xy":[144,142],"meaning":["less than","未满"],"lead":["Who is story time for?","故事会适合谁？"],"line":["Kids *under six*.","不到六岁的孩子。"],"word":"under"}
    ]},
    {"id":"over/period","title":"一段期间与某个时点","note":["Over can span a period and include several events. At picks out a time on the clock.","over 可以把一段时间当整体，期间发生多件事。at 则定位到时钟上的一点。"],"examples":[
      {"scene":"construction","point":1,"anchor":["construction site","建筑工地"],"xy":[1144,313],"meaning":["during a period","一段期间内"],"lead":["How fast did this site change?","这工地变化有多快？"],"line":["A lot happened *over the summer*.","整个夏天变化很大。"],"word":"over"},
      {"scene":"firehouse","point":5,"anchor":["wall clock","挂钟"],"xy":[1270,122],"meaning":["exact time","具体时点"],"lead":["When does the tour start?","参观几点开始？"],"line":["It starts *at ten thirty*.","十点半开始。"],"word":"at"}
    ]},
    {"id":"over/coffee","title":"边吃边聊和饭后","note":["Talk over coffee means talk while having coffee. After lunch puts the talk later.","over coffee 是边喝边聊。after lunch 是吃完再聊。这里的 over 不需要想成空间位置。"],"examples":[
      {"scene":"cafe","point":2,"anchor":["iced coffee","冰咖啡"],"xy":[327,709],"meaning":["while sharing a drink","边喝边聊"],"lead":["Can we talk about the offer?","能聊聊这份录用通知吗？"],"line":["Let's talk it through *over coffee*.","咱们喝杯咖啡慢慢聊吧。"],"word":"over"},
      {"scene":"buffet","point":2,"anchor":["stir-fried noodles","炒面"],"xy":[481,523],"meaning":["later than an event","某事结束后"],"lead":["Should we discuss the schedule now?","现在讨论日程吗？"],"line":["Let's talk *after lunch*.","吃过午饭再聊吧。"],"word":"after"}
    ]},
    {"id":"over/medium","title":"远程与当面","note":["Over the phone describes communication through a device. In person means being physically present.","over the phone 是通过电话。in person 是本人到场。注意 in person 和亲自打电话不一样。"],"examples":[
      {"scene":"bank","point":1,"anchor":["ATM","自动取款机"],"xy":[343,151],"meaning":["remote communication","通过电话"],"lead":["Can we discuss the ATM issue here?","能在这里聊取款机的问题吗？"],"line":["I'd rather discuss it *over the phone*.","我更想在电话里说。"],"word":"over"},
      {"scene":"dmv","point":1,"anchor":["DMV","车管所"],"xy":[1178,86],"meaning":["physical presence","本人到场"],"lead":["Did you renew online?","你在网上办的续期吗？"],"line":["No, I went *in person*.","没有，我本人去的。"],"word":"in"}
    ]},
    {"id":"over/view","title":"俯瞰和面朝","note":["A view over something suggests looking out across it, often from above. Look toward simply gives the direction.","a view over 常让人想到居高望远。look toward 只说明视线方向。"],"examples":[
      {"scene":"balcony","point":4,"anchor":["railing","栏杆"],"xy":[1310,312],"meaning":["looking out above","从高处望出去"],"lead":["Can you see the park from here?","从这儿能看到公园吗？"],"line":["We have a view *over the park*.","我们这儿能俯瞰公园。"],"word":"over"},
      {"scene":"trail","point":1,"anchor":["peak","山峰"],"xy":[924,52],"meaning":["direction of sight","视线朝向"],"lead":["Where's the eagle?","鹰在哪儿？"],"line":["Look *toward the peak*.","朝山顶看。"],"word":"toward"}
    ]},
    {"id":"over/choice","title":"偏好与替代","note":["Choose A over B highlights preference. Instead of names what you replace.","choose A over B 强调比较后更选 A。instead of 强调把 B 换掉，未必是因为喜欢。"],"examples":[
      {"scene":"chinese","point":1,"anchor":["shrimp dumplings","虾饺"],"xy":[773,687],"meaning":["in preference to","更愿选哪样"],"lead":["Which dumplings do you like?","你喜欢哪种饺子？"],"line":["I'd pick shrimp *over pork*.","比起猪肉馅我更喜欢虾仁的。"],"word":"over"},
      {"scene":"convenience","point":1,"anchor":["bottled water","瓶装水"],"xy":[68,146],"meaning":["replacement","替换原选项"],"lead":["They ran out of juice.","果汁卖光了。"],"line":["I'll get water *instead of juice*.","那我就改买水。"],"word":"instead of"}
    ]},
    {"id":"over/dispute","title":"为某事争执和跟谁争执","note":["Argue over names the issue. Argue with names the other person.","argue over 是为了什么争论，argue with 是跟谁争论。两者可以连用。"],"examples":[
      {"scene":"dorm","point":1,"anchor":["twin bed","单人床"],"xy":[1587,487],"meaning":["issue in dispute","争论的事"],"lead":["Why are they arguing?","他们为什么争吵？"],"line":["They're arguing *over the bed* by the window.","在争靠窗那张床。"],"word":"over"},
      {"scene":"parking","point":15,"anchor":["parking lot","停车场"],"xy":[1020,404],"meaning":["other person in a disagreement","争论的对象"],"lead":["What happened in the lot?","停车场怎么了？"],"line":["I argued *with another driver*.","我跟另一位司机吵了几句。"],"word":"with"}
    ]},
  ]},
  {"id":"through","ipa":["θruː","θruː"],"pairs":[
    {"id":"through/park","title":"穿过内部与横过路面","note":["Through highlights the space you travel inside. Across highlights reaching the other side.","through 关注路线经过的内部空间。across 关注从一边走到另一边。公园两种都能用，看你想突出什么。"],"examples":[
      {"scene":"park","point":79,"anchor":["path","小路"],"xy":[533,575],"meaning":["move inside an area","从内部穿过"],"lead":["Is there a shady way home?","有条凉快的路回家吗？"],"line":["Take the path *through the park*.","沿着穿过公园的小路走。"],"word":"through","route":[70,155,131,133,191,100,226,76]},
      {"scene":"street","point":13,"anchor":["crosswalk","人行横道，斑马线"],"xy":[825,564],"meaning":["reach the opposite side","横过路面"],"lead":["How do I get to that corner?","怎么到对面那个街角？"],"line":["Walk *across the street* at the crosswalk.","从斑马线过马路。"],"word":"across","route":[221,143,227,132,230,117,229,98]}
    ]},
    {"id":"through/checkpoint","title":"经过检查与排队","note":["Go through a checkpoint involves the process there. Wait in line describes the queue before it.","go through 可以把安检或查验当成一整道流程。还在排队就说 in line。"],"examples":[
      {"scene":"airport","point":6,"anchor":["security","安检"],"xy":[860,139],"meaning":["complete a check","通过检查"],"lead":["Where are you now?","你到哪儿了？"],"line":["I just went *through security*.","我刚过完安检。"],"word":"through"},
      {"scene":"immigration","point":55,"anchor":["visitors' line","访客队伍"],"xy":[1054,448],"meaning":["waiting in a queue","在队伍里等"],"lead":["Are you at the booth yet?","到窗口了吗？"],"line":["I'm still *in the visitors' line*.","我还在访客队伍里排队。"],"word":"in"}
    ]},
    {"id":"through/entrance","title":"通过入口与经过门外","note":["Through the door takes you inside or outside. Past the door lets you continue without entering.","through 要越过门口这道界线，past 是从门旁走过，门被甩在身后。"],"examples":[
      {"scene":"reception","point":8,"anchor":["automatic door","自动门"],"xy":[158,110],"meaning":["cross an opening","从门口穿过"],"lead":["How do I get inside?","怎么进去？"],"line":["Come *through the glass doors*.","从玻璃门进来。"],"word":"through","route":[88,147,57,144,46,120,43,81]},
      {"scene":"farm","point":3,"anchor":["barn door","谷仓门"],"xy":[614,222],"meaning":["pass without entering","过门而不入"],"lead":["Should I go into the barn?","要进谷仓吗？"],"line":["No, walk *past the barn door*.","不用，从谷仓门前走过去。"],"word":"past","route":[100,93,139,78,172,77,215,88]}
    ]},
    {"id":"through/light","title":"透过与照在","note":["Through identifies what light passes through. On describes where the light lands.","through 说明光从哪儿透过来，on 说明光落在哪个表面。"],"examples":[
      {"scene":"museum","point":2,"anchor":["skylight","天窗"],"xy":[758,62],"meaning":["light passes through","光线透过"],"lead":["Where's that light coming from?","那道光从哪儿来？"],"line":["It's coming *through the skylight*.","从天窗透进来的。"],"word":"through"},
      {"scene":"study","point":1,"anchor":["desk","书桌"],"xy":[765,387],"meaning":["light falls on","光线落在"],"lead":["Why did you move the monitor?","怎么挪了显示器？"],"line":["There was too much sunlight *on my desk*.","书桌上的阳光太强了。"],"word":"on"}
    ]},
    {"id":"through/channel","title":"经由与直接联系","note":["Through names an intermediary. Directly from the provider removes the middle step.","through 常说明经由第三方，directly from 强调直接从提供方拿到。"],"examples":[
      {"scene":"hotel","point":2,"anchor":["reception","接待处"],"xy":[1450,73],"meaning":["via an intermediary","通过中间渠道"],"lead":["Did you book directly with us?","您直接跟我们订的吗？"],"line":["I booked *through a travel agency*.","我通过旅行社订的。"],"word":"through"},
      {"scene":"concert","point":1,"anchor":["lead singer","主唱"],"xy":[1060,230],"meaning":["direct source","直接来源"],"lead":["Where'd you get the tickets?","票在哪儿买的？"],"line":["I bought them directly *from the band*.","我直接从乐队那里买的。"],"word":"from"}
    ]},
    {"id":"through/period","title":"包含最后一天与截止前","note":["In US schedules, through Friday includes Friday. Before Friday excludes it. Confirm hours separately.","美国日程里的 through Friday 通常包含周五当天。before Friday 不含周五。具体几点结束还要确认。"],"examples":[
      {"scene":"mall","point":24,"anchor":["shop window","商店橱窗"],"xy":[151,466],"meaning":["include the final day","包含最后一天"],"lead":["Can I still get the discount on Friday?","周五还打折吗？"],"line":["Yes, it runs *through Friday*.","对，活动持续到周五当天结束。"],"word":"through"},
      {"scene":"community","point":10,"anchor":["sign-up sheet","报名表"],"xy":[372,376],"meaning":["earlier than a cutoff","在某日之前"],"lead":["Can I sign up on Friday?","周五能报名吗？"],"line":["Please sign up *before Friday*.","请在周五之前报名。"],"word":"before"}
    ]},
    {"id":"through/night","title":"整段与期间某刻","note":["All through stresses the whole period. During can refer to just one moment inside it.","all through 突出从头到尾。during 可以只指期间某一刻，不保证持续整个时段。"],"examples":[
      {"scene":"baby","point":6,"anchor":["baby monitor","婴儿监视器"],"xy":[1012,73],"meaning":["throughout a period","整段时间"],"lead":["Did she wake up a lot?","她常醒吗？"],"line":["She slept all *through the night*.","她睡了一整夜。"],"word":"through"},
      {"scene":"camping","point":27,"anchor":["dome tent","圆顶帐篷"],"xy":[474,462],"meaning":["at some point during","期间某个时候"],"lead":["When did the tent get wet?","帐篷什么时候湿的？"],"line":["It rained once *during the night*.","夜里下过一阵雨。"],"word":"during"}
    ]},
    {"id":"through/browse","title":"翻看与寻找","note":["Look through names the material you examine. Look for names the thing you hope to find.","look through 是翻看哪一堆资料，look for 是要找哪一样东西。可以一起说 look through the folder for a receipt。"],"examples":[
      {"scene":"publiclibrary","point":72,"anchor":["magazine","杂志"],"xy":[748,808],"meaning":["examine several items","翻看一批资料"],"lead":["What were you doing by the shelves?","刚才你在书架旁做什么？"],"line":["I was looking *through some magazines*.","我在翻几本杂志。"],"word":"through"},
      {"scene":"hotel","point":6,"anchor":["passport","护照"],"xy":[1304,764],"meaning":["try to find","寻找某件东西"],"lead":["Why are you emptying your bag?","怎么把包里东西全拿出来了？"],"line":["I'm looking *for my passport*.","我在找护照。"],"word":"for"}
    ]},
    {"id":"through/crowd","title":"从人群中穿行与绕行","note":["Through takes you between people. Around suggests avoiding the middle of the crowd.","through 从人群缝隙中穿行。around 则绕开中间拥挤的部分。"],"examples":[
      {"scene":"fair","point":1,"anchor":["Ferris wheel","摩天轮"],"xy":[334,144],"meaning":["thread through","穿过人群"],"lead":["How did you get to the Ferris wheel?","你怎么到摩天轮那儿的？"],"line":["We squeezed *through the crowd*.","我们从人群中挤过去的。"],"word":"through"},
      {"scene":"concert","point":2,"anchor":["microphone","麦克风"],"xy":[1030,168],"meaning":["go around the outside","绕着外侧走"],"lead":["Do we have to push through?","一定得挤过去吗？"],"line":["Let's go *around the crowd* instead.","咱们绕开人群吧。"],"word":"around"}
    ]},
    {"id":"through/process","title":"逐步过一遍与跳到","note":["Walk someone through something means explain it step by step. Skip to goes straight to a chosen point.","walk me through 是带我逐步过一遍。skip to 是直接跳到某个位置。这里的路线是讲解顺序。"],"examples":[
      {"scene":"lab","point":1,"anchor":["oscilloscope","示波器"],"xy":[206,364],"meaning":["explain step by step","逐步讲解"],"lead":["Need help with the setup?","设置需要帮忙吗？"],"line":["Could you walk me *through the steps*?","能带我一步步操作吗？"],"word":"through"},
      {"scene":"defense","point":3,"anchor":["laptop","笔记本电脑"],"xy":[744,324],"meaning":["jump to a section","跳到某部分"],"lead":["Do we need all the background slides?","背景页都要讲吗？"],"line":["Let's skip *to the results*.","直接看结果吧。"],"word":"to"}
    ]},
  ]},
  {"id":"across","ipa":["əˈkrɔːs","əˈkrɒs"],"pairs":[
    {"id":"across/along","title":"横穿与沿着","note":["Across changes sides. Along follows the length of something. Picture the direction of your feet.","across 从这一侧到另一侧，along 顺着长边走。注意过马路和沿人行道走的路线差别。"],"examples":[
      {"scene":"parking","point":7,"anchor":["crosswalk","人行横道，斑马线"],"xy":[1409,724],"meaning":["from side to side","横穿到对面"],"lead":["How do I get to the other side?","怎么走到对面？"],"line":["Walk *across the parking lot* at the crosswalk.","从斑马线横穿停车场。"],"word":"across","route":[372,205,371,185,372,164,372,143]},
      {"scene":"street","point":10,"anchor":["sidewalk","人行道"],"xy":[847,840],"meaning":["follow the length","沿着走"],"lead":["Do we cross here?","咱们在这儿过街吗？"],"line":["No, keep walking *along the sidewalk*.","不，继续沿人行道走。"],"word":"along","route":[90,204,130,215,182,208,233,207]}
    ]},
    {"id":"across/opposite","title":"在对面和在隔壁","note":["Across from locates something on the opposite side. Next to puts it right beside a landmark.","across from 加参照物表示在它对面。next to 是紧挨着，一般不用过街找。"],"examples":[
      {"scene":"street","point":21,"anchor":["coffee shop","咖啡店"],"xy":[293,297],"meaning":["opposite a landmark","在正对面"],"lead":["Is the store on this side?","店在这边吗？"],"line":["No, it's *across from the coffee shop*.","不，在咖啡店对面。"],"word":"across from"},
      {"scene":"mall","point":5,"anchor":["mall directory","商场导览图"],"xy":[1730,385],"meaning":["immediately beside","紧挨着"],"lead":["Where should I wait for you?","我在哪等你？"],"line":["Right *next to the mall directory*.","就在商场导览牌旁。"],"word":"next to"}
    ]},
    {"id":"across/opposite-seat","title":"隔桌与同侧","note":["Across the table from someone puts the table between you. Beside puts you on the same side.","across the table from 表示隔桌相对，beside 则是并排坐。注意参照物是桌子还是人。"],"examples":[
      {"scene":"meeting","point":7,"anchor":["conference table","会议桌"],"xy":[972,527],"meaning":["facing someone","隔桌相对"],"lead":["Where was the client sitting?","客户坐在哪里？"],"line":["Right *across the table* from me.","就坐在我对面，隔着桌子。"],"word":"across"},
      {"scene":"classroom","point":57,"anchor":["seat","座位"],"xy":[913,836],"meaning":["at someone's side","坐在身边"],"lead":["Is that seat taken?","那个座位有人吗？"],"line":["No, sit *beside me*.","没有，坐我旁边吧。"],"word":"beside"}
    ]},
    {"id":"across/water","title":"横过水面与沿岸","note":["Across takes you to another side of the water. Along keeps you following the shore.","across 描述到达水域另一边，along 顺着岸线走。介词给出方向，动词说明方式。"],"examples":[
      {"scene":"camping","point":14,"anchor":["lake","湖"],"xy":[938,222],"meaning":["cross a body of water","横渡水面"],"lead":["How did you reach the island?","你们怎么上的岛？"],"line":["We paddled *across the lake*.","我们划船横渡了湖面。"],"word":"across","route":[268,80,259,70,242,60,216,49]},
      {"scene":"beach","point":1,"anchor":["coastline","海岸线"],"xy":[606,162],"meaning":["follow the shore","沿海岸走"],"lead":["Where did you take those photos?","那些照片在哪儿拍的？"],"line":["We paddled *along the coast*.","我们沿着海岸划了一段。"],"word":"along","route":[210,65,268,62,305,54,371,53]}
    ]},
    {"id":"across/surface","title":"平铺横跨与竖直上下","note":["Across a surface goes from one part toward another. Down often follows a vertical direction.","across 可以沿表面从一头延伸到另一头。down 在这里是沿竖直方向往下。"],"examples":[
      {"scene":"backyard","point":3,"anchor":["patio table","露台餐桌"],"xy":[319,543],"meaning":["span a surface","横跨表面"],"lead":["How long should the runner be?","桌旗得多长？"],"line":["It should reach *across the table*.","得能横贯桌面。"],"word":"across"},
      {"scene":"homes","point":8,"anchor":["downspout","落水管"],"xy":[1214,255],"meaning":["move downward","向下流"],"lead":["Where does the rainwater go?","雨水往哪儿流？"],"line":["It runs *down the drainpipe*.","沿排水管往下流。"],"word":"down"}
    ]},
    {"id":"across/bridge","title":"桥上横跨与桥下通过","note":["Across the bridge follows the deck from end to end. Under the bridge keeps you below it.","across the bridge 从桥这头到另一头，under the bridge 则在桥面下方通行。过桥也可以说 go over the bridge。"],"examples":[
      {"scene":"trail","point":51,"anchor":["footbridge","人行桥"],"xy":[1650,416],"meaning":["cross on the bridge","从桥上过去"],"lead":["Which way to the trailhead?","去登山口往哪走？"],"line":["Walk *across the footbridge*.","走过那座人行桥。"],"word":"across","route":[389,109,407,98,421,96,440,103]},
      {"scene":"park","point":69,"anchor":["bridge","桥"],"xy":[1542,213],"meaning":["pass beneath","从下方经过"],"lead":["Where did the ducks go?","鸭子去哪儿了？"],"line":["They swam *under the bridge*.","它们从桥下游过去了。"],"word":"under","route":[350,87,374,83,388,74,386,59]}
    ]},
    {"id":"across/width","title":"宽度和长度","note":["Across measures side to side. Along a lane follows its length. A full length follows a lane.","across 常表示从这一边到另一边。along a lane 表示沿泳道或跑道的纵向。"],"examples":[
      {"scene":"pool","point":1,"anchor":["swimming pool","游泳池"],"xy":[990,420],"meaning":["across the width","横向宽度"],"lead":["Did you swim a full length?","你沿长边游到头了吗？"],"line":["No, I swam *across the pool*.","没，我是横着游过去的。"],"word":"across","route":[275,129,265,114,262,106,254,91]},
      {"scene":"stadium","point":7,"anchor":["lane","跑道分道"],"xy":[635,541],"meaning":["along a lane","顺着跑道"],"lead":["Where should I run?","我该往哪儿跑？"],"line":["Run *along the inside lane*.","沿着内圈跑道跑。"],"word":"along","route":[96,117,169,119,228,140,308,153]}
    ]},
    {"id":"across/spread","title":"范围遍及与限定在内","note":["Across a group emphasizes distribution. Within a group emphasizes a boundary.","across 突出多个地点都涉及，within 强调局限在指定范围以内。"],"examples":[
      {"scene":"cityhall","point":1,"anchor":["city hall","市政厅"],"xy":[1410,160],"meaning":["distributed over an area","遍及各处"],"lead":["Is this the only public meeting?","公众会议只有这一场吗？"],"line":["There are meetings *across the city*.","全市各地都有会议。"],"word":"across"},
      {"scene":"warehouse","point":2,"anchor":["shipping","发货区"],"xy":[1349,119],"meaning":["inside defined limits","限定范围内"],"lead":["Do you ship worldwide?","你们全球都送吗？"],"line":["We only ship *within the US*.","我们只在美国境内发货。"],"word":"within"}
    ]},
    {"id":"across/message","title":"跨组与组内","note":["Across teams connects different groups. Within a team keeps the discussion inside one group.","across teams 把不同团队联系起来，within the team 强调交流留在团队内部。"],"examples":[
      {"scene":"conference","point":7,"anchor":["program","会议手册"],"xy":[529,813],"meaning":["between groups","跨团队"],"lead":["Why invite all the labs?","为什么邀请所有实验室？"],"line":["We want to share ideas *across teams*.","想让各团队互相交流想法。"],"word":"across"},
      {"scene":"meeting","point":3,"anchor":["team lead","团队负责人"],"xy":[533,355],"meaning":["inside one team","仅限组内"],"lead":["Can I share the draft with everyone?","草稿能发给所有人吗？"],"line":["Please keep it *within the team* for now.","先只在团队内部传阅吧。"],"word":"within"}
    ]},
    {"id":"across/discovery","title":"偶然遇到与主动搜索","note":["Come across means find unexpectedly. Search for suggests intention. Learn the whole phrase for each.","come across 是偶然发现，search for 则是主动查找。这一组练固定搭配，不能按空间关系硬翻。"],"examples":[
      {"scene":"bookstore","point":3,"anchor":["hardcover book","精装书"],"xy":[375,333],"meaning":["find by chance","偶然发现"],"lead":["Did you order this hardcover?","这本精装书是你订的吗？"],"line":["No, I came *across it* in a bookstore.","不是，我在书店偶然看到的。"],"word":"across"},
      {"scene":"library","point":4,"anchor":["dictionary","词典"],"xy":[1159,621],"meaning":["seek deliberately","主动查找"],"lead":["Did you find that dictionary by accident?","你是碰巧看到那本词典的吗？"],"line":["No, I searched *for it* all morning.","不是，我找了整个上午。"],"word":"for"}
    ]},
  ]},
  {"id":"into","ipa":["ˈɪntuː","ˈɪntuː"],"pairs":[
    {"id":"into/box","title":"放进去与拿出来","note":["Into crosses a boundary inward. Out of reverses the direction. Keep of before the container.","into 从外到内，out of 从内到外。后面有容器名时注意 out of 要带 of。"],"examples":[
      {"scene":"laundry","point":12,"anchor":["laundry basket","洗衣篮"],"xy":[760,570],"meaning":["move inside","放进容器"],"lead":["Where should the dirty socks go?","脏袜子放哪儿？"],"line":["Toss them *into the basket*.","扔进篮子里吧。"],"word":"into","route":[120,74,145,39,191,67,184,129]},
      {"scene":"moving","point":3,"anchor":["cargo area","货厢"],"xy":[1208,118],"meaning":["move outside","从里面取出"],"lead":["Which boxes come out first?","先搬哪几箱？"],"line":["Take the small ones *out of the truck*.","先把小箱子搬下车。"],"word":"out of","route":[297,36,284,59,322,81,347,101]}
    ]},
    {"id":"into/surface","title":"进入与登上","note":["Into highlights an interior. Onto highlights arrival on a surface. Notice what supports the object at the end.","into 强调到内部，onto 强调最后落在表面上。先想动作结束时东西在哪儿。"],"examples":[
      {"scene":"kitchen","point":32,"anchor":["bowl","碗"],"xy":[1287,112],"meaning":["inside at the end","倒进碗里"],"lead":["Where do I pour the soup?","汤倒哪儿？"],"line":["Pour it *into the bowl*.","倒进碗里。"],"word":"into"},
      {"scene":"bakery","point":10,"anchor":["sesame bagel","芝麻贝果"],"xy":[1392,507],"meaning":["onto a surface","放到表面"],"lead":["Are the bagels cool enough?","贝果凉得差不多了吗？"],"line":["Yes, move them *onto the tray*.","对，放到托盘上吧。"],"word":"onto"}
    ]},
    {"id":"into/car","title":"上车的两种说法","note":["Get into a car highlights entry. Get on a train is the usual expression for boarding. Get in the car also works.","轿车常说 get in 或 get into。火车、公交车作为乘客登车常说 get on。"],"examples":[
      {"scene":"rental","point":32,"anchor":["rental car","租来的车"],"xy":[1384,230],"meaning":["enter a car","进入小汽车"],"lead":["Did you check the seats?","座位检查过了吗？"],"line":["Yes, I checked before I got *into the car*.","检查了，我上车前就看过。"],"word":"into","route":[369,182,396,180,411,145,424,120]},
      {"scene":"station","point":100,"anchor":["get on the train","上车"],"xy":[1441,434],"meaning":["board a train","登上列车"],"lead":["When did you see Mia?","你什么时候见到米娅的？"],"line":["I saw her as I got *on the train*.","我上火车的时候看见了她。"],"word":"on","route":[297,154,332,165,375,139,380,84]}
    ]},
    {"id":"into/destination","title":"走到门口和走进屋里","note":["To gets you to the destination without saying you entered. Into makes the entry clear.","to 交代目的地，未必进门。into 明确跨过边界进入里面。"],"examples":[
      {"scene":"living","point":1,"anchor":["sofa","沙发"],"xy":[860,459],"meaning":["enter a room","进入房间"],"lead":["Where did the dog go?","狗跑哪儿了？"],"line":["He ran *into the living room*.","它跑进客厅了。"],"word":"into"},
      {"scene":"homes","point":1,"anchor":["front door","正门"],"xy":[1016,319],"meaning":["reach a destination","走到某处"],"lead":["Did you go inside?","你进屋了吗？"],"line":["No, I only walked *to the front door*.","没有，只走到门口。"],"word":"to"}
    ]},
    {"id":"into/divide","title":"分成和分给","note":["Into names the result of dividing. Among names the group receiving the shares.","divide into 说分成几份。divide among 说由哪些人来分。人数明确时也可以用 between。"],"examples":[
      {"scene":"pizza","point":3,"anchor":["slice of pizza","一块披萨"],"xy":[1073,752],"meaning":["resulting pieces","分成几份"],"lead":["How should I cut the pizza?","披萨怎么切？"],"line":["Cut it *into eight slices*.","切成八块吧。"],"word":"into"},
      {"scene":"familymeal","point":6,"anchor":["serving platter","大餐盘"],"xy":[831,589],"meaning":["share within a group","分给一群人"],"lead":["Who's getting the last pieces?","最后这几块给谁？"],"line":["Split them *among the kids*.","给孩子们分了吧。"],"word":"among"}
    ]},
    {"id":"into/turn","title":"变成与来自","note":["Turn into names the result of a change. From names the starting material.","turn into 描述变成什么。made from 回头看原料，尤其是原料已经变了样的时候。"],"examples":[
      {"scene":"farm","point":10,"anchor":["pasture","牧场"],"xy":[1123,326],"meaning":["change into a new state","变成另一种状态"],"lead":["What happened to the old pasture?","原来的牧场怎么了？"],"line":["They turned it *into a garden*.","他们把它改成了花园。"],"word":"into"},
      {"scene":"bakery","point":1,"anchor":["baguette","法棍"],"xy":[668,119],"meaning":["source material","原材料"],"lead":["What flour is this made from?","这是用什么面粉做的？"],"line":["It's made *from whole wheat flour*.","用全麦面粉做的。"],"word":"from"}
    ]},
    {"id":"into/collision","title":"撞到和绕开","note":["Into with a collision verb marks impact. Around normally avoids the object.","bump into 指碰撞，walk around 可以是绕开。bump into a friend 也可以指碰巧遇见朋友。"],"examples":[
      {"scene":"office","point":20,"anchor":["desk","书桌"],"xy":[963,804],"meaning":["make accidental contact","碰到物体"],"lead":["How did you spill the coffee?","咖啡怎么洒了？"],"line":["I bumped *into the desk*.","我撞到了桌子。"],"word":"into"},
      {"scene":"construction","point":8,"anchor":["scaffolding","脚手架"],"xy":[1392,266],"meaning":["avoid an obstacle","绕开障碍物"],"lead":["Is the sidewalk open?","人行道通吗？"],"line":["There's a detour *around the scaffolding*.","有条绕开脚手架的便道。"],"word":"around"}
    ]},
    {"id":"into/interest","title":"热衷和擅长","note":["Be into is informal for being interested in something. Good at describes ability. Interest needn't imply skill.","be into 是口语里说喜欢、迷上。good at 讲能力。喜欢拍照不等于拍得好。"],"examples":[
      {"scene":"studio","point":5,"anchor":["camera","相机"],"xy":[395,250],"meaning":["keen on","很喜欢"],"lead":["What do you do on weekends?","你周末做什么？"],"line":["I'm really *into photography*.","我特别喜欢摄影。"],"word":"into"},
      {"scene":"pool","point":6,"anchor":["lane","泳道"],"xy":[1414,398],"meaning":["skilled at","很擅长"],"lead":["Is Leah a strong swimmer?","莉娅游得好吗？"],"line":["She's great *at swimming* long distances.","她特别擅长长距离游泳。"],"word":"at"}
    ]},
    {"id":"into/effort","title":"投入与花费","note":["Put effort into something. Spend time on something. The verb helps select the preposition.","put effort into 强调投入精力。spend time on 强调花费时间。先看前面的动词再选介词。"],"examples":[
      {"scene":"defense","point":2,"anchor":["lectern","演讲台"],"xy":[723,425],"meaning":["invest effort","投入努力"],"lead":["You sounded confident up there.","你在台上听着很自信。"],"line":["I put a lot of effort *into rehearsing*.","我花了不少心思排练。"],"word":"into"},
      {"scene":"study","point":8,"anchor":["desk calendar","台历"],"xy":[1198,546],"meaning":["spend time","花时间在某事上"],"lead":["Did that plan take long?","那个计划花了很久吗？"],"line":["I spent two days *on it*.","我花了两天做它。"],"word":"on"}
    ]},
    {"id":"into/translate","title":"译入与译自","note":["Into names the target language. From names the original language. Use both to specify a direction.","translate into 加译入语，from 加原文语言。from English into Chinese 就是英译中。"],"examples":[
      {"scene":"publiclibrary","point":2,"anchor":["fiction","小说类"],"xy":[1092,104],"meaning":["target language","译成什么语言"],"lead":["Can my mom read this novel in Spanish?","我妈能读到这本小说的西语版吗？"],"line":["Yes, it was translated *into Spanish*.","可以，已经译成了西班牙语。"],"word":"into"},
      {"scene":"bookstore","point":2,"anchor":["textbook","教材"],"xy":[167,297],"meaning":["original language","原来用什么语言"],"lead":["Was the textbook written in English?","这本教材原文是英语吗？"],"line":["No, it was translated *from French*.","不是，它是从法语翻译过来的。"],"word":"from"}
    ]},
  ]},
  {"id":"under","ipa":["ˈʌndɚ","ˈʌndə"],"pairs":[
    {"id":"under/below","title":"正下方与位置更低","note":["Under often suggests directly beneath or partly covered. Below only requires a lower level.","under 常有在正下方或被遮住的感觉。below 可以只说明位置更低。很多地方两者都能用。"],"examples":[
      {"scene":"living","point":10,"anchor":["coffee table","茶几"],"xy":[509,659],"meaning":["beneath an object","在物体底下"],"lead":["Have you seen my slippers?","看到我的拖鞋了吗？"],"line":["Look *under the coffee table*.","看看茶几下面。"],"word":"under"},
      {"scene":"vision","point":3,"anchor":["bottom line","最下面一行"],"xy":[509,265],"meaning":["at a lower level","位置更低"],"lead":["Which line do I read?","我要读哪一行？"],"line":["The one *below the red line*.","红线下面那一行。"],"word":"below"}
    ]},
    {"id":"under/shade","title":"树下与阴影里","note":["Under locates you relative to the tree. In the shade describes the area you're in.","under a tree 以树为参照，in the shade 强调人在阴凉处。树影不一定正好落在树下。"],"examples":[
      {"scene":"park","point":48,"anchor":["tree","树"],"xy":[754,119],"meaning":["sheltered beneath","在树下"],"lead":["Where should we picnic?","在哪儿野餐？"],"line":["How about *under that tree*?","那棵树下怎么样？"],"word":"under"},
      {"scene":"beach","point":2,"anchor":["palm tree","棕榈树"],"xy":[308,62],"meaning":["within a shaded area","在阴凉处"],"lead":["Why move the chairs?","干吗挪椅子？"],"line":["I'd like to sit *in the shade*.","我想坐在阴凉处。"],"word":"in"}
    ]},
    {"id":"under/name","title":"登记名和代办对象","note":["Under gives the name used to retrieve a booking. For can identify the person who will use it.","under 是系统里登记的名字，for 是实际为谁预订。代订时两个人可以不同。"],"examples":[
      {"scene":"hotel","point":7,"anchor":["registration form","入住登记表"],"xy":[1416,727],"meaning":["registered name","登记在谁名下"],"lead":["What name is the booking under?","预订用的什么名字？"],"line":["It's *under Chen*.","登记的是陈。"],"word":"under"},
      {"scene":"rental","point":2,"anchor":["rental agent","租车专员"],"xy":[114,362],"meaning":["intended customer","替谁预订"],"lead":["Is the car for you?","车是给您自己租的吗？"],"line":["No, I booked it *for my dad*.","不，我替爸爸订的。"],"word":"for"}
    ]},
    {"id":"under/limit","title":"少于和最多","note":["Under ten usually excludes ten. Up to ten normally allows ten. Ask for clarification if the boundary matters.","under ten 通常不含十。up to ten 通常包含十。遇到名额或费用，拿不准就问清边界。"],"examples":[
      {"scene":"cinema","point":8,"anchor":["child","儿童"],"xy":[264,398],"meaning":["strictly younger than","未满某年龄"],"lead":["Is the discount for ten-year-olds too?","十岁也有折扣吗？"],"line":["This one is for kids *under ten*.","这项是给不满十岁的孩子的。"],"word":"under"},
      {"scene":"community","point":7,"anchor":["registration desk","报名处"],"xy":[266,394],"meaning":["maximum allowed","最多可以"],"lead":["How big can a group be?","一组最多多少人？"],"line":["We can take *up to ten people*.","我们最多能接收十个人。"],"word":"up to"}
    ]},
    {"id":"under/pressure","title":"处于压力与没有压力","note":["Under describes being subject to pressure. Without describes its absence.","under pressure 是承受压力。without pressure 是没有压力。这里的 under 不表示实际高度。"],"examples":[
      {"scene":"warehouse","point":2,"anchor":["shipping","发货区"],"xy":[1349,119],"meaning":["facing pressure","面临压力"],"lead":["Why is everyone rushing?","大家怎么都在赶？"],"line":["We're *under pressure* to ship today.","我们有压力，今天得发货。"],"word":"under"},
      {"scene":"rehab","point":81,"anchor":["practice walking","练习走路"],"xy":[399,492],"meaning":["absence of pressure","不受催促"],"lead":["What do you like about this group?","这个小组哪里好？"],"line":["I can practice *without pressure*.","我可以没有压力地练习。"],"word":"without"}
    ]},
    {"id":"under/progress","title":"施工中与使用中","note":["Under construction means work is still in progress. In use means something is currently being used.","under construction 是在建，in use 是使用中。两个都是固定表达。"],"examples":[
      {"scene":"mall","point":2,"anchor":["escalator","自动扶梯"],"xy":[490,447],"meaning":["not yet finished","正在建设"],"lead":["Can we use the new escalator?","能用新扶梯吗？"],"line":["No, it's still *under construction*.","还不行，正在施工。"],"word":"under"},
      {"scene":"laundry","point":1,"anchor":["washing machine","洗衣机"],"xy":[417,355],"meaning":["currently occupied","正在使用"],"lead":["Can I put my towels in there?","毛巾能放进去吗？"],"line":["That washer is *in use*.","那台洗衣机有人在用。"],"word":"in"}
    ]},
    {"id":"under/direction","title":"由谁指导与和谁一起","note":["Under a coach suggests guidance. Alongside another person suggests doing the activity together.","train under 表示跟谁学、受谁指导。train alongside 则是并肩训练。"],"examples":[
      {"scene":"gym","point":79,"anchor":["personal trainer","私人教练"],"xy":[1061,178],"meaning":["under someone's guidance","受某人指导"],"lead":["Who taught you that lift?","这个举重动作谁教你的？"],"line":["I trained *under Coach Lee*.","我跟李教练练过。"],"word":"under"},
      {"scene":"stadium","point":1,"anchor":["running track","跑道"],"xy":[718,492],"meaning":["side by side","并肩一起"],"lead":["Did you train alone?","你独自训练的吗？"],"line":["No, I trained *alongside my teammates*.","不，我跟队友一起练。"],"word":"alongside"}
    ]},
    {"id":"under/behind","title":"底下和后面","note":["Under uses the vertical axis. Behind uses front and back. Imagine which side you would reach around.","under 看上下关系，behind 看前后关系。想想找东西时要弯腰往下看，还是绕到背面看。"],"examples":[
      {"scene":"entryway","point":8,"anchor":["doormat","门垫"],"xy":[1062,631],"meaning":["hidden beneath","压在下方"],"lead":["Where's the envelope?","信封呢？"],"line":["It's *under the doormat*.","在门垫下面。"],"word":"under"},
      {"scene":"bathroom","point":2,"anchor":["shower curtain","浴帘"],"xy":[86,122],"meaning":["hidden at the back","遮在后面"],"lead":["Where's the little stool?","小凳子在哪儿？"],"line":["It's *behind the shower curtain*.","在浴帘后面。"],"word":"behind"}
    ]},
    {"id":"under/review","title":"审核中与等待中","note":["Under review describes the status of a request. Waiting for describes what the person is expecting.","under review 是申请正在审核。waiting for 后面跟正在等的东西。前者说材料，后者说人。"],"examples":[
      {"scene":"cityhall","point":1,"anchor":["city hall","市政厅"],"xy":[1410,160],"meaning":["being considered","正在审核"],"lead":["Did they approve the application?","申请批了吗？"],"line":["It's still *under review*.","还在审核中。"],"word":"under"},
      {"scene":"immigration","point":74,"anchor":["passport","护照"],"xy":[980,720],"meaning":["awaiting something","等待某物"],"lead":["Why are you still here?","你怎么还在这儿？"],"line":["I'm waiting *for my passport*.","我在等拿回护照。"],"word":"for"}
    ]},
    {"id":"under/between","title":"参照物与间隔","note":["Under uses a reference above you. Between uses a reference on each side. Name both if the gap is unclear.","under 看头顶的参照物，between 看两侧。用 between A and B 把两边交代清楚。"],"examples":[
      {"scene":"backyard","point":1,"anchor":["patio umbrella","户外遮阳伞"],"xy":[317,81],"meaning":["beneath a shelter","在遮挡物下"],"lead":["Where did you leave the chairs?","你把椅子放哪儿了？"],"line":["They're *under the umbrella*.","在遮阳伞下面。"],"word":"under"},
      {"scene":"rehab","point":1,"anchor":["parallel bars","平行杠"],"xy":[365,384],"meaning":["in the gap","在两者之间"],"lead":["Where did the ball roll?","球滚哪儿了？"],"line":["It's *between the parallel bars*.","在双杠中间。"],"word":"between"}
    ]},
  ]},
];
