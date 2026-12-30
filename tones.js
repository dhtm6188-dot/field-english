(() => {
  "use strict";
  const replies = document.body.classList.contains("replies");
  const groups = replies ? replyGroups : toneGroups;
  const phraseTitle = (p) => (replies ? p.en : p.zh);
  const kit = practiceKit(
    replies ? "field-english.replies." : "field-english.tones.",
  );
  const {
    $,
    cn,
    lang,
    t,
    local,
    esc,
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
  const chat = replies ? replyPractice(kit) : null;
  const phrases = groups.flatMap((group) =>
    group.phrases.map((p) => ({ ...p, group })),
  );
  const clean = (s) => normalize(s).replace(/[，。！？、,.!?…\s'“”‘’]/g, "");
  const all = phrases.flatMap((p) =>
    p.cases.map((c) => {
      const key = p.id + "/" + c.scene,
        scene = scenes.get(c.scene);
      const text = clean(
        [
          phraseTitle(p),
          ...(c.lead || []),
          ...c.context,
          ...c.line,
          ...c.reply,
          ...(c.shift ? [...c.shift.context, ...c.shift.line] : []),
          ...toneRoles[c.role],
          ...toneMoods[c.tone],
          scene.zh,
          scene.en,
          ...p.group.title,
        ].join(" "),
      );
      return { ...c, key, scene, p, text };
    }),
  );
  const byId = new Map(all.map((x) => [x.key, x]));
  const saved = readSet("saved", byId),
    missed = readSet("missed", byId);
  const title = replies
    ? t(
        "美国人真实聊天中的高频口头禅和接话方式",
        "Everyday American conversation",
      )
    : t("中国人天天说，却不知道英语怎么说的那些话", "One phrase, four ways");
  const forPhrase = (p) => all.filter((c) => c.p === p);
  const role = (c) => local(toneRoles[c.role]);
  const mood = (c) => local(toneMoods[c.tone]);
  const place = (c) => (cn ? c.scene.zh : c.scene.en);
  let active,
    focusKey = "",
    savedOnly = false,
    visible = [],
    hits = [],
    session = null;
  const opt = (id, label) =>
    '<option value="' + id + '">' + esc(label) + "</option>";
  function select(id, label, entries) {
    const el = $(id);
    el.ariaLabel = label;
    el.innerHTML =
      opt("", label) + entries.map(([key, txt]) => opt(key, txt)).join("");
    el.onchange = filter;
  }
  document.documentElement.lang = t("zh-CN", "en");
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").textContent = replies
    ? t("一句四说", "One phrase, four ways")
    : t("生活英语辨析", "Everyday English");
  $("#talk").href = (replies ? "tones" : "everyday") + ".html?lang=" + lang;
  $("h1").textContent = title;
  if (cn && !replies)
    $("h1").innerHTML = "中国人天天说，<wbr>却不知道英语怎么说的那些话";
  if (cn && replies)
    $("h1").innerHTML = "美国人真实聊天中的<wbr>高频口头禅和接话方式";
  $("#summary").textContent =
    phrases.length +
    (replies
      ? t(" 个表达", " expressions")
      : t(" 句中文", " Chinese phrases")) +
    " · " +
    all.length +
    t(" 组对话", " exchanges") +
    " · " +
    (replies
      ? replyComparisons.length + t(" 组辨析", " comparisons")
      : t("换个场合，换种说法", "Choose words to fit the situation"));
  $("#language").textContent = t("English", "中文");
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").placeholder = t("搜中文、英文或场景", "Find a phrase or scene");
  $("#query").ariaLabel = $("#query").placeholder;
  $("#directory").ariaLabel = $("#picker").ariaLabel = t(
    "选择一句话",
    "Select a phrase",
  );
  $("#query").oninput = filter;
  select(
    "#group",
    t("全部主题", "All topics"),
    groups.map((g) => [g.id, local(g.title)]),
  );
  select(
    "#person",
    replies ? t("对话对象", "Partner") : t("对谁说", "Listener"),
    Object.entries(toneRoles)
      .filter(([id]) => all.some((c) => c.role === id))
      .map(([id, v]) => [id, local(v)]),
  );
  select(
    "#mood",
    t("全部语气", "All tones"),
    Object.entries(toneMoods)
      .filter(([id]) => all.some((c) => c.tone === id))
      .map(([id, v]) => [id, local(v)]),
  );
  $("#reset").textContent = t("重置", "Reset");
  setupVoice();
  function counts() {
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", savedOnly);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
    $("#mix").innerHTML =
      icon("play") +
      (savedOnly
        ? t("练收藏", "Practice")
        : hits.length < all.length
          ? t("练筛选结果", "Practice set")
          : t("混合练习", "Mix ten"));
    $("#mix").disabled = !hits.length;
  }
  function bookmark(c) {
    return (
      '<button class="bookmark" data-save="' +
      c.key +
      '" aria-label="' +
      esc(t("收藏", "Save") + " · " + c.line[0]) +
      '" aria-pressed="' +
      saved.has(c.key) +
      '">' +
      icon("book") +
      "</button>"
    );
  }
  function setting(c) {
    return (
      '<div class="situation"><a class="picture" href="panorama.html?lang=' +
      lang +
      "#" +
      c.scene.id +
      '" aria-label="' +
      esc(t("打开全景", "Explore") + " · " + place(c)) +
      '"><img width="448" height="224" alt="" src="' +
      c.scene.thumb +
      '"><b>' +
      esc(place(c)) +
      ' ↗</b></a><div><div class="tags"><strong>' +
      esc(role(c)) +
      "</strong><span>" +
      esc(mood(c)) +
      "</span></div><p>" +
      esc(local(c.context)) +
      "</p></div></div>"
    );
  }
  function variation(c) {
    if (!c.shift) return "";
    const { context, line } = c.shift;
    const query = clean($("#query").value);
    const expanded =
      !session &&
      (focusKey === c.key ||
        (query && clean([...context, ...line].join(" ")).includes(query)));
    return (
      '<details class="variation"' +
      (expanded ? " open" : "") +
      "><summary>" +
      t("换种语气", "Change the tone") +
      " · " +
      esc(local(context)) +
      "</summary>" +
      '<div class="row"><div><p lang="en">' +
      esc(line[0]) +
      '</p><p class="zh" lang="zh-CN">' +
      esc(line[1]) +
      "</p></div>" +
      audio(line[0], t("听另一种说法", "Play alternative")) +
      "</div></details>"
    );
  }
  function exchange(c) {
    return (
      '<div class="speech"><div><p lang="en">' +
      esc(c.line[0]) +
      '</p><p class="zh" lang="zh-CN">' +
      esc(c.line[1]) +
      "</p></div>" +
      audio(c.line[0], t("听说法", "Play example") + " · " + c.line[0]) +
      bookmark(c) +
      "</div>" +
      '<div class="response"><div><b>' +
      t("对方可能会说", "Possible reply") +
      '</b><p lang="en">' +
      esc(c.reply[0]) +
      '</p><p class="zh" lang="zh-CN">' +
      esc(c.reply[1]) +
      "</p></div>" +
      audio(c.reply[0], t("听接话", "Play reply") + " · " + c.reply[0]) +
      "</div>" +
      variation(c)
    );
  }
  const tip = (p) =>
    '<div class="rule">' +
    icon("bulb") +
    "<span>" +
    esc(local(p.note)) +
    "</span></div>";
  function matching() {
    const q = clean($("#query").value).replace(
      /(用英语|用英文|英语|英文)?怎么(说|讲)$/,
      "",
    );
    const group = $("#group").value,
      person = $("#person").value,
      tone = $("#mood").value;
    hits = all.filter(
      (c) =>
        (!savedOnly || saved.has(c.key)) &&
        (!group || group === c.p.group.id) &&
        (!person || person === c.role) &&
        (!tone || tone === c.tone) &&
        (!q || c.text.includes(q)),
    );
    visible = [...new Set(hits.map((c) => c.p))];
  }
  function render() {
    stop();
    session = null;
    $("#session").hidden = true;
    $("#session").replaceChildren();
    $("#catalog").hidden = $(".actions").hidden = false;
    counts();
    const panel = $("#panel");
    $("#language").href =
      (replies ? "replies" : "tones") +
      ".html?lang=" +
      (cn ? "en" : "zh") +
      (active ? "#" + (focusKey || active.id) : "");
    document.title = (active ? phraseTitle(active) + " · " : "") + title;
    $("#found").textContent =
      visible.length +
      (replies ? t(" 个表达", " expressions") : t(" 句中文", " phrases")) +
      " · " +
      hits.length +
      t(" 个情境", " situations");
    $("#picker").hidden = !visible.length;
    $("#picker").innerHTML = visible
      .map((p) => opt(p.id, phraseTitle(p)))
      .join("");
    $("#directory").innerHTML = visible
      .map(
        (p) =>
          '<a href="#' +
          p.id +
          '"' +
          (p === active ? ' aria-current="true"' : "") +
          '><span lang="' +
          (replies ? "en" : "zh-CN") +
          '">' +
          esc(phraseTitle(p)) +
          "</span><small>" +
          esc(local(p.group.title)) +
          "</small></a>",
      )
      .join("");
    if (!active) {
      panel.innerHTML =
        '<div class="empty">' +
        (savedOnly && !saved.size
          ? t(
              "点英文旁的书签，收藏某一种说法。",
              "Bookmark an example to save it.",
            )
          : t(
              "没找到，换个词或重置筛选试试。",
              "No matches. Try another phrase or reset the filters.",
            )) +
        "</div>";
      return;
    }
    $("#picker").value = active.id;
    const pos = visible.indexOf(active);
    const move = (d, name) =>
      visible[pos + d]
        ? '<a href="#' +
          visible[pos + d].id +
          '" aria-label="' +
          esc(phraseTitle(visible[pos + d])) +
          '">' +
          icon(name) +
          "</a>"
        : "<span></span>";
    const cards = forPhrase(active);
    const targeted = !!focusKey || cards.some((c) => !hits.includes(c));
    const match = (c) => (focusKey ? c.key === focusKey : hits.includes(c));
    cards.sort((a, b) => Number(match(b)) - Number(match(a)));
    panel.innerHTML =
      '<div class="head"><h2 lang="' +
      (replies ? "en" : "zh-CN") +
      '">' +
      esc(phraseTitle(active)) +
      (replies
        ? audio(active.en, t("单独听这个表达", "Play this expression"))
        : "") +
      '</h2><div class="row"><nav class="stepper">' +
      move(-1, "back") +
      "<b>" +
      (pos + 1) +
      " / " +
      visible.length +
      "</b>" +
      move(1, "arrow") +
      '</nav><button class="primary" data-act="practice">' +
      icon("play") +
      (replies
        ? t("练这三段对话", "Practice these three")
        : t("练这四种说法", "Practice all four")) +
      "</button></div></div>" +
      tip(active) +
      (targeted
        ? '<p class="scope">' +
          t(
            "匹配的情境排在前面，另外的说法留作对照。",
            "Matching situations come first. Compare them with the other uses.",
          ) +
          "</p>"
        : "") +
      '<div class="cases">' +
      cards
        .map(
          (c) =>
            '<article data-key="' +
            c.key +
            '" class="' +
            (targeted && match(c) ? "matched" : "") +
            '">' +
            setting(c) +
            (replies ? chat.exchange(c, bookmark) : exchange(c)) +
            "</article>",
        )
        .join("") +
      "</div>" +
      (replies ? chat.compare(active) : "") +
      '<div class="foot">' +
      t(
        replies
          ? "参考接话不止一种。设备朗读用于示范发音，理解语气还要结合上下文。"
          : "语气标签描述说话人的意图。设备朗读用于示范发音。",
        replies
          ? "Other replies may fit. Listen for pronunciation and use the context to infer intent."
          : "Tone labels describe intent. Device voices demonstrate pronunciation.",
      ) +
      "</div>";
  }
  function reset() {
    savedOnly = false;
    for (const k of ["#group", "#person", "#mood", "#query"]) $(k).value = "";
  }
  function filter() {
    matching();
    focusKey = "";
    active = visible.includes(active) ? active : visible[0];
    render();
    const hash = active ? "#" + active.id : "";
    if (location.hash !== hash)
      try {
        history.replaceState(
          null,
          "",
          location.pathname + location.search + hash,
        );
      } catch {}
  }
  function route() {
    const token = location.hash.slice(1),
      exact = byId.get(token),
      target = exact?.p || phrases.find((p) => p.id === token) || phrases[0];
    if (!visible.includes(target) || exact) {
      reset();
      matching();
    }
    active = target;
    focusKey = exact?.key || "";
    render();
    $("#directory [aria-current]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  $("#reset").onclick = () => {
    reset();
    active = null;
    filter();
  };
  $("#picker").onchange = (e) => (location.hash = e.target.value);
  $("#saved").onclick = () => {
    const was = savedOnly;
    reset();
    savedOnly = !was;
    filter();
  };
  $("#mix").onclick = () =>
    hits.length < all.length ? begin(hits) : begin(all, 10);
  $("#review").onclick = () => begin(all.filter((c) => missed.has(c.key)));
  function shuffle(a) {
    const b = [...a];
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  }
  const modes = replies
    ? chat.modes
    : {
        choose: t("看场合选句", "Choose a line"),
        listen: t("听句猜场合", "Listen"),
        recall: t("先自己说", "Say it first"),
      };
  function begin(pool, count = pool.length) {
    if (!pool.length) return;
    session = {
      queue: shuffle(pool).slice(0, count),
      index: 0,
      wrong: [],
      mode: "choose",
    };
    $("#catalog").hidden = $(".actions").hidden = true;
    $("#session").hidden = false;
    document.title = title;
    nextCase();
  }
  function nextCase() {
    const s = session;
    s.target = s.queue[s.index];
    s.options = shuffle(forPhrase(s.target.p));
    s.done = false;
    question();
  }
  function question() {
    stop();
    if (replies) return chat.question(session);
    const { queue, index, target: c, mode, options } = session;
    const listen = mode === "listen";
    const prompt = listen
      ? t(
          "听这句英语。下面哪个情境最吻合？",
          "Listen. Which situation fits best?",
        )
      : mode === "choose"
        ? t(
            "按眼前的关系和语气，选最贴切的一句。",
            "Which wording fits this person and tone best?",
          )
        : t(
            "先试着用英语说，再看一种参考回答。",
            "Say it in English, then compare your wording.",
          );
    $("#session").innerHTML =
      '<div class="quizbar"><button data-act="exit">' +
      icon("back") +
      t("返回对照", "Back to phrases") +
      "</button><b>" +
      (index + 1) +
      " / " +
      queue.length +
      "</b></div>" +
      '<div class="modes">' +
      Object.entries(modes)
        .map(
          ([k, v]) =>
            '<button data-mode="' +
            k +
            '" aria-pressed="' +
            (k === mode) +
            '">' +
            v +
            "</button>",
        )
        .join("") +
      "</div>" +
      '<article><h2 lang="zh-CN">' +
      esc(c.p.zh) +
      '</h2><div id="task"><p>' +
      prompt +
      "</p>" +
      (listen
        ? '<button class="hear" data-speak="' +
          esc(c.line[0]) +
          '">' +
          icon("sound") +
          t("再听一次", "Play again") +
          "</button><details><summary>" +
          t("看原句", "Show transcript") +
          '</summary><p lang="en">' +
          esc(c.line[0]) +
          "</p></details>"
        : setting(c)) +
      (mode === "recall"
        ? ""
        : '<div class="answers">' +
          options
            .map(
              (v, i) =>
                '<button data-option="' +
                i +
                '"><b>' +
                "ABCD"[i] +
                "</b><span>" +
                (listen
                  ? "<strong>" +
                    esc(role(v)) +
                    " · " +
                    esc(mood(v)) +
                    "</strong>" +
                    esc(local(v.context))
                  : esc(v.line[0])) +
                "</span></button>",
            )
            .join("") +
          "</div>") +
      '<button class="reveal" data-act="show">' +
      t("看参考回答", "Show example") +
      '</button></div><div id="feedback" aria-live="polite"></div></article>';
    window.scrollTo(0, 0);
    if (listen) speak($(".hear"));
  }
  function grade(ok) {
    const s = session,
      c = s.target;
    if (s.done) return;
    s.done = true;
    if (ok) missed.delete(c.key);
    else {
      missed.add(c.key);
      s.wrong.push(c);
    }
    persist("missed", missed);
    $("#rating").innerHTML =
      "<strong>" +
      (ok ? t("已掌握", "Got it") : t("已加入错题", "Saved for review")) +
      '</strong><button class="primary" data-act="next">' +
      (s.index + 1 === s.queue.length
        ? t("看结果", "Results")
        : t("下一题", "Next")) +
      icon("arrow") +
      "</button>";
    $("#rating button").focus({ preventScroll: true });
  }
  function show(chosen) {
    stop();
    const s = session,
      c = s.target;
    $("#task").hidden = true;
    for (const b of document.querySelectorAll("[data-mode]")) b.disabled = true;
    const explain = replies
      ? chat.explain(c, chosen, session.mode)
      : chosen && chosen !== c
        ? '<div class="other"><b>' +
          t("你选的这句更适合", "Your choice fits") +
          " · " +
          esc(role(chosen)) +
          " · " +
          esc(mood(chosen)) +
          "</b><p>" +
          esc(chosen.line[0]) +
          "</p>" +
          esc(local(chosen.context)) +
          "</div>"
        : "";
    $("#feedback").innerHTML =
      (chosen
        ? "<b>" +
          (chosen === c
            ? t("选对了", "Good match")
            : t("这个情境更适合这样说", "A closer fit for this situation")) +
          "</b>"
        : "") +
      setting(c) +
      (replies ? chat.exchange(c, bookmark) : exchange(c)) +
      tip(c.p) +
      explain +
      '<div id="rating" class="row"><button data-act="retry">' +
      t("还想再练", "Review later") +
      '</button><button class="primary" data-act="got">' +
      t("说出来了", "Got it") +
      "</button></div>";
    if (chosen) grade(chosen === c);
    $("#feedback").scrollIntoView({ block: "nearest" });
  }
  function advance() {
    stop();
    const s = session;
    if (++s.index < s.queue.length) return nextCase();
    $("#session").innerHTML =
      '<div class="finish"><h2>' +
      t("本轮掌握 ", "Got it ") +
      (s.queue.length - s.wrong.length) +
      " / " +
      s.queue.length +
      "</h2><p>" +
      t(
        "重练答对后，这个情境会移出错题。",
        "Answer correctly to clear a situation from review.",
      ) +
      '</p><div class="row"><button data-act="exit">' +
      t("返回对照", "Back to phrases") +
      "</button>" +
      (s.wrong.length
        ? '<button class="primary" data-act="again">' +
          t("重练本轮错题", "Retry missed") +
          "</button>"
        : "") +
      "</div></div>";
    window.scrollTo(0, 0);
  }
  const actions = {
    exit: () => {
      matching();
      if (!visible.includes(active)) {
        active = visible[0];
        focusKey = "";
      }
      render();
      window.scrollTo(0, 0);
    },
    practice: () => begin(forPhrase(active)),
    next: advance,
    again: () => begin(session.wrong),
    show: () => show(),
    retry: () => grade(false),
    got: () => grade(true),
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.speak) return speak(b);
    if (d.save) {
      if (saved.has(d.save)) saved.delete(d.save);
      else saved.add(d.save);
      persist("saved", saved);
      b.setAttribute("aria-pressed", saved.has(d.save));
      counts();
      if (savedOnly && !session) filter();
    }
    if (d.mode) {
      session.mode = d.mode;
      question();
    }
    if (d.option !== undefined) show(session.options[Number(d.option)]);
    if (d.act) actions[d.act]();
  });
  window.addEventListener("hashchange", route);
  route();
})();
