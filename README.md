# <img src="assets/brand/chairs.webp" width="42" height="42" align="top" alt=""> How Do You Say It? · 这怎么说？

**English** · [简体中文](README.zh-CN.md) · [Try it online](https://dhtm6188-dot.github.io/field-english/?lang=en) · [Picture library](https://dhtm6188-dot.github.io/field-english/?lang=en#atlas) · [Compare languages](https://dhtm6188-dot.github.io/field-english/compare.html?ui=en) · [Suggest a scene](https://github.com/dhtm6188-dot/field-english/issues/new?template=scene-en.md)

**Practice everyday English with pictures and conversations, or compare the same request in five languages.** At an airport, “Any bags to check?” is a simple question once you know what *check* means at that counter. How would you answer if you were taking your backpack on board and checking just one suitcase?

[Try the airport conversation](https://dhtm6188-dot.github.io/field-english/?lang=en#lesson/checkin/talk). Listen to the agent, say your answer aloud, then reveal a sample reply. A different answer can work just as well.

![How Do You Say It? with a guided trip to the US and illustrated scenes for travel, shopping and class](docs/preview-en.png)

## Compare languages · Preview

[Ask a taxi driver to open the trunk](https://dhtm6188-dot.github.io/field-english/compare.html?ui=en&from=en&to=es&scene=taxi&card=trunk). Switch from Spain to Mexico to compare *maletero* and *cajuela*. Switch the direction to read an explanation of the English phrase in Spanish.

Choose the interface language, the language you know and the one you want to practice separately. The preview covers **8 scenes and 32 lines** in English, Spanish, Mandarin Chinese, Japanese and French. It includes regional options for the US, UK, Spain and Mexico. The larger English course retains its English–Chinese format.

![Comparing a taxi conversation in English and Spanish](docs/pair-en.png)

## Try a scene in a minute

| Where you are | What to try |
| --- | --- |
| [In the kitchen](https://dhtm6188-dot.github.io/field-english/?lang=en#lesson/stove/picture) | Tap the pot on the stove. Listen to the word and hear how someone would ask which pot to use. |
| [At the grocery store](https://dhtm6188-dot.github.io/field-english/?lang=en#lesson/produce/test) | The label says $2.49/lb. Pick the question that checks whether the price is per pound. |
| [Meeting a driver](https://dhtm6188-dot.github.io/field-english/?lang=en#lesson/taxi/talk) | Tell the driver where you’re standing before giving your destination. |
| [At a conference](https://dhtm6188-dot.github.io/field-english/?lang=en#lesson/conference/talk) | Ask a speaker to repeat the last part of a question. |
| [Doing chores](https://dhtm6188-dot.github.io/field-english/?lang=en#visual/chores/sentence) | Listen to a sentence and choose the picture that shows the action. |

You can follow the eight stops of [a first trip to the US](https://dhtm6188-dot.github.io/field-english/?lang=en#route) or browse **72 scenes**. Together they contain 8,460 cards, including repeated words in different contexts, and 360 conversational exchanges. Vocabulary focuses on American English, with British alternatives and informal phrases in context.

![The picture library includes six rooms, illustrated actions and everyday objects](docs/atlas-en.png)

## Language and practice

- Choose **English** or **中文** at the top of the page. You can share a link with `?lang=en` or `?lang=zh` before the scene fragment. Your manual choice is saved in this browser. A shared link takes precedence for that visit.
- The English interface includes scene goals, topic names, tips, dialogue instructions and challenges. Chinese translations stay beside the English material. Some usage notes for Chinese readers are available under **Usage note in Chinese**.
- Try **Match words**, **Match audio** or **Match sentences**. Select **Show text** if audio is unavailable. Speech playback uses voices on your device. US and UK voices depend on your browser and operating system.
- Bookmark difficult cards with **Saved**. **Review** schedules practice based on your answers. The app does not grade your pronunciation or request microphone access.
- Search in either language. The app shows curated scene cards before automatic dictionary matches. The latter may include uncommon meanings or miss everyday ones. See [sources and data notes](docs/SOURCES.md).

## Run locally

Download the repository and open `index.html` in a browser. No sign-up, server or build step is required. Your saved cards and progress stay in browser storage. Clearing that storage, switching browsers or moving a local file can affect your records. Your speech service may need a network connection.

For a local web server, run `python3 -m http.server 8080 --bind 127.0.0.1` in the project folder. Visit [the English interface](http://127.0.0.1:8080/?lang=en) or [the Chinese interface](http://127.0.0.1:8080/?lang=zh). Run `node tests/content.cjs` to check lesson data and localization. Run `python3 tools/bundle.py` to build two offline pages. Keep `dist/index.html` and `dist/compare.html` together so you can switch between them.

## Help improve the English

Did a reply sound unnatural where you live? [Suggest a correction or a new scene](https://github.com/dhtm6188-dot/field-english/issues/new?template=scene-en.md) in English. Mention the setting, the relationship between speakers and the expression you would use. Please leave out names, addresses and other private details. No Chinese or coding knowledge is needed.

See [the contribution guide](CONTRIBUTING.md) for editing and testing. The examples are for language practice. Check real travel requirements, contracts, bills and health instructions with the relevant provider.

## License and commercial use

“How Do You Say It?” is source-available under a [custom noncommercial share-alike license](LICENSE). Personal study is free. Noncommercial redistribution and hosted adaptations require credit, the same license, disclosure of changes and public access to complete corresponding source and editable materials.

**Commercial use requires prior written permission**, even if you publish your source. See [commercial licensing](COMMERCIAL.md) and email [dht6331@163.com](mailto:dht6331@163.com?subject=How%20Do%20You%20Say%20It%3F%20%E2%80%94%20commercial%20license). An inquiry alone grants no permission. [Third-party dictionary data](data/NOTICES.txt) retains its own terms.
