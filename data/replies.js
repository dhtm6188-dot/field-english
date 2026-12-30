// Each three-turn exchange pairs a lead-in, a target line and a possible reply. English comes first.
const replyGroups = [
  {"id":"agreement","title":["Acknowledging a point","认可与附和"],"phrases":[
    {"id":"fair-enough","en":"Fair enough","note":["You can accept a reason without sharing the opinion. A clipped delivery can end the discussion.","听懂并接受理由，不一定表示完全同意。说得很短时也可能在收尾。"],"cases":[
      {"scene":"pub","role":"friend","tone":"easy","context":["Accept a reason","理解理由"],"lead":["I can't stay. I'm up at five.","我不能久留，五点就得起。"],"line":["Fair enough. Get some rest.","理解，早点休息吧。"],"reply":["I'll catch you next time. I've got the early shift.","下次再聚，我明天上早班。"]},
      {"scene":"meeting","role":"peer","tone":"neutral","context":["Concede a point","承认有道理"],"lead":["We don't have the numbers yet.","数据还没出来。"],"line":["Fair enough. Let's wait for the report.","有道理，等报告吧。"],"reply":["It should be ready Friday.","周五应该能好。"]},
      {"scene":"dorm","role":"room","tone":"sincere","context":["Let the matter rest","接受界限并收尾"],"lead":["I'd rather not talk about my grades.","我不太想谈成绩。"],"line":["Fair enough. Let's talk about something else.","可以理解，咱们聊点别的吧。"],"reply":["Thanks. I'd rather keep my grades private.","谢谢，我想把成绩留给自己看。"]}
    ]},
    {"id":"you-bet","en":"You bet","note":["A warm informal yes or a reply to thanks. No actual bet is involved.","既可以爽快答应，也可以回应感谢。熟人间很自然，不用理解成打赌。"],"cases":[
      {"scene":"moving","role":"neighbor","tone":"friendly","context":["Agree to help","爽快答应"],"lead":["Can you hold the door?","能帮我扶一下门吗？"],"line":["You bet. Go right through.","当然，你直接过吧。"],"reply":["Watch out for the box.","当心箱子。"]},
      {"scene":"cafe","role":"close","tone":"warm","context":["Respond to thanks","回应感谢"],"lead":["Thanks for saving me a seat.","谢谢你给我留座。"],"line":["You bet!","不客气！"],"reply":["I'll grab us some coffee.","我去给咱俩买咖啡。"]},
      {"scene":"stadium","role":"team","tone":"excited","context":["Show enthusiasm","热情肯定"],"lead":["Are you ready for the finals?","决赛准备好了吗？"],"line":["You bet I am!","那还用说！"],"reply":["Let's go win this thing!","咱们去拿冠军！"]}
    ]},
    {"id":"tell-me-about-it","en":"Tell me about it","note":["After a complaint this often means you know exactly how it feels. A real request for details also exists.","接在抱怨后常常是在说我太懂了。前面提到一件你不知道的事时，也可以是真的想听细节。"],"cases":[
      {"scene":"subway","role":"peer","tone":"tired","context":["Share frustration","同感抱怨"],"lead":["This train is always late.","这趟车总晚点。"],"line":["Tell me about it. I missed my bus yesterday.","可不是嘛，我昨天都没赶上公交车。"],"reply":["I might start biking.","我想改骑车了。"]},
      {"scene":"campus","role":"student","tone":"wry","context":["Relate through experience","感同身受"],"lead":["That reading list is endless.","这书单根本看不完。"],"line":["Tell me about it. I'm still on chapter two.","太懂了，我还在第二章。"],"reply":["Want to study together?","要一起学吗？"]},
      {"scene":"park","role":"close","tone":"curious","context":["Ask for the story","真想听细节"],"lead":["I just got back from my first solo trip.","我第一次独自旅行刚回来。"],"line":["Tell me about it! Where did you go?","快说说！你去了哪儿？"],"reply":["I spent a week in Alaska.","我在阿拉斯加待了一周。"]}
    ]},
    {"id":"sounds-good","en":"Sounds good","note":["This responds positively to an idea. Add a time or action to make your commitment clear.","听到建议时表示认可。要把事情定下来，可以顺便重复时间或说清下一步。"],"cases":[
      {"scene":"pizza","role":"friend","tone":"easy","context":["Agree on food","赞成点单"],"lead":["How about half cheese, half veggie?","一半芝士一半蔬菜怎么样？"],"line":["Sounds good to me.","我觉得行。"],"reply":["I'll place the order.","我来下单。"]},
      {"scene":"office","role":"boss","tone":"formal","context":["Confirm a deadline","确认安排"],"lead":["Send me a draft by noon.","中午前发我初稿。"],"line":["Sounds good. I'll send it by eleven.","好，我十一点前发。"],"reply":["Great, I'll read the draft over lunch.","好，我午饭时看初稿。"]},
      {"scene":"trail","role":"partner","tone":"warm","context":["Approve a change","接受变动"],"lead":["Let's take the shorter route.","咱们走短点的路线吧。"],"line":["Sounds good. My feet are killing me.","好啊，我脚都快疼死了。"],"reply":["There's a bench ahead.","前面有长椅。"]}
    ]},
    {"id":"exactly","en":"Exactly","note":["It can confirm a detail or signal strong agreement. After a question word it asks for precision.","单独说可以表示正是如此，放在疑问词后面则常常是追问具体细节。"],"cases":[
      {"scene":"airport","role":"clerk","tone":"neutral","context":["Confirm a detail","确认细节"],"lead":["Just one checked bag?","只托运一件行李？"],"line":["Exactly. Just this one.","对，就这一件。"],"reply":["Pop it on the scale.","放秤上吧。"]},
      {"scene":"familymeal","role":"sibling","tone":"excited","context":["Strong agreement","强烈赞同"],"lead":["It needs a little lemon.","这菜还差点柠檬。"],"line":["Exactly! That's what I was thinking.","就是！我也这么想。"],"reply":["I'll cut one up.","我去切一个。"]},
      {"scene":"station","role":"friend","tone":"curious","context":["Ask for precision","追问具体位置"],"lead":["Meet me near the station.","车站附近见。"],"line":["Where exactly?","具体在哪儿？"],"reply":["By the south entrance.","南入口旁边。"]}
    ]},
    {"id":"im-with-you","en":"I'm with you","note":["You may be agreeing, following an explanation or offering company. The next few words help distinguish them.","可以是支持观点、跟得上思路，也可以表示陪伴。听听后面补了什么。"],"cases":[
      {"scene":"meeting","role":"peer","tone":"firm","context":["Back a proposal","支持提议"],"lead":["We should test it before launch.","上线前应该测一下。"],"line":["I'm with you on that.","这点我支持你。"],"reply":["Can you bring it up today?","今天能帮忙提一下吗？"]},
      {"scene":"classroom","role":"prof","tone":"neutral","context":["Follow the explanation","跟上思路"],"lead":["Does the first step make sense?","第一步听懂了吗？"],"line":["I'm with you so far.","到这儿都能跟上。"],"reply":["Now let's add a second variable.","现在加入第二个变量。"]},
      {"scene":"hospital","role":"parent","tone":"care","context":["Offer support","陪伴支持"],"lead":["I don't want to go in alone.","我不想自己进去。"],"line":["I'm with you. We'll go in together.","有我呢，咱俩一起进。"],"reply":["Can you hold my bag?","能帮我拿着包吗？"]}
    ]}
  ]},
  {"id":"courtesy","title":["Offers and thanks","好意与道谢"],"phrases":[
    {"id":"im-good","en":"I'm good","note":["After an offer this can mean no thanks. After a greeting it usually describes how you're doing.","先看对方是在问候还是提供东西。别人给你添饮料时，这句常常表示不用了。"],"cases":[
      {"scene":"diner","role":"server","tone":"polite","context":["Decline more coffee","婉拒续杯"],"lead":["More coffee?","再来点咖啡？"],"line":["I'm good, thanks.","不用了，谢谢。"],"reply":["I'll bring the check.","那我把账单拿来。"]},
      {"scene":"campus","role":"student","tone":"friendly","context":["Answer a greeting","回应问候"],"lead":["Hey, how are you?","嘿，最近好吗？"],"line":["I'm good. How about you?","我挺好的，你呢？"],"reply":["Busy with finals.","忙着期末考试呢。"]},
      {"scene":"garage","role":"neighbor","tone":"neutral","context":["Manage on your own","自己能行"],"lead":["Need a hand with that bike?","修车需要帮忙吗？"],"line":["I'm good. I've got the right tools.","不用帮忙，我工具都有。"],"reply":["Give me a shout if you need me.","需要帮忙就叫我。"]}
    ]},
    {"id":"no-worries","en":"No worries","note":["A relaxed response to an apology or thanks. For a serious problem, acknowledge the impact first.","回应小失误或道谢都很自然。遇到严重问题，先回应对方的实际困难。"],"cases":[
      {"scene":"cinema","role":"friend","tone":"gentle","context":["Accept an apology","接受道歉"],"lead":["Sorry I'm late.","抱歉我迟到了。"],"line":["No worries. It's still the previews.","没事，还在放预告片。"],"reply":["I'll find our seats.","我来找座位。"]},
      {"scene":"street","role":"stranger","tone":"friendly","context":["Acknowledge thanks","回应道谢"],"lead":["Thanks for the directions.","谢谢你指路。"],"line":["No worries! You're almost there.","不客气，快到了！"],"reply":["I can see the sign now.","我看见招牌了。"]},
      {"scene":"office","role":"junior","tone":"care","context":["Ease pressure","减轻压力"],"lead":["I can't get this done today.","我今天做不完。"],"line":["No worries. Tomorrow's fine.","不急，明天也行。"],"reply":["I'll finish it first thing.","我明早第一件事就做完它。"]}
    ]},
    {"id":"youre-good","en":"You're good","note":["Here you may be clearing a concern or telling someone they can proceed. It can also be genuine praise.","可以表示你没做错、你可以走了，也可以真的是在夸人。别一律译成你很优秀。"],"cases":[
      {"scene":"market","role":"stranger","tone":"gentle","context":["Reassure after a bump","化解小尴尬"],"lead":["Sorry, did I hit your cart?","抱歉，我撞到你的车了吗？"],"line":["You're good. Nothing fell.","没事，东西没掉。"],"reply":["I'll move my cart over.","我把推车挪开。"]},
      {"scene":"parking","role":"driver","tone":"neutral","context":["Signal clearance","示意距离够了"],"lead":["Do I need to back up more?","还得往后倒吗？"],"line":["You're good right there.","停这儿正好。"],"reply":["I'll put it in park.","我挂停车挡了。"]},
      {"scene":"studio","role":"friend","tone":"admire","context":["Praise skill","真心夸奖"],"lead":["I edited this in ten minutes.","这个我十分钟就修好了。"],"line":["Wow, you're good at this!","哇，你真在行！"],"reply":["Want me to show you how?","要我教你吗？"]}
    ]},
    {"id":"all-good","en":"All good","note":["As a question it checks in. As an answer it can confirm things are fine or settle a misunderstanding.","问句是确认情况，答句可以报平安，也可以表示彼此没芥蒂了。"],"cases":[
      {"scene":"rental","role":"clerk","tone":"neutral","context":["Confirm readiness","确认办妥"],"lead":["Do you have the keys and paperwork?","钥匙和文件都拿了吗？"],"line":["All good. I've got both.","都好了，两样都拿了。"],"reply":["Your car's in row D.","您的车在 D 排。"]},
      {"scene":"living","role":"partner","tone":"warm","context":["Check on someone","主动关心"],"lead":["I'm going to sit down for a second.","我想坐一下。"],"line":["All good? You look a little pale.","还好吗？你脸色有点白。"],"reply":["Just tired.","就是累了。"]},
      {"scene":"dorm","role":"room","tone":"sincere","context":["Clear the air","消除芥蒂"],"lead":["Are we okay after last night?","昨晚那事咱俩没事吧？"],"line":["We're all good. I appreciate the apology.","没事了，谢谢你道歉。"],"reply":["Let's start fresh.","咱们翻篇吧。"]}
    ]},
    {"id":"anytime","en":"Anytime","note":["After thanks it often means you're welcome. With a scheduling question it can mean any time is fine.","别人道谢时说 Anytime 常是别客气，不代表承诺全天有空。谈时间时才按字面理解。"],"cases":[
      {"scene":"library","role":"student","tone":"friendly","context":["Reply to thanks","回应道谢"],"lead":["Thanks for sharing your notes.","谢谢你分享笔记。"],"line":["Anytime!","不客气！"],"reply":["I'll send you mine next week.","下周我把我的发你。"]},
      {"scene":"reception","role":"visitor","tone":"polite","context":["Offer a time window","给出时间范围"],"lead":["When can I stop by?","什么时候能过来？"],"line":["Anytime after two.","两点后随时可以。"],"reply":["I'll come at three.","那我三点来。"]},
      {"scene":"homes","role":"neighbor","tone":"warm","context":["Invite future contact","欢迎再联系"],"lead":["Can I call if the lock sticks again?","锁再卡住能给你打电话吗？"],"line":["Anytime. Just give me a call.","随时，给我打电话就好。"],"reply":["I'll save your number.","我把你号码存起来。"]}
    ]},
    {"id":"you-got-it","en":"You got it","note":["An informal promise to do something, confirmation of understanding or a cheer for someone trying.","接到请求时像是没问题，别人复述步骤时像是答对了。鼓励时也常说 You've got this。"],"cases":[
      {"scene":"fastfood","role":"customer","tone":"friendly","context":["Confirm an order","确认点单"],"lead":["No onions, please.","麻烦别加洋葱。"],"line":["You got it. No onions.","好的，不加洋葱。"],"reply":["Can I add a drink?","能再加杯饮料吗？"]},
      {"scene":"lab","role":"teacher","tone":"encourage","context":["Confirm understanding","肯定理解"],"lead":["So I divide by the total?","所以我用总数做除数？"],"line":["You got it!","就是这样！"],"reply":["Now the graph makes sense.","现在我看懂图了。"]},
      {"scene":"gym","role":"team","tone":"excited","context":["Cheer someone on","给队友打气"],"lead":["Do you think I can do one more?","你觉得我还能再做一个吗？"],"line":["You got it! Come on!","你行的，加油！"],"reply":["That's ten!","十个了！"]}
    ]}
  ]},
  {"id":"flow","title":["Shaping a thought","转折与补充"],"phrases":[
    {"id":"i-mean","en":"I mean","note":["This can repair a slip, clarify your meaning or soften a judgment. A brief pause can signal a correction.","可以用来改口、解释本意或缓和评价。说错数字时稍停一下，再把正确的说出来。"],"cases":[
      {"scene":"station","role":"friend","tone":"awkward","context":["Correct a number","纠正口误"],"lead":["Did you say track fifteen?","你说十五站台吗？"],"line":["I mean fifty. Sorry!","我是说五十，抱歉！"],"reply":["Oh, fifty! That's at the other end.","噢，五十！那在另一头。"]},
      {"scene":"meeting","role":"peer","tone":"gentle","context":["Clarify a point","澄清意思"],"lead":["Are you saying we should cancel?","你是说应该取消吗？"],"line":["I mean we should wait a week.","我是说要再等一周。"],"reply":["I'll suggest a new date.","我来提个新日期。"]},
      {"scene":"bistro","role":"date","tone":"hint","context":["Soften criticism","缓和评价"],"lead":["Did you like the food?","你喜欢这儿的菜吗？"],"line":["I mean, the bread was good.","怎么说呢，面包挺好吃的。"],"reply":["So the pasta was a miss?","看来意面不太行？"]}
    ]},
    {"id":"you-know-what","en":"You know what","note":["This often introduces a sudden decision or a change of mind. The listener usually waits for the next thought.","常用来引出突然想到的事或改主意。一般接着说下去，不必等对方回答知道什么。"],"cases":[
      {"scene":"bakery","role":"friend","tone":"excited","context":["Change your mind","临时改主意"],"lead":["Still skipping dessert?","还是不吃甜点吗？"],"line":["You know what? I'll have a slice.","你别说，我还是来一块吧。"],"reply":["Let's split the lemon cake.","咱俩分一块柠檬蛋糕吧。"]},
      {"scene":"office","role":"junior","tone":"encourage","context":["Offer a fresh idea","突然想到办法"],"lead":["I can't find anyone to cover.","我找不到人替班。"],"line":["You know what? I can do Friday.","对了，周五我可以顶班。"],"reply":["Great, I'll put you down for Friday.","太好了，我把你排在周五。"]},
      {"scene":"living","role":"sibling","tone":"firm","context":["End an argument","决定停止争论"],"lead":["Let's go over it again.","我们再说一遍吧。"],"line":["You know what? I'm done arguing.","行了，我不想再吵了。"],"reply":["Let's take a break.","先歇会儿吧。"]}
    ]},
    {"id":"actually","en":"Actually","note":["Use it to update or gently correct. A stressed actually can sound like a rebuke, especially in public.","可以用来更正或补充意外信息。重读时可能显得在挑错，当众纠正别人时尤其要注意。"],"cases":[
      {"scene":"hotel","role":"clerk","tone":"polite","context":["Correct a booking","更正预订"],"lead":["Two nights, right?","住两晚对吗？"],"line":["Actually, it's three nights.","其实是三晚。"],"reply":["Let me update the checkout date.","我来改一下退房日期。"]},
      {"scene":"clothing","role":"friend","tone":"surprise","context":["Reverse an expectation","出乎意料"],"lead":["I thought you hated green.","我以为你不喜欢绿色。"],"line":["I actually love this shade.","这个色调我倒很喜欢。"],"reply":["Try the jacket too.","外套也试试。"]},
      {"scene":"office","role":"boss","tone":"formal","context":["Raise a concern","提出顾虑"],"lead":["Anything else before we wrap up?","结束前还有别的事吗？"],"line":["Actually, I have one concern about staffing.","还有一点，我有些担心人手。"],"reply":["Which team needs more people?","哪个团队缺人手？"]}
    ]},
    {"id":"well","en":"Well","note":["At the start of a reply it buys thinking time or prepares someone for a qualified answer.","句首的 Well 能让人停一下想想，也能暗示接下来有保留意见，不必翻成好。"],"cases":[
      {"scene":"interview","role":"boss","tone":"unsure","context":["Think before answering","争取思考时间"],"lead":["Why this role?","为什么选这个岗位？"],"line":["Well, I like working with customers.","嗯，我喜欢和客户打交道。"],"reply":["Can you give an example?","可以举个例子吗？"]},
      {"scene":"diner","role":"friend","tone":"hint","context":["Give a mixed review","评价有保留"],"lead":["Was lunch worth the price?","这顿午餐值吗？"],"line":["Well, the portions were huge.","这个嘛，分量确实很大。"],"reply":["But how did it taste?","那味道呢？"]},
{"scene":"backyard","role":"host","tone":"warm","context":["Get ready to leave","准备告辞"],"lead":["Another drink?","再来一杯？"],"line":["Well, I'd better get going.","嗯，我也该走了。"],"reply":["Thanks for coming!","谢谢你来！"]}
    ]},
    {"id":"by-the-way","en":"By the way","note":["Use this for a side topic or reminder. Put important news up front if it needs immediate attention.","顺带提醒或换个小话题时用。需要马上处理的重要消息最好直接说。"],"cases":[
      {"scene":"campus","role":"student","tone":"easy","context":["Add a reminder","顺便提醒"],"lead":["See you in class.","课上见。"],"line":["By the way, we changed rooms.","对了，我们换教室了。"],"reply":["Which room now?","现在在哪间？"]},
      {"scene":"market","role":"partner","tone":"neutral","context":["Check the shopping list","想起要补买"],"lead":["We've got the milk.","牛奶买好了。"],"line":["By the way, do we need eggs?","对了，鸡蛋要买吗？"],"reply":["We have plenty.","家里还有很多。"]},
      {"scene":"conference","role":"peer","tone":"friendly","context":["Add a compliment","补一句称赞"],"lead":["I'll send you the slides.","我把幻灯片发给你。"],"line":["By the way, great talk today.","顺便说一句，今天讲得真好。"],"reply":["Thanks! I was nervous up there.","谢谢！我站在台上可紧张了。"]}
    ]},
    {"id":"anyway","en":"Anyway","note":["It can return to an earlier topic or signal an exit. Interrupting with it may sound dismissive.","跑题后拉回正题，或为告辞铺垫。别人还没说完就用它转话题可能显得不耐烦。"],"cases":[
      {"scene":"meeting","role":"peer","tone":"neutral","context":["Return to the agenda","回到正题"],"lead":["We've really gotten off track.","我们扯远了。"],"line":["Anyway, back to the budget.","总之，说回预算吧。"],"reply":["We're still under budget.","我们还没超预算。"]},
      {"scene":"cafe","role":"friend","tone":"warm","context":["Close the conversation","自然收尾"],"lead":["I could talk about this all day.","这个我能聊一天。"],"line":["Anyway, it was great catching up.","好啦，很高兴今天聊了这么久。"],"reply":["Let's do coffee again soon.","改天再一起喝咖啡。"]},
      {"scene":"trail","role":"partner","tone":"wry","context":["Accept an obstacle","照样去做"],"lead":["It's starting to drizzle.","开始飘雨了。"],"line":["Let's go anyway.","咱们还是去吧。"],"reply":["I'll grab my raincoat.","我拿件雨衣。"]}
    ]}
  ]},
  {"id":"reaction","title":["Surprises","惊喜与质疑"],"phrases":[
    {"id":"no-way","en":"No way","note":["A delighted no way often invites more news. A firm no way can be a refusal. Check the words that follow.","上扬的惊叹可能是惊喜，斩钉截铁的语气可能是拒绝。看下一句最稳妥。"],"cases":[
      {"scene":"bookstore","role":"close","tone":"surprise","context":["React to a surprise","表示惊讶"],"lead":["The author just walked in.","作者本人刚进来了。"],"line":["No way! Where?","真的假的！在哪儿？"],"reply":["By the front table.","前面那张桌子旁。"]},
      {"scene":"fair","role":"sibling","tone":"firm","context":["Refuse a ride","明确拒绝"],"lead":["Want to ride that thing upside down?","想坐那个倒着翻的项目吗？"],"line":["No way. I'm staying down here.","绝对不要，我就在底下待着。"],"reply":["Hold my bag, then.","那帮我拿着包。"]},
      {"scene":"campus","role":"friend","tone":"excited","context":["Celebrate news","替人高兴"],"lead":["I got a full scholarship!","我拿到全奖了！"],"line":["No way! I'm so happy for you!","天啊，真为你高兴！"],"reply":["I still can't believe they're covering tuition.","我还是不敢相信他们会全额支付学费。"]}
    ]},
    {"id":"for-real","en":"For real","note":["Rising intonation can ask for confirmation. In a statement it stresses sincerity or a real event.","问句核实真假，陈述句强调当真。适合熟人闲聊。"],"cases":[
      {"scene":"pizza","role":"close","tone":"surprise","context":["Check surprising news","确认消息"],"lead":["They gave us an extra pizza.","他们多送了一张披萨。"],"line":["For real?","真的吗？"],"reply":["Yeah, it's on the house.","真的，店里送的。"]},
      {"scene":"gym","role":"friend","tone":"sincere","context":["Make a commitment","表明决心"],"lead":["Still coming tomorrow?","明天还来吗？"],"line":["For real this time.","这回我说真的。"],"reply":["I'll see you at seven.","那七点见。"]},
      {"scene":"studio","role":"peer","tone":"excited","context":["Start the actual take","正式开始"],"lead":["Was that a rehearsal?","刚才是彩排吗？"],"line":["Yeah. Now we're doing it for real.","对，现在要来真的了。"],"reply":["Cameras are ready.","摄像机准备好了。"]}
    ]},
    {"id":"seriously","en":"Seriously","note":["It can express surprise, irritation or genuine concern. The same word can increase or reduce warmth.","可以是惊讶、恼火，也可以提醒对方接下来要说正经事。只听一个词很难定语气。"],"cases":[
      {"scene":"electronics","role":"friend","tone":"surprise","context":["Express disbelief","难以置信"],"lead":["This laptop was fifty bucks.","这电脑才五十美元。"],"line":["Seriously? That's a steal!","真的？太划算了！"],"reply":["It was a floor model.","是台展示机。"]},
      {"scene":"dorm","role":"room","tone":"annoyed","context":["Object to behavior","对行为不满"],"lead":["I borrowed your car again.","我又借了你的车。"],"line":["Seriously? Without asking?","你认真的？问都不问？"],"reply":["Sorry. I should've checked.","对不起，我该先问的。"]},
      {"scene":"ward","role":"sibling","tone":"care","context":["Check sincerely","认真关心"],"lead":["I'm fine. Don't fuss.","我没事，别操心。"],"line":["Seriously, how are you feeling?","说真的，你现在感觉怎么样？"],"reply":["Pretty tired, honestly.","老实说挺累的。"]}
    ]},
    {"id":"youre-kidding","en":"You're kidding","note":["This often invites confirmation. Adding me and a sharp tone can turn it into a complaint.","可以是惊讶地求证。加上 me 再配合生硬的语气，可能变成抱怨。"],"cases":[
      {"scene":"airport","role":"partner","tone":"wry","context":["React to bad luck","无奈吐槽"],"lead":["They canceled our second flight too.","第二趟航班也取消了。"],"line":["You're kidding me. What a day.","不是吧，今天可真折腾。"],"reply":["I'll call the hotel.","我给酒店打电话。"]},
      {"scene":"salon","role":"friend","tone":"surprise","context":["Check a surprising fact","惊讶求证"],"lead":["I cut my own bangs.","我自己剪了刘海。"],"line":["You're kidding! They look perfect.","真的假的！剪得真好。"],"reply":["I watched a tutorial.","我看了个教程。"]},
      {"scene":"office","role":"peer","tone":"doubt","context":["Check if it's a joke","怀疑在开玩笑"],"lead":["The meeting starts at five in the morning.","会早上五点开始。"],"line":["You're kidding, right?","你在开玩笑吧？"],"reply":["I wish I were.","我还真希望是在开玩笑。"]}
    ]},
    {"id":"oh-wow","en":"Oh wow","note":["The words that follow show whether this is delight or sympathy. “Wow” alone can be hard to read.","惊喜和同情都可以这样开头，紧接着的一句能让对方听明白你的态度。"],"cases":[
      {"scene":"museum","role":"kid","tone":"admire","context":["Admire something","表达赞叹"],"lead":["I drew that dinosaur.","那只恐龙是我画的。"],"line":["Oh wow, look at those teeth!","哇，看那一排牙齿！"],"reply":["I drew every single one.","每颗都是我画的。"]},
      {"scene":"moving","role":"neighbor","tone":"care","context":["Acknowledge a setback","回应糟心事"],"lead":["The movers never showed up.","搬家工人根本没来。"],"line":["Oh wow, that sounds stressful.","哎呀，这可真让人着急。"],"reply":["We're still waiting.","我们还在等。"]},
      {"scene":"cafe","role":"date","tone":"curious","context":["Invite a story","引出故事"],"lead":["I used to live on a boat.","我以前住在船上。"],"line":["Oh wow! What was that like?","哇，那是什么感觉？"],"reply":["Quiet, except during storms.","除了暴风雨时都挺安静。"]}
    ]},
    {"id":"good-for-you","en":"Good for you","note":["A warm follow-up makes praise clear. A flat or exaggerated delivery can sound sarcastic.","真心替别人高兴时补一句具体肯定。说得冷淡或夸张时可能像在讽刺。"],"cases":[
      {"scene":"pool","role":"friend","tone":"encourage","context":["Recognize effort","肯定努力"],"lead":["I finally learned to swim.","我终于学会游泳了。"],"line":["Good for you! You stuck with it.","真棒！你坚持下来了。"],"reply":["It took all summer.","花了整个夏天。"]},
      {"scene":"office","role":"peer","tone":"warm","context":["Support a decision","支持决定"],"lead":["I asked for a raise today.","我今天提了加薪。"],"line":["Good for you. You earned it.","做得好，你值得。"],"reply":["Let's see what my boss says.","就看我老板怎么说了。"]},
      {"scene":"living","role":"sibling","tone":"cold","context":["Give a sarcastic response","略带讽刺"],"lead":["I finished all my chores before you even woke up.","你还没起床我就把活都干完了。"],"line":["Well, good for you.","哟，你可真棒。"],"reply":["Okay, I'll stop bragging.","好吧，我不显摆了。"]}
    ]}
  ]},
  {"id":"listening","title":["Active listening","听懂与追问"],"phrases":[
    {"id":"got-it","en":"Got it","note":["A quick acknowledgment of instructions, a moment of understanding or confirmation that something arrived.","能用来确认收到、表示听懂或回应嘱咐。如果对方讲的是难过的事，单说这句可能略显生硬。"],"cases":[
      {"scene":"warehouse","role":"boss","tone":"formal","context":["Acknowledge instructions","确认指令"],"lead":["Label these boxes first.","先给这些箱子贴标签。"],"line":["Got it. Labels first.","收到，先贴标签。"],"reply":["Then stack them by the door.","再把它们码在门边。"]},
      {"scene":"study","role":"student","tone":"relief","context":["Understand at last","终于弄懂"],"lead":["Move the decimal point two places.","把小数点移两位。"],"line":["Oh, got it! That gives me twelve.","哦，懂了！那算出来是十二。"],"reply":["Exactly. Twelve is the right answer.","对，答案就是十二。"]},
      {"scene":"reception","role":"guest","tone":"polite","context":["Confirm receipt","确认收到"],"lead":["I just sent the booking number.","我刚发了预订号。"],"line":["Got it. I see your reservation.","收到了，我查到您的预订了。"],"reply":["Is the room ready?","房间准备好了吗？"]}
    ]},
    {"id":"that-makes-sense","en":"That makes sense","note":["It means the reasoning fits. It doesn't necessarily mean you've agreed to a proposal.","表示逻辑说得通。认可理由和同意方案可以分开表达。"],"cases":[
      {"scene":"mechanic","role":"clerk","tone":"relief","context":["Understand a cause","明白原因"],"lead":["The noise was a loose panel.","响声是面板松了。"],"line":["That makes sense. It rattled on bumps.","难怪，过坑时就响。"],"reply":["It's secure now.","现在固定好了。"]},
      {"scene":"meeting","role":"boss","tone":"formal","context":["Accept the logic with a reservation","理解但有保留"],"lead":["It costs less to order in bulk.","批量订更便宜。"],"line":["That makes sense, but where would we store it?","道理我懂，可放哪儿呢？"],"reply":["Let's check the warehouse.","问问仓库吧。"]},
      {"scene":"dorm","role":"room","tone":"care","context":["Understand a preference","理解个人偏好"],"lead":["I study better with the lights on.","我开着灯学习效率更高。"],"line":["That makes sense. Let's get a desk lamp.","能理解，咱们买盏台灯吧。"],"reply":["I'll look for one today.","我今天就找找。"]}
    ]},
    {"id":"i-see","en":"I see","note":["Often signals understanding rather than literal sight. Repeat a key detail if you want to show you followed.","常用来表示明白了，未必真是看见了。复述重点比单独一句更能让对方放心。"],"cases":[
      {"scene":"dmv","role":"clerk","tone":"polite","context":["Understand a procedure","明白流程"],"lead":["You need an appointment for that.","办这个得预约。"],"line":["I see. Can I book online?","明白了，能网上约吗？"],"reply":["Yes, here's the site.","可以，网址在这里。"]},
      {"scene":"vision","role":"doc","tone":"neutral","context":["Report actual sight","真的看见"],"lead":["What can you read on the last line?","最下面一行看得清什么？"],"line":["I see an E and a P.","我看到了字母 E 和 P。"],"reply":["Try the line above.","试试上一行。"]},
      {"scene":"bistro","role":"friend","tone":"sincere","context":["Recognize their point","听懂对方的意思"],"lead":["It gets noisy near the kitchen.","靠厨房那边吵。"],"line":["I see what you mean. Let's move.","我明白你的意思了，换个位子吧。"],"reply":["There's a booth by the window.","窗边有个卡座。"]}
    ]},
    {"id":"right","en":"Right","note":["Alone it can confirm or move things along. At the end of a sentence it often asks for confirmation.","单独说能表示没错，也能把话题往下带。放句尾常是在求证。"],"cases":[
      {"scene":"dental","role":"clerk","tone":"neutral","context":["Confirm a fact","确认事实"],"lead":["Your appointment is at four?","您约的四点？"],"line":["Right, four o'clock.","对，四点。"],"reply":["Please take a seat. The dentist will call you.","请坐，牙医会叫您的。"]},
      {"scene":"meeting","role":"peer","tone":"formal","context":["Move to the next task","推进下一步"],"lead":["That's everything on the budget.","预算就这些。"],"line":["Right. Let's talk about staffing.","好，下面谈人员安排。"],"reply":["We need two more people.","还需要两个人。"]},
      {"scene":"station","role":"friend","tone":"unsure","context":["Check an assumption","核实猜测"],"lead":["Here's our stop.","到站了。"],"line":["We change trains here, right?","我们在这儿换车，对吧？"],"reply":["Yes, across the platform.","对，站台对面。"]}
    ]},
    {"id":"i-hear-you","en":"I hear you","note":["It can acknowledge someone's feelings even when you disagree. A concrete follow-up shows you listened.","用来接住情绪时不代表赞同所有意见。接一句具体的理解或行动更有用。"],"cases":[
      {"scene":"office","role":"junior","tone":"care","context":["Recognize pressure","体谅压力"],"lead":["I'm covering three jobs right now.","我现在一个人干三份活。"],"line":["I hear you. Let's shift some work to me.","我明白，我来分担一点。"],"reply":["Could you handle the calls?","电话能由你来接吗？"]},
      {"scene":"living","role":"partner","tone":"gentle","context":["Disagree gently","温和保留意见"],"lead":["I want to move this month.","我想这个月搬家。"],"line":["I hear you, but we need a plan first.","我理解，不过得先有个计划。"],"reply":["Let's make one tonight.","今晚就做计划吧。"]},
      {"scene":"studio","role":"peer","tone":"neutral","context":["Confirm an audio connection","确认收音"],"lead":["Can you hear me through the headset?","耳机里听得见我吗？"],"line":["I hear you loud and clear.","听得很清楚。"],"reply":["Great, let's record.","好，开始录吧。"]}
    ]},
    {"id":"go-on","en":"Go on","note":["Encourage a speaker to continue, nudge someone to act or express playful disbelief. A sharp delivery may sound impatient.","可以是接着讲、鼓励人行动或半信半疑地打趣。短促的命令容易听成不耐烦。"],"cases":[
      {"scene":"cafe","role":"friend","tone":"curious","context":["Ask for more","继续听故事"],"lead":["You'll never guess who called.","你绝对猜不到谁打来了。"],"line":["Go on, I'm listening.","说呀，我听着呢。"],"reply":["My old coach!","我以前的教练！"]},
      {"scene":"pool","role":"kid","tone":"encourage","context":["Encourage action","鼓励试一试"],"lead":["I'm a little nervous about the lesson.","第一次上课我有点紧张。"],"line":["Go on, say hi to your teacher.","去吧，跟老师打个招呼。"],"reply":["Will you stay here?","你会待在这里吗？"]},
      {"scene":"pub","role":"close","tone":"joke","context":["Express playful disbelief","打趣地不信"],"lead":["I won every game last night.","昨晚我每一局都赢了。"],"line":["Oh, go on! Every single one?","得了吧！一局也没输？"],"reply":["Okay, I lost one.","好吧，输了一局。"]}
    ]}
  ]},
  {"id":"help","title":["Lending a hand","帮忙与配合"],"phrases":[
    {"id":"there-you-go","en":"There you go","note":["It can accompany a handoff, praise progress or point to a result. Look at what just happened.","可能是把东西递给你、鼓励你做对了，或用事实印证刚才的判断。"],"cases":[
      {"scene":"bakery","role":"customer","tone":"friendly","context":["Hand something over","递交物品"],"lead":["Could I have a bag?","能给个袋子吗？"],"line":["There you go.","给您。"],"reply":["Thanks, now I can carry everything.","谢谢，这下东西都能拿走了。"]},
      {"scene":"ski","role":"kid","tone":"encourage","context":["Confirm success","鼓励做对的动作"],"lead":["Like this?","这样吗？"],"line":["There you go! You've got it.","对，就是这样！你学会了。"],"reply":["Can I try again?","我能再来一次吗？"]},
      {"scene":"electronics","role":"friend","tone":"relief","context":["Confirm a fix","印证办法奏效"],"lead":["The screen's back on!","屏幕亮了！"],"line":["There you go. It just needed a charge.","你看，充上电就好了。"],"reply":["I'll keep the cable handy.","我把线放手边。"]}
    ]},
    {"id":"here-you-go","en":"Here you go","note":["Often marks a handoff. “Here we go” usually signals a beginning or a familiar situation instead.","常在递东西时说。别和 Here we go 混在一起，后者常是要开始了或又来了。"],"cases":[
      {"scene":"immigration","role":"clerk","tone":"polite","context":["Present a document","递上证件"],"lead":["May I see your passport?","能看一下您的护照吗？"],"line":["Here you go.","给您。"],"reply":["Thanks. How long will you be staying?","谢谢，您打算待多久？"]},
{"scene":"kitchen","role":"sibling","tone":"easy","context":["Pass a utensil","递厨具"],"lead":["Can you pass me the whisk?","帮我递一下打蛋器吗？"],"line":["Here you go. Need a bowl too?","给，还要碗吗？"],"reply":["A big one, please.","要个大的。"]},
      {"scene":"office","role":"peer","tone":"friendly","context":["Share a file on request","发文件"],"lead":["Do you have the new schedule?","有新的排班表吗？"],"line":["Here you go. I just sent the link.","给你，链接刚发了。"],"reply":["I can open it now.","现在能打开了。"]}
    ]},
    {"id":"go-ahead","en":"Go ahead","note":["Usually gives permission or yields a turn. It can sound impatient if repeated sharply.","可以让别人先说、先走或放心去做。连说两次又语气重，可能显得在催。"],"cases":[
      {"scene":"market","role":"stranger","tone":"polite","context":["Let someone go first","排队让人先走"],"lead":["I've only got one item.","我只有一件东西。"],"line":["Go ahead. I'm still unloading.","您先吧，我还在往外拿东西。"],"reply":["Thanks. I'll put my milk on the belt.","谢谢，我把牛奶放到传送带上。"]},
      {"scene":"classroom","role":"student","tone":"gentle","context":["Yield the floor","把发言机会让出去"],"lead":["Sorry, were you about to speak?","抱歉，你正要发言吗？"],"line":["Go ahead. Mine can wait.","你先说，我的不急。"],"reply":["I just have a quick question.","我就问个小问题。"]},
      {"scene":"balcony","role":"guest","tone":"warm","context":["Grant permission","表示允许"],"lead":["Mind if I step outside?","介意我去外面一下吗？"],"line":["Go ahead. The door's unlocked.","去吧，门没锁。"],"reply":["I'll be right back.","我马上回来。"]}
    ]},
    {"id":"let-me-see","en":"Let me see","note":["It can request a look, buy thinking time or signal that you'll check something.","可能要亲眼看看，也可能只是想一想，或准备查资料。"],"cases":[
      {"scene":"garage","role":"friend","tone":"curious","context":["Inspect an object","看一下实物"],"lead":["The chain keeps slipping.","链条一直打滑。"],"line":["Let me see. Can you turn it around?","我看看，你能转过来吗？"],"reply":["Like this?","这样吗？"]},
      {"scene":"cafe","role":"peer","tone":"unsure","context":["Pause to remember","回想一下"],"lead":["When did we last meet?","上次见面是什么时候？"],"line":["Let me see. Was it in March?","我想想，是三月吗？"],"reply":["April, I think.","我记得是四月。"]},
      {"scene":"hotel","role":"guest","tone":"formal","context":["Check availability","查询空房"],"lead":["Any rooms with a view?","有能看风景的房间吗？"],"line":["Let me see what's available.","我查一下还有哪些空房。"],"reply":["A high floor would be great.","高楼层最好。"]}
    ]},
    {"id":"hang-on","en":"Hang on","note":["On the phone it asks someone to wait. In a debate it can signal an objection. On a ride it may be literal.","电话里让人稍等，讨论时可能是等等我有异议，坐车时也可能真是让人抓牢。"],"cases":[
      {"scene":"reception","role":"client","tone":"polite","context":["Pause a call","电话里稍等"],"lead":["Do you have the reference number?","您有编号吗？"],"line":["Hang on a second. I'll get it.","稍等一下，我去找。"],"reply":["Take your time. I'll stay on the line.","慢慢找，我不挂电话。"]},
      {"scene":"meeting","role":"peer","tone":"doubt","context":["Interrupt a decision","对决定提出异议"],"lead":["Let's ship all five boxes today.","五箱今天全发走吧。"],"line":["Hang on. Didn't one get canceled?","等等，不是有一箱取消了吗？"],"reply":["Let me check the order.","我查查订单。"]},
      {"scene":"fair","role":"sibling","tone":"urgent","context":["Hold tightly","抓紧"],"lead":["Here comes the drop!","马上要往下冲了！"],"line":["Hang on tight!","抓紧了！"],"reply":["I'm holding on!","我抓着呢！"]}
    ]},
    {"id":"i-got-you","en":"I got you","note":["This casual phrase can offer practical help, cover a cost or reassure someone. With a client, name the action instead.","熟人间可以说我来帮你、我替你付或我接住你。正式场合把要做的事说具体更清楚。"],"cases":[
      {"scene":"moving","role":"close","tone":"firm","context":["Take the weight","接住重物"],"lead":["This end's slipping!","这头要滑了！"],"line":["I got you. I'll take that end.","有我呢，我来抬那头。"],"reply":["Thanks, it's heavy.","谢了，真沉。"]},
      {"scene":"fastfood","role":"friend","tone":"warm","context":["Pay for a friend","替朋友买单"],"lead":["I left my wallet at home.","钱包落家里了。"],"line":["I got you. Lunch is on me.","我来，午饭我请。"],"reply":["I'll get the next one.","下回我请。"]},
      {"scene":"dorm","role":"room","tone":"easy","context":["Handle a favor","答应帮忙"],"lead":["Could you grab my laundry?","能帮我取下衣服吗？"],"line":["I got you. Which dryer?","行啊，哪台烘干机？"],"reply":["Number six.","六号。"]}
    ]}
  ]},
  {"id":"plans","title":["Plans and invitations","邀约与安排"],"phrases":[
    {"id":"im-down","en":"I'm down","note":["Informally this means willing to join. With a feeling or a number it may instead describe sadness or a decrease.","朋友邀约时常是愿意参加。说心情或分数时也可能是情绪低落或落后。"],"cases":[
      {"scene":"beach","role":"close","tone":"excited","context":["Accept an invitation","答应邀约"],"lead":["Beach tomorrow?","明天去海边吗？"],"line":["I'm down! What time?","好啊！几点？"],"reply":["Let's leave at nine.","九点出发吧。"]},
      {"scene":"bedroom","role":"partner","tone":"sincere","context":["Describe a low mood","说心情不好"],"lead":["You seem quiet tonight.","你今晚话不多。"],"line":["I'm down about how the interview went.","面试不太顺利，我有点低落。"],"reply":["Want to talk about it?","想聊聊吗？"]},
      {"scene":"gym","role":"friend","tone":"wry","context":["Report a deficit","说比分落后"],"lead":["How's the game going?","比赛怎么样？"],"line":["I'm down by three points.","我落后三分。"],"reply":["Plenty of time left.","还有时间。"]}
    ]},
    {"id":"im-in","en":"I'm in","note":["A short commitment to join. It can also confirm that you gained entry or were accepted.","参加活动时表示算我一个，也可以表示进了系统或被录取。"],"cases":[
      {"scene":"camping","role":"friend","tone":"friendly","context":["Commit to a trip","确定参加"],"lead":["We've got space for one more.","还有一个位置。"],"line":["I'm in. I'll bring the tent.","算我一个，我带帐篷。"],"reply":["Great, I'll pack the stove.","太好了，我带炉子。"]},
      {"scene":"electronics","role":"peer","tone":"neutral","context":["Confirm access","确认成功登录"],"lead":["Try the new password.","试试新密码。"],"line":["I'm in! I can see the dashboard.","进去了！我能看见控制面板了。"],"reply":["Open the first tab.","打开第一个标签页。"]},
      {"scene":"campus","role":"parent","tone":"excited","context":["Share an acceptance","分享录取消息"],"lead":["Did you hear from the college?","大学有消息了吗？"],"line":["I'm in! They just emailed me.","我被录取了！邮件刚到。"],"reply":["I'm so proud of you!","真为你骄傲！"]}
    ]},
    {"id":"works-for-me","en":"Works for me","note":["Use it for a suitable time or plan. With a person as subject, it can describe employment.","前面省略了 that 时通常表示安排合适。换成人做主语，也可以指某人在为你工作。"],"cases":[
      {"scene":"clinic","role":"clerk","tone":"polite","context":["Accept a time","确认时间"],"lead":["We have an opening at ten.","十点有个空位。"],"line":["Works for me. I'll take it.","我可以，就约十点吧。"],"reply":["I'll book you in for ten.","那就给您约十点。"]},
      {"scene":"furniture","role":"partner","tone":"easy","context":["Agree on placement","同意摆放"],"lead":["Let's put the sofa by the window.","把沙发摆窗边吧。"],"line":["Works for me. We'll have more space.","行，能多腾点地方。"],"reply":["I'll move the table.","我来挪桌子。"]},
      {"scene":"construction","role":"client","tone":"formal","context":["Explain a work relationship","说明工作关系"],"lead":["Is Maya with the architect's office?","玛雅是建筑师事务所的人吗？"],"line":["She works for me. She's our site manager.","她在我这边工作，是我们的现场经理。"],"reply":["I'll ask her about the construction schedule.","我去问她施工进度。"]}
    ]},
    {"id":"its-up-to-you","en":"It's up to you","note":["Give someone a choice or make a responsibility clear. A warm offer sounds different from walking away.","可以让对方选，也可以把责任交给对方。补上一句支持或界限，能减少误会。"],"cases":[
      {"scene":"dessert","role":"date","tone":"warm","context":["Offer a choice","把选择让给对方"],"lead":["Chocolate or vanilla?","巧克力还是香草？"],"line":["It's up to you. I love both.","你选吧，我都喜欢。"],"reply":["Chocolate it is.","那就巧克力。"]},
      {"scene":"factory","role":"junior","tone":"firm","context":["Assign responsibility","明确责任"],"lead":["Who checks the items on this list?","清单上的东西由谁核对？"],"line":["It's up to you to check every item.","每一项都得由你核对。"],"reply":["I'll check each item before I sign.","签字前我会逐项核对。"]},
      {"scene":"realty","role":"partner","tone":"care","context":["Respect a personal decision","尊重个人决定"],"lead":["Should I take the apartment?","我要不要租这套公寓？"],"line":["It's up to you. I'll support you either way.","你自己定，怎么选我都支持。"],"reply":["That takes the pressure off.","这样我轻松多了。"]}
    ]},
    {"id":"play-it-by-ear","en":"Play it by ear","note":["Decide as things unfold. Say when you'll check again if someone needs a firm answer.","先看情况再定。如果对方需要安排时间，顺手说好什么时候再确认。"],"cases":[
      {"scene":"farmers","role":"friend","tone":"easy","context":["Wait for the weather","看天气再决定"],"lead":["Do we still want to go if it rains?","下雨还去吗？"],"line":["Let's play it by ear and check in the morning.","先不定，早上看情况吧。"],"reply":["I'll text you the forecast at eight.","八点我把天气预报发你。"]},
      {"scene":"baby","role":"partner","tone":"gentle","context":["Follow the baby's needs","配合孩子状态"],"lead":["Should we plan a long visit?","要在那儿待很久吗？"],"line":["Let's play it by ear and see how she does.","看宝宝到时候怎么样吧。"],"reply":["I'll pack an extra bottle.","我多带一瓶奶。"]},
      {"scene":"meeting","role":"peer","tone":"unsure","context":["Keep the agenda flexible","灵活安排议程"],"lead":["How long should we leave for questions?","提问环节留多久？"],"line":["We can play it by ear. We have until noon.","看情况吧，中午前都行。"],"reply":["I'll keep an eye on the clock.","我留意一下时间。"]}
    ]},
    {"id":"well-see","en":"We'll see","note":["It can express uncertainty, a gentle refusal or a playful challenge. Wait for a clear yes before assuming permission.","可能是没决定、委婉拒绝或打趣地说走着瞧。没听到明确答复前别当成同意。"],"cases":[
      {"scene":"kids","role":"kid","tone":"gentle","context":["Avoid promising","暂不承诺"],"lead":["Can we get a puppy?","我们能养只小狗吗？"],"line":["We'll see. It's a big commitment.","再看看，养狗是件大事。"],"reply":["Can I help take care of it?","我能帮忙照顾吗？"]},
      {"scene":"rehab","role":"team","tone":"unsure","context":["Wait for progress","等恢复情况"],"lead":["Will you be back for Saturday's game?","周六比赛能回来吗？"],"line":["We'll see how practice goes first.","先看看训练情况再说。"],"reply":["Let me know how practice goes.","训练怎么样，到时告诉我。"]},
      {"scene":"stadium","role":"close","tone":"joke","context":["Challenge a boast","不服气地打趣"],"lead":["We're definitely beating you tonight.","今晚我们赢定你们了。"],"line":["We'll see about that!","那可不一定！"],"reply":["You're on!","那就比比看！"]}
    ]}
  ]},
  {"id":"limits","title":["Gentle pushback","保留与婉拒"],"phrases":[
    {"id":"it-depends","en":"It depends","note":["Give the deciding factor after on, or follow with a question to get missing information.","说清楚看什么条件，可以接 on，也可以追问缺少的信息。"],"cases":[
      {"scene":"bank","role":"clerk","tone":"neutral","context":["Ask about cost","先问费用"],"lead":["Would you like a premium account?","要升级账户吗？"],"line":["It depends. Is there a monthly fee?","看情况，每月收费吗？"],"reply":["Let me show you the fee schedule.","我给您看一下收费表。"]},
      {"scene":"farm","role":"visitor","tone":"formal","context":["Explain a condition","说明条件"],"lead":["When do you start picking apples?","什么时候开始摘苹果？"],"line":["It depends on the weather.","要看天气。"],"reply":["I'll check again in September.","九月我再问问。"]},
      {"scene":"cafe","role":"friend","tone":"joke","context":["Playfully negotiate","开玩笑谈条件"],"lead":["Can you help me move Sunday?","周日能帮我搬家吗？"],"line":["It depends. Are you buying breakfast?","那得看你请不请早饭了？"],"reply":["Pancakes and coffee. Deal?","松饼加咖啡，成交吗？"]}
    ]},
    {"id":"not-really","en":"Not really","note":["A soft negative. Listen to the question carefully, especially if it asks whether something bothers you.","是一种较缓和的否定。对方问是否介意时，否定的是介意，不是拒绝请求。"],"cases":[
      {"scene":"shoes","role":"staff","tone":"polite","context":["Decline assistance","婉拒帮助"],"lead":["Do you need help finding a size?","需要帮您找尺码吗？"],"line":["Not really, thanks. I'm just looking.","不用啦，谢谢，我先看看。"],"reply":["I'll be right here.","我就在这边。"]},
      {"scene":"dorm","role":"room","tone":"easy","context":["Give permission","表示不介意"],"lead":["Does the music bother you?","音乐打扰到你了吗？"],"line":["Not really. You can leave it on.","没怎么影响，继续放吧。"],"reply":["I'll keep it low.","我会放小声点。"]},
      {"scene":"professor","role":"prof","tone":"sincere","context":["Admit confusion","承认没听懂"],"lead":["Does that answer your question?","这样解答你的疑问了吗？"],"line":["Not really. I'm still stuck on step two.","还没有，我还是卡在第二步。"],"reply":["Let's work through it together.","咱们一起看。"]}
    ]},
    {"id":"im-not-sure-about-that","en":"I'm not sure about that","note":["A cautious objection, a concern about fit or genuine uncertainty. Follow it with a reason.","可能是委婉反对，也可能确实拿不准。补一句理由，对方才知道该怎么接。"],"cases":[
      {"scene":"meeting","role":"boss","tone":"hint","context":["Question a proposal","委婉质疑"],"lead":["Let's cut the testing time in half.","测试时间减半吧。"],"line":["I'm not sure about that. We still have open issues.","我觉得不太妥，还有问题没解决。"],"reply":["Which ones are most urgent?","哪些问题最紧急？"]},
      {"scene":"mall","role":"friend","tone":"unsure","context":["Express a style doubt","对款式犹豫"],"lead":["How about the neon jacket?","那件荧光色外套怎么样？"],"line":["I'm not sure about that color.","那个颜色我有点拿不准。"],"reply":["Try the navy one.","试试藏青色那件。"]},
      {"scene":"imaging","role":"family","tone":"neutral","context":["Admit missing information","确实不知道"],"lead":["Will the report be ready today?","今天能拿到报告吗？"],"line":["I'm not sure about that. I'll ask the desk.","这个我不确定，我问下前台。"],"reply":["Thanks. Could you ask when they'll send the report?","谢谢，能问下他们什么时候发报告吗？"]}
    ]},
    {"id":"kind-of","en":"Kind of","note":["Before an adjective it often softens a statement. In “what kind of” it asks about type.","形容词前常表示有点，单独回答可以是算是吧。what kind of 则是问种类。"],"cases":[
      {"scene":"laundry","role":"room","tone":"hint","context":["Soften criticism","委婉提醒"],"lead":["Can I leave my clothes here?","衣服能放这儿吗？"],"line":["It's kind of crowded in here.","这里有点挤了。"],"reply":["I'll take mine upstairs.","我把我的拿上楼。"]},
      {"scene":"campus","role":"friend","tone":"awkward","context":["Give a partial yes","不完全肯定"],"lead":["Do you know the new TA?","你认识新助教吗？"],"line":["Kind of. We met once.","算是吧，见过一次。"],"reply":["Can you introduce us?","能介绍我们认识吗？"]},
      {"scene":"hardware","role":"clerk","tone":"curious","context":["Ask about type","询问种类"],"lead":["You'll need a different screw.","得换一种螺丝。"],"line":["What kind of screw do I need?","要哪种螺丝？"],"reply":["One with a flat head.","平头的。"]}
    ]},
    {"id":"i-guess-so","en":"I guess so","note":["Often a hesitant yes. It can sound unenthusiastic when someone asks whether you want to join them.","往往带着犹豫或勉强。真心想去就给更热情的答复，别让朋友以为你被迫答应。"],"cases":[
      {"scene":"chinese","role":"friend","tone":"unsure","context":["Reluctantly agree","勉强同意"],"lead":["Should we share the spicy noodles?","要不要一起点辣面？"],"line":["I guess so. Can we get them mild?","也行吧，能要微辣的吗？"],"reply":["I'll ask them to go easy on the chili.","我请他们少放点辣椒。"]},
      {"scene":"library","role":"student","tone":"doubt","context":["Infer without certainty","不确定地推测"],"lead":["Is the library closed?","图书馆关门了？"],"line":["I guess so. The lights are off.","看起来是，灯都关了。"],"reply":["Let's check the hours.","查查开放时间吧。"]},
      {"scene":"bedroom","role":"partner","tone":"tired","context":["Give in after hesitation","终于让步"],"lead":["Should we call it a night?","今天就到这儿吧？"],"line":["Yeah, I guess so. It's past midnight.","嗯，好吧，都过十二点了。"],"reply":["I'll turn off the lamp.","我来关灯。"]}
    ]},
    {"id":"id-rather-not","en":"I'd rather not","note":["A clear but polite boundary. You can decline without giving private reasons.","委婉但明确地表示不愿意。无需透露隐私，也可以顺带提出替代方案。"],"cases":[
      {"scene":"office","role":"peer","tone":"firm","context":["Keep information private","保留隐私"],"lead":["How much was your bonus?","你奖金多少？"],"line":["I'd rather not say.","我不太想说。"],"reply":["Fair enough. That's personal.","可以理解，这属于个人隐私。"]},
      {"scene":"concert","role":"friend","tone":"hint","context":["Decline a photo","拒绝拍照"],"lead":["Want to be in the photo?","要入镜吗？"],"line":["I'd rather not. I'll take it for you.","我就不拍了，我帮你们拍。"],"reply":["Thanks, everyone's in frame now.","谢谢，这样大家都拍进来了。"]},
{"scene":"rental","role":"clerk","tone":"polite","context":["Decline an extra","拒绝附加项目"],"lead":["Want to upgrade the car?","想升级车型吗？"],"line":["I'd rather not. The small one's fine.","不用了，小车就行。"],"reply":["I'll keep your original booking.","那我保留原来的预订。"]}
    ]}
  ]},
  {"id":"repair","title":["Clearing things up","道歉与澄清"],"phrases":[
    {"id":"my-bad","en":"My bad","note":["A quick informal apology for a small slip. If someone was hurt, say what happened and how you'll fix it.","熟人之间认个小错很自然。真的造成麻烦时，要具体道歉和补救。"],"cases":[
      {"scene":"laundromat","role":"room","tone":"sorry","context":["Apologize for forgetting","忘了做事"],"lead":["Did you leave the towels in the dryer?","你把毛巾落在烘干机里了吗？"],"line":["My bad. I'll go get them.","怪我，我去拿。"],"reply":["Grab the basket too.","把篮子也带上。"]},
      {"scene":"dininghall","role":"student","tone":"awkward","context":["Correct a mix-up","拿错东西"],"lead":["I think that's my sandwich.","那好像是我的三明治。"],"line":["Oh, my bad! I haven't touched it.","哎呀，拿错了！我还没动。"],"reply":["Yours is the one without cheese.","没加奶酪那份是你的。"]},
      {"scene":"stadium","role":"team","tone":"easy","context":["Admit a bad pass","承认传球失误"],"lead":["I couldn't reach that pass.","那一球我够不着。"],"line":["My bad. I threw it too high.","怪我，传高了。"],"reply":["Aim a little lower next time.","下次传低点。"]}
    ]},
    {"id":"never-mind","en":"Never mind","note":["It can withdraw a request or set a topic aside. Said sharply, it can signal annoyance.","可以撤回请求，也能放下一个话题。突然冷冷地说可能让对方觉得你不耐烦。"],"cases":[
      {"scene":"bathroom","role":"sibling","tone":"relief","context":["Withdraw a request","撤回请求"],"lead":["Do you still need a towel?","还要毛巾吗？"],"line":["Never mind, I found one.","不用了，我找到了。"],"reply":["I'll put this one back.","那我把这条放回去。"]},
      {"scene":"publiclibrary","role":"clerk","tone":"polite","context":["Change the request","换个请求"],"lead":["Which printer did you mean?","您说哪台打印机？"],"line":["Never mind the printer. Can I scan this instead?","先不管打印机了，能改成扫描吗？"],"reply":["The scanner's upstairs.","扫描仪在楼上。"]},
      {"scene":"kitchenpro","role":"peer","tone":"urgent","context":["Shift priorities","调整先后顺序"],"lead":["Should I finish the dishes?","要先洗完餐具吗？"],"line":["Never mind those for now. I need help up front.","先别管那些了，前面需要帮忙。"],"reply":["I'll grab my apron.","我拿上围裙就去。"]}
    ]},
    {"id":"its-fine","en":"It's fine","note":["It can reassure someone or accept an imperfect solution. A short answer without warmth can hide hurt.","可以是真没事，也可以是勉强接受。只说这两个词，语气冷淡时可能让人担心你还在生气。"],"cases":[
      {"scene":"convenience","role":"clerk","tone":"gentle","context":["Reassure the cashier","安慰店员"],"lead":["Sorry about the wait.","抱歉，让您久等了。"],"line":["It's fine. I'm in no hurry.","没事，我不赶时间。"],"reply":["Thanks for your patience.","谢谢您耐心等待。"]},
      {"scene":"furniture","role":"partner","tone":"unsure","context":["Settle for now","暂时将就"],"lead":["Is this table big enough?","这桌子够大吗？"],"line":["It's fine for now, I guess.","暂时够用吧。"],"reply":["We can get a bigger one later.","以后再换张大的。"]},
      {"scene":"living","role":"friend","tone":"hurt","context":["Close a painful topic","回避伤心事"],"lead":["Do you want to talk about last night?","想聊聊昨晚的事吗？"],"line":["It's fine. I'd rather not talk about it.","没事，我不想谈这个。"],"reply":["I'm here if you change your mind.","想聊了我就在。"]}
    ]},
    {"id":"dont-worry-about-it","en":"Don't worry about it","note":["Identify what “it” refers to. You might be forgiving a mistake, treating a friend or taking over a task.","先找 it 指的是什么，才能判断是在原谅小失误、请客还是替人接手。"],"cases":[
      {"scene":"entryway","role":"guest","tone":"gentle","context":["Forgive a small accident","不计较小意外"],"lead":["I tracked mud into your house.","我把泥踩进你家了。"],"line":["Don't worry about it. It wipes right off.","没事，一擦就掉。"],"reply":["Let me grab a paper towel.","我拿张纸巾来。"]},
      {"scene":"cafe","role":"friend","tone":"warm","context":["Waive repayment","不用还钱"],"lead":["How much do I owe you for coffee?","咖啡钱我给你多少？"],"line":["Don't worry about it. It's my treat.","不用了，这次我请。"],"reply":["Next one's on me.","下次我请。"]},
      {"scene":"office","role":"peer","tone":"care","context":["Take over a task","替人接手"],"lead":["I haven't finished the mailing list.","邮件名单还没整理完。"],"line":["Don't worry about it. I'll finish it tonight.","不用操心，我今晚弄完。"],"reply":["I'll send you what I have.","我把做好的部分发你。"]}
    ]},
    {"id":"thats-on-me","en":"That's on me","note":["At a meal it may mean I'll pay. With a mistake it means I take responsibility. Check for a bill, an error or a duty.","吃饭时可能是我买单，出错时是怪我，安排工作时也可以主动担责。"],"cases":[
      {"scene":"buffet","role":"friend","tone":"warm","context":["Pay for something","主动买单"],"lead":["Should we split the cost of dessert?","甜点钱平摊吗？"],"line":["That's on me. You paid for lunch.","甜点我请，你付了午饭钱。"],"reply":["Thanks, I'll get the drinks.","谢谢，饮料我来。"]},
      {"scene":"parcels","role":"customer","tone":"sorry","context":["Own a mistake","承认错误"],"lead":["The address on this label is wrong.","这标签上的地址不对。"],"line":["That's on me. I'll print a new one.","是我弄错了，我重打一张。"],"reply":["Let me check the zip code too.","我也核对一下邮编。"]},
      {"scene":"community","role":"peer","tone":"formal","context":["Accept a duty","认领任务"],"lead":["Who's responsible for booking the room?","预订场地谁负责？"],"line":["That's on me. I'll call today.","我负责，今天就打电话。"],"reply":["Let us know the rental fee.","租金多少告诉大家。"]}
    ]},
    {"id":"i-didnt-catch-that","en":"I didn't catch that","note":["Use this for something you missed. Ask for just the number or name if you heard the rest.","没听清时可以请对方重复。只漏了一个数字或名字就具体问那一处。"],"cases":[
      {"scene":"pharmacy","role":"staff","tone":"polite","context":["Request repetition","请对方重复"],"lead":["Your order's at the other counter.","您的订单在另一个柜台。"],"line":["Sorry, I didn't catch that. Could you repeat it?","不好意思，没听清，能再说一遍吗？"],"reply":["Try the counter by the door.","去门边的柜台看看。"]},
      {"scene":"defense","role":"prof","tone":"formal","context":["Verify a number","核实数字"],"lead":["I mean the sample on slide thirteen.","我指第十三页的样本。"],"line":["I didn't catch that number. Thirteen or thirty?","数字没听清，是十三还是三十？"],"reply":["Thirteen, the one with the chart.","十三，有图表的那页。"]},
      {"scene":"police","role":"clerk","tone":"neutral","context":["Ask for spelling","询问拼写"],"lead":["It's on Beech Street.","在比奇街。"],"line":["I didn't catch that street name. Could you spell it?","街名没听清，能拼一下吗？"],"reply":["B, E, E, C, H.","拼作 B、E、E、C、H。"]}
    ]}
  ]},
  {"id":"wrap","title":["Wrapping up","确认与告别"],"phrases":[
    {"id":"sounds-like-a-plan","en":"Sounds like a plan","note":["This accepts a concrete proposal. Repeat the time or say what you'll do next to confirm the details.","这句话常用来敲定具体提议。复述时间或分工就能把关键细节顺便确认下来。"],"cases":[
      {"scene":"zoo","role":"friend","tone":"excited","context":["Confirm a time","确认碰头时间"],"lead":["Let's meet by the penguins at ten.","十点在企鹅馆边上见吧。"],"line":["Sounds like a plan. Ten it is!","就这么定，十点见！"],"reply":["I'll text you the map.","我把地图发你。"]},
      {"scene":"firehouse","role":"peer","tone":"formal","context":["Agree on duties","确认分工"],"lead":["I'll lead the tour if you welcome the group.","我带队参观，你接待大家好吗？"],"line":["Sounds like a plan. I'll be at the entrance.","行，我在入口等。"],"reply":["The bus arrives at nine.","大巴九点到。"]},
      {"scene":"fuel","role":"partner","tone":"easy","context":["Accept a travel plan","同意出行安排"],"lead":["Let's fill up now and eat at the next exit.","先加油，下个出口再吃饭吧。"],"line":["Sounds like a plan. I'll pump the gas.","好，就这么办，我来加油。"],"reply":["I'll grab some water.","我去拿点水。"]}
    ]},
    {"id":"im-all-set","en":"I'm all set","note":["This can mean ready, finished or already equipped. After an offer it often declines further help.","可以表示准备好了、办完了或东西齐了。回应店员的提议时常用来婉拒。"],"cases":[
      {"scene":"post","role":"clerk","tone":"polite","context":["Decline extras","拒绝加购"],"lead":["Do you need stamps too?","还需要邮票吗？"],"line":["I'm all set, thanks.","不用了，谢谢。"],"reply":["Here's your receipt and tracking number.","这是小票和物流单号。"]},
      {"scene":"airport","role":"partner","tone":"excited","context":["Ready to go","准备出发"],"lead":["Ready to leave for the airport?","可以去机场了吗？"],"line":["I'm all set. Passport's in my bag.","准备好了，护照在包里。"],"reply":["I'll call a car.","我叫车。"]},
      {"scene":"hardware","role":"staff","tone":"friendly","context":["Found everything","东西找齐了"],"lead":["Did you find the screws?","找到螺丝了吗？"],"line":["Yep, I'm all set now.","找到了，这下全齐了。"],"reply":["Checkout's straight ahead.","往前走就能结账。"]}
    ]},
    {"id":"ill-let-you-go","en":"I'll let you go","note":["A courteous exit from a call or chat. It gives both people an easy way to finish.","常用来结束电话或谈话，给双方一个自然收尾的机会。通常不是字面上的放你走。"],"cases":[
      {"scene":"office","role":"boss","tone":"polite","context":["End a work call","结束工作电话"],"lead":["My next meeting starts in a minute.","我下一场会马上开始。"],"line":["I'll let you go. Thanks for your time.","那不耽误您了，谢谢您抽时间。"],"reply":["Send me the draft later.","稍后把初稿发我。"]},
      {"scene":"emergency","role":"family","tone":"care","context":["Give someone space","让对方先忙"],"lead":["The nurse just came over.","护士过来了。"],"line":["I'll let you go. Call when you can.","那你先忙，方便再打来。"],"reply":["I'll call you back after I talk to the nurse.","我跟护士聊完给你回电话。"]},
      {"scene":"street","role":"neighbor","tone":"warm","context":["Wrap up a chance encounter","结束偶遇寒暄"],"lead":["I should get these groceries home.","我得把买的菜拿回家。"],"line":["I'll let you go. Nice seeing you!","不耽误你了，见到你真好！"],"reply":["See you around the neighborhood!","回头在小区见！"]}
    ]},
    {"id":"take-care","en":"Take care","note":["Alone it's a farewell. With of it can mean care for a person or handle a task.","单说是道别。加上 of 可以是照顾人或动物，也可以指负责处理一件事。"],"cases":[
      {"scene":"checkup","role":"doc","tone":"warm","context":["Say goodbye","礼貌告别"],"lead":["We'll see you next year.","明年再见。"],"line":["Thanks. Take care!","谢谢，保重！"],"reply":["You too.","你也是。"]},
      {"scene":"vet","role":"friend","tone":"neutral","context":["Care for a pet","照看宠物"],"lead":["Who's watching your cat?","谁帮你看猫？"],"line":["My sister will take care of her.","我姐姐会照顾它。"],"reply":["Does she have a key?","她有钥匙吗？"]},
      {"scene":"cityhall","role":"peer","tone":"formal","context":["Handle a task","处理事务"],"lead":["Did anyone book the room?","有人订会议室了吗？"],"line":["I'll take care of it right now.","我现在就去办。"],"reply":["I'll send out the agenda.","我去发议程。"]}
    ]},
    {"id":"catch-you-later","en":"Catch you later","note":["A casual goodbye can leave the next meeting open. Add a time or place if you mean a real plan.","熟人间随口告别，不一定约好稍后见。如果真有安排就加上时间或地点。"],"cases":[
      {"scene":"dininghall","role":"student","tone":"easy","context":["Leave for class","去上课前告别"],"lead":["I need to get to class. Good luck on your quiz!","我得去上课了，祝你小测顺利！"],"line":["Thanks! Catch you later!","谢啦，回头见！"],"reply":["See you after class.","下课见。"]},
      {"scene":"gym","role":"team","tone":"friendly","context":["Confirm a later meeting","确认稍后再见"],"lead":["You coming to practice tonight?","今晚来训练吗？"],"line":["Yep, catch you later at the gym.","来，晚点健身房见。"],"reply":["I'll bring the ball.","我带球。"]},
      {"scene":"bedroom","role":"close","tone":"tired","context":["End a late call","结束深夜电话"],"lead":["You're yawning again.","你又打哈欠了。"],"line":["Yeah, catch you later. I'm turning in.","嗯，回头聊，我睡了。"],"reply":["Sleep well!","睡个好觉！"]}
    ]},
    {"id":"have-a-good-one","en":"Have a good one","note":["An informal US goodbye. “One” often stands for the day or evening. “You too” is usually enough.","美式日常告别，one 往往代指这一天或接下来的时光。回一句 You too 就很自然。"],"cases":[
      {"scene":"convenience","role":"customer","tone":"friendly","context":["End a transaction","结账道别"],"lead":["Can I tap my card here?","我能在这儿感应刷卡吗？"],"line":["Yep, you're all paid up. Have a good one!","可以，已经付好了。祝您今天愉快！"],"reply":["You too! Thanks for the receipt.","您也是！谢谢你给我小票。"]},
      {"scene":"parking","role":"peer","tone":"easy","context":["Leave work on Friday","周五下班道别"],"lead":["I'm heading home.","我回家了。"],"line":["Have a good one. See you Monday!","周末愉快，周一见！"],"reply":["Enjoy the weekend!","周末愉快！"]},
      {"scene":"cafe","role":"friend","tone":"warm","context":["Wish someone a good outing","祝朋友玩得开心"],"lead":["We're off to the game.","我们去看球了。"],"line":["Have a good one! Hope your team wins.","玩得开心，祝你们队赢球。"],"reply":["I'll send you pictures from the game.","我从球场给你发照片。"]}
    ]}
  ]}
];
const replyComparisons = [
  {"pair":["fair-enough","that-makes-sense"],"note":["Fair enough accepts a position. That makes sense says you can follow the reasoning.","前者接受对方的立场，后者表示逻辑上讲得通。你可以懂他的道理，却仍有不同意见。"]},
  {"pair":["you-bet","you-got-it"],"note":["You bet can be an enthusiastic yes. You got it can promise action on a request.","前者可以热情地说当然，后者常带有收到、我这就办的意思。"]},
  {"pair":["tell-me-about-it","i-hear-you"],"note":["Tell me about it often shares the same frustration. I hear you acknowledges the other person's experience.","前者常是我也有同感，后者是在承认对方的感受，不一定自己也经历过。"]},
  {"pair":["sounds-good","sounds-like-a-plan"],"note":["Both approve a suggestion. Sounds like a plan fits especially well when the next steps are clear.","提议不错，两句都能说。已经谈好时间地点时，后者有就这么定的味道。"]},
  {"pair":["exactly","right"],"note":["Exactly emphasizes a precise match. Right can be a lighter acknowledgment.","前者强调完全说中，后者可以只是应一声表示听到了。"]},
  {"pair":["im-with-you","i-hear-you"],"note":["I'm with you on this can express support. I hear you leaves more room to disagree.","说前一句可以表态支持，后一句表示听进去了，后面仍可说出不同看法。"]},
  {"pair":["im-good","im-all-set"],"note":["I'm good can answer a greeting. I'm all set usually signals readiness or no further need.","问近况可以答前一句，准备齐了常用后一句。谢绝额外帮助时两句都能用。"]},
  {"pair":["no-worries","dont-worry-about-it"],"note":["No worries is brief and casual. Don't worry about it can address a specific concern.","前者短而轻松，后者常针对具体顾虑。比如朋友想还咖啡钱，最好再说明这次你请。"]},
  {"pair":["youre-good","all-good"],"note":["You're good reassures a person. All good can describe the situation or the relationship.","前者安抚对方，说你没问题。后者还能用来确认事情办妥或关系没事。"]},
  {"pair":["anytime","you-bet"],"note":["After thanks, both work. Anytime can suggest you're happy to help again.","回应感谢两者都行。前者还可以带出下次有事也可以找我的意思。"]},
  {"pair":["i-mean","actually"],"note":["I mean clarifies what you meant. Actually often corrects an assumption or adds a surprising fact.","前者常是我想说的是，后者常用来纠正预设或补充意外信息。"]},
  {"pair":["you-know-what","by-the-way"],"note":["You know what often leads into a fresh decision. By the way adds a side point.","临时改主意常用前者，顺便想起一件事用后者。"]},
  {"pair":["well","anyway"],"note":["Well gives you time to formulate a response. Anyway often redirects the conversation.","还在组织语言时可以用前者，想把话题拉回来时用后者。"]},
  {"pair":["by-the-way","anyway"],"note":["By the way takes a detour. Anyway can bring you back.","前者常把话题岔开一下，后者可以把话题拉回去。"]},
  {"pair":["no-way","youre-kidding"],"note":["Both can express disbelief. Only No way works by itself as a strong refusal here.","两者都能表示不敢相信。要一口回绝一项提议，用前者更明确。"]},
  {"pair":["for-real","seriously"],"note":["For real is casual. Seriously can turn a joking exchange into a sincere question.","两句都能问真的吗。前者更随意，后者还可以提醒对方接下来要说正经事。"]},
  {"pair":["oh-wow","good-for-you"],"note":["Oh wow reacts to news. Good for you specifically recognizes the person's achievement or choice.","前者是对消息的反应，可能是惊喜也可能是同情。后者侧重肯定对方的行动。"]},
  {"pair":["got-it","you-got-it"],"note":["Got it confirms your understanding. You got it can confirm someone else's answer or accept a task.","少一个 you，方向就变了。前者常是我懂了，后者可以是你答对了或包在我身上。"]},
  {"pair":["i-see","that-makes-sense"],"note":["I see signals understanding. That makes sense also acknowledges the logic.","前者表示听懂了，后者进一步肯定解释有道理。"]},
  {"pair":["go-on","go-ahead"],"note":["Go on invites someone to continue. Go ahead often lets them start or take a turn.","前者常让人接着讲，后者常是请别人开始或先来。"]},
  {"pair":["there-you-go","here-you-go"],"note":["Both can accompany a handoff. There you go can also encourage someone who just got it right.","递东西时两句都自然。对方刚做对一个动作时，前者还能用来鼓励他。"]},
  {"pair":["let-me-see","hang-on"],"note":["Let me see gives a reason to pause. Hang on directly asks the other person to wait.","前者侧重我想想或我查查，后者直接请对方等一下。"]},
  {"pair":["i-got-you","you-got-it"],"note":["I got you offers personal support. You got it often means a request has been accepted.","前者常是我来帮你，后者常是没问题，这就办。注意 you 在句子里的位置。"]},
  {"pair":["im-down","im-in"],"note":["I'm down shows willingness. I'm in can sound more like a commitment to join.","朋友提议时前者常是我愿意，后者有算上我一个的意思。两者都比较口语。"]},
  {"pair":["works-for-me","sounds-good"],"note":["Works for me confirms practical fit. Sounds good expresses approval.","说时间合适，前者强调我这边能安排。后者更像听起来不错。"]},
  {"pair":["its-up-to-you","works-for-me"],"note":["It's up to you gives the decision away. Works for me accepts a specific option.","前者把选择权交给对方，后者是接受对方已经提出的安排。"]},
  {"pair":["play-it-by-ear","well-see"],"note":["Play it by ear proposes adapting as you go. We'll see leaves the answer open.","前者建议边走边看，后者暂时不给答案，有时是婉拒。"]},
  {"pair":["it-depends","well-see"],"note":["It depends points to a condition. We'll see defers a decision.","前者引出条件，后者把决定留到以后。"]},
  {"pair":["not-really","id-rather-not"],"note":["Not really softens a negative answer. I'd rather not draws a clearer boundary.","前者常表示不太是或不太想，后者更明确地表示我不愿意。"]},
  {"pair":["im-not-sure-about-that","i-guess-so"],"note":["I'm not sure about that can question a claim. I guess so leans toward a hesitant yes.","前者可以是对对方观点存疑，后者更接近没把握地点头。"]},
  {"pair":["kind-of","i-guess-so"],"note":["Kind of signals partial truth. I guess so signals uncertainty about the whole answer.","前者像是有一点，后者像是我想应该是吧。"]},
  {"pair":["my-bad","thats-on-me"],"note":["My bad is very informal. That's on me can take clearer responsibility, including at work.","前者适合小事。后者能更明确地揽下责任，工作中还可以跟上补救方案。"]},
  {"pair":["never-mind","dont-worry-about-it"],"note":["Never mind can withdraw your own request. Don't worry about it often releases someone else from a concern.","前者常是我刚才说的不用了，后者是你不必为这事担心。"]},
  {"pair":["its-fine","no-worries"],"note":["It's fine can sound lukewarm. No worries tends to sound more relaxed after a minor apology.","前者语气冷淡时可能显得有些勉强。回应小失误时后者通常更轻松。"]},
  {"pair":["i-didnt-catch-that","i-see"],"note":["I didn't catch that asks for help hearing or understanding. I see indicates you understood.","没听清用前者，弄明白之后可以用后者回应。"]},
  {"pair":["ill-let-you-go","catch-you-later"],"note":["I'll let you go creates a polite exit. Catch you later is a casual goodbye.","前者给谈话找个自然的结束点，后者直接和熟人告别。"]},
  {"pair":["take-care","have-a-good-one"],"note":["Take care can sound more personal. Have a good one is common in quick everyday encounters.","前者常多一点关心，后者在便利店结账等短暂接触中很常见。"]}
];
