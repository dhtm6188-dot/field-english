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
  } = practiceKit("field-english.signs.");

  const title = t(
    "在美国生活，随处可见的英文标识都是什么意思？",
    "Everyday signs in the US",
  );
  const clean = (s) => normalize(s).replace(/[.,\s’–'\-]/g, "");
  const pairs = signTopics.flatMap((topic) =>
    topic.pairs.map((p) => ({ ...p, topic })),
  );
  const cards = pairs.flatMap((p) =>
    p.examples.map((c, i) => {
      const place = scenes.get(c.scene);
      return {
        ...c,
        pair: p,
        display: c.lines.join(" "),
        spoken: c.spoken || c.lines.join(" "),
        place,
        key: p.id + "/" + (i + 1),
        search: clean(
          [
            c.lines.join(" "),
            ...c.meaning,
            c.spoken,
            ...c.anchor,
            place.zh,
            place.en,
            ...c.lead,
            ...c.reply,
            ...p.title,
            ...(p.topic.id === "restroom"
              ? ["厕所 洗手间 浴室 toilets bathroom"]
              : []),
            ...p.topic.title,
          ].join(" "),
        ),
      };
    }),
  );
  const ids = new Map(cards.map((c) => [c.key, c]));
  const saved = readSet("saved", ids),
    missed = readSet("missed", ids);
  let grid = false,
    scope,
    active,
    visible = [],
    filtered = [],
    focusKey,
    onlySaved = false,
    blind = false,
    quiz;
  const sound = (s, label = t("朗读", "Play")) => audio(plain(s), label);
  const text = (id, s) => ($(id).textContent = s);
  document.documentElement.lang = t("zh-CN", "en");
  text("h1", title);
  text(
    "#summary",
    t(
      "8 类场所 · 256 张标识图 · 128 组对照 · 256 段现场对话",
      "256 illustrated signs · 128 contrasts · 8 settings",
    ),
  );
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = "numbers.html?lang=" + lang;
  text("#talk", t("数字听读", "Numbers"));
  text("#language", t("English", "中文"));
  text("#reset", t("重置", "Reset"));
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").ariaLabel = $("#query").placeholder = t(
    "搜 Yield、拖车、厕所或 No Soliciting",
    "Find a sign, meaning or setting",
  );
  $("#verbs").ariaLabel = t("切换话题", "Topics");
  $("#picker").ariaLabel = $("#directory").ariaLabel = t(
    "标识对照",
    "Compare signs",
  );
  setupVoice();
  const bookmark = (c) =>
    `<button class="bookmark" data-save="${c.key}" aria-pressed="${saved.has(c.key)}" aria-label="${t("收藏", "Save")} · ${esc(c.place[lang])}">${icon("book")}</button>`;
  const turn = (who, [en, zh]) =>
    `<div class="turn ${who === "B" ? "target" : ""}"><b>${who}</b><div><p lang="en">${mark(en)}</p>${cn ? `<p lang="zh-CN">${esc(zh)}</p>` : ""}</div>${sound(en)}</div>`;
  const note = (p) =>
    `<div class="tip">${icon("bulb")}<p>${esc(local(p.note))}</p></div>`;
  const guidance = (topic) =>
    t(
      "图牌与背景为教学示意，点图牌可放大，点场景可查看相关全景。",
      "Illustrations are for practice. Enlarge a sign or open its related panorama. ",
    ) +
    (["road", "parking"].includes(topic)
      ? t(
          "驾驶和停车请以当地法规、现场标线、时段及交管人员指挥为准。",
          "Follow local traffic laws, markings, times and officials’ directions.",
        )
      : topic === "hospital"
        ? t(
            "医院流程和探视要求因机构而异，按现场医护人员指引行动。",
            "Follow staff instructions and the facility’s current policies.",
          )
        : t(
            "场景中不一定有同款牌子，现场要求以实际标识和工作人员说明为准。",
            "The linked scene may not show the exact sign. Check posted rules and staff instructions.",
          ));
  const sceneLink = (c) =>
    `<a class="scene-link" href="panorama.html?lang=${lang}#${c.scene}/${c.point}">${esc(c.place[lang])} ↗</a>`;
  const artwork = (c) =>
    `<div class="scene-view"><img class="backdrop" alt="" src="${c.place.thumb}">${signArt(c)}</div>`;
  const board = (c) =>
    `<button type="button" data-zoom="${c.key}" class="board" aria-label="${t("放大图牌", "Enlarge sign")} · ${esc(c.display)}">${artwork(c)}<i aria-hidden="true">⤢</i></button>`;
  const identity = (c) =>
    `<div class="identity"><div><h3 lang="en">${esc(c.display)}</h3><span>${esc(local(c.meaning))}</span></div>${sound(c.spoken, t("朗读图牌", "Read sign"))}</div>`;
  const duet = (c) =>
    `<div class="duet">${turn("A", c.lead)}${turn("B", c.reply)}</div>`;
  const uncover = (txt) =>
    `<button class="uncover" data-reveal>${icon("bulb")}${txt}</button>`;
  const panel = (c) => `<article class="sample" data-key="${c.key}">${board(c)}
${blind ? uncover(t("看含义和做法", "Show meaning and action")) : ""}
<div class="inside" ${blind ? "hidden" : ""}>${identity(c)}${duet(c)}</div>
<div class="controls">${sceneLink(c)}<button data-play>${icon("play")}${t("连听对话", "Play both")}</button>${bookmark(c)}</div></article>`;
  const dialog = $("#zoom");
  function zoom(c) {
    stop();
    dialog.setAttribute("aria-label", c.display);
    $("#zoom div").innerHTML =
      artwork(c) +
      `<div class="zoomline"><strong lang="en">${esc(c.display)}</strong>${sound(c.spoken)}</div>`;
    dialog.showModal();
  }
  text("#closeZoom", "×");
  $("#closeZoom").ariaLabel = t("关闭", "Close");
  $("#closeZoom").onclick = () => dialog.close();
  dialog.addEventListener("close", stop);
  dialog.addEventListener("click", (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  });
  const quickIds = new Set([
    "airport/bags",
    "airport/exit",
    "road/stop",
    "road/signals",
    "parking/curb",
    "parking/tow",
    "market/pay",
    "market/door",
    "hospital/isolation",
    "school/office",
    "restroom/closed",
    "home/private",
  ]);
  const quick = cards.filter((c) => quickIds.has(c.pair.id));
  $("#quick").innerHTML =
    icon("play") + t("常用 ", "Essentials · ") + quick.length;
  $("#quick").onclick = () => begin(quick);
  const start = "airport",
    groups = new Map(signTopics.map((g) => [g.id, g]));
  function actions() {
    $("#gallery").setAttribute("aria-pressed", grid);
    text(
      "#gallery",
      grid ? t("回到对照", "Compare") : t("标识图鉴", "Gallery"),
    );
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", onlySaved);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
    text(
      "#blind",
      blind ? t("显示答案", "Show all") : t("遮住答案", "Hide answers"),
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
  function drawGrid() {
    $("#layout").hidden = grid;
    const wall = $("#wall");
    wall.hidden = !grid;
    wall.replaceChildren();
    if (!grid) return;
    wall.innerHTML = `<div class="grid-title"><h2>${scope ? esc(local(scope.title)) : onlySaved ? t("已收藏", "Saved") : t("图鉴", "Gallery")} · ${filtered.length}</h2><span>${t("点图牌看含义、现场对话和做法", "Tap a sign for its meaning and a conversation")}</span>${scope ? `<a href="#gallery">${t("看全部 256 张", "All 256 signs")} →</a>` : ""}</div>
    <div class="sign-grid">${filtered.map((c) => `<a href="#${c.key}">${artwork(c)}${blind ? "" : `<strong>${esc(c.display)}</strong><span>${esc(local(c.meaning))}</span>`}</a>`).join("")}</div>
    ${!filtered.length ? `<p class="empty">${t("暂无匹配的标识。", "No matching signs.")}</p>` : ""}
    <p class="foot">${esc(guidance(scope?.id))}</p>`;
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
    drawGrid();
    const p = active,
      i = visible.indexOf(p);
    const name = (p) => (blind ? local(p.topic.title) : local(p.title));
    document.title = (p ? name(p) + " · " : "") + title;
    $("#language").href =
      "signs.html?lang=" +
      (cn ? "en" : "zh") +
      (grid
        ? "#gallery" + (scope ? "/" + scope.id : "")
        : p
          ? "#" + (focusKey || p.id)
          : "");
    $("#verbs").innerHTML = signTopics
      .map(
        (g) =>
          `<a href="#${grid ? "gallery/" : ""}${g.id}" ${scope === g ? 'aria-current="true"' : ""}>${esc(local(g.title))}</a>`,
      )
      .join("");
    text(
      "#found",
      visible.length +
        t(" 组对照 · ", " pairs · ") +
        filtered.length +
        t(" 张标识", " signs"),
    );
    const caption = (v, j) =>
      blind
        ? t("认牌 ", "Set ") + (j + 1)
        : v.examples.map((e) => esc(e.lines.join(" "))).join(" / ");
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
    const rank = (c) =>
      focusKey === c.key
        ? 3
        : q && clean(c.display).includes(q)
          ? 2
          : Number(filtered.includes(c));
    deck.sort((a, b) => rank(b) - rank(a));
    const step = (d, k) =>
      visible[i + d]
        ? `<a href="#${visible[i + d].id}" aria-label="${d < 0 ? t("上一组", "Previous") : t("下一组", "Next")}">${icon(k)}</a>`
        : "<span></span>";
    $("#panel").innerHTML =
      `<div class="heading"><h2>${esc(name(p))}</h2><nav class="stepper">${step(-1, "back")}<b>${i + 1} / ${visible.length}</b>${step(1, "arrow")}</nav>
<button class="primary" data-act="pair">${icon("play")}${t("练这两张", "Practice both")}</button></div>
<div class="twocases">${deck.map(panel).join("")}</div>
${blind ? uncover(t("对比两块牌", "Compare signs")) : ""}<div ${blind ? "hidden" : ""}>${note(p)}</div>
<div class="below"><button data-act="topic">${icon("play")}${t("专项练习 · ", "Practice · ")}${esc(local(p.topic.title))} · 32</button>
<a href="docs/sign-sheets.zip" download>${t("下载 16 张标识复习图", "Download 16 sign sheets")} ↓</a></div>
<p class="foot">${esc(guidance(p.topic.id))}</p>`;
  }
  function clear() {
    onlySaved = false;
    scope = null;
    focusKey = null;
    $("#query").value = "";
  }
  function route() {
    if (dialog.open) dialog.close();
    const id = location.hash.slice(1),
      hit = ids.get(id),
      pair = hit?.pair || pairs.find((x) => x.id === id);
    grid = id === "gallery" || id.startsWith("gallery/");
    if (grid) {
      clear();
      scope = groups.get(id.split("/")[1]);
      active = null;
    } else if (!pair || hit || !visible.includes(pair)) {
      clear();
      scope = pair?.topic || groups.get(id) || groups.get(start);
    }
    focusKey = hit?.key;
    active = pair;

    browse();
    if (!grid)
      $("#directory [aria-current]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  function filter() {
    scope = !onlySaved && !clean($("#query").value) ? signTopics[0] : null;
    focusKey = active = null;
    browse();
    try {
      history.replaceState(
        null,
        "",
        location.pathname +
          location.search +
          (grid ? "#gallery" : active ? "#" + active.id : ""),
      );
    } catch {}
  }
  $("#gallery").onclick = () => {
    grid = !grid;
    browse();
    try {
      history.replaceState(
        null,
        "",
        location.pathname +
          location.search +
          (grid
            ? "#gallery" + (scope ? "/" + scope.id : "")
            : active
              ? "#" + (focusKey || active.id)
              : ""),
      );
    } catch {}
  };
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

    browse();
  };
  $("#picker").onchange = (e) => (location.hash = e.target.value);
  $("#mix").onclick = () => (scope ? begin(cards, 10) : begin(filtered));
  $("#review").onclick = () => begin(cards.filter((c) => missed.has(c.key)));
  const modes = {
    meaning: t("认标识", "Meaning"),
    act: t("怎么做", "Action"),
    find: t("看情境找牌", "Find a sign"),
    listen: t("听音选牌", "Listen"),
    own: t("自己说", "Speak"),
  };
  function begin(list, count = list.length, mode = "meaning") {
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
  function question() {
    stop();
    const { queue, pos, mode } = quiz,
      c = queue[pos];
    quiz.shown = quiz.done = false;
    quiz.c = c;
    quiz.options = cards.filter((item) => item.pair === c.pair);
    if (Math.random() < 0.5) quiz.options.reverse();
    const find = mode === "find" || mode === "listen";
    const prompt = {
      meaning: t("这块牌子是什么意思？", "What does this sign mean?"),
      act: t(
        "根据图牌和问题，哪种做法更合适？",
        "Which response fits the sign and the question?",
      ),
      find: t("哪块牌子符合这段对话？", "Which sign fits this conversation?"),
      listen: t("点出听到的标识。", "Choose the sign you hear."),
      own: t(
        "先用英语说说该怎么做，再对照示范。不录音。",
        "Respond in English. Compare your reply with the example. No recording.",
      ),
    }[mode];
    const clue =
      mode === "listen"
        ? `<button class="hear" data-speak="${esc(c.spoken)}">${icon("sound")}${t("听标识", "Play sign")}</button>`
        : mode === "find"
          ? duet(c)
          : board(c) + (mode === "meaning" ? "" : turn("A", c.lead));
    const opts =
      mode === "own"
        ? ""
        : `<div class="answers ${find ? "visual" : ""}">${quiz.options.map((o, i) => `<button data-choice="${i}"><b>${i + 1}</b>${find ? artwork(o) : esc(local(mode === "act" ? o.reply : o.meaning))}</button>`).join("")}</div>`;
    $("#session").innerHTML =
      `<div class="quizbar"><button data-act="exit">${icon("back")}${t("返回学习", "Back")}</button><b>${pos + 1} / ${queue.length}</b></div>
 <div class="modes">${Object.entries(modes)
   .map(
     ([k, v]) =>
       `<button data-mode="${k}" aria-pressed="${k === mode}">${v}</button>`,
   )
   .join("")}</div>
 <article><div id="task">${clue}<p>${prompt}</p>${opts}
 <button data-act="reveal" class="reveal">${t("看示范和讲解", "Show example")}</button></div><div id="result" aria-live="polite"></div></article>`;
    window.scrollTo(0, 0);
    if (mode === "listen") $("#task .hear").click();
  }
  function reveal(pick) {
    if (quiz.shown) return;
    quiz.shown = true;
    stop();
    const { c } = quiz,
      scored = pick !== undefined,
      ok = pick === c;
    $("#task").hidden = true;
    for (const b of document.querySelectorAll("[data-mode]")) b.disabled = true;
    $("#result").innerHTML =
      `<div class="row"><b>${!scored ? t("参考做法", "Example") : ok ? t("答对了", "Correct") : t("再看看区别", "Compare the signs")}</b>${bookmark(c)}</div>
 ${scored && !ok ? `<p class="foot">${t("另一块牌子", "The other sign")} · ${esc(pick.display)} — ${esc(local(pick.meaning))}</p>` : ""}
 <div class="recap"><div>${board(c)}${identity(c)}</div>${duet(c)}</div>${note(c.pair)}
 <div class="row" id="rating"><button data-act="retry">${t("再练", "Review")}</button><button class="primary" data-act="got">${t("掌握了", "Got it")}</button></div>
 <p class="foot">${esc(guidance(c.pair.topic.id))}</p>`;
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
      `<b>${ok ? t("已掌握", "Got it") : t("已加入错题", "Added to review")}</b><button class="primary" data-act="next">${quiz.pos + 1 === quiz.queue.length ? t("看结果", "Results") : t("下一张", "Next")}${icon("arrow")}</button>`;
    $("#rating button").focus({ preventScroll: true });
  }
  function advance() {
    stop();
    if (++quiz.pos < quiz.queue.length) return question();
    const { wrong, queue } = quiz;
    $("#session").innerHTML =
      `<div class="finish"><h2>${t("本轮掌握 ", "Got it ")}${queue.length - wrong.length} / ${queue.length}</h2>
<p>${t("重练答对后，这张牌会移出错题。", "A correct answer removes the sign from review.")}</p>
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
    if (d.zoom) return zoom(ids.get(d.zoom));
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
