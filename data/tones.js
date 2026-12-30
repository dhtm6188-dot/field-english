// Bilingual fields use [English, Chinese]. Each case identifies the addressee and the speaker’s tone.
const toneRoles = {
  "friend": [
    "Friend",
    "朋友"
  ],
  "close": [
    "Close friend",
    "好友"
  ],
  "date": [
    "Date",
    "约会对象"
  ],
  "partner": [
    "Partner",
    "伴侣"
  ],
  "kid": [
    "Child",
    "孩子"
  ],
  "parent": [
    "Parent",
    "父母"
  ],
  "sibling": [
    "Sibling",
    "兄弟姐妹"
  ],
  "room": [
    "Roommate",
    "室友"
  ],
  "neighbor": [
    "Neighbor",
    "邻居"
  ],
  "stranger": [
    "Stranger",
    "陌生人"
  ],
  "guest": [
    "Guest",
    "客人"
  ],
  "host": [
    "Host",
    "主人"
  ],
  "clerk": [
    "Staff member",
    "工作人员"
  ],
  "server": [
    "Server",
    "服务员"
  ],
  "driver": [
    "Driver",
    "司机"
  ],
  "peer": [
    "Coworker",
    "同事"
  ],
  "boss": [
    "Manager",
    "上司"
  ],
  "junior": [
    "Junior colleague",
    "新同事"
  ],
  "client": [
    "Client",
    "客户"
  ],
  "student": [
    "Classmate",
    "同学"
  ],
  "prof": [
    "Professor",
    "教授"
],
  "staff": [
    "Shop assistant",
    "店员"
  ],
  "coach": [
    "Coach",
    "教练"
  ],
  "team": [
    "Teammate",
    "队友"
  ],
  "family": [
    "Relative",
    "亲戚"
  ],
  "doc": [
    "Clinician",
    "医护人员"
  ],
  "teacher": [
    "Student",
    "学生"
  ],
  "landlord": [
    "Landlord",
    "房东"
  ],
  "helper": [
    "Helper",
    "帮忙的人"
  ],
  "teller": [
    "Bank teller",
    "银行柜员"
  ],
  "hair": [
    "Stylist",
    "发型师"
  ],
  "visitor": [
    "Visitor",
    "访客"
  ],
  "customer": [
    "Customer",
    "顾客"
  ]
};
const toneMoods = {
  "easy": [
    "Relaxed",
    "轻松"
  ],
  "gentle": [
    "Gentle",
    "温和"
  ],
  "warm": [
    "Warm",
    "亲切"
  ],
  "polite": [
    "Polite",
    "客气"
  ],
  "sincere": [
    "Sincere",
    "真诚"
  ],
  "trust": [
    "Trusting",
    "信任"
  ],
  "formal": [
    "Professional",
    "正式"
  ],
  "tired": [
    "Worn out",
    "疲惫"
  ],
  "cold": [
    "Dismissive",
"冷淡"
  ],
  "annoyed": [
    "Annoyed",
    "不耐烦"
  ],
  "firm": [
    "Firm",
    "坚定"
  ],
  "joke": [
    "Playful",
    "打趣"
  ],
  "wry": [
    "Wry",
    "无奈"
  ],
  "excited": [
    "Excited",
    "兴奋"
  ],
  "unsure": [
    "Hesitant",
    "犹豫"
  ],
  "care": [
    "Considerate",
    "体贴"
  ],
  "surprise": [
    "Surprised",
    "惊讶"
  ],
  "doubt": [
    "Skeptical",
    "怀疑"
  ],
  "awkward": [
    "Embarrassed",
    "尴尬"
  ],
  "sorry": [
    "Apologetic",
    "抱歉"
  ],
  "grateful": [
    "Grateful",
    "感激"
  ],
  "relief": [
    "Relieved",
    "如释重负"
  ],
  "worry": [
    "Concerned",
    "担心"
  ],
  "admire": [
    "Impressed",
    "佩服"
  ],
  "hint": [
    "Tactful",
    "委婉"
  ],
  "neutral": [
    "Neutral",
    "平静"
  ],
  "urgent": [
    "Urgent",
    "着急"
  ],
  "encourage": [
    "Encouraging",
    "鼓励"
  ],
  "disappointed": [
    "Disappointed",
    "失望"
  ],
  "curious": [
    "Curious",
    "好奇"
],
  "hurt": [
    "Hurt",
    "委屈"
  ],
  "friendly": [
    "Friendly",
    "友好"
  ]
};
const toneGroups = [
  {"id":"choice","title":["Choices","做决定"],"phrases":[
    {"id":"whatever","zh":"随便吧","note":["Either sounds good welcomes both options. A flat “Whatever” can sound like you're done talking.","真心都行可以肯定两个选项。单说 Whatever，尤其语调平直时，容易显得不想再谈。"],"cases":[
      {"scene":"pizza","role":"friend","tone":"easy","context":["Pizza or pasta, and you like both","朋友问吃披萨还是意面，你都喜欢"],"line":["Either sounds good to me.","两样我都喜欢。"],"reply":["Let's get pizza, then.","那就吃披萨吧。"]},
      {"scene":"salon","role":"clerk","tone":"trust","context":["You let your regular stylist choose the cut","熟悉的发型师问怎么剪，你相信他的眼光"],"line":["I'll leave it up to you.","你来定吧。"],"reply":["Let's keep a little length.","那就留点长度吧。"]},
      {"scene":"living","role":"partner","tone":"tired","context":["You've spent twenty minutes choosing a film","挑了二十分钟电影，你实在不想选了"],"line":["Just pick something. I'm beat.","随便挑一部吧，我累坏了。"],"reply":["I'll put on a comedy.","那我放部喜剧。"]},
      {"scene":"dorm","role":"room","tone":"cold","context":["An argument over music has worn you down","为放什么音乐争了半天，你赌气不想谈了"],"line":["Whatever. Do what you want.","随便吧，你想怎样就怎样。"],"reply":["Okay, let's take a break.","好，咱先冷静一下。"],"shift":{"context":["You really don't mind the music","室友选歌，你真心不介意"],"line":["I'm good with whatever you put on.","你放什么我都行。"]}}
    ]},
    {"id":"your-call","zh":"你看着办","note":["Your call gives a choice. Use your judgment gives discretion. Do what you want can signal frustration.","让人选可以说 Your call，授权别人临场判断用 use your judgment。赌气时的说法别用来给同事授权。"],"cases":[
      {"scene":"cafe","role":"friend","tone":"easy","context":["Your friend is picking the café","朋友在两家咖啡馆之间犹豫，你都可以"],"line":["Your call.","你决定。"],"reply":["The one with the patio, then.","那就有露台那家。"]},
      {"scene":"office","role":"junior","tone":"trust","context":["A new colleague asks how to handle a minor request","新人问小要求怎么处理，你愿意放手"],"line":["Use your best judgment.","你根据情况判断就好。"],"reply":["I'll keep you posted.","有进展我告诉你。"]},
      {"scene":"mechanic","role":"clerk","tone":"polite","context":["You trust the mechanic but have a budget","请师傅决定怎么修，但超过预算要先问"],"line":["Whatever you recommend, as long as it's under $200.","听您的，只要不超过两百美元。"],"reply":["I'll call if it's more.","超了我先打电话。"]},
      {"scene":"kitchen","role":"partner","tone":"annoyed","context":["They ignored your suggestions twice","对方两次都没听你的建议，你不想再管了"],"line":["Fine. Do it your way.","行吧，就按你的来。"],"reply":["I can tell you're upset.","我看得出你不高兴。"],"shift":{"context":["You genuinely trust their cooking","你真心相信对方的厨艺"],"line":["I trust you. Go with what you think tastes best.","听你的，你觉得怎么好吃就怎么做。"]}}
    ]},
    {"id":"lead","zh":"听你的","note":["Use I'm with you to back someone, and I'll follow your lead when you want guidance.","支持对方的主张用 I'm with you，想跟着有经验的人做可以用 follow your lead。"],"cases":[
      {"scene":"trail","role":"friend","tone":"trust","context":["They know the route and you don't","朋友熟悉路线，你第一次来"],"line":["I'll follow your lead.","你带路，我跟着。"],"reply":["Let's stay on this trail.","咱们沿这条路走。"]},
      {"scene":"meeting","role":"peer","tone":"sincere","context":["You support a colleague's plan","同事提出新方案，你表态支持"],"line":["I'm with you on this.","这件事我支持你。"],"reply":["Let's pitch it together.","那我们一起提吧。"],"shift":{"context":["You agree but want one condition","你支持同事，不过有个条件"],"line":["I'm on board if we can stay within budget.","只要不超预算，我就同意。"]}},
      {"scene":"clothing","role":"sibling","tone":"joke","context":["They always pick good outfits","家人总能挑对衣服，你打趣地听从建议"],"line":["You're the fashion expert here!","你才是穿搭专家嘛！"],"reply":["Go with the blue one.","选蓝色那件。"]},
      {"scene":"rehab","role":"coach","tone":"unsure","context":["You're hesitant but willing to try a gentler session","教练提议今天轻练，你还有点犹豫"],"line":["Okay, let's try it your way.","好，按你说的试试。"],"reply":["We'll take it slow.","我们慢慢来。"]}
    ]},
    {"id":"flexible","zh":"我都行","note":["Match the offer. Either fits two choices, any fits a longer list, and flexible works for schedules.","两个选项用 either，多个时间可用 any。强调日程好商量，直接说 flexible。"],"cases":[
      {"scene":"diner","role":"server","tone":"polite","context":["Booth or table, both suit you","服务员问卡座还是普通座，都可以"],"line":["Either is fine, thanks.","哪种都行，谢谢。"],"reply":["Right this way.","这边请。"]},
      {"scene":"office","role":"boss","tone":"formal","context":["Several meeting times are on offer","上司列出好几个开会时间，你都能配合"],"line":["Any of those times works for me.","这些时间我都方便。"],"reply":["I'll send an invite.","我来发邀请。"]},
      {"scene":"campus","role":"student","tone":"easy","context":["Your project role is still open","小组还没分工，你愿意做任何一部分"],"line":["I'm happy to take any part.","哪部分我都愿意做。"],"reply":["Could you handle the slides?","你来做幻灯片好吗？"]},
      {"scene":"pub","role":"close","tone":"excited","context":["You're up for whatever the group plans","朋友们在讨论今晚玩什么，你兴致很高"],"line":["I'm down for anything!","玩什么我都奉陪！"],"reply":["Karaoke it is!","那就去唱歌！"],"shift":{"context":["You're flexible, but need a quiet place","愿意配合朋友，只希望安静点"],"line":["Anything low-key works for me.","轻松安静点的都行。"]}}
    ]},
    {"id":"think","zh":"我再想想","note":["Think it over keeps the decision open. A specific reply time can keep a pause from sounding like a rejection.","想保留考虑空间用 think it over。真有兴趣时给个回复时间，免得对方以为你在婉拒。"],"cases":[
      {"scene":"furniture","role":"staff","tone":"polite","context":["You want to browse without buying","销售催你订沙发，你想先缓一缓"],"line":["I'll think it over, thanks.","我再考虑一下，谢谢。"],"reply":["Here's my card.","这是我的名片。"],"shift":{"context":["You like it and intend to return","看中沙发，打算明天再来"],"line":["I'd like to measure my living room first. I'll be back tomorrow.","我先量量客厅，明天再来。"]}},
      {"scene":"interview","role":"boss","tone":"formal","context":["You want a night to consider the offer","拿到录用邀请，你想考虑一晚"],"line":["Could I get back to you tomorrow?","我明天答复您可以吗？"],"reply":["Tomorrow works.","明天可以。"]},
      {"scene":"bedroom","role":"partner","tone":"tired","context":["A big decision late at night","深夜讨论搬家，你想睡一觉再决定"],"line":["Let me sleep on it.","让我睡一觉再想想。"],"reply":["We'll talk in the morning.","明早再聊。"]},
      {"scene":"study","role":"student","tone":"curious","context":["The first solution didn't work","第一种解法不通，你还想再试试"],"line":["Let me give it some more thought.","让我再琢磨琢磨。"],"reply":["I'll check the numbers again.","我再核一遍数字。"]}
    ]},
    {"id":"forget","zh":"算了吧","note":["Never mind withdraws a request. Let's drop it ends a discussion. Forget it can sound sharp.","撤回请求、放弃计划、叫停争论是三件事。生硬的 Forget it 可能让人以为你生气了。"],"cases":[
      {"scene":"kitchen","role":"partner","tone":"easy","context":["You found the spoon you asked for","你刚请对方找勺子，自己就找到了"],"line":["Never mind, I found it.","不用了，我找到了。"],"reply":["Great.","好。"]},
      {"scene":"cinema","role":"friend","tone":"disappointed","context":["The only seats left are in the front row","只剩第一排，你决定今天不看了"],"line":["Let's skip it tonight.","今晚算了吧。"],"reply":["Maybe tomorrow.","要不明天。"]},
      {"scene":"living","role":"sibling","tone":"firm","context":["You want to end a recurring argument","你想结束反复争论的话题"],"line":["Let's drop it.","别再提这事了。"],"reply":["All right.","好吧。"],"shift":{"context":["You want a break, not an end","你只想暂停，愿意之后再谈"],"line":["Can we take a breather and come back to this?","先缓一缓，等会儿再说行吗？"]}},
      {"scene":"pub","role":"close","tone":"joke","context":["A friend suggests getting up at five for a run","朋友提议五点起床跑步，你笑着拒绝"],"line":["At five? Count me out!","五点？饶了我吧！"],"reply":["Worth a shot!","总得问问嘛！"]}
    ]}
  ]},
  {"id":"compromise","title":["Compromises","将就与取舍"],"phrases":[
    {"id":"make-do","zh":"凑合一下","note":["Make do highlights limited resources. It'll do can sound lukewarm if someone has just worked hard for you.","东西不够但能用时说 make do。别人特意为你准备了东西，单说 It'll do 听起来像勉强及格。"],"cases":[
      {"scene":"camping","role":"friend","tone":"easy","context":["One blanket for two people","两个人只带了一条毯子"],"line":["We'll make do with one.","一条先凑合用吧。"],"reply":["I'll share mine.","我的分你一半。"]},
      {"scene":"hotel","role":"partner","tone":"wry","context":["The room is small but it's just one night","酒店房间小，反正只住一晚"],"line":["It'll do for tonight.","今晚将就一下吧。"],"reply":["We leave early anyway.","反正明早就走。"],"shift":{"context":["Your partner chose the hotel and feels bad","伴侣订的酒店不理想，你想宽慰对方"],"line":["We'll be just fine here for one night.","就住一晚，这儿挺好的。"]}},
      {"scene":"office","role":"peer","tone":"neutral","context":["A temporary fix while you wait for a laptop","等新电脑送到，旧的还能暂时用"],"line":["This'll work for now.","这个暂时能用。"],"reply":["I'll check on the delivery.","我去问问送到哪儿了。"]},
      {"scene":"kitchen","role":"host","tone":"care","context":["You're hosting with only leftovers at home","你招待朋友，家里只有些剩菜"],"line":["I hope you're okay with leftovers.","剩菜简单吃点，你不介意吧。"],"reply":["That sounds great to me.","我觉得挺好。"]}
    ]},
    {"id":"already-here","zh":"来都来了","note":["Might as well suggests making the most of the trip. Leave people an out if they seem uncomfortable.","都到了就顺便做点什么，常用 might as well。别人明显不舒服时，别用这句话逼人留下。"],"cases":[
      {"scene":"museum","role":"friend","tone":"easy","context":["You've arrived and have half an hour","到博物馆了，还能逛半小时"],"line":["Well, we're here. Might as well take a look.","都来了，就逛逛吧。"],"reply":["Let's start upstairs.","先去楼上。"]},
      {"scene":"trail","role":"partner","tone":"encourage","context":["You're close to the lookout","走了很远，就快到观景台了"],"line":["We've come this far. Want to keep going?","都走到这儿了，还想往前吗？"],"reply":["Let's take a quick break first.","先歇一下吧。"],"shift":{"context":["You sense they want to stop","你看出伴侣已经不想继续走了"],"line":["We came all this way, but we can still turn back.","都走到这儿了，想回去也可以。"]}},
      {"scene":"bakery","role":"close","tone":"joke","context":["You came for bread and spotted a cake","本来只想买面包，看到蛋糕又心动了"],"line":["While we're here, how about some cake?","来都来了，再来点蛋糕？"],"reply":["I knew you'd say that.","就知道你会这么说。"]},
      {"scene":"fair","role":"kid","tone":"care","context":["Your child looks nervous about a ride","孩子到了游乐场又有点害怕，你想给他留余地"],"line":["Since we're here, we could just watch.","既然来了，先看看也行。"],"reply":["Can we watch from here?","站这儿看行吗？"]}
    ]},
    {"id":"enough","zh":"差不多得了","note":["That should do it can reassure. Knock it off tells someone to stop and can sound stern.","说份量够了可以很温和，制止别人则可能很严厉。Knock it off 不适合随便对陌生人说。"],"cases":[
      {"scene":"kitchenpro","role":"peer","tone":"gentle","context":["Someone is adding salt","同事正在往锅里加盐，量已经够了"],"line":["That should do it.","这样就够了。"],"reply":["Let's taste it.","尝尝吧。"]},
      {"scene":"studio","role":"friend","tone":"joke","context":["They are taking the fiftieth photo","朋友拍了五十张，你笑着喊停"],"line":["Okay, I think we got the shot!","行啦，我看已经拍到了！"],"reply":["One last one!","最后一张！"]},
      {"scene":"kids","role":"sibling","tone":"annoyed","context":["Siblings keep teasing each other","家里人一直互相捉弄，你开始烦了"],"line":["All right, knock it off.","行了，别闹了。"],"reply":["Okay, we're done.","好，不闹了。"],"shift":{"context":["You want to stop the teasing gently","你想温和地替被捉弄的人解围"],"line":["Okay, let's give them a break.","好啦，别再逗人家了。"]}},
      {"scene":"meeting","role":"boss","tone":"formal","context":["A minor issue has taken up too much time","会上一个小问题已经讨论太久"],"line":["I think we can move on now.","我想可以进入下一项了。"],"reply":["Next up is staffing.","下一项是人员安排。"]}
    ]},
    {"id":"necessary","zh":"没必要吧","note":["You don't have to can relieve pressure. Is that really necessary can challenge a decision.","替人减轻负担时用 you don't have to，质疑决定时才用 really necessary 这样的追问。"],"cases":[
      {"scene":"bistro","role":"friend","tone":"care","context":["They offer to drive an hour just to see you","朋友说要专程开一小时车来接你"],"line":["You don't have to go out of your way.","不用特意跑一趟。"],"reply":["It's on my way.","我顺路。"]},
      {"scene":"hardware","role":"partner","tone":"doubt","context":["They want an expensive drill for one shelf","只装一块板却要买很贵的电钻"],"line":["Do we really need that?","真有这个必要吗？"],"reply":["Maybe we can borrow one.","要不借一把。"],"shift":{"context":["You want to suggest a cheaper solution","想省点钱，不想质疑伴侣的判断"],"line":["Could we just borrow one this time?","这次要不借一个用？"]}},
      {"scene":"office","role":"boss","tone":"hint","context":["You want to avoid another meeting","上司想加开一次会，你委婉建议发邮件"],"line":["Could we handle this over email?","这件事发邮件解决可以吗？"],"reply":["Sure, send me a summary.","行，发个摘要给我。"]},
      {"scene":"pub","role":"close","tone":"firm","context":["A friend wants to confront a rude stranger","朋友要找一位无礼的陌生人理论"],"line":["It's not worth it.","没必要为这事较劲。"],"reply":["You're right. Let's go.","你说得对，走吧。"]}
    ]},
    {"id":"leave-it","zh":"就这样吧","note":["Agreement sounds different from giving up. Say what you have agreed to or what you want to stop.","定下方案和不想再谈都能说这句中文。英语里点明是同意、暂时保留，还是结束谈话。"],"cases":[
      {"scene":"meeting","role":"peer","tone":"neutral","context":["The team agrees on a plan","团队终于选好方案"],"line":["Let's go with that.","就按这个办。"],"reply":["I'll update the plan.","我更新一下方案。"]},
      {"scene":"salon","role":"hair","tone":"polite","context":["You're happy with the current length","头发剪到这个长度正好"],"line":["Let's leave it at this length.","就留这个长度吧。"],"reply":["Looks good.","挺好看。"]},
      {"scene":"dorm","role":"room","tone":"tired","context":["A disagreement is going nowhere","室友争论没完，你想先打住"],"line":["Let's leave it there for now.","今天先说到这儿吧。"],"reply":["We can talk tomorrow.","明天再聊。"],"shift":{"context":["You want to make sure the discussion resumes","担心事情被搁置，想约好再谈"],"line":["Let's stop here and talk again after breakfast.","就先这样，早饭后再聊。"]}},
      {"scene":"reception","role":"clerk","tone":"easy","context":["You have nothing else to ask","前台问还需要什么，事情已经办完"],"line":["That's all for now, thanks.","就这些，谢谢。"],"reply":["Have a good day.","祝你今天愉快。"]}
    ]},
    {"id":"rush","zh":"不着急","note":["No rush is about timing. Take your time gives a person room to finish. Don't promise unlimited time if you have a deadline.","说事情不急用 no rush，让别人慢慢来用 take your time。有期限就顺便说清楚。"],"cases":[
      {"scene":"cafe","role":"friend","tone":"warm","context":["A friend texts that they're running late","朋友发消息说要迟到几分钟"],"line":["No rush. I've got a book.","不急，我带了本书。"],"reply":["Thanks for waiting.","谢谢你等我。"]},
      {"scene":"market","role":"stranger","tone":"gentle","context":["Someone ahead is counting coins","前面的人数零钱，回头向你道歉"],"line":["Take your time.","慢慢来。"],"reply":["Thanks, I'm almost done.","谢谢，马上就好。"]},
      {"scene":"office","role":"junior","tone":"formal","context":["You need the file by Friday but not today","新人问文件今天必须交吗，你周五才要"],"line":["Friday's fine. No need to stay late.","周五就行，不用加班。"],"reply":["I'll send it Thursday.","我周四发。"],"shift":{"context":["They can take their time, but you need an update","你不催成品，只想先知道进度"],"line":["No rush on the file. Could you send me an update today?","文件不急，今天能跟我说下进度吗？"]}},
      {"scene":"realty","role":"partner","tone":"unsure","context":["You don't want to commit to a lease yet","对方想马上签租约，你还想再考虑"],"line":["There's no need to rush into this.","这事不用急着定。"],"reply":["Let's see one more place.","再看一套吧。"]}
]}
  ]},
  {"id":"favors","title":["Favors","帮忙与道谢"],"phrases":[
    {"id":"trouble","zh":"麻烦你了","note":["Before a favor, ask. Afterward, thank the person for what they did.","开口求人和事后道谢要分开。帮忙前说明请求，帮忙后感谢具体付出。"],"cases":[
      {"scene":"reception","role":"clerk","tone":"polite","context":["You need the front desk to print a form","请前台帮忙打印一张表"],"line":["Could you print this for me, please?","麻烦您帮我打印一下好吗？"],"reply":["Of course.","当然。"]},
      {"scene":"moving","role":"friend","tone":"grateful","context":["A friend spent the afternoon moving boxes","朋友帮你搬了一下午箱子"],"line":["Thanks for hauling all those boxes.","麻烦你搬了这么多箱子，谢谢。"],"reply":["That's what friends are for.","朋友嘛，应该的。"]},
      {"scene":"office","role":"peer","tone":"sorry","context":["You need a second correction after your own typo","自己又写错了，得请同事再改一次"],"line":["Sorry to make you do this twice.","不好意思，麻烦你改两次了。"],"reply":["It's a quick fix.","一下就改好了。"],"shift":{"context":["You're taking responsibility for the extra work","你想主动接下返工"],"line":["That's on me. I'll fix it this time.","是我的问题，这回我自己改。"]}},
      {"scene":"community","role":"neighbor","tone":"warm","context":["A neighbor agrees to water your plants","邻居答应帮你浇花"],"line":["Thanks, I really appreciate it.","那就麻烦你了，真的很感谢。"],"reply":["Happy to help.","乐意帮忙。"]}
    ]},
    {"id":"grab","zh":"顺手帮我拿一下","note":["Grab is casual. Pass means hand it across. Pick up can involve a stop on the way.","在身边递过来用 pass，随手拿用 grab，途中帮取可以用 pick up。"],"cases":[
      {"scene":"familymeal","role":"sibling","tone":"easy","context":["The salt is next to them","盐就在家人手边"],"line":["Pass me the salt, would you?","帮我递下盐好吗？"],"reply":["Here you go.","给你。"]},
      {"scene":"kitchen","role":"partner","tone":"warm","context":["They're heading to the fridge","对方正去冰箱那儿"],"line":["Can you grab me a bottle of water while you're up?","你起来了，顺手帮我拿瓶水好吗？"],"reply":["Cold or room temp?","冰的还是常温的？"],"shift":{"context":["They've already sat down","对方已经坐下，你不想让人再跑一趟"],"line":["If you get up again, could you grab me some water?","你一会儿要是还起来，能顺手帮我拿点水吗？"]}},
      {"scene":"parcels","role":"room","tone":"friendly","context":["They're already going to the mailroom","室友正好要去快递站"],"line":["Could you pick up my package while you're there?","能顺便帮我取个件吗？"],"reply":["Send me the code.","把取件码发我。"]},
      {"scene":"airport","role":"stranger","tone":"polite","context":["You can't reach your bag in the overhead bin","够不到行李架上的包，请旁边的人帮忙"],"line":["Would you mind getting my bag down?","能麻烦您帮我把包拿下来吗？"],"reply":["The blue one?","蓝色那个吗？"]}
    ]},
    {"id":"effort","zh":"辛苦了","note":["Thank someone for effort, recognize a hard day or cheer a teammate. You look tired comments on appearance.","可以感谢付出、心疼对方或肯定队友。直接说 You look tired 容易变成评价气色。"],"cases":[
      {"scene":"warehouse","role":"peer","tone":"grateful","context":["A coworker stayed to pack urgent orders","同事留下来赶急单"],"line":["Thanks for staying late.","辛苦你加班了。"],"reply":["We got it done.","总算做完了。"],"shift":{"context":["You're the one taking over their shift","你来接班，想让同事早点回去"],"line":["Thanks for covering. I'll take it from here.","辛苦你顶班了，接下来我来。"]}},
      {"scene":"entryway","role":"partner","tone":"care","context":["Your partner comes home after a long shift","伴侣上完很长一班刚进门"],"line":["Long day, huh? I'll handle dinner.","今天辛苦了吧？晚饭我来。"],"reply":["That sounds amazing.","那太好了。"]},
      {"scene":"stadium","role":"team","tone":"excited","context":["Your teammate just finished a relay","队友刚跑完接力"],"line":["Nice work out there!","刚才跑得漂亮！"],"reply":["We did it!","我们做到了！"]},
      {"scene":"diner","role":"server","tone":"sincere","context":["Your server took care of a large group","服务员一直照顾你们这一大桌"],"line":["Thanks for taking such good care of us.","谢谢你这么周到，辛苦了。"],"reply":["It was my pleasure.","我的荣幸。"]}
    ]},
    {"id":"busy","zh":"你先忙","note":["Let someone get back to a task. A blunt “Go work” can sound like an order.","把时间还给对方，可以说 let you get back to it。直接叫人去工作像在发号施令。"],"cases":[
      {"scene":"office","role":"boss","tone":"polite","context":["You notice a stack of papers on their desk","上司手边一堆文件，你准备告辞"],"line":["I'll let you get back to it.","那我就不耽误您了。"],"reply":["Thanks for stopping by.","谢谢你过来。"],"shift":{"context":["Your question still needs an answer","想让上司先忙，但还需要答复"],"line":["I'll let you get back to work. Could we finish this later?","您先忙，这事咱们晚点接着聊行吗？"]}},
      {"scene":"campus","role":"friend","tone":"easy","context":["They're texting during a study session","朋友在自习，还抽空回你的消息"],"line":["Text me when you're free.","有空再回我吧。"],"reply":["Will do.","好。"]},
      {"scene":"kitchen","role":"partner","tone":"care","context":["They are juggling several pans","对方正忙着掌勺"],"line":["You keep cooking. I'll get the door.","你先忙，我去开门。"],"reply":["Thanks, my hands are full.","谢谢，我腾不出手。"]},
      {"scene":"salon","role":"clerk","tone":"gentle","context":["Your stylist is finishing with another customer","理发师还在服务上一位客人"],"line":["Go ahead and finish up. I can wait.","您先忙完，我可以等。"],"reply":["Just a few more minutes.","再几分钟就好。"]}
    ]},
    {"id":"welcome","zh":"别客气","note":["After thanks, acknowledge it. As a host, invite the guest to help themselves.","道谢之后是回应感谢，做东时则常是请客人随意取用。"],"cases":[
      {"scene":"hotel","role":"guest","tone":"polite","context":["A guest thanks you for directions","客人谢谢你指路"],"line":["You're very welcome.","不用客气。"],"reply":["Have a good evening.","祝您晚上愉快。"]},
      {"scene":"buffet","role":"friend","tone":"friendly","context":["A friend hesitates to take seconds","朋友想再盛一份又不好意思"],"line":["Go ahead, help yourself.","别客气，自己拿吧。"],"reply":["I might have a little more.","那我再来一点。"],"shift":{"context":["They seem shy about taking the last piece","朋友不好意思拿最后一块"],"line":["That last one's yours if you want it.","想吃就拿吧，最后那块留给你。"]}},
      {"scene":"backyard","role":"visitor","tone":"warm","context":["A visitor is standing awkwardly in the doorway","客人拘谨地站在门口"],"line":["Make yourself at home.","别拘束，就当在自己家。"],"reply":["Thanks, I'll sit here.","谢谢，那我坐这儿。"]},
      {"scene":"garage","role":"close","tone":"joke","context":["A friend keeps thanking you for a tiny favor","朋友为一点小事不停道谢"],"line":["Seriously, we're good!","真不用客气啦！"],"reply":["Okay, okay!","好啦好啦！"]}
    ]},
    {"id":"nothing","zh":"举手之劳","note":["No trouble reassures someone. Mentioning that you were already there makes the reassurance concrete.","对方怕给你添麻烦时，说清自己本来就顺路，比只说小事更能让人安心。"],"cases":[
      {"scene":"post","role":"neighbor","tone":"easy","context":["You were going to the post office anyway","替邻居寄信，你本来就要去邮局"],"line":["I was headed there anyway.","反正我也顺路。"],"reply":["That's a relief.","那就好。"]},
      {"scene":"office","role":"client","tone":"formal","context":["A client thanks you for a minor edit","客户感谢你帮忙改了一个数字"],"line":["Happy to help.","很乐意帮忙。"],"reply":["Much appreciated.","非常感谢。"]},
      {"scene":"hardware","role":"stranger","tone":"gentle","context":["You reached a high shelf for someone","替陌生人拿了高处的东西"],"line":["No trouble at all.","举手之劳。"],"reply":["Have a good one.","祝你今天愉快。"]},
      {"scene":"study","role":"close","tone":"joke","context":["You fixed a friend's formatting in seconds","顺手帮好友改好了格式"],"line":["Two clicks and I'm a hero?","点两下鼠标而已，这就成英雄啦？"],"reply":["You saved me an hour!","你可帮我省了一小时！"],"shift":{"context":["Your friend is worried about being a burden","好友真怕麻烦到你，这次不打趣"],"line":["It only took a minute. I'm glad I could help.","就一会儿的事，能帮上忙我很高兴。"]}}
    ]}
  ]},
  {"id":"plans","title":["Making plans","邀约与告别"],"phrases":[
    {"id":"later","zh":"回头再说","note":["Later can sound vague. Offer a time when you intend to continue, or ask for privacy if that's the issue.","确实要接着谈就约个时间，不方便当众说就说明想私下聊，别都只回 later。"],"cases":[
      {"scene":"meeting","role":"peer","tone":"formal","context":["A side topic is holding up a meeting","会上有个细节岔开了正题"],"line":["Let's circle back after the meeting.","会后再聊这个吧。"],"reply":["I'll put it in my notes.","我记一下。"],"shift":{"context":["You must make a decision before leaving","今天散会前得把事情定下来"],"line":["Let's come back to that before we wrap up.","结束之前咱们再谈一下。"]}},
      {"scene":"subway","role":"friend","tone":"urgent","context":["Your train is pulling in","地铁进站，你要结束电话"],"line":["Gotta run. Talk later!","得走了，回头聊！"],"reply":["Catch you later!","回头见！"]},
      {"scene":"dininghall","role":"student","tone":"hint","context":["People nearby can hear a sensitive story","旁边有人能听见，你想换个地方说"],"line":["Can we talk about this in private?","这事回头私下聊好吗？"],"reply":["Sure, after lunch.","好，午饭后吧。"]},
      {"scene":"living","role":"partner","tone":"tired","context":["You can't face another discussion tonight","今晚已经没精力再讨论了"],"line":["Can we pick this up tomorrow?","明天接着聊行吗？"],"reply":["Let's do that.","好，就这么办。"]}
    ]},
    {"id":"another-day","zh":"改天吧","note":["A rain check invites another try. Suggesting a date shows you mean it. A short “Maybe another time” can also close an invitation.","想改期就给个新时间，想婉拒又不承诺时可以说 Maybe another time。"],"cases":[
      {"scene":"pub","role":"friend","tone":"warm","context":["You really want to go but can't tonight","你真想参加，偏偏今晚没空"],"line":["Can I take a rain check?","能改天再约吗？"],"reply":["Of course!","当然！"]},
      {"scene":"clinic","role":"clerk","tone":"polite","context":["You need to change a booked appointment","想改掉约好的门诊时间"],"line":["Could I reschedule for next week?","能改到下周吗？"],"reply":["How's Tuesday?","周二怎么样？"]},
      {"scene":"beach","role":"partner","tone":"wry","context":["The outing gets rained out","出门就下雨，你决定改天去海边"],"line":["Let's save the beach for another day.","海边就改天再去吧。"],"reply":["Movie instead?","那看电影？"]},
      {"scene":"cafe","role":"date","tone":"hint","context":["You don't want to commit to a second date","对方想再约一次，你不想当场答应"],"line":["Maybe another time.","改天再说吧。"],"reply":["Okay, take care.","好，保重。"],"shift":{"context":["You know you don't want a second date","你已确定不想再约，不想给对方错误期待"],"line":["Thanks for asking, but I don't think we're a match.","谢谢你约我，不过我觉得咱们不太合适。"]}}
    ]},
    {"id":"catch-up","zh":"有空再约","note":["A friendly sign-off can stay open. To make plans, name an activity or a time.","寒暄收尾可以留白。真想落实就提出活动或时间，让对方有话可接。"],"cases":[
      {"scene":"street","role":"friend","tone":"easy","context":["You bump into an old friend but both have to go","偶遇老友，两个人都赶时间"],"line":["Let's catch up sometime.","有空叙叙旧。"],"reply":["Yeah, good seeing you!","好啊，见到你真好！"],"shift":{"context":["You want to make the plan real","你确实想约老友见面"],"line":["Are you free for coffee on Saturday?","周六有空喝咖啡吗？"]}},
      {"scene":"conference","role":"peer","tone":"polite","context":["You want to continue a useful professional conversation","想延续会间聊到的合作话题"],"line":["I'd love to continue this over coffee.","有空一起喝咖啡接着聊吧。"],"reply":["I'll send you my availability.","我把空闲时间发你。"]},
      {"scene":"gym","role":"team","tone":"excited","context":["You enjoyed your first workout together","第一次一起训练，想再来一次"],"line":["Let's do this again next weekend!","下周末再约吧！"],"reply":["Same time?","还这个时间？"]},
      {"scene":"dorm","role":"close","tone":"care","context":["Your friend has an unpredictable schedule","好友排班不定，你愿意配合"],"line":["Hit me up when you're free.","有空就找我。"],"reply":["I get my schedule Friday.","我周五拿到排班。"]}
    ]},
    {"id":"head-out","zh":"我先走了","note":["Head out is casual. Excuse me works when leaving a group. “I'll go first” often means taking the first turn.","离开聚会用 head out，正式场合先说 excuse me。I'll go first 容易听成轮到我先做。"],"cases":[
      {"scene":"familymeal","role":"host","tone":"grateful","context":["Leaving dinner after thanking your host","家宴结束，向主人道谢告辞"],"line":["I'd better head out. Thanks for dinner!","我先走了，谢谢招待！"],"reply":["Come again!","下次再来！"]},
      {"scene":"office","role":"peer","tone":"easy","context":["You're done for the day","下班时跟还在忙的同事打招呼"],"line":["I'm heading home. See you tomorrow!","我回去了，明天见！"],"reply":["See you!","明天见！"],"shift":{"context":["You want to offer help before leaving","下班前想确认同事还需不需要帮忙"],"line":["I'm about to head out. Need anything before I go?","我准备走了，走之前还要我帮忙吗？"]}},
      {"scene":"conference","role":"boss","tone":"formal","context":["You need to leave a group early","你要提前离开一场正式会谈"],"line":["Please excuse me. I have another meeting.","抱歉，我还有个会，先失陪了。"],"reply":["Of course.","当然。"]},
      {"scene":"concert","role":"close","tone":"urgent","context":["You have to catch the last bus","演唱会还没散场，你要赶末班车"],"line":["I gotta go or I'll miss my bus.","我得先走了，不然赶不上车。"],"reply":["Text me when you're home.","到家发个消息。"]}
    ]},
    {"id":"arrive","zh":"到了说一声","note":["Choose home, land or outside to make the point of arrival clear.","到家、落地、到门口是不同的节点。把地点说出来，彼此就知道什么时候联系。"],"cases":[
      {"scene":"entryway","role":"parent","tone":"care","context":["A parent is heading home at night","父母晚上回家，你想知道人平安到了"],"line":["Let me know when you get home safe.","平安到家跟我说一声。"],"reply":["I will. Don't worry.","好，别担心。"]},
      {"scene":"airport","role":"partner","tone":"warm","context":["Your partner is about to board","伴侣马上登机，你等落地消息"],"line":["Text me when you land.","落地给我发消息。"],"reply":["First thing, I promise.","保证一下飞机就发。"],"shift":{"context":["You want a message only when convenient","不想让对方一下飞机就急着回你"],"line":["Text me when you're settled in.","等你安顿好了再给我发消息。"]}},
      {"scene":"parking","role":"driver","tone":"polite","context":["A driver is coming to pick you up","司机来接你，你在楼里等"],"line":["Could you call when you're outside?","到门口能打个电话吗？"],"reply":["Sure, I'll be in a gray sedan.","好，我开灰色轿车。"]},
      {"scene":"stadium","role":"team","tone":"easy","context":["A teammate is trying to find your group","球场很大，队友快到了"],"line":["Give me a shout when you get here.","到了招呼我一声。"],"reply":["I'll meet you at the gate.","我在大门口找你。"]}
    ]},
    {"id":"take-care","zh":"慢走","note":["A farewell and a warning about slippery steps need different words. Walk slowly is literal.","送客时是告别，提醒地滑才真的是让人慢点走。别一律说 Walk slowly。"],"cases":[
      {"scene":"bakery","role":"customer","tone":"warm","context":["You're behind the counter saying goodbye to a customer","你在柜台后送走买面包的客人"],"line":["Have a good one!","慢走，祝您今天愉快！"],"reply":["You too!","你也是！"],"shift":{"context":["You recognize a regular customer","你认出常来店里的熟客"],"line":["See you next time!","下次见！"]}},
      {"scene":"homes","role":"friend","tone":"care","context":["A friend is driving home","朋友要开车回家"],"line":["Drive safe!","路上开车小心！"],"reply":["Thanks, I will.","谢谢，会的。"]},
      {"scene":"hotel","role":"guest","tone":"polite","context":["A guest leaves with luggage","客人拖着箱子离开酒店"],"line":["Safe travels!","一路顺风！"],"reply":["Thanks for everything.","谢谢你们的照顾。"]},
      {"scene":"ski","role":"stranger","tone":"worry","context":["The steps outside the lodge are icy","滑雪小屋外的台阶结了冰"],"line":["Watch your step. It's icy.","慢点儿，脚下有冰。"],"reply":["Thanks for the heads-up.","谢谢提醒。"]}
    ]}
  ]},
  {"id":"clarify","title":["Clarifying","误会与澄清"],"phrases":[
    {"id":"slow-to-catch","zh":"我一下子没反应过来","note":["Didn't catch it can mean you didn't hear. Took me a second means understanding arrived a little later.","没听到用 didn't catch，慢半拍才懂用 took me a second，完全愣住用 froze。"],"cases":[
      {"scene":"classroom","role":"student","tone":"awkward","context":["You finally understand the punch line","同学讲完笑话，你过了一会儿才懂"],"line":["Oh, I get it now! Took me a second.","噢，我现在懂了！刚才慢了半拍。"],"reply":["There you go!","这下懂了吧！"],"shift":{"context":["You still don't understand the joke","其实还没听懂同学的笑话"],"line":["Wait, I think I missed the joke.","等一下，我好像没听懂笑点。"]}},
      {"scene":"meeting","role":"boss","tone":"formal","context":["You now understand a reference in the report","上司提到报告里的简称，你刚对应上"],"line":["I didn't make the connection at first.","刚才我没把两件事联系起来。"],"reply":["It's the same project.","是同一个项目。"]},
      {"scene":"street","role":"friend","tone":"surprise","context":["You walked past a friend with a new haircut","朋友换了发型，擦肩而过你才认出来"],"line":["I didn't recognize you for a second!","我一下子没认出你来！"],"reply":["It's the haircut!","是发型变了！"]},
      {"scene":"interview","role":"close","tone":"wry","context":["You tell a friend how a surprise question felt","面试被突然追问，事后向好友描述当时的反应"],"line":["My mind just went blank.","我脑子一下空白了。"],"reply":["Happens to me too.","我也会这样。"]}
    ]},
{"id":"missed","zh":"没听清","note":["Ask for the missing piece if you heard part of the message. Catch can refer to hearing or understanding.","只漏了一个数字就问数字，不必请对方从头再说。catch 也能表示听懂。"],"cases":[
      {"scene":"reception","role":"clerk","tone":"polite","context":["A receptionist spoke too softly","前台声音有点轻，你没听见"],"line":["Sorry, could you say that again?","不好意思，能再说一遍吗？"],"reply":["Room two twelve.","二一二室。"]},
      {"scene":"subway","role":"close","tone":"easy","context":["The train drowned out a friend's last few words","地铁进站盖住了好友的最后几个字"],"line":["What was that last bit?","最后那句你说什么？"],"reply":["I said take the next exit.","我说走下一个出口。"]},
      {"scene":"bank","role":"teller","tone":"formal","context":["You missed one digit of a number","柜员念的号码只漏听最后一位"],"line":["I missed the last digit. Was it five?","最后一位没听清，是五吗？"],"reply":["Nine, actually.","其实是九。"]},
      {"scene":"office","role":"peer","tone":"neutral","context":["The audio cut out on a call","线上开会时对方声音断了一下"],"line":["You cut out for a second. Could you repeat that?","刚才断了一下，能再说一次吗？"],"reply":["Sure, the deadline's Thursday.","行，截止日是周四。"],"shift":{"context":["The connection was fine but they spoke fast","通话没断，只是对方说得太快"],"line":["Could you say that a little more slowly?","能稍微说慢一点吗？"]}}
    ]},
    {"id":"meaning","zh":"什么意思","note":["A curious question asks for information. “What's that supposed to mean?” often challenges an implied insult.","听不懂和听了不高兴要分开。What's that supposed to mean? 常有反问、质问的意味。"],"cases":[
      {"scene":"bookstore","role":"student","tone":"curious","context":["You point to an unfamiliar word","你指着一个没见过的词请教同学"],"line":["What does this word mean?","这个词是什么意思？"],"reply":["It's another word for a trip.","就是旅行的另一种说法。"]},
      {"scene":"office","role":"peer","tone":"neutral","context":["You need a precise definition of soon","同事说尽快，你想知道具体时间"],"line":["What do you mean by soon?","你说的尽快是多快？"],"reply":["By Friday afternoon.","周五下午之前。"]},
      {"scene":"dorm","role":"room","tone":"hurt","context":["A roommate makes a dig about your habits","室友暗讽你的习惯，你听了不舒服"],"line":["What's that supposed to mean?","你这话什么意思？"],"reply":["Sorry, that came out wrong.","抱歉，我刚才说得不对。"],"shift":{"context":["You don't want the question to sound accusatory","不确定室友本意，不想带着火气质问"],"line":["I'm not sure I follow. What did you mean?","我可能没听明白，你指的是什么？"]}},
      {"scene":"cafe","role":"close","tone":"surprise","context":["You can't believe a friend is leaving today","好友突然说今天就搬走，你惊讶地追问"],"line":["What do you mean you're leaving today?","你说今天就走，怎么回事？"],"reply":["The date got moved up.","日期提前了。"]}
    ]},
    {"id":"intent","zh":"我不是那个意思","note":["Use “I meant” to clarify your point. If someone was hurt, acknowledge the impact as well.","澄清内容可以补一句 I meant。对方已经受伤时，先承认影响会更体贴。"],"cases":[
      {"scene":"living","role":"partner","tone":"sorry","context":["Your joke hurt someone","玩笑让伴侣难过，你想道歉"],"line":["I'm sorry. I didn't mean it that way.","对不起，我不是那个意思。"],"reply":["It still hurt.","可我还是有点难受。"],"shift":{"context":["You want to repair the hurt first","想先道歉，暂时不解释自己的本意"],"line":["I'm sorry I hurt you. I should've been more careful.","对不起让你难过了，我说话应该更注意。"]}},
      {"scene":"classroom","role":"prof","tone":"polite","context":["A professor thought you meant a different chapter","教授以为你在问第三章，你其实问第四章"],"line":["Sorry, I meant the next chapter.","不好意思，我指的是下一章。"],"reply":["Ah, chapter four.","噢，第四章。"]},
      {"scene":"meeting","role":"peer","tone":"firm","context":["Your suggestion is being described as a demand","同事把你的建议说成了硬性要求"],"line":["That's not what I'm saying. It's an option.","我的意思是可以选，不是非做不可。"],"reply":["Got it. It's optional.","明白了，是可选的。"]},
      {"scene":"pub","role":"close","tone":"awkward","context":["Your teasing sounded serious","好友以为你的玩笑是认真的"],"line":["I was kidding. That came out wrong.","我在开玩笑，刚才说得不好。"],"reply":["Okay, I wasn't sure.","好，我刚才拿不准。"]}
    ]},
    {"id":"correction","zh":"我说错了","note":["A slip of the tongue is different from a mistaken opinion. “I stand corrected” accepts a correction.","口误可以直接改口。承认自己判断错了用 I was wrong，被纠正后也能说 I stand corrected。"],"cases":[
      {"scene":"station","role":"friend","tone":"urgent","context":["You gave the wrong platform number","你刚报错站台，赶紧更正"],"line":["Sorry, platform six, not sixteen.","说错了，是六站台，不是十六。"],"reply":["Good catch!","幸亏你发现了！"]},
      {"scene":"conference","role":"client","tone":"formal","context":["You correct a number in a presentation","你刚才在演讲里报错一个数字"],"line":["I misspoke. That should be fifteen percent.","刚才口误，应该是百分之十五。"],"reply":["Thanks for clarifying.","谢谢澄清。"]},
      {"scene":"study","role":"student","tone":"sincere","context":["You checked a classmate's answer again","你重算一遍，发现同学才对"],"line":["I was wrong. Your answer checks out.","是我说错了，你的答案没问题。"],"reply":["Want to compare steps?","要对一下步骤吗？"]},
      {"scene":"diner","role":"close","tone":"joke","context":["A friend proves the diner does serve breakfast all day","好友翻出菜单证明全天都供应早餐"],"line":["Well, I stand corrected!","好吧，算我说错了！"],"reply":["Told you so!","我就说吧！"],"shift":{"context":["The correction matters and you're being sincere","你认真感谢好友帮你纠正"],"line":["You're right. Thanks for catching that.","你说得对，多亏你发现了。"]}}
    ]},
    {"id":"mix-up","zh":"我搞错了","note":["Use mixed up for two things you confused. “My mistake” is enough for a small error.","把两件事弄混用 mix up，小失误可以简单承认 my mistake，误解指示用 misunderstood。"],"cases":[
      {"scene":"airport","role":"partner","tone":"worry","context":["You swapped departure and arrival times","你把起飞和落地时间看反了"],"line":["I got the times mixed up.","我把时间弄混了。"],"reply":["Let's check the boarding pass.","我们看一下登机牌。"]},
      {"scene":"pharmacy","role":"clerk","tone":"sorry","context":["You asked for the wrong order","报错了取药人的名字"],"line":["My mistake. It's under Chen.","我弄错了，登记的是陈。"],"reply":["Let me look again.","我再查一下。"]},
      {"scene":"lab","role":"prof","tone":"formal","context":["You used the wrong unit after reading the instructions","你误解了要求，用错了单位"],"line":["I misunderstood the instructions.","我把要求理解错了。"],"reply":["Please redo that part.","那部分请重做一下。"],"shift":{"context":["You want to offer an immediate fix","想主动向教授提出补救办法"],"line":["I used the wrong units. I'll redo it today.","我用错单位了，今天就重做。"]}},
      {"scene":"cinema","role":"friend","tone":"awkward","context":["You brought tickets for the wrong day","买票时自己把日期弄错了"],"line":["I messed up. These are for tomorrow.","我搞砸了，这是明天的票。"],"reply":["Maybe we can exchange them.","也许能换。"]}
    ]}
  ]},
  {"id":"surprise","title":["Reactions","惊讶与吐槽"],"phrases":[
    {"id":"speechless","zh":"我也是服了","note":["Decide whether you're impressed, exasperated or teasing. “I surrender” rarely captures all three.","先分清是佩服、无语还是调侃。I surrender 更像认输投降，不能套进所有场合。"],"cases":[
      {"scene":"gym","role":"friend","tone":"admire","context":["A friend hits a personal record","朋友又刷新了个人纪录，你真心佩服"],"line":["Okay, I'm seriously impressed.","服了，真厉害。"],"reply":["I've been practicing.","我一直在练。"]},
      {"scene":"parking","role":"partner","tone":"wry","context":["The meter is broken again","停车缴费机又坏了，你哭笑不得"],"line":["Oh, you've got to be kidding me.","不是吧，我真服了。"],"reply":["Let's try the next one.","试试下一台。"]},
      {"scene":"dorm","role":"close","tone":"joke","context":["A friend brought three pillows for one night","好友只住一晚却带了三个枕头"],"line":["I can't with you! Three pillows?","我真服了你了！三个枕头？"],"reply":["I like my options.","我喜欢有得选。"],"shift":{"context":["You admire the planning instead of teasing","真心佩服好友准备得周到"],"line":["You've really thought of everything!","你想得可真周到！"]}},
      {"scene":"office","role":"peer","tone":"annoyed","context":["A file vanished for the third time","文件第三次消失，你忍不住向同事抱怨"],"line":["I'm so done with this.","我真是受够了。"],"reply":["Let's call IT.","咱们找技术支持吧。"]}
    ]},
    {"id":"really","zh":"真的假的","note":["“No way!” can share excitement. “Are you sure?” checks accuracy. “For real?” is informal.","惊喜时 No way 可以是开心的感叹。要核实信息用 Are you sure，For real 偏随意。"],"cases":[
      {"scene":"campus","role":"close","tone":"excited","context":["A friend got a scholarship","好友拿到奖学金了，你替他高兴"],"line":["No way! That's amazing!","真的假的！太棒了！"],"reply":["I just got the email!","我刚收到邮件！"],"shift":{"context":["You want to confirm exactly what the award covers","想确认好友拿到的是不是全额奖学金"],"line":["Wait, did you get a full ride?","等等，你拿到全奖了？"]}},
      {"scene":"airport","role":"clerk","tone":"polite","context":["You need to verify a sudden gate change","登机口突然变了，你想请工作人员确认"],"line":["Could you confirm the gate change?","能帮我确认一下登机口变更吗？"],"reply":["Yes, it's B twelve now.","对，现在是 B12 登机口。"]},
      {"scene":"pizza","role":"friend","tone":"surprise","context":["Free pizza for the whole team","听说今天全队披萨免费"],"line":["For real?","真的啊？"],"reply":["Yeah, the coach is paying.","对，教练请客。"]},
      {"scene":"study","role":"student","tone":"doubt","context":["A rumor says the exam is canceled","听说考试取消了，但你不太相信"],"line":["Are you sure about that?","你确定吗？"],"reply":["Let me check the announcement.","我看看通知。"]}
    ]},
    {"id":"ridiculous","zh":"太离谱了","note":["A ridiculous price, an unbelievable story and an unreasonable demand call for different reactions.","吐槽价格、惊叹故事、拒绝要求可以有不同力度。对人说 ridiculous 容易变成攻击。"],"cases":[
      {"scene":"mall","role":"close","tone":"annoyed","context":["A shop wants $90 for a plain T-shirt","一件普通短袖卖九十美元，你跟好友吐槽"],"line":["Ninety bucks? That's ridiculous!","九十刀？太离谱了！"],"reply":["Let's keep looking.","再逛逛吧。"],"shift":{"context":["You're talking about price without venting","只想表达超出预算，不想吐槽"],"line":["That's more than I'd pay for a T-shirt.","一件短袖，我不想花这么多。"]}},
      {"scene":"stadium","role":"team","tone":"excited","context":["An incredible shot wins the game","最后一投不可思议地赢下比赛"],"line":["That shot was insane!","那一球也太神了！"],"reply":["I can't believe it went in!","居然进了！"]},
      {"scene":"office","role":"boss","tone":"formal","context":["A deadline would require weeks of work","上司要求明早交付几周的工作量"],"line":["That timeline doesn't seem realistic.","这个时间安排恐怕不太现实。"],"reply":["What would be realistic?","那多久比较合适？"]},
      {"scene":"realty","role":"landlord","tone":"firm","context":["A fee was never mentioned before","房东突然加收一笔从没谈过的费用"],"line":["That seems unreasonable to me.","我觉得这不太合理。"],"reply":["Let's look at the lease.","我们看一下租约。"]}
    ]},
    {"id":"that-far","zh":"不至于吧","note":["Match the intensity. “That's a bit much” questions a reaction. “I doubt it'll come to that” offers reassurance.","觉得反应过头可以说 a bit much，安慰人事情未必会发展到那一步则用 come to that。"],"cases":[
      {"scene":"cafe","role":"close","tone":"joke","context":["They want to quit coffee after one bad cup","好友喝到一杯难喝的就说要永远戒咖啡"],"line":["Isn't that a little dramatic?","不至于这么夸张吧？"],"reply":["Okay, just this place.","好吧，只戒这家。"],"shift":{"context":["Your friend is genuinely upset","朋友真不高兴了，你不再打趣"],"line":["Maybe give it another shot somewhere else.","要不换一家再试试。"]}},
      {"scene":"office","role":"junior","tone":"gentle","context":["A new hire fears losing their job over a typo","新人担心打错一个字会丢工作"],"line":["I doubt it'll come to that.","我看不至于到那一步。"],"reply":["I hope you're right.","希望你说得对。"]},
      {"scene":"familymeal","role":"sibling","tone":"doubt","context":["A relative wants to cancel dinner over the seating","家人为座次问题想取消聚餐"],"line":["Isn't that a bit much?","至于这样吗？"],"reply":["Maybe I overreacted.","可能我反应过头了。"]},
      {"scene":"hardware","role":"partner","tone":"unsure","context":["They want to replace every tool for one repair","对方打算为一次维修换掉全部工具"],"line":["Do we have to go that far?","有必要做到这一步吗？"],"reply":["Let's start with one.","那先换一个。"]}
    ]},
    {"id":"coincidence","zh":"这也太巧了","note":["“Small world” works for unexpected human connections. “What are the odds?” fits many surprises.","遇到意外的人际关联可以说 Small world，事情撞在一起也可以感叹 What are the odds。"],"cases":[
      {"scene":"conference","role":"stranger","tone":"surprise","context":["You discover you share an old professor","和陌生参会者聊出同一位导师"],"line":["Small world!","世界真小！"],"reply":["He still teaches there.","他还在那儿教书。"]},
      {"scene":"clothing","role":"friend","tone":"joke","context":["You both show up in the same jacket","你俩碰巧穿了一样的外套"],"line":["Did we plan this or what?","我们这是约好了吧？"],"reply":["Guess we're twins today!","今天撞衫啦！"]},
      {"scene":"station","role":"close","tone":"excited","context":["You booked adjacent seats separately","你们分别买票却买到了邻座"],"line":["What are the odds?","这么巧？"],"reply":["And on a packed train!","还是满员的车！"],"shift":{"context":["You want to savor the surprise","你更想表达惊喜而不只是惊讶"],"line":["I'm so glad we ended up next to each other!","咱俩竟然坐一块，真好！"]}},
      {"scene":"bookstore","role":"peer","tone":"warm","context":["You both came looking for the same title","同事也恰巧来找你想买的那本书"],"line":["What a coincidence! I was looking for that too.","真巧，我也在找那本。"],"reply":["Let's see if they have two.","看看有没有两本。"]}
    ]},
    {"id":"finally","zh":"可算来了","note":["“There you are!” welcomes. “About time” can sound like a complaint, especially without a smile.","看到人来了可以热情地说 There you are。About time 带有嫌晚的意味，熟人间也要看语气。"],"cases":[
      {"scene":"airport","role":"family","tone":"relief","context":["A delayed flight finally lands","航班延误，终于见到家人了"],"line":["There you are! I was getting worried.","可算见到你了，我都开始担心了。"],"reply":["Sorry, my phone died.","抱歉，手机没电了。"]},
      {"scene":"diner","role":"close","tone":"joke","context":["Your friend is last to arrive again","好友又是最后一个到，你笑着挖苦"],"line":["Look who finally showed up!","瞧瞧，谁可算来了！"],"reply":["Save me some fries!","给我留点薯条！"],"shift":{"context":["You can see your friend has had a hard day","看出好友今天很不容易，你只想欢迎他"],"line":["Hey, I'm glad you made it.","太好了，你可算来了。"]}},
      {"scene":"mechanic","role":"clerk","tone":"firm","context":["You've waited a long time and need an update","维修人员来了，你想追问进度又不想挖苦"],"line":["I've been waiting a while. Any update?","我等了一阵了，有进展吗？"],"reply":["Your car's next.","下一辆就是您的车。"]},
      {"scene":"parcels","role":"room","tone":"excited","context":["A long-awaited package arrives","盼了好久的包裹终于到了"],"line":["It's finally here!","可算到了！"],"reply":["Let's open it!","快拆开看看！"]}
    ]}
  ]},
  {"id":"care","title":["Reassurance","安慰与支持"],"phrases":[
    {"id":"fine","zh":"没事","note":["“I'm okay” is about you. “It's okay” reassures someone else. “Nothing” may close a conversation.","说自己没事用 I'm okay，安慰别人用 It's okay。想保留隐私也可以直接说现在不想谈。"],"cases":[
      {"scene":"pool","role":"coach","tone":"relief","context":["You slipped, but you're back on your feet","脚滑了一下，已经站稳，教练来问"],"line":["I'm okay. Just lost my footing.","我没事，就是脚滑了一下。"],"reply":["Glad you're okay.","没事就好。"]},
      {"scene":"laundromat","role":"stranger","tone":"gentle","context":["Someone bumps your basket and apologizes","陌生人碰到了你的洗衣篮并道歉"],"line":["It's okay. Nothing spilled.","没事，东西没撒出来。"],"reply":["Oh, good.","那就好。"]},
      {"scene":"ward","role":"friend","tone":"hint","context":["A visitor asks why you went quiet","朋友探望时问你怎么突然不说话了，你想静静"],"line":["I'm alright. I just need a minute.","我没事，让我缓一缓。"],"reply":["I'll give you some space.","我让你静一静。"]},
      {"scene":"balcony","role":"partner","tone":"hurt","context":["You feel hurt but don't want to discuss it yet","你心里不好受，暂时不想说"],"line":["I'm fine. I just don't want to talk about it yet.","没事，我只是暂时不想谈。"],"reply":["I'm here when you're ready.","想说了我就在。"],"shift":{"context":["You really are fine and want to reassure them","你确实没事，想让伴侣放心"],"line":["We're good, really. I was just thinking.","咱们真没事，我刚才只是在想事情。"]}}
    ]},
    {"id":"overthink","zh":"别多想","note":["Reassure with what you know. Telling someone they're overthinking can sound dismissive.","能说清缘由就直接说，别让对方觉得自己的担心被随口否定了。"],"cases":[
      {"scene":"office","role":"junior","tone":"gentle","context":["Your short message sounded angry","简短的回复让新人以为你生气了"],"line":["I'm not upset. I was just in a rush.","别多想，我只是刚才赶时间。"],"reply":["Thanks for clearing that up.","谢谢你说清楚。"]},
      {"scene":"cafe","role":"close","tone":"care","context":["A date hasn't replied for an hour","好友约会对象一小时没回消息"],"line":["I wouldn't read too much into it yet.","先别想那么多。"],"reply":["Maybe they're working.","也许在上班。"],"shift":{"context":["They need empathy before advice","朋友现在更需要理解，不需要建议"],"line":["Waiting for a reply is hard. I get it.","等人回消息确实挺难熬的，我懂。"]}},
      {"scene":"checkup","role":"partner","tone":"worry","context":["You're both waiting for test results","两个人都在等检查结果，想避免瞎猜"],"line":["Let's not jump to conclusions.","咱们先别急着下结论。"],"reply":["Let's wait for the call.","等电话吧。"]},
      {"scene":"stadium","role":"team","tone":"encourage","context":["A teammate keeps second-guessing a routine move","队友做熟悉的动作前反复犹豫"],"line":["Don't overthink it. Trust your training.","别想太多，相信平时的训练。"],"reply":["Okay, I've got this.","好，我能行。"]}
    ]},
    {"id":"perspective","zh":"想开点","note":["Acknowledge disappointment first. “Get over it” often sounds like an order to stop caring.","先接住对方的失落，再帮他换个角度。Get over it 容易听成嫌对方纠结。"],"cases":[
      {"scene":"interview","role":"friend","tone":"care","context":["A friend didn't get a job they wanted","好友没拿到心仪的工作"],"line":["That hurts. One no doesn't define you.","我知道难受，一次被拒说明不了什么。"],"reply":["I needed to hear that.","我正需要这句话。"],"shift":{"context":["You want to offer company instead of advice","朋友刚收到拒信，你想陪着他"],"line":["Want me to come over? We don't have to talk.","要我过去陪你吗？不说话也行。"]}},
      {"scene":"classroom","role":"student","tone":"encourage","context":["A classmate is stuck on a bad grade","同学因为一次成绩不好耿耿于怀"],"line":["Try to keep it in perspective. It's one quiz.","想开点，这只是一次小测。"],"reply":["There's still the final.","还有期末考试。"]},
{"scene":"living","role":"sibling","tone":"gentle","context":["They blame themselves for a family argument","家人为争执过分自责"],"line":["Go easy on yourself.","别太苛责自己了。"],"reply":["I'll try.","我尽量。"]},
      {"scene":"camping","role":"partner","tone":"wry","context":["Your rainy weekend plans fell apart","露营碰上下雨，俩人都扫兴"],"line":["Look on the bright side. No mosquitoes!","往好处想，没蚊子了！"],"reply":["I'll take that!","这倒挺好！"]}
    ]},
    {"id":"steady","zh":"别着急","note":["Distinguish being short of time from feeling worried. “Calm down” can make an upset person feel dismissed.","赶时间时可以说 take your time，慌乱时给出下一步或表示陪伴更体贴。Calm down 有时像在训人。"],"cases":[
      {"scene":"dmv","role":"clerk","tone":"gentle","context":["A trainee at the counter apologizes for a delay","办事窗口的新人为操作慢道歉"],"line":["Take your time. I'm in no hurry.","慢慢来，我不赶时间。"],"reply":["Thanks for being patient.","谢谢你耐心等。"]},
      {"scene":"dental","role":"kid","tone":"care","context":["Your child is nervous in the waiting room","孩子在牙科候诊时有点紧张"],"line":["It's okay. I'm right here with you.","别着急，我就在这陪你。"],"reply":["Can you hold my hand?","能牵着我吗？"]},
      {"scene":"factory","role":"junior","tone":"encourage","context":["A new hire is flustered by a long checklist","新人看着长长的清单有点慌"],"line":["One step at a time.","一步一步来，别急。"],"reply":["What's first?","第一步做什么？"]},
      {"scene":"reception","role":"peer","tone":"firm","context":["Someone wants to promise a date before checking","同事没看日程就想答应交期"],"line":["Let's slow down and check first.","别急，先确认一下。"],"reply":["I'll pull up the calendar.","我调出日历。"],"shift":{"context":["A colleague is about to promise something impossible","同事快要许下做不到的承诺，你必须明确叫停"],"line":["Hold on. We can't promise that yet.","等一下，咱们还不能这么答应。"]}}
    ]},
    {"id":"let-go","zh":"要不算了","note":["Suggest stopping, canceling or easing off. A question gives the other person a say.","想劝停、取消安排或让对方别勉强，问句能给对方留出商量的空间。"],"cases":[
      {"scene":"trail","role":"friend","tone":"worry","context":["The weather is turning and the trail is long","天气转坏，山路还有很长"],"line":["Should we turn back?","要不咱们回去吧？"],"reply":["Yeah, let's head back.","好，往回走。"]},
      {"scene":"dessert","role":"partner","tone":"easy","context":["The line for ice cream wraps around the block","冰激凌店排队绕了一圈"],"line":["Want to skip it?","要不不吃了？"],"reply":["We've got some at home.","家里还有。"]},
      {"scene":"study","role":"student","tone":"tired","context":["You've spent hours trying to fix one slide","已经花了几个小时改同一页幻灯片"],"line":["Maybe we should just leave it as is.","要不就别改了吧。"],"reply":["It looks fine to me.","我觉得挺好的。"],"shift":{"context":["You want to revisit it after resting","想先停一停，休息之后再改"],"line":["Let's call it a night and try again tomorrow.","今晚就到这儿吧，明天再试。"]}},
      {"scene":"moving","role":"helper","tone":"care","context":["A helper is struggling to fit one last chair","最后一把椅子很难塞进去，你不想让帮手勉强"],"line":["Let's not force it. We can come back.","要不算了，回头再来拿。"],"reply":["That'd be easier.","那样更省事。"]}
    ]},
    {"id":"got-you","zh":"有我呢","note":["“I've got this” takes on a task. “I've got your back” offers support to a person.","接手一件事和支持一个人用法不同。安慰时也可以只告诉对方你会陪着。"],"cases":[
      {"scene":"baby","role":"partner","tone":"care","context":["A tired partner is about to get up again","宝宝又醒了，伴侣正要起床"],"line":["Go back to sleep. I've got this.","接着睡吧，有我呢。"],"reply":["Thank you.","谢谢。"],"shift":{"context":["You want to split the task tonight","你想让伴侣一起分担，而非全接下来"],"line":["I'll change the diaper. Can you get the bottle?","我来换尿布，你能拿一下奶瓶吗？"]}},
      {"scene":"meeting","role":"peer","tone":"sincere","context":["A coworker is nervous about raising a concern","同事担心提意见会被反对"],"line":["I've got your back in there.","开会时我会支持你的。"],"reply":["That means a lot.","这对我很重要。"]},
      {"scene":"hospital","role":"parent","tone":"warm","context":["A parent doesn't want to wait alone","家长不想独自等候"],"line":["I'll stay with you. You're not alone.","有我陪你，不用自己等。"],"reply":["Sit here by me.","坐我旁边吧。"]},
      {"scene":"pizza","role":"close","tone":"joke","context":["A friend worries no one can finish the pizza","朋友担心披萨吃不完"],"line":["Relax. That's what I'm here for!","放心，这不有我嘛！"],"reply":["Save me a slice!","给我留一块！"]}
    ]}
  ]},
  {"id":"opinion","title":["Opinions","评价与判断"],"phrases":[
    {"id":"okay","zh":"还行吧","note":["Answer what was asked. “Not bad” can be praise, while “It'll do” may imply a compromise.","评价体验、勉强接受和回答近况要分开。Not bad 可能是夸奖，It'll do 则有将就的意思。"],"cases":[
      {"scene":"chinese","role":"friend","tone":"easy","context":["The food was better than you expected","中餐馆这道菜比预期好一点"],"line":["Not bad, actually.","其实还不错。"],"reply":["Want another bite?","还要再尝一口吗？"]},
      {"scene":"shoes","role":"partner","tone":"unsure","context":["The fit is acceptable but you aren't sold on the style","鞋子合脚，款式你还犹豫"],"line":["They're okay, I guess.","还行吧，我再想想。"],"reply":["Let's try another pair.","再试一双吧。"],"shift":{"context":["You genuinely like the shoes and want to buy them","你其实挺喜欢，准备买下"],"line":["Actually, I really like these.","这双其实挺合我心意。"]}},
      {"scene":"studio","role":"client","tone":"formal","context":["The draft is usable for internal review","样稿给内部先看够用了"],"line":["This works for a first draft.","初稿这样可以了。"],"reply":["I'll refine it tomorrow.","明天我再细改。"]},
      {"scene":"office","role":"peer","tone":"tired","context":["A coworker asks how you're coping","同事问你最近这么忙撑不撑得住"],"line":["I'm hanging in there.","还撑得住吧。"],"reply":["Want a coffee?","要不要喝杯咖啡？"]}
    ]},
    {"id":"unlikely","zh":"够呛","note":["A deadline can be tight, an outcome unlikely and a task exhausting. Match the source of difficulty.","时间紧、希望小、体力吃不消都能说够呛，英语要点明难在哪里。"],"cases":[
      {"scene":"airport","role":"partner","tone":"worry","context":["Boarding ends in five minutes","登机还有五分钟就结束了"],"line":["It's gonna be tight.","时间够呛。"],"reply":["Let's check the gate.","先看看登机口。"]},
      {"scene":"concert","role":"friend","tone":"doubt","context":["Tickets sold out and you want front-row seats","票都卖完了，朋友还想买前排"],"line":["That's a long shot.","恐怕够呛。"],"reply":["I'll check the resale site.","我看看转售平台。"]},
      {"scene":"construction","role":"boss","tone":"formal","context":["A requested Friday finish isn't realistic","上司问周五能否完工，你觉得很难"],"line":["Friday looks unlikely.","周五恐怕赶不上。"],"reply":["What's the earliest we can do?","最早什么时候能完成？"]},
      {"scene":"gym","role":"coach","tone":"tired","context":["You're struggling with the last set","教练问最后一组练得怎么样"],"line":["That last set wiped me out.","最后那组把我累得够呛。"],"reply":["Let's take a break.","歇会儿吧。"],"shift":{"context":["You need to stop the session now","已经练不动了，要请教练停下"],"line":["I'm at my limit. I need to stop.","我到极限了，得停下来。"]}}
    ]},
    {"id":"almost","zh":"差不多了","note":["Almost there points to progress. Close enough accepts a small difference. That'll do signals a stopping point.","快完成、差距能接受、份量已经够了，要分别表达。"],"cases":[
      {"scene":"station","role":"friend","tone":"easy","context":["Your friend asks how close you are to the station","朋友问你离车站还有多远"],"line":["I'm almost there.","差不多到了。"],"reply":["I'll wait by the clock.","我在钟旁边等。"],"shift":{"context":["You haven't left yet and want to be honest","其实还没出门，不想让朋友白等"],"line":["I'm almost ready to leave. Go ahead without me.","我快准备好了，你先走吧。"]}},
      {"scene":"kitchen","role":"sibling","tone":"neutral","context":["They ask if dinner is ready","家人问饭做好了吗"],"line":["It's nearly ready.","快好了。"],"reply":["I'll set the table.","我摆餐具。"]},
      {"scene":"hardware","role":"partner","tone":"wry","context":["The paint isn't a perfect match but you can live with it","两桶漆颜色略有差别，你觉得能接受"],"line":["Close enough for me.","我看差不多了。"],"reply":["Let's use it.","那就用这个。"]},
      {"scene":"bakery","role":"clerk","tone":"polite","context":["The baker is adding cookies to your bag","店员往袋子里装饼干，你想说已经够了"],"line":["That's plenty, thanks.","这些够了，谢谢。"],"reply":["Anything else?","还要别的吗？"]}
    ]},
    {"id":"impressed","zh":"有点东西","note":["Give genuine credit, tease a friend or recognize potential. “You have something” alone can sound incomplete.","朋友间可以夸得俏皮，评价点子时说有潜力。直译成手里有东西容易让人困惑。"],"cases":[
      {"scene":"studio","role":"friend","tone":"admire","context":["You see a friend's first photo series","第一次看朋友拍的一组照片"],"line":["You've got a real eye for this.","你这眼光真不错。"],"reply":["That means a lot coming from you.","你这么说我特别开心。"]},
      {"scene":"stadium","role":"close","tone":"joke","context":["A quiet friend scores a difficult goal","平时低调的好友进了个高难度球"],"line":["Okay, I see you!","哟，有两下子啊！"],"reply":["Didn't see that coming, huh?","没想到吧？"],"shift":{"context":["You want to praise the skill directly","你不想打趣，只想认真夸球技"],"line":["That was a great finish.","那一下射门真漂亮。"]}},
      {"scene":"lab","role":"junior","tone":"encourage","context":["A junior colleague suggests an unusual explanation","新人提出一个值得验证的解释"],"line":["You might be onto something.","你这个思路有点意思。"],"reply":["I'll check the data.","我去核对数据。"]},
      {"scene":"kitchenpro","role":"peer","tone":"surprise","context":["One unexpected ingredient improves a dish","同事加了出乎意料的配料，味道很好"],"line":["Hey, that actually works!","嘿，这招还真行！"],"reply":["It's my secret ingredient.","这是我的秘密配料。"]}
    ]},
    {"id":"depends","zh":"看情况吧","note":["It depends invites a condition. Play it by ear means decide as events unfold.","能明确说出条件时用 depends on。先走一步看一步可以说 play it by ear。"],"cases":[
      {"scene":"park","role":"friend","tone":"easy","context":["Weekend plans depend on the weather","周末是否去野餐要看天气"],"line":["Let's play it by ear.","到时看情况吧。"],"reply":["I'll check the forecast.","我看看天气预报。"]},
      {"scene":"rental","role":"clerk","tone":"neutral","context":["The return time depends on traffic","还车时间要看路况"],"line":["It depends on traffic.","看路上堵不堵。"],"reply":["Just call if you're running late.","如果要迟到就打电话。"]},
      {"scene":"office","role":"boss","tone":"formal","context":["You need to check staffing before committing","上司问能否接单，你得先核实人手"],"line":["I'll need to check our availability first.","得先看看我们能不能排出来。"],"reply":["Let me know by noon.","中午前告诉我。"]},
      {"scene":"living","role":"kid","tone":"gentle","context":["Your child wants a sleepover, and you haven't decided","孩子提出去同学家过夜，你暂时不答应"],"line":["We'll see. Let's talk after dinner.","到时候再看，吃完饭聊。"],"reply":["Okay, I'll ask again then.","好，那我吃完再问。"],"shift":{"context":["The decision has already been made","你已经决定了，不想让孩子继续等"],"line":["Not tonight, but we can plan for Saturday.","今晚不行，但咱们可以安排在周六。"]}}
    ]},
    {"id":"hard-to-say","zh":"不好说","note":["It can be too early to tell, hard to predict or inappropriate to disclose.","暂时没结果、预测不准和不方便透露是不同原因。保密时要把界限说清楚。"],"cases":[
      {"scene":"imaging","role":"family","tone":"unsure","context":["The results haven't come back yet","家人问检查结果，你还没拿到报告"],"line":["It's too early to tell.","现在还不好说。"],"reply":["Let me know when you hear.","有消息告诉我。"]},
      {"scene":"farm","role":"neighbor","tone":"doubt","context":["A neighbor asks how large the harvest will be","邻居问今年收成如何，天气还不稳定"],"line":["Hard to say with this weather.","这天气，还真不好说。"],"reply":["It's been a strange spring.","今年春天挺反常。"]},
      {"scene":"interview","role":"peer","tone":"hint","context":["A coworker wants confidential hiring details","同事打听你不能透露的面试细节"],"line":["I'm not really at liberty to say.","这事我不方便透露。"],"reply":["Understood.","明白。"],"shift":{"context":["You don't know yet and can ask","你并非需要保密，只是暂时不知道"],"line":["I'm not sure yet. I can check.","我还不清楚，可以去问问。"]}},
      {"scene":"cinema","role":"close","tone":"joke","context":["A friend asks you to predict the ending","朋友让你猜结局，你怕猜错"],"line":["Your guess is as good as mine.","我也没比你更清楚啊。"],"reply":["Let's find out.","看下去就知道了。"]}
    ]}
  ]},
  {"id":"limits","title":["Boundaries","拒绝与界限"],"phrases":[
    {"id":"not-convenient","zh":"不太方便","note":["Distinguish a bad time, a private matter and a practical difficulty. You can say no without giving personal details.","区分时间不合适、事情不方便透露和实际做不到。拒绝时可以不讲隐私。"],"cases":[
      {"scene":"library","role":"friend","tone":"hint","context":["A friend calls while you're in the quiet zone","在图书馆静音区接到电话"],"line":["I can't really talk right now.","我现在不太方便说话。"],"reply":["Text me later.","晚点发消息吧。"],"shift":{"context":["You can talk if they can wait a minute","你马上能走出安静区"],"line":["Let me step outside and call you back.","我出去一下就回你电话。"]}},
      {"scene":"office","role":"boss","tone":"formal","context":["The proposed meeting time conflicts with a class","上司定的时间与你上课冲突"],"line":["That time doesn't quite work for me.","那个时间我不太方便。"],"reply":["How about an hour later?","推后一小时呢？"]},
      {"scene":"police","role":"stranger","tone":"firm","context":["A bystander asks about a private report","你在办事，旁人打听你报告的内容"],"line":["I'd rather keep that private.","这个我不方便说。"],"reply":["Of course, sorry.","当然，抱歉。"]},
      {"scene":"moving","role":"neighbor","tone":"sorry","context":["A neighbor asks to borrow your car on moving day","搬家当天邻居想借你的车，你要自己用"],"line":["Sorry, I need it myself today.","抱歉，今天不太方便，我自己要用。"],"reply":["No problem, I'll ask Jo.","没事，我问问乔。"]}
    ]},
    {"id":"next-time","zh":"下次一定","note":["“Count me in” sounds like a commitment. If you're being polite but unsure, say you hope to join.","真能答应再说 count me in。只想表达希望下次参加，别轻易给出承诺。"],"cases":[
      {"scene":"concert","role":"close","tone":"excited","context":["The next show is already scheduled","下一场演出日期已定，你想参加"],"line":["Count me in for the next one!","下次一定算上我！"],"reply":["I'll save you a seat.","我给你留座。"]},
      {"scene":"familymeal","role":"host","tone":"grateful","context":["You'd like to return the favor after dinner","朋友请你吃饭，你真想回请"],"line":["Next one's on me, I promise.","下次一定我请。"],"reply":["I'll hold you to that!","我可记住了！"]},
      {"scene":"office","role":"peer","tone":"hint","context":["You missed team lunch but don't know next week's plans","这次没能参加聚餐，下周日程还没定"],"line":["I hope I can make it next time.","希望下次能去。"],"reply":["We'll keep you posted.","到时通知你。"]},
      {"scene":"gym","role":"friend","tone":"joke","context":["You keep saying you'll join the early workout","朋友又来约晨练，你拿自己开玩笑"],"line":["Next time, for real this time!","下次一定，这回说真的！"],"reply":["I've heard that before.","这话我可听过。"],"shift":{"context":["You want to make a concrete commitment","这次真想约好晨练时间"],"line":["I'll meet you at the gym at seven tomorrow.","明早七点健身房见。"]}}
    ]},
    {"id":"something","zh":"我有点事","note":["Something came up suggests a change. “I've got plans” usually means a prior commitment.","临时出状况用 something came up，早就有约用 I've got plans。想私下谈要换个说法。"],"cases":[
      {"scene":"fastfood","role":"friend","tone":"sorry","context":["You have to cancel lunch unexpectedly","临时有事，不能一起吃午饭"],"line":["Sorry, something came up.","抱歉，我临时有点事。"],"reply":["Another day, then.","那改天吧。"]},
      {"scene":"cafe","role":"date","tone":"polite","context":["You already have plans for tonight","对方约你今晚见面，你已有安排"],"line":["I've already got plans tonight.","我今晚已经有事了。"],"reply":["Is tomorrow better?","明天合适些吗？"]},
      {"scene":"professor","role":"prof","tone":"formal","context":["You need a moment after class to raise a concern","课后有件事想单独请教教授"],"line":["Could I speak with you for a minute?","我有点事，能跟您聊一分钟吗？"],"reply":["Sure, come on in.","可以，进来吧。"],"shift":{"context":["You need to request a private meeting","希望教授另找时间私下谈"],"line":["Could we set up a time to talk one-on-one?","能约个时间单独聊聊吗？"]}},
      {"scene":"emergency","role":"boss","tone":"urgent","context":["You need to leave work for a family emergency","家里有急事，你需要立刻请假离开"],"line":["I have a family emergency. I need to leave now.","家里有急事，我得马上走。"],"reply":["Go ahead. We'll cover for you.","去吧，这里我们顶着。"]}
    ]},
    {"id":"hurry","zh":"我赶时间","note":["A time limit gives staff useful information. It doesn't automatically entitle you to go first.","说清剩余时间能让对方判断来不来得及。需要别人让行时先询问，不要直接命令。"],"cases":[
      {"scene":"airport","role":"stranger","tone":"polite","context":["Your flight is boarding and there's a line","航班正在登机，你想请前面的人让一下"],"line":["My flight's boarding. Mind if I go ahead?","我赶飞机，能让我先过吗？"],"reply":["Go ahead.","请吧。"],"shift":{"context":["You want to make it easy to decline","不想让前面排队的人感到有压力"],"line":["Would it be okay if I went ahead? It's fine if not.","我能先过吗？不方便也没关系。"]}},
      {"scene":"cafe","role":"clerk","tone":"worry","context":["You have just five minutes before a bus","离发车只有五分钟，先问能否来得及"],"line":["I've only got five minutes. Is that enough time?","我只有五分钟，来得及吗？"],"reply":["For drip coffee, yes.","滴滤咖啡可以。"]},
      {"scene":"street","role":"friend","tone":"urgent","context":["A friend wants to chat while you're rushing to class","上课快迟到了，路上碰到想聊天的朋友"],"line":["I'm in a rush. Can I call you later?","我赶时间，晚点打给你行吗？"],"reply":["Sure, go!","行，快去吧！"]},
      {"scene":"meeting","role":"peer","tone":"firm","context":["Your next call starts at two","下一场电话会议两点开始，必须准时结束"],"line":["I have a hard stop at two.","我两点必须结束。"],"reply":["I'll keep it brief.","那我长话短说。"]}
    ]},
{"id":"decide-later","zh":"到时候再说","note":["Agree on when to decide. A vague “We'll see” may sound like a soft no.","可以说明等哪个条件具备后再定。只说 We'll see 有时会被听成委婉拒绝。"],"cases":[
      {"scene":"vet","role":"partner","tone":"care","context":["Whether to travel depends on your dog's recovery","要看狗恢复得怎么样才能决定是否出行"],"line":["Let's see how she's doing on Friday.","周五看她情况再说。"],"reply":["I'll wait to book.","那我先不订。"]},
      {"scene":"meeting","role":"client","tone":"formal","context":["You need feedback before agreeing on the next phase","客户问下一阶段安排，你得先等反馈"],"line":["Let's revisit that once we have feedback.","等有反馈了再谈吧。"],"reply":["That works for us.","我们没意见。"],"shift":{"context":["You want a firm date to revisit the decision","不想让客户无限期等待"],"line":["Let's review the feedback together on Tuesday.","周二咱们一起看看反馈再定。"]}},
      {"scene":"zoo","role":"kid","tone":"gentle","context":["Your child wants a souvenir before the visit starts","孩子刚进动物园就想买纪念品"],"line":["We'll decide on the way out.","出去的时候再决定。"],"reply":["Can we look now?","现在能看看吗？"]},
      {"scene":"camping","role":"close","tone":"easy","context":["Nobody knows how tired you'll be after the hike","大家不知道徒步完还有没有精力做饭"],"line":["Let's see how we feel when we get there.","到了看状态再说。"],"reply":["I'll pack a backup snack.","那我带点零食备用。"]}
    ]},
    {"id":"straight","zh":"有话直说","note":["“Give it to me straight” invites honesty. “Get to the point” can sound impatient.","想让人放心讲真话可以说 give it to me straight，get to the point 更像催人别绕弯子。"],"cases":[
      {"scene":"vision","role":"doc","tone":"sincere","context":["You want a clear explanation of the exam","对方在解释检查结果，你想听坦率的意见"],"line":["Please give it to me straight.","请直接跟我说实情。"],"reply":["I'll explain what we found.","我讲讲检查情况。"]},
      {"scene":"office","role":"junior","tone":"gentle","context":["A new coworker seems afraid to raise a problem","新人怕提问题得罪你，你想打消顾虑"],"line":["You can be honest with me.","有话可以直接跟我说。"],"reply":["I'm worried about the deadline.","我有点担心截止时间。"]},
      {"scene":"living","role":"partner","tone":"worry","context":["Your partner is hinting that something is wrong","伴侣一直暗示出了问题，你想知道发生了什么"],"line":["Just tell me what's going on.","到底怎么了，直说吧。"],"reply":["It's about the move.","是搬家的事。"]},
      {"scene":"pub","role":"close","tone":"annoyed","context":["A friend keeps circling the subject","好友反复绕圈，你已经没耐心了"],"line":["Can you get to the point?","能直奔主题吗？"],"reply":["Okay, I need a favor.","行，我想请你帮忙。"],"shift":{"context":["You want a direct answer without sounding impatient","想请好友直说，又不想显得不耐烦"],"line":["You can tell me. What's on your mind?","你可以直说，有什么心事？"]}}
    ]}
  ]},
  {"id":"daily","title":["Daily exchanges","日常随口说"],"phrases":[
    {"id":"wait","zh":"等我一下","note":["“Hang on” asks for a pause. “Wait up” calls to someone walking ahead. For a queue, ask permission.","让人稍等用 hang on，追走在前面的人用 wait up。耽误排队的人时可以先征求同意。"],"cases":[
      {"scene":"trail","role":"close","tone":"urgent","context":["Your friend is walking too far ahead","好友走在很前面，你想追上去"],"line":["Hey, wait up!","哎，等等我！"],"reply":["I'll wait at the bend.","我在拐弯那儿等你。"]},
      {"scene":"bathroom","role":"partner","tone":"easy","context":["You're brushing your teeth when your partner calls","隔着门回话，你还在刷牙"],"line":["Hang on, I'm brushing my teeth.","等一下，我在刷牙。"],"reply":["I'll be downstairs.","我在楼下。"]},
      {"scene":"convenience","role":"clerk","tone":"awkward","context":["You need to find your wallet at checkout","结账时钱包一时找不到，后面有人排队"],"line":["Sorry, could you give me a second?","不好意思，能等我一下吗？"],"reply":["Take your time.","慢慢来。"],"shift":{"context":["You want to let the next shopper go first","你找不到钱包，愿意让后面的人先结账"],"line":["You can help the next person first.","您先给下一位结账吧。"]}},
      {"scene":"firehouse","role":"teacher","tone":"formal","context":["You're leading a class on a fire station tour","你带学生参观消防站，要把全班集合起来"],"line":["Just a moment while I get everyone together.","请稍等，我把大家集合一下。"],"reply":["We'll wait here.","我们在这等。"]}
    ]},
    {"id":"on-my-way","zh":"我马上到","note":["On my way means you've set out. Almost there means you're close. If someone is waiting, give a realistic estimate.","出发了不代表快到了。on my way 说在路上，almost there 才是快到了。有人等时给出实际时间。"],"cases":[
      {"scene":"subway","role":"friend","tone":"easy","context":["You're one stop away","你离约好的地点只剩一站"],"line":["Almost there. One more stop.","快到了，还有一站。"],"reply":["I'll meet you at the exit.","我在出口接你。"],"shift":{"context":["You don't know how long the delay will be","地铁停了，你不确定还要等多久"],"line":["We're stuck between stops. Don't wait for me.","车停在两站之间了，不用等我。"]}},
      {"scene":"fuel","role":"partner","tone":"sorry","context":["You're running late because you stopped for gas","你中途加油耽搁了，实际还要十分钟"],"line":["Sorry, I'm about ten minutes away.","抱歉，还要十分钟左右到。"],"reply":["I'll start dinner.","我先做饭。"]},
      {"scene":"hotel","role":"guest","tone":"polite","context":["A guest needs help and you're walking over","你在酒店工作，客人请你帮忙，你马上过去"],"line":["I'll be right with you.","我马上过来。"],"reply":["Thanks, we're by the elevator.","谢谢，我们在电梯旁。"]},
      {"scene":"emergency","role":"family","tone":"worry","context":["You're heading to the hospital but still far away","家人在医院等，你已经出发但还远"],"line":["I'm on my way. I'll text when I'm close.","我在路上，快到了给你消息。"],"reply":["Okay, I'll stay here.","好，我在这儿等。"]}
    ]},
    {"id":"first","zh":"你先来","note":["Offer a turn with go ahead, a place in line with after you, or let someone else start a task.","让路、让对方先操作、请人先发言都可以表达谦让，但场合不同。"],"cases":[
      {"scene":"publiclibrary","role":"stranger","tone":"polite","context":["You reach the doorway at the same time","你和陌生人同时走到图书馆门口"],"line":["After you.","您先请。"],"reply":["Thank you.","谢谢。"]},
      {"scene":"laundry","role":"room","tone":"easy","context":["You both want the washer","室友和你都要用洗衣机"],"line":["You can use it first.","你先用吧。"],"reply":["I'll be quick.","我很快就好。"]},
      {"scene":"meeting","role":"peer","tone":"formal","context":["You invite a colleague to speak first","会上你请同事先讲"],"line":["Would you like to start us off?","你来开个头好吗？"],"reply":["Sure, I'll share my screen.","行，我共享屏幕。"],"shift":{"context":["You need the colleague to open the meeting","这次要明确分工，请同事先发言"],"line":["Please start us off with the sales figures.","请你先讲一下销售数据。"]}},
      {"scene":"fair","role":"close","tone":"joke","context":["The ride looks scarier than expected","游乐项目看起来挺吓人，你想让好友打头阵"],"line":["You first. I'll watch!","你先来，我看看！"],"reply":["Nice try.","想得美。"]}
    ]},
    {"id":"excuse-me","zh":"借过一下","note":["Use excuse me in a crowd, say where you need to go in a row, and be direct if someone's path needs to stay clear.","人群中可用 excuse me，座位间请人让路时点明去向，事态紧急时把需求说清楚。"],"cases":[
      {"scene":"market","role":"stranger","tone":"polite","context":["A shopper is blocking the aisle","购物车挡住过道，你想侧身过去"],"line":["Excuse me, could I squeeze by?","打扰一下，能让我过去吗？"],"reply":["Oh, sorry! Let me move this.","哦，不好意思，我挪一下。"]},
      {"scene":"cinema","role":"friend","tone":"easy","context":["A friend has to stand to let you out","朋友坐在靠过道的座位，你想出去"],"line":["Can I get past you for a sec?","借过一下，我出去一趟？"],"reply":["Sure, go ahead.","好，你过吧。"]},
      {"scene":"warehouse","role":"peer","tone":"urgent","context":["You're carrying a bulky box and can't stop easily","你抱着大箱子走过来，想提醒同事让路"],"line":["Coming through!","借过一下！"],"reply":["I'll get the door!","我来开门！"],"shift":{"context":["You're carrying glass and need a clear path","你搬的是玻璃，提醒同事让开"],"line":["Heads up, I've got glass here!","当心，借过一下，我拿着玻璃！"]}},
      {"scene":"subway","role":"clerk","tone":"sorry","context":["You're trying to reach the door as the train stops","快到站了，你得从工作人员身旁过去"],"line":["Sorry, I'm getting off here.","不好意思，我这站下车。"],"reply":["Let me step aside.","我给你让一下。"]}
    ]},
    {"id":"forgot","zh":"忘了跟你说","note":["“By the way” adds a detail. If your omission caused trouble, acknowledge that directly.","随口补充可以说 by the way。因为漏说给别人添了麻烦，就要明确道歉。"],"cases":[
      {"scene":"farmers","role":"partner","tone":"easy","context":["You already bought eggs and forgot to mention it","买过鸡蛋了，刚想起来没告诉家人"],"line":["Oh, I forgot to tell you. We have eggs.","忘了跟你说，家里有鸡蛋。"],"reply":["I'll put these back.","那我把这些放回去。"]},
      {"scene":"electronics","role":"friend","tone":"sorry","context":["You borrowed the charger without telling them","借走充电器忘了告诉朋友，害对方找了半天"],"line":["Sorry, I should've told you I borrowed it.","抱歉，我借走了，应该跟你说一声的。"],"reply":["I thought I'd lost it.","我还以为弄丢了。"],"shift":{"context":["You want to make things right immediately","想用行动向朋友补救"],"line":["My fault. I'll bring it right back.","怪我，我马上把它送回来。"]}},
      {"scene":"cityhall","role":"peer","tone":"formal","context":["You left out the new room number in an email","邮件里漏写了办事地点的新房间号"],"line":["I left out one detail. We're in room ten.","漏说了一点，我们在十号房间。"],"reply":["Thanks for the update.","谢谢提醒。"]},
      {"scene":"immigration","role":"family","tone":"worry","context":["Before a trip you remember where you put the folder","临行前突然想起没告诉家人文件夹放在哪儿"],"line":["One more thing. The folder's in my backpack.","对了，文件夹在我背包里。"],"reply":["Good, I was looking for it.","那就好，我正在找。"]}
    ]},
    {"id":"long-story","zh":"说来话长","note":["“Long story short” introduces a summary. “It's a long story” can invite a longer talk or signal you would rather wait.","想先讲结论用 long story short，想改天细讲或暂时不谈用 it's a long story 再补一句。"],"cases":[
      {"scene":"cafe","role":"close","tone":"warm","context":["You finally have time to tell a friend everything","终于有时间跟好友从头讲了"],"line":["It's a long story. Got a minute?","说来话长，有空听吗？"],"reply":["I've got all afternoon.","我一下午都有空。"],"shift":{"context":["You want to tell the friend later","你现在赶时间，想晚点再讲"],"line":["It's a long story. Can I tell you later?","说来话长，晚点再跟你说行吗？"]}},
      {"scene":"defense","role":"prof","tone":"formal","context":["You have little time to explain a design change","答辩时解释设计变化，你想先给简要理由"],"line":["There's a bit of a backstory. Basically, we needed more data.","这事有些背景，简单说就是需要更多数据。"],"reply":["Let's hear the details later.","细节我们稍后聊。"]},
      {"scene":"street","role":"neighbor","tone":"hint","context":["A neighbor asks about a private family matter","邻居打听家事，你不想在路边展开"],"line":["It's a long story. I'd rather not get into it.","说来话长，我不太想细说。"],"reply":["No worries.","没关系。"]},
      {"scene":"airport","role":"friend","tone":"wry","context":["You summarize a chaotic day of travel","折腾一天后跟朋友先讲结果"],"line":["Long story short, I missed my flight.","说来话长，总之我没赶上飞机。"],"reply":["Oh no! What happened?","天啊，怎么回事？"]}
    ]}
  ]}
];
