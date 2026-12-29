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
  ]},
  {"id":"diner","face":[240,112],"role":["Server","服务员"],"title":["Order breakfast","选座、点早餐、续咖啡"],"scale":20,
    "rounds":[
    {"stage":["Seating","选座"],"pins":[61,42,63,62],"ask":["A booth or the counter?","坐卡座还是吧台？"],"word":"booth","meaning":"卡座","phrase":"a booth","note":"靠墙的沙发卡座。","ipa":["buːθ"],
      "choices":[
        {"line":["A booth, please.","卡座吧。"],"reply":["Right this way.","这边请。"],"match":["booth","a booth please"]},
        {"line":["The counter's fine.","吧台就行。"],"reply":["Grab a stool.","请坐高脚凳。"],"match":["counter's","fine","the counter's fine"]},
        {"line":["Anywhere by a window?","有窗边的吗？"],"reply":["One just opened up.","刚空出一个。"],"match":["anywhere","by","window","anywhere by a window"]}
      ]},
    {"stage":["Drinks","饮料"],"pins":[36,43,29,20],"ask":["What can I get you to drink?","想喝点什么？"],"word":"drink","meaning":"喝","phrase":"start with","note":"先来点。","ipa":["drɪŋk"],
      "choices":[
        {"line":["Coffee, please.","来杯咖啡。"],"reply":["I'll bring the coffee right over.","我这就把咖啡端来。"],"match":["coffee","coffee please"]},
        {"line":["Just water for now.","先来杯水。"],"reply":["Sure thing.","没问题。"],"match":["water","now","just water for now"]},
        {"line":["A chocolate shake.","巧克力奶昔。"],"reply":["Good choice.","选得好。"],"match":["chocolate","shake","a chocolate shake"]}
      ],
      "variant":{"stage":["Window","窗边"],"branch":2,"pins":[70,61,62,29],"ask":["Is this table okay?","这桌行吗？"],"word":"table","meaning":"餐桌","phrase":"a little quieter","note":"想换个安静点的位置。","ipa":["ˈteɪ.bəl"],
      "choices":[
        {"line":["Perfect, thanks.","很合适。"],"reply":["Great.","好极了。"],"match":["perfect","perfect thanks"]},
        {"line":["Could we sit farther back?","能往里坐吗？"],"reply":["Follow me.","跟我来。"],"match":["sit","farther","back","could we sit farther back"]},
        {"line":["Somewhere quieter?","有安静点的吗？"],"reply":["Try this corner.","这边角落合适。"],"match":["somewhere","quieter","somewhere quieter"]}
      ]}},
    {"stage":["Order","点餐"],"pins":[62,11,14,1],"ask":["Ready to order?","可以点餐了吗？"],"word":"order","meaning":"点餐","phrase":"I'll have…","note":"直接说想点的菜。","ipa":["ˈɔːr.dɚ","ˈɔː.də"],
      "choices":[
        {"line":["I'll have eggs and toast.","鸡蛋配吐司。"],"reply":["You got it.","好嘞。"],"match":["eggs","toast","i'll have eggs and toast"]},
        {"line":["Pancakes with bacon.","松饼配培根。"],"reply":["Absolutely.","没问题。"],"match":["pancakes","bacon","pancakes with bacon"]},
        {"line":["A cheeseburger, please.","芝士汉堡。"],"reply":["Sure.","好的。"],"match":["cheeseburger","a cheeseburger please"]}
      ]},
    {"stage":["Sides","配餐"],"pins":[2,10,17,16],"ask":["Which side would you like?","配菜要什么？"],"word":"side","meaning":"配菜","phrase":"swap A for B","note":"把甲换成乙。","ipa":["saɪd"],
      "choices":[
        {"line":["Fries, please.","薯条。"],"reply":["Fries it is.","好，薯条。"],"match":["fries","fries please"]},
        {"line":["Can I get a salad instead?","能换沙拉吗？"],"reply":["Of course.","当然。"],"match":["salad","instead","can i get a salad instead"]},
        {"line":["No side, thanks.","不要配菜。"],"reply":["Just the main, then.","那就主菜。"],"match":["no","side","no side thanks"]}
      ],
      "variant":{"stage":["Eggs","煎蛋"],"branch":0,"pins":[14,15,17,18],"ask":["How do you like your eggs?","鸡蛋要怎么做？"],"word":"eggs","meaning":"鸡蛋","phrase":"over easy","note":"翻面略煎，蛋黄仍流心。想要全熟可以说 over hard。","ipa":["eɡz"],
      "choices":[
        {"line":["Scrambled, please.","炒蛋。"],"reply":["Scrambled, got it.","炒蛋，记下了。"],"match":["scrambled","scrambled please"]},
        {"line":["Sunny-side up.","单面煎。"],"reply":["Two sunny-side up.","两个单面煎蛋。"],"match":["sunny","side","up","sunny side up"]},
        {"line":["Over easy.","双面嫩煎。"],"reply":["You got it.","没问题。"],"match":["over","easy","over easy"]}
      ]}},
    {"stage":["Service","用餐"],"pins":[43,36,27,31],"ask":["Need a refill or anything else?","要续杯或添点什么吗？"],"word":"refill","meaning":"续杯","phrase":"refill","note":"点续杯时可问 Is there a charge for refills?。","ipa":["ˈriː.fɪl"],
      "choices":[
        {"line":["More coffee, please.","再来点咖啡。"],"reply":["I'll get the pot.","我去拿咖啡壶。"],"match":["more","coffee","more coffee please"]},
        {"line":["Some extra napkins?","多拿点餐巾纸？"],"reply":["Here you go.","给您。"],"match":["extra","napkins","some extra napkins"]},
        {"line":["I'm good, thanks.","不用了。"],"reply":["All right.","好的。"],"match":["i'm","good","i'm good thanks"]}
      ]},
    {"stage":["Check","结账"],"pins":[21,22,50,51],"ask":["Shall I bring the check?","要账单吗？"],"word":"check","meaning":"账单","phrase":"check","note":"美式餐厅常指账单。","ipa":["tʃek"],
      "choices":[
        {"line":["Yes, please.","要的。"],"reply":["Here you are.","账单给您。"],"match":["yes","yes please"]},
        {"line":["Can we pay up front?","能到前台付吗？"],"reply":["Yes, at the register.","可以，在收银台。"],"match":["pay","up","front","can we pay up front"]},
        {"line":["Could we get a box first?","能先拿个打包盒吗？"],"reply":["I'll bring both.","我一起拿来。"],"match":["box","first","could we get a box first"]}
      ]}
  ]},
  {"id":"chinese","face":[140,64],"role":["Server","服务员"],"title":["Share dim sum","喝茶、点心、合菜分餐"],"scale":20,
    "rounds":[
    {"stage":["Party","人数"],"pins":[64,65,72,41],"ask":["How many in your party?","几位用餐？"],"word":"party","meaning":"一行人","phrase":"party","note":"这里指一起用餐的人。","ipa":["ˈpɑːr.ti","ˈpɑː.ti"],
      "choices":[
        {"line":["Four of us.","四位。"],"reply":["A table for four.","四人桌。"],"match":["four","us","four of us"]},
        {"line":["Six, including a child.","含孩子六位。"],"reply":["I'll get six seats.","我安排六个座位。"],"match":["six","including","child","six including a child"]},
        {"line":["Just two.","就两位。"],"reply":["Right this way.","请跟我来。"],"match":["two","just two"]}
      ]},
    {"stage":["Tea","选茶"],"pins":[50,51,52,77],"ask":["What kind of tea would you like?","喝什么茶？"],"word":"tea","meaning":"茶","phrase":"a pot of","note":"一壶。","ipa":["tiː"],
      "choices":[
        {"line":["Jasmine, please.","茉莉花茶。"],"reply":["One pot of jasmine.","一壶茉莉。"],"match":["jasmine","jasmine please"]},
        {"line":["Do you have oolong?","有乌龙吗？"],"reply":["Yes, I'll bring some.","有，我这就拿。"],"match":["oolong","do you have oolong"]},
        {"line":["Just water, thanks.","只要水。"],"reply":["Certainly.","好的。"],"match":["water","just water thanks"]}
      ],
      "variant":{"stage":["Child","儿童座位"],"branch":1,"pins":[72,44,42,54],"ask":["Do you need a high chair?","需要儿童餐椅吗？"],"word":"high chair","meaning":"儿童餐椅","phrase":"a booster","note":"加高坐垫。","ipa":["ˈhaɪ tʃer","ˈhaɪ tʃeə"],
      "choices":[
        {"line":["Yes, please.","需要。"],"reply":["I'll get one.","我去拿。"],"match":["yes","yes please"]},
        {"line":["A booster would work.","加高坐垫就行。"],"reply":["We have those.","我们有。"],"match":["booster","work","a booster would work"]},
        {"line":["A regular chair is fine.","普通椅子就好。"],"reply":["No problem.","没问题。"],"match":["regular","chair","fine","a regular chair is fine"]}
      ]}},
    {"stage":["Cart","点心推车"],"pins":[9,1,2,7],"ask":["Would you like anything from the cart? We have shrimp dumplings.","要来点推车上的点心吗？有虾饺。"],"word":"dumplings","meaning":"饺子","phrase":"a basket of","note":"按一笼来点。","ipa":["ˈdʌm.plɪŋz"],
      "choices":[
        {"line":["Two baskets of shrimp dumplings.","两笼虾饺。"],"reply":["Two baskets.","两笼。"],"match":["two","baskets","shrimp","dumplings","two baskets of shrimp dumplings"]},
        {"line":["What's in these?","这些里面是什么？"],"reply":["These are our house dumplings.","这是我们的招牌点心。"],"match":["what's in these"]},
        {"line":["We'll take the buns.","来笼包子。"],"reply":["Steamed buns coming up.","蒸包子马上来。"],"match":["we'll","take","buns","we'll take the buns"]}
      ]},
    {"stage":["Sharing","合菜"],"pins":[41,23,24,25],"ask":["A dish to share?","要来道一起吃的菜吗？"],"word":"share","meaning":"分享","phrase":"for the table","note":"表示点给全桌分享，例如 Roast duck for the table, please。","ipa":["ʃer","ʃeə"],
      "choices":[
        {"line":["Roast duck for the table.","来份烤鸭一起吃。"],"reply":["I'll have it sliced.","我让厨房切好。"],"match":["roast","duck","table","roast duck for the table"]},
        {"line":["Steamed fish, please.","清蒸鱼。"],"reply":["One steamed fish.","一条清蒸鱼。"],"match":["steamed","fish","steamed fish please"]},
        {"line":["Just some greens.","来点青菜就好。"],"reply":["We have bok choy.","有小白菜。"],"match":["greens","just some greens"]}
      ],
      "variant":{"stage":["Filling","馅料"],"branch":1,"pins":[11,20,29,10],"ask":["This filling has pork and shrimp. Would you like some?","馅里有猪肉和虾，要吗？"],"word":"filling","meaning":"馅料","phrase":"leave out","note":"制作时不放。","ipa":["ˈfɪl.ɪŋ"],
      "choices":[
        {"line":["One basket, please.","来一笼。"],"reply":["One basket it is.","好的，一笼。"],"match":["one","basket","one basket please"]},
        {"line":["Anything without pork?","有不含猪肉的吗？"],"reply":["I'll check with the kitchen.","我问问厨房。"],"match":["anything","without","pork","anything without pork"]},
        {"line":["We'll skip those.","这些就不要了。"],"reply":["No problem.","没问题。"],"match":["we'll","skip","we'll skip those"]}
      ]}},
    {"stage":["Sauce","蘸料"],"pins":[47,48,49,45],"ask":["Would you like some chili oil?","要点辣椒油吗？"],"word":"chili oil","meaning":"辣椒油","phrase":"on the side","note":"单独盛放。","ipa":["ˈtʃɪl.i ɔɪl"],
      "choices":[
        {"line":["On the side, please.","请另外装。"],"reply":["I'll bring a small dish.","我拿小碟来。"],"match":["side","on the side please"]},
        {"line":["Just soy sauce.","只要酱油。"],"reply":["Sure.","好的。"],"match":["soy","sauce","just soy sauce"]},
        {"line":["Could we get two dishes?","能给两个小碟吗？"],"reply":["Of course.","当然。"],"match":["two","dishes","could we get two dishes"]}
      ]},
    {"stage":["Dessert","甜点"],"pins":[6,57,50,59],"ask":["Any egg tarts to finish?","最后来点蛋挞吗？"],"word":"tarts","meaning":"挞类甜点","phrase":"to go","note":"打包带走。","ipa":["tɑːrts","tɑːts"],
      "choices":[
        {"line":["Four to go, please.","四个打包。"],"reply":["I'll box them up.","我给您装盒。"],"match":["four","four to go please"]},
        {"line":["Two for here.","两个堂食。"],"reply":["Enjoy!","请慢用！"],"match":["two","two for here"]},
        {"line":["Just the check.","结账就好。"],"reply":["I'll bring it over.","我去拿账单。"],"match":["check","just the check"]}
      ]}
  ]},
  {"id":"bistro","face":[464,84],"role":["Server","服务员"],"title":["Order a steak","选熟度、搭配配菜、分账"],"scale":20,
    "rounds":[
    {"stage":["Reservation","订位"],"pins":[46,44,45,66],"ask":["Do you have a reservation?","有订位吗？"],"word":"reservation","meaning":"预订","phrase":"under","note":"报预订人姓氏。","ipa":["ˌrez.ɚˈveɪ.ʃən","ˌrez.əˈveɪ.ʃən"],
      "choices":[
        {"line":["Yes, under Lin.","有，姓林。"],"reply":["Found it.","查到了。"],"match":["yes","under","lin","yes under lin"]},
        {"line":["No, table for two?","没有，有两人桌吗？"],"reply":["It's a short wait.","稍等一会儿。"],"match":["no","table","two","no table for two"]},
        {"line":["We're a little early.","我们来早了。"],"reply":["Your table's ready.","桌子已经准备好了。"],"match":["we're","little","early","we're a little early"]}
      ]},
    {"stage":["Water","选水"],"pins":[51,52,55,41],"ask":["Still or sparkling water?","普通水还是气泡水？"],"word":"sparkling","meaning":"含气的","phrase":"tap water","note":"自来水。","ipa":["ˈspɑːr.klɪŋ","ˈspɑː.klɪŋ"],
      "choices":[
        {"line":["Tap water is fine.","自来水就行。"],"reply":["Of course.","当然。"],"match":["tap","water","fine","tap water is fine"]},
        {"line":["Sparkling, please.","气泡水。"],"reply":["One bottle.","一瓶。"],"match":["sparkling","sparkling please"]},
        {"line":["Still, no ice.","普通水不要冰。"],"reply":["No ice.","不加冰。"],"match":["still","no","ice","still no ice"]}
      ],
      "variant":{"stage":["Wait","等位"],"branch":1,"pins":[80,44,46,66],"ask":["The wait is about twenty minutes. Is that okay?","大约等二十分钟，行吗？"],"word":"wait","meaning":"等待时间","phrase":"a table opened up","note":"表示刚空出一桌，临时有了空位。","ipa":["weɪt"],
      "choices":[
        {"line":["We can wait. Here’s our name.","我们可以等，麻烦登记一下。"],"reply":["Good news, a table just opened up.","正好有客人刚离开，可以入座了。"],"match":["wait","here's","our","name","we can wait here s our name"]},
        {"line":["Is the bar open?","吧台有位吗？"],"reply":["Two seats just opened up.","刚好空出两个座位。"],"match":["bar","open","is the bar open"]},
        {"line":["Could we sit outside?","能坐外面吗？"],"reply":["The patio's free.","露台有位。"],"match":["sit","outside","could we sit outside"]}
      ]}},
    {"stage":["Main","主菜"],"pins":[41,1,7,16],"ask":["What would you like for your main course?","主菜想吃什么？"],"word":"main course","meaning":"主菜","phrase":"go with","note":"选定某样。","ipa":["ˈmeɪn kɔːrs","ˈmeɪn kɔːs"],
      "choices":[
        {"line":["I'll go with the steak.","我要牛排。"],"reply":["Excellent.","好的。"],"match":["steak","i'll go with the steak"]},
        {"line":["The salmon, please.","三文鱼吧。"],"reply":["Grilled salmon.","烤三文鱼。"],"match":["salmon","the salmon please"]},
        {"line":["I'll have the pasta.","我要意面。"],"reply":["Very good.","好的。"],"match":["pasta","i'll have the pasta"]}
      ]},
    {"stage":["Sides","配菜"],"pins":[11,6,3,5],"ask":["How about a side dish?","要配菜吗？"],"word":"side","meaning":"配菜","phrase":"dressing on the side","note":"沙拉酱另放。","ipa":["saɪd"],
      "choices":[
        {"line":["Salad, dressing on the side.","沙拉，酱另放。"],"reply":["Of course.","可以。"],"match":["salad","dressing","side","salad dressing on the side"]},
        {"line":["Asparagus, please.","芦笋。"],"reply":["Grilled asparagus.","烤芦笋。"],"match":["asparagus","asparagus please"]},
        {"line":["No sides for me.","我不用配菜。"],"reply":["All right.","好的。"],"match":["no","sides","no sides for me"]}
      ],
      "variant":{"stage":["Steak","熟度"],"branch":0,"pins":[1,2,21,5],"ask":["How would you like your steak cooked?","牛排要几分熟？"],"word":"cooked","meaning":"烹制","phrase":"medium rare","note":"通常指三分熟。","ipa":["kʊkt"],
      "choices":[
        {"line":["Medium rare, please.","三分熟，谢谢。"],"reply":["Medium rare, got it.","三分熟，记下了。"],"match":["rare","medium rare please"]},
        {"line":["Medium, please.","五分熟。"],"reply":["Medium it is.","好的，五分熟。"],"match":["medium please"]},
        {"line":["Well done.","全熟。"],"reply":["Well done, got it.","全熟，记下了。"],"match":["well","done","well done"]}
      ]}},
    {"stage":["Check-in","用餐反馈"],"pins":[28,23,51,42],"ask":["How's everything tasting?","味道怎么样？"],"word":"everything","meaning":"所有菜品","phrase":"a bit","note":"委婉指出问题。","ipa":["ˈev.ri.θɪŋ"],
      "choices":[
        {"line":["It's delicious.","很好吃。"],"reply":["Glad to hear it.","那就好。"],"match":["delicious","it's delicious"]},
        {"line":["It's a bit cold.","有点凉。"],"reply":["I'll have it warmed up.","我请厨房加热。"],"match":["bit","cold","it's a bit cold"]},
        {"line":["Could I get more bread?","再来些面包好吗？"],"reply":["I'll refill the basket.","我给您添满。"],"match":["more","bread","could i get more bread"]}
      ]},
    {"stage":["Bill","分账"],"pins":[48,76,44,50],"ask":["Together or separate checks?","一起结还是分开？"],"word":"separate","meaning":"分开的","phrase":"separate checks","note":"各付各点的菜用 separate checks，均摊总额用 split it evenly。","ipa":["ˈsep.ər.ət"],
      "choices":[
        {"line":["One check, please.","一起付。"],"reply":["Here's the total.","这是总额。"],"match":["one","check","one check please"]},
        {"line":["Separate checks, please.","分开付。"],"reply":["I'll separate the orders.","我把菜品分开算。"],"match":["separate","checks","separate checks please"]},
        {"line":["Split it down the middle.","平分吧。"],"reply":["Half each.","一人一半。"],"match":["split","down","middle","split it down the middle"]}
      ]}
  ]},
  {"id":"fastfood","face":[288,148],"role":["Cashier","收银员"],"title":["Build a combo","定制套餐、改配料、核对取餐号"],"scale":20,
    "rounds":[
    {"stage":["Order","点主食"],"pins":[41,1,2,5],"ask":["What can I get you today?","今天想吃什么？"],"word":"today","meaning":"今天","phrase":"Can I get…","note":"点餐时很自然。","ipa":["təˈdeɪ"],
      "choices":[
        {"line":["A cheeseburger, please.","芝士汉堡。"],"reply":["One cheeseburger.","一个芝士汉堡。"],"match":["cheeseburger","a cheeseburger please"]},
        {"line":["Chicken sandwich, please.","鸡肉汉堡。"],"reply":["Good choice.","选得好。"],"match":["chicken","sandwich","chicken sandwich please"]},
        {"line":["Six nuggets.","六块鸡块。"],"reply":["Six pieces.","六块。"],"match":["six","nuggets","six nuggets"]}
      ]},
    {"stage":["Changes","改配料"],"pins":[9,10,13,7],"ask":["Any changes to your sandwich?","汉堡要改配料吗？"],"word":"changes","meaning":"改动","phrase":"hold the","note":"请别加。","ipa":["ˈtʃeɪn.dʒɪz"],
      "choices":[
        {"line":["Hold the onions.","不要洋葱。"],"reply":["No onions.","不加洋葱。"],"match":["hold","onions","hold the onions"]},
        {"line":["Extra pickles.","多放酸黄瓜。"],"reply":["Sure.","可以。"],"match":["extra","pickles","extra pickles"]},
        {"line":["As it comes.","按原样。"],"reply":["All right.","好的。"],"match":["comes","as it comes"]}
      ],
      "variant":{"stage":["Sauce","蘸酱"],"branch":2,"pins":[18,17,5],"ask":["Which sauce for the nuggets?","鸡块配什么酱？"],"word":"sauce","meaning":"酱汁","phrase":"on the side","note":"另放。","ipa":["sɔːs"],
      "choices":[
        {"line":["Barbecue sauce.","烧烤酱。"],"reply":["Here you go.","给您。"],"match":["barbecue","barbecue sauce"]},
        {"line":["Ranch, please.","牧场酱。"],"reply":["One ranch.","一份牧场酱。"],"match":["ranch","ranch please"]},
        {"line":["No sauce.","不用酱。"],"reply":["Got it.","明白。"],"match":["no","no sauce"]}
      ]}},
    {"stage":["Combo","套餐"],"pins":[3,21,41],"ask":["Make that a combo?","要升级成套餐吗？"],"word":"combo","meaning":"套餐","phrase":"make it a combo","note":"表示升级成套餐，单点也可说 à la carte。","ipa":["ˈkɑːm.boʊ","ˈkɒm.bəʊ"],
      "choices":[
        {"line":["Yes, with fries.","要，配薯条。"],"reply":["Regular fries.","普通薯条。"],"match":["yes","fries","yes with fries"]},
        {"line":["Can I swap in onion rings?","能换洋葱圈吗？"],"reply":["That's a dollar extra.","加一美元。"],"match":["swap","onion","rings","can i swap in onion rings"]},
        {"line":["No, just the main item.","不用了，只要单品。"],"reply":["No combo.","不要套餐。"],"match":["no","main","item","no just the main item"]}
      ]},
    {"stage":["Drink","饮料"],"pins":[21,22,30,28],"ask":["What drink would you like?","要什么饮料？"],"word":"drink","meaning":"饮料","phrase":"light ice","note":"少冰。","ipa":["drɪŋk"],
      "choices":[
        {"line":["Cola, light ice.","可乐少冰。"],"reply":["Got it.","好的。"],"match":["cola","light","ice","cola light ice"]},
        {"line":["Unsweetened tea.","无糖茶。"],"reply":["One iced tea.","一杯冰茶。"],"match":["unsweetened","tea","unsweetened tea"]},
        {"line":["Lemonade, please.","柠檬水。"],"reply":["Coming up.","马上来。"],"match":["lemonade","lemonade please"]}
      ],
      "variant":{"stage":["Extras","额外需要"],"branch":2,"pins":[19,64,36],"ask":["Any extras?","还需要什么？"],"word":"extras","meaning":"额外的东西","phrase":"a couple of","note":"口语里指两个或几个。","ipa":["ˈek.strəz"],
      "choices":[
        {"line":["A couple of ketchup packets.","几包番茄酱。"],"reply":["Sure.","好的。"],"match":["couple","ketchup","packets","a couple of ketchup packets"]},
        {"line":["Extra napkins.","多给点纸巾。"],"reply":["Here you are.","给您。"],"match":["extra","napkins","extra napkins"]},
        {"line":["That's it.","就这些。"],"reply":["All set.","好嘞。"],"match":["that's it"]}
      ]}},
    {"stage":["Pickup","用餐方式"],"pins":[54,20,61],"ask":["For here or to go?","堂食还是带走？"],"word":"to go","meaning":"带走","phrase":"for here","note":"堂食。","ipa":["tə ˈɡoʊ","tə ˈɡəʊ"],
      "choices":[
        {"line":["For here.","堂食。"],"reply":["Here's a tray.","给您托盘。"],"match":["for here"]},
        {"line":["To go, please.","带走。"],"reply":["I'll bag it.","我给您装袋。"],"match":["to go please"]},
        {"line":["Two bags, please.","请分两袋。"],"reply":["No problem.","没问题。"],"match":["two","bags","two bags please"]}
      ]},
    {"stage":["Number","取餐"],"pins":[79,56,43],"ask":["Your number is 42. Anything else?","您的取餐号是42，还有问题吗？"],"word":"number","meaning":"号码","phrase":"call out","note":"大声叫号。","ipa":["ˈnʌm.bɚ","ˈnʌm.bə"],
      "choices":[
        {"line":["Where do I pick it up?","在哪取餐？"],"reply":["By that sign.","牌子那儿。"],"match":["where","pick","up","where do i pick it up"]},
        {"line":["Will you call it out?","会叫号吗？"],"reply":["Yes, listen for 42.","对，听42号。"],"match":["will","call","out","will you call it out"]},
        {"line":["Can I get my receipt?","能给我小票吗？"],"reply":["Right here.","在这儿。"],"match":["receipt","can i get my receipt"]}
      ]}
  ]},
  {"id":"pizza","face":[660,133],"role":["Pizza clerk","披萨店员"],"title":["Customize a pizza","选饼底、双拼、安排取送"],"scale":20,
    "rounds":[
    {"stage":["Order","选规格"],"pins":[1,2,3],"ask":["By the slice or a whole pie?","按片还是整张？"],"word":"slice","meaning":"一片","phrase":"pie","note":"在披萨店可指整张披萨。","ipa":["slaɪs"],
      "choices":[
        {"line":["A large pie.","大号整张。"],"reply":["One large.","一张大的。"],"match":["large","pie","a large pie"]},
        {"line":["A medium.","中号。"],"reply":["Medium it is.","中号。"],"match":["medium","a medium"]},
        {"line":["Two slices.","两片。"],"reply":["Two slices, sure.","好，两片。"],"match":["two","slices","two slices"]}
      ]},
    {"stage":["Crust","饼底"],"pins":[4,15,41],"ask":["What kind of crust?","要什么饼底？"],"word":"crust","meaning":"饼底","phrase":"thin crust","note":"薄底。","ipa":["krʌst"],
      "choices":[
        {"line":["Thin and crispy.","薄脆的。"],"reply":["Thin crust.","薄底。"],"match":["thin","crispy","thin and crispy"]},
        {"line":["Regular, please.","普通的。"],"reply":["Regular.","普通底。"],"match":["regular","regular please"]},
        {"line":["Extra thick.","厚一点。"],"reply":["Thick crust.","厚底。"],"match":["extra","thick","extra thick"]}
      ],
      "variant":{"stage":["Slice","选口味"],"branch":2,"pins":[3,1,2],"ask":["Which slices do you want?","想吃哪两片？"],"word":"slices","meaning":"几片","phrase":"one of each","note":"每种一份。","ipa":["ˈslaɪ.sɪz"],
      "choices":[
        {"line":["Two slices of pepperoni.","两片辣香肠披萨。"],"reply":["Two pepperoni.","两片辣香肠。"],"match":["two","slices","two slices of pepperoni"]},
        {"line":["One pepperoni and one cheese.","一片辣香肠一片奶酪。"],"reply":["One of each.","各一片。"],"match":["one","one pepperoni and one cheese"]},
        {"line":["Just cheese on both.","两片都要奶酪味。"],"reply":["Two cheese slices.","两片奶酪。"],"match":["both","just cheese on both"]}
      ]}},
    {"stage":["Toppings","加料"],"pins":[5,26,25,21],"ask":["Any extra toppings?","还要加配料吗？"],"word":"toppings","meaning":"配料","phrase":"half and half","note":"两边各一种。","ipa":["ˈtɑː.pɪŋz","ˈtɒp.ɪŋz"],
      "choices":[
        {"line":["Mushrooms all over.","全铺蘑菇。"],"reply":["Sure.","好的。"],"match":["mushrooms","over","mushrooms all over"]},
        {"line":["Can we do half and half?","可以两边各一种吗？"],"reply":["We can do that.","可以双拼。"],"match":["half","can we do half and half"]},
        {"line":["No extras.","不用加。"],"reply":["Got it.","好。"],"match":["no","extras","no extras"]}
      ]},
    {"stage":["Cheese","奶酪"],"pins":[18,20,9],"ask":["How much cheese?","奶酪放多少？"],"word":"cheese","meaning":"奶酪","phrase":"go easy on","note":"少放点。","ipa":["tʃiːz"],
      "choices":[
        {"line":["Extra cheese.","多加点。"],"reply":["Extra it is.","多加。"],"match":["extra","extra cheese"]},
        {"line":["Go easy on the cheese.","少放点。"],"reply":["Light cheese.","少放。"],"match":["easy","go easy on the cheese"]},
        {"line":["Regular is fine.","正常就好。"],"reply":["Okay.","行。"],"match":["regular","fine","regular is fine"]}
      ],
      "variant":{"stage":["Split","双拼"],"branch":1,"pins":[21,26,22,25],"ask":["How should we split the toppings?","两边各放什么？"],"word":"split","meaning":"分开","phrase":"on one half","note":"放在一半上。","ipa":["splɪt"],
      "choices":[
        {"line":["Half pepperoni, half mushroom.","一半辣香肠一半蘑菇。"],"reply":["Great combo.","搭配不错。"],"match":["pepperoni","mushroom","half pepperoni half mushroom"]},
        {"line":["Peppers and olives, one on each half.","甜椒和橄榄各半。"],"reply":["I'll keep them separate.","我会分开。"],"match":["peppers","olives","each","peppers and olives one on each half"]},
        {"line":["Mushrooms on one half only.","只给一半加蘑菇。"],"reply":["Just one half.","只加半边。"],"match":["mushrooms","only","mushrooms on one half only"]}
      ]}},
    {"stage":["Timing","取送"],"pins":[62,71,64],"ask":["Pickup or delivery?","自取还是外送？"],"word":"delivery","meaning":"外送","phrase":"pick it up","note":"自己来拿。","ipa":["dɪˈlɪv.ɚ.i","dɪˈlɪv.ər.i"],
      "choices":[
        {"line":["I'll pick it up.","自取。"],"reply":["Ready in twenty minutes.","二十分钟后好。"],"match":["pick","up","i'll pick it up"]},
        {"line":["Delivery, please.","请外送。"],"reply":["We'll need your address.","需要您的地址。"],"match":["delivery","delivery please"]},
        {"line":["We're eating here.","我们在这儿吃。"],"reply":["Grab a table.","请找桌坐。"],"match":["we're","eating","we're eating here"]}
      ]},
    {"stage":["Finish","核对"],"pins":[12,10,66,62],"ask":["Anything else for the order?","还加点什么吗？"],"word":"order","meaning":"订单","phrase":"throw in","note":"顺便加上。","ipa":["ˈɔːr.dɚ","ˈɔː.də"],
      "choices":[
        {"line":["Garlic knots, please.","蒜香面包结。"],"reply":["I'll add those.","我加上。"],"match":["garlic","knots","garlic knots please"]},
        {"line":["Could you throw in chili flakes?","能顺便给点辣椒碎吗？"],"reply":["Of course.","当然。"],"match":["throw","chili","flakes","could you throw in chili flakes"]},
        {"line":["That's everything.","就这些。"],"reply":["Thanks for ordering!","谢谢惠顾！"],"match":["everything","that's everything"]}
      ]}
  ]},
  {"id":"bakery","face":[612,87],"role":["Bakery clerk","面包店员"],"title":["Buy bread and pastries","挑选面包、切片、分袋"],"scale":20,
    "rounds":[
    {"stage":["Bread","选面包"],"pins":[2,1,4,5],"ask":["What kind of bread are you after?","想找哪种面包？"],"word":"bread","meaning":"面包","phrase":"be after","note":"口语里指想要。","ipa":["bred"],
      "choices":[
        {"line":["Sourdough, please.","酸种面包。"],"reply":["Great choice.","选得好。"],"match":["sourdough","sourdough please"]},
        {"line":["A rye loaf.","一条黑麦面包。"],"reply":["Right here.","在这儿。"],"match":["rye","loaf","a rye loaf"]},
        {"line":["A baguette.","一条法棍。"],"reply":["Fresh out of the oven.","刚出炉。"],"match":["baguette","a baguette"]}
      ]},
    {"stage":["Slicing","切片"],"pins":[15,55,20],"ask":["Would you like it sliced?","需要切片吗？"],"word":"sliced","meaning":"切成片的","phrase":"leave it whole","note":"保留整条。","ipa":["slaɪst"],
      "choices":[
        {"line":["Thin slices, please.","切薄片。"],"reply":["For sandwiches, great.","做三明治正合适。"],"match":["thin","thin slices please"]},
        {"line":["Thick slices.","厚片。"],"reply":["Good for toast.","烤着吃不错。"],"match":["thick","thick slices"]},
        {"line":["Leave it whole.","整条就好。"],"reply":["Sure.","好的。"],"match":["leave","whole","leave it whole"]}
      ],
      "variant":{"stage":["Baguette","法棍"],"branch":2,"pins":[1,13,79],"ask":["Should I cut it in half?","要切成两半吗？"],"word":"half","meaning":"一半","phrase":"in half","note":"对半分。","ipa":["hæf","hɑːf"],
      "choices":[
        {"line":["Yes, so it fits my bag.","要，方便装包。"],"reply":["I'll cut it now.","我这就切。"],"match":["yes","fits","bag","yes so it fits my bag"]},
        {"line":["No, thanks.","不用了。"],"reply":["One long bag, then.","那用长袋。"],"match":["no","no thanks"]},
        {"line":["Could you cut it in thirds?","能分三段吗？"],"reply":["Three pieces, sure.","三段，没问题。"],"match":["cut","thirds","could you cut it in thirds"]}
      ]}},
    {"stage":["Pastry","加购"],"pins":[21,24,26],"ask":["Any pastries today?","要些酥点吗？"],"word":"pastries","meaning":"酥点","phrase":"a couple of","note":"来两个。","ipa":["ˈpeɪ.striːz"],
      "choices":[
        {"line":["Two croissants.","两个可颂。"],"reply":["Two croissants.","两个可颂。"],"match":["two","croissants","two croissants"]},
        {"line":["A cinnamon roll.","一个肉桂卷。"],"reply":["One roll.","一个。"],"match":["cinnamon","roll","a cinnamon roll"]},
        {"line":["Half a dozen muffins.","半打麦芬。"],"reply":["Six muffins.","六个麦芬。"],"match":["half","dozen","muffins","half a dozen muffins"]}
      ]},
    {"stage":["Freshness","新鲜度"],"pins":[64,65,68],"ask":["Any questions about this batch?","想了解一下这批吗？"],"word":"batch","meaning":"一批","phrase":"just came out","note":"刚出炉。","ipa":["bætʃ"],
      "choices":[
        {"line":["When was it baked?","什么时候烤的？"],"reply":["This morning.","今天早上。"],"match":["when","was","baked","when was it baked"]},
        {"line":["Is it still warm?","还热吗？"],"reply":["A little.","还有点。"],"match":["still","warm","is it still warm"]},
        {"line":["When's the next batch?","下一批几点？"],"reply":["Around noon.","中午左右。"],"match":["when's","next","batch","when's the next batch"]}
      ],
      "variant":{"stage":["Flavors","麦芬口味"],"branch":2,"pins":[27,28,26],"ask":["Which flavors of muffins would you like? We have chocolate and blueberry.","有巧克力和蓝莓，想要哪种麦芬？"],"word":"flavors","meaning":"口味","phrase":"assorted","note":"混合口味。","ipa":["ˈfleɪ.vɚz","ˈfleɪ.vəz"],
      "choices":[
        {"line":["All blueberry.","全要蓝莓。"],"reply":["Six blueberry.","六个蓝莓。"],"match":["blueberry","all blueberry"]},
        {"line":["Three of each.","两种各三个。"],"reply":["Three chocolate and three blueberry.","巧克力和蓝莓各三个。"],"match":["three","each","three of each"]},
        {"line":["An assortment, please.","混装吧。"],"reply":["I'll mix them up.","我给您搭配。"],"match":["assortment","an assortment please"]}
      ]}},
    {"stage":["Packing","分装"],"pins":[79,72,73],"ask":["One bag or separate bags?","装一袋还是分开？"],"word":"bag","meaning":"袋子","phrase":"separately","note":"分开装。","ipa":["bæɡ"],
      "choices":[
        {"line":["Separate bags.","分开。"],"reply":["I'll split them up.","我分开装。"],"match":["separate","bags","separate bags"]},
        {"line":["One bag's fine.","一袋就好。"],"reply":["Here it is.","给您。"],"match":["one","bag's","fine","one bag's fine"]},
        {"line":["Can you box the pastries?","酥点能装盒吗？"],"reply":["Of course.","当然。"],"match":["box","pastries","can you box the pastries"]}
      ]},
    {"stage":["Counter","结账"],"pins":[75,76,77],"ask":["How would you like to pay?","怎么付款？"],"word":"pay","meaning":"付款","phrase":"tap","note":"感应支付。","ipa":["peɪ"],
      "choices":[
        {"line":["Can I tap?","能感应支付吗？"],"reply":["Right here.","这边刷。"],"match":["tap","can i tap"]},
        {"line":["Cash, please.","现金。"],"reply":["Here's your change.","找您的钱。"],"match":["cash","cash please"]},
        {"line":["Do you take cards?","收银行卡吗？"],"reply":["Yes, we do.","收的。"],"match":["take","cards","do you take cards"]}
      ]}
  ]},
  {"id":"dessert","face":[166,97],"role":["Server","店员"],"title":["Order ice cream","试吃、选球数、加配料"],"scale":20,
    "rounds":[
    {"stage":["Taste","试吃"],"pins":[19,10,11,12],"ask":["Want a sample?","想试吃吗？"],"word":"sample","meaning":"试吃份","phrase":"try a little","note":"尝一点。","ipa":["ˈsæm.pəl","ˈsɑːm.pəl"],
      "choices":[
        {"line":["Could I try mango?","能尝芒果吗？"],"reply":["Here you go.","给您。"],"match":["try","mango","could i try mango"]},
        {"line":["Pistachio, please.","开心果味。"],"reply":["Try this.","尝尝看。"],"match":["pistachio","pistachio please"]},
        {"line":["I'm ready to order.","我想直接点。"],"reply":["Great.","好。"],"match":["i'm","ready","order","i'm ready to order"]}
      ]},
    {"stage":["Scoops","球数"],"pins":[9,1,8],"ask":["How many scoops and what flavor?","几球什么口味？"],"word":"scoops","meaning":"球","phrase":"a single","note":"单球。","ipa":["skuːps"],
      "choices":[
        {"line":["One vanilla.","一球香草。"],"reply":["One it is.","一球。"],"match":["one","vanilla","one vanilla"]},
        {"line":["Two scoops of chocolate.","两球巧克力。"],"reply":["Two scoops.","两球。"],"match":["two","scoops","chocolate","two scoops of chocolate"]},
        {"line":["Three small ones, assorted.","三个小球混装。"],"reply":["Three minis.","三个迷你球。"],"match":["three","small","ones","assorted","three small ones assorted"]}
      ],
      "variant":{"stage":["Mango","芒果"],"branch":0,"pins":[14,9,20],"ask":["How was the mango?","芒果味怎么样？"],"word":"mango","meaning":"芒果","phrase":"a bit sweet","note":"有点甜。","ipa":["ˈmæŋ.ɡoʊ","ˈmæŋ.ɡəʊ"],
      "choices":[
        {"line":["Perfect. One scoop.","正好，来一球。"],"reply":["One scoop.","一球。"],"match":["perfect","one","scoop","perfect one scoop"]},
        {"line":["A bit sweet. I'll take vanilla.","有点甜，换香草。"],"reply":["One vanilla.","一球香草。"],"match":["bit","sweet","take","vanilla","a bit sweet i'll take vanilla"]},
        {"line":["Two scoops of mango.","两球芒果。"],"reply":["Two scoops of mango.","两球芒果。"],"match":["two","scoops","mango","two scoops of mango"]}
      ]}},
    {"stage":["Cup","容器"],"pins":[2,8,72],"ask":["Cup or cone?","杯装还是甜筒？"],"word":"cone","meaning":"甜筒","phrase":"in a cup","note":"用杯装。","ipa":["koʊn","kəʊn"],
      "choices":[
        {"line":["A cup, please.","杯装。"],"reply":["Sure.","好的。"],"match":["a cup please"]},
        {"line":["A waffle cone.","华夫脆筒。"],"reply":["Good choice.","选得好。"],"match":["waffle","a waffle cone"]},
        {"line":["A cone in a cup.","甜筒放杯里。"],"reply":["I can do that.","可以。"],"match":["a cone in a cup"]}
      ]},
    {"stage":["Toppings","配料"],"pins":[41,43,56,58],"ask":["Any toppings?","想加配料吗？"],"word":"toppings","meaning":"配料","phrase":"just a few","note":"少量就好。","ipa":["ˈtɑː.pɪŋz","ˈtɒp.ɪŋz"],
      "choices":[
        {"line":["Just a few sprinkles.","少量彩糖。"],"reply":["A few sprinkles.","少量彩糖。"],"match":["few","sprinkles","just a few sprinkles"]},
        {"line":["Chocolate chips.","巧克力豆。"],"reply":["Sure.","好。"],"match":["chocolate","chips","chocolate chips"]},
        {"line":["None, thanks.","不加。"],"reply":["Plain it is.","原味。"],"match":["none","none thanks"]}
      ],
      "variant":{"stage":["Size","杯型"],"branch":0,"pins":[3,50,44],"ask":["Would you like a larger cup for toppings?","要大杯装配料吗？"],"word":"cup","meaning":"杯子","phrase":"room for","note":"留地方给。","ipa":["kʌp"],
      "choices":[
        {"line":["Yes, with sprinkles.","好，加彩糖。"],"reply":["Plenty of room.","空间够了。"],"match":["sprinkles","yes with sprinkles"]},
        {"line":["Same cup, no toppings.","原杯，不加。"],"reply":["No problem.","没问题。"],"match":["same","cup","no","toppings","same cup no toppings"]},
        {"line":["Yes, sauce on the side.","好，酱另装。"],"reply":["Sure.","行。"],"match":["sauce","side","yes sauce on the side"]}
      ]}},
    {"stage":["Extra","甜点"],"pins":[25,28,30],"ask":["Anything from the dessert case?","展示柜里的甜点要吗？"],"word":"dessert","meaning":"甜点","phrase":"to share","note":"一起分着吃。","ipa":["dɪˈzɝːt","dɪˈzɜːt"],
      "choices":[
        {"line":["A brownie to share.","来块布朗尼一起吃。"],"reply":["I'll cut it in two.","我切两半。"],"match":["brownie","share","a brownie to share"]},
        {"line":["Two macarons.","两个马卡龙。"],"reply":["I'll box them.","我装盒。"],"match":["two","macarons","two macarons"]},
        {"line":["No, that's it.","不用了。"],"reply":["All right.","好。"],"match":["no","no that's it"]}
      ]},
    {"stage":["Utensils","餐具"],"pins":[72,71,73],"ask":["Need a spoon?","需要勺子吗？"],"word":"spoon","meaning":"勺子","phrase":"spare","note":"备用的。","ipa":["spuːn"],
      "choices":[
        {"line":["Two, please.","两把。"],"reply":["Here you go.","给您。"],"match":["two","two please"]},
        {"line":["Just napkins.","餐巾纸就好。"],"reply":["Here are some.","给您几张。"],"match":["napkins","just napkins"]},
        {"line":["I'm all set.","够了，谢谢。"],"reply":["Enjoy!","慢用！"],"match":["i'm","set","i'm all set"]}
      ]}
  ]},
  {"id":"cafe","face":[155,143],"role":["Barista","咖啡师"],"title":["Customize a coffee","选冷热、换奶、调整甜度"],"scale":20,
    "rounds":[
    {"stage":["Coffee","点咖啡"],"pins":[1,2,3,45],"ask":["What can I get started for you?","想来点什么？"],"word":"started","meaning":"开始准备","phrase":"get started for you","note":"咖啡师常用的开场白。","ipa":["ˈstɑːr.tɪd","ˈstɑː.tɪd"],
      "choices":[
        {"line":["A latte, please.","拿铁。"],"reply":["One latte.","一杯拿铁。"],"match":["latte","a latte please"]},
        {"line":["An Americano.","美式。"],"reply":["You got it.","好的。"],"match":["americano","an americano"]},
        {"line":["A cappuccino.","卡布奇诺。"],"reply":["Sure.","好。"],"match":["cappuccino","a cappuccino"]}
      ]},
    {"stage":["Temperature","冷热"],"pins":[2,1,16,41],"ask":["Hot or iced?","热的还是冰的？"],"word":"iced","meaning":"加冰的","phrase":"extra hot","note":"特别热。","ipa":["aɪst"],
      "choices":[
        {"line":["Hot, please.","热的。"],"reply":["Hot it is.","热的。"],"match":["hot please"]},
        {"line":["Iced, light ice.","冰的少冰。"],"reply":["Light ice.","少冰。"],"match":["iced","light","ice","iced light ice"]},
        {"line":["Extra hot.","要烫一点。"],"reply":["All right.","好的。"],"match":["extra","extra hot"]}
      ],
      "variant":{"stage":["Milk","奶类"],"branch":0,"pins":[40,42,1],"ask":["What kind of milk?","要哪种奶？"],"word":"milk","meaning":"牛奶","phrase":"oat milk","note":"燕麦奶。豆奶是 soy milk，全脂奶是 whole milk。","ipa":["mɪlk"],
      "choices":[
        {"line":["Oat milk, please.","燕麦奶。"],"reply":["One oat latte.","燕麦拿铁。"],"match":["oat","oat milk please"]},
        {"line":["Whole milk.","全脂奶。"],"reply":["Sure.","好的。"],"match":["whole","whole milk"]},
        {"line":["An iced latte with soy milk, light ice.","豆奶冰拿铁，少冰。"],"reply":["Iced soy latte, light ice.","豆奶冰拿铁，少冰。"],"match":["iced","latte","soy","light","ice"]}
      ]}},
    {"stage":["Size","杯型"],"pins":[14,12,79],"ask":["What size would you like?","要多大杯？"],"word":"size","meaning":"尺寸","phrase":"regular","note":"常规杯型。","ipa":["saɪz"],
      "choices":[
        {"line":["Small, please.","小杯。"],"reply":["Small.","小杯。"],"match":["small","small please"]},
        {"line":["A medium.","中杯。"],"reply":["Medium.","中杯。"],"match":["medium","a medium"]},
        {"line":["Your largest size.","最大杯。"],"reply":["Large, got it.","大杯，好的。"],"match":["largest","size","your largest size"]}
      ]},
    {"stage":["Flavor","甜度"],"pins":[49,10,11],"ask":["Any syrup?","要加糖浆吗？"],"word":"syrup","meaning":"糖浆","phrase":"a pump","note":"按压式糖浆的一泵。","ipa":["ˈsɪr.əp"],
      "choices":[
        {"line":["One pump of vanilla.","一泵香草糖浆。"],"reply":["Just one.","一泵。"],"match":["one","pump","vanilla","one pump of vanilla"]},
        {"line":["Half the usual amount.","平常的一半。"],"reply":["Half sweet.","半糖。"],"match":["half","usual","amount","half the usual amount"]},
        {"line":["No sweetener.","不加甜味剂。"],"reply":["Unsweetened.","无糖。"],"match":["no","sweetener","no sweetener"]}
      ],
      "variant":{"stage":["Shots","加浓"],"branch":2,"pins":[3,41,43],"ask":["Want an extra shot in that large?","大杯要加一份浓缩吗？"],"word":"shot","meaning":"一份浓缩","phrase":"an extra shot","note":"多加一份浓缩。","ipa":["ʃɑːt","ʃɒt"],
      "choices":[
        {"line":["Yes, please.","好的。"],"reply":["One extra.","加一份。"],"match":["yes","yes please"]},
        {"line":["No, regular strength.","不用，正常浓度。"],"reply":["No extra shot.","不加。"],"match":["no","regular","strength","no regular strength"]},
        {"line":["Can you make it decaf?","能换低因吗？"],"reply":["Decaf it is.","那就做成低因的。"],"match":["make","decaf","can you make it decaf"]}
      ]}},
    {"stage":["Food","配点心"],"pins":[21,22,24],"ask":["Anything to eat?","需要吃的吗？"],"word":"eat","meaning":"吃","phrase":"warmed up","note":"稍微加热。","ipa":["iːt"],
      "choices":[
        {"line":["A croissant, warmed up.","可颂加热。"],"reply":["I'll warm it up.","我加热一下。"],"match":["croissant","warmed","up","a croissant warmed up"]},
        {"line":["A toasted bagel.","烤贝果。"],"reply":["One bagel.","一个贝果。"],"match":["toasted","bagel","a toasted bagel"]},
        {"line":["Just the coffee.","只要咖啡。"],"reply":["Okay.","好。"],"match":["coffee","just the coffee"]}
      ]},
    {"stage":["Name","取餐"],"pins":[50,54,57],"ask":["Can I get a name for the order?","用什么名字叫号？"],"word":"name","meaning":"姓名","phrase":"for Alex","note":"取餐时表示是给谁的。","ipa":["neɪm"],
      "choices":[
        {"line":["Alex, please.","亚历克斯。"],"reply":["Listen for Alex.","请留意叫名。"],"match":["alex","alex please"]},
        {"line":["It's Lee, L-E-E.","姓李，拼作 L-E-E。"],"reply":["Thanks, Lee.","谢谢，李。"],"match":["lee","it's lee l e e"]},
        {"line":["Could I get an order number instead?","可以改用取餐号吗？"],"reply":["You're number ten.","您是十号。"],"match":["order","number","instead","could i get an order number instead"]}
      ]}
  ]},
  {"id":"pub","face":[428,92],"role":["Bartender","调酒师"],"title":["Order at the bar","选饮品、开账、结清"],"scale":20,
    "rounds":[
    {"stage":["Seat","找座"],"pins":[65,64,66],"ask":["Sitting at the bar?","坐吧台吗？"],"word":"bar","meaning":"吧台","phrase":"take a seat","note":"找个位置坐下。","ipa":["bɑːr","bɑː"],
      "choices":[
        {"line":["Yes, right here.","对，就这儿。"],"reply":["Welcome.","欢迎。"],"match":["yes","yes right here"]},
        {"line":["Is that booth free?","那卡座空着吗？"],"reply":["It's yours.","您坐吧。"],"match":["booth","free","is that booth free"]},
        {"line":["I'm meeting friends.","我来找朋友。"],"reply":["Make yourself at home.","随意坐。"],"match":["i'm","meeting","friends","i'm meeting friends"]}
      ]},
    {"stage":["Drinks","饮品"],"pins":[5,7,9,11],"ask":["What would you like to drink?","喝点什么？"],"word":"drink","meaning":"喝","phrase":"on tap","note":"指从龙头打出的饮料。","ipa":["drɪŋk"],
      "choices":[
        {"line":["What's on tap?","有什么生啤？"],"reply":["We have a local lager.","有本地拉格。"],"match":["tap","what's on tap"]},
        {"line":["A mocktail, please.","无酒精鸡尾酒。"],"reply":["Of course.","好。"],"match":["mocktail","a mocktail please"]},
        {"line":["Sparkling water.","气泡水。"],"reply":["Coming up.","马上来。"],"match":["sparkling","water","sparkling water"]}
      ]},
    {"stage":["Details","细节"],"pins":[20,19,37],"ask":["Any lime with that?","要青柠吗？"],"word":"lime","meaning":"青柠","phrase":"a wedge","note":"一小角。","ipa":["laɪm"],
      "choices":[
        {"line":["A wedge, please.","来一角。"],"reply":["Here you go.","给您。"],"match":["wedge","a wedge please"]},
        {"line":["No lime.","不要青柠。"],"reply":["No lime.","好的。"],"match":["no","lime","no lime"]},
        {"line":["On the side.","单独放。"],"reply":["Sure.","行。"],"match":["side","on the side"]}
      ],
      "variant":{"stage":["Draft","生啤"],"branch":0,"pins":[1,9,11],"ask":["Would you like a pint?","来一品脱吗？"],"word":"pint","meaning":"品脱","phrase":"half a pint","note":"半品脱。","ipa":["paɪnt"],
      "choices":[
        {"line":["A pint of lager.","一品脱拉格。"],"reply":["One lager.","一杯拉格。"],"match":["lager","a pint of lager"]},
        {"line":["Just half a pint.","半品脱就好。"],"reply":["Half it is.","好，半品脱。"],"match":["half","just half a pint"]},
        {"line":["I'll stick with water.","还是水吧。"],"reply":["Water it is.","好的。"],"match":["stick","water","i'll stick with water"]}
      ]}},
    {"stage":["Tab","开账"],"pins":[38,39,67],"ask":["Want to start a tab?","先开个账吗？"],"word":"tab","meaning":"待结账单","phrase":"start a tab","note":"稍后合并付款。","ipa":["tæb"],
      "choices":[
        {"line":["Yes, leave it open.","好，先记账。"],"reply":["Tab's open.","开好了。"],"match":["yes","leave","open","yes leave it open"]},
        {"line":["I'll pay now.","现在付。"],"reply":["Sure.","好的。"],"match":["now","i'll pay now"]},
        {"line":["Can we pay separately?","可以各付各的吗？"],"reply":["Of course.","当然。"],"match":["separately","can we pay separately"]}
      ]},
    {"stage":["Snacks","小吃"],"pins":[45,41,54],"ask":["Any snacks?","要点小吃吗？"],"word":"snacks","meaning":"小吃","phrase":"for the table","note":"全桌分享。","ipa":["snæks"],
      "choices":[
        {"line":["Chips and salsa.","玉米片配辣酱。"],"reply":["Good pick.","不错。"],"match":["chips","salsa","chips and salsa"]},
        {"line":["A pretzel.","一个扭结面包。"],"reply":["Coming up.","马上来。"],"match":["pretzel","a pretzel"]},
        {"line":["Nothing else.","别的不用。"],"reply":["Okay.","好的。"],"match":["nothing","else","nothing else"]}
      ],
      "variant":{"stage":["Tab","账单"],"branch":0,"pins":[38,45,39],"ask":["Put any food on the same tab?","吃的也记同一账单吗？"],"word":"tab","meaning":"待结账单","phrase":"put it on my tab","note":"记在我的账上。","ipa":["tæb"],
      "choices":[
        {"line":["Yes, add fries.","对，加份薯条。"],"reply":["Fries on your tab.","已记账。"],"match":["yes","add","fries","yes add fries"]},
        {"line":["A burger, paid separately.","汉堡，另付。"],"reply":["I'll put the burger on a separate check.","汉堡单独结算。"],"match":["burger","paid","separately","a burger paid separately"]},
        {"line":["No food, thanks.","不用吃的。"],"reply":["Just drinks.","只算饮品。"],"match":["no","no food thanks"]}
      ]}},
    {"stage":["Finish","离开"],"pins":[39,67,38],"ask":["Before you go, need a receipt?","离开前要收据吗？"],"word":"receipt","meaning":"收据","phrase":"close out my tab","note":"请酒保把之前记的消费一起结清。","ipa":["rɪˈsiːt"],
      "choices":[
        {"line":["Yes, itemized, please.","要明细。"],"reply":["Here you are.","给您。"],"match":["yes","itemized","yes itemized please"]},
        {"line":["Can we make sure my tab is closed?","能确认一下账单结清了吗？"],"reply":["Everything's paid now.","已经结清了。"],"match":["make","sure","tab","closed","can we make sure my tab is closed"]},
        {"line":["No thanks.","不用了。"],"reply":["Have a good night!","晚安！"],"match":["no","no thanks"]}
      ]}
  ]},
  {"id":"buffet","face":[410,74],"role":["Host","餐厅接待"],"title":["Navigate a buffet","问价格、现切区、二次取餐"],"scale":20,
    "rounds":[
    {"stage":["Guests","人数"],"pins":[61,75,74],"ask":["How many for the buffet?","几位吃自助？"],"word":"buffet","meaning":"自助餐","phrase":"just me","note":"就我一个。","ipa":["bəˈfeɪ","ˈbʊf.eɪ"],
      "choices":[
        {"line":["Just me.","一位。"],"reply":["Right this way.","这边请。"],"match":["just me"]},
        {"line":["Two adults.","两位成人。"],"reply":["Two, got it.","两位。"],"match":["two","adults","two adults"]},
        {"line":["Three, including a child.","三位含一个孩子。"],"reply":["Welcome.","欢迎。"],"match":["three","including","child","three including a child"]}
      ]},
    {"stage":["Price","价格"],"pins":[61,66,70],"ask":["Questions about the price?","价格方面有疑问吗？"],"word":"price","meaning":"价格","phrase":"per person","note":"每位。","ipa":["praɪs"],
      "choices":[
        {"line":["How much per person?","每人多少钱？"],"reply":["Twenty dollars.","二十美元。"],"match":["much","per","person","how much per person"]},
        {"line":["Are drinks included?","包饮料吗？"],"reply":["Tea is included.","含茶。"],"match":["drinks","included","are drinks included"]},
        {"line":["When does lunch end?","午餐到几点？"],"reply":["At three.","三点。"],"match":["when","lunch","end","when does lunch end"]}
      ],
      "variant":{"stage":["Child","儿童餐"],"branch":2,"pins":[74,57,61],"ask":["How old is your child?","孩子几岁？"],"word":"old","meaning":"年岁的","phrase":"kids' rate","note":"儿童价。","ipa":["oʊld","əʊld"],
      "choices":[
        {"line":["She's six.","六岁。"],"reply":["She gets the kids' rate.","按儿童价。"],"match":["she's","six","she's six"]},
        {"line":["He's twelve.","十二岁。"],"reply":["Let me check the rate.","我查下价格。"],"match":["he's","twelve","he's twelve"]},
        {"line":["Do you have a kids' menu?","有儿童菜单吗？"],"reply":["Kids can use the buffet.","孩子可以吃自助。"],"match":["kids'","menu","do you have a kids' menu"]}
      ]}},
    {"stage":["Stations","找餐区"],"pins":[63,62,54],"ask":["Which station are you looking for?","您在找哪个取餐区？"],"word":"station","meaning":"取餐区","phrase":"carving station","note":"现切烤肉区。","ipa":["ˈsteɪ.ʃən"],
      "choices":[
        {"line":["The carving station.","现切区。"],"reply":["Straight ahead.","正前方。"],"match":["carving","station","the carving station"]},
        {"line":["Salad bar.","沙拉台。"],"reply":["To your left.","左手边。"],"match":["salad","bar","salad bar"]},
        {"line":["Where's the soup?","汤在哪儿？"],"reply":["Beside the bread.","面包旁。"],"match":["where's","soup","where's the soup"]}
      ]},
    {"stage":["Plate","餐具"],"pins":[56,57,44],"ask":["Need a fresh plate?","要个干净盘子吗？"],"word":"plate","meaning":"盘子","phrase":"go back for seconds","note":"再去盛一份。","ipa":["pleɪt"],
      "choices":[
        {"line":["Yes, for seconds.","要，再去拿点。"],"reply":["Here you go.","给您。"],"match":["yes","seconds","yes for seconds"]},
        {"line":["Just a bowl.","只要碗。"],"reply":["By the soup.","汤旁边。"],"match":["bowl","just a bowl"]},
        {"line":["Could you clear this one?","能收走这个吗？"],"reply":["Of course.","当然。"],"match":["clear","one","could you clear this one"]}
      ],
      "variant":{"stage":["Slice","切肉"],"branch":0,"pins":[16,17,47],"ask":["How thick a slice?","切多厚？"],"word":"slice","meaning":"一片","phrase":"paper-thin","note":"薄如纸。","ipa":["slaɪs"],
      "choices":[
        {"line":["Paper-thin, please.","尽量薄。"],"reply":["Here’s a nice thin slice.","给您切了薄薄一片。"],"match":["paper","paper thin please"]},
        {"line":["A thick slice.","厚切。"],"reply":["One thick slice.","一片厚的。"],"match":["thick","slice","a thick slice"]},
        {"line":["Two thin slices.","两片薄的。"],"reply":["Here you are.","给您。"],"match":["two","slices","two thin slices"]}
      ]}},
    {"stage":["Drinks","续饮"],"pins":[66,67,69],"ask":["More iced tea?","再来冰茶吗？"],"word":"iced tea","meaning":"冰茶","phrase":"unsweetened","note":"未加糖。","ipa":["ˌaɪst ˈtiː"],
      "choices":[
        {"line":["Unsweetened, please.","无糖的。"],"reply":["Of course.","当然。"],"match":["unsweetened","unsweetened please"]},
        {"line":["Water instead.","换水吧。"],"reply":["Still water.","普通水。"],"match":["water","instead","water instead"]},
        {"line":["No more, thanks.","不用了。"],"reply":["Okay.","好的。"],"match":["no","more","no more thanks"]}
      ]},
    {"stage":["Dessert","甜品"],"pins":[70,35,37],"ask":["Did you save room for dessert?","还有肚子吃甜点吗？"],"word":"dessert","meaning":"甜品","phrase":"save room","note":"留点肚子。","ipa":["dɪˈzɝːt","dɪˈzɜːt"],
      "choices":[
        {"line":["I saved room for cake.","我留了肚子吃蛋糕。"],"reply":["Try the cheesecake.","试试芝士蛋糕。"],"match":["saved","room","cake","i saved room for cake"]},
        {"line":["Just fruit.","吃点水果。"],"reply":["It's by the tarts.","在水果挞旁。"],"match":["fruit","just fruit"]},
        {"line":["I'm stuffed.","撑了。"],"reply":["Thanks for coming!","谢谢光临！"],"match":["i'm","stuffed","i'm stuffed"]}
      ]}
  ]},
  {"id":"kitchenpro","face":[721,102],"role":["Chef","主厨"],"title":["Work a dinner shift","读单、跟厨、交接菜品"],"scale":20,
    "rounds":[
    {"stage":["Shift","开工"],"pins":[54,21,61,69],"ask":["Which station are you on?","你负责哪个岗位？"],"word":"station","meaning":"工作岗位","phrase":"on prep","note":"负责备菜。","ipa":["ˈsteɪ.ʃən"],
      "choices":[
        {"line":["I'm on prep.","我备菜。"],"reply":["Start here.","从这里开始。"],"match":["prep","i'm on prep"]},
        {"line":["I'm running food.","我传菜。"],"reply":["Check the pass.","去出餐台。"],"match":["running","i'm running food"]},
        {"line":["I'm filling in.","我来替班。"],"reply":["Thanks for covering.","谢谢替班。"],"match":["filling","i'm filling in"]}
      ]},
    {"stage":["Tickets","看单"],"pins":[68,80,69],"ask":["Can you read the next ticket?","能念下一张单吗？"],"word":"ticket","meaning":"点菜单","phrase":"two orders","note":"两份。","ipa":["ˈtɪk.ɪt"],
      "choices":[
        {"line":["Two salads.","两份沙拉。"],"reply":["Heard. Two salads.","收到，两份沙拉。"],"match":["two","salads","two salads"]},
        {"line":["One soup, no onions.","一份汤不要洋葱。"],"reply":["Heard. No onions.","收到，不放洋葱。"],"match":["one","soup","no","onions","one soup no onions"]},
        {"line":["Which one's next?","下一张是哪张？"],"reply":["The one on the left.","左边那张。"],"match":["which","one's","next","which one's next"]}
      ],
      "variant":{"stage":["Prep","备菜"],"branch":0,"pins":[24,22,54],"ask":["How's the prep going?","备菜怎么样了？"],"word":"prep","meaning":"准备工作","phrase":"almost there","note":"快好了。","ipa":["prep"],
      "choices":[
        {"line":["Almost there.","快好了。"],"reply":["Great.","好。"],"match":["almost","almost there"]},
        {"line":["We need more carrots.","还缺胡萝卜。"],"reply":["Check the cooler.","看看冷藏柜。"],"match":["more","carrots","we need more carrots"]},
        {"line":["Could I get a hand?","能搭把手吗？"],"reply":["I'll help.","我来。"],"match":["hand","could i get a hand"]}
      ]}},
    {"stage":["Timing","报时"],"pins":[69,67,72],"ask":["How long on table six?","六号桌的菜还要多久？"],"word":"long","meaning":"多久","phrase":"two minutes out","note":"两分钟后能好。","ipa":["lɔːŋ","lɒŋ"],
      "choices":[
        {"line":["Two minutes out.","还要两分钟。"],"reply":["I'll let them know.","我告诉他们。"],"match":["two","minutes","out","two minutes out"]},
        {"line":["Ready now.","好了。"],"reply":["Bring it up.","端上来。"],"match":["ready","now","ready now"]},
        {"line":["Waiting on the soup.","还差汤。"],"reply":["I'll check on it.","我去看看。"],"match":["waiting","soup","waiting on the soup"]}
      ]},
    {"stage":["Pass","出餐"],"pins":[69,71,63],"ask":["Is that order complete?","这单齐了吗？"],"word":"order","meaning":"订单","phrase":"all here","note":"全部齐了。","ipa":["ˈɔːr.dɚ","ˈɔː.də"],
      "choices":[
        {"line":["It's all here.","齐了。"],"reply":["Thanks.","谢谢。"],"match":["it's all here"]},
        {"line":["One plate's missing.","少一盘。"],"reply":["I'll check.","我查一下。"],"match":["one","plate's","missing","one plate's missing"]},
        {"line":["Which table is this?","这是几号桌？"],"reply":["Table six.","六号。"],"match":["which","table","which table is this"]}
      ],
      "variant":{"stage":["Soup","汤品"],"branch":2,"pins":[2,15,20],"ask":["Is the soup up yet?","汤出了吗？"],"word":"soup","meaning":"汤","phrase":"up","note":"后厨里常指做好待端。","ipa":["suːp"],
      "choices":[
        {"line":["It's on the pass.","在出餐台。"],"reply":["I see it.","看到了。"],"match":["pass","it's on the pass"]},
        {"line":["Another minute.","还要一分钟。"],"reply":["I’ll let the server know.","我通知服务员。"],"match":["another","minute","another minute"]},
        {"line":["I need a bowl.","我需要碗。"],"reply":["I'll grab one for you.","我给你拿一个。"],"match":["bowl","i need a bowl"]}
      ]}},
    {"stage":["Handoff","传菜"],"pins":[63,72,70],"ask":["Who's taking this out?","谁端出去？"],"word":"taking","meaning":"端送","phrase":"I've got it","note":"我来处理。","ipa":["ˈteɪ.kɪŋ"],
      "choices":[
        {"line":["I've got it.","我来。"],"reply":["Thanks.","谢谢。"],"match":["i've","got","i've got it"]},
        {"line":["Can you take it?","你能端吗？"],"reply":["Sure.","可以。"],"match":["take","can you take it"]},
        {"line":["I'll get the runner.","我去叫传菜员。"],"reply":["Good idea.","好。"],"match":["runner","i'll get the runner"]}
      ]},
    {"stage":["Close","交班"],"pins":[75,19,74],"ask":["What's left to clean?","还有什么要清理？"],"word":"clean","meaning":"清理","phrase":"wipe down","note":"擦干净。","ipa":["kliːn"],
      "choices":[
        {"line":["Just the counter.","只剩台面。"],"reply":["I'll wipe it down.","我来擦。"],"match":["counter","just the counter"]},
        {"line":["The mixing bowls.","搅拌碗。"],"reply":["I'll take those.","我来收。"],"match":["mixing","bowls","the mixing bowls"]},
        {"line":["We're all done.","都好了。"],"reply":["Nice work, team!","大家辛苦了！"],"match":["we're","done","we're all done"]}
      ]}
  ]},
  {"id":"familymeal","face":[655,92],"role":["Host","主人"],"title":["Join a family dinner","做客、传菜、回应盛情"],"scale":20,
    "rounds":[
    {"stage":["Welcome","落座"],"pins":[67,70,71],"ask":["Glad you could make it! Where would you like to sit?","很高兴你能来！想坐哪儿？"],"word":"make it","meaning":"到场","phrase":"make it","note":"能赶到或出席。","ipa":["ˈmeɪk ɪt"],
      "choices":[
        {"line":["Anywhere's fine.","哪儿都行。"],"reply":["Sit by me.","坐我旁边。"],"match":["anywhere's","fine","anywhere's fine"]},
        {"line":["Is this seat taken?","这有人吗？"],"reply":["It's free.","没人。"],"match":["seat","taken","is this seat taken"]},
        {"line":["May I sit here?","我坐这儿行吗？"],"reply":["Please do.","请坐。"],"match":["may","sit","may i sit here"]}
      ]},
    {"stage":["Turkey","主菜"],"pins":[1,3,2],"ask":["White or dark meat?","想吃胸肉还是腿肉？"],"word":"meat","meaning":"肉","phrase":"dark meat","note":"禽类较深色的肉。","ipa":["miːt"],
      "choices":[
        {"line":["White meat, please.","胸肉。"],"reply":["Here you go.","给你。"],"match":["white","meat","white meat please"]},
        {"line":["A little of both.","两种都来点。"],"reply":["Good call.","好主意。"],"match":["little","both","a little of both"]},
        {"line":["I'll stick to the sides.","我吃配菜就好。"],"reply":["Plenty to choose from.","选择很多。"],"match":["stick","sides","i'll stick to the sides"]}
      ]},
    {"stage":["Sides","配菜"],"pins":[21,19,7,9],"ask":["Which sides can I pass you?","我递给你什么配菜？"],"word":"sides","meaning":"配菜","phrase":"pass me","note":"请把某物递给我。","ipa":["saɪdz"],
      "choices":[
        {"line":["Pass the potatoes, please.","麻烦递下土豆泥。"],"reply":["Here.","给。"],"match":["pass","potatoes","pass the potatoes please"]},
        {"line":["Green beans, thanks.","四季豆，谢谢。"],"reply":["Enjoy.","尝尝看。"],"match":["green","beans","green beans thanks"]},
        {"line":["Could I try the stuffing?","能尝点填馅吗？"],"reply":["Of course.","当然。"],"match":["try","stuffing","could i try the stuffing"]}
      ],
      "variant":{"stage":["Greens","蔬菜"],"branch":2,"pins":[10,22,19],"ask":["Would you like some salad?","来点沙拉吗？"],"word":"salad","meaning":"沙拉","phrase":"a helping","note":"一份。","ipa":["ˈsæl.əd"],
      "choices":[
        {"line":["A small helping.","少来点。"],"reply":["Here you go.","给。"],"match":["small","helping","a small helping"]},
        {"line":["Just carrots.","胡萝卜就好。"],"reply":["They're sweet.","挺甜的。"],"match":["carrots","just carrots"]},
        {"line":["I'll start with a roll.","我先吃餐包。"],"reply":["Take one.","拿一个吧。"],"match":["start","roll","i'll start with a roll"]}
      ]}},
    {"stage":["More","添菜"],"pins":[6,49,51],"ask":["Ready for seconds?","再添点吗？"],"word":"seconds","meaning":"第二份","phrase":"I'm full","note":"吃饱了。","ipa":["ˈsek.əndz"],
      "choices":[
        {"line":["Just a little more.","再来一点。"],"reply":["Help yourself.","自己盛吧。"],"match":["little","more","just a little more"]},
        {"line":["I'm saving room for pie.","我留点肚子吃派。"],"reply":["Good plan.","好主意。"],"match":["saving","room","pie","i'm saving room for pie"]},
        {"line":["I'm full, thanks.","饱了，谢谢。"],"reply":["Glad you came.","很高兴你来。"],"match":["full","i'm full thanks"]}
      ]},
    {"stage":["Pie","甜点"],"pins":[25,26,28],"ask":["Which pie would you like?","想吃哪种派？"],"word":"pie","meaning":"派","phrase":"a sliver","note":"薄薄一小块。","ipa":["paɪ"],
      "choices":[
        {"line":["A sliver of pumpkin pie.","一小块南瓜派。"],"reply":["Here you go.","给你。"],"match":["sliver","pumpkin","pie","a sliver of pumpkin pie"]},
        {"line":["Apple with cream.","苹果派加奶油。"],"reply":["Coming right up.","马上来。"],"match":["apple","cream","apple with cream"]},
        {"line":["Could I take some home?","能带点回家吗？"],"reply":["I'll wrap it.","我给你包好。"],"match":["take","home","could i take some home"]}
      ],
      "variant":{"stage":["Taste","夸菜"],"branch":2,"pins":[8,18,21],"ask":["What was your favorite?","你最喜欢哪道？"],"word":"favorite","meaning":"最喜欢的","phrase":"hit the spot","note":"说一道菜正合胃口，可以说 That really hit the spot。","ipa":["ˈfeɪ.və.rɪt"],
      "choices":[
        {"line":["The gravy hit the spot.","肉汁真对胃口。"],"reply":["It's homemade.","自己做的。"],"match":["gravy","hit","spot","the gravy hit the spot"]},
        {"line":["Those potatoes!","土豆泥！"],"reply":["I'll share the recipe.","我把做法给你。"],"match":["potatoes","those potatoes"]},
        {"line":["Everything was lovely.","都特别好吃。"],"reply":["Thank you.","谢谢。"],"match":["everything","was","lovely","everything was lovely"]}
      ]}},
    {"stage":["Help","收桌"],"pins":[51,58,80],"ask":["Can you help clear the table?","能帮忙收拾桌子吗？"],"word":"clear","meaning":"收拾","phrase":"I'll take care of","note":"交给我来做。","ipa":["klɪr","klɪə"],
      "choices":[
        {"line":["I'll take the plates.","我收盘子。"],"reply":["Thanks so much.","太感谢了。"],"match":["take","plates","i'll take the plates"]},
        {"line":["Where do the glasses go?","杯子放哪儿？"],"reply":["By the sink.","水槽旁。"],"match":["where","glasses","where do the glasses go"]},
        {"line":["I'll do the dishes.","我来洗碗。"],"reply":["That's kind of you!","你真贴心！"],"match":["dishes","i'll do the dishes"]}
      ]}
  ]},
  {"id":"mall","face":[803,217],"role":["Concierge","咨询员"],"title":["Find your way around","问楼层、找电梯、确认营业时间"],"scale":26,
    "rounds":[
    {"stage":["Welcome","问路"],"pins":[61,62,5],"ask":["What are you looking for?","您在找什么？"],"word":"looking for","meaning":"寻找","phrase":"looking for","note":"找某个地方。","ipa":["ˈlʊk.ɪŋ fɔːr","ˈlʊk.ɪŋ fɔː"],
      "choices":[
        {"line":["The bookstore.","书店。"],"reply":["It's upstairs.","在楼上。"],"match":["bookstore","the bookstore"]},
        {"line":["Somewhere to eat.","吃饭的地方。"],"reply":["Try the food court.","去美食广场吧。"],"match":["somewhere","eat","somewhere to eat"]},
        {"line":["An ATM.","取款机。"],"reply":["There's one just ahead.","前面就有一台。"],"match":["atm","an atm"]}
      ]},
    {"stage":["Map","定位"],"pins":[5,7,11],"ask":["Can you see the map?","看到导览图了吗？"],"word":"map","meaning":"地图","phrase":"point it out","note":"指给我看。","ipa":["mæp"],
      "choices":[
        {"line":["Could you point it out?","能指一下吗？"],"reply":["Right here.","在这儿。"],"match":["point","out","could you point it out"]},
        {"line":["Where are we on it?","我们在哪儿？"],"reply":["At the red dot.","在红点这儿。"],"match":["where","where are we on it"]},
        {"line":["Is there a paper copy?","有纸质版吗？"],"reply":["Take this one.","拿这份吧。"],"match":["paper","copy","is there a paper copy"]}
      ],
      "variant":{"stage":["Food","吃饭"],"branch":1,"pins":[9,29,75],"ask":["What kind of food?","想吃什么？"],"word":"food","meaning":"食物","phrase":"grab a bite","note":"随便吃点。","ipa":["fuːd"],
      "choices":[
        {"line":["Just a quick bite.","简单吃点。"],"reply":["Try the bakery.","去面包店吧。"],"match":["quick","bite","just a quick bite"]},
        {"line":["Something hot.","热的。"],"reply":["There's a noodle place.","那边有面馆。"],"match":["something","hot","something hot"]},
        {"line":["Anything vegetarian?","有素食吗？"],"reply":["Try the salad bar.","试试沙拉吧。"],"match":["anything","vegetarian","anything vegetarian"]}
      ]}},
    {"stage":["Route","路线"],"pins":[7,13,5],"ask":["Do you need directions?","需要指路吗？"],"word":"directions","meaning":"路线","phrase":"head straight","note":"一直往前。","ipa":["dəˈrek.ʃənz","daɪˈrek.ʃənz"],
      "choices":[
        {"line":["Which way do I go?","往哪边？"],"reply":["Head straight past the fountain.","经过喷泉一直往前。"],"match":["which","way","which way do i go"]},
        {"line":["Past the fountain?","要经过喷泉吗？"],"reply":["Yes, just past it.","对，刚过喷泉。"],"match":["past","fountain","past the fountain"]},
        {"line":["Is it far?","远吗？"],"reply":["About a minute.","走一分钟。"],"match":["far","is it far"]}
      ]},
    {"stage":["Access","通行"],"pins":[3,11,13],"ask":["Taking the escalator?","准备坐扶梯吗？"],"word":"escalator","meaning":"自动扶梯","phrase":"take the elevator","note":"坐直梯。","ipa":["ˈes.kə.leɪ.tɚ","ˈes.kə.leɪ.tə"],
      "choices":[
        {"line":["Yes, where is it?","是，在哪儿？"],"reply":["On your left.","左边。"],"match":["yes","where","yes where is it"]},
        {"line":["I'd prefer the elevator.","想坐直梯。"],"reply":["Behind you.","您身后。"],"match":["prefer","elevator","i'd prefer the elevator"]},
        {"line":["Are there stairs?","有楼梯吗？"],"reply":["Beside the elevator.","电梯旁。"],"match":["stairs","are there stairs"]}
      ],
      "variant":{"stage":["Distance","休息"],"branch":2,"pins":[70,72,73],"ask":["Need a place to sit?","想找个地方坐吗？"],"word":"sit","meaning":"坐下","phrase":"take a breather","note":"走累了想歇口气，口语里常这样说。","ipa":["sɪt"],
      "choices":[
        {"line":["Yes, just for a minute.","想坐会儿。"],"reply":["There's a bench.","有长椅。"],"match":["yes","minute","yes just for a minute"]},
        {"line":["Where's the lounge?","休息区在哪儿？"],"reply":["By the sofas.","沙发那边。"],"match":["where's","lounge","where's the lounge"]},
        {"line":["No, I'm okay.","不用了。"],"reply":["All right.","好的。"],"match":["no","i'm","okay","no i'm okay"]}
      ]}},
    {"stage":["Hours","时间"],"pins":[69,61,79],"ask":["Need the mall hours?","要看商场营业时间吗？"],"word":"hours","meaning":"营业时间","phrase":"open late","note":"营业到很晚。","ipa":["ˈaʊ.ɚz","ˈaʊ.əz"],
      "choices":[
        {"line":["When do you close?","几点关门？"],"reply":["Nine tonight.","今晚九点。"],"match":["when","when do you close"]},
        {"line":["Open Sundays?","周日开吗？"],"reply":["From noon.","中午开始。"],"match":["open","sundays","open sundays"]},
        {"line":["Do all stores close together?","所有店都同时关门吗？"],"reply":["Some close earlier.","有些关得早。"],"match":["stores","together","do all stores close together"]}
      ]},
    {"stage":["Finish","离开"],"pins":[65,66,61],"ask":["Anything else?","还需要帮忙吗？"],"word":"else","meaning":"别的","phrase":"all set","note":"都好了。","ipa":["els"],
      "choices":[
        {"line":["Where's the exit?","出口在哪？"],"reply":["Past the benches.","长椅那头。"],"match":["where's","exit","where's the exit"]},
        {"line":["Can I take a guide?","能拿本指南吗？"],"reply":["Help yourself.","请自便。"],"match":["take","guide","can i take a guide"]},
        {"line":["I'm all set.","都清楚了。"],"reply":["Enjoy your visit!","逛得开心！"],"match":["i'm","set","i'm all set"]}
      ]}
  ]},
  {"id":"clothing","face":[227,127],"role":["Sales associate","店员"],"title":["Try on clothes","试衣、换码、确认退换条件"],"scale":20,
    "rounds":[
    {"stage":["Item","挑衣"],"pins":[1,3,7,27],"ask":["Shopping for anything in particular?","有特别想买的吗？"],"word":"particular","meaning":"特定的","phrase":"just browsing","note":"先随便看看。","ipa":["pɚˈtɪk.jə.lɚ","pəˈtɪk.jə.lə"],
      "choices":[
        {"line":["A dress for work.","上班穿的连衣裙。"],"reply":["Try this one.","试试这件。"],"match":["dress","work","a dress for work"]},
        {"line":["A pair of jeans.","一条牛仔裤。"],"reply":["Right over here.","就在这边。"],"match":["pair","jeans","a pair of jeans"]},
        {"line":["Just browsing for now.","先看看。"],"reply":["Take your time.","慢慢看。"],"match":["browsing","now","just browsing for now"]}
      ]},
    {"stage":["Size","选码"],"pins":[31,72,78],"ask":["What size do you usually wear?","平时穿什么码？"],"word":"size","meaning":"尺码","phrase":"between sizes","note":"介于两码之间。","ipa":["saɪz"],
      "choices":[
        {"line":["Usually a medium.","一般中码。"],"reply":["Here's a medium.","这是中码。"],"match":["usually","medium","usually a medium"]},
        {"line":["I'm between sizes.","两个码之间。"],"reply":["Let's try both.","都试试。"],"match":["i'm","between","sizes","i'm between sizes"]},
        {"line":["Does this run small?","这款偏小吗？"],"reply":["A little.","有点。"],"match":["run","small","does this run small"]}
      ],
      "variant":{"stage":["Cut","裤型"],"branch":1,"pins":[3,37,39],"ask":["What fit do you prefer?","喜欢什么裤型？"],"word":"fit","meaning":"版型","phrase":"straight-leg","note":"直筒裤型。","ipa":["fɪt"],
      "choices":[
        {"line":["Straight-leg jeans.","直筒。"],"reply":["These are straight.","这条直筒。"],"match":["straight","leg","jeans","straight leg jeans"]},
        {"line":["A relaxed fit.","宽松版。"],"reply":["Try this pair.","试试这条。"],"match":["relaxed","fit","a relaxed fit"]},
        {"line":["High-waisted, please.","高腰款。"],"reply":["These sit higher.","这条腰更高。"],"match":["high","waisted","high waisted please"]}
      ]}},
    {"stage":["Try","试穿"],"pins":[21,23,25],"ask":["Want to try it on?","想试穿吗？"],"word":"try","meaning":"试穿","phrase":"try it on","note":"代词放在中间。","ipa":["traɪ"],
      "choices":[
        {"line":["Where's the fitting room?","试衣间在哪？"],"reply":["Behind you.","在您身后。"],"match":["where's","fitting","room","where's the fitting room"]},
        {"line":["Can I take both sizes?","能拿两个码吗？"],"reply":["Sure.","行。"],"match":["take","both","sizes","can i take both sizes"]},
        {"line":["Could you hold my bag?","能帮忙拿包吗？"],"reply":["There's a hook inside.","里面有挂钩。"],"match":["hold","bag","could you hold my bag"]}
      ]},
    {"stage":["Feedback","合身度"],"pins":[80,31,27],"ask":["How does it feel?","穿着感觉怎么样？"],"word":"feel","meaning":"感觉","phrase":"a little snug","note":"有点紧。","ipa":["fiːl"],
      "choices":[
        {"line":["A little snug.","有点紧。"],"reply":["I'll get the next size up.","我拿大一码。"],"match":["little","snug","a little snug"]},
        {"line":["Too long.","太长了。"],"reply":["We can shorten it for you.","我们可以帮您改短。"],"match":["too","long","too long"]},
        {"line":["It fits perfectly.","刚刚好。"],"reply":["Looks great!","很好看！"],"match":["fits","perfectly","it fits perfectly"]}
      ]},
    {"stage":["Price","折扣"],"pins":[71,73,31],"ask":["Did you see the sale sign?","看见促销牌了吗？"],"word":"sale","meaning":"促销","phrase":"marked down","note":"已降价。","ipa":["seɪl"],
      "choices":[
        {"line":["Is this on sale?","这件打折吗？"],"reply":["Yes, twenty percent off.","打八折。"],"match":["sale","is this on sale"]},
        {"line":["Is that the final price?","这是折后价吗？"],"reply":["Before tax, yes.","是税前折后价。"],"match":["final","price","is that the final price"]},
        {"line":["Does it apply to jeans?","牛仔裤也打折吗？"],"reply":["Only selected styles.","仅限部分款式。"],"match":["apply","jeans","does it apply to jeans"]}
      ],
      "variant":{"stage":["Alterations","修改"],"branch":1,"pins":[39,37,31],"ask":["Would you like to hear about our alterations service?","想了解一下我们的改衣服务吗？"],"word":"alterations","meaning":"修改衣物","phrase":"hem","note":"改短下摆或裤脚。","ipa":["ˌɔːl.təˈreɪ.ʃənz"],
      "choices":[
        {"line":["Can you hem it?","能改短吗？"],"reply":["Yes, we can.","可以。"],"match":["hem","can you hem it"]},
        {"line":["How long would it take?","要多久？"],"reply":["About a week.","约一周。"],"match":["long","take","how long would it take"]},
        {"line":["I'll try the shorter one.","先试短款。"],"reply":["I'll get it.","我去拿。"],"match":["try","shorter","one","i'll try the shorter one"]}
      ]}},
    {"stage":["Returns","退换"],"pins":[70,67,63],"ask":["Questions about returns?","想问退货吗？"],"word":"returns","meaning":"退货","phrase":"store credit","note":"指只能用于店内消费的退货额度。原路退款常说 refund to my original payment method。","ipa":["rɪˈtɝːnz","rɪˈtɜːnz"],
      "choices":[
        {"line":["Can I exchange it?","能换吗？"],"reply":["Keep the tags on.","请保留吊牌。"],"match":["exchange","can i exchange it"]},
        {"line":["Refund or store credit?","退款还是店内额度？"],"reply":["This item's store credit only.","这件只能退店内额度。"],"match":["refund","store","credit","refund or store credit"]},
        {"line":["Can I get a gift receipt?","能给礼品小票吗？"],"reply":["Of course.","当然。"],"match":["gift","receipt","can i get a gift receipt"]}
      ]}
  ]},
  {"id":"shoes","face":[364,135],"role":["Shoe fitter","鞋店店员"],"title":["Find shoes that fit","量脚、试走、换半码"],"scale":20,
    "rounds":[
    {"stage":["Use","用途"],"pins":[1,5,9,61],"ask":["What are these shoes for?","想买什么用途的鞋？"],"word":"shoes","meaning":"鞋","phrase":"everyday wear","note":"日常穿着。","ipa":["ʃuːz"],
      "choices":[
        {"line":["Running.","跑步。"],"reply":["Here's our running section.","这是跑鞋区。"],"match":["running"]},
        {"line":["Everyday wear.","平时穿。"],"reply":["Try these.","试试这双。"],"match":["everyday","wear","everyday wear"]},
        {"line":["A wedding.","参加婚礼。"],"reply":["Let's try dress shoes.","看看正装鞋。"],"match":["wedding","a wedding"]}
      ]},
    {"stage":["Size","鞋码"],"pins":[21,74,57],"ask":["What's your usual size?","平时穿几码？"],"word":"size","meaning":"尺码","phrase":"eight and a half","note":"八码半。","ipa":["saɪz"],
      "choices":[
        {"line":["I usually wear an eight and a half.","平时穿八码半。"],"reply":["I'll check.","我查查。"],"match":["usually","wear","eight","half","i usually wear an eight and a half"]},
        {"line":["Could you measure my feet?","能量一下脚吗？"],"reply":["Step over here.","来这边。"],"match":["measure","feet","could you measure my feet"]},
        {"line":["I'm not sure of my US size.","不确定美国码。"],"reply":["Let's measure.","量一下吧。"],"match":["i'm","not","sure","us","size"]}
      ],
      "variant":{"stage":["Running","跑步"],"branch":0,"pins":[1,33,25],"ask":["Where do you usually run?","平时在哪儿跑？"],"word":"run","meaning":"跑步","phrase":"on pavement","note":"在铺装路面。","ipa":["rʌn"],
      "choices":[
        {"line":["Mostly on pavement.","主要跑公路。"],"reply":["Try these road shoes.","试试公路跑鞋。"],"match":["mostly","pavement","mostly on pavement"]},
        {"line":["On trails.","山路。"],"reply":["Look at this tread.","看看这鞋底纹路。"],"match":["trails","on trails"]},
        {"line":["On a treadmill.","跑步机。"],"reply":["These are lightweight.","这双轻便。"],"match":["treadmill","on a treadmill"]}
      ]}},
    {"stage":["Fit","脚感"],"pins":[23,72,29],"ask":["How's the width?","宽度怎么样？"],"word":"width","meaning":"宽度","phrase":"wide fit","note":"宽楦款。","ipa":["wɪdθ"],
      "choices":[
        {"line":["Too narrow.","太窄。"],"reply":["Let's compare a couple of options.","我们比较两个选择吧。"],"match":["too","narrow","too narrow"]},
        {"line":["My heel slips.","脚跟会滑。"],"reply":["Let's check the size.","看看尺码。"],"match":["heel","slips","my heel slips"]},
        {"line":["Feels right.","刚好。"],"reply":["Good.","好。"],"match":["feels","feels right"]}
      ]},
    {"stage":["Walk","试走"],"pins":[79,76,25],"ask":["Want to walk around a bit?","要走几步吗？"],"word":"around","meaning":"四处","phrase":"break them in","note":"把新鞋穿软磨合。","ipa":["əˈraʊnd"],
      "choices":[
        {"line":["Yes, I'll take a few steps.","好，我走走。"],"reply":["Take your time.","慢慢试。"],"match":["yes","take","few","steps","yes i'll take a few steps"]},
        {"line":["Can I try both on?","能两只都试吗？"],"reply":["Here's the other shoe.","给您另一只。"],"match":["try","both","can i try both on"]},
        {"line":["Will these soften up?","穿穿会变软吗？"],"reply":["The leather should soften.","皮面应该会变软。"],"match":["will","soften","up","will these soften up"]}
      ],
      "variant":{"stage":["Width","宽楦"],"branch":0,"pins":[72,74,21],"ask":["Try a wider pair or go up half a size?","试宽楦还是大半码？"],"word":"wider","meaning":"更宽的","phrase":"go up half a size","note":"大半码，反过来小半码说 go down half a size。","ipa":["ˈwaɪ.dɚ","ˈwaɪ.də"],
      "choices":[
        {"line":["Half a size up.","大半码。"],"reply":["I'll get them.","我去拿。"],"match":["half","size","up","half a size up"]},
        {"line":["Wider, same length.","同码宽楦。"],"reply":["Here you go.","给您。"],"match":["wider","same","length","wider same length"]},
        {"line":["Could I compare both?","能两双比较吗？"],"reply":["Absolutely.","没问题。"],"match":["compare","both","could i compare both"]}
      ]}},
    {"stage":["Color","颜色"],"pins":[75,57,61],"ask":["Another color?","还看别的颜色吗？"],"word":"color","meaning":"颜色","phrase":"in black","note":"黑色款。","ipa":["ˈkʌl.ɚ","ˈkʌl.ə"],
      "choices":[
        {"line":["Do these come in black?","有黑色吗？"],"reply":["I'll check the back.","我去库房看看。"],"match":["come","black","do these come in black"]},
        {"line":["I like this color.","喜欢这个颜色。"],"reply":["Great.","好。"],"match":["i like this color"]},
        {"line":["Can you order another color?","能订别的颜色吗？"],"reply":["We can check online.","可以网上查。"],"match":["order","another","can you order another color"]}
      ]},
    {"stage":["Box","包装"],"pins":[55,57,67],"ask":["Do you want the box?","需要鞋盒吗？"],"word":"box","meaning":"盒子","phrase":"keep the box","note":"保留盒子。","ipa":["bɑːks","bɒks"],
      "choices":[
        {"line":["Yes, please.","要的。"],"reply":["I'll bag it.","我装袋。"],"match":["yes","yes please"]},
        {"line":["I'll wear them out.","我直接穿走。"],"reply":["I'll remove the tags.","我拆吊牌。"],"match":["wear","out","i'll wear them out"]},
        {"line":["Can you hold them till tonight?","能留到今晚吗？"],"reply":["I'll put them aside.","我帮您留着。"],"match":["hold","till","tonight","can you hold them till tonight"]}
      ]}
  ]},
  {"id":"furniture","face":[291,84],"role":["Sales associate","销售顾问"],"title":["Order a sofa","量尺寸、挑面料、约送货"],"scale":20,
    "rounds":[
    {"stage":["Room","客厅"],"pins":[1,3,5,71],"ask":["What are you furnishing?","打算给哪里添家具？"],"word":"furnishing","meaning":"布置家具","phrase":"looking for","note":"想找。","ipa":["ˈfɝː.nɪʃ.ɪŋ","ˈfɜː.nɪʃ.ɪŋ"],
      "choices":[
        {"line":["A sofa for my living room.","给客厅买沙发。"],"reply":["Right this way.","这边请。"],"match":["sofa","living","a sofa for my living room"]},
        {"line":["A small apartment.","小公寓。"],"reply":["Here's a compact sofa.","这款沙发小巧。"],"match":["small","apartment","a small apartment"]},
        {"line":["A guest room.","客房。"],"reply":["This sofa folds out.","这沙发能展开。"],"match":["guest","a guest room"]}
      ]},
    {"stage":["Seats","座位数"],"pins":[1,9,75],"ask":["How many seats?","几人座？"],"word":"seats","meaning":"座位","phrase":"two-seater","note":"双人座。","ipa":["siːts"],
      "choices":[
        {"line":["A two-seater.","双人座。"],"reply":["Here's one.","这里有。"],"match":["two","seater","a two seater"]},
        {"line":["Three, at least.","至少三人。"],"reply":["Try this sofa.","试试这款。"],"match":["three","least","three at least"]},
        {"line":["Do you have a sectional?","有组合沙发吗？"],"reply":["In the next row.","下一排。"],"match":["sectional","do you have a sectional"]}
      ],
      "variant":{"stage":["Bed","沙发床"],"branch":2,"pins":[1,41,47],"ask":["Need a sleeper sofa?","需要沙发床吗？"],"word":"sleeper","meaning":"可展开睡觉的","phrase":"fold out","note":"折叠后可展开。","ipa":["ˈsliː.pɚ","ˈsliː.pə"],
      "choices":[
        {"line":["Can I see it open?","能展开看看吗？"],"reply":["I'll open it.","我来展开。"],"match":["see","open","can i see it open"]},
        {"line":["A regular sofa is fine.","普通的就好。"],"reply":["Look over here.","看这里。"],"match":["regular","sofa","fine","a regular sofa is fine"]},
        {"line":["Does it sleep two?","能睡两人吗？"],"reply":["This one does.","这款可以。"],"match":["sleep","two","does it sleep two"]}
      ]}},
    {"stage":["Measure","测量"],"pins":[65,79,75],"ask":["Have you checked the dimensions?","量过尺寸吗？"],"word":"dimensions","meaning":"尺寸","phrase":"fit through","note":"能通过。","ipa":["dɪˈmen.ʃənz"],
      "choices":[
        {"line":["How wide is it?","有多宽？"],"reply":["Eighty inches.","八十英寸。"],"match":["wide","how wide is it"]},
        {"line":["Will it fit through my door?","能过我家门吗？"],"reply":["Let's measure the frame.","量下框架吧。"],"match":["will","fit","through","door","will it fit through my door"]},
        {"line":["Can I borrow that tape measure?","能借卷尺吗？"],"reply":["Here you go.","给您。"],"match":["borrow","tape","measure","can i borrow that tape measure"]}
      ]},
    {"stage":["Fabric","面料"],"pins":[62,19,7],"ask":["Which fabric do you like?","喜欢哪种面料？"],"word":"fabric","meaning":"面料","phrase":"swatch","note":"面料小样。","ipa":["ˈfæb.rɪk"],
      "choices":[
        {"line":["The gray one.","灰色那款。"],"reply":["Nice choice.","不错。"],"match":["gray","one","the gray one"]},
        {"line":["Can I take a swatch home?","能带布样回去吗？"],"reply":["Yes, keep this one.","这块送您。"],"match":["take","swatch","home","can i take a swatch home"]},
        {"line":["Is there a washable cover?","有可洗的套吗？"],"reply":["This one zips off.","这款可拉开拆下。"],"match":["washable","cover","is there a washable cover"]}
      ],
      "variant":{"stage":["Doorway","入户"],"branch":1,"pins":[15,65,79],"ask":["The legs come off. Would that help?","家具腿可以拆下来。这样有帮助吗？"],"word":"legs","meaning":"家具腿","phrase":"come off","note":"可以拆下。","ipa":["leɡz"],
      "choices":[
        {"line":["Yes, that would help.","对，那就方便多了。"],"reply":["Good. I can show you how.","好的，我可以演示一下。"],"match":["yes","help","yes that would help"]},
        {"line":["What about the arms?","扶手呢？"],"reply":["Those are fixed.","扶手是固定的。"],"match":["about","arms","what about the arms"]},
        {"line":["Can I see the measurements?","能看看尺寸吗？"],"reply":["Here's the diagram.","这是尺寸图。"],"match":["see","measurements","can i see the measurements"]}
      ]}},
    {"stage":["Delivery","送货"],"pins":[77,76,68],"ask":["Need delivery?","需要送货吗？"],"word":"delivery","meaning":"送货","phrase":"carry upstairs","note":"搬上楼。","ipa":["dɪˈlɪv.ɚ.i","dɪˈlɪv.ər.i"],
      "choices":[
        {"line":["How much is delivery?","运费多少？"],"reply":["Forty dollars locally.","本地四十美元。"],"match":["much","delivery","how much is delivery"]},
        {"line":["Can you carry it upstairs?","能送上楼吗？"],"reply":["Let me check the fee.","我查一下费用。"],"match":["carry","upstairs","can you carry it upstairs"]},
        {"line":["I'll pick it up.","我自提。"],"reply":["Use the loading area.","请去装货区。"],"match":["pick","up","i'll pick it up"]}
      ]},
    {"stage":["Timing","货期"],"pins":[76,61,71],"ask":["When do you need it ready?","希望什么时候备好？"],"word":"ready","meaning":"准备好","phrase":"in stock","note":"有现货。","ipa":["ˈred.i"],
      "choices":[
        {"line":["Is it in stock?","有现货吗？"],"reply":["I'll check the warehouse.","我查一下仓库。"],"match":["stock","is it in stock"]},
        {"line":["By Saturday.","周六之前。"],"reply":["Let me confirm.","我确认一下。"],"match":["by","saturday","by saturday"]},
        {"line":["No rush.","不急。"],"reply":["We'll call when it's ready.","备好打电话。"],"match":["no","rush","no rush"]}
      ]}
  ]},
  {"id":"hardware","face":[385,209],"role":["Store associate","五金店员"],"title":["Find the right supplies","配油漆、找工具、核对规格"],"scale":20,
    "rounds":[
    {"stage":["Project","项目"],"pins":[1,7,74,63],"ask":["What project are you working on?","在做什么工程？"],"word":"project","meaning":"项目","phrase":"touch up","note":"局部修补。","ipa":["ˈprɑː.dʒekt","ˈprɒdʒ.ekt"],
      "choices":[
        {"line":["Painting a bedroom.","刷卧室。"],"reply":["Let's look at paint.","看看油漆。"],"match":["bedroom","painting a bedroom"]},
        {"line":["Touching up a wall.","补墙漆。"],"reply":["We can match colors.","我们能配色。"],"match":["touching","up","wall","touching up a wall"]},
        {"line":["Painting a bookshelf.","刷书架。"],"reply":["Let's look at finishes.","看看漆面。"],"match":["bookshelf","painting a bookshelf"]}
      ]},
    {"stage":["Color","颜色"],"pins":[7,15,1],"ask":["Any shade in mind?","想好色调了吗？"],"word":"shade","meaning":"色调","phrase":"a shade lighter","note":"浅一度。","ipa":["ʃeɪd"],
      "choices":[
        {"line":["A warm white.","暖白色。"],"reply":["Try this sample.","看看这个小样。"],"match":["warm","white","a warm white"]},
        {"line":["One shade lighter.","再浅一度。"],"reply":["How about this?","这个呢？"],"match":["one","shade","lighter","one shade lighter"]},
        {"line":["Can I take samples home?","能拿小样回家吗？"],"reply":["These cards are free.","色卡免费。"],"match":["take","samples","home","can i take samples home"]}
      ],
      "variant":{"stage":["Match","配色"],"branch":1,"pins":[7,1,13],"ask":["Do you have a paint sample?","有油漆样本吗？"],"word":"sample","meaning":"样本","phrase":"match this color","note":"配成这个颜色。","ipa":["ˈsæm.pəl","ˈsɑːm.pəl"],
      "choices":[
        {"line":["Can you match this chip?","能按这块漆片配色吗？"],"reply":["We'll compare it.","我们比对一下。"],"match":["match","chip","can you match this chip"]},
        {"line":["Just a photo.","只有照片。"],"reply":["Let's compare swatches.","对比一下色卡。"],"match":["photo","just a photo"]},
        {"line":["I know the color code.","我知道色号。"],"reply":["I can look it up.","我能查到。"],"match":["know","color","code","i know the color code"]}
      ]}},
    {"stage":["Amount","用量"],"pins":[1,3,15],"ask":["What size can?","要多大的罐？"],"word":"size","meaning":"规格","phrase":"a quart","note":"一夸脱。","ipa":["saɪz"],
      "choices":[
        {"line":["A quart, please.","一夸脱。"],"reply":["One quart.","一夸脱。"],"match":["quart","a quart please"]},
        {"line":["A gallon.","一加仑。"],"reply":["I'll get one.","我去拿。"],"match":["gallon","a gallon"]},
        {"line":["Just a tester.","只要试用装。"],"reply":["Here's a small one.","小罐在这儿。"],"match":["tester","just a tester"]}
      ]},
    {"stage":["Tools","工具"],"pins":[9,3,11,5],"ask":["Any other supplies?","还缺什么用品？"],"word":"supplies","meaning":"用品","phrase":"pick up","note":"顺便买。","ipa":["səˈplaɪz"],
      "choices":[
        {"line":["Painter's tape.","美纹纸胶带。"],"reply":["Aisle three.","第三排。"],"match":["painter's","tape","painter's tape"]},
        {"line":["A tray and a brush.","托盘和刷子。"],"reply":["Right over here.","这边。"],"match":["tray","brush","a tray and a brush"]},
        {"line":["I need screws too.","还要螺丝。"],"reply":["This way to the fasteners.","紧固件在这边。"],"match":["screws","too","i need screws too"]}
      ],
      "variant":{"stage":["Test","试色"],"branch":2,"pins":[15,7,9],"ask":["Do you need a brush for the sample?","试色要刷子吗？"],"word":"brush","meaning":"刷子","phrase":"a small one","note":"一把小的。","ipa":["brʌʃ"],
      "choices":[
        {"line":["A small one.","小刷子。"],"reply":["Here.","给您。"],"match":["small","a small one"]},
        {"line":["I have one.","家里有。"],"reply":["Great.","好。"],"match":["i have one"]},
        {"line":["A roller instead.","换滚筒吧。"],"reply":["Those are over here.","滚筒在这边。"],"match":["roller","instead","a roller instead"]}
      ]}},
    {"stage":["Extras","补货"],"pins":[41,27,35],"ask":["What hardware do you need, if any?","还需要什么五金配件吗？"],"word":"hardware","meaning":"五金配件","phrase":"match this screw","note":"带着旧件找同规格替换件可以用 match。","ipa":["ˈhɑːrd.wer","ˈhɑːd.weə"],
      "choices":[
        {"line":["Can you match this screw?","能配到同样的螺丝吗？"],"reply":["Let's match the size.","比比尺寸。"],"match":["match","screw","can you match this screw"]},
        {"line":["A screwdriver.","螺丝刀。"],"reply":["Here's our selection.","可以在这挑。"],"match":["screwdriver","a screwdriver"]},
        {"line":["No, just paint supplies.","只要刷漆用品。"],"reply":["All right.","好的。"],"match":["no","paint","supplies","no just paint supplies"]}
      ]},
    {"stage":["Help","结账"],"pins":[72,77,76],"ask":["Do you need a cart?","需要推车吗？"],"word":"cart","meaning":"购物车","phrase":"carry out","note":"帮忙搬出去。","ipa":["kɑːrt","kɑːt"],
      "choices":[
        {"line":["Yes, please.","要的。"],"reply":["I'll get one.","我去推。"],"match":["yes","yes please"]},
        {"line":["Can someone help me carry this out?","有人能帮我搬出去吗？"],"reply":["I'll call someone.","我叫人来。"],"match":["someone","help","carry","out","can someone help me carry this out"]},
        {"line":["No, where's checkout?","不用，在哪结账？"],"reply":["Up front.","在前面。"],"match":["no","where's","checkout","no where's checkout"]}
      ]}
  ]},
  {"id":"electronics","face":[232,125],"role":["Sales associate","数码店员"],"title":["Choose a phone charger","核对接口、快充、保修退换"],"scale":20,
    "rounds":[
    {"stage":["Device","设备"],"pins":[21,35,33,61],"ask":["What device is this for?","给什么设备用？"],"word":"device","meaning":"设备","phrase":"charger","note":"可指充电器。","ipa":["dɪˈvaɪs"],
      "choices":[
        {"line":["My phone needs a new charger.","手机要换充电器。"],"reply":["Let's find one.","找找看。"],"match":["needs","new","charger","my phone needs a new charger"]},
        {"line":["I need to charge a tablet.","给平板充电。"],"reply":["Let's check the model.","看看型号。"],"match":["charge","tablet","i need to charge a tablet"]},
        {"line":["Both my phone and laptop.","手机和电脑都用。"],"reply":["Let's compare chargers.","对比下充电器。"],"match":["both","laptop","both my phone and laptop"]}
      ]},
    {"stage":["Port","接口"],"pins":[33,37,21],"ask":["Which port does it have?","是什么接口？"],"word":"port","meaning":"接口","phrase":"plug into","note":"插进某个接口。","ipa":["pɔːrt","pɔːt"],
      "choices":[
        {"line":["It uses USB-C.","用的是 USB-C 接口。"],"reply":["We have those.","有这款。"],"match":["uses","usb","it uses usb c"]},
        {"line":["Can I show you?","能给你看看吗？"],"reply":["Sure.","可以。"],"match":["show","can i show you"]},
        {"line":["I'm not sure.","不确定。"],"reply":["Let's check the connector.","看看接头。"],"match":["i'm","not","sure","i'm not sure"]}
      ],
      "variant":{"stage":["Power","功率"],"branch":2,"pins":[1,35,37],"ask":["What's the laptop charger's wattage?","电脑充电器多少瓦？"],"word":"wattage","meaning":"瓦数","phrase":"rated for","note":"标称功率。","ipa":["ˈwɑː.tɪdʒ","ˈwɒt.ɪdʒ"],
      "choices":[
        {"line":["Sixty-five watts.","六十五瓦。"],"reply":["I'll check that rating.","我核对一下。"],"match":["sixty","five","watts","sixty five watts"]},
        {"line":["It's on this label.","标签上有。"],"reply":["Let me see.","我看看。"],"match":["label","it's on this label"]},
        {"line":["Can you look it up?","能查一下吗？"],"reply":["Let's look up the model together.","我们一起查下型号。"],"match":["look","up","can you look it up"]}
      ]}},
    {"stage":["Cable","线材"],"pins":[33,35,31],"ask":["Need a cable as well?","也要线吗？"],"word":"cable","meaning":"线缆","phrase":"wall charger","note":"插墙上的充电器。","ipa":["ˈkeɪ.bəl"],
      "choices":[
        {"line":["Just the wall charger.","只要充电头。"],"reply":["Here's the adapter.","这是适配器。"],"match":["wall","charger","just the wall charger"]},
        {"line":["A long cable too.","也要长线。"],"reply":["We have six-foot cables.","有六英尺的。"],"match":["long","cable","too","a long cable too"]},
        {"line":["Is it included?","里面带线吗？"],"reply":["This one comes with a cable.","这套有线。"],"match":["included","is it included"]}
      ]},
    {"stage":["Features","功能"],"pins":[35,31,39],"ask":["What features matter most?","最看重什么功能？"],"word":"features","meaning":"功能","phrase":"fast charging","note":"快速充电。","ipa":["ˈfiː.tʃɚz","ˈfiː.tʃəz"],
      "choices":[
        {"line":["Does it support fast charging?","支持快充吗？"],"reply":["I'll check the specs.","我看下参数。"],"match":["support","fast","charging","does it support fast charging"]},
        {"line":["Something compact.","要小巧的。"],"reply":["Try this model.","试试这款。"],"match":["something","compact","something compact"]},
        {"line":["Two ports.","要两个口。"],"reply":["Here's a dual-port option.","这里有双口款。"],"match":["two","ports","two ports"]}
      ],
      "variant":{"stage":["Length","线长"],"branch":1,"pins":[33,21,37],"ask":["Is six feet long enough?","六英尺够长吗？"],"word":"feet","meaning":"英尺","phrase":"reach","note":"够得到。","ipa":["fiːt"],
      "choices":[
        {"line":["Yes, that's perfect.","够，正好。"],"reply":["Great.","好。"],"match":["yes","perfect","yes that's perfect"]},
        {"line":["I need it to reach my desk.","得够到书桌。"],"reply":["Let's check the length.","量一下吧。"],"match":["reach","desk","i need it to reach my desk"]},
        {"line":["Anything longer?","有更长的吗？"],"reply":["There's a ten-foot version.","有十英尺的。"],"match":["anything","longer","anything longer"]}
      ]}},
    {"stage":["Price","比价"],"pins":[77,73,71],"ask":["Any questions about the price?","价格方面有问题吗？"],"word":"questions","meaning":"问题","phrase":"price match","note":"拿其他商家的低价来询问店员能否给同样的价格。","ipa":["ˈkwes.tʃənz"],
      "choices":[
        {"line":["Do you price match?","能匹配别家低价吗？"],"reply":["Show me the listing.","给我看下链接。"],"match":["price","match","do you price match"]},
        {"line":["Is there a cheaper one?","有便宜点的吗？"],"reply":["Here's another brand.","看看别的牌子。"],"match":["cheaper","one","is there a cheaper one"]},
        {"line":["That's within my budget.","没超预算。"],"reply":["Great.","好的。"],"match":["within","budget","that's within my budget"]}
      ]},
    {"stage":["Returns","售后"],"pins":[79,69,70],"ask":["What about the warranty?","想了解保修吗？"],"word":"warranty","meaning":"保修","phrase":"return window","note":"可退货期限。","ipa":["ˈwɔːr.ən.ti","ˈwɔː.rən.ti"],
      "choices":[
        {"line":["How long is it?","保多久？"],"reply":["One year on this model.","这款一年。"],"match":["long","how long is it"]},
        {"line":["Can I return it if it doesn't fit?","不兼容能退吗？"],"reply":["Let's check the return policy.","查下退货规定。"],"match":["return","doesn't","fit","can i return it if it doesn't fit"]},
        {"line":["No extended warranty, thanks.","不用延保。"],"reply":["No problem.","没问题。"],"match":["no","extended","warranty","no extended warranty thanks"]}
      ]}
  ]},
  {"id":"convenience","face":[839,107],"role":["Cashier","收银员"],"title":["Check out quickly","买零食、核对优惠、找零"],"scale":20,
    "rounds":[
    {"stage":["Shop","找东西"],"pins":[69,61,17],"ask":["Find everything okay?","东西都找到了吗？"],"word":"everything","meaning":"所有东西","phrase":"I'm good","note":"不用帮忙了。","ipa":["ˈev.ri.θɪŋ"],
      "choices":[
        {"line":["Yes, thanks.","找到了。"],"reply":["Great.","好。"],"match":["yes","yes thanks"]},
        {"line":["Where's the water?","水在哪？"],"reply":["In the cooler.","冷柜里。"],"match":["where's","water","where's the water"]},
        {"line":["Do you sell batteries?","有电池吗？"],"reply":["Right by the counter.","收银台旁。"],"match":["sell","batteries","do you sell batteries"]}
      ]},
    {"stage":["Deal","优惠"],"pins":[33,35,21],"ask":["These snacks are two for three dollars. Want another?","这些零食两件三美元。再拿一件吗？"],"word":"three","meaning":"三","phrase":"two for three","note":"两件共三美元。","ipa":["θriː"],
      "choices":[
        {"line":["Sure, I'll grab another.","好，我再拿一个。"],"reply":["I'll wait.","我等您。"],"match":["sure","grab","another","sure i'll grab another"]},
        {"line":["Just one.","只要一个。"],"reply":["No problem.","没问题。"],"match":["one","just one"]},
        {"line":["Can I mix flavors?","口味能混搭吗？"],"reply":["Yes, same brand.","同品牌可以。"],"match":["mix","flavors","can i mix flavors"]}
      ],
      "variant":{"stage":["Water","选水"],"branch":1,"pins":[1,19,17],"ask":["What kind of water?","想要哪种水？"],"word":"water","meaning":"水","phrase":"still","note":"不含气的。","ipa":["ˈwɑː.tɚ","ˈwɔː.tə"],
      "choices":[
        {"line":["Still water.","普通水。"],"reply":["Bottom shelf.","最下层。"],"match":["still","water","still water"]},
        {"line":["Sparkling.","气泡水。"],"reply":["Top shelf.","最上层。"],"match":["sparkling"]},
        {"line":["Anything not chilled?","有常温的吗？"],"reply":["By the door.","门口有。"],"match":["anything","not","chilled","anything not chilled"]}
      ]}},
    {"stage":["Bag","袋子"],"pins":[68,75,69],"ask":["Need a bag?","要袋子吗？"],"word":"bag","meaning":"袋子","phrase":"How much extra","note":"额外加多少。","ipa":["bæɡ"],
      "choices":[
        {"line":["How much extra?","要加多少钱？"],"reply":["Ten cents.","十美分。"],"match":["much","extra","how much extra"]},
        {"line":["Yes, paper please.","要纸袋。"],"reply":["Sure.","好。"],"match":["yes","paper","yes paper please"]},
        {"line":["No, I've got one.","不用，自带了。"],"reply":["Great.","好。"],"match":["no","i've","got","one","no i've got one"]}
      ]},
    {"stage":["Pay","付款"],"pins":[64,73,74],"ask":["Cash or card?","现金还是刷卡？"],"word":"card","meaning":"银行卡","phrase":"tap to pay","note":"感应支付。","ipa":["kɑːrd","kɑːd"],
      "choices":[
        {"line":["Can I tap?","能感应支付吗？"],"reply":["Right here.","这儿刷。"],"match":["tap","can i tap"]},
        {"line":["Here's a twenty.","给您二十美元。"],"reply":["I'll get your change.","我给您找钱。"],"match":["here's","twenty","here's a twenty"]},
        {"line":["Card, please.","刷卡。"],"reply":["Insert it here.","卡插这里。"],"match":["card","card please"]}
      ]},
    {"stage":["Receipt","小票"],"pins":[66,67,69],"ask":["Want a receipt?","要小票吗？"],"word":"receipt","meaning":"小票","phrase":"print it out","note":"打印出来。","ipa":["rɪˈsiːt"],
      "choices":[
        {"line":["Yes, please.","要的。"],"reply":["Here you go.","给您。"],"match":["yes","yes please"]},
        {"line":["Can you reprint it?","能再打一张吗？"],"reply":["One second.","稍等。"],"match":["reprint","can you reprint it"]},
        {"line":["No thanks.","不用。"],"reply":["Okay.","好。"],"match":["no","no thanks"]}
      ],
      "variant":{"stage":["Change","找零"],"branch":1,"pins":[74,63,69],"ask":["How would you like your change?","零钱怎么找？"],"word":"change","meaning":"找零","phrase":"in ones","note":"用一美元纸币。","ipa":["tʃeɪndʒ"],
      "choices":[
        {"line":["In ones, please.","请给一美元的。"],"reply":["I have enough.","正好够。"],"match":["ones","in ones please"]},
        {"line":["Can I get some quarters?","给点二十五分硬币行吗？"],"reply":["Sure.","当然。"],"match":["quarters","can i get some quarters"]},
        {"line":["Whatever's easiest.","您怎么方便怎么来。"],"reply":["Thanks.","谢谢。"],"match":["whatever's","easiest","whatever's easiest"]}
      ]}},
    {"stage":["Finish","离店"],"pins":[63,61,66],"ask":["Anything else?","还需要什么？"],"word":"else","meaning":"其他的","phrase":"ring up twice","note":"怀疑被重复扫码时，可以指着小票问 Did that ring up twice?。","ipa":["els"],
      "choices":[
        {"line":["Did that ring up twice?","这个扫了两次吗？"],"reply":["Let me check.","我核对下。"],"match":["did","ring","up","twice","did that ring up twice"]},
        {"line":["Where's the exit?","出口在哪？"],"reply":["To your right.","右手边。"],"match":["where's","exit","where's the exit"]},
        {"line":["That's it, thanks.","就这些，谢谢。"],"reply":["Have a good one!","祝您愉快！"],"match":["that's it thanks"]}
      ]}
  ]},
  {"id":"market","face":[836,217],"role":["Cashier","收银员"],"title":["Pay for groceries","称蔬菜、核价、装袋付款"],"scale":20,
    "rounds":[
    {"stage":["Checkout","结账"],"pins":[65,67,41,69],"ask":["Ready to check out?","准备结账吗？"],"word":"check out","meaning":"结账","phrase":"all together","note":"合在一起结。","ipa":["ˈtʃek aʊt"],
      "choices":[
        {"line":["All together, please.","一起结。"],"reply":["One transaction.","一笔结清。"],"match":["together","all together please"]},
        {"line":["Two orders, please.","分两单。"],"reply":["Let's keep them separate.","我们分开算。"],"match":["two","orders","two orders please"]},
        {"line":["Is this lane open?","这个通道开吗？"],"reply":["Yes, come on up.","开着，请过来。"],"match":["lane","open","is this lane open"]}
      ]},
    {"stage":["Produce","蔬菜"],"pins":[1,5,7,80],"ask":["Is this broccoli organic?","这西兰花是有机的吗？"],"word":"broccoli","meaning":"西兰花","phrase":"regular","note":"普通款。","ipa":["ˈbrɑː.kəl.i","ˈbrɒk.əl.i"],
      "choices":[
        {"line":["Yes, organic.","对，有机的。"],"reply":["I see the sticker.","看到标签了。"],"match":["yes","organic","yes organic"]},
        {"line":["Just regular.","普通的。"],"reply":["Got it.","好。"],"match":["regular","just regular"]},
        {"line":["I'm not sure.","不清楚。"],"reply":["I'll check the code.","我查一下编号。"],"match":["i'm","not","sure","i'm not sure"]}
      ],
      "variant":{"stage":["Divider","分单"],"branch":1,"pins":[67,69,70],"ask":["Where does the second order start?","第二单从哪儿开始？"],"word":"order","meaning":"一单商品","phrase":"from here on","note":"从这里往后。","ipa":["ˈɔːr.dɚ","ˈɔː.də"],
      "choices":[
        {"line":["With the milk.","从牛奶开始。"],"reply":["Milk goes second.","牛奶第二单。"],"match":["milk","with the milk"]},
        {"line":["Everything after the eggs.","鸡蛋后面都是。"],"reply":["Eggs go first.","鸡蛋第一单。"],"match":["everything","after","eggs","everything after the eggs"]},
        {"line":["From here on.","从这里开始。"],"reply":["Thanks for showing me.","谢谢您指给我。"],"match":["from here on"]}
      ]}},
    {"stage":["Savings","会员"],"pins":[64,61,80],"ask":["Do you have a rewards card?","有积分卡吗？"],"word":"rewards","meaning":"积分奖励","phrase":"look it up","note":"查询账户。","ipa":["rɪˈwɔːrdz","rɪˈwɔːdz"],
      "choices":[
        {"line":["Can I use my phone number?","能用手机号吗？"],"reply":["Enter it here.","在这儿输。"],"match":["use","phone","number","can i use my phone number"]},
        {"line":["Here's the app.","应用里有。"],"reply":["I'll scan it.","我来扫。"],"match":["here's","app","here's the app"]},
        {"line":["No, thanks.","没有，谢谢。"],"reply":["That's fine.","没关系。"],"match":["no","no thanks"]}
      ]},
    {"stage":["Bags","装袋"],"pins":[68,70,69],"ask":["Do you need bags?","需要袋子吗？"],"word":"bags","meaning":"袋子","phrase":"double-bag","note":"套两层袋子。","ipa":["bæɡz"],
      "choices":[
        {"line":["Two paper bags.","两个纸袋。"],"reply":["Of course.","好。"],"match":["two","paper","bags","two paper bags"]},
        {"line":["Could you double-bag the milk?","牛奶套两层袋子好吗？"],"reply":["Sure.","可以。"],"match":["double","bag","milk","could you double bag the milk"]},
        {"line":["I brought my own.","我带了袋子。"],"reply":["Thanks.","谢谢。"],"match":["brought","own","i brought my own"]}
      ]},
    {"stage":["Price","核价"],"pins":[61,80,65],"ask":["Does the total look right?","总价对吗？"],"word":"total","meaning":"总额","phrase":"on sale","note":"特价中。","ipa":["ˈtoʊ.təl","ˈtəʊ.təl"],
      "choices":[
        {"line":["Looks good.","没问题。"],"reply":["Great.","好。"],"match":["looks","good","looks good"]},
        {"line":["The eggs were on sale.","鸡蛋是特价的。"],"reply":["Let me check that.","我核对下。"],"match":["eggs","were","sale","the eggs were on sale"]},
        {"line":["Did the coupon go through?","优惠券用上了吗？"],"reply":["It took two dollars off.","抵了两美元。"],"match":["did","coupon","through","did the coupon go through"]}
      ],
      "variant":{"stage":["Packing","分装"],"branch":1,"pins":[69,70,76],"ask":["How should I pack the rest?","剩下的怎么装？"],"word":"pack","meaning":"装袋","phrase":"on top","note":"放在最上面。","ipa":["pæk"],
      "choices":[
        {"line":["Eggs on top.","鸡蛋放上面。"],"reply":["I'll put them on top.","我会把鸡蛋放上面。"],"match":["eggs","top","eggs on top"]},
        {"line":["Bread separately.","面包单装。"],"reply":["No problem.","没问题。"],"match":["bread","separately","bread separately"]},
        {"line":["I'll bag the rest.","其他我来装。"],"reply":["Thanks.","谢谢。"],"match":["bag","rest","i'll bag the rest"]}
      ]}},
    {"stage":["Payment","付款"],"pins":[62,63,61],"ask":["How are you paying?","怎么付款？"],"word":"paying","meaning":"付款","phrase":"cash back","note":"这里指刷卡结账时顺便取些现金。是否可用要问店员。","ipa":["ˈpeɪ.ɪŋ"],
      "choices":[
        {"line":["Credit, please.","信用卡。"],"reply":["Tap here.","这里感应。"],"match":["credit","credit please"]},
        {"line":["Half cash, half card?","能一半现金一半刷卡吗？"],"reply":["Cash first, please.","先付现金。"],"match":["half","card","half cash half card"]},
        {"line":["Can I get cash back?","能顺便取现金吗？"],"reply":["Check the options on the screen.","看看屏幕上的选项。"],"match":["back","can i get cash back"]}
      ]}
  ]},
  {"id":"farmers","face":[405,117],"role":["Farmer","摊主"],"title":["Buy seasonal produce","认蔬果、问斤价、挑成熟度"],"scale":20,
    "rounds":[
    {"stage":["Produce","认蔬菜"],"pins":[1,11,9],"ask":["Looking for zucchini?","想买西葫芦吗？"],"word":"zucchini","meaning":"西葫芦","phrase":"courgette","note":"是常见英式说法。","ipa":["zuːˈkiː.ni","zuˈkiː.ni"],
      "choices":[
        {"line":["Yes, the small ones.","对，要小的。"],"reply":["These are tender.","这些很嫩。"],"match":["yes","small","ones","yes the small ones"]},
        {"line":["Is that yellow squash?","那是黄西葫芦吗？"],"reply":["Yes, right here.","对，在这儿。"],"match":["yellow","squash","is that yellow squash"]},
        {"line":["What looks good today?","今天什么好？"],"reply":["The corn is sweet.","玉米很甜。"],"match":["looks","good","today","what looks good today"]}
      ]},
    {"stage":["Price","问价"],"pins":[37,1,39],"ask":["These are two dollars a pound. How much would you like?","这些两美元一磅。您要多少？"],"word":"pound","meaning":"磅","phrase":"a pound","note":"每磅。","ipa":["paʊnd"],
      "choices":[
        {"line":["About a pound.","一磅左右。"],"reply":["Let's weigh it.","称称看。"],"match":["about","pound","about a pound"]},
        {"line":["Just these two.","就这两个。"],"reply":["Sure.","好。"],"match":["two","just these two"]},
        {"line":["How much for all three?","三个一共多少？"],"reply":["I'll check the scale.","我称一下。"],"match":["much","three","how much for all three"]}
      ],
      "variant":{"stage":["Corn","玉米"],"branch":2,"pins":[9,19,61],"ask":["We sell corn by the ear. How many?","玉米按根卖。要几根？"],"word":"ear","meaning":"玉米穗","phrase":"an ear of corn","note":"一根玉米。","ipa":["ɪr","ɪə"],
      "choices":[
        {"line":["Four ears.","四根。"],"reply":["Four it is.","四根。"],"match":["four","ears","four ears"]},
        {"line":["Half a dozen.","半打。"],"reply":["Six, got it.","六根。"],"match":["half","dozen","half a dozen"]},
        {"line":["Just one to try.","买一根尝尝。"],"reply":["Here you go.","给您。"],"match":["one","try","just one to try"]}
      ]}},
    {"stage":["Fruit","水果"],"pins":[23,21,25],"ask":["Want to try a peach?","尝尝桃子吗？"],"word":"peach","meaning":"桃子","phrase":"in season","note":"正当季。","ipa":["piːtʃ"],
      "choices":[
        {"line":["Yes, please.","好啊。"],"reply":["Here's a slice.","给您一片。"],"match":["yes","yes please"]},
        {"line":["Are they in season?","现在当季吗？"],"reply":["Right at their peak.","正是最好吃的时候。"],"match":["season","are they in season"]},
        {"line":["I'd prefer apples.","更想要苹果。"],"reply":["Try these.","试试这些。"],"match":["prefer","apples","i'd prefer apples"]}
      ]},
    {"stage":["Ripeness","成熟度"],"pins":[33,23,31],"ask":["How ripe do you like them?","喜欢多熟的？"],"word":"ripe","meaning":"成熟的","phrase":"ready to eat","note":"买来就能吃。","ipa":["raɪp"],
      "choices":[
        {"line":["Ready to eat today.","今天就吃。"],"reply":["These are soft.","这些软了。"],"match":["ready","eat","today","ready to eat today"]},
        {"line":["A bit firm.","稍硬点。"],"reply":["Try this batch.","看看这批。"],"match":["bit","firm","a bit firm"]},
        {"line":["A mix, please.","软硬搭配。"],"reply":["Good idea.","好主意。"],"match":["mix","a mix please"]}
      ],
      "variant":{"stage":["Apples","苹果"],"branch":2,"pins":[21,31,19],"ask":["Sweet or tart?","喜欢甜的还是酸的？"],"word":"tart","meaning":"酸的","phrase":"tart","note":"指水果酸味，也可指果挞。","ipa":["tɑːrt","tɑːt"],
      "choices":[
        {"line":["Sweet and crisp.","又甜又脆。"],"reply":["These are crunchy.","这批很脆。"],"match":["sweet","crisp","sweet and crisp"]},
        {"line":["Tart for baking.","要酸的做烘焙。"],"reply":["These hold their shape.","这些烤后不易散。"],"match":["tart","baking","tart for baking"]},
        {"line":["Two of each.","每种两个。"],"reply":["Four apples.","四个苹果。"],"match":["two","each","two of each"]}
      ]}},
    {"stage":["Bag","装袋"],"pins":[66,69,47],"ask":["Did you bring a bag?","带袋子了吗？"],"word":"bag","meaning":"袋子","phrase":"my own bag","note":"自带袋子可以说 I brought my own bag。","ipa":["bæɡ"],
      "choices":[
        {"line":["Here's my tote.","这是我的布袋。"],"reply":["I'll pack it.","我来装。"],"match":["here's","tote","here's my tote"]},
        {"line":["Can I have a paper bag?","能给纸袋吗？"],"reply":["Of course.","当然。"],"match":["paper","bag","can i have a paper bag"]},
        {"line":["I'll carry them.","我拿着就行。"],"reply":["All right.","好。"],"match":["carry","them","i'll carry them"]}
      ]},
    {"stage":["Pay","结算"],"pins":[70,80,62],"ask":["How would you like to pay?","怎么付？"],"word":"pay","meaning":"付款","phrase":"break a twenty","note":"拿二十美元纸币付款，问对方能否找开。","ipa":["peɪ"],
      "choices":[
        {"line":["Can you break a twenty?","二十美元找得开吗？"],"reply":["Yes, here's your change.","能，这是找零。"],"match":["break","twenty","can you break a twenty"]},
        {"line":["Do you take cards?","能刷卡吗？"],"reply":["Yes, we do.","可以。"],"match":["take","cards","do you take cards"]},
        {"line":["Is exact change okay?","给您正好吗？"],"reply":["Perfect.","正好。"],"match":["exact","change","okay","is exact change okay"]}
      ]}
  ]},
  {"id":"salon","face":[395,87],"role":["Stylist","发型师"],"title":["Get a haircut","描述长度、修层次、照镜确认"],"scale":20,
    "rounds":[
    {"stage":["Booking","预约"],"pins":[62,67,80],"ask":["Do you have an appointment?","有预约吗？"],"word":"appointment","meaning":"预约","phrase":"walk-in","note":"没预约直接到店。","ipa":["əˈpɔɪnt.mənt"],
      "choices":[
        {"line":["Yes, under Kim.","有，姓金。"],"reply":["I see you here.","查到了。"],"match":["yes","under","kim","yes under kim"]},
        {"line":["Do you take walk-ins?","没预约也接吗？"],"reply":["I have time now.","现在有空。"],"match":["take","walk","ins","do you take walk ins"]},
        {"line":["I'm early for my cut.","我来早了。"],"reply":["I can start now.","现在可以开始。"],"match":["i'm","early","cut","i'm early for my cut"]}
      ]},
    {"stage":["Cut","剪法"],"pins":[15,25,27],"ask":["What kind of cut today?","今天怎么剪？"],"word":"cut","meaning":"发型","phrase":"a trim","note":"稍微修剪。","ipa":["kʌt"],
      "choices":[
        {"line":["Just a trim.","稍微修短。"],"reply":["We'll keep the shape.","保持原样。"],"match":["trim","just a trim"]},
        {"line":["I'd like layers.","想剪层次。"],"reply":["Let's talk length.","先说下长度。"],"match":["layers","i'd like layers"]},
        {"line":["Something low-maintenance.","想好打理点。"],"reply":["I have an idea.","我有个想法。"],"match":["something","low","maintenance","something low maintenance"]}
      ],
      "variant":{"stage":["Time","时间"],"branch":1,"pins":[67,69,63],"ask":["How much time do you have?","有多少时间？"],"word":"time","meaning":"时间","phrase":"in a hurry","note":"赶时间时可以说 I’m in a bit of a hurry。","ipa":["taɪm"],
      "choices":[
        {"line":["About half an hour.","半小时左右。"],"reply":["Time for a trim.","够修剪了。"],"match":["about","half","hour","about half an hour"]},
        {"line":["I'm in no hurry.","我不赶时间。"],"reply":["Take a seat.","请坐。"],"match":["i'm","no","hurry","i'm in no hurry"]},
        {"line":["Do we have time for a quick cut?","来得及简单剪一下吗？"],"reply":["Yes, we have time.","可以，来得及。"],"match":["time","quick","cut","do we have time for a quick cut"]}
      ]}},
    {"stage":["Length","长度"],"pins":[27,15,29],"ask":["How much should I take off?","剪掉多少？"],"word":"off","meaning":"剪去","phrase":"take an inch off","note":"剪短一英寸。","ipa":["ɔːf","ɒf"],
      "choices":[
        {"line":["About an inch.","大概一英寸。"],"reply":["Just an inch.","一英寸。"],"match":["about","inch","about an inch"]},
        {"line":["Just the ends.","只修发尾。"],"reply":["I'll keep the length.","保留长度。"],"match":["ends","just the ends"]},
        {"line":["Above my shoulders.","剪到肩膀上方。"],"reply":["Right here.","到这里。"],"match":["above","shoulders","above my shoulders"]}
      ]},
    {"stage":["Shape","造型"],"pins":[25,23,37],"ask":["Would you like layers?","要剪层次吗？"],"word":"layers","meaning":"层次","phrase":"keep it all one length","note":"剪齐。","ipa":["ˈleɪ.ɚz","ˈleɪ.əz"],
      "choices":[
        {"line":["Soft layers, please.","自然一点。"],"reply":["Just a few.","稍微分层。"],"match":["soft","layers","soft layers please"]},
        {"line":["All one length.","剪齐。"],"reply":["No layers.","不分层。"],"match":["one","length","all one length"]},
        {"line":["Around my face only.","只修脸周。"],"reply":["Face-framing layers.","修饰脸型。"],"match":["around","face","only","around my face only"]}
      ],
      "variant":{"stage":["Trim","修剪"],"branch":1,"pins":[15,37,11],"ask":["Any changes around your face?","脸周要修一下吗？"],"word":"changes","meaning":"改动","phrase":"leave it alone","note":"保持原样。","ipa":["ˈtʃeɪn.dʒɪz"],
      "choices":[
        {"line":["Leave it alone.","不用动。"],"reply":["No changes.","保持原样。"],"match":["leave","alone","leave it alone"]},
        {"line":["Just tidy it up.","稍微修整。"],"reply":["Of course.","好。"],"match":["tidy","up","just tidy it up"]},
        {"line":["A little shorter.","短一点。"],"reply":["Just a little.","一点点。"],"match":["little","shorter","a little shorter"]}
      ]}},
    {"stage":["Finish","吹整"],"pins":[35,33,74],"ask":["How should I style it?","怎么吹整？"],"word":"style","meaning":"做造型","phrase":"blow-dry","note":"吹干造型。","ipa":["staɪl"],
      "choices":[
        {"line":["Straight, please.","吹直。"],"reply":["Sure.","好。"],"match":["straight","straight please"]},
        {"line":["Keep the curls.","保留卷度。"],"reply":["We'll keep it natural.","自然卷。"],"match":["keep","curls","keep the curls"]},
        {"line":["Just dry it.","吹干就行。"],"reply":["No problem.","可以。"],"match":["dry","just dry it"]}
      ]},
    {"stage":["Mirror","确认"],"pins":[31,29,13],"ask":["How does the back look?","后面看着怎么样？"],"word":"back","meaning":"后面","phrase":"even it out","note":"修齐。","ipa":["bæk"],
      "choices":[
        {"line":["Looks great.","很好看。"],"reply":["Glad you like it!","喜欢就好！"],"match":["looks","great","looks great"]},
        {"line":["Could you even it out?","能再修齐吗？"],"reply":["I'll fix that.","我来修。"],"match":["even","out","could you even it out"]},
        {"line":["A bit shorter here.","这里再短点。"],"reply":["Right here, sure.","好，就这儿。"],"match":["bit","shorter","a bit shorter here"]}
      ]}
  ]},
  {"id":"laundromat","face":[153,130],"role":["Regular","常客"],"title":["Use a laundromat","换零钱、选洗程、给烘干机加时"],"scale":20,
    "rounds":[
    {"stage":["Washer","机器"],"pins":[1,3,19],"ask":["First time using this washer?","第一次用这台洗衣机？"],"word":"washer","meaning":"洗衣机","phrase":"show me how","note":"请演示一下。","ipa":["ˈwɑː.ʃɚ","ˈwɒʃ.ə"],
      "choices":[
        {"line":["Yes, could you show me how?","是，能教教我吗？"],"reply":["Sure.","当然。"],"match":["yes","show","yes could you show me how"]},
        {"line":["Is this one free?","这台空着吗？"],"reply":["Yes, go ahead.","空着，用吧。"],"match":["one","free","is this one free"]},
        {"line":["It won't start.","开不了机。"],"reply":["Let's have a look.","看看怎么回事。"],"match":["won't","start","it won't start"]}
      ]},
    {"stage":["Payment","付款"],"pins":[61,68,69],"ask":["Need any quarters?","缺二十五美分的硬币吗？"],"word":"quarters","meaning":"二十五美分硬币","phrase":"change","note":"这里指零钱。","ipa":["ˈkwɔːr.tɚz","ˈkwɔː.təz"],
      "choices":[
        {"line":["Where's the change machine?","换零钱机在哪？"],"reply":["By the wall.","靠墙。"],"match":["where's","change","machine","where's the change machine"]},
        {"line":["Can I use a card?","能刷卡吗？"],"reply":["On that machine.","那台可以。"],"match":["use","card","can i use a card"]},
        {"line":["I have enough.","我有够用的。"],"reply":["Great.","好。"],"match":["enough","i have enough"]}
      ],
      "variant":{"stage":["Trouble","故障"],"branch":2,"pins":[11,19,61],"ask":["Is the display on?","显示屏亮吗？"],"word":"display","meaning":"显示屏","phrase":"out of order","note":"机器坏了。","ipa":["dɪˈspleɪ"],
      "choices":[
        {"line":["No, it's blank.","不亮。"],"reply":["Let's find another washer.","换台吧。"],"match":["no","blank","no it's blank"]},
        {"line":["It says out of order.","写着故障。"],"reply":["That one's free.","那台空着。"],"match":["says","out","order","it says out of order"]},
        {"line":["There's an error code.","有错误代码。"],"reply":["Let's ask the attendant.","找工作人员吧。"],"match":["there's","error","code","there's an error code"]}
      ]}},
    {"stage":["Soap","洗衣液"],"pins":[5,35,33],"ask":["Got any detergent?","带洗衣液了吗？"],"word":"detergent","meaning":"洗衣剂","phrase":"a single load","note":"一桶衣物。","ipa":["dɪˈtɝː.dʒənt","dɪˈtɜː.dʒənt"],
      "choices":[
        {"line":["Where can I buy some?","哪里能买？"],"reply":["At the vending machine.","自动售货机。"],"match":["buy","where can i buy some"]},
        {"line":["Yes, where does it go?","有，倒在哪？"],"reply":["Here's the dispenser.","投放盒在这。"],"match":["yes","yes where does it go"]},
        {"line":["I brought pods.","带了洗衣凝珠。"],"reply":["Check the directions on the pack.","看下包装说明。"],"match":["brought","pods","i brought pods"]}
      ]},
    {"stage":["Cycle","洗程"],"pins":[65,19,41],"ask":["Which cycle are you after?","想用哪种程序？"],"word":"cycle","meaning":"洗涤程序","phrase":"delicates","note":"轻柔洗。","ipa":["ˈsaɪ.kəl"],
      "choices":[
        {"line":["The normal cycle.","标准洗。"],"reply":["That's the middle button.","中间那个键。"],"match":["normal","cycle","the normal cycle"]},
        {"line":["Is there a quick wash?","有快洗吗？"],"reply":["That's on the left.","左边那个。"],"match":["quick","wash","is there a quick wash"]},
        {"line":["Where's delicates?","轻柔洗在哪？"],"reply":["Right here.","就在这。"],"match":["where's","delicates","where's delicates"]}
      ],
      "variant":{"stage":["Supplies","购买"],"branch":0,"pins":[35,5,7],"ask":["How many loads are you doing?","要洗几桶？"],"word":"loads","meaning":"洗衣量","phrase":"a load of laundry","note":"一桶衣服。","ipa":["loʊdz","ləʊdz"],
      "choices":[
        {"line":["Just one.","一桶。"],"reply":["Here's a single pack.","这有单次装。"],"match":["just one"]},
        {"line":["Two loads.","两桶。"],"reply":["There's a twin pack.","有两包装。"],"match":["two","loads","two loads"]},
        {"line":["One big load.","一大桶。"],"reply":["Check the pack size.","看看包装用量。"],"match":["big","load","one big load"]}
      ]}},
    {"stage":["Dryer","烘干"],"pins":[21,25,66],"ask":["Need a dryer?","要用烘干机吗？"],"word":"dryer","meaning":"烘干机","phrase":"free","note":"指空着也可指免费。","ipa":["ˈdraɪ.ɚ","ˈdraɪ.ə"],
      "choices":[
        {"line":["Which one's free?","哪台空着？"],"reply":["Number six is available.","六号机空着。"],"match":["which","one's","free","which one's free"]},
        {"line":["Can I add time?","能加时吗？"],"reply":["Use this button.","按这个键。"],"match":["add","time","can i add time"]},
        {"line":["I'll air-dry these.","我准备晾干。"],"reply":["Okay.","好。"],"match":["air","dry","i'll air dry these"]}
      ]},
    {"stage":["Fold","整理"],"pins":[13,27,29],"ask":["Need this cart?","要用这辆推车吗？"],"word":"cart","meaning":"推车","phrase":"be done with","note":"用完。","ipa":["kɑːrt","kɑːt"],
      "choices":[
        {"line":["Are you done with it?","你用完了吗？"],"reply":["All yours.","你用吧。"],"match":["done","are you done with it"]},
        {"line":["Where can I fold things?","在哪儿叠衣服？"],"reply":["On that table.","那张桌子上。"],"match":["where","fold","things","where can i fold things"]},
        {"line":["No, I've got a basket.","不用，我有篮子。"],"reply":["Have a good one!","祝你愉快！"],"match":["no","i've","got","basket","no i've got a basket"]}
      ]}
  ]},
  {"id":"street","face":[158,288],"role":["Cab driver","出租车司机"],"title":["Take a cab downtown","报目的地、指定下车点、付款"],"scale":30,
    "rounds":[
    {"stage":["Ride","叫车"],"pins":[41,64,11,17],"ask":["Need a cab?","要打车吗？"],"word":"cab","meaning":"出租车","phrase":"available","note":"问司机是否空车。","ipa":["kæb"],
      "choices":[
        {"line":["Yes, are you available?","对，您空车吗？"],"reply":["Hop in.","上车吧。"],"match":["yes","available","yes are you available"]},
        {"line":["Can you take two of us?","能坐两人吗？"],"reply":["Plenty of room.","空间够。"],"match":["take","two","us","can you take two of us"]},
        {"line":["Can you help with my bag?","能帮我放下包吗？"],"reply":["Sure, I'll open the trunk.","好，我把后备厢打开。"],"match":["help","bag","can you help with my bag"]}
      ]},
    {"stage":["Address","目的地"],"pins":[17,21,25],"ask":["Where are you headed?","您去哪儿？"],"word":"headed","meaning":"前往","phrase":"head to","note":"前往某地。","ipa":["ˈhed.ɪd"],
      "choices":[
        {"line":["Downtown, please.","去市中心。"],"reply":["Downtown it is.","好的，市中心。"],"match":["downtown","downtown please"]},
        {"line":["The market on Main Street.","主街的市场。"],"reply":["I know it.","我知道。"],"match":["market","main","street","the market on main street"]},
        {"line":["Here's the address.","这是地址。"],"reply":["Got it.","明白。"],"match":["here's","address","here's the address"]}
      ],
      "variant":{"stage":["Bags","行李"],"branch":2,"pins":[71,73,41],"ask":["Which bag goes in the trunk?","哪个包放后备厢？"],"word":"bag","meaning":"包","phrase":"keep with me","note":"随身带着。","ipa":["bæɡ"],
      "choices":[
        {"line":["Just the big one.","只放大的。"],"reply":["I'll take that.","我来拿。"],"match":["big","one","just the big one"]},
        {"line":["Both bags, please.","两个都放。"],"reply":["They're in.","放好了。"],"match":["both","bags","both bags please"]},
        {"line":["Actually, I'll keep it with me.","算了，我随身带。"],"reply":["No problem.","没问题。"],"match":["actually","keep","actually i'll keep it with me"]}
      ]}},
    {"stage":["Route","路线"],"pins":[46,19,13,17],"ask":["Do you have a preferred route?","您有偏好的路线吗？"],"word":"route","meaning":"路线","phrase":"avoid tolls","note":"避开收费路段。","ipa":["ruːt"],
      "choices":[
        {"line":["Whatever's fastest.","最快就行。"],"reply":["I'll check traffic.","我看下路况。"],"match":["whatever's","fastest","whatever's fastest"]},
        {"line":["Can we avoid tolls?","能避开收费路吗？"],"reply":["We'll take local streets.","走市区道路。"],"match":["avoid","tolls","can we avoid tolls"]},
        {"line":["Main Street, please.","走主街。"],"reply":["Sure.","好。"],"match":["main","street","main street please"]}
      ]},
    {"stage":["Timing","用时"],"pins":[41,49,13],"ask":["Are you in a hurry?","赶时间吗？"],"word":"hurry","meaning":"匆忙","phrase":"how long","note":"问路上用时。","ipa":["ˈhɝː.i","ˈhʌr.i"],
      "choices":[
        {"line":["How long will it take?","大概要多久？"],"reply":["About fifteen minutes.","大约十五分钟。"],"match":["long","will","take","how long will it take"]},
        {"line":["I have a meeting at ten.","十点有会。"],"reply":["I'll keep an eye on traffic.","我会注意路况。"],"match":["meeting","ten","i have a meeting at ten"]},
        {"line":["No rush.","不赶时间。"],"reply":["All right.","好。"],"match":["no","rush","no rush"]}
      ],
      "variant":{"stage":["Fare","车费"],"branch":1,"pins":[41,3,17],"ask":["Want an estimate for the local route?","要估一下走市区的费用吗？"],"word":"estimate","meaning":"估价","phrase":"roughly","note":"大约。","ipa":["ˈes.tə.mət","ˈes.tɪ.mət"],
      "choices":[
        {"line":["Roughly how much?","大概多少？"],"reply":["Around twenty dollars.","二十美元左右。"],"match":["roughly","roughly how much"]},
        {"line":["Is that metered?","打表吗？"],"reply":["Yes, the meter is running.","是的，已经打表。"],"match":["metered","is that metered"]},
        {"line":["How much longer will that take?","这样要多花多久？"],"reply":["About five minutes more.","多五分钟左右。"],"match":["longer","will","take","how much longer will that take"]}
      ]}},
    {"stage":["Drop-off","下车"],"pins":[11,21,53],"ask":["Where should I drop you off?","在哪儿下车？"],"word":"drop","meaning":"送下车","phrase":"up ahead","note":"就在前面。","ipa":["drɑːp","drɒp"],
      "choices":[
        {"line":["At the next corner.","下个街角。"],"reply":["I'll pull over there.","我去那里靠边。"],"match":["next","corner","at the next corner"]},
        {"line":["By the coffee shop.","咖啡店旁。"],"reply":["I see it.","看到了。"],"match":["by","coffee","shop","by the coffee shop"]},
        {"line":["Just up ahead, please.","就在前面。"],"reply":["Right here.","就这儿。"],"match":["up","ahead","just up ahead please"]}
      ]},
    {"stage":["Fare","付款"],"pins":[41,64,72],"ask":["How would you like to pay?","怎么付款？"],"word":"pay","meaning":"付款","phrase":"keep the change","note":"不用找零。","ipa":["peɪ"],
      "choices":[
        {"line":["Card, please.","刷卡。"],"reply":["The reader is here.","读卡器在这儿。"],"match":["card","card please"]},
        {"line":["Cash. Keep the change.","现金，不用找了。"],"reply":["Thank you!","谢谢！"],"match":["cash","keep","change","cash keep the change"]},
        {"line":["Can I get a receipt?","能给我收据吗？"],"reply":["Here's your receipt.","给您收据。"],"match":["receipt","can i get a receipt"]}
      ]}
  ]},
  {"id":"airport","face":[74,176],"role":["Check-in agent","值机员"],"title":["Check in for a flight","办理值机、托运行李、确认登机口"],"scale":20,
    "rounds":[
    {"stage":["Flight","航班"],"pins":[21,23,1,49],"ask":["Which flight are you checking in for?","您办哪趟航班的值机？"],"word":"flight","meaning":"航班","phrase":"the flight to","note":"后接目的地。","ipa":["flaɪt"],
      "choices":[
        {"line":["The flight to Boston.","去波士顿的。"],"reply":["Let me look up your flight.","我来查您的航班。"],"match":["flight","boston","the flight to boston"]},
        {"line":["I'm flying to Seattle.","我飞西雅图。"],"reply":["Let's find your booking.","我们查下预订。"],"match":["i'm","flying","seattle","i'm flying to seattle"]},
        {"line":["I have a connection in Denver.","在丹佛转机。"],"reply":["Let's check both flights.","我们查两段航班。"],"match":["connection","denver","i have a connection in denver"]}
      ]},
    {"stage":["Booking","核对"],"pins":[23,25,62],"ask":["Do you have your booking details handy?","您手边有预订信息吗？"],"word":"booking","meaning":"预订","phrase":"have something handy","note":"表示某样东西就在手边，能马上拿出来。","ipa":["ˈbʊk.ɪŋ"],
      "choices":[
        {"line":["Yes, here's the email.","有，这是邮件。"],"reply":["Found it.","查到了。"],"match":["yes","here's","email","yes here's the email"]},
        {"line":["My travel agent booked it. Can I use my passport?","是旅行社订的，能用护照查吗？"],"reply":["I have your details.","查到了信息。"],"match":["travel","agent","booked","use","passport"]},
        {"line":["I have a confirmation number.","我有确认号。"],"reply":["That works too.","也可以。"],"match":["confirmation","number","i have a confirmation number"]}
      ],
      "variant":{"stage":["Connection","转机"],"branch":2,"pins":[1,3,23],"ask":["What's your final destination?","最终目的地是哪儿？"],"word":"destination","meaning":"目的地","phrase":"all the way through","note":"全程直挂。","ipa":["ˌdes.təˈneɪ.ʃən"],
      "choices":[
        {"line":["Portland. Can you check my bag through?","波特兰。行李能直挂吗？"],"reply":["I'll check the routing.","我查下行李路线。"],"match":["portland","check","bag","through","portland can you check my bag through"]},
        {"line":["Chicago, via Denver.","经丹佛到芝加哥。"],"reply":["I see both flights.","看到两段了。"],"match":["chicago","via","denver","chicago via denver"]},
        {"line":["Here's my itinerary.","这是行程单。"],"reply":["Thanks, that helps.","谢谢，很有用。"],"match":["here's","itinerary","here's my itinerary"]}
      ]}},
    {"stage":["Bags","托运"],"pins":[49,27,41,47],"ask":["How many bags are you checking?","要托运几件行李？"],"word":"checking","meaning":"托运","phrase":"carry-on","note":"随身行李。","ipa":["ˈtʃek.ɪŋ"],
      "choices":[
        {"line":["Just this suitcase.","就这个箱子。"],"reply":["One bag.","一件。"],"match":["suitcase","just this suitcase"]},
        {"line":["Two bags.","两件。"],"reply":["One at a time, please.","请逐件放。"],"match":["two","bags","two bags"]},
        {"line":["None. Just a carry-on.","不托运，只有随身行李。"],"reply":["Traveling light!","轻装出行啊！"],"match":["none","carry","none just a carry on"]}
      ]},
    {"stage":["Scale","称重"],"pins":[27,49,45],"ask":["Can you put it on the scale?","能放在秤上吗？"],"word":"scale","meaning":"秤","phrase":"over the limit","note":"超过限额。","ipa":["skeɪl"],
      "choices":[
        {"line":["Is it over the limit?","超重了吗？"],"reply":["It's within the weight limit.","没超过重量限制。"],"match":["over","limit","is it over the limit"]},
        {"line":["Can I move something to my backpack?","能拿点东西放背包吗？"],"reply":["Take your time.","不着急。"],"match":["move","something","backpack","can i move something to my backpack"]},
        {"line":["Could I get a bag tag?","能给我行李牌吗？"],"reply":["Here you go.","给您。"],"match":["bag","tag","could i get a bag tag"]}
      ],
      "variant":{"stage":["Cabin","随身行李"],"branch":2,"pins":[47,51,43],"ask":["Will it fit under the seat?","能放进座椅下面吗？"],"word":"seat","meaning":"座位","phrase":"overhead bin","note":"头顶行李舱。","ipa":["siːt"],
      "choices":[
        {"line":["Yes, it's small.","能，很小。"],"reply":["Great.","好。"],"match":["yes","small","yes it's small"]},
        {"line":["It goes in the overhead bin.","得放头顶行李舱。"],"reply":["Let's check the size.","量下尺寸。"],"match":["goes","overhead","bin","it goes in the overhead bin"]},
        {"line":["Where's the bag sizer?","行李尺寸框在哪？"],"reply":["Next to the counter.","柜台旁边。"],"match":["where's","bag","sizer","where's the bag sizer"]}
      ]}},
    {"stage":["Seat","选座"],"pins":[9,39,21],"ask":["Window or aisle?","靠窗还是过道？"],"word":"aisle","meaning":"过道","phrase":"an aisle seat","note":"靠过道的座位。","ipa":["aɪl"],
      "choices":[
        {"line":["An aisle seat, please.","过道。"],"reply":["I've got one.","有位子。"],"match":["aisle","seat","an aisle seat please"]},
        {"line":["Window if possible.","尽量靠窗。"],"reply":["I'll check.","我查查。"],"match":["window","possible","window if possible"]},
        {"line":["Can we sit together?","能挨着坐吗？"],"reply":["Let me see what's open.","我看看余位。"],"match":["sit","together","can we sit together"]}
      ]},
    {"stage":["Gate","登机"],"pins":[33,1,13],"ask":["Any questions about boarding?","还有登机方面的问题吗？"],"word":"boarding","meaning":"登机","phrase":"boarding time","note":"登机时间。","ipa":["ˈbɔːr.dɪŋ","ˈbɔː.dɪŋ"],
      "choices":[
        {"line":["Which gate is it?","几号登机口？"],"reply":["Gate B fourteen.","B14 登机口。"],"match":["gate","which gate is it"]},
        {"line":["When does boarding start?","几点开始登机？"],"reply":["At nine fifteen.","九点一刻。"],"match":["when","boarding","start","when does boarding start"]},
        {"line":["Which way is security?","安检往哪儿？"],"reply":["Straight ahead, follow the signs.","直走，跟着指示牌。"],"match":["way","security","which way is security"]}
      ]}
  ]},
  {"id":"subway","face":[196,161],"role":["Station agent","地铁站务员"],"title":["Find the right subway line","问方向、购票、换乘、找出口"],"scale":20,
    "rounds":[
    {"stage":["Direction","方向"],"pins":[1,21,23,41],"ask":["Going downtown?","去市中心吗？"],"word":"downtown","meaning":"市中心","phrase":"heading downtown","note":"往市中心走。","ipa":["ˌdaʊnˈtaʊn"],
      "choices":[
        {"line":["Yes, to Central Square.","对，去中央广场。"],"reply":["Take the blue line.","坐蓝线。"],"match":["yes","central","square","yes to central square"]},
        {"line":["No, uptown.","不，往上城。"],"reply":["The other platform.","对面站台。"],"match":["no","uptown","no uptown"]},
        {"line":["I'm trying to get to the museum.","想去博物馆。"],"reply":["You'll need a transfer.","您得换乘。"],"match":["i'm","trying","museum","i'm trying to get to the museum"]}
      ]},
    {"stage":["Fare","车票"],"pins":[21,27,31],"ask":["Have you paid the fare?","付过车费了吗？"],"word":"fare","meaning":"车费","phrase":"single ride","note":"单次乘车。","ipa":["fer","feə"],
      "choices":[
        {"line":["Where can I buy a ticket?","在哪儿买票？"],"reply":["Use that machine.","用那台机器。"],"match":["where","buy","ticket","where can i buy a ticket"]},
        {"line":["Can I tap my phone?","能刷手机吗？"],"reply":["You can tap it here.","手机贴这儿就行。"],"match":["tap","phone","can i tap my phone"]},
        {"line":["I have a pass.","我有通票。"],"reply":["Great.","好。"],"match":["pass","i have a pass"]}
      ],
      "variant":{"stage":["Transfer","换乘"],"branch":2,"pins":[1,9,59],"ask":["Where are you planning to transfer?","准备在哪站换乘？"],"word":"transfer","meaning":"换乘","phrase":"switch lines","note":"换线路。","ipa":["trænsˈfɝː","trænsˈfɜː"],
      "choices":[
        {"line":["Which stop is best?","哪站最方便？"],"reply":["Switch at Central.","中央站换。"],"match":["which","stop","best","which stop is best"]},
        {"line":["Can you show me on the map?","能在图上指出来吗？"],"reply":["Right here at Central.","就在这里，中央站。"],"match":["show","map","can you show me on the map"]},
        {"line":["Is it a long walk?","换乘走得远吗？"],"reply":["Walk across the platform.","去站台对面就行。"],"match":["long","walk","is it a long walk"]}
      ]}},
    {"stage":["Train","车次"],"pins":[41,47,9],"ask":["Local or express?","普通车还是快车？"],"word":"express","meaning":"快车","phrase":"local","note":"每站都停的车。","ipa":["ɪkˈspres"],
      "choices":[
        {"line":["Does the express stop there?","快车停那儿吗？"],"reply":["No, take the local.","不停，坐普通车。"],"match":["express","stop","does the express stop there"]},
        {"line":["I'd rather take the local.","想坐普通车。"],"reply":["Good idea.","行。"],"match":["rather","take","local","i'd rather take the local"]},
        {"line":["Which comes first?","哪趟先来？"],"reply":["The local.","普通车。"],"match":["which","comes","first","which comes first"]}
      ]},
    {"stage":["Platform","站台"],"pins":[9,5,59],"ask":["Can you find the platform?","找得到站台吗？"],"word":"platform","meaning":"站台","phrase":"this side","note":"这一边。","ipa":["ˈplæt.fɔːrm","ˈplæt.fɔːm"],
      "choices":[
        {"line":["Is it this side?","是这边吗？"],"reply":["Yes, this side.","对。"],"match":["side","is it this side"]},
        {"line":["Where's the elevator?","直梯在哪？"],"reply":["Past the escalator.","扶梯那头。"],"match":["where's","elevator","where's the elevator"]},
        {"line":["Could you point the way?","能指个方向吗？"],"reply":["Follow the arrows.","跟箭头走。"],"match":["point","way","could you point the way"]}
      ],
      "variant":{"stage":["Stops","停靠"],"branch":0,"pins":[41,45,3],"ask":["Want to know how many stops?","想知道有几站吗？"],"word":"stops","meaning":"站数","phrase":"get off","note":"下车。","ipa":["stɑːps","stɒps"],
      "choices":[
        {"line":["Where do I get off?","我在哪下？"],"reply":["After three stops.","坐三站。"],"match":["where","off","where do i get off"]},
        {"line":["Is my stop announced?","会报站吗？"],"reply":["Yes, listen for it.","会，注意听。"],"match":["stop","announced","is my stop announced"]},
        {"line":["Can I check on my phone?","手机能查吗？"],"reply":["Here's the route map.","这是线路图。"],"match":["check","phone","can i check on my phone"]}
      ]}},
    {"stage":["Timing","等车"],"pins":[3,9,41],"ask":["Need the next train's arrival time?","要查下一班到站时间吗？"],"word":"arrival","meaning":"到达","phrase":"due","note":"预计到达。","ipa":["əˈraɪ.vəl"],
      "choices":[
        {"line":["When's it due?","几点到？"],"reply":["In four minutes.","四分钟后。"],"match":["when's","due","when's it due"]},
        {"line":["Is it delayed?","延误了吗？"],"reply":["A few minutes.","晚了几分钟。"],"match":["delayed","is it delayed"]},
        {"line":["How often do trains run?","多久一班？"],"reply":["Every ten minutes.","每十分钟。"],"match":["often","trains","run","how often do trains run"]}
      ]},
    {"stage":["Exit","出口"],"pins":[59,5,1],"ask":["Do you know which exit to take?","知道走哪个出口吗？"],"word":"exit","meaning":"出口","phrase":"come out","note":"出来后到达。","ipa":["ˈeɡ.zɪt"],
      "choices":[
        {"line":["Which one leads to Main Street?","哪个通主街？"],"reply":["The north exit.","北口。"],"match":["which","one","leads","main","street"]},
        {"line":["Is there a step-free exit?","有无台阶出口吗？"],"reply":["Follow the elevator signs.","跟电梯标志走。"],"match":["step","free","exit","is there a step free exit"]},
        {"line":["Yes, thanks for your help.","知道，谢谢您。"],"reply":["You're welcome!","不客气！"],"match":["yes","help","yes thanks for your help"]}
      ]}
  ]},
  {"id":"station","face":[59,206],"role":["Ticket agent","售票员"],"title":["Catch an intercity train","购买车票、换乘、找站台"],"scale":20,
    "rounds":[
    {"stage":["Ticket","购票"],"pins":[27,21,23],"ask":["Where are you traveling to?","去哪里？"],"word":"traveling","meaning":"出行","phrase":"next train","note":"下一趟车。","ipa":["ˈtræv.ə.lɪŋ"],
      "choices":[
        {"line":["Boston, please.","波士顿。"],"reply":["I'll check departures.","我查一下发车时间。"],"match":["boston","boston please"]},
        {"line":["The next train to Chicago.","下一趟芝加哥的车。"],"reply":["Let's see what's available.","看看余票。"],"match":["next","train","chicago","the next train to chicago"]},
        {"line":["I'd like to change my ticket.","我想改票。"],"reply":["Let me see your booking.","请给我看下订单。"],"match":["change","ticket","i'd like to change my ticket"]}
      ]},
    {"stage":["Trip","行程"],"pins":[21,25,27],"ask":["One way or round trip?","单程还是往返？"],"word":"round trip","meaning":"往返","phrase":"one way","note":"单程。","ipa":["ˈraʊnd trɪp"],
      "choices":[
        {"line":["One way, please.","单程。"],"reply":["One way.","好的，单程。"],"match":["one","way","one way please"]},
        {"line":["Round trip, back on Friday.","往返，周五回。"],"reply":["Friday return.","周五返程。"],"match":["round","trip","back","friday","round trip back on friday"]},
        {"line":["Is the return flexible?","回程日期能改吗？"],"reply":["Let's compare fares.","比较一下票种。"],"match":["return","flexible","is the return flexible"]}
      ],
      "variant":{"stage":["Changes","改签"],"branch":2,"pins":[27,75,41],"ask":["What would you like to change?","想改哪里？"],"word":"change","meaning":"更改","phrase":"move it up","note":"把时间提前。","ipa":["tʃeɪndʒ"],
      "choices":[
        {"line":["Can I move it up a day?","能提前一天吗？"],"reply":["I'll check availability.","我查查余票。"],"match":["move","up","day","can i move it up a day"]},
        {"line":["A later train today.","换今天晚点的车。"],"reply":["Let's check times.","我们看一下时间。"],"match":["later","train","today","a later train today"]},
        {"line":["Just the return leg.","只改回程。"],"reply":["I'll pull up the return ticket.","我调出回程票。"],"match":["return","leg","just the return leg"]}
      ]}},
    {"stage":["Service","车次"],"pins":[21,23,1],"ask":["Do you need a direct train?","需要直达列车吗？"],"word":"direct","meaning":"直达的","phrase":"no transfers","note":"不用换车。","ipa":["dəˈrekt"],
      "choices":[
        {"line":["Yes, no transfers.","对，不换车。"],"reply":["There's one at noon.","中午有一班。"],"match":["yes","no","transfers","yes no transfers"]},
        {"line":["One change is fine.","换一次可以。"],"reply":["That gives us more options.","可选的就多了。"],"match":["one","change","fine","one change is fine"]},
        {"line":["What's the cheapest fare?","最便宜的票多少钱？"],"reply":["The evening fare is thirty dollars.","晚班三十美元。"],"match":["cheapest","fare","what's the cheapest fare"]}
      ]},
    {"stage":["Seats","座位"],"pins":[5,15,17],"ask":["Any seat preference?","座位有偏好吗？"],"word":"preference","meaning":"偏好","phrase":"facing forward","note":"面向行驶方向。","ipa":["ˈpref.ə.rəns"],
      "choices":[
        {"line":["Facing forward, please.","面向前方。"],"reply":["I'll check the seat map.","我看下座位图。"],"match":["facing","forward","facing forward please"]},
        {"line":["A quiet car if possible.","尽量在静音车厢。"],"reply":["I'll look for one.","我找找。"],"match":["quiet","car","possible","a quiet car if possible"]},
        {"line":["Anything by a window.","靠窗就好。"],"reply":["Window seat, got it.","靠窗，知道了。"],"match":["anything","by","window","anything by a window"]}
      ],
      "variant":{"stage":["Transfer","换车"],"branch":1,"pins":[21,25,13],"ask":["Do you need the connection details?","需要换车信息吗？"],"word":"connection","meaning":"接续车次","phrase":"make the connection","note":"赶上下一程。","ipa":["kəˈnek.ʃən"],
      "choices":[
        {"line":["How much time do I have?","有多久换车？"],"reply":["Twenty minutes.","二十分钟。"],"match":["much","time","how much time do i have"]},
        {"line":["Same platform?","同一个站台吗？"],"reply":["It's across the way.","就在对面。"],"match":["same","platform","same platform"]},
        {"line":["What if I miss it?","错过怎么办？"],"reply":["Come see the station staff.","请找车站工作人员。"],"match":["miss","what if i miss it"]}
      ]}},
    {"stage":["Ticketing","取票"],"pins":[27,75,31],"ask":["How would you like your ticket?","您要哪种车票？"],"word":"ticket","meaning":"车票","phrase":"paper ticket","note":"纸质票。","ipa":["ˈtɪk.ɪt"],
      "choices":[
        {"line":["Could you print it?","能打印吗？"],"reply":["Here you are.","给您。"],"match":["print","could you print it"]},
        {"line":["I'll use my phone.","我用手机。"],"reply":["Here's your code.","这是您的码。"],"match":["use","phone","i'll use my phone"]},
        {"line":["Can you email it?","能发邮件吗？"],"reply":["I'll send it now.","我现在发。"],"match":["email","can you email it"]}
      ]},
    {"stage":["Track","股道"],"pins":[25,13,21],"ask":["Know where to board?","知道在哪上车吗？"],"word":"board","meaning":"上车","phrase":"track","note":"车站广播里，track 是股道，platform 是站台。","ipa":["bɔːrd","bɔːd"],
      "choices":[
        {"line":["Which track?","几号股道？"],"reply":["Track four.","四号。"],"match":["which","track","which track"]},
        {"line":["Where's the departure board?","发车屏在哪？"],"reply":["Above the ticket windows.","售票窗口上方。"],"match":["where's","departure","board","where's the departure board"]},
        {"line":["Can I get a luggage cart?","哪里能拿行李车？"],"reply":["Beside the entrance.","入口旁。"],"match":["luggage","cart","can i get a luggage cart"]}
      ]}
  ]},
  {"id":"hotel","face":[833,145],"role":["Receptionist","前台接待"],"title":["Check in at a hotel","办理入住、寄存行李、问清押金"],"scale":20,
    "rounds":[
    {"stage":["Arrival","抵达"],"pins":[1,3,5,45],"ask":["Good afternoon. Checking in?","下午好，来入住吗？"],"word":"Checking in","meaning":"办理入住","phrase":"check in","note":"登记入住。","ipa":["ˌtʃek.ɪŋ ˈɪn"],
      "choices":[
        {"line":["Yes, under Park.","对，姓朴。"],"reply":["Welcome. Let's confirm your room type.","欢迎，我们核对下房型。"],"match":["yes","under","park","yes under park"]},
        {"line":["Do you have a room tonight?","今晚有空房吗？"],"reply":["We have a few.","还有几间。"],"match":["room","tonight","do you have a room tonight"]},
        {"line":["Can I check in early?","能提前入住吗？"],"reply":["Your room isn't ready yet.","房间还没好。"],"match":["check","early","can i check in early"]}
      ]},
    {"stage":["Room","房型"],"pins":[7,15,1],"ask":["What type of room would you like?","想要哪种房型？"],"word":"room","meaning":"客房","phrase":"twin beds","note":"两张单人床。","ipa":["ruːm"],
      "choices":[
        {"line":["One king bed.","一张特大床。"],"reply":["I'll check.","我查一下。"],"match":["one","king","bed","one king bed"]},
        {"line":["Two separate beds.","两张分开的床。"],"reply":["We have twins.","有双床房。"],"match":["two","separate","beds","two separate beds"]},
        {"line":["A quiet room, please.","安静点的房间。"],"reply":["I'll try the back.","看看后面的房间。"],"match":["quiet","room","a quiet room please"]}
      ],
      "variant":{"stage":["Storage","寄存"],"branch":2,"pins":[41,45,47],"ask":["Shall we store your luggage?","需要寄存行李吗？"],"word":"luggage","meaning":"行李","phrase":"leave my bags","note":"寄放行李。","ipa":["ˈlʌɡ.ɪdʒ"],
      "choices":[
        {"line":["Can I leave both bags?","两个都能存吗？"],"reply":["Here's your claim ticket.","给您取物牌。"],"match":["leave","both","bags","can i leave both bags"]},
        {"line":["Just the suitcase.","只存行李箱。"],"reply":["I'll tag it.","我给它挂牌。"],"match":["suitcase","just the suitcase"]},
        {"line":["I'll keep it with me.","我自己拿着。"],"reply":["You can wait in the lobby.","可以在大堂等。"],"match":["keep","i'll keep it with me"]}
      ]}},
    {"stage":["Details","信息"],"pins":[7,9,15],"ask":["Could you check the dates here?","能核对一下日期吗？"],"word":"dates","meaning":"日期","phrase":"through Friday","note":"一直到周五。","ipa":["deɪts"],
      "choices":[
        {"line":["Two nights, correct.","两晚，没错。"],"reply":["Two nights, confirmed.","两晚，确认好了。"],"match":["two","nights","correct","two nights correct"]},
        {"line":["I'm leaving on Sunday.","我周日离开。"],"reply":["I'll update that.","我更正一下。"],"match":["i'm","leaving","sunday","i'm leaving on sunday"]},
        {"line":["Can I extend my stay?","能续住吗？"],"reply":["Let's check availability.","我查下有没有房。"],"match":["extend","stay","can i extend my stay"]}
      ]},
    {"stage":["Deposit","押金"],"pins":[3,7,15],"ask":["Any questions about the deposit?","押金有什么疑问吗？"],"word":"deposit","meaning":"押金","phrase":"a hold","note":"银行卡预授权。","ipa":["dəˈpɑː.zɪt","dəˈpɒz.ɪt"],
      "choices":[
        {"line":["How much is it?","金额多少？"],"reply":["Fifty dollars for this stay.","这次五十美元。"],"match":["much","how much is it"]},
        {"line":["Is it a charge or a hold?","直接扣款还是预授权？"],"reply":["A temporary hold.","临时预授权。"],"match":["charge","hold","is it a charge or a hold"]},
        {"line":["When is it released?","何时解除？"],"reply":["I'll check the timing.","我帮您查时间。"],"match":["when","released","when is it released"]}
      ],
      "variant":{"stage":["Extension","续住"],"branch":2,"pins":[15,17,19],"ask":["How many extra nights?","想多住几晚？"],"word":"nights","meaning":"晚数","phrase":"one more night","note":"再住一晚。","ipa":["naɪts"],
      "choices":[
        {"line":["One more night.","一晚。"],"reply":["That works.","可以。"],"match":["one","more","night","one more night"]},
        {"line":["Two if possible.","最好两晚。"],"reply":["We have room.","还有房。"],"match":["two","possible","two if possible"]},
        {"line":["Would the rate change?","房价会变吗？"],"reply":["I'll check the new rate.","我查新价格。"],"match":["rate","change","would the rate change"]}
      ]}},
    {"stage":["Key","房卡"],"pins":[1,3,35],"ask":["How many key cards do you need?","要几张房卡？"],"word":"key cards","meaning":"房卡","phrase":"a spare","note":"备用的。","ipa":["ˈkiː kɑːrdz","ˈkiː kɑːdz"],
      "choices":[
        {"line":["Just one.","一张。"],"reply":["Here you go.","给您。"],"match":["one","just one"]},
        {"line":["Two, please.","两张。"],"reply":["Here you go, two keys.","两张房卡给您。"],"match":["two","two please"]},
        {"line":["Could I have a spare?","能多给一张吗？"],"reply":["Certainly.","当然。"],"match":["spare","could i have a spare"]}
      ]},
    {"stage":["Amenities","服务"],"pins":[35,71,73],"ask":["Anything else before you head upstairs?","上楼前还有什么问题吗？"],"word":"upstairs","meaning":"楼上","phrase":"included in the rate","note":"房价包含。","ipa":["ˌʌpˈsterz","ˌʌpˈsteəz"],
      "choices":[
        {"line":["Is breakfast included?","含早吗？"],"reply":["Yes, from seven to ten.","含早，七点到十点。"],"match":["breakfast","included","is breakfast included"]},
        {"line":["Where are the elevators?","电梯在哪？"],"reply":["Past the stairs.","楼梯那边。"],"match":["where","elevators","where are the elevators"]},
        {"line":["What time is checkout?","几点退房？"],"reply":["By eleven.","十一点前。"],"match":["time","checkout","what time is checkout"]}
      ]}
  ]},
  {"id":"fuel","face":[510,176],"role":["Clerk","加油站店员"],"title":["Pay for gas","报泵号、预付、处理扣款"],"scale":26,
    "rounds":[
    {"stage":["Pump","泵号"],"pins":[1,21,41],"ask":["Which pump are you at?","在几号泵？"],"word":"pump","meaning":"加油泵","phrase":"on pump four","note":"在四号泵。","ipa":["pʌmp"],
      "choices":[
        {"line":["Pump four, please.","四号泵。"],"reply":["Number four.","四号。"],"match":["pump","four","pump four please"]},
        {"line":["The one by the blue car.","蓝车旁边那个。"],"reply":["That's number four.","那是四号。"],"match":["one","by","blue","car","the one by the blue car"]},
        {"line":["The card reader wouldn't work.","读卡器刷不了。"],"reply":["You can pay inside.","可以进店付。"],"match":["card","reader","wouldn't","work","the card reader wouldn't work"]}
      ]},
    {"stage":["Amount","金额"],"pins":[1,3,57],"ask":["How much would you like?","要加多少钱？"],"word":"much","meaning":"多少","phrase":"twenty on four","note":"四号泵加二十美元。","ipa":["mʌtʃ"],
      "choices":[
        {"line":["Twenty on four.","四号泵二十美元。"],"reply":["Twenty dollars.","二十美元。"],"match":["twenty","four","twenty on four"]},
        {"line":["Forty, please.","四十美元。"],"reply":["Forty it is.","四十美元。"],"match":["forty","forty please"]},
        {"line":["Can I fill it up?","能加满吗？"],"reply":["Let's set a limit.","咱们先设个上限。"],"match":["fill","up","can i fill it up"]}
      ],
      "variant":{"stage":["Card","刷卡问题"],"branch":2,"pins":[3,1,57],"ask":["What message did you get?","屏幕提示什么？"],"word":"message","meaning":"提示","phrase":"see cashier","note":"机器提示到收银台处理。","ipa":["ˈmes.ɪdʒ"],
      "choices":[
        {"line":["It said see cashier.","提示找收银员。"],"reply":["You're in the right place.","就在这儿办。"],"match":["said","see","cashier","it said see cashier"]},
        {"line":["It asked for a ZIP code.","要我填邮编。"],"reply":["Let's try the register.","试试店里的收银机。"],"match":["asked","zip","code","it asked for a zip code"]},
        {"line":["It declined my card.","交易被拒了。"],"reply":["We can try a different card.","我们可以试试另一张卡。"],"match":["declined","card","it declined my card"]}
      ]}},
    {"stage":["Grade","标号"],"pins":[5,7,1],"ask":["Which grade of gas would you like?","您要哪种标号的汽油？"],"word":"grade","meaning":"燃油标号","phrase":"regular","note":"普通标号汽油。","ipa":["ɡreɪd"],
      "choices":[
        {"line":["Regular, please.","普通汽油。"],"reply":["Regular.","好的。"],"match":["regular","regular please"]},
        {"line":["What's the premium price?","高标号多少钱？"],"reply":["It's on the sign.","看价格牌。"],"match":["premium","price","what's the premium price"]},
        {"line":["I'll check the rental agreement.","我先查租车合同。"],"reply":["Take your time.","不急。"],"match":["check","rental","agreement","i'll check the rental agreement"]}
      ]},
    {"stage":["Payment","支付"],"pins":[57,41,3],"ask":["Paying by card?","刷卡付款吗？"],"word":"card","meaning":"银行卡","phrase":"prepay","note":"预付。","ipa":["kɑːrd","kɑːd"],
      "choices":[
        {"line":["Yes, can I tap?","能感应付款吗？"],"reply":["Right here.","在这里。"],"match":["yes","tap","yes can i tap"]},
        {"line":["I'll pay cash.","我付现金。"],"reply":["Sure.","好的。"],"match":["pay","cash","i'll pay cash"]},
        {"line":["How does prepay work?","怎么预付？"],"reply":["I'll explain the options.","我给您讲讲。"],"match":["prepay","work","how does prepay work"]}
      ],
      "variant":{"stage":["Price","价格"],"branch":1,"pins":[7,5,11],"ask":["Can you see the price per gallon on the sign?","看见标牌上每加仑的价格了吗？"],"word":"gallon","meaning":"加仑","phrase":"per gallon","note":"每加仑。","ipa":["ˈɡæl.ən"],
      "choices":[
        {"line":["Is that the cash price?","这是现金价吗？"],"reply":["Yes, that's the cash rate.","对，是现金价。"],"match":["cash","is that the cash price"]},
        {"line":["Where's the card price?","刷卡价在哪？"],"reply":["On the next line.","下一行。"],"match":["where's","card","where's the card price"]},
        {"line":["I see it now.","现在看到了。"],"reply":["Great.","好。"],"match":["see","now","i see it now"]}
      ]}},
    {"stage":["Balance","余款"],"pins":[57,1,21],"ask":["Questions about the total?","总金额有疑问吗？"],"word":"total","meaning":"总金额","phrase":"unused amount","note":"没用完的金额。","ipa":["ˈtoʊ.təl","ˈtəʊ.təl"],
      "choices":[
        {"line":["What if I use less?","没加够金额怎么办？"],"reply":["We'll check the final amount.","我们会核对实付金额。"],"match":["use","less","what if i use less"]},
        {"line":["Can I see the breakdown?","能看明细吗？"],"reply":["I'll print it.","我打印一下。"],"match":["see","breakdown","can i see the breakdown"]},
        {"line":["No, that's clear.","没有，明白了。"],"reply":["Great.","好。"],"match":["no","clear","no that's clear"]}
      ]},
    {"stage":["Receipt","拿收据"],"pins":[57,41,49],"ask":["Do you need a receipt?","要收据吗？"],"word":"receipt","meaning":"收据","phrase":"itemized","note":"列出明细的。","ipa":["rɪˈsiːt"],
      "choices":[
        {"line":["Yes, itemized please.","要明细。"],"reply":["Here you go.","给您。"],"match":["yes","itemized","yes itemized please"]},
        {"line":["Just for the gas.","只要油费的。"],"reply":["I'll separate it.","我单独打印。"],"match":["gas","just for the gas"]},
        {"line":["No thanks.","不用了。"],"reply":["Have a good trip!","一路顺风！"],"match":["no","no thanks"]}
      ]}
  ]},
  {"id":"parking","face":[87,270],"role":["Attendant","停车场管理员"],"title":["Park and pay","找车位、验证停车票、处理出场问题"],"scale":20,
    "rounds":[
    {"stage":["Entry","入口"],"pins":[49,15,13],"ask":["Looking for a spot?","找车位吗？"],"word":"spot","meaning":"车位","phrase":"parking spot","note":"停车位。","ipa":["spɑːt","spɒt"],
      "choices":[
        {"line":["Yes, near the entrance.","是的，想离入口近点。"],"reply":["Try the first row.","看看第一排。"],"match":["yes","near","entrance","yes near the entrance"]},
        {"line":["Is there covered parking?","有带顶车位吗？"],"reply":["At the back.","在后面。"],"match":["covered","parking","is there covered parking"]},
        {"line":["I need a charging spot.","需要充电车位。"],"reply":["There are charging spots on the right.","充电车位在右侧。"],"match":["charging","spot","i need a charging spot"]}
      ]},
    {"stage":["Time","时长"],"pins":[41,47,49],"ask":["How long will you be parking?","打算停多久？"],"word":"parking","meaning":"停车","phrase":"a couple of hours","note":"两个小时左右。","ipa":["ˈpɑːr.kɪŋ","ˈpɑː.kɪŋ"],
      "choices":[
        {"line":["About two hours.","大约两小时。"],"reply":["Okay.","好。"],"match":["about","two","hours","about two hours"]},
        {"line":["All day.","一整天。"],"reply":["We have a day rate.","有日封顶价。"],"match":["day","all day"]},
        {"line":["Just picking someone up.","只是来接人。"],"reply":["There's a pickup zone.","那边有接客区。"],"match":["picking","someone","up","just picking someone up"]}
      ],
      "variant":{"stage":["Charging","充电"],"branch":2,"pins":[55,25,13],"ask":["Did you find the charger?","找到充电桩了吗？"],"word":"charger","meaning":"充电设备","phrase":"in use","note":"正在使用。","ipa":["ˈtʃɑːr.dʒɚ","ˈtʃɑː.dʒə"],
      "choices":[
        {"line":["It's in use.","有人在用。"],"reply":["There's another behind it.","后面还有一个。"],"match":["use","it's in use"]},
        {"line":["Is charging extra?","充电另收费吗？"],"reply":["It's billed separately.","单独计费。"],"match":["charging","extra","is charging extra"]},
        {"line":["Yes, thanks.","找到了，谢谢。"],"reply":["Great.","好。"],"match":["yes","yes thanks"]}
      ]}},
    {"stage":["Ticket","取票"],"pins":[47,49,41],"ask":["Did you get a ticket on the way in?","进场时取票了吗？"],"word":"ticket","meaning":"停车票","phrase":"validate parking","note":"指商家为停车票做验证，以便减免停车费。","ipa":["ˈtɪk.ɪt"],
      "choices":[
        {"line":["Yes, here it is.","取了，在这里。"],"reply":["Keep it handy.","请放在手边。"],"match":["yes","yes here it is"]},
        {"line":["I lost it.","弄丢了。"],"reply":["Let's look up your car.","我们查一下车辆。"],"match":["lost","i lost it"]},
        {"line":["The machine didn't print one.","机器没出票。"],"reply":["The machine will show the total.","机器上会显示费用。"],"match":["machine","didn't","print","one","the machine didn't print one"]}
      ]},
    {"stage":["Validation","减免"],"pins":[47,67,61],"ask":["Did you get your parking validated?","办停车减免了吗？"],"word":"validated","meaning":"已验证减免","phrase":"validate parking","note":"商家验证停车优惠。","ipa":["ˈvæl.ə.deɪ.tɪd"],
      "choices":[
        {"line":["Does the market validate?","超市能办吗？"],"reply":["Ask at customer service.","去问服务台。"],"match":["market","validate","does the market validate"]},
        {"line":["Here's my store receipt.","这是购物小票。"],"reply":["Let me scan it.","我扫一下。"],"match":["here's","store","receipt","here's my store receipt"]},
        {"line":["No, how much is it?","没有，多少钱？"],"reply":["I'll check the time.","我查一下时长。"],"match":["no","much","no how much is it"]}
      ],
      "variant":{"stage":["Locate","找车"],"branch":1,"pins":[23,25,21],"ask":["What did you drive in?","您开了什么车来？"],"word":"drive","meaning":"驾驶","phrase":"license plate","note":"车牌。","ipa":["draɪv"],
      "choices":[
        {"line":["A blue SUV.","蓝色越野车。"],"reply":["I see it.","找到了。"],"match":["blue","suv","a blue suv"]},
        {"line":["Here's my plate number.","这是车牌号。"],"reply":["That helps.","这就好查了。"],"match":["here's","plate","number","here's my plate number"]},
        {"line":["It's a rental. I'll check.","是租的车，我查一下。"],"reply":["Take your time.","不急。"],"match":["rental","check","it's a rental i'll check"]}
      ]}},
    {"stage":["Pay","付费"],"pins":[59,45,41],"ask":["Ready to pay?","准备付款吗？"],"word":"pay","meaning":"付款","phrase":"pay station","note":"自助缴费机。","ipa":["peɪ"],
      "choices":[
        {"line":["Can I use this card?","能用这张卡吗？"],"reply":["Try the reader.","试试读卡器。"],"match":["use","card","can i use this card"]},
        {"line":["Where's the pay station?","缴费机在哪？"],"reply":["Beside the booth.","岗亭旁边。"],"match":["where's","pay","station","where's the pay station"]},
        {"line":["Is cash accepted?","收现金吗？"],"reply":["At the booth, yes.","岗亭收。"],"match":["cash","accepted","is cash accepted"]}
      ]},
    {"stage":["Exit","出场"],"pins":[9,49,15],"ask":["Need help at the exit?","出场需要帮忙吗？"],"word":"exit","meaning":"出口","phrase":"won't go up","note":"道闸抬不起来。","ipa":["ˈeɡ.zɪt"],
      "choices":[
        {"line":["The gate won't go up.","闸杆不抬。"],"reply":["Let me check the ticket.","我查一下票。"],"match":["gate","won't","up","the gate won't go up"]},
        {"line":["Which way is the exit?","出口往哪走？"],"reply":["Follow the arrows.","跟着箭头走。"],"match":["which","way","exit","which way is the exit"]},
        {"line":["It's working now, thanks.","现在好了，谢谢。"],"reply":["Have a good day!","祝您愉快！"],"match":["working","now","it's working now thanks"]}
      ]}
  ]},
  {"id":"hospital","face":[816,158],"role":["Receptionist","接待员"],"title":["Check in at a hospital","挂号、找科室、请求口译"],"scale":20,
    "rounds":[
    {"stage":["Arrival","来意"],"pins":[21,1,59,29],"ask":["How can I help you today?","今天来办什么？"],"word":"today","meaning":"今天","phrase":"check in","note":"到院报到。","ipa":["təˈdeɪ"],
      "choices":[
        {"line":["I'm here for an appointment.","我有预约。"],"reply":["Let's check you in.","来办报到。"],"match":["i'm","i'm here for an appointment"]},
        {"line":["I need to reschedule.","我想改期。"],"reply":["Let's find the original appointment.","先查原来的预约。"],"match":["reschedule","i need to reschedule"]},
        {"line":["I have a referral. Can I make an appointment?","我有转诊单，能预约看病吗？"],"reply":["Let's check our openings.","我查一下空余时段。"],"match":["referral","make","i have a referral can i make an appointment"]}
      ]},
    {"stage":["Visit","核对预约"],"pins":[59,21,31],"ask":["What time was your appointment for?","您约的是几点？"],"word":"time","meaning":"时间","phrase":"for ten","note":"约在十点。","ipa":["taɪm"],
      "choices":[
        {"line":["Ten fifteen.","十点一刻。"],"reply":["I see it.","找到了。"],"match":["ten","fifteen","ten fifteen"]},
        {"line":["I thought it was at noon.","我记得是中午。"],"reply":["Let me check the schedule.","我核对下日程。"],"match":["thought","was","noon","i thought it was at noon"]},
        {"line":["Could you look it up?","能帮我查吗？"],"reply":["Sure.","可以。"],"match":["look","up","could you look it up"]}
      ],
      "variant":{"stage":["Scheduling","预约时间"],"branch":2,"pins":[59,29,31,21],"ask":["When would you like to come in for your appointment?","您想约什么时候来？"],"word":"appointment","meaning":"预约","phrase":"earliest opening","note":"指最早可预约的空余时段。","ipa":["əˈpɔɪnt.mənt"],
      "choices":[
        {"line":["What's your earliest opening?","最早能约到什么时候？"],"reply":["We have a cancellation this afternoon.","今天下午刚有人取消预约。"],"match":["earliest","opening","what's your earliest opening"]},
        {"line":["Do you have anything this week?","这周还有空位吗？"],"reply":["Friday morning is available.","周五上午有空位。"],"match":["anything","week","do you have anything this week"]},
        {"line":["Could you put me on the cancellation list?","有人取消预约时能通知我吗？"],"reply":["Yes, I'll add your name.","好，我把您加到候补名单。"],"match":["put","cancellation","list","could you put me on the cancellation list"]}
      ]}},
    {"stage":["Forms","登记"],"pins":[31,27,33],"ask":["Do you need help with the forms?","填表需要帮助吗？"],"word":"forms","meaning":"表格","phrase":"go over","note":"一起过一遍。","ipa":["fɔːrmz","fɔːmz"],
      "choices":[
        {"line":["Which sections do I fill out?","我要填哪几栏？"],"reply":["The highlighted ones.","标出的几栏。"],"match":["which","sections","fill","out","which sections do i fill out"]},
        {"line":["Can I get an interpreter?","能请口译员吗？"],"reply":["I'll arrange that.","我来安排。"],"match":["interpreter","can i get an interpreter"]},
        {"line":["I finished them online.","我在网上填好了。"],"reply":["Let me confirm.","我确认一下。"],"match":["finished","them","online","i finished them online"]}
      ]},
    {"stage":["Route","找科室"],"pins":[9,7,3],"ask":["Do you need directions for your visit?","需要我指一下就诊路线吗？"],"word":"directions","meaning":"路线","phrase":"which way","note":"问往哪边走。","ipa":["dəˈrek.ʃənz","daɪˈrek.ʃənz"],
      "choices":[
        {"line":["Which floor is it on?","在几楼？"],"reply":["The second floor.","二楼。"],"match":["which","floor","which floor is it on"]},
        {"line":["Is there a map?","有地图吗？"],"reply":["Here's one.","给您。"],"match":["map","is there a map"]},
        {"line":["Where's the elevator?","电梯在哪？"],"reply":["Behind the desk.","服务台后面。"],"match":["where's","elevator","where's the elevator"]}
      ],
      "variant":{"stage":["Language","口译"],"branch":1,"pins":[1,21,25],"ask":["Which language would you prefer?","您想用哪种语言？"],"word":"language","meaning":"语言","phrase":"Mandarin","note":"指普通话。","ipa":["ˈlæŋ.ɡwɪdʒ"],
      "choices":[
        {"line":["Mandarin, please.","请用普通话。"],"reply":["I'll request Mandarin.","我来申请普通话口译。"],"match":["mandarin","mandarin please"]},
        {"line":["Cantonese, please.","粤语。"],"reply":["I'll check availability.","我问问有没有。"],"match":["cantonese","cantonese please"]},
        {"line":["Can someone join by phone?","可以电话口译吗？"],"reply":["I'll ask the team.","我帮您问。"],"match":["someone","join","by","phone","can someone join by phone"]}
      ]}},
    {"stage":["Waiting","等候"],"pins":[65,61,62],"ask":["Would you like to use the waiting area while I finish the paperwork?","我处理手续时，您想去等候区吗？"],"word":"waiting area","meaning":"等候区","phrase":"have a seat","note":"坐下等候。","ipa":["ˈweɪ.tɪŋ ˌer.i.ə","ˈweɪ.tɪŋ ˌeə.ri.ə"],
      "choices":[
        {"line":["Yes, right here.","好，就这里。"],"reply":["Great.","好的。"],"match":["yes","yes right here"]},
        {"line":["I need a wheelchair.","我需要轮椅。"],"reply":["I'll get help.","我去叫人帮忙。"],"match":["wheelchair","i need a wheelchair"]},
        {"line":["May my sister wait with me?","姐姐能陪我吗？"],"reply":["I'll check.","我问一下。"],"match":["may","sister","wait","may my sister wait with me"]}
      ]},
    {"stage":["Contact","通知"],"pins":[21,59,65],"ask":["How should we contact you?","怎么通知您？"],"word":"contact","meaning":"联系","phrase":"call my name","note":"叫我的名字。","ipa":["ˈkɑːn.tækt","ˈkɒn.tækt"],
      "choices":[
        {"line":["Please call my name.","请叫我的名字。"],"reply":["We'll call you here.","我们在这儿叫您。"],"match":["call","name","please call my name"]},
        {"line":["Could you text me?","可以发短信吗？"],"reply":["Let's verify your number.","核对下号码吧。"],"match":["text","could you text me"]},
        {"line":["Can I get it in writing?","能写下来吗？"],"reply":["I'll print the details.","我把详情打印出来。"],"match":["writing","can i get it in writing"]}
      ]}
  ]},
  {"id":"clinic","face":[767,135],"role":["Doctor","医生"],"title":["Explain how you feel","说清症状、持续时间和过敏史"],"scale":20,
    "rounds":[
    {"stage":["Concern","症状"],"pins":[41,43,47],"ask":["What brings you in today?","今天哪里不舒服？"],"word":"brings you in","meaning":"让你前来就诊","phrase":"I've had…","note":"说从过去持续到现在的不适。","ipa":["ˈbrɪŋz juː ɪn"],
      "choices":[
        {"line":["I've had a cough.","我一直咳嗽。"],"reply":["Let's talk about the cough.","说说咳嗽吧。"],"match":["i've","had","cough","i've had a cough"]},
        {"line":["My head hurts.","我头疼。"],"reply":["I'm sorry to hear that.","听起来挺难受。"],"match":["head","hurts","my head hurts"]},
        {"line":["My stomach's been bothering me.","胃一直不舒服。"],"reply":["Tell me more.","具体说说。"],"match":["stomach's","been","bothering","my stomach's been bothering me"]}
      ]},
    {"stage":["Pain","位置"],"pins":[41,49,45],"ask":["Can you point to where it hurts?","能指出疼的地方吗？"],"word":"hurts","meaning":"疼痛","phrase":"right here","note":"就是这里。","ipa":["hɝːts","hɜːts"],
      "choices":[
        {"line":["Right here.","就这儿。"],"reply":["I see.","明白。"],"match":["right here"]},
        {"line":["It moves around.","疼的位置会变。"],"reply":["Thanks for explaining.","谢谢您说明。"],"match":["moves","around","it moves around"]},
        {"line":["It's hard to pinpoint.","很难说准在哪里。"],"reply":["That's okay.","没关系。"],"match":["hard","pinpoint","it's hard to pinpoint"]}
      ],
      "variant":{"stage":["Cough","咳嗽"],"branch":0,"pins":[43,68,70],"ask":["Is it a dry cough?","是干咳吗？"],"word":"dry","meaning":"干的","phrase":"bring up phlegm","note":"咳出痰。","ipa":["draɪ"],
      "choices":[
        {"line":["Yes, mostly dry.","对，大多是干咳。"],"reply":["Mostly dry, okay.","明白。"],"match":["yes","mostly","dry","yes mostly dry"]},
        {"line":["I'm coughing up phlegm.","我咳嗽有痰。"],"reply":["Thanks for telling me.","谢谢您告诉我。"],"match":["i'm","coughing","up","phlegm","i'm coughing up phlegm"]},
        {"line":["It gets worse at night.","夜里更严重。"],"reply":["So it's worse at night.","晚上会加重，明白了。"],"match":["gets","worse","night","it gets worse at night"]}
      ]}},
    {"stage":["Onset","起始时间"],"pins":[41,25,62],"ask":["When did this start?","什么时候开始的？"],"word":"start","meaning":"开始","phrase":"since","note":"后接具体起点。","ipa":["stɑːrt","stɑːt"],
      "choices":[
        {"line":["Yesterday morning.","昨天早上。"],"reply":["Yesterday, okay.","昨天，好的。"],"match":["yesterday","morning","yesterday morning"]},
        {"line":["About a week ago.","大约一周前。"],"reply":["So about a week.","大约一周。"],"match":["about","week","ago","about a week ago"]},
        {"line":["It's been coming and going for months.","断断续续好几个月了。"],"reply":["Let's go over that.","我们仔细说说。"],"match":["been","coming","going","months","it's been coming and going for months"]}
      ]},
    {"stage":["Pattern","变化"],"pins":[41,43,73],"ask":["Has it been getting worse?","最近加重了吗？"],"word":"worse","meaning":"更严重","phrase":"about the same","note":"差不多没变。","ipa":["wɝːs","wɜːs"],
      "choices":[
        {"line":["It's about the same.","差不多。"],"reply":["No real change.","没明显变化。"],"match":["about","same","it's about the same"]},
        {"line":["Yes, especially today.","是，今天特别明显。"],"reply":["I'll note that.","我记下了。"],"match":["yes","especially","today","yes especially today"]},
        {"line":["A little better.","稍微好点。"],"reply":["Thanks.","谢谢。"],"match":["little","better","a little better"]}
      ],
      "variant":{"stage":["Episodes","反复发作"],"branch":2,"pins":[25,41,47],"ask":["How often does it come back?","多久发作一次？"],"word":"come back","meaning":"再次出现","phrase":"every other day","note":"每隔一天。","ipa":["ˈkʌm bæk"],
      "choices":[
        {"line":["Every other day.","隔一天一次。"],"reply":["Okay.","好的。"],"match":["every","other","day","every other day"]},
        {"line":["A few times a week.","每周几次。"],"reply":["Got it.","明白。"],"match":["few","times","week","a few times a week"]},
        {"line":["There's no clear pattern.","没什么规律。"],"reply":["That's helpful to know.","了解这一点很有用。"],"match":["there's","no","clear","pattern","there's no clear pattern"]}
      ]}},
    {"stage":["History","用药过敏"],"pins":[65,66,25],"ask":["Any known allergies to medication?","有已知的药物过敏史吗？"],"word":"allergies","meaning":"过敏","phrase":"none that I know of","note":"据我所知没有。","ipa":["ˈæl.ɚ.dʒiːz","ˈæl.ə.dʒiːz"],
      "choices":[
        {"line":["None that I know of.","没听说我有。"],"reply":["Thanks.","谢谢。"],"match":["none","know","none that i know of"]},
        {"line":["I had a rash once.","有一次起了皮疹。"],"reply":["Let's document what happened.","我们记录下当时的情况。"],"match":["had","rash","once","i had a rash once"]},
        {"line":["I have a list on my phone.","手机里有清单。"],"reply":["Let's review it together.","我们一起看。"],"match":["list","phone","i have a list on my phone"]}
      ]},
    {"stage":["Next","下一步"],"pins":[41,25,21],"ask":["What would you like me to explain?","您希望我再解释什么？"],"word":"explain","meaning":"解释","phrase":"in plain English","note":"用通俗的话说。","ipa":["ɪkˈspleɪn"],
      "choices":[
        {"line":["Could you say that in plain English?","能说得通俗一点吗？"],"reply":["Let me put it another way.","我换种说法。"],"match":["say","plain","english","could you say that in plain english"]},
        {"line":["What happens next?","接下来怎么安排？"],"reply":["Let's go over the plan.","我们过一下安排。"],"match":["happens","next","what happens next"]},
        {"line":["Can I have a written summary?","能给我书面小结吗？"],"reply":["I'll print one.","我来打印。"],"match":["written","summary","can i have a written summary"]}
      ]}
  ]},
  {"id":"emergency","face":[250,135],"role":["Triage nurse","分诊护士"],"title":["Describe an urgent problem","急诊分诊、描述受伤经过、请求协助"],"scale":20,
    "rounds":[
    {"stage":["Help","说明情况"],"pins":[21,23,1],"ask":["What happened?","发生了什么？"],"word":"happened","meaning":"发生","phrase":"I fell","note":"说明自己摔倒了。","ipa":["ˈhæp.ənd"],
      "choices":[
        {"line":["I fell and hurt my knee.","摔倒伤了膝盖。"],"reply":["I'm here to help.","我来帮您。"],"match":["fell","hurt","knee","i fell and hurt my knee"]},
        {"line":["My arm really hurts.","胳膊特别疼。"],"reply":["I'm listening.","您说。"],"match":["arm","really","hurts","my arm really hurts"]},
        {"line":["I feel dizzy.","我头晕。"],"reply":["I'll alert the team.","我通知同事。"],"match":["feel","dizzy","i feel dizzy"]}
      ]},
    {"stage":["Focus","疼痛部位"],"pins":[59,39,23],"ask":["Which side hurts?","哪边疼？"],"word":"side","meaning":"一侧","phrase":"on my left","note":"在左侧。","ipa":["saɪd"],
      "choices":[
        {"line":["The left side.","左边。"],"reply":["Left, okay.","左边，好的。"],"match":["left","the left side"]},
        {"line":["My right side.","右边。"],"reply":["Right, got it.","右边，记下了。"],"match":["my right side"]},
        {"line":["Both sides.","两边都疼。"],"reply":["Both sides, understood.","两边，明白。"],"match":["both","sides","both sides"]}
      ],
      "variant":{"stage":["Dizziness","头晕"],"branch":2,"pins":[23,77,21],"ask":["Can you describe the dizziness?","能描述一下怎么晕吗？"],"word":"describe","meaning":"描述","phrase":"lightheaded","note":"头昏发飘。","ipa":["dɪˈskraɪb"],
      "choices":[
        {"line":["The room is spinning.","感觉天旋地转。"],"reply":["I hear you.","我明白。"],"match":["room","spinning","the room is spinning"]},
        {"line":["I feel lightheaded.","感觉头昏发飘。"],"reply":["Thanks for explaining.","谢谢说明。"],"match":["lightheaded","i feel lightheaded"]},
        {"line":["I feel like I might faint.","感觉快晕倒了。"],"reply":["I'm calling for help now.","我马上叫人来。"],"match":["might","faint","i feel like i might faint"]}
      ]}},
    {"stage":["When","时间"],"pins":[79,27,21],"ask":["When did you first notice it?","您最早什么时候注意到的？"],"word":"notice","meaning":"注意到","phrase":"just now","note":"刚才。","ipa":["ˈnoʊ.tɪs","ˈnəʊ.tɪs"],
      "choices":[
        {"line":["Just now.","就在刚才。"],"reply":["So this just happened.","也就是刚刚发生的。"],"match":["now","just now"]},
        {"line":["About an hour ago.","大约一小时前。"],"reply":["I'll note the time.","我记录时间。"],"match":["about","hour","ago","about an hour ago"]},
        {"line":["I'm not sure.","我不确定。"],"reply":["An estimate is fine.","大概时间也行。"],"match":["i'm","not","sure","i'm not sure"]}
      ]},
    {"stage":["Change","变化"],"pins":[23,41,27],"ask":["Has anything changed since then?","后来有什么变化吗？"],"word":"changed","meaning":"发生变化","phrase":"all of a sudden","note":"突然。","ipa":["tʃeɪndʒd"],
      "choices":[
        {"line":["It got worse all of a sudden.","突然加重了。"],"reply":["I'll tell the clinician.","我告诉接诊人员。"],"match":["got","worse","sudden","it got worse all of a sudden"]},
        {"line":["It's stayed the same.","没变化。"],"reply":["Understood.","明白。"],"match":["stayed","same","it's stayed the same"]},
        {"line":["I'm feeling sick now.","现在觉得恶心了。"],"reply":["Thanks for letting me know.","谢谢您告诉我。"],"match":["i'm","feeling","sick","now","i'm feeling sick now"]}
      ],
      "variant":{"stage":["Details","经过"],"branch":0,"pins":[21,27,23],"ask":["What were you doing when it started?","发作时您在做什么？"],"word":"started","meaning":"开始","phrase":"I was…","note":"当时正在做什么。","ipa":["ˈstɑːr.tɪd","ˈstɑː.tɪd"],
      "choices":[
        {"line":["I was walking.","正在走路。"],"reply":["All right.","好的。"],"match":["walking","i was walking"]},
        {"line":["I was sitting down.","当时坐着。"],"reply":["Got it.","明白。"],"match":["sitting","down","i was sitting down"]},
        {"line":["I was getting up.","我正起身。"],"reply":["I'll note that.","我记下了。"],"match":["getting","up","i was getting up"]}
      ]}},
    {"stage":["Support","协助"],"pins":[77,64,21],"ask":["What help do you need right now?","现在需要什么帮助？"],"word":"help","meaning":"帮助","phrase":"I need help with…","note":"说明需要哪方面帮助。","ipa":["help"],
      "choices":[
        {"line":["I can't stand up.","我站不起来。"],"reply":["I'll get someone to help.","我叫人来帮忙。"],"match":["can't","stand","up","i can't stand up"]},
        {"line":["I need an interpreter.","需要口译员。"],"reply":["I'll request one.","我来联系。"],"match":["interpreter","i need an interpreter"]},
        {"line":["Can someone stay with me?","能有人陪着我吗？"],"reply":["I'll ask a colleague.","我问一下同事。"],"match":["someone","stay","can someone stay with me"]}
      ]},
    {"stage":["Contact","联系人"],"pins":[31,27,25],"ask":["Who should we contact?","我们联系谁？"],"word":"contact","meaning":"联系","phrase":"emergency contact","note":"紧急联系人。","ipa":["ˈkɑːn.tækt","ˈkɒn.tækt"],
      "choices":[
        {"line":["My partner, please.","请联系我的伴侣。"],"reply":["I'll take their details.","我来登记联系方式。"],"match":["partner","my partner please"]},
        {"line":["My friend is outside.","朋友在外面。"],"reply":["I'll ask for your friend.","我去找您朋友。"],"match":["friend","outside","my friend is outside"]},
        {"line":["I need help making a call.","需要帮忙打个电话。"],"reply":["We'll help you call.","我们帮您打。"],"match":["help","making","call","i need help making a call"]}
      ]}
  ]},
  {"id":"ward","face":[642,66],"role":["Nurse","护士"],"title":["Ask for help in a hospital room","使用呼叫铃、沟通探视和出院安排"],"scale":20,
    "rounds":[
    {"stage":["Room","病房"],"pins":[1,9,11,15],"ask":["How are you settling in?","在这里还习惯吗？"],"word":"settling in","meaning":"安顿下来","phrase":"settle in","note":"适应新环境。","ipa":["ˈset.ə.lɪŋ ɪn"],
      "choices":[
        {"line":["I'm comfortable, thanks.","挺舒服的，谢谢。"],"reply":["Good to hear.","那就好。"],"match":["i'm","comfortable","i'm comfortable thanks"]},
        {"line":["I need help with the bed.","我需要帮忙调床。"],"reply":["Let me help.","我来帮忙。"],"match":["help","bed","i need help with the bed"]},
        {"line":["Where's the call button?","呼叫按钮在哪？"],"reply":["Right beside you.","就在您旁边。"],"match":["where's","call","button","where's the call button"]}
      ]},
    {"stage":["Comfort","舒适度"],"pins":[7,5,15],"ask":["Do you need another blanket?","要再拿条毯子吗？"],"word":"blanket","meaning":"毯子","phrase":"an extra","note":"多要一个。","ipa":["ˈblæŋ.kɪt"],
      "choices":[
        {"line":["Yes, I'm cold.","要，有点冷。"],"reply":["I'll bring one.","我去拿。"],"match":["yes","cold","yes i'm cold"]},
        {"line":["An extra pillow instead.","想多要个枕头。"],"reply":["Of course.","当然。"],"match":["extra","pillow","instead","an extra pillow instead"]},
        {"line":["I'm fine for now.","暂时不用。"],"reply":["Okay.","好。"],"match":["fine","now","i'm fine for now"]}
      ],
      "variant":{"stage":["Bed","病床"],"branch":1,"pins":[11,1,5],"ask":["What would you like adjusted?","您想调哪里？"],"word":"adjusted","meaning":"调整","phrase":"raise the head of the bed","note":"摇高床头。","ipa":["əˈdʒʌs.tɪd"],
      "choices":[
        {"line":["Could you raise the head of the bed?","能调高床头吗？"],"reply":["I'll check that for you.","我来看看。"],"match":["raise","head","bed","could you raise the head of the bed"]},
        {"line":["My pillow slipped.","枕头滑下去了。"],"reply":["I'll fix it.","我帮您摆好。"],"match":["pillow","slipped","my pillow slipped"]},
        {"line":["The table's too far away.","桌子太远了。"],"reply":["I'll move it closer.","我挪近点。"],"match":["table's","too","far","away","the table's too far away"]}
      ]}},
    {"stage":["Meals","用餐"],"pins":[61,15,68],"ask":["Do you have any questions about your meal?","用餐方面有什么问题吗？"],"word":"meal","meaning":"一餐","phrase":"meal tray","note":"送餐托盘。","ipa":["miːl"],
      "choices":[
        {"line":["Is this my tray?","这是我的餐盘吗？"],"reply":["Let me check the label.","我看一下标签。"],"match":["tray","is this my tray"]},
        {"line":["I have a food allergy.","我有食物过敏。"],"reply":["I'll check with the team.","我和团队确认。"],"match":["allergy","i have a food allergy"]},
        {"line":["When is dinner?","晚餐几点？"],"reply":["I'll check the schedule.","我查一下。"],"match":["when","dinner","when is dinner"]}
      ]},
    {"stage":["Visits","探视"],"pins":[53,23,41],"ask":["Are you expecting visitors?","有人来探望吗？"],"word":"visitors","meaning":"探访者","phrase":"visiting hours","note":"探视时段。","ipa":["ˈvɪz.ɪt.ɚz","ˈvɪz.ɪt.əz"],
      "choices":[
        {"line":["My family is coming.","家人要来。"],"reply":["Let's check visiting hours.","我们查一下探视时间。"],"match":["family","coming","my family is coming"]},
        {"line":["Not today.","今天没有。"],"reply":["Okay.","好。"],"match":["not","today","not today"]},
        {"line":["Can my friend call instead?","朋友可以打电话吗？"],"reply":["I can help arrange a call.","我可以帮忙安排。"],"match":["friend","call","instead","can my friend call instead"]}
      ],
      "variant":{"stage":["Allergy","过敏"],"branch":1,"pins":[61,37,15],"ask":["Which food are you allergic to?","您对哪种食物过敏？"],"word":"food","meaning":"食物","phrase":"allergic to","note":"对某物过敏。","ipa":["fuːd"],
      "choices":[
        {"line":["Peanuts.","花生。"],"reply":["I'll alert the team.","我通知团队。"],"match":["peanuts"]},
        {"line":["Milk and eggs.","牛奶和鸡蛋。"],"reply":["I'll record both.","这两样我都记下。"],"match":["milk","eggs","milk and eggs"]},
        {"line":["I have a written list.","有书面清单。"],"reply":["Let's check it together.","我们一起核对。"],"match":["written","list","i have a written list"]}
      ]}},
    {"stage":["Belongings","物品"],"pins":[41,55,59],"ask":["Anything else you'd like within reach?","还有什么想放在手边？"],"word":"reach","meaning":"够得到的范围","phrase":"within reach","note":"伸手就能拿到。","ipa":["riːtʃ"],
      "choices":[
        {"line":["My phone, please.","手机。"],"reply":["Right here.","在这儿。"],"match":["phone","my phone please"]},
        {"line":["My glasses.","眼镜。"],"reply":["I'll get them.","我来拿。"],"match":["glasses","my glasses"]},
        {"line":["Just the call button.","只要呼叫按钮。"],"reply":["I'll put it beside you.","我放在您身边。"],"match":["call","button","just the call button"]}
      ]},
    {"stage":["Discharge","出院"],"pins":[37,21,23],"ask":["Questions about discharge?","关于出院有什么问题吗？"],"word":"discharge","meaning":"出院","phrase":"go over","note":"逐项讲解。","ipa":["ˈdɪs.tʃɑːrdʒ","ˈdɪs.tʃɑːdʒ"],
      "choices":[
        {"line":["Who will explain the paperwork?","谁讲解出院资料？"],"reply":["We can review it together.","我们可以一起看。"],"match":["who","explain","paperwork","who will explain the paperwork"]},
        {"line":["Can my daughter join us?","女儿能一起听吗？"],"reply":["Let's arrange a time.","约个时间吧。"],"match":["daughter","join","us","can my daughter join us"]},
        {"line":["Will I need a follow-up visit?","需要复诊吗？"],"reply":["Let's ask your doctor.","我们问问医生。"],"match":["follow","up","visit","will i need a follow up visit"]}
      ]}
  ]},
  {"id":"dental","face":[433,102],"role":["Dentist","牙医"],"title":["Explain tooth pain","牙痛、敏感、费用和复诊"],"scale":20,
    "rounds":[
    {"stage":["Visit","就诊"],"pins":[21,1,29],"ask":["What brings you to the dentist?","今天来看牙是哪里不舒服？"],"word":"dentist","meaning":"牙医","phrase":"toothache","note":"牙痛。","ipa":["ˈden.tɪst"],
      "choices":[
        {"line":["I have a toothache.","牙疼。"],"reply":["Let's talk about it.","说说看。"],"match":["toothache","i have a toothache"]},
        {"line":["My gums hurt.","牙龈疼。"],"reply":["I see.","明白。"],"match":["gums","hurt","my gums hurt"]},
        {"line":["I chipped a tooth.","磕掉了一小块牙。"],"reply":["Thanks for telling me.","谢谢说明。"],"match":["chipped","tooth","i chipped a tooth"]}
      ]},
    {"stage":["Location","位置"],"pins":[25,27,29],"ask":["Which side bothers you?","哪边不舒服？"],"word":"side","meaning":"一侧","phrase":"upper left","note":"左上方。","ipa":["saɪd"],
      "choices":[
        {"line":["Upper left.","左上边。"],"reply":["Upper left, okay.","左上边，好的。"],"match":["upper","left","upper left"]},
        {"line":["Lower right.","右下边。"],"reply":["Got it.","知道了。"],"match":["lower","lower right"]},
        {"line":["It's hard to tell.","说不清。"],"reply":["You can point.","可以指给我看。"],"match":["hard","tell","it's hard to tell"]}
      ],
      "variant":{"stage":["Chip","磕碰"],"branch":2,"pins":[29,25,31],"ask":["Which tooth chipped?","哪颗牙磕缺了？"],"word":"tooth","meaning":"牙齿","phrase":"front tooth","note":"门牙。","ipa":["tuːθ"],
      "choices":[
        {"line":["My front tooth.","门牙。"],"reply":["I see the spot.","看到位置了。"],"match":["front","tooth","my front tooth"]},
        {"line":["One in the back.","后面的一颗。"],"reply":["Let's locate it.","找一下位置。"],"match":["one","back","one in the back"]},
        {"line":["Can I show you a photo?","我能给您看照片吗？"],"reply":["Please do.","可以。"],"match":["show","photo","can i show you a photo"]}
      ]}},
    {"stage":["Trigger","诱因"],"pins":[37,13,25],"ask":["When do you feel pain?","什么时候会疼？"],"word":"pain","meaning":"疼痛","phrase":"sensitive to","note":"对某物敏感。","ipa":["peɪn"],
      "choices":[
        {"line":["It's sensitive to cold.","碰冷的就疼。"],"reply":["Cold, okay.","遇冷，好的。"],"match":["sensitive","cold","it's sensitive to cold"]},
        {"line":["When I chew.","咀嚼时。"],"reply":["I'll note that.","我记下来。"],"match":["when","chew","when i chew"]},
        {"line":["Even at rest.","不动也疼。"],"reply":["I understand.","明白。"],"match":["even","rest","even at rest"]}
      ]},
    {"stage":["Timing","时长"],"pins":[21,35,31],"ask":["How long does it last?","每次持续多久？"],"word":"last","meaning":"持续","phrase":"a few seconds","note":"几秒钟。","ipa":["læst","lɑːst"],
      "choices":[
        {"line":["A few seconds.","几秒。"],"reply":["Brief, then.","那比较短。"],"match":["few","seconds","a few seconds"]},
        {"line":["Several minutes.","好几分钟。"],"reply":["Thanks.","谢谢。"],"match":["several","minutes","several minutes"]},
        {"line":["It doesn't let up.","一直不缓解。"],"reply":["That sounds painful.","听着挺难受。"],"match":["doesn't","let","up","it doesn't let up"]}
      ],
      "variant":{"stage":["Cold","冷热"],"branch":0,"pins":[13,37,29],"ask":["Does heat bother you too?","热的也会让您不舒服吗？"],"word":"heat","meaning":"热","phrase":"only when","note":"只有在某时。","ipa":["hiːt"],
      "choices":[
        {"line":["Only when it's cold.","只有冷的会。"],"reply":["Just cold, understood.","只是遇冷会疼，明白了。"],"match":["only","when","cold","only when it's cold"]},
        {"line":["Yes, hot tea hurts.","喝热茶也疼。"],"reply":["Hot drinks too.","热饮也会。"],"match":["yes","hot","tea","hurts","yes hot tea hurts"]},
        {"line":["I haven't noticed.","我没留意。"],"reply":["That's fine.","没关系。"],"match":["haven't","noticed","i haven't noticed"]}
      ]}},
    {"stage":["Comfort","沟通"],"pins":[1,21,23],"ask":["Do you need a break?","要休息一下吗？"],"word":"break","meaning":"暂停","phrase":"a moment","note":"稍等片刻。","ipa":["breɪk"],
      "choices":[
        {"line":["A moment, please.","请等一下。"],"reply":["Of course.","当然。"],"match":["moment","a moment please"]},
        {"line":["Could you explain first?","能先解释一下吗？"],"reply":["I'll show you on the model.","我用模型给您看。"],"match":["explain","first","could you explain first"]},
        {"line":["I'm okay.","我还好。"],"reply":["Good.","好。"],"match":["i'm","okay","i'm okay"]}
      ]},
    {"stage":["Plan","后续"],"pins":[35,31,21],"ask":["Any questions about the plan?","对后续安排有问题吗？"],"word":"plan","meaning":"安排","phrase":"an estimate","note":"费用预估。","ipa":["plæn"],
      "choices":[
        {"line":["Can I get a written estimate?","能给书面报价吗？"],"reply":["I'll request one.","我来申请。"],"match":["written","estimate","can i get a written estimate"]},
        {"line":["What are my options?","有哪些选择？"],"reply":["Let's compare them.","我们逐项说。"],"match":["options","what are my options"]},
        {"line":["Will I need another visit?","需要复诊吗？"],"reply":["Let's review the schedule.","看看安排吧。"],"match":["will","another","visit","will i need another visit"]}
      ]}
  ]},
  {"id":"vision","face":[184,120],"role":["Optometrist","验光师"],"title":["Get an eye exam","描述视力、辨认字母、核对度数"],"scale":20,
    "rounds":[
    {"stage":["Focus","视力"],"pins":[5,1,41],"ask":["What seems blurry?","看什么模糊？"],"word":"blurry","meaning":"模糊的","phrase":"up close","note":"近距离。","ipa":["ˈblɝː.i","ˈblɜː.ri"],
      "choices":[
        {"line":["Small print.","小字。"],"reply":["Reading, okay.","阅读时，好的。"],"match":["small","print","small print"]},
        {"line":["Signs across the street.","街对面的标牌。"],"reply":["At a distance.","看远处时。"],"match":["signs","across","street","signs across the street"]},
        {"line":["My computer screen.","电脑屏幕。"],"reply":["Let's talk about screen use.","说说看屏幕的情况。"],"match":["computer","screen","my computer screen"]}
      ]},
    {"stage":["Glasses","眼镜"],"pins":[41,43,68],"ask":["Do you usually wear glasses?","平时戴眼镜吗？"],"word":"glasses","meaning":"眼镜","phrase":"contacts","note":"隐形眼镜的口语说法。","ipa":["ˈɡlæs.ɪz","ˈɡlɑː.sɪz"],
      "choices":[
        {"line":["Yes, all day.","整天戴。"],"reply":["I'll check this pair.","我看看这副。"],"match":["yes","day","yes all day"]},
        {"line":["Only for reading.","看书才戴。"],"reply":["Reading glasses, okay.","阅读眼镜，好的。"],"match":["only","reading","only for reading"]},
        {"line":["I wear contacts.","戴隐形眼镜。"],"reply":["Thanks.","谢谢。"],"match":["wear","contacts","i wear contacts"]}
      ],
      "variant":{"stage":["Screens","屏幕"],"branch":2,"pins":[27,29,5],"ask":["How much screen time do you get each day?","每天看屏幕多久？"],"word":"screen","meaning":"屏幕","phrase":"on and off","note":"断断续续。","ipa":["skriːn"],
      "choices":[
        {"line":["Most of the day.","一天大部分时间。"],"reply":["Most of the day, got it.","一天大部分时间，明白。"],"match":["most","day","most of the day"]},
        {"line":["On and off.","断断续续。"],"reply":["Okay.","好的。"],"match":["off","on and off"]},
        {"line":["About two hours.","两小时左右。"],"reply":["Got it.","了解。"],"match":["about","two","hours","about two hours"]}
      ]}},
    {"stage":["Chart","视力表"],"pins":[1,3,9],"ask":["Can you read the bottom line?","看得清最下面一行吗？"],"word":"line","meaning":"一行","phrase":"make out","note":"辨认出。","ipa":["laɪn"],
      "choices":[
        {"line":["Yes, all of it.","全看得清。"],"reply":["Great.","好。"],"match":["yes","yes all of it"]},
        {"line":["Only the first letter.","只看清第一个字母。"],"reply":["Let's try another line.","换一行试试。"],"match":["only","first","letter","only the first letter"]},
        {"line":["I can't make it out.","辨认不出来。"],"reply":["That's okay.","没关系。"],"match":["can't","make","out","i can't make it out"]}
      ]},
    {"stage":["Compare","比较"],"pins":[63,64,43],"ask":["Which looks clearer, one or two?","一和二哪个更清楚？"],"word":"clearer","meaning":"更清楚","phrase":"about the same","note":"差不多。","ipa":["ˈklɪr.ɚ","ˈklɪr.ə"],
      "choices":[
        {"line":["One is clearer.","一更清楚。"],"reply":["Number one.","一号。"],"match":["clearer","one is clearer"]},
        {"line":["The second one.","第二个。"],"reply":["Number two.","二号。"],"match":["second","the second one"]},
        {"line":["About the same.","差不多。"],"reply":["Let's compare again.","再比一次。"],"match":["about","same","about the same"]}
      ],
      "variant":{"stage":["Letters","辨认"],"branch":2,"pins":[1,3,5],"ask":["Can you read the letters above it?","上面那行字母能看清吗？"],"word":"letters","meaning":"字母","phrase":"one row up","note":"往上一行。","ipa":["ˈlet.ɚz","ˈlet.əz"],
      "choices":[
        {"line":["Yes, that row is clear.","这行清楚。"],"reply":["Good.","好。"],"match":["yes","clear","yes that row is clear"]},
        {"line":["The last two are blurry.","最后两个模糊。"],"reply":["I'll note that.","我记下。"],"match":["last","two","blurry","the last two are blurry"]},
        {"line":["One more row up, please.","请再往上一行。"],"reply":["Right here.","看这儿。"],"match":["one","more","up","one more row up please"]}
      ]}},
    {"stage":["Frames","镜架"],"pins":[45,47,51],"ask":["Would you like to look at frames?","想看看镜架吗？"],"word":"frames","meaning":"镜架","phrase":"try on","note":"试戴。","ipa":["freɪmz"],
      "choices":[
        {"line":["Can I try these on?","能试戴这副吗？"],"reply":["Certainly.","当然。"],"match":["try","can i try these on"]},
        {"line":["Something lighter.","想看轻一点的。"],"reply":["Try this pair.","试试这副。"],"match":["something","lighter","something lighter"]},
        {"line":["I'll keep my old frames.","想用旧镜架。"],"reply":["We'll check the fit.","我们看看合不合适。"],"match":["keep","old","frames","i'll keep my old frames"]}
      ]},
    {"stage":["Copy","处方"],"pins":[80,41,61],"ask":["Would you like a copy of your prescription?","需要一份验光处方吗？"],"word":"prescription","meaning":"处方","phrase":"a copy of","note":"一份副本。","ipa":["prɪˈskrɪp.ʃən"],
      "choices":[
        {"line":["A paper copy, please.","纸质的。"],"reply":["I'll print it.","我打印一下。"],"match":["paper","copy","a paper copy please"]},
        {"line":["Could you email it?","能发到邮箱吗？"],"reply":["I'll confirm your email.","我核对下邮箱。"],"match":["email","could you email it"]},
        {"line":["Could you explain the numbers?","能解释一下这些数字吗？"],"reply":["Let's go through them.","我们逐项看。"],"match":["explain","numbers","could you explain the numbers"]}
      ]}
  ]},
  {"id":"checkup","face":[655,163],"role":["Doctor","医生"],"title":["Have an annual checkup","年度体检、病史、查看报告"],"scale":20,
    "rounds":[
    {"stage":["Reason","体检目的"],"pins":[21,7,62],"ask":["Here for your annual checkup?","来做年度体检吗？"],"word":"annual","meaning":"每年的","phrase":"routine checkup","note":"常规体检。","ipa":["ˈæn.ju.əl"],
      "choices":[
        {"line":["Yes, my yearly visit.","对，每年一次。"],"reply":["Welcome back.","欢迎回来。"],"match":["yes","yearly","yes my yearly visit"]},
        {"line":["It's my first visit.","第一次来。"],"reply":["Welcome.","欢迎。"],"match":["first","it's my first visit"]},
        {"line":["I need a school physical.","需要入学体检。"],"reply":["Let's check the form.","看看表格。"],"match":["school","physical","i need a school physical"]}
      ]},
    {"stage":["History","病史"],"pins":[61,64,62],"ask":["Any changes in your medical history?","病史方面有变化吗？"],"word":"history","meaning":"病史","phrase":"since my last visit","note":"上次来之后。","ipa":["ˈhɪs.tə.ri"],
      "choices":[
        {"line":["Nothing new.","没变化。"],"reply":["All right.","好的。"],"match":["nothing","new","nothing new"]},
        {"line":["I had surgery last year.","去年做过手术。"],"reply":["Let's record that.","我们记录一下。"],"match":["had","surgery","last","year","i had surgery last year"]},
        {"line":["I brought my records.","我带了病历。"],"reply":["Thanks, that's helpful.","谢谢，很有帮助。"],"match":["brought","records","i brought my records"]}
      ],
      "variant":{"stage":["School","学校材料"],"branch":2,"pins":[62,68,64],"ask":["Do you have the school's form?","带学校的表格了吗？"],"word":"form","meaning":"表格","phrase":"fill out","note":"填写表格。","ipa":["fɔːrm","fɔːm"],
      "choices":[
        {"line":["Here it is.","带了。"],"reply":["I'll look it over.","我看一下。"],"match":["here it is"]},
        {"line":["It's on my phone.","在手机上。"],"reply":["Let's see it.","给我看看。"],"match":["phone","it's on my phone"]},
        {"line":["Can I send it later?","可以稍后发吗？"],"reply":["Ask the desk how to send it.","请问前台怎么发。"],"match":["send","later","can i send it later"]}
      ]}},
    {"stage":["Numbers","测量数据"],"pins":[1,5,23],"ask":["Can you see the reading on the scale?","看得清体重秤的读数吗？"],"word":"reading","meaning":"读数","phrase":"read it aloud","note":"把数字念出来。","ipa":["ˈriː.dɪŋ"],
      "choices":[
        {"line":["Could you read it aloud?","能读出来吗？"],"reply":["Of course.","当然。"],"match":["read","aloud","could you read it aloud"]},
        {"line":["Can I get that in kilos?","可以告诉我公斤数吗？"],"reply":["I'll check the units.","我查下单位。"],"match":["kilos","can i get that in kilos"]},
        {"line":["Yes, I see it.","看得清。"],"reply":["Great.","好。"],"match":["yes","see","yes i see it"]}
      ]},
    {"stage":["Questions","关注点"],"pins":[23,53,21],"ask":["What do you want to discuss?","您想聊什么？"],"word":"discuss","meaning":"讨论","phrase":"bring up","note":"主动提到。","ipa":["dɪˈskʌs"],
      "choices":[
        {"line":["My blood pressure.","我的血压。"],"reply":["Let's review the readings.","我们看看读数。"],"match":["blood","pressure","my blood pressure"]},
        {"line":["My sleep lately.","最近的睡眠。"],"reply":["Tell me more.","详细说说。"],"match":["sleep","lately","my sleep lately"]},
        {"line":["I'd like to go over my results.","想了解结果。"],"reply":["Let's pull those up.","我们调出来。"],"match":["over","results","i'd like to go over my results"]}
      ],
      "variant":{"stage":["Units","单位换算"],"branch":1,"pins":[1,5,62],"ask":["Would you like the weight written down?","需要把体重写下来吗？"],"word":"weight","meaning":"体重","phrase":"in pounds","note":"以磅为单位。","ipa":["weɪt"],
      "choices":[
        {"line":["Both units, please.","两种单位都写。"],"reply":["I'll list both.","我都写上。"],"match":["both","units","both units please"]},
        {"line":["Just kilos.","只要公斤。"],"reply":["Okay.","好。"],"match":["kilos","just kilos"]},
        {"line":["Can you show me the chart?","能给我看记录表吗？"],"reply":["Here it is.","在这里。"],"match":["show","chart","can you show me the chart"]}
      ]}},
    {"stage":["Results","报告"],"pins":[71,72,70],"ask":["Can you access the patient portal?","能登录患者平台吗？"],"word":"portal","meaning":"线上平台","phrase":"sign in","note":"登录。","ipa":["ˈpɔːr.təl","ˈpɔː.təl"],
      "choices":[
        {"line":["Yes, where are the results?","能，结果在哪？"],"reply":["I'll show you the results tab.","我指给您看结果页。"],"match":["yes","where","results","yes where are the results"]},
        {"line":["I can't sign in.","登不上去。"],"reply":["The desk can help.","前台能帮忙。"],"match":["can't","sign","i can't sign in"]},
        {"line":["I prefer paper.","想要纸质的。"],"reply":["We can print a summary.","可以打印摘要。"],"match":["prefer","paper","i prefer paper"]}
      ]},
    {"stage":["Follow-up","后续"],"pins":[75,61,21],"ask":["What would you like to go over again?","还有什么想再过一遍？"],"word":"go over","meaning":"仔细讲解","phrase":"go over","note":"仔细查看。","ipa":["ˈɡoʊ ˌoʊ.vɚ","ˈɡəʊ ˌəʊ.və"],
      "choices":[
        {"line":["Could you explain this term?","能解释这个术语吗？"],"reply":["Let me put it simply.","我换个简单说法。"],"match":["explain","term","could you explain this term"]},
        {"line":["When should I follow up?","何时复诊？"],"reply":["Let's look at the plan.","看看安排吧。"],"match":["when","follow","up","when should i follow up"]},
        {"line":["That's all for now.","暂时没有了。"],"reply":["Thanks for coming in.","谢谢您来。"],"match":["now","that's all for now"]}
      ]}
  ]},
  {"id":"imaging","face":[344,94],"role":["Technologist","影像技师"],"title":["Check in for a scan","核对预约、沟通顾虑、索取影像"],"scale":20,
    "rounds":[
    {"stage":["Booking","预约"],"pins":[66,74,1],"ask":["Do you have your appointment details?","有预约信息吗？"],"word":"appointment","meaning":"预约","phrase":"here for","note":"来做某事。","ipa":["əˈpɔɪnt.mənt"],
      "choices":[
        {"line":["I'm here for a CT scan.","来做 CT 检查。"],"reply":["I'll find your appointment.","我查下预约。"],"match":["ct","scan","i'm here for a ct scan"]},
        {"line":["Here's the confirmation.","这是确认单。"],"reply":["Thank you.","谢谢。"],"match":["here's","confirmation","here's the confirmation"]},
        {"line":["I'm not sure I'm in the right place.","不知道有没有走对。"],"reply":["Let's check.","我们确认一下。"],"match":["not","sure","place","i'm not sure i'm in the right place"]}
      ]},
    {"stage":["Details","核对"],"pins":[66,63,61],"ask":["Is the date on this request correct?","申请单上日期对吗？"],"word":"date","meaning":"日期","phrase":"double-check","note":"再次核实。","ipa":["deɪt"],
      "choices":[
        {"line":["Yes, that's today.","是，今天。"],"reply":["Good.","好的。"],"match":["yes","today","yes that's today"]},
        {"line":["I think it was changed.","好像改过。"],"reply":["I'll double-check.","我复核一下。"],"match":["think","was","changed","i think it was changed"]},
        {"line":["Can we verify the time?","能核对时间吗？"],"reply":["Certainly.","可以。"],"match":["verify","time","can we verify the time"]}
      ],
      "variant":{"stage":["Desk","找科室"],"branch":2,"pins":[31,23,66],"ask":["Which department were you looking for?","您在找哪个科室？"],"word":"department","meaning":"科室","phrase":"imaging","note":"影像检查。","ipa":["dɪˈpɑːrt.mənt","dɪˈpɑːt.mənt"],
      "choices":[
        {"line":["Diagnostic imaging.","影像科。"],"reply":["You're here.","就是这儿。"],"match":["diagnostic","imaging","diagnostic imaging"]},
        {"line":["The scan room.","扫描室。"],"reply":["We're at the entrance.","这里是入口。"],"match":["scan","room","the scan room"]},
        {"line":["Here's the order.","这是检查单。"],"reply":["Let me read it.","我看一下。"],"match":["here's","order","here's the order"]}
      ]}},
    {"stage":["Comfort","说明顾虑"],"pins":[3,9,11],"ask":["Any concerns before we begin?","开始前有什么顾虑吗？"],"word":"concerns","meaning":"顾虑","phrase":"a bit nervous","note":"有点紧张。","ipa":["kənˈsɝːnz","kənˈsɜːnz"],
      "choices":[
        {"line":["I get nervous in tight spaces.","我在狭小空间会紧张。"],"reply":["Let's talk it through.","我们仔细说一下。"],"match":["nervous","tight","spaces","i get nervous in tight spaces"]},
        {"line":["My back hurts lying flat.","平躺时背疼。"],"reply":["Thanks for telling me.","谢谢您告诉我。"],"match":["back","hurts","lying","flat","my back hurts lying flat"]},
        {"line":["Can you explain each step?","能一步步解释吗？"],"reply":["Of course.","当然。"],"match":["explain","each","step","can you explain each step"]}
      ]},
    {"stage":["Belongings","个人物品"],"pins":[21,23,25],"ask":["Do you need a locker?","要储物柜吗？"],"word":"locker","meaning":"储物柜","phrase":"put away","note":"收起来。","ipa":["ˈlɑː.kɚ","ˈlɒk.ə"],
      "choices":[
        {"line":["Where are the lockers?","柜子在哪？"],"reply":["By the changing area.","更衣区旁。"],"match":["where","lockers","where are the lockers"]},
        {"line":["Can my friend hold my bag?","朋友能帮拿包吗？"],"reply":["Let's check with staff.","我们问下工作人员。"],"match":["friend","hold","bag","can my friend hold my bag"]},
        {"line":["I left everything outside.","东西都放外面了。"],"reply":["Okay.","好的。"],"match":["left","everything","outside","i left everything outside"]}
      ],
      "variant":{"stage":["Support","寻求帮助"],"branch":0,"pins":[51,41,49],"ask":["Would you like to know how we communicate during the scan?","想知道检查中怎么联系吗？"],"word":"communicate","meaning":"沟通","phrase":"hear me","note":"听到我说话。","ipa":["kəˈmjuː.nə.keɪt"],
      "choices":[
        {"line":["Can you hear me in there?","里面说话您听得见吗？"],"reply":["I'll show you the intercom.","我给您看通话装置。"],"match":["hear","can you hear me in there"]},
        {"line":["What if I need to stop?","需要暂停怎么办？"],"reply":["Let's agree on a signal.","我们约定个信号。"],"match":["stop","what if i need to stop"]},
        {"line":["Can you talk me through it?","能边做边说明吗？"],"reply":["I'll explain as we go.","我会随时说明。"],"match":["talk","through","can you talk me through it"]}
      ]}},
    {"stage":["Images","影像"],"pins":[70,71,72],"ask":["Do you need a copy of the images?","需要影像副本吗？"],"word":"copy","meaning":"副本","phrase":"on a disc","note":"刻在光盘上。","ipa":["ˈkɑː.pi","ˈkɒp.i"],
      "choices":[
        {"line":["Can I get a disc?","能给我光盘吗？"],"reply":["I'll ask the desk.","我问下前台。"],"match":["disc","can i get a disc"]},
        {"line":["Can I download them?","能下载吗？"],"reply":["Let's check the portal.","看看平台。"],"match":["download","can i download them"]},
        {"line":["Please send them to my doctor.","请发给我的医生。"],"reply":["We'll confirm the details.","我们会核对信息。"],"match":["send","doctor","please send them to my doctor"]}
      ]},
    {"stage":["Report","报告"],"pins":[43,71,73],"ask":["Any questions about the report?","关于报告有什么问题？"],"word":"report","meaning":"报告","phrase":"go through","note":"逐项解释。","ipa":["rɪˈpɔːrt","rɪˈpɔːt"],
      "choices":[
        {"line":["When will it be ready?","什么时候出？"],"reply":["I'll check the turnaround time.","我查下需要多久。"],"match":["when","ready","when will it be ready"]},
        {"line":["Who will explain it?","谁来解释？"],"reply":["Let's confirm that with your doctor.","和您的医生确认一下。"],"match":["who","explain","who will explain it"]},
        {"line":["Is it separate from the images?","报告跟影像分开吗？"],"reply":["I'll show you both sections.","我给您看两个栏目。"],"match":["separate","images","is it separate from the images"]}
      ]}
  ]},
  {"id":"pharmacy","face":[466,94],"role":["Pharmacist","药剂师"],"title":["Pick up a prescription","取药、续配、核对费用和标签"],"scale":27,
    "rounds":[
    {"stage":["Counter","取药"],"pins":[1,3,5,74],"ask":["Dropping off or picking up a prescription?","来交处方还是取药？"],"word":"prescription","meaning":"处方","phrase":"pick up","note":"来领取。","ipa":["prɪˈskrɪp.ʃən"],
      "choices":[
        {"line":["I'm here to pick one up.","我来取药。"],"reply":["Let's find your prescription.","我查一下您的处方。"],"match":["i'm","pick","up","i'm here to pick one up"]},
        {"line":["I need a refill.","我来续配。"],"reply":["I'll check your file.","我查下记录。"],"match":["refill","i need a refill"]},
        {"line":["My doctor sent one over.","医生把处方发来了。"],"reply":["Let's check our system.","看看系统里有没有。"],"match":["doctor","sent","over","my doctor sent one over"]}
      ]},
    {"stage":["Status","状态"],"pins":[9,17,1],"ask":["Did you get a pickup notice?","收到取药通知了吗？"],"word":"notice","meaning":"通知","phrase":"ready for pickup","note":"可以领取了。","ipa":["ˈnoʊ.tɪs","ˈnəʊ.tɪs"],
      "choices":[
        {"line":["Yes, I got a text.","收到了短信。"],"reply":["That helps me locate the order.","这样我就能查到订单了。"],"match":["yes","text","yes i got a text"]},
        {"line":["I got a missed call.","有个未接来电。"],"reply":["I'll check our notes.","我查下备注。"],"match":["missed","call","i got a missed call"]},
        {"line":["No, I'm checking in.","没有，我来问问。"],"reply":["Let me look it up.","我来查。"],"match":["no","i'm","checking","no i'm checking in"]}
      ],
      "variant":{"stage":["Refill","续配"],"branch":1,"pins":[9,3,17],"ask":["Do you have the prescription number?","有处方编号吗？"],"word":"number","meaning":"编号","phrase":"refills left","note":"剩余可续配次数。","ipa":["ˈnʌm.bɚ","ˈnʌm.bə"],
      "choices":[
        {"line":["It's on this bottle.","在药瓶上。"],"reply":["I see it.","看到了。"],"match":["bottle","it's on this bottle"]},
        {"line":["Where can I find it?","在哪儿找？"],"reply":["Let's look at the label.","一起看看标签。"],"match":["where","find","where can i find it"]},
        {"line":["Any refills left?","还能续配吗？"],"reply":["I'll check the record.","我查下记录。"],"match":["refills","left","any refills left"]}
      ]}},
    {"stage":["Cost","费用"],"pins":[7,1,9],"ask":["Do you want to check the price first?","想先核对费用吗？"],"word":"price","meaning":"价格","phrase":"out of pocket","note":"自己承担的费用。","ipa":["praɪs"],
      "choices":[
        {"line":["Is that after insurance?","这是保险结算后的吗？"],"reply":["Let's check the claim.","我核对下结算。"],"match":["after","insurance","is that after insurance"]},
        {"line":["What's my copay?","我要自付多少？"],"reply":["I'll pull up the total.","我查下总额。"],"match":["copay","what's my copay"]},
        {"line":["Can I get a breakdown?","有费用明细吗？"],"reply":["I'll print one.","我打印一份。"],"match":["breakdown","can i get a breakdown"]}
      ]},
    {"stage":["Label","标签"],"pins":[9,43,41],"ask":["Any questions about the label?","关于药品标签有问题吗？"],"word":"label","meaning":"标签","phrase":"go through","note":"逐项解释。","ipa":["ˈleɪ.bəl"],
      "choices":[
        {"line":["Could you explain the directions?","能解释一下用法说明吗？"],"reply":["Let's go through them.","我们逐条看。"],"match":["explain","directions","could you explain the directions"]},
        {"line":["Could I get larger print?","能放大字号吗？"],"reply":["I'll check that option.","我看能否调整。"],"match":["larger","print","could i get larger print"]},
        {"line":["I need an interpreter.","我需要口译员。"],"reply":["I'll arrange that.","我来安排。"],"match":["interpreter","i need an interpreter"]}
      ],
      "variant":{"stage":["Insurance","保险"],"branch":0,"pins":[7,5,1],"ask":["Do you have your current insurance card?","带现在的保险卡了吗？"],"word":"card","meaning":"卡片","phrase":"on file","note":"已登记在案。","ipa":["kɑːrd","kɑːd"],
      "choices":[
        {"line":["Is it on file?","系统里有吗？"],"reply":["I'll check.","我查查。"],"match":["file","is it on file"]},
        {"line":["I have a new one.","换新卡了。"],"reply":["Let's update it.","我们更新一下。"],"match":["new","one","i have a new one"]},
        {"line":["I have a digital copy.","有电子版。"],"reply":["Let’s check the details together.","我们一起核对一下。"],"match":["digital","copy","i have a digital copy"]}
      ]}},
    {"stage":["Questions","咨询"],"pins":[1,9,41],"ask":["Anything you want to ask me in private?","有什么想私下咨询的吗？"],"word":"private","meaning":"私下","phrase":"in private","note":"单独谈。","ipa":["ˈpraɪ.vət"],
      "choices":[
        {"line":["Can we step aside?","能到旁边说吗？"],"reply":["Right this way.","这边请。"],"match":["step","aside","can we step aside"]},
        {"line":["I'd like to discuss side effects.","我想了解副作用。"],"reply":["Let's review your questions.","我们一项项谈。"],"match":["discuss","side","effects","i'd like to discuss side effects"]},
        {"line":["Could you check my medication list?","能核对用药清单吗？"],"reply":["Let's take a look.","一起看看。"],"match":["check","medication","list","could you check my medication list"]}
      ]},
    {"stage":["Pickup","领药"],"pins":[7,17,74],"ask":["Would you like a receipt?","需要收据吗？"],"word":"receipt","meaning":"收据","phrase":"itemized","note":"分项列明的。","ipa":["rɪˈsiːt"],
      "choices":[
        {"line":["An itemized one, please.","要明细。"],"reply":["I'll print it.","我来打印。"],"match":["itemized","one","an itemized one please"]},
        {"line":["Can I get a bag too?","还能给个袋子吗？"],"reply":["Here you are.","给您。"],"match":["bag","too","can i get a bag too"]},
        {"line":["No, thanks.","不用，谢谢。"],"reply":["Take care.","保重。"],"match":["no","no thanks"]}
      ]}
  ]},
  {"id":"rehab","face":[744,87],"role":["Physical therapist","物理治疗师"],"title":["Talk about mobility","描述活动受限、暂停和复诊目标"],"scale":20,
    "rounds":[
    {"stage":["Goal","康复目标"],"pins":[61,62,69],"ask":["What would you like to work on?","这次想重点改善什么？"],"word":"work on","meaning":"着手改善","phrase":"work on","note":"着手改善某件事。","ipa":["ˈwɝːk ɑːn","ˈwɜːk ɒn"],
      "choices":[
        {"line":["Reaching overhead.","举手过头。"],"reply":["Let's discuss your shoulder.","聊聊肩膀。"],"match":["reaching","overhead","reaching overhead"]},
        {"line":["Walking farther.","走得更远。"],"reply":["Let's talk about walking.","聊聊走路。"],"match":["walking","farther","walking farther"]},
        {"line":["Getting dressed by myself.","自己穿衣。"],"reply":["That's a specific goal.","目标很具体。"],"match":["getting","dressed","by","myself","getting dressed by myself"]}
      ]},
    {"stage":["Limits","活动限制"],"pins":[69,70,71],"ask":["Which movement is difficult?","哪个动作比较困难？"],"word":"movement","meaning":"动作","phrase":"have trouble doing","note":"做某事有困难。","ipa":["ˈmuːv.mənt"],
      "choices":[
        {"line":["Lifting my arm.","抬手臂。"],"reply":["Thanks for showing me.","谢谢您示意。"],"match":["lifting","arm","lifting my arm"]},
        {"line":["Bending my elbow.","弯手肘。"],"reply":["Your elbow, okay.","手肘，明白。"],"match":["bending","elbow","bending my elbow"]},
        {"line":["Turning my wrist.","转手腕。"],"reply":["I see.","了解。"],"match":["turning","wrist","turning my wrist"]}
      ],
      "variant":{"stage":["Walking","行走"],"branch":1,"pins":[1,5,21],"ask":["Where is walking most difficult?","在哪儿走路最困难？"],"word":"difficult","meaning":"困难的","phrase":"on uneven ground","note":"在不平的路面上。","ipa":["ˈdɪf.ə.kəlt"],
      "choices":[
        {"line":["On uneven ground.","路面不平的地方。"],"reply":["I see.","明白。"],"match":["uneven","ground","on uneven ground"]},
        {"line":["On stairs.","楼梯上。"],"reply":["Good to know.","了解。"],"match":["stairs","on stairs"]},
        {"line":["Outdoors without my walker.","出门不带助行器时。"],"reply":["Thanks for explaining.","谢谢说明。"],"match":["outdoors","without","walker","outdoors without my walker"]}
      ]}},
    {"stage":["Sensation","感受"],"pins":[65,66,62],"ask":["How does it feel?","什么感觉？"],"word":"feel","meaning":"感觉","phrase":"stiff","note":"指僵硬不灵活。","ipa":["fiːl"],
      "choices":[
        {"line":["It feels stiff.","感觉僵硬。"],"reply":["Stiffness, okay.","僵硬，明白。"],"match":["feels","stiff","it feels stiff"]},
        {"line":["There's a sharp pain.","有刺痛。"],"reply":["Thank you for letting me know.","谢谢您告诉我。"],"match":["there's","sharp","pain","there's a sharp pain"]},
        {"line":["It's tiring.","很容易累。"],"reply":["Thanks for telling me.","谢谢告诉我。"],"match":["tiring","it's tiring"]}
      ]},
    {"stage":["Rest","休息"],"pins":[63,64,41],"ask":["Would you like to pause?","想暂停吗？"],"word":"pause","meaning":"暂停","phrase":"take a breather","note":"歇口气。","ipa":["pɔːz"],
      "choices":[
        {"line":["Yes, I need a breather.","想歇口气。"],"reply":["Of course.","当然。"],"match":["yes","breather","yes i need a breather"]},
        {"line":["Can we talk first?","可以先聊聊吗？"],"reply":["Sure.","可以。"],"match":["talk","first","can we talk first"]},
        {"line":["I'd like to stop for today.","今天想先到这里。"],"reply":["Let's wrap up.","那我们收尾吧。"],"match":["stop","today","i'd like to stop for today"]}
      ],
      "variant":{"stage":["Pain","疼痛"],"branch":1,"pins":[66,63,61],"ask":["When does the pain ease up?","什么时候疼痛会减轻？"],"word":"pain","meaning":"疼痛","phrase":"ease up","note":"缓和。","ipa":["peɪn"],
      "choices":[
        {"line":["When I'm resting.","休息时。"],"reply":["I'll note that.","我记下。"],"match":["when","i'm","resting","when i'm resting"]},
        {"line":["It hasn't eased up.","一直没缓解。"],"reply":["Thanks for letting me know.","谢谢您告诉我。"],"match":["hasn't","eased","up","it hasn't eased up"]},
        {"line":["It varies.","不一定。"],"reply":["Let's discuss the pattern.","我们聊聊变化规律。"],"match":["varies","it varies"]}
      ]}},
    {"stage":["Plan","下次安排"],"pins":[43,61,66],"ask":["How should we review your plan?","怎么和您一起过一下计划？"],"word":"plan","meaning":"计划","phrase":"walk me through","note":"一步步讲解。","ipa":["plæn"],
      "choices":[
        {"line":["Could you write it down?","能写下来吗？"],"reply":["I can do that.","可以。"],"match":["write","down","could you write it down"]},
        {"line":["Can you walk me through it?","能逐步讲解吗？"],"reply":["Absolutely.","当然。"],"match":["walk","through","can you walk me through it"]},
        {"line":["Can I bring someone next time?","下次能带个人来吗？"],"reply":["Let's plan for that.","我们来安排。"],"match":["bring","someone","next","time","can i bring someone next time"]}
      ]},
    {"stage":["Follow-up","复诊"],"pins":[39,61,57],"ask":["What should we check at your next visit?","下次想复查哪方面？"],"word":"visit","meaning":"就诊","phrase":"range of motion","note":"关节活动范围。","ipa":["ˈvɪz.ɪt"],
      "choices":[
        {"line":["My range of motion.","关节活动范围。"],"reply":["We'll review it together.","到时一起看。"],"match":["range","motion","my range of motion"]},
        {"line":["My walking distance.","步行距离。"],"reply":["I'll put that down.","我记下来。"],"match":["walking","distance","my walking distance"]},
        {"line":["How I manage at home.","在家能否自理。"],"reply":["We'll start with that.","到时先谈这个。"],"match":["manage","home","how i manage at home"]}
      ]}
  ]},
  {"id":"baby","face":[163,54],"role":["Parent","家长"],"title":["Share childcare duties","交接照看宝宝、找用品、准备出门"],"scale":20,
    "rounds":[
    {"stage":["Handoff","交接"],"pins":[21,23,7],"ask":["Can you take over for a bit?","你能接手一会儿吗？"],"word":"take over","meaning":"接替","phrase":"take over","note":"接手照看。","ipa":["ˈteɪk ˌoʊ.vɚ","ˈteɪk ˌəʊ.və"],
      "choices":[
        {"line":["Sure, I'll take over.","好，我来。"],"reply":["Thanks a lot.","太谢谢了。"],"match":["sure","take","over","sure i'll take over"]},
        {"line":["Give me a minute.","等我一分钟。"],"reply":["No rush.","不着急。"],"match":["give","minute","give me a minute"]},
        {"line":["Can we do it together?","我们一起好吗？"],"reply":["Of course.","当然。"],"match":["together","can we do it together"]}
      ]},
    {"stage":["Routine","近况"],"pins":[21,27,35],"ask":["What did I miss?","刚才有什么事？"],"word":"miss","meaning":"错过","phrase":"just woke up","note":"刚睡醒。","ipa":["mɪs"],
      "choices":[
        {"line":["The baby just woke up.","宝宝刚醒。"],"reply":["Good timing.","正巧。"],"match":["baby","woke","up","the baby just woke up"]},
        {"line":["We finished a bottle.","刚喝完一瓶。"],"reply":["Thanks for the update.","谢谢告诉我。"],"match":["finished","bottle","we finished a bottle"]},
        {"line":["We read a book.","刚看了本书。"],"reply":["Sounds like fun.","听起来不错。"],"match":["read","book","we read a book"]}
      ],
      "variant":{"stage":["Tasks","分工"],"branch":2,"pins":[41,43,47],"ask":["Which job would you like?","你想负责哪件事？"],"word":"job","meaning":"任务","phrase":"I'll handle…","note":"交给我来办。","ipa":["dʒɑːb","dʒɒb"],
      "choices":[
        {"line":["I'll pack the bag.","我来收拾包。"],"reply":["That helps.","帮大忙了。"],"match":["pack","bag","i'll pack the bag"]},
        {"line":["I'll grab the wipes.","我去拿湿巾。"],"reply":["Thanks.","谢谢。"],"match":["grab","wipes","i'll grab the wipes"]},
        {"line":["I'll find a clean outfit.","我找套干净衣服。"],"reply":["Good idea.","好主意。"],"match":["find","clean","outfit","i'll find a clean outfit"]}
      ]}},
    {"stage":["Supplies","找用品"],"pins":[43,47,68],"ask":["Where are the spare diapers?","备用尿布在哪儿？"],"word":"diapers","meaning":"尿布","phrase":"spare","note":"备用的。","ipa":["ˈdaɪ.ə.pɚz","ˈdaɪ.ə.pəz"],
      "choices":[
        {"line":["In the diaper bag.","在妈咪包里。"],"reply":["Found them.","找到了。"],"match":["diaper","bag","in the diaper bag"]},
        {"line":["By the changing table.","尿布台旁边。"],"reply":["I see them.","看到了。"],"match":["by","changing","table","by the changing table"]},
        {"line":["I just used the last one.","刚用了最后一片。"],"reply":["I'll add them to the list.","我记进购物清单。"],"match":["used","last","one","i just used the last one"]}
      ]},
    {"stage":["Clothes","换洗衣物"],"pins":[72,73,74],"ask":["Do we have a change of clothes?","有换洗衣物吗？"],"word":"clothes","meaning":"衣物","phrase":"a change of clothes","note":"一套备用衣服。","ipa":["kloʊðz","kləʊðz"],
      "choices":[
        {"line":["There's a onesie.","有件连体衣。"],"reply":["Great.","好。"],"match":["there's","onesie","there's a onesie"]},
        {"line":["Just extra socks.","只有备用袜子。"],"reply":["I'll get an outfit.","我去拿套衣服。"],"match":["extra","socks","just extra socks"]},
        {"line":["I'll pack a full set.","我装一整套。"],"reply":["Thanks.","谢谢。"],"match":["pack","full","set","i'll pack a full set"]}
      ],
      "variant":{"stage":["Shopping","补货"],"branch":2,"pins":[47,43,68],"ask":["Anything else we're out of?","还有什么用完了？"],"word":"out of","meaning":"用完","phrase":"run low","note":"快用完。","ipa":["ˈaʊt əv"],
      "choices":[
        {"line":["We're out of wipes.","湿巾用完了。"],"reply":["I'll pick some up.","我去买些。"],"match":["out","wipes","we're out of wipes"]},
        {"line":["We're low on soap.","洗手液快没了。"],"reply":["I'll check the cabinet.","我看看柜子。"],"match":["low","soap","we're low on soap"]},
        {"line":["That's all.","就这些。"],"reply":["Okay.","好。"],"match":["that's all"]}
      ]}},
    {"stage":["Walk","出门"],"pins":[61,62,67],"ask":["Who's getting the stroller?","谁去拿婴儿车？"],"word":"stroller","meaning":"婴儿车","phrase":"grab","note":"顺手拿。","ipa":["ˈstroʊ.lɚ","ˈstrəʊ.lə"],
      "choices":[
        {"line":["I'll grab it.","我去拿。"],"reply":["I'll get the bag.","我拿包。"],"match":["grab","i'll grab it"]},
        {"line":["Could you get it?","你去拿好吗？"],"reply":["Sure.","好。"],"match":["could you get it"]},
        {"line":["Is it by the door?","在门边吗？"],"reply":["Yes, right there.","对，在那儿。"],"match":["by","door","is it by the door"]}
      ]},
    {"stage":["Toys","玩具"],"pins":[75,76,80],"ask":["What should we bring for the walk?","散步带什么？"],"word":"walk","meaning":"散步","phrase":"bring along","note":"随身带上。","ipa":["wɔːk"],
      "choices":[
        {"line":["The little rabbit.","小兔子。"],"reply":["I'll bring it along.","我带上。"],"match":["little","rabbit","the little rabbit"]},
        {"line":["The rattle.","摇铃。"],"reply":["I've got it.","我拿着了。"],"match":["rattle","the rattle"]},
        {"line":["A board book.","一本硬纸板书。"],"reply":["Let's take this one.","拿这本吧。"],"match":["board","book","a board book"]}
      ]}
  ]},
  {"id":"vet","face":[449,92],"role":["Vet","兽医"],"title":["Take a pet to the vet","描述宠物异常、查记录、问费用"],"scale":20,
    "rounds":[
    {"stage":["Visit","来意"],"pins":[21,3,39],"ask":["What brings your dog in today?","今天带狗来看什么？"],"word":"dog","meaning":"狗","phrase":"hasn't been…","note":"最近一直没怎么做某事。","ipa":["dɑːɡ","dɒɡ"],
      "choices":[
        {"line":["He hasn't been eating much.","它最近吃得少。"],"reply":["Let's talk about meals.","聊聊吃饭吧。"],"match":["hasn't","been","eating","much","he hasn't been eating much"]},
        {"line":["He's limping.","它走路一瘸一拐。"],"reply":["I'll ask about his leg.","我问下腿的情况。"],"match":["limping","he's limping"]},
        {"line":["He's scratching his ear.","它老挠耳朵。"],"reply":["Let's talk about that.","我们说说看。"],"match":["scratching","his","ear","he's scratching his ear"]}
      ]},
    {"stage":["History","起始时间"],"pins":[39,45,21],"ask":["When did you first notice this?","什么时候发现的？"],"word":"notice","meaning":"注意到","phrase":"a few days ago","note":"几天前。","ipa":["ˈnoʊ.tɪs","ˈnəʊ.tɪs"],
      "choices":[
        {"line":["Last night.","昨晚。"],"reply":["Okay.","好的。"],"match":["last","night","last night"]},
        {"line":["Three days ago.","三天前。"],"reply":["I'll make a note.","我记下。"],"match":["three","days","ago","three days ago"]},
        {"line":["It's been a while.","有一阵了。"],"reply":["Let's go through the history.","看看之前的情况。"],"match":["been","while","it's been a while"]}
      ],
      "variant":{"stage":["Leg","跛行"],"branch":1,"pins":[33,17,21],"ask":["Which leg is it?","哪条腿？"],"word":"leg","meaning":"腿","phrase":"hind leg","note":"后腿。","ipa":["leɡ"],
      "choices":[
        {"line":["His left front leg.","左前腿。"],"reply":["Got it.","知道了。"],"match":["left","front","leg","his left front leg"]},
        {"line":["One of his hind legs.","一条后腿。"],"reply":["I see.","明白。"],"match":["one","hind","legs","one of his hind legs"]},
        {"line":["I have a video.","我拍了视频。"],"reply":["Let's watch it.","一起看看。"],"match":["video","i have a video"]}
      ]}},
    {"stage":["Appetite","饮食"],"pins":[70,71,72],"ask":["How's his appetite today?","今天食欲怎么样？"],"word":"appetite","meaning":"食欲","phrase":"turn down","note":"拒绝吃。","ipa":["ˈæp.ə.taɪt"],
      "choices":[
        {"line":["He skipped breakfast.","早饭没吃。"],"reply":["I'll note that.","我记下。"],"match":["skipped","breakfast","he skipped breakfast"]},
        {"line":["He ate as usual.","照常吃了。"],"reply":["All right.","好。"],"match":["ate","usual","he ate as usual"]},
        {"line":["He turned down his treats.","连零食都不吃了。"],"reply":["Thanks for mentioning that.","谢谢您说明。"],"match":["turned","down","his","treats","he turned down his treats"]}
      ]},
    {"stage":["Records","病历"],"pins":[47,39,49],"ask":["Did you bring his records?","带它的病历了吗？"],"word":"records","meaning":"记录","phrase":"vaccination records","note":"疫苗接种记录。","ipa":["ˈrek.ɚdz","ˈrek.ɔːdz"],
      "choices":[
        {"line":["Here's his vaccination record.","这是疫苗记录。"],"reply":["Thank you.","谢谢。"],"match":["here's","his","vaccination","record","here's his vaccination record"]},
        {"line":["The other clinic has them.","在另一家诊所。"],"reply":["We can request them.","可以申请调阅。"],"match":["other","clinic","them","the other clinic has them"]},
        {"line":["They're on my phone.","手机上有。"],"reply":["Let's take a look.","我们看看。"],"match":["they're","phone","they're on my phone"]}
      ],
      "variant":{"stage":["Changes","变化"],"branch":2,"pins":[69,71,72],"ask":["Any other changes?","还有别的变化吗？"],"word":"changes","meaning":"变化","phrase":"less than usual","note":"比平时少。","ipa":["ˈtʃeɪn.dʒɪz"],
      "choices":[
        {"line":["He drinks less than usual.","喝水也少了。"],"reply":["I'll record that.","我会记录。"],"match":["drinks","less","than","usual","he drinks less than usual"]},
        {"line":["He sleeps more.","睡得更多了。"],"reply":["Thanks.","谢谢。"],"match":["sleeps","more","he sleeps more"]},
        {"line":["Nothing else I've noticed.","没注意到其他变化。"],"reply":["Okay.","好。"],"match":["nothing","else","i've","noticed","nothing else i've noticed"]}
      ]}},
    {"stage":["Cost","费用"],"pins":[39,45,21],"ask":["Would you like an estimate?","需要费用预估吗？"],"word":"estimate","meaning":"费用估算","phrase":"itemized","note":"分项列明的。","ipa":["ˈes.tə.mət","ˈes.tɪ.mət"],
      "choices":[
        {"line":["Yes, an itemized one.","要一份明细。"],"reply":["I'll prepare one.","我来准备。"],"match":["yes","itemized","one","yes an itemized one"]},
        {"line":["What's the exam fee?","检查费多少？"],"reply":["I'll check the fee.","我查一下。"],"match":["exam","fee","what's the exam fee"]},
        {"line":["Can we discuss the options?","能谈谈有哪些选择吗？"],"reply":["Certainly.","当然。"],"match":["discuss","options","can we discuss the options"]}
      ]},
    {"stage":["Follow-up","联系"],"pins":[21,39,35],"ask":["How can we reach you?","怎么联系您？"],"word":"reach","meaning":"联系","phrase":"on file","note":"已存档。","ipa":["riːtʃ"],
      "choices":[
        {"line":["Use the number on file.","用登记的号码。"],"reply":["Will do.","好的。"],"match":["use","number","file","use the number on file"]},
        {"line":["Email works best.","发邮件最方便。"],"reply":["Let's verify it.","核对一下吧。"],"match":["email","works","best","email works best"]},
        {"line":["Can I call back later?","我能晚点回电吗？"],"reply":["Here's our number.","这是我们的号码。"],"match":["call","back","later","can i call back later"]}
      ]}
  ]},
  {"id":"campus","face":[293,237],"role":["Student guide","学生向导"],"title":["Find your way around campus","找教学楼、迎新签到、问社团"],"scale":27,
    "rounds":[
    {"stage":["Welcome","迎新"],"pins":[64,13,15],"ask":["First day on campus?","第一天来学校？"],"word":"campus","meaning":"校园","phrase":"new here","note":"初来乍到。","ipa":["ˈkæm.pəs"],
      "choices":[
        {"line":["Yes, I'm new here.","是的，刚来。"],"reply":["Welcome!","欢迎！"],"match":["yes","new","yes i'm new here"]},
        {"line":["I'm a transfer student.","我是转学生。"],"reply":["Glad you're here.","欢迎你来。"],"match":["transfer","student","i'm a transfer student"]},
        {"line":["I'm here for a tour.","我来参观校园。"],"reply":["The tour starts just over there.","集合点就在附近。"],"match":["tour","i'm here for a tour"]}
      ]},
    {"stage":["Map","地图"],"pins":[13,1,11],"ask":["What are you trying to find?","你在找什么？"],"word":"find","meaning":"寻找","phrase":"looking for","note":"找某个地方。","ipa":["faɪnd"],
      "choices":[
        {"line":["The main library.","主图书馆。"],"reply":["Look for the stone arch.","找一下那座石拱门。"],"match":["main","library","the main library"]},
        {"line":["The student center.","学生活动中心。"],"reply":["It's across the lawn.","在草坪对面。"],"match":["student","center","the student center"]},
        {"line":["My lecture hall.","我的阶梯教室。"],"reply":["Let's check the map.","看看地图。"],"match":["lecture","hall","my lecture hall"]}
      ],
      "variant":{"stage":["Tour","导览"],"branch":2,"pins":[64,13,21],"ask":["Did you register for the tour?","报名导览了吗？"],"word":"register","meaning":"报名","phrase":"sign up","note":"报名参加。","ipa":["ˈredʒ.ɪs.tɚ","ˈredʒ.ɪs.tə"],
      "choices":[
        {"line":["Yes, under Lin.","对，姓林。"],"reply":["You're on the list.","名单上有你。"],"match":["yes","under","lin","yes under lin"]},
        {"line":["Can I join now?","现在能参加吗？"],"reply":["We have room.","还有位置。"],"match":["join","now","can i join now"]},
        {"line":["I booked the noon tour.","我约了中午的场。"],"reply":["Meet here at noon.","中午在这儿集合。"],"match":["booked","noon","tour","i booked the noon tour"]}
      ]}},
    {"stage":["Route","路线"],"pins":[13,21,33],"ask":["Would you like a shortcut?","想走近路吗？"],"word":"shortcut","meaning":"近路","phrase":"cut across","note":"抄近路穿过。","ipa":["ˈʃɔːrt.kʌt","ˈʃɔːt.kʌt"],
      "choices":[
        {"line":["Yes, which way?","好，怎么走？"],"reply":["Cut across the quad.","穿过校园广场。"],"match":["yes","which","way","yes which way"]},
        {"line":["Is there a step-free route?","有无台阶路线吗？"],"reply":["Take the paved path.","走铺好的路。"],"match":["step","free","route","is there a step free route"]},
        {"line":["How far is it?","有多远？"],"reply":["Five minutes on foot.","步行五分钟。"],"match":["far","how far is it"]}
      ]},
    {"stage":["Activities","社团"],"pins":[15,31,64],"ask":["Interested in any clubs?","对什么社团感兴趣？"],"word":"clubs","meaning":"社团","phrase":"check out","note":"去了解一下。","ipa":["klʌbz"],
      "choices":[
        {"line":["I'd like to try a sport.","想试试运动。"],"reply":["Check out the Frisbee club.","看看飞盘社。"],"match":["try","sport","i'd like to try a sport"]},
        {"line":["Anything for artists?","有美术类的吗？"],"reply":["Try the art club.","看看美术社。"],"match":["anything","artists","anything for artists"]},
        {"line":["I'm just browsing.","我先随便看看。"],"reply":["Take your time.","慢慢看。"],"match":["i'm","browsing","i'm just browsing"]}
      ],
      "variant":{"stage":["Map","留存路线"],"branch":0,"pins":[13,53,21],"ask":["Want a picture of the map?","要拍张地图吗？"],"word":"picture","meaning":"照片","phrase":"take a picture","note":"拍张照。","ipa":["ˈpɪk.tʃɚ","ˈpɪk.tʃə"],
      "choices":[
        {"line":["Can I take one?","可以拍吗？"],"reply":["Go ahead.","可以。"],"match":["take","one","can i take one"]},
        {"line":["Is there a digital map?","有电子地图吗？"],"reply":["It's on the campus site.","学校网站上有。"],"match":["digital","map","is there a digital map"]},
        {"line":["I'll remember the route.","我记得住路线。"],"reply":["Great.","好。"],"match":["remember","route","i'll remember the route"]}
      ]}},
    {"stage":["Travel","校内交通"],"pins":[17,65,13],"ask":["How will you get around?","平时怎么在校内出行？"],"word":"around","meaning":"四处出行","phrase":"get around","note":"出行方式。","ipa":["əˈraʊnd"],
      "choices":[
        {"line":["Can I bring a bike?","可以带自行车吗？"],"reply":["There are racks over there.","那边有停车架。"],"match":["bring","bike","can i bring a bike"]},
        {"line":["Is there a shuttle?","有校车吗？"],"reply":["I'll show you the stop.","我指给你看车站。"],"match":["shuttle","is there a shuttle"]},
        {"line":["I'll walk.","我走路。"],"reply":["Most places are close.","大部分地方都不远。"],"match":["walk","i'll walk"]}
      ]},
    {"stage":["Finish","告别"],"pins":[64,15,13],"ask":["Anything else before you go?","走之前还有什么问题？"],"word":"else","meaning":"其他事情","phrase":"point me toward","note":"给我指个方向。","ipa":["els"],
      "choices":[
        {"line":["Where do I check in?","在哪里签到？"],"reply":["At the blue table.","在蓝色桌子那儿。"],"match":["where","check","where do i check in"]},
        {"line":["Could you point me toward the café?","咖啡馆往哪儿走？"],"reply":["Just past the bikes.","就在自行车那头。"],"match":["point","toward","caf","could you point me toward the caf"]},
        {"line":["Thanks, I'm all set.","谢谢，都清楚了。"],"reply":["Enjoy your first day!","祝你第一天愉快！"],"match":["i'm","set","thanks i'm all set"]}
      ]}
  ]},
  {"id":"classroom","face":[622,105],"role":["Professor","教授"],"title":["Speak up in a lecture","举手提问、读图、确认作业"],"scale":20,
    "rounds":[
    {"stage":["Question","课堂提问"],"pins":[1,61,9],"ask":["Did you have a question?","你有问题吗？"],"word":"question","meaning":"问题","phrase":"go over","note":"再讲解一遍。","ipa":["ˈkwes.tʃən"],
      "choices":[
        {"line":["Could you repeat that?","能重复一下吗？"],"reply":["Sure.","当然。"],"match":["repeat","could you repeat that"]},
        {"line":["Could you explain the graph?","能讲讲这张图吗？"],"reply":["Let's look at it.","我们来看。"],"match":["explain","graph","could you explain the graph"]},
        {"line":["Can I give an example?","我能举个例子吗？"],"reply":["Yes, let's choose a topic.","可以，我们选个话题吧。"],"match":["give","example","can i give an example"]}
      ]},
    {"stage":["Focus","定位内容"],"pins":[9,21,35],"ask":["Which part should we focus on?","我们重点看哪部分？"],"word":"part","meaning":"部分","phrase":"the part about","note":"有关某事的部分。","ipa":["pɑːrt","pɑːt"],
      "choices":[
        {"line":["The last slide.","上一张幻灯片。"],"reply":["I'll go back.","我翻回去。"],"match":["last","slide","the last slide"]},
        {"line":["The example about prices.","价格的例子。"],"reply":["Let's revisit it.","我们再看一遍。"],"match":["example","about","prices","the example about prices"]},
        {"line":["The two curves.","那两条曲线。"],"reply":["Look at the board.","请看黑板。"],"match":["two","curves","the two curves"]}
      ],
      "variant":{"stage":["Graph","读图"],"branch":1,"pins":[25,27,39],"ask":["Which axis is unclear?","哪个坐标轴没看懂？"],"word":"axis","meaning":"坐标轴","phrase":"stand for","note":"代表。","ipa":["ˈæk.sɪs"],
      "choices":[
        {"line":["What does the vertical axis show?","纵轴表示什么？"],"reply":["It shows price here.","这里是价格。"],"match":["vertical","show","what does the vertical axis show"]},
        {"line":["Is quantity on the horizontal axis?","横轴是数量吗？"],"reply":["Yes, in this graph.","这张图里是的。"],"match":["quantity","horizontal","is quantity on the horizontal axis"]},
        {"line":["What do the units stand for?","单位是什么意思？"],"reply":["Let's check the labels.","我们看看标注。"],"match":["units","stand","what do the units stand for"]}
      ]}},
    {"stage":["Check","确认理解"],"pins":[1,9,41],"ask":["Does that make sense?","这样说清楚了吗？"],"word":"make sense","meaning":"讲得通","phrase":"if I understand correctly","note":"如果我理解得没错。","ipa":["ˈmeɪk sens"],
      "choices":[
        {"line":["Could we try another example?","能再举个例子吗？"],"reply":["Let's use coffee prices.","就用咖啡价格吧。"],"match":["try","another","example","could we try another example"]},
        {"line":["Can I put it in my own words?","我能用自己的话说一遍吗？"],"reply":["Please do.","请讲。"],"match":["put","own","words","can i put it in my own words"]},
        {"line":["Yes, I see it now.","现在明白了。"],"reply":["Good.","很好。"],"match":["yes","see","now","yes i see it now"]}
      ]},
    {"stage":["Notes","笔记"],"pins":[45,49,51],"ask":["Do you need time for notes?","需要时间记笔记吗？"],"word":"notes","meaning":"笔记","phrase":"jot down","note":"快速记下。","ipa":["noʊts","nəʊts"],
      "choices":[
        {"line":["Just a minute.","给我一分钟。"],"reply":["Take a minute.","好，等一分钟。"],"match":["minute","just a minute"]},
        {"line":["Will you post the slides?","会上传课件吗？"],"reply":["After class.","下课后会。"],"match":["will","post","slides","will you post the slides"]},
        {"line":["I've got it.","记好了。"],"reply":["Great.","好。"],"match":["i've","got","i've got it"]}
      ],
      "variant":{"stage":["Example","举例"],"branch":0,"pins":[21,35,39],"ask":["What do you notice about these prices?","你发现这些价格有什么特点？"],"word":"notice","meaning":"注意到","phrase":"compared with","note":"与某项相比。","ipa":["ˈnoʊ.tɪs","ˈnəʊ.tɪs"],
      "choices":[
        {"line":["They went up.","涨了。"],"reply":["Right.","对。"],"match":["went","up","they went up"]},
        {"line":["The gap got smaller.","差距缩小了。"],"reply":["Good observation.","观察得好。"],"match":["gap","got","smaller","the gap got smaller"]},
        {"line":["Compared with which year?","跟哪一年比？"],"reply":["Use last year.","跟去年比。"],"match":["compared","which","year","compared with which year"]}
      ]}},
    {"stage":["Assignment","作业"],"pins":[55,41,45],"ask":["Questions about the assignment?","作业有疑问吗？"],"word":"assignment","meaning":"作业","phrase":"due","note":"截止应交。","ipa":["əˈsaɪn.mənt"],
      "choices":[
        {"line":["When is it due?","什么时候交？"],"reply":["Friday at noon.","周五中午。"],"match":["when","due","when is it due"]},
        {"line":["Can we work in pairs?","能两人合作吗？"],"reply":["For this one, yes.","这次可以。"],"match":["work","pairs","can we work in pairs"]},
        {"line":["Which chapter should we read?","要读哪一章？"],"reply":["Chapter three.","第三章。"],"match":["which","chapter","read","which chapter should we read"]}
      ]},
    {"stage":["Follow-up","课后"],"pins":[55,1,11],"ask":["Need any help after class?","课后还需要帮助吗？"],"word":"help","meaning":"帮助","phrase":"office hours","note":"教师固定答疑时间。","ipa":["help"],
      "choices":[
        {"line":["When are your office hours?","什么时候答疑？"],"reply":["Tuesday afternoons.","周二下午。"],"match":["when","office","hours","when are your office hours"]},
        {"line":["Can I email you a question?","能邮件提问吗？"],"reply":["Include the course number.","请写上课程号。"],"match":["email","question","can i email you a question"]},
        {"line":["I'll ask my study group.","我去问学习小组。"],"reply":["Good idea.","好主意。"],"match":["ask","study","group","i'll ask my study group"]}
      ]}
  ]},
  {"id":"library","face":[125,138],"role":["Librarian","图书管理员"],"title":["Find academic sources","找指定书目、数据库和馆际互借"],"scale":20,
    "rounds":[
    {"stage":["Help","咨询"],"pins":[21,17,61],"ask":["What are you researching?","在研究什么？"],"word":"researching","meaning":"研究","phrase":"track down","note":"费些工夫找资料。","ipa":["rɪˈsɝː.tʃɪŋ","rɪˈsɜː.tʃɪŋ"],
      "choices":[
        {"line":["I'm looking for a course book.","我找课程指定书。"],"reply":["Let's check the catalog.","查一下目录。"],"match":["looking","course","book","i'm looking for a course book"]},
        {"line":["I need a journal article.","需要一篇期刊文章。"],"reply":["Let's search the databases.","我们查数据库。"],"match":["journal","article","i need a journal article"]},
        {"line":["I'm researching city planning.","我在研究城市规划。"],"reply":["Let's narrow it down.","我们缩小一下范围。"],"match":["researching","city","planning","i'm researching city planning"]}
      ]},
    {"stage":["Search","检索"],"pins":[61,25,35],"ask":["Do you have a title?","有书名或题名吗？"],"word":"title","meaning":"题名","phrase":"on reserve","note":"课程保留书。","ipa":["ˈtaɪ.təl"],
      "choices":[
        {"line":["It's on the reading list.","在阅读清单上。"],"reply":["Let's pull that up.","调出来看看。"],"match":["reading","list","it's on the reading list"]},
        {"line":["I only know the author.","只知道作者。"],"reply":["We can search by name.","可以按姓名搜。"],"match":["only","know","author","i only know the author"]},
        {"line":["Is it on reserve?","是课程保留书吗？"],"reply":["I'll check course reserves.","我查一下保留书目。"],"match":["reserve","is it on reserve"]}
      ],
      "variant":{"stage":["Article","文章"],"branch":1,"pins":[61,17,13],"ask":["Do you have the citation?","有文献引文信息吗？"],"word":"citation","meaning":"引文信息","phrase":"full text","note":"全文。","ipa":["saɪˈteɪ.ʃən"],
      "choices":[
        {"line":["Here's the article title.","这是文章题目。"],"reply":["I'll search for it.","我搜一下。"],"match":["here's","article","title","here's the article title"]},
        {"line":["I have the journal and year.","有期刊名和年份。"],"reply":["That's a start.","可以从这查起。"],"match":["journal","year","i have the journal and year"]},
        {"line":["I only found the abstract.","我只找到了摘要。"],"reply":["Let's look for the full text.","找找全文。"],"match":["only","found","abstract","i only found the abstract"]}
      ]}},
    {"stage":["Access","获取资料"],"pins":[15,11,61],"ask":["How would you like to access it?","想怎么获取资料？"],"word":"access","meaning":"获取","phrase":"online access","note":"线上访问权限。","ipa":["ˈæk.ses"],
      "choices":[
        {"line":["Can I read it online?","能在线看吗？"],"reply":["I'll look for a link.","我找下链接。"],"match":["read","online","can i read it online"]},
        {"line":["I prefer a print copy.","想看纸质版。"],"reply":["Let's check the shelves.","查查馆藏。"],"match":["prefer","print","copy","i prefer a print copy"]},
        {"line":["I can't open the link.","我打不开链接。"],"reply":["Let me see the message.","我看看提示。"],"match":["can't","open","link","i can't open the link"]}
      ]},
    {"stage":["Location","馆藏位置"],"pins":[15,35,21],"ask":["Do you see the call number?","看到索书号了吗？"],"word":"call number","meaning":"索书号","phrase":"stacks","note":"藏书区。","ipa":["ˈkɔːl ˌnʌm.bɚ","ˈkɔːl ˌnʌm.bə"],
      "choices":[
        {"line":["Where are the stacks?","书库在哪儿？"],"reply":["Upstairs.","楼上。"],"match":["where","stacks","where are the stacks"]},
        {"line":["What do the letters mean?","字母代表什么？"],"reply":["They mark a subject area.","代表学科分类。"],"match":["letters","mean","what do the letters mean"]},
        {"line":["Could you write it down?","能写下来吗？"],"reply":["Sure.","可以。"],"match":["write","down","could you write it down"]}
      ],
      "variant":{"stage":["Login","登录"],"branch":2,"pins":[61,25,21],"ask":["Are you signed in with your campus account?","用学校账户登录了吗？"],"word":"account","meaning":"账户","phrase":"off campus","note":"校外。","ipa":["əˈkaʊnt"],
      "choices":[
        {"line":["Yes, but it says unavailable.","登录了，显示不可用。"],"reply":["Let's check our subscription.","我查下订阅情况。"],"match":["yes","but","says","unavailable","yes but it says unavailable"]},
        {"line":["I'm off campus most days.","我大多不在校。"],"reply":["I'll show you the library login.","我指给你看图书馆登录入口。"],"match":["i'm","off","campus","most","days"]},
        {"line":["I used my personal account.","用了个人账户。"],"reply":["Let's check the campus option.","看看学校登录选项。"],"match":["used","personal","account","i used my personal account"]}
      ]}},
    {"stage":["Request","馆际互借"],"pins":[21,61,35],"ask":["Do you need a printed copy from another library?","需要从其他图书馆申请纸质版吗？"],"word":"copy","meaning":"副本","phrase":"interlibrary loan","note":"馆际互借。","ipa":["ˈkɑː.pi","ˈkɒp.i"],
      "choices":[
        {"line":["How do I request an interlibrary loan?","怎么申请馆际互借？"],"reply":["Here's the request form.","这是申请表。"],"match":["request","interlibrary","loan","how do i request an interlibrary loan"]},
        {"line":["How long does it take?","要多久？"],"reply":["It varies by library.","各馆不同。"],"match":["long","take","how long does it take"]},
        {"line":["I'll try another edition.","我试下其他版本。"],"reply":["I'll show you the list.","我给你看版本列表。"],"match":["try","another","edition","i'll try another edition"]}
      ]},
    {"stage":["Study","自习"],"pins":[41,43,63],"ask":["Need a study space too?","也需要自习空间吗？"],"word":"study","meaning":"学习","phrase":"a study carrel","note":"单人自习隔间。","ipa":["ˈstʌd.i"],
      "choices":[
        {"line":["Is there a quiet floor?","有静音楼层吗？"],"reply":["Try the third floor.","去三楼看看。"],"match":["quiet","floor","is there a quiet floor"]},
        {"line":["Can I book a group room?","能预约小组讨论室吗？"],"reply":["Use the booking calendar.","用预约日历。"],"match":["book","group","room","can i book a group room"]},
        {"line":["A carrel would be great.","想用自习隔间。"],"reply":["There are some by the windows.","窗边就有。"],"match":["carrel","great","a carrel would be great"]}
      ]}
  ]},
  {"id":"dorm","face":[247,191],"role":["Roommate","室友"],"title":["Settle in with a roommate","分配空间、约定作息、协商访客"],"scale":20,
    "rounds":[
    {"stage":["Move-in","入住"],"pins":[1,33,21],"ask":["All set to move in?","准备好搬进来了吗？"],"word":"move in","meaning":"搬入","phrase":"give me a hand","note":"帮我一下。","ipa":["ˈmuːv ɪn"],
      "choices":[
        {"line":["Could you give me a hand?","能帮个忙吗？"],"reply":["Sure, let's grab those bags.","好，一起拿包。"],"match":["give","hand","could you give me a hand"]},
        {"line":["I'm almost unpacked.","快收拾好了。"],"reply":["That was quick!","真快！"],"match":["i'm","almost","unpacked","i'm almost unpacked"]},
        {"line":["Which bed is free?","哪张床空着？"],"reply":["The one by the window.","窗边那张。"],"match":["which","bed","free","which bed is free"]}
      ]},
    {"stage":["Storage","收纳"],"pins":[21,39,29],"ask":["How should we split the closet?","衣柜怎么分？"],"word":"split","meaning":"分配","phrase":"take the left","note":"用左边。","ipa":["splɪt"],
      "choices":[
        {"line":["I'll take the left.","我用左边。"],"reply":["I'll take the right.","那我用右边。"],"match":["take","left","i'll take the left"]},
        {"line":["Can we share the top shelf?","顶层共用好吗？"],"reply":["Works for me.","我没问题。"],"match":["share","top","shelf","can we share the top shelf"]},
        {"line":["I just need one drawer.","我只要一个抽屉。"],"reply":["This one's empty.","这个空着。"],"match":["one","drawer","i just need one drawer"]}
      ],
      "variant":{"stage":["Luggage","行李"],"branch":0,"pins":[33,29,37],"ask":["Where should I put your suitcase?","行李箱放哪儿？"],"word":"suitcase","meaning":"行李箱","phrase":"for now","note":"暂时。","ipa":["ˈsuːt.keɪs"],
      "choices":[
        {"line":["Under the bed.","床底下。"],"reply":["It fits.","放得下。"],"match":["under","bed","under the bed"]},
        {"line":["By the desk for now.","先放桌旁。"],"reply":["Right here.","就这儿。"],"match":["by","desk","now","by the desk for now"]},
        {"line":["I'll take it from here.","接下来我自己来。"],"reply":["No problem.","没问题。"],"match":["take","i'll take it from here"]}
      ]}},
    {"stage":["Schedule","作息"],"pins":[13,41,15],"ask":["Are you a morning person?","你是早起型吗？"],"word":"morning","meaning":"早晨","phrase":"night owl","note":"夜猫子。","ipa":["ˈmɔːr.nɪŋ","ˈmɔː.nɪŋ"],
      "choices":[
        {"line":["I'm a night owl.","我习惯晚睡。"],"reply":["I'll keep that in mind.","我记住了。"],"match":["night","owl","i'm a night owl"]},
        {"line":["I'm up by seven.","七点就起。"],"reply":["Me too.","我也是。"],"match":["up","by","seven","i'm up by seven"]},
        {"line":["It depends on my classes.","看课表。"],"reply":["Let's compare schedules.","我们对下课表。"],"match":["depends","classes","it depends on my classes"]}
      ]},
    {"stage":["Quiet","安静"],"pins":[55,75,41],"ask":["When do you need quiet time?","什么时候需要安静？"],"word":"quiet","meaning":"安静的","phrase":"keep it down","note":"小点声。","ipa":["ˈkwaɪ.ət"],
      "choices":[
        {"line":["After ten, please.","十点以后。"],"reply":["I'll keep it down.","我会小声些。"],"match":["after","ten","after ten please"]},
        {"line":["During video calls.","视频通话时。"],"reply":["Just let me know.","跟我说一声就好。"],"match":["during","video","calls","during video calls"]},
        {"line":["Before exams.","考试前。"],"reply":["Fair enough.","合理。"],"match":["before","exams","before exams"]}
      ],
      "variant":{"stage":["Lights","灯光"],"branch":0,"pins":[15,41,19],"ask":["Would a desk lamp bother you at night?","晚上开台灯会影响你吗？"],"word":"lamp","meaning":"灯","phrase":"lights out","note":"关灯就寝。","ipa":["læmp"],
      "choices":[
        {"line":["That's fine.","没问题。"],"reply":["Thanks.","谢谢。"],"match":["fine","that's fine"]},
        {"line":["Could you point it away?","能朝另一边照吗？"],"reply":["Sure.","可以。"],"match":["point","away","could you point it away"]},
        {"line":["Let's turn the lights off by midnight.","最晚十二点熄灯吧。"],"reply":["Deal.","说定了。"],"match":["let's","turn","lights","off","by"]}
      ]}},
    {"stage":["Food","共用冰箱"],"pins":[61,62,69],"ask":["How should we share the fridge?","冰箱怎么共用？"],"word":"fridge","meaning":"冰箱","phrase":"label","note":"标上名字。","ipa":["frɪdʒ"],
      "choices":[
        {"line":["Let's label our food.","给食物贴名字吧。"],"reply":["Good idea.","好主意。"],"match":["let's","label","our","let's label our food"]},
        {"line":["One shelf each?","一人一层？"],"reply":["Sounds good.","行。"],"match":["one","shelf","each","one shelf each"]},
        {"line":["Can we share milk?","牛奶能一起买吗？"],"reply":["We can take turns.","我们轮流买。"],"match":["share","milk","can we share milk"]}
      ]},
    {"stage":["Guests","访客"],"pins":[41,53,1],"ask":["Can friends come over?","朋友可以过来吗？"],"word":"come over","meaning":"来访","phrase":"a heads-up","note":"事先打个招呼。","ipa":["ˈkʌm ˌoʊ.vɚ","ˈkʌm ˌəʊ.və"],
      "choices":[
        {"line":["Just give me a heads-up.","提前告诉我就行。"],"reply":["I'll text first.","我先发消息。"],"match":["give","heads","up","just give me a heads up"]},
        {"line":["Weekends work best.","周末最好。"],"reply":["Okay.","好。"],"match":["weekends","work","best","weekends work best"]},
        {"line":["Let's check before inviting anyone.","邀请前彼此问一下吧。"],"reply":["Agreed.","同意。"],"match":["let's","check","before","inviting","anyone"]}
      ]}
  ]},
  {"id":"dininghall","face":[650,105],"role":["Cashier","食堂收银员"],"title":["Use a meal plan","刷餐卡、查余额、找餐台"],"scale":27,
    "rounds":[
    {"stage":["Plan","用餐方式"],"pins":[51,55,64],"ask":["Using your meal plan today?","今天用校园餐计划吗？"],"word":"meal plan","meaning":"校园餐计划","phrase":"meal swipe","note":"指一次刷卡用餐的额度。","ipa":["ˈmiːl plæn"],
      "choices":[
        {"line":["Yes, one swipe.","对，刷一次。"],"reply":["Okay.","好。"],"match":["yes","one","swipe","yes one swipe"]},
        {"line":["I'm paying separately.","我单独付。"],"reply":["No problem.","没问题。"],"match":["i'm","paying","separately","i'm paying separately"]},
        {"line":["Can I bring a guest?","可以带客人吗？"],"reply":["Let's check your plan.","我查下您的套餐。"],"match":["bring","guest","can i bring a guest"]}
      ]},
    {"stage":["Card","刷卡"],"pins":[64,63,62],"ask":["Do you have your student ID?","带学生证了吗？"],"word":"ID","meaning":"身份证件","phrase":"student ID","note":"学生证。","ipa":["ˌaɪˈdiː"],
      "choices":[
        {"line":["Here it is.","在这里。"],"reply":["Tap it here.","这里刷。"],"match":["here it is"]},
        {"line":["I forgot it.","我忘带了。"],"reply":["Let's check your options.","看看还有什么办法。"],"match":["forgot","i forgot it"]},
        {"line":["Can I use the app?","可以用应用吗？"],"reply":["Show me the code.","给我看一下码。"],"match":["use","app","can i use the app"]}
      ],
      "variant":{"stage":["Guest","同行"],"branch":2,"pins":[55,51,61],"ask":["Do you have a guest pass?","有访客餐券吗？"],"word":"pass","meaning":"通行券","phrase":"guest pass","note":"给同行访客用的券。","ipa":["pæs","pɑːs"],
      "choices":[
        {"line":["One left, I think.","好像剩一张。"],"reply":["Let's check.","核对一下。"],"match":["left","think","one left i think"]},
        {"line":["Can I buy one?","能买一张吗？"],"reply":["I'll check the price.","我查下价格。"],"match":["buy","can i buy one"]},
        {"line":["They'll pay separately.","对方自己付。"],"reply":["That works.","可以。"],"match":["they'll","pay","separately","they'll pay separately"]}
      ]}},
    {"stage":["Balance","余额"],"pins":[63,55,62],"ask":["Want to check your balance?","要查余额吗？"],"word":"balance","meaning":"余额","phrase":"how many…left","note":"询问还剩多少。","ipa":["ˈbæl.əns"],
      "choices":[
        {"line":["How many swipes are left?","还剩几次？"],"reply":["You've got six left.","还剩六次。"],"match":["many","swipes","left","how many swipes are left"]},
        {"line":["Where can I check online?","网上哪里查？"],"reply":["Open the dining tab.","打开餐饮栏目。"],"match":["where","check","online","where can i check online"]},
        {"line":["Not right now.","暂时不用。"],"reply":["All right.","好。"],"match":["not","now","not right now"]}
      ]},
    {"stage":["Food","取餐"],"pins":[1,17,19],"ask":["Which station are you looking for?","您找哪个餐台？"],"word":"station","meaning":"餐台","phrase":"salad bar","note":"自选沙拉台。","ipa":["ˈsteɪ.ʃən"],
      "choices":[
        {"line":["The salad bar.","沙拉台。"],"reply":["On your left.","在左边。"],"match":["salad","bar","the salad bar"]},
        {"line":["Where's the hot food?","热菜在哪？"],"reply":["By the windows.","在窗边。"],"match":["where's","hot","where's the hot food"]},
        {"line":["Who can I ask about ingredients?","配料可以问谁？"],"reply":["I'll get the supervisor.","我请主管过来。"],"match":["who","ask","about","ingredients","who can i ask about ingredients"]}
      ],
      "variant":{"stage":["Swipes","剩余次数"],"branch":0,"pins":[51,55,64],"ask":["Need to know when those swipes expire?","想知道这些次数何时过期吗？"],"word":"expire","meaning":"到期","phrase":"roll over","note":"结转到下个周期。","ipa":["ɪkˈspaɪr","ɪkˈspaɪə"],
      "choices":[
        {"line":["Do they roll over?","会转到下期吗？"],"reply":["Let's check your plan.","看看套餐条款。"],"match":["roll","over","do they roll over"]},
        {"line":["When does the week reset?","每周何时重置？"],"reply":["I'll show you the calendar.","给您看日历。"],"match":["when","week","reset","when does the week reset"]},
        {"line":["I just needed the count.","只想知道次数。"],"reply":["Sure.","好。"],"match":["needed","count","i just needed the count"]}
      ]}},
    {"stage":["Drinks","饮料"],"pins":[65,66,47],"ask":["Looking for a drink?","想找饮料吗？"],"word":"drink","meaning":"饮料","phrase":"included","note":"包含在费用中。","ipa":["drɪŋk"],
      "choices":[
        {"line":["Are drinks included?","饮料包含在内吗？"],"reply":["Fountain drinks are.","饮料机上的都含。"],"match":["drinks","included","are drinks included"]},
        {"line":["Where's the water?","水在哪？"],"reply":["Next to the cups.","杯子旁。"],"match":["where's","water","where's the water"]},
        {"line":["Just milk.","只要牛奶。"],"reply":["It's in the cooler.","在冷柜里。"],"match":["milk","just milk"]}
      ]},
    {"stage":["Trays","回收"],"pins":[67,41,45],"ask":["Know where the tray return is?","知道餐盘回收处在哪吗？"],"word":"tray","meaning":"托盘","phrase":"drop off","note":"送到指定地点。","ipa":["treɪ"],
      "choices":[
        {"line":["Where do I drop this off?","这个放哪？"],"reply":["Under the return sign.","回收标志下面。"],"match":["where","drop","off","where do i drop this off"]},
        {"line":["Do I put the cup there too?","杯子也放那儿吗？"],"reply":["Use the rack for cups.","杯子放架子上。"],"match":["put","cup","too","do i put the cup there too"]},
        {"line":["I see it, thanks.","看到了，谢谢。"],"reply":["Have a good one!","祝您愉快！"],"match":["see","i see it thanks"]}
      ]}
  ]},
  {"id":"professor","face":[319,150],"role":["Professor","教授"],"title":["Discuss a paper in office hours","讨论初稿、申请延期、约定反馈"],"scale":20,
    "rounds":[
    {"stage":["Office hours","来意"],"pins":[5,21,1],"ask":["What would you like to discuss?","今天想讨论什么？"],"word":"discuss","meaning":"讨论","phrase":"office hours","note":"老师固定的答疑时段。","ipa":["dɪˈskʌs"],
      "choices":[
        {"line":["Could we look at my draft?","能看看我的初稿吗？"],"reply":["Let's read it together.","一起看吧。"],"match":["look","draft","could we look at my draft"]},
        {"line":["I'm struggling with the topic.","我还没想好选题。"],"reply":["Let's narrow it down.","我们缩小范围。"],"match":["i'm","struggling","topic","i'm struggling with the topic"]},
        {"line":["I need help with your feedback.","想请您解释一下批注。"],"reply":["Let's go through it.","我们逐项看。"],"match":["help","feedback","i need help with your feedback"]}
      ]},
    {"stage":["Argument","论点"],"pins":[21,27,51],"ask":["What's the main argument of your paper?","你论文的核心论点是什么？"],"word":"argument","meaning":"论点","phrase":"I argue that","note":"引出自己要论证的观点。","ipa":["ˈɑːrɡ.jə.mənt","ˈɑːɡ.jə.mənt"],
      "choices":[
        {"line":["I argue that commuters need later buses.","我认为通勤学生需要更晚的班车。"],"reply":["That's specific.","这个很具体。"],"match":["argue","commuters","later","buses","i argue that commuters need later buses"]},
        {"line":["I'm comparing two policies.","我正在对比两项政策。"],"reply":["Look for a central claim.","要提炼一个核心主张。"],"match":["comparing","two","policies","i'm comparing two policies"]},
        {"line":["I'm still working on it.","还在构思。"],"reply":["Start with your main question.","先想清楚核心问题。"],"match":["still","working","i'm still working on it"]}
      ],
      "variant":{"stage":["Comments","批注"],"branch":2,"pins":[23,25,51],"ask":["Which comment was unclear?","哪条批注不太明白？"],"word":"comment","meaning":"批注","phrase":"What do you mean by…","note":"礼貌追问具体含义。","ipa":["ˈkɑː.ment","ˈkɒm.ent"],
      "choices":[
        {"line":["What do you mean by scope?","您说的范围指什么？"],"reply":["How much the paper tries to cover.","指论文打算涉及多少内容。"],"match":["mean","by","scope","what do you mean by scope"]},
        {"line":["Why is this too broad?","这里为什么太宽泛？"],"reply":["It covers three different questions.","这里涉及三个不同问题。"],"match":["why","too","broad","why is this too broad"]},
        {"line":["Could you give an example?","能举个例子吗？"],"reply":["Try focusing on one campus.","比如只研究一所学校。"],"match":["give","example","could you give an example"]}
      ]}},
    {"stage":["Evidence","论据"],"pins":[35,33,21],"ask":["What evidence are you using?","你用了哪些论据？"],"word":"evidence","meaning":"证据","phrase":"draw on","note":"引用资料作为依据。","ipa":["ˈev.ə.dəns"],
      "choices":[
        {"line":["I draw on student interviews.","我用了学生访谈资料。"],"reply":["Explain how you chose them.","说明访谈对象是怎么选的。"],"match":["draw","student","interviews","i draw on student interviews"]},
        {"line":["I have survey data.","我有调查数据。"],"reply":["Describe your sample.","描述一下样本。"],"match":["survey","data","i have survey data"]},
        {"line":["I'm still looking for sources.","还在找文献。"],"reply":["Let's list some search terms.","我们列几个检索词。"],"match":["i'm","still","looking","sources","i'm still looking for sources"]}
      ]},
    {"stage":["Revision","修改"],"pins":[25,23,21],"ask":["What will you revise first?","打算先改哪里？"],"word":"revise","meaning":"修改","phrase":"rework","note":"重写或调整结构。","ipa":["rɪˈvaɪz"],
      "choices":[
        {"line":["I'll rework the introduction.","我先重写引言。"],"reply":["State the question early.","尽早点明问题。"],"match":["rework","introduction","i'll rework the introduction"]},
        {"line":["I'll narrow the topic.","我会缩小题目范围。"],"reply":["That should help.","这样会有帮助。"],"match":["narrow","topic","i'll narrow the topic"]},
        {"line":["I'll clarify the methods.","我会写清研究方法。"],"reply":["Include your reasoning.","记得说明选择理由。"],"match":["clarify","methods","i'll clarify the methods"]}
      ],
      "variant":{"stage":["Data","数据"],"branch":1,"pins":[35,33,37],"ask":["Can you explain this figure?","能讲一下这张图吗？"],"word":"figure","meaning":"图表","phrase":"the vertical axis","note":"纵轴。","ipa":["ˈfɪɡ.jɚ","ˈfɪɡ.ə"],
      "choices":[
        {"line":["The vertical axis shows travel time.","纵轴是通勤时间。"],"reply":["Add the units.","加上单位。"],"match":["vertical","axis","shows","travel","time"]},
        {"line":["These bars show group averages.","柱子表示各组均值。"],"reply":["Label the groups.","标明组别。"],"match":["bars","show","group","averages","these bars show group averages"]},
        {"line":["The caption needs work.","图注还得改。"],"reply":["Explain what the colors mean.","解释一下颜色代表什么。"],"match":["caption","needs","work","the caption needs work"]}
      ]}},
    {"stage":["Deadline","期限"],"pins":[19,39,5],"ask":["Can you meet the deadline?","能按时交吗？"],"word":"deadline","meaning":"截止日期","phrase":"extension","note":"延期，提出明确的新日期更便于协商。","ipa":["ˈded.laɪn"],
      "choices":[
        {"line":["Yes, by Friday.","可以，周五前。"],"reply":["Good.","好。"],"match":["yes","by","friday","yes by friday"]},
        {"line":["Could I have a two-day extension?","能延期两天吗？"],"reply":["Let's check the course policy.","我们看看课程规定。"],"match":["two","day","extension","could i have a two day extension"]},
        {"line":["Can I send an outline first?","能先交提纲吗？"],"reply":["Send it tomorrow.","明天发给我。"],"match":["send","outline","first","can i send an outline first"]}
      ]},
    {"stage":["Follow-up","反馈"],"pins":[19,41,21],"ask":["How should we follow up?","接下来怎么跟进？"],"word":"follow up","meaning":"跟进","phrase":"stop by","note":"顺路来一下。","ipa":["ˈfɑː.loʊ ʌp","ˈfɒl.əʊ ʌp"],
      "choices":[
        {"line":["May I stop by next week?","下周能再来答疑吗？"],"reply":["Tuesday works.","周二可以。"],"match":["may","stop","by","next","week"]},
        {"line":["Can I email the revision?","可以邮件发修改稿吗？"],"reply":["Yes, mark the changes.","可以，标一下改动。"],"match":["email","revision","can i email the revision"]},
        {"line":["Could you recommend a reading?","能推荐篇文献吗？"],"reply":["I'll send a reference.","我发给你文献信息。"],"match":["recommend","reading","could you recommend a reading"]}
      ]}
  ]},
  {"id":"lab","face":[413,79],"role":["Instructor","指导老师"],"title":["Share physics lab equipment","预约仪器、记录读数、交接设备"],"scale":20,
    "rounds":[
    {"stage":["Booking","预约"],"pins":[61,72,80],"ask":["Which bench did you reserve?","你预约了哪个实验台？"],"word":"bench","meaning":"实验台","phrase":"book a slot","note":"预约时段。","ipa":["bentʃ"],
      "choices":[
        {"line":["Bench three.","三号台。"],"reply":["That's by the window.","靠窗那张。"],"match":["three","bench three"]},
        {"line":["We're sharing a bench.","我们合用一张。"],"reply":["Thanks, I'll mark that down.","谢谢，我记下来。"],"match":["we're","sharing","we're sharing a bench"]},
        {"line":["I couldn't book a slot.","没约到时段。"],"reply":["Let's check the schedule.","我们查一下。"],"match":["couldn't","book","slot","i couldn't book a slot"]}
      ]},
    {"stage":["Equipment","设备"],"pins":[1,21,35],"ask":["What equipment do you need?","需要哪些设备？"],"word":"equipment","meaning":"设备","phrase":"equipment","note":"不可数，单件可说 a piece of equipment。","ipa":["ɪˈkwɪp.mənt"],
      "choices":[
        {"line":["The oscilloscope.","示波器。"],"reply":["It's on the left.","在左边。"],"match":["oscilloscope","the oscilloscope"]},
        {"line":["A prism and a lens.","三棱镜和透镜。"],"reply":["Check the optics bench.","看看光学台。"],"match":["prism","lens","a prism and a lens"]},
        {"line":["A stopwatch.","秒表。"],"reply":["There's one by the scale.","秤旁有一个。"],"match":["stopwatch","a stopwatch"]}
      ],
      "variant":{"stage":["Schedule","时段"],"branch":2,"pins":[59,61,72],"ask":["Would a later session work?","晚一点的时段行吗？"],"word":"session","meaning":"场次","phrase":"open slot","note":"空闲时段。","ipa":["ˈseʃ.ən"],
      "choices":[
        {"line":["Is there an opening at two?","两点有空位吗？"],"reply":["I see one.","有一个。"],"match":["opening","two","is there an opening at two"]},
        {"line":["Tomorrow would be better.","明天更好。"],"reply":["Let's check tomorrow.","看看明天。"],"match":["tomorrow","better","tomorrow would be better"]},
        {"line":["Can I join another group?","我能加入其他组吗？"],"reply":["I'll ask the group.","我问一下那组。"],"match":["join","another","group","can i join another group"]}
      ]}},
    {"stage":["Partner","分工"],"pins":[63,64,57],"ask":["Who's recording the readings?","谁记录读数？"],"word":"readings","meaning":"读数","phrase":"take turns","note":"轮流做。","ipa":["ˈriː.dɪŋz"],
      "choices":[
        {"line":["I'll take notes.","我记笔记。"],"reply":["Use the worksheet.","用记录表。"],"match":["notes","i'll take notes"]},
        {"line":["My partner will.","我的搭档来记。"],"reply":["Great.","好。"],"match":["partner","will","my partner will"]},
        {"line":["We'll take turns.","我们轮流。"],"reply":["That works.","可以。"],"match":["we'll","turns","we'll take turns"]}
      ]},
    {"stage":["Record","记录"],"pins":[57,59,7],"ask":["How will you record the results?","打算怎样记录结果？"],"word":"record","meaning":"记录","phrase":"log","note":"作为动词指逐条记录。","ipa":["rɪˈkɔːrd","rɪˈkɔːd"],
      "choices":[
        {"line":["In a spreadsheet.","电子表格里。"],"reply":["Include the units.","标好单位。"],"match":["spreadsheet","in a spreadsheet"]},
        {"line":["On graph paper.","在方格纸上。"],"reply":["Label both axes.","标明两个坐标轴。"],"match":["graph","paper","on graph paper"]},
        {"line":["Can we use the template?","能用模板吗？"],"reply":["I'll share it.","我发给你们。"],"match":["use","template","can we use the template"]}
      ],
      "variant":{"stage":["Handoff","交接"],"branch":2,"pins":[63,57,59],"ask":["How will you keep track of the turns?","轮换时怎么标记？"],"word":"track","meaning":"记录情况","phrase":"keep track of","note":"跟踪记录。","ipa":["træk"],
      "choices":[
        {"line":["We'll initial each row.","每行签上姓名首字母。"],"reply":["That works.","可以。"],"match":["initial","each","row","we'll initial each row"]},
        {"line":["We'll add timestamps.","我们加时间戳。"],"reply":["Good idea.","好主意。"],"match":["add","timestamps","we'll add timestamps"]},
        {"line":["We'll share one log.","共用一本记录簿。"],"reply":["Keep it together.","统一记录吧。"],"match":["share","one","log","we'll share one log"]}
      ]}},
    {"stage":["Issue","异常情况"],"pins":[7,1,61],"ask":["Any issues to report?","有问题要反馈吗？"],"word":"issues","meaning":"问题","phrase":"cut out","note":"突然中断。","ipa":["ˈɪʃ.uːz"],
      "choices":[
        {"line":["The screen keeps cutting out.","屏幕老是黑屏。"],"reply":["Let me check it.","我来检查。"],"match":["screen","keeps","cutting","out","the screen keeps cutting out"]},
        {"line":["A cable is missing.","少一根线。"],"reply":["I'll check the inventory.","我查清单。"],"match":["cable","missing","a cable is missing"]},
        {"line":["Everything worked.","都正常。"],"reply":["Great.","好。"],"match":["everything","worked","everything worked"]}
      ]},
    {"stage":["Return","归还"],"pins":[51,53,72],"ask":["Have you returned the equipment?","设备归还了吗？"],"word":"equipment","meaning":"设备","phrase":"check back in","note":"办理归还。","ipa":["ɪˈkwɪp.mənt"],
      "choices":[
        {"line":["Everything's back.","都放回去了。"],"reply":["Thanks.","谢谢。"],"match":["everything's","everything's back"]},
        {"line":["Where does this case go?","这个箱子放哪儿？"],"reply":["On the bottom shelf.","最下层架子。"],"match":["where","case","where does this case go"]},
        {"line":["Who signs it back in?","谁签收？"],"reply":["I'll sign for it.","我来签收。"],"match":["who","signs","who signs it back in"]}
      ]}
  ]},
  {"id":"conference","face":[492,166],"role":["Presenter","报告人"],"title":["Meet a poster presenter","海报交流、提问、交换联系方式"],"scale":27,
    "rounds":[
    {"stage":["Intro","开场"],"pins":[21,41,31],"ask":["Would you like a quick overview?","想听个简短介绍吗？"],"word":"overview","meaning":"概述","phrase":"walk me through","note":"带我过一遍。","ipa":["ˈoʊ.vɚ.vjuː","ˈəʊ.və.vjuː"],
      "choices":[
        {"line":["Yes, what's the main idea?","好，核心想法是什么？"],"reply":["We studied commuting time.","我们研究了通勤时间。"],"match":["yes","main","idea","yes what's the main idea"]},
        {"line":["Could we start with the chart?","能先看图吗？"],"reply":["Let's look at it.","来看一下。"],"match":["start","chart","could we start with the chart"]},
        {"line":["I caught your talk earlier.","我刚听了你的报告。"],"reply":["Thanks for coming.","谢谢你来。"],"match":["caught","talk","earlier","i caught your talk earlier"]}
      ]},
    {"stage":["Question","提问"],"pins":[25,27,31],"ask":["What are you most curious about?","你最想了解什么？"],"word":"curious","meaning":"好奇的","phrase":"I'm curious about","note":"委婉提出问题。","ipa":["ˈkjʊr.i.əs"],
      "choices":[
        {"line":["How did you recruit participants?","参与者怎么招募的？"],"reply":["Through campus newsletters.","通过校园简报。"],"match":["did","recruit","participants","how did you recruit participants"]},
        {"line":["How big was the sample?","样本多大？"],"reply":["About three hundred students.","约三百名学生。"],"match":["big","was","sample","how big was the sample"]},
        {"line":["What surprised you?","最意外的是什么？"],"reply":["The variation across campuses.","校际差异很大。"],"match":["surprised","what surprised you"]}
      ],
      "variant":{"stage":["Chart","读图"],"branch":1,"pins":[25,33,35],"ask":["Which graph caught your eye?","哪张图吸引了你？"],"word":"graph","meaning":"图表","phrase":"catch your eye","note":"引起你的注意。","ipa":["ɡræf","ɡrɑːf"],
      "choices":[
        {"line":["This scatterplot.","这张散点图。"],"reply":["Each dot is one student.","一个点代表一名学生。"],"match":["scatterplot","this scatterplot"]},
        {"line":["The bar chart.","柱状图。"],"reply":["Those are group averages.","那是各组平均值。"],"match":["bar","chart","the bar chart"]},
        {"line":["What does blue represent?","蓝色表示什么？"],"reply":["Students who commute by bus.","乘公交通勤的学生。"],"match":["blue","represent","what does blue represent"]}
      ]}},
    {"stage":["Methods","方法"],"pins":[23,31,55],"ask":["Are you working on something similar?","你也在做类似研究吗？"],"word":"similar","meaning":"相似的","phrase":"related work","note":"相关研究。","ipa":["ˈsɪm.ə.lɚ","ˈsɪm.ɪ.lə"],
      "choices":[
        {"line":["I study housing costs.","我研究住房成本。"],"reply":["There's some overlap.","两个课题有交集。"],"match":["study","housing","costs","i study housing costs"]},
        {"line":["I'm planning a survey.","在策划一项调查。"],"reply":["We can compare notes.","可以交流经验。"],"match":["planning","survey","i'm planning a survey"]},
        {"line":["I'm exploring topics.","还在选题。"],"reply":["Happy to chat.","欢迎交流。"],"match":["exploring","topics","i'm exploring topics"]}
      ]},
    {"stage":["Materials","索取资料"],"pins":[19,31,9],"ask":["Would the paper be useful?","论文对你有用吗？"],"word":"paper","meaning":"论文","phrase":"preprint","note":"预印本。","ipa":["ˈpeɪ.pɚ","ˈpeɪ.pə"],
      "choices":[
        {"line":["Is there a preprint?","有预印本吗？"],"reply":["I can send a link.","我可以发链接。"],"match":["preprint","is there a preprint"]},
        {"line":["Could I get the slides?","能拿到幻灯片吗？"],"reply":["I'll share the public version.","我发公开版。"],"match":["slides","could i get the slides"]},
        {"line":["May I photograph the poster?","能拍海报吗？"],"reply":["Sure, go ahead.","可以，请便。"],"match":["may","photograph","poster","may i photograph the poster"]}
      ],
      "variant":{"stage":["Survey","问卷"],"branch":1,"pins":[55,57,23],"ask":["Want to see our questionnaire?","想看看我们的问卷吗？"],"word":"questionnaire","meaning":"问卷","phrase":"wording","note":"题目的措辞。","ipa":["ˌkwes.tʃəˈner","ˌkwes.tʃəˈneə"],
      "choices":[
        {"line":["How did you word this question?","这道题怎么问的？"],"reply":["I'll show you the exact wording.","我给你看原文。"],"match":["word","question","how did you word this question"]},
        {"line":["How long did it take?","填多久？"],"reply":["Roughly ten minutes.","大约十分钟。"],"match":["long","take","how long did it take"]},
        {"line":["Can you share a blank copy?","有空白版本能分享吗？"],"reply":["I'll check what we can share.","我确认下分享范围。"],"match":["share","blank","copy","can you share a blank copy"]}
      ]}},
    {"stage":["Contact","联系方式"],"pins":[9,3,11],"ask":["How can we stay in touch?","怎么保持联系？"],"word":"touch","meaning":"联系","phrase":"stay in touch","note":"保持联系。","ipa":["tʌtʃ"],
      "choices":[
        {"line":["Here's my card.","这是我的名片。"],"reply":["Thanks, here's mine.","谢谢，这是我的。"],"match":["here's","card","here's my card"]},
        {"line":["May I email you?","我可以发邮件给你吗？"],"reply":["My email's on the poster.","海报上有邮箱。"],"match":["may","email","may i email you"]},
        {"line":["Let's connect after the conference.","会后再联系。"],"reply":["Let's exchange contact details.","交换一下联系方式吧。"],"match":["let's","connect","after","conference","let's connect after the conference"]}
      ]},
    {"stage":["Close","结束交流"],"pins":[61,7,59],"ask":["Are you heading to the next session?","要去下一场吗？"],"word":"session","meaning":"分会场活动","phrase":"let you get back to","note":"礼貌结束交谈。","ipa":["ˈseʃ.ən"],
      "choices":[
        {"line":["Yes, where is it?","是的，在哪儿？"],"reply":["In the main hall.","主会场。"],"match":["yes","where","yes where is it"]},
        {"line":["I'll grab a coffee first.","我先去喝杯咖啡。"],"reply":["Enjoy the break.","茶歇愉快。"],"match":["grab","coffee","first","i'll grab a coffee first"]},
        {"line":["I'll let you get back to your poster.","不打扰你讲海报了。"],"reply":["Great meeting you!","很高兴认识你！"],"match":["let","back","poster","i'll let you get back to your poster"]}
      ]}
  ]},
  {"id":"defense","face":[660,171],"role":["Examiner","答辩委员"],"title":["Defend a thesis","陈述研究贡献、回应质疑、说明局限"],"scale":27,
    "rounds":[
    {"stage":["Question","研究问题"],"pins":[41,1,7],"ask":["What is your central research question?","你的核心研究问题是什么？"],"word":"question","meaning":"问题","phrase":"I examine whether","note":"我研究是否存在某种关系。","ipa":["ˈkwes.tʃən"],
      "choices":[
        {"line":["I examine whether commute time predicts attendance.","我研究通勤时长能否预测出勤率。"],"reply":["Let's discuss your approach.","谈谈你的研究方法。"],"match":["examine","whether","commute","time","predicts"]},
        {"line":["I compare attendance across campuses.","我比较各校区的出勤率。"],"reply":["Let's focus on the comparison.","我们聚焦这个比较。"],"match":["compare","across","campuses","i compare attendance across campuses"]},
        {"line":["Could I clarify the scope first?","能先界定研究范围吗？"],"reply":["Please do.","请讲。"],"match":["clarify","scope","first","could i clarify the scope first"]}
      ]},
    {"stage":["Design","研究设计"],"pins":[61,21,35],"ask":["Why did you choose this approach?","为什么选这个方法？"],"word":"approach","meaning":"方法","phrase":"given the data","note":"考虑到现有数据。","ipa":["əˈproʊtʃ","əˈprəʊtʃ"],
      "choices":[
        {"line":["It fits the data we have.","它适合现有数据。"],"reply":["Let's hear what you found.","我们来听听研究发现。"],"match":["fits","data","it fits the data we have"]},
        {"line":["It lets us compare groups.","它能让我们比较不同群体。"],"reply":["That's helpful.","有帮助。"],"match":["lets","us","compare","groups","it lets us compare groups"]},
        {"line":["We also tried an alternative.","我们还试过另一种方法。"],"reply":["We'll come back to that.","稍后再谈这一点。"],"match":["also","tried","alternative","we also tried an alternative"]}
      ],
      "variant":{"stage":["Scope","研究范围"],"branch":2,"pins":[64,71,61],"ask":["How did you define the scope?","你如何界定研究范围？"],"word":"scope","meaning":"范围","phrase":"limit the sample to","note":"把样本限定在某个范围。","ipa":["skoʊp","skəʊp"],
      "choices":[
        {"line":["We focused on one semester.","我们只看了一个学期。"],"reply":["One semester, understood.","一个学期，明白。"],"match":["focused","one","semester","we focused on one semester"]},
        {"line":["We included three campuses.","我们纳入了三个校区。"],"reply":["Thank you.","谢谢。"],"match":["included","three","campuses","we included three campuses"]},
        {"line":["We limited the sample to first-year students.","样本仅限大一学生。"],"reply":["That clarifies the population.","研究人群清楚了。"],"match":["limited","sample","first","year","students"]}
      ]}},
    {"stage":["Finding","核心发现"],"pins":[37,21,7],"ask":["What's your main finding?","主要发现是什么？"],"word":"finding","meaning":"研究发现","phrase":"be associated with","note":"表示相关性。","ipa":["ˈfaɪn.dɪŋ"],
      "choices":[
        {"line":["Longer commutes were associated with lower attendance.","较长的通勤与较低的出勤率相关。"],"reply":["Let's unpack that.","展开说说。"],"match":["longer","commutes","were","associated","lower"]},
        {"line":["The pattern differed by campus.","各校区的规律不同。"],"reply":["Let's look at those differences.","看看这些差异。"],"match":["differed","by","campus","the pattern differed by campus"]},
        {"line":["We found no clear overall pattern.","没有发现明确的整体规律。"],"reply":["That's worth discussing.","这值得讨论。"],"match":["found","no","clear","overall","we found no clear overall pattern"]}
      ]},
    {"stage":["Limits","研究局限"],"pins":[61,68,47],"ask":["What's the biggest limitation?","最大的局限是什么？"],"word":"limitation","meaning":"局限","phrase":"may limit","note":"可能限制结论的适用范围。","ipa":["ˌlɪm.ɪˈteɪ.ʃən"],
      "choices":[
        {"line":["The sample is small.","样本较小。"],"reply":["That's an important caveat.","这个限制很重要。"],"match":["sample","small","the sample is small"]},
        {"line":["Travel times were self-reported.","通勤时间由学生自报。"],"reply":["Please note that in the text.","请在正文中说明。"],"match":["travel","times","were","self","reported"]},
        {"line":["We only observed one semester.","只观察了一个学期。"],"reply":["Make that explicit.","请明确写出来。"],"match":["only","observed","one","semester","we only observed one semester"]}
      ],
      "variant":{"stage":["Causality","因果追问"],"branch":0,"pins":[21,31,41],"ask":["Can you claim a causal effect?","能据此主张因果效应吗？"],"word":"causal","meaning":"因果的","phrase":"rule out","note":"排除其他解释。","ipa":["ˈkɔː.zəl"],
      "choices":[
        {"line":["No, the evidence is correlational.","不能，证据只表明相关性。"],"reply":["That's a useful distinction.","这个区分很重要。"],"match":["no","evidence","correlational","no the evidence is correlational"]},
        {"line":["We can't rule out other explanations.","我们不能排除其他解释。"],"reply":["Please acknowledge that.","请说明这一点。"],"match":["can't","rule","out","other","explanations"]},
        {"line":["I'd need a different design to test that.","检验因果需要不同的设计。"],"reply":["That's a fair answer.","这个回答合理。"],"match":["different","design","test","i'd need a different design to test that"]}
      ]}},
    {"stage":["Challenge","回应质疑"],"pins":[47,41,70],"ask":["How would you address an alternative explanation?","怎么回应另一种解释？"],"word":"explanation","meaning":"解释","phrase":"if I understand correctly","note":"先确认自己的理解再作答。","ipa":["ˌek.spləˈneɪ.ʃən"],
      "choices":[
        {"line":["Could you clarify which factor you mean?","能说明指的是哪个因素吗？"],"reply":["I'm thinking of class schedules.","我指的是课程安排。"],"match":["clarify","which","factor","mean","could you clarify which factor you mean"]},
        {"line":["I'd compare students with similar schedules.","我会比较课表相似的学生。"],"reply":["That's a possible next step.","这是可行的下一步。"],"match":["compare","students","similar","schedules","i'd compare students with similar schedules"]},
        {"line":["We don't have the data to test it yet.","暂时没有数据验证。"],"reply":["Please flag it as an open question.","请列为待研究问题。"],"match":["don't","data","test","yet","we don't have the data to test it yet"]}
      ]},
    {"stage":["Revision","修改承诺"],"pins":[67,68,64],"ask":["What will you revise after today?","答辩后准备修改什么？"],"word":"revise","meaning":"修改","phrase":"in light of","note":"根据新意见作出调整。","ipa":["rɪˈvaɪz"],
      "choices":[
        {"line":["I'll qualify the conclusion.","我会给结论加上适用条件。"],"reply":["That would help.","这样更好。"],"match":["qualify","conclusion","i'll qualify the conclusion"]},
        {"line":["I'll expand the limitations section.","我会补充局限性部分。"],"reply":["Please include today's points.","请写进今天讨论的内容。"],"match":["expand","limitations","section","i'll expand the limitations section"]},
        {"line":["I'll revise the figures in light of your feedback.","我会根据意见修改图表。"],"reply":["Thank you for the presentation.","感谢你的报告。"],"match":["revise","figures","light","feedback","i'll revise the figures in light of your feedback"]}
      ]}
  ]},
  {"id":"bookstore","face":[826,102],"role":["Bookseller","书店店员"],"title":["Find the right textbook","核对版次、租书、退书和课程码"],"scale":27,
    "rounds":[
    {"stage":["Book","找书"],"pins":[1,9,61],"ask":["Looking for a textbook?","找教材吗？"],"word":"textbook","meaning":"教材","phrase":"required reading","note":"必读书目。","ipa":["ˈtekst.bʊk"],
      "choices":[
        {"line":["Yes, for Econ 101.","对，经济学入门。"],"reply":["Let's check the list.","我们查一下书单。"],"match":["yes","econ","101","yes for econ 101"]},
        {"line":["I'm picking up an order.","我来取订购的书。"],"reply":["Let's find your order.","查一下订单。"],"match":["i'm","picking","up","order","i'm picking up an order"]},
        {"line":["I need a lab manual.","我需要实验课手册。"],"reply":["Let's check the course materials.","看看课程用书。"],"match":["lab","manual","i need a lab manual"]}
      ]},
    {"stage":["Course","课程信息"],"pins":[63,71,9],"ask":["Do you know the course number?","知道课程号吗？"],"word":"number","meaning":"编号","phrase":"course number","note":"选课系统里的课程编号。","ipa":["ˈnʌm.bɚ","ˈnʌm.bə"],
      "choices":[
        {"line":["It's on my schedule.","在课表上。"],"reply":["Let me see.","我看一下。"],"match":["schedule","it's on my schedule"]},
        {"line":["I know the instructor's name.","我知道老师姓名。"],"reply":["We can search by name.","可以按姓名查。"],"match":["know","instructor's","name","i know the instructor's name"]},
        {"line":["There are two sections.","有两个教学班。"],"reply":["We'll check both.","两个都查一下。"],"match":["two","sections","there are two sections"]}
      ],
      "variant":{"stage":["Pickup","取书"],"branch":1,"pins":[71,63,69],"ask":["Do you have the order confirmation?","有订单确认信息吗？"],"word":"confirmation","meaning":"确认信息","phrase":"ready for pickup","note":"可以取货了。","ipa":["ˌkɑːn.fɚˈmeɪ.ʃən","ˌkɒn.fəˈmeɪ.ʃən"],
      "choices":[
        {"line":["Here's the email.","这是邮件。"],"reply":["I found it.","找到了。"],"match":["here's","email","here's the email"]},
        {"line":["I have the order number.","我有订单号。"],"reply":["That works.","可以。"],"match":["order","number","i have the order number"]},
        {"line":["It says ready for pickup.","上面说可以取了。"],"reply":["Here's your book.","这是您的书。"],"match":["says","ready","pickup","it says ready for pickup"]}
      ]}},
    {"stage":["Edition","版次"],"pins":[7,5,3],"ask":["Is this the right edition?","这个版次对吗？"],"word":"edition","meaning":"版次","phrase":"the latest edition","note":"最新版。","ipa":["əˈdɪʃ.ən"],
      "choices":[
        {"line":["I need the fifth edition.","我需要第五版。"],"reply":["This is the fifth.","这就是第五版。"],"match":["fifth","i need the fifth edition"]},
        {"line":["Can we check the ISBN?","能核对国际标准书号吗？"],"reply":["Let's compare the numbers.","我们对一下号码。"],"match":["check","isbn","can we check the isbn"]},
        {"line":["Can I use an older edition?","旧版能用吗？"],"reply":["Check with your instructor.","请跟老师确认。"],"match":["use","older","can i use an older edition"]}
      ]},
    {"stage":["Format","购买方式"],"pins":[3,71,64],"ask":["Would you like to buy or rent it?","想买还是租？"],"word":"buy","meaning":"购买","phrase":"a used copy","note":"一本二手书。","ipa":["baɪ"],
      "choices":[
        {"line":["Is there a used copy?","有二手的吗？"],"reply":["I'll check stock.","我查查库存。"],"match":["used","is there a used copy"]},
        {"line":["I'd like to rent it.","我想租。"],"reply":["Let's check the return date.","我们看看归还日期。"],"match":["rent","i'd like to rent it"]},
        {"line":["Can I get a digital copy?","有电子版吗？"],"reply":["I'll check the digital options.","我查查电子版。"],"match":["digital","can i get a digital copy"]}
      ]},
    {"stage":["Access","课程码"],"pins":[63,7,61],"ask":["Do you need an access code too?","还需要课程访问码吗？"],"word":"access code","meaning":"访问码","phrase":"sold separately","note":"单独出售。","ipa":["ˈæk.ses koʊd","ˈæk.ses kəʊd"],
      "choices":[
        {"line":["Is it included?","包含在里面吗？"],"reply":["It's sold separately.","需要单买。"],"match":["included","is it included"]},
        {"line":["Can I buy just the code?","能只买访问码吗？"],"reply":["For this course, yes.","这门课可以。"],"match":["buy","code","can i buy just the code"]},
        {"line":["I already have one.","我已经有了。"],"reply":["Great.","好。"],"match":["already","one","i already have one"]}
      ],
      "variant":{"stage":["Rental","租书"],"branch":1,"pins":[71,63,65],"ask":["Questions about the rental terms?","对租借条款有什么问题？"],"word":"terms","meaning":"条款","phrase":"due back","note":"应归还的日期。","ipa":["tɝːmz","tɜːmz"],
      "choices":[
        {"line":["When is it due back?","什么时候还？"],"reply":["The date is on your agreement.","协议上有日期。"],"match":["when","due","back","when is it due back"]},
        {"line":["Can I highlight passages?","能用荧光笔标记吗？"],"reply":["Let's read the marking policy.","我们看看标记规定。"],"match":["highlight","passages","can i highlight passages"]},
        {"line":["Where do I return it?","在哪里还？"],"reply":["At this counter.","这个柜台。"],"match":["where","return","where do i return it"]}
      ]}},
    {"stage":["Receipt","退书"],"pins":[64,67,69],"ask":["Would you like your receipt printed?","要纸质小票吗？"],"word":"receipt","meaning":"收据","phrase":"drop a class","note":"退选课程。","ipa":["rɪˈsiːt"],
      "choices":[
        {"line":["Yes, in case I drop the class.","要，万一我退课呢。"],"reply":["I'll include the return policy.","我把退货说明也给您。"],"match":["yes","case","drop","class","yes in case i drop the class"]},
        {"line":["Email it, please.","请发邮件。"],"reply":["Check your inbox.","请查收。"],"match":["email","email it please"]},
        {"line":["Can you mark the return deadline?","能标出退书期限吗？"],"reply":["I've circled it.","我圈出来了。"],"match":["mark","return","deadline","can you mark the return deadline"]}
      ]}
  ]},
  {"id":"stadium","face":[112,204],"role":["Coach","教练"],"title":["Join a track meet","田径赛报到、接力、核对成绩"],"scale":27,
    "rounds":[
    {"stage":["Event","参赛"],"pins":[61,65,1],"ask":["Which event are you here for?","来参加什么项目？"],"word":"event","meaning":"项目","phrase":"track meet","note":"田径运动会。","ipa":["ɪˈvent"],
      "choices":[
        {"line":["The relay.","接力赛。"],"reply":["Let's find your team.","先找到你的队友。"],"match":["relay","the relay"]},
        {"line":["The hundred meters.","一百米。"],"reply":["The sprinters are here.","短跑选手在这里。"],"match":["hundred","meters","the hundred meters"]},
        {"line":["I'm here to help.","我来帮忙。"],"reply":["We could use a timekeeper.","正缺计时员。"],"match":["i'm","help","i'm here to help"]}
      ]},
    {"stage":["Check-in","报到"],"pins":[51,72,29],"ask":["Have you checked in yet?","报到过了吗？"],"word":"checked in","meaning":"报到","phrase":"check in with","note":"找某人报到。","ipa":["ˈtʃekt ɪn"],
      "choices":[
        {"line":["Where do I check in?","在哪儿报到？"],"reply":["At the tent.","去帐篷那里。"],"match":["where","check","where do i check in"]},
        {"line":["Is my name on the list?","名单上有我吗？"],"reply":["Let me check.","我查一下。"],"match":["name","list","is my name on the list"]},
        {"line":["Yes, with the official.","跟裁判报过到了。"],"reply":["Good.","好。"],"match":["yes","official","yes with the official"]}
      ],
      "variant":{"stage":["Relay","接力棒次"],"branch":0,"pins":[3,75,65],"ask":["Which leg are you running?","你跑第几棒？"],"word":"leg","meaning":"接力赛的一棒","phrase":"anchor","note":"最后一棒。","ipa":["leɡ"],
      "choices":[
        {"line":["I'm running first.","我跑第一棒。"],"reply":["You'll start us off.","你负责起跑。"],"match":["running","first","i'm running first"]},
        {"line":["I'm the anchor.","我跑最后一棒。"],"reply":["You'll bring it home.","靠你冲线了。"],"match":["anchor","i'm the anchor"]},
        {"line":["Can we confirm the order?","能确认棒次吗？"],"reply":["I'll read it out.","我念一下。"],"match":["confirm","order","can we confirm the order"]}
      ]}},
    {"stage":["Place","位置"],"pins":[7,5,72],"ask":["Do you know where to stand?","知道该站在哪儿吗？"],"word":"stand","meaning":"站立","phrase":"line up","note":"排好队。","ipa":["stænd"],
      "choices":[
        {"line":["Which lane are we in?","我们在第几道？"],"reply":["Lane four.","第四道。"],"match":["which","lane","which lane are we in"]},
        {"line":["Where do we line up?","在哪儿排队？"],"reply":["By the track.","跑道旁。"],"match":["where","line","up","where do we line up"]},
        {"line":["Should I wait by the finish?","要在终点等吗？"],"reply":["Check with the official.","跟裁判确认一下。"],"match":["wait","by","finish","should i wait by the finish"]}
      ]},
    {"stage":["Start","开赛"],"pins":[21,62,51],"ask":["What time did they announce?","刚才通知几点？"],"word":"time","meaning":"时间","phrase":"pushed back","note":"往后推迟。","ipa":["taɪm"],
      "choices":[
        {"line":["Two thirty.","两点半。"],"reply":["That's right.","对。"],"match":["two","thirty","two thirty"]},
        {"line":["Was it pushed back?","推迟了吗？"],"reply":["Let's check the board.","看看显示屏。"],"match":["was","pushed","back","was it pushed back"]},
        {"line":["I missed the announcement.","我没听到通知。"],"reply":["I'll ask the official.","我问下裁判。"],"match":["missed","announcement","i missed the announcement"]}
      ],
      "variant":{"stage":["Lane","道次"],"branch":0,"pins":[7,1,51],"ask":["Can you see the lane numbers?","看得见道次标记吗？"],"word":"lane","meaning":"跑道分道","phrase":"one lane over","note":"旁边一条跑道。","ipa":["leɪn"],
      "choices":[
        {"line":["Yes, I'm in four.","看到了，我在四道。"],"reply":["Right.","对。"],"match":["yes","i'm","yes i'm in four"]},
        {"line":["Is this lane four?","这是四道吗？"],"reply":["One lane over.","旁边那条。"],"match":["lane","is this lane four"]},
        {"line":["Could you point it out?","能指给我看吗？"],"reply":["Right there.","就在那儿。"],"match":["point","out","could you point it out"]}
      ]}},
    {"stage":["Results","成绩"],"pins":[21,62,71],"ask":["Have you seen the results?","看到成绩了吗？"],"word":"results","meaning":"成绩","phrase":"official time","note":"正式计时成绩。","ipa":["rɪˈzʌlts"],
      "choices":[
        {"line":["Is that the official time?","那是正式成绩吗？"],"reply":["It's still unofficial.","还是暂定成绩。"],"match":["official","time","is that the official time"]},
        {"line":["Where are they posted?","成绩贴在哪儿？"],"reply":["On the scoreboard.","在计分牌上。"],"match":["where","posted","where are they posted"]},
        {"line":["Our team isn't listed.","没有我们队。"],"reply":["I'll ask the scorer.","我问一下记录员。"],"match":["our","team","isn't","listed","our team isn't listed"]}
      ]},
    {"stage":["Team","集合"],"pins":[76,75,29],"ask":["Where will you meet the team?","你在哪儿和全队碰头？"],"word":"meet","meaning":"碰面","phrase":"catch up with","note":"会合或叙旧。","ipa":["miːt"],
      "choices":[
        {"line":["By the bench.","长椅旁。"],"reply":["See you there.","那儿见。"],"match":["bench","by the bench"]},
        {"line":["I'll catch up with them at the tent.","我在帐篷那儿会合。"],"reply":["I'll let them know.","我告诉他们。"],"match":["catch","up","them","tent","i'll catch up with them at the tent"]},
        {"line":["Could we meet by the gate?","能在门口见吗？"],"reply":["That works.","可以。"],"match":["meet","gate","could we meet by the gate"]}
      ]}
  ]},
  {"id":"reception","face":[724,181],"role":["Receptionist","前台接待"],"title":["Visit a company","报来意、找联系人、领取访客证"],"scale":20,
    "rounds":[
    {"stage":["Arrival","到访"],"pins":[21,23,1],"ask":["Who are you here to see?","请问您找谁？"],"word":"see","meaning":"拜访","phrase":"I'm here to see","note":"报出要找的人。","ipa":["siː"],
      "choices":[
        {"line":["I'm here to see Alex Chen.","我来找陈先生。"],"reply":["Let me look him up.","我查一下。"],"match":["see","alex","chen","i'm here to see alex chen"]},
        {"line":["I have an interview.","我来面试。"],"reply":["Welcome.","欢迎。"],"match":["interview","i have an interview"]},
        {"line":["I'm meeting the design team.","我来见设计团队。"],"reply":["I'll call their office.","我给他们打电话。"],"match":["meeting","design","team","i'm meeting the design team"]}
      ]},
    {"stage":["Time","预约"],"pins":[62,61,21],"ask":["What time are they expecting you?","他们约您几点？"],"word":"time","meaning":"时间","phrase":"expecting you","note":"知道你要来。","ipa":["taɪm"],
      "choices":[
        {"line":["At ten.","十点。"],"reply":["I have you down for ten.","登记的是十点。"],"match":["ten","at ten"]},
        {"line":["I'm fifteen minutes early.","我早到十五分钟。"],"reply":["That's fine.","没关系。"],"match":["fifteen","minutes","early","i'm fifteen minutes early"]},
        {"line":["I'm running a little late.","我迟到了一会儿。"],"reply":["I'll let them know.","我通知他们。"],"match":["running","little","late","i'm running a little late"]}
      ],
      "variant":{"stage":["Interview","面试"],"branch":1,"pins":[29,69,21],"ask":["Who arranged your interview?","谁安排的面试？"],"word":"interview","meaning":"面试","phrase":"set up","note":"安排会面。","ipa":["ˈɪn.tɚ.vjuː","ˈɪn.tə.vjuː"],
      "choices":[
        {"line":["Mia from recruiting.","招聘组的米娅。"],"reply":["I'll call Mia.","我联系米娅。"],"match":["mia","recruiting","mia from recruiting"]},
        {"line":["Here's the invitation.","这是邀请函。"],"reply":["I see the contact.","我看到联系人了。"],"match":["here's","invitation","here's the invitation"]},
        {"line":["I only have an email address.","我只有邮箱。"],"reply":["We can look that up.","可以用邮箱查。"],"match":["only","email","address","i only have an email address"]}
      ]}},
    {"stage":["Entry","登记"],"pins":[61,63,68],"ask":["Could you sign in here?","请在这里登记好吗？"],"word":"sign in","meaning":"签到","phrase":"sign in","note":"到访时签到。","ipa":["ˈsaɪn ɪn"],
      "choices":[
        {"line":["Sure, just my name?","好，只填姓名吗？"],"reply":["And the time, please.","还有时间。"],"match":["sure","name","sure just my name"]},
        {"line":["Which line?","填哪行？"],"reply":["The next blank one.","下一行空白处。"],"match":["which","line","which line"]},
        {"line":["Could I borrow a pen?","能借支笔吗？"],"reply":["Here you go.","给您。"],"match":["borrow","pen","could i borrow a pen"]}
      ]},
    {"stage":["Badge","访客证"],"pins":[31,72,25],"ask":["Would you prefer a badge or a sticker?","您想要挂证还是贴纸？"],"word":"sticker","meaning":"贴纸","phrase":"visitor badge","note":"访客证。","ipa":["ˈstɪk.ɚ","ˈstɪk.ə"],
      "choices":[
        {"line":["A badge, please.","挂证吧。"],"reply":["Here's a lanyard.","给您挂绳。"],"match":["badge","a badge please"]},
        {"line":["A sticker's fine.","贴纸就行。"],"reply":["Here it is.","给您。"],"match":["sticker's","fine","a sticker's fine"]},
        {"line":["Which is easier?","哪个方便？"],"reply":["The sticker just peels off.","贴纸一撕就掉。"],"match":["which","easier","which is easier"]}
      ],
      "variant":{"stage":["Details","补充信息"],"branch":0,"pins":[61,69,63],"ask":["What should I put under company?","公司一栏怎么填？"],"word":"company","meaning":"公司","phrase":"independent","note":"独立工作者。","ipa":["ˈkʌm.pə.ni"],
      "choices":[
        {"line":["I'm an independent designer.","我是独立设计师。"],"reply":["I'll put independent.","我写独立执业。"],"match":["independent","designer","i'm an independent designer"]},
        {"line":["It's on my card.","我名片上有。"],"reply":["Thank you.","谢谢。"],"match":["card","it's on my card"]},
        {"line":["I'm here as an individual.","我是个人来访。"],"reply":["I'll note that.","我会注明。"],"match":["individual","i'm here as an individual"]}
      ]}},
    {"stage":["Wait","等候"],"pins":[17,15,74],"ask":["Can you wait in the lobby?","请在大堂等好吗？"],"word":"lobby","meaning":"大堂","phrase":"be right down","note":"马上下楼。","ipa":["ˈlɑː.bi","ˈlɒb.i"],
      "choices":[
        {"line":["Sure, I'll sit here.","好，我坐这儿。"],"reply":["They'll be right down.","他们马上下来。"],"match":["sure","sit","sure i'll sit here"]},
        {"line":["May I use the restroom first?","能先去洗手间吗？"],"reply":["Just past the elevators.","电梯那头。"],"match":["may","use","restroom","first","may i use the restroom first"]},
        {"line":["Can I leave this package here?","包裹能放这儿吗？"],"reply":["I'll check with the desk.","我问下同事。"],"match":["leave","package","can i leave this package here"]}
      ]},
    {"stage":["Directions","引路"],"pins":[3,5,39],"ask":["Your host is here. Any questions?","接您的人来了，还有问题吗？"],"word":"questions","meaning":"问题","phrase":"on my way out","note":"离开时。","ipa":["ˈkwes.tʃənz"],
      "choices":[
        {"line":["Do I sign out later?","走时要登记吗？"],"reply":["Yes, at this desk.","对，在这里。"],"match":["sign","out","later","do i sign out later"]},
        {"line":["Which floor is the meeting on?","会议在几楼？"],"reply":["The third floor.","三楼。"],"match":["which","floor","meeting","which floor is the meeting on"]},
        {"line":["No, thanks for your help.","不用了，谢谢帮忙。"],"reply":["Enjoy your visit!","祝您顺利！"],"match":["no","help","no thanks for your help"]}
      ]}
  ]},
  {"id":"office","face":[551,158],"role":["Coworker","同事"],"title":["Get oriented on your first day","找工位、申请权限、交接任务"],"scale":20,
    "rounds":[
    {"stage":["Start","入职"],"pins":[45,1,35],"ask":["How's your first day going?","第一天上班怎么样？"],"word":"day","meaning":"工作日","phrase":"find my feet","note":"逐渐适应新环境。","ipa":["deɪ"],
      "choices":[
        {"line":["I'm still finding my feet.","还在适应。"],"reply":["Happy to help.","有事找我。"],"match":["i'm","still","finding","feet","i'm still finding my feet"]},
        {"line":["I can't find my desk.","我没找到工位。"],"reply":["Let's find it.","我带你找。"],"match":["can't","find","desk","i can't find my desk"]},
        {"line":["Everyone's been welcoming.","大家都很热情。"],"reply":["Glad to hear it.","那太好了。"],"match":["everyone's","been","welcoming","everyone's been welcoming"]}
      ]},
    {"stage":["Setup","设备"],"pins":[1,9,11],"ask":["Is your setup working?","设备都能用吗？"],"word":"setup","meaning":"整套设备","phrase":"up and running","note":"已经正常运转。","ipa":["ˈset.ʌp"],
      "choices":[
        {"line":["I'm up and running.","都能用了。"],"reply":["Great.","好。"],"match":["up","running","i'm up and running"]},
        {"line":["The monitor is blank.","显示器没反应。"],"reply":["Let's contact IT.","联系技术支持吧。"],"match":["monitor","blank","the monitor is blank"]},
        {"line":["I'm missing a cable.","我少根线。"],"reply":["I'll ask for a spare.","我去找根备用线。"],"match":["missing","cable","i'm missing a cable"]}
      ],
      "variant":{"stage":["Desk","工位"],"branch":1,"pins":[17,1,15],"ask":["Would you like the desk by the window?","要窗边的工位吗？"],"word":"desk","meaning":"办公桌","phrase":"free","note":"指空着的。","ipa":["desk"],
      "choices":[
        {"line":["Is it free?","没人用吗？"],"reply":["Yes, it's yours.","对，给你了。"],"match":["free","is it free"]},
        {"line":["Can I sit near the team?","能坐到团队附近吗？"],"reply":["There's a desk over here.","这边有位置。"],"match":["sit","near","team","can i sit near the team"]},
        {"line":["That works for me.","这样挺好。"],"reply":["I'll show you around.","我带你逛逛。"],"match":["works","that works for me"]}
      ]}},
    {"stage":["Access","权限"],"pins":[31,1,21],"ask":["Can you open the shared folder?","能打开共享文件夹吗？"],"word":"folder","meaning":"文件夹","phrase":"request access","note":"申请访问权限。","ipa":["ˈfoʊl.dɚ","ˈfəʊl.də"],
      "choices":[
        {"line":["Yes, I see the files.","能，看到文件了。"],"reply":["Great.","好。"],"match":["yes","see","files","yes i see the files"]},
        {"line":["It says access denied.","显示无权访问。"],"reply":["We'll send a request.","我们提交申请。"],"match":["says","access","denied","it says access denied"]},
        {"line":["Could you send the link again?","能再发一次链接吗？"],"reply":["It's in your inbox now.","发到你邮箱了。"],"match":["send","link","again","could you send the link again"]}
      ]},
    {"stage":["Work","任务"],"pins":[35,31,33],"ask":["What will you tackle first?","你准备先做哪件事？"],"word":"first","meaning":"首先","phrase":"tackle","note":"着手处理。","ipa":["fɝːst","fɜːst"],
      "choices":[
        {"line":["I'll review the checklist.","先看清单。"],"reply":["That's a good start.","这样开头不错。"],"match":["review","checklist","i'll review the checklist"]},
        {"line":["I'll draft an update.","我先写进展说明。"],"reply":["I'll share a sample.","我发个样例。"],"match":["draft","update","i'll draft an update"]},
        {"line":["What's most urgent?","哪项最急？"],"reply":["The client summary.","客户摘要。"],"match":["most","urgent","what's most urgent"]}
      ],
      "variant":{"stage":["Permission","申请权限"],"branch":1,"pins":[1,13,31],"ask":["What kind of access do you need?","你要哪种权限？"],"word":"access","meaning":"访问权限","phrase":"read-only","note":"只读。","ipa":["ˈæk.ses"],
      "choices":[
        {"line":["Read-only is fine.","只读就够了。"],"reply":["I'll ask the owner.","我问下负责人。"],"match":["read","only","fine","read only is fine"]},
        {"line":["I need to edit the report.","需要编辑报告。"],"reply":["I'll request editing access.","我申请编辑权限。"],"match":["edit","report","i need to edit the report"]},
        {"line":["Who approves requests?","谁审批？"],"reply":["The project lead.","项目负责人。"],"match":["who","approves","requests","who approves requests"]}
      ]}},
    {"stage":["Catch-up","碰头"],"pins":[41,25,57],"ask":["When can we catch up?","什么时候碰个头？"],"word":"catch up","meaning":"交流近况","phrase":"touch base","note":"简短沟通进展。","ipa":["ˈkætʃ ʌp"],
      "choices":[
        {"line":["Right after lunch.","午饭后。"],"reply":["Let's meet at one.","一点见。"],"match":["after","lunch","right after lunch"]},
        {"line":["How about three?","三点怎么样？"],"reply":["Three works.","三点可以。"],"match":["about","three","how about three"]},
        {"line":["Could we do tomorrow?","能明天吗？"],"reply":["I'll send an invite.","我发邀请。"],"match":["tomorrow","could we do tomorrow"]}
      ]},
    {"stage":["Handoff","交接"],"pins":[31,35,37],"ask":["How will you share your update?","你怎么同步进展？"],"word":"update","meaning":"进展说明","phrase":"in the loop","note":"让相关人了解进展。","ipa":["ˈʌp.deɪt"],
      "choices":[
        {"line":["I'll email the team.","群发邮件。"],"reply":["Copy me in.","抄送我。"],"match":["email","team","i'll email the team"]},
        {"line":["I'll post it in the group chat.","发到群聊。"],"reply":["Tag me there.","在群里提醒我。"],"match":["post","group","chat","i'll post it in the group chat"]},
        {"line":["Could you review it first?","能先帮我看一下吗？"],"reply":["Send me the draft.","把草稿发给我。"],"match":["review","first","could you review it first"]}
      ]}
  ]},
  {"id":"meeting","face":[551,102],"role":["Team lead","团队负责人"],"title":["Speak up in a meeting","插话、解释数据、提出异议、确认分工"],"scale":20,
    "rounds":[
    {"stage":["Floor","争取发言"],"pins":[1,61,11],"ask":["Before we move on, any comments?","继续之前，有补充吗？"],"word":"comments","meaning":"意见","phrase":"jump in","note":"礼貌插话，语气比打断更轻。","ipa":["ˈkɑː.ments","ˈkɒm.ents"],
      "choices":[
        {"line":["Can I jump in for a second?","我能插一句吗？"],"reply":["Go ahead.","请说。"],"match":["jump","second","can i jump in for a second"]},
        {"line":["Could we revisit the chart?","能回头看看图表吗？"],"reply":["Let's put it back up.","我们把图重新调出来。"],"match":["revisit","chart","could we revisit the chart"]},
        {"line":["I have a concern about timing.","我对时间安排有顾虑。"],"reply":["Let's hear it.","说说看。"],"match":["concern","about","timing","i have a concern about timing"]}
      ]},
    {"stage":["Input","提出意见"],"pins":[11,13,35],"ask":["What's on your mind?","你有什么想法？"],"word":"mind","meaning":"想法","phrase":"flag a risk","note":"提醒大家注意风险。","ipa":["maɪnd"],
      "choices":[
        {"line":["I'd like to flag a risk.","我想提个风险。"],"reply":["Let's capture that.","我们记录一下。"],"match":["flag","risk","i'd like to flag a risk"]},
        {"line":["Are we on track for Friday?","周五之前能按计划完成吗？"],"reply":["Let's check our timeline.","看看时间表。"],"match":["track","friday","are we on track for friday"]},
        {"line":["Could we hear from design?","能听听设计组的意见吗？"],"reply":["I'll invite them in.","我请他们发言。"],"match":["hear","design","could we hear from design"]}
      ],
      "variant":{"stage":["Chart","图表"],"branch":1,"pins":[21,27,25],"ask":["What stands out in the chart?","图里什么最显眼？"],"word":"chart","meaning":"图表","phrase":"a slight dip","note":"小幅下滑。","ipa":["tʃɑːrt","tʃɑːt"],
      "choices":[
        {"line":["There's a dip in March.","三月有小幅下降。"],"reply":["Good catch.","看得很仔细。"],"match":["there's","dip","march","there's a dip in march"]},
        {"line":["What does the blue line represent?","蓝线代表什么？"],"reply":["Those are online sales.","那是线上销售额。"],"match":["blue","line","represent","what does the blue line represent"]},
        {"line":["Are these monthly figures?","这是月度数据吗？"],"reply":["Yes, month by month.","对，逐月统计。"],"match":["monthly","figures","are these monthly figures"]}
      ]}},
    {"stage":["Proposal","提方案"],"pins":[35,37,11],"ask":["What would you suggest?","你有什么建议？"],"word":"suggest","meaning":"建议","phrase":"pilot","note":"先小范围试行。","ipa":["səˈdʒest"],
      "choices":[
        {"line":["Let's run a small pilot.","先小范围试试。"],"reply":["I like that idea.","这个想法不错。"],"match":["let's","run","small","pilot","let's run a small pilot"]},
        {"line":["Could we push the launch back?","上线能推迟吗？"],"reply":["Let's check the impact.","我们看看影响。"],"match":["push","launch","back","could we push the launch back"]},
        {"line":["I'd keep the original date.","我倾向保留原日期。"],"reply":["Let's assess the workload.","评估一下工作量。"],"match":["keep","original","date","i'd keep the original date"]}
      ]},
    {"stage":["Dissent","表达异议"],"pins":[3,5,7],"ask":["Is everyone on board?","大家都同意吗？"],"word":"on board","meaning":"赞同","phrase":"on board with","note":"支持某项方案。","ipa":["ˈɑːn bɔːrd","ˈɒn bɔːd"],
      "choices":[
        {"line":["I'm on board with that.","我赞成。"],"reply":["Great.","好。"],"match":["i'm","board","i'm on board with that"]},
        {"line":["I see it a little differently.","我的看法有些不同。"],"reply":["Let's hear your perspective.","请说说你的观点。"],"match":["see","little","differently","i see it a little differently"]},
        {"line":["Could we get more data first?","可以先补些数据吗？"],"reply":["Let's note what's missing.","列一下缺什么。"],"match":["more","data","first","could we get more data first"]}
      ],
      "variant":{"stage":["Pilot","试点"],"branch":0,"pins":[13,15,69],"ask":["How would we measure success?","怎么衡量试点成功与否？"],"word":"success","meaning":"成功","phrase":"baseline","note":"用来对比的基准。","ipa":["səkˈses"],
      "choices":[
        {"line":["Let's compare sales to last month.","和上月销售额比较。"],"reply":["We have that baseline.","这个基准有数据。"],"match":["let's","compare","sales","last","month"]},
        {"line":["We could track repeat orders.","可以看复购订单。"],"reply":["Let's add that metric.","加上这个指标。"],"match":["track","repeat","orders","we could track repeat orders"]},
        {"line":["Can we agree on a target first?","能先定个目标吗？"],"reply":["Let's set one together.","我们一起定。"],"match":["agree","target","first","can we agree on a target first"]}
      ]}},
    {"stage":["Owner","确认分工"],"pins":[13,67,70],"ask":["Who can take the lead on this?","谁能牵头？"],"word":"take the lead","meaning":"牵头","phrase":"take ownership","note":"主动负责推进。","ipa":["ˈteɪk ðə liːd"],
      "choices":[
        {"line":["I can take the lead.","我能牵头。"],"reply":["Thanks for stepping up.","谢谢你主动承担。"],"match":["take","lead","i can take the lead"]},
        {"line":["I'll handle the analysis.","我负责分析。"],"reply":["I'll coordinate the rest.","其他我协调。"],"match":["handle","analysis","i'll handle the analysis"]},
        {"line":["Can we split the work?","能分工吗？"],"reply":["Let's divide the tasks.","我们分配一下任务。"],"match":["split","work","can we split the work"]}
      ]},
    {"stage":["Recap","会后跟进"],"pins":[11,67,41],"ask":["What are our next steps?","下一步怎么做？"],"word":"steps","meaning":"步骤","phrase":"follow up","note":"会后跟进。","ipa":["steps"],
      "choices":[
        {"line":["I'll send the minutes by noon.","我中午前发会议纪要。"],"reply":["Please include the action items.","请写明待办事项。"],"match":["send","minutes","by","noon","i'll send the minutes by noon"]},
        {"line":["Let's check in on Friday.","周五碰一下进度。"],"reply":["I'll schedule it.","我来安排。"],"match":["let's","check","friday","let's check in on friday"]},
        {"line":["Just to confirm, who's doing what?","再确认一下各自分工好吗？"],"reply":["Let's go over the assignments.","我们再过一下分工。"],"match":["confirm","who's","doing","just to confirm who's doing what"]}
      ]}
  ]},
  {"id":"interview","face":[466,138],"role":["Hiring manager","招聘经理"],"title":["Interview for a design role","介绍经历、讲项目、问薪资和入职时间"],"scale":20,
    "rounds":[
    {"stage":["Intro","自我介绍"],"pins":[1,3,15],"ask":["Tell me about your background.","请介绍一下你的经历。"],"word":"background","meaning":"经历","phrase":"background","note":"这里指教育和工作经历。","ipa":["ˈbæk.ɡraʊnd"],
      "choices":[
        {"line":["I've spent three years in product design.","我做了三年产品设计。"],"reply":["Let's talk about your work.","我们聊聊你的工作。"],"match":["i've","spent","three","years","product"]},
        {"line":["I recently graduated in design.","我刚从设计专业毕业。"],"reply":["Let's talk about what you've designed.","说说你做过的设计吧。"],"match":["recently","graduated","i recently graduated in design"]},
        {"line":["I'm moving into design from marketing.","我正从营销转向设计。"],"reply":["That's an interesting transition.","这次转型很有意思。"],"match":["i'm","moving","into","marketing","i'm moving into design from marketing"]}
      ]},
    {"stage":["Project","项目案例"],"pins":[21,23,41],"ask":["Could you walk me through a project?","能讲讲你做过的一个项目吗？"],"word":"project","meaning":"项目","phrase":"walk someone through","note":"按步骤介绍。","ipa":["ˈprɑː.dʒekt","ˈprɒdʒ.ekt"],
      "choices":[
        {"line":["I redesigned an online checkout.","我重新设计了线上结账流程。"],"reply":["Let's use that example.","就说这个例子吧。"],"match":["redesigned","online","checkout","i redesigned an online checkout"]},
        {"line":["I built a booking prototype.","我做了预约原型。"],"reply":["Interesting.","很有意思。"],"match":["built","booking","prototype","i built a booking prototype"]},
        {"line":["I worked on a campus app.","我参与了一款校园应用的设计。"],"reply":["Let's look at that.","我们具体聊聊。"],"match":["worked","campus","app","i worked on a campus app"]}
      ],
      "variant":{"stage":["Switch","转行"],"branch":2,"pins":[35,21,69],"ask":["What prompted the career change?","是什么让你想转行？"],"word":"change","meaning":"转变","phrase":"drawn to","note":"被某事吸引。","ipa":["tʃeɪndʒ"],
      "choices":[
        {"line":["I was drawn to user research.","用户研究吸引了我。"],"reply":["That's relevant here.","和这个岗位很相关。"],"match":["was","drawn","user","research","i was drawn to user research"]},
        {"line":["I liked designing campaign pages.","我喜欢做营销活动页面。"],"reply":["Tell me about that work.","聊聊你做的页面。"],"match":["liked","designing","campaign","pages","i liked designing campaign pages"]},
        {"line":["I wanted to solve usability problems.","我想解决易用性问题。"],"reply":["Let's take an example.","举个例子吧。"],"match":["wanted","solve","usability","problems","i wanted to solve usability problems"]}
      ]}},
    {"stage":["Role","个人贡献"],"pins":[21,27,35],"ask":["What was your specific role?","你具体负责什么？"],"word":"role","meaning":"职责","phrase":"I was responsible for","note":"明确自己的分工。","ipa":["roʊl","rəʊl"],
      "choices":[
        {"line":["I led the interviews.","我负责用户访谈。"],"reply":["Thanks for clarifying.","谢谢说明。"],"match":["led","interviews","i led the interviews"]},
        {"line":["I designed the first prototype.","我设计了第一版原型。"],"reply":["Good.","好的。"],"match":["designed","first","prototype","i designed the first prototype"]},
        {"line":["I coordinated the team.","我负责团队协调。"],"reply":["That's helpful context.","这有助于了解背景。"],"match":["coordinated","team","i coordinated the team"]}
      ]},
    {"stage":["Challenge","难题"],"pins":[41,43,47],"ask":["What was the biggest challenge?","最大的挑战是什么？"],"word":"challenge","meaning":"挑战","phrase":"a tight deadline","note":"很紧的截止期限。","ipa":["ˈtʃæl.əndʒ"],
      "choices":[
        {"line":["We had a tight deadline.","工期很紧。"],"reply":["That's common here too.","我们这里也常遇到。"],"match":["had","tight","deadline","we had a tight deadline"]},
        {"line":["Users struggled with navigation.","用户找不到入口。"],"reply":["That's useful feedback.","这个反馈很有用。"],"match":["users","struggled","navigation","users struggled with navigation"]},
        {"line":["We disagreed on priorities.","大家对优先级意见不同。"],"reply":["Thanks for being candid.","谢谢你坦诚分享。"],"match":["disagreed","priorities","we disagreed on priorities"]}
      ],
      "variant":{"stage":["Research","访谈"],"branch":0,"pins":[47,49,21],"ask":["How did you use the interview findings?","你如何利用访谈发现？"],"word":"findings","meaning":"发现","phrase":"act on feedback","note":"根据反馈采取行动。","ipa":["ˈfaɪn.dɪŋz"],
      "choices":[
        {"line":["We simplified the first screen.","我们简化了首屏。"],"reply":["That sounds practical.","很实用。"],"match":["simplified","first","screen","we simplified the first screen"]},
        {"line":["I grouped the feedback by theme.","我按主题整理了反馈。"],"reply":["That helps identify patterns.","这样便于发现规律。"],"match":["grouped","feedback","by","theme","i grouped the feedback by theme"]},
        {"line":["I shared clips with the team.","我向团队展示了片段。"],"reply":["That makes it concrete.","这样就很具体了。"],"match":["shared","clips","team","i shared clips with the team"]}
      ]}},
    {"stage":["Availability","入职"],"pins":[68,3,47],"ask":["When could you start?","你什么时候能入职？"],"word":"start","meaning":"开始工作","phrase":"notice period","note":"离职前的通知期。","ipa":["stɑːrt","stɑːt"],
      "choices":[
        {"line":["I can start in two weeks.","两周后可以入职。"],"reply":["That could work.","时间可能合适。"],"match":["start","two","weeks","i can start in two weeks"]},
        {"line":["I need to give a month's notice.","我得提前一个月告知现单位。"],"reply":["Thanks for letting me know.","谢谢告知。"],"match":["give","month's","notice","i need to give a month's notice"]},
        {"line":["I'm available immediately.","我随时可以开始。"],"reply":["Good to know.","了解。"],"match":["i'm","available","immediately","i'm available immediately"]}
      ]},
    {"stage":["Questions","反问"],"pins":[3,15,70],"ask":["What questions do you have about the position?","对这个职位有什么问题？"],"word":"position","meaning":"职位","phrase":"salary range","note":"薪资范围。","ipa":["pəˈzɪʃ.ən"],
      "choices":[
        {"line":["Could you share the salary range?","能介绍一下薪资范围吗？"],"reply":["I'll send you the range in writing.","我会发书面说明。"],"match":["share","salary","range","could you share the salary range"]},
        {"line":["What does success look like in the first three months?","前三个月希望我做到什么？"],"reply":["Let's go over our expectations.","我们谈谈期望。"],"match":["success","look","first","three","months"]},
        {"line":["What are the next steps?","接下来还有什么流程？"],"reply":["We'll follow up next week.","我们下周联系你。"],"match":["next","steps","what are the next steps"]}
      ]}
  ]},
  {"id":"factory","face":[714,102],"role":["Shift supervisor","当班主管"],"title":["Hand over a production shift","交接班、报缺陷、核对产量"],"scale":27,
    "rounds":[
    {"stage":["Shift","班次"],"pins":[79,63,57],"ask":["Which shift are you on?","你上哪个班？"],"word":"shift","meaning":"班次","phrase":"cover a shift","note":"替人值班。","ipa":["ʃɪft"],
      "choices":[
        {"line":["The morning shift.","早班。"],"reply":["Good morning.","早上好。"],"match":["morning","shift","the morning shift"]},
        {"line":["I'm taking over at two.","我两点接班。"],"reply":["Let's go over the handoff.","我们过一下交接事项。"],"match":["taking","over","two","i'm taking over at two"]},
        {"line":["I'm covering for Jo.","我替乔值班。"],"reply":["Thanks for covering.","谢谢你来替班。"],"match":["covering","jo","i'm covering for jo"]}
      ]},
    {"stage":["Station","岗位"],"pins":[17,19,69],"ask":["Which station were you assigned to?","给你分了哪个工位？"],"word":"station","meaning":"工位","phrase":"assigned to","note":"被分配到。","ipa":["ˈsteɪ.ʃən"],
      "choices":[
        {"line":["Assembly.","装配。"],"reply":["That's line two.","在二号线。"],"match":["assembly"]},
        {"line":["Quality control.","质检。"],"reply":["Check in with the inspector.","找质检员报到。"],"match":["quality","control","quality control"]},
        {"line":["Packing.","包装。"],"reply":["That's at the far end.","在最里面。"],"match":["packing"]}
      ],
      "variant":{"stage":["Briefing","代班"],"branch":2,"pins":[63,65,61],"ask":["Have you had a briefing?","有人给你介绍过班次安排吗？"],"word":"briefing","meaning":"简短说明","phrase":"fill me in","note":"告诉我之前的情况。","ipa":["ˈbriː.fɪŋ"],
      "choices":[
        {"line":["Could you fill me in?","能跟我说说吗？"],"reply":["Let's review the notes.","一起看记录。"],"match":["fill","could you fill me in"]},
        {"line":["Jo left me a note.","乔给我留了条。"],"reply":["Let's read it together.","一起看一下。"],"match":["jo","left","note","jo left me a note"]},
        {"line":["I need to speak to the lead.","我想找负责人。"],"reply":["I'll introduce you.","我给你介绍。"],"match":["speak","lead","i need to speak to the lead"]}
      ]}},
    {"stage":["Count","数量"],"pins":[65,72,68],"ask":["How many units are ready?","有多少件已备好？"],"word":"ready","meaning":"就绪","phrase":"so far","note":"截至目前。","ipa":["ˈred.i"],
      "choices":[
        {"line":["Fifty so far.","目前五十件。"],"reply":["I'll log fifty.","我记上五十。"],"match":["fifty","far","fifty so far"]},
        {"line":["We're short by two.","还差两件。"],"reply":["Let's check the count.","我们核一下。"],"match":["we're","short","by","two","we're short by two"]},
        {"line":["I'm still counting.","还在数。"],"reply":["Take your time.","慢慢来。"],"match":["i'm","still","counting","i'm still counting"]}
      ]},
    {"stage":["Quality","质检"],"pins":[62,25,23],"ask":["Did you notice any defects?","发现缺陷了吗？"],"word":"defects","meaning":"瑕疵","phrase":"a scratch","note":"一道划痕。","ipa":["ˈdiː.fekts"],
      "choices":[
        {"line":["There's a scratch on this cover.","这个外壳有划痕。"],"reply":["I'll notify quality control.","我通知质检。"],"match":["there's","scratch","cover","there's a scratch on this cover"]},
        {"line":["Two parts don't match.","两个零件不匹配。"],"reply":["Let's flag those.","把它们标出来。"],"match":["two","parts","don't","match","two parts don't match"]},
        {"line":["Nothing so far.","暂时没有。"],"reply":["Thanks.","谢谢。"],"match":["nothing","far","nothing so far"]}
      ],
      "variant":{"stage":["Shortage","缺件"],"branch":1,"pins":[51,68,64],"ask":["What's missing from the count?","清点时少了什么？"],"word":"missing","meaning":"缺少的","phrase":"short by","note":"少多少。","ipa":["ˈmɪs.ɪŋ"],
      "choices":[
        {"line":["Two covers.","两个外壳。"],"reply":["I'll check stock.","我查库存。"],"match":["two","covers","two covers"]},
        {"line":["One pair of brackets.","一对支架。"],"reply":["I'll note the shortage.","我登记短缺。"],"match":["one","pair","brackets","one pair of brackets"]},
        {"line":["The second box wasn't counted.","第二箱没算进去。"],"reply":["Let's recount.","再数一次。"],"match":["second","box","wasn't","counted","the second box wasn't counted"]}
      ]}},
    {"stage":["Report","记录"],"pins":[64,65,53],"ask":["Where did you record the results?","结果记在哪里了？"],"word":"results","meaning":"结果","phrase":"log","note":"作动词表示登记。","ipa":["rɪˈzʌlts"],
      "choices":[
        {"line":["On the checklist.","核对单上。"],"reply":["I'll review it.","我会看。"],"match":["checklist","on the checklist"]},
        {"line":["In the shift log.","交接班日志里。"],"reply":["Thanks.","谢谢。"],"match":["shift","log","in the shift log"]},
        {"line":["Where should I enter them?","应该填在哪儿？"],"reply":["I'll show you the form.","我给你看表格。"],"match":["where","enter","them","where should i enter them"]}
      ]},
    {"stage":["Handoff","交接"],"pins":[79,61,69],"ask":["What should I pass along?","需要我转达什么？"],"word":"pass along","meaning":"转达","phrase":"pass along a message","note":"转达消息。","ipa":["ˈpæs əˌlɔːŋ","ˈpɑːs əˌlɒŋ"],
      "choices":[
        {"line":["We need more boxes.","还需要纸箱。"],"reply":["I'll tell packing.","我告诉包装组。"],"match":["more","boxes","we need more boxes"]},
        {"line":["The count needs checking.","数量要复核。"],"reply":["I'll ask the next shift.","我让下个班核对。"],"match":["count","needs","checking","the count needs checking"]},
        {"line":["That's everything.","就这些。"],"reply":["Thanks for the update.","谢谢你同步情况。"],"match":["everything","that's everything"]}
      ]}
  ]},
  {"id":"construction","face":[647,260],"role":["Site supervisor","现场主管"],"title":["Coordinate a site visit","入场登记、核对图纸、沟通延期"],"scale":20,
    "rounds":[
    {"stage":["Arrival","到场"],"pins":[63,61,1],"ask":["Who are you meeting on site?","来工地找谁？"],"word":"site","meaning":"现场","phrase":"on site","note":"在施工现场。","ipa":["saɪt"],
      "choices":[
        {"line":["The project manager.","项目经理。"],"reply":["I'll let her know.","我通知她。"],"match":["project","manager","the project manager"]},
        {"line":["I'm with the delivery company.","我是送货公司的。"],"reply":["Let's check the delivery.","核对一下送货信息。"],"match":["i'm","delivery","company","i'm with the delivery company"]},
        {"line":["I have a site visit booked.","约了现场参观。"],"reply":["I'll check the schedule.","我看下日程。"],"match":["site","visit","booked","i have a site visit booked"]}
      ]},
    {"stage":["Check-in","入场"],"pins":[63,62,70],"ask":["Have you signed in?","签到过了吗？"],"word":"in","meaning":"登记","phrase":"sign in at","note":"在某地签到。","ipa":["ɪn"],
      "choices":[
        {"line":["Where's the site office?","现场办公室在哪？"],"reply":["I'll point it out.","我指给您看。"],"match":["where's","site","office","where's the site office"]},
        {"line":["I'm waiting for my escort.","我在等陪同人员。"],"reply":["I'll call them.","我打电话联系。"],"match":["i'm","waiting","escort","i'm waiting for my escort"]},
        {"line":["Yes, just now.","刚签过。"],"reply":["Thanks.","谢谢。"],"match":["yes","now","yes just now"]}
      ],
      "variant":{"stage":["Delivery","交货"],"branch":1,"pins":[31,49,45],"ask":["What are you delivering?","送的是什么？"],"word":"delivering","meaning":"交付","phrase":"delivery note","note":"送货单。","ipa":["dɪˈlɪv.ə.rɪŋ"],
      "choices":[
        {"line":["A load of lumber.","一车木料。"],"reply":["Let's check the order.","核对订单吧。"],"match":["load","lumber","a load of lumber"]},
        {"line":["Here's the delivery note.","这是送货单。"],"reply":["Thanks.","谢谢。"],"match":["here's","delivery","note","here's the delivery note"]},
        {"line":["I'm here about a missing shipment.","我来查一批没到的货。"],"reply":["I'll contact receiving.","我联系收货人员。"],"match":["i'm","about","missing","shipment","i'm here about a missing shipment"]}
      ]}},
    {"stage":["Plans","图纸"],"pins":[65,66,69],"ask":["Have you seen the latest site plan?","看过最新的施工平面图吗？"],"word":"plan","meaning":"平面图","phrase":"up to date","note":"最新的。","ipa":["plæn"],
      "choices":[
        {"line":["Is this copy up to date?","这份是最新的吗？"],"reply":["Let's check the date.","看看日期。"],"match":["copy","up","date","is this copy up to date"]},
        {"line":["Can I see the revision?","能看下修改版吗？"],"reply":["Here's the latest.","这是最新的。"],"match":["see","revision","can i see the revision"]},
        {"line":["Could you show me the entrance?","能指出入口吗？"],"reply":["I'll mark it here.","我在这标一下。"],"match":["show","entrance","could you show me the entrance"]}
      ]},
    {"stage":["Schedule","工期"],"pins":[64,79,63],"ask":["Is anything running late? Any delays we should discuss?","有需要讨论的延误吗？"],"word":"delays","meaning":"延误","phrase":"behind schedule","note":"进度落后。","ipa":["dɪˈleɪz"],
      "choices":[
        {"line":["We're a day behind.","落后一天。"],"reply":["I'll update the schedule.","我更新进度表。"],"match":["day","behind","we're a day behind"]},
        {"line":["The delivery was pushed back.","送货推迟了。"],"reply":["I'll confirm the new time.","我确认新时间。"],"match":["delivery","was","pushed","back","the delivery was pushed back"]},
        {"line":["We're on schedule.","按计划进行。"],"reply":["Good.","好。"],"match":["schedule","we're on schedule"]}
      ],
      "variant":{"stage":["Revision","修改"],"branch":1,"pins":[65,68,79],"ask":["Which revision do you have?","你手上是哪一版？"],"word":"revision","meaning":"修订版","phrase":"dated","note":"标有某日期的。","ipa":["riˈvɪʒ.ən"],
      "choices":[
        {"line":["The one dated Monday.","日期是周一那份。"],"reply":["Let's compare versions.","我们对比一下版本。"],"match":["one","dated","monday","the one dated monday"]},
        {"line":["I have the original.","我只有原版。"],"reply":["I'll send the update.","我发新版给你。"],"match":["original","i have the original"]},
        {"line":["I can't read the date.","看不清日期。"],"reply":["I'll pull up the digital copy.","我调出电子版。"],"match":["can't","read","date","i can't read the date"]}
      ]}},
    {"stage":["Issue","现场问题"],"pins":[59,75,76],"ask":["Anything to flag for the team?","有什么要提醒团队的？"],"word":"flag","meaning":"提醒注意","phrase":"flag a concern","note":"指出值得关注的问题。","ipa":["flæɡ"],
      "choices":[
        {"line":["There's a damaged barrier.","有一道围挡破损。"],"reply":["I'll notify the site lead.","我通知现场负责人。"],"match":["there's","damaged","barrier","there's a damaged barrier"]},
        {"line":["The sign is missing.","标志牌不见了。"],"reply":["I'll report it.","我会上报。"],"match":["sign","missing","the sign is missing"]},
        {"line":["I need a safety briefing.","我需要入场安全说明。"],"reply":["I'll arrange it.","我来安排。"],"match":["safety","briefing","i need a safety briefing"]}
      ]},
    {"stage":["Follow-up","后续联系"],"pins":[70,79,63],"ask":["How should I send the update?","进展用什么方式发给你？"],"word":"update","meaning":"最新情况","phrase":"copy in","note":"抄送。","ipa":["ˈʌp.deɪt"],
      "choices":[
        {"line":["Email me the revised plan.","请邮件发新版图纸。"],"reply":["I'll send it today.","今天发。"],"match":["email","revised","plan","email me the revised plan"]},
        {"line":["Could you copy in my supervisor?","能抄送主管吗？"],"reply":["Yes, I'll include them.","会抄送的。"],"match":["copy","supervisor","could you copy in my supervisor"]},
        {"line":["Can we meet again tomorrow?","明天能再碰一次吗？"],"reply":["I'll check the calendar.","我看看日程。"],"match":["meet","again","tomorrow","can we meet again tomorrow"]}
      ]}
  ]},
  {"id":"mechanic","face":[589,148],"role":["Service advisor","维修顾问"],"title":["Approve a car repair","描述异响、拆分报价、确认取车"],"scale":20,
    "rounds":[
    {"stage":["Issue","故障"],"pins":[21,15,1],"ask":["What seems to be the problem?","车有什么问题？"],"word":"problem","meaning":"问题","phrase":"make a noise","note":"发出异响。","ipa":["ˈprɑː.bləm","ˈprɒb.ləm"],
      "choices":[
        {"line":["It's making a rattling noise.","车子哗啦哗啦响。"],"reply":["Let's talk about the sound.","说说这个声音。"],"match":["making","rattling","noise","it's making a rattling noise"]},
        {"line":["It won't start.","车子发动不起来。"],"reply":["Let's go over what happened.","说下当时的情况。"],"match":["won't","start","it won't start"]},
        {"line":["I have a flat tire.","轮胎瘪了。"],"reply":["I'll note that.","我记下。"],"match":["flat","tire","i have a flat tire"]}
      ]},
    {"stage":["Onset","时间"],"pins":[25,21,17],"ask":["When did this happen?","什么时候发生的？"],"word":"happen","meaning":"发生","phrase":"this morning","note":"今天早上。","ipa":["ˈhæp.ən"],
      "choices":[
        {"line":["This morning.","今天早上。"],"reply":["Okay.","好。"],"match":["morning","this morning"]},
        {"line":["Last night.","昨天晚上。"],"reply":["I'll note the time.","我记下时间。"],"match":["last","night","last night"]},
        {"line":["It keeps happening.","反复出现。"],"reply":["We'll look into it.","我们查一下。"],"match":["keeps","happening","it keeps happening"]}
      ],
      "variant":{"stage":["Noise","异响"],"branch":0,"pins":[1,49,17],"ask":["When do you hear the noise?","什么时候能听到异响？"],"word":"noise","meaning":"噪声","phrase":"when I brake","note":"踩刹车时。","ipa":["nɔɪz"],
      "choices":[
        {"line":["When I brake.","踩刹车时。"],"reply":["Thanks, that's useful.","谢谢，这很有用。"],"match":["brake","when i brake"]},
        {"line":["When I turn left.","左转时。"],"reply":["Left turns, got it.","左转，记下了。"],"match":["turn","left","when i turn left"]},
        {"line":["Only on bumpy roads.","只有路不平时。"],"reply":["We'll note that.","我们会记下来。"],"match":["only","bumpy","roads","only on bumpy roads"]}
      ]}},
    {"stage":["Fee","检测费"],"pins":[39,25,59],"ask":["Want to go over the diagnostic fee?","要了解检测费吗？"],"word":"diagnostic","meaning":"检测的","phrase":"go toward","note":"抵扣部分费用。","ipa":["ˌdaɪ.əɡˈnɑː.stɪk","ˌdaɪ.əɡˈnɒs.tɪk"],
      "choices":[
        {"line":["How much is it?","多少钱？"],"reply":["It's on this line.","在这一行。"],"match":["much","how much is it"]},
        {"line":["Does it go toward the repair?","能抵维修费吗？"],"reply":["I'll check our policy.","我查一下店里规定。"],"match":["toward","repair","does it go toward the repair"]},
        {"line":["Can I get that in writing?","能写下来吗？"],"reply":["I'll put it on the estimate.","我写进报价单。"],"match":["writing","can i get that in writing"]}
      ]},
    {"stage":["Estimate","报价"],"pins":[59,70,25],"ask":["What would you like me to break down?","哪项费用要拆开说明？"],"word":"break down","meaning":"分项说明","phrase":"parts and labor","note":"零件费和工时费。","ipa":["ˈbreɪk daʊn"],
      "choices":[
        {"line":["How much of that is labor?","其中多少是工时费？"],"reply":["Here's the labor charge.","这里是工时费。"],"match":["much","labor","how much of that is labor"]},
        {"line":["What do the parts cost?","零件多少钱？"],"reply":["Here's the parts total.","这是零件总价。"],"match":["parts","cost","what do the parts cost"]},
        {"line":["Is tax included?","含税吗？"],"reply":["I'll show you the tax line.","我指给您看税额。"],"match":["tax","included","is tax included"]}
      ],
      "variant":{"stage":["Paperwork","书面报价"],"branch":2,"pins":[59,25,70],"ask":["How should I send the estimate?","报价单怎么发给您？"],"word":"estimate","meaning":"报价单","phrase":"itemized","note":"逐项列明。","ipa":["ˈes.tə.mət","ˈes.tɪ.mət"],
      "choices":[
        {"line":["An itemized email, please.","请邮件发明细。"],"reply":["I'll send it over.","我这就发。"],"match":["itemized","email","an itemized email please"]},
        {"line":["A printed copy.","要打印件。"],"reply":["I'll print one.","我去打印。"],"match":["printed","copy","a printed copy"]},
        {"line":["Can you text me a link?","能短信发个链接吗？"],"reply":["Sure.","可以。"],"match":["text","link","can you text me a link"]}
      ]}},
    {"stage":["Approval","授权"],"pins":[25,59,21],"ask":["Should we go ahead with the work?","可以开始修了吗？"],"word":"go ahead","meaning":"继续进行","phrase":"hold off","note":"暂缓。","ipa":["ˈɡoʊ əˌhed","ˈɡəʊ əˌhed"],
      "choices":[
        {"line":["Only the items on this estimate.","只做报价单上的项目。"],"reply":["I'll note the limit.","我记下范围。"],"match":["only","items","estimate","only the items on this estimate"]},
        {"line":["Please call before doing any extra work.","有额外项目请先打电话。"],"reply":["We'll call first.","我们会先联系。"],"match":["call","before","doing","extra","work"]},
        {"line":["Hold off for now.","先别动工。"],"reply":["We'll wait for approval.","我们等您确认。"],"match":["hold","off","now","hold off for now"]}
      ]},
    {"stage":["Pickup","取车"],"pins":[15,21,25],"ask":["How should we reach you about pickup?","取车怎么通知您？"],"word":"pickup","meaning":"取车","phrase":"ready by five","note":"五点前能好。","ipa":["ˈpɪk.ʌp"],
      "choices":[
        {"line":["Will it be ready by five?","五点前能好吗？"],"reply":["I'll check with the shop.","我跟车间确认。"],"match":["will","by","five","will it be ready by five"]},
        {"line":["Please text me.","请短信通知。"],"reply":["We'll send a text.","我们发短信。"],"match":["text","please text me"]},
        {"line":["Call me when it's ready.","好了打电话。"],"reply":["Will do.","没问题。"],"match":["call","when","call me when it's ready"]}
      ]}
  ]},
  {"id":"warehouse","face":[691,155],"role":["Warehouse lead","仓库主管"],"title":["Resolve a delivery mismatch","收货、核数、报告破损和错发"],"scale":27,
    "rounds":[
    {"stage":["Arrival","货物到达"],"pins":[1,39,29],"ask":["What's in this shipment?","这批货是什么？"],"word":"shipment","meaning":"到货批次","phrase":"a shipment of","note":"一批货物。","ipa":["ˈʃɪp.mənt"],
      "choices":[
        {"line":["Three pallets of parts.","三托盘零件。"],"reply":["Let's check them in.","登记收货吧。"],"match":["three","pallets","parts","three pallets of parts"]},
        {"line":["Customer returns.","客户退货。"],"reply":["We'll log the returns.","我们登记退货。"],"match":["customer","returns","customer returns"]},
        {"line":["Packing supplies.","包装物料。"],"reply":["Thanks.","谢谢。"],"match":["packing","supplies","packing supplies"]}
      ]},
    {"stage":["List","核对清单"],"pins":[69,72,41],"ask":["Do you have the packing list?","有装箱单吗？"],"word":"list","meaning":"清单","phrase":"packing list","note":"随货装箱明细。","ipa":["lɪst"],
      "choices":[
        {"line":["It's attached to the box.","贴在箱子上。"],"reply":["I see it.","看到了。"],"match":["attached","box","it's attached to the box"]},
        {"line":["I have a digital copy.","我有电子版。"],"reply":["Let's pull it up.","调出来看看。"],"match":["digital","copy","i have a digital copy"]},
        {"line":["It's missing.","找不到了。"],"reply":["I'll request another copy.","我再要一份。"],"match":["missing","it's missing"]}
      ],
      "variant":{"stage":["Returns","退货登记"],"branch":1,"pins":[47,62,79],"ask":["Do the returns have labels?","退货都有标签吗？"],"word":"labels","meaning":"标签","phrase":"unlabeled","note":"没贴标签的。","ipa":["ˈleɪ.bəlz"],
      "choices":[
        {"line":["All but one.","除了一件都有。"],"reply":["Let's flag that one.","标记那一件。"],"match":["but","one","all but one"]},
        {"line":["Two are unreadable.","两张看不清。"],"reply":["We'll request new labels.","我们申请新标签。"],"match":["two","unreadable","two are unreadable"]},
        {"line":["Yes, they're all labeled.","都贴好了。"],"reply":["Great.","好。"],"match":["yes","they're","labeled","yes they're all labeled"]}
      ]}},
    {"stage":["Count","清点"],"pins":[78,70,5],"ask":["Does the count match?","数量对得上吗？"],"word":"count","meaning":"清点数量","phrase":"short","note":"少了，over多了。","ipa":["kaʊnt"],
      "choices":[
        {"line":["We're short two boxes.","少两箱。"],"reply":["Let's check where the shortage is.","我们核对下哪里少货了。"],"match":["we're","short","two","boxes","we're short two boxes"]},
        {"line":["There's an extra carton.","多一箱。"],"reply":["Let's record the extra one.","登记多的那箱。"],"match":["there's","extra","carton","there's an extra carton"]},
        {"line":["Everything matches.","全部对得上。"],"reply":["Good.","好。"],"match":["everything","matches","everything matches"]}
      ]},
    {"stage":["Damage","检查外观"],"pins":[41,43,45],"ask":["Any visible damage?","外观看得到破损吗？"],"word":"damage","meaning":"破损","phrase":"crushed","note":"被压坏。","ipa":["ˈdæm.ɪdʒ"],
      "choices":[
        {"line":["One corner is crushed.","一角被压坏了。"],"reply":["I'll log the damage.","我登记破损。"],"match":["one","corner","crushed","one corner is crushed"]},
        {"line":["The tape came loose.","胶带松了。"],"reply":["Let's note that.","记一下。"],"match":["tape","came","loose","the tape came loose"]},
        {"line":["No visible damage.","外观没破损。"],"reply":["Thanks.","谢谢。"],"match":["no","visible","damage","no visible damage"]}
      ],
      "variant":{"stage":["Shortage","缺货"],"branch":0,"pins":[69,5,78],"ask":["Where did you spot the shortage?","哪里发现少货了？"],"word":"shortage","meaning":"短缺","phrase":"on the last pallet","note":"最后一托盘上。","ipa":["ˈʃɔːr.tɪdʒ","ˈʃɔː.tɪdʒ"],
      "choices":[
        {"line":["On the last pallet.","在最后一托盘。"],"reply":["Let's recount it.","再数一次。"],"match":["last","pallet","on the last pallet"]},
        {"line":["The list says twelve, we got ten.","单上十二箱，实收十箱。"],"reply":["Two short, understood.","少两箱，明白。"],"match":["list","says","twelve","got","ten"]},
        {"line":["Could you verify my count?","能复核我的数量吗？"],"reply":["I'll check it now.","我现在核对。"],"match":["verify","count","could you verify my count"]}
      ]}},
    {"stage":["Scan","扫码"],"pins":[61,63,65],"ask":["Did the barcode scan?","条码扫出来了吗？"],"word":"barcode","meaning":"条形码","phrase":"won't scan","note":"扫不出来。","ipa":["ˈbɑːr.koʊd","ˈbɑː.kəʊd"],
      "choices":[
        {"line":["It won't scan.","扫不出来。"],"reply":["Let's check the label.","看看标签。"],"match":["won't","scan","it won't scan"]},
        {"line":["It shows the wrong item.","显示成其他商品了。"],"reply":["I'll flag the mismatch.","我会标记不符。"],"match":["shows","wrong","item","it shows the wrong item"]},
        {"line":["Yes, it went through.","扫出来了。"],"reply":["Good.","好。"],"match":["yes","went","through","yes it went through"]}
      ]},
    {"stage":["Record","交接"],"pins":[75,70,72],"ask":["Is the receiving log up to date?","收货记录更新了吗？"],"word":"log","meaning":"记录簿","phrase":"pending","note":"仍在等待处理。","ipa":["lɑːɡ","lɒɡ"],
      "choices":[
        {"line":["I've updated it.","已更新。"],"reply":["Thanks for taking care of it.","多谢处理。"],"match":["i've","updated","i've updated it"]},
        {"line":["One entry is pending.","有一条待处理。"],"reply":["I'll follow up.","我来跟进。"],"match":["one","entry","pending","one entry is pending"]},
        {"line":["Can you review it with me?","能和我一起核对吗？"],"reply":["Let's go through it.","一起过一遍。"],"match":["review","can you review it with me"]}
      ]}
  ]},
  {"id":"studio","face":[135,110],"role":["Photographer","摄影师"],"title":["Get a professional headshot","拍职业照、选背景、沟通修图"],"scale":20,
    "rounds":[
    {"stage":["Purpose","用途"],"pins":[1,5,11],"ask":["What are the photos for?","这些照片作什么用？"],"word":"photos","meaning":"照片","phrase":"headshot","note":"以头肩为主的肖像照。","ipa":["ˈfoʊ.toʊz","ˈfəʊ.təʊz"],
      "choices":[
        {"line":["I need a professional headshot.","我需要职业头像。"],"reply":["We'll focus on your face.","我们突出面部。"],"match":["professional","headshot","i need a professional headshot"]},
        {"line":["They're for my portfolio.","作品集用。"],"reply":["Let's try a few looks.","试几种造型。"],"match":["they're","portfolio","they're for my portfolio"]},
        {"line":["For our company website.","公司网站用。"],"reply":["Let's match your team's style.","我们配合团队风格。"],"match":["our","company","website","for our company website"]}
      ]},
    {"stage":["Style","风格"],"pins":[7,9,21],"ask":["What kind of look do you want?","想拍成什么风格？"],"word":"look","meaning":"风格","phrase":"natural light","note":"自然光。","ipa":["lʊk"],
      "choices":[
        {"line":["Something natural.","自然一点。"],"reply":["Let's keep it simple.","我们简单些。"],"match":["something","natural","something natural"]},
        {"line":["More formal.","正式点。"],"reply":["We can do that.","可以。"],"match":["more","formal","more formal"]},
        {"line":["Can I show you a reference?","能给你看参考图吗？"],"reply":["Absolutely.","当然。"],"match":["show","reference","can i show you a reference"]}
      ],
      "variant":{"stage":["Brand","公司规范"],"branch":2,"pins":[78,59,5],"ask":["Do you have any brand guidelines?","有品牌规范吗？"],"word":"guidelines","meaning":"规范","phrase":"consistent with","note":"与某物保持一致。","ipa":["ˈɡaɪd.laɪnz"],
      "choices":[
        {"line":["A white background.","要求白底。"],"reply":["I'll set that up.","我来布置。"],"match":["white","background","a white background"]},
        {"line":["It needs to match these photos.","要和这些照片一致。"],"reply":["Thanks for the examples.","谢谢给我看样片。"],"match":["needs","match","photos","it needs to match these photos"]},
        {"line":["I'll check with our team.","我问一下团队。"],"reply":["Take your time.","不着急。"],"match":["check","our","team","i'll check with our team"]}
      ]}},
    {"stage":["Outfit","服装"],"pins":[75,74,62],"ask":["Which outfit should we start with?","先穿哪套？"],"word":"outfit","meaning":"一套衣服","phrase":"start with","note":"先从某个开始。","ipa":["ˈaʊt.fɪt"],
      "choices":[
        {"line":["The navy blazer.","藏青色西装外套。"],"reply":["Good choice.","选得好。"],"match":["navy","blazer","the navy blazer"]},
        {"line":["Can I change first?","我能先换衣服吗？"],"reply":["The changing area is over there.","更衣区在那边。"],"match":["change","first","can i change first"]},
        {"line":["Which one looks better on camera?","哪件更上镜？"],"reply":["Let's compare them.","我们对比下。"],"match":["which","one","looks","better","camera"]}
      ]},
    {"stage":["Pose","姿势"],"pins":[11,5,7],"ask":["Would you rather sit or stand?","想坐着还是站着？"],"word":"stand","meaning":"站立","phrase":"feel awkward","note":"感觉不自然。","ipa":["stænd"],
      "choices":[
        {"line":["I'll sit on the stool.","我坐高脚凳。"],"reply":["Great.","好。"],"match":["sit","stool","i'll sit on the stool"]},
        {"line":["I'll stand.","我站着。"],"reply":["Let's try that.","试试吧。"],"match":["stand","i'll stand"]},
        {"line":["I feel awkward. Can you guide me?","我有点不自然，能指导我吗？"],"reply":["I'll demonstrate.","我示范一下。"],"match":["feel","awkward","guide","i feel awkward can you guide me"]}
      ],
      "variant":{"stage":["Mirror","整理造型"],"branch":1,"pins":[62,61,71],"ask":["Need another minute to get ready?","准备还需要点时间吗？"],"word":"minute","meaning":"片刻","phrase":"just a second","note":"稍等一下。","ipa":["ˈmɪn.ɪt"],
      "choices":[
        {"line":["Just a second.","稍等一下。"],"reply":["No rush.","不急。"],"match":["second","just a second"]},
        {"line":["Can I use the mirror?","我能用镜子吗？"],"reply":["Right here.","在这儿。"],"match":["use","mirror","can i use the mirror"]},
        {"line":["I'm ready now.","我准备好了。"],"reply":["Let's begin.","开始吧。"],"match":["i'm","ready","now","i'm ready now"]}
      ]}},
    {"stage":["Review","选片"],"pins":[78,5,45],"ask":["Which shot do you like best?","你最喜欢哪张？"],"word":"shot","meaning":"一张照片","phrase":"take another","note":"再拍一张。","ipa":["ʃɑːt","ʃɒt"],
      "choices":[
        {"line":["The one on the left.","左边这张。"],"reply":["I'll mark it.","我标记一下。"],"match":["one","left","the one on the left"]},
        {"line":["Can we take another?","能再拍一张吗？"],"reply":["Sure.","当然。"],"match":["take","another","can we take another"]},
        {"line":["Can you zoom in?","可以放大吗？"],"reply":["Here's a closer view.","放大给你看。"],"match":["zoom","can you zoom in"]}
      ]},
    {"stage":["Delivery","交付"],"pins":[78,53,57],"ask":["Any requests for the final images?","成片有什么要求？"],"word":"final","meaning":"最终的","phrase":"light retouching","note":"轻微修图。","ipa":["ˈfaɪ.nəl"],
      "choices":[
        {"line":["Just light retouching.","稍微修一下。"],"reply":["I'll keep it subtle.","我会修得自然。"],"match":["light","retouching","just light retouching"]},
        {"line":["Can I get a square crop?","能裁个正方形吗？"],"reply":["I'll include one.","我加一张方图。"],"match":["square","crop","can i get a square crop"]},
        {"line":["When will the files be ready?","什么时候能拿到文件？"],"reply":["I'll send a preview on Friday.","周五先发预览。"],"match":["when","will","files","ready","when will the files be ready"]}
      ]}
  ]},
  {"id":"farm","face":[663,161],"role":["Farmer","农场主"],"title":["Visit a pick-your-own farm","问采摘范围、计价、称重和付款"],"scale":27,
    "rounds":[
    {"stage":["Visit","活动"],"pins":[1,67,55],"ask":["Here for the harvest today?","今天来采摘吗？"],"word":"harvest","meaning":"收获采摘","phrase":"pick your own","note":"自己采摘。","ipa":["ˈhɑːr.vɪst","ˈhɑː.vɪst"],
      "choices":[
        {"line":["We'd like to pick our own fruit.","想自己摘水果。"],"reply":["The orchard is open.","果园开放了。"],"match":["we'd","our","own","fruit","we'd like to pick our own fruit"]},
        {"line":["Can we pick vegetables?","可以摘蔬菜吗？"],"reply":["Let's check what's ready.","看看有什么熟了。"],"match":["vegetables","can we pick vegetables"]},
        {"line":["We're here with the kids.","我们带孩子来体验。"],"reply":["Welcome to the farm!","欢迎来农场！"],"match":["we're","kids","we're here with the kids"]}
      ]},
    {"stage":["Season","时令"],"pins":[43,49,45],"ask":["What's on your list?","你们想摘什么？"],"word":"list","meaning":"清单","phrase":"in season","note":"当季的。","ipa":["lɪst"],
      "choices":[
        {"line":["Are apples in season?","苹果正当季吗？"],"reply":["Yes, the red ones are ready.","对，红苹果熟了。"],"match":["apples","season","are apples in season"]},
        {"line":["Any ripe tomatoes?","有熟番茄吗？"],"reply":["Try the marked rows.","看看标记的那几排。"],"match":["ripe","tomatoes","any ripe tomatoes"]},
        {"line":["What about pumpkins?","南瓜呢？"],"reply":["The patch is by the barn.","南瓜地在谷仓旁。"],"match":["about","pumpkins","what about pumpkins"]}
      ],
      "variant":{"stage":["Family","亲子"],"branch":2,"pins":[23,25,31],"ask":["Do the kids want to see the animals?","孩子们想看看动物吗？"],"word":"animals","meaning":"动物","phrase":"a guided tour","note":"有人带领的参观。","ipa":["ˈæn.ə.məlz"],
      "choices":[
        {"line":["Can we see the lambs?","能看小羊吗？"],"reply":["They're by the fence.","在围栏旁。"],"match":["see","lambs","can we see the lambs"]},
        {"line":["Is there a guided tour?","有导览吗？"],"reply":["One starts at noon.","中午有一场。"],"match":["guided","tour","is there a guided tour"]},
        {"line":["We'll pick fruit first.","我们先摘水果。"],"reply":["Start by the apple trees.","从苹果树那边开始。"],"match":["we'll","pick","fruit","first","we'll pick fruit first"]}
      ]}},
    {"stage":["Container","容器"],"pins":[67,68,69],"ask":["Did you bring a basket?","带篮子了吗？"],"word":"basket","meaning":"篮子","phrase":"borrow","note":"借来使用。","ipa":["ˈbæs.kət","ˈbɑː.skɪt"],
      "choices":[
        {"line":["Could we borrow one?","能借一个吗？"],"reply":["Here you go.","给你们。"],"match":["borrow","one","could we borrow one"]},
        {"line":["We brought a bag.","我们带了袋子。"],"reply":["That works.","可以。"],"match":["brought","bag","we brought a bag"]},
        {"line":["Can we use this crate?","能用这个木箱吗？"],"reply":["I'll check its weight first.","我先称一下箱重。"],"match":["use","crate","can we use this crate"]}
      ]},
    {"stage":["Price","价格"],"pins":[55,67,68],"ask":["Do you know how we charge?","了解我们怎么收费吗？"],"word":"charge","meaning":"收费","phrase":"by weight","note":"按重量。","ipa":["tʃɑːrdʒ","tʃɑːdʒ"],
      "choices":[
        {"line":["Is it by weight?","按重量吗？"],"reply":["Yes, we weigh it at checkout.","对，结账时称。"],"match":["weight","is it by weight"]},
        {"line":["Is there an entry fee?","另收入场费吗？"],"reply":["Not today.","今天没有。"],"match":["entry","fee","is there an entry fee"]},
        {"line":["Can we pay by card?","能刷卡吗？"],"reply":["At the farm stand, yes.","农场摊位可以。"],"match":["pay","card","can we pay by card"]}
      ],
      "variant":{"stage":["Weight","称重"],"branch":2,"pins":[68,67,55],"ask":["Shall I note the empty crate's weight?","要记下空箱重量吗？"],"word":"weight","meaning":"重量","phrase":"subtract","note":"减掉。","ipa":["weɪt"],
      "choices":[
        {"line":["Yes, please subtract it later.","好，结账请扣掉。"],"reply":["I'll mark it here.","我标在这里。"],"match":["yes","subtract","later","yes please subtract it later"]},
        {"line":["Can we use a smaller box?","能换个小箱吗？"],"reply":["Here's a smaller one.","有小的。"],"match":["smaller","box","can we use a smaller box"]},
        {"line":["We'll use our own bags.","我们用自己的袋子。"],"reply":["Okay.","好。"],"match":["we'll","our","own","bags","we'll use our own bags"]}
      ]}},
    {"stage":["Directions","路线"],"pins":[15,11,1],"ask":["Are you clear on where to pick?","清楚能在哪儿摘吗？"],"word":"pick","meaning":"采摘","phrase":"off limits","note":"禁止进入。","ipa":["pɪk"],
      "choices":[
        {"line":["Which rows are open?","哪几排能摘？"],"reply":["Look for the blue signs.","找蓝色标志。"],"match":["which","rows","open","which rows are open"]},
        {"line":["Is that field off limits?","那块地不能进吗？"],"reply":["That's a staff area.","那里是员工区。"],"match":["field","off","limits","is that field off limits"]},
        {"line":["Could you show us on the map?","能在图上指一下吗？"],"reply":["Right by the barn.","就在谷仓旁。"],"match":["show","us","map","could you show us on the map"]}
      ]},
    {"stage":["Pay","离场"],"pins":[67,1,41],"ask":["Anything else before you check out?","结账前还需要什么？"],"word":"check out","meaning":"结账","phrase":"weigh separately","note":"分别称重。","ipa":["ˈtʃek aʊt"],
      "choices":[
        {"line":["Could you weigh these separately?","能分别称重吗？"],"reply":["One basket at a time.","我们一篮一篮来。"],"match":["weigh","separately","could you weigh these separately"]},
        {"line":["Do you sell eggs too?","也卖鸡蛋吗？"],"reply":["Yes, at the stand.","摊位有卖。"],"match":["sell","eggs","too","do you sell eggs too"]},
        {"line":["That's all, thanks.","就这些，谢谢。"],"reply":["Thanks for visiting!","谢谢光临！"],"match":["that's all thanks"]}
      ]}
  ]},
  {"id":"firehouse","face":[581,130],"role":["Firefighter","消防员"],"title":["Tour a fire station","预约参观、认识装备、询问拍照礼仪"],"scale":27,
    "rounds":[
    {"stage":["Welcome","来意"],"pins":[1,21,59],"ask":["Are you here for the open house?","你们来参加开放日吗？"],"word":"open house","meaning":"开放参观日","phrase":"open house","note":"公众开放日。","ipa":["ˈoʊ.pən haʊs","ˈəʊ.pən haʊs"],
      "choices":[
        {"line":["Yes, with my family.","对，和家人一起来。"],"reply":["Welcome!","欢迎！"],"match":["yes","family","yes with my family"]},
        {"line":["We're with a school group.","我们是学校团体。"],"reply":["Glad you could come.","欢迎你们来。"],"match":["we're","school","group","we're with a school group"]},
        {"line":["Can we join the tour?","能加入参观吗？"],"reply":["Let me check the group size.","我查一下人数。"],"match":["join","tour","can we join the tour"]}
      ]},
    {"stage":["Interest","兴趣"],"pins":[21,41,7],"ask":["What would you like to see first?","想先看什么？"],"word":"first","meaning":"首先","phrase":"up close","note":"近距离。","ipa":["fɝːst","fɜːst"],
      "choices":[
        {"line":["The fire truck up close.","想近距离看消防车。"],"reply":["Let's start there.","我们从那儿开始。"],"match":["fire","truck","up","close","the fire truck up close"]},
        {"line":["Your gear.","你们的装备。"],"reply":["Here's the display.","这里是展台。"],"match":["gear","your gear"]},
        {"line":["Where you keep the helmets.","想看看头盔放在哪儿。"],"reply":["Over by the lockers.","在柜子那边。"],"match":["where","keep","helmets","where you keep the helmets"]}
      ],
      "variant":{"stage":["Group","团体"],"branch":1,"pins":[19,1,15],"ask":["How many students are in your group?","你们有多少名学生？"],"word":"group","meaning":"团体","phrase":"in total","note":"总共。","ipa":["ɡruːp"],
      "choices":[
        {"line":["Twelve students.","十二名学生。"],"reply":["Thanks.","谢谢。"],"match":["twelve","students","twelve students"]},
        {"line":["Twenty in total.","总共二十人。"],"reply":["We'll split into two groups.","我们分两组。"],"match":["twenty","total","twenty in total"]},
        {"line":["A few are still on the way.","还有几位在路上。"],"reply":["We'll wait here.","我们在这里等。"],"match":["few","still","way","a few are still on the way"]}
      ]}},
    {"stage":["Gear","装备"],"pins":[41,45,49],"ask":["Recognize any of this gear?","认识这些装备吗？"],"word":"gear","meaning":"装备","phrase":"gear","note":"装备的总称。","ipa":["ɡɪr","ɡɪə"],
      "choices":[
        {"line":["Is that a helmet?","那是头盔吗？"],"reply":["Yes, it's my helmet.","对，是我的头盔。"],"match":["helmet","is that a helmet"]},
        {"line":["What are those boots called?","那种靴子叫什么？"],"reply":["We call them turnout boots.","我们叫它消防靴。"],"match":["boots","called","what are those boots called"]},
        {"line":["What's that coat for?","那件外套做什么用？"],"reply":["It's part of our protective clothing.","是防护服的一部分。"],"match":["coat","what's that coat for"]}
      ]},
    {"stage":["Photos","拍照"],"pins":[77,21,19],"ask":["Did you want a photo?","想拍张照片吗？"],"word":"photo","meaning":"照片","phrase":"Would you mind…","note":"委婉请求允许。","ipa":["ˈfoʊ.toʊ","ˈfəʊ.təʊ"],
      "choices":[
        {"line":["May we take a group photo?","能拍一张合影吗？"],"reply":["Let's use the visitor area.","我们去访客区拍。"],"match":["may","take","group","photo","may we take a group photo"]},
        {"line":["Can I photograph the truck?","能拍消防车吗？"],"reply":["From here, yes.","在这里可以。"],"match":["photograph","truck","can i photograph the truck"]},
        {"line":["No photos, thanks.","不拍了，谢谢。"],"reply":["Of course.","好的。"],"match":["no","photos","no photos thanks"]}
      ],
      "variant":{"stage":["Words","认词"],"branch":1,"pins":[49,43,47],"ask":["Want to learn another word for protective clothing?","还想学一个防护服装的说法吗？"],"word":"clothing","meaning":"衣物","phrase":"reflective","note":"反光的。","ipa":["ˈkloʊ.ðɪŋ","ˈkləʊ.ðɪŋ"],
      "choices":[
        {"line":["What's that bright vest called?","那件亮色背心叫什么？"],"reply":["A reflective vest.","反光背心。"],"match":["bright","vest","called","what's that bright vest called"]},
        {"line":["What about those gloves?","那些手套呢？"],"reply":["Those are work gloves.","那是劳保手套。"],"match":["about","gloves","what about those gloves"]},
        {"line":["Could you repeat the name of the boots?","能再说一遍靴子的名称吗？"],"reply":["Turnout boots.","消防靴。"],"match":["repeat","name","boots","could you repeat the name of the boots"]}
      ]}},
    {"stage":["Day","日常"],"pins":[59,5,57],"ask":["What else are you curious about?","还好奇什么？"],"word":"curious","meaning":"好奇的","phrase":"a typical day","note":"平常的一天。","ipa":["ˈkjʊr.i.əs"],
      "choices":[
        {"line":["What's a typical day like?","平常一天怎么过？"],"reply":["Every day's different.","每天都不一样。"],"match":["typical","day","what's a typical day like"]},
        {"line":["What does the patch mean?","臂章代表什么？"],"reply":["It shows our department.","上面是我们所属的部门。"],"match":["patch","mean","what does the patch mean"]},
        {"line":["Do you train together?","你们一起训练吗？"],"reply":["Yes, as a team.","对，全队一起。"],"match":["train","together","do you train together"]}
      ]},
    {"stage":["Thanks","致谢"],"pins":[1,19,15],"ask":["Any last questions before we wrap up?","结束前还有问题吗？"],"word":"wrap up","meaning":"结束活动","phrase":"wrap up","note":"结束活动。","ipa":["ˈræp ʌp"],
      "choices":[
        {"line":["How can we book another visit?","怎么再预约参观？"],"reply":["Contact our front office.","联系接待处。"],"match":["book","another","visit","how can we book another visit"]},
        {"line":["Can we send a thank-you card?","能寄感谢卡吗？"],"reply":["We'd love that.","我们很乐意收到。"],"match":["send","thank","card","can we send a thank you card"]},
        {"line":["Thanks for showing us around.","谢谢带我们参观。"],"reply":["Thanks for coming!","谢谢来访！"],"match":["showing","us","around","thanks for showing us around"]}
      ]}
  ]}
];
