// 每个板块由独立场景组成。@ 词组，> 连续对话，+ 带语境的补充问答，? 现场挑战。
const pathData = `
#租房
tour|预约看房|Touring an apartment|约好看房，问清房型、噪声、采光和每月实际花费。|美国房源写 one-bedroom 通常有独立卧室。问 Is this the actual unit? 可以确认眼前这套是不是将要出租的房子。
@先学这些|listing房源信息/available可租的/showing带看/unit套房/monthly rent月租/utilities水电燃气等公用费用/included已包含的/furnished带家具的/move-in date入住日期/neighborhood街区
@读懂房源|studio开间公寓/one-bedroom一居室/two-bedroom两居室/shared apartment合租公寓/private room独立房间/shared bathroom共用卫生间/ensuite bathroom卧室套内卫生间/condo产权公寓/townhouse联排住宅/single-family home独栋住宅/basement apartment地下室公寓/duplex双户住宅/walk-up无电梯楼房/floor plan户型图/square footage以平方英尺计的面积/vacancy空房
@预约带看|leasing office出租管理处/leasing agent租赁专员/property manager物业经理/owner房主/current tenant现租客/open house开放看房活动/virtual tour线上看房/in-person tour实地看房/model unit样板间/actual unit实际出租的那一套/time slot预约时段/weekday evening工作日晚上/weekend周末/confirm确认/reschedule改约/cancel取消预约
@查房间状况|natural light自然光/south-facing朝南的/draft漏进来的冷风/double-pane window双层玻璃窗/soundproofing隔音效果/water pressure水压/central heating集中供暖/air conditioning空调/in-unit laundry套内洗衣设施/washer洗衣机/dryer烘干机/closet衣橱/storage space储物空间/balcony阳台/patio露台/hardwood floor实木地板/carpet地毯
@看家具配置|sofa沙发/armchair扶手椅/floor lamp落地灯/coffee table茶几/rug地毯垫/cushion靠垫/side table边桌/houseplant室内绿植/bookshelf书架/dining table餐桌/desk书桌/mattress床垫/bed frame床架/blinds百叶窗/curtains窗帘/light fixture固定灯具
@算通勤和额外开销|commute通勤/walking distance步行可达的距离/bus stop公交站/transit access公共交通便利程度/street parking路边停车/reserved spot固定车位/bike storage自行车存放处/pet-friendly允许养宠物的/pet rent养宠月费/trash collection垃圾清运/water bill水费单/electricity电/gas燃气/internet service网络服务/parking fee停车费/move-in special入住优惠
@看房当面问|face the street临街/face the courtyard朝向内院/get plenty of light采光好/share a wall共用一面墙/hear the neighbors听得见邻居动静/let in a draft漏风/open the windows开窗/turn on the tap打开水龙头/test the water pressure试水压/measure the bedroom量卧室尺寸/fit a queen bed放得下大号双人床/keep a pet养宠物/have people over请人来家里/access the roof去楼顶/see another unit看另一套房
>Which listing are you calling about?|您问的是哪套房？|The studio on Pine Street. Is it still available?|松树街那间开间。还在出租吗？
>Yes. When would you like to see it?|是的。你想什么时候看？|Could we schedule a showing for Saturday morning?|能约周六上午看房吗？
>Ten works. Do you have any questions?|十点可以。还想了解什么？|Which utilities are included in the monthly rent?|月租包含哪些水电等费用？
+和室友算总价|A|What would we pay all in?|全算上我们要付多少？|Let’s add parking and internet first.|先把停车和网费加上。|all in|全都算上|熟人间算总数。问中介时可以说 What’s the total monthly cost?
+看完房交换意见|B|How do you feel about the street noise?|你觉得临街吵吗？|That’s a deal-breaker for me.|就这一点我就不考虑了。|deal-breaker|让人直接放弃的因素|朋友间表达底线，语气比较坚决。
?你只看到了样板间，想看将要入住的那套。|Would you like to apply today?|今天想申请吗？|Could I see the actual unit first?|Can I see the floor plan again?|Is parking included?|actual unit 指实际出租的那一套，平面图和样板间只能帮助了解户型。

lease|申请与签约|Applying and signing a lease|提交申请，确认入住前要交的钱、租期和续约方式。|deposit 和 fee 要分开问。先看书面明细，哪些可退、何时退、有哪些条件都要按合同及当地规定确认。
@先学这些|lease租约/application申请/security deposit押金/landlord房东/tenant租客/lease term租期/due date到期日/refundable可退的/sign签字/copy副本
@提交材料|rental application租房申请表/application fee申请费/photo ID带照片的证件/proof of income收入证明/pay stub工资单/bank statement银行对账单/employment letter在职证明/offer letter录用通知书/rental history租住记录/reference证明人/credit check信用核查/background check背景调查/guarantor担保人/co-signer共同签署人/approval批准/pending待处理
@核对首笔支出|first month’s rent首月租金/last month’s rent末月租金/holding deposit留房订金/key deposit钥匙押金/pet deposit宠物押金/broker’s fee中介费/administrative fee管理手续费/move-in fee入住费/prorated rent按实际天数折算的租金/one-time fee一次性费用/recurring charge周期性收费/nonrefundable不可退的/itemized breakdown分项明细/total due合计应付金额/payment receipt付款收据
@读租约条款|effective date生效日/start date起租日/end date结束日/fixed-term lease固定期限租约/month-to-month按月续租的/renewal续约/rent increase租金上涨/notice period提前通知期限/early termination提前解约/sublet转租/occupant居住人/guest policy访客规定/pet policy养宠规定/quiet hours安静时段/addendum补充协议/written consent书面同意
@付款和留档|rent payment房租支付/online portal线上服务平台/automatic payment自动付款/personal check个人支票/cashier’s check银行本票/money order汇票/grace period宽限期/late fee滞纳金/outstanding balance未付余额/initial here在此签姓名首字母/signature签名/electronic signature电子签名/signed copy已签字的副本/in writing以书面形式/attachment附件/renters insurance租客保险
@合租协调|co-tenant共同承租人/primary tenant主承租人/roommate agreement室友协议/individual lease个人租约/joint lease合租合同/lease takeover接手租约/subtenant转租入住者/replacement tenant接替租客/shared expenses共同开支/equal shares等额份额/separate payments各自付款/room size房间大小/master bedroom主卧/private entrance独立入口/house rules合住规定
@签字前再问|read it over仔细读一遍/ask for clarification请求澄清/get it in writing要求书面确认/request a change提出修改/agree on a date商定日期/attach a document附上文件/keep a copy留存副本/pay in advance预付/pay in installments分期支付/renew automatically自动续约/give written notice发出书面通知/end the lease early提前终止租约/add a roommate增加室友/remove my name移除我的姓名/check the total核对总额
>How long are you looking to rent?|你打算租多久？|I’d like a twelve-month lease.|我想签十二个月的租约。
>We’ll need a security deposit before move-in.|入住前要交押金。|Is the deposit refundable? What are the conditions?|押金可以退吗？有什么条件？
>They’re listed in the addendum.|条件在补充协议里。|Could you send me a copy before I sign?|可以在签字前发我一份吗？
+跟合租人商量|A|How much do we need up front?|我们一开始要付多少？|I’ll ask for a breakdown.|我去要一份明细。|up front|预先支付|只表示支付时间，不等于押金。
+核对合同|B|Are you ready to sign?|准备好签了吗？|I’d like to go over the fine print first.|我想先看看细则。|fine print|容易被忽略的细则|可以用来请求更多阅读时间。
?中介说了总数，你想知道每笔费用是什么。|The total is on the first page.|总额在第一页。|Could I get an itemized breakdown?|When does the lease end?|Can I pay online?|itemized 表示逐项列出。付款方式和到期时间是另外两个问题。

repair|公寓报修|Requesting maintenance|说清哪里坏了、什么时候开始，约好进屋维修的时间。|报修时先说房号，再说位置和可观察到的现象。drip 是一滴滴地漏，water is pooling 表示已经有积水。
@先学这些|maintenance维修服务/work order维修工单/leak漏水/kitchen sink厨房水槽/clogged堵住的/repair维修/technician维修人员/appointment预约/permission to enter入室许可/fixed修好了
@厨房和浴室|faucet水龙头/drain排水口/pipe管道/cabinet橱柜/showerhead淋浴喷头/bathtub浴缸/toilet马桶/flush冲水/running toilet一直在流水的马桶/water heater热水器/no hot water没有热水/low water pressure水压低/seal密封圈/drip滴水/back up污水倒灌/overflow溢出
@电器和供暖|outlet插座/light switch电灯开关/circuit breaker断路器/power outage停电/flicker闪烁/burned-out bulb烧坏的灯泡/thermostat温控器/radiator暖气片/AC unit空调机/heater暖气设备/fridge冰箱/freezer冷冻室/dishwasher洗碗机/garbage disposal水槽垃圾处理器/stove burner炉头/exhaust fan排气扇
@门窗和虫害|lock门锁/deadbolt门闩锁/door handle门把手/hinge合页/window screen纱窗/blinds百叶窗/stuck卡住的/loose松动的/cracked开裂的/peeling paint脱落的油漆/damp潮湿的/mold霉斑/musty smell霉味/pest control虫害防治/ants蚂蚁/roach蟑螂/mouse老鼠/bedbug臭虫
@跟进工单|submit a request提交申请/urgent紧急的/after-hours line非工作时间热线/service visit上门服务/plumber水管工/electrician电工/contractor承包商/time window上门时间段/available times可以安排的时间/schedule a visit预约上门/let someone in给人开门/temporary fix临时修复/replacement part替换零件/status update进度更新/reopen重新开启工单/follow up跟进
@说清位置和程度|under the sink水槽下方/behind the fridge冰箱后面/above the bathtub浴缸上方/along the wall沿墙边/near the ceiling靠近天花板/in the hallway在走廊里/on the left side在左侧/under the floorboards地板下面/around the window窗户周围/at the base底部/a slow drip缓慢滴漏/a steady stream持续一股水/a strong odor强烈异味/loud buzzing很响的嗡嗡声/intermittent noise断断续续的噪声
@房间哪里坏了|won’t turn on打不开电源/won’t shut off关不掉/keeps stopping老是停下/doesn’t drain排不出水/makes a clicking sound发出咔嗒声/leaks when it rains下雨时漏水/won’t lock锁不上/stopped cooling不制冷了/won’t heat up无法加热/has come loose松脱了/needs replacing需要更换/still not working还是不能用/happened again又出现了/every few minutes隔几分钟一次/since last night从昨晚开始
>What seems to be the problem?|出了什么问题？|There’s a leak under the kitchen sink in 3B.|3B 室厨房水槽下面漏水。
>When did it start?|什么时候开始的？|Last night. There’s water in the cabinet now.|昨晚。现在橱柜里已经有积水了。
>Can the technician enter while you’re out?|你不在家时维修员可以进去吗？|Please call me first. I can be home after two.|请先打给我。两点后我可以在家。
+给室友发消息|A|Is the AC still on the fritz?|空调还坏着吗？|Yeah, it keeps shutting off.|对，老是自己关掉。|on the fritz|出故障了|美式口语，报修时补上具体故障。
+问维修进度|B|Does the sink still leak?|水槽还漏吗？|It’s holding up so far.|目前看修好后还挺稳。|hold up|撑得住，仍能正常用|强调截至目前的情况。
?你同意周四上门，但必须先打电话。|Can we come by Thursday?|我们周四可以过去吗？|Yes, please call before you come over.|I won’t be around all week.|It started on Thursday.|come by 是顺路过来。用 before 说清先打电话再上门。

moveout|退租与押金|Moving out|预约验房，移交钥匙，追问押金扣款的具体依据。|walk-through 是一起走一遍查看房况。不要把练习里的日期当成当地退款期限。
@先学这些|move out搬走/notice通知/final inspection退租验房/return the keys归还钥匙/forwarding address后续收信地址/deposit refund押金退款/deduction扣款/damage损坏/cleaning fee清洁费/receipt收据
@安排搬家|moving date搬家日期/movers搬运人员/moving truck搬家车/quote报价/hourly rate小时费率/minimum charge最低收费/cardboard box纸箱/packing tape封箱胶带/bubble wrap气泡膜/dolly搬运手推车/loading dock装卸区/freight elevator货梯/reserve预订/disassemble拆卸/storage unit仓储间/donation捐赠
@对照入住记录|move-in checklist入住检查表/condition report房况记录/normal wear and tear正常使用损耗/pre-existing damage原有损坏/stain污渍/scuff mark擦痕/scratch划痕/dent凹痕/nail hole钉孔/faded paint褪色的油漆/broken tile破损瓷砖/missing item缺失物品/timestamp时间戳/before-and-after photos前后对比照片/walk-through现场查看
@清洁交接|vacate腾空住所/deep clean彻底清洁/sweep扫地/mop拖地/vacuum吸尘/wipe down擦净/empty the fridge清空冰箱/trash removal垃圾清运/bulky waste大件垃圾/personal belongings私人物品/mailbox key信箱钥匙/access card门卡/garage remote车库遥控器/meter reading仪表读数/disconnect service停用服务/mail forwarding邮件转寄
@核对扣款|remaining balance剩余款项/partial refund部分退款/full refund全额退款/repair cost维修费/labor工时费/materials材料费/invoice费用单/itemized statement逐项对账单/supporting documents证明材料/request clarification请求解释/dispute提出异议/refund check退款支票/mailing date寄出日期/processing time处理时间/written confirmation书面确认
@停用服务|final bill最后一期账单/closing balance结清时的余额/disconnection date停止服务日期/new service address新的服务地址/transfer service迁移服务/cancel autopay取消自动付款/return equipment归还设备/modem调制解调器/router路由器/return kit退还设备用的包装/return shipping退回运费/drop-off receipt交还凭条/confirmation code确认码/mailing address邮寄地址/change of address地址变更
@退房时怎么说|give notice of moving out通知准备搬走/confirm the last day确认最后一天/book the elevator预约电梯/fill nail holes填补钉孔/remove adhesive residue去除胶痕/take dated photos拍带日期的照片/document the condition记录房屋状况/leave the unit empty清空房间/hand over the keys交钥匙/sign the checklist在检查表上签字/keep the receipt留好凭证/ask about deductions询问扣款/attach supporting photos附上证明照片/challenge a charge对收费提出异议/check the refund status查询退款进度
>When do you plan to move out?|你打算什么时候搬走？|On the 28th. Can we schedule the final inspection then?|二十八号。能约那天验房吗？
>Sure. Can you return the keys that afternoon?|行。当天下午能还钥匙吗？|Yes. Where should I leave the garage remote?|可以。车库遥控器交到哪里？
>At the office. Do you have a forwarding address?|交到办公室。有后续收信地址吗？|I’ll email it today. When can I expect the deposit refund?|今天发邮件给你。押金预计什么时候退？
+和室友打扫|A|Can you give me a hand with the boxes?|能帮忙搬箱子吗？|Sure, I’ll grab the dolly.|行，我去拿手推车。|give me a hand|帮我一把|熟人之间请求帮忙。
+向物业核实|B|Any questions about the charges?|费用有什么疑问吗？|Could you walk me through the deductions?|能逐项解释一下扣款吗？|walk me through|一步步给我讲清楚|适合礼貌核对明细。
?墙上的刮痕入住时就有，想提供证据。|We noted a scratch on the wall.|我们发现墙上有道划痕。|It was there when I moved in. I have photos.|I left the keys at the office.|I’ll send my new address.|when I moved in 指入住时。补充照片说明你有当时的记录。

#医疗
clinic|打电话约诊|Booking a medical visit|说明是初诊还是复诊，问最早号源，预约中文口译。|new patient 通常指第一次在这家机构或这位医生处就诊。预约时确认地点、时间、所需材料和口译安排。
@先学这些|clinic诊所/appointment就诊预约/new patient初诊患者/follow-up复诊/opening可预约的空档/primary care初级医疗服务/provider医疗服务提供者/insurance card医保卡/interpreter口译员/check in到诊登记
@找科室|family medicine家庭医学科/internal medicine内科/pediatrics儿科/dermatology皮肤科/ophthalmology眼科/optometry视光服务/dentistry牙科/orthopedics骨科/cardiology心内科/neurology神经内科/gynecology妇科/physical therapy物理治疗/mental health services心理健康服务/urgent care紧急护理门诊/emergency department急诊科/specialist专科医生
@安排时间|first available最早可约的/same-day appointment当天的号/walk-in无需预约的就诊/cancellation list有人取消时的候补名单/morning slot上午时段/afternoon slot下午时段/in-person visit面诊/video visit视频问诊/telehealth远程医疗/reschedule改约/cancel取消/confirm确认/reminder提醒/office hours接诊时间/after-hours number非工作时间联系电话
@前台登记|receptionist前台人员/medical assistant医疗助理/waiting room候诊室/intake form初诊登记表/date of birth出生日期/legal name证件姓名/preferred name希望使用的称呼/photo ID照片证件/contact information联系方式/emergency contact紧急联系人/patient portal患者服务平台/medical records病历/referral转诊单/consent form同意书/privacy notice隐私告知书
@沟通需要|Mandarin普通话/Cantonese粤语/language assistance语言协助/phone interpreter电话口译员/in person当面/wheelchair access轮椅通道/accessible entrance无障碍入口/hearing aid助听器/large print大字版/support person陪同人员/spell your name拼写姓名/speak more slowly说慢一点/write it down写下来/text reminder短信提醒/call back回电
@约诊原因|annual checkup年度体检/routine visit常规就诊/first consultation首次咨询/specialist visit专科问诊/dental exam口腔检查/eye exam眼科检查/vaccination接种疫苗/lab appointment检验预约/blood draw抽血/imaging appointment影像检查预约/physical exam体格检查/prescription renewal续开处方/test results检查结果/second opinion另一位医生的意见/return visit复诊
@电话里改时间|earlier appointment更早的号/later in the day当天晚一点/first thing in the morning一早/after work下班后/during my lunch break午休期间/any day but Tuesday除周二外都行/at short notice临时/on the waiting list在候补名单上/if someone cancels如果有人取消/same doctor同一位医生/different location另一个地点/next available date下一个可约日期/leave a voicemail留语音消息/repeat the address重复地址/read that back复述确认
>Have you been here before?|您以前来过我们这里吗？|No, I’m a new patient. I’d like to make an appointment.|没有，我是初诊，想预约。
>We have an opening Thursday at ten.|周四十点有个空档。|That works. Could I get a Mandarin interpreter?|可以。能安排普通话口译吗？
>I’ll put in a request. Can you come a little early?|我会提交申请。您能提前一点来吗？|Yes. What do I need to bring to check in?|可以。登记要带什么？
+临时问号源|A|Let me see if we can fit you in.|我看看能否给您挤个时间。|Thanks. I can come in anytime today.|谢谢。今天我随时能来。|fit you in|挤出时间安排你|前台在查空档，尚未确认有号。
+朋友问预约结果|B|Did you get an appointment?|约到了吗？|They’re booked solid this week.|他们这周全约满了。|booked solid|约得满满的|常见口语，可接着询问候补。
?你需要把周四的号改到下周。|Would you like to cancel altogether?|您想直接取消吗？|I’d like to reschedule for next week.|Yes, please cancel it altogether.|I’ll be there Thursday.|reschedule 要换时间。cancel altogether 是彻底取消。

symptoms|向医生描述症状|Describing symptoms|用自己的话讲清位置、起始时间、变化、既往情况和担忧。|描述观察到的感觉即可。It hurts here 配合指出位置也能用。对话只练表达，不用于判断病情或决定治疗。
@先学这些|symptom症状/pain疼痛/started开始出现/constant持续的/comes and goes时有时无/getting worse越来越严重/getting better在好转/medical history病史/allergy过敏/medication正在使用的药物
@指出部位|forehead前额/temple太阳穴/jaw下巴及颌部/throat咽喉/neck颈部/shoulder肩膀/chest胸部/upper back上背部/lower back腰背部/abdomen腹部/side身体侧面/hip髋部/elbow手肘/wrist手腕/palm手掌/thumb拇指/knee膝盖/ankle脚踝/heel脚跟/toe脚趾
@说清感觉|sharp刺痛的/dull钝痛的/throbbing一跳一跳疼的/burning灼痛的/stabbing刀刺般的/sore酸痛的/tender触痛的/stiff僵硬的/swollen肿胀的/numb麻木的/tingling针刺麻感/itchy发痒的/cramp痉挛/pressure压迫感/tightness紧绷感/mild轻微的/severe剧烈的
@常见不适|fever发热/chills发冷/cough咳嗽/runny nose流鼻涕/stuffy nose鼻塞/sore throat喉咙痛/hoarse声音嘶哑/shortness of breath呼吸急促/headache头疼/dizziness头晕/fatigue乏力/nausea恶心/vomiting呕吐/diarrhea腹泻/constipation便秘/rash皮疹/bruise淤青/bleeding出血
@时间和诱因|since Monday从周一开始/for three days持续三天/suddenly突然/gradually逐渐/occasionally偶尔/every few hours每隔几小时/at night夜里/after meals饭后/at rest休息时/when I bend over弯腰时/on a scale of zero to ten按零到十分来衡量/trigger诱因/relief缓解/spread扩散/wake me up把我弄醒
@病史和复诊|chronic condition慢性病/previous surgery既往手术/family history家族病史/prescription drug处方药/supplement补充剂/side effect副作用/blood pressure血压/temperature体温/pulse脉搏/physical exam体格检查/blood test验血/urine sample尿样/X-ray射线检查/test results检查结果/next steps后续安排/visit summary就诊小结
@告诉医生具体影响|hurts to swallow吞咽时疼/hard to concentrate难以集中注意力/trouble sleeping睡眠困难/loss of appetite食欲减退/feeling faint感觉要晕倒/out of breath喘不过气来/can’t put weight on it患处不能承重/hurts to touch一碰就疼/worse in the morning早晨更严重/better with rest休息后好转/keeps coming back反复出现/only on one side只在一侧/first time this has happened第一次发生/never had this before以前未出现过/unsure when it started不确定何时开始
>What brings you in today?|今天哪里不舒服？|I have pain in my right wrist.|我的右手腕疼。
>When did it start? Is it constant?|什么时候开始的？一直疼吗？|It started three days ago. It comes and goes.|三天前开始的，时疼时不疼。
>Have you noticed anything that makes it worse?|发现什么情况会让它更疼吗？|It hurts more when I pick up a bag.|提包时更疼。
+跟朋友解释缺席|B|Are you coming tonight?|今晚你来吗？|I’m feeling under the weather.|我有点不舒服。|under the weather|身体不太舒服|和朋友说的笼统表达。问诊时再说具体症状。
+问诊结束前|A|Let’s go over the next steps.|我们一起过一下接下来的安排。|Could you write them down for me?|能帮我写下来吗？|go over|一起仔细过一遍|不确定时请对方逐项确认。
?对方询问症状多久出现一次。|How often does it happen?|多久发生一次？|About twice a day.|It started last Friday.|Mostly in my left knee.|how often 问频率。另两句分别回答何时开始、哪里不适。

pharmacy|药房取药与核对|At the pharmacy|确认药方是否收到，问清标签、用量和补配手续。|dose 是每次的量，frequency 是使用频率。以下问句用于请药师解释个人处方，不提供用药方案。
@先学这些|pharmacy药房/pharmacist药师/prescription处方/pick up领取/refill再次配药/label标签/dose一次用量/frequency使用频率/instructions使用说明/side effects副作用
@柜台听到的词|prescriber开方人/pharmacy technician药房技术员/prescription number处方编号/last name姓氏/ready for pickup可以领取/processing处理中/on file已存档/out of stock缺货/back order缺货待补/partial fill部分配发/transfer转到另一药房配药/renewal request续方申请/refills remaining剩余可补配次数/insurance coverage保险承保范围/out-of-pocket cost自付费用
@认剂型和包装|tablet药片/capsule胶囊/liquid药液/syrup糖浆/drops滴剂/eye drops滴眼液/nasal spray鼻喷剂/inhaler吸入器/cream乳膏/ointment软膏/patch贴剂/injection注射剂/packet小袋/vial小药瓶/blister pack泡罩包装/child-resistant cap儿童防护瓶盖/measuring cup量杯/oral syringe口服量药器
@读懂标签|strength规格/active ingredient有效成分/generic name通用名/brand name商品名/over-the-counter非处方的/prescription-only仅凭处方的/milligram毫克/milliliter毫升/by mouth口服/for external use only仅供外用/with food随餐/on an empty stomach空腹/as needed按需/expiration date有效期截止日期/storage储存/warning警示
@向药师提问|medication list用药清单/allergic reaction过敏反应/drug interaction药物相互作用/missed dose漏用的一次药/drowsiness困倦/dizziness头晕/upset stomach胃部不适/precaution注意事项/safe disposal安全处置/patient information leaflet患者用药说明书/duration使用时长/daily每日的/how much每次多少/how often多久一次/demonstrate演示
@配药遇到问题|in stock有现货/backordered暂时缺货待补货/estimated pickup time预计取药时间/prescription expired处方过期/no refills left补配次数用完了/insurance rejection保险结算被拒/prior authorization事先授权/prescriber approval开方人批准/covered alternative保险承保的替代选项/generic equivalent对应的仿制药/brand-name drug品牌药/price difference差价/discount card优惠卡/cash price不走保险的价格/home delivery送药到家
@请药师再讲一遍|pronounce the name念一下药名/confirm the strength确认规格/read the label读药品标签/check the spelling核对拼写/explain the abbreviation解释缩写/mark the line标出刻度/show me how演示给我看/with or without food是否需要随餐/how many days持续多少天/what to avoid要避免什么/when to call什么时候应打电话询问/ask about interactions询问相互作用/print the instructions打印说明/request an interpreter申请口译服务/repeat that slowly慢一点重复
>Are you picking up a prescription?|您来取处方药吗？|Yes. Has it come through from the clinic?|是的。诊所开的处方传过来了吗？
>We have it. Any questions about the label?|收到了。标签上有看不懂的吗？|Could you explain the dose and how often to take it?|能说明一下每次用量和多久用一次吗？
>Of course. Would you like written instructions too?|当然。还需要书面说明吗？|Yes, please. Who should I call about side effects?|好的。关于副作用我该联系谁？
+在窗口等药|A|Hang tight. I’ll check with the pharmacist.|稍等，我去问药师。|Thanks. I’ll wait here.|谢谢，我在这里等。|hang tight|先稍等一下|非正式的请稍候，不表示药已配好。
+听不清单位|B|Does that make sense?|讲明白了吗？|Just to double-check, did you say milligrams or milliliters?|再确认一下，您说的是毫克还是毫升？|double-check|再核对一遍|听清具体单位，请药师澄清。
?标签上的缩写不懂，你想让药师用日常用语解释。|Any questions before you go?|走之前还有问题吗？|Could you put these instructions in plain English?|Is the pharmacy open tomorrow?|How much do I owe?|in plain English 指用容易听懂的话说明，适合遇到专业缩写时使用。

billing|医保和医疗账单|Understanding a medical bill|分清保险说明和收费账单，核对服务日期、项目及自付金额。|美国医保的 EOB 是保险理赔说明，和医疗机构发来的账单要分开看。个人实际费用以保险计划和核对结果为准。
@先学这些|health insurance医疗保险/insurer保险公司/claim理赔申请/bill账单/EOB理赔说明/copay定额自付费/deductible免赔额/coinsurance按比例自付的部分/in network在保险网络内/itemized bill分项账单
@看保险卡|health plan医疗保险计划/member ID会员编号/group number团体编号/policyholder保单持有人/subscriber主参保人/dependent受保家属/effective date生效日/coverage period保障期间/customer service客服/provider directory医疗服务机构名录/primary care physician初级保健医生/specialist专科医生/referral转诊/prior authorization事先授权/out of network在保险网络外
@核对理赔单|explanation of benefits保险理赔说明全称/date of service服务日期/claim number理赔编号/billed amount机构申报金额/allowed amount计划认可的金额/plan paid保险已付/patient responsibility患者应承担金额/discount折扣/adjustment调整项/denied被拒的/pending待处理/processed已处理/reason code原因代码/duplicate claim重复申报/appeal申诉
@算清支出|premium保费/out-of-pocket maximum计划规定的自付上限/remaining deductible尚未达到的免赔额/covered service承保项目/exclusion除外项目/estimate预估费用/office visit门诊就诊/lab fee检验费/facility fee设施费/professional fee专业服务费/balance due应付余额/amount paid已付金额/credit balance账户结余/payment plan分期计划/financial assistance费用援助
@致电账单部门|billing department账单部门/account number账户编号/statement date出账日/due date付款截止日/charge收费项/billing code收费代码/duplicate charge重复收费/incorrect amount错误金额/proof of payment付款凭证/resubmit重新提交/corrected bill更正账单/review复核/reference number查询编号/written explanation书面说明/call back回电
@按就诊项目核单|office visit fee门诊费/specialist visit专科就诊/preventive care预防保健/urgent care visit紧急护理门诊就诊/emergency room visit急诊就诊/outpatient service门诊服务/inpatient stay住院/ambulance service救护车服务/imaging影像检查/blood work血液化验/diagnostic test诊断性检查/pathology病理检查/anesthesia麻醉/physical therapy物理治疗/prescription coverage处方药保障
@账单问题怎么问|match the dates核对日期/check the amount核对金额/look up the claim查找理赔申请/explain a charge解释收费/send a copy寄送副本/review the denial复核拒赔理由/contact the insurer联系保险公司/remove a duplicate移除重复项/correct an error更正错误/put the bill on hold暂缓处理账单/confirm the balance确认余额/request a payment plan申请分期/ask for an estimate询问预估费用/keep a record留存记录/call reference number本次通话查询号
>Are you calling about a bill or an EOB?|您问的是账单还是理赔说明？|I got both, and the amounts don’t match.|两个都收到了，金额对不上。
>What’s the date of service?|哪天就诊的？|May third. Could I get an itemized bill?|五月三日。可以给我分项账单吗？
>Sure. Which charge are you asking about?|好的。您想问哪一项？|The lab fee. It looks like it’s listed twice.|化验费。看起来列了两次。
+找对部门|A|Let me put you through to billing.|我帮你转到账单部门。|Could I have their direct number too?|也能给我他们的直拨号码吗？|put you through|把电话转过去|电话客服常用，后面接要转去的部门。
+核对金额|B|Does the total look right now?|现在总额看着对吗？|It still doesn’t add up. Can we check the lab fee?|还是对不上。能看看化验费吗？|doesn’t add up|数字对不上|在费用核对中说得委婉些，比指责对方更便于查清。
?你想确认某位医生是否在自己的保险网络内。|What would you like to check about this doctor?|您想核对这位医生的什么信息？|Is this doctor in network for my plan?|Is the office near the station?|When is the next opening?|要说清自己的保险计划，询问 in network。接受某种保险和在特定计划的网络内要分别确认。

#银行
account|到银行开户|Opening an account|说清账户用途，核对开户材料、月费和免收条件。|美国常说 checking account，英国常说 current account。开户条件和费用因机构、账户而异，要索取书面说明。
@先学这些|checking account日常收付账户/savings account储蓄账户/open an account开户/branch银行网点/debit card借记卡/monthly fee月费/minimum balance最低余额要求/direct deposit直接入账/ID身份证明/fee schedule收费明细表
@选账户|bank银行/credit union信用合作社/teller柜员/banker银行客户专员/account holder账户持有人/individual account个人账户/joint account联名账户/student account学生账户/interest利息/interest rate利率/annual percentage yield年化收益率/online banking网上银行/mobile banking手机银行/paper statement纸质账单/electronic statement电子对账单
@核对材料|government-issued ID政府签发的证件/passport护照/driver’s license驾照/proof of address地址证明/utility bill公用事业账单/lease agreement租约/mailing address邮寄地址/residential address居住地址/taxpayer identification number纳税人识别号/date of birth出生日期/contact details联系方式/occupation职业/employer雇主/signature card签名样卡/identification requirements身份证明要求
@费用和限制|opening deposit开户存款/maintenance fee账户管理费/waive免除/qualify符合条件/average daily balance日均余额/overdraft透支/overdraft fee透支费/insufficient funds余额不足/returned payment被退回的付款/ATM fee取款机手续费/foreign transaction fee境外交易手续费/withdrawal limit取款限额/inactivity fee账户闲置费/closing fee销户费/terms and conditions条款与条件
@启用服务|account number账户号码/routing number银行路由号码/temporary card临时卡/physical card实体卡/card activation银行卡激活/PIN个人识别码/checkbook支票簿/statement cycle账单周期/account alert账户提醒/low balance alert低余额提醒/paperless无纸化的/customer support客户支持/secure message安全站内信/address change更改地址/close an account销户
@手机银行与卡片|mobile app手机应用/login ID登录账号/password密码/biometric login生物识别登录/security question安全问题/one-time code一次性验证码/push notification推送通知/transaction alert交易提醒/card controls卡片管理/spending limit消费限额/digital wallet电子钱包/statement download账单下载/customer service line客服热线/appointment confirmation预约确认/nearest branch最近网点
@开户当面问|open a joint account开联名账户/add an account holder增加账户持有人/bring two forms of ID带两种身份证明/show proof of address出示地址证明/make an initial deposit存入首笔款项/keep a minimum balance维持最低余额/avoid monthly fees免掉月费/set up alerts设置提醒/order checks订购支票/activate my card激活我的卡/set a PIN设置识别码/change my address改地址/switch accounts更换账户/receive statements online网上收对账单/compare account options比较账户选项
>What kind of account would you like to open?|您想开哪种账户？|A checking account for everyday expenses.|用于日常开支的活期账户。
>Will you be setting up direct deposit?|您打算设置工资直接入账吗？|Possibly. Is there a monthly fee?|可能会。有月费吗？
>It depends on the account.|要看账户类型。|May I see the fee schedule and the waiver requirements?|可以看看收费表和免收条件吗？
+约时间办业务|A|Do you want to stop by tomorrow?|明天要过来一趟吗？|Yes. Do I need an appointment?|好。需要预约吗？|stop by|顺道过来|柜员在邀请你来网点。
+同学聊开户|B|Which account did you choose?|你选了哪种账户？|I’m still shopping around.|我还在货比三家。|shop around|多问几家再决定|比较不同机构的条件，语气随意。
?你听说月费可能免掉，想问具体条件。|There’s a monthly maintenance fee.|有每月账户管理费。|What do I need to do to have it waived?|Where is the nearest ATM?|How long will the card take to arrive?|waive a fee 是免收费用。不要把已经付费后的退款 refund 和免收混为一谈。

cash|取现与存支票|Using an ATM and depositing checks|看懂取款机提示，到柜台存支票，问清钱什么时候可用。|current balance 和 available balance 可能不同。问 When will the funds be available? 可以确认何时能用这笔钱。
@先学这些|ATM自动取款机/withdraw提取/deposit存入/cash现金/check支票/balance余额/available balance可用余额/receipt凭条/hold暂时冻结或延迟可用/funds资金
@取款机界面|insert your card插卡/tap your card感应刷卡/enter your PIN输入个人识别码/select an account选择账户/cash withdrawal现金提取/balance inquiry查询余额/other amount其他金额/continue继续/confirm确认/cancel取消/clear清除输入/print receipt打印凭条/another transaction再办一笔/remove your card取回银行卡/take your cash取走现金
@到柜台换零钱|denomination面额/bill纸币/coin硬币/ones一美元纸币/fives五美元纸币/tens十美元纸币/twenties二十美元纸币/quarter二十五美分硬币/dime十美分硬币/nickel五美分硬币/penny一美分硬币/roll of quarters一卷二十五美分硬币/small bills小面额钞票/change零钱/break a hundred把百元钞票换开
@读写支票|payee收款人/payer付款人/check number支票号码/pay to the order of付给下列收款人/amount in words大写金额/memo备注/signature签名/endorse背书签名/back of the check支票背面/deposit slip存款单/mobile deposit手机拍照存支票/cash a check兑现支票/personal check个人支票/cashier’s check银行本票/voided check作废支票
@发现问题|daily limit每日限额/service fee服务费/out of service暂停服务/out of cash取款机现金用尽/card retained卡被吞了/transaction declined交易被拒/incorrect PIN识别码不正确/no cash dispensed未吐钞/partial amount只收到部分金额/ATM location取款机位置/transaction ID交易编号/business day工作日/cutoff time当日业务截止时间/pending deposit待处理的存款/release date解除限制日期
@辨认银行设备|card reader读卡器/keypad数字键盘/touchscreen触摸屏/cash dispenser出钞口/deposit slot存款口/receipt printer凭条打印机/ATM lobby自助银行大厅/drive-up ATM免下车取款机/night depository夜间投款箱/deposit envelope存款信封/withdrawal slip取款单/transaction record交易记录/counter柜台/teller window柜员窗口/coin counter硬币计数机
@柜员会怎么问|cash or check现金还是支票/checking or savings日常账户还是储蓄账户/how much in total总共多少/in small bills用小面额钞票/in large bills用大面额钞票/all in cash全部现金/any cash back需要取部分现金吗/into this account存入这个账户/both sides of the check支票正反面/one more transaction再办一笔/print a copy打印一份/count it again再数一遍/exact amount准确金额/remaining funds剩余资金/available today今天就能用
>Would you like to cash this check?|您要把这张支票兑现吗？|I’d like to deposit it into my checking account.|我想把钱存入日常收付账户。
>Would you like any cash back?|要取一部分现金吗？|No, thanks. When will the funds be available?|不用，谢谢。这笔钱什么时候能用？
>Let me check whether there’s a hold.|我看看是不是需要等一段时间。|Could I get a receipt as well?|也可以给我一张凭条吗？
+柜台换钞|B|How would you like the cash?|现金要什么面额？|Could I get it in twenties?|可以给我二十美元一张的吗？|in twenties|用二十美元面额|这里问 how 是问要哪种面额。
+在自助区|A|That machine’s acting up.|那台机器有点不对劲。|I’ll talk to the teller.|我去问柜员。|acting up|出故障|非正式表达。向柜员说明具体情况时可说 It didn’t dispense any cash.
?取款机没吐钞，但账户显示已扣款。|Did you receive any cash?|您拿到现金了吗？|No, but my account was debited.|Yes, I got the full amount.|I’d like smaller bills.|debited 表示钱已从账户扣除。把有无拿到钱和账户显示分开讲。

payments|转账与缴费|Sending money and paying bills|区分一次性和定期转账，确认到账时间、手续费和收款信息。|scheduled 只表示安排好了。问清何时扣款、何时到账，跨境汇款再核对币种和收款金额。
@先学这些|transfer转账/recipient收款人/amount金额/one-time payment单次付款/recurring payment定期付款/due date到期日/arrival date到账日期/transfer fee转账手续费/exchange rate汇率/confirmation number确认编号
@选择渠道|bank transfer银行转账/internal transfer行内转账/external account外部账户/wire transfer电汇/ACH transfer美国自动清算所转账/international transfer国际转账/domestic transfer境内转账/bill pay账单支付服务/automatic debit自动扣款/payment app支付应用/payment request收款请求/send money汇款/receive money收款/split a payment分摊款项/linked account关联账户
@填写转账信息|sender汇款人/beneficiary收款受益人/recipient bank收款银行/bank address银行地址/routing number银行路由号/account number银行账号/SWIFT code银行国际识别代码/currency币种/source account转出账户/destination account转入账户/payment reference付款附言/purpose of payment付款用途/invoice number发票编号/nickname收款人备注名/verify核实
@设定缴费计划|biller收款单位/autopay自动付款/statement balance账单余额/minimum payment最低还款额/full amount全额/fixed amount固定金额/billing cycle账单周期/send date发款日/delivery date送达日期/start date开始日期/end date结束日期/weekly每周/biweekly每两周一次/monthly每月/edit schedule修改计划
@问清进度|scheduled已预约/pending待处理/in progress处理中/completed已完成/failed失败/returned已退回/canceled已取消/posted已入账/processing time处理时长/daily cap每日上限/cutoff业务截止点/recipient gets收款人实收/intermediary bank中间行/trace number追踪编号/transfer history转账记录
@跨境汇款|international wire国际电汇/remittance汇款/originating bank汇出行/receiving bank收款行/intermediary fee中间行手续费/foreign currency外币/local currency当地货币/conversion货币兑换/quoted rate报价汇率/rate lock汇率锁定/exchange rate markup汇率加价/total cost总成本/estimated delivery预计到账时间/payment status付款状态/transfer receipt转账凭证
@改错和追踪|pending transfer待处理转账/incorrect recipient收款人有误/wrong account账户错误/missing payment未收到款项/failed transfer转账失败/duplicate payment重复付款/change the date修改日期/cancel a payment取消付款/stop payment止付/request a trace请求追踪款项/check the status查询状态/confirm receipt确认收到/refund request退款申请/return reason退回原因/payment confirmation付款确认
>Is this a one-time payment or a recurring payment?|这笔款是一次付还是定期付？|Just once. It’s for this month’s rent.|只付一次，是这个月的房租。
>What date should we send it?|希望哪天转出？|It’s due Friday. What’s the earliest arrival date?|周五到期。最早什么时候能到账？
>Let me check the options.|我帮您看看有哪些选择。|Is there a transfer fee for either option?|这两种方式有哪种收手续费吗？
+室友核对房租|A|Did the payment go through?|付款成功了吗？|It still says pending.|还显示待处理。|go through|交易成功办妥|口语中问是否处理成功，不能据此推断已到账。
+询问自动付款|B|Should we schedule it monthly?|要设成每月付款吗？|Let’s hold off for now.|先等等再说。|hold off|暂时先不做|明确暂不设置，不代表已取消别的计划。
?对方给了扣款日期，你要问收款人何时拿到钱。|It leaves your account on Monday.|周一从您账户转出。|When will the recipient get the money?|Can I rename the account?|Is Monday the send date?|send date 是转出日期，recipient get the money 问收款一端。

cardhelp|丢卡与陌生扣款|Reporting a card problem|说明卡是否还在手里，区分不认识的扣款和重复收费，留下查询编号。|说 I don’t recognize this charge 表示这笔我认不出来。明确未授权时可说 I didn’t authorize it。练习不需要输入任何真实卡号或验证码。
@先学这些|lost card遗失的卡/stolen card被盗的卡/charge扣款/merchant商户/transaction交易/unauthorized未经授权的/duplicate重复的/dispute提出争议/replacement card补发的卡/case number案件查询号
@认卡和识别状态|credit card信用卡/debit card借记卡/physical card实体卡/digital wallet数字钱包/cardholder持卡人/last four digits末四位/expiration date到期日/chip芯片/contactless非接触式的/declined被拒的/expired已过期的/damaged损坏的/missing找不到的/locked已锁定的/billing address账单地址
@查看明细|recent activity近期交易/transaction date交易日期/posting date入账日期/merchant name商户名称/description交易描述/location交易地点/online purchase网购/in-store purchase门店购买/subscription续订服务/trial period试用期/recurring charge定期扣费/temporary hold临时预授权占款/reversal冲正/refund退款/partial credit部分退回款项
@联系发卡行|card issuer发卡机构/fraud department欺诈处理部门/customer service number客服电话/security alert安全提醒/identity verification身份核实/report a loss挂失/freeze the card冻结卡片/unlock解锁/block a transaction拦截交易/cancel the card注销卡片/replace补发/expedited delivery加急寄送/shipping address寄送地址/activation启用/confirmation email确认邮件
@跟进调查|billing error记账错误/incorrect amount错误金额/missing refund未到账的退款/canceled order已取消的订单/supporting evidence证明材料/receipt收据/screenshot截图/correspondence往来记录/dispute form争议表格/investigation调查/provisional credit临时入账的款项/status update进度更新/resolution处理结果/appeal申诉/written response书面答复
@常见商户描述|online retailer电商商户/subscription service订阅服务/ride service叫车服务/hotel deposit酒店押金/restaurant tip餐厅小费/gas station hold加油站预授权/car rental charge租车扣款/membership renewal会员续费/foreign currency purchase外币购物/merchant category商户类别/parent company母公司/billing descriptor账单上的商户描述/settled amount结算金额/original amount原始金额/currency conversion货币换算
@说清异常情况|I still have my card.卡还在我这里。/I lost my wallet.我钱包丢了。/I didn’t make this purchase.这笔消费不是我做的。/I recognize the store.我认识这家店。/The amount is different.金额不一样。/I canceled the subscription.我取消过订阅。/I never got the item.我没收到商品。/The refund hasn’t arrived.退款还没到。/Can you block the card?能停用这张卡吗？/Can you check the status?能查一下进度吗？/Do I need a new card?我需要换卡吗？/When was it posted?什么时候入账的？/Is it still pending?还在处理中吗？/Please send me a copy.请发我一份副本。/How can I follow up?我怎么跟进？
>Do you still have your card?|卡还在您手里吗？|Yes, but I don’t recognize this charge.|在，但这笔扣款我认不出来。
>Do you recognize the merchant?|您认识这家商户吗？|No. I didn’t authorize this transaction.|不认识。我没有授权这笔交易。
>We can open a dispute.|我们可以登记争议。|What happens next? Could I have the case number?|接下来怎么办？能给我查询编号吗？
+给银行说明情况|B|What looks wrong on your statement?|对账单上哪里不对？|I was charged twice for the same order.|同一个订单收了我两次钱。|charged twice|被扣了两次钱|比直接说 fraud 更贴合重复收费的情形。
+跟家人说丢卡|B|Did you find your card?|找到卡了吗？|No, I’ve looked everywhere.|没，我到处都找过了。|looked everywhere|到处都找过了|熟人间强调已经仔细找过。
?你认识这家店，但账单上的金额错了。|Did you make this purchase?|这笔购物是您本人做的吗？|Yes, but the amount is wrong.|No, I’ve never been there.|I lost my card last week.|先确认确实买过，再区分金额错误与未经授权。

#驾驶
rental|租车与取车|Picking up a rental car|问清车型、还车时间和油量，取车前请工作人员记录已有划痕。|美国租车柜台常说 rental car，英国也常见 car hire。问 What’s included? 时让对方区分已含费用和可选项目。
@先学这些|rental counter租车柜台/reservation预订/driver’s license驾照/additional driver额外驾驶人/automatic自动挡的/fuel policy燃油规则/pickup取车/drop-off还车/scratch划痕/rental agreement租车合同
@挑选车型|economy car经济型车/compact car紧凑型车/midsize car中型车/full-size car大型车/sedan轿车/hatchback掀背车/SUV运动型多用途车/minivan小型厢式客车/pickup truck皮卡/convertible敞篷车/hybrid混合动力车/electric vehicle电动汽车/manual transmission手动变速箱/all-wheel drive全轮驱动/trunk space后备箱空间
@核对报价|daily rate日租金/weekly rate周租金/unlimited mileage不限里程/mileage cap里程上限/one-way rental异地还车租赁/one-way fee异地还车费/airport surcharge机场附加费/taxes and fees税费/security deposit押金/authorization hold预授权占款/optional extra可选附加项目/coverage保障范围/deductible免赔额/damage waiver损坏责任减免条款/late return fee逾期还车费
@车身验车|inspection验车/pre-existing damage已有损伤/dent凹痕/scuff擦痕/crack裂纹/windshield前挡风玻璃/side mirror外后视镜/headlight前灯/taillight尾灯/bumper保险杠/hood引擎盖/trunk后备箱/tire轮胎/rim轮辋/license plate车牌/odometer里程表
@取还车手续|key fob遥控钥匙/parking stall停车位/vehicle number车辆编号/rental period租用时段/return location还车地点/after-hours return营业时间外还车/key drop box钥匙投递箱/full tank满箱油/prepaid fuel预付燃油/refueling charge补油费/return inspection还车验车/final receipt最终收据/extend the rental延长租期/roadside assistance道路救援/toll pass通行费电子标签
@提车前试设备|seat adjustment座椅调节/mirror controls后视镜调节按钮/headlights前灯/parking sensors泊车雷达/backup camera倒车影像/cruise control巡航控制/charging port充电接口/phone mount手机支架/navigation system导航系统/air conditioning空调/child seat儿童座椅/trunk release后备箱开启装置/fuel door release油箱盖开关/parking brake驻车制动/roadside kit车载应急包
@柜台问清楚|pick it up early提前取车/return it late晚还车/drop it off elsewhere异地还车/change the pickup time修改取车时间/add a second driver增加第二位驾驶人/include all taxes包含所有税费/decline an add-on谢绝附加项目/confirm the mileage核对里程/inspect the car检查车辆/mark the damage标出损伤/take a picture拍照/get a written quote索取书面报价/request a different car要求换车/extend by a day续租一天/keep the fuel receipt留好加油收据
>What name is the reservation under?|用什么名字订的？|Lin. I booked an automatic.|姓林。我订的是自动挡。
>Will anyone else be driving?|还有其他人开车吗？|Yes. How do I add an additional driver?|有。怎么添加另一名驾驶人？
>We’ll go over that at the counter.|我们在柜台说明。|Could you also note this scratch on the rental agreement?|能把这道划痕也记到租车合同上吗？
+柜台提出升级|A|Would you like to bump up to an SUV?|要不要升到 SUV？|What would that cost in total?|那样总共多少钱？|bump up to|往上升一档|随口提出升级，不表示免费。
+同伴检查行李|B|Will all our bags fit?|我们的包都放得下吗？|It’ll be a tight squeeze.|估计得挤一挤。|a tight squeeze|空间很紧|形容空间刚刚够。
?你要确认原有的车身凹痕已经记下。|Any concerns before you leave?|出发前还有什么问题？|Is that dent already on the inspection report?|Can I return it early?|Where’s the nearest gas station?|dent 是凹痕，inspection report 是验车记录。

road|认路标与听导航|Reading signs and directions|听懂靠左、并线和出口编号，分清车道、路肩与匝道。|练习以常见美国道路用语为例。导航录音和题目只练听辨，实际驾驶按当地规则及现场标志。
@先学这些|lane车道/exit出口/merge并入车流/yield让行/shoulder路肩/intersection交叉路口/ramp匝道/detour绕行/keep right靠右行驶/speed limit限速
@驾驶座上|steering wheel方向盘/dashboard仪表台/gearshift换挡杆/rearview mirror车内后视镜/speedometer车速表/fuel gauge油量表/turn signal转向灯/hazard lights双闪灯/brake pedal刹车踏板/accelerator油门踏板/parking brake驻车制动/wipers雨刷/defroster除雾装置/seat belt安全带/air vent出风口/high beams远光灯
@路牌上的字|stop停车标志/one way单行/no entry禁止进入/do not enter禁止驶入/wrong way逆行警示/no through traffic禁止过境车辆/dead end前方无通路/road closed道路封闭/road work施工/left turn only仅限左转/no U-turn禁止掉头/lane ends本车道即将结束/school zone学校区域/pedestrian crossing行人过街处/railroad crossing铁路道口/slippery when wet雨天路滑
@跟着导航|head north向北走/bear left向左前方走/stay in the right lane留在右车道/take the next exit走下个出口/make a U-turn掉头/continue straight继续直行/at the light在红绿灯处/in half a mile半英里后/just past刚过/before the bridge桥前/second right第二个右转路口/roundabout环岛/third exit第三个出口/rerouting正在重新规划路线/you’ve arrived已到达
@认清道路|freeway高速公路/interstate州际公路/highway公路/frontage road辅路/on-ramp入口匝道/off-ramp出口匝道/overpass跨线桥/underpass下穿通道/median中央隔离带/divider分隔设施/crosswalk人行横道/sidewalk人行道/bike lane自行车道/bus lane公交车道/carpool lane合乘车道/toll road收费公路
@描述路况|traffic jam堵车/rush hour高峰时段/stop-and-go走走停停的/bottleneck拥堵路段/lane closure车道关闭/construction zone施工区/flagger施工交通指挥员/traffic cone路锥/blind spot盲区/sharp curve急弯/steep grade陡坡/speed bump减速带/pothole坑洼/fog雾/poor visibility能见度低
@路口听懂地标|the far left lane最左侧车道/the middle lane中间车道/the right fork右边岔路/ahead on your left左前方/at the next light下一个红绿灯处/after the tunnel过隧道后/before the intersection路口前/on the other side另一边/across the bridge桥对面/around the bend转弯之后/at the bottom of the hill坡底/at the top of the hill坡顶/just beyond the sign标牌刚过去一点/the next block下一个街区/the entrance on the right右侧入口
>What does the sign say?|标志上写什么？|It says the right lane ends ahead.|上面说前方右侧车道结束。
>Which exit are we looking for?|我们找哪个出口？|Exit fourteen, not forty.|十四号出口，不是四十号。
>Do we go over the bridge?|我们过桥吗？|The map shows a detour before the bridge.|地图显示桥前有绕行路线。
+副驾驶提醒同伴|A|We just missed our turn.|我们刚错过转弯处了。|What does the map show now?|地图现在怎么显示？|miss our turn|错过转弯处|这里的 turn 是转弯处，不是轮到谁。
+给朋友报到达时间|B|Are you close?|快到了吗？|We’re stuck in traffic.|我们堵路上了。|stuck in traffic|堵在路上|向等你的人说明迟到原因。
?练听力，导航说的是第二个能右转的路口。|Take the second right.|在第二个路口右转。|So we pass the first right?|So we turn right here at the first one?|So it’s the second left?|second right 数可以右转的路口，不是第二条车道。

fuel|加油、充电与停车|Fuel, charging and parking|报油泵号和金额，分清按时计费、车位号和车牌号。|美国的 gas station 指加油站，英国常说 petrol station。燃油或充电规格应向车主、租车方或车辆说明书确认。
@先学这些|gas station加油站/pump加油机/regular普通标号汽油/diesel柴油/fill up加满油/charging station充电站/parking meter停车计时收费器/space number车位号/license plate number车牌号/hourly rate每小时费用
@加油机旁|gasoline汽油/unleaded无铅汽油/premium高标号汽油/midgrade中档汽油/octane rating辛烷值标号/gallon美制加仑/price per gallon每加仑价格/nozzle加油枪/hose油管/fuel cap油箱盖/fuel door油箱外盖/fuel tank油箱/full service有人服务的/self-service自助式的/gas gauge油量表
@柜台付款|prepay预付/pay at the pump在油泵处付款/pay inside进店付款/cashier收银员/debit借记支付/credit信用支付/billing ZIP code账单邮编/authorization预授权/declined被拒的/receipt收据/change找零/refund退还款项/car wash洗车/air pump充气泵/convenience store便利店
@电车充电|charger充电桩/charging port充电口/connector接头/adapter转接头/cable电缆/fast charging快速充电/charging session单次充电过程/start charging开始充电/stop charging停止充电/battery level电量/estimated range预计续航/available可用的/occupied使用中的/out of order故障中/idle fee占位费
@停车场标识|parking lot停车场/parking garage多层停车库/street parking路边停车/parallel parking侧方停车/valet parking代客停车/permit only仅限持证者/reserved预留的/accessible parking无障碍车位/loading zone装卸区/no parking禁止停车/no stopping禁止停留/tow-away zone违停车拖走区/time limit时限/overnight parking过夜停车/parking validation停车优惠认证
@计费和离场|parking ticket停车罚单或停车场凭票/entry ticket入场票/pay station自助缴费机/flat rate统一收费/daily maximum每日最高收费/early bird rate早到优惠价/parking session停车计费时段/zone number区域编号/expiration time截止时间/extend time延长时间/remaining time剩余时间/lost ticket遗失停车票/exit gate出口闸机/barrier arm道闸杆/parking attendant停车场工作人员
@看懂限时和费用|per hour每小时/per day每天/first hour free首小时免费/two-hour limit限时两小时/daily rate日费率/weekday rate工作日费率/weekend rate周末费率/event rate活动期间费率/except holidays节假日除外/residents only仅限居民/visitor parking访客停车位/pay on arrival到达付费/pay before exiting离场前缴费/keep your ticket保留停车票/display receipt展示停车凭条
>Which pump are you on?|你在几号油泵？|Pump six. Can I prepay here?|六号。我能在这儿预付吗？
>Sure. How much would you like?|可以，想加多少钱？|Thirty dollars on six, please.|六号泵，三十美元，谢谢。
>Would you like a receipt?|要收据吗？|Yes, please. Is there an air pump here too?|要的。这里也有充气泵吗？
+加油前看油表|B|Do we need gas?|需要加油吗？|We’re running low.|油快不够了。|running low|剩得不多|也可说 running low on battery 表示电量不多。
+餐厅问停车|A|We validate parking.|我们可以提供停车优惠认证。|How much time does that cover?|能抵多长时间？|validate parking|确认停车优惠|具体减免时长和金额要另问。
?停车机要的是车牌号。|Please enter your license plate number.|请输入车牌号。|It’s the number on the car’s plate.|It’s the number painted on the parking space.|It’s the number on the pump.|plate 是车牌，space 是车位，pump 是油泵。

breakdown|车辆故障与求助|Calling roadside assistance|说清所在道路、行驶方向、最近地标和车辆能否移动。|本课练习已停妥后如何打电话描述情况。道路救援和紧急求助是不同场景，不根据这里的例句判断事故责任或决定现场处置。
@先学这些|roadside assistance道路救援/breakdown车辆故障/flat tire瘪胎/dead battery没电的电瓶/tow truck拖车/location位置/direction方向/mile marker英里里程标/warning light警示灯/repair shop修车厂
@车出了什么问题|won’t start无法启动/stalled熄火了/overheated过热了/strange noise异响/rattling咔嗒响/squealing尖锐吱响/vibration震动/burning smell焦糊味/fluid leak液体泄漏/low tire pressure胎压低/check engine light发动机故障灯/oil pressure机油压力/locked out被锁在车外/lost keys钥匙丢失/out of gas没油了
@说清位置|northbound向北的/southbound向南的/eastbound向东的/westbound向西的/highway number公路编号/nearest exit最近出口/cross street相交街道/landmark地标/rest area休息区/parking lot停车场/right shoulder右侧路肩/roadside路旁/near the entrance入口附近/map pin地图定位点/current location当前位置
@等待救援|dispatcher调度员/service request救援申请/membership number会员号/policy number保险单号/callback number回拨号码/vehicle make汽车品牌/model车型/model year车型年份/color颜色/plate number车牌号码/jump-start搭电启动/spare tire备胎/towing拖车服务/destination送达地点/estimated arrival预计到达
@描述碰撞|collision碰撞/minor accident轻微事故/rear-end collision追尾/fender bender小剐蹭/damaged bumper保险杠受损/cracked windshield前挡玻璃破裂/broken mirror后视镜破损/injury受伤/passenger乘客/witness目击者/insurance information保险信息/incident report事件报告/report number报告编号/photos照片/claim number理赔编号
@送去检修|mechanic汽车维修技师/diagnostic fee故障检测费/estimate估价/parts零件/labor人工费/inspection检查/replace更换/brake pads刹车片/oil change更换机油/tire rotation轮胎换位/warranty保修/approval同意授权/turnaround time维修所需时间/ready for pickup可取车/loaner car临时代步车
@修车厂追问|diagnose the problem检查问题原因/check the battery检查电瓶/test the brakes检查刹车/replace the tire更换轮胎/repair the damage修复损坏/order a part订购零件/parts and labor配件和人工费用/in stock有库存/on back order正在等补货/written estimate书面估价/extra charge额外收费/covered under warranty属于保修范围/get my approval先征得我同意/ready by Friday最晚周五修好/pick it up取回车辆
>Where are you calling from?|您现在在哪里？|I’m at the rest area just past exit eight, heading north.|我在北行过八号出口后的休息区。
>What seems to be wrong with the car?|车是什么情况？|It won’t start. I’m not sure why.|发动不起来，不确定原因。
>What’s the make and model?|车辆品牌和型号是什么？|It’s a blue Honda Civic. When can someone get here?|蓝色本田思域。大概多久能到？
+给同伴打电话|B|Are you still on the road?|你们还在路上吗？|The car broke down at a rest stop.|车在休息站坏了。|broke down|抛锚了|break down 的过去式，描述车坏了。
+维修店回电|A|We can take a look this afternoon.|下午我们能检查一下。|Could you call me with an estimate first?|能先打电话给我报个价吗？|take a look|先看看，检查一下|表示检查，没承诺当天下午修好。
?接线员想确认车在公路哪一侧。|Which direction were you traveling in?|您当时往哪个方向开？|Northbound, toward Portland.|It’s a blue sedan.|It happened twenty minutes ago.|方向加目的地方向便于定位，另外两项讲的是车型和时间。

#职场
interview|投简历与面试|Applying for a job|约面试时间，讲清自己做过什么，追问岗位和后续流程。|面试官问 Tell me about yourself 时，可以从现在的工作、相关经历和应聘动机说起。下面的经历和数字都是示例。
@先学这些|job opening招聘岗位/résumé简历/cover letter求职信/recruiter招聘人员/interview面试/experience经验/role职位职责/availability有空的时间/position职位/next steps后续安排
@读招聘信息|job description职位描述/responsibilities职责/qualifications任职资格/required必需的/preferred优先考虑的/entry-level入门级的/full-time全职的/part-time兼职的/permanent长期雇用的/contract role合同制岗位/internship实习/remote远程的/hybrid混合办公的/on-site现场办公的/salary range薪资范围/application deadline申请截止时间
@整理申请|applicant申请人/candidate候选人/referral内推/portfolio作品集/writing sample写作样本/reference推荐人/education教育背景/work history工作经历/skills技能/certification专业认证/degree学位/graduation date毕业日期/employment gap职业空档期/apply online在线申请/application status申请状态/shortlist入围名单
@安排面试|phone screen电话初筛/hiring manager用人经理/panel interview多人面试/video call视频通话/technical interview技术面试/behavioral question行为面试题/case study案例分析/time slot时段/time zone时区/calendar invite日历邀请/reschedule另约时间/confirm attendance确认出席/interview round面试轮次/final round终面/follow-up email后续邮件
@说清个人贡献|led带领了/coordinated协调了/designed设计了/implemented实施了/improved改善了/reduced减少了/increased提高了/measurable result可量化的结果/challenge挑战/approach做法/outcome结果/strength优势/area for improvement可改进之处/take ownership主动负责/meet a deadline按期完成/resolve a conflict化解分歧
@讨论录用|job offer录用邀请/offer letter录用通知书/start date到岗日期/base salary基本工资/hourly wage时薪/bonus奖金/benefits福利/paid time off带薪休假/health plan健康保险计划/relocation搬迁/notice period提前通知期/negotiate协商/accept an offer接受录用/decline an offer婉拒录用/decision deadline答复期限
@面试中描述能力|solve a problem解决问题/handle pressure应对压力/manage a team管理团队/work independently独立工作/train a colleague培训同事/meet a target完成目标/streamline a process简化流程/prioritize tasks安排任务优先级/collaborate across teams跨团队合作/deal with a setback应对挫折/learn from feedback从反馈中学习/take initiative主动做事/adapt to change适应变化/explain a decision解释决策/quantify the impact量化影响
>What interested you in this role?|这个岗位哪里吸引你？|I’d like to use my research experience to solve customer problems.|我希望用自己的研究经验解决客户问题。
>Could you give me an example?|可以举个例子吗？|I interviewed users and redesigned our sign-up form.|我访谈了用户，重新设计了注册表单。
>What was the outcome?|结果如何？|Completion went from sixty to eighty percent.|填写完成率从百分之六十升到了百分之八十。
+招聘人员来信|A|Can we set up a quick call?|咱们能约个简短通话吗？|Sure. Does Tuesday morning work for you?|可以。周二上午方便吗？|set up a call|安排一次通话|工作邮件和电话中都常用。
+面试后和朋友聊|B|How did it go?|怎么样？|I think we hit it off.|我觉得我们挺投缘的。|hit it off|一见如故，聊得来|对朋友说的主观感受，不表示拿到录用通知。
?招聘人员问何时能入职。|How soon could you start?|最快什么时候能开始工作？|I could start two weeks after accepting an offer.|I started my last job in May.|I’m free to interview tomorrow.|start 在这里指入职。明确你的起算点能避免双方理解不同。

onboarding|入职与办公设备|Your first week at work|找到汇报对象，领设备，开通共享文件权限，约第一次沟通。|report to someone 表示工作上向谁汇报。report a problem 指报告问题。入职培训里也常把带你熟悉流程的人叫 buddy。
@先学这些|onboarding入职流程/manager经理/teammate队友/employee badge员工胸牌/workstation工位/access权限/shared drive共享云盘/IT support技术支持/training培训/orientation入职介绍
@认识组织|human resources人力资源部门/payroll薪资部门/department部门/team lead团队负责人/direct manager直属经理/direct report直属下属/mentor导师/new hire新员工/colleague同事/coworker同事/reception接待处/facilities后勤部门/office manager办公室主管/contractor外包人员/point of contact对接人
@办公桌物件|laptop笔记本电脑/monitor显示器/keyboard键盘/mouse鼠标/headset带麦耳机/docking station扩展坞/power adapter电源适配器/charging cable充电线/stapler订书机/envelope信封/scissors剪刀/sticky notes便利贴/tape dispenser胶带座/pen笔/notepad便笺本/file cabinet文件柜
@办公室导航|cubicle隔间工位/conference room会议室/break room茶水休息室/kitchenette小厨房/supply closet用品储藏柜/printer station打印区/desk phone座机/extension分机号/mailroom收发室/parking pass停车证/key card门禁卡/visitor pass访客证/elevator bank电梯组/assigned seat固定座位/hot desk共享工位
@账号和系统|work email工作邮箱/username用户名/temporary password临时密码/sign-in登录/account setup账号设置/single sign-on单点登录/verification验证/permission denied权限不足/read-only只读/edit access编辑权限/software license软件许可/help desk技术服务台/support ticket技术工单/request access申请权限/reset重设/system outage系统中断
@入职手续|employee handbook员工手册/company policy公司规定/benefits enrollment福利登记/direct deposit工资直接入账/pay period计薪周期/pay date发薪日/pay stub工资单/timesheet工时表/employee ID员工编号/confidentiality保密/code of conduct行为准则/mandatory training必修培训/acknowledgment签收确认/probationary period试用期/first assignment首项任务
@第一周常用请求|pick up my badge领取工牌/get a desk分配工位/connect to Wi-Fi连接无线网/log in for the first time首次登录/join the team chat加入团队群聊/book a room预订会议室/set up a meeting安排会议/find the shared folder找到共享文件夹/get access to the system获得系统权限/install the software安装软件/meet the team认识团队/complete the paperwork填完材料/shadow a colleague跟着同事观摩/submit my hours提交工时/check the policy查看规定
>Have you picked up your employee badge?|领到员工胸牌了吗？|Yes. Who will I report to?|领了。我的直属上级是谁？
>You’ll report to Maya. Is your workstation set up?|向玛雅汇报。工位都准备好了吗？|Almost. I can’t open the shared drive.|差不多了。我进不了共享云盘。
>Have you contacted IT support?|联系过技术支持吗？|Not yet. Where do I submit a support ticket?|还没有。在哪里提交技术工单？
+同事带你熟悉环境|A|I’ll show you the ropes.|我带你熟悉一下门道。|Thanks. Could we start with the printer?|谢谢。能先看看打印机吗？|show you the ropes|带你熟悉做法|常用在新入职或刚接手任务时。
+向组长汇报|B|Is your laptop working now?|电脑能用了吗？|Yes, I’m up and running.|可以了，已经能开始干活了。|up and running|已可正常运作|可以形容设备、系统或自己已能开工。
?你能看文件，但改不了。|What kind of access do you need?|你需要什么权限？|I have read-only access. Could I get edit access?|I need a new monitor.|I can’t find the meeting room.|read-only 只能查看，edit access 才是你要申请的编辑权限。

meeting|开会与汇报进度|Giving a project update|开会时简短汇报进展，说明卡点，确认负责人和截止时间。|汇报可以按已完成、受阻原因、需要谁做什么来讲。by Friday 是最晚周五，具体时点和时区可以再问。
@先学这些|agenda议程/update进展汇报/deadline截止时间/priority优先事项/blocker阻碍进展的问题/on track按计划进行/behind schedule落后于计划/action item待办事项/owner负责人/meeting notes会议记录
@会前安排|invite邀请/attendee参会者/organizer组织人/host主持人/recurring meeting例会/weekly sync每周碰头会/stand-up短会/one-on-one一对一会谈/kickoff启动会/time slot时间段/calendar conflict日程冲突/reschedule改期/postpone推迟/move up提前/push back往后推/meeting link会议链接
@插话和澄清|jump in插句话/interrupt打断/clarify澄清/rephrase换个说法/expand on展开讲讲/give an example举例/check my understanding确认我的理解/follow-up question追问/concern顾虑/alternative替代方案/disagree有不同看法/trade-off取舍/assumption假设/context背景/main takeaway核心收获
@说项目状态|milestone里程碑/deliverable要交付的成果/scope范围/timeline时间安排/progress进展/in progress进行中/pending approval待审批/under review审核中/completed已完成/on hold暂停中/at risk有延期等风险的/dependency前置依赖/resource资源/budget预算/estimate估算/workload工作量
@图表与数据|target目标/actual实际值/baseline基准值/forecast预测/metric指标/revenue收入/cost成本/growth增长/decline下降/percentage point百分点/quarter季度/year over year同比/month over month环比上一月/breakdown分项数据/trend趋势/key finding主要发现
@敲定下一步|decision决定/agreement共识/assign分派/take the lead牵头/follow up跟进/circulate传阅/minutes会议纪要/recap简要回顾/by noon最迟中午/end of day当天工作结束前/time zone时区/early next week下周初/checkpoint进度检查节点/next steps后续安排/adjourn散会
@常用开会短句|Let’s get started.我们开始吧。/Can I jump in?我可以插一句吗？/Go ahead.你先说。/I missed that.刚才那句我没听到。/Could you say that again?能再说一遍吗？/What’s the context?背景是什么？/What changed?有什么变动？/What’s blocking us?我们卡在哪儿了？/Who’s taking notes?谁在记笔记？/When is it due?什么时候到期？/I’ll take that.这件事我来。/Any objections?有人有异议吗？/Let’s move on.我们说下一项吧。/Let’s recap.我们回顾一下。/I’ll send the notes.我会发会议记录。
>Can we get a quick update?|能简单说说进度吗？|The draft is done, but we’re waiting for sales data.|初稿写完了，还在等销售数据。
>Is Friday’s deadline still realistic?|周五这个截止时间还现实吗？|Yes, if we get the numbers by noon tomorrow.|如果明天中午前拿到数据就可以。
>Who’s the owner of that action item?|这件事谁来负责？|I’ll follow up with sales and update everyone by four.|我去跟销售部对接，四点前给大家反馈。
+讨论跑题时|A|Can we take this offline?|这件事会后单独谈可以吗？|Sure. I’ll set up a call.|可以，我来约电话。|take this offline|会后另谈|开会时常用，通常和网络是否在线无关。
+确认沟通结果|B|Should we go over the deadline again?|要再过一遍截止时间吗？|Yes, just so we’re on the same page.|好，确保咱们理解一致。|on the same page|理解一致|工作口语常用，具体要求还要复述确认。
?负责人问你遇到了什么阻碍。|What’s holding this up?|什么拖住了进度？|We’re still waiting for approval from finance.|The meeting is at two.|I sent the agenda yesterday.|hold up 在这里表示耽搁，回答时点出缺少的批准。

handoff|交接、请假与反馈|Handing over work|说明请假期间谁接手、文件在哪、哪些事需要及时处理。|cover for me 常指临时代班。接手任务时问清优先级、时间和决定权限，别只回一句 Got it.
@先学这些|handoff工作交接/cover for临时代替/time off休假/request申请/shift班次/urgent紧急的/backup替补人选/feedback反馈/revision修改稿/approval批准
@请假与排班|paid time off带薪休假/sick leave病假/vacation day年假中的一天/personal day事假日/half day半天/leave balance剩余假期/work schedule工作安排/morning shift早班/night shift夜班/swap shifts换班/overtime加班/flexible hours弹性工时/work from home居家办公/return date返岗日/out-of-office reply休假自动回复
@交接清单|pending task待办任务/open issue未解决的问题/contact list联系人清单/project folder项目文件夹/latest version最新版本/status report进度报告/next deadline下个截止时间/instructions操作说明/point person牵头人/escalation contact需要上报时的联系人/client request客户请求/high priority优先级高的/time-sensitive时效性强的/take over接手/hand back交还
@邮件跟进|subject line邮件主题/attachment附件/email thread邮件往来/forward转发/copy someone in抄送某人/reply all回复全部/acknowledge receipt确认收到/for your reference供参考/action required需要处理/gentle reminder善意提醒/loop someone in让某人加入沟通/check in询问进展/reach out联系/follow-up跟进事项/close the loop反馈最终结果
@收反馈和改稿|suggestion建议/comment批注/constructive feedback建设性反馈/specific example具体例子/strength长处/room for improvement提升空间/expectation期望/clarification澄清/priority order优先顺序/revise修订/proofread校对/sign off最终批准/final version最终版/turnaround time完成所需时间/performance review绩效面谈
@日常行政|expense report报销单/reimbursement报销款/receipt收据/business trip出差/travel policy差旅规定/mileage里程/per diem每日津贴/purchase order采购单/invoice发票/vendor供应商/office supplies办公用品/department budget部门预算/budget approval预算审批/submission deadline提交截止日期/processing time办理时长
@交接时常说|I’m out tomorrow.我明天不在。/Can you cover for me?能替我一下吗？/I’ll be back on Monday.我周一回来。/Here’s the latest draft.这是最新稿。/The link is below.链接在下方。/Please use this version.请用这个版本。/This can wait.这件事可以等。/That’s time-sensitive.那件事有时限。/Please keep me posted.有进展请告诉我。/I’ve copied Sam.我抄送了萨姆。/Who should I contact?我该找谁？/It’s been approved.已经批准了。/Thanks for covering.谢谢替班。/I’ll take it from here.接下来我来接手。/Did I miss anything?还有什么遗漏吗？
>Who’s covering for you on Monday?|周一谁替你？|Sam will handle urgent client requests.|萨姆会处理紧急客户需求。
>Where can Sam find the latest version?|萨姆在哪里找最新版？|It’s in the project folder. I’ll send a link.|在项目文件夹里。我会发链接。
>Anything else I should know?|还有需要我知道的事吗？|The revision needs your approval by Tuesday.|修改稿最晚周二需要您批准。
+跟同事换班|B|Can you cover my morning shift?|你能替我上早班吗？|Sure, can you take my Friday shift in return?|行，那你能换着替我上周五的班吗？|in return|作为交换|先说明交换条件，再确认双方同意。
+交接完成|A|Thanks for filling in for me.|谢谢你帮我顶班。|No problem. I left notes in the folder.|没事。记录放文件夹了。|fill in for|替人临时顶班|后面接被代替的人，fill in a form 则是填表。
?同事问哪项工作不能等到你回来。|What needs attention while you’re away?|你不在时什么事需要处理？|Please send the revised quote by noon Monday.|I’ll be back next Thursday.|I’ve used two vacation days.|交接时说清具体动作和最晚时间。

#校园
welcome|新生报到与认路|Finding your way on campus|找到报到地点，领学生卡，确认还缺什么手续。|student center 或 student union 常指学生活动中心。registrar’s office 管理学籍事务，各学校具体分工和名称会有差别。
@先学这些|orientation迎新活动/check-in desk报到处/student ID学生证/campus map校园地图/student center学生活动中心/registration注册/registrar’s office学籍办公室/ID card office证件办公室/schedule日程表/building number楼号
@新生报到|admission录取/acceptance letter录取信/enrollment confirmation入学确认/student number学号/university email学校邮箱/online portal线上服务平台/checklist待办清单/required documents必交材料/official transcript正式成绩单/photo upload上传照片/missing document缺少的材料/hold手续限制/verification核验/orientation leader迎新向导/welcome session欢迎说明会
@校园建筑|academic building教学楼/lecture hall阶梯教室/auditorium礼堂/administration building行政楼/dormitory宿舍楼/dining hall食堂/bookstore校园书店/library图书馆/recreation center文体中心/health center校医中心/counseling center心理咨询中心/career center职业发展中心/international student office国际学生办公室/financial aid office助学金办公室/campus safety校园安全部门
@听懂路线|main gate正门/quad校园中央草坪或庭院/courtyard庭院/clock tower钟楼/fountain喷泉/footbridge人行桥/walkway步行道/shuttle stop校车停靠点/loop route环线/north entrance北门/ground floor地面层/second floor二楼/room number房间号/hallway走廊/across the lawn草坪对面/next door隔壁
@学生服务|tuition学费/student fees学生杂费/student account学生缴费账户/tuition bill学费账单/scholarship奖学金/grant助学补助/payment deadline缴费期限/proof of enrollment在读证明/campus Wi-Fi校园无线网络/printing credit打印余额/transit pass交通通票/replacement ID补办的学生证/accessibility services无障碍支持服务/appointment预约/drop-in hours无需预约的接待时段
@学年与活动|academic calendar校历/fall semester秋季学期/spring semester春季学期/summer session暑期课程/welcome week迎新周/campus tour校园参观/information session说明会/workshop工作坊/check-in time报到时间/name tag姓名牌/group assignment分组安排/meeting point集合地点/mandatory必到的/optional自愿参加的/welcome fair迎新展会
@问路和报到|Where do I check in?我在哪报到？/Am I in the right line?我排对队了吗？/Is this seat taken?这个位置有人吗？/Is it within walking distance?走路能到吗？/Which floor is it on?在几楼？/Does this shuttle stop there?这趟校车停那里吗？/What time does it start?几点开始？/Is attendance required?必须参加吗？/Can I join another group?能换一组吗？/I’m missing a form.我缺一张表。/Where do I upload it?在哪上传？/Could you mark it on the map?能在地图上标一下吗？/Who should I ask?我该问谁？/Is there a campus tour?有校园导览吗？/Can I get a copy?能给我一份吗？
>Are you here for orientation?|你来参加迎新吗？|Yes. Where’s the check-in desk?|是的。报到处在哪儿？
>In the student center, just past the clock tower.|学生活动中心里，过了钟楼就是。|Can I pick up my student ID there too?|我也能在那里领学生证吗？
>That’s at the ID card office next door.|学生证在隔壁的证件办公室领。|Could you point it out on the campus map?|能在校园地图上指给我看吗？
+问迎新志愿者|A|Still finding your way around?|还在熟悉路吧？|Yes. Is the library this way?|是的。去图书馆往这边吗？|find your way around|熟悉路线和环境|刚到新地方时常用。
+约新同学同行|B|I’m heading to the welcome fair.|我正要去迎新展。|Mind if I tag along?|介意我一起去吗？|tag along|跟着一起去|跟同学说很自然，先问对方是否方便。
?志愿者说要去钟楼刚过去的那栋楼。|It’s just past the clock tower.|刚过钟楼就是。|So I walk past the tower first?|So I stop before the tower?|Is it inside the tower?|just past 表示往前走过这个地标一点点。

dorm|宿舍入住与室友|Moving into a dorm|核对床位和家具，跟室友商量作息、访客与公共用品。|RA 常指 resident assistant，是宿舍里协助住户的学生工作人员。具体访客和住宿规定应查看本校手册。
@先学这些|residence hall学生宿舍楼/roommate室友/room assignment房间分配/move-in day入住日/room key房门钥匙/resident assistant宿舍助理/quiet hours安静时段/shared space公共空间/guest访客/chores家务
@宿舍房型|single room单人间/double room双人间/triple room三人间/suite套间/suitemate同套间的同学/communal bathroom公用浴室/private bathroom独立浴室/common room公共活动室/study lounge学习休息区/floor meeting楼层会议/housing office住宿办公室/room change换寝室/room inspection寝室检查/damage report损坏登记表/key replacement补配钥匙
@布置床铺|bed床/bunk bed上下铺/top bunk上铺/bottom bunk下铺/loft bed高架床/mattress床垫/mattress protector床垫保护套/twin XL加长单人床规格/fitted sheet床笠/comforter厚被/blanket毯子/pillow枕头/pillowcase枕套/bedside table床头柜/reading lamp阅读灯
@房间用品|desk书桌/chair椅子/closet衣橱/backpack双肩包/desk lamp台灯/mini fridge小冰箱/fan风扇/power strip插线板/laundry hamper脏衣篮/hangers衣架/storage bin收纳箱/shower caddy洗浴用品提篮/shower shoes浴室拖鞋/bath towel浴巾/reusable bottle可重复使用的水瓶
@跟室友约定|sleep schedule作息/early riser早起的人/night owl夜猫子/alarm闹钟/overhead light顶灯/headphones耳机/personal space个人空间/borrow借用某物/share共用/take turns轮流/cleaning schedule清洁值日表/overnight guest过夜访客/roommate agreement室友约定/ground rules基本约定/compromise折中
@洗衣和公共厨房|laundry room洗衣房/washing machine洗衣机/dryer烘干机/laundry detergent洗衣液/cold wash冷水洗/delicate cycle轻柔模式/spin脱水/lint trap绒毛过滤网/load一机衣物/laundry card洗衣卡/kitchenette小厨房/label food给食物贴标签/wash up洗餐具/take out the trash倒垃圾/recycling可回收物
@宿舍相处短句|Mind if I open the window?我开窗介意吗？/Is this shelf yours?这层架子是你的吗？/Can we share this?这个能共用吗？/I’ll bring my own.我会自己带。/Whose turn is it?轮到谁了？/I’ll clean up.我来收拾。/I have an early class.我明天有早课。/Could you use headphones?能戴耳机吗？/Would this bother you?这样会打扰你吗？/I’ll be back late.我会晚回来。/I’m locked out.我被锁在门外了。/The key won’t turn.钥匙转不动。/Is anyone using this washer?这台洗衣机有人用吗？/Can we switch sides?我们能换边吗？/Let’s talk it over.我们商量一下吧。
>Which bunk would you prefer?|你想睡哪一铺？|The bottom bunk, if that’s okay.|可以的话我想睡下铺。
>Sure. Are you an early riser?|可以。你习惯早起吗？|Yes. I’ll use my desk lamp in the morning.|是的。我早上用自己的台灯。
>How should we split the chores?|家务怎么分？|Let’s take turns taking out the trash.|咱们轮流倒垃圾吧。
+同屋在打电话|B|Is the volume okay?|这声音可以吗？|Could you keep it down a little? I have an early class.|能小声一点吗？明天我有早课。|keep it down|小点声|加 could you 和原因比直接命令柔和。
+宿舍助理打招呼|A|Swing by if you need anything.|有事就过来找我。|Thanks. Which room are you in?|谢谢。你在哪间？|swing by|顺便来一趟|日常邀约，不必理解为正式预约。
?你想和室友商量访客来之前互相通知。|How do you feel about having friends over?|你觉得带朋友来宿舍怎么样？|That’s fine. Can we give each other a heads-up first?|I’d like the top bunk.|I usually do laundry on Sundays.|have friends over 指请朋友来，give a heads-up 是提前打招呼。

enroll|选课、候补与学分|Choosing and changing classes|看懂选课系统提示，问清先修要求、候补名次和冲突的解决办法。|waitlisted 表示在候补名单里。有没有正式选上要看系统状态及学校通知，别把候补位当成正式座位。
@先学这些|academic advisor学业顾问/enroll选课/credit学分/prerequisite先修要求/waitlist候补名单/section教学班/time conflict时间冲突/add a class加选/drop a class退选/degree requirements学位要求
@看懂培养方案|major主修专业/minor辅修专业/concentration专业方向/core course核心课/elective选修课/general education通识教育/required course必修课/upper-level高年级的/introductory入门的/credit hours学分数/course load课业负担/full-time status全日制身份/degree audit学位进度核对/graduation requirement毕业要求/transfer credit转入学分
@读课表|course number课程号/course title课名/course description课程介绍/instructor任课教师/meeting days上课日/class period上课时段/lecture大课/discussion section讨论课教学班/lab实验课/recitation习题辅导课/seminar研讨课/online线上授课的/in person面授/asynchronous异步学习的/syllabus课程大纲
@处理系统提示|registration window选课开放时段/enrollment date开始选课日期/open seats可用名额/closed已关闭的/full满员的/capacity人数上限/reserved seats预留名额/waitlist position候补名次/permission number选课许可码/instructor consent教师同意/override特殊放行许可/registration hold注册限制/error message报错信息/confirmation确认通知/enrolled已选上
@调整课程|add-drop period加退选期/swap classes换课/withdraw退课退出/audit旁听/pass or fail通过或不通过计分/letter grade字母成绩/grading option计分方式/deadline截止日期/late registration逾期注册/petition特别申请/alternative course备选课/equivalent course等效课程/co-requisite需同时修读的课程/approval批准/academic standing学业状态
@找顾问核对|advising appointment学业咨询预约/academic plan学业规划/transcript成绩单/placement test分级考试/exemption豁免/remaining credits剩余所需学分/fulfill a requirement满足要求/count toward计入/double major双主修/study abroad海外交流/independent study独立研修/capstone毕业综合项目/expected graduation预计毕业时间/academic year学年/office hours答疑时间
@选课时常用搭配|register for a course注册一门课/meet the prerequisite满足先修条件/get permission获得许可/switch sections换教学班/check my position查看候补名次/free up a seat空出一个名额/join the waitlist加入候补名单/drop a course退掉一门课/take a lighter load少修一些学分/earn credits获得学分/request an override申请特殊放行/resolve a conflict解决冲突/miss the deadline错过截止时间/change my major换专业/graduate on time按时毕业
>What happens when you try to enroll?|你选课时系统怎么提示？|It says the section is full. Can I join the waitlist?|显示这个教学班满了。我能候补吗？
>Yes. There’s also a section on Tuesdays.|可以。周二还有个班。|That would cause a time conflict with my lab.|那会跟我的实验课冲突。
>Have you checked the evening section?|看过晚上的班吗？|Would it count toward my major?|那个班可以计入我专业要求的学分吗？
+同学说起选课|A|Did you get into the class?|你选上那门课了吗？|Not yet. I’m third on the waitlist.|还没有。我候补第三。|get into a class|成功选上一门课|课堂之外常用，也可用于被某所学校录取。
+跟顾问谈学业负担|B|How does your schedule look?|课表安排怎么样？|I may have taken on too much.|我可能选得有点多了。|take on too much|承担得太多|向顾问说明负担，接着讨论具体调整。
?系统说没有满足先修要求，你在别的学校修过类似课程。|Have you taken the prerequisite?|你修过先修课吗？|I took a similar course elsewhere. Can it count?|Is the room upstairs?|What time does the waitlist open?|说明学过相近课程，再问是否认可，不预设已获学分。

clubs|社团、食堂与活动|Joining campus life|在招新摊位问参加方式，搞懂餐卡，约同学参加活动。|美国校园里 tabling 常指设摊介绍活动。报名邮件名单不一定等于正式加入，问清会费、时间和是否需要选拔。
@先学这些|club fair社团招新展/student organization学生组织/sign up报名/member会员/dues会费/tryout选拔试训/event活动/dining hall食堂/meal plan餐饮套餐/meal swipe刷卡用餐次数
@选择社团|student government学生会/volunteer group志愿团体/debate team辩论队/choir合唱团/orchestra管弦乐团/photography摄影/theater戏剧/hiking club徒步社团/intramural sports校内体育比赛/club sports学生俱乐部体育运动/varsity team校代表队/beginner初学者/all levels welcome欢迎各种水平的人参加/audition试演/open practice开放训练
@加入和参与|mailing list邮件名单/interest meeting招新说明会/general meeting全体会议/group chat群聊/membership form入会表/annual fee年费/fundraiser筹款活动/committee委员会/coordinator协调人/president社长/treasurer财务负责人/election选举/volunteer hours志愿服务时数/time commitment时间投入/weekly每周的
@刷餐卡|campus card校园卡/remaining swipes剩余餐次/guest pass访客餐券/dining dollars校内餐饮余额/unlimited plan不限次数的套餐/meal exchange换餐/roll over结转/top up充值/balance余额/cash price现金价格/food station取餐档口/buffet自助餐/takeout container外带餐盒/allergen label过敏原标签/dietary needs饮食需求
@报名校园活动|event calendar活动日历/workshop工作坊/guest speaker特邀演讲人/career fair招聘会/networking event交流活动/RSVP回复是否出席/registration link报名链接/ticket票/admission入场资格/venue场地/booth摊位/waiting list候补名单/limited space名额有限/check-in签到/cancellation取消
@一起去健身房|gym健身房/locker room更衣室/padlock挂锁/towel service毛巾服务/fitness class健身课程/equipment rental器材租借/treadmill跑步机/weight room力量训练室/pool泳池/lap lane泳道/court球场/reserve a spot预约一个位置/drop-in session可直接参加的场次/training session训练课/guest fee访客费
@第一次参加活动|come along一起去/bring a friend带朋友/try it out先体验一下/sign the waiver签署免责说明/borrow equipment借器材/join the team加入队伍/pay dues交会费/run for office竞选职务/host an event举办活动/set up a booth布置摊位/hand out flyers分发传单/raise funds筹款/volunteer at an event做活动志愿者/save a seat留座/stay for dinner留下吃晚饭
>Have you tried climbing before?|以前攀过岩吗？|No. Do you have sessions for beginners?|没有。你们有初学者场次吗？
>Yes, Thursdays at six.|有，周四六点。|Are there any membership dues?|有会费吗？
>The first session is free.|第一次免费。|Great. Where do I sign up?|太好了。在哪里报名？
+同学去食堂|A|Want to grab lunch before practice?|训练前一起吃午饭吗？|Sure. I’ll check how many swipes I have left.|好，我查查还剩几次餐。|grab lunch|一起简单吃个午饭|同学间临时邀约。
+摊位招新|A|Come check us out on Thursday!|周四来看看我们吧！|I’ll bring my roommate.|我带室友来。|check us out|来了解一下我们|此处是来看看社团，和图书馆借出无关。
?你只想先体验一次。|Would you like to join for the whole year?|要直接加入一整年吗？|Could I try one session before I commit?|How do I renew next year?|Can I pay the full annual fee now?|before I commit 是正式答应长期参加之前。

#学术研究
mentor|联系导师与定选题|Meeting a potential supervisor|介绍自己的研究兴趣，询问指导意向，把宽泛的题目缩小到可以回答的问题。|美国常用 advisor，英国常用 supervisor。首次联系时说明你读过对方哪项工作、想研究什么，以及希望对方具体帮什么忙。
@先学这些|research interest研究兴趣/advisor导师/supervisor指导教师/research question研究问题/proposal研究计划/scope研究范围/feasible可行的/contribution研究贡献/draft草稿/feedback反馈
@初次联系|prospective student有申请意向的学生/faculty member高校教师/principal investigator项目负责人/research group研究团队/graduate program研究生项目/doctoral student博士生/master’s student硕士生/research assistant研究助理/assistantship助研或助教岗位/funding经费支持/vacancy空缺/CV学术简历/writing sample写作样本/transcript成绩单/reference letter推荐信/office hours答疑时间
@从现象到问题|topic研究题目/motivation研究动机/puzzle有待解释的现象/literature既有文献/research gap尚未解决的问题/theory理论/mechanism作用机制/hypothesis假设/prediction预测/alternative explanation其他可能解释/boundary condition适用边界/unit of analysis分析单位/population研究总体/time frame研究时间范围/context研究情境
@读懂导师意见|narrow down缩小范围/reframe换个角度表述/define界定/clarify澄清/distinguish区分/justify论证合理性/support with evidence用证据支持/overstate夸大/novelty新颖性/relevance相关性/limitation局限/assumption假设条件/rationale依据/specific具体的/too broad范围过大
@准备研究计划|working title暂定题目/outline提纲/abstract摘要/literature review文献综述/conceptual framework概念框架/research design研究设计/data source数据来源/methods研究方法/case selection案例选择/expected findings预期发现/preliminary results初步结果/timeline时间安排/budget预算/references参考文献/one-page summary一页概要
@定期指导|supervision meeting指导会/progress report进展报告/meeting agenda会谈议程/reading list阅读清单/milestone阶段目标/next steps下一步/action item待办事项/priority优先事项/revision修改/annotated draft带批注的草稿/written comments书面意见/deadline截止时间/follow-up email跟进邮件/collaborator合作者/coauthor共同作者
@约谈和请教|I read your recent paper.我读了您最近的论文。/Are you taking new students?您还招新学生吗？/Could we meet next week?下周能见个面吗？/I’ve attached my CV.我附上了简历。/Is this too broad?这个范围太宽了吗？/Which papers should I start with?应该先读哪些论文？/What am I missing?我遗漏了什么？/Could you suggest a dataset?您能推荐一个数据集吗？/Would this be feasible?这样可行吗？/May I send you a draft?我能发您一份初稿吗？/Could you clarify that point?能解释一下那一点吗？/I’ll revise the proposal.我会修改研究计划。/When should we meet again?我们何时再见面？/I’ll follow up by email.我会用邮件跟进。/Thank you for your time.谢谢您抽时间。
>What’s your main research interest?|你主要对什么研究方向感兴趣？|I’m interested in how commuting affects job choices.|我关注通勤如何影响择业。
>What’s your research question so far?|目前具体的研究问题是什么？|Do new subway lines change where graduates apply for jobs?|新地铁线会改变毕业生投简历的地点吗？
>Could you narrow down the scope?|能缩小研究范围吗？|Would focusing on one city be feasible?|聚焦一座城市可行吗？
+约导师简短沟通|B|What would you like to discuss?|你想讨论什么？|Could I run an idea by you?|我能请您听听一个想法吗？|run an idea by you|请你听个想法并给意见|适合已有交流的导师或同事，首次发信最好写出具体问题。
+同门讨论选题|A|What’s your angle on this?|你打算从什么角度切入？|I’m looking at differences across neighborhoods.|我在看不同社区之间的差异。|your angle|你的切入角度|讨论会常见问法，不是询问几何角度。
?导师问这篇研究和已有文献有何不同。|What does this add to the literature?|这给已有研究增加了什么？|We study job applications, while earlier work focused on hiring.|I’ll send the draft on Monday.|The reading list has twenty papers.|回答新增的研究对象或证据。这里区分求职申请与实际录用。

analysis|数据整理与实证分析|Working with research data|和合作者核对每一行代表什么、缺失值怎么记、表里到底估计了什么。|这里练方法讨论中的英语。association 是关联，causal effect 是因果效应，回答时说明结果能支持到哪一步。
@先学这些|dataset数据集/observation观测记录/variable变量/sample样本/missing value缺失值/duplicate重复记录/estimate估计值/standard error标准误/association关联/causal effect因果效应
@拿到一份数据|raw data原始数据/data dictionary数据字典/codebook编码手册/identifier标识符/unique key唯一键/row行/column列/record记录/unit of observation观测单位/survey问卷调查/administrative data行政记录数据/cross section横截面/panel data面板数据/time series时间序列/sampling frame抽样框/sample size样本量
@清洗与合并|clean清理/recode重新编码/rename重命名/filter筛选/sort排序/merge合并/append追加行/match rate匹配率/unmatched未匹配的/one-to-many一对多/many-to-one多对一/drop duplicates去除重复记录/retain保留/outlier异常值/measurement error测量误差/imputation缺失值填补
@描述和展示|summary statistics描述性统计/mean平均数/median中位数/standard deviation标准差/variance方差/percentile百分位数/distribution分布/histogram直方图/scatterplot散点图/bar chart条形图/line chart折线图/axis坐标轴/legend图例/scale刻度/unit of measurement计量单位/percentage point百分点
@读回归表|outcome variable结果变量/explanatory variable解释变量/control variable控制变量/coefficient系数/intercept截距/confidence interval置信区间/p-value统计检验的 P 值/statistical significance统计显著性/effect size效应大小/regression model回归模型/specification模型设定/fixed effects固定效应/clustered standard errors聚类标准误/interaction term交互项/reference group参照组/adjusted R-squared调整后的决定系数
@讨论识别与局限|identification strategy识别策略/treatment group处理组/control group对照组/selection bias选择偏差/confounder混杂因素/reverse causality反向因果/omitted variable遗漏变量/parallel trends平行趋势/difference-in-differences双重差分/instrumental variable工具变量/robustness check稳健性检验/sensitivity analysis敏感性分析/placebo test安慰剂检验/external validity外部效度/generalize推广结论
@让合作者复现|replication复现研究/reproducible可复现的/README说明文件/script脚本/file path文件路径/working directory工作目录/software version软件版本/dependency依赖项/random seed随机种子/log file运行日志/output输出结果/data access数据访问权限/restricted data受限数据/de-identified data去标识化数据/data availability statement数据可得性声明
@合作者对数据|check for duplicates检查重复记录/flag missing values标记缺失值/keep the original file保留原始文件/define the sample界定样本/verify the units核对单位/adjust for inflation扣除通胀影响/convert to percentages换算成百分比/weight the observations对观测值加权/plot the residuals绘制残差图/compare specifications对比模型设定/rerun the analysis重新运行分析/reproduce the results复现结果/document the changes记录变更/explain the discrepancy解释差异/report uncertainty报告不确定性
>What does each row represent?|每行代表什么？|Each observation is one person in one year.|每条观测对应一个人在某一年。
>How did you handle missing values?|你怎么处理缺失值的？|We excluded rows with missing income and reported how many we dropped.|我们排除了收入缺失的行，并报告了排除数量。
>Does the estimate show a causal effect?|这个估计值能说明因果效应吗？|We interpret it as an association only.|我们只把它解读为一种关联。
+合作者核对样本量|A|These numbers look off.|这些数字看起来不太对。|Let’s check the merge first.|我们先检查合并过程吧。|look off|看着不对劲|提示值得核查，还没有确定原因。
+组会追问|B|Can you explain the second column?|能解释一下第二列吗？|Let me walk you through it.|我一步步讲一下。|walk you through it|逐步说明|常用于带大家读图表或代码输出。
?听众要知道估计值的精确程度。|Could you report the uncertainty around that estimate?|能报告这个估计值的不确定性吗？|I’ll show the confidence interval.|The file is in the shared folder.|Each row is a household.|置信区间与估计的不确定性有关。另两句说的是文件位置和观测单位。

conference|学术报告与问答|Presenting at a conference|开场讲清贡献，带听众读图，确认问题并坦诚说明还没做的分析。|回答前可以先复述对方的问题。没检验过就说 We haven’t tested that yet，接着讲目前掌握的证据。
@先学这些|conference学术会议/presenter报告人/session chair分会主持人/discussant评论人/audience听众/slide幻灯片/key finding主要发现/clarification澄清/Q&A问答环节/follow-up question追问
@参会和签到|call for papers征稿通知/submission deadline投稿截止时间/abstract submission摘要提交/acceptance notice接收通知/registration fee注册费/early bird rate早鸟价/name badge参会胸牌/program会议日程/venue会场/parallel session平行分会/keynote主旨演讲/panel discussion圆桌讨论/poster session海报展示场次/reception交流招待会/travel grant差旅资助
@上台前准备|podium讲台/microphone麦克风/lapel mic领夹麦克风/projector投影仪/screen屏幕/clicker翻页器/laser pointer激光笔/adapter转接头/speaker notes演讲备注/backup copy备份文件/slide deck整套幻灯片/rehearsal排练/time limit时长限制/time remaining剩余时间/technical issue设备问题
@讲清图表|overview概览/outline提纲/main argument主要论点/research setting研究背景/data source数据来源/figure图/table表格/horizontal axis横轴/vertical axis纵轴/dashed line虚线/solid line实线/shaded area阴影区域/error bar误差线/peak峰值/trend趋势/comparison比较
@回应听众|comment评论/suggestion建议/critique批评意见/interpretation解释/alternative explanation另一种解释/assumption假定/limitation局限性/caveat需注意的限制/beyond the scope超出范围/preliminary初步的/future work后续研究/address a concern回应疑问/restate重新表述/elaborate详细阐述/take questions接受提问
@茶歇交流|coffee break茶歇/poster board海报展板/affiliation所属机构/badge胸牌/contact details联系方式/business card名片/working paper工作论文/full paper论文全文/preprint预印本/share a copy分享一份/potential collaboration可能的合作/introduce myself自我介绍/keep in touch保持联系/follow up by email邮件跟进/availability有空的时间
@现场接问句|Can everyone hear me?大家听得见吗？/Let me start with a question.我先提一个问题。/I’ll keep this brief.我会简短说明。/As you can see here…大家可以看到这里……/The main point is this.重点在这里。/Let me skip ahead.我往后跳几页。/Could you use the microphone?可以用一下麦克风吗？/Did I understand you correctly?我的理解对吗？/That’s a fair point.这点提得在理。/We haven’t looked at that.我们还没考察这一点。/I don’t have that number handy.我手头没有那个数字。/I’ll need to check.我得核实一下。/Can we discuss this afterward?我们会后讨论可以吗？/How much time do I have left?我还剩多少时间？/I’m happy to take questions.欢迎提问。
>Could you summarize your key finding?|能概括一下最主要的发现吗？|Applications rose near the new stations.|新车站附近的求职申请增加了。
>Does that hold for smaller cities?|对小城市也成立吗？|We haven’t tested that yet. Our sample covers one large city.|还没检验。我们的样本只覆盖一座大城市。
>Could you go back one slide?|可以退回上一页吗？|Of course. Were you asking about the dashed line?|可以。您想问虚线吗？
+主持人提醒时间|A|We’re running short on time.|我们剩下的时间不多了。|I’ll skip to the conclusion.|我直接讲结论吧。|running short on time|时间快不够了|正式会议中也很常听到。
+茶歇继续讨论|B|I have a longer question about your sample.|关于样本我有个比较长的问题。|Can we pick this up over coffee?|我们喝咖啡时接着聊好吗？|pick this up|继续刚才的话题|适合把较长的交流留到会后。
?没听清问题的最后几个词。|Did you catch the question?|您听清问题了吗？|Could you repeat the last part, please?|I’ll finish in two minutes.|My slides are online.|这里的 catch 是听清。指出要重复哪一部分比只说没听懂更具体。

revision|投稿与回复审稿人|Submitting and revising a paper|准备投稿文件，区分编辑决定和审稿意见，逐条说明修改位置与理由。|revise and resubmit 表示获邀修改后再投，不等于已录用。匿名要求、文件格式和截止日期看具体期刊的通知。
@先学这些|manuscript稿件/journal学术期刊/editor编辑/reviewer审稿人/submission投稿/revision修订/decision letter编辑决定信/response letter审稿回复信/revised manuscript修订稿/resubmit重新提交
@投稿准备|author guidelines作者须知/aims and scope期刊宗旨与范围/article type文章类型/word limit字数上限/title page标题页/abstract摘要/keywords关键词/cover letter投稿附信/corresponding author通讯作者/coauthor合著者/affiliation作者单位/author order作者顺序/acknowledgments致谢/funding statement资助说明/conflict of interest利益冲突
@上传材料|submission portal投稿系统/manuscript ID稿件编号/anonymized manuscript匿名稿件/main document正文文件/supplementary material补充材料/appendix附录/figure caption图注/table note表注/source file源文件/upload上传/preview预览/file format文件格式/required field必填项/confirm submission确认提交/confirmation email确认邮件
@读懂处理状态|submitted已提交/technical check格式与技术检查/with editor编辑处理中/under review审理中/peer review同行评审/associate editor副编辑/editorial decision编辑决定/desk rejection未经外审退稿/major revision大修/minor revision小修/revise and resubmit修改后重投/acceptance录用/rejection拒稿/revision deadline返修截止时间/extension延期
@逐条回应|point-by-point response逐条回复/reviewer comment审稿意见/concern疑虑/clarify澄清/justify说明理由/acknowledge承认并回应/address处理回应/additional analysis补充分析/robustness check稳健性检验/alternative specification替代设定/highlight changes标出改动/track changes修订模式/clean copy无修订痕迹的版本/page number页码/line number行号
@校样与发表|copyediting文字编辑/typesetting排版/proof校样/author query给作者的疑问/correction更正/typo排字或拼写错误/final version最终版/online first在线优先发表/volume卷/issue期/page range起止页码/DOI数字对象标识符/open access开放获取/publication fee发表费用/copyright agreement版权协议
@回复信常用表达|Thank you for pointing this out.感谢指出这一点。/We agree with the reviewer.我们同意审稿人的看法。/We have revised the text.我们已修改正文。/We now clarify this point.我们现在澄清这一点。/We added a robustness check.我们增加了稳健性检验。/Please see Table Two.请参见表二。/The results are unchanged.结果保持不变。/We corrected the error.我们更正了该错误。/We have toned down the claim.我们已收敛结论的措辞。/We acknowledge this limitation.我们承认这一局限。/We respectfully disagree.我们谨持不同意见。/Our reasoning is as follows.我们的理由如下。/The changes are highlighted.修改已标出。/Could we request an extension?能申请延期吗？/We have uploaded both files.我们已上传两份文件。
>Did you read the decision letter?|你读编辑决定信了吗？|Yes. The editor invited us to revise and resubmit.|读了。编辑请我们修改后重投。
>What did the second reviewer ask for?|第二位审稿人要求什么？|A clearer explanation of how we selected the sample.|希望更清楚地解释如何选取样本。
>Where did you address that concern?|你在哪里回应了这一点？|I revised Section Two and cited the page in the response letter.|我改了第二节，在回复信中标了页码。
+与合作者分工|A|Can you take a first pass at the response?|你能先拟一版回复吗？|Sure. I’ll send a draft tomorrow.|好，明天发初稿。|take a first pass|先做一版初稿|合作者之间说，正式给编辑的信中可以写 draft a response。
+返修前最后检查|B|Have we covered every comment?|每条意见都回应了吗？|Let’s go through them one by one.|我们逐条过一遍吧。|one by one|一个一个地|逐项检查，正式回复中常写 point by point。
?你同意审稿人需要澄清，并已在第六页补充解释。|How did you address this comment?|您如何处理这条意见？|We clarified the sampling procedure on page six.|We hope the paper will be accepted.|Thank you for your time.|回应包括做了什么、在哪里改。单纯道谢或表达期待不能回答修改内容。
`.trim();
