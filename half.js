(() => {
  "use strict";
  const {
    $,
    cn,
    lang,
    t,
    local,
    esc,
    icon,
    normalize,
    scenes,
    readSet,
    persist,
    speak,
    stop,
    audio,
    setupVoice,
  } = practiceKit("field-english.half.");
  const lessons = halfGroups.flatMap((group) =>
    group.lessons.map((l) => ({ ...l, group })),
  );
  const clean = (s) => normalize(s).replace(/['.…?!]/g, "");
  const cards = lessons.flatMap((l) =>
    l.examples.map((e, i) => {
      const place = scenes.get(e.scene);
      return {
        ...e,
        l,
        place,
        name: cn ? place.zh : place.en,
        key: l.id + "/" + e.scene,
        other: l.examples[1 - i],
        search: clean(
          [
            l.line,
            ...l.note,
            ...l.group.title,
            place.zh,
            place.en,
            ...e.lead,
            e.zh,
            ...e.full,
            ...e.reply,
          ].join(" "),
        ),
      };
    }),
  );
  const ids = new Map(cards.map((c) => [c.key, c]));
  const saved = readSet("saved", ids),
    missed = readSet("missed", ids);
  const labels = {
    restore: t("补全意思", "In full"),
    continue: t("一种可能的续法", "One possible ending"),
    infer: t("可能的用意", "Possible intent"),
  };
  const title = t(
    "美国人说话为什么总是说一半？",
    "What goes unsaid in American English",
  );
  document.documentElement.lang = t("zh-CN", "en");
  $("h1").textContent = title;
  $("#summary").textContent = t(
    "6 类说法 · 60 个表达 · 120 组对话 · 同一句话，换个场景怎么接？",
    "60 short lines · 120 conversations · Compare the same words in two settings.",
  );
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = "listen.html?lang=" + lang;
  $("#talk").textContent = t("美音精听", "Listening");
  $("#language").textContent = t("English", "中文");
  $("#reset").textContent = t("重置", "Reset");
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").ariaLabel = $("#query").placeholder = t(
    "搜 Still on、约定、餐厅…",
    "Search a line, meaning or setting",
  );
  $("#group").ariaLabel = t("表达类别", "Category");
  $("#group").innerHTML =
    `<option value="">${t("全部类型", "All categories")}</option>` +
    halfGroups
      .map(
        (g) =>
          `<option value="${g.id}">${esc(local(g.title))} · ${g.lessons.length}</option>`,
      )
      .join("");
  $("#picker").ariaLabel = $("#directory").ariaLabel = t(
    "表达目录",
    "Expressions",
  );
  setupVoice();
  let active,
    focusKey,
    visible = [],
    filtered = [],
    onlySaved = false,
    blind = false,
    quiz;
  function update() {
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", onlySaved);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
    $("#mix").innerHTML =
      icon("play") +
      (onlySaved
        ? t("练收藏", "Practice saved")
        : filtered.length === cards.length
          ? t("混合练习", "Mix ten")
          : t("练筛选结果", "Practice set"));
    $("#mix").disabled = !filtered.length;
    $("#blind").textContent = blind
      ? t("显示讲解", "Show notes")
      : t("先猜一猜", "Hide answers");
    $("#blind").setAttribute("aria-pressed", blind);
  }
  function picture(c, inQuiz = false) {
    const img = `<img alt="" width="448" height="224" src="${c.place.thumb}"><b>${esc(c.name)}${inQuiz ? "" : " ↗"}</b>`;
    return inQuiz
      ? `<div class="picture">${img}</div>`
      : `<a class="picture" href="panorama.html?lang=${lang}#${c.scene}">${img}</a>`;
  }
  const save = (c) =>
    `<button class="bookmark" data-save="${c.key}" aria-pressed="${saved.has(c.key)}" aria-label="${t("收藏", "Save")} · ${esc(c.name)}">${icon("book")}</button>`;
  function highlight(en, focus) {
    if (!focus) return esc(en);
    const i = en.indexOf(focus);
    if (i < 0) return esc(en);
    return (
      esc(en.slice(0, i)) +
      "<mark>" +
      esc(focus) +
      "</mark>" +
      esc(en.slice(i + focus.length))
    );
  }
  const line = (who, [en, zh], cls = "", show = true, focus) =>
    `<div class="turn ${cls}"><b>${who}</b><div><p lang="en">${highlight(en, focus)}</p>${cn && show ? `<p lang="zh-CN">${esc(zh)}</p>` : ""}</div>${audio(en, t("朗读", "Play") + " " + en)}</div>`;
  const target = (c, show = true) =>
    line("B", [c.l.line, c.zh], "target", show);
  const explanation = (c) =>
    `<div class="meaning"><strong>${labels[c.l.group.kind]}</strong>${line(icon("bulb"), c.full, "", true, c.focus)}</div>`;
  const tip = (l) =>
    `<div class="tip">${icon("bulb")}<p>${esc(local(l.note))}</p></div>`;
  const revealButton = (txt) =>
    `<button class="uncover" data-uncover>${icon("bulb")}${txt}</button>`;
  const playText = (hidden) =>
    icon("play") +
    (hidden ? t("听前两句", "Play first two") : t("连听对话", "Play exchange"));
  function panel(c) {
    return `<article class="sample" data-key="${c.key}">${picture(c)}<div class="inside">
${line("A", c.lead)}${target(c, !blind)}
${blind ? revealButton(t("看这句的意思和接法", "See meaning and reply")) : ""}
<div ${blind ? "hidden" : ""}>${blind && cn ? `<p class="translation">${esc(c.zh)}</p>` : ""}${explanation(c)}${line("A", c.reply, "reply")}</div></div>
<div class="controls"><button data-play>${playText(blind)}</button>${save(c)}</div></article>`;
  }
  function browse() {
    stop();
    quiz = null;
    $("#session").hidden = true;
    $("#session").replaceChildren();
    $("#study").hidden = $(".actions").hidden = false;
    const q = clean($("#query").value),
      g = $("#group").value;
    filtered = cards.filter(
      (c) =>
        (!g || g === c.l.group.id) &&
        (!onlySaved || saved.has(c.key)) &&
        (!q || c.search.includes(q)),
    );
    visible = [...new Set(filtered.map((c) => c.l))];
    if (!visible.includes(active)) active = visible[0];
    update();
    const l = active,
      i = visible.indexOf(l);
    document.title = (l ? l.line + " · " : "") + title;
    $("#language").href =
      "half.html?lang=" +
      (cn ? "en" : "zh") +
      (l ? "#" + (focusKey || l.id) : "");
    $("#found").textContent =
      visible.length +
      t(" 个表达 · ", " lines · ") +
      filtered.length +
      t(" 组对话", " exchanges");
    $("#directory").innerHTML = visible
      .map(
        (v) =>
          `<a href="#${v.id}" ${v === l ? 'aria-current="true"' : ""}><span lang="en">${esc(v.line)}</span><small>${esc(local(v.group.title))}</small></a>`,
      )
      .join("");
    $("#picker").innerHTML = visible
      .map(
        (v) =>
          `<option value="${v.id}" ${v === l ? "selected" : ""}>${esc(v.line)}</option>`,
      )
      .join("");
    $("#picker").hidden = !l;
    if (!l) {
      $("#panel").innerHTML =
        `<p class="empty">${onlySaved && !saved.size ? t("点对话下方的书签来收藏。", "Bookmark a conversation to save it.") : t("没有匹配项，请重置筛选。", "No matches. Reset the filters.")}</p>`;
      return;
    }
    const both = cards.filter((c) => c.l === l),
      priority = (c) => (c.key === focusKey ? 2 : Number(filtered.includes(c)));
    both.sort((a, b) => priority(b) - priority(a));
    const step = (d, k) =>
      visible[i + d]
        ? `<a href="#${visible[i + d].id}" aria-label="${d < 0 ? t("上一组", "Previous") : t("下一组", "Next")}">${icon(k)}</a>`
        : "<span></span>";
    $("#panel").innerHTML =
      `<div class="heading"><h2 lang="en">${esc(l.line)}</h2><nav class="stepper">${step(-1, "back")}<b>${i + 1} / ${visible.length}</b>${step(1, "arrow")}</nav>
<button class="primary" data-act="pair">${icon("play")}${t("练这两段", "Practice both")}</button></div>
<p class="intro-text"><b>${esc(local(l.group.title))}</b> · ${esc(local(l.group.intro))}</p>
<div class="twocases">${both.map(panel).join("")}</div>
${blind ? revealButton(t("看两句的区别", "Compare the two")) : ""}<div ${blind ? "hidden" : ""}>${tip(l)}</div>
<p class="foot">${t("朗读使用设备语音。语气和关系会影响理解，拿不准时可以再问一句。", "Playback uses your device's voice. Tone and relationships matter. Ask if you're unsure.")}</p>`;
  }
  function clear() {
    $("#query").value = $("#group").value = "";
    onlySaved = false;
  }
  function route() {
    const id = location.hash.slice(1),
      exact = ids.get(id);
    active = exact?.l || lessons.find((l) => l.id === id) || lessons[0];
    if (!visible.includes(active) || exact) clear();
    focusKey = exact?.key;
    browse();
    $("#directory [aria-current]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  function filter() {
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
  $("#query").oninput = filter;
  $("#group").onchange = () => {
    active = null;
    filter();
  };
  $("#saved").onclick = () => {
    const was = onlySaved;
    clear();
    onlySaved = !was;
    filter();
  };
  $("#reset").onclick = () => {
    clear();
    active = null;
    blind = false;
    filter();
  };
  $("#blind").onclick = () => {
    blind = !blind;
    browse();
  };
  $("#picker").onchange = (e) => (location.hash = e.target.value);
  $("#mix").onclick = () =>
    begin(filtered, filtered.length === cards.length ? 10 : filtered.length);
  $("#review").onclick = () => begin(cards.filter((c) => missed.has(c.key)));
  const modes = {
    full: t("听懂半句", "Meaning"),
    lead: t("倒推上文", "What came first?"),
    reply: t("选择接话", "Reply"),
    own: t("自己开口", "Your turn"),
  };
  function begin(list, count = list.length, mode = "full") {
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
    const { mode, pos, queue } = quiz,
      c = queue[pos];
    quiz.shown = quiz.done = false;
    quiz.c = c;
    quiz.options = Math.random() < 0.5 ? [c, c.other] : [c.other, c];
    const prompt = {
      full:
        c.l.group.kind === "continue"
          ? t(
              "哪种续法更符合这个场景？",
              "Which ending fits this setting better?",
            )
          : t(
              "结合上文，哪种理解更合适？",
              "Which reading fits the context better?",
            ),
      lead: t(
        "听 B 和 A 的接话，猜 A 最先说了什么。",
        "What did A most likely say before these two lines?",
      ),
      reply: t("如果你是 A，哪句更接得上？", "Which reply fits better for A?"),
      own: t(
        "试着接一句，或问清对方的意思。说完再看参考，不录音。",
        "Respond or ask a clarifying question, then compare. No recording.",
      ),
    }[mode];
    const pair =
      mode === "lead"
        ? target(c, false) + line("A", c.reply, "reply")
        : line("A", c.lead) + target(c, false);
    $("#session").innerHTML =
      `<div class="quizbar"><button data-act="exit">${icon("back")}${t("返回学习", "Back")}</button><b>${pos + 1} / ${queue.length}</b></div>
<div class="modes">${Object.entries(modes)
        .map(
          ([k, v]) =>
            `<button data-mode="${k}" aria-pressed="${k === mode}">${v}</button>`,
        )
        .join("")}</div>
<article><div class="situation">${picture(c, true)}<div>${pair}</div></div>
<div id="task"><p>${prompt}</p>
${mode === "own" ? "" : `<div class="answers">${quiz.options.map((o, i) => `<button data-choice="${i}" lang="en"><b>${i + 1}</b>${esc(o[mode][0])}</button>`).join("")}</div>`}
<button class="reveal" data-act="reveal">${t("看参考和讲解", "Show example")}</button></div><div id="result" aria-live="polite"></div></article>`;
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
      correct = pick === c;
    $("#result").innerHTML =
      `<div class="row"><b>${esc(c.name)} · ${!scored ? t("一种接法", "One possible exchange") : correct ? t("选对了", "Correct") : t("再看一下上下文", "Check the context")}</b>${save(c)}</div>
${scored && !correct ? `<p class="foot">${t("你选的是", "Your choice")} “${esc(pick[mode][0])}” · ${t("更适合另一段对话", "Better suited to")} (${esc(scenes.get(pick.scene)[lang])})</p>` : ""}
${line("A", c.lead)}${target(c)}${explanation(c)}${line("A", c.reply, "reply")}${tip(c.l)}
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
      `<div class="finish"><h2>${t("本轮掌握 ", "Got it ")}${queue.length - wrong.length} / ${queue.length}</h2><p>${t("重练答对后，这段对话会移出错题。", "A correct answer clears the exchange from review.")}</p><div class="row"><button data-act="exit">${t("返回学习", "Back to study")}</button>${wrong.length ? `<button class="primary" data-act="again">${t("重练错题", "Retry missed")}</button>` : ""}</div></div>`;
    window.scrollTo(0, 0);
  }
  const acts = {
    pair: () => begin(cards.filter((c) => c.l === active)),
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
      const turns = [
        ...card.querySelectorAll(
          ".inside .turn:not(.meaning .turn, [hidden] .turn) .audio",
        ),
      ];
      function play(i) {
        speak(turns[i], () => {
          if (turns[i + 1]) play(i + 1);
        });
      }
      play(0);
      return;
    }
    if ("uncover" in d) {
      b.hidden = true;
      b.nextElementSibling.hidden = false;
      const play = b.closest("article")?.querySelector("[data-play]");
      if (play) play.innerHTML = playText(false);
    }
    if (d.save) {
      if (saved.has(d.save)) saved.delete(d.save);
      else saved.add(d.save);
      persist("saved", saved);
      b.setAttribute("aria-pressed", saved.has(d.save));
      update();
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
