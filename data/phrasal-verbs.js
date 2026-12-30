// English first, then Simplified Chinese. Asterisks mark the target words, including split forms.
const phrasalVerbs = [
  {"term":"pick up","ipa":["pɪk ˈʌp"],"rule":["Put a pronoun in the middle. Say “pick me up” or “pick it up.”","代词放中间，接我说 pick me up，捡起来说 pick it up。"],
    "uses": [
      {"scene":"airport","setting":["Airport pickup","机场接机"],"meaning":["give someone a ride","开车接人"],"lines":[["Can you *pick* me *up* at arrivals?","能到到达层接我吗？"],["Sure. Text me your door number.","行，发我几号门。"]]},
      {"scene":"market","meaning":["buy on the way","顺路买"],"lines":[["We're out of milk.","没牛奶了。"],["I'll *pick* some *up* on my way home.","我回家路上顺便买点。"]]},
      {"scene":"reception","meaning":["answer a call","接电话"],"lines":[["I called the front desk twice.","我给前台打了两次电话。"],["Did anyone *pick up*?","有人接吗？"]]},
      {"scene":"campus","meaning":["learn informally","耳濡目染学会"],"lines":[["Where'd you learn Spanish?","你在哪儿学的西语？"],["I *picked* it *up* from my roommates.","跟室友一起住，慢慢就学会了。"]]},
      {"scene":"cafe","meaning":["get busier","生意开始忙起来"],"lines":[["Is it always this quiet?","这儿一直这么清静吗？"],["Business *picks up* around noon.","快到中午生意就忙起来了。"]]},
      {"scene":"entryway","meaning":["lift from the floor","捡起来"],"lines":[["You dropped your keys.","你钥匙掉了。"],["Could you *pick* them *up* for me?","能帮我捡一下吗？"]]},
      {"scene":"studio","meaning":["capture sound","收录声音"],"lines":[["Can you hear that fan?","听见风扇声了吗？"],["Yeah, the mic's *picking* it *up*.","嗯，麦克风把它录进去了。"]]},
      {"scene":"parcels","meaning":["collect an order","取件"],"lines":[["I'm here to *pick up* a package.","我来取个包裹。"],["Can I see the pickup code?","能给我看一下取件码吗？"]]}
    ]},
  {"term":"take off","ipa":["teɪk ˈɔːf","teɪk ˈɒf"],"rule":["A plane takes off by itself. With clothing, you can say “take it off.”","飞机起飞时后面不用宾语，脱下衣服可以说 take it off。"],
    "uses": [
      {"scene":"airport","meaning":["leave the ground","飞机起飞"],"lines":[["Have we got time for coffee?","来得及喝咖啡吗？"],["No, our flight *takes off* in thirty minutes.","来不及了，还有半小时就起飞。"]]},
      {"scene":"entryway","meaning":["remove clothing","脱掉衣物"],"lines":[["Should I *take off* my shoes?","我要脱鞋吗？"],["Yes, just leave them by the door.","对，放门口就好。"]]},
      {"scene":"pub","meaning":["leave casually","先走一步"],"lines":[["Another round?","再来一轮？"],["I'd better *take off*. Early start tomorrow.","我得先走了，明早要早起。"]]},
      {"scene":"bakery","meaning":["become popular","迅速走红"],"lines":[["Why's there a line outside?","外面怎么排队了？"],["Our cookie videos really *took off*.","我们拍的饼干视频火了。"]]},
      {"scene":"office","meaning":["take time away from work","请假休息"],"lines":[["Are you working Friday?","你周五上班吗？"],["I'm *taking* Friday *off* for the move.","周五请假搬家。"]]},
      {"scene":"clothing","meaning":["deduct from the price","减去价款"],"lines":[["Does the discount apply here?","这件有优惠吗？"],["We can *take* ten dollars *off* the price.","这件能减十美元。"]]}
    ]},
  {"term":"drop off","ipa":["drɑːp ˈɔːf","drɒp ˈɒf"],"rule":["You can drop someone or something off. With no object, check whether the subject is sleepy or a number is falling.","看宾语和主语。送人、送东西时可以拆开，表示睡着或数量下降时通常不带宾语。"],
    "uses": [
      {"scene":"street","meaning":["let a passenger out","送到某地下车"],"lines":[["Where should I *drop* you *off*?","你在哪儿下？"],["Right here by the light is perfect.","红绿灯这儿就行。"]]},
      {"scene":"post","meaning":["deliver an item","送交物品"],"lines":[["Can you *drop off* this return for me?","能替我把这个退货包裹送去吗？"],["Sure, I've got the label.","可以，我拿着面单了。"]]},
      {"scene":"bedroom","meaning":["fall asleep","迷迷糊糊睡着"],"lines":[["Did you hear the storm?","听见暴风雨了吗？"],["No, I *dropped off* right after dinner.","没，晚饭后我就睡着了。"]]},
      {"scene":"meeting","meaning":["decline in number","数量减少"],"lines":[["How were sales in March?","三月销量怎么样？"],["They *dropped off* after spring break.","春假之后下降了。"]]}
    ]},
  {"term":"get off","ipa":["ɡet ˈɔːf","ɡet ˈɒf"],"rule":["Use “get off” for a train or bus, and “get out of” for a car.","从公交车、火车下来用 get off，离开小汽车通常用 get out of。"],
    "uses": [
      {"scene":"subway","meaning":["leave transit","下车"],"lines":[["Where do we *get off*?","咱们在哪站下？"],["Two more stops.","再坐两站。"]]},
      {"scene":"factory","meaning":["finish a shift","下班"],"lines":[["What time do you *get off* tonight?","你今晚几点下班？"],["Around eight if we're lucky.","顺利的话八点左右。"]]},
      {"scene":"living","meaning":["stop using something","结束使用"],"lines":[["Can you *get off* the phone for a minute?","你能先把电话挂了吗？"],["Sure, I'm wrapping up.","好，我快说完了。"]]},
      {"scene":"police","meaning":["escape serious punishment","免受重罚"],"pattern":"get off with a warning","lines":[["Did you get a ticket?","你吃罚单了？"],["No, I *got off* with a warning.","没，就被警告了一下。"]]}
    ]},
  {"term":"get on","ipa":["ɡet ˈɑːn","ɡet ˈɒn"],"rule":["Listen for the next noun. A bus, a task and someone's nerves point to different meanings.","留意后面的名词，车、任务和 nerves 会提示不同意思。"],
    "uses": [
      {"scene":"station","meaning":["board a vehicle","上车"],"lines":[["Can we *get on* yet?","我们现在能上车了吗？"],["They're still cleaning the train.","他们还在清扫车厢。"]]},
      {"scene":"office","meaning":["start dealing with a task","着手处理"],"lines":[["Can you fix the broken link?","能修一下失效的链接吗？"],["I'll *get on* it right now.","我马上处理。"]]},
      {"scene":"dorm","meaning":["annoy someone","惹人烦"],"pattern":"get on someone’s nerves","lines":[["Is the clicking bothering you?","咔嗒声打扰你了吗？"],["Yeah, it's *getting on* my nerves.","嗯，听得我心烦。"]]},
      {"scene":"park","meaning":["mount a bicycle","骑上车"],"lines":[["Ready to *get on* your bike?","准备骑上车了吗？"],["Let me put my helmet on first.","我先戴上头盔。"]]}
    ]},
  {"term":"take out","ipa":["teɪk ˈaʊt"],"rule":["With people, “take someone out” often means treating them to an outing. With things, name what you remove.","接人时可能是请对方出去玩或吃饭，接物时常指拿出去。"],
    "uses": [
      {"scene":"kitchen","meaning":["remove household waste","把垃圾拿出去"],"lines":[["Did you *take out* the trash?","你把垃圾拿出去了吗？"],["I'll do it after the dishes.","洗完碗我就去。"]]},
      {"scene":"bistro","meaning":["treat someone to a meal","请人出去吃饭"],"lines":[["Let me *take* you *out* for dinner.","我请你出去吃晚饭吧。"],["What's the occasion?","今天有什么喜事？"]]},
      {"scene":"bank","meaning":["obtain a loan","申请并获得贷款"],"lines":[["How'd you pay for the car?","你怎么买的车？"],["I *took out* a small loan.","我贷了一小笔钱。"]]},
      {"scene":"library","meaning":["borrow from a library","借出图书"],"lines":[["How many books can I *take out*?","我能借几本书？"],["Let me check your account.","我帮你查一下账户。"]]},
      {"scene":"garage","meaning":["remove a part","拆下零件"],"lines":[["Did you *take* the battery *out*?","电池拆下来了吗？"],["It's on the bench.","在工作台上。"]]}
    ]},
  {"term":"check out","ipa":["tʃek ˈaʊt"],"rule":["At a hotel, check out of a room. To draw attention to an object, say “check it out.”","酒店退房可说 check out of，想让人看看某样东西就说 check it out。"],
    "uses": [
      {"scene":"hotel","meaning":["leave a hotel","办理退房"],"lines":[["When do we need to *check out*?","咱们几点前要退房？"],["By eleven.","十一点前。"]]},
      {"scene":"market","meaning":["pay for purchases","结账"],"lines":[["Where can I *check out*?","在哪儿结账？"],["Register three is open.","三号收银台开着。"]]},
      {"scene":"publiclibrary","meaning":["borrow an item","办理外借"],"lines":[["Can I *check* this *out* with my phone?","能用手机借这本吗？"],["Yes, just scan the barcode.","可以，扫条码就行。"]]},
      {"scene":"fair","meaning":["go take a look","过去瞧瞧"],"lines":[["Have you seen the new ride?","看到新项目了吗？"],["Let's *check* it *out*!","咱们去看看吧！"]]},
      {"scene":"lab","meaning":["prove to be correct","核对无误"],"lines":[["Any issues with the numbers?","数据有问题吗？"],["No, everything *checks out*.","没有，核对过都没问题。"]]}
    ]},
  {"term":"work out","ipa":["wɝːk ˈaʊt","wɜːk ˈaʊt"],"rule":["“Work it out” takes an object. “It worked out” describes how things ended.","有宾语时常表示解决问题，it worked out 则是在说事情的结果。"],
    "uses": [
      {"scene":"gym","meaning":["exercise","锻炼"],"lines":[["How often do you *work out*?","你多久健身一次？"],["Three mornings a week.","一周三个早上。"]]},
      {"scene":"dorm","meaning":["resolve a disagreement","解决分歧"],"lines":[["Still fighting over chores?","还在为家务吵吗？"],["No, we *worked* it *out*.","没了，我们谈妥了。"]]},
      {"scene":"diner","meaning":["calculate","计算"],"lines":[["How much do we each owe?","咱们每人该付多少？"],["Let me *work* it *out*.","我算一下。"]]},
      {"scene":"interview","meaning":["end successfully","最终顺利"],"lines":[["Did the job thing *work out*?","工作那事成了吗？"],["Yeah, I start Monday!","成了，周一就上班！"]]},
      {"scene":"meeting","meaning":["agree on details","商定细节"],"lines":[["Have we *worked out* a schedule?","日程定好了吗？"],["Almost. We still need a start time.","快了，还差开始时间。"]]}
    ]},
  {"term":"figure out","ipa":["fɪɡjɚ ˈaʊt","fɪɡər ˈaʊt"],"rule":["Say “figure it out” with a pronoun. A question word can follow the whole phrase.","代词放中间。后面也可以直接跟 how、why 或 what 引导的内容。"],
    "uses": [
      {"scene":"electronics","meaning":["learn how to use something","弄懂怎么操作"],"lines":[["Did you *figure out* how to pair them?","耳机弄明白怎么配对了吗？"],["Yeah, I held down this button.","嗯，长按这个键就行。"]]},
      {"scene":"mechanic","meaning":["identify the cause","查明原因"],"lines":[["Have you *figured out* why it rattles?","查清楚为什么有异响了吗？"],["One of the bolts was loose.","有一颗螺栓松了。"]]},
      {"scene":"parking","meaning":["decide on a plan","想出安排"],"lines":[["Where are we going to park?","咱们停哪儿？"],["We'll *figure* something *out* when we get there.","到了再想办法。"]]},
      {"scene":"familymeal","meaning":["understand a person","摸透一个人"],"lines":[["I can't *figure* your brother *out*.","我真摸不透你弟弟。"],["He's pretty hard to read.","他确实不太好懂。"]]}
    ]},
  {"term":"run into","ipa":["ˈrʌn ɪntuː"],"rule":["Keep the phrase together. The next word tells you who or what you encountered.","短语不能拆开。后面接熟人、麻烦还是实物，意思就不同。"],
    "uses": [
      {"scene":"cafe","meaning":["meet unexpectedly","偶遇熟人"],"lines":[["Guess who I *ran into* at lunch.","猜我午饭时碰见谁了。"],["Don't tell me it was your ex.","不会是你前任吧？"]]},
      {"scene":"moving","meaning":["encounter difficulty","碰到麻烦"],"lines":[["Are you all moved in?","都搬完了吗？"],["We *ran into* a problem with the elevator.","电梯出了点问题。"]]},
      {"scene":"garage","meaning":["collide with","撞上"],"lines":[["What happened to the bumper?","保险杠怎么了？"],["I *ran into* a post backing out.","倒车时撞到柱子了。"]]},
      {"scene":"construction","meaning":["reach a high amount","费用高达"],"lines":[["Is the repair expensive?","维修贵吗？"],["It could *run into* thousands of dollars.","可能得花上几千美元。"]]}
    ]},
  {"term":"put up with","ipa":["pʊt ˈʌp wɪð"],"rule":["The core idea is tolerating something unpleasant. Keep all three words together, even before “it.”","核心意思是忍受不愉快的事。三个词不能拆开，忍受它说 put up with it。"],
    "uses": [
      {"scene":"homes","meaning":["tolerate noise","忍受噪声"],"lines":[["How do you *put up with* all that noise?","那么吵你怎么受得了？"],["Honestly, I'm looking for a new place.","说实话，我在找新住处。"]]},
      {"scene":"office","meaning":["refuse to tolerate behavior","拒绝容忍某种行为"],"lines":[["He keeps interrupting me.","他老是打断我。"],["You don't have to *put up with* that.","你没必要忍着。"]]},
      {"scene":"backyard","meaning":["thank someone for their patience","感谢别人包容自己"],"lines":[["Thanks for *putting up with* us all weekend.","谢谢你整个周末都包容我们。"],["Are you kidding? We loved having you.","哪儿的话，你们来我们可开心了。"]]}
    ]},
  {"term":"get away with","ipa":["ɡet əˈweɪ wɪð"],"rule":["Follow “with” with a noun or an -ing form. Context distinguishes avoiding consequences from making do.","后面接名词或动名词。看语境是在说逃过追究，还是条件勉强够用。"],
    "uses": [
      {"scene":"classroom","meaning":["avoid consequences","做错事却没受罚"],"lines":[["Did he really *get away with* cheating?","他作弊真的就这么蒙混过关了？"],["The teacher never found out.","老师一直没发现。"]]},
      {"scene":"interview","meaning":["be acceptable in context","这样也能过关"],"lines":[["Can I *get away with* wearing sneakers?","穿运动鞋去能行吗？"],["I'd ask about the dress code first.","我会先问问着装要求。"]]},
      {"scene":"camping","meaning":["manage with very little","凑合着够用"],"lines":[["Do we need two tents?","我们需要两顶帐篷吗？"],["We can *get away with* one if it's big enough.","够大的话一顶也能凑合。"]]}
    ]},
  {"term":"put up","ipa":["pʊt ˈʌp"],"rule":["“Put me up” can mean give me a place to stay. Add “with” and the sense changes to tolerate.","让我借住是 put me up，忍受我则是 put up with me。"],
    "uses": [
      {"scene":"camping","meaning":["erect a structure","搭起来"],"lines":[["Can you help me *put up* the tent?","能帮我搭帐篷吗？"],["Sure, I'll grab the poles.","好，我去拿帐杆。"]]},
      {"scene":"community","meaning":["display publicly","张贴"],"lines":[["Where can I *put up* this flyer?","这张传单能贴哪儿？"],["There's a board by the door.","门边有个布告栏。"]]},
      {"scene":"living","meaning":["give lodging","留宿某人"],"lines":[["Could you *put* me *up* for a night?","能让我借住一晚吗？"],["The couch is all yours.","沙发归你。"]]},
      {"scene":"realty","meaning":["supply money","出资"],"lines":[["Who *put up* the deposit?","谁出的押金？"],["We each paid half.","我俩一人出一半。"]]}
    ]},
  {"term":"get away","ipa":["ɡet əˈweɪ"],"rule":["For a place or person you want distance from, add “from.” Use “with” when talking about escaping consequences.","想远离某人或某地接 from，逃脱某事的后果则接 with。"],
    "uses": [
      {"scene":"beach","meaning":["take a short vacation","出去度假"],"lines":[["Can we *get away* this weekend?","周末能出去度个假吗？"],["Let's book a place by the water.","咱们订个水边的住处吧。"]]},
      {"scene":"vet","meaning":["escape","跑掉"],"lines":[["How did your dog *get away*?","你家狗怎么跑掉了？"],["He slipped out of his collar.","它挣脱了项圈。"]]},
      {"scene":"meeting","meaning":["leave a commitment","抽身离开"],"lines":[["Can you *get away* for lunch?","你能抽身吃个午饭吗？"],["I'm stuck here till two.","我得在这儿待到两点。"]]}
    ]},
  {"term":"get over","ipa":["ɡet ˈoʊvɚ","ɡet ˈəʊvə"],"rule":["Keep the object after “over.” In “I can't get over it,” listen for surprise as well as distress.","宾语放在 over 后。说 I can't get over it 有时是惊讶得缓不过来。"],
    "uses": [
      {"scene":"clinic","meaning":["recover from illness","病后恢复"],"lines":[["Are you still *getting over* that cold?","你那场感冒还没好利索吗？"],["I'm almost back to normal.","我差不多恢复了。"]]},
      {"scene":"pub","meaning":["move past a breakup","走出失恋"],"lines":[["Is she over him yet?","她放下他了吗？"],["It takes time to *get over* a breakup.","走出失恋需要时间。"]]},
      {"scene":"stadium","meaning":["express amazement","感到难以置信"],"lines":[["I can't *get over* that last shot!","最后那一球真让我难以置信！"],["Right at the buzzer!","正好压哨！"]]},
      {"scene":"trail","meaning":["cross an obstacle","翻越障碍"],"lines":[["How do we *get over* that fence?","咱们怎么翻过那道围栏？"],["There's a gate farther down.","前面有扇门。"]]}
    ]},
  {"term":"get through","ipa":["ɡet ˈθruː"],"rule":["“Get through to someone” can mean reaching them by phone or getting them to understand.","有 to 时可能是电话接通，也可能是终于让对方听进去。"],
    "uses": [
      {"scene":"bank","meaning":["connect by phone","打通电话"],"pattern":"get through to","lines":[["Did you *get through* to the bank?","银行电话打通了吗？"],["No, I'm still on hold.","没，还在排队等接通。"]]},
      {"scene":"study","meaning":["finish a workload","完成一批任务"],"lines":[["Did you *get through* all that reading?","那些阅读材料都看完了吗？"],["I've got one chapter left.","还剩一章。"]]},
      {"scene":"ward","meaning":["endure a difficult time","熬过难关"],"lines":[["How did you *get through* that week?","那周你怎么熬过来的？"],["My friends took turns visiting.","朋友们轮流来看我。"]]},
      {"scene":"kids","meaning":["make someone understand","让人听进去"],"pattern":"get through to","lines":[["I can't *get through* to him.","我怎么说他都听不进去。"],["Maybe he'll listen to his sister.","也许他会听姐姐的。"]]}
    ]},
  {"term":"turn down","ipa":["tɝːn ˈdaʊn","tɜːn ˈdaʊn"],"rule":["Both a request and a volume setting can go between the two words. Say “turn it down.”","请求或音量都可以放中间，代词要放中间。"],
    "uses": [
      {"scene":"interview","meaning":["decline an offer","拒绝邀约"],"lines":[["You *turned down* the offer?","你拒了那份工作？"],["The commute was too long.","通勤太远了。"]]},
      {"scene":"living","meaning":["lower the volume","调低音量"],"lines":[["Could you *turn* it *down* a little?","能把声音调小点吗？"],["Sorry, I didn't realize it was so loud.","不好意思，没注意到这么响。"]]},
      {"scene":"bedroom","meaning":["fold back bedding","翻开被褥"],"pattern":"turn down the covers","lines":[["Why are the sheets folded back?","床单怎么掀开了？"],["I *turned down* the covers for you.","我给你把被子掀好了一角。"]]}
    ]},
  {"term":"turn up","ipa":["tɝːn ˈʌp","tɜːn ˈʌp"],"rule":["“Turn it up” means increase a setting. Without an object, someone or something may appear.","调高说 turn it up，没有宾语时常是人出现或东西找到了。"],
    "uses": [
      {"scene":"concert","meaning":["increase the volume","调高音量"],"lines":[["Can you *turn up* my mic?","能把我麦克风的音量调高吗？"],["Try it now.","现在试试。"]]},
      {"scene":"familymeal","meaning":["arrive unexpectedly","突然到场"],"lines":[["Did your cousins come?","你表亲来了吗？"],["They *turned up* just in time for pie.","他们刚好赶上吃派。"]]},
      {"scene":"laundry","meaning":["be found after going missing","失物重新出现"],"lines":[["Did my sock ever *turn up*?","我的袜子后来找到了吗？"],["It was inside a towel.","在毛巾里裹着呢。"]]},
      {"scene":"library","meaning":["uncover information","查出线索"],"lines":[["Did your search *turn up* anything?","你查到什么了吗？"],["A few old newspaper articles.","几篇旧报纸上的文章。"]]}
    ]},
  {"term":"turn out","ipa":["tɝːn ˈaʊt","tɜːn ˈaʊt"],"rule":["“It turns out” introduces a discovery. Ask “How did it turn out?” to ask about a result.","原来如此用 it turns out，想知道成果如何用 how did it turn out。"],
    "uses": [
      {"scene":"studio","meaning":["end up looking a certain way","成品效果如何"],"lines":[["How did the photos *turn out*?","照片拍出来效果怎么样？"],["A little dark, but I love them.","有点暗，不过我很喜欢。"]]},
      {"scene":"airport","meaning":["prove to be the case","结果发现"],"lines":[["Did you miss your flight?","没赶上飞机吗？"],["It *turned out* the flight was delayed.","结果发现航班晚点了。"]]},
      {"scene":"stadium","meaning":["attend an event","到场参加"],"lines":[["How many people *turned out* for the game?","多少人到场看球？"],["The stands were packed.","看台坐满了。"]]},
      {"scene":"bakery","meaning":["produce in quantity","批量做出"],"lines":[["How many loaves can you *turn out* a day?","一天能烤出多少条面包？"],["About two hundred.","大约两百条。"]]}
    ]},
  {"term":"turn in","ipa":["tɝːn ˈɪn","tɜːn ˈɪn"],"rule":["Handing something in takes an object. Going to bed doesn't.","交东西要接宾语，去睡觉时通常不接宾语。"],
    "uses": [
      {"scene":"classroom","meaning":["submit work","交作业"],"lines":[["When do we *turn in* the essay?","论文什么时候交？"],["By midnight Friday.","周五午夜前。"]]},
      {"scene":"bedroom","meaning":["go to bed","上床睡觉"],"lines":[["One more episode?","再看一集？"],["I'm beat. I'm going to *turn in*.","我累坏了，打算睡了。"]]},
      {"scene":"police","meaning":["report a person to authorities","向警方举报"],"lines":[["Who *turned* him *in*?","谁举报了他？"],["Someone recognized him on TV.","有人在电视上认出了他。"]]},
      {"scene":"rental","meaning":["return rented property","归还租用物品"],"lines":[["Where do I *turn in* the keys?","钥匙交到哪儿？"],["At the return counter.","交到还车柜台。"]]}
    ]},
  {"term":"turn on","ipa":["tɝːn ˈɑːn","tɜːn ˈɒn"],"rule":["Notice the object. “Turn it on” starts a device. “Turn me on to it” introduces me to something.","打开设备说 turn it on。给我介绍新爱好用 turn me on to 后接事物，别漏掉 to。"],
    "uses": [
      {"scene":"bathroom","meaning":["start a device","开启设备"],"lines":[["Could you *turn on* the fan?","能打开排风扇吗？"],["It's the switch on the left.","开关在左边。"]]},
      {"scene":"concert","meaning":["introduce someone to an interest","带人入坑"],"pattern":"turn someone on to something","lines":[["Who *turned* you *on* to jazz?","谁带你入坑爵士乐的？"],["My high school band teacher.","我高中乐队老师。"]]},
      {"scene":"meeting","meaning":["suddenly become hostile","突然倒戈"],"lines":[["I thought the team supported her.","我以为团队挺她。"],["They *turned on* her after the vote.","投票后他们就翻脸了。"]]}
    ]},
  {"term":"turn off","ipa":["tɝːn ˈɔːf","tɜːn ˈɒf"],"rule":["Road directions use “turn off” with a road name. In opinions it can mean losing interest.","指路时说从某条路拐出去，谈感受时可能是让人倒胃口。"],
    "uses": [
      {"scene":"kitchen","meaning":["switch off","关掉"],"lines":[["Did you *turn off* the oven?","烤箱关了吗？"],["Yep, I checked twice.","关了，确认了两遍。"]]},
      {"scene":"street","meaning":["leave a road","拐离主路"],"lines":[["Where do we *turn off* Main Street?","我们在哪儿拐出主街？"],["At the gas station.","加油站那里。"]]},
      {"scene":"mall","meaning":["discourage interest","让人失去兴趣"],"lines":[["Why didn't you buy it?","你怎么没买？"],["The pushy sales pitch *turned* me *off*.","推销得太凶，让我没了兴趣。"]]}
    ]},
  {"term":"put off","ipa":["pʊt ˈɔːf","pʊt ˈɒf"],"rule":["To delay an activity, use a noun or an -ing form. “Put me off” can describe a negative reaction.","推迟做某事常接动名词，put me off 也能表示让我反感。"],
    "uses": [
      {"scene":"dental","meaning":["postpone an activity","推迟某事"],"lines":[["I keep *putting off* making an appointment.","我一直拖着没预约。"],["Want me to remind you tomorrow?","要我明天提醒你吗？"]]},
      {"scene":"bistro","meaning":["make something unappealing","让人打退堂鼓"],"lines":[["Did you try the soup?","你尝那汤了吗？"],["The smell *put* me *off*.","那股味儿让我没了胃口。"]]},
      {"scene":"office","meaning":["keep someone waiting with excuses","找借口拖着不办"],"lines":[["Did you get a straight answer?","你得到明确答复了吗？"],["They keep *putting* me *off*.","他们一直拖着不给我答复。"]]}
    ]},
  {"term":"put on","ipa":["pʊt ˈɑːn","pʊt ˈɒn"],"rule":["“Put it on” works for clothing or music. The object helps you choose the meaning.","穿衣和播放音乐都能说 put it on，结合前文判断 it 指什么。"],
    "uses": [
      {"scene":"shoes","meaning":["dress oneself","穿上"],"lines":[["Hurry, we're late!","快点，要迟到了！"],["I'm just *putting on* my shoes.","我这就穿鞋。"]]},
      {"scene":"living","meaning":["start playing media","播放"],"lines":[["Want me to *put on* a movie?","要我放个电影吗？"],["Something funny, please.","放个搞笑的吧。"]]},
      {"scene":"community","meaning":["stage a performance","举办演出"],"lines":[["Who's *putting on* the play?","谁主办这场戏？"],["The local drama club.","本地戏剧社。"]]},
      {"scene":"pharmacy","meaning":["apply to the skin","涂抹"],"lines":[["Did you *put on* sunscreen?","你涂防晒霜了吗？"],["It's still in my bag.","还在包里呢。"]]},
      {"scene":"vet","meaning":["gain weight","体重增加"],"lines":[["Has the puppy *put on* any weight?","小狗长重了吗？"],["Two pounds this month.","这个月长了两磅。"]]}
    ]},
  {"term":"break down","ipa":["breɪk ˈdaʊn"],"rule":["“Break it down” means divide or explain it. The subject of “broke down” could be a car, a person or a negotiation.","看谁出了状况。车会抛锚，人可能情绪崩溃，谈判可能破裂。"],
    "uses": [
      {"scene":"fuel","meaning":["stop working","车辆抛锚"],"lines":[["Why are you at the gas station?","你怎么在加油站？"],["My car *broke down* nearby.","车在附近抛锚了。"]]},
      {"scene":"professor","meaning":["explain step by step","拆开讲解"],"lines":[["Could you *break* that *down* for me?","能分步骤给我讲讲吗？"],["Let's start with the first equation.","咱们先看第一个方程。"]]},
      {"scene":"hospital","meaning":["lose emotional control","情绪崩溃"],"lines":[["How did he take the news?","他听到消息什么反应？"],["He *broke down* in tears.","他一下子哭了起来。"]]},
      {"scene":"realty","meaning":["fail to reach agreement","谈判破裂"],"lines":[["Is the sale going through?","房子能成交吗？"],["Talks *broke down* over the price.","价格没谈拢，谈判破裂了。"]]},
      {"scene":"moving","meaning":["flatten for storage","拆平收纳"],"lines":[["What do I do with the empty boxes?","空箱子怎么办？"],["Let's *break* them *down* for recycling.","把它们拆平拿去回收吧。"]]}
    ]},
  {"term":"break up","ipa":["breɪk ˈʌp"],"rule":["A couple breaks up. A call breaks up when the sound cuts in and out.","情侣说 break up 通常指分手，通话时说则常指声音断断续续。"],
    "uses": [
      {"scene":"cafe","meaning":["end a relationship","分手"],"lines":[["Are they still together?","他们还在一起吗？"],["They *broke up* last month.","他们上个月分手了。"]]},
      {"scene":"subway","meaning":["have a choppy connection","通话断续"],"lines":[["You're *breaking up*. Can you repeat that?","你声音断断续续的，能再说一次吗？"],["I'll call you back above ground.","我出地铁再打给你。"]]},
      {"scene":"stadium","meaning":["stop a fight","制止打斗"],"lines":[["Why did the coach run over?","教练怎么跑过去了？"],["To *break up* a fight.","去拉架。"]]},
      {"scene":"study","meaning":["divide into smaller sessions","分成几段"],"lines":[["Three hours without a break?","连续三小时不休息？"],["Let's *break* it *up* into shorter sessions.","咱们分成几段吧。"]]}
    ]},
  {"term":"bring up","ipa":["brɪŋ ˈʌp"],"rule":["“Bring it up” raises a topic. “Bring someone up” can describe raising a child.","提起一件事说 bring it up，谈到孩子时也能指抚养长大。"],
    "uses": [
      {"scene":"meeting","meaning":["mention a topic","提起话题"],"lines":[["Should I *bring up* the budget?","我要提预算的事吗？"],["Wait until everyone gets here.","等人到齐再说。"]]},
      {"scene":"familymeal","meaning":["raise a child","抚养长大"],"lines":[["Who *brought* you *up*?","你是谁带大的？"],["My grandparents.","我爷爷奶奶。"]]},
      {"scene":"electronics","meaning":["display on a screen","调出界面"],"lines":[["Can you *bring up* the settings?","能把设置页调出来吗？"],["Here you go.","好了。"]]},
      {"scene":"reception","meaning":["carry upstairs","送到楼上"],"lines":[["Your lunch is in the lobby.","你的午饭在大堂。"],["Could you *bring* it *up* to the third floor?","能帮我送到三楼吗？"]]}
    ]},
  {"term":"bring back","ipa":["brɪŋ ˈbæk"],"rule":["This can describe the return of a physical object, a memory or a discontinued item.","既能带回实物，也能勾起回忆，还能让停供的东西回归。"],
    "uses": [
      {"scene":"market","meaning":["fetch on the way back","回来时捎上"],"lines":[["Can you *bring back* some ice?","回来时能带点冰吗？"],["One bag or two?","要一袋还是两袋？"]]},
      {"scene":"museum","meaning":["evoke memories","勾起回忆"],"lines":[["You know this toy?","你认识这玩具？"],["Wow, that *brings back* memories.","哇，满满的回忆。"]]},
      {"scene":"dessert","meaning":["reintroduce","恢复供应"],"lines":[["Is the peach shake gone for good?","桃子奶昔以后都没了吗？"],["They're *bringing* it *back* this summer.","今年夏天会重新上架。"]]}
    ]},
  {"term":"give up","ipa":["ɡɪv ˈʌp"],"rule":["Use -ing for a habit you quit. “Give up on” names the person or plan you lose hope in.","戒掉习惯常接动名词，放弃对某人或计划的希望用 give up on。"],
    "uses": [
      {"scene":"gym","meaning":["stop trying","放弃尝试"],"lines":[["I can't do another rep.","我一个都做不动了。"],["It's okay to rest. You don't have to *give up*.","休息一下没关系，不用放弃。"]]},
      {"scene":"cafe","meaning":["quit a habit","戒掉习惯"],"lines":[["The usual latte?","还是照旧喝拿铁？"],["I *gave up* drinking coffee at night.","我已经戒掉晚上喝咖啡的习惯了。"]]},
      {"scene":"station","meaning":["surrender a seat","让出座位"],"lines":[["Where did you sit?","你坐哪儿了？"],["I *gave up* my seat to a dad with a baby.","我把座位让给了抱娃的爸爸。"]]},
      {"scene":"rehab","meaning":["lose hope in someone","对某人失去信心"],"pattern":"give up on","lines":[["Thanks for not *giving up* on me.","谢谢你没有放弃我。"],["Look how far you've come.","看看你进步了多少。"]]}
    ]},
  {"term":"give away","ipa":["ɡɪv əˈweɪ"],"rule":["Give an object away for free, or give away a detail you meant to keep secret.","送出去的可以是物品，也可以是无意间泄露的信息。"],
    "uses": [
      {"scene":"moving","meaning":["donate for free","免费送人"],"lines":[["Are you selling that desk?","你要卖那张桌子吗？"],["We're *giving* it *away*.","我们免费送。"]]},
      {"scene":"cinema","meaning":["reveal a secret","泄露秘密"],"lines":[["Who was the killer?","凶手是谁？"],["I'm not *giving away* the ending!","我才不剧透结局呢！"]]},
      {"scene":"interview","meaning":["betray someone's feelings","暴露真实感受"],"lines":[["Could you tell I was nervous?","你看得出我紧张吗？"],["Your shaking hands *gave* you *away*.","你发抖的手出卖了你。"]]}
    ]},
  {"term":"take over","ipa":["teɪk ˈoʊvɚ","teɪk ˈəʊvə"],"rule":["“Take over from” names the previous person in charge. A thing that takes over can dominate a space.","接替某人用 take over from，事物也能占据整个空间。"],
    "uses": [
      {"scene":"kitchenpro","meaning":["take someone's place","接手工作"],"lines":[["Can you *take over* for a minute?","能替我顶一会儿吗？"],["Sure, I'll watch the grill.","好，烤架我盯着。"]]},
      {"scene":"office","meaning":["gain control of a company","收购公司"],"lines":[["Who *took over* the business?","谁收购了这家公司？"],["A firm in Denver.","丹佛的一家公司。"]]},
      {"scene":"backyard","meaning":["spread throughout","占满地盘"],"lines":[["Where'd the flowers go?","花都去哪儿了？"],["The mint *took over* the garden.","薄荷长得满园都是。"]]}
    ]},
  {"term":"take back","ipa":["teɪk ˈbæk"],"rule":["Use “take it back” to return an item or retract words. A memory can take you back in time.","退货和收回说过的话都能用 take it back，回忆则把人带回过去。"],
    "uses": [
      {"scene":"clothing","meaning":["return a purchase","退货"],"lines":[["The zipper's broken.","拉链坏了。"],["Let's *take* it *back* to the store.","拿回店里退吧。"]]},
      {"scene":"dorm","meaning":["retract a remark","收回说的话"],"lines":[["You said I never help.","你说我从不帮忙。"],["I *take* it *back*. That wasn't fair.","我收回那句话，刚才说得不公平。"]]},
      {"scene":"concert","meaning":["remind someone of the past","使人回想起过去"],"lines":[["Remember this band?","记得这支乐队吗？"],["This *takes* me *back* to high school.","这让我想起高中时代。"]]},
      {"scene":"park","meaning":["reconcile with a partner","接受复合"],"lines":[["Did she *take* him *back*?","她跟他复合了吗？"],["No, they're just friends now.","没，他们现在只是朋友。"]]}
    ]},
  {"term":"go off","ipa":["ɡoʊ ˈɔːf","ɡəʊ ˈɒf"],"rule":["An alarm goes off when it starts ringing. A light goes off when it stops shining.","闹钟 go off 是响了，灯 go off 却是灭了。"],
    "uses": [
      {"scene":"bedroom","meaning":["start ringing","闹钟响起"],"lines":[["Did your alarm *go off*?","你闹钟响了吗？"],["At six. I slept right through it.","六点响的，我完全没听到。"]]},
      {"scene":"garage","meaning":["stop shining","灯熄灭"],"lines":[["Why are we in the dark?","怎么一片漆黑？"],["The lights just *went off*.","灯突然灭了。"]]},
      {"scene":"pub","meaning":["lash out at someone","冲人发火"],"pattern":"go off on","lines":[["Why'd he leave?","他怎么走了？"],["His buddy *went off* on him.","他朋友冲他发了一通火。"]]},
      {"scene":"fair","meaning":["happen as planned","活动顺利举行"],"pattern":"go off without a hitch","lines":[["How was the parade?","游行办得怎么样？"],["It *went off* without a hitch.","一切顺利，一点岔子都没出。"]]}
    ]},
  {"term":"go through","ipa":["ɡoʊ ˈθruː","ɡəʊ ˈθruː"],"rule":["Watch the subject. A payment goes through, while a person goes through bills, supplies or a hard time.","付款作主语可能是交易成功，人作主语时要看后面接什么。"],
    "uses": [
      {"scene":"bank","meaning":["be processed successfully","交易成功"],"lines":[["Did the transfer *go through*?","转账成功了吗？"],["Yes, I see it in my account.","是的，我账户里收到了。"]]},
      {"scene":"study","meaning":["examine one by one","逐一查看"],"lines":[["Where's that letter?","那封信在哪儿？"],["I'm *going through* the mail now.","我正在一封封翻邮件。"]]},
      {"scene":"baby","meaning":["use up","消耗掉"],"lines":[["More diapers already?","这么快又要买尿布？"],["We *go through* a pack in days.","一包几天就用完了。"]]},
      {"scene":"clinic","meaning":["experience a hard time","经历困难"],"lines":[["How's your friend doing?","你朋友怎么样？"],["She's *going through* a rough patch.","她最近日子不太好过。"]]},
      {"scene":"immigration","meaning":["pass through a checkpoint","通过检查"],"lines":[["Do we *go through* customs here?","我们在这里过海关吗？"],["Follow the signs downstairs.","按指示牌下楼吧。"]]}
    ]},
  {"term":"go over","ipa":["ɡoʊ ˈoʊvɚ","ɡəʊ ˈəʊvə"],"rule":["A person can review a topic or exceed a limit. With an audience, “go over well” means be well received.","复习内容、超过限额都能用这个短语。go over well 表示反响不错。"],
    "uses": [
      {"scene":"classroom","meaning":["review","复习"],"lines":[["Can we *go over* that last question?","能再讲一下最后那道题吗？"],["Sure, which part?","当然，哪一部分？"]]},
      {"scene":"construction","meaning":["exceed a limit","超过限额"],"lines":[["Did we *go over* budget?","我们超预算了吗？"],["By about five hundred dollars.","超了大约五百美元。"]]},
      {"scene":"conference","meaning":["be received by an audience","得到某种反响"],"pattern":"go over well","lines":[["How did the joke *go over*?","那个笑话反响怎么样？"],["Even the speaker laughed.","连演讲者都笑了。"]]},
      {"scene":"homes","meaning":["visit someone nearby","过去串门"],"lines":[["Where are the kids?","孩子们呢？"],["They *went over* to the neighbors' house.","去邻居家了。"]]}
    ]},
  {"term":"get back","ipa":["ɡet ˈbæk"],"rule":["“Get back to” can mean reply later. “Get back at” means take revenge.","回头回复某人用 get back to，报复某人用 get back at。"],
    "uses": [
      {"scene":"hotel","meaning":["return to a place","返回某地"],"lines":[["When did you *get back*?","你什么时候回来的？"],["Just before midnight.","快午夜的时候。"]]},
      {"scene":"reception","meaning":["reply later","稍后回复"],"pattern":"get back to","lines":[["Can I *get back* to you this afternoon?","我下午再答复你行吗？"],["Sure, there's no rush.","行，不着急。"]]},
      {"scene":"parcels","meaning":["recover a possession","拿回物品"],"lines":[["Did you *get* your passport *back*?","护照拿回来了吗？"],["It arrived this morning.","今天早上寄到了。"]]},
      {"scene":"kids","meaning":["retaliate","报复"],"pattern":"get back at","lines":[["Why'd you hide his toy?","你干吗藏他玩具？"],["I wanted to *get back* at him for hiding mine.","他藏了我的，我想报复他。"]]}
    ]},
  {"term":"come up","ipa":["kʌm ˈʌp"],"rule":["An issue can come up in conversation. With “with,” you introduce an idea someone thought of.","话题被提到用 come up，想出办法用 come up with。"],
    "uses": [
      {"scene":"meeting","meaning":["be mentioned","被提及"],"lines":[["Did my name *come up*?","有人提起我吗？"],["Only when we discussed staffing.","只在谈人员安排时提到过。"]]},
      {"scene":"diner","meaning":["happen unexpectedly","临时有事"],"lines":[["Sorry, something *came up*.","抱歉，临时有点事。"],["No worries. We'll order without you.","没事，我们先点了。"]]},
      {"scene":"campus","meaning":["be approaching","即将到来"],"lines":[["Want to go out tonight?","今晚想出去吗？"],["Finals are *coming up*. I should study.","快期末考试了，我得复习。"]]},
      {"scene":"studio","meaning":["think of an idea","想出点子"],"pattern":"come up with","lines":[["Who *came up* with this design?","这设计是谁想出来的？"],["Our new intern.","我们新来的实习生。"]]},
      {"scene":"street","meaning":["approach a person","走上前"],"pattern":"come up to","lines":[["Did anyone ask for directions?","有人问路吗？"],["A tourist *came up* to me at the corner.","有个游客在街角朝我走过来。"]]}
    ]},
  {"term":"come across","ipa":["kʌm əˈkrɑːs","kʌm əˈkrɒs"],"rule":["Use a noun for something found by chance, “as” for an impression and “to” for the listener.","偶然发现后面直接接事物，给人某种印象常接 as，谈听众时可接 to。"],
    "uses": [
      {"scene":"bookstore","meaning":["find by chance","偶然发现"],"lines":[["Look what I *came across* in the sale bin!","快看我在特价筐里发现了什么！"],["That's the book I wanted!","就是我想买的那本！"]]},
      {"scene":"interview","meaning":["give an impression","给人某种印象"],"pattern":"come across as","lines":[["Did I *come across* as too eager?","我显得太急切了吗？"],["You sounded enthusiastic.","听起来你挺有热情的。"]]},
      {"scene":"defense","meaning":["be communicated clearly","意思传达到位"],"lines":[["Did my main point *come across*?","我的核心观点讲清楚了吗？"],["Yes, the chart helped.","清楚了，那张图很有用。"]]}
    ]},
  {"term":"come out","ipa":["kʌm ˈaʊt"],"rule":["A stain, a new product, a photograph and a person can all “come out.”","看主语判断是污渍洗掉了、新品发布了、照片拍出来了，还是一个人公开身份。"],
    "uses": [
      {"scene":"laundry","meaning":["wash away","污渍洗掉"],"lines":[["Did the coffee stain *come out*?","咖啡渍洗掉了吗？"],["Mostly. There's still a faint mark.","差不多了，还有点浅印。"]]},
      {"scene":"cinema","meaning":["be released","上映发行"],"lines":[["When does the sequel *come out*?","续集什么时候上映？"],["Next Friday.","下周五。"]]},
      {"scene":"studio","meaning":["turn out in a photo","照片呈现某种效果"],"lines":[["Why did I *come out* so blurry?","我怎么拍得这么糊？"],["You moved at the last second.","你最后一秒动了。"]]},
      {"scene":"familymeal","meaning":["disclose one's identity","向他人出柜"],"lines":[["Has Lee *come out* to the family?","李跟家里人出柜了吗？"],["That's for Lee to share.","这事得由李自己说。"]]},
      {"scene":"beach","meaning":["become visible","露出来"],"lines":[["Should we pack up?","要收东西走吗？"],["Wait, the sun's *coming out*.","等等，太阳出来了。"]]}
    ]},
  {"term":"come around","ipa":["kʌm əˈraʊnd"],"rule":["A visitor comes around to your place. A skeptic comes around to an idea.","接地点可能是过来拜访，接观点常指慢慢接受。"],
    "uses": [
      {"scene":"backyard","meaning":["visit casually","过来串门"],"lines":[["Does your cousin still *come around*?","你表弟还常来吗？"],["Most Sundays.","大多数周日都来。"]]},
      {"scene":"office","meaning":["change one's mind","改变看法"],"lines":[["Is the boss still against remote work?","老板还反对远程办公吗？"],["She's *coming around* to the idea.","她开始慢慢接受了。"]]},
      {"scene":"emergency","meaning":["regain consciousness","恢复意识"],"lines":[["Has he *come around* yet?","他醒过来了吗？"],["Yes, he's talking to the nurse.","醒了，正和护士说话。"]]},
      {"scene":"fair","meaning":["recur periodically","定期再次到来"],"lines":[["Is the fair back already?","集市又来了？"],["It *comes around* every spring.","每年春天都有。"]]}
    ]},
  {"term":"look up","ipa":["lʊk ˈʌp"],"rule":["“Look it up” means search for information. “Look up to someone” means admire them.","查资料用 look it up，敬佩某人用 look up to someone。"],
    "uses": [
      {"scene":"library","meaning":["search for information","查资料"],"lines":[["Do you know what that means?","你知道那是什么意思吗？"],["I'll *look* it *up*.","我查一下。"]]},
      {"scene":"museum","meaning":["raise your eyes","抬头看"],"lines":[["*Look up* at the ceiling!","抬头看看天花板！"],["Wow, is that a whale?","哇，那是鲸鱼吗？"]]},
      {"scene":"bakery","meaning":["improve","好转"],"lines":[["How's business?","生意怎么样？"],["Things are finally *looking up*.","情况终于有起色了。"]]},
      {"scene":"campus","meaning":["contact an old friend","联系老朋友"],"lines":[["I'm moving to Boston.","我要搬到波士顿了。"],["*Look* me *up* when you get there.","你到了联系我。"]]},
      {"scene":"stadium","meaning":["admire someone","敬佩某人"],"pattern":"look up to","lines":[["Who did you *look up* to as a kid?","你小时候最敬佩谁？"],["My first coach.","我第一位教练。"]]}
    ]},
  {"term":"look out for","ipa":["lʊk ˈaʊt fɔːr","lʊk ˈaʊt fɔː"],"rule":["“Look out!” warns of danger. Add “for” to name what to notice or whom to protect.","单独说 look out 是提醒小心，加 for 可以说留意什么，或照应谁。"],
    "uses": [
      {"scene":"trail","meaning":["watch for danger","留神危险"],"lines":[["Anything I should know about this trail?","这条步道有什么要注意的吗？"],["*Look out for* loose rocks.","小心松动的石头。"]]},
      {"scene":"parcels","meaning":["keep an eye out for an arrival","留意即将送达的物品"],"lines":[["My package is due today.","我的包裹今天到。"],["I'll *look out for* it.","我帮你留意。"]]},
      {"scene":"dorm","meaning":["take care of someone","照应某人"],"lines":[["Thanks for *looking out for* my little brother.","谢谢你照顾我弟弟。"],["We look out for each other here.","我们在这儿互相照应。"]]}
    ]},
  {"term":"make up","ipa":["meɪk ˈʌp"],"rule":["“Make it up” can mean invent it. “Make it up to you” means compensate you for a disappointment.","编出来是 make it up，弥补对方则是 make it up to you。"],
    "uses": [
      {"scene":"kids","meaning":["invent","编造"],"lines":[["Is that a true story?","这是真事吗？"],["No, I *made* it *up*.","不，我编的。"]]},
      {"scene":"living","meaning":["reconcile","和好"],"lines":[["Are you two still fighting?","你俩还在吵吗？"],["We *made up* last night.","昨晚就和好了。"]]},
      {"scene":"lab","meaning":["constitute","构成"],"lines":[["Who *makes up* the research team?","研究团队由哪些人组成？"],["Two professors and six students.","两位教授和六名学生。"]]},
      {"scene":"classroom","meaning":["do missed work later","补做漏掉的任务"],"lines":[["Can I *make up* the quiz I missed?","上次缺考的小测可以补吗？"],["Come by after class.","课后来找我。"]]},
      {"scene":"cafe","meaning":["make amends","弥补过失"],"pattern":"make it up to someone","lines":[["Sorry I stood you up. How can I *make* it *up* to you?","对不起放了你鸽子，怎么补偿你？"],["Coffee's on you next time.","下回你请咖啡。"]]},
      {"scene":"hotel","meaning":["prepare a bed","铺好床铺"],"lines":[["Can you *make up* the sofa bed?","能帮忙把沙发床铺好吗？"],["I'll bring fresh sheets.","我去拿干净床单。"]]}
    ]},
  {"term":"make out","ipa":["meɪk ˈaʊt"],"rule":["A direct object often points to something hard to see or hear. “Make out with someone” means kiss passionately.","接事物常表示勉强看清或听清，和某人亲热接 with。"],
    "uses": [
      {"scene":"vision","meaning":["discern visually","勉强看清"],"lines":[["Can you *make out* the bottom line?","能看清最下面那行吗？"],["Just the first letter.","只能看见第一个字母。"]]},
      {"scene":"concert","meaning":["understand speech in noise","听清话语"],"lines":[["Can you hear the announcement?","听见广播了吗？"],["I can't *make out* a word.","一个字都听不清。"]]},
      {"scene":"bank","meaning":["write a check to someone","填写支票收款人"],"lines":[["Who should I *make* the check *out* to?","支票抬头写谁？"],["Use the company name.","写公司名称。"]]},
      {"scene":"interview","meaning":["fare in a situation","进展如何"],"lines":[["How'd you *make out* at the interview?","面试结果怎么样？"],["I got a second interview.","我进了二面。"]]},
      {"scene":"cinema","meaning":["kiss passionately","亲热接吻"],"lines":[["Did you see the couple in the back?","看到后排那对情侣了吗？"],["They were *making out* through the previews.","放预告片时他们一直在接吻。"]]}
    ]},
  {"term":"pass out","ipa":["pæs ˈaʊt","pɑːs ˈaʊt"],"rule":["People can pass out. If someone passes something out, they're handing it around.","人作主语且没宾语时可能是昏倒，有具体分发的东西时是发给大家。"],
    "uses": [
      {"scene":"hospital","meaning":["faint","昏倒"],"lines":[["What happened in the lobby?","大厅里出什么事了？"],["Someone *passed out* near the elevator.","有人在电梯旁晕倒了。"]]},
      {"scene":"conference","meaning":["distribute","分发"],"lines":[["Can you *pass out* these name tags?","能帮忙发一下名牌吗？"],["I'll start in the front row.","我从前排开始发。"]]},
      {"scene":"bedroom","meaning":["fall asleep from exhaustion","累得倒头就睡"],"lines":[["Did you finish the movie?","电影看完了吗？"],["I was so tired I *passed out* on the couch.","我太累了，在沙发上倒头就睡。"]]}
    ]},
  {"term":"show up","ipa":["ʃoʊ ˈʌp","ʃəʊ ˈʌp"],"rule":["With a person it often means arrive. With information it means appear. “Show someone up” can mean embarrass them.","人作主语常指到场，信息作主语常指显示出来，show someone up 却可能让人难堪。"],
    "uses": [
      {"scene":"diner","meaning":["arrive at a meeting","赴约到场"],"lines":[["Did your date *show up*?","约会对象来了吗？"],["Twenty minutes late.","迟到了二十分钟。"]]},
      {"scene":"bank","meaning":["appear in a record","显示在记录上"],"lines":[["Has the refund *shown up* yet?","退款到账了吗？"],["It's still pending.","还在处理中。"]]},
      {"scene":"meeting","meaning":["embarrass by outperforming","让人相形见绌"],"lines":[["Did you mean to *show* me *up* in there?","你刚才是故意让我难堪吗？"],["No, I thought you wanted help.","没有，我以为你需要帮忙。"]]},
      {"scene":"rehab","meaning":["be there in support","给予实际支持"],"pattern":"show up for","lines":[["Thanks for *showing up* for me.","谢谢你在我需要的时候陪着我。"],["You'd do the same for me.","换成你也会这么做。"]]}
    ]},
  {"term":"hold up","ipa":["hoʊld ˈʌp","həʊld ˈʌp"],"rule":["“Hold up!” asks someone to wait. “What's holding you up?” asks what's delaying them.","单独喊 hold up 是等一下，问 what's holding you up 是问被什么耽搁了。"],
    "uses": [
      {"scene":"street","meaning":["wait a moment","稍等一下"],"lines":[["*Hold up*! My shoe's untied.","等等！我鞋带开了。"],["I'll wait here.","我在这儿等你。"]]},
      {"scene":"airport","meaning":["cause a delay","耽误行程"],"lines":[["What *held* you *up*?","你怎么耽搁了？"],["The line at security.","安检那条队太长了。"]]},
      {"scene":"furniture","meaning":["remain in good condition","经用耐磨"],"lines":[["How's that couch *holding up*?","那沙发用下来怎么样？"],["Still looks new.","还跟新的一样。"]]},
      {"scene":"ward","meaning":["cope emotionally","撑得住"],"pattern":"how are you holding up?","lines":[["How are you *holding up*?","你还撑得住吗？"],["Taking it one day at a time.","过一天算一天。"]]},
      {"scene":"construction","meaning":["support weight","支撑重量"],"lines":[["What's *holding up* the roof?","屋顶靠什么支撑？"],["Those steel beams.","那几根钢梁。"]]},
      {"scene":"studio","meaning":["raise for someone to see","举起来展示"],"lines":[["Can you *hold up* the sign?","能把牌子举起来吗？"],["Is this high enough?","这么高够吗？"]]}
    ]},
  {"term":"set up","ipa":["set ˈʌp"],"rule":["Use “set it up” for a thing and “set us up” for an introduction. The noun “setup” is one word.","安排或安装用两个词，名词 setup 写在一起。set us up 还可能是撮合我们。"],
    "uses": [
      {"scene":"electronics","meaning":["configure a device","设置设备"],"lines":[["Can you help me *set up* my phone?","能帮我设置手机吗？"],["Sure, let's start with Wi-Fi.","好，先连无线网。"]]},
      {"scene":"office","meaning":["arrange a meeting","安排会面"],"lines":[["Can we *set up* a call?","咱们能约个电话吗？"],["How's Thursday afternoon?","周四下午怎么样？"]]},
      {"scene":"garage","meaning":["establish a business","创办企业"],"lines":[["Where did you *set up* your first business?","你最初在哪儿创业？"],["In my parents' garage.","在我爸妈的车库里。"]]},
      {"scene":"familymeal","meaning":["arrange a date","牵线相亲"],"lines":[["How did you two meet?","你们俩怎么认识的？"],["My aunt *set* us *up*.","我阿姨牵的线。"]]},
      {"scene":"police","meaning":["frame someone","设局陷害"],"lines":[["Why did he say he was *set up*?","他为什么说自己被陷害了？"],["He says the bag wasn't his.","他说包不是他的。"]]},
      {"scene":"camping","meaning":["assemble equipment","搭好设备"],"lines":[["Where should we *set up* the grill?","烤架搭在哪儿？"],["There's a picnic area nearby.","附近有野餐区。"]]}
    ]}
];
