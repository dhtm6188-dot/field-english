# Contributing to How Do You Say It? · 贡献指南

## Pictures

[Find an object · 搜索选题](https://dhtm6188-dot.github.io/field-english/pictures.html) · [GitHub list · 仓库清单](docs/PICTURES-TODO.md)

1. Search the index and open issues first. The original checklist is complete. Corrections, new objects and everyday examples are welcome. 首期选题已全部收录。请先搜图录和现有帖子，欢迎补充缺词、纠错和例句。
2. [Open a picture issue](https://github.com/dhtm6188-dot/field-english/issues/new?template=picture.md) with the word and an optional picture ID or link. [提交建议](https://github.com/dhtm6188-dot/field-english/issues/new?template=picture.md)时写上词语，有编号或学习链接可以一并附上。
3. Show one recognizable object on a plain background. Leave space around it and avoid words, logos and personal information. Describe your source, including any generation tool, and confirm permission under the [project license](LICENSE). 一张图画清一种物品，四周留白，去掉文字、商标和个人信息。说明来源和所用工具，确认有权按项目许可分享。仅认领不涉及授权。

### Maintaining the list · 维护清单

The live page matches the plan to the illustrated course. After adding pictures, run `node tools/pictures.cjs --write` and `node tests/content.cjs`. Commit regenerated documents and CSV with the lesson. CI checks for stale exports.

固定编号在 `data/picture-plan.csv`，共 1,987 项。不要删掉已收录的行或重排编号。补图后运行上述命令，和图卡一起提交。网页按课程实时计算，GitHub 文档和下载表由脚本生成。只有实际配图的词条计数，认领或纯文字投稿不会扣减。撤回图片后对应选题会重新出现。同义词先在 `data/objects.js` 归并。调整选题前先查相关 Issue，说明理由并保留原编号的变更记录。暂不支持字段内的英文逗号或换行。

## Flashcards · 主题单词卡

Each illustrated object belongs to one topic in `data/flashcards.js`. Select a whole picture set or a range of zero-based slots. Use an existing lesson key for extra sentences in `data/card-examples.js`. Provide both translations and explain any informal phrase. Run `node tests/content.cjs` to check coverage and `node tools/flashcards.cjs > flashcards.csv` to export the cards.

Include both accents and word meanings for new multiword cards. See the [pronunciation guide](docs/PRONUNCIATION.md) for the CMUdict attribution, file format and tests. 新增图卡请核对美音、英音及分词释义，注意词形和语境。

在 `data/flashcards.js` 中安排主题，独立图卡按图组或从零开始的格子编号段分配。场景标记可按场景或具体词条归类。基础例句沿用课程内容，补充例句放在 `data/card-examples.js`，用原有词卡编号匹配语义。进阶句和口语句都需附中文，口语句另附表达与释义。每个物品最多三句。

## Add a language · 贡献当地说法

The main course pairs Chinese and English. We welcome a single natural expression or an entire set in another language. Choose [日本語](https://github.com/dhtm6188-dot/field-english/issues/new?template=language-ja.md), [français](https://github.com/dhtm6188-dot/field-english/issues/new?template=language-fr.md), [español](https://github.com/dhtm6188-dot/field-english/issues/new?template=language-es.md) or [any other language](https://github.com/dhtm6188-dot/field-english/issues/new?template=language.md). No coding or translation into English is required.

For example, open [vegetable card 11](https://dhtm6188-dot.github.io/field-english/?lang=en#deck/veg), the eggplant. Tell us how you would ask a shopkeeper for one in your region. Include the scene link or the picture number, your preferred term and, if useful, how to pronounce it or who you would say it to. A project maintainer can match it to the existing card. Language proposals are reviewed before inclusion.

例如打开[蔬菜与菌菇](https://dhtm6188-dot.github.io/field-english/?lang=zh#deck/veg)第 11 张茄子，写下当地怎么称呼这种蔬菜，或者你会怎么跟店员说“我想买一根茄子”。标明语种、地区和图卡编号即可。新语言会先做语境核对，再纳入相应课程。

## Scene suggestions

You can [suggest a scene or correction in English](https://github.com/dhtm6188-dot/field-english/issues/new?template=scene-en.md) without writing code. Tell us who is speaking, what they want to do and how you would phrase it locally. Keep personal information out of public issues.

If you submit material for inclusion, make sure you can share it under the [project license](LICENSE). Identify any third-party terms. You keep the rights to your contributions. A merge alone does not grant separate commercial rights.

For interface changes, edit `language.js`, `app.js` and `atlas.js`. Each lesson ID has an English goal, challenge, explanation, two dialogue settings and a language tip in `data/scenes-en.js`. Topic names are keyed by their original labels in `data/topics-en.js`. Check both `?lang=en` and `?lang=zh`, run `node tests/content.cjs` and test the standalone file built by `python3 tools/bundle.py`.

## 贡献一段你真的遇到过的英语

## 贡献与许可

提交用于纳入项目的原创代码或课程前，请确认自己有权按[《这怎么说？》非商业同条件共享许可 1.0](LICENSE)分享，并标明材料来源。你保留自己贡献的权利。项目对外提供商业授权时，如需使用你的贡献，须另行取得相应商用权利，不能仅凭合并记录推定。提问和反馈无需转让权利。

## 不写代码也可以

在 Issues 里选「提交场景」，告诉我们你想完成什么、对方大概怎么说、你卡在哪儿。没记住英文原话也可以用中文描述。请删掉真实姓名、地址、单号、电话号码、证件信息和聊天截图。纠错时附上原句、建议改法、常用地区和双方关系。

## 优先扩充已有场景

1. 先在网页查中英文，看是否已有同一表达。补充同一物品的别称优先写入原卡。不同场景下确有不同意思时允许复用，例如门禁和网约车里的 pickup 要看具体语境。
2. 在 `data/topics.js` 选择对应任务。每行是场景 ID、小任务标题、词对列表，三栏用竖线分隔。每对词以第一个汉字为中英文分界，彼此用斜杠分隔。英文不能含斜杠。新增一个小任务只需新增一行。行内顺序决定默认显示顺序。
3. 俚语、习惯用语和文化差异随具体任务出现。**不单设俚语课或俚语分类**。在 `data/conversations.js` 以一段双语问答引出。填写场景、任务、表达在 A 或 B 哪边、说话人及情境、两句英中对照、词头、中文、语气提示。标出常用地区、人物关系和不宜使用的场合。正式事务可以写同伴间的对话，避免错误示范对工作人员的说法。
4. 开放词网是选词线索，词义可能偏冷门。先核对用法和常见义，整理后才加入场景。不要自动把同词的全部释义导入课程。
5. 在仓库根目录执行 `node tools/catalog.cjs > cards.csv` 导出所有场景卡。最后一栏只记录英汉词面都完全匹配的词义编号，并不代表语境已经审核。不要直接编辑生成的词网索引。

## 新增完整场景

1. 从 `lessons.js` 复制一条相近的记录。给场景一个稳定的小写英文 id、一个分类和一个具体任务。分类可选出行、生活、学习、社交、数字生活。art 为 0 到 15 的图集编号，新图可另提改动。
2. words 一行一条，用竖线分隔英文、中文、英文例句、例句中文。最后可加一栏用法提示。挑能在任务中用上或认出的词，包括指示牌、动作、搭配和量词。场景 id 和词条英文用作收藏键，修改时考虑旧记录。
3. talk 一行一轮，依次填对方英文、对方中文、我方英文、我方中文。安排至少一次追问，写出真实口语。参考答案保留其他合理说法的空间。
4. 在 challenges 中补同名记录，填任务、对方原话、中文、一项合适回答、两项不适合当前情境的回答、解释。干扰项应是能在别处用的英语，避免靠语法错误猜答案。
5. 如需图片练习，在 pictureWords 中填词条英文及横纵百分比。词条须在本课中出现。加入赴美路线才需要改 journey。
6. 正文字段只填纯文本，不含 HTML、反引号、模板表达式和额外竖线。请勿复制教材整段对话、词典例句、受限图片或私人记录。提交自己有权按项目许可证分享的材料。

## 提交前

运行 `node --check app.js` 和 `node tests/content.cjs`。再在手机宽度和电脑宽度各试一遍，特别核对图片标注、收藏、朗读、隐藏答案及答错后的解释。涉及机场政策、费用或软件操作的新增信息应注明地区、官方来源和核对日期。欢迎分别提交内容修订和界面改动。

## 扩写七条任务路线

`data/paths.js` 使用纯文本逐行编排。以 # 加板块名开头，随后依次填写场景 ID、中文标题、英文标题、任务和使用提示。沿用现有英文小写 ID，改名时注意迁移收藏。文件顺序与插画图集顺序相对应，换序前同步检查配图。

- @ 开头是一组词，组名后接竖线，再写斜杠分隔的英汉词对。第一组叫「先学这些」。每条都能朗读、收藏和复习。
- > 开头是一轮对话，四栏依次为对方英文、对方中文、回答英文、回答中文。对话中的完整词面会自动关联到本场景的词卡例句，请核对词义是否一致。
- + 开头是带背景的口语问答。九栏依次为情境、说话方 A 或 B、四栏对话、表达、释义、提示。最后三项中的提示为一栏，说明语气或使用对象。口语会同时进入本课第一组词卡。
- ? 开头是七栏挑战，依次为题意、对方英文、中文、恰当回答、两项干扰回答、解释。

加入新路线时还需检查插画、筛选入口、分组跳转、内容测试和数据统计。可在 `app.js` 的 searchPhrases 补充用户实际会搜的中文说法。请勿在练习中收集真实医疗、身份、银行卡或账户信息。

## 补充看图认词

新生活图解按 `data/visual.js` 的样例维护。用 ! 开头的一行定义第一组词及其位置，格式为「英文中文:横坐标百分比,纵坐标百分比」，多项用斜杠分隔。旧课要补点位时在同文件 extraPoints 按 ID 添加，已有同名词会复用。图集顺序与课程位置相关，请不要随意换序。为方便手机点选，请检查 320 像素宽度下相邻标记是否重合。

单图卡由 `data/tiles.js` 和 `assets/atlas/` 定义。每个图集用 # 加英文文件名标记，图片从左到右、从上往下。各行按场景 ID、英文、中文、英文例句、中文例句、可选用法提示填写。同一场景的同一词卡可以同时有单图和场景点位，保存和复习记录只记一份。请用可区分的图像表达概念，例如切丁要看得出小方块，避免用实物图承载无法从外观区分的形容词。

补充图片后在 `atlas.js` 核对缩略图位置和所属分类。运行 `node tests/content.cjs`，再用 `python3 tools/bundle.py` 生成单文件，断网复查大图、点位、听词找图和错题重练。朗读使用设备的语音合成功能。

## 家庭图鉴和物品去重

家庭任务用 `data/house.js` 的 rooms 登记所在空间和关联图集，单图与例句在 `data/housecards.js`。图中物品次序和图集一致。普通物品图集按五列五行排版，`data/crops.js` 保存实际分格坐标，动作和房间图集为三列四行。发布前对照原图和浏览器中的缩略图，检查位置、用词和选项是否对应。只将本来就有图像入口的实物纳入统计，参见[统计口径](docs/INVENTORY.md)和 `data/objects.js` 中的分类规则。运行 `node tools/inventory.cjs > inventory.csv` 审阅合并项。


## 日常用品选图

优先选择在家、出门、上课和工作中常用的实物。提交时可以写一件东西和一句会说的话，例如「充电头 / I have the cable. Can I borrow a wall charger?」。优先复用已有词条，保留原来的收藏键和注释。日常用品图集由 `data/daily.js` 维护，生成记录见[日常用品插画](docs/DAILY-ART.md)。请用 `node tools/inventory.cjs` 检查已有配图和同义词，并在手机上核对切图和听句选图的效果。
