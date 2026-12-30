(() => {
  "use strict";
  const {
    $,
    cn,
    lang,
    t,
    local,
    esc,
    plain,
    mark,
    normalize,
    icon,
    scenes,
    readSet,
    persist,
    stop,
    speak,
    audio,
    setupVoice,
  } = practiceKit("field-english.numbers.");
  const { read, speech, dictation } = numberTools;
  const title = t(
    "美国人日常生活中的数字到底怎么读？",
    "Everyday numbers in the US",
  );
  const clean = (s) => normalize(numberTools.tidy(s)).replace(/[,\s’']/g, "");
  const pairs = numberTopics.flatMap((topic) =>
    topic.pairs.map((p) => ({ ...p, topic })),
  );
  const cards = pairs.flatMap((p) =>
    p.examples.map((c, i) => {
      const place = scenes.get(c.scene);
      return {
        ...c,
        pair: p,
        place,
        other: p.examples[1 - i],
        key: p.id + "/" + (i + 1),
        search: clean(
          [
            c.display,
            c.spoken,
            ...c.anchor,
            place.zh,
            place.en,
            ...c.lead,
            ...c.reply,
            ...p.title,
            ...p.topic.title,
          ].join(" "),
        ),
      };
    }),
  );
  const ids = new Map(cards.map((c) => [c.key, c]));
  const saved = readSet("saved", ids),
    missed = readSet("missed", ids);
  let scope,
    active,
    visible = [],
    filtered = [],
    focusKey,
    onlySaved = false,
    blind = false,
    quiz;
  const sound = (s, label = t("朗读", "Play")) =>
    audio(speech(plain(s)), label);
  const text = (id, s) => ($(id).textContent = s);
  document.documentElement.lang = t("zh-CN", "en");
  text("h1", title);
  text(
    "#summary",
    t(
      "16 个话题 · 128 组数字对照 · 256 段生活对话",
      "16 topics · 128 contrasts · 256 everyday conversations",
    ),
  );
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = "choices.html?lang=" + lang;
  text("#talk", t("易混词辨析", "Word choice"));
  text("#language", t("English", "中文"));
  text("#reset", t("重置", "Reset"));
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").ariaLabel = $("#query").placeholder = t(
    "搜价格、航班、英尺或具体数字",
    "Find a number, expression or scene",
  );
  $("#verbs").ariaLabel = t("切换话题", "Topics");
  $("#picker").ariaLabel = $("#directory").ariaLabel = t(
    "数字对照",
    "Compare numbers",
  );
  setupVoice();
  const inputs = [
    ["price", "美元价格", "US dollars", "4.05"],
    ["off", "折后价格", "Sale price", "49.99", "20"],
    ["date", "美式日期", "US date", "03/04/2027"],
    ["year", "年份", "Year", "2005"],
    ["time", "时间", "Time", "18:05"],
    ["digits", "电话与逐位报数", "Phone or digits", "212-555-0148"],
    ["flight", "航班号", "Flight", "1205"],
    ["room", "房间与门牌", "Room number", "305"],
    ["f", "华氏度 °F", "Fahrenheit °F", "72"],
    ["c", "摄氏度 °C", "Celsius °C", "25"],
    ["height", "身高 ft + in", "Height in ft + in", "5", "9"],
    ["ft", "英尺 ft", "Feet", "6"],
    ["inch", "英寸 in", "Inches", "12"],
    ["yd", "码 yd", "Yards", "100"],
    ["mi", "英里 mi", "Miles", "1.5"],
    ["mph", "时速 mph", "Miles per hour", "55"],
    ["area", "平方英尺", "Square feet", "900"],
    ["lb", "磅 lb", "Pounds", "150"],
    ["oz", "盎司 oz", "Ounces", "8"],
    ["ton", "美制短吨", "US short tons", "1"],
    ["floz", "美制液体盎司", "US fluid ounces", "12"],
    ["cup", "美制量杯", "US cups", "1"],
    ["pt", "美制品脱", "US pints", "1"],
    ["qt", "美制夸脱", "US quarts", "1"],
    ["gal", "美制加仑", "US gallons", "1"],
    ["tsp", "茶匙 tsp", "US teaspoons", "1"],
    ["tbsp", "汤匙 tbsp", "US tablespoons", "1"],
    ["ukgal", "英制加仑", "Imperial gallons", "1"],
    ["ukpt", "英制品脱", "Imperial pints", "1"],
    ["ukqt", "英制夸脱", "Imperial quarts", "1"],
    ["ukfloz", "英制液体盎司", "Imperial fluid ounces", "12"],
    ["fraction", "分数与带分数", "Fractions", "1 3/4"],
    ["number", "整数与小数", "Number", "1200000"],
  ];
  const defaultType = {
    prices: "price",
    deals: "off",
    payments: "price",
    dates: "date",
    years: "year",
    time: "time",
    phone: "digits",
    address: "room",
    flights: "flight",
    travel: "digits",
    temperature: "f",
    length: "height",
    weight: "lb",
    volume: "gal",
    fractions: "fraction",
    counts: "number",
  };
  const reader = $("#reader");
  $("#tryIt").innerHTML = icon("sound") + t("输入数字试读", "Try a number");
  reader.innerHTML = `<div class="reader-head"><b>${t("输入数字，听美式读法", "Hear a US reading")}</b><button id="closeReader" aria-label="${t("关闭", "Close")}">×</button></div>
<div class="reader-grid"><label>${t("数字类型", "Type")}<select id="kind">${inputs.map((a) => `<option value="${a[0]}">${esc(a[cn ? 1 : 2])}</option>`).join("")}</select></label>
<label><span id="inputLabel"></span><input id="amount" maxlength="25" autocomplete="off" spellcheck="false"></label><label id="more"><span></span><input id="extra" maxlength="6" autocomplete="off" inputmode="decimal"></label><div id="readout" aria-live="polite"></div></div>
<small id="guide"></small>
<div class="sounds-like"><b>three fifty</b>${[
    ["$3.50", "My coffee was three fifty."],
    ["3:50", "Meet me at three fifty."],
    ["350°F", "Set the oven to three fifty."],
  ]
    .map(([s, r]) => `<button data-speak="${r}">${icon("sound")}${s}</button>`)
    .join("")}</div>`;
  function readout() {
    stop();
    const kind = $("#kind").value;
    const result = read(kind, $("#amount").value, $("#extra").value);
    $("#readout").innerHTML = result
      ? `<div><strong lang="en">${esc(result[0])}</strong><span>${esc(result[1])}</span></div>${sound(result[0], t("朗读结果", "Play result"))}`
      : `<small>${t("请按示例格式输入有效数字。", "Enter a valid number in the example format.")}</small>`;
  }
  function initReader() {
    const type = $("#kind").value,
      [, , , a, b] = inputs.find((e) => e[0] === type);
    const label = {
      price: "USD",
      off: t("原价 USD", "Price USD"),
      date: "MM/DD/YYYY",
      time: "HH:MM · 24h",
      height: "ft",
      year: "YYYY",
    };
    text("#inputLabel", label[type] || t("数字", "Value"));
    $("#amount").value = $("#amount").placeholder = a;
    $("#amount").inputMode = [
      "date",
      "time",
      "digits",
      "f",
      "c",
      "number",
      "fraction",
    ].includes(type)
      ? "text"
      : "decimal";
    $("#more").hidden = !b;
    text("#more span", type === "off" ? t("减免 %", "% off") : "in");
    $("#extra").value = b || "";
    const tips = {
      digits: t(
        "只用示例号码。请勿输入真实卡号、验证码等敏感信息。",
        "Use made-up examples. Do not enter card numbers or security codes.",
      ),
      price: t(
        "可带美元符号，最多两位小数。这里读完整美元和美分。",
        "Use up to two decimal places. Hear the full dollar and cent amounts.",
      ),
      off: t(
        "20 表示 20% off，即八折。折后价按美分四舍五入，不含税。",
        "20 means 20% off. The result is before tax, rounded to cents.",
      ),
      date: t(
        "按月、日、年输入，年份可以省略。",
        "Enter month, day and optionally a four-digit year.",
      ),
      time: t(
        "输入 00:00 到 23:59，听十二小时制的读法。",
        "Enter 00:00 through 23:59 to hear a twelve-hour reading.",
      ),
      height: t(
        "分别输入英尺和英寸，英寸填 0 到 11。",
        "Enter whole feet, then inches from 0 to 11.",
      ),
      room: t(
        "一至四位数字。下方同时显示逐位复述。",
        "One to four digits. The second line spells out the digits separately.",
      ),
      fraction: t(
        "可输入 3/4 或 1 3/4，分母从 2 到 31。",
        "Enter 3/4 or 1 3/4, with a denominator from 2 to 31.",
      ),
      number: t(
        "最多十二位整数、四位小数。",
        "Up to twelve integer digits and four decimal places.",
      ),
    };
    text(
      "#guide",
      tips[type] ||
        (type.startsWith("uk")
          ? t(
              "这是英制容量。美国日常用量请选择同名的美制选项。",
              "Imperial volume. Choose the US option for American measures.",
            )
          : null) ||
        (["flight", "year"].includes(type)
          ? t(
              "使用示例格式，最多四位数字。",
              "Use the example format, up to four digits.",
            )
          : t(
              "使用美制单位。换算值最多保留四位小数。",
              "US customary units. Conversions are rounded to four decimal places.",
            )),
    );
    readout();
  }
  $("#kind").onchange = initReader;
  $("#amount").oninput = $("#extra").oninput = readout;
  function showReader(open) {
    stop();
    reader.hidden = !open;
    $("#tryIt").setAttribute("aria-expanded", open);
    if (open) {
      $("#kind").value = defaultType[active?.topic.id] || "price";
      initReader();
      reader.scrollIntoView({ block: "nearest" });
    }
  }
  $("#tryIt").onclick = () => showReader(reader.hidden);
  $("#closeReader").onclick = () => showReader(false);
  const picture = (c, exam = false) => {
    const [x, y] = c.xy;
    const inner = `<span class="frame"><img width="448" height="224" alt="${esc(c.place[lang])}" src="${c.place.thumb}"><span class="landmark" style="left:${(100 * x) / 1774}%;top:${(100 * y) / 887}%"></span></span><span class="placebar"><strong>${esc(c.place[lang])}</strong>${exam ? "" : `<span>${esc(c.anchor[0])} ↗</span>`}</span>`;
    return exam
      ? `<div class="picture">${inner}</div>`
      : `<a class="picture" href="panorama.html?lang=${lang}#${c.scene}/${c.point}" aria-label="${t("在全景里找", "Find in panorama")} ${esc(local(c.anchor))}">${inner}</a>`;
  };
  const bookmark = (c) =>
    `<button class="bookmark" data-save="${c.key}" aria-pressed="${saved.has(c.key)}" aria-label="${t("收藏", "Save")} · ${esc(c.place[lang])}">${icon("book")}</button>`;
  const turn = (who, [en, zh]) =>
    `<div class="turn ${who === "B" ? "target" : ""}"><b>${who}</b><div><p lang="en">${mark(en)}</p>${cn ? `<p lang="zh-CN">${esc(zh)}</p>` : ""}</div>${sound(en)}</div>`;
  const note = (p) =>
    `<div class="tip">${icon("bulb")}<p>${esc(local(p.note))}</p></div>`;
  const number = (c) =>
    `<div class="num"><div><strong lang="en">${esc(c.display)}</strong><p lang="en">${esc(c.spoken)}</p></div>${sound(c.spoken, t("朗读数字", "Read number"))}</div>`;
  const duet = (c) =>
    `<div class="duet">${turn("A", c.lead)}${turn("B", c.reply)}</div>`;
  const uncover = (label) =>
    `<button class="uncover" data-reveal>${icon("bulb")}${label}</button>`;
  const panel = (
    c,
  ) => `<article class="sample" data-key="${c.key}">${picture(c)}
${blind ? uncover(t("揭晓这段", "Show answer")) : ""}
<div class="inside" ${blind ? "hidden" : ""}>${number(c)}${duet(c)}</div>
<div class="controls"><button data-play>${icon("play")}${t("连听对话", "Play exchange")}</button>${bookmark(c)}</div></article>`;
  const start = "prices",
    groups = new Map(numberTopics.map((g) => [g.id, g]));
  function actions() {
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", onlySaved);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
    text(
      "#blind",
      blind ? t("显示答案", "Show all") : t("先听后看", "Listen first"),
    );
    $("#blind").setAttribute("aria-pressed", blind);
    $("#mix").innerHTML =
      icon("play") +
      (onlySaved
        ? t("练收藏", "Practice saved")
        : scope
          ? t("混合练习", "Mix ten")
          : t("练搜索结果", "Practice set"));
    $("#mix").disabled = !filtered.length;
  }
  function browse() {
    stop();
    quiz = null;
    $("#session").hidden = true;
    $("#session").replaceChildren();
    $("#study").hidden = $(".actions").hidden = false;
    const q = clean($("#query").value);
    filtered = cards.filter(
      (c) =>
        (!scope || scope === c.pair.topic) &&
        (!q || c.search.includes(q)) &&
        (!onlySaved || saved.has(c.key)),
    );
    visible = [...new Set(filtered.map((c) => c.pair))];
    if (!visible.includes(active)) active = visible[0];
    actions();
    const p = active,
      i = visible.indexOf(p);
    const name = (p) => (blind ? local(p.topic.title) : local(p.title));
    document.title = (p ? name(p) + " · " : "") + title;
    $("#language").href =
      "numbers.html?lang=" +
      (cn ? "en" : "zh") +
      (p ? "#" + (focusKey || p.id) : "");
    $("#verbs").innerHTML = numberTopics
      .map(
        (g) =>
          `<a href="#${g.id}" ${scope === g ? 'aria-current="true"' : ""}>${esc(local(g.title))}</a>`,
      )
      .join("");
    text(
      "#found",
      visible.length +
        t(" 组对照 · ", " pairs · ") +
        filtered.length +
        t(" 段对话", " exchanges"),
    );
    const caption = (v, j) =>
      blind
        ? t("听辨 ", "Listen ") + (j + 1)
        : v.examples.map((e) => esc(e.display)).join(" / ");
    $("#directory").innerHTML = visible
      .map(
        (v, j) =>
          `<a href="#${v.id}" ${v === p ? 'aria-current="true"' : ""}><span>${esc(name(v))}</span><small>${caption(v, j)}</small></a>`,
      )
      .join("");
    $("#picker").innerHTML = visible
      .map(
        (v, j) =>
          `<option value="${v.id}" ${v === p ? "selected" : ""}>${esc(name(v))} · ${caption(v, j)}</option>`,
      )
      .join("");
    $("#picker").hidden = !p;
    if (!p) {
      $("#panel").innerHTML =
        `<p class="empty">${onlySaved && !saved.size ? t("在对话下方点书签来收藏。", "Bookmark a conversation to save it.") : t("没有匹配，试试其他关键词。", "No matches. Try another search.")}</p>`;
      return;
    }
    const deck = cards.filter((c) => c.pair === p);
    const rank = (c) => (focusKey === c.key ? 2 : Number(filtered.includes(c)));
    deck.sort((a, b) => rank(b) - rank(a));
    const step = (d, k) =>
      visible[i + d]
        ? `<a href="#${visible[i + d].id}" aria-label="${d < 0 ? t("上一组", "Previous") : t("下一组", "Next")}">${icon(k)}</a>`
        : "<span></span>";
    $("#panel").innerHTML =
      `<div class="heading"><h2>${esc(name(p))}</h2><nav class="stepper">${step(-1, "back")}<b>${i + 1} / ${visible.length}</b>${step(1, "arrow")}</nav>
<button class="primary" data-act="pair">${icon("play")}${t("练这两段", "Practice both")}</button></div>
<div class="twocases">${deck.map(panel).join("")}</div>
${blind ? uncover(t("看听辨提示", "Show listening tip")) : ""}<div ${blind ? "hidden" : ""}>${note(p)}</div>
<div class="below"><button data-act="topic">${icon("play")}${t("专项练习 · ", "Practice · ")}${esc(local(p.topic.title))} · 16</button>
<a href="docs/number-sheets.zip" download>${t("下载 16 张数字复习图", "Download 16 review sheets")} ↓</a></div>
<p class="foot">${t("数字和行程均为示例。点图可在全景中找参照物。US / UK 切换设备语音，保留美式表达和美制单位。", "Illustrative figures and schedules. Tap a scene to locate a landmark. US / UK changes your device voice, not the US formats or units.")}</p>`;
  }
  function clear() {
    onlySaved = false;
    scope = null;
    focusKey = null;
    $("#query").value = "";
  }
  function route() {
    const id = location.hash.slice(1),
      hit = ids.get(id),
      pair = hit?.pair || pairs.find((x) => x.id === id);
    if (!pair || hit || !visible.includes(pair)) {
      clear();
      scope = pair?.topic || groups.get(id) || groups.get(start);
    }
    focusKey = hit?.key;
    active = pair;
    showReader(false);
    browse();
    $("#directory [aria-current]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  function filter() {
    scope = !onlySaved && !clean($("#query").value) ? numberTopics[0] : null;
    focusKey = active = null;
    browse();
    try {
      history.replaceState(
        null,
        "",
        location.pathname + location.search + (active ? "#" + active.id : ""),
      );
    } catch {}
  }
  $("#query").oninput = () => {
    onlySaved = false;
    filter();
  };
  $("#saved").onclick = () => {
    if (onlySaved) return $("#reset").click();
    clear();
    onlySaved = true;
    filter();
  };
  $("#reset").onclick = () => {
    blind = false;
    if (location.hash === "#" + start) route();
    else location.hash = start;
  };
  $("#blind").onclick = () => {
    blind = !blind;
    showReader(false);
    browse();
  };
  $("#picker").onchange = (e) => (location.hash = e.target.value);
  $("#mix").onclick = () => (scope ? begin(cards, 10) : begin(filtered));
  $("#review").onclick = () => begin(cards.filter((c) => missed.has(c.key)));
  const modes = {
    listen: t("听音选数", "Listen"),
    dialogue: t("听对话", "Context"),
    write: t("数字听写", "Dictate"),
    match: t("选读法", "Match"),
    own: t("自己说", "Speak"),
  };
  function begin(list, count = list.length, mode = "listen") {
    if (!count) return;
    const queue = list.slice();
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    quiz = { queue: queue.slice(0, count), pos: 0, wrong: [], mode };
    showReader(false);
    $("#study").hidden = $(".actions").hidden = true;
    $("#session").hidden = false;
    document.title = title;
    question();
  }
  function playPair(el, c) {
    speak(el, () => {
      if (quiz?.c === c && !quiz.shown) speak($("#second"));
    });
  }
  function question() {
    stop();
    const { queue, pos, mode } = quiz,
      c = queue[pos];
    quiz.c = c;
    quiz.shown = quiz.done = false;
    quiz.options = Math.random() < 0.5 ? [c, c.other] : [c.other, c];
    const prompt = {
      listen: t(
        "听数字，选出对应的写法。",
        "Listen and choose what you would see.",
      ),
      dialogue: t(
        "听完对话，选出回答里的数字。",
        "Which number do you hear in the reply?",
      ),
      write: t("听数字，按提示填写。", "Listen and type the missing value."),
      match: t(
        "哪种读法和这个数字对应？",
        "Which reading matches this display?",
      ),
      own: t(
        "试着用图上的数字回答，再听示范。不录音。",
        "Answer using the number, then compare. No recording.",
      ),
    }[mode];
    const choices = `<div class="answers">${quiz.options.map((o, i) => `<button data-choice="${i}"><b>${i + 1}</b>${esc(mode === "match" ? o.spoken : o.display)}</button>`).join("")}</div>`;
    const play =
      mode === "dialogue"
        ? `<button class="hear" data-duet data-speak="${esc(speech(c.lead[0]))}">${icon("sound")}${t("播放对话", "Play both")}</button><span id="second" data-speak="${esc(speech(plain(c.reply[0])))}" hidden></span>`
        : `<button class="hear" data-speak="${esc(speech(c.spoken))}">${icon("sound")}${t("播放数字", "Play number")}</button>`;
    let task = choices;
    if (mode === "write") {
      const { mask } = dictation(c);
      const formats = {
        "deals/flat": "$ / %",
        "volume/pint": "pt / qt",
        "volume/spoons": "tsp / tbsp",
        "time/noon": "a.m. / p.m.",
        "time/ampm": "a.m. / p.m.",
        "counts/scale": "K / M",
        "temperature/scale": "°F / °C",
      };
      const help =
        mask === "…"
          ? t("写出数字，带上对应标记 ", "Enter the number with its label ") +
            formats[c.pair.id]
          : t(
              "按提示写数字或字母，保留前导零、小数点和负号。也可照写完整格式。",
              "Fill the blanks. Keep leading zeros, decimal points and minus signs. The full display also works.",
            );
      task = `<form><label for="attempt">${esc(help)}</label><strong class="mask">${esc(mask)}</strong><div class="row"><input id="attempt" required autocomplete="off" maxlength="80" autocapitalize="off" spellcheck="false"><button class="primary">${t("核对", "Check")}</button></div></form>`;
    }
    if (mode === "own") task = turn("A", c.lead);
    const show = mode === "match" || mode === "own";
    $("#session").innerHTML =
      `<div class="quizbar"><button data-act="exit">${icon("back")}${t("返回学习", "Back")}</button><b>${pos + 1} / ${queue.length}</b></div>
<div class="modes">${Object.entries(modes)
        .map(
          ([k, l]) =>
            `<button data-mode="${k}" aria-pressed="${k === mode}">${l}</button>`,
        )
        .join("")}</div>
<article><div class="situation">${picture(c, true)}<div><p>${esc(local(c.pair.topic.title))}</p>${show ? `<strong class="cueNum">${esc(c.display)}</strong>` : play}</div></div>
<div id="task"><p>${prompt}</p>${task}<button class="reveal" data-act="reveal">${t("看示范和讲解", "Show example")}</button></div><div id="result" aria-live="polite"></div></article>`;
    if (mode === "write")
      $("#attempt").form.onsubmit = (e) => {
        e.preventDefault();
        const answer = $("#attempt").value.trim();
        if (answer) reveal(answer);
      };
    window.scrollTo(0, 0);
    if (!show) $("#session .hear").click();
  }
  function reveal(pick) {
    if (quiz.shown) return;
    quiz.shown = true;
    stop();
    const { mode, c } = quiz,
      scored = pick !== undefined;
    const ok =
      mode === "write" ? scored && dictation(c).matches(pick) : c === pick;
    $("#task").hidden = $(".situation").hidden = true;
    for (const b of document.querySelectorAll("[data-mode]")) b.disabled = true;
    let feedback = "";
    if (scored && !ok) {
      const answer =
        mode === "write" ? pick : mode === "match" ? pick.spoken : pick.display;
      feedback = `<p class="foot">${t("你的答案", "You answered")} · ${esc(answer)}</p>`;
    }
    $("#result").innerHTML =
      `<div class="row"><b>${esc(c.place[lang])} · ${!scored ? t("参考读法", "Example") : ok ? t("答对了", "Correct") : t("再听一次", "Listen again")}</b>${bookmark(c)}</div>
${feedback}${number(c)}${duet(c)}${note(c.pair)}
<div id="rating" class="row"><button data-act="retry">${t("再练", "Review")}</button><button class="primary" data-act="got">${t("掌握了", "Got it")}</button></div>`;
    if (scored) grade(ok);
    $("#result").scrollIntoView({ block: "nearest" });
  }
  function grade(ok) {
    if (quiz.done || !quiz.shown) return;
    quiz.done = true;
    if (ok) missed.delete(quiz.c.key);
    else {
      missed.add(quiz.c.key);
      quiz.wrong.push(quiz.c);
    }
    persist("missed", missed);
    $("#rating").innerHTML =
      `<b>${ok ? t("已掌握", "Got it") : t("已加入错题", "Added to review")}</b><button class="primary" data-act="next">${quiz.pos + 1 === quiz.queue.length ? t("看结果", "Results") : t("下一段", "Next")}${icon("arrow")}</button>`;
    $("#rating button").focus({ preventScroll: true });
  }
  function advance() {
    stop();
    if (++quiz.pos < quiz.queue.length) return question();
    const { wrong, queue } = quiz;
    $("#session").innerHTML =
      `<div class="finish"><h2>${t("本轮掌握 ", "Got it ")}${queue.length - wrong.length} / ${queue.length}</h2>
<p>${t("重练答对后，这段对话会移出错题。", "A correct answer removes the exchange from review.")}</p>
<div class="row"><button data-act="exit">${t("返回学习", "Back to study")}</button>${wrong.length ? `<button class="primary" data-act="again">${t("重练错题", "Retry missed")}</button>` : ""}</div></div>`;
    window.scrollTo(0, 0);
  }
  const acts = {
    pair: () => begin(cards.filter((c) => c.pair === active)),
    topic: () => begin(cards.filter((c) => c.pair.topic === active.topic)),
    next: advance,
    retry: () => grade(false),
    got: () => grade(true),
    reveal: () => reveal(),
    exit: () => {
      browse();
      window.scrollTo(0, 0);
    },
    again: () => begin(quiz.wrong, quiz.wrong.length, quiz.mode),
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ("duet" in d)
      return b.classList.contains("playing") ? stop() : playPair(b, quiz.c);
    if (d.speak) return b.classList.contains("playing") ? stop() : speak(b);
    if ("play" in d) {
      const card = b.closest("article");
      if (card.querySelector(".playing")) return stop();
      const [a, r] = card.querySelectorAll(".inside .turn .audio");
      speak(a, () => speak(r));
      return;
    }
    if ("reveal" in d) {
      b.hidden = true;
      b.nextElementSibling.hidden = false;
    }
    if (d.save) {
      if (saved.has(d.save)) saved.delete(d.save);
      else saved.add(d.save);
      persist("saved", saved);
      b.setAttribute("aria-pressed", saved.has(d.save));
      actions();
      if (onlySaved && !quiz) filter();
    }
    if (d.mode) {
      quiz.mode = d.mode;
      question();
    }
    if ("choice" in d) reveal(quiz.options[Number(d.choice)]);
    if (d.act) acts[d.act]();
  });
  window.addEventListener("hashchange", route);
  route();
})();
