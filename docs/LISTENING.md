# 美音精听 · Listening to connected speech

[打开专题](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh) · [English](https://dhtm6188-dot.github.io/field-english/listen.html?lang=en)

先遮住文字，听一句，记下耳朵最容易抓住的两个词。第二次只听这两个词之间的部分。点波形可以往回找，×3 会在两遍之间留出间隔。最后打开原句，跟读后回到原速。听写练习按文本匹配，不会录音或给口音打分。

## 看懂提示

- **连读**　[pick it up](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh#pick-it-up) 中的 ‿ 标出可能听成一串的词界。用连读前后的重读词找位置。参见 [British Council 的 connected speech 说明](https://www.teachingenglish.org.uk/professional-development/teachers/teaching-knowledge-database/c/connected-speech)。
- **弱读**　[can](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh#can) 在句中常不重读。/ə/ 表示轻而短的中央元音，重读或强调时可能换成更饱满的读法。参见 [British Council 的节奏说明](https://www.teachingenglish.org.uk/professional-development/teachers/knowing-subject/rhythm)。
- **合音**　[would you](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh#wouldja) 中的 /j/ 是 yes 开头的音。它和前面的 /d/ 有时合成 /dʒ/，类似英语 job 的开头。参见 [British Council 的 /d/ 和 /j/ 同化练习](https://africa.teachingenglish.org.uk/classroom/pronunciation/assimilation-d-and-j)。
- **吞音与失爆**　[nex(t) stop](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh#next) 的括号提醒你，辅音群里有的音可能很难听见。省音是音段省去，失爆则可能仍有闭塞动作，只是听不到单独释放。听不到爆破声本身不能证明音段已经省去。参见 [Pronuncian 的辅音衔接说明](https://pronuncian.com/linking-different-blocked-consonants)。
- **美式闪音**　[water](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh#water) 中的 [ɾ] 提示舌尖快速轻碰一下。不同的说话人、重音和相邻音都会影响具体读法。参见 [Pronuncian 的美式 t 音说明](https://pronuncian.com/when-t-doesnt-sound-like-t)。
- **口语拼法与语法缩写**　[gonna](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh#gonna) 是非正式口语提示，后面跟动作时可以把它还原成 going to。[I'd](https://dhtm6188-dot.github.io/field-english/listen.html?lang=zh#id) 是常规缩写，要从后文辨认 would 或 had。参见 [Cambridge 的 gonna 词条](https://dictionary.cambridge.org/dictionary/english/gonna)和[缩写说明](https://dictionary.cambridge.org/us/grammar/british-grammar/contractions/)。

## 录音与数据

120 组对话的重点句均有固定的合成语音片段，日常缩略的 20 句另配回应录音。音频由 Sound 合成，经过切分、音量调整与听辨核对。示范用于练习，非实地录音。页面上的音标和拼法概括可能的听感，不是对每段音频做的精细语音转写。不同设备上慢放的音质可能略有差异。

Every prompt has a fixed, synthesized US English clip. There are 20 additional reply clips for the everyday reductions group. All replies have bilingual text. The notes describe possible pronunciations, not narrow transcriptions of individual clips. Use normal spelling for formal writing. Dictation checks the text against the examples. The page does not record your voice.

编辑时在 `data/listening.js` 中用一对星号标出听写空缺。每个听辨点有两组跨场景对话，音频放在 `assets/listening/`。波形数据取自对应重点句。运行 `node tests/listening.cjs` 检查题目、答案和音频引用，运行 `python3 tools/bundle.py` 可把音频和缩略图嵌入离线页。
