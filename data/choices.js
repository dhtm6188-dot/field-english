// English first. Asterisks mark the exact spoken forms. Panorama points start at one.
const choiceTopics = [
  {"id":"senses","title":["Senses","看与听"],"sets":[
    {"id":"look","label":"看","note":["Look at directs your eyes, see means something is visible to you, and watch follows an action over time. Both see a movie and watch a movie are natural.","look at 是把目光转过去，see 是看得见或看到了，watch 是持续看动作或变化。看电影可以说 see a movie，也可以说 watch a movie。"],"together":["*Look* over there. Can you *see* the kids *watching* the parade?","看那边。你看得见那几个在看游行的孩子吗？"],"terms":[
      {"word":"look","ipa":["lʊk","lʊk"],"sense":["direct your eyes","把目光转过去"],"examples":[
        {"scene":"airport","point":1,"xy":[242,109],"anchor":["departures board","航班出发信息屏"],"lead":["Where can I find our gate number?","在哪儿看登机口号？"],"reply":["*Look at* the departures board.","看看出发信息屏。"]},
        {"scene":"vision","point":1,"xy":[470,142],"anchor":["eye chart","视力表"],"lead":["Where should I face?","我该朝哪儿看？"],"reply":["Please *look at* the eye chart.","请看视力表。"]}
      ]},
      {"word":"see","ipa":["siː","siː"],"sense":["perceive with your eyes","看得见"],"examples":[
        {"scene":"street","point":14,"xy":[929,192],"anchor":["traffic light","红绿灯"],"lead":["Is the light green yet?","灯变绿了吗？"],"reply":["I can't *see* it from here.","我从这儿看不见。"]},
        {"scene":"beach","point":5,"xy":[676,178],"anchor":["pier","栈桥"],"lead":["How far is the pier?","码头有多远？"],"reply":["You can *see* it from our hotel.","从酒店就能看到。"]}
      ]},
      {"word":"watch","ipa":["wɑːtʃ","wɒtʃ"],"sense":["follow the action","持续观看"],"examples":[
        {"scene":"stadium","point":1,"xy":[718,492],"anchor":["running track","跑道"],"lead":["Are you running today?","你今天参赛吗？"],"reply":["No, I'm here to *watch* the race.","不，我是来看比赛的。"]},
        {"scene":"park","point":41,"xy":[1396,365],"anchor":["duck","鸭子"],"lead":["Why are you sitting here?","你怎么坐这儿？"],"reply":["I like to *watch* the ducks swim.","我喜欢看鸭子游泳。"]}
      ]},
    ]},
    {"id":"hear","label":"听","note":["You can hear a sound without trying. Listen to someone when you want to pay attention. In a call, Can you hear me? checks the audio.","hear 是声音传到耳朵里，listen to 是主动去听。通话时问 Can you hear me? 是检查声音，Are you listening? 则可能像在责问。"],"together":["I *listened*, but I didn't *hear* a thing.","我仔细听了，但什么都没听见。"],"terms":[
      {"word":"hear","ipa":["hɪr","hɪə"],"sense":["perceive sound","听得见"],"examples":[
        {"scene":"meeting","point":17,"xy":[457,215],"anchor":["video call","视频通话"],"lead":["Is my mic working?","麦克风好用吗？"],"reply":["I can *hear* you just fine.","听你说话很清楚。"]},
        {"scene":"bedroom","point":1,"xy":[863,463],"anchor":["bed","床"],"lead":["Did the storm wake you?","昨晚暴雨吵醒你了吗？"],"reply":["I didn't *hear* a thing.","我什么都没听见。"]}
      ]},
      {"word":"listen","ipa":["ˈlɪsən","ˈlɪsən"],"sense":["pay attention to sound","专心听"],"examples":[
        {"scene":"concert","point":10,"xy":[1246,220],"anchor":["drummer","鼓手"],"lead":["What's special about this part?","这段特别在哪儿？"],"reply":["*Listen to* the drummer here.","仔细听这里的鼓点。"]},
        {"scene":"dorm","point":55,"xy":[256,806],"anchor":["headphones","耳机"],"lead":["What are the headphones for?","怎么戴上耳机了？"],"reply":["I want to *listen to* a podcast.","我想听个播客。"]}
      ]},
    ]},
    {"id":"notice","label":"注意到与认出","note":["Notice means a detail catches your attention. Recognize connects what you see or hear to something familiar.","notice 是留意到一个细节。recognize 是凭过去的印象认出来。可以先注意到有人，再认出那是谁。"],"together":["I *noticed* a man waving, but I didn't *recognize* him.","我注意到有人在挥手，但没认出他是谁。"],"terms":[
      {"word":"notice","ipa":["ˈnoʊtɪs","ˈnəʊtɪs"],"sense":["become aware","注意到变化"],"examples":[
        {"scene":"salon","point":7,"xy":[464,202],"anchor":["haircut","理发"],"lead":["How's my new haircut?","新发型怎么样？"],"reply":["I didn't *notice* the change at first.","我起初没注意到变化。"]},
        {"scene":"kitchen","point":1,"xy":[148,195],"anchor":["refrigerator","冰箱，冷藏柜"],"lead":["Is the fridge still humming?","冰箱还嗡嗡响吗？"],"reply":["I only *notice* it at night.","我只在夜里才留意到这声音。"]}
      ]},
      {"word":"recognize","ipa":["ˈrekəɡnaɪz","ˈrekəɡnaɪz"],"sense":["identify a familiar thing","凭印象认出"],"examples":[
        {"scene":"campus","point":1,"xy":[302,90],"anchor":["library","图书馆"],"lead":["Do you know that guy by the library?","认识图书馆旁那个人吗？"],"reply":["I *recognize* his face, but I can't remember his name.","我认得他的脸，但忘了名字。"]},
        {"scene":"cafe","point":1,"xy":[496,690],"anchor":["latte","拿铁"],"lead":["How did you know it was me?","你怎么知道是我？"],"reply":["I'd *recognize* your voice anywhere.","在哪儿我都认得出你的声音。"]}
      ]},
    ]},
    {"id":"smell","label":"闻起来与尝起来","note":["Smell describes what your nose detects. Taste describes flavor. When describing food, follow these verbs with an adjective.","smell 说鼻子闻到的气味，taste 说入口的味道。描述食物时，后面常直接接形容词。"],"together":["It *smells* sweet but *tastes* sour.","它闻着甜，尝起来却是酸的。"],"terms":[
      {"word":"smell","ipa":["smel","smel"],"sense":["detect an odor","闻气味"],"examples":[
        {"scene":"bakery","point":1,"xy":[668,119],"anchor":["baguette","法棍"],"lead":["You haven't tried the bread yet.","你还没尝面包呢。"],"reply":["I can *smell* it from the street!","我在街上就闻到香味了！"]},
        {"scene":"garage","point":2,"xy":[121,350],"anchor":["engine","发动机"],"lead":["What's wrong?","怎么了？"],"reply":["I *smell* something burning.","我闻到一股焦味。"]}
      ]},
      {"word":"taste","ipa":["teɪst","teɪst"],"sense":["detect a flavor","尝味道"],"examples":[
        {"scene":"diner","point":10,"xy":[1068,572],"anchor":["salad","沙拉"],"lead":["Is the dressing too sour?","沙拉酱太酸吗？"],"reply":["I can really *taste* the lemon.","柠檬味很明显。"]},
        {"scene":"cafe","point":2,"xy":[327,709],"anchor":["iced coffee","冰咖啡"],"lead":["Did they add sugar?","他们加糖了吗？"],"reply":["Take a sip. Does it *taste* sweet?","抿一口，尝着甜吗？"]}
      ]},
    ]},
    {"id":"touch","label":"触碰与感受","note":["Touch names the contact. Feel can tell you what that contact is like. Feel also describes a sensation without deliberate touch.","touch 说碰到的动作。feel 可以说摸起来怎样，也可以说身体感觉到什么。想请人摸摸质地，可以说 Feel this."],"together":["Don't *touch* the pan. I can *feel* the heat from here.","别碰锅，我在这里都能感到热气。"],"terms":[
      {"word":"touch","ipa":["tʌtʃ","tʌtʃ"],"sense":["make contact","碰一下"],"examples":[
        {"scene":"museum","point":10,"xy":[1322,184],"anchor":["gallery","展馆"],"lead":["Can we handle the exhibits?","展品能上手吗？"],"reply":["Please don't *touch* the fossils.","请别碰化石。"]},
        {"scene":"electronics","point":2,"xy":[1199,351],"anchor":["computer monitor","电脑显示器"],"lead":["How did you leave a fingerprint?","怎么留下指纹的？"],"reply":["I didn't mean to *touch* the screen.","我不是故意碰屏幕的。"]}
      ]},
      {"word":"feel","ipa":["fiːl","fiːl"],"sense":["sense a texture or sensation","感受到"],"examples":[
        {"scene":"clothing","point":2,"xy":[211,382],"anchor":["jacket","夹克"],"lead":["Is the lining rough?","衬里粗糙吗？"],"reply":["It doesn't *feel* rough to me.","我摸着不觉得粗糙。"]},
        {"scene":"balcony","point":4,"xy":[1310,312],"anchor":["railing","栏杆"],"lead":["Should I get a jacket?","要拿件外套吗？"],"reply":["Can you *feel* that breeze?","感觉到那阵风了吗？"]}
      ]},
    ]},
  ]},
  {"id":"talk","title":["Talking","说与问"],"sets":[
    {"id":"say","label":"说","note":["Say introduces the words. Tell often names the listener first. Speak works for languages and formal requests. Talk stresses conversation. Speak and talk often overlap.","say 看说了什么，tell 常先接听话的人。说某种语言用 speak，聊一件事常用 talk about。speak 和 talk 有时可以互换，前者常稍正式。"],"together":["We *talked* for an hour. She *told* me she *speaks* French, but she didn't *say* where she learned it.","我们聊了一小时。她告诉我她会说法语，但没说是在哪儿学的。"],"terms":[
      {"word":"say","ipa":["seɪ","seɪ"],"sense":["put something into words","说出内容"],"examples":[
        {"scene":"interview","point":4,"xy":[1277,352],"anchor":["interviewer","面试官"],"lead":["What should I do when I walk in?","进去第一句该怎么说？"],"reply":["Just *say* hello and introduce yourself.","先打声招呼，介绍一下自己。"]},
        {"scene":"airport","point":33,"xy":[1273,318],"anchor":["gate agent","登机口工作人员"],"lead":["What did the agent announce?","工作人员刚宣布什么？"],"reply":["I heard her *say* the gate had changed.","我听她说换登机口了。"]}
      ]},
      {"word":"tell","ipa":["tel","tel"],"sense":["give someone information","告诉某人"],"examples":[
        {"scene":"station","point":13,"xy":[1519,651],"anchor":["platform","站台"],"lead":["I'm lost. Can you help?","我迷路了，能帮忙吗？"],"reply":["Sure. Can you *tell* me your platform number?","可以，能告诉我你的站台号吗？"]},
        {"scene":"office","point":48,"xy":[365,387],"anchor":["desk phone","办公电话"],"lead":["What if Sam calls?","萨姆打来怎么办？"],"reply":["Please *tell* him I'll call back.","请告诉他我会回电话。"]}
      ]},
      {"word":"speak","ipa":["spiːk","spiːk"],"sense":["use a language or request a conversation","说某种语言或正式通话"],"examples":[
        {"scene":"hotel","point":3,"xy":[1516,440],"anchor":["front desk","酒店前台"],"lead":["Do you need an interpreter?","需要口译吗？"],"reply":["No, I *speak* English.","不用，我会说英语。"]},
        {"scene":"clinic","point":28,"xy":[810,408],"anchor":["desk phone","办公电话"],"lead":["How can I direct your call?","请问帮您转给谁？"],"reply":["May I *speak* to Dr. Lee?","我能和李医生通话吗？"]}
      ]},
      {"word":"talk","ipa":["tɔːk","tɔːk"],"sense":["have a conversation","交谈"],"examples":[
        {"scene":"cafe","point":76,"xy":[1543,533],"anchor":["round table","圆桌"],"lead":["What's on your mind?","你在想什么？"],"reply":["Can we *talk* about the trip?","我们能聊聊旅行的事吗？"]},
        {"scene":"dorm","point":1,"xy":[1587,487],"anchor":["twin bed","单人床"],"lead":["Are you two still upset?","你俩还在生气吗？"],"reply":["We need to *talk* things over.","我们得坐下来好好谈谈。"]}
      ]},
    ]},
    {"id":"ask","label":"问人和提出请求","note":["Ask works with a question or a person plus for. Request often takes the thing directly and sounds more formal, especially on a form.","ask 可以问问题，也可以 ask someone for something。request 作动词常直接接所需的东西，在表格和正式申请中常见。"],"together":["I *asked* the clerk how to *request* a copy.","我问了办事员怎样申请一份副本。"],"terms":[
      {"word":"ask","ipa":["æsk","ɑːsk"],"sense":["pose a question","开口问"],"examples":[
        {"scene":"classroom","point":63,"xy":[597,481],"anchor":["student","学生"],"lead":["Anything unclear?","哪里没听明白？"],"reply":["Can I *ask* a quick question?","我能问个小问题吗？"]},
        {"scene":"reception","point":1,"xy":[615,201],"anchor":["company directory","公司名录"],"lead":["How can I find her office?","怎么找她的办公室？"],"reply":["Let's *ask* someone for directions.","找个人问问路吧。"]}
      ]},
      {"word":"request","ipa":["rɪˈkwest","rɪˈkwest"],"sense":["make a formal request","正式申请"],"examples":[
        {"scene":"cityhall","point":1,"xy":[1410,160],"anchor":["city hall","市政厅"],"lead":["What does this button do?","这个按钮做什么的？"],"reply":["Click here to *request* a copy.","点这里申请副本。"]},
        {"scene":"hospital","point":1,"xy":[861,232],"anchor":["information desk","咨询台"],"lead":["How do I get my records?","怎么拿到我的病历？"],"reply":["You can *request* them at that desk.","可以去那个柜台申请。"]}
      ]},
    ]},
    {"id":"answer","label":"回答与回复","note":["Answer a question, a phone or an email directly. Reply usually takes to before the message or person. Both work for an email if you adjust the grammar.","answer 后直接接 question 或 the phone。reply 后要接对象时常加 to。回复邮件既可以 answer the email，也可以 reply to the email。"],"together":["I couldn't *answer* your call, so I *replied* to your text.","我当时没法接电话，就回了你的短信。"],"terms":[
      {"word":"answer","ipa":["ˈænsɚ","ˈɑːnsə"],"sense":["respond directly","直接作答或接电话"],"examples":[
        {"scene":"office","point":81,"xy":[412,306],"anchor":["answer the phone","接电话"],"lead":["Can you get that?","能帮我接一下吗？"],"reply":["Sure, I'll *answer* the phone.","好，我来接。"]},
        {"scene":"defense","point":1,"xy":[609,272],"anchor":["candidate","答辩人"],"lead":["Did the committee ask about cost?","委员会问成本了吗？"],"reply":["Yes, but I couldn't *answer* that question.","问了，不过我没能回答。"]}
      ]},
      {"word":"reply","ipa":["rɪˈplaɪ","rɪˈplaɪ"],"sense":["send a response","回复消息"],"examples":[
        {"scene":"study","point":1,"xy":[765,387],"anchor":["desk","书桌"],"lead":["Did you see my email?","看到我的邮件了吗？"],"reply":["Yes, I'll *reply* to it tonight.","看到了，我今晚回。"]},
        {"scene":"dorm","point":53,"xy":[765,343],"anchor":["smartphone","智能手机"],"lead":["Why the silence?","怎么没回音？"],"reply":["I forgot to *reply* to your text.","我忘了回你短信。"]}
      ]},
    ]},
    {"id":"explain","label":"解释与描述","note":["Explain helps someone understand how or why. Describe gives details someone can picture. Say explain it to me.","explain 讲清原理或原因，describe 提供特征让人能想象出来。请别人解释给你听说 explain it to me。"],"together":["I can *describe* the noise, but I can't *explain* what's causing it.","我能描述那种声音，但说不清是什么原因。"],"terms":[
      {"word":"explain","ipa":["ɪkˈspleɪn","ɪkˈspleɪn"],"sense":["make the reasoning clear","讲清原因"],"examples":[
        {"scene":"bank","point":62,"xy":[1600,263],"anchor":["loan officer","贷款专员"],"lead":["Does the fee make sense?","这笔费用你明白了吗？"],"reply":["Could you *explain* why it changed?","能解释一下为什么变了吗？"]},
        {"scene":"lab","point":1,"xy":[206,364],"anchor":["oscilloscope","示波器"],"lead":["Need a hand with the scope?","示波器需要帮忙吗？"],"reply":["Can you *explain* how it works?","能讲讲它的工作原理吗？"]}
      ]},
      {"word":"describe","ipa":["dɪˈskraɪb","dɪˈskraɪb"],"sense":["give identifying details","描述特征"],"examples":[
        {"scene":"police","point":21,"xy":[1126,352],"anchor":["police officer","警察"],"lead":["My bike's gone.","我的自行车不见了。"],"reply":["Can you *describe* it to me?","能描述一下它的样子吗？"]},
        {"scene":"realty","point":6,"xy":[240,200],"anchor":["agent","经纪人"],"lead":["Do you want photos?","你要看照片吗？"],"reply":["Could you *describe* the layout first?","能先描述一下户型吗？"]}
      ]},
    ]},
    {"id":"discuss","label":"讨论与聊天","note":["Discuss takes the subject directly. With talk, use about before the topic. Discuss can sound more focused, but both fit many meetings.","discuss 后直接跟议题。用 talk 说聊什么时加 about。discuss 常带有专门讨论的意味，会议上两种表达都能用。"],"together":["Let's *talk* about the trip now and *discuss* the budget tomorrow.","现在先聊聊旅行，明天再讨论预算。"],"terms":[
      {"word":"discuss","ipa":["dɪˈskʌs","dɪˈskʌs"],"sense":["examine a topic together","直接接议题"],"examples":[
        {"scene":"meeting","point":7,"xy":[972,527],"anchor":["conference table","会议桌"],"lead":["What's first on the agenda?","议程第一项是什么？"],"reply":["Let's *discuss* the budget.","我们先讨论预算吧。"]},
        {"scene":"professor","point":1,"xy":[548,402],"anchor":["professor","教授"],"lead":["Why did you book office hours?","为什么约了答疑时间？"],"reply":["I'd like to *discuss* my research plan.","我想讨论研究计划。"]}
      ]},
      {"word":"talk","ipa":["tɔːk","tɔːk"],"sense":["chat about a topic","聊起某事"],"examples":[
        {"scene":"pub","point":1,"xy":[518,565],"anchor":["pint of beer","一品脱啤酒"],"lead":["No work tonight, okay?","今晚不聊工作，好吗？"],"reply":["Fine, let's *talk* about the game.","好，聊聊比赛吧。"]},
        {"scene":"familymeal","point":1,"xy":[933,509],"anchor":["roast turkey","烤火鸡"],"lead":["What does everyone chat about at dinner?","大家吃饭都聊什么？"],"reply":["We usually *talk* about our day.","通常聊聊这一天的事。"]}
      ]},
    ]},
  ]},
  {"id":"exchange","title":["Exchange","借还与带东西"],"sets":[
    {"id":"borrow","label":"借","note":["The borrower gets the item. The lender gives it temporarily. Can I borrow your pen? and Can you lend me your pen? ask for the same thing.","先看主语。借进来的人 borrow，借出去的人 lend。同样是想借你的笔，既能问 Can I borrow your pen? 也能问 Can you lend me your pen?"],"together":["If you *lend* me your bike, I won't need to *borrow* one from Sam.","你要是把车借给我，我就不用找萨姆借了。"],"terms":[
      {"word":"borrow","ipa":["ˈbɑːroʊ","ˈbɒrəʊ"],"sense":["receive for a while","借进来"],"examples":[
        {"scene":"classroom","point":49,"xy":[1169,787],"anchor":["ballpoint pen","圆珠笔"],"lead":["Forgot your pen again?","又忘带笔了？"],"reply":["Can I *borrow* yours for a second?","能借你的用一下吗？"]},
        {"scene":"publiclibrary","point":83,"xy":[1215,382],"anchor":["check out a book","借书"],"lead":["What can I help you with?","有什么能帮你的吗？"],"reply":["I'd like to *borrow* these books.","我想借这几本书。"]}
      ]},
      {"word":"lend","ipa":["lend","lend"],"sense":["give for a while","借出去"],"examples":[
        {"scene":"dorm","point":57,"xy":[442,587],"anchor":["textbook","教科书"],"lead":["I left my textbook at home.","我把教材落家里了。"],"reply":["I can *lend* you mine until Friday.","我的可以借你用到周五。"]},
        {"scene":"bank","point":62,"xy":[1600,263],"anchor":["loan officer","贷款专员"],"lead":["Did you get the loan?","贷款批了吗？"],"reply":["The bank agreed to *lend* us the money.","银行同意借钱给我们了。"]}
      ]},
    ]},
    {"id":"bring","label":"带","note":["Bring moves something toward a person or meeting place. Take moves it to another place. Carry focuses on holding or supporting the load.","bring 常从接收方或碰头地点看“带来”，take 常从出发地看“带走”。carry 关注手提、怀抱或肩扛的动作。换个说话位置，选词也可能变。"],"together":["*Bring* the boxes here. I'll *carry* the heavy one and you can *take* the rest upstairs.","把箱子带过来。重的我搬，其余的你拿到楼上去。"],"terms":[
      {"word":"bring","ipa":["brɪŋ","brɪŋ"],"sense":["move toward us","带来"],"examples":[
        {"scene":"familymeal","point":10,"xy":[1393,270],"anchor":["salad","沙拉"],"lead":["What should I pack for dinner at your place?","去你家吃饭带什么？"],"reply":["Could you *bring* a salad over here?","能带份沙拉过来吗？"]},
        {"scene":"hotel","point":3,"xy":[1516,440],"anchor":["front desk","酒店前台"],"lead":["This is the front desk. We found your key.","这里是前台，找到您的钥匙了。"],"reply":["Could you *bring* my key up to my room?","能把我的钥匙送到房间来吗？"]}
      ]},
      {"word":"take","ipa":["teɪk","teɪk"],"sense":["move away from here","带去"],"examples":[
        {"scene":"post","point":7,"xy":[995,719],"anchor":["padded envelope","气泡信封"],"lead":["I'm heading out now.","我正要出门。"],"reply":["Can you *take* this to the post office?","能顺路把这个带去邮局吗？"]},
        {"scene":"airport","point":23,"xy":[247,465],"anchor":["passport","护照"],"lead":["What do I need for the trip?","这次出门要带什么？"],"reply":["Don't forget to *take* your passport with you.","别忘了随身带上护照。"]}
      ]},
      {"word":"carry","ipa":["ˈkæri","ˈkæri"],"sense":["support a load","搬、提或背"],"examples":[
        {"scene":"moving","point":86,"xy":[949,338],"anchor":["carry a couch","搬沙发"],"lead":["Will the couch fit in the elevator?","沙发塞得进电梯吗？"],"reply":["No, we'll have to *carry* it upstairs.","不行，得抬上楼。"]},
        {"scene":"market","point":68,"xy":[1583,741],"anchor":["paper bag","纸袋"],"lead":["Is one bag enough?","一个袋子够吗？"],"reply":["Two would be easier to *carry*.","分两个袋子更好提。"]}
      ]},
    ]},
    {"id":"buy","label":"买卖","note":["The buyer buys from someone. The seller sells to someone. Shop for describes looking and comparing before a purchase.","买方 buy from，卖方 sell to。shop for 只说明在挑选，最后未必买了。"],"together":["We *shopped for* a desk, *bought* a new one and *sold* the old one.","我们挑了挑书桌，买了一张新的，把旧的卖了。"],"terms":[
      {"word":"buy","ipa":["baɪ","baɪ"],"sense":["pay to get something","花钱买入"],"examples":[
        {"scene":"farmers","point":1,"xy":[99,561],"anchor":["zucchini","西葫芦"],"lead":["Did you grow this zucchini?","这西葫芦是你种的？"],"reply":["No, I *bought* it at the market.","不是，我在市场买的。"]},
        {"scene":"bakery","point":8,"xy":[1312,496],"anchor":["bagel","贝果"],"lead":["Are these bagels free?","贝果免费吗？"],"reply":["No, you have to *buy* them separately.","不，得另外买。"]}
      ]},
      {"word":"sell","ipa":["sel","sel"],"sense":["offer for money","出售"],"examples":[
        {"scene":"bookstore","point":2,"xy":[167,297],"anchor":["textbook","教材"],"lead":["What do you do with old textbooks?","旧教材你怎么处理？"],"reply":["I *sell* them to other students.","我卖给其他同学。"]},
        {"scene":"convenience","point":1,"xy":[68,146],"anchor":["bottled water","瓶装水"],"lead":["Do I need to find a supermarket?","得找个超市吗？"],"reply":["No, they *sell* bottled water here.","不用，这里就卖瓶装水。"]}
      ]},
      {"word":"shop for","ipa":["ʃɑːp fɔːr","ʃɒp fɔː"],"sense":["compare before buying","挑选商品"],"examples":[
        {"scene":"furniture","point":1,"xy":[485,441],"anchor":["sofa","沙发"],"lead":["Have you picked a sofa?","选好沙发了吗？"],"reply":["Not yet. We're still *shopping for* one.","还没，我们还在挑。"]},
        {"scene":"mall","point":1,"xy":[912,88],"anchor":["shopping mall","购物中心"],"lead":["Why go to three stores?","为什么要跑三家店？"],"reply":["I'm *shopping for* a gift and comparing prices.","我在挑礼物，想比比价。"]}
      ]},
    ]},
    {"id":"rent","label":"租","note":["In the US, rent a car or apartment to use it for a fee. Owners can rent it out. Hire a person or company to do a job.","美国常说 rent a car、rent an apartment。房东往外租可说 rent out。请人干活用 hire。在英国租车也常听到 hire a car。"],"together":["We *rent* an apartment, *rent out* our old house and *hire* someone to maintain it.","我们租公寓住，把旧房子租出去，另请人维护。"],"terms":[
      {"word":"rent","ipa":["rent","rent"],"sense":["pay for temporary use","付租金使用"],"examples":[
        {"scene":"rental","point":32,"xy":[1384,230],"anchor":["rental car","租来的车"],"lead":["Do you own a car here?","你在这里有车吗？"],"reply":["No, I'll *rent* one for the weekend.","没有，周末我租一辆。"]},
        {"scene":"realty","point":6,"xy":[240,200],"anchor":["agent","经纪人"],"lead":["Ready to buy a place?","准备买房了？"],"reply":["We'd rather *rent* for a year first.","我们想先租一年。"]}
      ]},
      {"word":"rent out","ipa":["rent aʊt","rent aʊt"],"sense":["offer something for rent","对外出租"],"examples":[
        {"scene":"homes","point":1,"xy":[1016,319],"anchor":["front door","正门"],"lead":["What do you do with the spare room?","空房间怎么用？"],"reply":["We *rent out* the room to a student.","我们租给了一个学生。"]},
        {"scene":"farm","point":1,"xy":[658,117],"anchor":["barn","谷仓，畜棚"],"lead":["How does the barn earn money?","谷仓怎么创收？"],"reply":["They *rent out* the barn for weddings.","他们把谷仓租出去办婚礼。"]}
      ]},
      {"word":"hire","ipa":["haɪr","haɪə"],"sense":["pay for someone's services","出钱请人"],"examples":[
        {"scene":"moving","point":9,"xy":[712,226],"anchor":["mover","搬家工人"],"lead":["Are you moving everything yourself?","全都自己搬？"],"reply":["We'll *hire* a moving crew.","我们会请搬家公司。"]},
        {"scene":"studio","point":1,"xy":[246,205],"anchor":["photographer","摄影师"],"lead":["Who's taking the wedding photos?","谁来拍婚礼照？"],"reply":["Let's *hire* a photographer.","咱们请个摄影师吧。"]}
      ]},
    ]},
    {"id":"return","label":"退换","note":["Return the item, exchange it for another one or ask for a refund of the money. The store refunds you or your payment.","return 是把东西退回，exchange 是换一件，refund 指退钱。顾客可以 ask for a refund，店家则说 refund your payment。"],"together":["I *returned* the shoes. They couldn't *exchange* them, so they *refunded* my money.","我把鞋退了。他们没法换货，就退了钱。"],"terms":[
      {"word":"return","ipa":["rɪˈtɝːn","rɪˈtɜːn"],"sense":["give an item back","归还或退回"],"examples":[
        {"scene":"clothing","point":2,"xy":[211,382],"anchor":["jacket","夹克"],"lead":["What brings you in today?","今天想办什么？"],"reply":["I'd like to *return* this jacket.","我想退这件夹克。"]},
        {"scene":"library","point":82,"xy":[391,537],"anchor":["return a book","还书"],"lead":["Are you keeping the book?","书还要留着吗？"],"reply":["No, I need to *return* it today.","不了，今天要归还。"]}
      ]},
      {"word":"exchange","ipa":["ɪksˈtʃeɪndʒ","ɪksˈtʃeɪndʒ"],"sense":["swap for another","换货"],"examples":[
        {"scene":"shoes","point":1,"xy":[1242,656],"anchor":["running shoe","跑鞋"],"lead":["Want your money back?","想退款吗？"],"reply":["Could I *exchange* these for a larger size?","能给我换双大一码的吗？"]},
        {"scene":"electronics","point":7,"xy":[327,764],"anchor":["keyboard","键盘"],"lead":["Do you still need a keyboard?","你还需要键盘吗？"],"reply":["Yes, I'll *exchange* this one for a quieter model.","需要，想把这把换成更安静的。"]}
      ]},
      {"word":"refund","ipa":["rɪˈfʌnd","rɪˈfʌnd"],"sense":["give money back","退还款项"],"examples":[
        {"scene":"cinema","point":5,"xy":[188,388],"anchor":["ticket","票"],"lead":["The show was canceled. What about my money?","电影取消了，钱怎么办？"],"reply":["We'll *refund* the ticket price.","我们会退票款。"]},
        {"scene":"hotel","point":7,"xy":[1416,727],"anchor":["registration form","入住登记表"],"lead":["Will I get the deposit back?","押金会退吗？"],"reply":["We'll *refund* it to your card.","我们会原路退到卡上。"]}
      ]},
    ]},
  ]},
  {"id":"travel","title":["Travel","出行与方向"],"sets":[
    {"id":"go","label":"来去","note":["Come often points toward the speaker, listener or meeting place. Go describes heading elsewhere. Leave focuses on departure.","come 可以朝说话者、听话者或共同约定的地点移动。go 说去别处，leave 强调动身离开。别人喊你时用 I'm coming."],"together":["Can you *come* over before I *leave*? We can *go* together.","我走之前你能过来吗？我们可以一起去。"],"terms":[
      {"word":"come","ipa":["kʌm","kʌm"],"sense":["move toward the meeting point","过来、赴约"],"examples":[
        {"scene":"cafe","point":76,"xy":[1543,533],"anchor":["round table","圆桌"],"lead":["I've got us a table.","我占到桌子了。"],"reply":["Great, I'm *coming* over now.","好，我这就过来。"]},
        {"scene":"entryway","point":1,"xy":[903,361],"anchor":["front door","入户门"],"lead":["Can you hear me at the door?","我在门口，听得到吗？"],"reply":["Yes, *come* on in!","听得到，快进来！"]}
      ]},
      {"word":"go","ipa":["ɡoʊ","ɡəʊ"],"sense":["head elsewhere","前往别处"],"examples":[
        {"scene":"campus","point":1,"xy":[302,90],"anchor":["library","图书馆"],"lead":["Where do you study after class?","下课后你在哪儿学习？"],"reply":["I usually *go* to the library.","我通常去图书馆。"]},
        {"scene":"diner","point":1,"xy":[1140,713],"anchor":["cheeseburger","芝士汉堡"],"lead":["Another burger here tomorrow?","明天还来这吃汉堡？"],"reply":["Let's *go* somewhere different.","咱们去别处吧。"]}
      ]},
      {"word":"leave","ipa":["liːv","liːv"],"sense":["depart","离开出发地"],"examples":[
        {"scene":"airport","point":5,"xy":[370,171],"anchor":["boarding","正在登机"],"lead":["Is boarding soon?","快登机了吗？"],"reply":["We *leave* in twenty minutes.","再过二十分钟就出发了。"]},
        {"scene":"bedroom","point":1,"xy":[863,463],"anchor":["bed","床"],"lead":["Why are you up already?","怎么已经起来了？"],"reply":["I need to *leave* the house by six.","我得最晚六点出门。"]}
      ]},
    ]},
    {"id":"arrive","label":"到达","note":["Arrive at a building, arrive in a city, reach a destination directly, or get to a place in conversation. Say get home without to.","arrive at 接具体地点，arrive in 常接城市。reach 后直接跟地点，get to 是日常说法。home 作去处时直接说 get home。"],"together":["We *arrived* in town at nine, *got to* the park at ten and *reached* the summit at noon.","我们九点到镇上，十点到公园，中午登顶。"],"terms":[
      {"word":"arrive","ipa":["əˈraɪv","əˈraɪv"],"sense":["arrive at or in","到达某地"],"examples":[
        {"scene":"station","point":13,"xy":[1519,651],"anchor":["platform","站台"],"lead":["Where will the train stop?","车会停在哪儿？"],"reply":["It should *arrive* at platform six.","应该到六号站台。"]},
        {"scene":"hotel","point":42,"xy":[1070,510],"anchor":["suitcase","行李箱"],"lead":["When does your family fly in?","你家人什么时候飞来？"],"reply":["They *arrive* in Chicago tonight.","他们今晚到芝加哥。"]}
      ]},
      {"word":"reach","ipa":["riːtʃ","riːtʃ"],"sense":["reach a destination directly","直接接目的地"],"examples":[
        {"scene":"trail","point":1,"xy":[924,52],"anchor":["peak","山峰"],"lead":["Did everyone make it to the top?","都登顶了吗？"],"reply":["We all *reached* the peak by noon.","中午前全都登顶了。"]},
        {"scene":"beach","point":5,"xy":[676,178],"anchor":["pier","栈桥"],"lead":["When should we turn back?","什么时候往回走？"],"reply":["Turn back when we *reach* the pier.","到码头就返回。"]}
      ]},
      {"word":"get to","ipa":["ɡet tuː","ɡet tuː"],"sense":["get to a place","口语里说到达"],"examples":[
        {"scene":"subway","point":9,"xy":[1120,738],"anchor":["platform","站台"],"lead":["Where do I catch the train?","在哪儿坐车？"],"reply":["Follow the signs to *get to* the platform.","跟着指示牌去站台。"]},
        {"scene":"zoo","point":1,"xy":[146,158],"anchor":["giraffe","长颈鹿"],"lead":["How do we find the giraffes?","怎么找长颈鹿？"],"reply":["Take this path to *get to* their enclosure.","走这条小路就能到长颈鹿园。"]}
      ]},
    ]},
    {"id":"miss","label":"错过与弄丢","note":["Miss the bus if it leaves without you. Lose a ticket if you can't find it. Miss can also express longing.","没赶上车用 miss，票找不着了用 lose。miss 加人还常表示想念。"],"together":["I *lost* my ticket and almost *missed* the train.","我弄丢了票，差点没赶上车。"],"terms":[
      {"word":"miss","ipa":["mɪs","mɪs"],"sense":["fail to catch or attend","没赶上"],"examples":[
        {"scene":"street","point":49,"xy":[1679,387],"anchor":["city bus","市内公交车"],"lead":["Why are you walking?","怎么走路了？"],"reply":["I *missed* the last bus.","没赶上末班车。"]},
        {"scene":"conference","point":7,"xy":[529,813],"anchor":["program","会议手册"],"lead":["Did you hear the opening talk?","听到开场报告了吗？"],"reply":["No, I *missed* it. I got there after it ended.","没听到，我到的时候已经结束了。"]}
      ]},
      {"word":"lose","ipa":["luːz","luːz"],"sense":["no longer have","弄丢"],"examples":[
        {"scene":"station","point":16,"xy":[1377,435],"anchor":["ticket","车票"],"lead":["Why buy another ticket?","为什么又买票？"],"reply":["I *lost* the first one.","第一张丢了。"]},
        {"scene":"police","point":81,"xy":[1334,760],"anchor":["report a lost wallet","报失钱包"],"lead":["What happened at the fair?","游乐园里怎么了？"],"reply":["I think I *lost* my wallet there.","我好像把钱包丢在那儿了。"]}
      ]},
    ]},
    {"id":"ride","label":"坐车与开车","note":["Drive puts you at the wheel. Ride works for a bike or being a passenger. Take focuses on the transport chosen.","drive 强调开车，ride 可以是骑车或作为乘客搭车。take 常说选了哪种交通方式。坐公交 ride 和 take 都常见。"],"together":["I *ride* my bike to the station, *take* the train and let Jo *drive* me home.","我骑车到车站，换乘火车，最后让乔开车送我回家。"],"terms":[
      {"word":"ride","ipa":["raɪd","raɪd"],"sense":["travel on a bike or as a passenger","骑车或搭车"],"examples":[
        {"scene":"campus","point":90,"xy":[1436,443],"anchor":["ride a bike","骑自行车"],"lead":["How do you get to class?","怎么去上课？"],"reply":["I *ride* my bike.","我骑自行车。"]},
        {"scene":"parking","point":26,"xy":[1517,371],"anchor":["electric car","电动汽车"],"lead":["Where do you sit when Dad drives?","爸爸开车时你坐哪儿？"],"reply":["I usually *ride* up front with Dad.","通常是我坐前排陪爸爸。"]}
      ]},
      {"word":"drive","ipa":["draɪv","draɪv"],"sense":["control the car","亲自开车"],"examples":[
        {"scene":"rental","point":8,"xy":[302,422],"anchor":["car key","车钥匙"],"lead":["Who needs the keys?","谁要车钥匙？"],"reply":["I'll *drive* us to the hotel.","我开车送大家去酒店。"]},
        {"scene":"garage","point":6,"xy":[124,302],"anchor":["windshield","挡风玻璃"],"lead":["Do you ever take the bus?","你有时坐公交吗？"],"reply":["No, I *drive* to work.","不，我开车上班。"]}
      ]},
      {"word":"take","ipa":["teɪk","teɪk"],"sense":["choose a means of travel","选乘交通工具"],"examples":[
        {"scene":"subway","point":41,"xy":[1590,189],"anchor":["subway train","地铁列车"],"lead":["Taxi or train?","打车还是坐地铁？"],"reply":["Let's *take* the subway.","坐地铁吧。"]},
        {"scene":"street","point":41,"xy":[511,570],"anchor":["taxi","出租车"],"lead":["How did you get home after midnight?","半夜怎么回去的？"],"reply":["I *took* a cab.","我打车回的。"]}
      ]},
    ]},
    {"id":"cross","label":"横穿与经过","note":["Cross means get to the other side. Pass puts a landmark behind you. In walk across, across follows the verb.","cross 是动词，直接接需要横穿的地方。pass 是经过某个地标继续走。用 across 时前面加 walk 等动词。"],"together":["*Pass* the bakery, then *cross* the street.","先经过面包店，再过马路。"],"terms":[
      {"word":"cross","ipa":["krɔːs","krɒs"],"sense":["move to the other side","横穿到对面"],"examples":[
        {"scene":"street","point":13,"xy":[825,564],"anchor":["crosswalk","人行横道，斑马线"],"lead":["How do I get to the café opposite us?","怎么去对面的咖啡店？"],"reply":["*Cross* the street at the light.","在红绿灯那儿过马路。"]},
        {"scene":"trail","point":51,"xy":[1650,416],"anchor":["footbridge","人行桥"],"lead":["Is the cabin on this bank?","小屋在河的这边吗？"],"reply":["No, we need to *cross* the bridge.","不，得过桥。"]}
      ]},
      {"word":"pass","ipa":["pæs","pɑːs"],"sense":["go beyond a landmark","从旁经过"],"examples":[
        {"scene":"farm","point":1,"xy":[658,117],"anchor":["barn","谷仓，畜棚"],"lead":["Do we turn at the barn?","到谷仓就拐吗？"],"reply":["No, *pass* the barn first.","不，先走过谷仓。"]},
        {"scene":"mall","point":5,"xy":[1730,385],"anchor":["mall directory","商场导览图"],"lead":["Where's the food court?","美食广场在哪儿？"],"reply":["You'll *pass* the directory on your way there.","去的路上会经过导览牌。"]}
      ]},
    ]},
  ]},
  {"id":"shopping","title":["Shopping","购物与消费"],"sets":[
    {"id":"cost","label":"花多少钱","note":["The item costs money. A person spends money on it or pays the seller for it. Pay can also take a bill directly.","东西作主语用 cost，人作主语可以 spend money on 或 pay for。付账单直接说 pay the bill。"],"together":["The shoes *cost* sixty dollars. I *paid* with a gift card, so I didn't *spend* any cash.","这双鞋六十美元。我用礼品卡付的，没花现金。"],"terms":[
      {"word":"cost","ipa":["kɔːst","kɒst"],"sense":["have a price","东西值多少钱"],"examples":[
        {"scene":"fuel","point":10,"xy":[288,382],"anchor":["price per gallon","每加仑价格"],"lead":["Why fill up here?","为什么在这里加油？"],"reply":["Gas *costs* less here.","这里油价低点。"]},
        {"scene":"cinema","point":5,"xy":[188,388],"anchor":["ticket","票"],"lead":["Is the kids' show free?","儿童场免费吗？"],"reply":["Tickets *cost* five dollars each.","每张票五美元。"]}
      ]},
      {"word":"spend","ipa":["spend","spend"],"sense":["use money on something","把钱花在某处"],"examples":[
        {"scene":"market","point":41,"xy":[873,650],"anchor":["shopping cart","购物车"],"lead":["Why keep the receipts?","怎么留着小票？"],"reply":["I track how much I *spend* on groceries.","我想记下买菜花了多少。"]},
        {"scene":"fair","point":1,"xy":[334,144],"anchor":["Ferris wheel","摩天轮"],"lead":["Did you stay on budget?","花费在预算内吗？"],"reply":["I *spent* too much on rides.","游乐项目花多了。"]}
      ]},
      {"word":"pay","ipa":["peɪ","peɪ"],"sense":["settle a charge","付钱结账"],"examples":[
        {"scene":"diner","point":21,"xy":[1396,778],"anchor":["check","账单"],"lead":["Can we go now?","现在能走了吗？"],"reply":["Let me *pay* the check first.","让我先把账结了。"]},
        {"scene":"parking","point":82,"xy":[169,664],"anchor":["pay for parking","付停车费"],"lead":["What about parking?","停车费呢？"],"reply":["I already *paid* for it online.","我已经在网上付了。"]}
      ]},
    ]},
    {"id":"fit","label":"合适","note":["Fit is about size or shape. Suit asks whether something works for a person. Match compares one item with another.","fit 说尺寸合不合，suit 说适不适合人，match 看两件东西搭不搭。同一件外套可以合身却不适合你。"],"together":["The jacket *fits* and the color *suits* me, but it doesn't *match* my pants.","外套合身，颜色也衬我，但和裤子不搭。"],"terms":[
      {"word":"fit","ipa":["fɪt","fɪt"],"sense":["be the right size","大小合适"],"examples":[
        {"scene":"shoes","point":87,"xy":[1191,610],"anchor":["check the fit","看是否合脚"],"lead":["How are those boots?","那双靴子怎么样？"],"reply":["They *fit* perfectly. My toes have room.","正合脚，脚趾还有余地。"]},
        {"scene":"garage","point":19,"xy":[220,38],"anchor":["garage door","车库门"],"lead":["Can we park both cars inside?","两辆车都能停进去吗？"],"reply":["They won't *fit* side by side.","并排放不下。"]}
      ]},
      {"word":"suit","ipa":["suːt","suːt"],"sense":["be right for a person","适合某人"],"examples":[
        {"scene":"clothing","point":2,"xy":[211,382],"anchor":["jacket","夹克"],"lead":["Do I look good in green?","我穿绿色好看吗？"],"reply":["That shade really *suits* you.","这个色调真适合你。"]},
        {"scene":"salon","point":7,"xy":[464,202],"anchor":["haircut","理发"],"lead":["Should I cut it shorter?","要剪短些吗？"],"reply":["Short hair would *suit* your face shape.","短发会很衬你的脸型。"]}
      ]},
      {"word":"match","ipa":["mætʃ","mætʃ"],"sense":["go well together","相互搭配"],"examples":[
        {"scene":"furniture","point":1,"xy":[485,441],"anchor":["sofa","沙发"],"lead":["Why this rug?","为什么选这块地毯？"],"reply":["It *matches* the sofa.","跟沙发很搭。"]},
        {"scene":"bedroom","point":4,"xy":[1042,314],"anchor":["pillowcase","枕套"],"lead":["Do we need different pillowcases?","得换枕套吗？"],"reply":["Yes, these don't *match* the sheets.","是的，这些跟床单不配。"]}
      ]},
    ]},
    {"id":"price","label":"价格、费用和价值","note":["Price is what a seller asks. A fee is a charge for a service or access. Value is what something is worth to you or on the market.","price 看标价，fee 常是服务费、报名费等，value 看价值。价格低也可能不划算。"],"together":["The *price* includes a delivery *fee*, so it's actually good *value*.","标价里含配送费，所以其实挺划算。"],"terms":[
      {"word":"price","ipa":["praɪs","praɪs"],"sense":["amount asked","商品售价"],"examples":[
        {"scene":"hardware","point":1,"xy":[421,244],"anchor":["paint can","油漆罐"],"lead":["Is the paint on sale?","油漆在打折吗？"],"reply":["That's the regular *price*.","那是原价。"]},
        {"scene":"farmers","point":2,"xy":[248,546],"anchor":["broccoli","西兰花"],"lead":["How much for the broccoli?","西兰花多少钱？"],"reply":["The *price* is on that sign.","牌子上写着价格。"]}
      ]},
      {"word":"fee","ipa":["fiː","fiː"],"sense":["service or access charge","服务或使用费"],"examples":[
        {"scene":"gym","point":79,"xy":[1061,178],"anchor":["personal trainer","私人教练"],"lead":["Can I try the gym for a day?","能体验一天健身房吗？"],"reply":["There's a small day-use *fee*.","要收一点单日使用费。"]},
        {"scene":"bank","point":1,"xy":[343,151],"anchor":["ATM","自动取款机"],"lead":["Why use that ATM?","为什么用那台取款机？"],"reply":["This one charges a *fee*.","这台收手续费。"]}
      ]},
      {"word":"value","ipa":["ˈvæljuː","ˈvæljuː"],"sense":["worth relative to cost","价值、划算程度"],"examples":[
        {"scene":"buffet","point":1,"xy":[348,527],"anchor":["rice","米饭"],"lead":["Is the buffet worth it?","自助餐划算吗？"],"reply":["It's good *value* if you're hungry.","要是饿了就很划算。"]},
        {"scene":"homes","point":1,"xy":[1016,319],"anchor":["front door","正门"],"lead":["Is the house worth more now?","房子现在更值钱吗？"],"reply":["Its *value* has gone up.","房子升值了。"]}
      ]},
    ]},
    {"id":"order","label":"预订与点单","note":["Order asks a business to supply something. Reserve sets something aside. Book often secures a time or service. You can book or reserve a table.","order 是要商家提供餐食或商品，reserve 是留出位置或物品，book 常约时间或订服务。订桌两种都可以说。"],"together":["I *booked* a room, *reserved* a table and *ordered* dinner.","我订了房间，留了餐位，点了晚饭。"],"terms":[
      {"word":"order","ipa":["ˈɔːrdɚ","ˈɔːdə"],"sense":["ask for food or goods","点单或下单"],"examples":[
        {"scene":"pizza","point":1,"xy":[1023,613],"anchor":["pepperoni pizza","意式辣香肠披萨"],"lead":["What should we do for dinner?","晚饭吃什么？"],"reply":["Let's *order* a pizza.","点个披萨吧。"]},
        {"scene":"pharmacy","point":3,"xy":[600,135],"anchor":["drop-off counter","交处方的柜台"],"lead":["Do you have this size here?","这儿有这个规格吗？"],"reply":["No, but we can *order* it for you.","没有，但能帮你订货。"]}
      ]},
      {"word":"reserve","ipa":["rɪˈzɝːv","rɪˈzɜːv"],"sense":["set something aside","预留"],"examples":[
        {"scene":"bistro","point":82,"xy":[283,190],"anchor":["ask for a table","找位子"],"lead":["Will there be room for six?","六个人有位置吗？"],"reply":["I'll *reserve* a table by the window.","我来订张靠窗的桌子。"]},
        {"scene":"library","point":36,"xy":[320,396],"anchor":["library book","馆藏图书"],"lead":["Can someone hold this book for me?","这本书能帮我留着吗？"],"reply":["You can *reserve* it online.","可以在网上预约借书。"]}
      ]},
      {"word":"book","ipa":["bʊk","bʊk"],"sense":["schedule a service","预约服务"],"examples":[
        {"scene":"dental","point":96,"xy":[1467,206],"anchor":["book a cleaning","预约洗牙"],"lead":["Is Friday open?","周五有空档吗？"],"reply":["Sure, I can *book* you for nine.","有，能给你约九点。"]},
        {"scene":"airport","point":9,"xy":[1581,249],"anchor":["airplane","飞机"],"lead":["Are you flying home this year?","今年坐飞机回家吗？"],"reply":["I need to *book* my flight soon.","我得赶紧订机票了。"]}
      ]},
    ]},
    {"id":"cheap","label":"便宜与买得起","note":["Cheap may praise a low price or criticize poor quality. Affordable connects the price to what someone can pay.","cheap 可以夸便宜，也可能嫌质感差。affordable 强调在预算以内。只想客观说价格低也可以用 inexpensive。"],"together":["It isn't *cheap*, but the monthly payments are *affordable*.","总价不低，不过每月的分期我负担得起。"],"terms":[
      {"word":"cheap","ipa":["tʃiːp","tʃiːp"],"sense":["low in price or quality","便宜或显廉价"],"examples":[
        {"scene":"fastfood","point":3,"xy":[775,562],"anchor":["French fries","薯条"],"lead":["Why eat here so often?","怎么常来这里吃？"],"reply":["It's fast and *cheap*.","又快又便宜。"]},
        {"scene":"electronics","point":7,"xy":[327,764],"anchor":["keyboard","键盘"],"lead":["Is it sturdy?","它结实吗？"],"reply":["The keys feel *cheap*.","按键摸起来很廉价。"]}
      ]},
      {"word":"affordable","ipa":["əˈfɔːrdəbəl","əˈfɔːdəbəl"],"sense":["within a budget","负担得起"],"examples":[
        {"scene":"realty","point":8,"xy":[732,140],"anchor":["showing schedule","看房日程"],"lead":["Why look farther out?","为什么往更远的地方找？"],"reply":["Rent is more *affordable* there.","那边的房租更能负担得起。"]},
        {"scene":"dininghall","point":1,"xy":[260,153],"anchor":["salad bar","沙拉台"],"lead":["Can students afford the meal plan?","学生负担得起餐费套餐吗？"],"reply":["There's an *affordable* option for commuters.","有适合走读生预算的套餐。"]}
      ]},
    ]},
  ]},
  {"id":"home","title":["At home","居家起居"],"sets":[
    {"id":"wear","label":"穿","note":["Put on names the action. Wear describes the resulting state. Dress someone takes the person as its object. Get dressed means put your clothes on.","put on 说穿上的动作，wear 说穿着的状态。dress 后面直接接人。自己穿好衣服用 get dressed。"],"together":["I *dressed* the baby, *put on* my coat and realized I was still *wearing* slippers.","我给宝宝穿好衣服，套上外套，才发现自己还穿着拖鞋。"],"terms":[
      {"word":"put on","ipa":["pʊt ɑːn","pʊt ɒn"],"sense":["get an item onto your body","穿上或戴上"],"examples":[
        {"scene":"entryway","point":1,"xy":[903,361],"anchor":["front door","入户门"],"lead":["Ready to go?","能出门了吗？"],"reply":["Let me *put on* my shoes.","等我穿上鞋。"]},
        {"scene":"ski","point":4,"xy":[1106,124],"anchor":["chairlift","吊椅索道"],"lead":["My hands are freezing.","我的手冻僵了。"],"reply":["Why don't you *put on* your gloves?","怎么不戴上手套？"]}
      ]},
      {"word":"wear","ipa":["wer","weə"],"sense":["have clothing on","身上穿着"],"examples":[
        {"scene":"airport","point":53,"xy":[346,429],"anchor":["baseball cap","棒球帽"],"lead":["How will I spot you?","我怎么认出你？"],"reply":["I'll be *wearing* a red hat.","我会戴一顶红帽子。"]},
        {"scene":"office","point":8,"xy":[437,529],"anchor":["laptop","笔记本电脑"],"lead":["Is there a dress code?","有着装规定吗？"],"reply":["We usually *wear* jeans on Fridays.","周五我们通常穿牛仔裤。"]}
      ]},
      {"word":"dress","ipa":["dres","dres"],"sense":["get a person clothed","给某人穿衣"],"examples":[
        {"scene":"baby","point":1,"xy":[624,292],"anchor":["crib","婴儿床"],"lead":["Can you help with the baby?","能搭把手照顾宝宝吗？"],"reply":["I'll *dress* her while you pack.","你收东西，我给她穿衣服。"]},
        {"scene":"kids","point":1,"xy":[327,191],"anchor":["bunk bed","上下铺"],"lead":["Does Eli need help with his clothes?","伊莱穿衣服要帮忙吗？"],"reply":["He can *dress* himself now.","他现在能自己穿了。"]}
      ]},
    ]},
    {"id":"wash","label":"洗、擦和打扫","note":["Wash usually involves water. Wipe describes moving a hand or cloth across a surface. Clean covers the overall result.","wash 常要用水，wipe 是擦的动作，clean 泛指弄干净。清理一张桌子既可以说 clean the table，也可以说 wipe the table，后者更具体。"],"together":["You *wash* the dishes and I'll *wipe* the counter and *clean* the floor.","你洗碗，我擦台面、打扫地板。"],"terms":[
      {"word":"wash","ipa":["wɑːʃ","wɒʃ"],"sense":["clean with water","用水洗"],"examples":[
        {"scene":"bathroom","point":81,"xy":[1127,290],"anchor":["wash your hands","洗手"],"lead":["What's the little stool for?","小凳子干什么用？"],"reply":["So the kids can *wash* their hands.","方便孩子洗手。"]},
        {"scene":"laundromat","point":1,"xy":[157,360],"anchor":["washing machine","洗衣机"],"lead":["Is the machine empty?","洗衣机空着吗？"],"reply":["Yes, you can *wash* your towels now.","空着，现在可以洗毛巾了。"]}
      ]},
      {"word":"wipe","ipa":["waɪp","waɪp"],"sense":["rub a surface with a cloth","擦拭表面"],"examples":[
        {"scene":"kitchen","point":13,"xy":[853,331],"anchor":["sink","水槽"],"lead":["I spilled water by the sink.","我在水槽旁洒了些水。"],"reply":["I'll *wipe* it up with a towel.","我拿毛巾擦掉。"]},
        {"scene":"diner","point":42,"xy":[1526,403],"anchor":["counter","柜台，台面"],"lead":["Is the counter sticky?","台面黏吗？"],"reply":["Yes, could you *wipe* it down?","有点，能擦一下吗？"]}
      ]},
      {"word":"clean","ipa":["kliːn","kliːn"],"sense":["remove dirt or mess","打扫、清洁"],"examples":[
        {"scene":"dorm","point":1,"xy":[1587,487],"anchor":["twin bed","单人床"],"lead":["Why the vacuum and mop?","怎么又拿吸尘器又拿拖把？"],"reply":["It's my turn to *clean* the room.","轮到我打扫房间了。"]},
        {"scene":"living","point":1,"xy":[860,459],"anchor":["sofa","沙发"],"lead":["What did the cleaners do?","保洁做了哪些事？"],"reply":["They *cleaned* the whole apartment.","他们把整个公寓打扫了一遍。"]}
      ]},
    ]},
    {"id":"cook","label":"几种做法","note":["Boil uses bubbling liquid, steam uses hot vapor, fry uses fat or oil, and bake uses dry heat in an oven. Cook covers all four.","boil 放进沸水里煮，steam 隔水蒸，fry 用油煎炸，bake 在烤箱里烤。cook 是统称。"],"together":["I'll *boil* the pasta, *steam* the broccoli, *fry* the eggs and *bake* the bread.","我来煮面、蒸西兰花、煎蛋、烤面包。"],"terms":[
      {"word":"boil","ipa":["bɔɪl","bɔɪl"],"sense":["cook in bubbling liquid","用沸水煮"],"examples":[
        {"scene":"kitchen","point":33,"xy":[1526,338],"anchor":["pot","锅"],"lead":["How do you cook the pasta?","意面怎么做？"],"reply":["I *boil* it in salted water.","放在盐水里煮。"]},
        {"scene":"familymeal","point":21,"xy":[686,493],"anchor":["mashed potatoes","土豆泥"],"lead":["How are you making the potatoes?","土豆怎么做？"],"reply":["I'll *boil* them before I mash them.","先水煮，再压成泥。"]}
      ]},
      {"word":"steam","ipa":["stiːm","stiːm"],"sense":["cook over hot water","隔水蒸"],"examples":[
        {"scene":"chinese","point":7,"xy":[804,723],"anchor":["bamboo steamer","竹蒸笼"],"lead":["What's the bamboo basket for?","这个竹篮有什么用？"],"reply":["We *steam* dumplings in it.","我们用它蒸饺子。"]},
        {"scene":"market","point":1,"xy":[199,599],"anchor":["broccoli","西兰花"],"lead":["Should the broccoli sit in the water?","西兰花要泡在水里吗？"],"reply":["No, we'll *steam* it above the water.","不用，我们隔水蒸。"]}
      ]},
      {"word":"fry","ipa":["fraɪ","fraɪ"],"sense":["cook in hot fat","油煎或油炸"],"examples":[
        {"scene":"kitchenpro","point":4,"xy":[273,321],"anchor":["frying pan","平底锅"],"lead":["How do you get the edges crispy?","怎么把边做得脆脆的？"],"reply":["I *fry* the eggs in butter.","我用黄油煎鸡蛋。"]},
        {"scene":"fastfood","point":4,"xy":[1047,685],"anchor":["onion rings","洋葱圈"],"lead":["Are the onion rings baked?","洋葱圈是烤的吗？"],"reply":["No, they *fry* them in oil.","不是，是用油炸的。"]}
      ]},
      {"word":"bake","ipa":["beɪk","beɪk"],"sense":["cook with dry oven heat","用烤箱烤"],"examples":[
        {"scene":"bakery","point":2,"xy":[799,157],"anchor":["sourdough","酸种面包"],"lead":["Do you make this bread here?","面包是店里做的吗？"],"reply":["We *bake* it every morning.","我们每天早上现烤。"]},
        {"scene":"kitchen","point":16,"xy":[1561,510],"anchor":["oven","烤箱"],"lead":["What's in the oven?","烤箱里有什么？"],"reply":["I'm *baking* cookies.","我在烤饼干。"]}
      ]},
    ]},
    {"id":"turn-off","label":"关门、关灯和上锁","note":["Close a physical opening. Lock it to secure it. Turn off power or flow. Shut the door is also natural.","close 把开口合上，lock 是上锁。关灯、停水流用 turn off。关门也常说 shut the door。"],"together":["*Turn off* the lights, *close* the door and *lock* it.","关灯、关门，再把门锁好。"],"terms":[
      {"word":"close","ipa":["kloʊz","kləʊz"],"sense":["move a door or lid shut","合上"],"examples":[
        {"scene":"bedroom","point":1,"xy":[863,463],"anchor":["bed","床"],"lead":["Is the hallway too bright?","走廊太亮了吗？"],"reply":["Can you *close* the door?","能把门关上吗？"]},
        {"scene":"kitchen","point":1,"xy":[148,195],"anchor":["refrigerator","冰箱，冷藏柜"],"lead":["Why is the fridge beeping?","冰箱怎么在响？"],"reply":["I forgot to *close* it all the way.","我忘把冰箱门关严了。"]}
      ]},
      {"word":"lock","ipa":["lɑːk","lɒk"],"sense":["secure with a key or latch","上锁"],"examples":[
        {"scene":"entryway","point":2,"xy":[946,302],"anchor":["deadbolt","门闩锁"],"lead":["I pulled the door shut.","我把门带上了。"],"reply":["Did you *lock* it too?","也锁了吗？"]},
        {"scene":"campus","point":17,"xy":[1555,493],"anchor":["bike rack","自行车停放架"],"lead":["Where do you keep your bike?","自行车停哪儿？"],"reply":["I *lock* it to that rack.","我把它锁在那个架子上。"]}
      ]},
      {"word":"turn off","ipa":["tɝːn ɔːf","tɜːn ɒf"],"sense":["stop power or flow","关闭电源或水流"],"examples":[
        {"scene":"study","point":6,"xy":[348,427],"anchor":["desk lamp","台灯"],"lead":["Are you done reading?","你看完了吗？"],"reply":["Yes, you can *turn off* the lamp.","看完了，可以关灯了。"]},
        {"scene":"bathroom","point":7,"xy":[253,348],"anchor":["faucet","水龙头"],"lead":["Why is the tap still running?","水龙头怎么还开着？"],"reply":["I forgot to *turn off* the faucet.","我忘关水龙头了。"]}
      ]},
    ]},
    {"id":"rise","label":"升起与举起","note":["Something rises by itself. Someone raises something. The past forms are rose and raised.","rise 的主语自己上升，过去式 rose。raise 后面接被举高、提高的东西，过去式 raised。"],"together":["The landlord *raised* the rent, so our expenses *rose* too.","房东提高了租金，我们的开支也跟着涨了。"],"terms":[
      {"word":"rise","ipa":["raɪz","raɪz"],"sense":["move upward","自己上升"],"examples":[
        {"scene":"beach","point":8,"xy":[890,238],"anchor":["ocean","大海"],"lead":["Why move the towels?","怎么把毛巾挪走了？"],"reply":["The tide is *rising*.","在涨潮。"]},
        {"scene":"realty","point":6,"xy":[240,200],"anchor":["agent","经纪人"],"lead":["Is rent still the same?","租金还一样吗？"],"reply":["No, it *rose* again last month.","不，上个月又涨了。"]}
      ]},
      {"word":"raise","ipa":["reɪz","reɪz"],"sense":["move something upward","把某物提高"],"examples":[
        {"scene":"classroom","point":63,"xy":[597,481],"anchor":["student","学生"],"lead":["How can I ask a question?","想提问怎么办？"],"reply":["Just *raise* your hand.","举手就行。"]},
        {"scene":"office","point":1,"xy":[748,445],"anchor":["computer monitor","电脑显示器"],"lead":["Why put books under the monitor?","为什么在屏幕下垫书？"],"reply":["I wanted to *raise* it a little.","想把它垫高一些。"]}
      ]},
    ]},
  ]},
  {"id":"study","title":["Work & study","工作与学习"],"sets":[
    {"id":"job","label":"工作","note":["A job is a position or task you can count. Work is usually uncountable when it means labor. A career develops over time.","job 可以按份数，work 指工作量时通常不可数。career 是一段职业发展历程。一份工作说 a job，很多活说 a lot of work。"],"together":["My first *job* was hard *work*, but it led to a great *career*.","第一份工作很辛苦，却给我的职业生涯开了个好头。"],"terms":[
      {"word":"job","ipa":["dʒɑːb","dʒɒb"],"sense":["a position or task","一个职位或任务"],"examples":[
        {"scene":"factory","point":61,"xy":[722,392],"anchor":["assembly worker","装配工"],"lead":["Are you still looking for work?","你还在找工作吗？"],"reply":["No, I got a *job* at the factory.","不找了，我在厂里找到一份工作。"]},
        {"scene":"cafe","point":84,"xy":[969,307],"anchor":["take an order","为客人点餐"],"lead":["Do you work anywhere else?","你还在别处上班吗？"],"reply":["Yes, I have two *jobs*.","是的，我有两份工作。"]}
      ]},
      {"word":"work","ipa":["wɝːk","wɜːk"],"sense":["effort or duties","要做的活"],"examples":[
        {"scene":"office","point":8,"xy":[437,529],"anchor":["laptop","笔记本电脑"],"lead":["Coming to lunch?","一起吃午饭？"],"reply":["I've got too much *work* to do.","我手上活太多。"]},
        {"scene":"construction","point":78,"xy":[713,550],"anchor":["construction worker","建筑工人"],"lead":["How's the site looking?","工地进展如何？"],"reply":["There's still a lot of *work* left.","还有好多活没做完。"]}
      ]},
      {"word":"career","ipa":["kəˈrɪr","kəˈrɪə"],"sense":["long-term professional path","职业生涯"],"examples":[
        {"scene":"interview","point":3,"xy":[1193,233],"anchor":["hiring manager","招聘经理，岗位负责人"],"lead":["Why did you go back to school?","怎么又回学校了？"],"reply":["I wanted a *career* in design.","我想长期做设计。"]},
        {"scene":"campus","point":10,"xy":[1557,192],"anchor":["student center","学生活动中心"],"lead":["What does the advising center do?","咨询中心有什么用？"],"reply":["They help you plan your *career*.","他们帮你做职业规划。"]}
      ]},
    ]},
    {"id":"learn","label":"学习与教人","note":["Study describes the activity. Learn focuses on gaining a skill or knowledge. Teach names what the instructor does. You can study for hours and learn very little.","study 强调花时间学习，learn 强调学到或学会，teach 从教的人说。教某人做事是 teach someone to do something。"],"together":["I *studied* French for years, but I *learned* the most when I started to *teach* it.","我学了多年法语，但开始教法语后才收获最多。"],"terms":[
      {"word":"study","ipa":["ˈstʌdi","ˈstʌdi"],"sense":["spend time on a subject","用功学习"],"examples":[
        {"scene":"library","point":36,"xy":[320,396],"anchor":["library book","馆藏图书"],"lead":["Why are you here so late?","怎么这么晚还在这儿？"],"reply":["I need to *study* for a test.","我要复习备考。"]},
        {"scene":"dorm","point":57,"xy":[442,587],"anchor":["textbook","教科书"],"lead":["What's your major?","你的专业是什么？"],"reply":["I *study* economics.","我学经济学。"]}
      ]},
      {"word":"learn","ipa":["lɝːn","lɜːn"],"sense":["gain knowledge or a skill","学到知识或技能"],"examples":[
        {"scene":"pool","point":89,"xy":[940,386],"anchor":["swim laps","来回游泳"],"lead":["Could you swim as a kid?","你小时候会游泳吗？"],"reply":["No, I *learned* to swim last year.","不会，去年才学会。"]},
        {"scene":"community","point":58,"xy":[1766,712],"anchor":["art class","美术课"],"lead":["What did you get out of the class?","这门课你学到了什么？"],"reply":["I *learned* how to mix colors.","我学会了调色。"]}
      ]},
      {"word":"teach","ipa":["tiːtʃ","tiːtʃ"],"sense":["help someone learn","教别人"],"examples":[
        {"scene":"ski","point":4,"xy":[1106,124],"anchor":["chairlift","吊椅索道"],"lead":["How did you get started?","你怎么入门的？"],"reply":["My aunt *taught* me to ski.","我姨妈教我滑雪。"]},
        {"scene":"classroom","point":1,"xy":[1258,238],"anchor":["professor","教授"],"lead":["What's your role here?","你在这儿做什么？"],"reply":["I *teach* two writing classes.","我教两个班的写作课。"]}
      ]},
    ]},
    {"id":"join","label":"参加","note":["Join a group or join someone. Attend an event by being there. Take part in highlights active involvement. Attending can include participating too.","join 可以接团体或人，attend 着重出席一场活动，take part in 着重参与其中。参加会议既可以只是出席，也可能亲自发言。"],"together":["I *joined* the club, *attended* a meeting and *took part in* a fundraiser.","我入了社团，出席了一次会议，还参与了一场筹款活动。"],"terms":[
      {"word":"join","ipa":["dʒɔɪn","dʒɔɪn"],"sense":["become part of a group","加入团体"],"examples":[
        {"scene":"gym","point":79,"xy":[1061,178],"anchor":["personal trainer","私人教练"],"lead":["Are you a member here?","你是这里的会员吗？"],"reply":["I'm planning to *join* next week.","我准备下周入会。"]},
        {"scene":"dininghall","point":1,"xy":[260,153],"anchor":["salad bar","沙拉台"],"lead":["Is that seat free?","那个位子空吗？"],"reply":["Yes, come *join* us!","空着，过来一起坐吧！"]}
      ]},
      {"word":"attend","ipa":["əˈtend","əˈtend"],"sense":["be present at an event","到场出席"],"examples":[
        {"scene":"conference","point":96,"xy":[1619,284],"anchor":["attend a talk","听报告"],"lead":["Were you on the panel?","你是讨论嘉宾吗？"],"reply":["No, I just *attended* the session.","不是，我只是去听了。"]},
        {"scene":"defense","point":1,"xy":[609,272],"anchor":["candidate","答辩人"],"lead":["Is the defense open to visitors?","答辩可以旁听吗？"],"reply":["Yes, anyone can *attend*.","可以，谁都能到场。"]}
      ]},
      {"word":"take part in","ipa":["teɪk pɑːrt ɪn","teɪk pɑːt ɪn"],"sense":["participate actively","亲身参与"],"examples":[
        {"scene":"lab","point":1,"xy":[206,364],"anchor":["oscilloscope","示波器"],"lead":["Were you just observing?","你只是旁观吗？"],"reply":["No, I *took part in* the experiment.","不是，我参加了实验。"]},
        {"scene":"community","point":5,"xy":[282,282],"anchor":["volunteer","志愿者"],"lead":["What did you do on Saturday?","周六做什么了？"],"reply":["I *took part in* a neighborhood cleanup.","我参加了社区清扫活动。"]}
      ]},
    ]},
    {"id":"practice","label":"训练与排练","note":["Practice a skill repeatedly. Train for a goal or event. Rehearse a performance before presenting it. Musicians may practice alone and rehearse together.","practice 反复练一项技能，train for 为目标训练，rehearse 为上台排练。美式英语的动词写 practice，英式常写 practise。"],"together":["We *practice* our lines, *train* for the fight scenes and *rehearse* the whole play together.","我们练台词，为打斗场面训练，再一起排练全剧。"],"terms":[
      {"word":"practice","ipa":["ˈpræktɪs","ˈpræktɪs"],"sense":["repeat a skill","反复练技能"],"examples":[
        {"scene":"rehab","point":81,"xy":[399,492],"anchor":["practice walking","练习走路"],"lead":["What are you working on today?","今天练什么？"],"reply":["I want to *practice* walking on my own.","我想练习独立行走。"]},
        {"scene":"dorm","point":55,"xy":[256,806],"anchor":["headphones","耳机"],"lead":["Why replay that clip so much?","那段怎么放了又放？"],"reply":["I'm trying to *practice* my pronunciation.","我在练发音。"]}
      ]},
      {"word":"train","ipa":["treɪn","treɪn"],"sense":["prepare for an event","为比赛训练"],"examples":[
        {"scene":"stadium","point":1,"xy":[718,492],"anchor":["running track","跑道"],"lead":["Why run every day?","怎么天天跑？"],"reply":["I'm *training* for a marathon.","我在为马拉松训练。"]},
        {"scene":"pool","point":21,"xy":[562,268],"anchor":["swim coach","游泳教练"],"lead":["Why hire a coach?","怎么请了教练？"],"reply":["We're *training* for a swim meet.","我们正备战游泳比赛。"]}
      ]},
      {"word":"rehearse","ipa":["rɪˈhɝːs","rɪˈhɜːs"],"sense":["run through a performance","正式演出前排练"],"examples":[
        {"scene":"concert","point":1,"xy":[1060,230],"anchor":["lead singer","主唱"],"lead":["Have you practiced together?","你们一起练过吗？"],"reply":["We've *rehearsed* the whole set twice.","整套曲目我们排练了两次。"]},
        {"scene":"defense","point":4,"xy":[685,253],"anchor":["microphone","麦克风"],"lead":["Worried about your talk?","担心上台吗？"],"reply":["Can we *rehearse* the opening again?","我们能再排练一遍开场吗？"]}
      ]},
    ]},
    {"id":"finish","label":"完成与停止","note":["Finish doing something means reach its end. Stop doing means cease the activity, possibly before finishing. Stop to do something means pause another activity to do it.","finish doing 是做完，stop doing 是停下，未必完成。stop to eat 是停下来去吃饭，stop eating 是停止进食。"],"together":["I *stopped* reading at midnight and *finished* the book this morning.","我半夜停下没读了，今天早上才把书读完。"],"terms":[
      {"word":"finish","ipa":["ˈfɪnɪʃ","ˈfɪnɪʃ"],"sense":["reach completion","做完"],"examples":[
        {"scene":"office","point":8,"xy":[437,529],"anchor":["laptop","笔记本电脑"],"lead":["Is the report ready to send?","报告可以发了吗？"],"reply":["Yes, I just *finished* writing it.","可以，我刚写完。"]},
        {"scene":"diner","point":1,"xy":[1140,713],"anchor":["cheeseburger","芝士汉堡"],"lead":["Can I clear your plate?","我能收盘子了吗？"],"reply":["Yes, I've *finished* eating.","可以，吃完了。"]}
      ]},
      {"word":"stop","ipa":["stɑːp","stɒp"],"sense":["interrupt or cease","中途停下"],"examples":[
        {"scene":"trail","point":48,"xy":[1076,488],"anchor":["hiking trail","徒步路线"],"lead":["Did you hike the whole route?","你们走完全程了？"],"reply":["No, we *stopped* halfway and turned back.","没有，半路就停下折返了。"]},
        {"scene":"library","point":92,"xy":[1585,385],"anchor":["read a book","看书"],"lead":["Did you read the whole book?","整本都看完了吗？"],"reply":["No, I *stopped* reading after chapter two.","没有，第二章读完就没往下看了。"]}
      ]},
    ]},
  ]},
  {"id":"people","title":["People","人际往来"],"sets":[
    {"id":"meet","label":"认识人","note":["Meet can introduce a first encounter or a planned meeting. Know describes an existing connection. Get to know is the process in between.","meet 可以是初次认识或约好见面，know 是已经认识，get to know 是逐渐熟悉。讲初识常用 We met in college."],"together":["We *met* in May, *got to know* each other that summer and have *known* each other for ten years now.","我们五月初识，那年夏天慢慢熟悉，到现在已经认识十年了。"],"terms":[
      {"word":"meet","ipa":["miːt","miːt"],"sense":["encounter someone","见面、结识"],"examples":[
        {"scene":"campus","point":6,"xy":[902,161],"anchor":["clock tower","钟楼"],"lead":["How did you two become friends?","你们怎么成为朋友的？"],"reply":["We *met* in college.","我们大学时认识的。"]},
        {"scene":"station","point":13,"xy":[1519,651],"anchor":["platform","站台"],"lead":["Where should I wait for you?","我在哪儿等你？"],"reply":["Let's *meet* on platform three.","三号站台见。"]}
      ]},
      {"word":"know","ipa":["noʊ","nəʊ"],"sense":["already be acquainted","本来就认识"],"examples":[
        {"scene":"conference","point":3,"xy":[680,825],"anchor":["name badge","胸牌"],"lead":["Should I introduce you?","需要我介绍吗？"],"reply":["Thanks, I already *know* her.","谢谢，我已经认识她了。"]},
        {"scene":"homes","point":1,"xy":[1016,319],"anchor":["front door","正门"],"lead":["Are you close with the neighbors?","你和邻居熟吗？"],"reply":["We've *known* them for years.","我们认识好几年了。"]}
      ]},
      {"word":"get to know","ipa":["ɡet tə noʊ","ɡet tə nəʊ"],"sense":["become acquainted gradually","慢慢熟悉"],"examples":[
        {"scene":"dorm","point":99,"xy":[508,374],"anchor":["meet your roommate","见室友"],"lead":["How's life with your roommate?","和室友相处如何？"],"reply":["We're still *getting to know* each other.","我们还在慢慢了解彼此。"]},
        {"scene":"community","point":5,"xy":[282,282],"anchor":["volunteer","志愿者"],"lead":["Why volunteer here?","为什么在这儿当志愿者？"],"reply":["It's a way to *get to know* people nearby.","可以慢慢认识周围的人。"]}
      ]},
    ]},
    {"id":"invite","label":"邀请、拜访与请客","note":["Invite asks someone to come. Visit means go to see someone or a place. Treat someone to a meal clearly offers to pay. An invitation alone can leave payment open.","invite 是邀请，visit 是去看望或参观。说明自己买单用 treat someone to a meal。只说 invite 时，谁付钱还要看具体场合。"],"together":["They *invited* me to *visit* and *treated* me to lunch.","他们邀请我去做客，还请我吃了午饭。"],"terms":[
      {"word":"invite","ipa":["ɪnˈvaɪt","ɪnˈvaɪt"],"sense":["ask someone to come","发出邀请"],"examples":[
        {"scene":"backyard","point":3,"xy":[319,543],"anchor":["patio table","露台餐桌"],"lead":["Can the neighbors come too?","邻居也能来吗？"],"reply":["Sure, let's *invite* them over.","行，叫他们来吧。"]},
        {"scene":"familymeal","point":1,"xy":[933,509],"anchor":["roast turkey","烤火鸡"],"lead":["Who's coming this year?","今年谁来？"],"reply":["We *invited* both sides of the family.","两边家人我们都邀请了。"]}
      ]},
      {"word":"visit","ipa":["ˈvɪzɪt","ˈvɪzɪt"],"sense":["go to see someone","探望或参观"],"examples":[
        {"scene":"ward","point":53,"xy":[1563,65],"anchor":["visiting hours","探视时间"],"lead":["Why are you checking visiting hours?","怎么在看探视时间？"],"reply":["I want to *visit* my uncle.","想去看望我叔叔。"]},
        {"scene":"firehouse","point":83,"xy":[1465,315],"anchor":["take a tour","参观"],"lead":["What did the class do today?","今天班里有什么活动？"],"reply":["We *visited* a fire station.","我们参观了消防站。"]}
      ]},
      {"word":"treat","ipa":["triːt","triːt"],"sense":["pay for someone","请客买单"],"examples":[
        {"scene":"dessert","point":1,"xy":[464,232],"anchor":["double scoop","双球冰淇淋"],"lead":["How much do I owe you?","我该给你多少钱？"],"reply":["Nothing. Let me *treat* you to ice cream.","不用了，我请你吃冰淇淋。"]},
        {"scene":"bistro","point":1,"xy":[807,767],"anchor":["steak","牛排"],"lead":["Are we splitting the check?","我们平摊吗？"],"reply":["It's your birthday. I'll *treat* you.","你过生日，我请。"]}
      ]},
    ]},
    {"id":"wait","label":"等候与预计","note":["Wait for means stay until something happens. Expect means think it likely. You can expect a package without waiting at home.","wait for 是等着，expect 是预计会发生。预计有快递到，不等于在家守着等。expect 直接接人或物。"],"together":["I *expected* a short line, but we *waited* an hour.","我以为队伍很短，结果等了一小时。"],"terms":[
      {"word":"wait","ipa":["weɪt","weɪt"],"sense":["stay until something happens","等人等事"],"examples":[
        {"scene":"emergency","point":42,"xy":[1289,308],"anchor":["nurse","护士"],"lead":["Can we leave now?","现在能走了吗？"],"reply":["Let's *wait* for the nurse here.","在这儿等护士吧。"]},
        {"scene":"immigration","point":55,"xy":[1054,448],"anchor":["visitors' line","访客队伍"],"lead":["How long was the line?","队伍有多长？"],"reply":["We *waited* for nearly an hour.","我们等了快一个小时。"]}
      ]},
      {"word":"expect","ipa":["ɪkˈspekt","ɪkˈspekt"],"sense":["think something is likely","预计会发生"],"examples":[
        {"scene":"parcels","point":48,"xy":[928,410],"anchor":["package","包裹"],"lead":["Why keep checking the tracking page?","怎么总看物流信息？"],"reply":["I'm *expecting* a package today.","我预计今天有个包裹到。"]},
        {"scene":"camping","point":27,"xy":[474,462],"anchor":["dome tent","圆顶帐篷"],"lead":["Why the extra tarp?","怎么多带块防水布？"],"reply":["We *expect* rain tonight.","我们预计今晚有雨。"]}
      ]},
    ]},
    {"id":"remember","label":"记得与提醒","note":["Remember is what the person with the memory does. Remind someone to do something prompts that person. Remember doing recalls a past experience.","remember 是自己记得，remind 是让别人想起。remember to call 是记得去打，remember calling 是记得曾经打过。"],"together":["Please *remind* me tonight. I won't *remember* on my own.","今晚提醒我一下吧，我自己记不住。"],"terms":[
      {"word":"remember","ipa":["rɪˈmembɚ","rɪˈmembə"],"sense":["keep something in mind","自己记得"],"examples":[
        {"scene":"parking","point":15,"xy":[1020,404],"anchor":["parking lot","停车场"],"lead":["Where did we park?","车停哪儿了？"],"reply":["I don't *remember* the row number.","我不记得排号了。"]},
        {"scene":"pharmacy","point":87,"xy":[1151,309],"anchor":["pick up a prescription","取处方药"],"lead":["Did you pick it up?","你去取了吗？"],"reply":["Yes, I *remembered* to stop by.","取了，我没忘顺路过去。"]}
      ]},
      {"word":"remind","ipa":["rɪˈmaɪnd","rɪˈmaɪnd"],"sense":["prompt someone","提醒某人"],"examples":[
        {"scene":"office","point":25,"xy":[1511,557],"anchor":["desk calendar","台历"],"lead":["Will you call the client?","你会给客户打电话吗？"],"reply":["Can you *remind* me at two?","两点能提醒我吗？"]},
        {"scene":"familymeal","point":1,"xy":[933,509],"anchor":["roast turkey","烤火鸡"],"lead":["Why do you love this recipe?","怎么这么喜欢这个做法？"],"reply":["It *reminds* me of home.","它让我想起家。"]}
      ]},
    ]},
    {"id":"hope","label":"希望与但愿","note":["Hope leaves an outcome open. Wish with could or a past form often imagines a different reality. Wish someone luck is a separate pattern.","hope 常说还有可能实现的事。wish 加 could 或过去形式常说与现实有距离的愿望。祝你好运另用 wish you luck。"],"together":["I *hope* you enjoy the trip. I *wish* I could go too.","希望你旅途愉快。真希望我也能去。"],"terms":[
      {"word":"hope","ipa":["hoʊp","həʊp"],"sense":["want a possible outcome","希望能实现"],"examples":[
        {"scene":"checkup","point":100,"xy":[1507,658],"anchor":["ask about test results","询问检查结果"],"lead":["When will they call?","他们什么时候打来？"],"reply":["I *hope* they call today.","希望今天就打来。"]},
        {"scene":"airport","point":9,"xy":[1581,249],"anchor":["airplane","飞机"],"lead":["Will the weather clear up?","天会放晴吗？"],"reply":["I *hope* so. Our flight leaves soon.","希望吧，航班快起飞了。"]}
      ]},
      {"word":"wish","ipa":["wɪʃ","wɪʃ"],"sense":["imagine a different reality","但愿现实不同"],"examples":[
        {"scene":"concert","point":5,"xy":[838,206],"anchor":["guitarist","吉他手"],"lead":["Can you play like that?","你也能弹成那样吗？"],"reply":["I *wish* I could!","我要是能就好了！"]},
        {"scene":"camping","point":55,"xy":[318,528],"anchor":["campfire","营火"],"lead":["Are you staying another night?","再住一晚吗？"],"reply":["I *wish* I had the time.","我倒希望自己有时间。"]}
      ]},
    ]},
  ]},
  {"id":"feeling","title":["Feelings","感受与状态"],"sets":[
    {"id":"bored","label":"无聊","note":["Bored describes whoever feels the boredom. Boring describes what causes it. I'm boring suggests that other people find me dull.","bored 说自己觉得无聊，boring 说让别人觉得无聊。I'm boring 等于在说自己这个人没意思。"],"together":["I got *bored* because the talk was *boring*.","讲座太枯燥了，我听得很无聊。"],"terms":[
      {"word":"bored","ipa":["bɔːrd","bɔːd"],"sense":["feeling uninterested","觉得无聊"],"examples":[
        {"scene":"dmv","point":10,"xy":[164,518],"anchor":["waiting area","等候区"],"lead":["Why all the games on your phone?","手机里怎么这么多游戏？"],"reply":["I get *bored* waiting here.","在这儿等着我会无聊。"]},
        {"scene":"kids","point":1,"xy":[327,191],"anchor":["bunk bed","上下铺"],"lead":["What's wrong with the kids?","孩子们怎么了？"],"reply":["They're *bored* and want to go outside.","他们觉得闷，想出去玩。"]}
      ]},
      {"word":"boring","ipa":["ˈbɔːrɪŋ","ˈbɔːrɪŋ"],"sense":["causing boredom","令人无聊"],"examples":[
        {"scene":"cinema","point":46,"xy":[1598,178],"anchor":["movie screen","电影银幕"],"lead":["Why did you walk out?","怎么中途走了？"],"reply":["The movie was *boring*.","电影太无聊。"]},
        {"scene":"meeting","point":7,"xy":[972,527],"anchor":["conference table","会议桌"],"lead":["Can we shorten the update?","能把进度汇报缩短吗？"],"reply":["Yes, all those numbers get *boring*.","能，光报那些数字挺枯燥的。"]}
      ]},
    ]},
    {"id":"fun","label":"好玩与好笑","note":["Fun describes enjoyment. Funny can mean amusing or unusual. With smells and sounds, check whether funny means strange.","fun 是玩得开心，funny 可以是好笑，也可能是奇怪。闻起来怪常说 smells funny。"],"together":["The ride was *fun*, and our photos were hilarious. Even Dad thought they were *funny*.","坐那个项目很好玩，照片也让人笑翻了，连爸爸都觉得好笑。"],"terms":[
      {"word":"fun","ipa":["fʌn","fʌn"],"sense":["enjoyable","有乐趣"],"examples":[
        {"scene":"fair","point":4,"xy":[640,98],"anchor":["roller coaster","过山车"],"lead":["Would you go on that ride again?","那个项目你还想玩吗？"],"reply":["Definitely. That was so *fun*!","当然，特别好玩！"]},
        {"scene":"pool","point":1,"xy":[990,420],"anchor":["swimming pool","游泳池"],"lead":["Did everyone enjoy the pool party?","泳池派对大家玩得开心吗？"],"reply":["We had a lot of *fun*.","我们玩得特别开心。"]}
      ]},
      {"word":"funny","ipa":["ˈfʌni","ˈfʌni"],"sense":["amusing or odd","好笑或反常"],"examples":[
        {"scene":"cinema","point":41,"xy":[450,304],"anchor":["movie poster","电影海报"],"lead":["Why is everyone laughing?","大家怎么都笑了？"],"reply":["That last line was really *funny*.","最后那句台词真好笑。"]},
        {"scene":"kitchen","point":1,"xy":[148,195],"anchor":["refrigerator","冰箱，冷藏柜"],"lead":["Is the milk okay?","牛奶还好吗？"],"reply":["It smells *funny* to me.","我闻着味儿怪怪的。"]}
      ]},
    ]},
    {"id":"nervous","label":"紧张、兴奋与担心","note":["Nervous often comes before a challenge. Excited highlights positive anticipation. Worried focuses on a possible problem. Feelings can coexist.","要上场时紧张用 nervous，盼着好事用 excited，担心会出问题用 worried。一个人可以既 nervous 又 excited。"],"together":["I'm *excited* about the trip, *nervous* about flying and *worried* about delays.","这趟旅行让我很兴奋，不过坐飞机我有点紧张，还担心晚点。"],"terms":[
      {"word":"nervous","ipa":["ˈnɝːvəs","ˈnɜːvəs"],"sense":["uneasy before a challenge","临场紧张"],"examples":[
        {"scene":"interview","point":4,"xy":[1277,352],"anchor":["interviewer","面试官"],"lead":["Why are your hands shaking?","手怎么在抖？"],"reply":["I get *nervous* before interviews.","我面试前容易紧张。"]},
        {"scene":"defense","point":4,"xy":[685,253],"anchor":["microphone","麦克风"],"lead":["Do you mind speaking in public?","你怕当众讲话吗？"],"reply":["I'm always *nervous* at first.","我一开始总会紧张。"]}
      ]},
      {"word":"excited","ipa":["ɪkˈsaɪtɪd","ɪkˈsaɪtɪd"],"sense":["eager about something good","期待得兴奋"],"examples":[
        {"scene":"airport","point":24,"xy":[288,482],"anchor":["boarding pass","登机牌"],"lead":["First trip abroad?","第一次出国？"],"reply":["Yes, I'm so *excited* I can barely sit still.","是啊，我兴奋得坐不住了。"]},
        {"scene":"concert","point":1,"xy":[1060,230],"anchor":["lead singer","主唱"],"lead":["Why count down the days?","怎么天天倒数？"],"reply":["I'm *excited* to see my favorite singer.","快见到最喜欢的歌手了，真激动。"]}
      ]},
      {"word":"worried","ipa":["ˈwɝːid","ˈwʌrid"],"sense":["concerned about a risk","担心不好的结果"],"examples":[
        {"scene":"vet","point":2,"xy":[260,449],"anchor":["cat","猫"],"lead":["Why call the vet again?","怎么又给兽医打电话？"],"reply":["I'm *worried* about my cat.","我担心我家猫。"]},
        {"scene":"imaging","point":71,"xy":[1557,730],"anchor":["scan results","扫描结果"],"lead":["Want some company while you wait?","要我陪你等吗？"],"reply":["Yes, I'm *worried* about the results.","好，我有点担心结果。"]}
      ]},
    ]},
    {"id":"hurt","label":"疼、酸痛与隐痛","note":["Hurt as a verb works for pain in general. Sore is an adjective for tenderness or soreness. An ache is often a continuing dull pain. These descriptions can overlap.","hurt 用作动词说哪里疼。sore 是形容词，说酸疼或触痛。ache 常说持续的隐痛。这里练习描述感受，几种说法可能重叠。"],"together":["My legs are *sore*, my feet *ache* and my knee *hurts* when I bend it.","我腿酸、脚疼，膝盖一弯也疼。"],"terms":[
      {"word":"hurt","ipa":["hɝːt","hɜːt"],"sense":["be painful","感到疼痛"],"examples":[
        {"scene":"clinic","point":1,"xy":[616,387],"anchor":["wheelchair","轮椅"],"lead":["Where does it hurt?","哪儿疼？"],"reply":["My ankle *hurts* when I walk.","一走路我脚踝就疼。"]},
        {"scene":"dental","point":1,"xy":[519,594],"anchor":["dental chair","牙椅"],"lead":["Does it bother you all the time?","一直不舒服吗？"],"reply":["It only *hurts* when I chew.","只有嚼东西时疼。"]}
      ]},
      {"word":"sore","ipa":["sɔːr","sɔː"],"sense":["tender or stiff","酸疼或触痛"],"examples":[
        {"scene":"gym","point":19,"xy":[1732,367],"anchor":["weights","重物，配重"],"lead":["How are your arms today?","今天胳膊怎么样？"],"reply":["They're still *sore* from yesterday.","昨天练完还酸着呢。"]},
        {"scene":"rehab","point":61,"xy":[506,191],"anchor":["physical therapist","物理治疗师"],"lead":["How does that spot feel?","那一块什么感觉？"],"reply":["It's a little *sore* to the touch.","碰到有点疼。"]}
      ]},
      {"word":"ache","ipa":["eɪk","eɪk"],"sense":["a lingering dull pain","持续的隐痛"],"examples":[
        {"scene":"office","point":20,"xy":[963,804],"anchor":["desk","书桌"],"lead":["Is it a sharp pain?","是刺痛吗？"],"reply":["No, it's a dull *ache* in my back.","不，后背一直隐隐作痛。"]},
        {"scene":"trail","point":48,"xy":[1076,488],"anchor":["hiking trail","徒步路线"],"lead":["How are your feet after that hike?","徒步走完脚怎么样？"],"reply":["They *ache* after all those miles.","走了那么远，脚一直酸疼。"]}
      ]},
    ]},
    {"id":"embarrassed","label":"尴尬","note":["Embarrassed describes the person feeling awkward. Embarrassing describes what caused it. Awkward can describe an uncomfortable social moment even if no one made a mistake.","embarrassed 是当事人觉得难为情，embarrassing 是事情令人难堪。awkward 也可以是气氛别扭，不一定有人出丑。"],"together":["It was an *embarrassing* mistake, but I was too tired to feel *embarrassed*.","这个错误挺丢人，可我累得都顾不上难为情了。"],"terms":[
      {"word":"embarrassed","ipa":["ɪmˈberəst","ɪmˈbærəst"],"sense":["feeling self-conscious","自己难为情"],"examples":[
        {"scene":"classroom","point":63,"xy":[597,481],"anchor":["student","学生"],"lead":["Why did you turn red?","你怎么脸红了？"],"reply":["I was *embarrassed* about my mistake.","我为自己犯的错感到难为情。"]},
        {"scene":"diner","point":21,"xy":[1396,778],"anchor":["check","账单"],"lead":["What happened when your card was declined?","卡被拒付时怎么了？"],"reply":["I felt so *embarrassed*.","我当时特别难堪。"]}
      ]},
      {"word":"embarrassing","ipa":["ɪmˈberəsɪŋ","ɪmˈbærəsɪŋ"],"sense":["causing embarrassment","令人难堪"],"examples":[
        {"scene":"conference","point":3,"xy":[680,825],"anchor":["name badge","胸牌"],"lead":["You called the speaker by the wrong name?","你叫错了讲者的名字？"],"reply":["Yeah, it was so *embarrassing*.","对，太丢人了。"]},
        {"scene":"meeting","point":17,"xy":[457,215],"anchor":["video call","视频通话"],"lead":["Was your mic on the whole time?","你麦克风一直开着？"],"reply":["Yes. What an *embarrassing* moment!","对，当时真是太尴尬了！"]}
      ]},
    ]},
  ]},
  {"id":"errands","title":["Errands","办事与维修"],"sets":[
    {"id":"find","label":"找与找到","note":["Look for names the search. Find marks the result. Search a bag means inspect its contents. Search for a bag means try to locate the bag.","look for 说找的过程，find 说找到。search a bag 是搜包里的东西，search for a bag 才是找包。"],"together":["I *searched* my bag, *looked for* my keys in the car and finally *found* them in my coat.","我翻了包，又去车里找钥匙，最后在外套里找到了。"],"terms":[
      {"word":"look for","ipa":["lʊk fɔːr","lʊk fɔː"],"sense":["try to locate","正在寻找"],"examples":[
        {"scene":"airport","point":44,"xy":[1019,682],"anchor":["suitcase","行李箱"],"lead":["What are you doing by the carousel?","你在转盘边做什么？"],"reply":["I'm *looking for* my suitcase.","我在找行李箱。"]},
        {"scene":"library","point":10,"xy":[771,298],"anchor":["bookcase","书柜"],"lead":["Can I help you with something?","需要帮忙吗？"],"reply":["I'm *looking for* a book on birds.","我在找一本关于鸟的书。"]}
      ]},
      {"word":"find","ipa":["faɪnd","faɪnd"],"sense":["locate successfully","成功找到"],"examples":[
        {"scene":"entryway","point":8,"xy":[1062,631],"anchor":["doormat","门垫"],"lead":["Did the keys turn up?","钥匙找到了吗？"],"reply":["I *found* them under the mat.","找到了，在门垫下面。"]},
        {"scene":"market","point":70,"xy":[1272,665],"anchor":["milk","牛奶"],"lead":["Did you get everything?","东西买齐了吗？"],"reply":["Almost. I couldn't *find* the milk.","差不多，没找到牛奶。"]}
      ]},
      {"word":"search","ipa":["sɝːtʃ","sɜːtʃ"],"sense":["examine a place thoroughly","仔细搜查某处"],"examples":[
        {"scene":"police","point":21,"xy":[1126,352],"anchor":["police officer","警察"],"lead":["How did they locate the bike?","他们怎么找到自行车的？"],"reply":["They *searched* the whole neighborhood.","他们搜遍了整个街区。"]},
        {"scene":"bedroom","point":53,"xy":[1499,414],"anchor":["chest of drawers","多屉柜"],"lead":["Did you check your room?","看过你房间了吗？"],"reply":["I *searched* every drawer.","每个抽屉我都翻过了。"]}
      ]},
    ]},
    {"id":"check","label":"查看、确认与验证","note":["Check is broad. Confirm settles a detail or arrangement. Verify stresses checking against evidence. In some settings the words overlap.","check 泛指查看。confirm 是把某件事定下来或确认无误。verify 常强调拿凭据核实。实际办事时几种说法会有重叠。"],"together":["Please *check* your calendar, *confirm* the time and *verify* the address against the invitation.","请查一下日历，确认时间，再对照邀请函核实地址。"],"terms":[
      {"word":"check","ipa":["tʃek","tʃek"],"sense":["inspect","查看情况"],"examples":[
        {"scene":"mechanic","point":89,"xy":[144,820],"anchor":["check tire pressure","检查胎压"],"lead":["What are you doing with that gauge?","你拿表在做什么？"],"reply":["I'm *checking* the tire pressure.","我在检查胎压。"]},
        {"scene":"kitchen","point":16,"xy":[1561,510],"anchor":["oven","烤箱"],"lead":["Is dinner ready?","饭好了吗？"],"reply":["Let me *check* the oven.","我看看烤箱。"]}
      ]},
      {"word":"confirm","ipa":["kənˈfɝːm","kənˈfɜːm"],"sense":["make an arrangement definite","确认安排"],"examples":[
        {"scene":"imaging","point":81,"xy":[898,775],"anchor":["confirm an appointment","确认预约"],"lead":["What are you calling about?","您来电是为了什么？"],"reply":["I'd like to *confirm* my appointment.","我想确认预约。"]},
        {"scene":"hotel","point":3,"xy":[1516,440],"anchor":["front desk","酒店前台"],"lead":["Did you get the room?","房订上了吗？"],"reply":["The hotel just *confirmed* our reservation.","酒店刚确认了预订。"]}
      ]},
      {"word":"verify","ipa":["ˈverəfaɪ","ˈverəfaɪ"],"sense":["establish with evidence","凭证核实"],"examples":[
        {"scene":"bank","point":41,"xy":[743,816],"anchor":["bank card","银行卡"],"lead":["Why do you need my ID?","为什么需要我的证件？"],"reply":["We need to *verify* your identity.","我们要核实您的身份。"]},
        {"scene":"dmv","point":65,"xy":[796,812],"anchor":["driver's license","驾驶证"],"lead":["Why bring a utility bill?","为什么带水电费账单？"],"reply":["They use it to *verify* my address.","他们用它核实我的住址。"]}
      ]},
    ]},
    {"id":"send","label":"寄出、发货与送达","note":["Send is broad, from emails to parcels. Ship often marks dispatch from the seller. Deliver normally brings the item to its destination. Shipped doesn't mean delivered.","send 可以发邮件也能寄东西。订单显示 shipped 通常是已发货，delivered 才是已送达。别把发货日当到货日。"],"together":["They *sent* a receipt on Monday, *shipped* the order on Tuesday and *delivered* it on Friday.","周一发收据，周二发货，周五送达。"],"terms":[
      {"word":"send","ipa":["send","send"],"sense":["cause something to go","发送或寄出"],"examples":[
        {"scene":"office","point":8,"xy":[437,529],"anchor":["laptop","笔记本电脑"],"lead":["Where's the file?","文件在哪儿？"],"reply":["I'll *send* it by email.","我用邮件发给你。"]},
        {"scene":"post","point":3,"xy":[864,814],"anchor":["postcard","明信片"],"lead":["Who gets this postcard?","明信片给谁的？"],"reply":["I'm going to *send* it to my aunt.","我准备寄给姨妈。"]}
      ]},
      {"word":"ship","ipa":["ʃɪp","ʃɪp"],"sense":["dispatch an order","商家发货"],"examples":[
        {"scene":"warehouse","point":38,"xy":[759,278],"anchor":["delivery truck","送货车"],"lead":["When does my order leave the warehouse?","我的订单什么时候出库？"],"reply":["We'll *ship* it on Friday.","周五发货。"]},
        {"scene":"bookstore","point":2,"xy":[167,297],"anchor":["textbook","教材"],"lead":["Is the book on the way?","书在路上了吗？"],"reply":["The store *shipped* it yesterday.","书店昨天发货了。"]}
      ]},
      {"word":"deliver","ipa":["dɪˈlɪvɚ","dɪˈlɪvə"],"sense":["bring to the destination","送到目的地"],"examples":[
        {"scene":"parcels","point":25,"xy":[1694,196],"anchor":["parcel","包裹"],"lead":["Did my package arrive?","我的包裹到了吗？"],"reply":["They *delivered* it this morning.","今天早上送到了。"]},
        {"scene":"pizza","point":1,"xy":[1023,613],"anchor":["pepperoni pizza","意式辣香肠披萨"],"lead":["Do I need to pick it up?","我得到店自取吗？"],"reply":["No, we can *deliver* it to your door.","不用，我们可以送到家门口。"]}
      ]},
    ]},
    {"id":"fix","label":"修好与换新","note":["Fix and repair overlap for broken objects. Fix is common in conversation and also covers fixing mistakes. Replace means put in a different item.","东西坏了 fix 和 repair 常能互换。fix 更口语，也可以改错误。replace 是用另一个换掉原件。要问清是修还是换。"],"together":["Can you *fix* the billing error? You *repaired* the screen, but you didn't *replace* it.","能改一下账单错误吗？你们修了屏幕，没有换屏。"],"terms":[
      {"word":"fix","ipa":["fɪks","fɪks"],"sense":["correct a problem","解决或改正问题"],"examples":[
        {"scene":"office","point":1,"xy":[748,445],"anchor":["computer monitor","电脑显示器"],"lead":["The totals don't add up.","合计不对。"],"reply":["I'll *fix* the formula.","我来改公式。"]},
        {"scene":"laundry","point":7,"xy":[597,381],"anchor":["dryer","烘干机"],"lead":["The dryer's making that noise again.","烘干机又在响了。"],"reply":["Can you *fix* it tonight?","你今晚能把它弄好吗？"]}
      ]},
      {"word":"repair","ipa":["rɪˈper","rɪˈpeə"],"sense":["restore something damaged","维修损坏的东西"],"examples":[
        {"scene":"mechanic","point":17,"xy":[285,239],"anchor":["front tire","前轮胎"],"lead":["Do I need a new tire?","我需要换新胎吗？"],"reply":["The shop says they can *repair* this one.","店里说这条能修。"]},
        {"scene":"electronics","point":1,"xy":[898,401],"anchor":["laptop","笔记本电脑"],"lead":["What does the service center do?","服务中心做什么？"],"reply":["They *repair* damaged laptops.","维修坏掉的笔记本电脑。"]}
      ]},
      {"word":"replace","ipa":["rɪˈpleɪs","rɪˈpleɪs"],"sense":["put in a different one","换掉旧件"],"examples":[
        {"scene":"garage","point":3,"xy":[167,419],"anchor":["headlight","前灯"],"lead":["Can you reuse the broken headlight?","坏掉的前灯还能用吗？"],"reply":["No, we'll have to *replace* it.","不行，得换了。"]},
        {"scene":"hardware","point":2,"xy":[281,662],"anchor":["paint roller","油漆滚筒"],"lead":["What happened to the old roller?","原来那把滚筒刷呢？"],"reply":["I *replaced* it with a wider one.","我换成了更宽的。"]}
      ]},
    ]},
    {"id":"keep","label":"保留与存放","note":["Keep focuses on retaining something or where it usually belongs. Store emphasizes putting it somewhere for later use. Save can mean reserve for later or preserve a file.","keep 强调留着或通常放哪儿，store 强调存放以备后用，save 常指留给以后或保存文件。说物品放哪儿时 keep 和 store 可以重叠。"],"together":["*Keep* the originals, *store* them somewhere dry and *save* a digital copy.","原件留着，存在干燥的地方，再保存一份电子副本。"],"terms":[
      {"word":"keep","ipa":["kiːp","kiːp"],"sense":["retain or have on hand","留着不还或不扔"],"examples":[
        {"scene":"diner","point":21,"xy":[1396,778],"anchor":["check","账单"],"lead":["Do you need the receipt?","小票要吗？"],"reply":["Yes, I'll *keep* it for my records.","要，我留着记账。"]},
        {"scene":"library","point":3,"xy":[858,726],"anchor":["ribbon bookmark","丝带书签"],"lead":["Should I return the bookmark too?","书签也要还吗？"],"reply":["No, you can *keep* it.","不用，书签你留着。"]}
      ]},
      {"word":"store","ipa":["stɔːr","stɔː"],"sense":["put away for later","收纳存放"],"examples":[
        {"scene":"garage","point":9,"xy":[717,584],"anchor":["tire","轮胎"],"lead":["Where do the winter tires go in summer?","夏天冬季胎放哪儿？"],"reply":["We *store* them in the garage.","收在车库里。"]},
        {"scene":"warehouse","point":6,"xy":[284,166],"anchor":["storage bin","收纳箱"],"lead":["Why all the bins?","怎么这么多箱子？"],"reply":["We *store* spare parts in them.","我们用它们存备用零件。"]}
      ]},
      {"word":"save","ipa":["seɪv","seɪv"],"sense":["set aside or preserve","留给以后或保存"],"examples":[
        {"scene":"dessert","point":1,"xy":[464,232],"anchor":["double scoop","双球冰淇淋"],"lead":["Did you eat all the ice cream?","冰淇淋都吃完了吗？"],"reply":["No, I *saved* some for you.","没有，给你留了一点。"]},
        {"scene":"study","point":41,"xy":[593,507],"anchor":["computer monitor","电脑显示器"],"lead":["Can I shut down the computer?","电脑能关了吗？"],"reply":["Let me *save* my work first.","先让我把文件保存好。"]}
      ]},
    ]},
  ]},
];
