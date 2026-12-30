// English first, Simplified Chinese second. Stars delimit the phrase. Word is the verb as spoken.
const coreVerbs = [
  {"id":"get","ipa":["ɡɛt","ɡet"],"forms":["got","gotten","gets","getting"],"contrast":{"other":"go","first":["What time did you get home?","你几点到家的？"],"second":["What time did you go home?","你几点回去的？"],"note":["Get focuses on arrival. Go asks about heading home, often when you left.","get 问抵达的时间，go 在这里更偏向问什么时候动身回去。"]},"pairs":[
    {"id":"get/check","title":"结账与理解","note":["With a server, get the check asks for the bill. Get a joke means understand why it’s funny.","餐厅对服务员说 get the check 是要账单。接 joke 时是听懂笑点，没听懂可以直接说 I don't get it."],"examples":[
      {"scene":"diner","meaning":["ask for the bill","要账单"],"lead":["Anything else for you two?","两位还需要什么吗？"],"line":["Could we *get the check*, please?","麻烦给我们账单吧。"],"word":"get"},
      {"scene":"cinema","meaning":["understand","听懂笑点"],"lead":["Why'd everyone laugh at the end?","最后大家为什么笑？"],"line":["I didn't *get the joke* either.","我也没听懂那个笑话。"],"word":"get"}
    ]},
    {"id":"get/arrival","title":"到达与回家","note":["Use to before a destination noun. Leave it out before home, here and there.","具体地点前用 to，home、here、there 表示去处时直接接在 get 后面。"],"examples":[
      {"scene":"airport","meaning":["reach a place","赶到某地"],"lead":["What time should we leave?","我们几点出发？"],"line":["Let's *get to the airport* by six.","咱们六点前到机场吧。"],"word":"get"},
      {"scene":"entryway","meaning":["arrive home","到家"],"lead":["When can I call you?","什么时候能给你打电话？"],"line":["I'll text you when I *get home*.","我到家就发消息给你。"],"word":"get"}
    ]},
    {"id":"get/change","title":"变得与准备好","note":["Get plus an adjective marks a change. Ready often takes for a thing or to plus an action.","get 加形容词表示进入某种状态。为某事做准备说 get ready for，准备做某事说 get ready to。"],"examples":[
      {"scene":"trail","meaning":["become","变暗"],"lead":["Another mile before we turn around?","再走一英里再折返？"],"line":["It's *getting dark*. Let's head back.","天快黑了，往回走吧。"],"word":"getting"},
      {"scene":"bedroom","meaning":["prepare","做好准备"],"lead":["Why are you up so early?","怎么起这么早？"],"line":["I'm *getting ready for work*.","我在准备上班。"],"word":"getting"}
    ]},
    {"id":"get/receive","title":"收到与接到","note":["Get a text describes receiving it. Get the phone when it rings means answer it.","get a text 说消息到了，get the phone 在铃响时通常指接电话。打电话给别人可以说 give them a call。"],"examples":[
      {"scene":"office","meaning":["receive","收到消息"],"lead":["Did the time change?","时间改了吗？"],"line":["I just *got a text* saying noon.","我刚收到短信，说改到中午。"],"word":"got"},
      {"scene":"kitchen","meaning":["answer a call","接电话"],"lead":["Is that your phone ringing?","是你手机在响吗？"],"line":["Can you *get the phone*? My hands are wet.","能帮我接一下吗？我手湿着。"],"word":"get"}
    ]},
    {"id":"get/fetch","title":"拿来与购买","note":["Get someone something can mean fetch it or buy it. Location and the offer to pay give you clues.","get 加人再加东西，可以是拿来或买来。先看东西在哪儿、谁付钱。"],"examples":[
      {"scene":"living","meaning":["fetch something","拿来"],"lead":["I'm freezing on this couch.","坐在沙发上好冷。"],"line":["I'll *get you a blanket* from upstairs.","我上楼给你拿条毯子。"],"word":"get"},
      {"scene":"cafe","meaning":["buy someone a drink","请客"],"lead":["I covered breakfast last time.","上回早餐我付的。"],"line":["Let me *get you a coffee* today.","今天我请你喝咖啡。"],"word":"get"}
    ]},
    {"id":"get/service","title":"请人做与说服","note":["Get something done focuses on the result. Get someone to do something names the person you enlist.","get 加物再加过去分词，重点是事情办好。get 加人再接 to do，点出请谁来办。"],"examples":[
      {"scene":"salon","meaning":["have a service done","请人理发"],"lead":["Your hair looks different.","你的发型不一样了。"],"line":["I *got my hair cut* yesterday.","我昨天去剪头发了。"],"word":"got"},
      {"scene":"mechanic","meaning":["persuade or arrange","让人去做"],"lead":["Who's checking the brakes?","谁来检查刹车？"],"line":["I'll *get Sam to check* them today.","我会让萨姆今天检查。"],"word":"get"}
    ]},
    {"id":"get/chance","title":"机会与许可","note":["Get to do something can express a welcome opportunity or permission. Have to expresses an obligation.","get to do 可以是有幸做，也可以是获准做。换成 have to 就成了不得不做。"],"examples":[
      {"scene":"concert","meaning":["have the chance","有机会"],"lead":["How was the show?","演出怎么样？"],"line":["We *got to meet the band* afterward!","散场后我们还见到了乐队！"],"word":"got"},
      {"scene":"kids","meaning":["be allowed","获准"],"lead":["Is tomorrow a school day?","明天要上学吗？"],"line":["No, so you *get to stay up* a little later.","不用，所以你可以晚点睡。"],"word":"get"}
    ]},
    {"id":"get/ride","title":"叫车与取票","note":["Get a ride means arrange transportation. Get tickets covers buying or otherwise obtaining them.","get a ride 是找人搭车或安排车。get tickets 只强调弄到票，怎么买的不一定说。"],"examples":[
      {"scene":"parking","meaning":["find transportation","找到车坐"],"lead":["How are you getting back?","你怎么回去？"],"line":["Can I *get a ride* with you?","能搭你的车吗？"],"word":"get"},
      {"scene":"stadium","meaning":["obtain","弄到票"],"lead":["Is the game sold out?","比赛票卖光了吗？"],"line":["I *got two tickets* just in time.","我赶在卖光前弄到了两张。"],"word":"got"}
    ]},
    {"id":"get/caught","title":"染上与受阻","note":["Get a cold means catch one. Get stuck describes entering a situation you can't easily leave.","get a cold 是感冒。get stuck 加地点或困境，表示被困住。说觉得冷用 get cold，没有 a。"],"examples":[
      {"scene":"clinic","meaning":["catch an illness","患感冒"],"lead":["Why did you miss practice?","你怎么没来训练？"],"line":["I *got a cold* last week.","我上周感冒了。"],"word":"got"},
      {"scene":"street","meaning":["become trapped","被堵住"],"lead":["Are you close?","你快到了吗？"],"line":["We *got stuck in traffic* downtown.","我们在市中心堵车了。"],"word":"got"}
    ]},
    {"id":"get/handle","title":"我来与交给我","note":["I'll get it often offers to take care of an immediate task. I've got this reassures someone you can manage.","眼前有事要处理，I'll get it 是我来。I've got this 更强调有把握，不用别人插手。这里用 got。"],"examples":[
      {"scene":"backyard","meaning":["take care of it","我去处理"],"lead":["Someone's at the gate.","有人在院门口。"],"line":["*I'll get it*. Stay with the dog.","我去开，你看着狗。"],"word":"get"},
      {"scene":"moving","meaning":["have it under control","我能搞定"],"lead":["Want help with that box?","那箱子要我帮忙吗？"],"line":["Thanks, but *I've got this*.","谢谢，我自己能行。"],"word":"got"}
    ]},
  ]},
  {"id":"take","ipa":["teɪk","teɪk"],"forms":["took","taken","takes","taking"],"contrast":{"other":"make","first":["I took a call at lunch.","午饭时我接了个电话。"],"second":["I made a call at lunch.","午饭时我打了个电话。"],"note":["Take is on the receiving end. Make starts the call.","take 是接听来电，make 是主动拨出去。"]},"pairs":[
    {"id":"take/time","title":"耗时与慢慢来","note":["A task takes time. Take your time gives the other person permission to go slowly.","事情作主语，take 后接耗时。对人说 take your time 是不用着急。"],"examples":[
      {"scene":"rental","meaning":["require time","需要时间"],"lead":["How long does the paperwork take?","办手续要多久？"],"line":["It usually *takes ten minutes*.","一般十分钟。"],"word":"takes"},
      {"scene":"clothing","meaning":["go at your own pace","慢慢来"],"lead":["Can I try one more size?","能再试一个尺码吗？"],"line":["Of course. *Take your time*.","当然，不着急。"],"word":"Take"}
    ]},
    {"id":"take/trip","title":"坐车与带人去","note":["Take a train names the transport. Take someone somewhere names the person you travel with or drive.","take 后面跟交通工具是乘坐，跟人再跟地点是送或带某人过去。bring 常从目的地的视角说带来。"],"examples":[
      {"scene":"subway","meaning":["travel by","乘坐"],"lead":["How do I get downtown?","去市中心怎么走？"],"line":["*Take the train* marked Downtown.","坐标着 Downtown 的那趟车。"],"word":"Take"},
      {"scene":"vet","meaning":["bring someone somewhere","带去"],"lead":["Why are you leaving early?","你怎么提前走了？"],"line":["I need to *take Milo to the vet*.","我得带迈洛去看兽医。"],"word":"take"}
    ]},
    {"id":"take/payment","title":"收款与选购","note":["A shop takes a card if it accepts it. A customer saying I'll take it has usually decided to buy.","店家说 take 是接受付款方式。顾客说 I'll take it 就是决定买下。"],"examples":[
      {"scene":"farmers","meaning":["accept payment","接受这种付款"],"lead":["Do I need cash?","要用现金吗？"],"line":["We *take cards*, too.","我们也收信用卡或借记卡。"],"word":"take"},
      {"scene":"shoes","meaning":["choose to buy","买下"],"lead":["How do those sneakers feel?","这双运动鞋上脚怎么样？"],"line":["Perfect. I'll *take them*.","正合适，我买了。"],"word":"take"}
    ]},
    {"id":"take/record","title":"做记录与拍照","note":["Take notes usually has no article. A photo is countable, so ask for a photo or a few photos.","课堂上记笔记用复数 notes。拍一张照片用 take a photo。给别人拍照可以接 of 加人。"],"examples":[
      {"scene":"classroom","meaning":["write down key points","记笔记"],"lead":["Can I borrow your laptop?","能借你的电脑吗？"],"line":["I'm using it to *take notes*.","我在用它记笔记。"],"word":"take"},
      {"scene":"museum","meaning":["photograph","拍照"],"lead":["Want both of us in the shot?","想让咱俩都入镜吗？"],"line":["Could you *take a picture* of us?","能帮我们俩拍张照吗？"],"word":"take"}
    ]},
    {"id":"take/seat","title":"坐下与占用","note":["An invitation to take a seat means sit down. A seat that's taken already belongs to someone for now.","take a seat 是请坐。问座位有没有人可以说 Is this seat taken?"],"examples":[
      {"scene":"reception","meaning":["sit down","请坐"],"lead":["I'm here to see Rosa.","我来找罗莎。"],"line":["Please *take a seat*. She'll be right out.","请坐，她马上出来。"],"word":"take"},
      {"scene":"library","meaning":["be occupied","已有人占用"],"lead":["Mind if I sit here?","我坐这儿行吗？"],"line":["Sorry, that seat's *taken*.","不好意思，那个位子有人了。"],"word":"taken"}
    ]},
    {"id":"take/break","title":"休息与请假","note":["Take a break pauses an activity. Take a day off sets aside a whole day away from work.","take a break 是中途歇一下。take a day off 是休一天，具体到周五可以说 take Friday off。"],"examples":[
      {"scene":"gym","meaning":["pause","歇一会儿"],"lead":["One more set?","再做一组？"],"line":["Let's *take a break* first.","咱们先歇会儿。"],"word":"take"},
      {"scene":"meeting","meaning":["use time off","休假"],"lead":["Are you around Friday?","你周五在吗？"],"line":["I'm *taking Friday off* to move.","周五我请假搬家。"],"word":"taking"}
    ]},
    {"id":"take/measure","title":"测量与服用","note":["In both questions take is routine. A temperature is measured, while a pill is swallowed.","take someone's temperature 是量体温。take a pill 指服药。这里练的是描述动作。"],"examples":[
      {"scene":"checkup","meaning":["measure","量体温"],"lead":["What's next?","接下来做什么？"],"line":["I'll *take your temperature*.","我给你量一下体温。"],"word":"take"},
      {"scene":"pharmacy","meaning":["use medicine","服药"],"lead":["What did the pharmacist ask?","药剂师问了什么？"],"line":["She asked when I *took my last pill*.","她问我上次服药是几点。"],"word":"took"}
    ]},
    {"id":"take/order","title":"接单与接手","note":["A server takes an order. A worker taking a shift agrees to work during that period.","餐厅服务员 take your order 是给你点单，顾客下单说 place an order。take a shift 是接下这个班。"],"examples":[
      {"scene":"bistro","meaning":["record an order","为顾客点单"],"lead":["We're ready now.","我们选好了。"],"line":["Great. Can I *take your order*?","好，现在给您点单好吗？"],"word":"take"},
      {"scene":"kitchenpro","meaning":["cover a shift","替人上班"],"lead":["I have class on Tuesday night.","周二晚上我有课。"],"line":["I can *take your shift*.","我可以替你上班。"],"word":"take"}
    ]},
    {"id":"take/response","title":"当真与介意","note":["Take something seriously is about importance. Take it personally means hearing it as a criticism of you.","seriously 是认真对待。personally 是觉得冲自己来的。安慰人时可以先讲清具体原因。"],"examples":[
      {"scene":"defense","meaning":["treat as important","认真看待"],"lead":["Did you change the introduction?","你改引言了吗？"],"line":["Yes, I *took that feedback seriously*.","改了，我很重视那条意见。"],"word":"took"},
      {"scene":"office","meaning":["see as a personal attack","往心里去"],"lead":["They rejected my idea again.","他们又否了我的想法。"],"line":["It's a budget issue. Don't *take it personally*.","是预算问题，别觉得是针对你。"],"word":"take"}
    ]},
    {"id":"take/path","title":"走哪条路与选课","note":["Both use take for a choice. Listen for whether the choice is a route or a class.","在路口听到 take，后面可能是出口或路名。在校园里 take a class 就是选修课程。"],"examples":[
      {"scene":"fuel","meaning":["follow a route","走某个出口"],"lead":["Where do we turn off?","咱们从哪儿下去？"],"line":["*Take the next exit* for gas.","下一个出口下去加油。"],"word":"Take"},
      {"scene":"campus","meaning":["enroll in","选修"],"lead":["What are you studying this fall?","秋季你学什么？"],"line":["I'm *taking a photography class*.","我选了一门摄影课。"],"word":"taking"}
    ]},
  ]},
  {"id":"make","ipa":["meɪk","meɪk"],"forms":["made","made","makes","making"],"contrast":{"other":"get","first":["I'll make us some coffee.","我给咱们煮点咖啡。"],"second":["I'll get us some coffee.","我去给咱们弄点咖啡。"],"note":["Make promises preparation. Get leaves open whether you buy it, fetch it or make it.","make 说明要动手做。get 只说把咖啡弄来，买、拿或者自己煮都可能。"]},"pairs":[
    {"id":"make/catch","title":"赶上与出席","note":["Make a train means catch it. Make it to an event means manage to attend.","make the train 是赶上车。朋友邀约时说 I can't make it 就是去不了。"],"examples":[
      {"scene":"station","meaning":["catch in time","赶上车"],"lead":["Did you miss the last train?","你错过末班车了吗？"],"line":["No, I *made the train* with seconds to spare.","没有，就差几秒，赶上了。"],"word":"made"},
      {"scene":"conference","meaning":["manage to attend","能到场"],"lead":["Will you be at the opening talk?","开场报告你来吗？"],"line":["I can't *make it* until lunch.","午饭时我才能赶到。"],"word":"make"}
    ]},
    {"id":"make/plans","title":"预约与做决定","note":["Make an appointment sets a time. Make a decision settles a choice. Use make, not do, for both.","约时间用 make an appointment，做决定用 make a decision。这两处中文都有“做、办”的感觉，英语搭配都用 make。"],"examples":[
      {"scene":"dental","meaning":["schedule a visit","预约"],"lead":["How can I help you?","需要什么帮助？"],"line":["I'd like to *make an appointment* for a cleaning.","我想约个洗牙的时间。"],"word":"make"},
      {"scene":"realty","meaning":["decide","做决定"],"lead":["Are you ready to sign?","准备签了吗？"],"line":["Can we *make a decision* tomorrow?","我们能明天再决定吗？"],"word":"make"}
    ]},
    {"id":"make/food","title":"做饭与赚钱","note":["Food after make is something you prepare. Money after make is usually what you earn.","接饭菜是做出来，接金额常是挣到。问价格是 How much is it? 问收入则更私人。"],"examples":[
      {"scene":"familymeal","meaning":["prepare food","做饭"],"lead":["Should I bring anything?","需要我带什么吗？"],"line":["I'll *make dinner*. You bring dessert.","我做晚饭，你带甜点。"],"word":"make"},
      {"scene":"bakery","meaning":["earn","挣到"],"lead":["Is the weekend shift worth it?","周末上班划算吗？"],"line":["I *make an extra hundred dollars* a week.","我每周能多挣一百美元。"],"word":"make"}
    ]},
    {"id":"make/cause","title":"让人感到与让人做","note":["Make someone happy takes an adjective. Make someone laugh takes a bare verb, with no to.","make 加人后面可以接形容词，也能直接接动词原形。说 make me laugh，中间不加 to。"],"examples":[
      {"scene":"imaging","meaning":["cause a feeling","让人感到"],"lead":["Want me to wait with you?","要我陪你等吗？"],"line":["Please. Those machines *make me nervous*.","好，那些机器让我紧张。"],"word":"make"},
      {"scene":"baby","meaning":["cause an action","逗得笑"],"lead":["Does she like the puppet?","她喜欢这个手偶吗？"],"line":["Yeah, it always *makes her laugh*.","喜欢，每次都能逗笑她。"],"word":"makes"}
    ]},
    {"id":"make/room","title":"腾地方与抽时间","note":["Both room and time refer to available space in these expressions. Neither needs an article.","make room 是腾空间，make time 是腾时间。这里 room 指空间，不用 a room。"],"examples":[
      {"scene":"kitchen","meaning":["clear some space","腾出地方"],"lead":["Will the cake fit in the fridge?","冰箱放得下蛋糕吗？"],"line":["I'll *make room* on the top shelf.","我在最上层腾个地方。"],"word":"make"},
      {"scene":"professor","meaning":["find time","抽时间"],"lead":["Thanks for seeing me on short notice.","谢谢您临时抽空见我。"],"line":["I can always *make time* for a quick question.","问个小问题我总能挤出时间。"],"word":"make"}
    ]},
    {"id":"make/clear","title":"确认与讲得通","note":["Make sure asks someone to check. Make sense describes an idea you can understand.","make sure 后可接一句要确认的事。make sense 是说得通、能理解，主语通常是方案或解释。"],"examples":[
      {"scene":"garage","meaning":["check carefully","确认"],"lead":["Anything before I leave?","走之前还有什么吗？"],"line":["*Make sure* the door is locked.","确认一下门锁好了。"],"word":"Make"},
      {"scene":"study","meaning":["be understandable","讲得通"],"lead":["Does the diagram help?","图有帮助吗？"],"line":["Now the instructions *make sense*.","现在我看懂说明了。"],"word":"make"}
    ]},
    {"id":"make/social","title":"交朋友与给人印象","note":["Make friends with someone is about a relationship. Make an impression on someone is about how they see you.","交朋友用 make friends with，给人留下印象用 make an impression on。注意后面接人的介词不同。"],"examples":[
      {"scene":"dorm","meaning":["form friendships","交朋友"],"lead":["How's your first week going?","第一周怎么样？"],"line":["I've *made friends* with my neighbors.","我跟隔壁同学交上朋友了。"],"word":"made"},
      {"scene":"interview","meaning":["create an impression","留下印象"],"lead":["Should I send a thank-you note?","要发封感谢邮件吗？"],"line":["It could *make a good impression*.","这或许能留个好印象。"],"word":"make"}
    ]},
    {"id":"make/difference","title":"起作用与弥补","note":["Make a difference means change the outcome. Make it up to someone offers to compensate for a disappointment.","make a difference 指有影响。make it up to you 是想弥补你受到的委屈，常接在道歉后。"],"examples":[
      {"scene":"community","meaning":["have an impact","带来改变"],"lead":["Can one volunteer really help?","多一个志愿者真有用吗？"],"line":["Even one extra hour *makes a difference*.","多帮一小时都有用。"],"word":"makes"},
      {"scene":"pub","meaning":["offer to compensate","设法弥补"],"lead":["You forgot my birthday!","你忘了我的生日！"],"line":["I'm sorry. Let me *make it up to you*.","对不起，让我补偿你吧。"],"word":"make"}
    ]},
    {"id":"make/turn","title":"转弯与犯错","note":["A turn is a change of direction. A mistake is an error, even if both happen on the same drive.","导航说 make a left 是左转，也可以说 turn left。犯错用 make a mistake。"],"examples":[
      {"scene":"street","meaning":["turn left","左转"],"lead":["Which way at the light?","到红绿灯怎么走？"],"line":["*Make a left* at the light.","在红绿灯那儿左转。"],"word":"Make"},
      {"scene":"dmv","meaning":["commit an error","弄错"],"lead":["Is that the right ZIP code?","邮编对吗？"],"line":["Oops, I *made a mistake* on the form.","哎呀，表格上我填错了。"],"word":"made"}
    ]},
    {"id":"make/offer","title":"出价与付款","note":["Make an offer proposes a price. Make a payment moves money. A proposal alone isn't payment.","make an offer 是提出价钱，make a payment 才是付款。看房出价与实际付钱是两个动作。"],"examples":[
      {"scene":"furniture","meaning":["propose a price","出价"],"lead":["Is the price firm?","价格能商量吗？"],"line":["Go ahead and *make me an offer*.","你说个价吧。"],"word":"make"},
      {"scene":"bank","meaning":["pay an amount","付一笔款"],"lead":["Why did your balance change?","你的余额怎么变了？"],"line":["I *made a payment* this morning.","我今早付了一笔钱。"],"word":"made"}
    ]},
  ]},
  {"id":"put","ipa":["pʊt","pʊt"],"forms":["put","put","puts","putting"],"contrast":{"other":"leave","first":["Put the keys on the counter.","把钥匙放到台面上。"],"second":["Leave the keys on the counter.","把钥匙留在台面上。"],"note":["Put emphasizes placing the keys. Leave emphasizes where they should stay.","put 关注把东西放过去的动作，leave 关注让东西留在那里。"]},"pairs":[
    {"id":"put/place","title":"放在与装进","note":["On points to a surface. In points to the inside of something. Put usually needs a destination.","put 常要交代放到哪儿。表面用 on，容器里用 in。别只说 Put it 就停住。"],"examples":[
      {"scene":"bathroom","meaning":["place on a surface","放在上面"],"lead":["Where does this towel go?","这条毛巾放哪儿？"],"line":["*Put it on the shelf* by the sink.","放洗手池旁边的架子上。"],"word":"Put"},
      {"scene":"laundry","meaning":["place inside","放进里面"],"lead":["What about these socks?","这些袜子呢？"],"line":["*Put them in the basket*.","放进篮子里吧。"],"word":"Put"}
    ]},
    {"id":"put/write","title":"填写与署名","note":["Put can mean write. On the form tells you where, while under a name tells you how to file something.","填表时 put 指填上，订位时 put it under 加名字指记在谁名下。"],"examples":[
      {"scene":"immigration","meaning":["write on a form","填写"],"lead":["What did you write for your address?","地址一栏你写了什么？"],"line":["I *put the hotel address*.","我填了酒店地址。"],"word":"put"},
      {"scene":"chinese","meaning":["list under a name","登记在名下"],"lead":["What name for the reservation?","预订用什么名字？"],"line":["Please *put it under Chen*.","麻烦记在陈名下。"],"word":"put"}
    ]},
    {"id":"put/words","title":"换个说法与说得好","note":["Put can mean express in words. A soft opening buys thinking time. Well put praises the phrasing.","How can I put this? 是在找合适的说法。Well put 是夸对方概括得好。"],"examples":[
      {"scene":"meeting","meaning":["phrase something","斟酌措辞"],"lead":["So what did you think of the pitch?","你觉得那份提案怎么样？"],"line":["How can I *put this*? It felt rushed.","怎么说呢？感觉有点仓促。"],"word":"put"},
      {"scene":"defense","meaning":["express clearly","说得好"],"lead":["It's too early for a final verdict.","现在下定论还为时过早。"],"line":["*Well put*. That's exactly my point.","说得好，这正是我的意思。"],"word":"put"}
    ]},
    {"id":"put/phone","title":"开免提与转接","note":["On speaker describes how others hear the call. Through to names the person or department you want.","put someone on speaker 是开免提，最好先征求同意。put me through to 是请人转接电话。"],"examples":[
      {"scene":"hospital","meaning":["use speakerphone","开免提"],"lead":["Can my sister listen too?","我妹妹也能听吗？"],"line":["Sure, you can *put me on speaker*.","可以，开免提吧。"],"word":"put"},
      {"scene":"hotel","meaning":["connect a call","转接电话"],"lead":["Front desk. How may I help?","前台，请问需要什么？"],"line":["Could you *put me through to housekeeping*?","能帮我转客房服务部吗？"],"word":"put"}
    ]},
    {"id":"put/bill","title":"记账与刷卡","note":["Charge a purchase to a room or a card with put it on. The noun after on names where the charge goes.","put it on 后接房号账户是挂房账，接银行卡就是刷那张卡。也可以说 charge it to my room。"],"examples":[
      {"scene":"buffet","meaning":["charge to a room","挂房账"],"lead":["How will you pay for breakfast?","早餐怎么付费？"],"line":["Can I *put it on my room*?","可以记到房账上吗？"],"word":"put"},
      {"scene":"mall","meaning":["charge to a card","刷卡支付"],"lead":["Cash or credit?","现金还是信用卡？"],"line":["I'll *put it on my card*.","刷我的卡吧。"],"word":"put"}
    ]},
    {"id":"put/effort","title":"投入时间与精力","note":["Put time into a project names the investment. Put effort into doing something highlights how hard someone tried.","put 加时间或精力再接 into。into 后接动作时用动名词，例如 into practicing。"],"examples":[
      {"scene":"studio","meaning":["invest time","投入时间"],"lead":["How long did the editing take?","剪辑花了多久？"],"line":["I *put ten hours into* that video.","那段视频我花了十小时。"],"word":"put"},
      {"scene":"rehab","meaning":["make an effort","付出努力"],"lead":["Your balance looks steadier.","你的平衡稳多了。"],"line":["I've *put a lot of effort into* practicing.","我花了很大力气练习。"],"word":"put"}
    ]},
    {"id":"put/list","title":"列入名单与排进日程","note":["On a list records a person. On a calendar records an event. Neither expression tells you the time by itself.","人放在名单上，事情记入日历。候补名单是 waitlist，排上了还不代表有位。"],"examples":[
      {"scene":"publiclibrary","meaning":["add to a list","加入名单"],"lead":["All copies are checked out.","所有副本都借走了。"],"line":["Could you *put me on the waitlist*?","能把我加入候补名单吗？"],"word":"put"},
      {"scene":"office","meaning":["schedule","记入日程"],"lead":["Are we meeting at three?","咱们三点开会吗？"],"line":["Yes, I *put it on the calendar*.","对，我记到日历上了。"],"word":"put"}
    ]},
    {"id":"put/state","title":"调成与哄睡","note":["Put something on silent changes a setting. Put someone to bed is the routine of getting them settled for sleep.","put 加物品再加状态可以表示调整设置。put a child to bed 是安顿孩子睡觉，未必已经睡着。"],"examples":[
      {"scene":"classroom","meaning":["mute a device","调成静音"],"lead":["Whose phone just buzzed?","谁手机刚响了？"],"line":["Mine. I'll *put it on silent*.","我的，我调成静音。"],"word":"put"},
      {"scene":"kids","meaning":["settle someone for sleep","哄孩子上床"],"lead":["Can we call Grandma now?","现在能给奶奶打电话吗？"],"line":["Let me *put the kids to bed* first.","先让我哄孩子们上床。"],"word":"put"}
    ]},
    {"id":"put/cost","title":"估价与施压","note":["Put the cost at introduces an estimate. Put pressure on someone pushes them toward an action.","put 加数字再接 at 可以表示估算。put pressure on someone 是给某人压力。"],"examples":[
      {"scene":"construction","meaning":["estimate","估算"],"lead":["How much will the repairs cost?","维修费得多少？"],"line":["I'd *put the cost at* about two grand.","我估计差不多两千美元。"],"word":"put"},
      {"scene":"realty","meaning":["push someone","施加压力"],"lead":["Do we have to decide today?","今天必须决定吗？"],"line":["Don't let them *put pressure on you*.","别让他们逼你做决定。"],"word":"put"}
    ]},
    {"id":"put/event","title":"举办与扑灭","note":["Put on a show means stage it. Put out a fire means extinguish it. The small word after put matters.","put on a show 是上演节目，put out a fire 是灭火。遇到代词说 put it out。"],"examples":[
      {"scene":"fair","meaning":["stage a performance","上演节目"],"lead":["What's happening at six?","六点有什么活动？"],"line":["The kids are *putting on a show*.","孩子们要表演节目。"],"word":"putting"},
      {"scene":"firehouse","meaning":["extinguish","扑灭"],"lead":["Is the shed still burning?","棚子还在烧吗？"],"line":["No, the crew *put out the fire*.","没了，消防员已经把火扑灭了。"],"word":"put"}
    ]},
  ]},
  {"id":"run","ipa":["rʌn","rʌn"],"forms":["ran","run","runs","running"],"contrast":{"other":"work","first":["I run the store.","这家店归我管。"],"second":["I work at the store.","我在这家店上班。"],"note":["Run describes responsibility. Work at only identifies a workplace.","run 指负责经营，不一定拥有店铺。work at 只说明工作地点。"]},"pairs":[
    {"id":"run/manage","title":"经营与运行","note":["A person runs a business. A machine runs when it is operating. Notice which one is the subject.","人作主语，run a business 是经营生意。机器作主语，run 表示正在运转。"],"examples":[
      {"scene":"convenience","meaning":["manage a business","经营店铺"],"lead":["Who owns this place?","这店是谁的？"],"line":["My aunt owns it, but I *run the store*.","我姑姑的，不过店是我在管。"],"word":"run"},
      {"scene":"laundromat","meaning":["be operating","正在运转"],"lead":["Is that washer free?","那台洗衣机空着吗？"],"line":["No, it's still *running*.","没有，还在洗呢。"],"word":"running"}
    ]},
    {"id":"run/travel","title":"班次与迟到","note":["A bus runs on a schedule. Someone running late is behind schedule, even if they're standing still.","车按班次运行用 run。人说 running late 是时间上来不及，跟跑步无关。"],"examples":[
      {"scene":"station","meaning":["operate on a schedule","按班次运行"],"lead":["How often is the shuttle here?","接驳车多久来一趟？"],"line":["It *runs every half hour*.","每半小时一班。"],"word":"runs"},
      {"scene":"parking","meaning":["be behind schedule","快迟到了"],"lead":["Have you parked yet?","车停好了吗？"],"line":["Not yet. I'm *running late*.","还没，我要迟到了。"],"word":"running"}
    ]},
    {"id":"run/errand","title":"跑腿与顺路送","note":["Run an errand means do a small task away from home. Run someone somewhere offers a short ride.","run an errand 是出门办点事。run you home 常是开车送你回去。"],"examples":[
      {"scene":"post","meaning":["do a quick task","跑腿办事"],"lead":["Out for lunch?","出去吃饭？"],"line":["Just *running an errand* at the post office.","就是去邮局办点事。"],"word":"running"},
      {"scene":"homes","meaning":["drive someone","开车送人"],"lead":["I missed the last bus.","我没赶上末班车。"],"line":["I can *run you home*.","我可以开车送你回家。"],"word":"run"}
    ]},
    {"id":"run/test","title":"做测试与扫描","note":["Run often means carry out a process. The noun names what you actually do.","run 加流程名表示执行。run a test 是做测试，run a scan 是扫描。换成程序名就是运行程序。"],"examples":[
      {"scene":"lab","meaning":["perform a test","做测试"],"lead":["Is the new sensor accurate?","新传感器准吗？"],"line":["Let's *run a test* before we use it.","用之前先测试一下。"],"word":"run"},
      {"scene":"electronics","meaning":["start a scan","执行扫描"],"lead":["Why's my laptop so slow?","电脑怎么这么慢？"],"line":["It's *running a virus scan*.","正在做病毒扫描。"],"word":"running"}
    ]},
    {"id":"run/water","title":"流淌与褪色","note":["A running faucet is letting water flow. Colors that run bleed into other fabric.","说水龙头 running 是水还在流。颜色作主语，run 指染料渗出，可能染到别的衣服。"],"examples":[
      {"scene":"bathroom","meaning":["flow","水在流"],"lead":["What's that noise upstairs?","楼上什么声音？"],"line":["Someone left the water *running*.","有人忘了关水。"],"word":"running"},
      {"scene":"laundry","meaning":["bleed dye","掉色串色"],"lead":["Why are my socks pink?","我的袜子怎么变粉了？"],"line":["The red in that shirt *ran*.","那件衬衫的红色掉了。"],"word":"ran"}
    ]},
    {"id":"run/cost","title":"花费与尺码偏差","note":["Run plus an amount estimates a price. Run plus small or large compares typical sizing.","run 加金额表示大概花费，me 指谁花钱。run small 是尺码普遍偏小。"],"examples":[
      {"scene":"hardware","meaning":["cost approximately","大约花费"],"lead":["How much was the drill?","电钻多少钱？"],"line":["It *ran me about eighty bucks*.","大概花了我八十美元。"],"word":"ran"},
      {"scene":"shoes","meaning":["tend to fit","尺码偏小"],"lead":["Should I try a nine?","我试九码吗？"],"line":["These *run small*. Try a ten too.","这款偏小，十码也试试。"],"word":"run"}
    ]},
    {"id":"run/supply","title":"快用完与用完","note":["Run low on leaves some. Run out of leaves none. Listen for low or out before you restock.","running low on 是存量不多了，ran out of 表示已经用完。后面跟物品时介词也不同。"],"examples":[
      {"scene":"warehouse","meaning":["have little left","库存不足"],"lead":["How many boxes are left?","箱子还剩多少？"],"line":["We're *running low on boxes*.","箱子快没了。"],"word":"running"},
      {"scene":"fastfood","meaning":["have none left","已经售完"],"lead":["Two chicken sandwiches, please.","要两份鸡肉三明治。"],"line":["Sorry, we *ran out of chicken*.","抱歉，鸡肉卖完了。"],"word":"ran"}
    ]},
    {"id":"run/length","title":"持续与延伸","note":["A time expression measures duration. A place phrase can describe the route of a fixed object.","run 加时长可以说片长。接 along 或 through 加地点时，常说路线怎么延伸。"],"examples":[
      {"scene":"cinema","meaning":["last","片长为"],"lead":["Will we be out by nine?","九点前能出来吗？"],"line":["Maybe. The movie *runs two hours*.","可能吧，电影有两小时。"],"word":"runs"},
      {"scene":"park","meaning":["extend along","沿着延伸"],"lead":["Where does this path go?","这条小路通哪儿？"],"line":["It *runs along the river* to the bridge.","沿河一直通到桥边。"],"word":"runs"}
    ]},
    {"id":"run/organize","title":"主持与参选","note":["Run a meeting puts you in charge. Run for office makes you a candidate. The word for changes your role.","run a meeting 是主持会议。run for 加职位是竞选。留意 for 会改变你和职位的关系。"],"examples":[
      {"scene":"meeting","meaning":["lead an event","主持"],"lead":["Who's filling in for Jules?","谁来替朱尔斯？"],"line":["I'll *run the meeting* today.","今天的会我来主持。"],"word":"run"},
      {"scene":"cityhall","meaning":["stand for election","竞选"],"lead":["Why are there signs everywhere?","怎么到处都是牌子？"],"line":["Three neighbors are *running for mayor*.","街坊里有三个人竞选市长。"],"word":"running"}
    ]},
    {"id":"run/check","title":"征求意见与复述","note":["Run an idea by a person asks for feedback. Run that by me again asks to hear it once more.","run something by someone 是让对方听听看。加 again 的常用问句是在请对方再说一遍。"],"examples":[
      {"scene":"professor","meaning":["ask for feedback","听听意见"],"lead":["What's on your mind?","你想聊什么？"],"line":["Can I *run an idea by you*?","我有个想法，能听听您的意见吗？"],"word":"run"},
      {"scene":"police","meaning":["repeat information","再说一遍"],"lead":["The case number starts with B as in Bravo.","案件编号开头是字母 B。"],"line":["Could you *run that by me again*?","能再说一遍吗？"],"word":"run"}
    ]},
  ]},
  {"id":"hold","ipa":["hoʊld","həʊld"],"forms":["held","held","holds","holding"],"contrast":{"other":"keep","first":["Can you hold this for me?","能帮我拿一下吗？"],"second":["You can keep this.","这个你留着吧。"],"note":["Hold suggests temporary care. Keep can transfer ownership if something is offered.","hold 通常是临时拿着。送东西时说 keep，可能就是把东西送给对方了。"]},"pairs":[
    {"id":"hold/door","title":"拿一下与扶着门","note":["Hold this means keep something in your hands. Hold the door keeps the way open for another person.","hold 加物品常是帮忙拿一下。hold the door 是替人扶着门，别让门关上。"],"examples":[
      {"scene":"parcels","meaning":["keep in your hands","帮忙拿着"],"lead":["Need help with the label?","要帮你贴标签吗？"],"line":["Could you *hold this box* for a second?","能帮我拿一下箱子吗？"],"word":"hold"},
      {"scene":"hospital","meaning":["keep open","扶住门"],"lead":["We're coming through with a wheelchair.","我们要推轮椅过去。"],"line":["I'll *hold the door* for you.","我帮你们扶着门。"],"word":"hold"}
    ]},
    {"id":"hold/phone","title":"电话等待与暂停","note":["On a call, hold means wait. Hold off on a plan means delay it.","打电话时 please hold 是请别挂。hold off on 加事情表示暂时先不做，类似 put a plan on hold。"],"examples":[
      {"scene":"emergency","meaning":["wait on the phone","请稍候"],"lead":["Could you connect me to the front desk?","能转到前台吗？"],"line":["Please *hold* while I transfer you.","请别挂，我帮您转接。"],"word":"hold"},
      {"scene":"factory","meaning":["pause a project","暂时搁置"],"lead":["When does the expansion start?","扩建什么时候开始？"],"line":["The company's *holding off on* it for now.","公司暂时先不动工。"],"word":"holding"}
    ]},
    {"id":"hold/reserve","title":"预留与保管","note":["Hold an item for someone keeps it available. A desk can also hold your own belongings until you return.","店里 hold something for you 是先帮你留着。行李本来就是你的，hold 是暂时保管。"],"examples":[
      {"scene":"bookstore","meaning":["reserve an item","预留"],"lead":["It's our last copy.","这是最后一本。"],"line":["Could you *hold it for me* until noon?","能帮我留到中午吗？"],"word":"hold"},
      {"scene":"hotel","meaning":["store temporarily","临时保管"],"lead":["Checking out already?","现在就退房吗？"],"line":["Yes. Can you *hold our bags* until five?","对，能帮我们存包到五点吗？"],"word":"hold"}
    ]},
    {"id":"hold/capacity","title":"容纳与承重","note":["A number of people tells you capacity. A weight tells you what something can support.","hold 加人数常说能容纳多少人。加重量或重物，重点在承不承受得住。"],"examples":[
      {"scene":"stadium","meaning":["have space for","容纳"],"lead":["Is this a big stadium?","这座体育场大吗？"],"line":["It *holds thirty thousand people*.","能坐三万人。"],"word":"holds"},
      {"scene":"balcony","meaning":["support weight","承受重量"],"lead":["Where should this planter go?","这个花盆放哪儿？"],"line":["Do you think that shelf will *hold it*?","你觉得那个架子承得住吗？"],"word":"hold"}
    ]},
    {"id":"hold/still","title":"保持不动与保持姿势","note":["Hold still means don't move. Hold a pose keeps a particular position.","hold still 是别动，still 在这里是静止的。hold a pose 是保持某个具体姿势。"],"examples":[
      {"scene":"vision","meaning":["stay motionless","保持不动"],"lead":["Do I follow the light?","要跟着光移动吗？"],"line":["Just *hold still* for the photo.","拍照时别动就行。"],"word":"hold"},
      {"scene":"gym","meaning":["maintain a position","保持姿势"],"lead":["Am I doing this right?","我这样对吗？"],"line":["Yes, *hold that pose* for a second.","对，先保持一下这个姿势。"],"word":"hold"}
    ]},
    {"id":"hold/food","title":"不要配料与暂缓下单","note":["Hold the onions leaves them off. Hold my order can mean wait before preparing or sending it.","美式点餐说 hold the onions 是别放洋葱。hold my order 加时间则是先别做。礼貌一点可以加 please。"],"examples":[
      {"scene":"pizza","meaning":["leave an ingredient out","不要这份配料"],"lead":["Everything on it?","什么配料都加吗？"],"line":["Yes, but *hold the onions*, please.","对，不过请别放洋葱。"],"word":"hold"},
      {"scene":"diner","meaning":["delay preparation","暂缓下单"],"lead":["Shall I send this to the kitchen?","现在要送单到后厨吗？"],"line":["Could you *hold my order* for five minutes?","能过五分钟再下我的单吗？"],"word":"hold"}
    ]},
    {"id":"hold/event","title":"举办与担任","note":["An organization can hold an event. A person can hold a position or title.","hold a fair 是举办活动。hold a position 是担任职务。过去式和过去分词都是 held。"],"examples":[
      {"scene":"campus","meaning":["host an event","举办活动"],"lead":["Where can I meet employers?","哪里能见到招聘单位？"],"line":["We're *holding a job fair* on Friday.","周五我们办招聘会。"],"word":"holding"},
      {"scene":"interview","meaning":["have a position","担任职务"],"lead":["How long were you a manager?","你做经理多久了？"],"line":["I *held that position* for three years.","我在那个职位上干了三年。"],"word":"held"}
    ]},
    {"id":"hold/valid","title":"仍然有效与守约","note":["A rule holds if it remains true. Hold someone to a promise means expect them to keep it.","规则作主语，hold 表示仍成立。对方许诺后说 I'll hold you to that 就是说话要算数。"],"examples":[
      {"scene":"classroom","meaning":["remain true","仍然成立"],"lead":["What if the number is negative?","如果是负数呢？"],"line":["The same rule still *holds*.","同样的规则仍然适用。"],"word":"holds"},
      {"scene":"dessert","meaning":["expect a promise kept","要你说话算数"],"lead":["Next time the ice cream's on me.","下回我请冰淇淋。"],"line":["I'll *hold you to that*!","说话算数啊！"],"word":"hold"}
    ]},
    {"id":"hold/line","title":"占位与坚持立场","note":["Hold my place keeps a physical spot. Hold firm means refuse to change a decision.","排队时 hold my place 是替我留位置。谈条件时 hold firm 是坚持立场。"],"examples":[
      {"scene":"fair","meaning":["save a spot","留住位置"],"lead":["I need to grab some water.","我去拿点水。"],"line":["Go ahead. I'll *hold your place* in line.","去吧，帮你留着位置。"],"word":"hold"},
      {"scene":"realty","meaning":["refuse to budge","坚持不让步"],"lead":["Did the seller come down at all?","卖家降了点价吗？"],"line":["No, they're *holding firm* at the asking price.","没有，他们坚持原来的报价。"],"word":"holding"}
    ]},
    {"id":"hold/feeling","title":"忍住与拥抱","note":["Hold back keeps a feeling from showing. Hold someone close brings a person physically near.","hold back tears 是忍住眼泪。hold someone close 则是把人紧紧抱住。"],"examples":[
      {"scene":"ward","meaning":["restrain an emotion","忍住情绪"],"lead":["How did you feel when Dad smiled?","爸爸笑的时候你什么感受？"],"line":["I could barely *hold back the tears*.","我差点忍不住哭出来。"],"word":"hold"},
      {"scene":"baby","meaning":["hug closely","抱紧"],"lead":["What calmed her down?","怎么哄好她的？"],"line":["I just *held her close* and sang.","我就抱紧她，唱歌给她听。"],"word":"held"}
    ]},
  ]},
  {"id":"work","ipa":["wɝːk","wɜːk"],"forms":["worked","worked","works","working"],"contrast":{"other":"go","first":["How does it work?","它是怎么运作的？"],"second":["How did it go?","事情进展得怎么样？"],"note":["Ask about a process with work. Ask about the result of an event with go.","问运作原理可以用 work。面试、考试结束后问进展用 How did it go?"]},"pairs":[
    {"id":"work/fit","title":"能用与时间合适","note":["A device works when it functions. A time works for you when it fits your schedule.","东西作主语，work 表示能用。时间作主语，work for someone 是对方时间方便。"],"examples":[
      {"scene":"hardware","meaning":["function properly","能正常使用"],"lead":["Did a new battery help?","换电池有用吗？"],"line":["Yeah, the flashlight *works* now.","有用，手电筒现在能亮了。"],"word":"works"},
      {"scene":"meeting","meaning":["fit a schedule","时间合适"],"lead":["Can we talk at three?","三点能聊吗？"],"line":["Four *works better for me*.","我四点更方便。"],"word":"works"}
    ]},
    {"id":"work/job","title":"就职与从事","note":["Work for points to an employer. Work as points to a role. You can use both in one sentence.","work for 加雇主，work as 加身份。比如 I work as a guide for the museum."],"examples":[
      {"scene":"zoo","meaning":["be employed by","受雇于"],"lead":["Do you volunteer here?","你在这儿做志愿者吗？"],"line":["No, I *work for the zoo*.","不是，我是动物园的员工。"],"word":"work"},
      {"scene":"ski","meaning":["do a particular job","担任某工作"],"lead":["What do you do in winter?","你冬天做什么？"],"line":["I *work as a ski instructor*.","我当滑雪教练。"],"word":"work"}
    ]},
    {"id":"work/plan","title":"见效与找到办法","note":["A plan works if it succeeds. Make it work means find a way despite obstacles.","办法奏效用 it worked。条件不理想时说 we'll make it work，表示我们会想办法解决。"],"examples":[
      {"scene":"camping","meaning":["produce a result","办法奏效"],"lead":["Did moving the table help?","挪桌子有用吗？"],"line":["It *worked*. We've got room for the tent.","管用，现在有地方搭帐篷了。"],"word":"worked"},
      {"scene":"dorm","meaning":["find a way to manage","设法搞定"],"lead":["One desk for two people?","两个人一张桌子？"],"line":["We'll make it *work*. We study at different times.","能想办法的，我俩学习时间不同。"],"word":"work"}
    ]},
    {"id":"work/effort","title":"正在做与努力改进","note":["Work on can take a task or a skill. Add an action ending in -ing to describe a habit you're changing.","work on 加项目，是正在做。后面接技能或 doing，则常表示努力提高或改进。"],"examples":[
      {"scene":"study","meaning":["be busy with a project","忙着做项目"],"lead":["Are you free for a movie?","有空看电影吗？"],"line":["I'm *working on my thesis* tonight.","我今晚要写论文。"],"word":"working"},
      {"scene":"pool","meaning":["try to improve","练习改进"],"lead":["More laps today?","今天多游几圈吗？"],"line":["No, I'm *working on my turns*.","不，今天专门练转身。"],"word":"working"}
    ]},
    {"id":"work/shift","title":"值班与加班","note":["Work nights describes a regular shift. Work late may refer to just one evening.","work nights 常指上夜班，复数表示习惯。work late 是工作到很晚，不一定是夜班。"],"examples":[
      {"scene":"hospital","meaning":["be on the night shift","上夜班"],"lead":["Why do you sleep all morning?","你怎么一上午都在睡觉？"],"line":["I *work nights* at the hospital.","我在医院上夜班。"],"word":"work"},
      {"scene":"office","meaning":["stay late at a job","工作到很晚"],"lead":["Will you be home for dinner?","你回家吃晚饭吗？"],"line":["Not tonight. I'm *working late*.","今晚不了，我得加班到很晚。"],"word":"working"}
    ]},
    {"id":"work/controls","title":"操作与练到","note":["When work has a direct object, it can mean operate a device or exercise a muscle.","work 直接接机器是操作。接肌肉部位，表示这个动作练到哪里。注意谁是动作的主语。"],"examples":[
      {"scene":"laundromat","meaning":["operate a machine","操作设备"],"lead":["First time here?","第一次来？"],"line":["Yeah. How do I *work this dryer*?","对，这台烘干机怎么用？"],"word":"work"},
      {"scene":"gym","meaning":["exercise a muscle","锻炼肌肉"],"lead":["What does this exercise do?","这个动作练什么？"],"line":["It *works your shoulders*.","练肩膀。"],"word":"works"}
    ]},
    {"id":"work/team","title":"合作与处理材料","note":["Work with people means collaborate. Work with a material means use it in your job or craft.","work with 加人是合作，加材料则是平常使用或加工这种材料。"],"examples":[
      {"scene":"clinic","meaning":["collaborate","与人合作"],"lead":["Do you see patients alone?","你单独接诊吗？"],"line":["I *work with a nurse* most days.","多数时候我和一名护士搭班。"],"word":"work"},
      {"scene":"factory","meaning":["use a material","加工材料"],"lead":["Do you make plastic parts?","你们做塑料零件吗？"],"line":["We mostly *work with steel*.","我们主要加工钢材。"],"word":"work"}
    ]},
    {"id":"work/way","title":"穿过去与逐步完成","note":["Work your way suggests gradual progress. Through can point to a crowd or a list.","work one's way through 有一点点推进的感觉。穿人群靠挤过去，做清单则是逐项完成。"],"examples":[
      {"scene":"concert","meaning":["move with effort","挤过去"],"lead":["How did you reach the front?","你怎么到前排的？"],"line":["I *worked my way through the crowd*.","我从人群里慢慢挤了过去。"],"word":"worked"},
      {"scene":"library","meaning":["complete gradually","逐项完成"],"lead":["Finished the reading list?","书单读完了吗？"],"line":["I'm still *working my way through* it.","我还在一本本看。"],"word":"working"}
    ]},
    {"id":"work/deal","title":"商量解决与算出来","note":["Work something out can mean settle a problem or calculate an amount. Put a short pronoun between work and out.","work it out 既可以商量解决，也可以算出来。代词 it 放中间。遇到数字先想计算。"],"examples":[
      {"scene":"community","meaning":["reach an agreement","协调解决"],"lead":["Both groups booked the same room.","两个组订了同一间房。"],"line":["Let's sit down and *work it out*.","咱们坐下来商量解决吧。"],"word":"work"},
      {"scene":"dininghall","meaning":["calculate","算出"],"lead":["How much does each person owe?","每个人该付多少？"],"line":["I *worked it out*. It's eight each.","我算过了，每人八美元。"],"word":"worked"}
    ]},
    {"id":"work/hours","title":"靠劳动换取与努力实现","note":["Work your way through school can mean earn money for tuition. Work toward a goal describes effort over time.","work one's way through college 指靠打工负担学费和生活费。work toward 则是朝目标努力。"],"examples":[
      {"scene":"farm","meaning":["pay for school by working","打工供自己读书"],"lead":["Why spend summers picking berries?","怎么暑假都来摘浆果？"],"line":["I'm *working my way through college*.","我在打工供自己上大学。"],"word":"working"},
      {"scene":"rehab","meaning":["make progress toward","朝目标努力"],"lead":["What's your next goal?","你下一个目标是什么？"],"line":["I'm *working toward* walking a mile.","我正努力争取走完一英里。"],"word":"working"}
    ]},
  ]},
  {"id":"go","ipa":["ɡoʊ","ɡəʊ"],"forms":["went","gone","goes","going"],"contrast":{"other":"come","first":["I'm going to the café.","我要去咖啡馆。"],"second":["I'm coming to the café.","我这就来咖啡馆找你。"],"note":["Coming often puts the listener at the destination. Going simply reports the trip.","如果对方就在咖啡馆等你，coming 更能体现朝对方移动。going 只说明去向。"]},"pairs":[
    {"id":"go/destination","title":"去某处与回家","note":["Use go to for most named destinations. Home works on its own when it tells you where you're headed.","去具体地点一般加 to。回家直接说 go home。go to my house 里的 house 是名词，所以有 to。"],"examples":[
      {"scene":"market","meaning":["travel to a place","去某地"],"lead":["Do we need milk?","家里要买牛奶吗？"],"line":["Yeah, I'll *go to the store* after work.","要，我下班后去趟商店。"],"word":"go"},
      {"scene":"beach","meaning":["head home","回家"],"lead":["Another swim?","再游一次？"],"line":["I'm tired. Let's *go home*.","我累了，咱们回家吧。"],"word":"go"}
    ]},
    {"id":"go/progress","title":"进展如何与怎么进行","note":["How did it go asks about the outcome. How does it go asks about the usual steps or wording.","How did it go? 问结果怎么样。How does it go? 可以问流程或具体怎么说。注意 did 和 does。"],"examples":[
      {"scene":"interview","meaning":["turn out","进展得如何"],"lead":["Did you get to meet the director?","见到主管了吗？"],"line":["Yes, and the interview *went well*.","见到了，面试也很顺利。"],"word":"went"},
      {"scene":"community","meaning":["follow a sequence","按某种顺序进行"],"lead":["Have you played this game before?","以前玩过这个游戏吗？"],"line":["Not in years. How does it *go* again?","好多年没玩了，规则是怎样来着？"],"word":"go"}
    ]},
    {"id":"go/fit","title":"相配与放在哪儿","note":["Go with suggests a match. Go in or on can identify the usual place for something.","go with 是搭配得上。收拾房间时问 Where does this go? 是在问它平常放哪儿。"],"examples":[
      {"scene":"clothing","meaning":["match","相配"],"lead":["Is this tie too bright?","这条领带太亮了吗？"],"line":["No, it *goes with your shirt*.","不会，跟你衬衫很搭。"],"word":"goes"},
      {"scene":"kitchen","meaning":["belong somewhere","应该放在"],"lead":["Where do these lids go?","这些盖子放哪儿？"],"line":["They *go in the bottom drawer*.","放最下面的抽屉。"],"word":"go"}
    ]},
    {"id":"go/change","title":"变质与变色","note":["Go plus an adjective can describe a change. Food goes bad. A face can go red.","go 后接形容词可以表示状态改变。食物变质说 go bad，脸红可以说 go red 或 turn red。"],"examples":[
      {"scene":"kitchen","meaning":["spoil","变质"],"lead":["What smells so sour?","什么东西这么酸？"],"line":["I think the milk *went bad*.","我觉得牛奶坏了。"],"word":"went"},
      {"scene":"classroom","meaning":["turn a color","变红"],"lead":["Did the teacher read your poem?","老师念了你的诗吗？"],"line":["Yes, and my face *went red*.","对，我脸一下就红了。"],"word":"went"}
    ]},
    {"id":"go/choice","title":"选择与支持","note":["Go with a product means choose it. Go along with a proposal means accept it, sometimes reluctantly.","点单时 I'll go with 是我选这个。go along with a plan 是同意安排，有时带点让步。"],"examples":[
      {"scene":"fastfood","meaning":["choose","选择"],"lead":["Soup or salad?","汤还是沙拉？"],"line":["I'll *go with the soup*.","我要汤吧。"],"word":"go"},
      {"scene":"meeting","meaning":["agree to","同意方案"],"lead":["What about a shorter trial?","试用期短一点呢？"],"line":["I could *go along with that*.","这个我能接受。"],"word":"go"}
    ]},
    {"id":"go/turn","title":"轮到与离开","note":["Go first is about order. I've gotta go or I have to go often ends a conversation.","go first 是先来。聊天快结束时 I've got to go 是得走了，口语里常听到 gotta go。"],"examples":[
      {"scene":"park","meaning":["take a turn","先来"],"lead":["Who's up in this round?","这轮谁先来？"],"line":["You *go first*. I'll keep score.","你先来，我记分。"],"word":"go"},
      {"scene":"pub","meaning":["leave","告辞离开"],"lead":["One more round?","再来一轮？"],"line":["Thanks, but I've got to *go*.","谢谢，不过我得走了。"],"word":"go"}
    ]},
    {"id":"go/use","title":"用完与用于","note":["All gone means nothing remains. Money goes toward an expense when it helps pay for it.","all gone 表示都没了。钱 goes toward 某项开支，是拿来支付其中一部分。"],"examples":[
      {"scene":"bakery","meaning":["be used up","卖完了"],"lead":["Any bagels left?","还有贝果吗？"],"line":["Sorry, they're all *gone*.","不好意思，卖光了。"],"word":"gone"},
      {"scene":"bank","meaning":["be spent on","花在某处"],"lead":["Where does most of your paycheck go?","你的工资大头花在哪儿？"],"line":["Half of it *goes toward rent*.","一半拿来付房租。"],"word":"goes"}
    ]},
    {"id":"go/say","title":"模仿说话与发出声响","note":["In casual stories, go can introduce a quote or imitate a sound. Said is safer in formal reports.","口头讲故事用 he goes 可以引出原话，也能用 go 模仿声音。正式转述用 said 更稳妥。"],"examples":[
      {"scene":"dorm","meaning":["say in a story","讲故事时引出原话"],"lead":["What did your roommate say?","你室友怎么说的？"],"line":["She *goes*, “You ate the whole thing?”","她就说：“你全吃了？”"],"word":"goes"},
      {"scene":"garage","meaning":["make a sound","发出声响"],"lead":["What happens when you turn the key?","你拧钥匙会怎样？"],"line":["It just *goes click*.","就咔哒响一下。"],"word":"goes"}
    ]},
    {"id":"go/price","title":"卖价与鼓励尝试","note":["Go for a price describes a sale. Go for it encourages someone to try.","go for 后面是金额，常说卖了多少钱。Go for it! 是鼓励对方大胆试试。"],"examples":[
      {"scene":"homes","meaning":["sell for","卖到某个价格"],"lead":["Did that house finally sell?","那套房终于卖了？"],"line":["It *went for* less than they asked.","成交价比开价低。"],"word":"went"},
      {"scene":"campus","meaning":["give it a try","鼓励尝试"],"lead":["Should I apply for that scholarship?","我要不要申请那份奖学金？"],"line":["*Go for it*! You have a shot.","试试吧！你有机会。"],"word":"Go"}
    ]},
    {"id":"go/travel","title":"去做活动与打包带走","note":["Go followed by an -ing activity names an outing. To go after food means to take away.","go 加活动的 -ing 形式，例如 go skiing。点餐时放在食物后面的 to go 表示打包。"],"examples":[
      {"scene":"ski","meaning":["do an activity","去滑雪"],"lead":["Any plans for Saturday?","周六有什么安排？"],"line":["We're *going skiing* with friends.","我们和朋友去滑雪。"],"word":"going"},
      {"scene":"cafe","meaning":["take away","打包带走"],"lead":["Will you be staying?","在这儿喝吗？"],"line":["No, two lattes *to go*, please.","不，两杯拿铁打包，谢谢。"],"word":"go"}
    ]},
  ]},
  {"id":"give","ipa":["ɡɪv","ɡɪv"],"forms":["gave","given","gives","giving"],"contrast":{"other":"get","first":["Can you give me a ride?","你能捎我一程吗？"],"second":["Can I get a ride with you?","我能搭你的车吗？"],"note":["Same request, different subjects. The driver gives the ride. The passenger gets it.","同一个请求，主语换了。司机提供搭车机会用 give，乘客想搭车用 get。"]},"pairs":[
    {"id":"give/call","title":"打电话与捎一程","note":["Give someone a call means phone them. Give someone a ride means drive them somewhere. The person comes before the noun.","give 加人再接 a call 是给人打电话，接 a ride 是开车捎人一程。说自己想搭车可以用 get a ride。"],"examples":[
      {"scene":"clinic","meaning":["phone someone","打电话"],"lead":["When will the office know?","诊所什么时候能知道？"],"line":["We'll *give you a call* tomorrow.","我们明天给你打电话。"],"word":"give"},
      {"scene":"street","meaning":["drive someone","捎人一程"],"lead":["Is the station far?","车站远吗？"],"line":["I can *give you a ride* if you like.","你愿意的话我可以捎你过去。"],"word":"give"}
    ]},
    {"id":"give/chance","title":"试试看与给机会","note":["Give it a shot means try it yourself. Give someone a chance asks for room for that person to try.","give it a shot 是自己试试。give someone a chance 是给某人一个机会，后面可接 to do。"],"examples":[
      {"scene":"gym","meaning":["try","尝试一下"],"lead":["Ever used a rowing machine?","用过划船机吗？"],"line":["No, but I'll *give it a shot*.","没有，但我试试。"],"word":"give"},
      {"scene":"classroom","meaning":["allow an opportunity","给机会"],"lead":["Should I tell her the answer?","要告诉她答案吗？"],"line":["Let's *give her a chance* to think.","先让她自己想一想吧。"],"word":"give"}
    ]},
    {"id":"give/notify","title":"事先提醒与通知离职","note":["A heads-up is informal advance notice. Give notice at work can refer specifically to announcing a resignation.","give someone a heads-up 是提前打招呼。职场上 give notice 常指正式通知离职。具体时间看上下文。"],"examples":[
      {"scene":"homes","meaning":["warn in advance","事先提醒"],"lead":["The street's closed tomorrow.","明天这条街封路。"],"line":["Thanks for *giving me a heads-up*.","谢谢你提前告诉我。"],"word":"giving"},
      {"scene":"office","meaning":["announce a resignation","通知辞职"],"lead":["Does your manager know you're leaving?","经理知道你要走吗？"],"line":["Yes, I *gave notice* on Monday.","知道，我周一就提了离职。"],"word":"gave"}
    ]},
    {"id":"give/cause","title":"引起与带来感受","note":["Give someone a headache can be literal or figurative. Give someone a hard time usually describes how you treat them.","give me a headache 可以是真头疼，也可以是让我头大。give someone a hard time 是为难或逗弄对方。"],"examples":[
      {"scene":"study","meaning":["cause discomfort","让人头疼"],"lead":["Want to finish that spreadsheet?","要把表格做完吗？"],"line":["These numbers are *giving me a headache*.","这些数字看得我头大。"],"word":"giving"},
      {"scene":"dorm","meaning":["tease or hassle","拿人开玩笑"],"lead":["Are you mad about the dishes?","你为碗没洗生气了？"],"line":["No, I'm just *giving you a hard time*.","没，我就逗你一下。"],"word":"giving"}
    ]},
    {"id":"give/space","title":"留时间与留距离","note":["Give me a minute requests a little time. Give me some space can ask for physical distance or time alone.","give me a minute 是稍等。give someone space 可以是往后退一点，也可以是让对方独处。"],"examples":[
      {"scene":"rental","meaning":["allow time","给点时间"],"lead":["Is the car ready?","车准备好了吗？"],"line":["*Give me a minute* to grab the keys.","稍等一下，我去拿钥匙。"],"word":"Give"},
      {"scene":"moving","meaning":["leave room","让出空间"],"lead":["Can you turn the couch here?","沙发能在这儿转弯吗？"],"line":["Only if you *give me some space*.","你得先给我让点地方。"],"word":"give"}
    ]},
  ]},
  {"id":"keep","ipa":["kiːp","kiːp"],"forms":["kept","kept","keeps","keeping"],"contrast":{"other":"leave","first":["Keep the door closed.","请让门一直关着。"],"second":["Leave the door closed.","门就关着吧。"],"note":["Keep emphasizes maintaining the state. Leave suggests not changing it now.","keep 强调持续维持，leave 强调让现状保持不变。两句有时都能用。"]},"pairs":[
    {"id":"keep/retain","title":"留着与不用找零","note":["Keep it lets someone retain an object. Keep the change lets someone keep the difference after a cash payment.","keep it 是留着。现金结账时说 keep the change 是余钱不用找了。需要找零就别这样说。"],"examples":[
      {"scene":"bookstore","meaning":["retain something","自己留着"],"lead":["When should I return the book?","书什么时候还你？"],"line":["You can *keep it*. I have two.","你留着吧，我有两本。"],"word":"keep"},
      {"scene":"diner","meaning":["let someone keep extra money","不用找零"],"lead":["I'll be right back with your change.","我马上把零钱拿来。"],"line":["Thanks. *Keep the change*.","谢谢，不用找了。"],"word":"Keep"}
    ]},
    {"id":"keep/state","title":"维持与反复","note":["Keep plus an adjective maintains a state. Keep plus -ing describes repeated or continuing action.","keep 加形容词表示保持一种状态。keep doing 指动作持续或反复发生，有时带点抱怨。"],"examples":[
      {"scene":"library","meaning":["maintain a state","保持安静"],"lead":["Can we study together here?","能在这儿一起学习吗？"],"line":["Sure, just *keep your voices low*.","可以，小声点就行。"],"word":"keep"},
      {"scene":"electronics","meaning":["happen repeatedly","反复发生"],"lead":["What's wrong with the screen?","屏幕怎么了？"],"line":["It *keeps freezing* during calls.","每次通话时都老卡住。"],"word":"keeps"}
    ]},
    {"id":"keep/promise","title":"遵守与保密","note":["Keep a promise means do what you said. Keep a secret means avoid sharing what you know.","keep a promise 是履行承诺，keep a secret 是保密。说到具体内容可以用 keep it to yourself。"],"examples":[
      {"scene":"familymeal","meaning":["honor a commitment","遵守承诺"],"lead":["You actually made the pie!","你真的做了派！"],"line":["Of course. I *keep my promises*.","当然，我说到做到。"],"word":"keep"},
      {"scene":"campus","meaning":["not tell others","保守秘密"],"lead":["I'm planning a surprise for Mia.","我想给米娅一个惊喜。"],"line":["Don't worry, I can *keep a secret*.","放心，我能保密。"],"word":"keep"}
    ]},
    {"id":"keep/prevent","title":"阻止与耽误","note":["Keep someone from doing something prevents an action. Am I keeping you asks if you're delaying the other person.","keep 加人加 from doing 表示妨碍。Am I keeping you? 是问有没有耽误你，常用于结束谈话。"],"examples":[
      {"scene":"bedroom","meaning":["prevent","妨碍"],"lead":["Did the music bother you?","音乐吵到你了吗？"],"line":["It *kept me from sleeping*.","吵得我睡不着。"],"word":"kept"},
      {"scene":"reception","meaning":["delay someone","耽搁"],"lead":["I have a train to catch.","我得赶火车。"],"line":["Sorry, I won't *keep you* any longer.","抱歉，不耽误你了。"],"word":"keep"}
    ]},
    {"id":"keep/watch","title":"照看与掌握动态","note":["Keep an eye on asks someone to watch. Keep track of means follow changes so you don't lose count or forget.","keep an eye on 是帮忙留意。keep track of 强调持续记录或掌握变化，例如费用、订单。"],"examples":[
      {"scene":"beach","meaning":["watch briefly","照看一下"],"lead":["I'm heading into the water.","我准备下水了。"],"line":["Okay, I'll *keep an eye on* your bag.","好，我帮你看着包。"],"word":"keep"},
      {"scene":"warehouse","meaning":["monitor over time","持续追踪"],"lead":["How do you know what went out?","怎么知道发走了什么？"],"line":["We *keep track of* every shipment.","每一批货都有记录。"],"word":"keep"}
    ]},
  ]},
  {"id":"come","ipa":["kʌm","kʌm"],"forms":["came","come","comes","coming"],"contrast":{"other":"get","first":["When are you coming here?","你什么时候过来？"],"second":["When will you get here?","你什么时候能到这儿？"],"note":["Come asks about the visit. Get asks more directly about the arrival time.","come 可以问来访计划，get 更直接地问到达时间。"]},"pairs":[
    {"id":"come/meet","title":"过来与同行","note":["Come moves toward the speaker or a shared destination. Come with us invites someone along.","说话人在目的地，可以让别人 come here。come with us 是邀请对方同行，不一定是朝你现在的位置走。"],"examples":[
      {"scene":"entryway","meaning":["move toward me","到我这里来"],"lead":["Where do you need me?","要我去哪儿？"],"line":["Can you *come here* and hold the door?","能过来帮我扶一下门吗？"],"word":"come"},
      {"scene":"park","meaning":["join a group","一起去"],"lead":["You're going for ice cream?","你们去吃冰淇淋？"],"line":["Yeah, want to *come with us*?","对，想跟我们一起吗？"],"word":"come"}
    ]},
    {"id":"come/product","title":"随附与有货","note":["Come with lists what's included. Come in plus a size or color describes the available options.","come with 是随附什么，come in 加颜色、尺码说有哪些规格。问黑色款就用 in black。"],"examples":[
      {"scene":"electronics","meaning":["include","随附配件"],"lead":["Do I need a separate charger?","得另买充电器吗？"],"line":["No, it *comes with a charger*.","不用，里面带充电器。"],"word":"comes"},
      {"scene":"shoes","meaning":["be available in","有某种款式"],"lead":["Do you like the white ones?","你喜欢白色那双吗？"],"line":["Do these *come in black*?","这款有黑色吗？"],"word":"come"}
    ]},
    {"id":"come/result","title":"总计与名次","note":["Come to before a price gives the total. Come first or second gives a finishing position.","come to 加钱数是总计。赛跑说 came second 是得了第二，不加 the。"],"examples":[
      {"scene":"market","meaning":["total","合计"],"lead":["How much for all three?","三件一共多少钱？"],"line":["That *comes to twelve dollars*.","一共十二美元。"],"word":"comes"},
      {"scene":"stadium","meaning":["finish in a position","获得名次"],"lead":["Did your sister win?","你妹妹赢了吗？"],"line":["She *came second* by a fraction of a second.","她拿了第二，只差零点几秒。"],"word":"came"}
    ]},
    {"id":"come/mind","title":"想到与派上用场","note":["Come to mind describes an idea appearing. Come in handy describes something proving useful.","想到的是主语，名字到嘴边可以说 a name comes to mind。come in handy 是在某个时刻派上用场。"],"examples":[
      {"scene":"office","meaning":["occur to someone","浮现在脑海"],"lead":["Know anyone who can design a logo?","认识会设计标志的人吗？"],"line":["One person *comes to mind*.","我倒想到了一个人。"],"word":"comes"},
      {"scene":"camping","meaning":["prove useful","派上用场"],"lead":["Why pack extra rope?","为什么多带绳子？"],"line":["It might *come in handy* later.","没准儿一会儿用得上。"],"word":"come"}
    ]},
    {"id":"come/event","title":"发生与即将到来","note":["How come asks why and keeps statement word order. Coming up describes an approaching event.","How come 后面用陈述语序，例如 How come you're here? 不倒装。coming up 是某件事快到了。"],"examples":[
      {"scene":"dininghall","meaning":["ask why","询问原因"],"lead":["I'm skipping dessert today.","我今天不吃甜点了。"],"line":["*How come* you're skipping it?","怎么今天不吃了？"],"word":"come"},
      {"scene":"conference","meaning":["be approaching","即将到来"],"lead":["Why are you rehearsing already?","怎么已经开始彩排了？"],"line":["My talk is *coming up* next week.","下周就轮到我报告了。"],"word":"coming"}
    ]},
  ]},
  {"id":"leave","ipa":["liːv","liːv"],"forms":["left","left","leaves","leaving"],"contrast":{"other":"take","first":["I'll leave the bag here.","包我就放这儿了。"],"second":["I'll take the bag with me.","包我随身带走。"],"note":["Leave separates the bag from you. Take keeps it with you as you go.","说 leave 时人走包留下。take 加 with me 表示走时把包带上。"]},"pairs":[
    {"id":"leave/place","title":"离开与遗落","note":["Leave a place means depart. Leave an object at a place says where it stayed, on purpose or by mistake.","leave 加地点表示离开。leave 加东西再说地点，可能是落下了。离开去某地则说 leave for。"],"examples":[
      {"scene":"airport","meaning":["depart","离开"],"lead":["Where's your flight now?","你的航班现在到哪儿了？"],"line":["We *left Chicago* an hour ago.","我们一小时前离开了芝加哥。"],"word":"left"},
      {"scene":"hotel","meaning":["forget something somewhere","遗落"],"lead":["Where's your charger?","充电器呢？"],"line":["I *left it in the room*.","落在房间里了。"],"word":"left"}
    ]},
    {"id":"leave/condition","title":"让它保持与别碰","note":["Leave something open keeps its state unchanged. Leave it alone asks someone not to touch or bother it.","leave 加物加形容词是让某物保持原样。leave it alone 是别碰它、别管它。"],"examples":[
      {"scene":"bathroom","meaning":["keep in a state","保持某种状态"],"lead":["Should I close the window?","窗户关上吗？"],"line":["Please *leave it open* for a bit.","请先开着一会儿。"],"word":"leave"},
      {"scene":"garage","meaning":["not interfere","别碰它"],"lead":["Should I adjust that dial?","要调一下那个旋钮吗？"],"line":["No, *leave it alone* for now.","不用，先别动。"],"word":"leave"}
    ]},
    {"id":"leave/remain","title":"还剩与预留","note":["Time left describes what remains. Leave time asks you to reserve some before making plans.","time left 说剩余时间。leave time for 是提前留出时间，一个看现状，一个做安排。"],"examples":[
      {"scene":"defense","meaning":["remain","还剩"],"lead":["Can I show one last slide?","还能放最后一页吗？"],"line":["Yes, there's a minute *left*.","可以，还剩一分钟。"],"word":"left"},
      {"scene":"station","meaning":["allow time","留出时间"],"lead":["Is a five-minute connection enough?","五分钟换乘够吗？"],"line":["I'd *leave more time* between trains.","我会多预留点换乘时间。"],"word":"leave"}
    ]},
    {"id":"leave/message","title":"留言与留小费","note":["Leave a message is for someone who isn't available. Leave a tip means give extra money for service.","leave a message 是给不在的人留言。leave a tip 是留小费，tip 在这里指钱。"],"examples":[
      {"scene":"clinic","meaning":["record a message","留言"],"lead":["The office is closed.","诊所下班了。"],"line":["I'll *leave a message* for the nurse.","我给护士留个言。"],"word":"leave"},
      {"scene":"bistro","meaning":["give a gratuity","留小费"],"lead":["Did you tip on the card?","你刷卡给小费了吗？"],"line":["No, I *left a tip* in cash.","没有，我留的是现金小费。"],"word":"left"}
    ]},
    {"id":"leave/responsibility","title":"交给我与由你定","note":["Leave it to me offers to handle a task. Leave it up to you gives someone else the choice.","Leave it to me 是我来搞定。I'll leave it up to you 则是交给你决定。听清 me 和 you。"],"examples":[
      {"scene":"moving","meaning":["take responsibility","主动揽下"],"lead":["Who can return the truck?","谁能去还货车？"],"line":["*Leave it to me*.","交给我吧。"],"word":"Leave"},
      {"scene":"pizza","meaning":["let someone decide","让对方决定"],"lead":["Thin crust or deep dish?","薄底还是深盘？"],"line":["I'll *leave it up to you*.","你决定吧。"],"word":"leave"}
    ]},
  ]},
];
