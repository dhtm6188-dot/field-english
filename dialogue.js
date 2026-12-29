(() => {
  "use strict";
  const root = document.getElementById("dialogue");
  const $ = (s) => root.querySelector(s);
  const english = new URLSearchParams(location.search).get("lang") !== "zh";
  const t = (cn, en) => (english ? en : cn);
  const show = (pair) => pair[english ? 0 : 1];
  const lang = t("zh", "en");
  document.documentElement.lang = t("zh-CN", "en");
  const lessons = dialogueTopics.flatMap((topic) =>
    dialogueScenes
      .filter((script) => topic.ids.includes(script.id))
      .map((script) => ({
        ...script,
        topic,
        scene: panoramas.find((s) => s.id === script.id),
      })),
  );
  const topicFilter = () =>
    dialogueTopics.find(
      (g) => g.key === new URLSearchParams(location.search).get("group"),
    );
  let active = topicFilter();
  let query = "";
  const inGroup = () =>
    active ? lessons.filter((l) => l.topic === active) : lessons;
  const searchKey = (s) =>
    s.trim().toLowerCase().replaceAll("’", "'").replace(/\s+/g, " ");
  // Keep the turn and route with each expression so search results can show
  // how to reach a line even if it belongs to an alternative prompt.
  function findExample(l, phrase) {
    for (const [index, base] of l.rounds.entries()) {
      for (const r of [base, base.variant].filter(Boolean)) {
        const pairs = [
          r.ask,
          ...r.choices.flatMap((c) => [c.line, c.reply]),
          [r.phrase, r.note],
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
  const finished = new Set(
    lessons.filter((l) => read(l.id) === "done").map((l) => l.id),
  );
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
  let zh =
    read("translate-" + lang) !== null
      ? read("translate-" + lang) === "true"
      : !english;
  let accent = read("accent") === "UK" ? "UK" : "US",
    markers = read("pins") !== "false";
  const sessions = new Map();
  const synth = window.speechSynthesis;
  const Recognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const status = (text) => {
    $("#rl-status").textContent = text;
  };
  const hint = t(
    "本页是语言练习。请使用虚构信息，实际手续和收费以当地机构为准。",
    "Use fictional details for practice. Confirm actual procedures and fees locally.",
  );
  const getPrompt = () => dialogueModel.round(lesson, history);
  const count = () => lesson.rounds.length;
  const current = () => getPrompt() || history.at(-1).round;

  const label = (act, name) => {
    $('[data-act="' + act + '"]').setAttribute("aria-label", name);
  };
  const icons = {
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
  function directory() {
    const title = t("沉浸式对话", "Conversations");
    document.title = title + " · How Do You Say It?";
    const options = [
      { key: "all", zh: "全部", en: "All", ids: lessons },
      ...dialogueTopics,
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
      t("搜场景或说法，如换鞋、半码", "Search for a scene or phrase") +
      '"></label></div>' +
      '<div class="rl-intro"><p>' +
      t(
        "听对方提问，选一句或自己开口回答。",
        "Listen and choose a reply, or speak for yourself.",
      ) +
      '</p><b id="rl-count"></b></div><div class="rl-filters"><div class="rl-topic-list" role="group" aria-label="' +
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
      '<p id="rl-results" role="status"></p><div class="rl-gallery"></div><p class="rl-caution">' +
      hint +
      "</p>";
    const search = gallery.querySelector("input");
    search.value = query;
    search.oninput = () => {
      query = search.value;
      listTiles();
    };
    listTiles();
  }
  function listTiles() {
    const available = inGroup();
    const phrase = searchKey(query);
    const examples = new Map(
      phrase ? available.map((l) => [l.id, findExample(l, phrase)]) : [],
    );
    const matches = available.filter(
      (l) =>
        !phrase ||
        examples.get(l.id) ||
        [
          l.scene.en,
          l.scene.zh,
          ...l.title,
          ...l.role,
          ...l.rounds.flatMap((r) =>
            [r, r.variant]
              .filter(Boolean)
              .flatMap((v) => [...v.stage, v.meaning]),
          ),
        ].some((value) => searchKey(value).includes(phrase)),
    );
    $("#rl-count").textContent =
      t("已完成 ", "Completed ") +
      available.filter((l) => finished.has(l.id)).length +
      " / " +
      available.length;
    for (const b of gallery.querySelectorAll("[data-topic]"))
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
    $(".rl-gallery").innerHTML = matches
      .map((l) => {
        const n = sessions.get(l.id)?.length || 0;
        return (
          '<a class="rl-tile" href="#' +
          l.id +
          '"><img alt="" src="' +
          l.scene.thumb +
          '" width="448" height="224"><div><strong>' +
          l.scene.en +
          "</strong><small>" +
          (english ? "" : l.scene.zh + " · ") +
          show(l.title) +
          "</small>" +
          (examples.get(l.id) || "") +
          '<span class="' +
          (finished.has(l.id) ? "complete" : "") +
          '">' +
          (finished.has(l.id) ? icon("check") : "") +
          (n && n < l.rounds.length
            ? t("继续练习", "Continue") +
              " " +
              (n + 1) +
              " / " +
              l.rounds.length
            : finished.has(l.id)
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
    if (!control) return;
    active = dialogueTopics.find((g) => g.key === control.dataset.topic);
    const url = new URL(location.href);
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
    if (!gallery.hidden) galleryScroll = window.scrollY;
    clearInput();
    if (modal.open) modal.close();
    lesson = lessons.find((l) => l.id === location.hash.slice(1));
    if (lesson && active && lesson.topic !== active) active = lesson.topic;
    $("#browse").innerHTML =
      icon("back") +
      (active ? t(active.zh, active.en) : t("全部对话", "All conversations"));
    gallery.hidden = !!lesson;
    play.hidden = !lesson;
    $(".rl-tools").hidden = !lesson;
    window.scrollTo(0, 0);
    if (!lesson) {
      directory();
      window.scrollTo(0, galleryScroll);
      return;
    }
    const scene = lesson.scene;
    history = sessions.get(lesson.id) || [];
    if (history.length === count()) history = [];
    sessions.set(lesson.id, history);
    document.title = scene.en + " · " + t("沉浸式对话", "Conversation");
    loadSceneArt(scene);
    $(".rl-art").setAttribute("aria-label", t(scene.zh, scene.en));
    $("#explore").href =
      "panorama.html?lang=" +
      lang +
      "&group=" +
      lesson.topic.key +
      "#" +
      lesson.id;
    $("#practice h1").innerHTML =
      scene.en +
      (english ? "" : '<small lang="zh-CN">' + scene.zh + "</small>");
    render();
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
    const start = done ? -1 : text.lastIndexOf(r.word);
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
      (english ? "" : "<small>" + role[1] + "</small>") +
      '</span></div><div class="rl-actions">' +
      audio(text, "rl-small", true) +
      audio(text, "rl-audio") +
      "</div></div>" +
      '<p lang="en" class="rl-quote ' +
      (text.length > 62 ? "rl-long" : "") +
      '">' +
      quote +
      "</p>" +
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
  function render() {
    const n = history.length,
      r = current(),
      done = n === count();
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
      (done ? t("完成", "Done") : show(r.stage)) +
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
    const line = dialogueLine();
    question.innerHTML = agent(...line, r, done);
    if (!done && r.role && n) {
      const prior = history[n - 1].choice.reply;
      question.insertAdjacentHTML(
        "afterbegin",
        '<div class="rl-help"><div class="rl-flex"><b>' +
          show(lesson.role) +
          "</b>" +
          audio(prior[0], "rl-small") +
          "</div>" +
          prior[0] +
          (zh ? '<div class="rl-answer-note">' + prior[1] + "</div>" : "") +
          "</div>",
      );
    }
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
          "history",
          t("回顾对话", "Review"),
          "rl-fill",
          icon("history") + t("回顾对话", "Review"),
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
        t("下一场 · " + next.scene.zh, "Next · " + next.scene.en) +
        icon("arrow") +
        "</a>";
    } else if (mode === "choice") {
      turn.innerHTML =
        '<div class="rl-flex"><h2>Your turn' +
        (english ? "" : '<span class="rl-kicker">轮到你了</span>') +
        "</h2>" +
        button(
          "words",
          t("本轮词汇", "Vocabulary"),
          "rl-link",
          icon("book") + t("本轮词汇", "Vocabulary"),
        ) +
        "</div>" +
        '<div class="rl-options">' +
        r.choices
          .map(
            ({ line: [en, cn] }, i) =>
              '<div class="rl-choice"><button class="rl-pick" data-act="choose:' +
              i +
              '"><span class="rl-letter">' +
              "ABC"[i] +
              '</span><span><strong lang="en">' +
              esc(en) +
              "</strong>" +
              (zh ? "<small>" + cn + "</small>" : "") +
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
      const message = t(
        "用虚构信息练习。按关键词匹配意思，不评发音。",
        "Use made-up details. Keyword matching only, no pronunciation score.",
      );
      turn.innerHTML =
        '<div class="rl-flex"><h2>' +
        (mode === "voice"
          ? t("自己说一句", "Speak")
          : t("用英语回答", "Reply in English")) +
        "</h2>" +
        button(
          "choice",
          t("返回选句", "Choices"),
          "rl-link",
          icon("back") + t("返回选句", "Choices"),
        ) +
        '</div><div class="rl-help">' +
        t(
          "试试用自己的话表达「" + r.choices[0].line[1] + "」或另一种回答。",
          "Try a reply in your own words. For example, “" +
            r.choices[0].line[0] +
            "”",
        ) +
        "</div>" +
        (mode === "voice"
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
                "rl-fill",
                icon("mic") + t("开始说话", "Record"),
              )
            : '<div class="rl-muted">' +
              t(
                "此浏览器无法识别语音，可用键盘听写或输入英文。",
                "Speech recognition is unavailable. Use keyboard dictation or type below.",
              ) +
              "</div>"
          : "") +
        '<textarea lang="en" maxlength="180" rows="3" aria-label="Your reply" placeholder="Your reply…">' +
        esc(draft) +
        '</textarea><div id="rl-feedback" class="rl-muted" role="status">' +
        message +
        '</div><div class="rl-actions rl-spacer">' +
        button(
          "submit",
          t("确认回答", "Continue"),
          "rl-primary",
          t("确认回答", "Continue") + icon("arrow"),
        ) +
        "</div>";
    }
    const helper = done
      ? t(
          "可以返回任意一轮，尝试不同的说法。",
          "Replay any turn and try another response.",
        )
      : "<strong>" +
        esc(r.phrase) +
        "</strong>　" +
        (zh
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
  }
  function clearInput() {
    overview = false;
    stopMic();
    stopSpeech();
    mode = "choice";
    draft = "";
    status("");
  }
  function choose(key, said = "") {
    const r = getPrompt();
    if (!r) return;
    clearInput();
    history.push({
      key,
      round: r,
      choice: r.choices[key],
      answer: said || r.choices[key].line[0],
      custom: !!said,
    });
    if (history.length === count()) {
      finished.add(lesson.id);
      save(lesson.id, "done");
    }
    render();
    const extra = getPrompt()?.role ? history.at(-1).choice.reply[0] + " " : "";
    speak(extra + dialogueLine()[0]);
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
    if (exact >= 0) {
      choose(exact);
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
          line(...a.round.ask) +
          "<b>" +
          t("你", "You") +
          "</b>" +
          line(a.answer, a.custom ? "" : a.choice.line[1]) +
          "<b>" +
          show(a.round.role || lesson.role) +
          "</b>" +
          line(...a.choice.reply) +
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
    wordIndex = i;
    const [, , , en, cn, ex, tr, us, gb] = vocab[i - 1];
    const list = [...new Set([vocab.length, ...items, i])];
    const tags = list
      .map((j) =>
        button("word:" + j, vocab[j - 1][3], "", esc(vocab[j - 1][3])).replace(
          'type="button"',
          'type="button" aria-pressed="' + (i === j) + '"',
        ),
      )
      .join("");
    showPop(
      t(lesson.scene.zh + " · 本轮词汇", lesson.scene.en + " · Vocabulary"),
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
        '</div><div class="rl-sample"><div class="rl-flex"><strong>' +
        esc(ex) +
        "</strong>" +
        audio(ex, "rl-small") +
        "</div>" +
        (zh ? '<div class="rl-translation">' + tr + "</div>" : "") +
        '</div><div class="rl-back">' +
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
    if (!el || !lesson) return;
    if (el.hasAttribute("data-speak")) {
      stopMic();
      speak(el.dataset.speak, el.dataset.slow === "1", el);
      return;
    }
    const [act, arg] = (el.dataset.act || "").split(":");
    if (act === "choose") return choose(Number(arg));
    if (act === "confirm") return choose(Number(arg), draft.trim());
    if (act === "history") return showHistory();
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
      zh = !zh;
      save("translate-" + lang, zh);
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
    }
    render();
    if (act === "wordAccent") {
      word(wordIndex);
      speak(vocab[wordIndex - 1][3]);
    }
    if (act === "write") $("textarea").focus();
  });
  modal.addEventListener("close", () => {
    stopSpeech();
    wordIndex = -1;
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
  $(".rl-caution").textContent = hint;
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
