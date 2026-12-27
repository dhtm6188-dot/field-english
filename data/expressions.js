// Each card is one communicative intent. Base English is US, base Spanish is Spain.
// A regional row overrides the entire expression, including its learner note.
const conversations = `
#taxi|2|打车|Taxi|Taxi|タクシー|Taxi|乘客|Passenger|Pasajero|乗客|Passager|司机|Driver|Conductor|運転手|Chauffeur
@trunk
zh|后备箱|能帮我打开后备箱吗？|向司机提请求，用“能帮我……吗”很自然。
en|trunk|Could you open the trunk, please?|In the US, “trunk” is the luggage compartment. “Could you …?” is a polite request.
gb|boot|Could you open the boot, please?|In Britain, the luggage space is the boot. A boot can also be a type of footwear.
es|el maletero|¿Me abre el maletero, por favor?|En España se suele decir «maletero». «¿Me abre…?» es una petición cortés de usted.
mx|la cajuela|¿Me puede abrir la cajuela, por favor?|En México es común decir «cajuela». El verbo «puede» mantiene un trato cortés.
ja|トランク|トランクを開けてもらえますか？|「開ける」は「あける」と読みます。「〜てもらえますか」は丁寧に頼む言い方です。
fr|le coffre|Vous pouvez ouvrir le coffre, s’il vous plaît ?|Le coffre est l’espace où l’on met les bagages. On peut vouvoyer le chauffeur.
@bags
zh|行李|好。您就这一件行李吗？|“件”用来数行李。听到这句话，可以说“对，就这一件”。
en|bag|Sure. Is that your only bag?|“Bag” can include a suitcase. Say “Yes, just this one” if you have nothing else.
es|la maleta|Claro. ¿Solo lleva esta maleta?|Aquí «llevar» se refiere al equipaje que trae la persona. Puede responder «Sí, solo esta».
ja|お荷物|はい。お荷物はこちらだけですか？|「お荷物（おにもつ）」は相手の荷物を丁寧に言う表現です。
fr|la valise|Bien sûr. Vous n’avez que cette valise ?|« Ne … que » signifie « seulement ». On peut répondre « Oui, c’est tout ».
@entrance
zh|正门|对，就这一件。麻烦送我到酒店正门。|“麻烦”放在请求前，让语气更客气。
en|main entrance|Yes, just this one. Could you drop me off at the main entrance to the hotel?|“Drop me off” means let me out of the car at a particular place.
es|la entrada principal|Sí, solo esta. ¿Me puede dejar en la entrada principal del hotel?|En un taxi, «dejarme en» indica el lugar donde quiero bajar.
ja|正面玄関|はい。ホテルの正面玄関までお願いします。|「正面玄関（しょうめんげんかん）」は建物の正面にある入り口です。
fr|l’entrée principale|Oui, juste celle-ci. Vous pouvez me déposer à l’entrée principale de l’hôtel ?|« Me déposer » veut dire me laisser descendre à l’endroit indiqué.
@corner
zh|拐角|前面那儿不能停车。在拐角下可以吗？|“下”指下车，地点已经明确时可以省略“车”。
en|corner|I can’t stop there. Would the corner be okay?|“Would … be okay?” is a gentle way to suggest another option.
es|la esquina|Ahí no puedo parar. ¿Le viene bien en la esquina?|«¿Le viene bien…?» pregunta si una alternativa le resulta conveniente al pasajero.
mx|la esquina|Ahí no puedo parar. ¿Le parece bien en la esquina?|«¿Le parece bien…?» permite proponer otra opción sin darla por hecha.
ja|角|そこには停められません。角でよろしいですか？|道の「角」は「かど」と読みます。「よろしいですか」は丁寧な確認です。
fr|le coin de la rue|Je ne peux pas m’arrêter là. Ça vous va au coin de la rue ?|« Ça vous va ? » sert à vérifier si une proposition convient.
#produce|1|超市买菜|Groceries|Supermercado|買い物|Courses|顾客|Shopper|Cliente|お客さん|Client|店员|Clerk|Dependiente|店員|Vendeur
@zucchini
zh|西葫芦|请问，西葫芦在哪儿？|“请问”用来礼貌地引起店员注意。
en|zucchini|Excuse me, where can I find zucchini?|In the US, look for “zucchini”. “Where can I find …?” works anywhere in a store.
gb|courgettes|Excuse me, where can I find the courgettes?|British shops commonly label this vegetable “courgette”. Ask for one courgette or two courgettes.
es|el calabacín|Disculpe, ¿dónde están los calabacines?|En España se suele decir «calabacín». En plural, «calabacines» se escribe sin tilde.
mx|la calabacita|Disculpe, ¿dónde están las calabacitas?|En México se venden distintas variedades de calabacita. Si busca una en concreto, puede señalar una foto.
ja|ズッキーニ|すみません、ズッキーニはどこにありますか？|物の場所を店員に聞くときは「〜はどこにありますか」が使えます。
fr|la courgette|Excusez-moi, où sont les courgettes ?|On emploie souvent le pluriel pour demander où se trouve un produit au rayon des légumes.
@cucumber
zh|黄瓜|就在那边，黄瓜旁边。|“就在”强调位置很近或很明确。
en|cucumbers|They’re right over there, next to the cucumbers.|“Right” adds emphasis here. It does not mean turn right.
es|los pepinos|Están allí, al lado de los pepinos.|« Al lado de » indica que dos cosas están muy cerca.
ja|きゅうり|あちらのきゅうりの隣です。|「隣（となり）」はすぐ横のことです。
fr|les concombres|Elles sont là-bas, à côté des concombres.|« Elles » reprend « les courgettes », un nom féminin pluriel.
@broccoli
zh|西兰花|谢谢。这个西兰花是按重量卖的吗？|问“按重量还是按颗”可以确认价签上的计价方式。
en|by the pound|Thanks. Is this broccoli sold by the pound?|“By the pound” asks about weight. A shelf label may show “/lb”.
gb|by weight|Thanks. Is this broccoli sold by weight?|“By weight” is useful when you don’t know which unit the shop uses.
es|al peso|Gracias. ¿Este brócoli se vende al peso?|« Al peso » significa que el precio depende de cuánto pesa el producto.
mx|por kilo|Gracias. ¿El brócoli se vende por kilo?|« Por kilo » indica el precio de cada kilogramo. También puede preguntar «¿Es por pieza?».
ja|量り売り|ありがとうございます。このブロッコリーは量り売りですか？|「量り売り（はかりうり）」は重さなどを量って売ることです。
fr|au poids|Merci. Le brocoli se vend au poids ?|« Au poids » s’oppose ici à « à la pièce ».
@each
zh|按颗|不是，标的是一颗的价格。|买整颗西兰花时通常说“一颗”。
en|per head|No, that’s the price per head.|A head of broccoli is one whole unit. The little branches are florets.
es|por unidad|No, ese es el precio por unidad.|« Por unidad » indica lo que cuesta cada pieza entera.
mx|por pieza|No, ese es el precio por pieza.|En una tienda, «por pieza» se refiere a cada artículo por separado.
ja|一株|いいえ、これは一株の値段です。|ブロッコリーを丸ごと数えるときは「一株（ひとかぶ）」と言えます。
fr|à la pièce|Non, c’est le prix à la pièce.|Vous payez pour chaque brocoli entier, quel que soit son poids.
#coffee|11|咖啡店|Coffee shop|Cafetería|カフェ|Café|店员|Barista|Barista|店員|Barista|顾客|Customer|Cliente|お客さん|Client
@order
zh|点单|您好，想喝点什么？|店员常用这句话开始点单。
en|order|Hi! What can I get for you?|A barista might say this instead of asking for your order directly.
es|pedir|Hola, ¿qué le pongo?|« ¿Qué le pongo? » es una pregunta habitual en una cafetería en España.
mx|pedir|Hola, ¿qué le preparo?|« ¿Qué le preparo? » invita al cliente a pedir su bebida.
ja|ご注文|ご注文はお決まりですか？|「ご注文（ごちゅうもん）」はお店の人がよく使う言葉です。
fr|commander|Bonjour, qu’est-ce que je vous sers ?|Au café, « servir » permet de demander au client ce qu’il souhaite.
@oat
zh|燕麦奶|请给我一杯燕麦奶拿铁。|“一杯”是饮品常用的数量表达。
en|oat milk|Could I get a latte with oat milk, please?|The word “with” tells the barista which milk you’d like.
es|leche de avena|Un café con leche de avena, por favor.|En las cartas también puede aparecer «bebida de avena».
ja|オーツミルク|オーツミルクのラテを一つお願いします。|「一つ（ひとつ）お願いします」で一杯注文できます。
fr|lait d’avoine|Un latte au lait d’avoine, s’il vous plaît.|« Au lait d’avoine » précise le lait souhaité.
@takeout
zh|外带|在这儿喝还是带走？|外带也可以说“打包”，尤其是买吃的时。
en|to go|For here or to go?|In a US café, “to go” means you’re taking your drink with you.
gb|take away|Are you drinking in or taking away?|“Take away” is a common British alternative to the American expression “to go”.
es|para llevar|¿Para tomar aquí o para llevar?|« Para llevar » indica que el cliente se lleva la bebida.
mx|para llevar|¿Para aquí o para llevar?|En el mostrador se suele omitir el verbo. Basta con responder «Para llevar».
ja|持ち帰り|店内でお召し上がりですか、お持ち帰りですか？|「店内（てんない）」は店の中、「お持ち帰り（おもちかえり）」はテイクアウトです。
fr|à emporter|Sur place ou à emporter ?|« Sur place » signifie que vous restez au café.
@lid
zh|杯盖|带走，麻烦给个杯盖。|“给个”是“给我一个”的口语说法。
en|lid|To go, please. Could I have a lid?|A lid covers the cup. A sleeve wraps around it.
gb|lid|To take away, please. Could I have a lid?|A lid covers the cup. A sleeve wraps around it.
es|la tapa|Para llevar. ¿Me da una tapa, por favor?|Aquí «tapa» es la pieza que cubre el vaso.
ja|ふた|持ち帰りで。ふたを付けてもらえますか？|「持ち帰りで」は「持ち帰りでお願いします」の短い言い方です。
fr|un couvercle|À emporter. Je pourrais avoir un couvercle ?|« Je pourrais avoir… ? » est une demande polie et naturelle.
#checkin|0|机场值机|Check-in|Facturación|空港|Aéroport|值机员|Agent|Agente|係員|Agent|旅客|Traveler|Viajero|旅行者|Voyageur
@check
zh|托运行李|您有行李要托运吗？|问的是交给航空公司运输的行李，不是随身背包。
en|check a bag|Are you checking any bags today?|To check a bag is to hand it over to the airline. To check in is to register for a flight.
gb|check in a bag|Are you checking in any bags today?|At the airport you can check in a bag at the bag drop.
es|facturar|¿Va a facturar alguna maleta?|En un aeropuerto de España, «facturar» se refiere aquí a entregar el equipaje.
mx|documentar|¿Va a documentar alguna maleta?|En vuelos desde México se oye «documentar el equipaje» para las maletas que van en la bodega.
ja|預ける|お預けになるお荷物はございますか？|「預ける（あずける）」はここでは荷物を航空会社に渡すことです。
fr|enregistrer un bagage|Avez-vous des bagages à enregistrer ?|Un bagage enregistré voyage généralement en soute.
@backpack
zh|随身带|就这个箱子。背包我随身带。|“就”在这里是“只有”的意思。
en|backpack|Just this suitcase. I’m taking my backpack on board.|“On board” means onto the plane in this context.
es|la mochila|Solo esta maleta. La mochila la llevo en cabina.|Se puede destacar «la mochila» al principio para contrastarla con la maleta.
ja|機内|このスーツケースだけです。リュックは機内に持ち込みます。|「機内（きない）に持ち込む」は飛行機の中へ自分で持って入ることです。
fr|le sac à dos|Juste cette valise. Je garde mon sac à dos en cabine.|« En cabine » signifie que vous gardez le sac avec vous dans l’avion.
@seat
zh|靠窗|您想坐靠窗还是靠过道的位置？|柜台也会简短地问“靠窗还是过道？”。
en|window seat|Would you prefer a window or an aisle seat?|You may hear just “Window or aisle?” The s in “aisle” is silent.
es|ventanilla|¿Prefiere ventanilla o pasillo?|En el mostrador se entiende «asiento de ventanilla o de pasillo».
ja|窓側|窓側と通路側、どちらがよろしいですか？|「窓側」は「まどがわ」、「通路側」は「つうろがわ」です。
fr|hublot|Vous préférez le hublot ou le couloir ?|Le hublot est la petite fenêtre de l’avion.
@aisle
zh|靠过道|如果有的话，麻烦给我一个靠过道的座位。|“如果有的话”表示知道座位未必可选。
en|aisle seat|An aisle seat, please, if one’s available.|“If one’s available” leaves room for the agent to offer an alternative.
es|pasillo|De pasillo, por favor, si queda alguno.|« Alguno » se refiere a un asiento.
ja|通路側|空いていれば、通路側でお願いします。|「空いていれば（あいていれば）」は空席がある場合という意味です。
fr|côté couloir|Côté couloir, s’il vous plaît, s’il reste une place.|« Côté couloir » permet de préciser le siège souhaité en quelques mots.
#kitchen|10|厨房做饭|Kitchen|Cocina|キッチン|Cuisine|做饭的人|Cook|Quien cocina|料理する人|En cuisine|室友|Roommate|Compañero de piso|同居人|Colocataire
@bowl
zh|碗|能把那个大碗递给我吗？|“递给我”适合请旁边的人把东西传过来。
en|bowl|Could you pass me the big bowl?|“Pass me” is a natural way to ask someone nearby to hand you something.
es|el bol|¿Me pasas el bol grande?|Entre personas que comparten casa se suele usar «tú». Un bol grande sirve para mezclar ingredientes.
mx|el tazón|¿Me pasas el tazón grande?|« Tazón » es una opción para un recipiente hondo. El nombre cambia según su forma y tamaño.
ja|ボウル|大きいボウルを取ってくれる？|料理に使うボウルです。ご飯をよそう器なら「茶碗（ちゃわん）」と言います。
fr|le saladier|Tu peux me passer le grand saladier ?|Pour mélanger ou servir une salade, on demande souvent un saladier. Un bol est en général plus petit.
@shelf
zh|架子|架子上那个蓝色的吗？|“那个蓝色的”可以省去双方都知道的名词。
en|shelf|The blue one on the shelf?|“One” stands in for the bowl you just mentioned.
es|el estante|¿El azul que está en el estante?|« El azul » evita repetir el nombre del recipiente.
mx|la repisa|¿El azul que está en la repisa?|Una repisa es una superficie donde se colocan objetos, por ejemplo en una pared.
ja|棚|棚の上の青いやつ？|「棚（たな）」は物を置くところです。「やつ」は親しい人との会話で使います。
fr|l’étagère|Le bleu sur l’étagère ?|« Le bleu » reprend « le saladier » sans répéter le nom.
@slice
zh|切片|对。再帮我把黄瓜切成薄片好吗？|切片、切条和切丁是在说不同的形状。
en|thin slices|Yes. Could you cut the cucumber into thin slices, too?|“Slice” can be a verb or a noun. Here it names the pieces.
es|rodajas finas|Sí. ¿También puedes cortar el pepino en rodajas finas?|Una rodaja es un corte redondo. Para piezas pequeñas y cuadradas, se habla de dados.
mx|rebanadas delgadas|Sí. ¿También puedes cortar el pepino en rebanadas delgadas?|Una rebanada es una porción plana y delgada. Para trozos redondos también se dice «rodajas».
ja|薄い輪切り|うん。きゅうりも薄い輪切りにしてくれる？|「輪切り（わぎり）」は丸い形に切ることです。
fr|fines rondelles|Oui. Tu peux aussi couper le concombre en fines rondelles ?|« En rondelles » décrit la forme des morceaux. « En dés » donne de petits cubes.
@salad
zh|沙拉|好啊，是做沙拉用的吗？|“是……用的吗”可以确认用途。
en|salad|Sure. Is it for the salad?|“It” refers to the cucumber. “For” introduces what it will be used for.
es|la ensalada|Claro. ¿Es para la ensalada?|« Para » señala el uso que se le dará al pepino.
ja|サラダ|いいよ。サラダに使うの？|「〜の？」は友達に気軽に確認する言い方です。
fr|la salade|Bien sûr. C’est pour la salade ?|« C’est pour… ? » permet de vérifier à quoi servira un ingrédient.
#apps|12|手机与定位|Meeting up|Quedar con alguien|待ち合わせ|Se retrouver
@pin
zh|定位|能发个定位给我吗？|这里想要的是地图上一个具体位置。
en|map pin|Can you send me a pin?|A pin marks one spot on a map. In this conversation it has nothing to do with a bank PIN.
es|la ubicación|¿Me mandas la ubicación?|Entre amigos, pedir la ubicación es una forma breve de pedir un punto en el mapa.
ja|位置情報|位置情報を送ってくれる？|「位置情報（いちじょうほう）」は地図上の場所を示す情報です。
fr|la position|Tu peux m’envoyer ta position ?|On peut aussi dire « Tu peux me partager ta localisation ? » dans une conversation entre amis.
@phone
zh|手机|可以啊，但我手机快没电了。|“快没电了”说明电量低，还没有关机。
en|cell phone|Sure, but my cell phone’s almost dead.|In everyday US English, a phone that’s “almost dead” is nearly out of battery.
gb|mobile|Sure, but my mobile’s nearly dead.|In Britain, “mobile” is short for “mobile phone”. Many people simply say “phone”.
es|el móvil|Sí, pero al móvil le queda muy poca batería.|En España se oye mucho «móvil». Para hablar de la carga se usa «le queda batería».
mx|el celular|Sí, pero a mi celular ya casi no le queda batería.|En México se suele decir «celular». Entre amigos también se oye «cel».
ja|スマホ|いいよ。でも、スマホの充電がもう切れそう。|「スマホ」はスマートフォンの略です。「切れそう」はもうすぐなくなるという意味です。
fr|le portable|Oui, mais mon portable n’a presque plus de batterie.|En France, le contexte permet de comprendre qu’il s’agit ici d’un téléphone portable.
@text
zh|发消息|那就把地址发给我吧。|“那就”用来顺着对方说的情况提出另一个办法。
en|text me|Just text me the address, then.|“Text” is a verb here. The person comes before the information you want.
es|mandar un mensaje|Entonces, mándame la dirección por mensaje.|« Mándame » combina la petición con la persona que recibirá el mensaje.
ja|住所|じゃあ、住所をメッセージで送って。|「住所（じゅうしょ）」は文字で書ける住所です。「じゃあ」は会話で話をつなぎます。
fr|l’adresse|Alors, envoie-moi juste l’adresse par message.|« Envoie-moi » s’utilise avec quelqu’un que l’on tutoie.
@meet
zh|门口见|发了，北门见。|已经约好时间时，直接说“地点＋见”就行。
en|north entrance|Sent it. See you at the north entrance.|Short messages can leave out “I”. The full version is “I sent it.”
es|la entrada norte|Ya te la mandé. Nos vemos en la entrada norte.|« La » se refiere a la dirección. « Nos vemos » sirve para confirmar el encuentro.
ja|北口|送ったよ。北口でね。|「北口（きたぐち）」は駅などの北側の出入り口です。
fr|l’entrée nord|Je viens de te l’envoyer. À tout à l’heure à l’entrée nord !|« Je viens de… » signifie que l’action s’est passée il y a un instant.
#class|3|课堂提问|In class|En clase|授業中|En cours|学生|Student|Estudiante|学生|Élève|老师|Teacher|Docente|先生|Professeur
@repeat
zh|再讲一遍|老师，最后一步能再讲一遍吗？|“再讲一遍”可以指重新解释，不只是再念一次。
en|go over|Could you go over the last step again?|“Go over” asks the teacher to explain something again, possibly in a different way.
es|volver a explicar|¿Podría volver a explicar el último paso?|« Podría » es una forma cortés de pedir algo al profesor.
ja|もう一度|先生、最後のところをもう一度説明していただけますか？|「もう一度（もういちど）」はもう一回という意味です。先生に丁寧に頼んでいます。
fr|reprendre|Vous pourriez reprendre la dernière étape ?|Dans un cours, « reprendre » peut vouloir dire expliquer de nouveau.
@which
zh|哪一步|当然。具体是哪一步没听懂？|“具体”表示希望对方说得更明确一点。
en|which part|Sure. Which part was unclear?|“Which part” invites the student to point to the exact difficulty.
es|qué parte|Claro. ¿Qué parte no te quedó clara?|« Quedar claro » significa que algo se entiende bien.
ja|どの部分|もちろんです。どの部分が分かりにくかったですか？|「どの部分（ぶぶん）」を使って、具体的な箇所を尋ねます。
fr|quelle partie|Bien sûr. Quelle partie vous pose problème ?|« Poser problème » signifie causer une difficulté.
@divide
zh|除以|这里为什么要除以十二？|说算式时“除以”后面接除数。
en|divide by|Why do we divide by twelve here?|The number after “by” is the divisor. Say “divide by twelve”, not “divide twelve”.
es|dividir entre|¿Por qué dividimos entre doce aquí?|Es frecuente decir «dividir entre doce». También se entiende «dividir por doce».
ja|割る|ここで十二で割るのはなぜですか？|「十二で割る（じゅうにでわる）」の「で」は割る数を示します。
fr|diviser par|Pourquoi est-ce qu’on divise par douze ici ?|En français, on dit « diviser par » suivi du diviseur.
@month
zh|每月|因为要把年费换算成月费。|“换算成”表示把一种单位或周期改成另一种。
en|monthly cost|We’re converting the annual cost to a monthly cost.|“Annual” means per year. “Monthly” means per month.
es|coste mensual|Estamos pasando del coste anual al coste mensual.|« Anual » se refiere al año y « mensual » al mes.
mx|costo mensual|Estamos pasando del costo anual al costo mensual.|En México es común decir «costo». En España también se usa «coste».
ja|月額|年間の費用を月額に直すためです。|「月額（げつがく）」は一か月あたりの金額です。
fr|coût mensuel|On passe du coût annuel au coût mensuel.|« Annuel » se rapporte à une année et « mensuel » à un mois.
#friends|13|朋友邀约|Making plans|Hacer planes|友達と約束|Sortir entre amis
@invite
zh|约饭|我们今晚出去吃饭。一起吗？|“一起吗”是对熟人的随口邀请。
en|grab dinner|We’re grabbing dinner tonight. Want to join us?|“Grab dinner” sounds casual. “Want to join us?” is a friendly invitation.
gb|come along|We’re going out for dinner tonight. Fancy coming along?|“Fancy” followed by an -ing form is an informal British invitation.
es|apuntarse|Vamos a cenar fuera esta noche. ¿Te apuntas?|« ¿Te apuntas? » es una invitación informal para sumarse al plan.
mx|¿Te animas?|Vamos a salir a cenar hoy. ¿Te animas?|« ¿Te animas? » es una forma informal de invitar a alguien.
ja|一緒に|今夜みんなでご飯に行くんだけど、一緒にどう？|「一緒にどう？」は友達を気軽に誘う表現です。
fr|se joindre à nous|On va dîner dehors ce soir. Tu te joins à nous ?|« Se joindre à » veut dire participer à une sortie avec les autres.
@rain
zh|改天|今晚我有课，改天可以吗？|如果还想约，可以接着提一个具体日子。
en|take a rain check|I’ve got class tonight. Can I take a rain check?|It means “another time”, not “only if it rains”. Suggest a date if you want to meet.
gb|another time|I’ve got a class tonight. Could we do another time?|“Another time” leaves the invitation open without committing to a date.
es|otro día|Esta noche tengo clase. ¿Lo dejamos para otro día?|Se pospone el plan sin rechazar la invitación para siempre.
mx|para otro día|Hoy tengo clase. ¿Lo dejamos para otro día?|La idea es posponer la salida. Si te interesa, sugiere otra fecha.
ja|また今度|今夜は授業があるんだ。また今度でもいい？|「また今度（こんど）」だけで終わらず、別の日を提案すると会いたい気持ちが伝わります。
fr|remettre à une autre fois|J’ai cours ce soir. On remet ça à une autre fois ?|« Remettre ça » signifie ici reporter la sortie.
@friday
zh|周五|没事，那周五呢？|“那……呢”可以省掉刚才提过的活动。
en|how about|No worries. How about Friday?|“How about” followed by a day is a quick way to offer another date.
es|el viernes|No pasa nada. ¿Qué tal el viernes?|« ¿Qué tal…? » también sirve para proponer una fecha.
ja|金曜日|大丈夫だよ。金曜日はどう？|「金曜日（きんようび）はどう？」と聞いて別の日を提案します。
fr|vendredi|Pas de souci. Et vendredi ?|« Pas de souci » rassure la personne qui vient de décliner.
@works
zh|有空|周五可以。几点？|“可以”在这里是说时间合适。
en|works for me|Friday works for me. What time?|“Works for me” means the plan suits you. It has nothing to do with your job.
es|me viene bien|El viernes me viene bien. ¿A qué hora?|« Me viene bien » significa que el horario te conviene.
mx|me queda bien|El viernes me queda bien. ¿A qué hora?|Aquí «me queda bien» se refiere al día que te conviene.
ja|大丈夫|金曜日なら大丈夫。何時にする？|「何時（なんじ）にする？」は一緒に時間を決める言い方です。
fr|ça me va|Vendredi, ça me va. À quelle heure ?|« Ça me va » confirme que la proposition vous convient.
`.trim();

