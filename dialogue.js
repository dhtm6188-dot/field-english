(() => {
  "use strict";
  const root = document.getElementById("dialogue");
  const $ = (s) => root.querySelector(s);
  const english = new URLSearchParams(location.search).get("lang") !== "zh";
  const t = (cn, en) => (english ? en : cn);
  const show = (pair) => pair[english ? 0 : 1];
  const lang = t("zh", "en");
  document.documentElement.lang = t("zh-CN", "en");
  const lessons = dialogueModel.linkLessons(
    dialogueScenes,
    dialogueTopics,
    panoramas,
  );
  const problems = dialogueTopics.find((g) => g.key === "problems");
  const social = dialogueTopics.find((g) => g.key === "social");
  const subtext = dialogueTopics.find((g) => g.key === "subtext");
  const featured = [problems, social, subtext];
  let quick = new URLSearchParams(location.search).get("quick") === "1";
  const quickMode = () =>
    featured.includes(active) && level === "beginner" && quick;
  const topicFilter = () =>
    dialogueTopics.find(
      (g) => g.key === new URLSearchParams(location.search).get("group"),
    );
  let active = topicFilter();
  let section = active?.sections
    ? active.sections[
        Number(new URLSearchParams(location.search).get("section")) - 1
      ]
    : undefined;
  let query = "";
  const inGroup = () =>
    active
      ? lessons.filter(
          (l) => l.topic === active && (!section || section.ids.includes(l.id)),
        )
      : lessons;
  const searchKey = (s) =>
    s.trim().toLowerCase().replaceAll("’", "'").replace(/\s+/g, " ");
  // Keep the turn and route with each expression so search results can show
  // how to reach a line even if it belongs to an alternative prompt.
  function findExample(l, phrase) {
    for (const [index, base] of l.rounds.entries()) {
      for (const r of [base, base.variant].filter(Boolean)) {
        const pairs = [
          r.ask,
          ...r.choices.flatMap((c) =>
            c.tone ? [c.line, c.reply, c.tone] : [c.line, c.reply],
          ),
          [r.phrase, r.note],
          ...(r.noteEn ? [[r.noteEn, r.note]] : []),
        ];
        const line = pairs.find((pair) =>
          pair.some((s) => searchKey(s).includes(phrase)),
        );
        if (!line) continue;
        let route = t("第 " + (index + 1) + " 轮", "Turn " + (index + 1));
        if (r.branch != null)
          route += t(" · 上轮选 ", " · After ") + "ABC"[r.branch];
        else if (base.variant)
          route +=
            t(" · 上轮选 ", " · After ") +
            Array.from("ABC")
              .filter((_, i) => i !== base.variant.branch)
              .join("/");
        return (
          '<div class="rl-hit"><b>' +
          route +
          "</b><div>" +
          esc(line[0]) +
          "</div>" +
          (!english || /[一-龥]/.test(phrase)
            ? "<small>" + esc(line[1]) + "</small>"
            : "") +
          "</div>"
        );
      }
    }
    return "";
  }
  const gallery = $("#gallery"),
    play = $("#practice"),
    modal = $("#rl-modal"),
    pop = $("#rl-pop"),
    turn = $("#rl-turn"),
    question = $("#rl-question");
  const prefix = "field-english.dialogue.";
  function read(key) {
    try {
      return localStorage.getItem(prefix + key);
    } catch {
      return null;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(prefix + key, value);
    } catch {}
  }
  const levelInfo = {
    beginner: [t("初级", "Beginner"), t("双语选答", "Guided"), "book"],
    intermediate: [
      t("中级", "Intermediate"),
      t("听音选答", "Listen"),
      "headset",
    ],
    advanced: [t("高级", "Advanced"), t("自主开口", "Speak"), "mic"],
  };
  let level = dialogueModel.resolveLevel(
    new URLSearchParams(location.search).get("level"),
    read("level"),
  );
  const sessionKey = (id) => dialogueModel.progressKey(level, id);
  const finished = new Set();
  for (const l of lessons)
    for (const lv of dialogueModel.levels) {
      const key = dialogueModel.progressKey(lv, l.id);
      if (read(key) === "done") finished.add(key);
    }
  let revealed = false;
  let view;
  let zh;
  let lesson,
    vocab,
    items,
    history = [],
    overview = false,
    mode = "choice",
    draft = "",
    mic = null,
    speaking = null,
    wordIndex = -1;
  let translations = read("translate-" + lang) !== "false";
  let accent = read("accent") === "UK" ? "UK" : "US",
    markers = read("pins") !== "false";
  const sessions = new Map();
  const synth = window.speechSynthesis;
  const Recognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const status = (text) => {
    const target = lesson ? $("#rl-status") : $("#rl-gallery-status");
    if (target) target.textContent = text;
  };
  const hint = t(
    "本页是语言练习。请使用虚构信息，实际手续和收费以当地机构为准。",
    "Use fictional details for practice. Confirm actual procedures and fees locally.",
  );
  const socialHint = t(
    "人物和经历均为虚构。关系远近、场合和个人习惯都会影响说法，请用虚构信息练习。",
    "These are fictional examples. Consider the relationship, setting and personal preferences. Use fictional details when practicing.",
  );
  const getPrompt = () => dialogueModel.round(lesson, history);
  const count = () => lesson.rounds.length;
  const current = () => getPrompt() || history.at(-1).round;

  const label = (act, name) => {
    $('[data-act="' + act + '"]').setAttribute("aria-label", name);
  };
  const icons = {
    headset:
      "M3 14v-2a9 9 0 0 1 18 0v2M3 13h4v8H5a2 2 0 0 1-2-2zM21 13h-4v8h2a2 2 0 0 0 2-2z",
    play: "M7 4l13 8L7 20z",
    eye: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12 M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",

    search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
    view: "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5",
    sound: "M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 5q7 7 0 14",
    lang: "M3 5h12M9 2v3M5 8q2 5 7 7M13 5q-1 8-10 12M13 21l4.5-11L22 21M15 17h5",
    history: "M3 12a9 9 0 1 0 2-5.6L3 9m0-6v6h6m3-2v5l3 2",
    pin: "M3 9V5a2 2 0 0 1 2-2h4m6 0h4a2 2 0 0 1 2 2v4m0 6v4a2 2 0 0 1-2 2h-4m-6 0H5a2 2 0 0 1-2-2v-4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
    mic: "M9 5a3 3 0 1 1 6 0v7a3 3 0 1 1-6 0z M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8",
    keyboard:
      "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8",
    bulb: "M9 17v-1c0-2-4-4-4-7a7 7 0 1 1 14 0c0 3-4 5-4 7v1zm1 4h4M12 17v-5l-2-2m2 2 2-2",
    close: "M6 6l12 12M6 18 18 6",
    back: "M20 12H4m7-7-7 7 7 7",
    arrow: "M4 12h16m-7-7 7 7-7 7",
    book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14",
    check: "M5 12l5 5L20 7",
    stop: "M6 6h12v12H6z",
    chat: "M20 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16l5-4h10a2 2 0 0 0 2-2zM7 8h9M7 12h6",
    repeat: "M4 9a8.5 8.5 0 1 1 0 6m0-12v6h6",
    slow: "M3 14a7 7 0 0 1 14 0zM17 13l2-4a2 2 0 1 1 3 2l-2 3h-3M4 16l-1 2m12-2 1 2M3 13l-2-1m8-4-2 6m4-6 2 6",
  };
  const icon = (k) =>
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    icons[k] +
    '"/></svg>';
  root
    .querySelectorAll("[data-sym]")
    .forEach((i) => (i.outerHTML = icon(i.dataset.sym)));
  const esc = (t) =>
    String(t)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const button = (act, label, cls, inner) =>
    '<button type="button" class="' +
    cls +
    '" data-act="' +
    act +
    '" aria-label="' +
    esc(label) +
    '">' +
    inner +
    "</button>";
  const audio = (text, cls = "rl-listen", slow = false) =>
    '<button type="button" data-speak="' +
    esc(text) +
    '" data-slow="' +
    Number(slow) +
    '" aria-label="' +
    (slow ? t("慢速播放", "Play slowly") : t("朗读", "Play")) +
    " " +
    esc(text) +
    '" class="' +
    cls +
    '">' +
    icon(slow ? "slow" : "sound") +
    "</button>";
  function speak(text, slow = false, el = null, voice = accent) {
    stopSpeech();
    status("");
    if (!synth || !window.SpeechSynthesisUtterance) {
      status(
        t(
          "当前浏览器不支持朗读。",
          "Speech playback is unavailable in this browser.",
        ),
      );
      return;
    }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice === "US" ? "en-US" : "en-GB";
    const v = synth
      .getVoices()
      .filter((x) => x.lang.replace("_", "-") === u.lang);
    const local = v.filter((x) => x.localService);
    const pool = local.length ? local : v;
    u.voice =
      pool.find((x) =>
        /Samantha|Serena|Sonia|Karen|Ava|Jenny|Aria/.test(x.name),
      ) ||
      pool[0] ||
      null;
    u.rate = slow ? 0.69 : 0.94;
    speaking = { u, el };
    el?.classList.add("rl-saying");
    u.onend = u.onerror = (e) => {
      if (speaking?.u !== u) return;
      el?.classList.remove("rl-saying");
      speaking = null;
      if (
        e.type === "error" &&
        e.error !== "canceled" &&
        e.error !== "interrupted"
      )
        status(
          t(
            "这台设备暂时无法朗读，请检查英语语音设置。",
            "Check your English voice settings.",
          ),
        );
    };
    try {
      synth.speak(u);
    } catch {
      el?.classList.remove("rl-saying");
      speaking = null;
      status(
        t(
          "请在支持朗读的浏览器中重试。",
          "Try a browser with speech synthesis.",
        ),
      );
    }
  }
  function stopSpeech() {
    if (!speaking) return;
    speaking.el?.classList.remove("rl-saying");
    speaking = null;
    synth?.cancel();
  }
  function levelPicker() {
    return (
      '<div class="rl-levels" role="group" aria-label="' +
      t("练习难度", "Practice level") +
      '">' +
      dialogueModel.levels
        .map((id) => {
          const [name, description, symbol] = levelInfo[id];
          return (
            '<button type="button" data-level="' +
            id +
            '" aria-pressed="' +
            (level === id) +
            '">' +
            icon(symbol) +
            "<span>" +
            name +
            "<small>" +
            description +
            "</small></span></button>"
          );
        })
        .join("") +
      "</div>"
    );
  }
  function rememberSession() {
    if (lesson)
      sessions.set(sessionKey(lesson.id), { history, mode, draft, revealed });
  }
  function enterSession(restartDone) {
    const session = sessions.get(sessionKey(lesson.id));
    if (session && (!restartDone || session.history.length < count())) {
      ({ history, mode, draft, revealed } = session);
    } else history = [];
    rememberSession();
  }
  function switchLevel(id) {
    if (!dialogueModel.levels.includes(id) || id === level) return;
    rememberSession();
    clearInput();
    level = id;
    quick = false;
    save("level", level);
    const url = new URL(location.href);
    url.searchParams.set("level", level);
    url.searchParams.delete("quick");
    try {
      window.history.replaceState(null, "", url);
    } catch {}
    if (lesson) {
      enterSession(false);
      render();
      if (view.listening) playPrompt();
    } else {
      directory();
    }
    $('[data-level="' + id + '"][aria-pressed="true"]')?.focus({
      preventScroll: true,
    });
  }
  function directory() {
    const title = t("沉浸式对话", "Conversations");
    const options = [
      { key: "all", zh: "全部", en: "All", ids: lessons },
      ...dialogueTopics.filter((g) => !featured.includes(g)),
    ];
    gallery.innerHTML =
      '<div class="rl-title-row"><h1>' +
      title +
      "</h1>" +
      '<label class="rl-search">' +
      icon("search") +
      '<input type="search" aria-label="' +
      t("搜索对话", "Search conversations") +
      '" placeholder="' +
      t("搜问题或说法，如退款、半码", "Search for a scene or phrase") +
      '"></label></div>' +
      '<div class="rl-intro"><p id="rl-activity">' +
      {
        beginner: t(
          "看中英对照，选一句回答。也可以自己说。",
          "Read along, then choose a reply or speak.",
        ),
        intermediate: t(
          "先听提问，再用英文回答。需要时可重听或看原文。",
          "Listen first. Reply in English, replay or reveal the prompt.",
        ),
        advanced: t(
          "不看参考答案，独立说完六轮，再对照复盘。",
          "Give six replies in your own words, then compare them with examples.",
        ),
      }[level] +
      '</p><b id="rl-count"></b></div>' +
      '<div class="rl-difficulty-row">' +
      levelPicker() +
      '<div class="rl-featured"><a class="rl-problems rl-listen-link" href="listen.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("美音精听 · 120", "Listening · 120") +
      '</a><a class="rl-problems rl-bills" href="bills.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("读懂账单 · 40", "Bills · 40") +
      '</a><a class="rl-problems rl-forms" href="forms.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("模拟填表 · 32", "Forms · 32") +
      '</a><a class="rl-problems rl-signs" href="signs.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("看懂标识 · 256", "Signs · 256") +
      '</a><a class="rl-problems rl-numbers" href="numbers.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("数字听读 · 256", "Everyday numbers · 256") +
      '</a><a class="rl-problems rl-choices" href="choices.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("易混词辨析 · 50", "Word choice · 50") +
      '</a><a class="rl-problems rl-prepositions" href="prepositions.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("看图学介词 · 12", "Prepositions · 12") +
      '</a><a class="rl-problems rl-core" href="core.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("万能小词 · 12", "Everyday verbs · 12") +
      '</a><a class="rl-problems rl-half" href="half.html?lang=' +
      lang +
      '">' +
      icon("headset") +
      t("半句话与言外之意 · 60", "What goes unsaid · 60") +
      '</a><a class="rl-problems rl-replies" href="replies.html?lang=' +
      lang +
      '">' +
      icon("chat") +
      t("口头禅与接话 · 60", "Everyday replies · 60") +
      '</a><a class="rl-problems rl-tones" href="tones.html?lang=' +
      lang +
      '">' +
      icon("chat") +
      t("一句四说 · 60", "One phrase, four ways · 60") +
      '</a><a class="rl-problems rl-everyday" href="everyday.html?lang=' +
      lang +
      '">' +
      icon("chat") +
      t("生活英语辨析 · 240", "Everyday English · 240") +
      '</a><a class="rl-problems rl-verbs" href="verbs.html?lang=' +
      lang +
      '">' +
      icon("book") +
      t("短语动词 · 100", "Phrasal verbs · 100") +
      "</a>" +
      featured
        .map(
          (g) =>
            '<button class="rl-problems" data-topic="' + g.key + '"></button>',
        )
        .join("") +
      "</div></div>" +
      '<div class="rl-filters"><div class="rl-topic-list" role="group" aria-label="' +
      t("话题", "Topics") +
      '">' +
      options
        .map(
          (g) =>
            '<button data-topic="' +
            g.key +
            '">' +
            t(g.zh, g.en) +
            " · " +
            g.ids.length +
            "</button>",
        )
        .join("") +
      "</div></div>" +
      '<div id="rl-problem-tools" hidden><div class="rl-shortcuts">' +
      '<button data-format="dialogue">' +
      icon("chat") +
      t("情境对话", "Role-play") +
      "</button>" +
      '<button data-format="quick">' +
      icon("book") +
      t("急用短句", "Quick phrases") +
      "</button></div>" +
      '<button data-format="voice" class="rl-light" aria-label="' +
      t("切换美式或英式口音", "Switch accent") +
      '">' +
      icon("sound") +
      "<span></span></button></div>" +
      '<div class="rl-sections" role="group" aria-label="' +
      t("社交情境", "Social situations") +
      '" hidden>' +
      "</div>" +
      '<a id="rl-pdf" class="rl-link" href="docs/everyday-problems.pdf" target="_blank" rel="noopener">' +
      t("下载 30 句中英速查表", "Download all 30 phrases") +
      " · PDF " +
      icon("arrow") +
      "</a>" +
      '<p id="rl-gallery-status" role="status"></p><p id="rl-results" role="status"></p><div class="rl-gallery"></div><p class="rl-caution">' +
      hint +
      "</p>";
    gallery.dataset.intro = $("#rl-activity").textContent;
    const search = gallery.querySelector("input");
    search.value = query;
    search.oninput = () => {
      query = search.value;
      listTiles();
    };
    listTiles();
  }
  function quickCard(l) {
    const prompts = [
      t("说明情况", "Explain"),
      t("提出诉求", "Request"),
      t("跟进确认", "Follow up"),
    ];
    const lines = l.quick
      .map(([step, option], i) => {
        const {
          line: [en, cn],
          tone,
        } = l.rounds[step].choices[option];
        return (
          '<div class="rl-quick-line"><div><b>' +
          (tone ? esc(show(tone)) : prompts[i]) +
          '</b><p lang="en">' +
          esc(en) +
          '</p><div lang="zh-CN">' +
          esc(cn) +
          "</div></div>" +
          '<div class="rl-quick-audio">' +
          audio(en, "rl-audio") +
          audio(en, "rl-small", true) +
          "</div></div>"
        );
      })
      .join("");
    return (
      '<article class="rl-quick-card"><h2>' +
      esc(show(l.name)) +
      "</h2>" +
      (l.topic === social
        ? '<div class="rl-context"><div><strong lang="en">' +
          esc(l.rounds[0].ask[0]) +
          '</strong><div lang="zh-CN">' +
          esc(l.rounds[0].ask[1]) +
          "</div></div>" +
          audio(l.rounds[0].ask[0], "rl-small") +
          "</div>"
        : "") +
      lines +
      '<a class="rl-link rl-next" href="#' +
      l.id +
      '">' +
      t("练完整对话", "Practice all six turns") +
      icon("arrow") +
      "</a></article>"
    );
  }
  // Interpretations belong to their context. Keep guesses in memory, separate from role-play progress.
  const guesses = new Map();
  let currentPair;
  function inferenceText(l) {
    return [
      ...l.rounds[0].ask,
      ...l.inference.options.flat(),
      ...l.inference.cases.flatMap((c) => [
        ...c.setup,
        ...c.why,
        ...(c.response || []),
      ]),
      ...l.rounds[0].choices[0].line,
    ];
  }
  function caseCard(l, index) {
    const { options, cases } = l.inference;
    const item = cases[index];
    const picked = guesses.get(item);
    const example = item.response || l.rounds[0].choices[0].line;
    const choices = options
      .map(
        (pair, i) =>
          '<button data-guess="' +
          i +
          '" aria-pressed="' +
          (picked === i) +
          '" class="' +
          (picked === undefined || i !== item.key ? "" : "rl-likely") +
          '">' +
          "<span>" +
          String(i + 1) +
          "</span>" +
          esc(show(pair)) +
          "</button>",
      )
      .join("");
    const feedback =
      picked === undefined
        ? ""
        : '<div class="rl-reading"><b>' +
          (picked === item.key
            ? t("这个理解更贴合情境", "That fits the clues")
            : t("再看看线索", "Look at the clues again")) +
          "</b><p>" +
          esc(show(item.why)) +
          "</p>" +
          (picked !== item.key
            ? "<p><strong>" +
              t("更可能是「", "More likely “") +
              esc(show(options[item.key])) +
              t("」", "”") +
              "</strong></p>"
            : "") +
          '<div class="rl-context"><div><small>' +
          t("可以这样接", "Try replying") +
          '</small><br><strong lang="en">' +
          esc(example[0]) +
          "</strong>" +
          (english ? "" : '<div lang="zh-CN">' + esc(example[1]) + "</div>") +
          "</div>" +
          audio(example[0], "rl-small") +
          "</div></div>";
    return (
      "<h3>" +
      t("情境 ", "Situation ") +
      "AB"[index] +
      "</h3><p>" +
      esc(show(item.setup)) +
      '</p><div class="rl-interpret" role="group" aria-label="' +
      t("哪种理解更合适？", "What do they likely mean?") +
      '">' +
      choices +
      '</div><div aria-live="polite">' +
      feedback +
      "</div>"
    );
  }
  function updateGuessCount() {
    const cases = inGroup().flatMap((l) => l.inference.cases);
    $("#rl-count").textContent =
      t("本次已判断 ", "Situations tried ") +
      cases.filter((c) => guesses.has(c)).length +
      " / " +
      cases.length;
  }
  function renderPair(matches) {
    updateGuessCount();
    const grid = $(".rl-gallery");
    if (!matches.length) {
      grid.replaceChildren();
      return;
    }
    if (!matches.includes(currentPair)) currentPair = matches[0];
    const l = currentPair;
    const index = matches.indexOf(l);
    const line = l.rounds[0].ask;
    const move = (step, label) =>
      '<button class="rl-link" data-move="' +
      step +
      '"' +
      (matches[index + step] ? "" : " disabled") +
      ">" +
      label +
      "</button>";
    grid.innerHTML =
      '<article class="rl-pair-practice">' +
      '<div class="rl-flex rl-pair-nav">' +
      move(-1, t("上一句", "Previous")) +
      "<b>" +
      (index + 1) +
      " / " +
      matches.length +
      "</b>" +
      move(1, t("下一句", "Next")) +
      "</div>" +
      '<div class="rl-pair-title"><div><h2 tabindex="-1" lang="en">' +
      esc(line[0]) +
      "</h2>" +
      (english ? "" : '<p lang="zh-CN">' + esc(line[1]) + "</p>") +
      "</div>" +
      audio(line[0], "rl-audio") +
      audio(line[0], "rl-small", true) +
      "</div>" +
      '<p class="rl-pair-question">' +
      t(
        "同一句话，放在下面两个情境里，分别更可能是什么意思？",
        "What does the same line most likely mean in each situation?",
      ) +
      "</p>" +
      '<div class="rl-cases">' +
      l.inference.cases
        .map(
          (c, i) =>
            '<section data-case="' + i + '">' + caseCard(l, i) + "</section>",
        )
        .join("") +
      "</div>" +
      '<div class="rl-pair-end"><a class="rl-link rl-next" href="#' +
      l.id +
      '">' +
      t("进入情境 A 练六轮对话", "Practice six turns in situation A") +
      icon("arrow") +
      "</a>" +
      '<button class="rl-link" data-again ' +
      (l.inference.cases.some((c) => guesses.has(c)) ? "" : "hidden") +
      ">" +
      t("重新判断", "Try again") +
      "</button>" +
      (matches[index + 1] ? move(1, t("下一句", "Next")) : "") +
      "</div></article>";
    grid.querySelector("[data-again]").onclick = () => {
      stopSpeech();
      for (const c of l.inference.cases) guesses.delete(c);
      renderPair(matches);
      grid.querySelector("h2").focus();
    };
    grid.querySelectorAll("[data-move]").forEach(
      (b) =>
        (b.onclick = () => {
          stopSpeech();
          currentPair = matches[index + Number(b.dataset.move)];
          renderPair(matches);
          grid.querySelector("h2").focus({ preventScroll: true });
          grid.scrollIntoView({ block: "start" });
        }),
    );
    grid.querySelectorAll("[data-case]").forEach((panel) => {
      const i = Number(panel.dataset.case);
      panel.onclick = (event) => {
        const pick = event.target.closest("[data-guess]");
        if (!pick) return;
        stopSpeech();
        guesses.set(l.inference.cases[i], Number(pick.dataset.guess));
        updateGuessCount();
        grid.querySelector("[data-again]").hidden = false;
        panel.innerHTML = caseCard(l, i);
        panel
          .querySelector('[data-guess="' + pick.dataset.guess + '"]')
          .focus({ preventScroll: true });
      };
    });
  }

  function listTiles() {
    stopSpeech();
    status("");
    const short = quickMode();
    const special = featured.includes(active);
    gallery.classList.toggle("rl-problem-view", special);
    for (const link of gallery.querySelectorAll(
      ".rl-verbs, .rl-everyday, .rl-tones, .rl-replies, .rl-listen-link, .rl-half, .rl-core, .rl-prepositions, .rl-choices, .rl-numbers, .rl-signs, .rl-forms, .rl-bills",
    ))
      link.hidden = special;
    gallery.classList.toggle("rl-guess-view", short && active === subtext);
    const heading = special
      ? t(active.zh, active.en)
      : t("沉浸式对话", "Conversations");
    document.title = heading + " · How Do You Say It?";
    $(".rl-title-row h1").textContent = heading;
    gallery.querySelector(".rl-caution").textContent = active?.sections
      ? socialHint
      : hint;
    gallery.querySelector("input").placeholder =
      active === subtext
        ? t("搜场景或原话，如关窗、timing", "Search situations or phrases")
        : active === social
          ? t(
              "搜场景或说法，如分账、rain check",
              "Try splitting the check or rain check",
            )
          : t("搜问题或说法，如退款、半码", "Search for a scene or phrase");
    for (const g of featured) {
      const b = gallery.querySelector('[data-topic="' + g.key + '"]');
      b.hidden = special && active !== g;
      b.innerHTML =
        active === g
          ? icon("back") + t("全部对话", "All conversations")
          : icon("chat") + t(g.zh, g.en) + " · " + g.ids.length;
    }
    const filters = $(".rl-sections");
    filters.hidden = !active?.sections;
    if (filters.dataset.group !== active?.key) {
      filters.dataset.group = active?.key || "";
      filters.innerHTML = [null, ...(active?.sections || [])]
        .map(
          (item, i) =>
            '<button data-section="' +
            i +
            '">' +
            (item ? t(item.zh, item.en) : t("全部", "All")) +
            "</button>",
        )
        .join("");
    }
    for (const b of gallery.querySelectorAll("[data-section]"))
      b.setAttribute(
        "aria-pressed",
        String(section === active?.sections?.[Number(b.dataset.section) - 1]),
      );
    $('[data-format="quick"]').innerHTML =
      icon("book") +
      (active === subtext
        ? t("猜潜台词", "Read the clues")
        : active === social
          ? t("语气对照", "Compare replies")
          : t("急用短句", "Quick phrases"));
    $("#rl-activity").textContent =
      short && active === subtext
        ? t(
            "先看前后发生了什么，再选最可能的意思。朗读只示范发音。",
            "Use the context to infer intent. Audio demonstrates pronunciation only.",
          )
        : short
          ? active === social
            ? t(
                "同一个开场，听听三种接法。选一句符合你和对方的关系、也符合你本意的回答。",
                "Listen to three ways to respond. Choose one that fits the relationship and what you want to say.",
              )
            : t(
                "每个问题三句话，点喇叭听发音，点小乌龟慢放。",
                "Three lines per situation. Play each at normal or slow speed.",
              )
          : gallery.dataset.intro;

    $("#rl-pdf").hidden =
      active !== problems || !short || location.protocol === "file:";
    $("#rl-problem-tools").hidden = !special || level !== "beginner";
    for (const b of gallery.querySelectorAll(".rl-shortcuts button")) {
      b.setAttribute(
        "aria-pressed",
        String(b.dataset.format === (short ? "quick" : "dialogue")),
      );
    }
    $('[data-format="voice"]').hidden = !short;
    $('[data-format="voice"] span').textContent = accent;
    $(".rl-gallery").classList.toggle(
      "rl-quick-list",
      short && active !== subtext,
    );
    $(".rl-gallery").classList.toggle(
      "rl-inferences",
      short && active === subtext,
    );
    const available = inGroup();
    const phrase = searchKey(query);
    const examples = new Map(
      !short && phrase
        ? available.map((l) => [l.id, findExample(l, phrase)])
        : [],
    );
    const matches = available.filter((l) =>
      short
        ? !phrase ||
          [
            ...l.name,
            ...(active === social ? l.rounds[0].ask : []),
            ...(l.inference
              ? inferenceText(l)
              : l.quick.flatMap(([i, j]) => {
                  const c = l.rounds[i].choices[j];
                  return [...c.line, ...(c.tone || [])];
                })),
          ].some((v) => searchKey(v).includes(phrase))
        : !phrase ||
          examples.get(l.id) ||
          [
            ...l.name,
            l.scene.en,
            l.scene.zh,
            ...l.title,
            ...l.role,
            ...(l.inference ? inferenceText(l) : []),
            ...l.rounds.flatMap((r) =>
              [r, r.variant]
                .filter(Boolean)
                .flatMap((v) => [...v.stage, v.meaning]),
            ),
          ].some((value) => searchKey(value).includes(phrase)),
    );
    if (!short || active !== subtext)
      $("#rl-count").textContent =
        levelInfo[level][0] +
        t("已完成 ", " completed ") +
        available.filter((l) => finished.has(sessionKey(l.id))).length +
        " / " +
        available.length;
    for (const b of gallery.querySelectorAll("[data-topic]"))
      if (special && b.dataset.topic === active.key)
        b.removeAttribute("aria-pressed");
      else
        b.setAttribute(
          "aria-pressed",
          String(b.dataset.topic === (active?.key || "all")),
        );
    $("#rl-results").textContent = phrase
      ? matches.length
        ? t("找到 " + matches.length + " 个场景", matches.length + " matches")
        : t(
            "未找到对话，换个词或切换专题试试。",
            "No matches. Try another topic or phrase.",
          )
      : "";
    if (short) {
      if (active === subtext) return renderPair(matches);
      $(".rl-gallery").innerHTML = matches.map(quickCard).join("");
      return;
    }
    $(".rl-gallery").innerHTML = matches
      .map((l) => {
        const n = sessions.get(sessionKey(l.id))?.history.length || 0;
        return (
          '<a class="rl-tile" href="#' +
          l.id +
          '"><picture><img alt="" src="' +
          l.scene.thumb +
          '" width="448" height="224" class="rl-thumb-' +
          l.id +
          '"></picture><div><strong>' +
          l.name[0] +
          "</strong><small>" +
          (english ? "" : l.name[1] + " · ") +
          show(l.title) +
          "</small>" +
          (level === "beginner" ? examples.get(l.id) || "" : "") +
          '<span class="' +
          (finished.has(sessionKey(l.id)) ? "complete" : "") +
          '">' +
          (finished.has(sessionKey(l.id)) ? icon("check") : "") +
          (n && n < l.rounds.length
            ? t("继续练习", "Continue") +
              " " +
              (n + 1) +
              " / " +
              l.rounds.length
            : finished.has(sessionKey(l.id))
              ? t("再练一次", "Practice again")
              : l.rounds.length + t(" 轮对话", " turns")) +
          icon("arrow") +
          "</span></div></a>"
        );
      })
      .join("");
  }
  gallery.addEventListener("click", (event) => {
    const control = event.target.closest("[data-topic]");
    const format = event.target.closest("[data-format]")?.dataset.format;
    const selected = event.target.closest("[data-section]");
    if (selected) {
      section = active.sections[Number(selected.dataset.section) - 1];
    }
    if (!selected && !control && !format) return;
    if (format === "voice") {
      stopSpeech();
      accent = accent === "US" ? "UK" : "US";
      save("accent", accent);
      $('[data-format="voice"] span').textContent = accent;
      return;
    }
    if (control) {
      section = undefined;
      const target = dialogueTopics.find(
        (g) => g.key === control.dataset.topic,
      );
      active =
        featured.includes(active) && target === active ? undefined : target;
    }
    if (!selected) quick = format === "quick";
    const url = new URL(location.href);
    if (section)
      url.searchParams.set(
        "section",
        String(active.sections.indexOf(section) + 1),
      );
    else url.searchParams.delete("section");
    if (quickMode()) url.searchParams.set("quick", "1");
    else url.searchParams.delete("quick");
    if (active) url.searchParams.set("group", active.key);
    else url.searchParams.delete("group");
    // Some file: browsers disallow replacing the query string.
    try {
      window.history.replaceState(null, "", url);
    } catch {}
    listTiles();
  });
  // Keep the thumbnail visible on slow connections. A previous request
  // must not replace the current picture after a scene change.
  function loadSceneArt(scene) {
    const display = (url) =>
      root.style.setProperty("--rl-art", 'url("' + url + '")');
    if (scene.image.startsWith("data:")) {
      display(scene.image);
      return;
    }
    display(scene.thumb);
    const image = new Image();
    image.onload = () => {
      if (lesson?.scene === scene) display(image.src);
    };
    let attempts = 0;
    image.onerror = () => {
      if (attempts >= 2 || lesson?.scene !== scene) return;
      attempts++;
      setTimeout(() => {
        if (lesson?.scene === scene)
          image.src = scene.image + "?retry=" + attempts;
      }, 600 * attempts);
    };
    image.src = scene.image;
  }
  gallery.addEventListener(
    "error",
    (event) => {
      const image = event.target;
      if (
        image.tagName !== "IMG" ||
        image.dataset.retried ||
        image.src.startsWith("data:")
      )
        return;
      image.dataset.retried = "1";
      setTimeout(() => {
        if (image.isConnected) image.src += "?retry=1";
      }, 600);
    },
    true,
  );

  let galleryScroll = 0;
  function route() {
    const fromGallery = !gallery.hidden;
    const shouldPlay = fromGallery || !!lesson;
    if (fromGallery) galleryScroll = window.scrollY;
    rememberSession();
    clearInput();
    if (modal.open) modal.close();
    lesson = lessons.find((l) => l.id === location.hash.slice(1));
    if (lesson && active && lesson.topic !== active) active = lesson.topic;
    if (!fromGallery && !active && featured.includes(lesson?.topic))
      active = lesson.topic;
    if (lesson && !section?.ids.includes(lesson.id)) section = undefined;
    $("#browse").innerHTML =
      icon("back") +
      (active ? t(active.zh, active.en) : t("全部对话", "All conversations"));
    gallery.hidden = !!lesson;
    play.hidden = !lesson;
    $(".rl-tools").hidden = !lesson;
    window.scrollTo(0, 0);
    if (!lesson) {
      $("#lesson-levels").replaceChildren();
      turn.replaceChildren();
      question.replaceChildren();
      $("#rl-recap").replaceChildren();
      history = [];
      $("#rl-note").replaceChildren();
      directory();
      window.scrollTo(0, galleryScroll);
      return;
    }
    const scene = lesson.scene;
    play.querySelector(".rl-caution").textContent = lesson.topic.sections
      ? socialHint
      : hint;
    gallery.replaceChildren();
    enterSession(true);
    document.title = lesson.name[0] + " · " + t("沉浸式对话", "Conversation");
    loadSceneArt(scene);
    $(".rl-art").setAttribute("aria-label", t(scene.zh, scene.en));

    $("#practice h1").innerHTML =
      lesson.name[0] +
      (english ? "" : '<small lang="zh-CN">' + lesson.name[1] + "</small>");
    render();
    if (shouldPlay && view.listening) playPrompt();
  }
  function drawPins() {
    if (!lesson) return;
    const pins = $("#rl-pins"),
      w = $(".rl-picture").clientWidth;
    if (!w) return;
    const index = Math.min(count() - 1, history.length);
    const [fx, fy] = vocab[items[0] - 1];
    const clamp = (n, max) => Math.max(0, Math.min(n, max));
    const zoom = index === 0 ? 1 : 1.48;
    const view =
      lesson.id === "rental"
        ? [
            [1, 0, 0],
            [1.16, 0.03, 0.03],
            [1.56, 0.055, 0.54],
            [1.45, 0.02, 0.45],
            [1.18, 0.1, 0.18],
            [1.82, 0.82, 0.56],
          ][index]
        : [
            zoom,
            clamp((zoom * fx) / 1774 - 0.5, zoom - 1),
            clamp((zoom * fy) / 887 - 0.5, zoom - 1),
          ];
    const [z, ox, oy] = overview ? [1, 0, 0] : view;
    const canZoom = view[0] > 1;
    const frame = $(".rl-stage");
    Object.assign(frame.style, {
      width: z * 100 + "%",
      height: z * 100 + "%",
      left: -ox * 100 + "%",
      top: -oy * 100 + "%",
    });
    const reset = $("[data-act=view]");
    reset.hidden = !canZoom;
    reset.querySelector("span").textContent = overview
      ? t("局部", "Detail")
      : t("全景", "Full view");
    const pts = [];
    // On a narrow screen the focus can sit behind a control or near an edge.
    // Fill gaps using visible objects nearest to the topic, never imaginary offsets.
    const nearby = lesson.scene.rows
      .map(([x, y, group], j) => ({
        id: j + 1,
        group,
        dist: Math.hypot(x - fx, y - fy),
      }))
      .filter((p) => p.group < 4 && !items.includes(p.id))
      .sort((a, b) => a.dist - b.dist);
    pins.innerHTML = [...items, ...nearby.map((p) => p.id)]
      .map((i) => {
        if (pts.length >= 2 && !items.includes(i)) return "";
        const [x, y, , word, cn] = vocab[i - 1],
          a = (x / 1774) * z - ox,
          b = (y / 887) * z - oy;
        if (
          Math.min(a, 1 - a, b / 2, (1 - b) / 2) * w < 19 ||
          (canZoom && a * w < 110 && (b * w) / 2 < 66)
        )
          return "";
        if (
          pts.some(([u, v]) => Math.hypot(a - u, (b - v) / 2) * w < 46) ||
          (a * w > w - 128 && (b * w) / 2 < 66)
        )
          return "";
        pts.push([a, b]);
        return (
          '<button class="rl-hot" data-act="word:' +
          i +
          '" aria-label="' +
          t("查词 ", "Look up ") +
          esc(word) +
          (zh ? " " + cn : "") +
          '" style="left:' +
          x / 17.74 +
          "%;top:" +
          y / 8.87 +
          '%"><i></i></button>'
        );
      })
      .join("");
    pins.hidden = !markers;
    const map = $('[data-act="pins"]');
    map.setAttribute("aria-pressed", String(markers));
    map.querySelector("span").textContent = markers
      ? t("点图查词", "Tap to learn")
      : t("显示词点", "Show pins");
  }
  function promptAudio() {
    const extra = getPrompt()?.role ? history.at(-1).choice.reply[0] + " " : "";
    return extra + dialogueLine()[0];
  }
  function playPrompt(slow = false) {
    stopMic();
    speak(
      promptAudio(),
      slow,
      $(slow ? "[data-act=slow]" : "[data-act=listen]"),
    );
  }
  function listenPanel() {
    const wave = [
      8, 13, 19, 11, 24, 32, 17, 24, 11, 19, 29, 16, 8, 15, 25, 34, 18, 28, 11,
      18, 9,
    ];
    return (
      '<div class="rl-playback">' +
      button(
        "listen",
        t("播放提问", "Play question"),
        "rl-replay",
        icon("play") +
          '<span class="rl-wave" aria-hidden="true">' +
          wave
            .map(
              (h, i) =>
                '<i style="height:' +
                h +
                "px;animation-delay:-" +
                (i % 7) * 90 +
                'ms"></i>',
            )
            .join("") +
          "</span>" +
          t("听提问", "Listen"),
      ) +
      button("slow", t("慢速播放", "Play slowly"), "rl-small", icon("slow")) +
      "</div>"
    );
  }
  function agent(text, cn, r, done) {
    const portrait = r.role ? [556, 185] : lesson.face;
    const [x, y] = portrait ?? [0, 0];
    const scale =
      lesson.scale ?? (["homes", "post", "bank"].includes(lesson.id) ? 20 : 13);
    const pos = (x, w) => (((x / w) * scale - 0.5) / (scale - 1)) * 100 + "%";
    const face =
      "background-size:" +
      scale * 100 +
      "% auto;background-position:" +
      pos(x, 887) +
      " " +
      pos(y, 443.5);
    const role = r.role || lesson.role;
    const term = button(
      "word:" + vocab.length,
      t("查词 ", "Look up ") + r.word,
      "rl-term",
      esc(r.word),
    );
    // Highlight the new question, even when the acknowledgement repeats the word.
    const start = done || view.listening ? -1 : text.lastIndexOf(r.word);
    const quote =
      start < 0
        ? esc(text)
        : esc(text.slice(0, start)) +
          term +
          esc(text.slice(start + r.word.length));
    return (
      '<div class="rl-flex"><div class="rl-ident">' +
      (portrait
        ? '<span class="rl-avatar" style="' + face + '"></span>'
        : '<span class="rl-avatar rl-guest" aria-hidden="true">' +
          icon("chat") +
          "</span>") +
      "<span>" +
      role[0] +
      (english || view.listening ? "" : "<small>" + role[1] + "</small>") +
      "</span></div>" +
      (view.listening
        ? button(
            "reveal",
            view.captions
              ? t("隐藏原文", "Hide transcript")
              : t("看原文", "Show transcript"),
            "rl-link",
            icon("eye") +
              (view.captions
                ? t("隐藏原文", "Hide text")
                : t("看原文", "Transcript")),
          )
        : '<div class="rl-actions">' +
          audio(text, "rl-small", true) +
          audio(text, "rl-audio") +
          "</div>") +
      "</div>" +
      (view.listening ? listenPanel() : "") +
      (view.captions
        ? '<p lang="en" class="rl-quote ' +
          (text.length > 62 ? "rl-long" : "") +
          '">' +
          quote +
          "</p>"
        : "") +
      (zh ? '<p class="rl-zh">' + cn + "</p>" : "")
    );
  }
  function dialogueLine() {
    const r = getPrompt(),
      reply = history.at(-1)?.choice.reply;
    if (!r) return reply;
    return !reply || r.role
      ? r.ask
      : r.ask.map((s, i) => reply[i] + (i ? "" : " ") + s);
  }
  function sceneCue() {
    const context = lesson.inference.cases[0].setup;
    return (
      '<p class="rl-cue">' +
      esc(english || (!zh && view.guided) ? context[0] : context[1]) +
      "</p>"
    );
  }
  function renderQuestion() {
    const n = history.length,
      r = current(),
      done = n === count();
    const line = dialogueLine();
    question.innerHTML =
      (!n && lesson.inference ? sceneCue() : "") + agent(...line, r, done);
    if (!done && r.role && n && view.captions) {
      const prior = history[n - 1].choice.reply;
      question.insertAdjacentHTML(
        "afterbegin",
        '<div class="rl-help"><div class="rl-flex"><b>' +
          show(lesson.role) +
          "</b>" +
          (view.listening ? "" : audio(prior[0], "rl-small")) +
          "</div>" +
          prior[0] +
          (zh ? '<div class="rl-answer-note">' + prior[1] + "</div>" : "") +
          "</div>",
      );
    }
  }
  const usage = (r) => (r.noteEn && (english || !zh) ? r.noteEn : r.note);
  const toneText = (pair) => (english || !zh ? pair[0] : pair[1]);
  function render() {
    const n = history.length,
      r = current(),
      done = n === count();
    view = dialogueModel.presentation(level, done, translations, revealed);
    zh = view.translate;
    $("#explore").href =
      "panorama.html?lang=" +
      lang +
      (level === "beginner" &&
      !new URLSearchParams(location.search).has("level")
        ? ""
        : "&level=" + level) +
      "&group=" +
      lesson.imageTopic.key +
      (lesson.id === lesson.scene.id ? "" : "&practice=" + lesson.id) +
      "#" +
      lesson.scene.id;

    $("#lesson-levels").innerHTML = levelPicker();
    $('[data-act="translate"]').hidden = view.listening;
    const back = button(
      "undo",
      t("返回上一轮", "Previous turn"),
      "rl-link",
      icon("back") + t("上一轮", "Back"),
    );
    $("#rl-accent").textContent = accent;
    $('[data-act="translate"]').setAttribute("aria-pressed", String(zh));
    $("#rl-progress").innerHTML =
      "<b>" +
      (done
        ? t("完成", "Done")
        : view.listening
          ? levelInfo[level][0]
          : show(r.stage)) +
      '</b><div class="rl-bar" aria-hidden="true">' +
      lesson.rounds
        .map((_, i) => '<i class="' + (i <= n ? "rl-now" : "") + '"></i>')
        .join("") +
      '</div><span class="rl-count">' +
      Math.min(count(), n + 1) +
      " / " +
      count() +
      "</span>";
    vocab = [
      ...lesson.scene.rows,
      [0, 0, 5, r.word, r.meaning, ...r.ask, ...r.ipa],
    ];
    items = r.pins;
    drawPins();
    renderQuestion();
    if (done) {
      const topicLessons = lessons.filter((l) => l.topic === lesson.topic);
      const next =
        topicLessons[(topicLessons.indexOf(lesson) + 1) % topicLessons.length];
      turn.innerHTML =
        '<div class="rl-total">' +
        icon("check") +
        t("已完成 " + n + " 轮对话", n + " turns complete") +
        "</div><h2>" +
        show(lesson.title) +
        '</h2><div class="rl-help">' +
        t("再听一遍你用过的表达", "Listen to your responses") +
        '</div><div class="rl-options">' +
        [0, Math.floor(n / 2), n - 1]
          .map(
            (i) =>
              '<div class="rl-flex rl-wrap"><span>' +
              esc(history[i].answer) +
              "</span>" +
              audio(history[i].answer, "rl-small") +
              "</div>",
          )
          .join("") +
        '</div><div class="rl-actions">' +
        button(
          "recap",
          t("对话复盘", "Review"),
          "rl-fill",
          icon("history") + t("对话复盘", "Review"),
        ) +
        button(
          "restart",
          t("再练一次", "Try again"),
          "rl-primary",
          icon("repeat") + t("再练一次", "Try again"),
        ) +
        '</div><a class="rl-link rl-next" href="#' +
        next.id +
        '">' +
        t("下一场 · " + next.name[1], "Next · " + next.name[0]) +
        icon("arrow") +
        "</a>";
    } else if (view.choices && mode === "choice") {
      turn.innerHTML =
        '<div class="rl-flex"><h2>Your turn' +
        (english ? "" : '<span class="rl-kicker">轮到你了</span>') +
        "</h2>" +
        (view.guided
          ? button(
              "words",
              t("本轮词汇", "Vocabulary"),
              "rl-link",
              icon("book") + t("本轮词汇", "Vocabulary"),
            )
          : "") +
        "</div>" +
        '<div class="rl-options">' +
        r.choices
          .map(
            ({ line: [en, cn], tone }, i) =>
              '<div class="rl-choice"><button class="rl-pick" data-act="choose:' +
              i +
              '"><span class="rl-letter">' +
              "ABC"[i] +
              '</span><span><strong lang="en">' +
              esc(en) +
              "</strong>" +
              (zh ? "<small>" + cn + "</small>" : "") +
              (tone && view.guided
                ? '<span class="rl-tone">' + esc(toneText(tone)) + "</span>"
                : "") +
              "</span></button>" +
              audio(en) +
              "</div>",
          )
          .join("") +
        "</div>" +
        '<div class="rl-or">' +
        t("或者", "or") +
        '</div><div class="rl-actions">' +
        button(
          "voice",
          t("自己说一句", "Speak for yourself"),
          "rl-primary",
          icon("mic") + t("自己说一句", "Speak for yourself"),
        ) +
        button(
          "write",
          t("键盘输入英文回答", "Type your reply"),
          "rl-input",
          icon("keyboard"),
        ) +
        "</div>";
    } else {
      const useVoice = view.independent || mode === "voice";
      const message = view.independent
        ? t(
            "系统按关键词接话，不评发音。请勿填写真实个人信息。",
            "Keyword matching only. Use fictional details. No pronunciation score.",
          )
        : t(
            "用虚构信息练习。按关键词匹配意思，不评发音。",
            "Use made-up details. Keyword matching only, no pronunciation score.",
          );
      turn.innerHTML =
        '<div class="rl-flex"><h2>' +
        (useVoice
          ? t("自己说一句", "Speak")
          : t("用英语回答", "Reply in English")) +
        "</h2>" +
        (view.independent
          ? ""
          : button(
              "choice",
              t("返回选句", "Choices"),
              "rl-link",
              icon("back") + t("返回选句", "Choices"),
            )) +
        "</div>" +
        (view.guided
          ? '<div class="rl-help">' +
            t(
              "试试用自己的话表达「" +
                r.choices[0].line[1] +
                "」或另一种回答。",
              "Try a reply in your own words. For example, “" +
                r.choices[0].line[0] +
                "”",
            ) +
            "</div>"
          : "") +
        (useVoice
          ? Recognition
            ? '<div class="rl-muted">' +
              t(
                "点击录音后，浏览器可能把语音发给其识别服务。",
                "Your browser may send audio to its recognition service when you record.",
              ) +
              "</div>" +
              button(
                "record",
                t("开始说话", "Record"),
                view.independent ? "rl-primary rl-record" : "rl-fill",
                icon("mic") + t("开始说话", "Record"),
              )
            : '<div class="rl-muted">' +
              t(
                "此浏览器无法识别语音，可用键盘听写或输入英文。",
                "Speech recognition is unavailable. Use keyboard dictation or type below.",
              ) +
              "</div>"
          : "") +
        (view.independent
          ? '<label class="rl-muted" for="ownReply">' +
            t(
              "核对听写，或直接输入英文",
              "Check your transcript or type in English",
            ) +
            "</label>"
          : "") +
        '<textarea id="ownReply" lang="en" maxlength="180" rows="3" aria-label="Your reply" placeholder="Your reply…">' +
        esc(draft) +
        '</textarea><div id="rl-feedback" class="rl-muted" role="status">' +
        message +
        '</div><div class="rl-actions rl-spacer">' +
        button(
          "submit",
          t("确认回答", "Continue"),
          view.independent && Recognition ? "rl-send" : "rl-primary",
          t("确认回答", "Continue") + icon("arrow"),
        ) +
        "</div>";
    }
    const helper = done
      ? t(
          "可以返回任意一轮，尝试不同的说法。",
          "Replay any turn and try another response.",
        )
      : view.independent
        ? t(
            "按自己的意思回答。完成后再看六轮参考表达。",
            "Use your own words. Review the six turns at the end.",
          )
        : view.listening
          ? t(
              "只听对方的英语，选一句回应。需要时可慢放或看原文。",
              "Listen and reply in English. Slow down or reveal the question if needed.",
            )
          : "<strong>" +
            esc(r.phrase) +
            "</strong>　" +
            (r.noteEn
              ? esc(usage(r))
              : zh
                ? r.note
                : esc(
                    r.choices.find((c) =>
                      c.line[0].toLowerCase().includes(r.phrase.toLowerCase()),
                    )?.line[0] || r.ask[0],
                  ));
    $("#rl-note").innerHTML =
      '<div class="rl-foot"><span class="rl-chip">' +
      icon("bulb") +
      "</span><div>" +
      helper +
      "</div>" +
      (n ? back : "") +
      "</div>";
    renderRecap(view.review);
  }
  function renderRecap(done) {
    const panel = $("#rl-recap");
    panel.hidden = !done;
    if (!done) {
      panel.replaceChildren();
      return;
    }
    const sayLine = ([en, cn], cls = "") =>
      '<div class="rl-pair ' +
      cls +
      '"><div><span lang="en">' +
      esc(en) +
      "</span>" +
      (zh && cn ? '<div class="rl-muted">' + esc(cn) + "</div>" : "") +
      "</div>" +
      audio(en, "rl-small") +
      "</div>";
    const toneNote = (c) =>
      c.tone ? '<div class="rl-tone">' + esc(toneText(c.tone)) + "</div>" : "";
    const rows = history
      .map(({ round: r, choice, answer, custom }, i) => {
        const role = show(r.role || lesson.role);
        return (
          '<article class="rl-review-turn">' +
          '<div class="rl-flex"><h3>' +
          String(i + 1).padStart(2, "0") +
          " · " +
          show(r.stage) +
          "</h3>" +
          button(
            "retry:" + i,
            t("从这里重练", "Retry from here"),
            "rl-link",
            icon("repeat") + t("重练这轮", "Retry here"),
          ) +
          "</div>" +
          '<div class="rl-label">' +
          role +
          "</div>" +
          (!i && lesson.inference ? sceneCue() : "") +
          sayLine(r.ask) +
          '<div class="rl-compare"><div><div class="rl-label">' +
          t("我的回答", "My reply") +
          "</div>" +
          sayLine([answer, custom ? "" : choice.line[1]]) +
          (custom ? "" : toneNote(choice)) +
          "</div>" +
          (custom
            ? '<div class="rl-reference"><div class="rl-label">' +
              t("参考说法", "Suggested phrasing") +
              "</div>" +
              sayLine(choice.line) +
              toneNote(choice) +
              "</div>"
            : "") +
          "</div>" +
          '<div class="rl-label">' +
          t("对方接话", "Response") +
          "</div>" +
          sayLine(choice.reply) +
          "<details><summary>" +
          t("再学两种说法", "Two more ways to reply") +
          "</summary>" +
          r.choices
            .filter((c) => c !== choice)
            .map((c) => sayLine(c.line) + toneNote(c))
            .join("") +
          "</details>" +
          '<div class="rl-tipline">' +
          icon("bulb") +
          "<span><strong>" +
          esc(r.phrase) +
          "</strong>" +
          (r.noteEn || zh ? " · " + esc(usage(r)) : "") +
          "</span></div></article>"
        );
      })
      .join("");
    panel.innerHTML =
      '<div class="rl-flex"><h2>' +
      t("对话复盘", "Review your conversation") +
      '</h2><b class="rl-muted">' +
      levelInfo[level][0] +
      " · " +
      count() +
      t(" 轮", " turns") +
      "</b></div>" +
      '<p class="rl-muted">' +
      t(
        "听一听自己的表达和参考说法，或从任一轮重新练习。参考说法来自当前分支，不是语法评分。",
        "Replay your words and the scripted examples or retry any turn. These examples are not a grammar score.",
      ) +
      "</p>" +
      rows;
  }
  function clearInput() {
    overview = false;
    stopMic();
    stopSpeech();
    mode = "choice";
    draft = "";
    revealed = false;
    status("");
  }
  function choose(key, said = "") {
    const r = getPrompt();
    if (!r || !r.choices[key] || (view.independent && !said)) return;

    clearInput();
    history.push({
      key,
      round: r,
      choice: r.choices[key],
      answer: said || r.choices[key].line[0],
      custom: !!said,
    });
    if (history.length === count()) {
      finished.add(sessionKey(lesson.id));
      save(sessionKey(lesson.id), "done");
    }
    render();
    if (view.listening) playPrompt();
    else speak(dialogueLine()[0]);
    if (window.innerWidth <= 720)
      root.scrollIntoView({ block: "start", behavior: "instant" });
  }
  function submit() {
    stopMic();
    const value = draft.trim(),
      msg = $("#rl-feedback");
    if (!/[a-z]/i.test(value)) {
      msg.textContent = t(
        "请先输入英文。",
        "Please enter an English response.",
      );
      return;
    }
    const r = getPrompt(),
      key = dialogueModel.match(r, value);
    const exact = r.choices.findIndex(
      (c) => c.line[0].toLowerCase() === value.toLowerCase(),
    );
    if (view.independent && key >= 0) {
      choose(key, value);
      return;
    }
    if (exact >= 0) {
      choose(exact);
      return;
    }
    if (view.independent) {
      // An unmatched answer must not expose the learner's model lines.
      msg.innerHTML =
        '<div class="rl-tips">' +
        t(
          "没能确定你的意思。可修改原话，或选择对方接下来会说的话。",
          "No clear match. Edit your reply or choose what the other speaker might say next.",
        ) +
        r.choices
          .map((c, i) =>
            button(
              "confirm:" + i,
              c.reply[0],
              "rl-hint",
              icon("chat") + esc(c.reply[0]),
            ),
          )
          .join("") +
        "</div>";
      return;
    }
    // The learner confirms the intended meaning before a custom reply branches.
    const order = [0, 1, 2].sort(
      (a, b) => Number(b === key) - Number(a === key),
    );
    msg.innerHTML =
      '<div class="rl-tips">' +
      t(
        "选最接近你原意的一句继续，记录里会保留你的原话。",
        "Choose the closest meaning. Your own words will be kept in this session.",
      ) +
      order
        .map((i) =>
          button(
            "confirm:" + i,
            r.choices[i].line[0],
            "rl-hint",
            (key === i ? icon("chat") : "") +
              esc(zh ? r.choices[i].line[1] : r.choices[i].line[0]),
          ),
        )
        .join("") +
      "</div>";
  }
  function stopMic() {
    if (!mic) return;
    const old = mic;
    mic = null;
    try {
      old.abort();
    } catch {}
    const el = $("[data-act=record]");
    if (el) {
      el.innerHTML = icon("mic") + t("重新说", "Try again");
      el.setAttribute("aria-label", el.textContent);
    }
  }
  function startMic() {
    if (mic) {
      try {
        mic.stop();
      } catch {
        stopMic();
      }
      return;
    }
    stopSpeech();
    const el = $("[data-act=record]"),
      msg = $("#rl-feedback");
    const fail = () => {
      msg.textContent = t(
        "未能识别，请检查麦克风权限，或直接输入英文。",
        "Check microphone permissions or type your reply.",
      );
      stopMic();
    };
    try {
      const rec = new Recognition();
      mic = rec;
      rec.lang = accent === "US" ? "en-US" : "en-GB";
      rec.interimResults = false;
      rec.continuous = false;
      rec.onstart = () => {
        if (mic !== rec) return;
        el.innerHTML = icon("stop") + t("结束录音", "Stop");
        el.setAttribute("aria-label", el.textContent);
        msg.textContent = t("正在听…", "Listening…");
      };
      rec.onresult = (e) => {
        if (mic !== rec) return;
        draft = e.results[0][0].transcript.slice(0, 180);
        $("textarea").value = draft;
        msg.textContent = t(
          "核对识别结果，可以修改后再确认。",
          "Check the transcription before confirming.",
        );
      };
      rec.onerror = () => {
        if (mic === rec) fail();
      };
      rec.onend = () => {
        if (mic !== rec) return;
        mic = null;
        el.innerHTML = icon("mic") + t("重新说", "Try again");
        el.setAttribute("aria-label", el.textContent);
        if (!draft)
          msg.textContent = t(
            "没有听清，请重试或输入文字。",
            "Try again or type your reply.",
          );
      };
      rec.start();
    } catch {
      fail();
    }
  }
  function showPop(title, html) {
    stopSpeech();
    stopMic();
    pop.innerHTML =
      '<div class="rl-pophead"><span>' +
      title +
      "</span>" +
      button("close", t("关闭", "Close"), "rl-close", icon("close")) +
      "</div>" +
      html;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
  }
  function showHistory() {
    const log = history
      .map((a, i) => {
        const line = (s, z) =>
          '<div class="rl-ans"><span>' +
          esc(s) +
          "</span>" +
          audio(s, "rl-small") +
          "</div>" +
          (zh && z ? '<div class="rl-muted">' + z + "</div>" : "");
        return (
          '<div class="rl-log"><div class="rl-flex"><b>' +
          String(i + 1) +
          " · " +
          show(a.round.stage) +
          "</b>" +
          button(
            "retry:" + i,
            t("从这一轮重练", "Retry from here"),
            "rl-link",
            t("重练这轮", "Retry here"),
          ) +
          "</div>" +
          (view.listening
            ? button(
                "hear:" + i,
                t("重听提问", "Replay question"),
                "rl-fill",
                icon("sound") + t("重听提问", "Replay question"),
              )
            : line(...a.round.ask)) +
          "<b>" +
          t("你", "You") +
          "</b>" +
          line(a.answer, a.custom ? "" : a.choice.line[1]) +
          (view.listening
            ? ""
            : "<b>" +
              show(a.round.role || lesson.role) +
              "</b>" +
              line(...a.choice.reply)) +
          "</div>"
        );
      })
      .join("");
    showPop(
      t("对话记录", "Conversation") + " · " + history.length + " / " + count(),
      log ||
        '<p class="rl-blank">' +
          t("回答后可在这里回看本次对话。", "Your replies will appear here.") +
          "</p>",
    );
  }
  function word(i) {
    if (view.listening && i === vocab.length) return;
    wordIndex = i;
    const [, , , en, cn, ex, tr, us, gb] = vocab[i - 1];
    const list = [
      ...new Set(view.listening ? [...items, i] : [vocab.length, ...items, i]),
    ];
    const tags = list
      .map((j) =>
        button("word:" + j, vocab[j - 1][3], "", esc(vocab[j - 1][3])).replace(
          'type="button"',
          'type="button" aria-pressed="' + (i === j) + '"',
        ),
      )
      .join("");
    showPop(
      t(lesson.name[1] + " · 本轮词汇", lesson.name[0] + " · Vocabulary"),
      '<div class="rl-gloss">' +
        tags +
        '</div><div class="rl-flex"><div class="rl-lex">' +
        esc(en) +
        "</div>" +
        audio(en, "rl-audio") +
        '</div><div class="rl-phonetic">' +
        accent +
        " /" +
        (accent === "UK" && gb ? gb : us) +
        "/" +
        (zh ? " · " + cn : "") +
        "</div>" +
        (view.listening
          ? ""
          : '<div class="rl-sample"><div class="rl-flex"><strong>' +
            esc(ex) +
            "</strong>" +
            audio(ex, "rl-small") +
            "</div>" +
            (zh ? '<div class="rl-translation">' + tr + "</div>" : "") +
            "</div>") +
        '<div class="rl-back">' +
        button(
          "wordAccent",
          t("切换口音", "Switch accent"),
          "rl-link",
          icon("sound") +
            t("换成 ", "Switch to ") +
            (accent === "US" ? "UK" : "US"),
        ) +
        button(
          "close",
          t("继续对话", "Continue"),
          "rl-light",
          t("继续对话", "Continue") + icon("arrow"),
        ) +
        "</div>",
    );
  }
  root.addEventListener("input", (e) => {
    if (e.target.matches("textarea")) {
      draft = e.target.value;
      if ($("#rl-feedback .rl-tips"))
        $("#rl-feedback").textContent = t(
          "修改后请重新确认。",
          "Confirm your edited response.",
        );
    }
  });
  root.addEventListener("click", (e) => {
    const el = e.target.closest("button");
    if (e.target === modal) {
      modal.close();
      return;
    }
    if (e.target.closest(".rl-art") && markers) {
      const b = e.target.getBoundingClientRect(),
        x = ((e.clientX - b.left) * 1774) / b.width,
        y = ((e.clientY - b.top) * 887) / b.height;
      const d = vocab.slice(0, -1).map((r) => Math.hypot(r[0] - x, r[1] - y));
      if (Math.min(...d) < 112) word(1 + d.indexOf(Math.min(...d)));
      return;
    }
    if (el?.dataset.level) return switchLevel(el.dataset.level);
    if (!el) return;
    if (el.hasAttribute("data-speak")) {
      stopMic();
      speak(el.dataset.speak, el.dataset.slow === "1", el);
      return;
    }
    if (!lesson) return;
    const [act, arg] = (el.dataset.act || "").split(":");
    if (act === "listen" || act === "slow") return playPrompt(act === "slow");
    if (act === "reveal") {
      stopMic();
      stopSpeech();
      revealed = !revealed;
      view.captions = revealed;
      // Keep any draft or pending intent confirmation while toggling captions.
      renderQuestion();
      $('[data-act="reveal"]').focus({ preventScroll: true });
      return;
    }
    if (act === "choose") return choose(Number(arg));
    if (act === "confirm") return choose(Number(arg), draft.trim());
    if (act === "recap") {
      $("#rl-recap").scrollIntoView({ block: "start" });
      $("#rl-recap button")?.focus({ preventScroll: true });
      return;
    }
    if (act === "history") return showHistory();
    if (act === "hear")
      return speak(history[Number(arg)].round.ask[0], false, el);
    if (act === "close") return modal.close();
    if (act === "word") return word(Number(arg));
    if (act === "words") return word(vocab.length);
    if (act === "record") {
      const msg = $("#rl-feedback");
      if (msg.querySelector(".rl-tips")) msg.textContent = "";
      return startMic();
    }
    if (act === "submit") return submit();
    stopMic();
    stopSpeech();
    status("");
    if (act === "wordAccent" || act === "accent") {
      accent = accent === "US" ? "UK" : "US";
      save("accent", accent);
    }
    if (act === "translate") {
      if (view.listening) return;
      translations = !translations;
      save("translate-" + lang, translations);
    }
    if (act === "view") {
      overview = !overview;
      drawPins();
      return;
    }
    if (act === "pins") {
      markers = !markers;
      drawPins();
      save("pins", markers);
      return;
    }
    if (["voice", "write", "choice"].includes(act)) mode = act;
    if (["undo", "restart", "retry"].includes(act)) {
      if (modal.open) modal.close();
      clearInput();
      history.splice(act === "undo" ? -1 : act === "restart" ? 0 : Number(arg));
      window.scrollTo(0, 0);
    }
    render();
    if (view.listening && ["undo", "restart", "retry", "accent"].includes(act))
      playPrompt();
    if (act === "wordAccent") {
      word(wordIndex);
      speak(vocab[wordIndex - 1][3]);
    }
    if (act === "write") $("textarea").focus();
  });
  modal.addEventListener("close", () => {
    if (modal.open) return;
    if (speaking?.el && modal.contains(speaking.el)) stopSpeech();
    wordIndex = -1;
    pop.replaceChildren();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopSpeech();
      stopMic();
    }
  });
  window.addEventListener("pagehide", () => {
    stopSpeech();
    stopMic();
  });
  root.addEventListener("keydown", (e) => {
    if (e.target.matches("textarea")) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        submit();
      }
      return;
    }
    if (
      !lesson ||
      modal.open ||
      !view.choices ||
      mode !== "choice" ||
      history.length === count() ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.repeat
    )
      return;
    if (/^[abc]$/i.test(e.key)) choose("abc".indexOf(e.key.toLowerCase()));
  });
  $(".rl-logo").href = "index.html?lang=" + lang;
  $(".rl-mode").textContent = t("场景对话", "Conversations");
  $("#explore").innerHTML = icon("pin") + t("探索全景", "Explore panorama");
  if (english) {
    label("accent", "Switch US / UK pronunciation");
    label("translate", "Show Chinese translations");
    label("history", "Conversation history");
    $("[data-act=translate] span").textContent = "中文";
    $("[data-act=history] span").textContent = "History";
    turn.setAttribute("aria-label", "Your reply");
    modal.setAttribute("aria-label", "Practice details");
  }
  window.addEventListener("hashchange", route);
  route();
  new ResizeObserver(drawPins).observe($(".rl-picture"));
})();
