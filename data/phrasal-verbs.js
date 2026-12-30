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
      {"scene":"meeting","meaning":["decline in number","数量减少"],"lines":[["How were sales in March?","三月销量怎么样？"],["They *dropped off* after spring break.","春假之后下降了。"]]},
      {"scene":"beach","meaning":["become steep","突然变陡"],"lines":[["Why is the water so dark there?","那边水怎么那么深色？"],["The bottom *drops off* pretty sharply.","水底到那儿突然变陡。"]]}
    ]},
  {"term":"get off","ipa":["ɡet ˈɔːf","ɡet ˈɒf"],"rule":["Use “get off” for a train or bus, and “get out of” for a car.","从公交车、火车下来用 get off，离开小汽车通常用 get out of。"],
    "uses": [
      {"scene":"subway","meaning":["leave transit","下车"],"lines":[["Where do we *get off*?","咱们在哪站下？"],["Two more stops.","再坐两站。"]]},
      {"scene":"factory","meaning":["finish a shift","下班"],"lines":[["What time do you *get off* tonight?","你今晚几点下班？"],["Around eight if we're lucky.","顺利的话八点左右。"]]},
      {"scene":"living","meaning":["stop using something","结束使用"],"lines":[["Can you *get off* the phone for a minute?","你能先把电话挂了吗？"],["Sure, I'm wrapping up.","好，我快说完了。"]]},
      {"scene":"police","meaning":["escape serious punishment","免受重罚"],"pattern":"get off with a warning","lines":[["Did you get a ticket?","你吃罚单了？"],["No, I *got off* with a warning.","没，就被警告了一下。"]]},
      {"scene":"airport","meaning":["leave the ground","离地起飞"],"lines":[["Did we *get off* the ground on time?","我们准点起飞了吗？"],["Ten minutes early.","比预定时间早了十分钟。"]]}
    ]},
  {"term":"get on","ipa":["ɡet ˈɑːn","ɡet ˈɒn"],"rule":["Listen for the next noun. A bus, a task and someone's nerves point to different meanings.","留意后面的名词，车、任务和 nerves 会提示不同意思。"],
    "uses": [
      {"scene":"station","meaning":["board a vehicle","上车"],"lines":[["Can we *get on* yet?","我们现在能上车了吗？"],["They're still cleaning the train.","他们还在清扫车厢。"]]},
      {"scene":"office","meaning":["start dealing with a task","着手处理"],"lines":[["Can you fix the broken link?","能修一下失效的链接吗？"],["I'll *get on* it right now.","我马上处理。"]]},
      {"scene":"dorm","meaning":["annoy someone","惹人烦"],"pattern":"get on someone’s nerves","lines":[["Is the clicking bothering you?","咔嗒声打扰你了吗？"],["Yeah, it's *getting on* my nerves.","嗯，听得我心烦。"]]},
      {"scene":"park","meaning":["mount a bicycle","骑上车"],"lines":[["Ready to *get on* your bike?","准备骑上车了吗？"],["Let me put my helmet on first.","我先戴上头盔。"]]},
      {"scene":"hospital","meaning":["ask how someone is doing","询问近况"],"lines":[["How's your dad *getting on*?","你爸爸近来怎么样？"],["He's back home now.","他已经回家了。"]],"pattern":"get on · especially common in the UK"}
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
      {"scene":"familymeal","meaning":["understand a person","摸透一个人"],"lines":[["I can't *figure* your brother *out*.","我真摸不透你弟弟。"],["He's pretty hard to read.","他确实不太好懂。"]]},
      {"scene":"diner","meaning":["calculate a share","算出分摊金额"],"lines":[["Did you *figure out* my share?","算出我那份了吗？"],["Twelve with tax.","含税十二美元。"]]}
    ]},
  {"term":"run into","ipa":["ˈrʌn ɪntuː"],"rule":["Keep the two words together. Look at what comes next to tell a chance meeting from a collision.","偶遇熟人、撞到东西、碰上麻烦都可以用 run into，两个词不要拆开。"],
    "uses": [
      {"scene":"cafe","meaning":["meet unexpectedly","偶遇熟人"],"lines":[["Guess who I *ran into* at lunch.","猜我午饭时碰见谁了。"],["Don't tell me it was your ex.","不会是你前任吧？"]]},
      {"scene":"moving","meaning":["encounter difficulty","碰到麻烦"],"lines":[["Are you all moved in?","都搬完了吗？"],["We *ran into* a problem with the elevator.","电梯出了点问题。"]]},
      {"scene":"garage","meaning":["collide with","撞上"],"lines":[["What happened to the bumper?","保险杠怎么了？"],["I *ran into* a post backing out.","倒车时撞到柱子了。"]]},
      {"scene":"construction","meaning":["reach a high amount","费用高达"],"lines":[["Is the repair expensive?","维修贵吗？"],["It could *run into* thousands of dollars.","可能得花上几千美元。"]]},
      {"scene":"meeting","meaning":["eat into another period","拖到下个时段"],"lines":[["Will this *run into* lunch?","这会开到午饭时间吗？"],["We'll wrap up by noon.","中午前结束。"]]}
    ]},
  {"term":"put up with","ipa":["pʊt ˈʌp wɪð"],"rule":["The core idea is tolerating something unpleasant. Keep all three words together, even before “it.”","核心意思是忍受不愉快的事。三个词不能拆开，忍受它说 put up with it。"],
    "uses": [
      {"scene":"homes","meaning":["tolerate noise","忍受噪声"],"lines":[["How do you *put up with* all that noise?","那么吵你怎么受得了？"],["Honestly, I'm looking for a new place.","说实话，我在找新住处。"]]},
      {"scene":"office","meaning":["refuse to tolerate behavior","拒绝容忍某种行为"],"lines":[["He keeps interrupting me.","他老是打断我。"],["You don't have to *put up with* that.","你没必要忍着。"]]},
      {"scene":"backyard","meaning":["thank someone for their patience","感谢别人包容自己"],"lines":[["Thanks for *putting up with* us all weekend.","谢谢你整个周末都包容我们。"],["Are you kidding? We loved having you.","哪儿的话，你们来我们可开心了。"]]},
      {"scene":"dorm","meaning":["set a limit on shared mess","表明不能忍受脏乱"],"lines":[["I can't *put up with* dirty dishes in the sink anymore.","我再也受不了水槽里堆着脏餐具了。"],["I'll wash mine now.","我现在就洗我的。"]]}
    ]},
  {"term":"get away with","ipa":["ɡet əˈweɪ wɪð"],"rule":["With can introduce an act that went unpunished, a minimum that works or something stolen.","注意 with 后面接的是逃过追究的行为、勉强够用的条件，还是被带走的赃物。"],
    "uses": [
      {"scene":"classroom","meaning":["avoid consequences","做错事却没受罚"],"lines":[["Did he really *get away with* cheating?","他作弊真的就这么蒙混过关了？"],["The teacher never found out.","老师一直没发现。"]]},
      {"scene":"interview","meaning":["be acceptable in context","这样也能过关"],"lines":[["Can I *get away with* wearing sneakers?","穿运动鞋去能行吗？"],["I'd ask about the dress code first.","我会先问问着装要求。"]]},
      {"scene":"camping","meaning":["manage with very little","凑合着够用"],"lines":[["Do we need two tents?","我们需要两顶帐篷吗？"],["We can *get away with* one if it's big enough.","够大的话一顶也能凑合。"]]},
      {"scene":"police","meaning":["escape carrying stolen property","偷走东西逃离"],"lines":[["What did they *get away with*?","他们偷走了什么？"],["Two bikes.","两辆自行车。"]]}
    ]},
  {"term":"put up","ipa":["pʊt ˈʌp"],"rule":["“Put me up” can mean give me a place to stay. Add “with” and the sense changes to tolerate.","让我借住是 put me up，忍受我则是 put up with me。"],
    "uses": [
      {"scene":"camping","meaning":["erect a structure","搭起来"],"lines":[["Can you help me *put up* the tent?","能帮我搭帐篷吗？"],["Sure, I'll grab the poles.","好，我去拿帐杆。"]]},
      {"scene":"community","meaning":["display publicly","张贴"],"lines":[["Where can I *put up* this flyer?","这张传单能贴哪儿？"],["There's a board by the door.","门边有个布告栏。"]]},
      {"scene":"living","meaning":["give lodging","留宿某人"],"lines":[["Could you *put* me *up* for a night?","能让我借住一晚吗？"],["The couch is all yours.","沙发归你。"]]},
      {"scene":"realty","meaning":["supply money","出资"],"lines":[["Who *put up* the deposit?","谁出的押金？"],["We each paid half.","我俩一人出一半。"]]},
      {"scene":"stadium","meaning":["score points","拿下分数"],"lines":[["How many points did he *put up*?","他拿了多少分？"],["Thirty before halftime.","半场就三十分了。"]]},
      {"scene":"meeting","meaning":["show resistance","表示反对"],"lines":[["Did the team agree?","团队同意了吗？"],["They *put up* quite a fight.","他们强烈反对。"]],"pattern":"put up a fight"}
    ]},
  {"term":"get away","ipa":["ɡet əˈweɪ"],"rule":["For a place or person you want distance from, add “from.” Use “with” when talking about escaping consequences.","想远离某人或某地接 from，逃脱某事的后果则接 with。"],
    "uses": [
      {"scene":"beach","meaning":["take a short vacation","出去度假"],"lines":[["Can we *get away* this weekend?","周末能出去度个假吗？"],["Let's book a place by the water.","咱们订个水边的住处吧。"]]},
      {"scene":"vet","meaning":["escape","跑掉"],"lines":[["How did your dog *get away*?","你家狗怎么跑掉了？"],["He slipped out of his collar.","它挣脱了项圈。"]]},
      {"scene":"meeting","meaning":["leave a commitment","抽身离开"],"lines":[["Can you *get away* for lunch?","你能抽身吃个午饭吗？"],["I'm stuck here till two.","我得在这儿待到两点。"]]},
      {"scene":"farm","meaning":["slip out of control","脱离控制"],"lines":[["Where's the wheelbarrow?","手推车呢？"],["It *got away* from me on the slope.","在斜坡上脱手滑走了。"]]},
      {"scene":"study","meaning":["lose track of time","没留神时间流逝"],"lines":[["How is it midnight already?","怎么就半夜了？"],["Time really *got away* from us.","我们真是忘了时间。"]]}
    ]},
  {"term":"get over","ipa":["ɡet ˈoʊvɚ","ɡet ˈəʊvə"],"rule":["Keep the object after “over.” In “I can't get over it,” listen for surprise as well as distress.","宾语放在 over 后。说 I can't get over it 有时是惊讶得缓不过来。"],
    "uses": [
      {"scene":"clinic","meaning":["recover from illness","病后恢复"],"lines":[["Are you still *getting over* that cold?","你那场感冒还没好利索吗？"],["I'm almost back to normal.","我差不多恢复了。"]]},
      {"scene":"pub","meaning":["move past a breakup","走出失恋"],"lines":[["Is she over him yet?","她放下他了吗？"],["It takes time to *get over* a breakup.","走出失恋需要时间。"]]},
      {"scene":"stadium","meaning":["express amazement","感到难以置信"],"lines":[["I can't *get over* that last shot!","最后那一球真让我难以置信！"],["Right at the buzzer!","正好压哨！"]]},
      {"scene":"trail","meaning":["cross an obstacle","翻越障碍"],"lines":[["How do we *get over* that fence?","咱们怎么翻过那道围栏？"],["There's a gate farther down.","前面有扇门。"]]},
      {"scene":"dental","meaning":["finish something unpleasant","赶快了结烦心事"],"lines":[["Want to reschedule?","要改期吗？"],["No, let's *get* it *over* with.","不了，赶紧弄完吧。"]],"pattern":"get it over with"}
    ]},
  {"term":"get through","ipa":["ɡet ˈθruː"],"rule":["“Get through to someone” can mean reaching them by phone or getting them to understand.","有 to 时可能是电话接通，也可能是终于让对方听进去。"],
    "uses": [
      {"scene":"bank","meaning":["connect by phone","打通电话"],"pattern":"get through to","lines":[["Did you *get through* to the bank?","银行电话打通了吗？"],["No, I'm still on hold.","没，还在排队等接通。"]]},
      {"scene":"study","meaning":["finish a workload","完成一批任务"],"lines":[["Did you *get through* all that reading?","那些阅读材料都看完了吗？"],["I've got one chapter left.","还剩一章。"]]},
      {"scene":"ward","meaning":["endure a difficult time","熬过难关"],"lines":[["How did you *get through* that week?","那周你怎么熬过来的？"],["My friends took turns visiting.","朋友们轮流来看我。"]]},
      {"scene":"kids","meaning":["make someone understand","让人听进去"],"pattern":"get through to","lines":[["I can't *get through* to him.","我怎么说他都听不进去。"],["Maybe he'll listen to his sister.","也许他会听姐姐的。"]]},
      {"scene":"immigration","meaning":["clear a checkpoint","顺利通过关口"],"lines":[["How long did it take to *get through* immigration?","过入境检查用了多久？"],["About twenty minutes.","大约二十分钟。"]]}
    ]},
  {"term":"turn down","ipa":["tɝːn ˈdaʊn","tɜːn ˈdaʊn"],"rule":["Both a request and a volume setting can go between the two words. Say “turn it down.”","请求或音量都可以放中间，代词要放中间。"],
    "uses": [
      {"scene":"interview","meaning":["decline an offer","拒绝邀约"],"lines":[["You *turned down* the offer?","你拒了那份工作？"],["The commute was too long.","通勤太远了。"]]},
      {"scene":"living","meaning":["lower the volume","调低音量"],"lines":[["Could you *turn* it *down* a little?","能把声音调小点吗？"],["Sorry, I didn't realize it was so loud.","不好意思，没注意到这么响。"]]},
      {"scene":"bedroom","meaning":["fold back bedding","翻开被褥"],"pattern":"turn down the covers","lines":[["Why are the sheets folded back?","床单怎么掀开了？"],["I *turned down* the covers for you.","我给你把被子掀好了一角。"]]},
      {"scene":"dorm","meaning":["lower the heat","调低暖气"],"lines":[["It's hot in here.","屋里好热。"],["I'll *turn down* the heat.","我把暖气调低。"]]},
      {"scene":"bank","meaning":["reject an application","驳回申请"],"lines":[["Did the loan come through?","贷款批下来了吗？"],["The bank *turned* me *down*.","银行拒绝了我的申请。"]]}
    ]},
  {"term":"turn up","ipa":["tɝːn ˈʌp","tɜːn ˈʌp"],"rule":["“Turn it up” means increase a setting. Without an object, someone or something may appear.","调高说 turn it up，没有宾语时常是人出现或东西找到了。"],
    "uses": [
      {"scene":"concert","meaning":["increase the volume","调高音量"],"lines":[["Can you *turn up* my mic?","能把我麦克风的音量调高吗？"],["Try it now.","现在试试。"]]},
      {"scene":"familymeal","meaning":["arrive unexpectedly","突然到场"],"lines":[["Did your cousins come?","你表亲来了吗？"],["They *turned up* just in time for pie.","他们刚好赶上吃派。"]]},
      {"scene":"laundry","meaning":["be found after going missing","失物重新出现"],"lines":[["Did my sock ever *turn up*?","我的袜子后来找到了吗？"],["It was inside a towel.","在毛巾里裹着呢。"]]},
      {"scene":"library","meaning":["uncover information","查出线索"],"lines":[["Did your search *turn up* anything?","你查到什么了吗？"],["A few old newspaper articles.","几篇旧报纸上的文章。"]]},
      {"scene":"studio","meaning":["adjust brightness","提高亮度"],"lines":[["I can barely see the photo.","照片快看不清了。"],["Try *turning up* the brightness.","试着把亮度调高。"]]}
    ]},
  {"term":"turn out","ipa":["tɝːn ˈaʊt","tɜːn ˈaʊt"],"rule":["“It turns out” introduces a discovery. Ask “How did it turn out?” to ask about a result.","原来如此用 it turns out，想知道成果如何用 how did it turn out。"],
    "uses": [
      {"scene":"studio","meaning":["end up looking a certain way","成品效果如何"],"lines":[["How did the photos *turn out*?","照片拍出来效果怎么样？"],["A little dark, but I love them.","有点暗，不过我很喜欢。"]]},
      {"scene":"airport","meaning":["prove to be the case","结果发现"],"lines":[["Did you miss your flight?","没赶上飞机吗？"],["It *turned out* the flight was delayed.","结果发现航班晚点了。"]]},
      {"scene":"stadium","meaning":["attend an event","到场参加"],"lines":[["How many people *turned out* for the game?","多少人到场看球？"],["The stands were packed.","看台坐满了。"]]},
      {"scene":"bakery","meaning":["produce in quantity","批量做出"],"lines":[["How many loaves can you *turn out* a day?","一天能烤出多少条面包？"],["About two hundred.","大约两百条。"]]},
      {"scene":"bedroom","meaning":["switch off a light","熄灯"],"lines":[["Did you *turn out* the lights?","你关灯了吗？"],["Except the one in the hall.","走廊那盏没关。"]]}
    ]},
  {"term":"turn in","ipa":["tɝːn ˈɪn","tɜːn ˈɪn"],"rule":["Handing something in takes an object. Going to bed doesn't.","交东西要接宾语，去睡觉时通常不接宾语。"],
    "uses": [
      {"scene":"classroom","meaning":["submit work","交作业"],"lines":[["When do we *turn in* the essay?","论文什么时候交？"],["By midnight Friday.","周五午夜前。"]]},
      {"scene":"bedroom","meaning":["go to bed","上床睡觉"],"lines":[["One more episode?","再看一集？"],["I'm beat. I'm going to *turn in*.","我累坏了，打算睡了。"]]},
      {"scene":"police","meaning":["report a person to authorities","向警方举报"],"lines":[["Who *turned* him *in*?","谁举报了他？"],["Someone recognized him on TV.","有人在电视上认出了他。"]]},
      {"scene":"rental","meaning":["return rented property","归还租用物品"],"lines":[["Where do I *turn in* the keys?","钥匙交到哪儿？"],["At the return counter.","交到还车柜台。"]]},
      {"scene":"stadium","meaning":["deliver a performance","交出比赛表现"],"lines":[["How was the rookie?","那个新人怎么样？"],["She *turned in* a solid performance.","她表现得很稳。"]],"pattern":"turn in a performance"}
    ]},
  {"term":"turn on","ipa":["tɝːn ˈɑːn","tɜːn ˈɒn"],"rule":["Notice the object. “Turn it on” starts a device. “Turn me on to it” introduces me to something.","打开设备说 turn it on。给我介绍新爱好用 turn me on to 后接事物，别漏掉 to。"],
    "uses": [
      {"scene":"bathroom","meaning":["start a device","开启设备"],"lines":[["Could you *turn on* the fan?","能打开排风扇吗？"],["It's the switch on the left.","开关在左边。"]]},
      {"scene":"concert","meaning":["introduce someone to an interest","带人入坑"],"pattern":"turn someone on to something","lines":[["Who *turned* you *on* to jazz?","谁带你入坑爵士乐的？"],["My high school band teacher.","我高中乐队老师。"]]},
      {"scene":"meeting","meaning":["suddenly become hostile","突然倒戈"],"lines":[["I thought the team supported her.","我以为团队挺她。"],["They *turned on* her after the vote.","投票后他们就翻脸了。"]]},
      {"scene":"realty","meaning":["depend on a condition","取决于条件"],"lines":[["What will decide the sale?","成交与否看什么？"],["It all *turns on* the inspection.","全看验房结果。"]]},
      {"scene":"stadium","meaning":["suddenly play much better","突然发力"],"lines":[["How did they catch up?","他们怎么追上来的？"],["They really *turned* it *on* in the fourth quarter.","他们第四节突然发力了。"]],"pattern":"turn it on"}
    ]},
  {"term":"turn off","ipa":["tɝːn ˈɔːf","tɜːn ˈɒf"],"rule":["Road directions use “turn off” with a road name. In opinions it can mean losing interest.","指路时说从某条路拐出去，谈感受时可能是让人倒胃口。"],
    "uses": [
      {"scene":"kitchen","meaning":["switch off","关掉"],"lines":[["Did you *turn off* the oven?","烤箱关了吗？"],["Yep, I checked twice.","关了，确认了两遍。"]]},
      {"scene":"street","meaning":["leave a road","拐离主路"],"lines":[["Where do we *turn off* Main Street?","我们在哪儿拐出主街？"],["At the gas station.","加油站那里。"]]},
      {"scene":"mall","meaning":["discourage interest","让人失去兴趣"],"lines":[["Why didn't you buy it?","你怎么没买？"],["The pushy sales pitch *turned* me *off*.","推销得太凶，让我没了兴趣。"]]},
      {"scene":"bathroom","meaning":["stop the water","关水"],"lines":[["Is the faucet still running?","水龙头还开着吗？"],["I *turned* it *off*.","我已经关了。"]]}
    ]},
  {"term":"put off","ipa":["pʊt ˈɔːf","pʊt ˈɒf"],"rule":["To delay an activity, use a noun or an -ing form. “Put me off” can describe a negative reaction.","推迟做某事常接动名词，put me off 也能表示让我反感。"],
    "uses": [
      {"scene":"dental","meaning":["postpone an activity","推迟某事"],"lines":[["I keep *putting off* making an appointment.","我一直拖着没预约。"],["Want me to remind you tomorrow?","要我明天提醒你吗？"]]},
      {"scene":"bistro","meaning":["make something unappealing","让人打退堂鼓"],"lines":[["Did you try the soup?","你尝那汤了吗？"],["The smell *put* me *off*.","那股味儿让我没了胃口。"]]},
      {"scene":"office","meaning":["keep someone waiting with excuses","找借口拖着不办"],"lines":[["Did you get a straight answer?","你得到明确答复了吗？"],["They keep *putting* me *off*.","他们一直拖着不给我答复。"]]},
      {"scene":"concert","meaning":["discourage someone from attending","使人打消参加的念头"],"lines":[["Did the ticket price *put* you *off* going?","票价让你不想去了吗？"],["Yeah, that's way too much.","对，太贵了。"]]}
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
      {"scene":"study","meaning":["divide into smaller sessions","分成几段"],"lines":[["Three hours without a break?","连续三小时不休息？"],["Let's *break* it *up* into shorter sessions.","咱们分成几段吧。"]]},
      {"scene":"park","meaning":["disperse","散去"],"lines":[["Is the crowd still there?","人群还在吗？"],["It's starting to *break up*.","开始散了。"]]}
    ]},
  {"term":"bring up","ipa":["brɪŋ ˈʌp"],"rule":["“Bring it up” raises a topic. “Bring someone up” can describe raising a child.","提起一件事说 bring it up，谈到孩子时也能指抚养长大。"],
    "uses": [
      {"scene":"meeting","meaning":["mention a topic","提起话题"],"lines":[["Should I *bring up* the budget?","我要提预算的事吗？"],["Wait until everyone gets here.","等人到齐再说。"]]},
      {"scene":"familymeal","meaning":["raise a child","抚养长大"],"lines":[["Who *brought* you *up*?","你是谁带大的？"],["My grandparents.","我爷爷奶奶。"]]},
      {"scene":"electronics","meaning":["display on a screen","调出界面"],"lines":[["Can you *bring up* the settings?","能把设置页调出来吗？"],["Here you go.","好了。"]]},
      {"scene":"reception","meaning":["carry upstairs","送到楼上"],"lines":[["Your lunch is in the lobby.","你的午饭在大堂。"],["Could you *bring* it *up* to the third floor?","能帮我送到三楼吗？"]]},
      {"scene":"baby","meaning":["cause food to come back up","吐出食物"],"lines":[["Why the clean shirt?","怎么换衣服了？"],["The baby *brought up* some milk.","宝宝吐奶了。"]]}
    ]},
  {"term":"bring back","ipa":["brɪŋ ˈbæk"],"rule":["This can describe the return of a physical object, a memory or a discontinued item.","既能带回实物，也能勾起回忆，还能让停供的东西回归。"],
    "uses": [
      {"scene":"market","meaning":["fetch on the way back","回来时捎上"],"lines":[["Can you *bring back* some ice?","回来时能带点冰吗？"],["One bag or two?","要一袋还是两袋？"]]},
      {"scene":"museum","meaning":["evoke memories","勾起回忆"],"lines":[["You know this toy?","你认识这玩具？"],["Wow, that *brings back* memories.","哇，满满的回忆。"]]},
      {"scene":"dessert","meaning":["reintroduce","恢复供应"],"lines":[["Is the peach shake gone for good?","桃子奶昔以后都没了吗？"],["They're *bringing* it *back* this summer.","今年夏天会重新上架。"]]},
      {"scene":"library","meaning":["return a borrowed item","归还借物"],"lines":[["When should I *bring* this *back*?","什么时候还这个？"],["Next Thursday.","下周四。"]]}
    ]},
  {"term":"give up","ipa":["ɡɪv ˈʌp"],"rule":["Use -ing for a habit you quit. “Give up on” names the person or plan you lose hope in.","戒掉习惯常接动名词，放弃对某人或计划的希望用 give up on。"],
    "uses": [
      {"scene":"gym","meaning":["stop trying","放弃尝试"],"lines":[["I can't do another rep.","我一个都做不动了。"],["It's okay to rest. You don't have to *give up*.","休息一下没关系，不用放弃。"]]},
      {"scene":"cafe","meaning":["quit a habit","戒掉习惯"],"lines":[["The usual latte?","还是照旧喝拿铁？"],["I *gave up* drinking coffee at night.","我已经戒掉晚上喝咖啡的习惯了。"]]},
      {"scene":"station","meaning":["surrender a seat","让出座位"],"lines":[["Where did you sit?","你坐哪儿了？"],["I *gave up* my seat to a dad with a baby.","我把座位让给了抱娃的爸爸。"]]},
      {"scene":"rehab","meaning":["lose hope in someone","对某人失去信心"],"pattern":"give up on","lines":[["Thanks for not *giving up* on me.","谢谢你没有放弃我。"],["Look how far you've come.","看看你进步了多少。"]]},
      {"scene":"moving","meaning":["relinquish a lease","放弃租住"],"lines":[["Are you keeping your apartment?","还留着原来的公寓吗？"],["We *gave* it *up* last month.","上个月就退租了。"]]}
    ]},
  {"term":"give away","ipa":["ɡɪv əˈweɪ"],"rule":["Give an object away for free, or give away a detail you meant to keep secret.","送出去的可以是物品，也可以是无意间泄露的信息。"],
    "uses": [
      {"scene":"moving","meaning":["donate for free","免费送人"],"lines":[["Are you selling that desk?","你要卖那张桌子吗？"],["We're *giving* it *away*.","我们免费送。"]]},
      {"scene":"cinema","meaning":["reveal a secret","泄露秘密"],"lines":[["Who was the killer?","凶手是谁？"],["I'm not *giving away* the ending!","我才不剧透结局呢！"]]},
      {"scene":"interview","meaning":["betray someone's feelings","暴露真实感受"],"lines":[["Could you tell I was nervous?","你看得出我紧张吗？"],["Your shaking hands *gave* you *away*.","你发抖的手出卖了你。"]]},
      {"scene":"stadium","meaning":["concede an advantage","丢掉优势"],"lines":[["Wasn't it three to zero?","刚才不是三比零吗？"],["We *gave away* the lead.","我们把领先优势丢了。"]]},
      {"scene":"familymeal","meaning":["escort a bride down the aisle","陪新娘走过婚礼通道"],"lines":[["Who *gave* you *away* at your wedding?","婚礼上谁陪你走过红毯？"],["My mom did.","我妈妈。"]]}
    ]},
  {"term":"take over","ipa":["teɪk ˈoʊvɚ","teɪk ˈəʊvə"],"rule":["“Take over from” names the previous person in charge. A thing that takes over can dominate a space.","接替某人用 take over from，事物也能占据整个空间。"],
    "uses": [
      {"scene":"kitchenpro","meaning":["take someone's place","接手工作"],"lines":[["Can you *take over* for a minute?","能替我顶一会儿吗？"],["Sure, I'll watch the grill.","好，烤架我盯着。"]]},
      {"scene":"office","meaning":["gain control of a company","收购公司"],"lines":[["Who *took over* the business?","谁收购了这家公司？"],["A firm in Denver.","丹佛的一家公司。"]]},
      {"scene":"backyard","meaning":["spread throughout","占满地盘"],"lines":[["Where'd the flowers go?","花都去哪儿了？"],["The mint *took over* the garden.","薄荷长得满园都是。"]]},
      {"scene":"studio","meaning":["dominate an activity","占据主导"],"lines":[["Do you still shoot film?","你还拍胶片吗？"],["Digital *took over* years ago.","数码摄影好多年前就占了主流。"]]},
      {"scene":"meeting","meaning":["dominate a conversation","主导谈话"],"lines":[["Did anyone else get to speak?","其他人有机会发言吗？"],["One guy *took over* the whole discussion.","一个人把整场讨论都包了。"]]}
    ]},
  {"term":"take back","ipa":["teɪk ˈbæk"],"rule":["Use “take it back” to return an item or retract words. A memory can take you back in time.","退货和收回说过的话都能用 take it back，回忆则把人带回过去。"],
    "uses": [
      {"scene":"clothing","meaning":["return a purchase","退货"],"lines":[["The zipper's broken.","拉链坏了。"],["Let's *take* it *back* to the store.","拿回店里退吧。"]]},
      {"scene":"dorm","meaning":["retract a remark","收回说的话"],"lines":[["You said I never help.","你说我从不帮忙。"],["I *take* it *back*. That wasn't fair.","我收回那句话，刚才说得不公平。"]]},
      {"scene":"concert","meaning":["remind someone of the past","使人回想起过去"],"lines":[["Remember this band?","记得这支乐队吗？"],["This *takes* me *back* to high school.","这让我想起高中时代。"]]},
      {"scene":"park","meaning":["reconcile with a partner","接受复合"],"lines":[["Did she *take* him *back*?","她跟他复合了吗？"],["No, they're just friends now.","没，他们现在只是朋友。"]]},
      {"scene":"rental","meaning":["transport someone back","把人送回去"],"lines":[["Can the shuttle *take* us *back* to the terminal?","班车能把我们送回航站楼吗？"],["Yes, it leaves in five.","能，五分钟后发车。"]]}
    ]},
  {"term":"go off","ipa":["ɡoʊ ˈɔːf","ɡəʊ ˈɒf"],"rule":["An alarm goes off when it starts ringing. A light goes off when it stops shining.","闹钟 go off 是响了，灯 go off 却是灭了。"],
    "uses": [
      {"scene":"bedroom","meaning":["start ringing","闹钟响起"],"lines":[["Did your alarm *go off*?","你闹钟响了吗？"],["At six. I slept right through it.","六点响的，我完全没听到。"]]},
      {"scene":"garage","meaning":["stop shining","灯熄灭"],"lines":[["Why are we in the dark?","怎么一片漆黑？"],["The lights just *went off*.","灯突然灭了。"]]},
      {"scene":"pub","meaning":["lash out at someone","冲人发火"],"pattern":"go off on","lines":[["Why'd he leave?","他怎么走了？"],["His buddy *went off* on him.","他朋友冲他发了一通火。"]]},
      {"scene":"fair","meaning":["happen as planned","活动顺利举行"],"pattern":"go off without a hitch","lines":[["How was the parade?","游行办得怎么样？"],["It *went off* without a hitch.","一切顺利，一点岔子都没出。"]]},
      {"scene":"concert","meaning":["make a sudden loud sound","突然发出巨响"],"lines":[["What was that bang?","刚才什么响了一声？"],["Fireworks *went off* outside.","外面放烟花了。"]]}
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
      {"scene":"homes","meaning":["visit someone nearby","过去串门"],"lines":[["Where are the kids?","孩子们呢？"],["They *went over* to the neighbors' house.","去邻居家了。"]]},
      {"scene":"trail","meaning":["cross a structure","从上面越过"],"lines":[["Does the trail *go over* that bridge?","这条步道过那座桥吗？"],["Yes, then it turns left.","对，过桥再左转。"]]}
    ]},
  {"term":"get back","ipa":["ɡet ˈbæk"],"rule":["“Get back to” can mean reply later. “Get back at” means take revenge.","回头回复某人用 get back to，报复某人用 get back at。"],
    "uses": [
      {"scene":"hotel","meaning":["return to a place","返回某地"],"lines":[["When did you *get back*?","你什么时候回来的？"],["Just before midnight.","快午夜的时候。"]]},
      {"scene":"reception","meaning":["reply later","稍后回复"],"pattern":"get back to","lines":[["Can I *get back* to you this afternoon?","我下午再答复你行吗？"],["Sure, there's no rush.","行，不着急。"]]},
      {"scene":"parcels","meaning":["recover a possession","拿回物品"],"lines":[["Did you *get* your passport *back*?","护照拿回来了吗？"],["It arrived this morning.","今天早上寄到了。"]]},
      {"scene":"kids","meaning":["retaliate","报复"],"pattern":"get back at","lines":[["Why'd you hide his toy?","你干吗藏他玩具？"],["I wanted to *get back* at him for hiding mine.","他藏了我的，我想报复他。"]]},
      {"scene":"study","meaning":["resume an activity","重新开始做某事"],"lines":[["Break's over.","休息结束了。"],["Time to *get back* to work.","该回去干活了。"]]}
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
      {"scene":"defense","meaning":["be communicated clearly","意思传达到位"],"lines":[["Did my main point *come across*?","我的核心观点讲清楚了吗？"],["Yes, the chart helped.","清楚了，那张图很有用。"]]},
      {"scene":"station","meaning":["travel across","横穿过来"],"lines":[["Where should I meet you?","我在哪儿见你？"],["*Come across* the footbridge.","从人行天桥那头过来吧。"]]}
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
      {"scene":"fair","meaning":["recur periodically","定期再次到来"],"lines":[["Is the fair back already?","集市又来了？"],["It *comes around* every spring.","每年春天都有。"]]},
      {"scene":"street","meaning":["appear around a corner","从拐角出现"],"lines":[["Is that our bus?","那是我们的公交车吗？"],["It's just *coming around* the corner.","它刚从拐角开过来。"]]}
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
      {"scene":"dorm","meaning":["take care of someone","照应某人"],"lines":[["Thanks for *looking out for* my little brother.","谢谢你照顾我弟弟。"],["We look out for each other here.","我们在这儿互相照应。"]]},
      {"scene":"mall","meaning":["watch for a deal","留心优惠"],"lines":[["Let me know if these go on sale.","这些打折了告诉我。"],["I'll *look out for* a deal.","我会留意优惠。"]]}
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
      {"scene":"bedroom","meaning":["fall asleep from exhaustion","累得倒头就睡"],"lines":[["Did you finish the movie?","电影看完了吗？"],["I was so tired I *passed out* on the couch.","我太累了，在沙发上倒头就睡。"]]},
      {"scene":"dininghall","meaning":["hand out portions","分发食物"],"lines":[["Who’s *passing out* the lunches?","谁在发午餐？"],["The volunteers by the door.","门口的志愿者。"]]}
    ]},
  {"term":"show up","ipa":["ʃoʊ ˈʌp","ʃəʊ ˈʌp"],"rule":["With a person it often means arrive. With information it means appear. “Show someone up” can mean embarrass them.","人作主语常指到场，信息作主语常指显示出来，show someone up 却可能让人难堪。"],
    "uses": [
      {"scene":"diner","meaning":["arrive at a meeting","赴约到场"],"lines":[["Did your date *show up*?","约会对象来了吗？"],["Twenty minutes late.","迟到了二十分钟。"]]},
      {"scene":"bank","meaning":["appear in a record","显示在记录上"],"lines":[["Has the refund *shown up* yet?","退款到账了吗？"],["It's still pending.","还在处理中。"]]},
      {"scene":"meeting","meaning":["embarrass by outperforming","让人相形见绌"],"lines":[["Did you mean to *show* me *up* in there?","你刚才是故意让我难堪吗？"],["No, I thought you wanted help.","没有，我以为你需要帮忙。"]]},
      {"scene":"rehab","meaning":["be there in support","给予实际支持"],"pattern":"show up for","lines":[["Thanks for *showing up* for me.","谢谢你在我需要的时候陪着我。"],["You'd do the same for me.","换成你也会这么做。"]]},
      {"scene":"laundry","meaning":["become visible","显现出来"],"lines":[["Will the stain *show up* in daylight?","日光下能看见这块污渍吗？"],["Only if you look closely.","得仔细看才行。"]]}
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
    ]},
  {"term":"get in","ipa":["ɡet ˈɪn"],"rule":["A train gets in when it arrives. A passenger gets in a car.","火车作主语通常指到站，人接 car 则是上车。"],
    "uses": [
      {"scene":"station","meaning":["arrive at a station","到站"],"lines":[["When does your train *get in*?","你的火车几点到？"],["At six, on track three.","六点，三号站台。"]]},
      {"scene":"rental","meaning":["enter a car","坐进车里"],"lines":[["Which side should I *get in* on?","我从哪边上车？"],["The passenger side.","副驾驶那边。"]]},
      {"scene":"campus","meaning":["win admission","被录取"],"lines":[["Did you hear back from State yet?","州立大学回信了吗？"],["I *got in*!","我被录取了！"]]},
      {"scene":"dental","meaning":["secure an appointment","约上门诊"],"lines":[["Can you *get* me *in* today?","今天能给我安排个号吗？"],["There's a slot at four.","四点有个空位。"]]},
      {"scene":"gym","meaning":["fit in an activity","抽空完成"],"lines":[["Have time before work?","上班前有空吗？"],["I can *get* a quick workout *in*.","我能挤出时间练一会儿。"]]},
      {"scene":"office","meaning":["submit on time","按时交上"],"lines":[["Did you *get* the report *in*?","报告赶上交了吗？"],["With a minute to spare.","就差一分钟。"]]}
    ]},
  {"term":"get out","ipa":["ɡet ˈaʊt"],"rule":["Add of before a car or an obligation. Leave it off when news spreads.","下车或摆脱任务时接 of，消息传出去就不用。"],
    "uses": [
      {"scene":"parking","meaning":["leave a vehicle","下车"],"lines":[["Can I *get out* here?","我能在这儿下吗？"],["Let me pull closer to the curb.","我再靠边一点。"]]},
      {"scene":"office","meaning":["avoid an obligation","设法推掉"],"lines":[["How did you *get out* of that meeting?","你怎么躲过那场会的？"],["I had a client call.","我有个客户电话。"]],"pattern":"get out of something"},
      {"scene":"studio","meaning":["become public","消息泄露"],"lines":[["How did the news *get out*?","消息怎么传出去的？"],["Someone posted the photos.","有人发了照片。"]]},
      {"scene":"laundromat","meaning":["remove a stain","去除污渍"],"lines":[["Can you *get* this ink *out*?","能把这墨迹洗掉吗？"],["I'll give it a shot.","我试试看。"]]},
      {"scene":"park","meaning":["spend time outside","出门活动"],"lines":[["Working from home again?","又在家办公？"],["Yeah, I need to *get out* more.","对，得多出来走走。"]]},
      {"scene":"classroom","meaning":["finish school","放学"],"lines":[["When do you *get out* of class?","你几点下课？"],["Just after three.","三点刚过。"]]}
    ]},
  {"term":"get up","ipa":["ɡet ˈʌp"],"rule":["You can wake up and still stay in bed. Getting up is the next step.","醒了可以继续躺着，get up 才是起身。"],
    "uses": [
      {"scene":"bedroom","meaning":["leave bed","起床"],"lines":[["What time did you *get up*?","你几点起床的？"],["Seven, but I was awake at six.","七点，不过六点就醒了。"]]},
      {"scene":"subway","meaning":["stand up from a seat","从座位起身"],"lines":[["Why'd you *get up*?","你怎么站起来了？"],["My stop's next.","下站我下车。"]]},
      {"scene":"ski","meaning":["regain your footing","摔倒后爬起来"],"lines":[["Need a hand *getting up*?","要拉你起来吗？"],["Thanks, I can manage.","谢谢，我自己能起来。"]]},
      {"scene":"trail","meaning":["climb to a higher spot","爬到高处"],"lines":[["How do we *get up* there?","那上面怎么爬上去？"],["Take the steps on the left.","走左边的台阶。"]]},
      {"scene":"kids","meaning":["wake someone and get them moving","叫人起床"],"lines":[["Can you *get* the kids *up*?","你能叫孩子们起床吗？"],["I'll go knock.","我去敲门。"]]}
    ]},
  {"term":"get around","ipa":["ɡet əˈraʊnd"],"rule":["People travel, news spreads and a workaround gets past an obstacle.","人可以四处走动，消息会传开，遇到障碍也能想办法绕过。"],
    "uses": [
      {"scene":"street","meaning":["travel locally","在市内出行"],"lines":[["How do you *get around* without a car?","没有车你平时怎么出行？"],["Mostly by bus.","主要坐公交。"]]},
      {"scene":"construction","meaning":["go around a barrier","绕过障碍"],"lines":[["How do we *get around* the road closure?","封路了怎么绕过去？"],["Take Oak Street.","走橡树街。"]]},
      {"scene":"meeting","meaning":["find a workaround","想办法克服限制"],"lines":[["Can we *get around* the space issue?","场地不够有办法吗？"],["Let's run two sessions.","分两场办吧。"]]},
      {"scene":"dorm","meaning":["spread by word of mouth","消息传开"],"lines":[["You know already?","你已经知道了？"],["Word *gets around* fast here.","这儿消息传得快。"]]},
      {"scene":"garage","meaning":["finally find time","终于抽空做"],"lines":[["Did you fix the shelf?","架子修了吗？"],["I finally *got around* to it.","终于腾出手修了。"]],"pattern":"get around to something"}
    ]},
  {"term":"get by","ipa":["ɡet ˈbaɪ"],"rule":["Use on for income and with for resources. Both suggest having just enough.","靠收入过日子常接 on，靠现有条件凑合常接 with。"],
    "uses": [
      {"scene":"bank","meaning":["manage on limited income","靠有限收入过活"],"lines":[["Can you *get by* on one paycheck?","靠一份工资够生活吗？"],["If we cut back a little.","省着点就够。"]]},
      {"scene":"camping","meaning":["manage with limited gear","装备凑合够用"],"lines":[["Do we need another cooler?","还要一个冷藏箱吗？"],["We'll *get by* with one.","一个就能凑合。"]]},
      {"scene":"market","meaning":["squeeze past","借过"],"lines":[["Excuse me, can I *get by*?","不好意思，能让我过一下吗？"],["I'll move my cart.","我挪一下购物车。"]]},
      {"scene":"campus","meaning":["manage basic communication","应付日常交流"],"lines":[["How's your English?","你英语怎么样？"],["I can *get by* in most situations.","大多数场合能应付。"]]}
    ]},
  {"term":"get along with","ipa":["ɡet əˈlɔːŋ wɪð","ɡet əˈlɒŋ wɪð"],"rule":["Get along with describes a relationship. Go along with means agree to a plan.","这里问相处得如何，顺着别人的提议则用 go along with。"],
    "uses": [
      {"scene":"dorm","meaning":["live together harmoniously","和室友相处"],"lines":[["Do you *get along with* your roommate?","跟室友处得来吗？"],["We even cook together.","我们还一起做饭呢。"]]},
      {"scene":"interview","meaning":["work well with different people","与不同的人共事"],"lines":[["Who do you work best with?","你最适合跟谁共事？"],["I *get along with* a pretty wide range of people.","我跟各种人都合得来。"]]},
      {"scene":"vet","meaning":["be friendly toward other animals","和别的动物合得来"],"lines":[["Does she *get along with* cats?","它能跟猫和平相处吗？"],["Only the quiet ones.","只跟安静的猫合得来。"]]}
    ]},
  {"term":"get into","ipa":["ɡet ˈɪntuː"],"rule":["Check what follows into. It might be a place, an interest or a difficult situation.","看 into 后面接的是地方、爱好还是麻烦。"],
    "uses": [
      {"scene":"realty","meaning":["gain entry","进入房屋"],"lines":[["How do we *get into* the building?","这楼怎么进去？"],["Buzz apartment six.","按六号房的门铃。"]]},
      {"scene":"studio","meaning":["develop an interest","开始喜欢"],"lines":[["How did you *get into* photography?","你怎么喜欢上摄影的？"],["My aunt lent me a camera.","我阿姨借了台相机给我。"]]},
      {"scene":"pub","meaning":["discuss in depth","深入谈论"],"lines":[["What happened at work?","单位出什么事了？"],["I'd rather not *get into* it here.","我不想在这儿细说。"]]},
      {"scene":"clothing","meaning":["fit into clothes","穿得下"],"lines":[["Can you still *get into* those jeans?","那条牛仔裤你还穿得下吗？"],["Just barely.","勉强能穿上。"]]},
      {"scene":"kids","meaning":["get involved in trouble","惹上麻烦"],"lines":[["Did you *get into* trouble?","你惹麻烦了吗？"],["Just a warning this time.","这回只被警告了。"]],"pattern":"get into trouble"}
    ]},
  {"term":"get together","ipa":["ɡet təˈɡeðɚ","ɡet təˈɡeðə"],"rule":["People get together. You can also get things together before leaving.","人聚在一起，东西则可以在出门前收拾到一起。"],
    "uses": [
      {"scene":"cafe","meaning":["meet socially","约着聚聚"],"lines":[["Want to *get together* this weekend?","周末想聚聚吗？"],["Brunch on Sunday?","周日吃早午餐？"]]},
      {"scene":"study","meaning":["gather materials","备齐资料"],"lines":[["What are you doing tonight?","今晚忙什么？"],["I'm *getting* my application materials *together*.","在准备申请材料。"]]},
      {"scene":"familymeal","meaning":["become a couple","开始交往"],"lines":[["When did you two *get together*?","你俩什么时候在一起的？"],["Our senior year.","大四那年。"]]},
      {"scene":"community","meaning":["organize a group","召集人手"],"lines":[["Can you *get* a team *together*?","能凑支队伍吗？"],["I'll ask around.","我去问问。"]]},
      {"scene":"defense","meaning":["compose yourself","稳住情绪"],"lines":[["Ready to go in?","准备进去了吗？"],["Give me a second to *get* it *together*.","给我一点时间调整一下。"]],"pattern":"get it together"},
      {"scene":"entryway","meaning":["pack belongings","收拾随身物品"],"lines":[["Are we leaving now?","现在走吗？"],["Let me *get* my stuff *together*.","我收拾一下东西。"]]}
    ]},
  {"term":"take up","ipa":["teɪk ˈʌp"],"rule":["A hobby follows take up. Space and time can be taken up by things.","接爱好指开始学，接空间或时间指占用。"],
    "uses": [
      {"scene":"pool","meaning":["start a hobby","开始学一项爱好"],"lines":[["When did you *take up* swimming?","什么时候开始学游泳的？"],["Last summer.","去年夏天。"]]},
      {"scene":"furniture","meaning":["occupy space","占地方"],"lines":[["Will this couch fit?","沙发放得下吗？"],["It'll *take up* the whole room.","会把整个房间占满。"]]},
      {"scene":"office","meaning":["consume time","占时间"],"lines":[["I won't *take up* much of your time.","不会占你太多时间。"],["I've got five minutes.","我有五分钟。"]]},
      {"scene":"clothing","meaning":["shorten a hem","改短下摆"],"lines":[["Can you *take* these pants *up* an inch?","能把这条裤子改短一英寸吗？"],["Try them on with your shoes.","穿上鞋试试。"]]},
      {"scene":"cityhall","meaning":["raise an issue with someone","找人交涉"],"lines":[["Who handles noise complaints?","噪声投诉找谁？"],["*Take* it *up* with the building manager.","找物业经理谈谈。"]],"pattern":"take it up with someone"},
      {"scene":"cafe","meaning":["accept an offer","接受好意"],"lines":[["Still want that ride?","还想搭车吗？"],["I'll *take* you *up* on that.","那我就不客气了。"]],"pattern":"take someone up on an offer"}
    ]},
  {"term":"take on","ipa":["teɪk ˈɑːn","teɪk ˈɒn"],"rule":["With a project it means accept responsibility. With a rival it means compete.","接项目是承担，接对手是迎战。"],
    "uses": [
      {"scene":"meeting","meaning":["accept responsibility","承接任务"],"lines":[["Can you *take on* another project?","还能再接个项目吗？"],["Only after Friday.","周五之后才行。"]]},
      {"scene":"warehouse","meaning":["hire staff","招人"],"lines":[["Are you *taking on* extra staff?","你们还招人吗？"],["For the night shift.","夜班在招。"]]},
      {"scene":"stadium","meaning":["face an opponent","迎战"],"lines":[["Who are we *taking on* tonight?","今晚咱们对阵谁？"],["Last year's champs.","去年的冠军。"]]},
      {"scene":"studio","meaning":["acquire a quality","呈现新特点"],"lines":[["Why use that filter?","为什么用那个滤镜？"],["The sky *takes on* a warmer tone.","天空会呈现更暖的色调。"]]},
      {"scene":"rental","meaning":["assume a cost","承担费用"],"lines":[["Who'll *take on* the extra cost?","额外费用谁来承担？"],["We'll split it.","我们平摊。"]]}
    ]},
  {"term":"take in","ipa":["teɪk ˈɪn"],"rule":["Take it in can mean absorb information. Be taken in often means be fooled.","主动说 take it in 常指消化信息，被动说 be taken in 常指上当。"],
    "uses": [
      {"scene":"professor","meaning":["absorb information","消化信息"],"lines":[["Any questions?","有问题吗？"],["That's a lot to *take in*.","信息量好大，得消化一下。"]]},
      {"scene":"balcony","meaning":["enjoy a view","欣赏景色"],"lines":[["Want a chair?","要椅子吗？"],["I'm just *taking in* the view.","我就看看风景。"]]},
      {"scene":"clothing","meaning":["make clothes narrower","改瘦衣服"],"lines":[["Can you *take* the waist *in*?","能收一下腰吗？"],["About an inch?","收一英寸左右？"]]},
      {"scene":"vet","meaning":["provide shelter","收留"],"lines":[["Where did you find this kitten?","哪里捡到的小猫？"],["We *took* her *in* during the storm.","暴风雨那天收留了它。"]]},
      {"scene":"police","meaning":["be deceived","上当受骗"],"lines":[["Did it look real?","看着像真的吗？"],["I was completely *taken in*.","我完全上当了。"]]},
      {"scene":"fair","meaning":["earn in sales","营业收入达到"],"lines":[["Busy day?","今天忙吗？"],["We *took in* over a thousand dollars.","营业额有一千多美元。"]]}
    ]},
  {"term":"take away","ipa":["teɪk əˈweɪ"],"rule":["In the US, order food to go. Asking a server to take it away can mean clear the plate.","在美国点外带常说 to go，请服务员 take it away 可能是在请人撤盘。"],
    "uses": [
      {"scene":"diner","meaning":["clear a plate","撤盘"],"lines":[["Can I *take* this *away*?","这个可以撤了吗？"],["I'm still working on it.","我还没吃完。"]]},
      {"scene":"classroom","meaning":["subtract","做减法"],"lines":[["If you *take away* six from ten, what do you get?","十减六等于几？"],["Four.","四。"]]},
      {"scene":"conference","meaning":["learn a lesson","收获心得"],"lines":[["What did you *take away* from the talk?","听完有什么收获？"],["Ask better questions.","提问要更有针对性。"]]},
      {"scene":"kids","meaning":["confiscate","没收"],"lines":[["Why no tablet?","怎么没用平板？"],["Dad *took* it *away* for the weekend.","爸爸把它没收了，周末不能用。"]]},
      {"scene":"museum","meaning":["detract from","削弱效果"],"lines":[["Should we add a label here?","这儿加个标签吗？"],["It might *take away* from the photo.","可能会影响照片的效果。"]]}
    ]},
  {"term":"take down","ipa":["teɪk ˈdaʊn"],"rule":["Write information down or remove something from a high position.","接信息多指记下来，接高处的物品多指取下。"],
    "uses": [
      {"scene":"reception","meaning":["write down","记录"],"lines":[["Can I *take down* your number?","能记一下你的号码吗？"],["I'll write it here.","我写在这儿吧。"]]},
      {"scene":"living","meaning":["remove from a wall","从墙上取下"],"lines":[["Why'd you *take down* the painting?","为什么把画摘了？"],["We're repainting.","准备重新刷墙。"]]},
      {"scene":"camping","meaning":["dismantle","拆掉"],"lines":[["Let's *take down* the tent.","咱们把帐篷拆了吧。"],["I'll pack the poles.","我收帐杆。"]]},
      {"scene":"studio","meaning":["remove an online post","撤下网上发布的内容"],"lines":[["Could you *take* that photo *down*?","能把那张照片删了吗？"],["Of course. Sorry.","当然，抱歉。"]]},
      {"scene":"stadium","meaning":["defeat a rival","击败对手"],"lines":[["Who won?","谁赢了？"],["We *took down* the top seed.","我们击败了头号种子。"]]}
    ]},
  {"term":"take after","ipa":["teɪk ˈæftɚ","teɪk ˈɑːftə"],"rule":["Name the relative after the phrase. Give a detail to show how you're alike.","后面直接接像的那位亲人，再说具体像在哪儿。"],
    "uses": [
      {"scene":"familymeal","meaning":["resemble a relative in looks","长相随家人"],"lines":[["She's got your eyes.","她眼睛像你。"],["She *takes after* her dad, actually.","其实她长得像爸爸。"]]},
      {"scene":"kids","meaning":["share a temperament","性格随家人"],"lines":[["He's so patient.","他真有耐心。"],["He *takes after* his grandma.","这一点随奶奶。"]]},
      {"scene":"concert","meaning":["share a family talent","才艺随家人"],"lines":[["Who does she *take after* musically?","她的音乐天赋随谁？"],["Her mom plays drums too.","她妈妈也打鼓。"]]}
    ]},
  {"term":"put down","ipa":["pʊt ˈdaʊn"],"rule":["A put-down is an insult. The verb can also mean set down or record.","名词 put-down 指挖苦，动词还可以指放下或记下。"],
    "uses": [
      {"scene":"kitchen","meaning":["set down","放下"],"lines":[["Where can I *put* this *down*?","这东西搁哪儿？"],["On the counter.","放台面上。"]]},
      {"scene":"dorm","meaning":["belittle","贬低"],"lines":[["Why won't you join them?","怎么不跟他们一起？"],["They keep *putting* me *down*.","他们总贬低我。"]]},
      {"scene":"realty","meaning":["pay a deposit","付订金"],"lines":[["Did you reserve the place?","那套房订了吗？"],["We *put down* a deposit yesterday.","昨天交了订金。"]]},
      {"scene":"community","meaning":["sign someone up","登记报名"],"lines":[["Need volunteers?","需要志愿者吗？"],["I'll *put* you *down* for Saturday.","我给你登记周六。"]]},
      {"scene":"baby","meaning":["settle a child to sleep","哄孩子入睡"],"lines":[["Keep it down, please.","麻烦小声点。"],["Did you just *put* the baby *down*?","你刚把宝宝哄睡吗？"]]},
      {"scene":"bookstore","meaning":["stop reading","停止阅读"],"lines":[["Was it good?","好看吗？"],["I couldn't *put* it *down*.","我读得停不下来。"]]}
    ]},
  {"term":"put away","ipa":["pʊt əˈweɪ"],"rule":["Put it away often means return it to storage. With money it means save.","物品用完收起来，钱则是存起来。"],
    "uses": [
      {"scene":"kitchen","meaning":["return to storage","收回原处"],"lines":[["Can you *put away* the dishes?","能把餐具收起来吗？"],["Once they're dry.","干了就收。"]]},
      {"scene":"bank","meaning":["save money","存钱"],"lines":[["How much do you *put away* each month?","每月存多少？"],["About two hundred.","大约两百美元。"]]},
      {"scene":"pizza","meaning":["eat a large amount","吃下很多"],"lines":[["Any slices left?","还剩披萨吗？"],["Sam *put away* half a pizza!","萨姆一个人吃了半个披萨！"]]},
      {"scene":"classroom","meaning":["stop using a device","收起设备"],"lines":[["Please *put* your phones *away*.","请把手机收起来。"],["Can I leave mine in my bag?","放包里行吗？"]]},
      {"scene":"stadium","meaning":["secure a win","锁定胜局"],"lines":[["What a shot!","这球漂亮！"],["That should *put* the game *away*.","这一球应该锁定胜局了。"]]}
    ]},
  {"term":"put out","ipa":["pʊt ˈaʊt"],"rule":["A fire goes out by itself. Someone puts it out.","火自己熄灭用 go out，人把火扑灭用 put it out。"],
    "uses": [
      {"scene":"firehouse","meaning":["extinguish","扑灭"],"lines":[["Is the fire out?","火灭了吗？"],["They *put* it *out* an hour ago.","一小时前就扑灭了。"]]},
      {"scene":"backyard","meaning":["set out for guests","摆出来供人取用"],"lines":[["Should I *put out* more chairs?","再摆几把椅子吗？"],["Two more, please.","再摆两把吧。"]]},
      {"scene":"lab","meaning":["release a publication","发布"],"lines":[["When did the lab *put out* the report?","实验室什么时候发布的报告？"],["Last night.","昨晚。"]]},
      {"scene":"hotel","meaning":["inconvenience someone","给人添麻烦"],"lines":[["I hope I'm not *putting* you *out*.","希望没给你添麻烦。"],["Not at all.","完全没有。"]]},
      {"scene":"hardware","meaning":["produce light or heat","发出光或热"],"lines":[["Does this heater work well?","这取暖器好用吗？"],["It *puts out* a lot of heat.","热量很足。"]]}
    ]},
  {"term":"put back","ipa":["pʊt ˈbæk"],"rule":["With an object, restore its position. With a date, move it later.","放回物品、推迟进度和把钟往回拨，都可以用这个短语。"],
    "uses": [
      {"scene":"market","meaning":["return to a shelf","放回货架"],"lines":[["Do we need two?","要两份吗？"],["Let's *put* one *back*.","放回去一份吧。"]]},
      {"scene":"mechanic","meaning":["reinstall","装回零件"],"lines":[["All done?","修好了吗？"],["I still need to *put* the cover *back* on.","还得把盖子装回去。"]]},
      {"scene":"construction","meaning":["delay completion","拖慢工期"],"lines":[["Did the rain affect the work?","下雨影响工程了吗？"],["It *put* us *back* a week.","工期拖了一周。"]]},
      {"scene":"living","meaning":["move a clock earlier","往回拨钟"],"lines":[["Is that clock fast?","那钟快了吗？"],["I'll *put* it *back* ten minutes.","我往回拨十分钟。"]]}
    ]},
  {"term":"put together","ipa":["pʊt təˈɡeðɚ","pʊt təˈɡeðə"],"rule":["With things, assemble parts. With people or information, organize them into a whole.","可以组装家具，也可以组织人手、整理材料。"],
    "uses": [
      {"scene":"furniture","meaning":["assemble furniture","组装家具"],"lines":[["Can you *put* this desk *together*?","能把这桌子装起来吗？"],["Where are the screws?","螺丝呢？"]]},
      {"scene":"office","meaning":["compile material","汇编材料"],"lines":[["Who *put together* the slides?","幻灯片谁整理的？"],["Our intern.","我们的实习生。"]]},
      {"scene":"kitchen","meaning":["prepare a quick meal","凑一顿饭"],"lines":[["Hungry?","饿了吗？"],["I can *put together* a quick lunch.","我可以简单做顿午饭。"]]},
      {"scene":"stadium","meaning":["organize a team","组建队伍"],"lines":[["Can we *put together* a team by Friday?","周五前能组个队吗？"],["We're two players short.","还差两名队员。"]]},
      {"scene":"police","meaning":["reconstruct events","串联线索"],"lines":[["How did you *put* it all *together*?","你怎么把线索串起来的？"],["The timestamps matched.","时间对上了。"]]}
    ]},
  {"term":"go on","ipa":["ɡoʊ ˈɑːn","ɡəʊ ˈɒn"],"rule":["What's going on asks about events. Go on by itself can encourage someone to continue.","问发生了什么用 what's going on，单说 go on 可以请对方接着说。"],
    "uses": [
      {"scene":"street","meaning":["happen","发生"],"lines":[["What's *going on* outside?","外面怎么了？"],["There's a parade.","有游行。"]]},
      {"scene":"meeting","meaning":["continue speaking","接着说"],"lines":[["Sorry, I interrupted you.","抱歉，打断你了。"],["Please *go on*.","请继续。"]]},
      {"scene":"concert","meaning":["take the stage","登台"],"lines":[["When do we *go on*?","我们什么时候上台？"],["Right after this band.","这支乐队演完就轮到我们。"]]},
      {"scene":"garage","meaning":["switch on automatically","自动亮起"],"lines":[["Did you flip the switch?","你按开关了吗？"],["No, the light *goes on* by itself.","没有，灯会自己亮。"]]},
      {"scene":"classroom","meaning":["talk at length","滔滔不绝"],"lines":[["Was the lecture long?","课讲得久吗？"],["He *went on* for two hours.","他一讲就是两小时。"]]},
      {"scene":"police","meaning":["have evidence to work with","有线索可循"],"lines":[["Any witnesses?","有目击者吗？"],["No, we don't have much to *go on*.","没有，线索不多。"]]}
    ]},
  {"term":"go out","ipa":["ɡoʊ ˈaʊt","ɡəʊ ˈaʊt"],"rule":["People go out for the evening. Lights and flames go out when they stop burning.","人可以出门，灯或火则会熄灭。"],
    "uses": [
      {"scene":"bistro","meaning":["dine away from home","外出吃饭"],"lines":[["Cooking tonight?","今晚做饭吗？"],["Let's *go out* for dinner.","出去吃吧。"]]},
      {"scene":"camping","meaning":["stop burning","火熄灭"],"lines":[["Why's it so cold?","怎么这么冷？"],["The fire *went out*.","火灭了。"]]},
      {"scene":"campus","meaning":["date someone","谈恋爱"],"lines":[["Are those two *going out*?","他俩在交往吗？"],["Since September.","从九月就开始了。"]]},
      {"scene":"warehouse","meaning":["be dispatched","发出货物"],"lines":[["Has my order shipped?","我的订单发货了吗？"],["It *went out* this morning.","今天早上发的。"]]},
      {"scene":"beach","meaning":["recede","退潮"],"lines":[["Where'd all this sand come from?","怎么露出这么多沙滩？"],["The tide's *going out*.","正在退潮。"]]},
      {"scene":"living","meaning":["lose power","断电"],"lines":[["Did the power *go out*?","停电了吗？"],["The whole block's dark.","整条街都黑了。"]]}
    ]},
  {"term":"go back","ipa":["ɡoʊ ˈbæk","ɡəʊ ˈbæk"],"rule":["Go back to a place, an earlier topic or an old routine.","可以回到某地，也可以回到话题或恢复原来的习惯。"],
    "uses": [
      {"scene":"airport","meaning":["return to a place","回到某地"],"lines":[["I left my wallet at security.","钱包落在安检处了。"],["Let's *go back*.","回去找吧。"]]},
      {"scene":"meeting","meaning":["revisit a topic","回到之前的话题"],"lines":[["Can we *go back* to your first point?","能回到你说的第一点吗？"],["About hiring?","招聘那点吗？"]]},
      {"scene":"museum","meaning":["date from a period","追溯到某个时期"],"lines":[["How old is this tradition?","这个传统有多久了？"],["It *goes back* centuries.","可以追溯到几个世纪前。"]]},
      {"scene":"pub","meaning":["know each other for years","相识已久"],"lines":[["Do you know Jess?","你认识杰丝吗？"],["We *go back* a long way.","我们认识好多年了。"]]},
      {"scene":"office","meaning":["break a promise","违背承诺"],"lines":[["You promised me Friday off.","你答应让我周五休息的。"],["I won't *go back* on my word.","我不会食言。"]],"pattern":"go back on your word"}
    ]},
  {"term":"go up","ipa":["ɡoʊ ˈʌp","ɡəʊ ˈʌp"],"rule":["Prices go up on their own. A seller puts them up or raises them.","自己上涨用 go up，商家主动提价可以说 raise prices。"],
    "uses": [
      {"scene":"fuel","meaning":["rise in price","涨价"],"lines":[["Gas *went up* again?","油价又涨了？"],["Ten cents a gallon.","每加仑涨了十美分。"]]},
      {"scene":"construction","meaning":["be under construction","正在兴建"],"lines":[["What's *going up* across the street?","街对面在盖什么？"],["A new library.","新图书馆。"]]},
      {"scene":"hotel","meaning":["travel upstairs","上楼"],"lines":[["Are you *going up*?","你上楼吗？"],["Yes, which floor?","对，你去几楼？"]]},
      {"scene":"classroom","meaning":["be raised","举起来"],"lines":[["Did anyone volunteer?","有人自告奋勇吗？"],["Three hands *went up*.","三个人举了手。"]]},
      {"scene":"conference","meaning":["become publicly available","上线公布"],"lines":[["When does the schedule *go up*?","日程什么时候公布？"],["Check the website tomorrow.","明天看官网吧。"]]},
      {"scene":"stadium","meaning":["face a competitor","与对手较量"],"lines":[["Who do we *go up* against next?","下场我们对谁？"],["Last year's runners-up.","去年的亚军。"]],"pattern":"go up against someone"}
    ]},
  {"term":"go down","ipa":["ɡoʊ ˈdaʊn","ɡəʊ ˈdaʊn"],"rule":["A price drops, a system fails or the sun sets. The subject is the clue.","价格下降、系统宕机和太阳落山都可以用 go down。"],
    "uses": [
      {"scene":"electronics","meaning":["stop functioning","系统瘫痪"],"lines":[["Why can't I log in?","怎么登录不了？"],["The server *went down*.","服务器宕机了。"]]},
      {"scene":"farmers","meaning":["fall in price","降价"],"lines":[["Will peaches *go down* in price?","桃子会降价吗？"],["Probably next week.","估计下周会。"]]},
      {"scene":"beach","meaning":["set below the horizon","太阳落山"],"lines":[["Let's stay till the sun *goes down*.","等太阳下山再走吧。"],["I'll grab a blanket.","我去拿条毯子。"]]},
      {"scene":"pub","meaning":["happen informally","发生某件事"],"lines":[["What *went down* last night?","昨晚出啥事了？"],["Two guys got into an argument.","两个人吵起来了。"]]},
      {"scene":"diner","meaning":["be easy to swallow","容易下咽"],"lines":[["How's the soup?","汤怎么样？"],["It *goes down* easier than toast.","比吐司好咽。"]]},
      {"scene":"stadium","meaning":["be remembered in history","载入史册"],"lines":[["What a comeback!","这逆转太精彩了！"],["That'll *go down* in history.","这会载入史册。"]],"pattern":"go down in history"}
    ]},
  {"term":"go away","ipa":["ɡoʊ əˈweɪ","ɡəʊ əˈweɪ"],"rule":["A direct command can sound harsh. A problem that goes away has disappeared.","直接命令人走开语气较冲，问题作主语时指消失。"],
    "uses": [
      {"scene":"hotel","meaning":["leave for a trip","外出度假"],"lines":[["Are you *going away* for the holidays?","假期要出去吗？"],["Just for a weekend.","只去个周末。"]]},
      {"scene":"kids","meaning":["tell someone to leave","叫人走开"],"lines":[["He told me to *go away*.","他叫我走开。"],["Give him a little space.","让他静一静吧。"]]},
      {"scene":"electronics","meaning":["disappear from view","提示消失"],"lines":[["Is the warning still there?","提示还在吗？"],["It *went away* after the restart.","重启后消失了。"]]},
      {"scene":"dental","meaning":["subside","疼痛消退"],"lines":[["Did the ache *go away*?","不疼了吗？"],["It came back last night.","昨晚又疼了。"]]}
    ]},
  {"term":"come in","ipa":["kʌm ˈɪn"],"rule":["Come in invites entry. Come in plus a color or size asks about available options.","单说是请进，接颜色或尺码是问有没有相应款式。"],
    "uses": [
      {"scene":"reception","meaning":["enter","进来"],"lines":[["Can I *come in*?","我能进来吗？"],["The door's open.","门开着呢。"]]},
      {"scene":"shoes","meaning":["be available in a variant","有某种款式"],"lines":[["Do these *come in* black?","这款有黑色吗？"],["Only in brown.","只有棕色。"]]},
      {"scene":"ski","meaning":["finish a race","名次排在"],"lines":[["How did you do?","比赛怎么样？"],["I *came in* third.","我得了第三。"]]},
      {"scene":"warehouse","meaning":["arrive in stock","到货"],"lines":[["Did the new chairs *come in*?","新椅子到了吗？"],["They're on the dock.","在卸货区。"]]},
      {"scene":"office","meaning":["become involved","开始发挥作用"],"lines":[["Who handles the design?","谁负责设计？"],["That's where I *come in*.","这就轮到我出场了。"]]}
    ]},
  {"term":"come back","ipa":["kʌm ˈbæk"],"rule":["Come back points toward the speaker or a shared place. Memories and styles can return too.","可以回到说话人这里，记忆和流行趋势也能回来。"],
    "uses": [
      {"scene":"salon","meaning":["return for another visit","再来光顾"],"lines":[["When should I *come back*?","我什么时候再来？"],["In about six weeks.","大约六周后。"]]},
      {"scene":"museum","meaning":["return to memory","回想起来"],"lines":[["Remember this photo?","记得这张照片吗？"],["It's all *coming back* to me.","我全想起来了。"]]},
      {"scene":"clothing","meaning":["return to fashion","重新流行"],"lines":[["Are flared jeans *coming back*?","喇叭裤又流行了？"],["They're everywhere.","到处都是。"]]},
      {"scene":"stadium","meaning":["recover from behind","落后后追上"],"lines":[["Weren't they down by ten?","他们不是落后十分吗？"],["They *came back* to win.","他们后来逆转赢了。"]]},
      {"scene":"imaging","meaning":["be returned as results","检查结果出来"],"lines":[["Have the results *come back*?","结果出来了吗？"],["I'm still waiting.","我还在等。"]]}
    ]},
  {"term":"come over","ipa":["kʌm ˈoʊvɚ","kʌm ˈəʊvə"],"rule":["Come over often means visit my place. A feeling can also come over you.","可以指过来做客，感觉作主语时指某种情绪突然涌上来。"],
    "uses": [
      {"scene":"homes","meaning":["visit someone's home","来家里坐坐"],"lines":[["Want to *come over* after work?","下班来我家吗？"],["I'll bring dessert.","我带甜点。"]]},
      {"scene":"dininghall","meaning":["walk over to someone","走到跟前"],"lines":[["How did you meet?","你俩怎么认识的？"],["She *came over* to our table.","她走到了我们这桌。"]]},
      {"scene":"defense","meaning":["experience a sudden feeling","突然涌起某种感觉"],"lines":[["Were you nervous?","你紧张吗？"],["A strange calm *came over* me.","我突然出奇地平静。"]]},
      {"scene":"familymeal","meaning":["act out of character","突然一反常态"],"lines":[["What *came over* you?","你刚才怎么了？"],["I lost my temper.","我没控制住脾气。"]],"pattern":"What came over you?"}
    ]},
  {"term":"come down","ipa":["kʌm ˈdaʊn"],"rule":["Prices fall, decorations are removed and decisions come down to a key point.","可以说降价、拆除，也可以用 come down to 引出关键因素。"],
    "uses": [
      {"scene":"realty","meaning":["drop in price","价格降低"],"lines":[["Has the rent *come down*?","租金降了吗？"],["By fifty a month.","每月降了五十。"]]},
      {"scene":"balcony","meaning":["move downstairs","下楼"],"lines":[["Dinner's ready!","饭好了！"],["I'm *coming down* now.","我这就下楼。"]]},
      {"scene":"community","meaning":["be taken down","拆除"],"lines":[["When do the decorations *come down*?","装饰什么时候撤？"],["After the parade.","游行之后。"]]},
      {"scene":"meeting","meaning":["depend on a deciding factor","归根结底取决于"],"lines":[["Why that supplier?","为什么选那家供应商？"],["It *came down* to cost.","说到底还是成本。"]],"pattern":"come down to something"},
      {"scene":"clinic","meaning":["start feeling ill","开始生病"],"lines":[["Why'd you leave early?","怎么早走了？"],["I think I'm *coming down* with something.","我好像要生病了。"]],"pattern":"come down with something"}
    ]},
  {"term":"come through","ipa":["kʌm ˈθruː"],"rule":["A message arrives, a person delivers on a promise and something becomes apparent.","消息能传过来，人能在关键时刻帮上忙，情感也能显露出来。"],
    "uses": [
      {"scene":"reception","meaning":["arrive electronically","消息发到"],"lines":[["Did my email *come through*?","邮件收到了吗？"],["Just got it.","刚收到。"]]},
      {"scene":"moving","meaning":["help when needed","关键时刻帮上忙"],"lines":[["Who lent you the truck?","谁借你的货车？"],["My cousin *came through* for us.","我表哥关键时刻帮了大忙。"]],"pattern":"come through for someone"},
      {"scene":"studio","meaning":["be clearly expressed","情感流露"],"lines":[["How did she sound in the interview?","她在采访里表现怎么样？"],["Her enthusiasm really *came through*.","听得出她特别热情。"]]},
      {"scene":"station","meaning":["pass through a place","途经"],"lines":[["Does the express *come through* here?","快车经过这里吗？"],["Yes, but it doesn't stop.","经过，但不停。"]]},
      {"scene":"bank","meaning":["be granted","获批"],"lines":[["Any news on the loan?","贷款有消息吗？"],["It finally *came through*.","终于批下来了。"]]}
    ]},
  {"term":"bring in","ipa":["brɪŋ ˈɪn"],"rule":["Bring someone in for help, bring something inside or bring in revenue.","人可以请来帮忙，物品可以拿进来，生意可以带来收入。"],
    "uses": [
      {"scene":"balcony","meaning":["move inside","拿进屋"],"lines":[["It's starting to rain.","开始下雨了。"],["I'll *bring in* the laundry.","我把衣服收进来。"]]},
      {"scene":"lab","meaning":["involve an expert","请来专家"],"lines":[["Can we explain these numbers?","这些数字解释得通吗？"],["Let's *bring in* a statistician.","请个统计学家来看看吧。"]]},
      {"scene":"farm","meaning":["generate income","带来收入"],"lines":[["Do the tours pay off?","参观活动赚钱吗？"],["They *bring in* extra cash.","能带来额外收入。"]]},
      {"scene":"cityhall","meaning":["introduce a rule","推行新规定"],"lines":[["When did they *bring in* the new rule?","新规定什么时候开始实施的？"],["Back in March.","三月份。"]]},
      {"scene":"checkup","meaning":["visit for a reason","因某事前来"],"lines":[["What *brings* you *in* today?","今天来是想看什么？"],["I'm here for my annual checkup.","来做年度体检。"]],"pattern":"What brings you in?"}
    ]},
  {"term":"bring out","ipa":["brɪŋ ˈaʊt"],"rule":["A flavor, a quality or a new product can all be brought out.","可以带出风味、激发特质，也可以推出新品。"],
    "uses": [
      {"scene":"chinese","meaning":["serve a dish","把菜端上来"],"lines":[["Could you *bring out* the rice first?","可以先上米饭吗？"],["Of course.","当然。"]]},
      {"scene":"kitchenpro","meaning":["enhance a flavor","提味"],"lines":[["Why add lemon?","为什么加柠檬？"],["It *brings out* the flavor.","能提味。"]]},
      {"scene":"salon","meaning":["accentuate a feature","衬托外貌"],"lines":[["Which shade suits me?","哪个色号适合我？"],["This one *brings out* your eyes.","这个衬得你眼睛特别好看。"]]},
      {"scene":"gym","meaning":["draw out a quality","激发潜力"],"lines":[["Why train with Jo?","为什么跟乔一起练？"],["She *brings out* the best in me.","她能让我发挥出最佳水平。"]]},
      {"scene":"bookstore","meaning":["release a new edition","推出新版"],"lines":[["Is this the latest one?","这是最新版吗？"],["They're *bringing out* a new edition soon.","他们很快要出新版。"]]}
    ]},
  {"term":"bring over","ipa":["brɪŋ ˈoʊvɚ","brɪŋ ˈəʊvə"],"rule":["Bring something over moves it toward another person. Come over describes the visit itself.","给对方带东西用 bring over，自己过去做客用 come over。"],
    "uses": [
      {"scene":"familymeal","meaning":["bring food to a host","带吃的去做客"],"lines":[["What should I *bring over*?","我带点什么过去？"],["Maybe a salad?","来份沙拉怎么样？"]]},
      {"scene":"diner","meaning":["carry to a table","送到桌边"],"lines":[["Could you *bring over* another fork?","能再拿把叉子来吗？"],["Right away.","马上。"]]},
      {"scene":"dorm","meaning":["invite a guest along","带朋友来"],"lines":[["Can I *bring* a friend *over*?","能带个朋友来吗？"],["Sure, just text first.","可以，先发条消息。"]]},
      {"scene":"moving","meaning":["transfer belongings","搬来物品"],"lines":[["When can we *bring over* the boxes?","什么时候能把箱子搬过去？"],["After I get the keys.","等我拿到钥匙。"]]}
    ]},
  {"term":"bring down","ipa":["brɪŋ ˈdaʊn"],"rule":["Bring down names a cause. If a price falls without naming the cause, say it went down.","强调谁让价格降下来时用 bring down，只说价格降了用 go down。"],
    "uses": [
      {"scene":"realty","meaning":["reduce a price","压低价格"],"lines":[["Could they *bring down* the rent?","房租能降点吗？"],["Only for a longer lease.","得签更长的租约。"]]},
      {"scene":"bedroom","meaning":["carry downstairs","拿下楼"],"lines":[["Can you *bring* my glasses *down*?","帮我把眼镜带下楼好吗？"],["They're on your desk, right?","在书桌上对吧？"]]},
      {"scene":"backyard","meaning":["knock over","击倒"],"lines":[["What *brought down* that tree?","那棵树怎么倒了？"],["Last night's wind.","昨晚的风刮的。"]]},
      {"scene":"office","meaning":["cause a system outage","导致系统瘫痪"],"lines":[["Why can't anyone log in?","怎么谁也登录不了？"],["An update *brought down* the server.","一次更新把服务器弄崩了。"]]},
      {"scene":"living","meaning":["make someone feel low","让人情绪低落"],"lines":[["Can we change the channel?","换个台好吗？"],["Yeah, this news is *bringing* me *down*.","好，这新闻看得我心情低落。"]]}
    ]},
  {"term":"look for","ipa":["lʊk ˈfɔːr","lʊk ˈfɔː"],"rule":["Name what you hope to find after for. With qualities, it means value or want.","后面接寻找的对象。问看重什么条件也可以用 look for。"],
    "uses": [
      {"scene":"zoo","meaning":["search for something","寻找"],"lines":[["What are you *looking for*?","你找什么呢？"],["The penguin exhibit.","企鹅馆。"]]},
      {"scene":"interview","meaning":["want a quality","看重某种特质"],"lines":[["What do you *look for* in a teammate?","你看重队友什么品质？"],["Reliability.","靠谱。"]]},
      {"scene":"station","meaning":["watch for a sign","留意标志"],"lines":[["How do I find the exit?","出口怎么走？"],["*Look for* the green signs.","留意绿色标志。"]]},
      {"scene":"realty","meaning":["seek a suitable place","物色住处"],"lines":[["What kind of place are you *looking for*?","想找什么样的房子？"],["A studio near campus.","学校附近的单间公寓。"]]},
      {"scene":"hardware","meaning":["ask for help locating an item","向店员找货"],"lines":[["I'm *looking for* a socket wrench.","我想找把套筒扳手。"],["Aisle five.","第五排货架。"]]}
    ]},
  {"term":"look after","ipa":["lʊk ˈæftɚ","lʊk ˈɑːftə"],"rule":["Keep the person or thing after the whole phrase. A close alternative is take care of.","被照看的人或东西放在整个短语后，日常也常说 take care of。"],
    "uses": [
      {"scene":"vet","meaning":["care for a pet","照顾宠物"],"lines":[["Who's *looking after* the dog?","谁在照顾狗？"],["Our neighbor.","邻居。"]]},
      {"scene":"baby","meaning":["supervise a child","照看孩子"],"lines":[["Can you *look after* her for an hour?","能帮忙带她一小时吗？"],["Sure, leave me the stroller.","行，把婴儿车留给我。"]]},
      {"scene":"parcels","meaning":["watch belongings","临时看管物品"],"lines":[["Can you *look after* my bags for a minute?","能帮我看一下包吗？"],["Sure, I'll be right here.","行，我就在这儿。"]]},
      {"scene":"office","meaning":["manage an account","负责客户业务"],"lines":[["Who *looks after* this account?","这家客户谁负责？"],["Ask Nina.","问妮娜。"]]},
      {"scene":"rehab","meaning":["care for yourself","照顾自己"],"lines":[["Are you *looking after* yourself?","你有好好照顾自己吗？"],["I'm getting more rest.","现在休息得多些了。"]]}
    ]},
  {"term":"look into","ipa":["lʊk ˈɪntuː"],"rule":["To investigate, keep into before the matter. A physical container can also follow into.","调查问题时 into 后面接事情，接容器时也可以指往里面看。"],
    "uses": [
      {"scene":"bank","meaning":["investigate a charge","核查扣款"],"lines":[["I got billed twice.","我被扣了两次钱。"],["I'll *look into* it.","我来查一下。"]]},
      {"scene":"campus","meaning":["explore an option","了解可选方案"],"lines":[["Have you *looked into* study abroad programs?","了解过留学交流项目吗？"],["I went to an info session.","我参加过说明会。"]]},
      {"scene":"garage","meaning":["peer inside","往里面看"],"lines":[["Did you *look into* the box?","你往箱子里看了吗？"],["It's empty.","里面是空的。"]]},
      {"scene":"mechanic","meaning":["investigate a fault","排查故障"],"lines":[["Can you *look into* that squeak?","能查查那吱吱声吗？"],["I'll take it for a spin.","我开出去试试。"]]},
      {"scene":"dmv","meaning":["check a delay","查询延误原因"],"lines":[["My license hasn't arrived.","驾照还没寄到。"],["Let me *look into* the delay.","我查查怎么耽搁的。"]]}
    ]},
  {"term":"look over","ipa":["lʊk ˈoʊvɚ","lʊk ˈəʊvə"],"rule":["A quick inspection often takes a direct object. Use look it over with a pronoun.","通常是快速检查，代词放中间，说 look it over。"],
    "uses": [
      {"scene":"study","meaning":["review a draft","过目草稿"],"lines":[["Could you *look over* my draft?","能帮我看一眼草稿吗？"],["Send it over.","发来吧。"]]},
      {"scene":"rental","meaning":["inspect the exterior","查看车况"],"lines":[["Should we *look* the car *over* first?","先检查一下车况吗？"],["Let's check for scratches.","看看有没有划痕。"]]},
      {"scene":"bistro","meaning":["scan the menu","浏览菜单"],"lines":[["Ready to order?","能点菜了吗？"],["We're still *looking over* the menu.","我们还在看菜单。"]]},
      {"scene":"dental","meaning":["examine briefly","简单检查"],"lines":[["Can you *look* this tooth *over*?","能帮我检查一下这颗牙吗？"],["Which one?","哪一颗？"]]},
      {"scene":"realty","meaning":["inspect a place","实地查看"],"lines":[["Can I *look* the apartment *over* today?","今天能看一下房吗？"],["Meet me there at five.","五点那儿见。"]]}
    ]},
  {"term":"look through","ipa":["lʊk ˈθruː"],"rule":["You can browse a collection, see through glass or deliberately ignore someone.","既可以翻找一堆东西，也可以透过玻璃看，还可以形容对人视而不见。"],
    "uses": [
      {"scene":"library","meaning":["browse","翻阅"],"lines":[["Mind if I *look through* this issue?","我能翻翻这期杂志吗？"],["Go ahead.","请便。"]]},
      {"scene":"entryway","meaning":["search among things","翻找"],"lines":[["Seen my keys?","看见我钥匙了吗？"],["Did you *look through* your bag?","包里翻过了吗？"]]},
      {"scene":"vision","meaning":["see through a lens","透过镜片看"],"lines":[["Can you *look through* this lens?","能透过这片镜片看看吗？"],["That's clearer.","清楚些了。"]]},
      {"scene":"campus","meaning":["ignore someone","视而不见"],"lines":[["Did he say hi?","他打招呼了吗？"],["He *looked* right *through* me.","他当我不存在。"]],"pattern":"look right through someone"},
      {"scene":"studio","meaning":["examine a batch","逐张查看"],"lines":[["Have you *looked through* all the photos?","照片全看过了吗？"],["Just the first hundred.","只看了前一百张。"]]}
    ]},
  {"term":"look forward to","ipa":["lʊk ˈfɔːrwɚd tə","lʊk ˈfɔːwəd tə"],"rule":["Here to is a preposition. Use a noun or an -ing form, as in seeing you.","这里的 to 是介词，后接名词或动名词，比如 seeing you。"],
    "uses": [
      {"scene":"airport","meaning":["anticipate a reunion","期待重逢"],"lines":[["I'm *looking forward to* seeing you.","真期待见到你。"],["I'll be at arrivals.","我在到达层等你。"]]},
      {"scene":"interview","meaning":["close a formal exchange","礼貌期待回复"],"lines":[["Thanks for coming in.","谢谢你过来。"],["I *look forward to* hearing from you.","期待您的回复。"]]},
      {"scene":"concert","meaning":["anticipate an event","期待活动"],"lines":[["Excited about the show?","期待演出吗？"],["I've been *looking forward to* it for months.","我盼了好几个月。"]]},
      {"scene":"office","meaning":["dread an upcoming task","不想面对即将到来的事"],"lines":[["Ready for the move?","搬办公室准备好了吗？"],["I'm not *looking forward to* packing.","想到打包就头疼。"]]},
      {"scene":"buffet","meaning":["ask what someone is excited about","询问最期待的部分"],"lines":[["What are you *looking forward to* most?","最期待什么？"],["The dessert bar.","甜点区。"]]}
    ]},
  {"term":"run out of","ipa":["rʌn ˈaʊt əv"],"rule":["People run out of milk. The milk itself runs out.","人用完某样东西时后面有 of，东西本身用尽时可用 run out。"],
    "uses": [
      {"scene":"convenience","meaning":["use up a supply","用品耗尽"],"lines":[["Why stop here?","怎么在这里停？"],["We *ran out of* paper towels.","厨房纸用完了。"]]},
      {"scene":"fastfood","meaning":["have none left to sell","餐品售罄"],"lines":[["Can I get a shake?","能来杯奶昔吗？"],["Sorry, we've *run out of* ice cream.","抱歉，冰激凌卖完了。"]]},
      {"scene":"defense","meaning":["use all available time","时间不够用"],"lines":[["Did you cover the last slide?","讲到最后一页了吗？"],["I *ran out of* time.","时间不够了。"]]},
      {"scene":"parking","meaning":["have no capacity left","没有剩余空间"],"lines":[["Why's the lot closed?","停车场怎么关了？"],["They *ran out of* spaces.","车位满了。"]]},
      {"scene":"meeting","meaning":["exhaust your ideas","想不出新点子"],"lines":[["Any other suggestions?","还有别的建议吗？"],["I've *run out of* ideas.","我想不出别的了。"]]}
    ]},
  {"term":"run over","ipa":["rʌn ˈoʊvɚ","rʌn ˈəʊvə"],"rule":["Without an object, a meeting can run over. With an object, check whether a vehicle or a review is involved.","会议可以超时，带宾语时看是在说车碾过还是快速过一遍。"],
    "uses": [
      {"scene":"conference","meaning":["exceed the allotted time","超时"],"lines":[["Why are we starting late?","怎么晚开始了？"],["The panel *ran over*.","上一场讨论超时了。"]]},
      {"scene":"garage","meaning":["drive over something","开车碾过"],"lines":[["What happened to the hose?","水管怎么了？"],["I *ran* it *over* by accident.","不小心开车压到了。"]]},
      {"scene":"kitchen","meaning":["overflow","溢出来"],"lines":[["What's that on the floor?","地上是什么？"],["The sink *ran over*.","水槽溢出来了。"]]},
      {"scene":"study","meaning":["review quickly","快速复习"],"lines":[["Can we *run over* the key terms?","能快速过一遍关键词吗？"],["Let's use the flashcards.","用单词卡吧。"]]},
      {"scene":"homes","meaning":["make a quick visit","快速跑一趟"],"lines":[["Can you *run over* to my place?","能来我家一趟吗？"],["I'll be there in five.","五分钟到。"]]}
    ]},
  {"term":"run across","ipa":["rʌn əˈkrɑːs","rʌn əˈkrɒs"],"rule":["With a person or an object this often means an accidental encounter. A road may be literal.","遇见人或发现物品时常有偶然之意，接道路则可能真是跑过去。"],
    "uses": [
      {"scene":"bookstore","meaning":["discover by chance","无意间发现"],"lines":[["Where'd you get that map?","那张地图哪儿来的？"],["I *ran across* it in a used bookstore.","在二手书店偶然发现的。"]]},
      {"scene":"mall","meaning":["meet by chance","碰见熟人"],"lines":[["Who'd you *run across* at the mall?","你在商场碰见谁了？"],["My old boss.","以前的老板。"]]},
      {"scene":"park","meaning":["dash from side to side","横穿"],"lines":[["Where'd the dog go?","狗去哪儿了？"],["It *ran across* the lawn.","它跑过草坪了。"]]},
      {"scene":"studio","meaning":["extend horizontally","横贯画面"],"lines":[["What's wrong with the print?","照片印出来怎么了？"],["A dark line *runs across* the top.","上方横着一道黑线。"]]}
    ]},
  {"term":"run through","ipa":["rʌn ˈθruː"],"rule":["A rehearsal, a quick explanation and using up resources can all involve this phrase.","既可以排练、快速讲解，也可以指很快消耗掉。"],
    "uses": [
      {"scene":"concert","meaning":["rehearse","排练一遍"],"lines":[["Can we *run through* the opening?","开头能再排一遍吗？"],["From the first beat.","从第一拍开始。"]]},
      {"scene":"rental","meaning":["explain briefly","快速讲解"],"lines":[["Could you *run* me *through* the controls?","能给我介绍一下这些操作键吗？"],["Let's start with the lights.","先看车灯。"]],"pattern":"run someone through something"},
      {"scene":"camping","meaning":["use up quickly","很快耗尽"],"lines":[["More batteries?","又要电池？"],["We *ran through* a whole pack.","一整包都用完了。"]]},
      {"scene":"interview","meaning":["go over mentally","在脑中过一遍"],"lines":[["You're quiet.","怎么不说话？"],["I'm *running through* my answers in my head.","我在心里过一遍回答。"]]},
      {"scene":"farm","meaning":["pass through a place","穿过某地"],"lines":[["Where's the creek?","小溪在哪儿？"],["It *runs through* our fields.","从我们田里流过。"]]}
    ]},
  {"term":"find out","ipa":["faɪnd ˈaʊt"],"rule":["Use find out for learning information. Find alone often points to locating an object.","获知信息用 find out，找到物品通常直接用 find。"],
    "uses": [
      {"scene":"campus","meaning":["learn news","得知消息"],"lines":[["When did you *find out* you got in?","什么时候知道被录取的？"],["Last night.","昨晚。"]]},
      {"scene":"station","meaning":["check a fact","问清信息"],"lines":[["Which platform is it?","几号站台？"],["I'll *find out*.","我去问问。"]]},
      {"scene":"kids","meaning":["discover a secret","发现秘密"],"lines":[["Did Dad *find out* about the party?","爸爸发现派对的事了吗？"],["No, it's still a surprise.","没，惊喜还在。"]]},
      {"scene":"clinic","meaning":["learn a result","获知结果"],"lines":[["When will I *find out* the results?","什么时候能知道结果？"],["They'll call you tomorrow.","他们明天会打电话。"]]},
      {"scene":"police","meaning":["uncover the truth","查清真相"],"lines":[["Did they *find out* what happened?","查清发生了什么吗？"],["They're still asking around.","还在走访。"]]}
    ]},
  {"term":"sort out","ipa":["sɔːrt ˈaʊt","sɔːt ˈaʊt"],"rule":["Sort things out can mean organize objects, settle a dispute or fix a problem.","东西可以整理，分歧可以化解，问题也可以处理。"],
    "uses": [
      {"scene":"laundry","meaning":["separate into groups","分类整理"],"lines":[["Have you *sorted out* the whites?","白衣服分出来了吗？"],["They're in the basket.","在筐里。"]]},
      {"scene":"dorm","meaning":["settle a dispute","解决矛盾"],"lines":[["Still arguing over rent?","还在为房租吵吗？"],["We *sorted* it *out* yesterday.","昨天谈妥了。"]]},
      {"scene":"bank","meaning":["fix an error","处理差错"],"lines":[["Any luck with that charge?","那笔扣款处理得怎么样？"],["The bank *sorted* it *out*.","银行处理好了。"]]},
      {"scene":"moving","meaning":["finalize arrangements","安排妥当"],"lines":[["Have you *sorted out* the truck rental?","租货车的事安排好了吗？"],["It's booked for Saturday.","订了周六的车。"]]},
      {"scene":"study","meaning":["clarify thoughts","理清思路"],"lines":[["Why the walk?","怎么想去散步？"],["I need to *sort out* my thoughts.","我得理清一下思路。"]]}
    ]},
  {"term":"pick out","ipa":["pɪk ˈaʊt"],"rule":["Choose one option or recognize something among many. With a pronoun say pick it out.","可以是挑一个，也可以是从一堆里认出来。代词放中间。"],
    "uses": [
      {"scene":"farmers","meaning":["choose produce","挑选果蔬"],"lines":[["Can you *pick out* a ripe melon?","能挑个熟瓜吗？"],["How about this one?","这个怎么样？"]]},
      {"scene":"clothing","meaning":["select an outfit","挑选穿搭"],"lines":[["Who *picked out* that tie?","那条领带谁挑的？"],["My sister.","我姐姐。"]]},
      {"scene":"stadium","meaning":["recognize in a crowd","从人群中认出"],"lines":[["Can you *pick* me *out* in the crowd?","你在人群里看得到我吗？"],["Wave your flag.","挥挥旗子。"]]},
      {"scene":"concert","meaning":["distinguish a sound","分辨出声音"],"lines":[["Can you *pick out* the bass?","听得出贝斯声吗？"],["Now I can.","现在听出来了。"]]},
      {"scene":"kitchen","meaning":["remove unwanted bits","挑掉杂物"],"lines":[["Why are you checking the beans?","为什么在检查豆子？"],["I'm *picking out* tiny stones.","我在挑小石子。"]]}
    ]},
  {"term":"call off","ipa":["kɔːl ˈɔːf","kɔːl ˈɒf"],"rule":["Call it off cancels the current plan. Put it off leaves it for later.","取消这次安排用 call it off，往后推用 put it off。"],
    "uses": [
      {"scene":"stadium","meaning":["cancel a game","取消比赛"],"lines":[["Is the game still on?","比赛还办吗？"],["They *called* it *off* because of the rain.","下雨取消了。"]]},
      {"scene":"meeting","meaning":["cancel a meeting","取消会议"],"lines":[["Did Lee *call off* the meeting?","李把会取消了吗？"],["Yes, we got the answer.","对，已经有答案了。"]]},
      {"scene":"familymeal","meaning":["end wedding plans","取消婚礼"],"lines":[["Are they still getting married?","他们还要结婚吗？"],["They *called off* the wedding.","他们取消了婚礼。"]]},
      {"scene":"police","meaning":["stop a search","停止搜寻"],"lines":[["Have they found the hikers?","找到徒步的人了吗？"],["Yes, they *called off* the search.","找到了，搜寻结束了。"]]},
      {"scene":"park","meaning":["order an animal to stop","叫住动物"],"lines":[["Can you *call off* your dog?","能叫住你的狗吗？"],["Sorry, come here, Max!","抱歉，麦克斯，过来！"]]}
    ]},
  {"term":"hold on","ipa":["hoʊld ˈɑːn","həʊld ˈɒn"],"rule":["Hold on can ask for a pause. Add to before something you keep or grip.","可以请人稍等，抓牢或留着某样东西时常接 to。"],
    "uses": [
      {"scene":"reception","meaning":["wait on the line","电话里稍等"],"lines":[["Can you *hold on* a second?","能稍等一下吗？"],["Sure.","可以。"]]},
      {"scene":"subway","meaning":["grip firmly","抓紧"],"lines":[["Why's everyone standing back?","大家怎么都往后站？"],["Sharp turn. *Hold on* tight!","急转弯，抓紧！"]]},
      {"scene":"market","meaning":["keep for later","留着备用"],"lines":[["Do I need this receipt?","小票还有用吗？"],["*Hold on* to it until the refund arrives.","退款到账前先留着。"]],"pattern":"hold on to something"},
      {"scene":"meeting","meaning":["interrupt to question something","打断并提出疑问"],"lines":[["We'll need another week.","还得再要一周。"],["*Hold on*, didn't we agree on Friday?","等一下，咱们不是说好周五吗？"]]},
      {"scene":"stadium","meaning":["maintain a lead","守住优势"],"lines":[["Did they *hold on* to the lead?","领先优势守住了吗？"],["By one point!","就领先一分！"]]}
    ]},
  {"term":"keep up with","ipa":["kiːp ˈʌp wɪð"],"rule":["Match a pace or stay informed about changes. Keep all three words together.","可以指跟上速度，也可以指持续了解动态，三个词不拆开。"],
    "uses": [
      {"scene":"trail","meaning":["match someone's speed","跟上脚步"],"lines":[["Can we slow down?","能走慢点吗？"],["Having trouble *keeping up with* us?","跟不上我们吗？"]]},
      {"scene":"campus","meaning":["stay current with assignments","跟上课业"],"lines":[["How do you *keep up with* the reading?","你怎么跟上阅读进度的？"],["A chapter a day.","一天一章。"]]},
      {"scene":"bakery","meaning":["meet demand","满足需求"],"lines":[["Why hire another baker?","怎么又招面包师？"],["We can't *keep up with* demand.","供不应求了。"]]},
      {"scene":"library","meaning":["stay informed","跟进动态"],"lines":[["How do you *keep up with* research?","怎么了解研究动态？"],["Weekly journal alerts.","每周看期刊提醒。"]]},
      {"scene":"cafe","meaning":["stay in touch","保持联系"],"lines":[["Do you still *keep up with* your classmates?","你还跟同学联系吗？"],["We have a group chat.","我们有个群聊。"]]}
    ]},
  {"term":"fill out","ipa":["fɪl ˈaʊt"],"rule":["In American English, fill out a form means complete it. With a pronoun say fill it out.","美式英语常说 fill out a form，代词放在中间。"],
    "uses": [
      {"scene":"dmv","meaning":["complete an application","填写申请"],"lines":[["Can I *fill out* the application online?","申请表能在线填吗？"],["Yes, use this link.","可以，用这个链接。"]]},
      {"scene":"checkup","meaning":["provide patient details","填写健康信息"],"lines":[["What's this form for?","这是什么表？"],["Please *fill* it *out* with your medical history.","请在上面填写病史。"]]},
      {"scene":"hotel","meaning":["supply missing details","补全资料"],"lines":[["Your profile's incomplete.","你的资料不完整。"],["I'll *fill* it *out* tonight.","今晚补齐。"]]},
      {"scene":"vet","meaning":["gain healthy weight","长得壮实"],"lines":[["Is this the same puppy?","这是之前那只小狗吗？"],["He's really *filled out*.","它长壮了不少。"]]},
      {"scene":"studio","meaning":["add fullness","让声音更饱满"],"lines":[["Why add a second guitar?","为什么再加一把吉他？"],["It *fills out* the sound.","能让声音更饱满。"]]}
    ]},
  {"term":"set off","ipa":["set ˈɔːf","set ˈɒf"],"rule":["A person can set off on a trip. A trigger sets something off.","人出发通常不带宾语，引发某个反应时要说清触发了什么。"],
    "uses": [
      {"scene":"trail","meaning":["start a journey","动身出发"],"lines":[["When should we *set off*?","我们什么时候出发？"],["At sunrise.","日出时。"]]},
      {"scene":"kitchen","meaning":["trigger an alarm","触发警报"],"lines":[["What *set off* the smoke alarm?","什么触发了烟雾报警器？"],["Burnt toast.","面包烤焦了。"]]},
      {"scene":"meeting","meaning":["spark a debate","引发争论"],"lines":[["Why did we stay so late?","怎么开到这么晚？"],["One question *set off* a long debate.","一个问题引发了长时间的争论。"]]},
      {"scene":"clothing","meaning":["highlight by contrast","衬托色彩"],"lines":[["Why the dark scarf?","为什么配深色围巾？"],["It *sets off* the gold buttons.","显得金色纽扣更亮眼。"]]},
      {"scene":"familymeal","meaning":["cause a strong reaction","引起强烈反应"],"lines":[["What *set* everyone *off* laughing?","什么让大家笑成那样？"],["Grandpa's impression of the cat.","爷爷模仿猫的样子。"]]}
    ]}
];
