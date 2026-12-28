/*
Broad learner IPA. US forms adapted from CMUdict 74790861f652b15e4ac49015a90074ad62a27690.
See docs/PRONUNCIATION.md for the conversion, editorial changes and limitations.
Copyright (C) 1993-2015 Carnegie Mellon University. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:

1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
   The contents of this file are deemed to be source code.

2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in
   the documentation and/or other materials provided with the
   distribution.

This work was supported in part by funding from the Defense Advanced
Research Projects Agency, the Office of Naval Research and the National
Science Foundation of the United States of America, and by member
companies of the Carnegie Mellon Sphinx Speech Consortium. We acknowledge
the contributions of many volunteers to the expansion and improvement of
this dictionary.

THIS SOFTWARE IS PROVIDED BY CARNEGIE MELLON UNIVERSITY ``AS IS'' AND
ANY EXPRESSED OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO,
THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL CARNEGIE MELLON UNIVERSITY
NOR ITS EMPLOYEES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
// Each row contains x, y (1774 × 887), category, term, meaning, example, translation, US IPA and optional UK IPA.
const panoramas = [
{"id":"street","en":"A Street in America","zh":"美国街头","categories":[["Street","街道设施"],["Shops","沿街商铺"],["Transit","交通出行"],["People","人物与物品"],["Actions","日常动作"]],"image":"assets/panorama/street.webp","thumb":"assets/panorama/street-sm.webp","rows":[
  [895,732,0,"fire hydrant","消防栓","There's a red fire hydrant by the mailbox.","邮筒旁边有个红色的消防栓。","ˈfaɪr ˌhaɪ.drənt","ˈfaɪə ˌhaɪ.drənt"],
  [770,721,0,"mailbox","邮筒","I dropped the letter in the blue mailbox.","我把信投进了蓝色邮筒。","ˈmeɪl.bɑːks","ˈmeɪl.bɒks"],
  [971,649,0,"parking meter","停车计时收费表","Does this parking meter take cards?","这个停车收费表能刷卡吗？","ˈpɑːr.kɪŋ ˌmiː.tɚ","ˈpɑː.kɪŋ ˌmiː.tə"],
  [1066,728,0,"trash can","垃圾桶","There's a trash can next to the bench.","长椅旁边有个垃圾桶。","ˈtræʃ kæn"],
  [1183,703,0,"bench","长椅","Is this end of the bench taken?","长椅这头有人坐吗？","bentʃ"],
  [1048,831,0,"pigeon","鸽子","That pigeon is pecking at the crumbs.","那只鸽子在啄碎屑。","ˈpɪdʒ.ən"],
  [1060,645,0,"storm drain","雨水口","My keys almost fell into the storm drain.","我的钥匙差点掉进雨水口。","ˈstɔːrm dreɪn","ˈstɔːm dreɪn"],
  [1063,567,0,"manhole cover","井盖","Watch out for that loose manhole cover.","小心那块松动的井盖。","ˈmæn.hoʊl ˌkʌv.ɚ","ˈmæn.həʊl ˌkʌv.ə"],
  [1136,615,0,"bollard","隔离柱","Those white bollards protect the bike lane.","那些白色隔离柱把自行车道隔开了。","ˈbɑː.lɚd","ˈbɒl.ɑːd"],
  [847,840,0,"sidewalk","人行道","Let's stay on the sidewalk.","咱们沿着人行道走吧。","ˈsaɪd.wɑːk","ˈsaɪd.wɔːk"],
  [1196,650,0,"curb","路缘石，马路牙子","Watch your step as you step off the curb.","下马路牙子时小心脚下。","kɝːb","kɜːb"],
  [425,733,0,"tactile paving","盲道提示砖","Feel the bumps on the yellow tactile paving.","摸摸黄色提示砖上的凸点。","ˌtæk.təl ˈpeɪ.vɪŋ","ˌtæk.taɪl ˈpeɪ.vɪŋ"],
  [825,564,0,"crosswalk","人行横道，斑马线","Let's use the crosswalk up ahead.","咱们走前面的斑马线吧。","ˈkrɑːs.wɑːk","ˈkrɒs.wɔːk"],
  [929,192,0,"traffic light","红绿灯","Turn left at the next traffic light.","到下一个红绿灯左转。","ˈtræf.ɪk laɪt"],
  [626,312,0,"walk signal","行人通行信号灯","Wait for the walk signal.","等行人通行灯亮了再走。","ˈwɑːk ˌsɪɡ.nəl","ˈwɔːk ˌsɪɡ.nəl"],
  [639,92,0,"streetlight","路灯","I'll meet you under the streetlight.","我在路灯下等你。","ˈstriːt.laɪt"],
  [695,217,0,"street sign","路牌","Can you read the street sign from here?","你从这儿看得清路牌吗？","ˈstriːt saɪn"],
  [1199,622,0,"bike lane","自行车道","Stay out of the bike lane.","别走到自行车道上。","ˈbaɪk leɪn"],
  [891,337,0,"side street","小街，支路","The hotel is on a quiet side street.","酒店在一条安静的小街上。","ˈsaɪd striːt"],
  [1462,505,0,"double yellow line","双黄线","There's a double yellow line down the middle.","路中间有双黄线。","ˌdʌb.əl ˌjel.oʊ ˈlaɪn","ˌdʌb.əl ˌjel.əʊ ˈlaɪn"],
  [293,297,1,"coffee shop","咖啡店","Let's grab a coffee at that coffee shop.","去那家咖啡店喝杯咖啡吧。","ˈkɑː.fi ʃɑːp","ˈkɒf.i ʃɒp"],
  [242,206,1,"awning","遮阳篷","We stood under the awning when it rained.","下雨时我们站在篷下躲雨。","ˈɔː.nɪŋ"],
  [208,330,1,"shop window","商店橱窗","Look at the little coffee cup in the shop window.","看橱窗上那只小咖啡杯。","ˈʃɑːp ˌwɪn.doʊ","ˈʃɒp ˌwɪn.dəʊ"],
  [423,446,1,"sandwich board","人字形广告牌","They put a sandwich board out every morning.","他们每天早上都把人字形广告牌摆出来。","ˈsænd.wɪtʃ bɔːrd","ˈsænd.wɪtʃ bɔːd"],
  [482,270,1,"market","果蔬市场","I get my fruit at the corner market.","我在街角的市场买水果。","ˈmɑːr.kɪt","ˈmɑː.kɪt"],
  [544,431,1,"flower stand","鲜花摊","The flower stand is right outside the market.","鲜花摊就在市场门口。","ˈflaʊ.ɚ stænd","ˈflaʊ.ə stænd"],
  [445,353,1,"fruit stand","水果摊","How late is the fruit stand open?","水果摊开到几点？","ˈfruːt stænd"],
  [1162,276,1,"pharmacy","药房","I'm picking up a prescription at the pharmacy.","我去药房取处方药。","ˈfɑːr.mə.si","ˈfɑː.mə.si"],
  [1228,318,1,"shelf","货架","It's on the top shelf by the window.","就在窗边货架的最上层。","ʃelf"],
  [1346,255,1,"bookstore","书店","The bookstore is next door to the pharmacy.","书店就在药房隔壁。","ˈbʊk.stɔːr","ˈbʊk.stɔː"],
  [539,83,1,"fire escape","室外消防逃生梯","The fire escape runs down the side of the building.","消防梯沿着楼的外墙往下延伸。","ˈfaɪr ɪˌskeɪp","ˈfaɪə ɪˌskeɪp"],
  [221,104,1,"window box","窗台花箱","She grows pink flowers in a window box.","她在窗台花箱里种粉色的花。","ˈwɪn.doʊ bɑːks","ˈwɪn.dəʊ bɒks"],
  [310,144,1,"brick wall","砖墙","The red brick wall gets warm in the sun.","红砖墙晒得暖烘烘的。","ˈbrɪk wɔːl"],
  [1169,49,1,"water tower","水塔","Can you spot the water tower on the roof?","你能找到屋顶上的水塔吗？","ˈwɑː.tɚ ˌtaʊ.ɚ","ˈwɔː.tə ˌtaʊ.ə"],
  [1014,112,1,"skyscraper","摩天大楼","Which skyscraper is that in the distance?","远处那座摩天大楼是哪一座？","ˈskaɪˌskreɪ.pɚ","ˈskaɪˌskreɪ.pə"],
  [873,151,1,"skyline","城市天际线","You can see the skyline from this corner.","从这个街角就能看到城市天际线。","ˈskaɪ.laɪn"],
  [1654,144,1,"street tree","行道树","That street tree shades the bus stop.","那棵行道树给公交站遮阴。","ˈstriːt triː"],
  [754,310,1,"stoop","楼前台阶","We sat on the stoop and talked.","我们坐在门前台阶上聊天。","stuːp"],
  [1705,683,1,"hot dog cart","热狗餐车","There's a hot dog cart across the street.","街对面有个热狗摊。","ˈhɑːt dɑːɡ kɑːrt","ˈhɒt dɒɡ kɑːt"],
  [1663,483,1,"umbrella","遮阳伞","Look for the blue and yellow umbrella.","找那把蓝黄相间的遮阳伞。","ʌmˈbrel.ə"],
  [511,570,2,"taxi","出租车","Let's split a taxi to the station.","咱们拼车去车站吧。","ˈtæk.si"],
  [538,494,2,"taxi roof light","出租车顶灯","The taxi roof light is on.","出租车的顶灯亮着。","ˈtæk.si ruːf laɪt"],
  [440,633,2,"tire","轮胎","I need to put some air in the rear tire.","我得给后轮胎打点气。","taɪr","taɪə"],
  [777,589,2,"headlight","前灯","The right headlight is out.","右边的车灯坏了。","ˈhed.laɪt"],
  [1211,440,2,"pickup truck","皮卡车","We can fit it in the back of my pickup truck.","这东西放得进我皮卡的后斗。","ˈpɪk.ʌp trʌk"],
  [1136,435,2,"truck bed","皮卡车斗","Put the boxes in the truck bed.","把箱子放在车斗里。","ˈtrʌk bed"],
  [1093,426,2,"taillight","尾灯","One of the taillights is broken.","有一盏尾灯坏了。","ˈteɪl.laɪt"],
  [1290,403,2,"side mirror","后视镜","Check your side mirror before you turn.","转弯前看一下侧后视镜。","ˈsaɪd ˌmɪr.ɚ","ˈsaɪd ˌmɪr.ə"],
  [1679,387,2,"city bus","市内公交车","Does this city bus go downtown?","这趟公交车去市中心吗？","ˈsɪt.i bʌs"],
  [1605,322,2,"windshield","挡风玻璃","The driver cleaned the windshield.","司机擦了挡风玻璃。","ˈwɪnd.ʃiːld"],
  [1597,348,2,"windshield wiper","雨刷","The windshield wiper is stuck.","雨刷卡住了。","ˈwɪnd.ʃiːld ˌwaɪ.pɚ","ˈwɪnd.ʃiːld ˌwaɪ.pə"],
  [1536,243,2,"bus stop","公交站","Is this the bus stop for the number six?","这是六路车的站吗？","ˈbʌs stɑːp","ˈbʌs stɒp"],
  [1410,280,2,"bus shelter","公交候车亭","Let's wait in the bus shelter.","我们去候车亭里等吧。","ˈbʌs ˌʃel.tɚ","ˈbʌs ˌʃel.tə"],
  [1270,567,2,"bicycle","自行车","I ride my bicycle to work.","我骑自行车上班。","ˈbaɪ.sɪ.kəl"],
  [1364,522,2,"bike basket","自行车车篮","I put the flowers in my bike basket.","我把花放进了车篮里。","ˈbaɪk ˌbæs.kət","ˈbaɪk ˌbɑː.skɪt"],
  [1311,436,2,"helmet","头盔","Don't forget your helmet.","别忘了戴头盔。","ˈhel.mɪt"],
  [1239,573,2,"rear wheel","后轮","The rear wheel won't turn.","后轮转不动了。","ˈrɪr wiːl","ˈrɪə wiːl"],
  [1350,501,2,"handlebars","车把","Keep both hands on the handlebars.","双手握好车把。","ˈhæn.dəl.bɑːrz","ˈhæn.dəl.bɑːz"],
  [1504,797,2,"stroller","婴儿车","Can I bring the stroller on the bus?","我能把婴儿车推上公交车吗？","ˈstroʊ.lɚ","ˈstrəʊ.lə"],
  [943,325,2,"car","小汽车","I think that's our car coming down the street.","我看沿着街开过来的就是我们的车。","kɑːr","kɑː"],
  [263,340,3,"barista","咖啡师","The barista remembers my usual order.","咖啡师记得我平时点什么。","bəˈriː.stə","bəˈrɪs.tə"],
  [476,321,3,"vendor","摊贩","Ask the vendor how much the apples are.","问问摊主苹果多少钱。","ˈven.dɚ","ˈven.də"],
  [565,363,3,"customer","顾客","That customer is picking out flowers.","那位顾客正在挑花。","ˈkʌs.tə.mɚ","ˈkʌs.tə.mə"],
  [583,541,3,"taxi driver","出租车司机","I gave the taxi driver the address.","我把地址告诉了出租车司机。","ˈtæk.si ˌdraɪ.vɚ","ˈtæk.si ˌdraɪ.və"],
  [1671,334,3,"bus driver","公交车司机","Ask the bus driver where to get off.","问问公交车司机在哪儿下车。","ˈbʌs ˌdraɪ.vɚ","ˈbʌs ˌdraɪ.və"],
  [1286,487,3,"cyclist","骑车的人","There's a cyclist on your right.","你右边有人骑车。","ˈsaɪ.klɪst"],
  [210,618,3,"delivery driver","送货员","The delivery driver has a package for you.","送货员有个包裹要交给你。","dɪˈlɪv.ɚ.i ˌdraɪ.vɚ","dɪˈlɪv.ər.i ˌdraɪ.və"],
  [766,406,3,"pedestrian","行人","A pedestrian is crossing the street.","一位行人正在过马路。","pəˈdes.tri.ən"],
  [1003,425,3,"schoolboy","男学生","The schoolboy has a red backpack.","那个男学生背着一个红色书包。","ˈskuːl.bɔɪ"],
  [1505,744,3,"toddler","学步的小孩","The toddler is waving at us.","那个小朋友在向我们招手。","ˈtɑːd.lɚ","ˈtɒd.lə"],
  [229,669,3,"package","包裹","Could you leave the package by the door?","麻烦把包裹放在门口好吗？","ˈpæk.ədʒ"],
  [753,452,3,"briefcase","公文包","I left my briefcase in the cab.","我把公文包落在出租车里了。","ˈbriːf.keɪs"],
  [983,425,3,"backpack","双肩包","Is that your red backpack?","那是你的红色背包吗？","ˈbæk.pæk"],
  [935,459,3,"paper bag","纸袋","Could I get a paper bag, please?","能给我一个纸袋吗？","ˈpeɪ.pɚ bæɡ","ˈpeɪ.pə bæɡ"],
  [895,355,3,"headphones","头戴式耳机","I can't hear you with my headphones on.","我戴着耳机，听不见你说话。","ˈhed.foʊnz","ˈhed.fəʊnz"],
  [607,746,3,"leash","狗绳","Keep your dog on a leash here.","在这里要给狗拴上绳。","liːʃ"],
  [640,806,3,"dog","狗","Is it okay if I pet your dog?","我能摸摸你的狗吗？","dɑːɡ","dɒɡ"],
  [1275,649,3,"straw hat","草帽","Where did you get that straw hat?","你那顶草帽是在哪儿买的？","ˈstrɔː hæt"],
  [1227,742,3,"tote bag","手提袋","Is that your tote bag on the bench?","长椅上那个手提袋是你的吗？","ˈtoʊt bæɡ","ˈtəʊt bæɡ"],
  [340,410,3,"newspaper","报纸","He's reading the morning newspaper.","他正在看晨报。","ˈnuːz.peɪ.pɚ","ˈnjuːz.peɪ.pə"],
  [369,539,4,"hail a cab","招手打车","Could you hail a cab while I grab my bag?","我去拿包，你帮忙招辆车好吗？","heɪl ə ˈkæb"],
  [533,666,4,"walk the dog","遛狗","I walk the dog around the block every morning.","我每天早上都绕街区遛狗。","wɔːk ðə ˈdɑːɡ","wɔːk ðə ˈdɒɡ"],
  [816,461,4,"cross the street","过马路","Let's cross the street at the light.","咱们到红绿灯那儿过马路吧。","krɑːs ðə ˈstriːt","krɒs ðə ˈstriːt"],
  [1455,678,4,"push a stroller","推婴儿车","Can you push the stroller for a minute?","能帮我推一会儿婴儿车吗？","pʊʃ ə ˈstroʊ.lɚ","pʊʃ ə ˈstrəʊ.lə"],
  [1409,360,4,"wait for the bus","等公交车","How long have you been waiting for the bus?","你等车多久了？","weɪt fər ðə ˈbʌs","weɪt fə ðə ˈbʌs"],
  [1362,367,4,"check your phone","看手机","Check your phone. I just sent you the address.","看下手机，我刚把地址发你了。","tʃek jɚ ˈfoʊn","tʃek jə ˈfəʊn"],
  [1306,722,4,"read a book","看书","I like to read a book here on my lunch break.","午休时我喜欢在这儿看书。","riːd ə ˈbʊk"],
  [1626,602,4,"buy a hot dog","买热狗","I'm going to buy a hot dog. Want one?","我去买个热狗。你也要一个吗？","baɪ ə ˈhɑːt dɑːɡ","baɪ ə ˈhɒt dɒɡ"],
  [1673,580,4,"serve a customer","接待顾客","I'll be right with you. I'm serving a customer.","马上就来，我正在招呼一位顾客。","sɝːv ə ˈkʌs.tə.mɚ","sɜːv ə ˈkʌs.tə.mə"],
  [262,426,4,"eat outside","在户外用餐","It's nice out. Want to eat outside?","今天天气不错，要不要坐外面吃？","iːt aʊtˈsaɪd"],
  [203,411,4,"have coffee","喝咖啡","Let's have coffee before work.","上班前一起喝杯咖啡吧。","hæv ˈkɑː.fi","hæv ˈkɒf.i"],
  [462,384,4,"shop for fruit","买水果","I usually shop for fruit on my way home.","我通常在回家路上买点水果。","ʃɑːp fɚ ˈfruːt","ʃɒp fə ˈfruːt"],
  [538,372,4,"pick out flowers","挑花","Help me pick out some flowers for Mom.","帮我给妈妈挑些花吧。","pɪk aʊt ˈflaʊ.ɚz","pɪk aʊt ˈflaʊ.əz"],
  [190,692,4,"carry a box","搬箱子","Can you help me carry this box upstairs?","能帮我把这个箱子搬上楼吗？","ˌkær.i ə ˈbɑːks","ˌkær.i ə ˈbɒks"],
  [1309,543,4,"ride a bike","骑自行车","Do you ride a bike to school?","你骑车上学吗？","raɪd ə ˈbaɪk"],
  [1092,852,4,"peck at crumbs","啄食碎屑","Look at that pigeon pecking at the crumbs.","看那只正在啄碎屑的鸽子。","pek ət ˈkrʌmz"],
  [1465,375,4,"sit down","坐下","Let's sit down while we wait.","我们坐下来等吧。","sɪt ˈdaʊn"],
  [1595,575,4,"wear a cap","戴棒球帽","The boy at the cart is wearing a blue cap.","等着买东西的男孩戴着蓝色的帽子。","wer ə ˈkæp","weə ə ˈkæp"],
  [871,393,4,"listen to music","听音乐","I like to listen to music on my way to work.","上班路上我喜欢听音乐。","ˈlɪs.ən tə ˈmjuː.zɪk"],
  [961,415,4,"carry groceries","拎着买来的东西","Can I help you carry your groceries?","我帮你拎东西好吗？","ˌkær.i ˈɡroʊ.sɚ.iz","ˌkær.i ˈɡrəʊ.sər.iz"]
]}
];
