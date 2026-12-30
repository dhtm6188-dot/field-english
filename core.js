(() => {
  "use strict";
  // Both courses use the same paired examples, voice controls and review queue.
  const prep = typeof prepositionCourse === "function";
  const kit = practiceKit(
    prep ? "field-english.prepositions." : "field-english.core.",
  );
  const course = prep ? prepositionCourse(kit) : null;
  const topics = course?.topics ?? coreVerbs;
  const start = prep ? "through" : "get";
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
  } = kit;
  const title =
    course?.title ??
    t("美国人最常用的那些万能小词", "Everyday verbs in American English");
  const groups = new Map(topics.map((v) => [v.id, v]));
  const clean = (s) => normalize(plain(s)).replace(/['.…?!]/g, "");
  const pairs = topics.flatMap((v) => v.pairs.map((pair) => ({ ...pair, v })));
  const cards = pairs.flatMap((pair) =>
    pair.examples.map((e, i) => {
      const place = scenes.get(e.scene);
      return {
        ...e,
        pair,
        place,
        other: pair.examples[1 - i],
        key: pair.id + "/" + e.scene,
        search: clean(
          [
            pair.v.id,
            ...(e.anchor || []),
            place.zh,
            place.en,
            ...e.lead,
            ...e.line,
            ...e.meaning,
          ].join(" "),
        ),
      };
    }),
  );
  const byKey = new Map(cards.map((c) => [c.key, c]));
  const saved = readSet("saved", byKey),
    missed = readSet("missed", byKey);
  let active,
    scope,
    visible = [],
    filtered = [],
    focusKey,
    onlySaved = false,
    blind = false,
    quiz;
  const text = (id, s) => ($(id).textContent = s);
  document.documentElement.lang = t("zh-CN", "en");
  text("h1", title);
  text(
    "#summary",
    course?.summary ??
      t(
        "12 个动词 · 100 组用法对照 · 200 段生活对话",
        "12 verbs · 100 paired uses · 200 everyday conversations",
      ),
  );
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = (prep ? "core.html?lang=" : "verbs.html?lang=") + lang;
  text(
    "#talk",
    prep ? t("万能小词", "Everyday verbs") : t("短语动词", "Phrasal verbs"),
  );
  text("#language", t("English", "中文"));
  text("#reset", t("重置", "Reset"));
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").ariaLabel = $("#query").placeholder =
    course?.search ??
    t(
      "跨动词搜索搭配、中文意思或场景",
      "Search all verbs, meanings or settings",
    );
  $("#verbs").ariaLabel = prep
    ? t("选择介词", "Prepositions")
    : t("选择动词", "Choose a verb");
  $("#picker").ariaLabel = $("#directory").ariaLabel = t(
    "用法对照",
    "Compare uses",
  );
  const ipa = (v) => "/" + v.ipa[kit.uk ? 1 : 0] + "/";
  setupVoice(() => {
    if ($("#ipa")) {
      text("#ipa", ipa(active.v));
      if (!prep) $(".forms").outerHTML = forms(active.v);
    }
  });
  const picture =
    course?.image ??
    ((c, exam = false) => {
      const inner = `<img width="448" height="224" alt="" src="${c.place.thumb}"><b>${esc(c.place[lang])}${exam ? "" : " ↗"}</b>`;
      return exam
        ? `<div class="picture">${inner}</div>`
        : `<a class="picture" href="panorama.html?lang=${lang}#${c.scene}">${inner}</a>`;
    });
  const save = (c) =>
    `<button class="bookmark" data-save="${c.key}" aria-pressed="${saved.has(c.key)}" aria-label="${t("收藏", "Save")} · ${esc(c.place[lang])}">${icon("book")}</button>`;
  const line = (who, [en, zh], show = true) =>
    `<div class="turn ${who === "B" ? "target" : ""}"><b>${who}</b><div><p lang="en">${mark(en)}</p>${cn && show ? `<p lang="zh-CN">${esc(zh)}</p>` : ""}</div>${audio(en, t("朗读 ", "Play ") + plain(en))}</div>`;
  const note = (pair) =>
    `<div class="tip">${icon("bulb")}<p>${esc(local(pair.note))}</p></div>`;
  const uncover = (label) =>
    `<button data-reveal class="uncover">${icon("bulb")}${label}</button>`;
  const meaning = (c) =>
    `<div class="gloss"><strong lang="en">${esc(c.meaning[0])}</strong>${cn ? `<span>${esc(c.meaning[1])}</span>` : ""}</div>`;
  const panel = (
    c,
  ) => `<article class="sample" data-key="${c.key}">${picture(c)}
<div class="inside">${line("A", c.lead)}${line("B", c.line, !blind)}
${blind ? uncover(t("揭晓用法", "Show meaning")) : ""}
<div ${blind ? "hidden" : ""}>${blind && cn ? `<p class="translation">${esc(c.line[1])}</p>` : ""}${meaning(c)}</div></div>
<div class="controls"><button data-play>${icon("play")}${t("连听对话", "Play exchange")}</button>${save(c)}</div></article>`;
  const forms = (v) => {
    const labels = [
      t("过去式", "Past"),
      t("过去分词", "Past participle"),
      t("第三人称单数", "Third person"),
      t("现在分词", "-ing form"),
    ];
    const list = v.forms.slice();
    if (v.id === "get" && kit.uk) list[1] = "got";
    return `<div class="forms">${list.map((s, i) => `<button data-speak="${s}"><small>${labels[i]}</small><b lang="en">${s}</b></button>`).join("")}</div>`;
  };
  function contrast(v) {
    const x = v.contrast;
    const other = groups.get(x.other);
    return `<details class="compare"><summary>${t("换个动词", "Compare verbs")} · ${v.id} / ${other.id}</summary>
<div class="twocases">${line("1", x.first)}${line("2", x.second)}</div>
<p>${esc(local(x.note))}</p><a href="#${other.id}">${t("去学 ", "Explore ")}${other.id} →</a></details>`;
  }
  function actions() {
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", onlySaved);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
    $("#blind").textContent = blind
      ? t("显示讲解", "Show notes")
      : t("先猜词义", "Hide meanings");
    $("#blind").setAttribute("aria-pressed", blind);
    $("#mix").innerHTML =
      icon("play") +
      (onlySaved
        ? t("练收藏", "Practice saved")
        : $("#query").value
          ? t("练搜索结果", "Practice results")
          : t("混合练习", "Mix ten"));
    $("#mix").disabled = !filtered.length;
  }
  const pairTitle = (p) =>
    p.examples.map((e) => e.line[0].split("*")[1]).join(" / ");
  function browse() {
    stop();
    quiz = null;
    $("#session").hidden = true;
    $("#session").replaceChildren();
    $("#study").hidden = $(".actions").hidden = false;
    const q = clean($("#query").value);
    filtered = cards.filter(
      (c) =>
        (!scope || scope === c.pair.v) &&
        (!q || c.search.includes(q)) &&
        (!onlySaved || saved.has(c.key)),
    );
    visible = [...new Set(filtered.map((c) => c.pair))];
    if (!visible.includes(active)) active = visible[0];
    actions();
    const p = active,
      i = visible.indexOf(p);
    document.title = (p ? p.v.id + " · " : "") + title;
    $("#language").href =
      (prep ? "prepositions.html?lang=" : "core.html?lang=") +
      (cn ? "en" : "zh") +
      (p ? "#" + (focusKey || p.id) : "");
    $("#verbs").innerHTML = topics
      .map(
        (v) =>
          `<a href="#${v.id}" lang="en" ${v === scope ? 'aria-current="true"' : ""}>${v.id}</a>`,
      )
      .join("");
    text(
      "#found",
      visible.length +
        t(" 组对照 · ", " pairs · ") +
        filtered.length +
        t(" 段对话", " exchanges"),
    );
    $("#directory").innerHTML = visible
      .map(
        (v) =>
          `<a href="#${v.id}" ${p === v ? 'aria-current="true"' : ""}><span lang="en">${esc(v.examples[0].line[0].split("*")[1])}</span><small>${esc(blind || !cn ? v.examples[1].line[0].split("*")[1] : v.title)}</small></a>`,
      )
      .join("");
    $("#picker").innerHTML = visible
      .map(
        (v) =>
          `<option value="${v.id}" ${v === p ? "selected" : ""}>${esc(cn && !blind ? v.v.id + " · " + v.title : pairTitle(v))}</option>`,
      )
      .join("");
    $("#picker").hidden = !p;
    if (!p) {
      $("#panel").innerHTML =
        `<p class="empty">${onlySaved && !saved.size ? t("点对话下方的书签来收藏。", "Bookmark a conversation to save it.") : t("没有找到，请试试其他关键词。", "No matches. Try a different search.")}</p>`;
      return;
    }
    const v = p.v,
      both = cards.filter((c) => c.pair === p),
      priority = (c) => (c.key === focusKey ? 2 : Number(filtered.includes(c)));
    both.sort((a, b) => priority(b) - priority(a));
    const step = (d, k) =>
      visible[i + d]
        ? `<a href="#${visible[i + d].id}" aria-label="${d < 0 ? t("上一组", "Previous") : t("下一组", "Next")}">${icon(k)}</a>`
        : "<span></span>";
    $("#panel").innerHTML =
      `<div class="heading"><div class="word"><h2 lang="en">${v.id}</h2><span id="ipa">${ipa(v)}</span>${audio(v.id)}${prep ? course.compareWord(p) : ""}</div>
<nav class="stepper">${step(-1, "back")}<b>${i + 1} / ${visible.length}</b>${step(1, "arrow")}</nav>
<button class="primary" data-act="pair">${icon("play")}${t("练这两段", "Practice both")}</button></div>
${prep ? course.header(p) : forms(v)}
<div class="twocases">${both.map(panel).join("")}</div>
${blind ? uncover(t("对照讲解", "Compare uses")) : ""}<div ${blind ? "hidden" : ""}>${note(p)}${prep ? "" : contrast(v)}</div>
<div class="below"><button data-act="verb">${icon("play")}${t("专项练习 · ", "Practice ")}${v.id} · ${v.pairs.length * 2}</button>
${!prep && v.id !== "leave" ? `<a href="verbs.html?lang=${lang}#family/${v.id}">${v.id} ${t("的短语动词", "phrasal verbs")} →</a>` : ""}</div>
<p class="foot">${course?.footer ?? t("点词形听发音。朗读使用设备语音。", "Tap a form to hear it. Playback uses your device's voice.")}${v.id === "get" ? t(" 美式英语常用 gotten 表示获得或变化，表示拥有的 have got 仍用 got。", " In US English, gotten is common for acquiring or becoming. For possession, have got keeps got.") : ""}</p>`;
  }
  function clear() {
    onlySaved = false;
    scope = null;
    focusKey = null;
    $("#query").value = "";
  }
  function route() {
    const id = location.hash.slice(1),
      hit = byKey.get(id),
      p = hit?.pair || pairs.find((x) => x.id === id);
    if (!p || hit || !visible.includes(p)) {
      clear();
      scope = p?.v || groups.get(id) || groups.get(start);
    }
    focusKey = hit?.key;
    active = p;
    browse();
    $("#directory [aria-current]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  function filter() {
    scope = null;
    active = null;
    focusKey = null;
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
    const was = onlySaved;
    clear();
    onlySaved = !was;
    if (onlySaved) filter();
    else home();
  };
  function home() {
    if (location.hash === "#" + start) route();
    else location.hash = start;
  }
  $("#reset").onclick = () => {
    blind = false;
    home();
  };
  $("#blind").onclick = () => {
    blind = !blind;
    browse();
  };
  $("#picker").onchange = (e) => (location.hash = e.target.value);
  $("#mix").onclick = () => (scope ? begin(cards, 10) : begin(filtered));
  $("#review").onclick = () => begin(cards.filter((c) => missed.has(c.key)));
  course?.startUI(begin, cards);
  const modes = {
    ...(prep ? { entry: t("选介词", "Choose") } : {}),
    meaning: t("辨词义", "Meaning"),
    gap: prep ? t("填介词", "Fill in") : t("填动词", "Fill in"),
    line: t("选回应", "Reply"),
    own: t("自己说", "Your turn"),
  };
  function begin(list, count = list.length, mode = prep ? "entry" : "meaning") {
    if (!count) return;
    const queue = list.slice();
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    quiz = { queue: queue.slice(0, count), pos: 0, wrong: [], mode };
    $("#study").hidden = $(".actions").hidden = true;
    $("#session").hidden = false;
    document.title = title;
    question();
  }
  function missing(c) {
    const [before, phrase, after] = c.line[0].split("*");
    const i = phrase.indexOf(c.word);
    return `<div class="turn target"><b>B</b><div><p lang="en">${esc(before + phrase.slice(0, i))}<mark>_____</mark>${esc(phrase.slice(i + c.word.length) + after)}</p>${cn ? `<p lang="zh-CN">${esc(c.line[1])}</p>` : ""}</div></div>`;
  }
  function question() {
    stop();
    const { mode, pos, queue } = quiz,
      c = queue[pos];
    quiz.shown = quiz.done = false;
    quiz.c = c;
    quiz.options = Math.random() < 0.5 ? [c, c.other] : [c.other, c];
    const prompt = {
      entry: t(
        "结合情境选择示范句中的介词或介词短语。",
        "Which preposition or phrase fits the intended meaning?",
      ),
      meaning: t(
        "标出的搭配在这里是什么意思？",
        "What does the highlighted phrase mean here?",
      ),
      gap: prep
        ? t(
            "填入示范介词或介词短语。其他说法也可能成立。",
            "Supply the example preposition or phrase. Other readings may be possible.",
          )
        : t(
            "按示范补出一个动词，注意时态和词形。",
            "Supply the verb form used in the example.",
          ),
      line: t(
        "哪一句回应更符合这个场景？",
        "Which reply fits this setting better?",
      ),
      own:
        t("试着用 ", "Reply using ") +
        (prep ? c.word : c.pair.v.id) +
        t(" 接话，再对照示范。不录音。", " and compare. No recording."),
    }[mode];
    const turns =
      line("A", c.lead) +
      (mode === "gap" || mode === "entry"
        ? missing(c)
        : mode === "meaning"
          ? line("B", c.line, false)
          : "");
    let task = "";
    const cue =
      prep && (mode === "entry" || mode === "gap")
        ? t("用意 · ", "Clue · ") + esc(local(c.meaning))
        : "";
    if (mode === "gap") {
      task = `<details class="hint"><summary>${prep ? t("看两个备选项", "Show two options") : t("看动词原形", "Show base verb")}</summary><b lang="en">${prep ? quiz.options.map((o) => esc(o.word.toLowerCase())).join(" / ") : c.pair.v.id}</b></details><form><div class="row"><input id="attempt" lang="en" aria-label="${prompt}" required autocomplete="off" autocapitalize="off" spellcheck="false"><button class="primary">${t("核对", "Check")}</button></div></form>`;
    } else if (mode !== "own") {
      task = `<div class="answers">${quiz.options.map((o, i) => `<button data-choice="${i}"><b>${i + 1}</b>${esc(mode === "entry" ? o.word.toLowerCase() : mode === "meaning" ? local(o.meaning) : plain(o.line[0]))}</button>`).join("")}</div>`;
    }
    $("#session").innerHTML =
      `<div class="quizbar"><button data-act="exit">${icon("back")}${t("返回学习", "Back")}</button><b>${pos + 1} / ${queue.length}</b></div>
<div class="modes">${Object.entries(modes)
        .map(
          ([k, v]) =>
            `<button data-mode="${k}" aria-pressed="${k === mode}">${v}</button>`,
        )
        .join("")}</div>
<article><div class="situation">${picture(c, true)}<div>${turns}</div></div>
<div id="task"><p>${prompt}</p>${cue ? `<small class="cue">${cue}</small>` : ""}${task}<button class="reveal" data-act="reveal">${t("看参考和讲解", "Show example")}</button></div><div id="result" aria-live="polite"></div></article>`;
    if (mode === "gap")
      $("#attempt").form.onsubmit = (e) => {
        e.preventDefault();
        const answer = $("#attempt").value.trim();
        if (answer) reveal(answer);
      };
    window.scrollTo(0, 0);
  }
  function reveal(pick) {
    if (quiz.shown) return;
    stop();
    quiz.shown = true;
    const { c, mode } = quiz;
    $("#task").hidden = true;
    $("#session .situation").hidden = true;
    for (const b of document.querySelectorAll("[data-mode]")) b.disabled = true;
    const scored = pick !== undefined,
      correct =
        mode === "gap"
          ? scored && normalize(pick) === normalize(c.word)
          : pick === c;
    let feedback = "";
    if (scored && !correct) {
      const message =
        mode === "entry"
          ? t("示范选用 ", "The example uses ") +
            c.word.toLowerCase() +
            " · " +
            local(c.meaning)
          : mode === "gap"
            ? t("你填的是 ", "You wrote ") +
              pick +
              t("，示范用的是 ", ". The example uses ") +
              c.word
            : t("这个选项对应另一处场景 · ", "That option belongs to ") +
              scenes.get(pick.scene)[lang];
      feedback = `<p class="foot">${esc(message)}</p>`;
    }
    $("#result").innerHTML =
      `<div class="row"><b>${esc(c.place[lang])} · ${!scored ? t("参考用法", "Example") : correct ? t("答对了", "Correct") : t("再看一下上下文", "Check the context")}</b>${save(c)}</div>${feedback}
${line("A", c.lead)}${line("B", c.line)}${meaning(c)}${note(c.pair)}
<div id="rating" class="row"><button data-act="retry">${t("再练", "Review")}</button><button class="primary" data-act="got">${t("掌握了", "Got it")}</button></div>`;
    if (scored) grade(correct);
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
    verb: () => begin(cards.filter((c) => c.pair.v === active.v)),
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
