(() => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const cn = params.get("lang") === "zh",
    lang = cn ? "zh" : "en";
  const t = (zh, en) => (cn ? zh : en);
  const local = (pair) => pair[cn ? 1 : 0];
  const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const plain = (s) => s.replaceAll("*", "");
  const mark = (s) => esc(s).replace(/\*([^*]+)\*/g, "<mark>$1</mark>");
  const normalize = (s) =>
    s.toLowerCase().replace(/[’‘]/g, "'").trim().replace(/\s+/g, " ");
  const paths = {
    sound: "M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14",
    book: "M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5z",
    search: "M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0m-2 5 6 6",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    back: "M20 12H4m6-6-6 6 6 6",
    review: "M3 12a9 9 0 1 1 3 7M3 5v7h7m2-5v5l4 2",
    play: "M7 4l12 8-12 8z",
    bulb: "M9 17h6m-5 4h4M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9",
    check: "M4 12l5 5L20 6",
  };
  const icon = (name) =>
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    paths[name] +
    '"/></svg>';
  const scenes = new Map(panoramas.map((p) => [p.id, p]));
  const verbs = phrasalVerbs.map((v) => ({
    ...v,
    id: v.term.replaceAll(" ", "-"),
  }));
  const items = verbs.flatMap((v) =>
    v.uses.map((u) => ({
      ...u,
      v,
      scene: scenes.get(u.scene),
      id: v.id + "/" + u.scene,
    })),
  );
  const byId = new Map(items.map((x) => [x.id, x]));
  const prefix = "field-english.verbs.";
  const read = (k) => {
    try {
      return localStorage.getItem(prefix + k);
    } catch {
      return null;
    }
  };
  function store(k, val) {
    try {
      localStorage.setItem(prefix + k, val);
    } catch {
      $("#notice").textContent = t(
        "浏览器无法保存进度，本页仍可练习。",
        "Progress is available on this page only.",
      );
    }
  }
  function readSet(k) {
    try {
      return new Set(JSON.parse(read(k) || "[]").filter((x) => byId.has(x)));
    } catch {
      return new Set();
    }
  }
  const saved = readSet("saved"),
    missed = readSet("missed");
  const persist = (key, set) => store(key, JSON.stringify([...set]));
  let uk = read("accent") === "UK",
    slow = read("speed") === "slow",
    speaking;
  function stop() {
    if (!speaking) return;
    speaking.el.classList.remove("playing");
    speaking = null;
    window.speechSynthesis?.cancel();
  }
  function speak(el) {
    stop();
    const synth = window.speechSynthesis;
    const unavailable = () => {
      $("#notice").textContent = t(
        "暂时无法朗读，请检查浏览器英语语音设置。",
        "Playback unavailable. Check your English voice settings.",
      );
    };
    if (!synth || !window.SpeechSynthesisUtterance) return unavailable();
    const u = new SpeechSynthesisUtterance(el.dataset.speak);
    u.lang = uk ? "en-GB" : "en-US";
    const voices = synth
      .getVoices()
      .filter((x) => x.lang.replace("_", "-") === u.lang);
    u.voice = voices.find((x) => x.localService) || voices[0] || null;
    u.rate = slow ? 0.69 : 0.94;
    speaking = { u, el };
    el.classList.add("playing");
    u.onend = u.onerror = (e) => {
      if (speaking?.u !== u) return;
      speaking = null;
      el.classList.remove("playing");
      if (e.type === "error" && !["interrupted", "canceled"].includes(e.error))
        unavailable();
    };
    try {
      synth.speak(u);
    } catch {
      stop();
      unavailable();
    }
  }
  const audio = (text, label = t("朗读", "Play")) =>
    '<button type="button" class="audio" aria-label="' +
    esc(label) +
    '" data-speak="' +
    esc(plain(text)) +
    '">' +
    icon("sound") +
    "</button>";
  const saveButton = (x) =>
    '<button class="bookmark" data-save="' +
    x.id +
    '" aria-pressed="' +
    saved.has(x.id) +
    '" aria-label="' +
    t("收藏用法", "Save usage") +
    " · " +
    esc(x.v.term) +
    " · " +
    esc(local(x.meaning)) +
    '">' +
    icon("book") +
    "</button>";
  let selected,
    filterSaved = false,
    visible = [],
    quiz;
  const uses = (v) =>
    items.filter((x) => x.v === v && (!filterSaved || saved.has(x.id)));
  const ipa = (v) => "/" + (v.ipa[Number(uk)] || v.ipa[0]) + "/";
  function top() {
    $("#accent").innerHTML = icon("sound") + (uk ? "UK" : "US");
    $("#accent").ariaLabel = t("切换美式或英式发音", "Switch accent");
    $("#speed").textContent = slow ? t("慢速", "Slow") : t("常速", "Normal");
    $("#speed").setAttribute("aria-pressed", slow);
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", filterSaved);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
    $("#mix").innerHTML = icon("play") + t("混合练习", "Mix all");
    const linked = byId.get(location.hash.slice(1));
    $("#language").href =
      "verbs.html?lang=" +
      (cn ? "en" : "zh") +
      (selected
        ? "#" +
          (linked?.v === selected ? linked.id : familyRoute() + selected.id)
        : "");
    $("#language").textContent = t("English", "中文");
    if (selected && $("#ipa")) $("#ipa").textContent = ipa(selected);
  }
  document.documentElement.lang = cn ? "zh-CN" : "en";
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = "dialogue.html?lang=" + lang;
  $("#talk").textContent = t("沉浸式对话", "Conversations");
  $("h1").textContent = t(
    "美国人每天都在说的短语动词",
    "Everyday American phrasal verbs",
  );
  $("#summary").textContent =
    verbs.length +
    t(" 个短语", " verbs") +
    " · " +
    items.length +
    t(" 组对话", " exchanges") +
    " · " +
    new Set(items.map((x) => x.scene.id)).size +
    t(" 个场景", " settings");
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").placeholder = t("搜短语、中文或场景", "Search words or settings");
  $("#query").ariaLabel = $("#query").placeholder;
  $("#index").ariaLabel = t("短语目录", "Phrasal verbs");
  $("#jump").ariaLabel = $("#index").ariaLabel;
  $("#jump").onchange = (e) => {
    const id = e.target.value;
    if (!id) return;
    if (location.hash === "#" + familyRoute() + id) navigate();
    else location.hash = familyRoute() + id;
  };
  $("#accent").onclick = () => {
    stop();
    uk = !uk;
    store("accent", uk ? "UK" : "US");
    top();
  };
  $("#speed").onclick = () => {
    stop();
    slow = !slow;
    store("speed", slow ? "slow" : "normal");
    top();
  };
  window.addEventListener("pagehide", stop);
  const searches = new Map(
    items.map((x) => [
      x,
      normalize(
        [
          x.v.term,
          x.pattern,
          ...x.meaning,
          ...(x.setting || []),
          x.scene.en,
          x.scene.zh,
          ...x.lines.flat().map(plain),
        ].join(" "),
      ),
    ]),
  );
  const headword = (v) => v.term.split(" ")[0];
  const groups = [...new Set(verbs.map(headword))].sort(
    (a, b) =>
      verbs.filter((v) => headword(v) === b).length -
        verbs.filter((v) => headword(v) === a).length || a.localeCompare(b),
  );
  const terms = new Map(verbs.map((v) => [v.term, v]));
  const pairs = verbContrasts.map((p) => ({
    ...p,
    id: p.terms.map((s) => terms.get(s).id).join("/"),
  }));
  const pairLink = (p) => "#compare/" + p.id;
  const familySelect = $("#family");
  const familyRoute = () =>
    familySelect.value ? "family/" + familySelect.value + "/" : "";
  const verbLink = (v) => "#" + familyRoute() + v.id;
  familySelect.ariaLabel = t("动词家族", "Verb family");
  familySelect.innerHTML =
    '<option value="">' +
    t("全部动词家族", "All verb families") +
    "</option>" +
    groups
      .map(
        (g) =>
          '<option value="' +
          g +
          '">' +
          g +
          " · " +
          verbs.filter((v) => headword(v) === g).length +
          "</option>",
      )
      .join("");
  familySelect.onchange = () => {
    $("#query").value = "";
    filterSaved = false;
    const hash = familySelect.value
      ? "#family/" + familySelect.value
      : "#" + verbs[0].id;
    if (hash === location.hash) navigate();
    else location.hash = hash;
  };
  $("#compare").textContent =
    t("近义与易混", "Compare verbs") + " · " + pairs.length;
  $("#compare").href = pairLink(pairs[0]);
  const pairText = (p) =>
    normalize(
      [...p.terms, ...p.topic, ...p.examples.flat(), ...p.note].join(" "),
    );
  const pairNames = (p) => p.terms.join(" / ");
  let currentPair;
  const related = (v) => pairs.filter((p) => p.terms.includes(v.term));
  function links(v) {
    return (
      '<div class="related"><b>' +
      t("辨析", "Compare") +
      "</b>" +
      related(v)
        .map(
          (p) =>
            '<a href="' +
            pairLink(p) +
            '">' +
            esc(pairNames(p)) +
            " " +
            icon("arrow") +
            "</a>",
        )
        .join("") +
      "</div>"
    );
  }
  function drawPairs() {
    stop();
    const q = normalize($("#pairSearch").value);
    const choices = pairs.filter((p) => pairText(p).includes(q));
    $("#pairItems").innerHTML = choices
      .map(
        (p) =>
          '<a href="' +
          pairLink(p) +
          '" aria-current="' +
          (p === currentPair) +
          '">' +
          esc(pairNames(p)) +
          "<small>" +
          esc(local(p.topic)) +
          "</small></a>",
      )
      .join("");
    $("#pickPair").innerHTML = choices
      .map(
        (p) =>
          '<option value="' +
          p.id +
          '" ' +
          (p === currentPair ? "selected" : "") +
          ">" +
          esc(pairNames(p)) +
          "</option>",
      )
      .join("");
    $("#pickPair").hidden = !choices.length;
    const p = choices.includes(currentPair) ? currentPair : choices[0];
    const body = $("#difference");
    if (!p) {
      body.innerHTML =
        '<div class="empty">' +
        t(
          "没有匹配的对照，试试别的词。",
          "No matching pairs. Try another word.",
        ) +
        "</div>";
      return;
    }
    const n = choices.indexOf(p);
    const move = (step, title) =>
      choices[n + step]
        ? '<a href="' +
          pairLink(choices[n + step]) +
          '">' +
          (step < 0 ? icon("back") : "") +
          title +
          (step > 0 ? icon("arrow") : "") +
          "</a>"
        : "<span></span>";
    $("#language").href = "verbs.html?lang=" + (cn ? "en" : "zh") + pairLink(p);
    $("#pairItems a[href='" + pairLink(p) + "']").setAttribute(
      "aria-current",
      "true",
    );
    document.title = pairNames(p) + " · " + t("用法辨析", "Compare verbs");
    body.innerHTML =
      '<div class="row pair-heading"><h2>' +
      esc(local(p.topic)) +
      "</h2><b>" +
      (n + 1) +
      " / " +
      choices.length +
      "</b></div>" +
      '<div class="twins">' +
      p.examples
        .map(([en, zh], i) => {
          const v = terms.get(p.terms[i]);
          return (
            '<section><div class="row"><h3 lang="en">' +
            v.term +
            "</h3>" +
            audio(en, t("听例句", "Play example") + " · " + v.term) +
            "</div>" +
            '<p lang="en">' +
            esc(en) +
            '</p><p class="zh">' +
            esc(zh) +
            "</p>" +
            '<a href="#' +
            v.id +
            '">' +
            t("查看场景", "Explore uses") +
            " · " +
            v.uses.length +
            icon("arrow") +
            "</a></section>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="point"><b>' +
      icon("bulb") +
      t("用法区别", "Usage notes") +
      "</b><p>" +
      esc(local(p.note)) +
      "</p></div>" +
      '<nav class="pager">' +
      move(-1, t("上一组", "Previous")) +
      move(1, t("下一组", "Next")) +
      "</nav>";
  }
  function openPair(pair) {
    currentPair = pair;
    quiz = null;
    $("#test").hidden = $("#learn").hidden = $(".actions").hidden = true;
    $("#test").replaceChildren();
    $("#pairs").hidden = false;
    const key = normalize($("#pairSearch").value);
    if (!pairText(pair).includes(key)) $("#pairSearch").value = "";
    top();
    drawPairs();
    $('#pairItems [aria-current="true"]')?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  $("#exitPair").textContent = t("返回短语", "Back to verbs");
  $("#exitPair").onclick = () => {
    location.hash = selected
      ? verbLink(selected)
      : terms.get(currentPair.terms[0]).id;
  };
  $("#pairSearch").placeholder = t("查短语或场景", "Find a pair");
  $("#pairSearch").ariaLabel = $("#pairSearch").placeholder;
  $("#pairSearch").oninput = drawPairs;
  $("#pickPair").ariaLabel = t("选择对照", "Choose a pair");
  $("#pickPair").onchange = (e) => {
    location.hash = "compare/" + e.target.value;
  };
  $("#inFamily").onclick = () =>
    begin(
      items.filter(
        (x) => visible.includes(x.v) && (!filterSaved || saved.has(x.id)),
      ),
      "family",
    );

  function drawIndex() {
    const q = normalize($("#query").value);
    const hits = (v) => uses(v).filter((x) => searches.get(x).includes(q));
    visible = verbs.filter(
      (v) =>
        (!familySelect.value || headword(v) === familySelect.value) &&
        hits(v).length,
    );
    $("#inFamily").hidden = !familySelect.value || !visible.length;
    $("#inFamily").textContent =
      t("练这个家族", "Practice family") +
      " · " +
      visible.reduce((n, v) => n + uses(v).length, 0);
    if (!visible.includes(selected)) selected = visible[0];
    $("#matches").textContent = visible.length + t(" 个短语", " verbs");
    $("#jump").innerHTML = visible
      .map(
        (v) =>
          '<option value="' +
          v.id +
          '"' +
          (v === selected ? " selected" : "") +
          ">" +
          v.term +
          " · " +
          uses(v).length +
          "</option>",
      )
      .join("");
    $("#jump").hidden = !visible.length;
    $("#index").innerHTML = visible
      .map(
        (v) =>
          '<a href="' +
          verbLink(v) +
          '" ' +
          (selected === v ? 'aria-current="true"' : "") +
          "><span>" +
          v.term +
          (q && !v.term.includes(q)
            ? "<small>" + esc(local(hits(v)[0].meaning)) + "</small>"
            : "") +
          "</span><b>" +
          uses(v).length +
          "</b></a>",
      )
      .join("");
  }
  function conversation(x, translate = true) {
    return x.lines
      .map(
        ([en, zh], i) =>
          '<div class="line"><div><p lang="en">' +
          mark(en) +
          "</p>" +
          (translate ? '<p lang="zh-CN" class="zh">' + esc(zh) + "</p>" : "") +
          "</div>" +
          audio(en, t("朗读第", "Play line ") + (i + 1) + t("句", "")) +
          "</div>",
      )
      .join("");
  }
  function card(x) {
    return (
      '<article id="use-' +
      x.id +
      '"><a class="picture" href="panorama.html?lang=' +
      lang +
      "#" +
      x.scene.id +
      '" aria-label="' +
      esc(
        t("探索全景 · ", "Explore panorama · ") +
          local([x.scene.en, x.scene.zh]),
      ) +
      '"><img src="' +
      x.scene.thumb +
      '" alt="" width="448" height="224"><b>' +
      esc(local(x.setting || [x.scene.en, x.scene.zh])) +
      ' ↗</b></a><div class="words"><div class="row"><h3>' +
      esc(local(x.meaning)) +
      "</h3>" +
      saveButton(x) +
      "</div>" +
      (x.pattern
        ? '<small class="pattern">' + esc(x.pattern) + "</small>"
        : "") +
      conversation(x) +
      "</div></article>"
    );
  }
  function study() {
    stop();
    quiz = null;
    $("#test").replaceChildren();
    $("#test").hidden = true;
    $("#pairs").hidden = true;
    $("#learn").hidden = false;
    $(".actions").hidden = false;
    drawIndex();
    top();
    const root = $("#focus"),
      v = selected;
    if (!v) {
      root.innerHTML =
        '<div class="empty">' +
        (filterSaved && !saved.size
          ? t(
              "点对话卡上的书签，单独收藏这个用法。",
              "Use the bookmark on a card to save a use.",
            )
          : t(
              "没有匹配项，试试其他短语或场景。",
              "No matches. Try another word or setting.",
            )) +
        '<button data-do="clear">' +
        t("查看全部", "Show all") +
        "</button></div>";
      return;
    }
    document.title = v.term + " · " + $("h1").textContent;
    const cards = uses(v),
      pos = visible.indexOf(v);
    const q = normalize($("#query").value);
    const target = byId.get(location.hash.slice(1));
    const score = (x) =>
      q ? Number(searches.get(x).includes(q)) : Number(target === x);
    cards.sort((a, b) => score(b) - score(a));
    const nav = (step, ico) => {
      const next = visible[pos + step];
      return next
        ? '<a href="' +
            verbLink(next) +
            '" aria-label="' +
            esc(next.term) +
            '">' +
            (step < 0 ? icon(ico) : "") +
            next.term +
            (step > 0 ? icon(ico) : "") +
            "</a>"
        : "<span></span>";
    };
    root.innerHTML =
      '<div class="head"><div class="name"><h2>' +
      v.term +
      "</h2>" +
      audio(v.term, t("朗读短语", "Play verb")) +
      '<span id="ipa">' +
      ipa(v) +
      '</span></div><button class="primary" data-do="practice">' +
      icon("play") +
      t("练这个短语", "Practice this verb") +
      '</button></div><p class="rule">' +
      icon("bulb") +
      "<span>" +
      esc(local(v.rule)) +
      "</span></p>" +
      links(v) +
      '<div class="grid">' +
      cards.map(card).join("") +
      '</div><nav class="pager">' +
      nav(-1, "back") +
      nav(1, "arrow") +
      "</nav>";
  }
  function navigate() {
    const route = location.hash.slice(1).split("/");
    if (route[0] === "compare") {
      return openPair(
        pairs.find((p) => p.id === route.slice(1).join("/")) || pairs[0],
      );
    }
    if (currentPair) {
      currentPair = null;
      filterSaved = false;
      $("#query").value = "";
      $("#pairSearch").value = "";
    }
    const family =
      route[0] === "family" && groups.includes(route[1]) ? route[1] : "";
    if (familySelect.value !== family) {
      $("#query").value = "";
      filterSaved = false;
    }
    familySelect.value = family;
    selected =
      verbs.find((v) => v.id === (family ? route[2] : route[0])) ||
      verbs.find((v) => headword(v) === family) ||
      verbs[0];
    study();
    $("#index a[aria-current]")?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", navigate);
  $("#learn").addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (link && link.hash === location.hash) navigate();
  });
  $("#query").oninput = study;
  $("#saved").onclick = () => {
    filterSaved = !filterSaved;
    familySelect.value = "";
    $("#query").value = "";
    study();
  };
  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function begin(pool, source) {
    if (!pool.length) return;
    const queue = shuffle(pool).slice(0, source === "mixed" ? 10 : pool.length);
    quiz = {
      queue,
      source,
      index: 0,
      score: 0,
      mode: Object.hasOwn(modes, read("mode")) ? read("mode") : "read",
      wrong: [],
    };
    document.title =
      t("短语动词练习", "Phrasal verb practice") + " · How Do You Say It?";
    $("#learn").hidden = true;
    $("#test").hidden = false;
    $(".actions").hidden = true;
    nextQuestion();
  }
  function nextQuestion() {
    stop();
    const x = quiz.queue[quiz.index];
    quiz.x = x;
    quiz.done = false;
    const peers = items.filter((y) => y.v === x.v && x !== y);
    quiz.options = shuffle([x, ...shuffle(peers).slice(0, 3)]);
    quiz.line = x.lines.find(([s]) => s.includes("*"))[0];
    quiz.answer = quiz.line
      .split("*")
      .filter((s, i) => i % 2)
      .join(" ");
    drawQuestion();
    window.scrollTo(0, 0);
  }
  const modes = {
    read: t("看句辨义", "Read"),
    listen: t("听音辨义", "Listen"),
    spell: t("听写短语", "Dictation"),
  };
  function drawQuestion() {
    const { x, mode, options } = quiz;
    const prompt =
      mode === "spell"
        ? t(
            "听完整对话，按原句形式填入高亮空缺。只写缺少的词。",
            "Listen and type only the missing words in the form you hear.",
          )
        : t(
            "这段对话中的短语表达什么意思？",
            "What does the phrasal verb mean here?",
          );
    const masked = x.lines
      .map(
        ([s]) =>
          '<p lang="en">' +
          esc(s).replace(/\*[^*]+\*/g, "<mark>_____</mark>") +
          "</p>",
      )
      .join("");
    const optionsHTML = options
      .map(
        (y, i) =>
          '<button data-choice="' +
          i +
          '"><b>' +
          String.fromCharCode(65 + i) +
          "</b>" +
          esc(local(y.meaning)) +
          "</button>",
      )
      .join("");
    $("#test").innerHTML =
      '<nav class="quizbar"><button data-do="exit">' +
      icon("back") +
      t("返回对照", "Back to cards") +
      "</button><strong>" +
      (quiz.index + 1) +
      " / " +
      quiz.queue.length +
      "</strong></nav>" +
      '<div class="modes">' +
      Object.keys(modes)
        .map(
          (k) =>
            '<button aria-pressed="' +
            (mode === k) +
            '" data-mode="' +
            k +
            '">' +
            modes[k] +
            "</button>",
        )
        .join("") +
      "</div>" +
      '<div class="exercise"><div class="question"><img width="448" height="224" alt="" src="' +
      x.scene.thumb +
      '"><div><b>' +
      esc(local(x.setting || [x.scene.en, x.scene.zh])) +
      "</b>" +
      (mode === "read"
        ? conversation(x, false)
        : mode === "spell"
          ? masked
          : "") +
      '<button class="listen" data-speak="' +
      esc(x.lines.map((l) => plain(l[0])).join(" ")) +
      '">' +
      icon("sound") +
      t("听完整对话", "Play exchange") +
      "</button></div></div>" +
      "<h3>" +
      prompt +
      "</h3>" +
      (mode === "spell"
        ? '<form><input id="answer" aria-label="' +
          t("听写答案", "Your answer") +
          '" autocomplete="off" autocapitalize="none" spellcheck="false" required><button class="primary">' +
          t("核对", "Check") +
          "</button></form>"
        : '<div class="choices">' + optionsHTML + "</div>") +
      '<button class="skip" data-do="skip">' +
      t("没想起来，看解析", "Show answer") +
      '</button><div id="result" aria-live="polite"></div></div>';
    if (mode === "spell")
      $("#test form").onsubmit = (e) => {
        e.preventDefault();
        if ($("#answer").value.trim())
          grade(normalize($("#answer").value) === normalize(quiz.answer));
      };
    if (mode !== "read") speak($(".listen"));
  }
  function grade(ok) {
    if (!quiz || quiz.done) return;
    stop();
    quiz.done = true;
    const x = quiz.x;
    if (ok) {
      quiz.score++;
      missed.delete(x.id);
    } else {
      quiz.wrong.push(x);
      missed.add(x.id);
    }
    persist("missed", missed);
    $("#test")
      .querySelectorAll("[data-choice],[data-mode],form button,form input")
      .forEach((b) => (b.disabled = true));
    const correct = $('[data-choice="' + quiz.options.indexOf(x) + '"]');
    if (correct) correct.classList.add("correct");
    $(".skip").hidden = true;
    $("#result").innerHTML =
      '<div class="row"><strong class="' +
      (ok ? "ok" : "repeat") +
      '">' +
      (ok ? t("答对了", "Correct") : t("已加入错题", "Added to review")) +
      " · " +
      esc(quiz.answer) +
      " · " +
      esc(local(x.meaning)) +
      "</strong>" +
      saveButton(x) +
      "</div>" +
      conversation(x) +
      '<p class="rule">' +
      icon("bulb") +
      "<span>" +
      esc(local(x.v.rule)) +
      "</span></p>" +
      '<button class="primary" data-do="next">' +
      (quiz.index + 1 < quiz.queue.length
        ? t("下一题", "Next")
        : t("看本轮结果", "Show results")) +
      icon("arrow") +
      "</button>";
    $("#result button.primary").focus({ preventScroll: true });
    $("#result").scrollIntoView({ block: "nearest" });
  }
  function advance() {
    stop();
    if (++quiz.index < quiz.queue.length) return nextQuestion();
    const { wrong, queue, score } = quiz;
    $("#test").innerHTML =
      '<div class="finish"><h2>' +
      t("本轮答对 ", "Correct ") +
      score +
      " / " +
      queue.length +
      "</h2><p>" +
      t(
        "重新答对后，对应的用法会从错题中移除。",
        "Answer correctly to clear a use from review.",
      ) +
      '</p><div class="row"><button data-do="exit">' +
      t("返回对照", "Back to cards") +
      "</button>" +
      (wrong.length
        ? '<button data-do="retry">' +
          t("重练错题", "Retry missed") +
          "</button>"
        : "") +
      '<button class="primary" data-do="mix">' +
      t("再来十题", "Mix ten more") +
      "</button></div></div>";
    window.scrollTo(0, 0);
  }
  const actions = {
    practice: () => begin(uses(selected), "selected"),
    exit: () => {
      study();
      window.scrollTo(0, 0);
    },
    mix: () => begin(items, "mixed"),
    retry: () => begin(quiz.wrong, "review"),
    skip: () => grade(false),
    next: advance,
    clear: () => {
      filterSaved = false;
      familySelect.value = "";
      $("#query").value = "";
      study();
    },
  };
  $("#mix").onclick = actions.mix;
  $("#review").onclick = () =>
    begin(
      items.filter((x) => missed.has(x.id)),
      "review",
    );
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.speak) return speak(b);
    if (d.save) {
      saved.has(d.save) ? saved.delete(d.save) : saved.add(d.save);
      persist("saved", saved);
      b.setAttribute("aria-pressed", saved.has(d.save));
      top();
      if (!quiz && filterSaved) study();
    }
    if (d.do) actions[d.do]();
    if (d.mode && !quiz.done) {
      stop();
      quiz.mode = d.mode;
      store("mode", d.mode);
      drawQuestion();
    }
    if (d.choice !== undefined) {
      b.classList.add("picked");
      grade(quiz.options[Number(d.choice)] === quiz.x);
    }
  });
  navigate();
})();
