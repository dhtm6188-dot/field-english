// Bilingual pairs are [English, Chinese]. Pins are one-based panorama row numbers.
// A variant replaces this round when the preceding choice matches its zero-based branch.
const dialogueScenes = [
  {"id":"rental","role":["Rental agent","租车专员"],"face":[64,151],"title":["Pick up a rental car","取车、选保障、检查划痕"],
    "rounds":[
    {"stage":["Booking","确认预订"],"pins":[8,15,32,64,70,79],"ask":["Hi there! Do you have a reservation?","您好！请问您有预订吗？"],"word":"reservation","meaning":"预订","phrase":"under Chen","note":"报预订时用 under 加预订人的姓，酒店和餐厅也这么说。","ipa":["ˌrez.ɚˈveɪ.ʃən","ˌrez.əˈveɪ.ʃən"],
      "choices":[
        {"match":["under","chen","yes","i do","yeah"],"line":["Yes, it's under Chen.","有，用陈这个姓订的。"],"reply":["Found it, thanks.","找到了，谢谢。"]},
        {"match":["no","available","walk in","without","don't","didn't","not yet"],"line":["No, do you have any cars available?","没有，现在还有车吗？"],"reply":["We do!","有的！"]},
        {"match":["online","confirmation","email","booked"],"line":["I booked online. Here's my confirmation.","我在网上订的，这是确认单。"],"reply":["Thanks, I found your booking.","谢谢，查到了。"]}
      ]},
    {"stage":["Car size","选择车型"],"pins":[21,23,15,31,32,41],"ask":["What size car would you like?","您想要多大的车？"],"word":"size","meaning":"尺寸","phrase":"I'll go with…","note":"做选择时说这句很自然，点餐也能用。","ipa":["saɪz"],
      "choices":[
        {"match":["compact","small","economy"],"line":["A compact is fine, thanks.","紧凑型就行，谢谢。"],"reply":["A compact it is.","那就紧凑型。"]},
        {"match":["suv","s u v","bigger","more space"],"line":["I'd like an SUV for the extra space.","我想要 SUV，空间大一点。"],"reply":["An SUV it is.","那就 SUV。"]},
        {"match":["midsize","mid size","medium"],"line":["I'll go with a midsize car.","我选中型车。"],"reply":["A midsize car it is.","那就中型车。"]}
      ],
      "variant":{"stage":["Car size","选择车型"],"branch":0,"pins":[21,23,15,31,32,41],"ask":["Keep the compact you booked, or switch to something bigger?","保留预订的紧凑型车，还是换大一点的？"],"word":"compact","meaning":"紧凑型车","phrase":"stick with","note":"表示保留原来的选择。","ipa":["ˈkɑːm.pækt","ˈkɒm.pækt"],
      "choices":[
        {"match":["compact","stick","keep"],"line":["I'll stick with the compact.","就用原来那辆。"],"reply":["All right, no changes.","好的，不改了。"]},
        {"match":["suv","s u v","upgrade"],"line":["Could I upgrade to an SUV?","能升级到 SUV 吗？"],"reply":["Yes, we have one left.","可以，还剩一辆。"]},
        {"match":["midsize","mid size"],"line":["Let's switch to a midsize car.","换成中型车吧。"],"reply":["I've changed that for you.","已为您更改。"]}
      ]}},
    {"stage":["Documents","出示证件"],"pins":[64,66,8,62,70,69],"ask":["May I see your driver's license and a credit card?","可以看一下您的驾照和信用卡吗？"],"word":"credit card","meaning":"信用卡","phrase":"Here you go.","note":"递东西给对方时常用，意思是「给您」。","ipa":["ˈkred.ɪt kɑːrd","ˈkred.ɪt kɑːd"],
      "choices":[
        {"match":["here","sure","yes","of course"],"line":["Sure, here you go.","当然，给您。"],"reply":["Thanks!","谢谢！"]},
        {"match":["wallet","second","moment","minute"],"line":["Just a second. Let me get my wallet.","稍等，我拿钱包。"],"reply":["Take your time.","不着急。"]},
        {"match":["passport"],"line":["Do you need my passport, too?","还要看我的护照吗？"],"reply":["Just those two for now.","暂时只要这两样。"]}
      ]},
    {"stage":["Coverage","额外保障"],"pins":[63,66,61,65,68,58],"ask":["Would you like to add any extra coverage?","您需要加购额外保障吗？"],"word":"coverage","meaning":"保障","phrase":"I'll pass.","note":"表示「这次就不用了」，加上 No thanks 更客气。","ipa":["ˈkʌv.ɚ.ɪdʒ","ˈkʌv.ər.ɪdʒ"],
      "choices":[
        {"match":["include","what","details","explain"],"line":["What's included in the coverage?","保障包括哪些内容？"],"reply":["This option covers damage to the rental car.","这项包含租赁车辆的损坏保障。"]},
        {"match":["no","pass","decline","without"],"line":["No thanks, I'll pass.","不用了，谢谢。"],"reply":["Okay, no extras.","好的，不加购。"]},
        {"match":["yes","please add","take it"],"line":["Yes, please add it.","好的，请加上。"],"reply":["I've added it.","已经加上了。"]}
      ]},
    {"stage":["Return","还车安排"],"pins":[70,30,34,45,8,73],"ask":["Here are your keys. Any questions about returning the car?","给您钥匙。还车方面有什么问题吗？"],"word":"returning","meaning":"归还","phrase":"drop it off","note":"代词 it 放在 drop 和 off 中间，表示把车送回去。","ipa":["rɪˈtɝː.nɪŋ","rɪˈtɜː.nɪŋ"],
      "choices":[
        {"match":["time","when","due","late"],"line":["What time is the car due back?","几点前要还车？"],"reply":["By five on Friday.","周五下午五点前。"]},
        {"match":["where","drop","location"],"line":["Where do I drop it off?","在哪里还车？"],"reply":["Right here. Follow the rental return signs.","就在这儿，跟着还车标志走。"]},
        {"match":["tank","fuel","gas","fill"],"line":["Do I need to fill up the tank?","还车前要加满油吗？"],"reply":["Yes, please bring it back full.","请加满再还。"]}
      ],
      "variant":{"stage":["Return","还车安排"],"branch":0,"pins":[70,30,34,45,8,73],"ask":["Would you like to add it before we go over the return details?","说还车细节前，您想加上这项吗？"],"word":"add","meaning":"加上","phrase":"due back","note":"询问归还期限可用 When is it due back?","ipa":["æd"],
      "choices":[
        {"match":["yes","when","due"],"line":["Yes, please. When is it due back?","加上吧。什么时候还车？"],"reply":["By five on Friday.","周五下午五点前。"]},
        {"match":["where","location","drop"],"line":["I'll pass. Where do I return it?","不用了。在哪里还？"],"reply":["Right here. Follow the signs.","就在这儿，跟着标志走。"]},
        {"match":["tank","fill","fuel"],"line":["No, thanks. Should I fill up the tank?","不用。需要加满油吗？"],"reply":["Yes, bring it back full, please.","是的，请加满再还。"]}
      ]}},
    {"stage":["Inspection","检查车况"],"pins":[57,58,45,53,70,55],"ask":["Let's check the car together. Do you see any damage?","我们一起验车。您看到哪里有损伤吗？"],"word":"damage","meaning":"损伤","phrase":"note it on the form","note":"这里的 note 是动词，表示记录在表格上。","ipa":["ˈdæm.ɪdʒ"],"role":["Lot attendant","验车员"],
      "choices":[
        {"match":["above","wheel","there is","there's"],"line":["There's a scratch above the front wheel.","前轮上方有道划痕。"],"reply":["I see it. I'll mark it on the form. You're all set!","看到了，我会记下来。手续都好了！"]},
        {"match":["note","form","write","record"],"line":["Could you note this on the inspection form?","能在验车单上记一下吗？"],"reply":["I've noted it here. Have a good trip!","已记在这里。一路顺风！"]},
        {"match":["photo","picture","camera"],"line":["Can I take a photo of this scratch?","我能拍一下这道划痕吗？"],"reply":["Sure. I'll make a note of it, too. Safe travels!","可以，我也会记下来。一路顺风！"]}
      ]}
  ]},
  {"id":"immigration","role":["Immigration officer","入境检查官"],"face":[813,150],"title":["Go through passport control","递交护照、说明行程、转机问路"],
    "rounds":[
    {"stage":["Passport","递交护照"],"pins":[74,42,51,1,55,30],"ask":["Good afternoon. May I see your passport?","下午好，请出示护照。"],"word":"passport","meaning":"护照","phrase":"Here you are.","note":"递交证件时可以用这句。","ipa":["ˈpæs.pɔːrt","ˈpɑːs.pɔːt"],
      "choices":[
        {"match":["here","sure","yes"],"line":["Sure, here you are.","好的，给您。"],"reply":["Thank you.","谢谢。"]},
        {"match":["page","open"],"line":["Should I open it to the photo page?","需要翻到照片页吗？"],"reply":["Yes, please.","好的，麻烦您。"]},
        {"match":["moment","second","bag"],"line":["One moment. It's in my bag.","稍等，护照在包里。"],"reply":["Take your time.","慢慢来。"]}
      ]},
    {"stage":["Purpose","来访目的"],"pins":[42,51,25,55,1,75],"ask":["What's the purpose of your trip?","您这次来访的目的是什么？"],"word":"purpose","meaning":"目的","phrase":"I'm here to…","note":"用来说明此行要做的事。这里的身份和行程都是虚构的练习情境。","ipa":["ˈpɝː.pəs","ˈpɜː.pəs"],
      "choices":[
        {"match":["sister","family","relative"],"line":["I'm here to visit my sister.","我来看姐姐。"],"reply":["A family visit.","探亲，好的。"]},
        {"match":["vacation","holiday","tourism"],"line":["I'm on vacation.","我来度假。"],"reply":["Enjoy your vacation.","祝您假期愉快。"]},
        {"match":["conference","work","business"],"line":["I'm attending a conference.","我来参加会议。"],"reply":["A conference, got it.","明白，来参加会议。"]}
      ]},
    {"stage":["Stay","停留时间"],"pins":[76,75,73,78,77],"ask":["How long are you staying?","您准备待多久？"],"word":"staying","meaning":"停留","phrase":"for ten days","note":"用 for 加一段时间，直到某天可以用 until。","ipa":["ˈsteɪ.ɪŋ"],
      "choices":[
        {"match":["ten","10"],"line":["For ten days.","十天。"],"reply":["Ten days, okay.","好的，十天。"]},
        {"match":["week"],"line":["Just a week.","就一周。"],"reply":["One week, thanks.","一周，谢谢。"]},
        {"match":["sunday","until"],"line":["Until next Sunday.","到下周日。"],"reply":["Next Sunday, got it.","好的，到下周日。"]}
      ],
      "variant":{"stage":["Stay","会议行程"],"branch":2,"pins":[75,77,76,78,74],"ask":["Where's the conference, and how long is your stay?","会议在哪儿？待多久？"],"word":"stay","meaning":"停留时间","phrase":"including travel","note":"说清楚整个行程是否包含路上花的时间。","ipa":["steɪ"],
      "choices":[
        {"match":["boston","three"],"line":["Three days in Boston.","在波士顿待三天。"],"reply":["Boston, okay.","好的，波士顿。"]},
        {"match":["seattle","five"],"line":["Five days in Seattle, including travel.","在西雅图，连上路程共五天。"],"reply":["Five days in all.","一共五天。"]},
        {"match":["chicago","week"],"line":["A week in Chicago.","在芝加哥待一周。"],"reply":["A week, thanks.","一周，谢谢。"]}
      ]}},
    {"stage":["Address","住宿地址"],"pins":[78,76,77,79,75],"ask":["Do you have the address where you'll be staying?","有住宿地址吗？"],"word":"address","meaning":"地址","phrase":"pull it up","note":"在手机里调出一条信息，可以说 pull it up。","ipa":["ˈæd.res","əˈdres"],
      "choices":[
        {"match":["hotel","confirmation"],"line":["It's on this hotel confirmation.","酒店确认单上有。"],"reply":["I see it here.","看到了。"]},
        {"match":["phone","pull"],"line":["Let me pull it up on my phone.","我用手机找一下。"],"reply":["Sure, I'll wait.","好的，我等您。"]},
        {"match":["print","copy","here"],"line":["Here's a printed copy.","这是打印件。"],"reply":["That's clear, thanks.","看清了，谢谢。"]}
      ]},
    {"stage":["Photo","现场拍照"],"pins":[45,47,43,46,51],"ask":["Please look straight at the camera.","请直视摄像头。"],"word":"camera","meaning":"摄像头","phrase":"Do you mean…?","note":"没听清指的是哪个物品，可以用这句确认。","ipa":["ˈkæm.rə"],
      "choices":[
        {"match":["one","this"],"line":["This one here?","是眼前这个吗？"],"reply":["Yes, that's the one.","对，就是这个。"]},
        {"match":["glasses"],"line":["Should I take off my glasses?","要摘眼镜吗？"],"reply":["Yes, please. Thank you.","请摘一下，谢谢。"]},
        {"match":["again","repeat","sorry"],"line":["Sorry, could you say that again?","抱歉，可以再说一遍吗？"],"reply":["Look straight ahead, please.","请直视前方。"]}
      ],
      "variant":{"stage":["Paperwork","核对打印件"],"branch":2,"pins":[76,75,74,78,51],"ask":["Is the hotel name on that printed page?","那张打印件上有酒店名称吗？"],"word":"printed","meaning":"打印的","phrase":"at the top","note":"指出文件位置时说 at the top 或 at the bottom。","ipa":["ˈprɪn.tɪd"],
      "choices":[
        {"match":["top","yes"],"line":["Yes, it's at the top.","有，在最上面。"],"reply":["I see it now.","现在看到了。"]},
        {"match":["second","page"],"line":["It's on the second page.","在第二页。"],"reply":["Thanks for pointing it out.","谢谢您指出来。"]},
        {"match":["phone","email"],"line":["Let me show you the email on my phone.","我给您看手机里的邮件吧。"],"reply":["I can read it now.","现在看清楚了。"]}
      ]}},
    {"stage":["Directions","问路"],"pins":[20,55,12,31,32,71],"ask":["Here's your passport. Do you need directions?","护照给您。需要指路吗？"],"word":"directions","meaning":"路线指引","phrase":"Which way is…?","note":"在机场问路时很实用。","ipa":["dəˈrek.ʃənz","daɪˈrek.ʃənz"],
      "choices":[
        {"match":["baggage","bags","luggage"],"line":["Which way is baggage claim?","取行李往哪边走？"],"reply":["Follow the suitcase signs on your left.","跟着左边的行李箱标志走。"]},
        {"match":["connection","connecting","flight"],"line":["Where do I go for a connecting flight?","转机该往哪儿走？"],"reply":["The connections desk is straight ahead.","转机服务台就在正前方。"]},
        {"match":["no","fine","thanks"],"line":["No, I'm all set. Thanks!","不用了，都清楚了，谢谢！"],"reply":["Have a good trip!","旅途愉快！"]}
      ]}
  ]},
  {"id":"dmv","role":["DMV clerk","车管所办事员"],"face":[620,139],"title":["Renew a driver's license","预约签到、更新地址、换领驾照"],
    "rounds":[
    {"stage":["Check-in","到场签到"],"pins":[16,22,2,65,24,18],"ask":["Hi! Do you have an appointment today?","您好！今天有预约吗？"],"word":"appointment","meaning":"预约","phrase":"walk-in","note":"指没有提前预约、直接到场的人。","ipa":["əˈpɔɪnt.mənt"],
      "choices":[
        {"match":["yes","ten","10","booked"],"line":["Yes, for ten this morning.","有，今天上午十点。"],"reply":["Let me check the schedule.","我看一下预约表。"]},
        {"match":["no","walk","without"],"line":["No. Do you take walk-ins?","没有，现场能办吗？"],"reply":["We have a few openings today.","今天还有几个空位。"]},
        {"match":["late","missed"],"line":["I'm running late for my appointment.","我预约迟到了。"],"reply":["Let's see if we can fit you in.","我看看能不能安排。"]}
      ]},
    {"stage":["Booking","核对预约"],"pins":[22,26,2,21,17],"ask":["What name is the appointment under?","您用什么名字预约的？"],"word":"name","meaning":"姓名","phrase":"under the name","note":"英语中报预订姓名常用 under。","ipa":["neɪm"],
      "choices":[
        {"match":["lee"],"line":["It's under Lee.","姓李。"],"reply":["I found it.","找到了。"]},
        {"match":["spell","letter"],"line":["Can I spell it for you?","我拼给您听可以吗？"],"reply":["Of course.","当然。"]},
        {"match":["code","confirmation","phone"],"line":["I have the confirmation code here.","我有预约确认码。"],"reply":["That helps, thanks.","那就方便了，谢谢。"]}
      ],
      "variant":{"stage":["Queue","现场取号"],"branch":1,"pins":[16,2,17,18,21],"ask":["Do you have a number yet?","您取过号了吗？"],"word":"number","meaning":"号码","phrase":"take a number","note":"在服务大厅通常指取排队号。","ipa":["ˈnʌm.bɚ","ˈnʌm.bə"],
      "choices":[
        {"match":["where","how"],"line":["Where do I take a number?","在哪儿取号？"],"reply":["At the red dispenser.","在红色取号机上。"]},
        {"match":["128","ticket","yes"],"line":["Yes, my ticket says A128.","取了，是 A128。"],"reply":["That's the number on the screen.","屏幕上正好是这个号。"]},
        {"match":["miss","called"],"line":["I think I missed my number.","我好像过号了。"],"reply":["I can check you in here.","我可以在这儿帮您签到。"]}
      ]}},
    {"stage":["Service","办理业务"],"pins":[65,24,39,61,76],"ask":["How can I help with your license?","您要办理什么驾照业务？"],"word":"license","meaning":"驾照","phrase":"renew","note":"表示续期，补发则可以说 replace。","ipa":["ˈlaɪ.səns"],
      "choices":[
        {"match":["renew","expires"],"line":["I'd like to renew it.","我想续期。"],"reply":["Let's start the renewal.","我们开始办续期。"]},
        {"match":["lost","replace"],"line":["I lost it. Can I get a replacement?","驾照丢了，能补办吗？"],"reply":["I can help with a replacement.","我可以帮您补办。"]},
        {"match":["address","moved"],"line":["I've moved and need an updated license.","我搬家了，需要更新驾照。"],"reply":["We'll check your new address.","我们核对一下新地址。"]}
      ]},
    {"stage":["Address","核对地址"],"pins":[70,67,72,65,74],"ask":["Is this your current mailing address?","这是您现在的邮寄地址吗？"],"word":"mailing address","meaning":"邮寄地址","phrase":"current","note":"在表格里指目前有效的。","ipa":["ˈmeɪ.lɪŋ ˌæd.res","ˈmeɪ.lɪŋ əˌdres"],
      "choices":[
        {"match":["yes","correct","same"],"line":["Yes, that's correct.","是的，没错。"],"reply":["Great.","好的。"]},
        {"match":["apartment","unit"],"line":["The apartment number is missing.","少了公寓门牌号。"],"reply":["Let's add the unit number.","我们把门牌号补上。"]},
        {"match":["no","old","change"],"line":["No, that's my old address.","不，那是旧地址。"],"reply":["Please write the new one here.","请在这里写下新地址。"]}
      ]},
    {"stage":["Form","填写表格"],"pins":[67,68,69,70,65],"ask":["Any questions about the form?","填表有什么问题吗？"],"word":"form","meaning":"表格","phrase":"check a box","note":"指在方框里打勾。","ipa":["fɔːrm","fɔːm"],
      "choices":[
        {"match":["box","check"],"line":["Which box should I check?","应该勾哪项？"],"reply":["The one next to your request.","您所办业务旁边那一项。"]},
        {"match":["sign","signature"],"line":["Do I sign at the bottom?","在底部签字吗？"],"reply":["Yes, on the last line.","对，最后一行。"]},
        {"match":["done","no","all"],"line":["No, I've filled it out.","没问题，已经填好了。"],"reply":["Let me take a look.","我看看。"]}
      ],
      "variant":{"stage":["Unit number","补门牌号"],"branch":1,"pins":[70,67,69,68,72],"ask":["Could you add your apartment number here?","能在这里补上房号吗？"],"word":"apartment","meaning":"公寓","phrase":"Apt.","note":"写地址时，Apt. 是 apartment 的常用缩写。","ipa":["əˈpɑːrt.mənt","əˈpɑːt.mənt"],
      "choices":[
        {"match":["unit","4b"],"line":["Sure, it's unit 4B.","好的，是四楼 B 室。"],"reply":["I've added 4B.","已经补上了。"]},
        {"match":["line","where"],"line":["On the second line?","写第二行吗？"],"reply":["Yes, right there.","对，就那儿。"]},
        {"match":["pen","borrow"],"line":["Can I borrow a pen?","能借支笔吗？"],"reply":["Here you go.","给您。"]}
      ]}},
    {"stage":["Payment","缴费取证"],"pins":[74,75,70,77,72],"ask":["Here's the fee. Anything else before you go?","这是费用。还有其他问题吗？"],"word":"fee","meaning":"费用","phrase":"How long will it take…?","note":"可以问办理或邮寄需要多久。","ipa":["fiː"],
      "choices":[
        {"match":["card","pay"],"line":["Can I pay by card?","能刷卡吗？"],"reply":["Yes, the card reader is right here.","可以，刷卡机在这儿。"]},
        {"match":["receipt","copy"],"line":["Could I get a receipt?","能给我收据吗？"],"reply":["Sure, I'll print one.","当然，我打印一份。"]},
        {"match":["mail","when","long"],"line":["When should I expect it in the mail?","大概什么时候能收到？"],"reply":["I'll write down the estimated delivery date.","我把预计送达日期写给您。"]}
      ]}
  ]},
  {"id":"police","role":["Police officer","警官"],"face":[566,155],"title":["Report a missing item","描述遗失物、登记、索取编号"],
    "rounds":[
    {"stage":["Report","说明来意"],"pins":[77,78,55,58,62,21],"ask":["What would you like to report?","您想报什么情况？"],"word":"report","meaning":"报告","phrase":"I lost…","note":"先说丢了什么，后面再补时间和地点。","ipa":["rɪˈpɔːrt","rɪˈpɔːt"],
      "choices":[
        {"match":["wallet","purse"],"line":["I lost my wallet.","我的钱包丢了。"],"reply":["Let's get a description.","请描述一下。"]},
        {"match":["backpack","bag"],"line":["I can't find my backpack.","我的背包找不到了。"],"reply":["Let's check lost and found.","我们查一下失物招领。"]},
        {"match":["keys","key"],"line":["Has anyone turned in some keys?","有人交来过钥匙吗？"],"reply":["We've had several sets turned in.","有人送来了几串。"]}
      ]},
    {"stage":["Details","描述物品"],"pins":[77,78,79,80,62],"ask":["What does it look like?","它长什么样？"],"word":"look like","meaning":"看起来像","phrase":"with","note":"用 with 接一个容易辨认的特征。","ipa":["lʊk laɪk"],
      "choices":[
        {"match":["brown","leather"],"line":["It's brown leather.","是棕色皮质的。"],"reply":["Brown leather, okay.","棕色皮质，好的。"]},
        {"match":["black","zipper"],"line":["It's black with a red zipper.","黑色的，带红色拉链。"],"reply":["I'll note the red zipper.","我记一下红拉链。"]},
        {"match":["photo","picture"],"line":["I have a photo of it.","我有它的照片。"],"reply":["Let me take a look.","我看一下。"]}
      ],
      "variant":{"stage":["Details","辨认钥匙"],"branch":2,"pins":[78,77,79,80],"ask":["Is there anything on the key ring?","钥匙圈上有挂件吗？"],"word":"key ring","meaning":"钥匙圈","phrase":"a set of keys","note":"一串钥匙可以用 a set of keys。","ipa":["ˈkiː rɪŋ"],
      "choices":[
        {"match":["blue","tag"],"line":["There's a blue tag.","上面有个蓝色小牌。"],"reply":["A blue tag, got it.","蓝色小牌，记下了。"]},
        {"match":["car","remote"],"line":["There's a car remote on it.","上面有个车钥匙遥控器。"],"reply":["I'll add that detail.","我也记下来。"]},
        {"match":["no","plain","just"],"line":["No, just three keys.","没有，只有三把钥匙。"],"reply":["Three keys on a plain ring.","普通钥匙圈上有三把钥匙。"]}
      ]}},
    {"stage":["Location","最后地点"],"pins":[61,6,14,16,41],"ask":["Where did you last see it?","最后一次看见它是在哪儿？"],"word":"last","meaning":"最后一次","phrase":"right here","note":"指地图上的具体位置时可以这样说。","ipa":["læst","lɑːst"],
      "choices":[
        {"match":["map","here"],"line":["Right here on the map.","就在地图这里。"],"reply":["Near the park, then.","那就在公园附近。"]},
        {"match":["bus","stop"],"line":["At the bus stop outside.","外面的公交站。"],"reply":["The one across the street, got it.","明白，是街对面那一站。"]},
        {"match":["cafe","coffee"],"line":["At the café on Main Street.","主街上的咖啡馆。"],"reply":["I know the place.","我知道那家。"]}
      ]},
    {"stage":["Time","回忆时间"],"pins":[5,8,6,7],"ask":["Do you remember the time?","记得是几点吗？"],"word":"time","meaning":"时间","phrase":"around","note":"不确定确切时间时用 around 表示大约。","ipa":["taɪm"],
      "choices":[
        {"match":["three","3","half"],"line":["Around three thirty.","三点半左右。"],"reply":["I'll put down about three thirty.","我记成三点半左右。"]},
        {"match":["morning","noon"],"line":["Sometime this morning.","今天上午，具体说不准。"],"reply":["I'll note the morning.","我先记上午。"]},
        {"match":["sure","check","phone"],"line":["I'm not sure. Let me check my phone.","不确定，我看一下手机。"],"reply":["Take your time.","您慢慢看。"]}
      ],
      "variant":{"stage":["Cross streets","确认路口"],"branch":0,"pins":[6,61,14,5,64],"ask":["Do you remember the nearest intersection?","记得最近的十字路口吗？"],"word":"intersection","meaning":"十字路口","phrase":"cross streets","note":"说两条相交街道的名字，可以更准确地说明位置。","ipa":["ˈɪn.tɚ.sek.ʃən","ˈɪn.tə.sek.ʃən"],
      "choices":[
        {"match":["main","oak"],"line":["I think it was Main and Oak.","我记得是主街和橡树街交叉口。"],"reply":["I'll mark that corner.","我把那个路口标出来。"]},
        {"match":["park","entrance"],"line":["It was by the park entrance.","就在公园入口旁边。"],"reply":["I know which entrance you mean.","我知道您说的是哪个入口了。"]},
        {"match":["sure","remember"],"line":["I'm not sure of the street names.","我记不清街名。"],"reply":["The map location helps.","地图上标的位置也有用。"]}
      ]}},
    {"stage":["Contact","留下联系方式"],"pins":[70,63,62,79,66],"ask":["How should we reach you if we find it?","找到后怎么联系您？"],"word":"reach","meaning":"联系","phrase":"reach me","note":"这里的 reach 是联系到某人。","ipa":["riːtʃ"],
      "choices":[
        {"match":["call","phone"],"line":["Please call me.","请给我打电话。"],"reply":["You can write your number here.","号码可以写在这里。"]},
        {"match":["email"],"line":["Could you email me?","可以发邮件给我吗？"],"reply":["Please put your email here.","邮箱请填在这里。"]},
        {"match":["text","message"],"line":["A text would be great.","发短信就好。"],"reply":["I'll note that preference.","我会记下您的偏好。"]}
      ]},
    {"stage":["Follow-up","跟进报案"],"pins":[69,75,62,68,70],"ask":["I've filed the report. What do you need for your records?","已经登记。您需要留存什么？"],"word":"report","meaning":"报案记录","phrase":"follow up","note":"询问后续进展时常用。","ipa":["rɪˈpɔːrt","rɪˈpɔːt"],
      "choices":[
        {"match":["number","reference"],"line":["Could I get the report number?","能给我报案编号吗？"],"reply":["It's at the top of this page.","就在这页最上面。"]},
        {"match":["copy","print"],"line":["Could I have a copy?","能给我一份副本吗？"],"reply":["Here's a printed copy.","给您打印件。"]},
        {"match":["follow","update","who"],"line":["Who do I call to follow up?","我打给谁问进展？"],"reply":["Here's the desk number.","这是接待台的电话。"]}
      ]}
  ]},
  {"id":"cityhall","role":["City clerk","市政办事员"],"face":[715,145],"title":["Sort out a water bill","核对水费、查明收费、领取收据"],
    "rounds":[
    {"stage":["Desk","找窗口"],"pins":[21,27,28,26,8],"ask":["Welcome to City Hall. What brings you in?","欢迎来到市政厅。您要办什么业务？"],"word":"City Hall","meaning":"市政厅","phrase":"What brings you in?","note":"服务人员询问来意的自然说法。","ipa":["ˌsɪt.i ˈhɔːl"],
      "choices":[
        {"match":["bill","water"],"line":["I have a question about my water bill.","我想问问水费账单。"],"reply":["You're in the right place.","您来对地方了。"]},
        {"match":["pay","window"],"line":["Where can I pay my bill?","缴费去哪个窗口？"],"reply":["I can help you here.","这里就能办。"]},
        {"match":["charge","high"],"line":["My bill looks unusually high.","账单好像高得不正常。"],"reply":["Let's go through it together.","我们一起看一下。"]}
      ]},
    {"stage":["Account","查找账户"],"pins":[27,29,24,73,70],"ask":["Do you have the bill with you?","带账单了吗？"],"word":"bill","meaning":"账单","phrase":"with you","note":"问有没有随身带着某样东西。","ipa":["bɪl"],
      "choices":[
        {"match":["yes","here","paper"],"line":["Yes, here's the paper bill.","带了，这是纸质账单。"],"reply":["I see your account.","查到账户了。"]},
        {"match":["phone","online"],"line":["I have it on my phone.","手机上有。"],"reply":["That works.","这样也行。"]},
        {"match":["no","address"],"line":["No. Can you look it up by address?","没有，可以按地址查吗？"],"reply":["Let's try the address.","我们试试用地址查。"]}
      ],
      "variant":{"stage":["Charges","核对金额"],"branch":2,"pins":[78,70,75,27,74],"ask":["Which part of the total looks wrong?","总金额里哪部分看起来不对？"],"word":"total","meaning":"总额","phrase":"twice as much","note":"表示是原来的两倍。","ipa":["ˈtoʊ.təl","ˈtəʊ.təl"],
      "choices":[
        {"match":["double","twice"],"line":["It's twice as much as last month.","是上个月的两倍。"],"reply":["Let's compare the two bills.","我们对比一下两期账单。"]},
        {"match":["balance","previous"],"line":["There's a previous balance I already paid.","上期余额我已经付过了。"],"reply":["I'll check when it posted.","我查一下入账时间。"]},
        {"match":["fee","extra"],"line":["I don't recognize this extra fee.","我不知道这笔附加费是什么。"],"reply":["Let's check the itemized bill.","我们查看一下明细。"]}
      ]}},
    {"stage":["Period","账单周期"],"pins":[70,73,2,75],"ask":["Which month do you want to check?","您想查哪个月？"],"word":"month","meaning":"月份","phrase":"the latest one","note":"指最新的那一份，避免重复说 bill。","ipa":["mʌnθ"],
      "choices":[
        {"match":["latest","current","this"],"line":["The latest one, please.","请查最近一期。"],"reply":["I've got it here.","我找到了。"]},
        {"match":["last","previous"],"line":["Last month's bill.","上个月的账单。"],"reply":["Let's pull that up.","我们调出来看看。"]},
        {"match":["both","two","compare"],"line":["Can we compare both months?","可以对比两个月吗？"],"reply":["I'll bring up both.","我把两期都调出来。"]}
      ]},
    {"stage":["Details","查看明细"],"pins":[78,70,27,35],"ask":["I have the breakdown here. What should we check first?","明细在这里。先核对哪一项？"],"word":"breakdown","meaning":"费用明细","phrase":"breakdown","note":"看账单时指各项金额的拆分。","ipa":["ˈbreɪk.daʊn"],
      "choices":[
        {"match":["usage","used","water"],"line":["How much water did I use?","我用了多少水？"],"reply":["Your usage is on the second line.","用水量在第二行。"]},
        {"match":["fee","service"],"line":["What's this service fee?","这笔服务费是什么？"],"reply":["That's the monthly service charge.","这是每月的服务费。"]},
        {"match":["payment","paid"],"line":["Did my last payment go through?","我上次付款成功了吗？"],"reply":["Yes, it posted yesterday.","成功了，昨天已入账。"]}
      ]},
    {"stage":["Payment","处理缴费"],"pins":[76,74,77,73],"ask":["Would you like to pay the remaining balance now?","现在要付清剩余金额吗？"],"word":"balance","meaning":"余额","phrase":"go through","note":"付款时指交易成功。","ipa":["ˈbæl.əns"],
      "choices":[
        {"match":["card","yes"],"line":["Yes. Can I use a card?","可以，能刷卡吗？"],"reply":["Use the reader here.","请用这台刷卡机。"]},
        {"match":["check","who"],"line":["Who do I make the check out to?","支票抬头写谁？"],"reply":["Use the name printed here.","按这里印的名称填。"]},
        {"match":["review","not","first"],"line":["I'd like to review it first.","我想先再核对一下。"],"reply":["Of course.","当然。"]}
      ],
      "variant":{"stage":["Payment history","核对付款"],"branch":2,"pins":[77,78,70,76,27],"ask":["Does that payment match your receipt?","那笔付款和您的收据对得上吗？"],"word":"payment","meaning":"付款","phrase":"match","note":"核对两份记录是否相符时可以用 match。","ipa":["ˈpeɪ.mənt"],
      "choices":[
        {"match":["right","yes"],"line":["Yes, the amount is right.","对，金额没错。"],"reply":["Good, that's settled.","好的，这笔就对上了。"]},
        {"match":["wrong","different"],"line":["The amount is different.","金额不一样。"],"reply":["I'll flag it for review.","我会标记出来请人复核。"]},
        {"match":["second","twice"],"line":["There's a second payment missing.","还有一笔付款没显示。"],"reply":["Let's check the second receipt too.","咱们再核对第二张收据。"]}
      ]}},
    {"stage":["Copy","索取凭证"],"pins":[77,70,69,73],"ask":["Would you like a copy of the statement?","需要一份账单副本吗？"],"word":"copy","meaning":"副本","phrase":"a paper copy","note":"要纸质版时这么说。","ipa":["ˈkɑː.pi","ˈkɒp.i"],
      "choices":[
        {"match":["print","paper"],"line":["A paper copy, please.","请给我纸质版。"],"reply":["Here it is. Have a good day!","给您，祝您愉快！"]},
        {"match":["email"],"line":["Could you email it to me?","能发到我的邮箱吗？"],"reply":["I'll send it to the address on file.","我会发到登记的邮箱。"]},
        {"match":["no","online"],"line":["No thanks, I'll check online.","不用了，我上网查。"],"reply":["You can find it under billing.","在账单栏目就能看到。"]}
      ]}
  ]},
  {"id":"community","role":["Volunteer","社区志愿者"],"face":[143,109],"title":["Join a weekend class","选课、排候补、确认材料"],
    "rounds":[
    {"stage":["Interests","选择活动"],"pins":[2,58,22,37,7,61],"ask":["Looking for a weekend class?","想找周末的课程吗？"],"word":"class","meaning":"课程","phrase":"sign up for","note":"报名某项活动时要加 for。","ipa":["klæs","klɑːs"],
      "choices":[
        {"match":["art","paint"],"line":["I'd like to try painting.","我想试试绘画。"],"reply":["We have a watercolor class.","我们有水彩课。"]},
        {"match":["yoga","exercise"],"line":["Do you offer yoga?","这里有瑜伽课吗？"],"reply":["Yes, we do.","有的。"]},
        {"match":["chess"],"line":["I'm interested in chess.","我对国际象棋感兴趣。"],"reply":["Our chess group meets here.","我们的棋社就在这里活动。"]}
      ]},
    {"stage":["Level","了解水平"],"pins":[19,58,36,23,39],"ask":["Are you a beginner?","您是初学者吗？"],"word":"beginner","meaning":"初学者","phrase":"rusty","note":"形容久没练习，有点生疏。","ipa":["bɪˈɡɪn.ɚ","bɪˈɡɪn.ə"],
      "choices":[
        {"match":["yes","never","new"],"line":["Yes, I've never tried it.","对，我从没试过。"],"reply":["We'll start with the basics.","我们从基础开始。"]},
        {"match":["little","before"],"line":["I've done a little before.","以前学过一点。"],"reply":["You'll fit right in.","那您很适合。"]},
        {"match":["rusty","while"],"line":["I'm a little rusty.","我有点生疏了。"],"reply":["This is a good refresher.","正好复习一下。"]}
      ],
      "variant":{"stage":["Yoga","瑜伽准备"],"branch":1,"pins":[23,21,24,25,28],"ask":["Do you have your own mat?","您有自己的瑜伽垫吗？"],"word":"mat","meaning":"垫子","phrase":"bring my own","note":"指自己带一个来。","ipa":["mæt"],
      "choices":[
        {"match":["yes","own","bring"],"line":["Yes, I'll bring mine.","有，我会自带。"],"reply":["Great.","太好了。"]},
        {"match":["borrow","no"],"line":["No. Could I borrow one?","没有，能借一张吗？"],"reply":["We'll set one aside.","我们给您留一张。"]},
        {"match":["buy","need"],"line":["Do I need to buy one?","我得买吗？"],"reply":["You can use one of ours.","您可以用我们的垫子。"]}
      ]}},
    {"stage":["Schedule","选择时间"],"pins":[2,3,15,1,10],"ask":["Which day works better for you?","您哪天比较方便？"],"word":"day","meaning":"日子","phrase":"works for me","note":"说时间合适，可以用 That works for me.","ipa":["deɪ"],
      "choices":[
        {"match":["saturday","sat"],"line":["Saturday morning works for me.","周六上午可以。"],"reply":["Saturday morning just filled up.","周六上午刚报满。"]},
        {"match":["sunday","sun"],"line":["Sunday afternoon, if possible.","可以的话周日下午。"],"reply":["That session is full.","那场已满。"]},
        {"match":["either","any"],"line":["Either day is fine.","哪天都行。"],"reply":["Both groups are full right now.","两场目前都满了。"]}
      ]},
    {"stage":["Waitlist","加入候补"],"pins":[10,11,5,7,15],"ask":["Would you like to join the waiting list?","您愿意排候补吗？"],"word":"waiting list","meaning":"候补名单","phrase":"put me down","note":"口语里表示把我登记上。","ipa":["ˈweɪ.tɪŋ lɪst"],
      "choices":[
        {"match":["yes","down","please"],"line":["Yes, put me down, please.","好，帮我登记吧。"],"reply":["I'll put you on the list.","我把您加到名单上。"]},
        {"match":["how","many","ahead"],"line":["How many people are ahead of me?","我前面有几个人？"],"reply":["Two people so far.","目前两位。"]},
        {"match":["next","week"],"line":["Could I try next weekend instead?","改下周末可以吗？"],"reply":["Next weekend has openings.","下周末有空位。"]}
      ]},
    {"stage":["Cost","询问费用"],"pins":[15,13,14,8,10],"ask":["Would you like to hear about the fees?","想了解费用吗？"],"word":"fees","meaning":"费用","phrase":"drop-in","note":"指不按整期报名，单次参加。","ipa":["fiːz"],
      "choices":[
        {"match":["drop","single","once"],"line":["Is there a drop-in rate?","能按次付费吗？"],"reply":["It's five dollars per visit.","单次五美元。"]},
        {"match":["materials","supplies"],"line":["Are supplies included?","包材料吗？"],"reply":["Basic supplies are included.","含基础材料。"]},
        {"match":["member","discount"],"line":["Is there a member discount?","会员有优惠吗？"],"reply":["Members pay half price.","会员半价。"]}
      ],
      "variant":{"stage":["Open spot","候补空位"],"branch":0,"pins":[10,2,7,3,5],"ask":["If there's a last-minute opening, can you come on short notice?","如果临时有空位，您能赶来吗？"],"word":"opening","meaning":"空位","phrase":"on short notice","note":"表示通知得很晚，留给你的准备时间很短。","ipa":["ˈoʊ.pən.ɪŋ","ˈəʊ.pən.ɪŋ"],
      "choices":[
        {"match":["yes","nearby"],"line":["Yes, I live nearby.","可以，我住得近。"],"reply":["Great, I'll make a note.","好的，我备注一下。"]},
        {"match":["hour","notice"],"line":["I'd need about an hour's notice.","得提前一小时左右通知我。"],"reply":["An hour, got it.","提前一小时，记下了。"]},
        {"match":["next","week"],"line":["I'd rather wait until next week.","我还是等下周吧。"],"reply":["I'll check next week's list.","我看看下周的名单。"]}
      ]}},
    {"stage":["Updates","接收通知"],"pins":[7,10,1,5,15],"ask":["How should we send you updates?","有新消息怎么通知您？"],"word":"updates","meaning":"最新消息","phrase":"a spot opens up","note":"表示有人退出，空出了名额。","ipa":["ˈʌp.deɪts"],
      "choices":[
        {"match":["text","spot"],"line":["Text me if a spot opens up.","有名额就发短信给我。"],"reply":["We'll send you a text.","我们会发短信。"]},
        {"match":["email"],"line":["Email is best.","邮件最方便。"],"reply":["Watch for our email.","请留意邮件。"]},
        {"match":["call","phone"],"line":["Could you give me a call?","能给我打电话吗？"],"reply":["Sure, we'll call you.","好的，我们会打电话。"]}
      ]}
  ]},
  {"id":"realty","role":["Real estate agent","房产经纪人"],"face":[523,135],"title":["Arrange a viewing","说明预算、核对租金、预约看房"],
    "rounds":[
    {"stage":["Search","找房需求"],"pins":[23,25,21,28,40],"ask":["Are you looking to rent or buy?","您是想租房还是买房？"],"word":"rent","meaning":"租用","phrase":"a place to rent","note":"口语中用 place 指住处。","ipa":["rent"],
      "choices":[
        {"match":["rent","apartment"],"line":["I'm looking for an apartment to rent.","我想租公寓。"],"reply":["Let's look at apartments.","我们看看公寓。"]},
        {"match":["house","yard"],"line":["I'd like to rent a house with a yard.","我想租带院子的房子。"],"reply":["I have two houses in mind.","我想到两套房子。"]},
        {"match":["listing","online"],"line":["Is the rental I saw online still available?","我在网上看到的出租房还在吗？"],"reply":["Yes, it's still available.","还在。"]}
      ]},
    {"stage":["Space","房间数量"],"pins":[61,62,65,63,74],"ask":["How many bedrooms do you need?","您需要几间卧室？"],"word":"bedrooms","meaning":"卧室","phrase":"a two-bedroom","note":"口语可以用它指一套两居室。","ipa":["ˈbed.ruːmz"],
      "choices":[
        {"match":["one","1"],"line":["One bedroom is enough.","一间就够。"],"reply":["I have a one-bedroom nearby.","附近有套一居室。"]},
        {"match":["two","2"],"line":["We'd like a two-bedroom.","想要两居室。"],"reply":["Two bedrooms, got it.","好的，两间卧室。"]},
        {"match":["studio"],"line":["A studio would work.","开间也行。"],"reply":["I have a studio to show you.","我有个开间可以给您看。"]}
      ],
      "variant":{"stage":["Yard","院子要求"],"branch":1,"pins":[51,52,49,63,34],"ask":["What matters most about the yard?","院子方面您最看重什么？"],"word":"yard","meaning":"院子","phrase":"fenced in","note":"表示四周有围栏。","ipa":["jɑːrd","jɑːd"],
      "choices":[
        {"match":["fence","dog"],"line":["It needs to be fenced in for my dog.","我养狗，需要有围栏。"],"reply":["I'll check the pet policy too.","我也问一下宠物规定。"]},
        {"match":["space","large"],"line":["I'd like space for a garden.","想有地方种花。"],"reply":["One has a large backyard.","有一套后院很大。"]},
        {"match":["small","easy"],"line":["Something easy to maintain.","希望好打理一点。"],"reply":["Let's look at the smaller one.","那我们看小一点的。"]}
      ]}},
    {"stage":["Budget","租房预算"],"pins":[70,76,72,75],"ask":["What's your monthly budget?","您的月预算是多少？"],"word":"budget","meaning":"预算","phrase":"stay under","note":"表示把花费控制在某个金额以内。","ipa":["ˈbʌdʒ.ɪt"],
      "choices":[
        {"match":["under","1800","eighteen"],"line":["I'd like to stay under eighteen hundred.","希望低于一千八百美元。"],"reply":["I'll keep that limit in mind.","我会留意这个上限。"]},
        {"match":["2000","two thousand"],"line":["Around two thousand, including utilities.","含水电两千美元左右。"],"reply":["Let's check what's included.","我们看看包含哪些费用。"]},
        {"match":["flexible","depends"],"line":["I'm flexible if parking is included.","如果包停车，可以灵活点。"],"reply":["I'll check the parking fee.","我查一下停车费。"]}
      ]},
    {"stage":["Costs","额外开销"],"pins":[72,70,68,63,79],"ask":["What would you like to know about the rent?","有关租金，您想了解什么？"],"word":"rent","meaning":"租金","phrase":"included in","note":"问某项费用是否包含在租金里。","ipa":["rent"],
      "choices":[
        {"match":["utilities","water"],"line":["Which utilities are included?","包括哪些水电杂费？"],"reply":["Water is included here.","这套包水费。"]},
        {"match":["parking","garage"],"line":["Is parking included in the rent?","租金里含停车位吗？"],"reply":["This one comes with one space.","这套带一个车位。"]},
        {"match":["deposit","upfront"],"line":["How much is the security deposit?","押金是多少？"],"reply":["For this listing, one month's rent.","这套是一个月租金。"]}
      ]},
    {"stage":["Visit","预约看房"],"pins":[8,17,23,24,21],"ask":["Would you like to schedule a showing?","您要约个时间看房吗？"],"word":"showing","meaning":"带看","phrase":"in person","note":"和线上看房相对，表示亲自到场。","ipa":["ˈʃoʊ.ɪŋ","ˈʃəʊ.ɪŋ"],
      "choices":[
        {"match":["saturday","weekend"],"line":["Could I see it this Saturday?","这周六能看吗？"],"reply":["I have a ten o'clock slot.","上午十点有空。"]},
        {"match":["work","evening","six"],"line":["Is there a time after six?","六点后有时间吗？"],"reply":["I can do six thirty.","六点半可以。"]},
        {"match":["video","virtual"],"line":["Could we do a video tour?","能视频看房吗？"],"reply":["I'll send you a link.","我会发链接。"]}
      ]},
    {"stage":["Follow-up","确认细节"],"pins":[40,61,74,16,78],"ask":["Anything else before the tour?","看房前还想了解什么？"],"word":"tour","meaning":"参观","phrase":"move in","note":"表示搬进去住，入住日期叫 move-in date。","ipa":["tʊr","tʊə"],
      "choices":[
        {"match":["plan","layout"],"line":["Could you send the floor plan?","能把户型图发给我吗？"],"reply":["I'll send it with the listing.","我和房源信息一起发。"]},
        {"match":["move","available"],"line":["When could I move in?","什么时候能入住？"],"reply":["As early as next Friday.","最早下周五。"]},
        {"match":["photos","kitchen"],"line":["Can I see more photos of the kitchen?","能多看几张厨房照片吗？"],"reply":["I'll send those over now.","我现在就发过去。"]}
      ],
      "variant":{"stage":["Video tour","视频看房"],"branch":2,"pins":[16,61,65,24,75],"ask":["What should I show you first on the video call?","视频里您想先看哪里？"],"word":"video","meaning":"视频","phrase":"get a better look","note":"想看得更清楚、更仔细时可以这么说。","ipa":["ˈvɪd.i.oʊ","ˈvɪd.i.əʊ"],
      "choices":[
        {"match":["kitchen","appliances"],"line":["Could I get a better look at the kitchen?","能仔细看看厨房吗？"],"reply":["I'll start with the appliances.","我会先拍厨房电器。"]},
        {"match":["window","view"],"line":["Can you show me the view from the window?","能看看窗外的景色吗？"],"reply":["I'll show you the street outside.","我给您看窗外的街道。"]},
        {"match":["measure","bedroom"],"line":["Could you measure the bedroom on camera?","能在镜头前量一下卧室吗？"],"reply":["I'll bring a tape measure.","我会带卷尺。"]}
      ]}}
  ]},
  {"id":"moving","role":["Mover","搬家工人"],"face":[357,84],"title":["Coordinate a move","安排装车、保护家具、交接清点"],
    "rounds":[
    {"stage":["Loading","安排装车"],"pins":[1,3,4,14,20,9],"ask":["Where should we park the truck?","我们把货车停哪儿？"],"word":"truck","meaning":"货车","phrase":"pull up","note":"开到某处并停下。","ipa":["trʌk"],
      "choices":[
        {"match":["driveway"],"line":["In the driveway, please.","请停在车道上。"],"reply":["We'll back in.","我们倒进去。"]},
        {"match":["door","front"],"line":["Could you pull up by the front door?","能停到门口吗？"],"reply":["I'll get as close as I can.","我尽量靠近。"]},
        {"match":["area","side"],"line":["There's a loading area on the side.","侧面有个装卸区。"],"reply":["I'll check it out.","我去看一下。"]}
      ]},
    {"stage":["Furniture","先搬哪件"],"pins":[32,24,27,31,21],"ask":["Which piece of furniture should go first?","先搬哪件家具？"],"word":"furniture","meaning":"家具","phrase":"a piece of furniture","note":"furniture 不可数，说一件时加 a piece of。","ipa":["ˈfɝː.nɪ.tʃɚ","ˈfɜː.nɪ.tʃə"],
      "choices":[
        {"match":["sofa","couch"],"line":["Let's start with the couch.","先搬沙发吧。"],"reply":["We'll take the cushions off.","我们先拿掉靠垫。"]},
        {"match":["dresser","drawer"],"line":["The dresser by the window.","窗边的抽屉柜。"],"reply":["We'll protect the corners.","我们会包好柜角。"]},
        {"match":["shelf","bookcase"],"line":["Can you move the bookcase first?","能先搬书柜吗？"],"reply":["Let's take out the shelves.","我们先把隔板取下来。"]}
      ]},
    {"stage":["Doorway","通过门框"],"pins":[38,40,24,27,79],"ask":["Is the doorway wide enough?","门口够宽吗？"],"word":"doorway","meaning":"门口","phrase":"clear the doorway","note":"把门口的东西移开，留出通道。","ipa":["ˈdɔːr.weɪ","ˈdɔː.weɪ"],
      "choices":[
        {"match":["measure","check"],"line":["Let's measure it first.","先量一下吧。"],"reply":["I'll get the tape measure.","我去拿卷尺。"]},
        {"match":["wide","yes"],"line":["Yes, it should fit.","应该能过去。"],"reply":["Great.","好的。"]},
        {"match":["clear","move"],"line":["I'll clear the doorway.","我来把门口腾一下。"],"reply":["Thanks for making room.","谢谢您腾地方。"]}
      ],
      "variant":{"stage":["Sofa","搬运沙发"],"branch":0,"pins":[34,32,37,38,11],"ask":["Do the sofa legs come off?","沙发腿能拆下来吗？"],"word":"legs","meaning":"家具腿","phrase":"come off","note":"这里指部件能取下来。","ipa":["leɡz"],
      "choices":[
        {"match":["yes","screw"],"line":["Yes, they unscrew.","能，拧下来就行。"],"reply":["I'll keep them together.","我会把它们放一起。"]},
        {"match":["no","fixed"],"line":["No, they're fixed.","不行，是固定的。"],"reply":["We'll check the doorway.","我们量一下门口。"]},
        {"match":["sure","check"],"line":["I'm not sure. Could you check?","不太确定，能看看吗？"],"reply":["Sure, I'll take a look.","我来看看。"]}
      ]}},
    {"stage":["Fragile","易碎物品"],"pins":[67,62,65,66,68,59],"ask":["Which boxes are fragile?","哪些箱子里有易碎品？"],"word":"fragile","meaning":"易碎的","phrase":"handle with care","note":"表示小心轻放，常印在箱子上。","ipa":["ˈfrædʒ.əl","ˈfrædʒ.aɪl"],
      "choices":[
        {"match":["glasses","glass"],"line":["The one with the glasses.","装玻璃杯的那箱。"],"reply":["I'll mark it fragile.","我贴个易碎标签。"]},
        {"match":["plates","dishes"],"line":["Both boxes of dishes.","装餐具的两箱。"],"reply":["I'll keep them together.","我把它们放一起。"]},
        {"match":["red","sticker"],"line":["Anything with a red sticker.","贴红色标签的都是。"],"reply":["I'll look out for those.","我会留意。"]}
      ]},
    {"stage":["Packing","打包保护"],"pins":[68,71,79,37,70],"ask":["Do you need more packing supplies?","还需要打包材料吗？"],"word":"packing","meaning":"打包","phrase":"another roll","note":"再来一卷，胶带和气泡膜都能这么说。","ipa":["ˈpæk.ɪŋ"],
      "choices":[
        {"match":["wrap","bubble"],"line":["Could I get more bubble wrap?","能再给我点气泡膜吗？"],"reply":["Here's a fresh roll.","给您一卷新的。"]},
        {"match":["tape"],"line":["Another roll of tape, please.","请再给我一卷胶带。"],"reply":["Here you go.","给您。"]},
        {"match":["blanket","pad"],"line":["Could you cover the mirror with a blanket?","能用毯子包住镜子吗？"],"reply":["I'll wrap it now.","我这就包。"]}
      ],
      "variant":{"stage":["Labels","核对标签"],"branch":2,"pins":[62,67,73,71,75],"ask":["This box has no sticker. Where does it go?","这箱没贴标签，放哪儿？"],"word":"sticker","meaning":"贴纸","phrase":"goes in","note":"说明东西该放哪儿，用 It goes in… 很自然。","ipa":["ˈstɪk.ɚ","ˈstɪk.ə"],
      "choices":[
        {"match":["kitchen","dishes"],"line":["It goes in the kitchen.","放厨房。"],"reply":["I'll write kitchen on it.","我在上面写好厨房。"]},
        {"match":["car","myself"],"line":["Leave it for me. I'll take it in my car.","留给我，我自己开车带走。"],"reply":["I'll set it aside.","我把它单独放一边。"]},
        {"match":["open","check"],"line":["Let me open it and check.","我打开确认一下。"],"reply":["Sure, take your time.","可以，不着急。"]}
      ]}},
    {"stage":["Handoff","交接核对"],"pins":[75,76,73,1,6],"ask":["Let's check the inventory before we leave.","出发前咱们核对一下物品清单。"],"word":"inventory","meaning":"物品清单","phrase":"accounted for","note":"表示清点过、确认都在。","ipa":["ˈɪn.vən.tɔːr.i","ˈɪn.vən.tri"],
      "choices":[
        {"match":["boxes","twelve","count"],"line":["Do we have all twelve boxes?","十二个箱子都在吗？"],"reply":["Yes, all twelve are accounted for.","都在，已经清点过了。"]},
        {"match":["guitar","miss"],"line":["I don't see my guitar on the list.","清单上没看到吉他。"],"reply":["I'll add it right now.","我马上补上。"]},
        {"match":["copy","list"],"line":["Can I get a copy of the list?","能给我一份清单吗？"],"reply":["Here's your copy.","这份给您。"]}
      ]}
  ]},
  {"id":"parcels","role":["Shipping clerk","快递店员"],"face":[404,123],"title":["Return an online order","退货、贴面单、查询物流"],
    "rounds":[
    {"stage":["Returns","寄回商品"],"pins":[54,56,44,67,20,21],"ask":["Are you here to drop off a return?","您来寄退货包裹吗？"],"word":"return","meaning":"退货包裹","phrase":"drop off","note":"把东西送到指定地点交给对方。","ipa":["rɪˈtɝːn","rɪˈtɜːn"],
      "choices":[
        {"match":["yes","order","return"],"line":["Yes, I'm returning an online order.","是的，网购的东西要退。"],"reply":["We can take that here.","这里能收。"]},
        {"match":["label","printed"],"line":["Yes, but I don't have a printed label.","对，但我没打印面单。"],"reply":["We can print one.","我们能打印。"]},
        {"match":["locker","stuck"],"line":["My return is stuck in the locker.","我的退货包裹卡在柜子里了。"],"reply":["Let's check that locker.","我们去看下柜子。"]}
      ]},
    {"stage":["Code","出示退货码"],"pins":[67,39,44,43,47],"ask":["Can I scan your QR code?","能扫一下您的二维码吗？"],"word":"QR code","meaning":"二维码","phrase":"pull up","note":"指在手机上打开某个页面给人看。","ipa":["ˌkjuːˈɑːr koʊd","ˌkjuːˈɑː kəʊd"],
      "choices":[
        {"match":["here","yes"],"line":["Sure, here it is.","好的，在这里。"],"reply":["That scanned fine.","扫出来了。"]},
        {"match":["email","second"],"line":["One second, it's in my email.","稍等，在邮件里。"],"reply":["Take your time.","慢慢找。"]},
        {"match":["find","where"],"line":["Where do I find it?","在哪里找？"],"reply":["Let's check the return email.","看看退货邮件吧。"]}
      ],
      "variant":{"stage":["Locker","处理柜门"],"branch":2,"pins":[24,22,23,25,39],"ask":["Which locker did you use?","您用的是哪个柜子？"],"word":"locker","meaning":"快递柜","phrase":"won't open","note":"设备或柜门怎么也打不开时常这样说。","ipa":["ˈlɑː.kɚ","ˈlɒk.ə"],
      "choices":[
        {"match":["eight","8"],"line":["Number eight won't open.","八号柜打不开。"],"reply":["I found your parcel in eight.","包裹在八号柜，找到了。"]},
        {"match":["screen","beside"],"line":["The one beside the screen.","屏幕旁边那个。"],"reply":["I see it. Here's your box.","看到了，这是您的箱子。"]},
        {"match":["sure","phone"],"line":["I'm not sure. Here's my confirmation.","我不确定，这是我的确认信息。"],"reply":["That helped. I've got it now.","查到了，包裹拿出来了。"]}
      ]}},
    {"stage":["Packing","包装要求"],"pins":[80,77,35,75,71],"ask":["Is there anything fragile inside?","里面有易碎品吗？"],"word":"fragile","meaning":"易碎的","phrase":"padding","note":"包装里的缓冲材料。","ipa":["ˈfrædʒ.əl","ˈfrædʒ.aɪl"],
      "choices":[
        {"match":["mug","ceramic"],"line":["There's a ceramic mug.","有个陶瓷杯。"],"reply":["Let's check the padding.","看看缓冲材料够不够。"]},
        {"match":["clothes","no"],"line":["No, just clothes.","没有，只有衣服。"],"reply":["The bag looks fine.","袋子看起来没问题。"]},
        {"match":["glass","wrap"],"line":["It's glass. Can I get some bubble wrap?","是玻璃的。能给点气泡膜吗？"],"reply":["Here's some bubble wrap.","给您气泡膜。"]}
      ]},
    {"stage":["Label","确认面单"],"pins":[44,55,43,49,66],"ask":["Let's check the shipping label.","咱们核对一下面单。"],"word":"shipping label","meaning":"快递面单","phrase":"cover up","note":"表示把原来的标签遮住。","ipa":["ˈʃɪp.ɪŋ ˌleɪ.bəl"],
      "choices":[
        {"match":["old","cover"],"line":["Should I cover the old label?","要遮住旧面单吗？"],"reply":["I'll put the new one over it.","我把新面单贴在上面。"]},
        {"match":["address","correct"],"line":["Is this the return address?","这是退货地址吗？"],"reply":["Yes, that's the destination.","对，包裹就寄到这里。"]},
        {"match":["fee","cost","print"],"line":["Is there a printing fee?","打印要收费吗？"],"reply":["Not for this return.","这次退货不用。"]}
      ]},
    {"stage":["Receipt","寄件凭条"],"pins":[69,47,43,45],"ask":["How would you like your receipt?","您想要哪种收据？"],"word":"receipt","meaning":"收据","phrase":"a paper one","note":"one 替代前面提过的名词。","ipa":["rɪˈsiːt"],
      "choices":[
        {"match":["paper","printed"],"line":["A paper one, please.","请给我纸质的。"],"reply":["I'll print it now.","我这就打印。"]},
        {"match":["email","pickup"],"line":["Email it, please. I also have a pickup.","请发邮件，我还要取件。"],"reply":["I'll email it. Let's look at your pickup code.","我发邮件给您。再看看您的取件码。"]},
        {"match":["both"],"line":["Could I have both?","两种都能要吗？"],"reply":["Sure, paper and email.","可以，纸质和邮件各一份。"]}
      ]},
    {"stage":["Tracking","查询物流"],"pins":[66,69,39,1,3],"ask":["Here's the tracking number. Any questions?","这是运单号。还有问题吗？"],"word":"tracking number","meaning":"运单号","phrase":"show up","note":"指更新的信息出现在系统里。","ipa":["ˈtræk.ɪŋ ˌnʌm.bɚ","ˈtræk.ɪŋ ˌnʌm.bə"],
      "choices":[
        {"match":["when","show","update"],"line":["When will the first update show up?","什么时候能看到第一条物流信息？"],"reply":["Check again after today's pickup.","今天揽收后再看看。"]},
        {"match":["where","track","online"],"line":["Where can I track it?","在哪儿查物流？"],"reply":["There's a link on your receipt.","凭条上有链接。"]},
        {"match":["no","thanks","all"],"line":["That's all, thanks!","没有了，谢谢！"],"reply":["You're all set!","都办好了！"]}
      ],
      "variant":{"stage":["Pickup code","取件码失效"],"branch":1,"pins":[39,23,22,24,25],"ask":["Has your code expired?","您的取件码过期了吗？"],"word":"expired","meaning":"已过期","phrase":"send it again","note":"想让对方重发短信或邮件可以这样说。","ipa":["ɪkˈspaɪrd","ɪkˈspaɪəd"],
      "choices":[
        {"match":["again","new","resend"],"line":["Yes. Could you send it again?","是的，可以重发吗？"],"reply":["I've sent a new code.","新取件码发过去了。"]},
        {"match":["door","open"],"line":["No, but the locker won't open.","没过期，但柜门打不开。"],"reply":["I'll come over and check the door.","我过去看看柜门。"]},
        {"match":["tomorrow","extend"],"line":["Can I pick it up tomorrow instead?","能改明天取吗？"],"reply":["I'll check the pickup window for you.","我帮您查一下取件期限。"]}
      ]}}
  ]},
  {"id":"publiclibrary","role":["Librarian","图书管理员"],"face":[555,114],"title":["Borrow a book","办卡、找书、预约和续借"],
    "rounds":[
    {"stage":["Library card","借书证"],"pins":[61,41,42,50,55],"ask":["Do you have a library card?","您有借书证吗？"],"word":"library card","meaning":"借书证","phrase":"sign up","note":"办卡、注册都可以用 sign up。","ipa":["ˈlaɪ.brer.i kɑːrd","ˈlaɪ.brər.i kɑːd"],
      "choices":[
        {"match":["yes","here"],"line":["Yes, here it is.","有，在这里。"],"reply":["Thanks, you're all set.","谢谢，可以用了。"]},
        {"match":["no","apply","sign"],"line":["No, how do I sign up?","没有，怎么办卡？"],"reply":["I can help with that.","我帮您办。"]},
        {"match":["forgot","home"],"line":["I left it at home.","我落在家里了。"],"reply":["We can look up your account.","我们可以查您的账户。"]}
      ]},
    {"stage":["Reading","阅读偏好"],"pins":[2,3,4,23,41],"ask":["What would you like to read?","您想看什么？"],"word":"read","meaning":"阅读","phrase":"I'm looking for…","note":"找书、找东西都可以用这句。","ipa":["riːd"],
      "choices":[
        {"match":["novel","fiction"],"line":["I'm looking for a novel.","想找本小说。"],"reply":["Let's check fiction.","我们看看小说区。"]},
        {"match":["children","kids","picture"],"line":["A picture book for my daughter.","给女儿找本绘本。"],"reply":["Let's try the children's section.","我们去儿童区看看。"]},
        {"match":["audio","listen"],"line":["I'd prefer an audiobook.","我更想听有声书。"],"reply":["I'll check the audio collection.","我查一下有声书。"]}
      ],
      "variant":{"stage":["Sign up","登记办卡"],"branch":1,"pins":[42,61,48,63,46],"ask":["Would you prefer a physical or digital card?","您想要实体卡还是电子卡？"],"word":"digital","meaning":"电子的","phrase":"either works","note":"表示两种都可以。","ipa":["ˈdɪdʒ.ɪ.təl"],
      "choices":[
        {"match":["physical","plastic"],"line":["A physical card, please.","请给我实体卡。"],"reply":["Here's your card.","给您卡。"]},
        {"match":["digital","phone"],"line":["A digital one for my phone.","要手机上用的电子卡。"],"reply":["I'll show you how to access it.","我教您怎么打开。"]},
        {"match":["either","both"],"line":["Either works for me.","都可以。"],"reply":["Let's start with a physical card.","先给您办实体卡。"]}
      ]}},
    {"stage":["Search","找书"],"pins":[14,41,59,6,64],"ask":["Do you know the title?","您知道书名吗？"],"word":"title","meaning":"书名","phrase":"on the tip of my tongue","note":"话到嘴边却一时想不起来。","ipa":["ˈtaɪ.təl"],
      "choices":[
        {"match":["yes","phone","here"],"line":["Yes, I have it on my phone.","知道，手机上有。"],"reply":["I found the listing.","查到这本了。"]},
        {"match":["author","name"],"line":["I only know the author's name.","我只知道作者名。"],"reply":["I'll search by author.","我按作者查。"]},
        {"match":["tongue","remember"],"line":["It's on the tip of my tongue.","我一下子想不起来了。"],"reply":["Let's check the new releases.","看看新书里有没有。"]}
      ]},
    {"stage":["Hold","预约借阅"],"pins":[55,56,61,57,53],"ask":["That title is checked out. Would you like to put it on hold?","这本借出去了，要预约吗？"],"word":"hold","meaning":"预约留书","phrase":"put it on hold","note":"图书馆里指预约，电话里 put someone on hold 是让人稍等。","ipa":["hoʊld","həʊld"],
      "choices":[
        {"match":["yes","please","reserve"],"line":["Yes, please put it on hold.","好的，请帮我预约。"],"reply":["You're on the list.","已经预约好了。"]},
        {"match":["wait","long"],"line":["How long is the wait?","要等多久？"],"reply":["About a week for that one.","这本大约一周。"]},
        {"match":["another","branch"],"line":["Does another branch have a copy?","其他分馆有吗？"],"reply":["The downtown branch does.","市中心分馆有。"]}
      ]},
    {"stage":["Loans","借阅期限"],"pins":[62,47,50,54,64],"ask":["Here's another book you might like. Want to check it out?","这还有一本您可能喜欢。要借吗？"],"word":"check it out","meaning":"借出","phrase":"check out","note":"在图书馆里是办理借阅。","ipa":["tʃek ɪt aʊt"],
      "choices":[
        {"match":["yes","due"],"line":["Yes. When is it due back?","好，什么时候还？"],"reply":["The due date is on your receipt.","到期日写在凭条上。"]},
        {"match":["renew","online"],"line":["Can I renew it online?","可以在线续借吗？"],"reply":["Look for the renew option in your account.","到个人账户里找续借选项。"]},
        {"match":["no","browse","here"],"line":["I'll just read it here.","我在这里读就好。"],"reply":["There's a free table by the window.","窗边有空桌子。"]}
      ],
      "variant":{"stage":["Branch","选择分馆"],"branch":2,"pins":[55,57,42,61,56],"ask":["Which branch would you like to pick it up at?","您想在哪个分馆取书？"],"word":"branch","meaning":"分馆","phrase":"send it over","note":"请对方把东西转送过来。","ipa":["bræntʃ","brɑːntʃ"],
      "choices":[
        {"match":["here","this"],"line":["Could you send it over to this branch?","能调到这个分馆吗？"],"reply":["I'll request a transfer.","我申请调书。"]},
        {"match":["downtown"],"line":["I'll go downtown.","我去市中心取。"],"reply":["I'll ask them to hold it there.","我请那边帮您留书。"]},
        {"match":["closest","home"],"line":["Which branch is closest to the park?","哪家离公园最近？"],"reply":["That's the downtown branch.","市中心分馆最近。"]}
      ]}},
    {"stage":["Services","馆内服务"],"pins":[22,15,13,10,1],"ask":["Anything else you need at the library?","在馆里还需要什么帮助吗？"],"word":"library","meaning":"图书馆","phrase":"story time","note":"图书馆为小朋友安排的讲故事活动。","ipa":["ˈlaɪ.brer.i","ˈlaɪ.brər.i"],
      "choices":[
        {"match":["story","kids"],"line":["When's the next story time?","下次故事会什么时候？"],"reply":["Saturday at ten in the children's section.","周六十点，在儿童区。"]},
        {"match":["print","computer"],"line":["Where can I print a document?","我在哪儿能打印文件？"],"reply":["There's a printer by the computers.","电脑旁有打印机。"]},
        {"match":["quiet","study"],"line":["Is there a quiet study area?","有安静的自习区吗？"],"reply":["Try the back of the reading room.","可以去阅览室后面看看。"]}
      ]}
  ]},
  {"id":"homes","role":["Neighbor","邻居"],"face":[386,188],"title":["Meet your new neighbor","认识邻居、问清收垃圾的时间"],
    "rounds":[
    {"stage":["Hello","打招呼"],"pins":[1,11,21,36,41,52],"ask":["Hi! Are you the new neighbor?","嗨！你是新搬来的邻居吗？"],"word":"neighbor","meaning":"邻居","phrase":"just moved in","note":"表示刚搬进来，just 让时间更明确。","ipa":["ˈneɪ.bɚ","ˈneɪ.bə"],
      "choices":[
        {"match":["today","just","yes"],"line":["Yes, I just moved in today.","是的，今天刚搬来。"],"reply":["Welcome to the neighborhood!","欢迎来我们街区！"]},
        {"match":["week","days"],"line":["We moved in last week.","我们上周搬来的。"],"reply":["Nice to finally meet you!","总算见到你了！"]},
        {"match":["family","across"],"line":["Yes, my family lives across the street.","对，我们家就在街对面。"],"reply":["I'm right next door to the blue house.","我就住蓝房子隔壁。"]}
      ]},
    {"stage":["Names","互相认识"],"pins":[11,12,14,33,36],"ask":["I'm Sam. What's your name?","我叫萨姆。你叫什么？"],"word":"name","meaning":"名字","phrase":"go by","note":"说自己平时用的名字或昵称。","ipa":["neɪm"],
      "choices":[
        {"match":["alex"],"line":["I'm Alex. Nice to meet you.","我叫亚历克斯，很高兴认识你。"],"reply":["Nice to meet you, Alex.","亚历克斯，很高兴见到你。"]},
        {"match":["jo"],"line":["I go by Jo.","叫我乔就行。"],"reply":["Good to meet you, Jo.","很高兴认识你，乔。"]},
        {"match":["lee"],"line":["You can call me Lee.","叫我李就好。"],"reply":["Hi, Lee!","你好，李！"]}
      ]},
    {"stage":["Small talk","邻里闲聊"],"pins":[36,37,33,67,20],"ask":["How do you like the neighborhood so far?","到目前为止觉得这个街区怎么样？"],"word":"neighborhood","meaning":"街区","phrase":"so far","note":"问刚到一个地方的感受时很常用。","ipa":["ˈneɪ.bɚ.hʊd","ˈneɪ.bə.hʊd"],
      "choices":[
        {"match":["quiet","peace"],"line":["I love how quiet it is.","我喜欢这里这么安静。"],"reply":["Especially in the mornings.","尤其是早晨。"]},
        {"match":["garden","flowers"],"line":["The gardens are beautiful.","花园好漂亮。"],"reply":["Thanks, I grow roses.","谢谢，我种了玫瑰。"]},
        {"match":["dog","pet"],"line":["Your dog's adorable!","你的狗真可爱！"],"reply":["Thanks, that's Max.","谢谢，这是马克斯。"]}
      ]},
    {"stage":["Bins","垃圾分类"],"pins":[52,53,45,44,47],"ask":["Have you figured out the bins yet?","弄清楚这几个垃圾桶怎么用了吗？"],"word":"bins","meaning":"垃圾桶","phrase":"figure out","note":"指把一件事弄明白。","ipa":["bɪnz"],
      "choices":[
        {"match":["blue","which"],"line":["What's the blue one for?","蓝色那个放什么？"],"reply":["That's our recycling bin.","那是我们的回收桶。"]},
        {"match":["pickup","day"],"line":["What day is trash pickup?","周几收垃圾？"],"reply":["On our street it's Tuesday.","我们这条街是周二。"]},
        {"match":["where","curb"],"line":["Where do I put them out?","垃圾桶要推到哪儿？"],"reply":["We leave ours by the curb.","我们家的放在路沿边。"]}
      ],
      "variant":{"stage":["Dog","认识宠物"],"branch":2,"pins":[36,37,35,21,44],"ask":["Max loves a good walk. Do you have a dog?","马克斯喜欢散步。你养狗吗？"],"word":"walk","meaning":"散步","phrase":"pet","note":"作动词时表示轻轻抚摸宠物。","ipa":["wɔːk"],
      "choices":[
        {"match":["pet","no"],"line":["No, but can I pet him?","没养，可以摸摸它吗？"],"reply":["Sure, he loves attention.","当然，它可喜欢有人理它了。"]},
        {"match":["yes","park"],"line":["Yes, is there a dog park nearby?","养啊，附近有狗公园吗？"],"reply":["Two blocks down.","往前两个街区就有。"]},
        {"match":["cat","cats"],"line":["I have a cat instead.","我养的是猫。"],"reply":["My kids love cats.","我家孩子喜欢猫。"]}
      ]}},
    {"stage":["Local tips","打听周边"],"pins":[44,46,42,48,41],"ask":["Anything you're looking for nearby?","附近有什么地方是你想找的吗？"],"word":"nearby","meaning":"附近","phrase":"around the corner","note":"表示转过街角就到，也形容很近。","ipa":["ˌnɪrˈbaɪ","ˌnɪəˈbaɪ"],
      "choices":[
        {"match":["grocery","store"],"line":["Is there a grocery store close by?","附近有食品超市吗？"],"reply":["Just around the corner.","转过街角就是。"]},
        {"match":["bus","stop"],"line":["Where's the nearest bus stop?","最近的公交站在哪儿？"],"reply":["Across from the park.","在公园对面。"]},
        {"match":["play","park"],"line":["Is there a playground nearby?","这附近有游乐场吗？"],"reply":["There's one at the end of the block.","街区尽头有一个。"]}
      ]},
    {"stage":["Goodbye","道别"],"pins":[12,60,44,36,41],"ask":["I'd better get going. See you around!","我得走了。回头见！"],"word":"around","meaning":"在附近","phrase":"See you around.","note":"邻居之间很自然的道别，不用约具体时间。","ipa":["əˈraʊnd"],
      "choices":[
        {"match":["thanks","help"],"line":["Thanks for the help, Sam!","谢谢你帮忙，萨姆！"],"reply":["Anytime!","随时找我！"]},
        {"match":["coffee","over"],"line":["Come over for coffee sometime.","有空来家里喝咖啡。"],"reply":["I'd love that.","好啊！"]},
        {"match":["see","bye"],"line":["See you around!","回头见！"],"reply":["Take care!","保重！"]}
      ],
      "variant":{"stage":["Bus stop","确认方向"],"branch":1,"pins":[46,44,45,42,48],"ask":["Are you going downtown? The stop is one block away.","你去市中心吗？车站离这儿一个街区。"],"word":"block","meaning":"街区","phrase":"one block over","note":"日常指相隔一个街区的地方。","ipa":["blɑːk","blɒk"],
      "choices":[
        {"match":["yes","side"],"line":["Yes. Which side of the street?","对，在街道哪一侧？"],"reply":["The same side as the park.","和公园同一侧。"]},
        {"match":["station","train"],"line":["Actually, I'm headed to the train station.","其实我要去火车站。"],"reply":["Use the stop across the street.","去街对面的站。"]},
        {"match":["thanks","walk"],"line":["Thanks, I'll walk over there.","谢谢，我走过去。"],"reply":["See you around!","回头见！"]}
      ]}}
  ]},
  {"id":"bank","role":["Bank teller","银行柜员"],"face":[563,108],"title":["Make a deposit","存款、确认到账、索取回单"],
    "rounds":[
    {"stage":["Service","说明业务"],"pins":[21,32,33,46,1,58],"ask":["Good morning. What can I help you with today?","早上好，今天想办理什么？"],"word":"today","meaning":"今天","phrase":"make a deposit","note":"表示存款，也可以直接用动词 deposit。","ipa":["təˈdeɪ"],
      "choices":[
        {"match":["check","cheque"],"line":["I'd like to deposit a check.","我想存一张支票。"],"reply":["Let's take a look at that check.","我们看一下支票。"]},
        {"match":["cash","bills"],"line":["I have some cash to deposit.","我想存些现金。"],"reply":["We can count that here.","可以在这儿清点。"]},
        {"match":["deposit","slip","form"],"line":["Could I get a deposit slip?","能给我一张存款单吗？"],"reply":["Here's one.","给您。"]}
      ]},
    {"stage":["Account","选择账户"],"pins":[46,41,45,21,80],"ask":["Which account should this go into?","这笔钱存入哪个账户？"],"word":"account","meaning":"账户","phrase":"checking account","note":"美式英语里常见的日常收付账户。","ipa":["əˈkaʊnt"],
      "choices":[
        {"match":["checking","current"],"line":["My checking account, please.","请存入我的支票账户。"],"reply":["Checking, got it.","支票账户，好的。"]},
        {"match":["savings","saving"],"line":["Put it in savings, please.","请存进储蓄账户。"],"reply":["Savings it is.","好的，储蓄账户。"]},
        {"match":["split","both"],"line":["Can I split it between two accounts?","能分存到两个账户吗？"],"reply":["Let's write down both amounts.","把两笔金额分别写下来吧。"]}
      ],
      "variant":{"stage":["Cash","清点现金"],"branch":1,"pins":[49,32,48,46,51],"ask":["Would you like me to count the cash with you?","需要我和您一起清点现金吗？"],"word":"count","meaning":"清点","phrase":"count it out","note":"把钱一张张数出来。","ipa":["kaʊnt"],
      "choices":[
        {"match":["yes","please"],"line":["Yes, please count it out.","好，麻烦您数一下。"],"reply":["Let's do that together.","我们一起数。"]},
        {"match":["hundred","200"],"line":["It should be two hundred dollars.","应该是两百美元。"],"reply":["I'll check the total.","我核对一下总额。"]},
        {"match":["checking","no"],"line":["No thanks, it all goes into checking.","不用了，全存入支票账户。"],"reply":["All into checking.","全部存入支票账户。"]}
      ]}},
    {"stage":["Details","确认金额"],"pins":[57,46,80,55,58],"ask":["Can you confirm the amount on this slip?","能核对一下单子上的金额吗？"],"word":"amount","meaning":"金额","phrase":"add up","note":"说数字对不上时常用 It doesn't add up.","ipa":["əˈmaʊnt"],
      "choices":[
        {"match":["yes","right","correct"],"line":["Yes, that looks right.","对，看起来没错。"],"reply":["Great.","好的。"]},
        {"match":["wrong","off","add"],"line":["Something doesn't add up.","金额好像对不上。"],"reply":["Let's double-check it together.","我们再核对一次。"]},
        {"match":["copy","read"],"line":["Could you read it back to me?","能给我念一遍吗？"],"reply":["Of course.","当然可以。"]}
      ]},
    {"stage":["Funds","到账时间"],"pins":[21,25,46,39,32],"ask":["Do you want to know when the funds will be available?","您想了解这笔钱何时能用吗？"],"word":"funds","meaning":"款项","phrase":"available","note":"账户上能看到的金额和当下可用的金额可能不同。","ipa":["fʌndz"],
      "choices":[
        {"match":["when","available","use"],"line":["Yes, when can I use the money?","是的，什么时候能用？"],"reply":["I'll check the availability date.","我查一下可用日期。"]},
        {"match":["app","online"],"line":["Can I check that in the app?","手机应用里能查吗？"],"reply":["Look for your available balance.","找一下可用余额。"]},
        {"match":["hold","delay"],"line":["Is there a hold on this deposit?","这笔存款会被暂时冻结吗？"],"reply":["Let me check this transaction.","我查一下这笔交易。"]}
      ]},
    {"stage":["Receipt","存款回单"],"pins":[58,55,44,59,47],"ask":["Would you like a receipt?","您需要回单吗？"],"word":"receipt","meaning":"回单","phrase":"without the balance","note":"表示不显示余额。","ipa":["rɪˈsiːt"],
      "choices":[
        {"match":["paper","print","yes"],"line":["A printed one, please.","请给我纸质回单。"],"reply":["I'll print one.","我打印一张。"]},
        {"match":["without","hide"],"line":["One without the balance, please.","请别显示余额。"],"reply":["I'll leave the balance off.","我不打余额。"]},
        {"match":["no","thanks"],"line":["No, thank you.","不用，谢谢。"],"reply":["No problem.","没问题。"]}
      ],
      "variant":{"stage":["Hold","暂时冻结"],"branch":2,"pins":[58,21,25,46,59],"ask":["Would you like the details of the hold in writing?","要一份冻结情况的书面说明吗？"],"word":"hold","meaning":"暂时冻结","phrase":"in writing","note":"希望口头说明落实到文字上时常用。","ipa":["hoʊld","həʊld"],
      "choices":[
        {"match":["yes","print"],"line":["Yes, could you print that out?","好的，能打印出来吗？"],"reply":["I'll get a copy for you.","我给您打一份。"]},
        {"match":["date","when"],"line":["Can you point out the release date?","能指出解除冻结的日期吗？"],"reply":["Let's look at the date together.","我们一起看日期。"]},
        {"match":["call","contact"],"line":["Who should I contact if it's still on hold?","如果到时还没解冻，该联系谁？"],"reply":["I'll give you our contact number.","我把联系电话给您。"]}
      ]}},
    {"stage":["Next steps","离开柜台"],"pins":[1,41,21,79,11],"ask":["Is there anything else I can help with?","还有什么需要帮忙的吗？"],"word":"anything else","meaning":"其他事情","phrase":"That'll do it.","note":"口语里表示事情办完了。","ipa":["ˌen.i.θɪŋ ˈels"],
      "choices":[
        {"match":["atm","machine"],"line":["Where's the nearest ATM?","最近的取款机在哪儿？"],"reply":["It's beside the entrance.","就在入口旁边。"]},
        {"match":["hours","close"],"line":["What time do you close?","你们几点关门？"],"reply":["Today's hours are posted by the door.","今天的营业时间贴在门口。"]},
        {"match":["all","do it","nothing"],"line":["That'll do it. Thanks!","就这些，谢谢！"],"reply":["Have a good day!","祝您愉快！"]}
      ]}
  ]},
  {"id":"post","role":["Postal clerk","邮局职员"],"face":[538,121],"title":["Mail a birthday card","填写地址、购买邮票、寄出贺卡"],
    "rounds":[
    {"stage":["Mail","寄送物品"],"pins":[2,3,44,42,1,50],"ask":["What are you mailing today?","今天想寄什么？"],"word":"mailing","meaning":"邮寄","phrase":"send off","note":"可以指把信件或卡片寄出去。","ipa":["ˈmeɪ.lɪŋ"],
      "choices":[
        {"match":["birthday","card"],"line":["A birthday card for a friend.","给朋友的生日贺卡。"],"reply":["That's a lovely card.","这张卡真漂亮。"]},
        {"match":["letter","envelope"],"line":["I'd like to mail this letter.","我想寄这封信。"],"reply":["Let's take a look.","我看一下。"]},
        {"match":["postcard"],"line":["I'd like to send a postcard.","我想寄明信片。"],"reply":["Good choice!","选得不错！"]}
      ]},
    {"stage":["Address","填写地址"],"pins":[4,5,2,34,8],"ask":["Is the address complete?","地址写全了吗？"],"word":"address","meaning":"地址","phrase":"return address","note":"信封上的寄件人地址，供无法投递时退回。","ipa":["ˈæd.res","əˈdres"],
      "choices":[
        {"match":["zip","postal"],"line":["I'm missing the ZIP code.","我还缺邮编。"],"reply":["Let's look it up.","我们查一下。"]},
        {"match":["return","where"],"line":["Where does the return address go?","回邮地址写在哪儿？"],"reply":["I'll show you on this envelope.","我拿这个信封指给您看。"]},
        {"match":["ready","yes"],"line":["Yes, it's ready to go.","都写好了，可以寄了。"],"reply":["Great.","好的。"]}
      ],
      "variant":{"stage":["Postcard","选明信片"],"branch":2,"pins":[3,50,34,4,1],"ask":["Do you have a postcard already?","您有明信片了吗？"],"word":"postcard","meaning":"明信片","phrase":"pick one out","note":"从一组东西里挑出一个。","ipa":["ˈpoʊst.kɑːrd","ˈpəʊst.kɑːd"],
      "choices":[
        {"match":["yes","here"],"line":["Yes, here's mine.","有，在这儿。"],"reply":["Looks good.","挺好。"]},
        {"match":["buy","where"],"line":["Where can I buy one?","在哪儿可以买一张？"],"reply":["There's a rack by the counter.","柜台旁有个架子。"]},
        {"match":["pen","write"],"line":["Could I borrow a pen to write it?","能借支笔写一下吗？"],"reply":["Help yourself to a pen.","请随便拿支笔用。"]}
      ]}},
    {"stage":["Destination","确认目的地"],"pins":[4,16,3,42,44],"ask":["Where's it going?","要寄到哪儿？"],"word":"going","meaning":"寄往","phrase":"It's going to…","note":"寄件时可以直接说目的地。","ipa":["ˈɡoʊ.ɪŋ","ˈɡəʊ.ɪŋ"],
      "choices":[
        {"match":["chicago"],"line":["It's going to Chicago.","寄往芝加哥。"],"reply":["Chicago, got it.","好的，芝加哥。"]},
        {"match":["local","town"],"line":["It's staying in town.","就寄到本市。"],"reply":["Local mail, okay.","好的，本地信件。"]},
        {"match":["canada","toronto"],"line":["To Toronto, Canada.","寄往加拿大多伦多。"],"reply":["I'll check international rates.","我查下国际邮资。"]}
      ]},
    {"stage":["Postage","询问邮资"],"pins":[1,42,43,2,9],"ask":["Any questions about postage?","邮资方面有问题吗？"],"word":"postage","meaning":"邮资","phrase":"How much…?","note":"postage 不可数，问金额用 how much。","ipa":["ˈpoʊ.stɪdʒ","ˈpəʊ.stɪdʒ"],
      "choices":[
        {"match":["much","cost"],"line":["How much is the postage?","邮资多少？"],"reply":["I'll weigh it for you.","我帮您称一下。"]},
        {"match":["stamp","enough"],"line":["Is one stamp enough?","一张邮票够吗？"],"reply":["Let's check the weight and destination.","先看重量和目的地。"]},
        {"match":["arrive","friday"],"line":["Could it get there by Friday?","周五之前能寄到吗？"],"reply":["Let me check the delivery estimate.","我来查预计送达时间。"]}
      ]},
    {"stage":["Stamps","购买邮票"],"pins":[1,3,50,46,48],"ask":["Would you like any extra stamps?","还要另外买邮票吗？"],"word":"stamps","meaning":"邮票","phrase":"a book of stamps","note":"一小本邮票，也常说 a booklet of stamps。","ipa":["stæmps"],
      "choices":[
        {"match":["book","booklet"],"line":["A book of stamps, please.","请给我一本邮票。"],"reply":["I'll add a booklet.","我给您加一本。"]},
        {"match":["two","couple"],"line":["Just two extra stamps.","再要两张就好。"],"reply":["Two more, sure.","再加两张，好的。"]},
        {"match":["no","today"],"line":["Not today, thanks.","今天不用，谢谢。"],"reply":["All right.","好的。"]}
      ],
      "variant":{"stage":["Timing","确认时效"],"branch":2,"pins":[43,42,44,46,48],"ask":["Would you like to compare delivery options?","想比较一下寄送方式吗？"],"word":"delivery","meaning":"投递","phrase":"make it by Friday","note":"这里表示赶在周五之前或当天到达。","ipa":["dɪˈlɪv.ɚ.i","dɪˈlɪv.ər.i"],
      "choices":[
        {"match":["friday","make"],"line":["Which one could make it by Friday?","哪种能赶上周五？"],"reply":["I'll show you the estimated dates.","我给您看预计送达日期。"]},
        {"match":["fastest","quickest"],"line":["What's the fastest option?","最快是哪种？"],"reply":["This one has the earliest estimate.","这种预计最早。"]},
        {"match":["price","difference"],"line":["What's the price difference?","价格差多少？"],"reply":["Here are the two prices.","这儿是两种价格。"]}
      ]}},
    {"stage":["Finish","完成寄送"],"pins":[48,49,20,44,6],"ask":["Ready to send it off?","准备寄出了吗？"],"word":"send","meaning":"寄出","phrase":"take care of it","note":"在这里指替你处理好寄送。","ipa":["send"],
      "choices":[
        {"match":["yes","please"],"line":["Yes, please send it.","是的，请寄出去吧。"],"reply":["I'll take care of it.","我来处理。"]},
        {"match":["leave","here"],"line":["Can I leave it with you?","直接交给您可以吗？"],"reply":["Yes, I'll put it with the outgoing mail.","可以，我把它放进待寄邮件里。"]},
        {"match":["receipt","copy"],"line":["Yes, and could I get a receipt?","好，能给我收据吗？"],"reply":["Here's your receipt.","给您收据。"]}
      ]}
  ]}
];