// Explain how the intent travels between English and Spanish in the learner's own language.
const contrastNotes=Object.fromEntries(`
trunk|Spanish often uses a present-tense question with “me” to make the request polite. The article changes with the noun: el maletero, la cajuela.|En inglés, «Could you…?» sirve para pedir un favor con cortesía. Para el compartimento del equipaje, puedes oír «trunk» en EE. UU. o «boot» en el Reino Unido.
bags|“¿Solo lleva…?” asks what the passenger has with them. “Maleta” is more specific than “bag” and works well for the suitcase in this scene.|«Bag» puede referirse a una maleta o a otro tipo de bolso. «Only» indica que el conductor pregunta si hay más equipaje.
entrance|A driver can “dejarte” at a place. In this context, “dejar” means to drop you off. Put the place after “en”.|Al pedir que te dejen en un lugar, el pronombre va en medio de «drop … off». Se dice «drop me off».
corner|You can check whether a place is convenient with “¿Le viene bien…?” or “¿Le parece bien…?” Both address the passenger politely.|«Would … be okay?» presenta una alternativa y pide la opinión del pasajero. También sirve para proponer una hora.
zucchini|Listen for both the article and the noun. In Spain you may hear “los calabacines” and in Mexico “las calabacitas”. Local squash varieties can differ.|«Where can I find…?» es una forma cortés de preguntar por un producto. Busca «zucchini» en EE. UU. y «courgette» en el Reino Unido.
cucumber|“Al lado de” works as a unit, like “next to”. Use “al lado del” before a masculine singular noun with “el”.|En «right over there», «right» refuerza la ubicación. Aquí no significa «a la derecha».
broccoli|“Al peso” asks about the pricing method. “Por kilo” checks a particular unit. Use the unit on the label.|«By weight» significa «al peso». Si el precio está en libras, puedes preguntar «Is that per pound?».
each|The price for a single whole item can be “por unidad” or “por pieza”. There is no need to translate “head” literally.|«Head» se usa para contar una pieza entera de brócoli. «Per head» aquí se entiende como «por pieza».
order|In a café, “¿Qué le pongo?” or “¿Qué le preparo?” opens the order. Reply with the drink followed by “por favor”.|«What can I get for you?» es una manera habitual de tomar un pedido. Basta con decir el nombre de la bebida y «please».
oat|“Leche de avena” is oat milk. If the menu lists a latte, you can also say “Un latte con leche de avena, por favor”.|Para indicar el tipo de leche, añade «with oat milk». El ingrediente «oat» va delante de «milk».
takeout|“Aquí” means here. “Para llevar” is the part to listen for if you want to take the drink with you.|En una cafetería, «to go» o «take away» significa «para llevar». No hace falta responder con una oración completa.
lid|“¿Me da…?” is a short request at a counter. The context makes it clear that “tapa” is a lid, not a snack.|«Could I have…?» pide algo de forma amable. «Lid» es la tapa y «sleeve» es la funda del vaso.
check|At the airport, “facturar” in Spain and “documentar” in Mexico can both mean handing over your suitcase. Listen for “maleta” or “equipaje”.|«Check a bag» se refiere al equipaje que se entrega. «Check in for a flight» se refiere al registro del viajero.
backpack|“La mochila la llevo…” starts with the backpack for contrast. The second “la” refers back to it.|«Just this suitcase» limita lo que entregas. «On board» indica que la mochila viaja contigo.
seat|You can answer with just “Ventanilla, por favor” or “Pasillo, por favor”.|«Aisle» se pronuncia igual que «I’ll». La letra s no suena. En el avión se refiere al pasillo.
aisle|“Si queda alguno” means “if there’s one left”. The implied word “asiento” is masculine.|«If one’s available» deja claro que es una preferencia. «One» se refiere al asiento.
bowl|“¿Me pasas…?” is natural with a roommate. To ask someone you address as “usted”, say “¿Me pasa…?”.|«Pass me» pide que la otra persona te acerque algo. «The big bowl» identifica un recipiente que ambos ven.
shelf|“El azul” refers to a masculine noun such as “bol” or “tazón”. For a plate, “el azul” also works.|En «the blue one», «one» sustituye a «bowl» para no repetirlo. No se está contando.
slice|A “rodaja” is a round slice. “Rebanada” is useful for thin, flat pieces, including slices of bread.|«Cut into slices» describe el resultado del corte. Cambia «slices» por «cubes» para pedir dados.
salad|“Para” introduces the intended use of the cucumber, just as “for” does in this question.|«It» retoma el pepino. Es normal repetir el sujeto en inglés aunque en español quede implícito.
pin|A friend will often ask for “la ubicación”. “¿Me mandas…?” works well in an informal message.|«Send me a pin» pide un punto en el mapa. No hace falta que la otra persona escriba la dirección.
phone|“Le queda poca batería” literally describes how little charge the phone has left. Listen for “móvil” or “celular”.|Cuando alguien dice que su teléfono está «almost dead», normalmente le queda muy poca batería.
text|The verb and the recipient combine in “mándame”. The accent stays on the first syllable.|«Text me» significa «mándame un mensaje». Se puede indicar el contenido justo después de «me».
meet|“Nos vemos en…” is a quick way to agree on a place. “Ya te la mandé” refers back to the address.|En un mensaje corto, «Sent it» equivale a «Ya lo envié». Se sobreentiende el sujeto.
repeat|“Volver a” followed by a verb means to do it again. “Podría” keeps the request polite.|«Go over» pide que se repase el paso. Puede incluir otra explicación, no solo repetir las mismas palabras.
which|Use “No me quedó clara esta parte” to point to the step that wasn’t clear to you.|«Which part» te invita a precisar el punto de la explicación que no quedó claro.
divide|For division, listen for “entre” or “por”. Here “entre doce” means by twelve.|En inglés se usa «by» antes del divisor. «Divide by twelve» es «dividir entre doce».
month|“Anual” and “mensual” go after “coste” or “costo”. In English the adjectives come first.|«Monthly cost» es el coste de cada mes. En inglés, «monthly» precede al sustantivo.
invite|Both “¿Te apuntas?” and “¿Te animas?” invite a friend to join a plan. They’re informal.|«Grab dinner» es una invitación informal a cenar. En el Reino Unido puedes oír «Fancy coming along?».
rain|“¿Lo dejamos para otro día?” conveys the idea of postponing. There’s no need to mention rain.|«Take a rain check» significa dejarlo para otra ocasión. No tiene que ver con el tiempo que hace.
friday|“¿Qué tal el viernes?” proposes a day. The same opening can suggest a time or a place.|«How about Friday?» propone una fecha. No se está preguntando cómo fue el viernes.
works|“Me viene bien” and “me queda bien” can both express that a proposed time suits you.|«Friday works for me» confirma que el viernes te viene bien. «Works» aquí no habla del trabajo.
`.trim().split('\n').map(row=>{const [id,en,es]=row.split('|');return [id,{en,es}]}));
