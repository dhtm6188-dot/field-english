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
  ]}
];
