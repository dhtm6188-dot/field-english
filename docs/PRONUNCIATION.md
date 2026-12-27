# Pronunciation on picture flashcards · 单词卡音标

Try [yoga mat](https://dhtm6188-dot.github.io/field-english/?lang=en#cards/sports/7) or [瑜伽垫](https://dhtm6188-dot.github.io/field-english/?lang=zh#cards/sports/7). Select **US** or **UK** to play the full term. **Hear each word** opens the parts in the selected accent. Use **Show Chinese** to see the translations. Changing cards closes the breakdown.

点 **US** 或 **UK** 听整个词或短语。两种参考读音相同时，音标只显示一次。读音不同时，粗体标出有差异的部分。点 **分词听** 展开各词的单独读音和词义。词义用于理解各部分，整个短语的意思请看主词条。

| Symbol | Meaning | 含义 |
| --- | --- | --- |
| ˈ | Primary stress | 主重音 |
| ˌ | Secondary stress | 次重音 |
| . | Syllable break | 音节分界 |
| ː | Long vowel | 长元音 |

## Sources and scope · 来源与范围

The cards use broad learner IPA. The US starting point was [CMUdict](https://github.com/cmusphinx/cmudict/tree/74790861f652b15e4ac49015a90074ad62a27690). We mapped ARPAbet sounds and stress to IPA, added syllable boundaries, selected readings for the pictured objects, and supplied missing forms. British readings were adapted using vowel and non-rhotic pronunciation rules, with comparisons against eSpeak NG during preparation and manual corrections. The editable list includes the [CMUdict notice and license](https://github.com/cmusphinx/cmudict/blob/74790861f652b15e4ac49015a90074ad62a27690/LICENSE) in [data/ipa.js](../data/ipa.js).

Each accent shows one possible reading. Phrase stress is partly rule-based. Individual entries have not all been reviewed by a pronunciation specialist. Speech uses the device's available English voices and can differ from the transcription. The page loads the IPA locally and does not query a pronunciation service.

本表覆盖 3,000 张图解单词卡的英文词头及卡片中列出的英式别称。美音从 CMUdict 转写并补充，英音结合规则、发音工具比对和人工修订。每种口音列一种参考读法。部分短语的重音由规则生成，尚未逐条人工审音。设备朗读可能与音标有差异，离线朗读需要设备已安装相应语音。

## Editing · 维护

- Edit [data/ipa.js](../data/ipa.js) by exact spelling and case. Each line follows `spelling|US|UK|中文分词释义`. Leave UK empty for a shared form. Give inflected forms their own entry. Use a straight apostrophe. Keep hyphenated forms together.
- In [data/pronunciation.js](../data/pronunciation.js), set `partGlosses` for contextual meanings such as *file* in *nail file*. Set `focusOverrides` to the zero-based primary word index when the default stress needs correction. *And* and *of* may have weak forms in phrases. The breakdown preserves citation forms.
- Run `node tests/content.cjs` to check coverage, symbols, phrase structure and selected readings. Run `node tools/flashcards.cjs > flashcards.csv` for a spreadsheet with US IPA, UK IPA and word-level details. For a correction, include a card link, accent and the proposed reading.

修订音标时，请提供卡片链接、口音和建议读法。改动后可在英文与中文界面分别试听整词和分词，核对例句是否跟随口音切换。
