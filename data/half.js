// Pair the same spoken line across two settings. Full is a model, never a hidden transcript.
const halfGroups = [
  {"id":"starts","title":["Missing openings","省掉句首"],"kind":"restore","intro":["Listen for the missing subject or helper verb.","找找句首省掉的主语或助动词。"],"lessons":[
    {"id":"good","line":"You good?","note":["After a fall, check on the person. After a refill, check the amount. Good can mean okay or satisfied.","听前一句。摔了一跤是在问人有没有事，刚续了杯则多半在问够不够。跟陌生人确认身体状况时也可以说 Are you okay?"],"examples":[
      {"focus":"Are","scene":"trail","lead":["Whoa, I slipped on that rock.","哎，刚才踩那块石头滑了一下。"],"zh":"你没事吧？","full":["Are you good? Did you hurt yourself?","你还好吗？摔伤了吗？"],"reply":["Yeah, just a little muddy.","没事，就沾了点泥。"]},
      {"focus":"Are","scene":"diner","lead":["Thanks for topping off my coffee.","谢谢你给我续咖啡。"],"zh":"这样够了吗？","full":["Are you good on coffee, or do you need more?","咖啡够喝吗，还要加吗？"],"reply":["That's plenty, thanks.","够了，谢谢。"]}
    ]},
    {"id":"coming","line":"Coming?","note":["A destination points to an invitation. An impatient wait points to departure.","提到去哪儿，多半在邀你一起。已经等在门口，往往是问你动身了没。"],"examples":[
      {"focus":"Are you","scene":"beach","lead":["Who's heading down to the water?","谁要去水边？"],"zh":"一起去吗？","full":["Are you coming down to the water with us?","你跟我们一起去水边吗？"],"reply":["Sure, let me grab my towel.","去，我拿条毛巾。"]},
      {"focus":"Are you","scene":"entryway","lead":["Hang on, I'm tying my shoes.","等等，我在系鞋带。"],"zh":"能走了吗？","full":["Are you coming out now?","你现在能出门了吗？"],"reply":["Go ahead. I'll catch up.","你先走，我跟上。"]}
    ]},
    {"id":"minute","line":"Got a minute?","note":["A minute is a request for attention. Leave room for the other person to suggest a time.","省掉 Have you。a minute 是想占用一点时间，忙的话可以直接约个具体时间。"],"examples":[
      {"focus":"Have you","scene":"office","lead":["I'm between calls right now.","上个电话刚打完，下一个还没开始。"],"zh":"有空聊一下吗？","full":["Have you got a minute to talk before your next call?","下个电话前有时间聊一下吗？"],"reply":["Sure. What's up with the report?","可以，报告怎么了？"]},
      {"focus":"Have you","scene":"professor","lead":["I'm on my way to class.","我正要去上课。"],"zh":"能耽误您一会儿吗？","full":["Have you got a minute before class?","上课前能占用您一分钟吗？"],"reply":["Could you come by after two instead?","改成两点以后过来行吗？"]}
    ]},
    {"id":"hand","line":"Need a hand?","note":["Add Do you at the front. A hand means help. Name the task or decline the offer.","前面可以加 Do you。a hand 是搭把手。想让对方做什么，直接点明就好。"],"examples":[
      {"focus":"Do you","scene":"moving","lead":["This couch won't fit through the door.","沙发过不了门。"],"zh":"要搭把手吗？","full":["Do you need a hand getting the couch through the door?","需要帮忙把沙发搬进去吗？"],"reply":["Could you lift your end a little?","你能把你那头抬高一点吗？"]},
      {"focus":"Do you","scene":"gym","lead":["I've got one more set on the bench.","卧推我还剩一组。"],"zh":"要帮你看着吗？","full":["Do you need a hand with your last set?","最后一组要我帮忙吗？"],"reply":["I'm all set. The bench is yours after this.","不用了，做完你就能用了。"]}
    ]},
    {"id":"been","line":"Been here before?","note":["Have you is understood. The answer can tell the other person how much to explain.","省掉 Have you。店员可能在判断要不要介绍流程，朋友也可能只是想听你推荐。"],"examples":[
      {"focus":"Have you","scene":"checkup","lead":["Where do I check in?","我在哪儿登记？"],"zh":"以前来过这儿吗？","full":["Have you been here for a checkup before?","以前来这里体检过吗？"],"reply":["First time. Do I fill this out?","第一次来，要填这张表吗？"]},
      {"focus":"Have you","scene":"bistro","lead":["Everything on this menu looks good.","菜单上的菜看着都好吃。"],"zh":"你之前来过吗？","full":["Have you been here to eat before?","以前在这家餐馆吃过饭吗？"],"reply":["A few times. Try the trout.","来过几次，试试鳟鱼。"]}
    ]},
    {"id":"want-one","line":"Want one?","note":["Supply do you, then look back for a countable thing. One may stand for a whole item or one portion.","加回 Do you，再往前找 one 指的东西。它可以是一张票，也可以是一份吃的。"],"examples":[
      {"focus":"Do you","scene":"bakery","lead":["Those cinnamon rolls smell amazing.","那些肉桂卷真香。"],"zh":"来一个吗？","full":["Do you want a cinnamon roll?","你要一个肉桂卷吗？"],"reply":["Let's split one.","咱俩分一个吧。"]},
      {"focus":"Do you","scene":"concert","lead":["You got extra tickets for Friday?","你有多的周五场门票？"],"zh":"你要一张吗？","full":["Do you want one of my extra tickets?","我多出来的票你要一张吗？"],"reply":["How much would I owe you?","我得给你多少钱？"]}
    ]},
    {"id":"seen","line":"Seen it?","note":["Have you can introduce a past experience or a search. The noun before it tells you which.","同样省掉 Have you。看上文的 it 指一部电影还是一件正在找的东西。"],"examples":[
      {"focus":"Have you","scene":"cinema","lead":["They're showing that space movie again.","那部太空片又上映了。"],"zh":"看过吗？","full":["Have you seen that movie?","你看过那部电影吗？"],"reply":["Twice, but I'd go again.","两次了，再看一遍也行。"]},
      {"focus":"Have you","scene":"bedroom","lead":["Your suitcase? I was just in the bedroom.","你的行李箱？我刚去过卧室。"],"zh":"你看到那个了吗？","full":["Have you seen my suitcase?","你见过我的行李箱吗？"],"reply":["Yeah, it's behind the door.","看到了，在门后。"]}
    ]},
    {"id":"sound","line":"Sound good?","note":["Does that is often left out. A plan needs agreement. A recording needs a judgment about the sound.","把 Does that 放回去。刚提了个方案是征求同意，说到录音就真可能在问音质。"],"examples":[
      {"focus":"Does meeting at nine tomorrow","scene":"meeting","lead":["So we're meeting at nine tomorrow?","那明天九点开会？"],"zh":"这样行吗？","full":["Does meeting at nine tomorrow sound good to you?","明天这个计划你觉得合适吗？"],"reply":["Could we start at ten instead of nine?","能把九点改成十点开始吗？"]},
      {"focus":"Does the voice-over","scene":"studio","lead":["I just played back that voice-over.","我刚回放了那段旁白。"],"zh":"听着怎么样？","full":["Does the voice-over sound good?","这段旁白听起来好吗？"],"reply":["There's a faint buzz at the end.","最后有一点杂音。"]}
    ]},
    {"id":"ready","line":"Ready?","note":["Usually short for Are you ready? What happens next depends on who is speaking.","通常省掉 Are you。服务员在等你点单，摄影师则可能在等你看镜头。"],"examples":[
      {"focus":"Are you","scene":"fastfood","lead":["Give me a second to look at the menu.","我再看一下菜单。"],"zh":"选好了吗？","full":["Are you ready to order now?","现在可以点单了吗？"],"reply":["I'll take the chicken sandwich.","我要鸡肉三明治。"]},
      {"focus":"Are you","scene":"familymeal","lead":["Everyone's in the frame now.","大家都在画面里了。"],"zh":"准备好拍了吗？","full":["Are you ready for the picture?","准备好拍照了吗？"],"reply":["Wait, let me put my fork down!","等等，让我把叉子放下！"]}
    ]},
    {"id":"still-on","line":"Still on?","note":["Are we still on asks about a plan. Is it still on asks about a device. Listen for the subject in the previous turn.","约好了见面，可以补 Are we。刚刚在说某台设备，则可以补 Is it。别一听 on 就只想到开关。"],"examples":[
      {"focus":"Are we","scene":"campus","lead":["About lunch tomorrow…","明天那顿午饭……"],"zh":"还照旧吗？","full":["Are we still on for lunch tomorrow?","明天午饭的约定还算数吗？"],"reply":["Yep, noon by the fountain.","照旧，中午喷泉旁见。"]},
      {"focus":"Is the TV","scene":"living","lead":["I thought I turned the TV off.","我记得把电视关了。"],"zh":"还开着吗？","full":["Is the TV still on?","电视还开着吗？"],"reply":["Yeah, I can hear the news.","开着，我还能听见新闻。"]}
    ]},
  ]},
  {"id":"echo","title":["Borrowing from the last turn","借用上一句"],"kind":"restore","intro":["Find the action in the previous turn.","往前找，把上一句的动作接回来。"],"lessons":[
    {"id":"can","line":"I can.","note":["Can answers a question about ability or volunteers for a task. Carry over the verb after can.","问谁来做，I can 是主动揽下。确认能不能做到时，它只表示有这个能力。"],"examples":[
      {"focus":"take the first delivery","scene":"warehouse","lead":["Who can take the first delivery?","谁来接第一批货？"],"zh":"我来。","full":["I can take the first delivery.","我可以负责接第一批货。"],"reply":["Great. I'll cover the second.","好，第二批我接。"]},
      {"focus":"read the bottom line","scene":"vision","lead":["Can you read the bottom line?","你看得清最下面那行吗？"],"zh":"看得清。","full":["I can read the bottom line.","我能看清最下面一行。"],"reply":["Could you read it out loud?","请读出来好吗？"]}
    ]},
    {"id":"did","line":"I did.","note":["Did replaces a past action. Stress on I answers who. Stress on did can push back on a claim.","重读 I 可以回答是谁做的，重读 did 可以强调自己确实做了。先看对方是提问还是质疑。"],"examples":[
      {"focus":"left a pen in the wash","scene":"laundry","lead":["Who left a pen in the wash?","谁把笔落在衣服里一起洗了？"],"zh":"是我。","full":["I left a pen in the wash.","是我把笔落在了要洗的衣服里。"],"reply":["Can you check your pockets next time?","下次能先看看口袋吗？"]},
      {"focus":"put a return address on it","scene":"post","lead":["You didn't put a return address on it.","你没写回邮地址。"],"zh":"我写了呀。","full":["I did put a return address on it.","我确实在上面写了回邮地址。"],"reply":["Oh, there it is, on the back.","哦，看到了，在背面。"]}
    ]},
    {"id":"so","line":"I think so.","note":["So stands for the whole idea, including the time or place. Think leaves room for a mistake.","so 代指整件事，别漏掉时间、地点等限制。think 表示还没完全确定。"],"examples":[
      {"focus":"this train goes to Boston","scene":"station","lead":["Is this the train to Boston?","这是去波士顿的车吗？"],"zh":"我想是。","full":["I think this train goes to Boston.","我觉得这是去波士顿的车。"],"reply":["Let's check the board before we get on.","上车前再看一下显示屏吧。"]},
      {"focus":"we can keep these overnight","scene":"library","lead":["Can we keep these overnight?","这些我们能借过夜吗？"],"zh":"应该可以。","full":["I think we can keep these overnight.","我想这些东西我们可以借过夜。"],"reply":["I'll ask when I check them out.","我办借阅时问问。"]}
    ]},
    {"id":"neither","line":"Me neither.","note":["Find the negative first. Sharing a dislike differs from sharing a lack of experience.","先找前一句里的否定。接 don't 表示我也不，接 haven't 可能是我也还没。"],"examples":[
      {"focus":"been on a ski lift","scene":"ski","lead":["I've never been on a lift.","我从没坐过滑雪缆车。"],"zh":"我也没坐过。","full":["I've never been on a ski lift either.","我也没坐过滑雪缆车。"],"reply":["Let's ask where to get in line.","我们去问问在哪儿排队。"]},
      {"focus":"like that dressing","scene":"dininghall","lead":["I don't like that dressing.","我不爱吃那种沙拉酱。"],"zh":"我也不喜欢。","full":["I don't like that dressing either.","我也不喜欢那种沙拉酱。"],"reply":["Want to try the lemon one?","试试柠檬味的？"]}
    ]},
    {"id":"used","line":"I used to.","note":["To keeps the old habit or state in play. It often suggests a change, but the reason is missing.","to 后面的动作在问句里。通常暗示现在有变化，但没说原因，可以顺着问近况。"],"examples":[
      {"focus":"live on Maple Street","scene":"homes","lead":["Do you live on Maple Street?","你住在枫树街吗？"],"zh":"以前住。","full":["I used to live on Maple Street.","我以前住在枫树街。"],"reply":["Where are you living now?","那现在住哪儿？"]},
      {"focus":"swim every morning","scene":"pool","lead":["Do you swim every morning?","你每天早上都游泳吗？"],"zh":"以前会。","full":["I used to swim every morning.","我以前每天早上都游泳。"],"reply":["What got you back in the water today?","今天怎么又想来游泳了？"]}
    ]},
    {"id":"yet","line":"Not yet.","note":["Yet leaves the possibility open. It gives no deadline. Ask for a time separately.","not yet 只说目前还没，没承诺什么时候完成。需要时间就接着问。"],"examples":[
      {"focus":"arrived","scene":"parcels","lead":["Has my package come in?","我的包裹到了吗？"],"zh":"还没到。","full":["Your package hasn't arrived yet.","你的包裹还没到。"],"reply":["When's the next delivery?","下一批几点送来？"]},
      {"focus":"decided on a start date","scene":"interview","lead":["Have you decided on a start date?","你想好什么时候入职了吗？"],"zh":"还没定。","full":["I haven't decided on a start date yet.","我还没决定哪天入职。"],"reply":["Would Monday work for you?","周一行吗？"]}
    ]},
    {"id":"rather","line":"I'd rather not.","note":["I'd means I would here. Rather not declines the specific action, often without giving a reason.","这里的 I'd 是 I would。拒绝的范围看前一句。没有给理由时，换个方案比追问原因更体贴。"],"examples":[
      {"focus":"have people over tonight","scene":"dorm","lead":["Can we have people over tonight?","今晚能叫朋友过来吗？"],"zh":"我不太想今晚请人来。","full":["I'd rather not have people over tonight.","我今晚不太想请人过来。"],"reply":["Okay, we'll meet downstairs.","好，那我们去楼下碰面。"]},
      {"focus":"look at the photo","scene":"dental","lead":["Would you like to see the photo?","想看看照片吗？"],"zh":"还是不看了。","full":["I'd rather not look at the photo.","我还是不看那张照片了。"],"reply":["Sure. I'll put it away.","好，我收起来。"]}
    ]},
    {"id":"have-to","line":"Do I have to?","note":["Repeat the requested action mentally. A question about a rule can also sound reluctant.","补回对方要求做的事。问手续时可能在确认规定，家里这么问常带点不情愿。"],"examples":[
      {"focus":"come back in person","scene":"dmv","lead":["You'll need to come back in person.","你得本人再来一趟。"],"zh":"必须本人来吗？","full":["Do I have to come back in person?","我必须本人再来一趟吗？"],"reply":["For the photo, yes.","拍照这一步得本人来。"]},
      {"focus":"put all the blocks away","scene":"kids","lead":["Please put all the blocks away before bed.","睡前把积木都收好。"],"zh":"非得收吗？","full":["Do I have to put all the blocks away?","这些积木我都得收起来吗？"],"reply":["Yes, but I'll help with the big ones.","对，不过大的我帮你收。"]}
    ]},
    {"id":"if-you","line":"If you want to.","note":["To points to the other person's proposal. This leaves the choice with them and may sound less than enthusiastic.","to 指回对方的提议。把选择权交还给对方，有时会显得不够热情。想知道真实偏好可以再问。"],"examples":[
      {"focus":"fire up the grill","scene":"backyard","lead":["Should I fire up the grill?","要我把烤炉点上吗？"],"zh":"你想烤就行。","full":["You can fire up the grill if you want to.","你想用烤炉的话就点火吧。"],"reply":["Would you prefer cold sandwiches?","你是不是更想吃冷三明治？"]},
      {"focus":"sketch the skeleton","scene":"museum","lead":["Can I sketch the skeleton?","我可以画这个骨架吗？"],"zh":"想画就画吧。","full":["You can sketch the skeleton if you want to.","你想画这个骨架就画吧。"],"reply":["Thanks. I'll stay out of the way.","谢谢，我会避开过道。"]}
    ]},
    {"id":"should","line":"Probably should.","note":["The subject can change with the question. Should gives advice or agrees about a sensible next step.","谁该做这件事要看上文。对方问 Should I，答话的人会换成 you。一起做就用 we。"],"examples":[
      {"focus":"We","scene":"fuel","lead":["Should we fill up here?","咱们要在这儿加满油吗？"],"zh":"咱们最好加满。","full":["We should probably fill up here.","我们最好在这儿加满油。"],"reply":["Okay, I'll pull in.","好，我开进去。"]},
      {"focus":"You","scene":"conference","lead":["Should I bring a copy of my poster?","我要带一份海报吗？"],"zh":"你最好带上。","full":["You should probably bring a copy of your poster.","你最好带一份海报。"],"reply":["I'll get one printed tonight.","我今晚去印一份。"]}
    ]},
  ]},
  {"id":"service","title":["At the counter","柜台上的半句话"],"kind":"restore","intro":["Use the current step of the transaction to supply the missing words.","看看办到哪一步，补回服务人员没说的部分。"],"lessons":[
    {"id":"name","line":"Name?","note":["Listen for what needs a name. It may be a label, a reservation, or someone else's record. A longer question sounds softer.","先分清名字用在哪儿。给杯子写名字和查预约问的未必是同一个人。自己开口时用完整问句更客气。"],"examples":[
      {"focus":"put on the cup","scene":"cafe","lead":["One iced mocha, please.","请来一杯冰摩卡。"],"zh":"杯子上写什么名字？","full":["What name should I put on the cup?","杯子上给您写什么名字？"],"reply":["Sam, S-A-M.","萨姆，S-A-M。"]},
      {"focus":"appointment","scene":"vet","lead":["I'm checking in my cat.","我带猫来登记。"],"zh":"叫什么名字？","full":["What name is the appointment under?","您是用什么名字预约的？"],"reply":["Do you need my name or hers?","要我的名字还是猫的？"]}
    ]},
    {"id":"here","line":"For here?","note":["For here can mean eating on site or intended for this location. Use the item in the first turn.","在餐饮店常和 to go 相对。说到送货地点，here 就是眼前这个地址。"],"examples":[
      {"focus":"or to go","scene":"pizza","lead":["Can I get two slices of cheese pizza?","我要两片芝士披萨。"],"zh":"在店里吃吗？","full":["Are the slices for here or to go?","披萨在店里吃还是带走？"],"reply":["To go, please.","请打包。"]},
      {"focus":"for this office","scene":"reception","lead":["I have a delivery for Green Dental.","我给格林牙科送货。"],"zh":"是送到这里的吗？","full":["Is that delivery for this office?","送的东西是给我们这间办公室的吗？"],"reply":["Actually, is suite 204 upstairs?","我想确认一下，204 室在楼上吗？"]}
    ]},
    {"id":"cash","line":"Cash back?","note":["At checkout this can mean getting bills with a debit purchase. During a return, it can mean a refund in cash.","刷借记卡结账时可能是问要不要顺便取现金，刚办退货则可能在问退款方式。先确认交易类型。"],"examples":[
      {"focus":"with your debit purchase","scene":"market","lead":["I'm paying with my debit card.","我用借记卡付款。"],"zh":"需要顺便取现金吗？","full":["Would you like to get cash with your debit purchase?","要用借记卡顺便取点现金吗？"],"reply":["No, just the groceries.","不用，就付菜钱。"]},
      {"focus":"your refund","scene":"clothing","lead":["I'd like to return this sweater. I paid cash.","我想退这件毛衣，当时付的现金。"],"zh":"退现金吗？","full":["Would you like your refund in cash?","您希望用现金退款吗？"],"reply":["Yes, rather than store credit.","是的，不要店内余额。"]}
    ]},
    {"id":"anything","line":"Anything else?","note":["Else adds something to a list. The list might be an order or a list of concerns.","else 在现有清单上再加一项。看前面列的是商品还是想聊的问题。"],"examples":[
      {"focus":"to order","scene":"chinese","lead":["We'll have the dumplings and the noodles.","我们要饺子和面。"],"zh":"还点别的吗？","full":["Would you like to order anything else?","还要再点点儿什么吗？"],"reply":["Just a pot of tea, please.","再来壶茶就好。"]},
      {"focus":"to ask about","scene":"clinic","lead":["That's all I had about the form.","表格的问题我就这些。"],"zh":"还有别的要问吗？","full":["Is there anything else you'd like to ask about?","还有别的问题想问吗？"],"reply":["Yes, where do I schedule a follow-up?","有，在哪儿约复诊？"]}
    ]},
    {"id":"bag","line":"A bag?","note":["A rising echo can be an offer or a check on what you just asked for. Look at what is changing hands.","先看要装什么。收银台在问是否要购物袋，拿着剩菜则可能在确认你要袋子还是餐盒。"],"examples":[
      {"focus":"for your purchases","scene":"convenience","lead":["I've got these two drinks and a sandwich.","我要这两瓶饮料和一个三明治。"],"zh":"要袋子吗？","full":["Would you like a bag for your purchases?","这几样东西需要袋子装吗？"],"reply":["No, I've got a tote.","不用，我带了布袋。"]},
      {"focus":"for carrying the boxes","scene":"buffet","lead":["Could I get something to carry these sealed boxes in?","能给我个东西装这些封好的餐盒吗？"],"zh":"给您个袋子？","full":["Would a bag work for carrying the boxes?","给个袋子装餐盒可以吗？"],"reply":["Yes, a sturdy one if you have it.","行，有结实的就给我一个。"]}
    ]},
    {"id":"which","line":"Which one?","note":["One borrows its noun from the previous line. A name, a color or a location can identify the right one.","one 代替前面出现过的名词。回答时给个能区分开的特征，例如颜色、位置或编号。"],"examples":[
      {"focus":"pair of shoes","scene":"shoes","lead":["Can I try one of those pairs in a nine?","那几双鞋我想试一款九码的。"],"zh":"哪一款？","full":["Which pair of shoes would you like to try?","想试哪一双鞋？"],"reply":["The blue ones with white laces.","蓝色白鞋带那款。"]},
      {"focus":"account","scene":"bank","lead":["I'd like to close an account.","我想销一个账户。"],"zh":"哪一个账户？","full":["Which account would you like to close?","想关闭哪一个账户？"],"reply":["The savings account ending in 42.","尾号 42 的储蓄账户。"]}
    ]},
    {"id":"together","line":"Together or separate?","note":["This question groups things. The setting tells you whether the grouping affects a bill or physical items.","together 的对象要靠语境补。谈付款是合账还是分账，谈衣物是合洗还是分洗。"],"examples":[
      {"focus":"check","scene":"pub","lead":["Could we get the check?","麻烦结账。"],"zh":"一起付还是分开？","full":["Would you like one check or separate checks?","要一起结账还是分别结账？"],"reply":["Two checks, please.","麻烦分成两单。"]},
      {"focus":"wash","scene":"laundromat","lead":["I've got towels and sheets for wash and fold.","这些毛巾和床单要送洗并折好。"],"zh":"一起洗还是分开洗？","full":["Should we wash the towels and sheets together or separately?","毛巾和床单要一起洗还是分开洗？"],"reply":["Please do the towels separately.","毛巾请单独洗。"]}
    ]},
    {"id":"id","line":"ID?","note":["Someone may need to see a document or just a number. Ask which one before reaching for it.","ID 有时指证件，有时指编号。没听清可以先问要看什么。"],"examples":[
      {"focus":"identification","scene":"rental","lead":["I have a car booked under Kim.","我姓金，订了辆车。"],"zh":"请出示证件。","full":["Could I see your identification for the rental?","能看看您租车用的证件吗？"],"reply":["Here's my driver's license.","这是我的驾照。"]},
      {"focus":"student ID","scene":"bookstore","lead":["Can you look up my student discount?","能帮我查一下学生优惠吗？"],"zh":"学生证信息呢？","full":["Do you have your student ID handy?","方便提供学生证信息吗？"],"reply":["Do you need the card or just the number?","要看卡还是报学号就行？"]}
    ]},
    {"id":"how-many","line":"How many?","note":["Keep track of the unit. People and pieces of luggage both take how many.","问数量时先找单位。前面在说行李还是在说同行的人，决定了要数什么。"],"examples":[
      {"focus":"bags","scene":"airport","lead":["We have bags to check.","我们有行李要托运。"],"zh":"几件行李？","full":["How many bags are you checking?","您要托运几件行李？"],"reply":["Two suitcases and a stroller.","两个箱子和一辆婴儿车。"]},
      {"focus":"people","scene":"hotel","lead":["We're all staying in the same room.","我们都住同一间房。"],"zh":"一共几位？","full":["How many people will be staying in the room?","这间房住几个人？"],"reply":["Two adults and a child.","两个大人和一个孩子。"]}
    ]},
    {"id":"size","line":"What size?","note":["The missing noun determines the scale. Ask about units when a bare number could be confusing.","省掉的名词决定了要报哪种规格。拿不准单位时可以说出具体用途或直接问。"],"examples":[
      {"focus":"bolt","scene":"hardware","lead":["I need a replacement bolt.","我需要换个螺栓。"],"zh":"什么规格？","full":["What size bolt do you need?","你要什么规格的螺栓？"],"reply":["Can you match this old one?","能照这个旧的配吗？"]},
      {"focus":"shake","scene":"dessert","lead":["One vanilla shake, please.","来一杯香草奶昔。"],"zh":"要多大杯？","full":["What size shake would you like?","你要多大杯的奶昔？"],"reply":["The smallest one you have.","要最小杯的。"]}
    ]},
  ]},
  {"id":"trailing","title":["Trailing off","话到嘴边又停住"],"kind":"continue","intro":["Try a possible ending, then give the speaker room to finish.","试着续一句，再把话头留给对方。"],"lessons":[
    {"id":"would-but","line":"I would, but…","note":["Would accepts the idea in principle. But signals a hurdle. Don't guess how personal it is.","would 表示有意愿，but 后有障碍。上文没提的理由别替人下结论，给个能婉拒的出口。"],"examples":[
      {"focus":"I have to be back for work","scene":"camping","lead":["Want to stay another night? I know you work tomorrow.","再住一晚吗？我知道你明天上班。"],"zh":"我倒是想，可是……","full":["I would, but I have to be back for work.","我倒是想，可我得回去上班。"],"reply":["No pressure. Want a ride back tonight?","别勉强，今晚要搭车回去吗？"]},
      {"focus":"I might wait for the sale","scene":"mall","lead":["Want to buy it now or wait for the sale?","想现在买吗，还是等打折？"],"zh":"想买是想买，不过……","full":["I would, but I might wait for the sale.","我想买，不过可能还是会等打折。"],"reply":["Want me to check when the sale starts?","要我问问什么时候开始打折吗？"]}
    ]},
    {"id":"unless","line":"Unless…","note":["Unless reopens a plan. Use the last obstacle to suggest an exception, then check it.","unless 给刚才的决定开个口子。先找卡在哪儿，再试着提出例外，等对方确认。"],"examples":[
      {"focus":"someone is pulling out right now","scene":"parking","lead":["We'll have to park farther away. This lot's full.","这儿满了，得停远点。"],"zh":"除非……","full":["Unless someone is pulling out right now.","除非正好有人把车开走。"],"reply":["Is that car backing out?","那辆车是要倒出来吗？"]},
      {"focus":"we use the whiteboard instead","scene":"classroom","lead":["We can't present today without the projector.","没投影仪，今天做不了展示了。"],"zh":"除非能换个办法……","full":["Unless we use the whiteboard instead.","除非我们改用白板。"],"reply":["You mean draw the diagrams by hand?","你是说把图手画出来？"]}
    ]},
    {"id":"if-only","line":"If only…","note":["A wish can look forward or express regret. The time in the first line is the clue.","愿望可以指眼下，也可以懊悔过去。看前一句里的时间线索，别把愿望当安排。"],"examples":[
      {"focus":"we could see the ocean from here","scene":"balcony","lead":["Imagine having a view of the ocean from here.","想象一下从这儿就能看到海。"],"zh":"要是能那样就好了……","full":["If only we could see the ocean from here!","要是从这里能看见海就好了！"],"reply":["At least we get a great sunset.","至少这儿看晚霞特别美。"]},
      {"focus":"we'd made that last shot","scene":"stadium","lead":["One more point and we'd have won.","咱们再多一分就赢了。"],"zh":"要是当时……","full":["If only we'd made that last shot!","要是最后那球投进就好了！"],"reply":["That last one was so close.","最后那球就差一点。"]}
    ]},
    {"id":"just","line":"It's just that…","note":["A speaker may need time to explain a hesitation. Ask about the specific snag, not their motives.","停顿可能是在组织措辞。可以顺着已知问题问一句，也可以安静等对方说下去。"],"examples":[
      {"focus":"the rent is higher than I expected","scene":"realty","lead":["You liked the apartment. Is the rent an issue?","你挺喜欢这套房，租金有问题吗？"],"zh":"就是有点……","full":["It's just that the rent is higher than I expected.","只是租金比我预想的要高。"],"reply":["What range would feel comfortable?","什么价位你觉得比较合适？"]},
      {"focus":"I've never had bangs before","scene":"salon","lead":["You seem unsure about the bangs.","你好像没拿定主意要不要剪刘海。"],"zh":"只是我有点……","full":["It's just that I've never had bangs before.","只是我以前从没剪过刘海。"],"reply":["Want to see a few photos first?","想先看几张照片吗？"]}
    ]},
    {"id":"was-going","line":"I was going to…","note":["Was going to points to an earlier intention. The action may be unfinished or no longer needed.","was going to 说的是先前的打算。现在可能还没做，也可能别人已经代劳。"],"examples":[
      {"focus":"take it out, but I forgot","scene":"kitchen","lead":["Did you take the chicken out to thaw?","你把鸡肉拿出来解冻了吗？"],"zh":"我本来打算……","full":["I was going to take it out, but I forgot.","我本来想拿出来的，但给忘了。"],"reply":["Is it still in the freezer?","还在冷冻室吗？"]},
      {"focus":"put them away myself","scene":"garage","lead":["I already put the bikes away.","自行车我已经收好了。"],"zh":"我原本想去收的……","full":["I was going to put them away myself.","我本来想自己把车收好的。"],"reply":["No worries. Could you shut the door?","没事，你能把车库门关上吗？"]}
    ]},
    {"id":"or","line":"Or…?","note":["Or invites a missing alternative. Suggest one without assuming there are only two choices.","尾音上扬的 or 是把选择留给对方。可以顺着前面的方案给出另一个选项。"],"examples":[
      {"focus":"should we wait for the express","scene":"subway","lead":["We could take the local train.","咱们可以坐站站停的那趟。"],"zh":"或者呢？","full":["Or should we wait for the express?","要不等快车？"],"reply":["The express is only two minutes away.","快车再过两分钟就到。"]},
      {"focus":"could we do half plain cheese","scene":"pizza","lead":["Let's get pepperoni on the whole thing.","整个披萨都加意式辣香肠吧。"],"zh":"要不……？","full":["Or could we do half plain cheese?","要不一半做成纯芝士的？"],"reply":["Sure. Half and half works.","好啊，一半一半可以。"]}
    ]},
    {"id":"mind","line":"If you don't mind…","note":["A polite opening doesn't tell you who will act. An offer may be accepted or a person may be asking for space.","同一个客气开头，可能是接受帮助，也可能是想请对方回避。先辨认谁准备做什么。"],"examples":[
      {"focus":"I'd like a little privacy","scene":"ward","lead":["Would you like me to step outside while you change?","你换衣服时我出去等好吗？"],"zh":"方便的话……","full":["If you don't mind, I'd like a little privacy.","方便的话，我想自己待一会儿。"],"reply":["Of course. I'll wait in the hall.","当然，我在走廊等。"]},
      {"focus":"I'd appreciate a hand with these","scene":"farmers","lead":["I can carry those melons to your car.","我可以帮你把瓜搬到车上。"],"zh":"那就麻烦你了……","full":["If you don't mind, I'd appreciate a hand with these.","如果你不介意，我想请你帮忙拿一下。"],"reply":["Sure. Where are you parked?","好，你车停哪儿了？"]}
    ]},
    {"id":"about","line":"About that…","note":["This buys time before an update. A change is possible, but bad news is not guaranteed.","把话题拉回刚提到的事情。可能有变动，未必是坏消息。用开放式问句让对方说完。"],"examples":[
      {"focus":"the part might arrive late","scene":"mechanic","lead":["You said my car would be ready by four.","你说四点前能修好车。"],"zh":"说到这个……","full":["About that, the part might arrive late.","说到这个，配件可能会晚到。"],"reply":["Has the pickup time changed?","取车时间变了吗？"]},
      {"focus":"we just got offered a bigger room","scene":"defense","lead":["Did we settle on a room for the defense?","答辩教室定下来了吗？"],"zh":"说起教室……","full":["About that, we just got offered a bigger room.","说到教室，刚有人说可以给我们一间更大的。"],"reply":["What are our options now?","现在有哪些选择？"]}
    ]},
    {"id":"wondering","line":"I was wondering…","note":["This can ease into a request. Give the speaker a turn instead of treating it as a finished question.","这是个柔和的开头。对方还没提出具体要求，等他说完再答应。"],"examples":[
      {"focus":"if there's a waiting list","scene":"publiclibrary","lead":["The study rooms are all booked until six.","六点前自习室都订满了。"],"zh":"我想问一下……","full":["I was wondering if there's a waiting list.","我想问问能不能排候补。"],"reply":["Were you hoping to get a room sooner?","你是想早点用上房间吗？"]},
      {"focus":"if I could bring my kids along","scene":"community","lead":["We're looking for volunteers for Saturday.","我们在招周六的志愿者。"],"zh":"我想打听一下……","full":["I was wondering if I could bring my kids along.","我想问能不能带孩子一起去。"],"reply":["What would you like to know about volunteering?","关于志愿活动你想了解什么？"]}
    ]},
    {"id":"what-if","line":"What if…?","note":["A pause may introduce a worry or float a solution. Ask which possibility they have in mind.","可能是担心出问题，也可能是在想新办法。用一句追问确认方向。"],"examples":[
      {"focus":"we can't finish before the rain starts","scene":"construction","lead":["The weather report says rain all week.","预报说一周都有雨。"],"zh":"万一……？","full":["What if we can't finish before the rain starts?","万一下雨前完不成怎么办？"],"reply":["Are you worried about the deadline?","你是担心赶不上工期吗？"]},
      {"focus":"we timed each step separately","scene":"lab","lead":["The first trial took too long.","第一次试验耗时太长了。"],"zh":"要不试试……？","full":["What if we timed each step separately?","要不我们给每一步单独计时？"],"reply":["What would you change for the next run?","下一轮你想改哪一步？"]}
    ]},
  ]},
  {"id":"hints","title":["Hints and requests","没开口的请求"],"kind":"infer","intro":["Look for a practical next step. Check before acting.","先想想对方碰到了什么问题，行动前可以问一句。"],"lessons":[
    {"id":"late","line":"It's getting late.","note":["After an offer to stay, this may be a way to leave. During a wait it may signal urgency. Ask what to do next.","续摊时说晚了，可能想走。等车时说晚了，可能在催着换方案。先看彼此还在等什么。"],"examples":[
      {"focus":"head home","scene":"park","lead":["Want to stay for the outdoor movie?","想留下来看露天电影吗？"],"zh":"时间不早了。","full":["I think I'd better head home.","我想我该回家了。"],"reply":["Want me to walk you to your car?","要我陪你走到车边吗？"]},
      {"focus":"the bus will take too long","scene":"street","lead":["Should we keep waiting for the bus?","咱们继续等公交吗？"],"zh":"时间有点晚了。","full":["I'm worried the bus will take too long.","我担心等公交要等太久。"],"reply":["Should we grab a cab instead?","要不改打车？"]}
    ]},
    {"id":"cold","line":"It's cold in here.","note":["An open window gives you a likely request. In a waiting room someone may just be sharing how they feel.","刚开窗就有人说冷，可能在暗示关窗。听出抱怨后可以提供选择，别替一屋子人做决定。"],"examples":[
      {"focus":"close the window","scene":"study","lead":["I opened the window for some air.","我开窗透透气。"],"zh":"这屋里有点冷。","full":["Could we close the window?","咱们能把窗户关上吗？"],"reply":["Want me to shut it halfway?","我关上一半行吗？"]},
      {"focus":"chilly","scene":"imaging","lead":["They said we can wait here while they get the room ready.","他们说准备房间的时候我们可以在这儿等。"],"zh":"这里挺冷的。","full":["I'm chilly while we're waiting.","等的时候我觉得冷。"],"reply":["Should I grab our jackets from the car?","我去车上拿咱俩的外套吧？"]}
    ]},
    {"id":"hands","line":"My hands are full.","note":["A literal load may call for a free hand. A workload may call for a different person or a later time.","看得见托盘时可能真腾不出手，谈排班时也可以指忙不过来。可以问具体要帮哪一项。"],"examples":[
      {"focus":"hold the door","scene":"kitchenpro","lead":["Can you get the door with those trays?","端着那些托盘你能开门吗？"],"zh":"我两手都占着。","full":["Could you hold the door for me?","能帮我扶着门吗？"],"reply":["I've got it. Go ahead.","我来开，你先过。"]},
      {"focus":"another shift","scene":"factory","lead":["Can you cover another shift this week?","这周能再替个班吗？"],"zh":"我这周忙不过来。","full":["I don't think I can take on another shift.","我恐怕没法再接一个班。"],"reply":["I'll check with the next crew.","我问问下一班的人。"]}
    ]},
    {"id":"low","line":"We're running low.","note":["Low points back to a supply. If action matters, check who will restock it rather than assuming.","low 暗示存量不多，指什么要往前找。别默认对方已经安排补货，最好问清谁去办。"],"examples":[
      {"focus":"buy more toilet paper","scene":"bathroom","lead":["How much toilet paper is left?","卫生纸还剩多少？"],"zh":"快用完了。","full":["We may need to buy more toilet paper soon.","我们可能很快就得买卫生纸了。"],"reply":["I'll add it to the shopping list.","我把它加到购物清单里。"]},
      {"focus":"enough shirts","scene":"firehouse","lead":["Did anyone count the shirts for the open house?","有人数过开放日的纪念衫吗？"],"zh":"快发完了。","full":["We may not have enough shirts for all the visitors.","纪念衫可能不够发给所有人。"],"reply":["Should I check the supply closet for another box?","我去储物间看看还有没有一箱？"]}
    ]},
    {"id":"line","line":"There's a line.","note":["A newcomer might need directions to the end of the line. A friend deciding whether to stay might want a time estimate.","有人直接往前走，可能是在提醒排队。还没决定玩不玩，可能是在讨论值不值得等。"],"examples":[
      {"focus":"join the line","scene":"pharmacy","lead":["I'll just go straight up to that window.","我直接去那个窗口吧。"],"zh":"这里有人排队呢。","full":["Please join the line before going to the window.","请先排队再去窗口。"],"reply":["Oh, sorry. Is the end back there?","哦，不好意思，队尾在那边吗？"]},
      {"focus":"not have time","scene":"fair","lead":["Do we have time for the Ferris wheel before the show?","表演前来得及坐摩天轮吗？"],"zh":"有人排队呢。","full":["We might not have time for the ride.","我们可能来不及坐摩天轮。"],"reply":["Let's see how long the wait is.","看看要等多久吧。"]}
    ]},
    {"id":"heavy","line":"That's pretty heavy.","note":["With a box, listen for a need for help. With a story, give the speaker space. Pretty means quite here.","搬箱子时说的是分量，听到沉重的经历时说的是心情。这里的 pretty 有“挺、蛮”的意思。"],"examples":[
      {"focus":"help carrying that","scene":"furniture","lead":["I'll carry this dresser out by myself.","我一个人把这个斗柜搬出去。"],"zh":"那个可挺重的。","full":["You might want some help carrying that.","你可能得找人帮忙搬。"],"reply":["Could you take the other end?","你能搭把手抬另一头吗？"]},
      {"focus":"a lot for you to deal with","scene":"hospital","lead":["My brother's been here for a month. I barely sleep.","我弟在这儿住了一个月了，我都没怎么睡。"],"zh":"这可真够难熬的。","full":["That sounds like a lot for you to deal with.","听起来你承受了很多。"],"reply":["Thanks for listening. Can we sit for a bit?","谢谢你听我说，能陪我坐一会儿吗？"]}
    ]},
    {"id":"busy","line":"You look busy.","note":["A visitor may be offering to come back later. A teammate may be opening the door to helping. The task gives the clue.","临时来访的人可能怕打扰，看到你忙乱的同伴也可能想搭把手。可以说清现在是否方便。"],"examples":[
      {"focus":"another time","scene":"cityhall","lead":["I'm sorting the permits before lunch. Did you need me?","我在整理许可文件，午饭前得弄完。找我有事？"],"zh":"你看着挺忙的。","full":["Would another time be better for my question?","要不我换个时间来问？"],"reply":["I have a minute now. What's up?","现在有一点空，怎么了？"]},
      {"focus":"another pair of hands","scene":"farm","lead":["I've still got all these apples to pack by myself.","我还得一个人把这些苹果装箱。"],"zh":"你看着忙坏了。","full":["Could you use another pair of hands?","需要我搭把手吗？"],"reply":["If you're free, could you fold a few boxes?","你有空的话，能帮忙折几个箱子吗？"]}
    ]},
    {"id":"hear","line":"I can hear you.","note":["This can reassure someone testing a connection or gently warn that a supposedly private conversation carries.","测试通话时是在确认声音。别人说悄悄话时突然插一句，也可能是在提醒注意音量和隐私。"],"examples":[
      {"focus":"coming through","scene":"electronics","lead":["Is this headset working now?","这副耳机的麦克风现在好了吗？"],"zh":"我能听见你。","full":["Your voice is coming through clearly enough.","我能听清你说话了。"],"reply":["Great, I'll stop fiddling with the mic.","好，那我就不折腾麦克风了。"]},
      {"focus":"within earshot","scene":"dorm","lead":["Don't tell Jamie about the surprise. He's across the hall.","别告诉杰米惊喜的事，他在走廊对面呢。"],"zh":"我可听得见啊。","full":["You're talking about me within earshot.","你们说我的话我全听见了。"],"reply":["Oops, Jamie! We'll take this outside.","哎呀，杰米！我们去外面聊。"]}
    ]},
    {"id":"room","line":"Is there room?","note":["Room can mean physical space or another spot in an activity. A yes may lead to a request to join.","room 可以是空间，也可以是名额。看对方是在找落脚的地方，还是想参加活动。"],"examples":[
      {"focus":"sit with you","scene":"zoo","lead":["We're sharing this bench while the kids watch the seals.","孩子们看海豹，我们几个人挤着坐这条长椅。"],"zh":"还有地方吗？","full":["Could I sit with you on this bench?","我可以和你们一起坐吗？"],"reply":["Sure, I'll scoot over.","有，我往旁边挪挪。"]},
      {"focus":"join the afternoon group","scene":"rehab","lead":["Our afternoon group starts at three.","下午的小组三点开始。"],"zh":"还收人吗？","full":["Could I join the afternoon group?","我能参加下午的小组吗？"],"reply":["Let me check the sign-up sheet.","让我看看报名表。"]}
    ]},
    {"id":"again","line":"One more time?","note":["After a hard-to-hear detail, ask for repetition. At the end of a game it can be a request for another round.","刚听到一串数字，通常是请人重说。游戏刚结束，则可能是在请求再玩一轮。跟陌生人可加 please。"],"examples":[
      {"focus":"repeat the report number","scene":"police","lead":["The report number is 40816.","报告编号是 40816。"],"zh":"能再说一遍吗？","full":["Could you repeat the report number?","能再说一遍报告编号吗？"],"reply":["Sure. Four, zero, eight, one, six.","可以，四、零、八、一、六。"]},
      {"focus":"play peekaboo again","scene":"baby","lead":["She laughed when we played peekaboo!","刚刚玩躲猫猫把她逗笑了！"],"zh":"再来一次？","full":["Shall we play peekaboo again?","我们再来玩一次躲猫猫吧？"],"reply":["Your turn to hide!","这次你来藏！"]}
    ]},
  ]},
  {"id":"hedges","title":["Hesitation and boundaries","委婉和分寸"],"kind":"infer","intro":["Check what was actually agreed before making plans.","听清哪些事已经说定，哪些还需要确认。"],"lessons":[
    {"id":"see","line":"We'll see.","note":["A real decision point makes a follow-up useful. A repeated vague answer may be a soft way to avoid committing.","有明确的决定条件时，可以约个时间再问。连续几次模糊回应，就别先把对方算进计划里。"],"examples":[
      {"focus":"once we know","scene":"backyard","lead":["Can we eat outside if the rain stops?","雨停了能在外面吃吗？"],"zh":"到时看吧。","full":["Let's decide once we know what the weather is doing.","等天气明朗了再决定吧。"],"reply":["I'll check the forecast at five.","我五点看看天气预报。"]},
      {"focus":"don't count me in","scene":"pub","lead":["That's the third time I've asked. Can I put you down for karaoke?","都问第三次了，能把你算进卡拉 OK 那组吗？"],"zh":"再说吧。","full":["Please don't count me in just yet.","请先别把我算进去。"],"reply":["No worries. I'll leave you off unless I hear from you.","没事，你确定了再跟我说，我先不写你名字。"]}
    ]},
    {"id":"fine","line":"It's fine.","note":["Fine may reassure someone or accept an imperfect fix. A stated problem still deserves a check.","fine 可能真的没关系，也可能是觉得凑合能用。前面说过具体不满时，可以再给一次选择。"],"examples":[
      {"focus":"not upset","scene":"living","lead":["Sorry, I used your mug. I washed it already.","不好意思，用了你的杯子，已经洗了。"],"zh":"没事。","full":["I'm not upset about the mug.","我没为杯子的事生气。"],"reply":["Thanks. I'll put it back.","谢谢，我放回去。"]},
      {"focus":"for tonight","scene":"hotel","lead":["You said the room was noisy, but this is all we have tonight.","您说房间吵，可今晚只剩这一间了。"],"zh":"就这样吧。","full":["I can live with this room for tonight.","今晚这间房我可以将就一下。"],"reply":["Would you like to switch rooms tomorrow?","明天想换间房吗？"]}
    ]},
    {"id":"kind","line":"Kind of.","note":["This softens a yes. Ask about the part that's still uncertain instead of assuming total agreement.","相当于有点儿、算是吧。说担心或理解程度时，都可能只肯定了一部分。"],"examples":[
      {"focus":"a little","scene":"emergency","lead":["Are you worried about the wait?","你担心要等很久吗？"],"zh":"有一点。","full":["I'm a little worried about how long we'll be here.","我有点担心要在这里等很久。"],"reply":["Want me to ask for an update?","要我去问问现在的情况吗？"]},
      {"focus":"part of","scene":"classroom","lead":["Does the last example make sense now?","最后那个例子现在听明白了吗？"],"zh":"算是懂了一点。","full":["I understand part of the example.","这个例子我懂了一部分。"],"reply":["Which step should we go over again?","哪一步咱们再看一遍？"]}
    ]},
    {"id":"interesting","line":"That's interesting.","note":["Follow-up questions can show genuine curiosity. A mismatch with an earlier plan may call for explanation. The word alone doesn't settle it.","对新发现可能是真感兴趣，跟原计划不一致时也可能是在保留意见。光听 interesting 判断不了褒贬。"],"examples":[
      {"focus":"hear more","scene":"museum","lead":["This fossil still has traces of its original color.","这块化石还留着原来的颜色。"],"zh":"真有意思。","full":["I'd like to hear more about the color.","我想多了解些关于颜色的事。"],"reply":["Want to see how they found it?","想看看他们怎么发现的吗？"]},
      {"focus":"surprised","scene":"meeting","lead":["I cut the testing budget in half even though we agreed to raise it.","虽说商量好要增加测试预算，我还是把它砍了一半。"],"zh":"这倒挺出人意料。","full":["I'm surprised by the change and want to understand it.","这变化让我意外，我想知道缘由。"],"reply":["Would it help if I walked you through the numbers?","我把数字逐项讲一下好吗？"]}
    ]},
    {"id":"maybe","line":"Maybe next time.","note":["It declines or defers the immediate option. It isn't a date. Avoid pressing for a promise.","这一次多半先不参加或不购买。next time 没给具体时间，别当成已经约好。"],"examples":[
      {"focus":"pass on lunch","scene":"cafe","lead":["Want to join us for lunch today?","今天和我们一起吃午饭吗？"],"zh":"下次吧。","full":["I'll pass on lunch today.","今天这顿午饭我先不参加了。"],"reply":["Sure, you're always welcome.","好，随时欢迎。"]},
      {"focus":"don't want to buy","scene":"electronics","lead":["Want to add a case to your order?","这单要加个保护壳吗？"],"zh":"下回再买吧。","full":["I don't want to buy the case today.","今天我先不买保护壳了。"],"reply":["Okay, just the phone then.","好，那就只买手机。"]}
    ]},
    {"id":"sure","line":"If you're sure.","note":["An offer is close to being accepted. Confirm the cost or inconvenience the other person may be worried about.","快要接受好意了，又怕给人添麻烦。可以回应对方可能顾虑的成本或不便。"],"examples":[
      {"focus":"pay","scene":"diner","lead":["Let me get the check this time.","这次我来买单吧。"],"zh":"那你要是真愿意的话。","full":["I'll let you pay if you're happy to cover it.","你愿意请的话，那就让你请吧。"],"reply":["Absolutely. It's your birthday.","当然，今天你生日呀。"]},
      {"focus":"the detour","scene":"airport","lead":["I can drive you home even though it's out of my way.","虽然要绕路，但我可以开车送你回家。"],"zh":"你确定不麻烦的话。","full":["I'll accept the ride if the detour is okay.","如果绕路不麻烦，我就搭你的车。"],"reply":["It's only ten extra minutes.","就多开十分钟。"]}
    ]},
    {"id":"much","line":"That's a bit much.","note":["A bit can soften a strong objection. Find the number, expectation or behavior the speaker is reacting to.","a bit 说得轻，意见可能不小。先找对方嫌贵、嫌多还是觉得要求过分。"],"examples":[
      {"focus":"price","scene":"mechanic","lead":["The detailing package alone is four hundred dollars.","光精洗套餐就要四百美元。"],"zh":"有点贵了。","full":["That price is more than I want to pay.","这个价格超过我的预算了。"],"reply":["Would you like a quote for just the basic wash?","要不要看看基础洗车的报价？"]},
      {"focus":"asking too much","scene":"office","lead":["Can the team work both days this weekend for free?","这个周末能让大家两天都无偿加班吗？"],"zh":"这要求有点过了。","full":["I think that's asking too much of the team.","我觉得这对大家要求太高了。"],"reply":["Let's revisit the deadline instead.","那我们再商量一下截止日期吧。"]}
    ]},
    {"id":"for-now","line":"For now.","note":["This sets a time limit without an end date. Ask what would trigger a change if it matters.","目前如此，没说持续多久。遇到重要安排，可以问下一步以什么为准。"],"examples":[
      {"focus":"at the moment","scene":"immigration","lead":["Is the hotel your only address during this trip?","这趟行程你只住这家酒店吗？"],"zh":"目前是的。","full":["That's my only address at the moment.","我目前只有这一个住址。"],"reply":["Do you have any other stays planned?","后面还有别的住宿计划吗？"]},
      {"focus":"for the time being","scene":"office","lead":["Are we keeping the old software?","我们还留着旧软件吗？"],"zh":"暂时留着。","full":["We'll keep the old software for the time being.","我们暂时会保留旧软件。"],"reply":["When should we review that decision?","什么时候再讨论要不要留？"]}
    ]},
    {"id":"guess","line":"I guess.","note":["This can be reluctant consent or an uncertain estimate. Get clearer agreement before making a decision for someone.","被问意见时可能很勉强，被问事实时可能不确定。替别人做决定前，给对方改口的机会。"],"examples":[
      {"focus":"not my first choice","scene":"cinema","lead":["Is the front row okay? It's all that's left.","第一排可以吗？只剩那儿了。"],"zh":"也行吧。","full":["I'd accept the front row, but it's not my first choice.","第一排我能接受，不过不是首选。"],"reply":["Would you rather see a later showing?","你是不是更想看晚一场的？"]},
      {"focus":"not sure","scene":"subway","lead":["Is this the last train tonight?","这是今晚的末班车吗？"],"zh":"我猜是吧。","full":["I think it's the last train, but I'm not sure.","我觉得是末班车，但不肯定。"],"reply":["Let's check the schedule.","咱们看一下时刻表。"]}
    ]},
    {"id":"leave","line":"Let's leave it there.","note":["There can be a physical place or the point reached in a discussion. Look for a concrete object first.","there 可能指眼前的位置，也可能指谈话进行到的地方。先看 it 有没有实物指代。"],"examples":[
      {"focus":"by the window","scene":"moving","lead":["Should we move the table away from the window?","要把桌子从窗边挪走吗？"],"zh":"就放那儿吧。","full":["Let's keep the table by the window.","就把桌子留在窗边吧。"],"reply":["Okay, I'll unpack the chairs.","好，我去拆椅子的包装。"]},
      {"focus":"wrap up","scene":"interview","lead":["We have two minutes left. Should I explain my last project too?","还剩两分钟，要不要再讲讲我上个项目？"],"zh":"咱们就到这儿吧。","full":["Let's wrap up the interview here.","我们今天的面试就谈到这里吧。"],"reply":["Thanks for your time. It was good meeting you.","谢谢您抽时间，很高兴认识您。"]}
    ]},
  ]},
];
