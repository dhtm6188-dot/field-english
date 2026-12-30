(() => {
  "use strict";
  const kit = practiceKit("field-english.choices.");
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
  const title = t("中国人最容易混淆的英语近义词", "Which word fits?");
  const groups = choiceTopics.flatMap((topic) =>
    topic.sets.map((set) => ({
      ...set,
      topic,
      name: set.terms.map((t) => t.word).join(" / "),
    })),
  );
  const clean = (s) => normalize(plain(s)).replace(/['.?!]/g, "");
  const cards = groups.flatMap((group) =>
    group.terms.flatMap((term) =>
      term.examples.map((e, round) => {
        const place = scenes.get(e.scene);
        return {
          ...e,
          group,
          term,
          place,
          round,
          form: e.reply[0].split("*")[1],
          key:
            group.id + "/" + (round + 1) + "/" + term.word.replaceAll(" ", "-"),
          search: clean(
            [
              group.label,
              term.word,
              ...term.sense,
              ...e.lead,
              ...e.reply,
              ...e.anchor,
              place.en,
              place.zh,
            ].join(" "),
          ),
        };
      }),
    ),
  );
  const byKey = new Map(cards.map((c) => [c.key, c]));
  const saved = readSet("saved", byKey),
    missed = readSet("missed", byKey);
  const focus = cards.filter((c) =>
    ["look", "hear", "bring", "say", "borrow"].includes(c.group.id),
  );
  let active = groups[0],
    scope = choiceTopics[0],
    visible = [],
    filtered = [],
    round = 0,
    focusKey,
    onlySaved = false,
    blind = false,
    quiz;
  const selectCards = (g, r) =>
    cards.filter((c) => c.group === g && (r == null || c.round === r));
  const url = (g, r) => g.id + "/" + (r + 1);
  const shuffle = (list) => {
    const entries = list.slice();
    for (let i = entries.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    return entries;
  };
  document.documentElement.lang = t("zh-CN", "en");
  $("h1").textContent = title;
  $("#summary").textContent = t(
    "50 组易混词 · 264 段生活对话 · 每组两套场景",
    "50 sets of easily confused words · 264 conversations · Two rounds per set",
  );
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = "prepositions.html?lang=" + lang;
  $("#talk").textContent = t("看图学介词", "Prepositions");
  $("#language").textContent = t("English", "中文");
  $("#reset").textContent = t("重置", "Reset");
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").ariaLabel = $("#query").placeholder = t(
    "搜 look、借、合身或场景",
    "Search words, meanings or settings",
  );
  $("#picker").ariaLabel = $("#directory").ariaLabel = t(
    "易混词目录",
    "Word sets",
  );
  $("#verbs").ariaLabel = t("话题", "Topics");
  $("#focusSet").innerHTML = icon("play") + t("重点五组", "Top five sets");
  const ipa = (term) => "/" + term.ipa[kit.uk ? 1 : 0] + "/";
  setupVoice(() =>
    document
      .querySelectorAll("[data-ipa]")
      .forEach((el) => (el.textContent = ipa(byKey.get(el.dataset.ipa).term))),
  );
  function picture(c, exam = false) {
    const [x, y] = c.xy;
    const inner = `<span class="frame"><img width="448" height="224" alt="${esc(c.place[lang])}" src="${c.place.thumb}"><span class="landmark" style="left:${(100 * x) / 1774}%;top:${(100 * y) / 887}%"></span></span><span class="placebar"><strong>${esc(c.place[lang])}</strong>${exam ? "" : `<span>${esc(c.anchor[0])} ↗</span>`}</span>`;
    return exam
      ? `<div class="picture">${inner}</div>`
      : `<a class="picture" href="panorama.html?lang=${lang}#${c.scene}/${c.point}" aria-label="${t("在全景里找", "Find in panorama")} ${esc(local(c.anchor))}">${inner}</a>`;
  }
  const bookmark = (c) =>
    `<button class="bookmark" data-save="${c.key}" aria-pressed="${saved.has(c.key)}" aria-label="${t("收藏", "Save")} · ${esc(c.place[lang])}">${icon("book")}</button>`;
  const head = (c) =>
    `<div class="term"><h3 lang="en">${esc(c.term.word)}</h3><span data-ipa="${c.key}">${ipa(c.term)}</span>${audio(c.term.word)}</div>`;
  const turn = (id, [en, zh], translation = true) =>
    `<div class="turn ${id === "B" ? "target" : ""}"><b>${id}</b><div><p lang="en">${mark(en)}</p>${cn && translation ? `<p lang="zh-CN">${esc(zh)}</p>` : ""}</div>${audio(en, t("朗读 ", "Play ") + plain(en))}</div>`;
  const gap = (c) =>
    `<div class="turn target gap"><b>B</b><div><p lang="en">${mark(c.reply[0].replace(/\*[^*]+\*/, "*_____*"))}</p>${cn ? `<p lang="zh-CN">${esc(c.reply[1])}</p>` : ""}</div></div>`;
  const revealButton = (label) =>
    `<button data-uncover class="uncover">${icon("bulb")}${label}</button>`;
  const note = (g) =>
    `<div class="tip">${icon("bulb")}<p>${esc(local(g.note))}</p></div>`;
  const gloss = (c) =>
    `<div class="gloss"><strong>${esc(local(c.term.sense))}</strong>${cn ? `<span>${esc(c.term.sense[0])}</span>` : ""}</div>`;
  const combo = (g) =>
    `<div class="combo"><div class="row"><strong>${t("放在一起说", "Together in context")}</strong>${audio(g.together[0])}</div><p lang="en">${mark(g.together[0])}</p>${cn ? `<p lang="zh-CN">${esc(g.together[1])}</p>` : ""}</div>`;
  function panel(c) {
    return `<article class="sample" data-key="${c.key}">${picture(c)}
<div class="inside">
<div class="identity" ${blind ? "hidden" : ""}>${head(c)}${gloss(c)}</div>
${turn("A", c.lead)}
${blind ? gap(c) + revealButton(t("揭晓答案", "Reveal")) : ""}
<div class="solution" ${blind ? "hidden" : ""}>${turn("B", c.reply)}</div></div>
<div class="controls"><button data-play ${blind ? "hidden" : ""}>${icon("play")}${t("连听对话", "Play exchange")}</button>${bookmark(c)}</div></article>`;
  }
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
        : scope
          ? t("混合练习", "Mix ten")
          : t("练搜索结果", "Practice results"));
    $("#mix").disabled = !filtered.length;
    $("#blind").textContent = blind
      ? t("显示答案", "Show all")
      : t("先猜一猜", "Hide answers");
    $("#blind").setAttribute("aria-pressed", blind);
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
        (!scope || c.group.topic === scope) &&
        (!onlySaved || saved.has(c.key)) &&
        (!q || c.search.includes(q)),
    );
    visible = groups.filter((g) => filtered.some((c) => c.group === g));
    if (!visible.includes(active)) active = visible[0];
    if (round == null)
      round = filtered.find((c) => c.group === active)?.round ?? 0;
    const g = active,
      i = visible.indexOf(g);
    update();
    document.title = (g ? g.name + " · " : "") + title;
    $("#language").href =
      "choices.html?lang=" +
      (cn ? "en" : "zh") +
      (g ? "#" + (focusKey || url(g, round)) : "");
    $("#verbs").innerHTML = choiceTopics
      .map(
        (v) =>
          `<a href="#topic/${v.id}" ${scope === v ? 'aria-current="true"' : ""}>${esc(local(v.title))}</a>`,
      )
      .join("");
    $("#found").textContent =
      visible.length +
      t(" 组 · ", " sets · ") +
      filtered.length +
      t(" 段对话", " dialogues");
    $("#directory").innerHTML = visible
      .map(
        (p) =>
          `<a href="#${p.id}" ${p === g ? 'aria-current="true"' : ""}><span lang="en">${esc(p.name)}</span>${cn ? `<small>${esc(p.label)}</small>` : ""}</a>`,
      )
      .join("");
    $("#picker").innerHTML = visible
      .map(
        (p) =>
          `<option value="${p.id}" ${p === g ? "selected" : ""}>${esc(p.name)}</option>`,
      )
      .join("");
    $("#picker").hidden = !g;
    if (!g) {
      $("#panel").innerHTML =
        `<p class="empty">${onlySaved ? t("在对话下方点书签，单独收藏一段。", "Bookmark a dialogue to save it.") : t("没有匹配，换个词或重置试试。", "No matches. Try a different word or reset.")}</p>`;
      return;
    }
    const jump = (d, k) =>
      visible[i + d]
        ? `<a href="#${visible[i + d].id}" aria-label="${d < 0 ? t("上一组", "Previous") : t("下一组", "Next")}">${icon(k)}</a>`
        : "<span></span>";
    const deck = selectCards(g, round);
    const rank = (c) => (focusKey === c.key ? 2 : Number(filtered.includes(c)));
    deck.sort((a, b) => rank(b) - rank(a));
    $("#panel").innerHTML =
      `<div class="heading"><h2 lang="en">${esc(g.name)}</h2><nav class="stepper">${jump(-1, "back")}<b>${i + 1} / ${visible.length}</b>${jump(1, "arrow")}</nav><button class="primary" data-act="set">${icon("play")}${t("练这一组", "Practice set")} · ${g.terms.length * 2}</button></div>
<div class="switcher"><div>${[0, 1].map((n) => `<a href="#${url(g, n)}" ${round === n ? 'aria-current="true"' : ""}>${t("场景", "Round ")}${n + 1}</a>`).join("")}</div>
<span>${blind ? t("先想想空格里怎么说，再逐个揭晓。", "Try filling each gap first.") : t("点图定位全景，切换场景换一组对话。", "Tap a picture to explore. Switch rounds for new examples.")}</span></div>
<div class="deck-grid count${deck.length}">${deck.map(panel).join("")}</div>
${blind ? revealButton(t("看区别和同句示范", "Compare the words")) : ""}<div ${blind ? "hidden" : ""}>${note(g)}${combo(g)}</div>
<div class="below"><button data-act="topic">${icon("play")}${t("练习话题 · ", "Practice · ")}${esc(local(g.topic.title))}</button><a href="docs/word-choice-cards.zip" download>${t("下载 10 张复习图", "Download 10 review sheets")} ↓</a></div>`;
  }
  function clear() {
    onlySaved = false;
    $("#query").value = "";
    focusKey = null;
  }
  function route() {
    const hash = location.hash.slice(1),
      [id, n] = hash.split("/");
    const topic = choiceTopics.find((v) => id === "topic" && v.id === n);
    const g = groups.find((v) => v.id === id),
      exact = byKey.get(hash);
    if (
      !g ||
      exact ||
      !visible.includes(g) ||
      (!scope && !onlySaved && !clean($("#query").value))
    ) {
      clear();
      scope = g?.topic || topic || choiceTopics[0];
    }
    active = g;
    round = n === "2" ? 1 : n === "1" ? 0 : null;
    focusKey = exact?.key;
    browse();
    $("#directory [aria-current]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  function filter() {
    scope = !onlySaved && !clean($("#query").value) ? choiceTopics[0] : null;
    focusKey = null;
    active = null;
    round = null;
    browse();
    try {
      history.replaceState(
        null,
        "",
        location.pathname +
          location.search +
          (active ? "#" + url(active, round) : ""),
      );
    } catch {}
  }
  $("#query").oninput = () => {
    onlySaved = false;
    filter();
  };
  $("#picker").onchange = (e) => (location.hash = e.target.value);
  $("#reset").onclick = () => {
    clear();
    blind = false;
    if (location.hash === "#topic/senses") route();
    else location.hash = "topic/senses";
  };
  $("#blind").onclick = () => {
    blind = !blind;
    browse();
  };
  $("#saved").onclick = () => {
    if (onlySaved) return $("#reset").click();
    clear();
    onlySaved = true;
    filter();
  };
  $("#mix").onclick = () => (scope ? begin(cards, 10) : begin(filtered));
  $("#review").onclick = () => begin(cards.filter((c) => missed.has(c.key)));
  $("#focusSet").onclick = () => begin(focus);
  const modes = {
    pick: t("选词", "Choose"),
    gap: t("填词", "Fill in"),
    meaning: t("辨义", "Meaning"),
    reply: t("选回应", "Reply"),
    own: t("自己说", "Speak"),
  };
  function begin(list, count = list.length, mode = "pick") {
    if (!count) return;
    quiz = { queue: shuffle(list).slice(0, count), pos: 0, mode, wrong: [] };
    $("#study").hidden = $(".actions").hidden = true;
    $("#session").hidden = false;
    document.title = title;
    question();
  }
  function option(c, mode) {
    if (mode === "pick") return c.term.word;
    if (mode === "meaning") return local(c.term.sense);
    return plain(c.reply[0]);
  }
  function question() {
    stop();
    const { queue, pos, mode } = quiz,
      c = queue[pos];
    quiz.c = c;
    quiz.shown = quiz.done = false;
    quiz.opts = shuffle(selectCards(c.group, c.round));
    const prompt = {
      pick: t(
        "按用意选词条，填进句子时可能要变形或加介词。",
        "Which headword fits? Its form may change in the sentence.",
      ),
      gap: t(
        "补出示范搭配，注意词形和介词。",
        "Type the example form, including any preposition.",
      ),
      meaning: t(
        "这句话中的重点部分是什么意思？",
        "What does the highlighted part mean here?",
      ),
      reply: t("选一句接得上的回应。", "Which reply fits this situation?"),
      own:
        t("用 ", "Use ") +
        c.term.word +
        t(
          " 接一句，再对照示范。不录音。",
          " in a reply, then compare. No recording.",
        ),
    }[mode];
    const blank = mode === "gap" || mode === "pick";
    const turns =
      turn("A", c.lead) +
      (blank ? gap(c) : mode === "meaning" ? turn("B", c.reply, false) : "");
    let task = "";
    if (mode === "gap") {
      task = `<details class="hint"><summary>${t("看词条提示", "Show headword")}</summary><strong>${esc(c.term.word)}</strong></details>
<form><div class="row"><input id="attempt" aria-label="${esc(prompt)}" lang="en" required autocomplete="off" autocapitalize="off" spellcheck="false"><button class="primary">${t("核对", "Check")}</button></div></form>`;
    } else if (mode !== "own")
      task = `<div class="answers">${quiz.opts.map((o, i) => `<button data-choice="${i}"><b>${i + 1}</b>${esc(option(o, mode))}</button>`).join("")}</div>`;
    $("#session").innerHTML =
      `<div class="quizbar"><button data-act="exit">${icon("back")}${t("返回学习", "Back")}</button><b>${pos + 1} / ${queue.length}</b></div>
<div class="modes">${Object.entries(modes)
        .map(
          ([k, v]) =>
            `<button data-mode="${k}" aria-pressed="${k === mode}">${v}</button>`,
        )
        .join("")}</div>
<article><div class="situation">${picture(c, true)}<div>${turns}</div></div>
<div id="task"><p>${esc(prompt)}</p>${blank ? `<p class="clue">${t("用意 · ", "Clue · ")}${esc(local(c.term.sense))}</p>` : ""}
${task}<button class="reveal" data-act="reveal">${t("看示范和讲解", "Show example")}</button></div><div id="result" aria-live="polite"></div></article>`;
    if (mode === "gap")
      $("#attempt").form.onsubmit = (e) => {
        e.preventDefault();
        const value = $("#attempt").value.trim();
        if (value) reveal(value);
      };
    window.scrollTo(0, 0);
  }
  function reveal(pick) {
    if (quiz.shown) return;
    quiz.shown = true;
    stop();
    const { c, mode } = quiz,
      scored = pick !== undefined;
    const ok =
      mode === "gap"
        ? scored && normalize(pick) === normalize(c.form)
        : pick === c;
    $("#task").hidden = $(".situation").hidden = true;
    for (const b of document.querySelectorAll("[data-mode]")) b.disabled = true;
    let feedback = "";
    if (scored && !ok) {
      const message =
        mode === "gap"
          ? t("你填的是 ", "You wrote ") +
            pick +
            t(
              "。这里按示范搭配核对，其他自然说法也可能成立。",
              " · Checked against the example. Other wording may work too.",
            )
          : t("你选了 ", "You chose ") +
            pick.term.word +
            " · " +
            local(pick.term.sense);
      feedback = `<p class="foot">${esc(message)}</p>`;
    }
    $("#result").innerHTML =
      `<div class="row"><b>${esc(c.place[lang])} · ${!scored ? t("参考表达", "Example") : ok ? t("答对了", "Correct") : t("再看看区别", "Compare again")}</b>${bookmark(c)}</div>${feedback}
${head(c)}${gloss(c)}${turn("A", c.lead)}${turn("B", c.reply)}${note(c.group)}
<div id="rating" class="row"><button data-act="retry">${t("再练", "Review")}</button><button class="primary" data-act="got">${t("掌握了", "Got it")}</button></div>${combo(c.group)}`;
    if (scored) grade(ok);
    $("#result").scrollIntoView({ block: "start" });
  }
  function grade(ok) {
    if (quiz.done || !quiz.shown) return;
    quiz.done = true;
    const { c, pos, queue } = quiz;
    if (ok) missed.delete(c.key);
    else {
      missed.add(c.key);
      quiz.wrong.push(c);
    }
    persist("missed", missed);
    $("#rating").innerHTML =
      `<b>${ok ? t("已掌握", "Got it") : t("已加入错题", "Added to review")}</b><button class="primary" data-act="next">${pos + 1 === queue.length ? t("看结果", "Results") : t("下一段", "Next")}${icon("arrow")}</button>`;
    $("#rating button").focus({ preventScroll: true });
  }
  function advance() {
    stop();
    if (++quiz.pos < quiz.queue.length) return question();
    const { wrong, queue } = quiz;
    $("#session").innerHTML =
      `<div class="finish"><h2>${t("本轮掌握 ", "Got it ")}${queue.length - wrong.length} / ${queue.length}</h2><p>${t("重练答对后，这段对话会从错题移除。", "Correct answers clear items from review.")}</p><div class="row"><button data-act="exit">${t("返回学习", "Back to study")}</button>${wrong.length ? `<button class="primary" data-act="again">${t("重练错题", "Retry missed")}</button>` : ""}</div></div>`;
    window.scrollTo(0, 0);
  }
  const acts = {
    set: () => begin(selectCards(active)),
    topic: () => begin(cards.filter((c) => c.group.topic === active.topic)),
    exit: () => {
      browse();
      window.scrollTo(0, 0);
    },
    next: advance,
    again: () => begin(quiz.wrong, quiz.wrong.length, quiz.mode),
    reveal: () => reveal(),
    got: () => grade(true),
    retry: () => grade(false),
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.speak) return b.classList.contains("playing") ? stop() : speak(b);
    if ("play" in d) {
      const card = b.closest("article");
      if (card.querySelector(".playing")) return stop();
      const [a, r] = card.querySelectorAll(".turn .audio");
      return speak(a, () => speak(r));
    }
    if ("uncover" in d) {
      const card = b.closest(".sample");
      if (card) {
        card.querySelector(".gap").hidden = true;
        card.querySelector(".identity").hidden = false;
        card.querySelector("[data-play]").hidden = false;
      }
      b.hidden = true;
      b.nextElementSibling.hidden = false;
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
    if ("choice" in d) reveal(quiz.opts[Number(d.choice)]);
    if (d.act) acts[d.act]();
  });
  window.addEventListener("hashchange", route);
  route();
})();
