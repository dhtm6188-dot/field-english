# 这怎么说？ · 多语言对照试用版

用浏览器打开 compare.html。无需登录或搭建服务器。运行 python3 tools/bundle.py 可以把两页打包到 dist 目录。从主站进入时跟随主站界面语言，对照美国英语与西班牙西语。顶部可单独切换界面语言。交换按钮保留当前意图、场景和对话序号。

## 先试三件事

1. 进入「打车」，点 México，听 cajuela 和 maletero 的不同读法。再点中间的箭头，用西班牙语来学英语。展开 Cómo decirlo en inglés，了解英语请求句的语气。
2. 在「超市买菜」把两边改成英国英语与美国英语，对照 courgette 和 zucchini。地区标签表示一种常见说法，不表示全国只有这一种说法。
3. 切换到「朋友邀约」，先遮住译文，自己想怎么改约。再听两边的说法，体会 take a rain check 在西语中为什么不提下雨。

## 覆盖范围

八个日常场景各有四句连续对话。每句以意思和使用场合为单位编排。提供英语（美国、英国）、西班牙语（西班牙、墨西哥）、中文（普通话）、日语和法语（法国）。地区用词没有特意区分时，共用同一文字，仍按选中的地区请求朗读。英西对照另有 32 组双向说明。界面语言与对照两边都不同时，下面再显示一行界面语言的释义。

朗读使用浏览器的语音合成服务。每种语言可以听整句、慢速和关键词，也可以按顺序听双方。设备可能需要下载语音包或联网。没有指定地区的声音时会提示。示例由项目编写，尚未逐条通过各地母语者审校。插图来自本项目原有的场景图集。

## 资料与后续维护

- 以现实任务组织对话的参考：[欧洲委员会 CEFR](https://www.coe.int/en/web/common-european-framework-reference-languages/action-orientation-in-the-classroom)。
- 车内行李空间的地区用法：[Cambridge](https://dictionary.cambridge.org/dictionary/spanish-english/maletero)、[Diccionario del español de México](https://dem.colmex.mx/ver/cajuela)。
- 菜市场用词：[calabacín](https://dictionary.cambridge.org/dictionary/spanish-english/calabacin)、[calabacita](https://dem.colmex.mx/ver/calabacita)。各地常见的瓜类品种并不完全一样。
- 手机：[mobile phone](https://dictionary.cambridge.org/us/dictionary/english/mobile-phone)、[teléfono](https://dem.colmex.mx/ver/tel%C3%A9fono)。
- 机场用词：[Aeroméxico](https://www.aeromexico.com/es-mx/informacion-de-vuelos/equipaje)、[Aena](https://www.aena.es/sites/Satellite?blobcol=urldata&blobkey=id&blobtable=MungoBlobs&blobwhere=1576860782733&ssbinary=true)。

data/expressions.js 按场景和意图 ID 保存语料，先写五个语种，再添加有差别的地区表达。compare.js 负责对照、语音和切换。每句都保留一条实际说法和一条解释。网址参数支持 ui、from、to、scene 与 card，例如 ?ui=es&from=mx&to=en&scene=taxi&card=trunk 。

## 授权

沿用这怎么说？的非商业同条件共享许可。商用前请写信至 dht6331@163.com 并取得书面授权，详情见[项目许可](../LICENSE)。
