// Each pair contrasts two displays. Read the spelled-out forms, never the raw digits. Panorama points are one-based.
const numberTopics = [
  {"id":"prices","title":["Prices","日常价格"],"pairs":[
    {"id":"prices/cents","title":["Five or fifty?","五美分还是五十美分"],"note":["Listen for oh five versus fifty after the dollars. To be clear, say four dollars and five cents.","美元和美分分开听。五美分可读 oh five，五十美分读 fifty。怕听错就展开说 four dollars and five cents。"],"examples":[
      {"scene":"cafe","point":1,"xy":[496,690],"anchor":["latte","拿铁"],"display":"$4.05","spoken":"four oh five","lead":["How much for the latte?","拿铁多少钱？"],"reply":["That'll be *four oh five*.","一共 $4.05。"]},
      {"scene":"bakery","point":8,"xy":[1312,496],"anchor":["bagel","贝果"],"display":"$4.50","spoken":"four fifty","lead":["How much for both bagels?","两个贝果多少钱？"],"reply":["They're *four fifty* together.","两个一共 $4.50。"]}
    ]},
    {"id":"prices/change","title":["Under a dollar","不到一美元"],"note":["Below a dollar, the number often goes straight before cents. One cent is singular.","不足一美元常直接报美分。1 美分是 one cent，多于 1 用 cents。"],"examples":[
      {"scene":"post","point":1,"xy":[1004,780],"anchor":["stamp","邮票"],"display":"$0.85","spoken":"eighty-five cents","lead":["What's the price on that old stamp?","那张老邮票面值多少？"],"reply":["It says *eighty-five cents*.","上面写着 $0.85。"]},
      {"scene":"market","point":68,"xy":[1583,741],"anchor":["paper bag","纸袋"],"display":"$0.15","spoken":"fifteen cents","lead":["Is the bag free?","袋子免费吗？"],"reply":["No, it's *fifteen cents*.","不免费，一个 $0.15。"]}
    ]},
    {"id":"prices/bucks","title":["Bucks and change","口语里的块和零钱"],"note":["A buck is one dollar. A buck fifty means a dollar and fifty cents in this setting.","buck 口语里是一美元。a buck fifty 是一美元五十美分。只说 a buck 就是一美元。"],"examples":[
      {"scene":"convenience","point":12,"xy":[391,314],"anchor":["coffee","咖啡"],"display":"$1.50","spoken":"a buck fifty","lead":["How much for a refill?","续杯多少钱？"],"reply":["Just *a buck fifty*.","只要 $1.50。"]},
      {"scene":"street","point":39,"xy":[1705,683],"anchor":["hot dog cart","热狗餐车"],"display":"$3","spoken":"three bucks","lead":["What do I owe you for the hot dog?","热狗多少钱？"],"reply":["*Three bucks* even.","正好 $3。"]}
    ]},
    {"id":"prices/teens","title":["Thirteen or thirty?","十三和三十"],"note":["Listen to the end of thirteen and thirty. Stress can shift in a sentence. Repeat the digits to confirm.","听清结尾 teen 和 ty，句子里的重音会变。没听准时可以复述 one three 或 three zero。"],"examples":[
      {"scene":"cinema","point":5,"xy":[188,388],"anchor":["ticket","票"],"display":"$13","spoken":"thirteen dollars","lead":["How much is one ticket?","一张票多少钱？"],"reply":["It's *thirteen dollars*.","票价 $13。"]},
      {"scene":"parking","point":82,"xy":[169,664],"anchor":["pay for parking","付停车费"],"display":"$30","spoken":"thirty dollars","lead":["What's the daily rate?","停一天多少钱？"],"reply":["It's *thirty dollars* a day.","每天 $30。"]}
    ]},
    {"id":"prices/ninety","title":["Nineteen or ninety?","十九与九十"],"note":["A fast price can skip dollars and cents. First pick out the dollar amount, then the last two digits.","快速报价常把美元和美分的单位都省掉。先听前面的整美元，再听后两位。"],"examples":[
      {"scene":"clothing","point":31,"xy":[218,340],"anchor":["price tag","价签"],"display":"$19.99","spoken":"nineteen ninety-nine","lead":["How much is this shirt?","这件衬衫多少钱？"],"reply":["It's *nineteen ninety-nine* before tax.","税前 $19.99。"]},
      {"scene":"electronics","point":41,"xy":[520,595],"anchor":["headphones","头戴式耳机"],"display":"$90.99","spoken":"ninety dollars and ninety-nine cents","lead":["Did the headphones cost less than a hundred?","耳机不到一百美元吗？"],"reply":["Yes, I paid *ninety dollars and ninety-nine cents*.","对，我付了 $90.99。"]}
    ]},
    {"id":"prices/each","title":["Each or per pound?","按个还是按磅"],"note":["Each gives a price for one item. A pound tells you the weight used for pricing.","each 是每个，a pound 是每磅。同一个价签，计价单位可能完全不同。"],"examples":[
      {"scene":"farmers","point":1,"xy":[99,561],"anchor":["zucchini","西葫芦"],"display":"$1.25 each","spoken":"a dollar twenty-five each","lead":["Are the zucchini sold by weight?","西葫芦按重量卖吗？"],"reply":["No, they're *a dollar twenty-five each*.","不是，每个一美元二十五美分。"]},
      {"scene":"market","point":1,"xy":[199,599],"anchor":["broccoli","西兰花"],"display":"$2.49/lb","spoken":"two forty-nine a pound","lead":["How much is broccoli today?","今天西兰花多少钱？"],"reply":["It's *two forty-nine a pound*.","今天每磅两美元四十九美分。"]}
    ]},
    {"id":"prices/rate","title":["Per hour or per night?","按小时与按晚"],"note":["In prices, an hour and a night mean per hour and per night. Two twenty here means two hundred twenty dollars.","an hour 表示每小时，a night 表示每晚。酒店说 two twenty 可能有歧义，可以直接问 Two hundred twenty dollars?"],"examples":[
      {"scene":"mechanic","point":70,"xy":[1170,399],"anchor":["labor cost","工时费"],"display":"$120/hr","spoken":"a hundred twenty dollars an hour","lead":["How much do you charge for labor?","工时费怎么收？"],"reply":["Our rate is *a hundred twenty dollars an hour*.","工时费每小时一百二十美元。"]},
      {"scene":"hotel","point":3,"xy":[1516,440],"anchor":["front desk","酒店前台"],"display":"$220/night","spoken":"two hundred twenty dollars a night","lead":["How much is the larger room?","大房间多少钱？"],"reply":["It's *two hundred twenty dollars a night*.","每晚两百二十美元。"]}
    ]},
    {"id":"prices/hundreds","title":["Hundreds and thousands","大额报价"],"note":["Twelve hundred means one thousand two hundred. For larger totals, you can always say thousand explicitly.","twelve hundred 就是一千二百。怕听错大额数字，可以把 thousand 和 hundred 完整说出来。"],"examples":[
      {"scene":"realty","point":6,"xy":[240,200],"anchor":["agent","经纪人"],"display":"$1,200","spoken":"twelve hundred dollars","lead":["How much is the deposit?","押金多少？"],"reply":["It's *twelve hundred dollars*.","押金 $1,200。"]},
      {"scene":"furniture","point":1,"xy":[485,441],"anchor":["sofa","沙发"],"display":"$1,250","spoken":"one thousand two hundred fifty dollars","lead":["Does that price include delivery?","报价含配送吗？"],"reply":["Yes, it's *one thousand two hundred fifty dollars* delivered.","对，送到家一共 $1,250。"]}
    ]},
  ]},
  {"id":"deals","title":["Discounts","折扣促销"],"pairs":[
    {"id":"deals/off","title":["Percent off","减掉几成"],"note":["Off tells you what comes off the marked price. Twenty percent off leaves eighty percent to pay before tax.","off 说减掉多少。20% off 是减两成，即八折。80% off 是减八成，即两折。"],"examples":[
      {"scene":"mall","point":21,"xy":[164,334],"anchor":["sale sign","促销牌"],"display":"20% off","spoken":"twenty percent off","lead":["Is the sale storewide?","全店都打折吗？"],"reply":["Everything is *twenty percent off*.","全店八折。"]},
      {"scene":"clothing","point":71,"xy":[1404,97],"anchor":["sale sign","促销牌"],"display":"80% off","spoken":"eighty percent off","lead":["Are those clearance tags right?","清仓标签没贴错吧？"],"reply":["Yes, these coats are *eighty percent off*.","没错，这些大衣打两折。"]}
    ]},
    {"id":"deals/flat","title":["Dollars or percent?","减钱还是打折"],"note":["Listen for dollars or percent. On a forty-dollar item, ten dollars off leaves thirty. Ten percent off leaves thirty-six.","原价四十美元，减十美元付三十，减百分之十付三十六。听到 ten 还得接着听单位。"],"examples":[
      {"scene":"shoes","point":91,"xy":[673,253],"anchor":["compare prices","比价"],"display":"$10 off","spoken":"ten dollars off","lead":["What does this coupon give me?","这张券能优惠多少？"],"reply":["You get *ten dollars off*.","能减十美元。"]},
      {"scene":"bookstore","point":86,"xy":[340,518],"anchor":["buy a used book","买二手书"],"display":"10% off","spoken":"ten percent off","lead":["Is there a student discount?","有学生优惠吗？"],"reply":["Students get *ten percent off* with an ID.","凭学生证打九折。"]}
    ]},
    {"id":"deals/multiple","title":["Two for five","几件一共多少钱"],"note":["Two for five is five dollars for the pair. Ask if you need to buy both to get the price.","two for five 是两件合计五美元。只买一个是否也享受优惠，可以问 Do I have to buy two?"],"examples":[
      {"scene":"convenience","point":33,"xy":[865,369],"anchor":["chips","薯片"],"display":"2 for $5","spoken":"two for five dollars","lead":["How much for two bags of chips?","两袋薯片多少钱？"],"reply":["They're *two for five dollars*.","两袋五美元。"]},
      {"scene":"market","point":70,"xy":[1272,665],"anchor":["milk","牛奶"],"display":"3 for $5","spoken":"three for five dollars","lead":["What's the deal on these little cartons?","这些小盒装怎么卖？"],"reply":["It's *three for five dollars*.","三盒五美元。"]}
    ]},
    {"id":"deals/second","title":["Second item","第二件优惠"],"note":["Half off the second item applies to that item alone. For two equal prices, the first deal saves a quarter overall.","第二件半价只减第二件的一半。买两件同价商品时，合起来相当于七五折。"],"examples":[
      {"scene":"clothing","point":73,"xy":[1510,73],"anchor":["sale price","折后价"],"display":"2nd item 50% off","spoken":"the second item is half off","lead":["Are both shirts half price?","两件衬衫都半价吗？"],"reply":["No, *the second item is half off*.","不是，第二件半价。"]},
      {"scene":"shoes","point":54,"xy":[933,539],"anchor":["shoebox","鞋盒"],"display":"Buy 1, get 1 free","spoken":"buy one, get one free","lead":["How does the two-pair deal work?","买两双有什么优惠？"],"reply":["It's *buy one, get one free* on these styles.","这些款式买一送一。"]}
    ]},
    {"id":"deals/minimum","title":["Spend and save","满减门槛"],"note":["On means the purchase qualifies at the stated total. Or more includes the threshold. Check the coupon terms.","先听减多少，再听消费门槛。or more 包含这个金额本身，具体按这张券的条件。"],"examples":[
      {"scene":"mall","point":43,"xy":[754,784],"anchor":["shopping bag","购物袋"],"display":"$5 off $30","spoken":"five dollars off thirty","lead":["Which coupon can I use on a thirty-dollar order?","买三十美元能用哪张券？"],"reply":["This one gives you *five dollars off thirty*.","这张满三十减五。"]},
      {"scene":"electronics","point":25,"xy":[1676,155],"anchor":["phone case","手机壳"],"display":"$15 off $50+","spoken":"fifteen dollars off fifty or more","lead":["What if my order comes to fifty?","刚好买五十美元呢？"],"reply":["You get *fifteen dollars off fifty or more*.","满五十减十五。"]}
    ]},
    {"id":"deals/up-to","title":["Up to","最高优惠"],"note":["Up to gives a maximum. At least gives a minimum. A sign on the window may cover only selected items.","up to 说上限，at least 说下限。最高减五成，并不保证每件都半价。"],"examples":[
      {"scene":"mall","point":24,"xy":[151,466],"anchor":["shop window","商店橱窗"],"display":"Up to 50% off","spoken":"up to fifty percent off","lead":["Is everything half price?","全部半价吗？"],"reply":["The sign says *up to fifty percent off*.","牌子上说最高减五成。"]},
      {"scene":"furniture","point":2,"xy":[98,596],"anchor":["reading chair","阅读椅"],"display":"At least 15% off","spoken":"at least fifteen percent off","lead":["How much can I save on these chairs?","这些椅子能省多少？"],"reply":["They're all *at least fifteen percent off*.","每款至少减百分之十五。"]}
    ]},
    {"id":"deals/before","title":["Was and now","原价与现价"],"note":["Was gives the old price. Now gives the selling price. Down to gives the result, down by gives the reduction.","was 是原价，now 是现价。down to 指降到多少钱，down by 指降了多少钱。"],"examples":[
      {"scene":"clothing","point":2,"xy":[211,382],"anchor":["jacket","夹克"],"display":"$60 → $45","spoken":"sixty dollars down to forty-five","lead":["What's the jacket marked down to?","夹克降到多少了？"],"reply":["It went from *sixty dollars down to forty-five*.","从六十美元降到四十五。"]},
      {"scene":"electronics","point":7,"xy":[327,764],"anchor":["keyboard","键盘"],"display":"$60 → $40","spoken":"sixty dollars down to forty","lead":["What happened to the keyboard price?","键盘降了多少？"],"reply":["It went from *sixty dollars down to forty*.","从六十美元降到四十。"]}
    ]},
    {"id":"deals/member","title":["Discounted or free?","半价和免费"],"note":["Half price is fifty percent of the usual price. A full refund or free entry involves the entire amount.","half price 付原来的一半，free admission 是免门票。不要把减百分之百和付百分之百混在一起。"],"examples":[
      {"scene":"museum","point":10,"xy":[1322,184],"anchor":["gallery","展馆"],"display":"50% off","spoken":"half price","lead":["What do students pay today?","学生今天多少钱？"],"reply":["Admission is *half price*.","门票半价。"]},
      {"scene":"zoo","point":61,"xy":[1176,740],"anchor":["zoo map","动物园地图"],"display":"100% off","spoken":"a hundred percent off","lead":["How much does this pass save us?","这张通行证能省多少？"],"reply":["It gives us *a hundred percent off* admission.","它把门票费用全免了。"]}
    ]},
  ]},
  {"id":"payments","title":["Payments","付款账单"],"pairs":[
    {"id":"payments/change","title":["Change due","应找零钱"],"note":["Change after a purchase is the money you get back. A quarter is twenty-five cents.","change 是找回的钱。quarter 是二十五美分，三个 quarter 就是七十五美分。"],"examples":[
      {"scene":"market","point":65,"xy":[1667,467],"anchor":["cashier","收银员"],"display":"$0.75","spoken":"seventy-five cents","lead":["How much change do I get?","该找我多少钱？"],"reply":["You get *seventy-five cents* back.","找您七十五美分。"]},
      {"scene":"laundromat","point":68,"xy":[716,791],"anchor":["quarter","二十五美分硬币"],"display":"$0.25","spoken":"a quarter","lead":["How much more do I need?","我还差多少钱？"],"reply":["Just *a quarter*.","只差二十五美分。"]}
    ]},
    {"id":"payments/tax","title":["Before or after tax?","税前与税后"],"note":["Subtotal is an intermediate sum. The total here includes tax. The tax in this example is illustrative.","subtotal 是小计，total 在这里指含税总额。例子里的税额只用于听数练习。"],"examples":[
      {"scene":"diner","point":21,"xy":[1396,778],"anchor":["check","账单"],"display":"$18.00","spoken":"eighteen dollars","lead":["What's the subtotal?","小计多少？"],"reply":["It's *eighteen dollars* before tax.","税前 $18.00。"]},
      {"scene":"fastfood","point":85,"xy":[553,53],"anchor":["order a combo","点套餐"],"display":"$18.90","spoken":"eighteen ninety","lead":["What do I actually owe?","我一共要付多少？"],"reply":["Your total is *eighteen ninety* with tax.","含税共 $18.90。"]}
    ]},
    {"id":"payments/tip","title":["Tip amount","小费金额"],"note":["Listen for the difference between the amount added and the final total. These are sample amounts, not a tipping rule.","听清说的是加了多少钱，还是加完后的总额。这里是账单示例，金额不代表小费标准。"],"examples":[
      {"scene":"bistro","point":99,"xy":[1531,791],"anchor":["leave a tip","留小费"],"display":"$6.00","spoken":"six dollars","lead":["How much did you leave as a tip?","你留了多少小费？"],"reply":["I left *six dollars*.","我留了 $6.00。"]},
      {"scene":"diner","point":88,"xy":[1371,746],"anchor":["leave a tip","留小费"],"display":"$6.60","spoken":"six sixty","lead":["What did you put on the tip line?","小费栏填了多少？"],"reply":["I wrote *six sixty*.","我填了 $6.60。"]}
    ]},
    {"id":"payments/split","title":["Split the bill","分账和每人金额"],"note":["Each, a person and apiece all point to an individual share. In all gives the total.","each、a person、apiece 都是每人的份额。in all 说总计。"],"examples":[
      {"scene":"bistro","point":98,"xy":[1573,758],"anchor":["split the check","分账"],"display":"$24 each","spoken":"twenty-four dollars each","lead":["If we split it evenly, what's my share?","平摊的话我付多少？"],"reply":["It's *twenty-four dollars each*.","每人二十四美元。"]},
      {"scene":"pizza","point":85,"xy":[1110,582],"anchor":["order a large pizza","点大号披萨"],"display":"$48 total","spoken":"forty-eight dollars in all","lead":["What's the whole order come to?","整单多少钱？"],"reply":["That's *forty-eight dollars in all*.","总共四十八美元。"]}
    ]},
    {"id":"payments/balance","title":["Account balance","余额里的零"],"note":["Say the dollars first. Read the cents after and. Pay attention to five versus fifty at the end.","余额先报整美元，再报美分。末尾 five cents 和 fifty cents 差四十五美分。"],"examples":[
      {"scene":"bank","point":83,"xy":[350,236],"anchor":["check your balance","查询余额"],"display":"$305.05","spoken":"three hundred five dollars and five cents","lead":["What's left in checking?","支票账户还剩多少？"],"reply":["The balance is *three hundred five dollars and five cents*.","余额是 $305.05。"]},
      {"scene":"office","point":8,"xy":[437,529],"anchor":["laptop","笔记本电脑"],"display":"$305.50","spoken":"three hundred five dollars and fifty cents","lead":["What does the statement show?","对账单上是多少？"],"reply":["It shows *three hundred five dollars and fifty cents*.","显示 $305.50。"]}
    ]},
    {"id":"payments/last-four","title":["Last four digits","卡号末四位"],"note":["Read these as digits and preserve the initial zero. The examples use fictitious endings only.","末四位逐个读，开头的零也要读。这里只用虚构尾号练习，不用自己的卡号。"],"examples":[
      {"scene":"rental","point":6,"xy":[348,508],"anchor":["rental counter","租车柜台"],"display":"0428","spoken":"zero four two eight","lead":["Which card did you use?","你用的是哪张卡？"],"reply":["The one ending in *zero four two eight*.","尾号 0428 那张。"]},
      {"scene":"hotel","point":3,"xy":[1516,440],"anchor":["front desk","酒店前台"],"display":"0482","spoken":"zero four eight two","lead":["Which card gets the refund?","退款退到哪张卡？"],"reply":["The card ending in *zero four eight two*.","退到尾号 0482 的卡。"]}
    ]},
    {"id":"payments/withdraw","title":["Cash amounts","取款金额"],"note":["Two hundred is two followed by two zeros. Two thousand has one more zero. Repeat the unit if needed.","two hundred 后面两个零，two thousand 是三个零。复述时把 hundred 或 thousand 也说完整。"],"examples":[
      {"scene":"bank","point":81,"xy":[326,308],"anchor":["withdraw cash","提取现金"],"display":"$200","spoken":"two hundred dollars","lead":["How much would you like in cash?","要取多少现金？"],"reply":["I'd like *two hundred dollars*, please.","麻烦取 $200。"]},
      {"scene":"bank","point":46,"xy":[590,718],"anchor":["deposit slip","存款单"],"display":"$2,000","spoken":"two thousand dollars","lead":["How much is this deposit?","这笔存款是多少？"],"reply":["It's *two thousand dollars*.","是 $2,000。"]}
    ]},
    {"id":"payments/rate","title":["Monthly or yearly?","按月与按年"],"note":["Listen through the final word. A month and a year describe different billing periods.","听完数字还要听完周期。a month 按月，a year 按年。示例是两份不同的报价。"],"examples":[
      {"scene":"gym","point":79,"xy":[1061,178],"anchor":["personal trainer","私人教练"],"display":"$29/mo","spoken":"twenty-nine dollars a month","lead":["How much is the basic plan?","基础会员多少钱？"],"reply":["It's *twenty-nine dollars a month*.","每月二十九美元。"]},
      {"scene":"community","point":7,"xy":[266,394],"anchor":["registration desk","报名处"],"display":"$290/yr","spoken":"two hundred ninety dollars a year","lead":["What's the family membership?","家庭会员怎么收费？"],"reply":["That's *two hundred ninety dollars a year*.","每年二百九十美元。"]}
    ]},
  ]},
  {"id":"dates","title":["Dates","美式日期"],"pairs":[
    {"id":"dates/order","title":["Month first","先月后日"],"note":["In a US month/day date, read the first number as the month. Say the month out loud to avoid confusion.","美式月/日格式先月后日。03/04 是三月四日，04/03 是四月三日。跨国沟通最好把月份说出来。"],"examples":[
      {"scene":"clinic","point":34,"xy":[630,197],"anchor":["calendar","日历"],"display":"03/04","spoken":"March fourth","lead":["Is my appointment in April?","我的预约在四月吗？"],"reply":["No, it's *March fourth*.","不是，是三月四日。"]},
      {"scene":"dental","point":96,"xy":[1467,206],"anchor":["book a cleaning","预约洗牙"],"display":"04/03","spoken":"April third","lead":["When can you fit me in?","什么时候有空档？"],"reply":["How about *April third*?","四月三日行吗？"]}
    ]},
    {"id":"dates/first","title":["First or eleventh?","一号与十一号"],"note":["Read a calendar day with an ordinal. First and eleventh have different beginnings.","日期用序数词。一号 first，十一号 eleventh。数字前的零不用读。"],"examples":[
      {"scene":"office","point":25,"xy":[1511,557],"anchor":["desk calendar","台历"],"display":"05/01","spoken":"May first","lead":["When does the new schedule start?","新排班什么时候开始？"],"reply":["It starts *May first*.","五月一日开始。"]},
      {"scene":"study","point":8,"xy":[1198,546],"anchor":["desk calendar","台历"],"display":"05/11","spoken":"May eleventh","lead":["When do I turn this in?","这个什么时候交？"],"reply":["It's due *May eleventh*.","五月十一日到期。"]}
    ]},
    {"id":"dates/teen","title":["Twelfth or twentieth?","十二号和二十号"],"note":["Twelve becomes twelfth. Twenty becomes twentieth. Say the whole ending when confirming.","十二号是 twelfth，二十号是 twentieth。听不准时用月份加完整日期复述。"],"examples":[
      {"scene":"hotel","point":81,"xy":[1505,379],"anchor":["check in","办理入住"],"display":"06/12","spoken":"June twelfth","lead":["When are you checking in?","您哪天入住？"],"reply":["We arrive on *June twelfth*.","六月十二日到。"]},
      {"scene":"rental","point":100,"xy":[1094,290],"anchor":["return the car","还车"],"display":"06/20","spoken":"June twentieth","lead":["What's the return date?","哪天还车？"],"reply":["I'll bring it back on *June twentieth*.","六月二十日还。"]}
    ]},
    {"id":"dates/last","title":["Only the last part changes","二十一号和二十二号"],"note":["In twenty-first and twenty-second, only the last part is ordinal. Keep twenty unchanged.","二十一、二十二这样的日期，只有末尾变成序数词。别把前面的 twenty 也改掉。"],"examples":[
      {"scene":"campus","point":6,"xy":[902,161],"anchor":["clock tower","钟楼"],"display":"08/21","spoken":"August twenty-first","lead":["When's orientation?","迎新是哪天？"],"reply":["It's on *August twenty-first*.","八月二十一日。"]},
      {"scene":"dorm","point":1,"xy":[1587,487],"anchor":["twin bed","单人床"],"display":"08/22","spoken":"August twenty-second","lead":["When can we move in?","哪天能搬进宿舍？"],"reply":["Move-in day is *August twenty-second*.","八月二十二日搬入。"]}
    ]},
    {"id":"dates/full","title":["A full US date","带年份的日期"],"note":["Say the month, day and year in that order. Separate the year with a small pause.","完整日期可以按月、日、年读。年份前稍停顿。年份二〇二七常读 twenty twenty-seven。"],"examples":[
      {"scene":"imaging","point":74,"xy":[1537,603],"anchor":["appointment date","预约日期"],"display":"09/03/2027","spoken":"September third, twenty twenty-seven","lead":["Can you read back the date?","能复述一下日期吗？"],"reply":["I have *September third, twenty twenty-seven*.","我记的是二〇二七年九月三日。"]},
      {"scene":"conference","point":8,"xy":[449,777],"anchor":["schedule","日程安排"],"display":"09/13/2027","spoken":"September thirteenth, twenty twenty-seven","lead":["When's the keynote?","主旨报告是哪天？"],"reply":["It's scheduled for *September thirteenth, twenty twenty-seven*.","定在二〇二七年九月十三日。"]}
    ]},
    {"id":"dates/range","title":["Check-in to checkout","日期区间"],"note":["Read the month once if it stays the same. For hotels, confirm whether the last date is checkout or another night.","同月可以只说一次月份。酒店预订要再确认最后一天是退房日期，还是还要住一晚。"],"examples":[
      {"scene":"hotel","point":86,"xy":[1276,322],"anchor":["check out","退房"],"display":"10/06–10/09","spoken":"October sixth to the ninth","lead":["What dates do you need?","要订哪几天？"],"reply":["*October sixth to the ninth*, checking out on the ninth.","十月六日到九日，九号退房。"]},
      {"scene":"camping","point":27,"xy":[474,462],"anchor":["dome tent","圆顶帐篷"],"display":"10/06–10/10","spoken":"October sixth through the tenth","lead":["Which days will the group be here?","队伍哪几天在营地？"],"reply":["We'll be here *October sixth through the tenth*.","十月六日至十日，十日也在。"]}
    ]},
    {"id":"dates/deadline","title":["A day in context","只说几号"],"note":["If the month is already clear, the plus an ordinal can stand alone. By and on change the timing.","已经知道月份时可以只说 the 加序数词。by 是最迟，on 指当天。"],"examples":[
      {"scene":"library","point":82,"xy":[391,537],"anchor":["return a book","还书"],"display":"15th","spoken":"the fifteenth","lead":["When do these books go back?","这些书什么时候还？"],"reply":["Return them by *the fifteenth*.","最迟十五号还。"]},
      {"scene":"community","point":2,"xy":[228,98],"anchor":["class schedule","课程表"],"display":"25th","spoken":"the twenty-fifth","lead":["Which day is the class?","课程在哪天？"],"reply":["It meets on *the twenty-fifth*.","二十五号上课。"]}
    ]},
    {"id":"dates/expiry","title":["Month and year","卡面有效期"],"note":["A card field labeled MM/YY uses month and year. A field labeled MM/DD uses month and day. Check the label first.","MM/YY 表示月和年，MM/DD 表示月和日。先看字段，不能只看斜杠。这里只用虚构日期。"],"examples":[
      {"scene":"bank","point":43,"xy":[745,778],"anchor":["credit card","信用卡"],"display":"07/29","spoken":"July twenty twenty-nine","lead":["What's the expiration month and year on the sample card?","样卡上写的到期年月是什么？"],"reply":["It says *July twenty twenty-nine*.","写的是二〇二九年七月。"]},
      {"scene":"dmv","point":65,"xy":[796,812],"anchor":["driver's license","驾驶证"],"display":"07/30","spoken":"July thirtieth","lead":["What's the month and day on this form?","表上的月和日是什么？"],"reply":["It says *July thirtieth*.","写的是七月三十日。"]}
    ]},
  ]},
  {"id":"years","title":["Years","年份序数"],"pairs":[
    {"id":"years/century","title":["Two groups","年份分两段"],"note":["For many four-digit years, read the first pair and then the second. The order matters.","很多四位年份可以前两位、后两位分开说。先听哪一百年，再听具体哪一年。"],"examples":[
      {"scene":"museum","point":10,"xy":[1322,184],"anchor":["gallery","展馆"],"display":"1984","spoken":"nineteen eighty-four","lead":["When did this gallery open?","展厅哪年开的？"],"reply":["It opened in *nineteen eighty-four*.","1984 年开放。"]},
      {"scene":"bookstore","point":7,"xy":[459,466],"anchor":["edition","版本"],"display":"1948","spoken":"nineteen forty-eight","lead":["When did the first edition come out?","第一版哪年出版？"],"reply":["It came out in *nineteen forty-eight*.","1948 年出版。"]}
    ]},
    {"id":"years/zero","title":["Oh inside a year","年份中间的零"],"note":["In nineteen oh six, oh marks the zero in the last pair. Nineteen sixty ends in sixty.","1906 的后两位是零六，读 oh six。1960 是 sixty，不要调换零的位置。"],"examples":[
      {"scene":"homes","point":3,"xy":[1140,146],"anchor":["roof","屋顶"],"display":"1906","spoken":"nineteen oh six","lead":["When was this house built?","这房子哪年建的？"],"reply":["Back in *nineteen oh six*.","早在 1906 年。"]},
      {"scene":"firehouse","point":1,"xy":[1465,106],"anchor":["fire station","消防站"],"display":"1960","spoken":"nineteen sixty","lead":["How old is the station?","消防站有多久了？"],"reply":["It dates back to *nineteen sixty*.","可以追溯到 1960 年。"]}
    ]},
    {"id":"years/millennium","title":["The early 2000s","二〇〇〇年代初"],"note":["For 2000 say two thousand. For 2005, two thousand five is common in the US.","2000 读 two thousand，2005 常读 two thousand five。年份不像电话号码那样逐个报零。"],"examples":[
      {"scene":"campus","point":1,"xy":[302,90],"anchor":["library","图书馆"],"display":"2000","spoken":"two thousand","lead":["When was the library renovated?","图书馆哪年翻修？"],"reply":["In *two thousand*.","2000 年。"]},
      {"scene":"factory","point":17,"xy":[867,273],"anchor":["assembly line","装配线"],"display":"2005","spoken":"two thousand five","lead":["When did this line start running?","生产线哪年投用？"],"reply":["It started in *two thousand five*.","2005 年投用。"]}
    ]},
    {"id":"years/modern","title":["Two ways to say a year","二〇一〇年以后"],"note":["Twenty ten and two thousand ten can name the same year. Listen carefully to the last two digits.","2010 可读 twenty ten，也可读 two thousand ten。2020 常读 twenty twenty。"],"examples":[
      {"scene":"office","point":8,"xy":[437,529],"anchor":["laptop","笔记本电脑"],"display":"2010","spoken":"twenty ten","lead":["When did the firm start?","公司哪年成立？"],"reply":["We started in *twenty ten*.","2010 年成立。"]},
      {"scene":"lab","point":1,"xy":[206,364],"anchor":["oscilloscope","示波器"],"display":"2020","spoken":"twenty twenty","lead":["When did you get that scope?","那台示波器哪年买的？"],"reply":["We got it in *twenty twenty*.","我们 2020 年买的。"]}
    ]},
    {"id":"years/decade","title":["Decades","说年代"],"note":["The eighties and the nineties usually rely on shared context. Add nineteen for clarity.","the eighties、the nineties 要看上下文。要说清楚是二十世纪，就加 nineteen。"],"examples":[
      {"scene":"cinema","point":41,"xy":[450,304],"anchor":["movie poster","电影海报"],"display":"1980s","spoken":"the nineteen eighties","lead":["When is the movie set?","电影背景是什么年代？"],"reply":["It's set in *the nineteen eighties*.","背景是二十世纪八十年代。"]},
      {"scene":"concert","point":6,"xy":[810,288],"anchor":["electric guitar","电吉他"],"display":"1990s","spoken":"the nineteen nineties","lead":["When was that guitar made?","那把吉他是什么时候造的？"],"reply":["Sometime in *the nineteen nineties*.","大概在二十世纪九十年代。"]}
    ]},
    {"id":"years/grade","title":["Grades and years","年级与第几年"],"note":["A grade or a year of study often uses an ordinal. Fourth ends with th. First ends with st in writing.","说年级或第几年常用序数词。first 是第一，fourth 是第四。不要把 four 直接放在 year 前表达第四年。"],"examples":[
      {"scene":"kids","point":1,"xy":[327,191],"anchor":["bunk bed","上下铺"],"display":"1st grade","spoken":"first grade","lead":["What grade is he in?","他读几年级？"],"reply":["He's in *first grade*.","他上一年级。"]},
      {"scene":"classroom","point":63,"xy":[597,481],"anchor":["student","学生"],"display":"4th year","spoken":"fourth year","lead":["Are you new here?","你是新生吗？"],"reply":["No, it's my *fourth year* here.","不，我来这里第四年了。"]}
    ]},
    {"id":"years/rank","title":["Race results","比赛名次"],"note":["Use came in plus an ordinal for a finish. Second can also mean a unit of time elsewhere.","比赛中 came in second 是得第二名。second 也可以是时间单位“秒”，要看它在句中的位置。"],"examples":[
      {"scene":"stadium","point":5,"xy":[1275,540],"anchor":["finish line","终点线"],"display":"2nd","spoken":"second","lead":["How did your team do?","你们队成绩如何？"],"reply":["We came in *second*.","我们得了第二。"]},
      {"scene":"pool","point":34,"xy":[1258,524],"anchor":["swimmer","游泳者"],"display":"3rd","spoken":"third","lead":["Did you place in the race?","比赛拿到名次了吗？"],"reply":["Yes, I finished *third*.","拿了第三。"]}
    ]},
    {"id":"years/anniversary","title":["Anniversaries","周年纪念"],"note":["For a round number, change the final y to the sound in twentieth or thirtieth. A count of years uses twenty or thirty.","周年用序数词，持续了几年则用基数词。twenty years 是二十年，twentieth anniversary 是二十周年。"],"examples":[
      {"scene":"familymeal","point":1,"xy":[933,509],"anchor":["roast turkey","烤火鸡"],"display":"20th","spoken":"twentieth","lead":["Which anniversary are we celebrating?","这次庆祝几周年？"],"reply":["It's their *twentieth* anniversary.","他们的二十周年。"]},
      {"scene":"bistro","point":1,"xy":[807,767],"anchor":["steak","牛排"],"display":"30th","spoken":"thirtieth","lead":["Is there a special occasion?","今天有什么特别的事吗？"],"reply":["It's our *thirtieth* anniversary.","我们三十周年纪念日。"]}
    ]},
  ]},
  {"id":"time","title":["Time","时间钟点"],"pairs":[
    {"id":"time/clock","title":["Five or fifty minutes?","零五分与五十分"],"note":["For one-digit minutes use oh before the digit. Ten oh five and ten fifty are forty-five minutes apart.","个位分钟常在前面加 oh。ten oh five 是十点零五，ten fifty 是十点五十，差四十五分钟。"],"examples":[
      {"scene":"station","point":41,"xy":[1037,119],"anchor":["station clock","车站大钟"],"display":"10:05","spoken":"ten oh five","lead":["When's the next train?","下趟车几点？"],"reply":["At *ten oh five*.","十点零五分。"]},
      {"scene":"subway","point":3,"xy":[608,112],"anchor":["clock","时钟"],"display":"10:50","spoken":"ten fifty","lead":["When does the last train leave?","末班车几点发车？"],"reply":["It leaves at *ten fifty*.","10:50 发车。"]}
    ]},
    {"id":"time/quarter","title":["Quarter past and to","一刻钟的方向"],"note":["A quarter is fifteen minutes. Past counts from the hour. To counts back from the next hour.","一刻钟是十五分钟。past 从刚过的整点往后算，to 从下一个整点往前算。a quarter to nine 是八点四十五。"],"examples":[
      {"scene":"interview","point":72,"xy":[1657,51],"anchor":["wall clock","挂钟"],"display":"9:15","spoken":"a quarter past nine","lead":["What time is my interview?","面试几点？"],"reply":["It's at *a quarter past nine*.","九点十五分。"]},
      {"scene":"office","point":57,"xy":[1056,40],"anchor":["wall clock","挂钟"],"display":"8:45","spoken":"a quarter to nine","lead":["When should I be at my desk?","几点要到工位？"],"reply":["By *a quarter to nine*.","最迟八点四十五分。"]}
    ]},
    {"id":"time/half","title":["Half past","半点和整点"],"note":["Half past seven is seven thirty. Use o'clock for a full hour without minutes.","half past seven 是七点半。o'clock 用在整点，七点半不用再加 o'clock。"],"examples":[
      {"scene":"dorm","point":13,"xy":[110,788],"anchor":["alarm clock","闹钟"],"display":"7:30","spoken":"half past seven","lead":["When does your alarm go off?","闹钟几点响？"],"reply":["At *half past seven*.","七点半。"]},
      {"scene":"campus","point":7,"xy":[872,105],"anchor":["clock","时钟"],"display":"7:00","spoken":"seven o'clock","lead":["When does the hall open?","大厅几点开？"],"reply":["At *seven o'clock* sharp.","七点整。"]}
    ]},
    {"id":"time/ampm","title":["Morning or evening?","上午与下午"],"note":["Say the letters a.m. or p.m. Use either a.m. or in the morning.","a.m. 和 p.m. 按字母读。时间相同，上午和晚上差十二个小时。"],"examples":[
      {"scene":"gym","point":4,"xy":[1566,470],"anchor":["weight bench","举重凳"],"display":"6:30 a.m.","spoken":"six thirty a.m.","lead":["Is that an early class?","那是早课吗？"],"reply":["Yes, it starts at *six thirty a.m.*","对，早上六点半开始。"]},
      {"scene":"cinema","point":46,"xy":[1598,178],"anchor":["movie screen","电影银幕"],"display":"6:30 p.m.","spoken":"six thirty p.m.","lead":["When's the evening screening?","晚场几点？"],"reply":["It starts at *six thirty p.m.*","晚上六点半开始。"]}
    ]},
    {"id":"time/noon","title":["Noon and midnight","正午与午夜"],"note":["Digital clocks often show noon as 12 p.m. and midnight as 12 a.m. Say noon or midnight and confirm the date to avoid ambiguity.","钟表上常用 12 p.m. 表示正午，12 a.m. 表示午夜。为免误会，直接说 noon 或 midnight，跨天再确认日期。"],"examples":[
      {"scene":"hotel","point":86,"xy":[1276,322],"anchor":["check out","退房"],"display":"12:00 p.m.","spoken":"noon","lead":["What's checkout time?","几点退房？"],"reply":["Checkout is at *noon*.","中午十二点。"]},
      {"scene":"reception","point":8,"xy":[158,110],"anchor":["automatic door","自动门"],"display":"12:00 a.m.","spoken":"midnight","lead":["When do the doors lock?","门什么时候锁？"],"reply":["At *midnight*.","午夜十二点。"]}
    ]},
    {"id":"time/duration","title":["An hour and a half","时长和钟点"],"note":["An hour and a half is ninety minutes. One fifteen on the clock can mean a time of day. Listen for hour and minutes.","一小时半是九十分钟。表示时长常说 an hour and a half，钟点一点半才是 one thirty。"],"examples":[
      {"scene":"trail","point":48,"xy":[1076,488],"anchor":["hiking trail","徒步路线"],"display":"1 h 30 min","spoken":"an hour and a half","lead":["How long is the hike?","徒步要多久？"],"reply":["About *an hour and a half*.","大约一个半小时。"]},
      {"scene":"laundromat","point":1,"xy":[157,360],"anchor":["washing machine","洗衣机"],"display":"1 h 15 min","spoken":"an hour and fifteen minutes","lead":["How long is the wash cycle?","洗一次要多久？"],"reply":["It takes *an hour and fifteen minutes*.","一小时十五分钟。"]}
    ]},
    {"id":"time/military","title":["A 24-hour display","二十四小时制"],"note":["For times after 12:59, subtract twelve from the hour to get the p.m. reading. A display and a spoken time may use different systems.","二十四小时制从十三点起，小时减十二再说 p.m.。听写时按屏幕提示录入二十四小时制。"],"examples":[
      {"scene":"airport","point":1,"xy":[242,109],"anchor":["departures board","航班出发信息屏"],"display":"18:40","spoken":"six forty p.m.","lead":["What time do we land?","我们几点落地？"],"reply":["At *six forty p.m.*","傍晚六点四十。"]},
      {"scene":"hospital","point":1,"xy":[861,232],"anchor":["information desk","咨询台"],"display":"14:20","spoken":"two twenty p.m.","lead":["When does the desk reopen?","服务台几点重新开放？"],"reply":["At *two twenty p.m.*","下午两点二十。"]}
    ]},
    {"id":"time/window","title":["Time windows","起止时间"],"note":["Listen for from and to. If both times are in the same half of the day, speakers may say a.m. or p.m. only at the end.","from 和 to 分别引出开始和结束。两个时间都在下午时，说话人可能只在最后说一次 p.m.。"],"examples":[
      {"scene":"ward","point":53,"xy":[1563,65],"anchor":["visiting hours","探视时间"],"display":"2–4 p.m.","spoken":"two to four p.m.","lead":["When can I visit?","什么时候能探视？"],"reply":["Visiting hours are from *two to four p.m.*","下午两点到四点。"]},
      {"scene":"parcels","point":87,"xy":[772,256],"anchor":["ask about delivery time","询问时效"],"display":"2–5 p.m.","spoken":"two to five p.m.","lead":["What's my delivery window?","快递大概几点到？"],"reply":["Anywhere from *two to five p.m.*","下午两点到五点之间。"]}
    ]},
  ]},
  {"id":"phone","title":["Phone numbers","电话分机"],"pairs":[
    {"id":"phone/phone","title":["Three groups","三段报号码"],"note":["Listen in groups of three, three and four. These are fictional examples. Keep the order of the final digits.","美国十位号码常分成三、三、四位来报。这里用虚构号码练习，注意最后四位的顺序。"],"examples":[
      {"scene":"clinic","point":28,"xy":[810,408],"anchor":["desk phone","办公电话"],"display":"(212) 555-0148","spoken":"two one two, five five five, zero one four eight","lead":["What's the best callback number?","回拨哪个号码好？"],"reply":["You can reach me at *two one two, five five five, zero one four eight*.","打 (212) 555-0148 可以联系我。"]},
      {"scene":"salon","point":1,"xy":[326,109],"anchor":["barber","理发师"],"display":"(212) 555-0184","spoken":"two one two, five five five, zero one eight four","lead":["Can I get a number for the booking?","预约留个电话好吗？"],"reply":["Sure, it's *two one two, five five five, zero one eight four*.","可以，(212) 555-0184。"]}
    ]},
    {"id":"phone/zero","title":["Oh or zero?","零的两种读法"],"note":["Oh and zero can both stand for the digit 0. When repeating a number, zero clearly distinguishes the digit from a letter.","电话里的零可以读 oh 或 zero。复核含字母的编号时，说 zero 更清楚。"],"examples":[
      {"scene":"reception","point":29,"xy":[1234,576],"anchor":["desk phone","办公电话"],"display":"305","spoken":"three oh five","lead":["What was the area code?","刚才的区号是什么？"],"reply":["It's *three oh five*.","是 305。"]},
      {"scene":"office","point":48,"xy":[365,387],"anchor":["desk phone","办公电话"],"display":"350","spoken":"three five zero","lead":["Which extension did she give you?","她给你哪个分机号？"],"reply":["She said *three five zero*.","她说 350。"]}
    ]},
    {"id":"phone/extension","title":["Extension numbers","分机号"],"note":["Ext. stands for extension. With short codes, repeat every digit, including an initial zero.","ext. 是 extension，表示分机。听写时保留前面的零。"],"examples":[
      {"scene":"hospital","point":1,"xy":[861,232],"anchor":["information desk","咨询台"],"display":"ext. 021","spoken":"extension zero two one","lead":["How do I reach the desk?","怎么转到服务台？"],"reply":["Ask for *extension zero two one*.","请转分机021。"]},
      {"scene":"professor","point":1,"xy":[548,402],"anchor":["professor","教授"],"display":"ext. 201","spoken":"extension two zero one","lead":["Which extension is your office?","你办公室分机是多少？"],"reply":["Dial *extension two zero one*.","拨分机201。"]}
    ]},
    {"id":"phone/repeat","title":["Repeated digits","重复数字"],"note":["Listen for each occurrence of a repeated digit. You can ask, Was that two sevens?","连着两个七要记两次。可以追问 Was that two sevens? 这里练的是末四位。"],"examples":[
      {"scene":"dorm","point":53,"xy":[765,343],"anchor":["smartphone","智能手机"],"display":"0177","spoken":"zero one seven seven","lead":["What are the last four again?","最后四位再说一遍？"],"reply":["They're *zero one seven seven*.","是 0177。"]},
      {"scene":"hotel","point":17,"xy":[1615,570],"anchor":["desk phone","办公电话"],"display":"0117","spoken":"zero one one seven","lead":["Did I hear two sevens?","刚才是两个七吗？"],"reply":["No, it's *zero one one seven*.","不是，是 0117。"]}
    ]},
    {"id":"phone/country","title":["Plus one","国际号码"],"note":["For a number written with +1, say plus one and then the three groups. The plus sign is not another zero.","看到 +1 可以读 plus one，再按三段读。加号不当成零读。"],"examples":[
      {"scene":"meeting","point":17,"xy":[457,215],"anchor":["video call","视频通话"],"display":"+1 415-555-0126","spoken":"plus one, four one five, five five five, zero one two six","lead":["Can you include the country code?","能带上国家代码吗？"],"reply":["Sure, it's *plus one, four one five, five five five, zero one two six*.","好的，+1 415-555-0126。"]},
      {"scene":"study","point":48,"xy":[664,701],"anchor":["smartphone","智能手机"],"display":"+1 415-555-0162","spoken":"plus one, four one five, five five five, zero one six two","lead":["Which number should I save?","存哪个号码？"],"reply":["Save *plus one, four one five, five five five, zero one six two*.","存 +1 415-555-0162。"]}
    ]},
    {"id":"phone/hold","title":["Phone menu","语音菜单"],"note":["Press gives a button number. Hold for ten minutes gives a duration. Listen for the words after the action.","press 后是按键号码。hold 后常说要等多久。这里先练分清按键和分机。"],"examples":[
      {"scene":"pharmacy","point":20,"xy":[1221,321],"anchor":["pickup counter","取药柜台"],"display":"Press 1","spoken":"press one","lead":["How do I reach the pickup desk?","怎么转取药柜台？"],"reply":["The menu says to *press one*.","语音提示按一。"]},
      {"scene":"emergency","point":42,"xy":[1289,308],"anchor":["nurse","护士"],"display":"ext. 10","spoken":"extension one zero","lead":["Which extension is on the staff list?","员工表上写着哪个分机？"],"reply":["It lists *extension one zero*.","写的是分机10。"]}
    ]},
    {"id":"phone/correct","title":["Correcting a number","纠正听错的号码"],"note":["Repeat the section that changed, then read the full number back. Here the area codes have the same digits in a different order.","先复述有变化的那段，再核对全号。这两组区号只交换了后两位。"],"examples":[
      {"scene":"office","point":13,"xy":[340,686],"anchor":["smartphone","智能手机"],"display":"(312) 555-0136","spoken":"three one two, five five five, oh one three six","lead":["Is that the Chicago number?","这是芝加哥那个号码吗？"],"reply":["Yes, it's *three one two, five five five, oh one three six*.","对，(312) 555-0136。"]},
      {"scene":"reception","point":86,"xy":[1712,358],"anchor":["answer the phone","接电话"],"display":"(321) 555-0136","spoken":"three two one, five five five, oh one three six","lead":["Can you repeat that more slowly?","能说慢点再来一遍吗？"],"reply":["Of course. *three two one, five five five, oh one three six*.","当然，(321) 555-0136。"]}
    ]},
    {"id":"phone/last","title":["Checking the ending","复述末尾"],"note":["For a quick check, ask Does it end in ...? A final zero still counts. Use the example endings only.","确认尾号可以问 Does it end in ...? 最后的零不能省略。这里是练习用的虚构号码片段。"],"examples":[
      {"scene":"bank","point":59,"xy":[1507,790],"anchor":["smartphone","智能手机"],"display":"0190","spoken":"zero one nine zero","lead":["Does it end in ninety?","尾号是九十吗？"],"reply":["Yes, the last four are *zero one nine zero*.","对，最后四位是 0190。"]},
      {"scene":"parcels","point":39,"xy":[1038,342],"anchor":["smartphone","智能手机"],"display":"0109","spoken":"zero one zero nine","lead":["Could you read the last four back?","能把最后四位念回来吗？"],"reply":["I've got *zero one zero nine*.","我记的是 0109。"]}
    ]},
  ]},
  {"id":"address","title":["Addresses","地址门牌"],"pairs":[
    {"id":"address/house","title":["House numbers","三位门牌"],"note":["An internal zero can be oh. A final pair like fifty is often kept together. Read it digit by digit if the driver is unsure.","三位门牌中的零可读 oh。后两位是五十时常连读 fifty。不确定就逐位报。"],"examples":[
      {"scene":"homes","point":1,"xy":[1016,319],"anchor":["front door","正门"],"display":"305 Oak St.","spoken":"three oh five Oak Street","lead":["Where should I drop you off?","在哪儿放你下车？"],"reply":["At *three oh five Oak Street*, please.","麻烦到橡树街305号。"]},
      {"scene":"street","point":41,"xy":[511,570],"anchor":["taxi","出租车"],"display":"350 Oak St.","spoken":"three fifty Oak Street","lead":["What's the exact address?","具体地址是什么？"],"reply":["It's *three fifty Oak Street*.","橡树街350号。"]}
    ]},
    {"id":"address/blocks","title":["Four-digit addresses","四位门牌"],"note":["Four-digit house numbers are often split into two pairs. Twelve thirty-four is an address here, not a time.","四位门牌常按两组读。twelve thirty-four 也可能是时间，听后面有没有街名。"],"examples":[
      {"scene":"realty","point":29,"xy":[1278,154],"anchor":["house","房子"],"display":"1234 Pine Rd.","spoken":"twelve thirty-four Pine Road","lead":["Where's the open house?","开放看房在哪儿？"],"reply":["It's at *twelve thirty-four Pine Road*.","在松树路1234号。"]},
      {"scene":"moving","point":1,"xy":[1104,144],"anchor":["moving truck","搬家货车"],"display":"1243 Pine Rd.","spoken":"twelve forty-three Pine Road","lead":["Where's the truck going?","货车开到哪里？"],"reply":["To *twelve forty-three Pine Road*.","去松树路1243号。"]}
    ]},
    {"id":"address/numbered","title":["Street or avenue?","数字街名"],"note":["The first number identifies a building. An ordinal before Street or Avenue is part of the street name.","前面的基数词是门牌号。Street 或 Avenue 前的序数词是街名。还要分清街和大道。"],"examples":[
      {"scene":"street","point":17,"xy":[695,217],"anchor":["street sign","路牌"],"display":"25 5th Ave.","spoken":"twenty-five Fifth Avenue","lead":["What address should I enter?","导航输什么地址？"],"reply":["Enter *twenty-five Fifth Avenue*.","输入第五大道25号。"]},
      {"scene":"post","point":4,"xy":[649,787],"anchor":["address","收件地址"],"display":"52 5th St.","spoken":"fifty-two Fifth Street","lead":["What's the mailing address?","邮寄地址是什么？"],"reply":["It's *fifty-two Fifth Street*.","第五街52号。"]}
    ]},
    {"id":"address/unit","title":["Apartment letters","公寓号与字母"],"note":["Apt. is apartment. Speak the letter separately. Say B as in boy or D as in dog if the line is unclear.","Apt. 表示公寓。房号和字母分开读。听不清可以说 B as in boy 或 D as in dog。"],"examples":[
      {"scene":"entryway","point":1,"xy":[903,361],"anchor":["front door","入户门"],"display":"Apt. 4B","spoken":"apartment four B","lead":["Which buzzer should I press?","按哪个门铃？"],"reply":["Try *apartment four B*.","按4B室的。"]},
      {"scene":"parcels","point":49,"xy":[936,372],"anchor":["address label","地址标签"],"display":"Apt. 4D","spoken":"apartment four D","lead":["Is that B as in boy?","是 boy 的 B 吗？"],"reply":["No, *apartment four D*. D as in dog.","不是，4D室，dog 的 D。"]}
    ]},
    {"id":"address/room","title":["Room numbers","酒店房号"],"note":["Room two oh four is room 204. Two forty is room 240. Confirm the floor separately if needed.","房号 two oh four 是204，two forty 是240。楼层不清楚就再确认。"],"examples":[
      {"scene":"hotel","point":4,"xy":[1546,355],"anchor":["key card","房卡"],"display":"Room 204","spoken":"room two oh four","lead":["Which room is mine?","我住哪间？"],"reply":["You're in *room two oh four*.","您住204室。"]},
      {"scene":"ward","point":23,"xy":[399,301],"anchor":["visitor","探病者"],"display":"Room 240","spoken":"room two forty","lead":["Where can I visit Jo?","我在哪间病房看乔？"],"reply":["Jo's in *room two forty*.","乔在240室。"]}
    ]},
    {"id":"address/floor","title":["Floors","楼层"],"note":["Use an ordinal for a floor. In many US buildings, the entrance level is the first floor. Follow the elevator labels.","说楼层用序数词。美国很多楼把入口层叫 first floor，具体看电梯标识。"],"examples":[
      {"scene":"reception","point":2,"xy":[759,195],"anchor":["elevator","电梯"],"display":"13th floor","spoken":"thirteenth floor","lead":["Where's the meeting?","在哪儿开会？"],"reply":["On the *thirteenth floor*.","在十三楼。"]},
      {"scene":"realty","point":58,"xy":[888,447],"anchor":["second floor","二楼"],"display":"30th floor","spoken":"thirtieth floor","lead":["How high up is the apartment?","这套公寓在几楼？"],"reply":["It's on the *thirtieth floor*.","在三十楼。"]}
    ]},
    {"id":"address/zip","title":["ZIP codes","邮编要逐位读"],"note":["US ZIP codes are identifiers. Preserve leading zeros. Read the five digits separately when dictating.","邮编是编号。开头的零也必须保留，报给别人时逐位读。"],"examples":[
      {"scene":"post","point":82,"xy":[553,769],"anchor":["write an address","写地址"],"display":"02138","spoken":"zero two one three eight","lead":["Could you repeat the ZIP code?","能再说一下邮编吗？"],"reply":["It's *zero two one three eight*.","邮编是 02138。"]},
      {"scene":"dmv","point":70,"xy":[1212,700],"anchor":["mailing address","邮寄地址"],"display":"02183","spoken":"zero two one eight three","lead":["What digits did I type?","我输入了哪几个数字？"],"reply":["You typed *zero two one eight three*. Let's check that.","你输入了 02183，再核对下。"]}
    ]},
    {"id":"address/directions","title":["North and south","门牌里的方位"],"note":["A direction can be part of the address. Say North or South and expand Blvd. to Boulevard.","N 和 S 也可能是地址的一部分，分别读 North 和 South。Blvd. 展开读 Boulevard。"],"examples":[
      {"scene":"police","point":6,"xy":[966,188],"anchor":["city map","城市地图"],"display":"160 N. Lake Blvd.","spoken":"one sixty North Lake Boulevard","lead":["Which address is on the report?","报告上是哪个地址？"],"reply":["It says *one sixty North Lake Boulevard*.","写的是北湖大道160号。"]},
      {"scene":"rental","point":6,"xy":[348,508],"anchor":["rental counter","租车柜台"],"display":"116 S. Lake Blvd.","spoken":"one sixteen South Lake Boulevard","lead":["Where's the return office?","还车办公室在哪里？"],"reply":["At *one sixteen South Lake Boulevard*.","南湖大道116号。"]}
    ]},
  ]},
  {"id":"flights","title":["Flights","机场航班"],"pairs":[
    {"id":"flights/flight","title":["Flight numbers","航班号逐位读"],"note":["A flight number is a label. You may hear digits one at a time or in groups. Check the airline as well as the digits.","航班号是编号。可能逐位读，也可能分组读。核对时还要听航空公司。这里的行程全是练习示例。"],"examples":[
      {"scene":"airport","point":2,"xy":[169,150],"anchor":["flight number","航班号"],"display":"Flight 507","spoken":"flight five zero seven","lead":["Which flight is boarding?","哪趟航班在登机？"],"reply":["They're boarding *flight five zero seven*.","507号航班在登机。"]},
      {"scene":"airport","point":5,"xy":[370,171],"anchor":["boarding","正在登机"],"display":"Flight 570","spoken":"flight five seven zero","lead":["Which flight did they just call?","刚才广播叫到哪班？"],"reply":["They called *flight five seven zero*.","叫到570号航班。"]}
    ]},
    {"id":"flights/paired","title":["Grouped flight numbers","航班号分组读"],"note":["A four-digit flight number may be read in pairs. If a pair starts with zero, you may hear oh.","四位航班号也能分成两组读。后一组从零开始时可能听到 oh。复述时可以改为逐位读。"],"examples":[
      {"scene":"airport","point":24,"xy":[288,482],"anchor":["boarding pass","登机牌"],"display":"Flight 1205","spoken":"flight twelve oh five","lead":["What's on your boarding pass?","登机牌上是哪班？"],"reply":["I'm on *flight twelve oh five*.","我搭1205号航班。"]},
      {"scene":"airport","point":93,"xy":[1555,446],"anchor":["wait for a flight","等航班"],"display":"Flight 1250","spoken":"flight twelve fifty","lead":["Which flight are you waiting for?","你在等哪班飞机？"],"reply":["I'm waiting for *flight twelve fifty*.","我等1250号航班。"]}
    ]},
    {"id":"flights/gate","title":["Gate letters","登机口字母与数字"],"note":["Listen for the letter first. The endings of thirteen and thirty can be hard to hear over a loudspeaker.","先听字母，再听数字。广播里 thirteen 和 thirty 容易混，复述时可以说 one three 或 three zero。"],"examples":[
      {"scene":"airport","point":34,"xy":[1263,390],"anchor":["boarding gate","登机口"],"display":"Gate B13","spoken":"gate B thirteen","lead":["Where do we board?","我们在哪登机？"],"reply":["At *gate B thirteen*.","在B13登机口。"]},
      {"scene":"airport","point":8,"xy":[1264,179],"anchor":["gate","登机口"],"display":"Gate B30","spoken":"gate B thirty","lead":["Has the gate changed?","登机口改了吗？"],"reply":["Yes, it's *gate B thirty* now.","是的，现在是B30。"]}
    ]},
    {"id":"flights/seat","title":["Seat numbers","座位先数字后字母"],"note":["A seat usually has a row number followed by a letter. For a gate, the letter often comes first.","座位号通常先排数再字母，登机口则常先字母再数字。不要把 14A 和 A14 写反。"],"examples":[
      {"scene":"airport","point":36,"xy":[1483,655],"anchor":["seat","座位"],"display":"14A","spoken":"fourteen A","lead":["What's your seat number?","你座位号多少？"],"reply":["I'm in *fourteen A*.","我坐 14A。"]},
      {"scene":"airport","point":24,"xy":[288,482],"anchor":["boarding pass","登机牌"],"display":"40A","spoken":"forty A","lead":["Can you read the seat on my pass?","能帮我看看登机牌上的座位吗？"],"reply":["It says *forty A*.","上面是 40A。"]}
    ]},
    {"id":"flights/boarding","title":["Boarding groups","分组和排数"],"note":["Group identifies a boarding group. Row points to the seat row. The group and row need not match.","group 是登机分组，row 是座位排数。别把广播里叫到的组号当排号。"],"examples":[
      {"scene":"airport","point":33,"xy":[1273,318],"anchor":["gate agent","登机口工作人员"],"display":"Group 3","spoken":"group three","lead":["Who can board now?","现在轮到谁登机？"],"reply":["They're calling *group three*.","正在叫第三组。"]},
      {"scene":"airport","point":36,"xy":[1483,655],"anchor":["seat","座位"],"display":"Row 13","spoken":"row thirteen","lead":["Which row are we in?","咱们坐第几排？"],"reply":["We're in *row thirteen*.","我们在第十三排。"]}
    ]},
    {"id":"flights/terminal","title":["Terminal numbers","航站楼和登机口"],"note":["Terminal identifies a building or section. Gate identifies a boarding point. Listen for both labels and numbers.","Terminal 是航站楼，Gate 是登机口。换乘时把两个编号分别记下来。"],"examples":[
      {"scene":"airport","point":1,"xy":[242,109],"anchor":["departures board","航班出发信息屏"],"display":"Terminal 2","spoken":"terminal two","lead":["Where's the shuttle going?","接驳车去哪儿？"],"reply":["It goes to *terminal two*.","去二号航站楼。"]},
      {"scene":"airport","point":34,"xy":[1263,390],"anchor":["boarding gate","登机口"],"display":"Gate 22","spoken":"gate twenty-two","lead":["Where should I meet you after security?","过完安检在哪儿见？"],"reply":["Meet me at *gate twenty-two*.","在22号登机口碰头。"]}
    ]},
    {"id":"flights/delay","title":["Delays","延误多久"],"note":["Delayed by tells you how much later. Delayed until gives the new time. Don't add a duration to a new departure time.","delayed by 后面是延误时长，delayed until 后面是新的时刻。听到 until 不用再自己往后加。"],"examples":[
      {"scene":"airport","point":4,"xy":[360,150],"anchor":["on time","准点"],"display":"45 min","spoken":"forty-five minutes","lead":["How late is the flight?","航班晚了多久？"],"reply":["It's delayed by *forty-five minutes*.","延误四十五分钟。"]},
      {"scene":"airport","point":1,"xy":[242,109],"anchor":["departures board","航班出发信息屏"],"display":"4:15 p.m.","spoken":"four fifteen p.m.","lead":["When does it leave now?","现在几点飞？"],"reply":["It's delayed until *four fifteen p.m.*","推迟到下午四点十五。"]}
    ]},
    {"id":"flights/bags","title":["Bags and claim","托运行李和转盘"],"note":["Bag counts answer how many. Carousel or belt numbers tell you where to go. Listen for the noun.","听清是几件行李还是几号转盘。bag 说数量，carousel 或 belt 后面的数字说位置。"],"examples":[
      {"scene":"airport","point":83,"xy":[212,650],"anchor":["check a bag","托运行李"],"display":"2 bags","spoken":"two bags","lead":["How many are you checking?","您托运几件？"],"reply":["I'm checking *two bags*.","我托运两件行李。"]},
      {"scene":"airport","point":44,"xy":[1019,682],"anchor":["suitcase","行李箱"],"display":"Carousel 12","spoken":"carousel twelve","lead":["Where do I pick up my suitcase?","在哪儿取箱子？"],"reply":["Go to *carousel twelve*.","去十二号转盘。"]}
    ]},
  ]},
  {"id":"travel","title":["Getting around","交通编号"],"pairs":[
    {"id":"travel/route","title":["Bus numbers","公交线路"],"note":["Bus one oh two is route 102. One twenty is route 120. Route-number readings vary by city.","公交线路读法因城市而异。one oh two 是102，one twenty 是120。听不清就逐个数字核对。"],"examples":[
      {"scene":"street","point":49,"xy":[1679,387],"anchor":["city bus","市内公交车"],"display":"Bus 102","spoken":"bus one oh two","lead":["Which bus goes to campus?","哪路车去校园？"],"reply":["Take *bus one oh two*.","坐102路。"]},
      {"scene":"street","point":52,"xy":[1536,243],"anchor":["bus stop","公交站"],"display":"Bus 120","spoken":"bus one twenty","lead":["Which bus stops here?","哪路车停这儿？"],"reply":["This is the stop for *bus one twenty*.","这是120路的车站。"]}
    ]},
    {"id":"travel/interstate","title":["Interstates","州际公路编号"],"note":["Say the letter I before the highway number. A zero in the middle is often oh. Use the posted direction for travel.","州际公路的 I 要读字母音。中间的零常说 oh。路线还要再看东西南北方向。"],"examples":[
      {"scene":"garage","point":6,"xy":[124,302],"anchor":["windshield","挡风玻璃"],"display":"I-95","spoken":"I ninety-five","lead":["Which highway is on your map?","地图上是哪条高速？"],"reply":["It shows *I ninety-five*.","显示的是九十五号州际公路。"]},
      {"scene":"rental","point":32,"xy":[1384,230],"anchor":["rental car","租来的车"],"display":"I-405","spoken":"I four oh five","lead":["Which freeway did you take?","你走的哪条高速？"],"reply":["I took *I four oh five*.","我走的是四〇五号州际公路。"]}
    ]},
    {"id":"travel/exit","title":["Exit numbers","出口和后缀"],"note":["An exit letter follows the number. Listen through the final letter before repeating it back.","出口编号后可能还有字母。听完最后一个音再复述。A 和 B 可能指不同匝道。"],"examples":[
      {"scene":"street","point":17,"xy":[695,217],"anchor":["street sign","路牌"],"display":"Exit 15A","spoken":"exit fifteen A","lead":["Which exit is on the sign?","牌子上是哪个出口？"],"reply":["It says *exit fifteen A*.","写着15A出口。"]},
      {"scene":"rental","point":87,"xy":[180,758],"anchor":["ask about mileage","询问里程限制"],"display":"Exit 50B","spoken":"exit fifty B","lead":["Where did we get off?","我们从哪里下的高速？"],"reply":["At *exit fifty B*.","从50B出口。"]}
    ]},
    {"id":"travel/track","title":["Track or train?","股道与车次"],"note":["Track and platform tell you where to wait. Train plus a number identifies the service.","track 或 platform 告诉你去哪儿候车。train 后面可能是车次。先找出数字修饰的对象。"],"examples":[
      {"scene":"station","point":25,"xy":[460,207],"anchor":["track","股道"],"display":"Track 8","spoken":"track eight","lead":["Where do we board?","在哪儿上车？"],"reply":["Head to *track eight*.","去八号股道。"]},
      {"scene":"station","point":16,"xy":[1377,435],"anchor":["ticket","车票"],"display":"Train 80","spoken":"train eighty","lead":["What's our train number?","我们的车次是多少？"],"reply":["We're on *train eighty*.","我们坐八十号列车。"]}
    ]},
    {"id":"travel/car","title":["Car and platform","车厢和站台"],"note":["At a station, car can mean a train carriage. Platform numbers are separate. Don't drop the final syllable in sixteen.","在车站，car 也可以指车厢。站台与车厢是两套编号。分清 sixteen 和 sixty。"],"examples":[
      {"scene":"station","point":4,"xy":[1359,313],"anchor":["train car","车厢"],"display":"Car 16","spoken":"car sixteen","lead":["Which car are you in?","你在几号车厢？"],"reply":["I'm in *car sixteen*.","我在十六号车厢。"]},
      {"scene":"station","point":13,"xy":[1519,651],"anchor":["platform","站台"],"display":"Platform 6","spoken":"platform six","lead":["Where do we wait?","在哪儿等？"],"reply":["On *platform six*.","在六号站台。"]}
    ]},
    {"id":"travel/parking","title":["Parking spots","车位编号"],"note":["A letter may label a zone, followed by the space number. Say the letter and digits separately if needed.","车位字母可能表示区域。碰到含零的编号，按字母和数字逐个念很清楚。"],"examples":[
      {"scene":"parking","point":13,"xy":[1193,264],"anchor":["parking space","停车位"],"display":"C07","spoken":"C zero seven","lead":["Where did we park?","我们把车停在哪儿了？"],"reply":["We're in space *C zero seven*.","车停在C07。"]},
      {"scene":"rental","point":92,"xy":[1408,134],"anchor":["locate the car","寻找车辆"],"display":"C17","spoken":"C seventeen","lead":["Where's my rental car?","租的车在哪儿？"],"reply":["It's in spot *C seventeen*.","在C17车位。"]}
    ]},
    {"id":"travel/plate","title":["Plate endings","车牌尾号"],"note":["Read a plate ending as an identifier, not a quantity. Check the order of the final two digits.","车牌尾号需要逐位报，别当普通整数。两组只调换了最后两位。"],"examples":[
      {"scene":"dmv","point":61,"xy":[548,706],"anchor":["license plate","车牌"],"display":"K308","spoken":"K three zero eight","lead":["How does the plate end?","车牌最后几位是什么？"],"reply":["It ends in *K three zero eight*.","末尾是 K308。"]},
      {"scene":"rental","point":53,"xy":[1154,608],"anchor":["license plate","车牌"],"display":"K380","spoken":"K three eight zero","lead":["Is this our car?","这是我们的车吗？"],"reply":["Check for *K three eight zero* at the end.","看末尾是不是 K380。"]}
    ]},
    {"id":"travel/booth","title":["Booths and counters","窗口与柜台"],"note":["Go to tells you where to report. Neither number is a place in a queue unless it is called as a ticket number.","听到 go to 后的数字多半指具体地点。窗口号和排队取的号要分开记。"],"examples":[
      {"scene":"immigration","point":41,"xy":[1534,224],"anchor":["booth number","查验台编号"],"display":"Booth 12","spoken":"booth twelve","lead":["Which booth did they point to?","他们指的哪个窗口？"],"reply":["They said *booth twelve*.","他们说十二号窗口。"]},
      {"scene":"airport","point":21,"xy":[116,548],"anchor":["check-in counter","值机柜台"],"display":"Counter 21","spoken":"counter twenty-one","lead":["Where do we check in?","到哪里值机？"],"reply":["Go to *counter twenty-one*.","去二十一号柜台。"]}
    ]},
  ]},
  {"id":"temperature","title":["Temperature","温度天气"],"pairs":[
    {"id":"temperature/forecast","title":["Fahrenheit","华氏度"],"note":["In a US weather forecast, degrees often means Fahrenheit. Seventy-two is about twenty-two Celsius. Eighty-two is about twenty-eight.","美国天气预报常用华氏度。72°F 约22°C，82°F 约28°C。跨国交流可以把 Fahrenheit 说出来。"],"examples":[
      {"scene":"park","point":94,"xy":[514,322],"anchor":["take a walk","散步"],"display":"72°F","spoken":"seventy-two degrees Fahrenheit","lead":["How warm is it outside?","外面多暖和？"],"reply":["It's *seventy-two degrees Fahrenheit*.","华氏七十二度。"]},
      {"scene":"beach","point":89,"xy":[948,450],"anchor":["sunbathe","晒日光浴"],"display":"82°F","spoken":"eighty-two degrees Fahrenheit","lead":["What's the temperature at the beach?","海边多少度？"],"reply":["It's *eighty-two degrees Fahrenheit*.","华氏八十二度。"]}
    ]},
    {"id":"temperature/freezing","title":["Freezing point","冰点上下"],"note":["Thirty-two Fahrenheit is zero Celsius. A reading of zero Fahrenheit is much colder. Listen for the scale.","32°F 等于0°C。0°F 约为零下17.8°C。听见 zero 要先确认用的是哪种温标。"],"examples":[
      {"scene":"balcony","point":47,"xy":[1061,329],"anchor":["tomato plant","番茄植株"],"display":"32°F","spoken":"thirty-two degrees","lead":["How cold did it get last night?","昨晚最低多少度？"],"reply":["It got down to *thirty-two degrees*.","降到华氏三十二度。"]},
      {"scene":"ski","point":17,"xy":[1378,318],"anchor":["snow","雪"],"display":"0°F","spoken":"zero degrees","lead":["What's the forecast for the summit?","山顶预报多少度？"],"reply":["They're predicting *zero degrees*.","预报华氏零度。"]}
    ]},
    {"id":"temperature/negative","title":["Below zero","零下的说法"],"note":["Five below is short for five degrees below zero. Minus fifteen is also natural. Keep the minus sign in your answer.","five below 是零下五度，minus fifteen 是零下十五度。听写要保留负号。"],"examples":[
      {"scene":"camping","point":27,"xy":[474,462],"anchor":["dome tent","圆顶帐篷"],"display":"−5°F","spoken":"five below","lead":["Was it cold in the tent?","帐篷里冷吗？"],"reply":["It was *five below* outside.","外面华氏零下五度。"]},
      {"scene":"ski","point":4,"xy":[1106,124],"anchor":["chairlift","吊椅索道"],"display":"−15°F","spoken":"minus fifteen degrees","lead":["What did the sign at the lift say?","缆车旁的牌子写着多少度？"],"reply":["It said *minus fifteen degrees*.","上面是华氏零下十五度。"]}
    ]},
    {"id":"temperature/indoor","title":["Thermostat","空调设定"],"note":["With a thermostat, people often drop degrees. Set it to sixty-eight gives a target. Turn it down two degrees gives a change.","调温控器时常省略 degrees。set it to 后面接目标温度，turn it down by 后面说调低几度。"],"examples":[
      {"scene":"living","point":1,"xy":[860,459],"anchor":["sofa","沙发"],"display":"68°F","spoken":"sixty-eight","lead":["What should I set the heat to?","暖气调到多少？"],"reply":["Try *sixty-eight*.","先试试华氏六十八度。"]},
      {"scene":"bedroom","point":10,"xy":[1025,553],"anchor":["blanket","毛毯"],"display":"65°F","spoken":"sixty-five","lead":["What do you set it to at night?","你晚上调多少？"],"reply":["I usually set it to *sixty-five*.","通常调到华氏六十五度。"]}
    ]},
    {"id":"temperature/oven","title":["Oven settings","烤箱温度"],"note":["Three fifty can mean an oven setting, a price or a time. An oven set to 350°F is about 177°C. These are example readings.","three fifty 在烤箱语境是350°F，约177°C。听到 preheat 就能想到在报温度。这里是读数示例。"],"examples":[
      {"scene":"kitchen","point":16,"xy":[1561,510],"anchor":["oven","烤箱"],"display":"350°F","spoken":"three fifty","lead":["What does the recipe say to preheat the oven to?","食谱上说烤箱要预热到多少？"],"reply":["It says *three fifty*.","写的是华氏三百五十度。"]},
      {"scene":"bakery","point":87,"xy":[159,281],"anchor":["bake bread","烤面包"],"display":"375°F","spoken":"three seventy-five","lead":["Can you read the oven setting?","能念一下烤箱设定吗？"],"reply":["It's set to *three seventy-five*.","设的是华氏三百七十五度。"]}
    ]},
    {"id":"temperature/range","title":["Forecast ranges","大致温度区间"],"note":["In the low sixties means the lower part of the sixties. High eighties is near the top of the eighties. Neither gives an exact temperature.","low sixties 是六十几度偏低的范围。high eighties 是八十几度偏高的范围。它们不是精确读数，听写填十位区间。"],"examples":[
      {"scene":"backyard","point":3,"xy":[319,543],"anchor":["patio table","露台餐桌"],"display":"low 60s","spoken":"the low sixties","lead":["How cool will it be at dinner?","晚饭时会有多凉快？"],"reply":["It'll be in *the low sixties*.","大约华氏六十度出头。"]},
      {"scene":"fair","point":4,"xy":[640,98],"anchor":["roller coaster","过山车"],"display":"high 80s","spoken":"the high eighties","lead":["What's it like in the afternoon?","下午天气怎么样？"],"reply":["It's usually in *the high eighties*.","通常华氏八十多度，接近九十度。"]}
    ]},
    {"id":"temperature/point","title":["Decimal degrees","小数点后的读法"],"note":["After point, read the digits individually. One hundred point five is different from one hundred five.","小数点后逐位读。one hundred point five 是100.5，one hundred five 是105。示例为温度计读数。"],"examples":[
      {"scene":"bathroom","point":24,"xy":[783,295],"anchor":["hot water tap","热水龙头"],"display":"100.5°F","spoken":"one hundred point five degrees","lead":["What does the water thermometer read?","水温计读数多少？"],"reply":["It reads *one hundred point five degrees*.","读数是华氏一百点五度。"]},
      {"scene":"lab","point":7,"xy":[583,491],"anchor":["display","显示屏"],"display":"105°F","spoken":"one hundred five degrees","lead":["What's the display showing now?","显示器现在显示什么？"],"reply":["It's showing *one hundred five degrees*.","显示华氏一百零五度。"]}
    ]},
    {"id":"temperature/scale","title":["Same temperature","两种温标"],"note":["These numbers describe the same temperature. Convert Fahrenheit to Celsius by subtracting 32 and multiplying by five ninths.","这两个读数实际一样。华氏转摄氏，先减32，再乘以5/9。不要只替换单位。"],"examples":[
      {"scene":"classroom","point":2,"xy":[899,150],"anchor":["chalkboard","黑板"],"display":"77°F","spoken":"seventy-seven degrees Fahrenheit","lead":["Which reading is in Fahrenheit?","哪个是华氏温度？"],"reply":["This one says *seventy-seven degrees Fahrenheit*.","这个是华氏七十七度。"]},
      {"scene":"lab","point":6,"xy":[541,568],"anchor":["multimeter","万用表"],"display":"25°C","spoken":"twenty-five degrees Celsius","lead":["Can we label it in Celsius?","能标成摄氏度吗？"],"reply":["Yes, that's *twenty-five degrees Celsius*.","可以，就是摄氏二十五度。"]}
    ]},
  ]},
  {"id":"length","title":["Length","身高距离"],"pairs":[
    {"id":"length/height","title":["Feet and inches","身高几英尺几英寸"],"note":["The single prime means feet. The double prime means inches. Five nine in a height question means five feet nine inches, about 175 cm.","身高里的单撇是英尺，双撇是英寸。five nine 是五英尺九英寸，约175厘米，不是5.9英尺。"],"examples":[
      {"scene":"checkup","point":4,"xy":[253,285],"anchor":["height","身高"],"display":"5′9″","spoken":"five nine","lead":["How tall are you?","你多高？"],"reply":["I'm *five nine*.","我五英尺九英寸。"]},
      {"scene":"gym","point":79,"xy":[1061,178],"anchor":["personal trainer","私人教练"],"display":"5′11″","spoken":"five eleven","lead":["How tall is your coach?","教练多高？"],"reply":["She's *five eleven*.","她五英尺十一英寸。"]}
    ]},
    {"id":"length/feet","title":["Foot or feet?","英尺的单复数"],"note":["One foot is twelve inches. Use feet after most other whole numbers. Six feet is about 1.83 meters.","一英尺是十二英寸。单数 foot，复数 feet。六英尺约1.83米。"],"examples":[
      {"scene":"hardware","point":34,"xy":[925,345],"anchor":["tape measure","卷尺"],"display":"1 ft","spoken":"one foot","lead":["How long is the short ruler?","短尺多长？"],"reply":["It's *one foot* long.","一英尺长。"]},
      {"scene":"construction","point":67,"xy":[1054,765],"anchor":["tape measure","卷尺"],"display":"6 ft","spoken":"six feet","lead":["How tall is that panel?","那块板多高？"],"reply":["It's *six feet* tall.","六英尺高。"]}
    ]},
    {"id":"length/screen","title":["Screen size","屏幕和相片尺寸"],"note":["In a measurement before a noun, inch usually stays singular. After the number on its own, use inches for a plural.","在名词前作定语用 a 55-inch TV。单独报尺寸时说 fifty-five inches。电视标注的尺寸通常指对角线。"],"examples":[
      {"scene":"living","point":41,"xy":[1618,229],"anchor":["TV","电视机"],"display":"55 in","spoken":"fifty-five inches","lead":["How big is the TV?","电视多大？"],"reply":["It's *fifty-five inches* diagonally.","对角线五十五英寸。"]},
      {"scene":"electronics","point":2,"xy":[1199,351],"anchor":["computer monitor","电脑显示器"],"display":"27 in","spoken":"twenty-seven inches","lead":["How big is the monitor?","显示器多大？"],"reply":["It's *twenty-seven inches*.","二十七英寸。"]}
    ]},
    {"id":"length/dimensions","title":["Width by height","长乘宽的读法"],"note":["Between dimensions, read the multiplication sign as by. Say the unit once if both measurements share it.","尺寸里的乘号读 by。两边单位相同时可以最后只报一次。先问清哪边是宽、哪边是高。"],"examples":[
      {"scene":"studio","point":87,"xy":[1611,608],"anchor":["review a photo","查看照片"],"display":"4 × 6 in","spoken":"four by six inches","lead":["What size prints would you like?","照片想洗多大？"],"reply":["*Four by six inches*, please.","四乘六英寸，谢谢。"]},
      {"scene":"furniture","point":1,"xy":[485,441],"anchor":["sofa","沙发"],"display":"8 × 10 ft","spoken":"eight by ten feet","lead":["What size rug goes under the sofa?","沙发下的地毯多大？"],"reply":["Ours is *eight by ten feet*.","我们的是八乘十英尺。"]}
    ]},
    {"id":"length/yards","title":["Yards","码和英尺"],"note":["One yard equals three feet. A hundred yards is about 91 meters. Keep the unit when describing a distance.","一码等于三英尺，约0.9144米。100码约91米。听到 yard 别按米直接记。"],"examples":[
      {"scene":"stadium","point":5,"xy":[1275,540],"anchor":["finish line","终点线"],"display":"100 yd","spoken":"a hundred yards","lead":["How far is it to the finish?","离终点还有多远？"],"reply":["About *a hundred yards*.","大约一百码。"]},
      {"scene":"pool","point":6,"xy":[1414,398],"anchor":["lane","泳道"],"display":"25 yd","spoken":"twenty-five yards","lead":["How long is one length here?","泳池单程多长？"],"reply":["It's *twenty-five yards*.","二十五码。"]}
    ]},
    {"id":"length/mile","title":["Walking distances","英里和半英里"],"note":["A mile is about 1.61 kilometers. Half a mile is about 805 meters. A mile and a half is three times that distance.","一英里约1.61公里。half a mile 是半英里，a mile and a half 是一点五英里。留意 half 的位置。"],"examples":[
      {"scene":"trail","point":41,"xy":[194,172],"anchor":["trailhead","步道起点"],"display":"0.5 mi","spoken":"half a mile","lead":["Is the trailhead close?","步道入口近吗？"],"reply":["It's *half a mile* from here.","离这儿半英里。"]},
      {"scene":"campus","point":1,"xy":[302,90],"anchor":["library","图书馆"],"display":"1.5 mi","spoken":"a mile and a half","lead":["How far is the library?","图书馆多远？"],"reply":["It's about *a mile and a half* away.","大约一点五英里。"]}
    ]},
    {"id":"length/speed","title":["Miles per hour","车速与单位"],"note":["Read mph as miles per hour. Fifteen and fifty are easy to mix up. Confirm the complete number and unit.","mph 展开是 miles per hour。fifteen 和 fifty 在嘈杂环境中容易听混。这里仅练读数。"],"examples":[
      {"scene":"parking","point":5,"xy":[897,813],"anchor":["speed bump","减速带"],"display":"15 mph","spoken":"fifteen miles per hour","lead":["What speed did you write down?","你记下的速度是多少？"],"reply":["I wrote *fifteen miles per hour*.","我写的是每小时十五英里。"]},
      {"scene":"rental","point":32,"xy":[1384,230],"anchor":["rental car","租来的车"],"display":"50 mph","spoken":"fifty miles per hour","lead":["What did the speedometer show?","速度表刚才显示多少？"],"reply":["It showed *fifty miles per hour*.","显示每小时五十英里。"]}
    ]},
    {"id":"length/area","title":["Square feet","面积和长度"],"note":["Sq ft is square feet, a unit of area. One square foot is about 0.093 square meters. Never use a length conversion for area.","sq ft 是平方英尺，面积不能用长度的换算倍率。900 平方英尺约83.6平方米。"],"examples":[
      {"scene":"realty","point":61,"xy":[686,724],"anchor":["floor plan","户型图"],"display":"900 sq ft","spoken":"nine hundred square feet","lead":["How much space is there?","房子面积多大？"],"reply":["About *nine hundred square feet*.","约九百平方英尺。"]},
      {"scene":"construction","point":16,"xy":[938,204],"anchor":["floor slab","楼板"],"display":"1,200 sq ft","spoken":"twelve hundred square feet","lead":["What's the area of this floor?","这一层面积多少？"],"reply":["It's *twelve hundred square feet*.","一千二百平方英尺。"]}
    ]},
  ]},
  {"id":"weight","title":["Weight","体重重量"],"pairs":[
    {"id":"weight/pounds","title":["Pounds","磅的缩写"],"note":["Read lb and lbs as pound or pounds. One pound is exactly 0.45359237 kilograms. A quick estimate uses 0.45.","lb 和 lbs 按 pound 或 pounds 读。一磅约0.454千克。买菜时两磅还不到一公斤。"],"examples":[
      {"scene":"farmers","point":37,"xy":[900,236],"anchor":["hanging scale","吊秤"],"display":"1 lb","spoken":"one pound","lead":["How much zucchini do you need?","要多少西葫芦？"],"reply":["Just *one pound*.","一磅就行。"]},
      {"scene":"market","point":7,"xy":[503,617],"anchor":["carrot","胡萝卜"],"display":"2 lb","spoken":"two pounds","lead":["How heavy is this bag of carrots?","这袋胡萝卜多重？"],"reply":["It's *two pounds*.","两磅。"]}
    ]},
    {"id":"weight/body","title":["Body weight","体重的口语报法"],"note":["In a US weight conversation a speaker may drop pounds. One fifty can mean 150 pounds. Repeat with units if unsure.","谈体重时有时省略 pounds。one fifty 可能是150磅，约68千克。听不清可加上 pounds 复述。"],"examples":[
      {"scene":"checkup","point":5,"xy":[177,569],"anchor":["weight","体重"],"display":"150 lb","spoken":"one fifty","lead":["What's your weight in pounds?","你体重多少磅？"],"reply":["About *one fifty*.","大约一百五十磅。"]},
      {"scene":"gym","point":19,"xy":[1732,367],"anchor":["weights","重物，配重"],"display":"115 lb","spoken":"one hundred fifteen pounds","lead":["What's the total weight on the bar?","这根杠铃总重多少？"],"reply":["It's *one hundred fifteen pounds*.","一百一十五磅。"]}
    ]},
    {"id":"weight/ounces","title":["Ounces","盎司与磅"],"note":["Sixteen weight ounces make a pound. An ounce of weight is about 28.35 grams. Fluid ounces measure volume instead.","重量单位一盎司约28.35克，十六盎司是一磅。fl oz 则是液体体积，不能直接当克数。"],"examples":[
      {"scene":"bistro","point":1,"xy":[807,767],"anchor":["steak","牛排"],"display":"8 oz","spoken":"eight ounces","lead":["How big is the steak?","牛排多重？"],"reply":["It's *eight ounces*.","八盎司。"]},
      {"scene":"kitchen","point":50,"xy":[580,529],"anchor":["mixing bowl","搅拌碗"],"display":"16 oz","spoken":"sixteen ounces","lead":["How much flour is in the bowl?","碗里有多少面粉？"],"reply":["It weighs *sixteen ounces*.","重十六盎司。"]}
    ]},
    {"id":"weight/mixed","title":["Mixed weights","磅加盎司"],"note":["Read the pounds first and the ounces next. Six pounds eight ounces equals six and a half pounds, not 6.8.","磅和盎司是十六进位。六磅八盎司是六磅半，不能写成6.8磅。"],"examples":[
      {"scene":"baby","point":1,"xy":[624,292],"anchor":["crib","婴儿床"],"display":"6 lb 8 oz","spoken":"six pounds eight ounces","lead":["What was her birth weight?","她出生时多重？"],"reply":["She was *six pounds eight ounces*.","六磅八盎司。"]},
      {"scene":"vet","point":19,"xy":[569,573],"anchor":["scale","宠物秤"],"display":"8 lb 6 oz","spoken":"eight pounds six ounces","lead":["How much does the cat weigh?","猫多重？"],"reply":["He weighs *eight pounds six ounces*.","八磅六盎司。"]}
    ]},
    {"id":"weight/fraction","title":["Pounds at the deli","柜台买几磅"],"note":["Use half a pound for one half. One and a half takes pounds. Both phrases can be followed by of and the food.","半磅是 half a pound，一磅半是 one and a half pounds。说买什么时后面可以接 of。"],"examples":[
      {"scene":"market","point":3,"xy":[305,718],"anchor":["potato","土豆"],"display":"½ lb","spoken":"half a pound","lead":["How many potatoes do you want?","你要多少土豆？"],"reply":["Can I get *half a pound*?","给我半磅好吗？"]},
      {"scene":"farmers","point":7,"xy":[503,712],"anchor":["tomato","番茄"],"display":"1½ lb","spoken":"one and a half pounds","lead":["How many tomatoes should I weigh out?","西红柿称多少？"],"reply":["*One and a half pounds*, please.","一磅半，谢谢。"]}
    ]},
    {"id":"weight/bags","title":["Baggage weight","行李称重"],"note":["A weight reading is different from an allowance. These are example scale readings, not airline baggage limits.","这里练行李秤读数，不代表航空公司的限重。50磅约22.7千克。"],"examples":[
      {"scene":"airport","point":27,"xy":[239,770],"anchor":["baggage scale","行李秤"],"display":"50 lb","spoken":"fifty pounds","lead":["What does the scale say?","行李秤显示多少？"],"reply":["Your bag weighs *fifty pounds*.","行李重五十磅。"]},
      {"scene":"warehouse","point":66,"xy":[1204,709],"anchor":["shipping scale","包裹秤"],"display":"15 lb","spoken":"fifteen pounds","lead":["What's the shipping weight?","发货重量是多少？"],"reply":["It's *fifteen pounds* including the box.","连箱子十五磅。"]}
    ]},
    {"id":"weight/equipment","title":["Fractions on labels","哑铃与小数"],"note":["Two point five and two and a half name the same number. A pair of five-pound weights weighs ten pounds in total.","2.5 可以读 two point five 或 two and a half。听到 each 说明是单个重量，别和整对混淆。"],"examples":[
      {"scene":"rehab","point":49,"xy":[1160,663],"anchor":["ankle weight","脚踝负重袋"],"display":"2.5 lb","spoken":"two and a half pounds","lead":["How heavy is each ankle weight?","每个脚踝负重多重？"],"reply":["Each one weighs *two and a half pounds*.","每个两磅半。"]},
      {"scene":"gym","point":6,"xy":[242,689],"anchor":["dumbbells","哑铃"],"display":"5 lb","spoken":"five pounds","lead":["How heavy are those dumbbells?","那对哑铃多重？"],"reply":["They're *five pounds* each.","每只五磅。"]}
    ]},
    {"id":"weight/tons","title":["US short tons","美制短吨"],"note":["A US short ton is two thousand pounds, about 907 kilograms. A metric ton is a thousand kilograms. Name the system when precision matters.","美制短吨等于两千磅，约907千克。公吨是一千千克。这里把 short 说出来，避免混淆。"],"examples":[
      {"scene":"moving","point":1,"xy":[1104,144],"anchor":["moving truck","搬家货车"],"display":"1 short ton","spoken":"one short ton","lead":["What did that shipment weigh?","那批货多重？"],"reply":["It weighed *one short ton*.","重一美制短吨。"]},
      {"scene":"farm","point":1,"xy":[658,117],"anchor":["barn","谷仓，畜棚"],"display":"2 short tons","spoken":"two short tons","lead":["How much hay did they deliver?","送来了多少干草？"],"reply":["About *two short tons*.","约两美制短吨。"]}
    ]},
  ]},
  {"id":"volume","title":["Volume","容量烹饪"],"pairs":[
    {"id":"volume/fluid","title":["Fluid ounces","液体盎司"],"note":["Fl oz means fluid ounces. A US fluid ounce is about 29.57 milliliters. A cup size on a menu is a volume, not a weight.","fl oz 读 fluid ounces，指体积。美制一液体盎司约29.57毫升。杯子上写十二盎司常说体积。"],"examples":[
      {"scene":"cafe","point":1,"xy":[496,690],"anchor":["latte","拿铁"],"display":"12 fl oz","spoken":"twelve fluid ounces","lead":["How much does the small cup hold?","小杯容量多少？"],"reply":["It holds *twelve fluid ounces*.","十二液体盎司。"]},
      {"scene":"dininghall","point":66,"xy":[1517,257],"anchor":["paper cup","纸杯"],"display":"16 fl oz","spoken":"sixteen fluid ounces","lead":["Which size is the large cup?","大杯多大？"],"reply":["It's *sixteen fluid ounces*.","十六液体盎司。"]}
    ]},
    {"id":"volume/gallon","title":["Gallons","加仑和半加仑"],"note":["A US liquid gallon is about 3.785 liters. It is smaller than the Imperial gallon. Here all liquid units are US units.","这里用美制液量加仑，一加仑约3.785升，和英制加仑不同。半加仑约1.89升。"],"examples":[
      {"scene":"market","point":70,"xy":[1272,665],"anchor":["milk","牛奶"],"display":"1 gal","spoken":"one gallon","lead":["How much milk should I pick up?","要买多少牛奶？"],"reply":["Get *one gallon*, please.","请买一加仑。"]},
      {"scene":"farm","point":77,"xy":[399,562],"anchor":["milk can","牛奶桶"],"display":"½ gal","spoken":"half a gallon","lead":["How much is left in the can?","桶里还剩多少？"],"reply":["About *half a gallon*.","约半加仑。"]}
    ]},
    {"id":"volume/pump","title":["Gas prices","油价的零头"],"note":["A small 9/10 on a US gas sign can mean nine tenths of a cent. The exact first price is $3.499 per gallon. People often shorten it in conversation.","第一张油价牌里的9/10是十分之九美分，每加仑精确到3.499美元。口头可能只报前三位，核对时看清标价。"],"examples":[
      {"scene":"fuel","point":10,"xy":[288,382],"anchor":["price per gallon","每加仑价格"],"display":"$3.49 9/10","spoken":"three dollars, forty-nine cents and nine tenths of a cent","lead":["What's the full price per gallon?","每加仑完整价格是多少？"],"reply":["It's *three dollars, forty-nine cents and nine tenths of a cent*.","三美元四十九点九美分。"]},
      {"scene":"fuel","point":20,"xy":[1372,209],"anchor":["price sign","价格牌"],"display":"$3.59 9/10","spoken":"three dollars, fifty-nine cents and nine tenths of a cent","lead":["Can you read the premium price?","能读一下高级汽油的标价吗？"],"reply":["It says *three dollars, fifty-nine cents and nine tenths of a cent* a gallon.","每加仑三美元五十九点九美分。"]}
    ]},
    {"id":"volume/pint","title":["Pints and quarts","品脱和夸脱"],"note":["Two US liquid pints make one US liquid quart. A US pint is about 473 milliliters. An Imperial pint is larger.","美制两液量品脱等于一液量夸脱，约946毫升。美制一品脱约473毫升，比英制品脱小。"],"examples":[
      {"scene":"pub","point":1,"xy":[518,565],"anchor":["pint of beer","一品脱啤酒"],"display":"1 pt","spoken":"one pint","lead":["How much does this glass hold?","这杯子能装多少？"],"reply":["It holds *one pint*.","一品脱。"]},
      {"scene":"buffet","point":54,"xy":[1554,614],"anchor":["soup pot","汤锅"],"display":"1 qt","spoken":"one quart","lead":["How much soup should I set aside?","要留多少汤？"],"reply":["Save *one quart* for later.","留一夸脱。"]}
    ]},
    {"id":"volume/cup","title":["US measuring cups","量杯和半杯"],"note":["A US customary cup holds eight US fluid ounces, about 237 mL. For a kitchen estimate you may see 240 mL.","美制一量杯是八液体盎司，约237毫升。厨房里也常取约240毫升。别直接拿随手的马克杯当量杯。"],"examples":[
      {"scene":"kitchen","point":47,"xy":[898,601],"anchor":["measuring cup","量杯"],"display":"1 cup","spoken":"one cup","lead":["How much water goes in?","加多少水？"],"reply":["Start with *one cup*.","先加一杯。"]},
      {"scene":"kitchenpro","point":44,"xy":[609,681],"anchor":["measuring cup","量杯"],"display":"½ cup","spoken":"half a cup","lead":["How much milk does the batter need?","面糊里要多少牛奶？"],"reply":["Just *half a cup*.","只要半杯。"]}
    ]},
    {"id":"volume/spoons","title":["Teaspoon or tablespoon?","茶匙和汤匙"],"note":["Tsp means teaspoon. Tbsp means tablespoon. One US tablespoon equals three US teaspoons. Read the full word aloud.","tsp 是茶匙，tbsp 是汤匙。美制一汤匙等于三茶匙，做饭时留意多出的 b。这里只演示食谱。"],"examples":[
      {"scene":"kitchen","point":48,"xy":[859,679],"anchor":["measuring spoons","量勺"],"display":"1 tsp","spoken":"one teaspoon","lead":["How much vanilla does it call for?","要多少香草精？"],"reply":["It calls for *one teaspoon*.","一茶匙。"]},
      {"scene":"kitchenpro","point":91,"xy":[594,715],"anchor":["measure ingredients","量取食材"],"display":"1 tbsp","spoken":"one tablespoon","lead":["How much oil did you add?","你加了多少油？"],"reply":["I used *one tablespoon*.","一汤匙。"]}
    ]},
    {"id":"volume/liters","title":["Milliliters and liters","毫升与升"],"note":["For mL say milliliters. For L say liters. Half a liter and five hundred milliliters are the same volume.","mL 读 milliliters，L 读 liters。一升等于一千毫升。半升也可以说 five hundred milliliters。"],"examples":[
      {"scene":"laundry","point":66,"xy":[1059,720],"anchor":["measuring cup","量杯"],"display":"50 mL","spoken":"fifty milliliters","lead":["What's the mark on this measuring cup?","这个量杯刻度是多少？"],"reply":["It says *fifty milliliters*.","五十毫升。"]},
      {"scene":"convenience","point":1,"xy":[68,146],"anchor":["bottled water","瓶装水"],"display":"500 mL","spoken":"five hundred milliliters","lead":["How big is that water bottle?","那瓶水多大？"],"reply":["It's *five hundred milliliters*.","五百毫升。"]}
    ]},
    {"id":"volume/serving","title":["Pouring and scooping","几杯与几球"],"note":["Cups can count servings or measure volume. Scoops count portions and have no single fixed volume.","cup 可以数几杯，也可以是量杯单位。scoop 数的是勺或球，容量会因店而异。"],"examples":[
      {"scene":"chinese","point":51,"xy":[1549,577],"anchor":["teacup","茶杯"],"display":"2 cups","spoken":"two cups","lead":["How much tea did you have?","你喝了多少茶？"],"reply":["I had *two cups*.","喝了两杯。"]},
      {"scene":"dessert","point":1,"xy":[464,232],"anchor":["double scoop","双球冰淇淋"],"display":"3 scoops","spoken":"three scoops","lead":["How much ice cream do you want?","要几个冰淇淋球？"],"reply":["*Three scoops*, please.","麻烦来三个球。"]}
    ]},
  ]},
  {"id":"fractions","title":["Fractions","分数小数"],"pairs":[
    {"id":"fractions/part","title":["Half or a quarter?","一半和四分之一"],"note":["A half is one of two equal parts. A quarter and one fourth are two ways to say the same fraction.","a half 是一半。a quarter 和 one fourth 都是四分之一。接整个物品常用 of。"],"examples":[
      {"scene":"pizza","point":3,"xy":[1073,752],"anchor":["slice of pizza","一块披萨"],"display":"1/2","spoken":"half","lead":["How much pizza is left?","披萨还剩多少？"],"reply":["About *half* of it.","大约还剩一半。"]},
      {"scene":"bakery","point":3,"xy":[966,172],"anchor":["white bread","白面包"],"display":"1/4","spoken":"a quarter","lead":["How much of the loaf did you use?","那条面包用了多少？"],"reply":["I used *a quarter* of it.","用了四分之一。"]}
    ]},
    {"id":"fractions/plural","title":["Thirds","三分之一和三分之二"],"note":["Read the numerator first. For more than one part, third becomes thirds. Two thirds needs that final s.","先念分子，再把分母读成序数词。分子大于一时，分母通常用复数。听清 thirds 结尾的 s。"],"examples":[
      {"scene":"defense","point":23,"xy":[1024,231],"anchor":["pie chart","饼图"],"display":"1/3","spoken":"one third","lead":["How much of the pie chart is blue?","饼图里蓝色占多少？"],"reply":["Blue covers *one third*.","占三分之一。"]},
      {"scene":"classroom","point":2,"xy":[899,150],"anchor":["chalkboard","黑板"],"display":"2/3","spoken":"two thirds","lead":["What's the remaining fraction?","剩下的分数是多少？"],"reply":["That leaves *two thirds*.","剩三分之二。"]}
    ]},
    {"id":"fractions/mixed","title":["Mixed numbers","带分数"],"note":["And joins the whole number to the fraction. Three quarters means three fourths.","and 连接整数和分数。three quarters 是四分之三，one and three quarters 是一又四分之三。"],"examples":[
      {"scene":"kitchen","point":50,"xy":[580,529],"anchor":["mixing bowl","搅拌碗"],"display":"1 3/4 cups","spoken":"one and three-quarter cups","lead":["How much flour did you measure?","面粉量了多少？"],"reply":["I measured *one and three-quarter cups*.","一又四分之三杯。"]},
      {"scene":"kitchenpro","point":52,"xy":[1101,661],"anchor":["measuring cups","量杯组"],"display":"2 1/4 cups","spoken":"two and a quarter cups","lead":["How much stock do we need?","需要多少高汤？"],"reply":["We need *two and a quarter cups*.","两又四分之一杯。"]}
    ]},
    {"id":"fractions/decimal","title":["The zero after point","小数点后的零"],"note":["Say each digit after point. Zero point zero five is one tenth of zero point five.","小数点后逐位读。0.05 中间的零读出来，0.5 是它的十倍。"],"examples":[
      {"scene":"lab","point":7,"xy":[583,491],"anchor":["display","显示屏"],"display":"0.05","spoken":"zero point zero five","lead":["What reading did you record?","记录的读数是多少？"],"reply":["I wrote down *zero point zero five*.","我记的是 0.05。"]},
      {"scene":"defense","point":31,"xy":[476,200],"anchor":["data point","数据点"],"display":"0.5","spoken":"zero point five","lead":["Where is that point on the axis?","那个点在坐标轴什么位置？"],"reply":["It's at *zero point five*.","在 0.5 的位置。"]}
    ]},
    {"id":"fractions/percent","title":["Decimal percentages","百分数里的小数"],"note":["Say point before the decimal digits and percent once at the end. Don't multiply a number that's already marked with a percent sign.","百分号前的数已经按百分比写好，照读后加 percent。不需要再乘一百。"],"examples":[
      {"scene":"bank","point":62,"xy":[1600,263],"anchor":["loan officer","贷款专员"],"display":"4.5%","spoken":"four point five percent","lead":["What's the rate in the example?","示例里的比率是多少？"],"reply":["It says *four point five percent*.","写的是 4.5%。"]},
      {"scene":"defense","point":22,"xy":[870,254],"anchor":["bar chart","条形图"],"display":"4.05%","spoken":"four point zero five percent","lead":["How much did it change?","变化幅度多少？"],"reply":["It increased by *four point zero five percent*.","增加了 4.05%。"]}
    ]},
    {"id":"fractions/ratio","title":["Ratios","比例和比分"],"note":["Read a ratio with to. In a score, you may also hear just the two numbers. The order matters.","比例中间的冒号常读 to。比分也可能直接读两个数。先后顺序不同，结果就不同。"],"examples":[
      {"scene":"studio","point":46,"xy":[819,644],"anchor":["camera lens","相机镜头"],"display":"3:2","spoken":"three to two","lead":["What's the aspect ratio?","画面比例多少？"],"reply":["It's *three to two*.","三比二。"]},
      {"scene":"stadium","point":1,"xy":[718,492],"anchor":["running track","跑道"],"display":"2:3","spoken":"two to three","lead":["What was the score when you left?","你走时比分是多少？"],"reply":["It was *two to three*.","二比三。"]}
    ]},
    {"id":"fractions/slash","title":["Reading a slash","斜线怎么读"],"note":["The same slash can represent a label or a fraction. A vision chart commonly uses twenty twenty. Read test scores with out of.","斜线不总要读 slash。视力表里的20/20常直接念两个 twenty。说考了多少分可以用 out of。"],"examples":[
      {"scene":"vision","point":1,"xy":[470,142],"anchor":["eye chart","视力表"],"display":"20/20","spoken":"twenty twenty","lead":["How do you read that line on the chart?","视力表上这行怎么读？"],"reply":["You say *twenty twenty*.","读作两个 twenty。"]},
      {"scene":"classroom","point":63,"xy":[597,481],"anchor":["student","学生"],"display":"18/20","spoken":"eighteen out of twenty","lead":["What did you get on the quiz?","小测得了多少分？"],"reply":["I got *eighteen out of twenty*.","满分二十，我得十八。"]}
    ]},
    {"id":"fractions/eighth","title":["Small fractions","八分之一和八分之三"],"note":["Eighth is the denominator. Use eighths after three. Both fractions here are less than half an inch.","八分之一里分母读 eighth，八分之三则读 eighths。这里的单位是英寸。"],"examples":[
      {"scene":"hardware","point":41,"xy":[478,752],"anchor":["screw","螺丝"],"display":"1/8 in","spoken":"one eighth of an inch","lead":["How thick is that spacer?","垫片多厚？"],"reply":["It's *one eighth of an inch* thick.","八分之一英寸。"]},
      {"scene":"construction","point":83,"xy":[1087,775],"anchor":["take measurements","量尺寸"],"display":"3/8 in","spoken":"three eighths of an inch","lead":["How wide is the gap?","缝隙多宽？"],"reply":["About *three eighths of an inch*.","约八分之三英寸。"]}
    ]},
  ]},
  {"id":"counts","title":["Counts","大数与易听混"],"pairs":[
    {"id":"counts/teen","title":["Teen or ty?","十几与几十"],"note":["A clear final n helps distinguish fifteen from fifty. Stress can vary, so confirm the digits when it matters.","fifteen 结尾有 n，fifty 没有。语速和重音会变，重要数量可以逐位复述确认。"],"examples":[
      {"scene":"fair","point":56,"xy":[1034,818],"anchor":["ride tickets","游乐项目票"],"display":"15","spoken":"fifteen","lead":["How many ride tickets do we have?","有几张游乐券？"],"reply":["We have *fifteen* left.","还剩十五张。"]},
      {"scene":"warehouse","point":97,"xy":[537,395],"anchor":["count boxes","清点箱数"],"display":"50","spoken":"fifty","lead":["How many boxes are going out?","要发多少箱？"],"reply":["We're sending *fifty* today.","今天发五十箱。"]}
    ]},
    {"id":"counts/dozen","title":["Dozens","一打和半打"],"note":["A dozen is twelve. Half a dozen is six. Two dozen is twenty-four, usually without an s after a number.","a dozen 是十二个，half a dozen 是六个，two dozen 是二十四个。数字后接 dozen 通常不加 s。"],"examples":[
      {"scene":"market","point":69,"xy":[1333,718],"anchor":["egg carton","鸡蛋盒"],"display":"12 eggs","spoken":"a dozen eggs","lead":["How many eggs should I get?","要买多少鸡蛋？"],"reply":["Get *a dozen eggs*.","买一打。"]},
      {"scene":"bakery","point":8,"xy":[1312,496],"anchor":["bagel","贝果"],"display":"6 bagels","spoken":"half a dozen bagels","lead":["How many bagels would you like?","您要几个贝果？"],"reply":["*Half a dozen bagels*, please.","要半打，谢谢。"]}
    ]},
    {"id":"counts/hundred","title":["Hundreds with a zero","百位里的零"],"note":["In American English, one hundred six is common. You may also hear one hundred and six. Don't insert a zero in a quantity.","美式数数时 106 可以说 one hundred six，也会听到带 and 的说法。普通数量不用像编号那样逐个读零。"],"examples":[
      {"scene":"publiclibrary","point":6,"xy":[1128,166],"anchor":["bookshelf","书架"],"display":"106","spoken":"one hundred six","lead":["How many books were donated?","捐了多少本书？"],"reply":["We received *one hundred six*.","收到了106本。"]},
      {"scene":"community","point":10,"xy":[372,376],"anchor":["sign-up sheet","报名表"],"display":"160","spoken":"one hundred sixty","lead":["How many people registered?","有多少人报名？"],"reply":["We have *one hundred sixty* so far.","目前160人。"]}
    ]},
    {"id":"counts/thousand","title":["Grouping by thousands","千和万"],"note":["Read the commas from right to left to find the scale. Ten thousand has four zeros. One hundred thousand has five.","英语按千分组。中文一万是 ten thousand，十万是 one hundred thousand。"],"examples":[
      {"scene":"stadium","point":1,"xy":[718,492],"anchor":["running track","跑道"],"display":"10,000","spoken":"ten thousand","lead":["How many fans showed up?","来了多少球迷？"],"reply":["Around *ten thousand*.","大约一万人。"]},
      {"scene":"cityhall","point":1,"xy":[1410,160],"anchor":["city hall","市政厅"],"display":"100,000","spoken":"one hundred thousand","lead":["How many people live in town?","镇上住了多少人？"],"reply":["Roughly *one hundred thousand*.","约十万人。"]}
    ]},
    {"id":"counts/million","title":["Millions","百万和千万"],"note":["One million is a thousand thousands. One point two million means one million two hundred thousand.","一百万是 one million。1.2 million 是一百二十万，12 million 则是一千二百万。"],"examples":[
      {"scene":"conference","point":1,"xy":[219,145],"anchor":["registration","签到，注册"],"display":"1,200,000","spoken":"one point two million","lead":["How many views did the talk get?","报告播放量多少？"],"reply":["It got *one point two million* views.","播放量一百二十万。"]},
      {"scene":"office","point":84,"xy":[308,315],"anchor":["attend a meeting","参加会议"],"display":"12,000,000","spoken":"twelve million","lead":["How many downloads in all?","累计多少次下载？"],"reply":["We just passed *twelve million*.","刚超过一千二百万。"]}
    ]},
    {"id":"counts/billion","title":["Hundred million or billion?","亿和十亿"],"note":["One hundred million is a tenth of a billion in modern American English. Look at groups of three digits.","一亿是 one hundred million，十亿才是 one billion。先按逗号数三位一组，别按中文万位来读。"],"examples":[
      {"scene":"defense","point":40,"xy":[862,311],"anchor":["slide","幻灯片"],"display":"100,000,000","spoken":"one hundred million","lead":["How many records were in the sample?","样本里有多少条记录？"],"reply":["About *one hundred million*.","大约一亿条。"]},
      {"scene":"lab","point":1,"xy":[206,364],"anchor":["oscilloscope","示波器"],"display":"1,000,000,000","spoken":"one billion","lead":["How many readings in the whole set?","完整数据集有多少次读数？"],"reply":["There are *one billion* readings.","有十亿次读数。"]}
    ]},
    {"id":"counts/queue","title":["Tickets and windows","排队号和窗口号"],"note":["A ticket can be read digit by digit. A window number is often an ordinary number. Match the noun to the display.","排队票号可能逐位读，柜台号常按普通数读。不要听到一个数字就走，先看叫的是号码还是窗口。"],"examples":[
      {"scene":"dmv","point":2,"xy":[1484,88],"anchor":["queue display","叫号屏"],"display":"A016","spoken":"A zero one six","lead":["Which number did they call?","刚叫到几号？"],"reply":["They called *A zero one six*.","叫的是 A016。"]},
      {"scene":"cityhall","point":28,"xy":[1658,238],"anchor":["window number","窗口号"],"display":"Window 16","spoken":"window sixteen","lead":["Where should I take this form?","这张表送到哪里？"],"reply":["Take it to *window sixteen*.","送到十六号窗口。"]}
    ]},
    {"id":"counts/scale","title":["K and M","数字后的缩写"],"note":["In a count, K often means thousand and M means million. Say the whole number if the context is unclear.","在浏览量等计数中，K 常指千，M 常指百万。2.5K 是两千五，2.5M 是二百五十万。口头可以展开说。"],"examples":[
      {"scene":"studio","point":4,"xy":[1323,301],"anchor":["photo editor","图片编辑"],"display":"2.5K","spoken":"two thousand five hundred","lead":["How many people liked the photo?","照片有多少人点赞？"],"reply":["About *two thousand five hundred*.","大约两千五百人。"]},
      {"scene":"concert","point":1,"xy":[1060,230],"anchor":["lead singer","主唱"],"display":"2.5M","spoken":"two point five million","lead":["How many people watched the livestream?","直播有多少观众？"],"reply":["Around *two point five million*.","约二百五十万人。"]}
    ]},
  ]},
];
