(() => {
  "use strict";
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
  } = practiceKit("field-english.everyday.");
  const kinds = {
    L: t("直译与搭配", "Literal wording"),
    M: t("意思容易变", "Different meaning"),
    T: t("语气与场合", "Tone and context"),
    R: t("英美习惯", "US and UK usage"),
    V: t("两种都能说", "Both can work"),
  };
  const names = {
    L: t("容易直译成", "Literal trap"),
    M: t("容易混成", "Different message"),
    T: t("换个语气", "Another tone"),
    R: t("英式常用", "Common in the UK"),
    V: t("另一种说法", "Another option"),
  };
  const cards = everydayGroups.flatMap((group) =>
    group.cards.map((c) => {
      const scene = scenes.get(c.scene);
      const search = normalize(
        [
          ...c.cue,
          c.keywords,
          c.literal,
          c.natural,
          ...c.note,
          ...c.reply,
          scene.en,
          scene.zh,
          ...group.title,
        ].join(" "),
      );
      return { ...c, key: group.key + "/" + c.id, scene, group, search };
    }),
  );
  const byId = new Map(cards.map((c) => [c.key, c]));
  const saved = readSet("saved", byId),
    missed = readSet("missed", byId);
  let savedOnly = false,
    category = "",
    selected,
    visible = [],
    session;
  const title = t(
    "中国人最容易说错的生活英语",
    "Everyday English for Chinese speakers",
  );
  const option = (k, label) =>
    '<option value="' + esc(k) + '">' + esc(label) + "</option>";
  const label = (c) => local([c.scene.en, c.scene.zh]);
  const any = t("全部主题", "All topics");
  document.documentElement.lang = t("zh-CN", "en");
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").textContent = t("沉浸式对话", "Conversations");
  $("#talk").href = "dialogue.html?lang=" + lang;
  $("h1").textContent = title;
  $("#summary").textContent =
    everydayGroups.length +
    t(" 个主题", " topics") +
    " · " +
    new Set(cards.map((c) => c.scene.id)).size +
    t(" 个场景", " settings") +
    " · " +
    cards.length +
    t(" 组中英对照", " comparisons");
  $("#language").textContent = t("English", "中文");
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").placeholder = t(
    "搜中文、英文或场景，比如「开空调」「打包」「inside out」",
    "Search for an expression or situation",
  );
  const longHint = $("#query").placeholder;
  const compact = window.matchMedia("(max-width:610px)");
  function setHint() {
    $("#query").placeholder = compact.matches
      ? t("搜中文或英文", "Search expressions")
      : longHint;
  }
  setHint();
  compact.addEventListener("change", setHint);
  $("#query").ariaLabel = t("搜索全部主题", "Search all topics");
  $("#topics").ariaLabel = $("#topic").ariaLabel = t(
    "选择主题",
    "Choose topic",
  );
  $("#type").ariaLabel = t("辨析类型", "Contrast type");
  $("#type").innerHTML =
    option("", t("全部类型", "All types")) +
    Object.entries(kinds)
      .map(([k, v]) => option(k, v))
      .join("");
  $("#reset").textContent = t("重置筛选", "Reset filters");
  $("#mix").innerHTML = icon("play") + t("混合练习", "Mix ten");
  setupVoice();
  function counters() {
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", savedOnly);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
  }
  function bookmark(c) {
    return (
      '<button class="bookmark" data-save="' +
      c.key +
      '" aria-pressed="' +
      saved.has(c.key) +
      '" aria-label="' +
      t("收藏这句", "Save expression") +
      '">' +
      icon("book") +
      "</button>"
    );
  }
  function cue(c, showHint = true) {
    return (
      '<div class="cue"><a class="picture" href="panorama.html?lang=' +
      lang +
      "#" +
      c.scene.id +
      '" aria-label="' +
      t("打开全景", "Open panorama") +
      '"><img width="448" height="224" alt="" src="' +
      c.scene.thumb +
      '"><b>' +
      esc(label(c)) +
      " ↗</b></a>" +
      '<div class="intent"><div class="row"><b>' +
      esc(local(c.group.title)) +
      " · " +
      kinds[c.kind] +
      "</b>" +
      bookmark(c) +
      "</div>" +
      '<h2 lang="zh-CN">' +
      esc(c.cue[1]) +
      "</h2>" +
      (showHint ? '<p lang="en">' + esc(c.cue[0]) + "</p>" : "") +
      "</div></div>"
    );
  }
  function detail(c) {
    const careful = ["R", "V", "T"].includes(c.kind);
    const heading =
      c.kind === "R"
        ? t("美国常用", "Common in the US")
        : c.kind === "T"
          ? t("贴合这次语气", "Fits this tone")
          : t("这里可以说", "Try saying");
    return (
      '<div class="comparisons">' +
      '<div class="before ' +
      (careful ? "neutral" : "") +
      '"><b>' +
      names[c.kind] +
      '</b><p lang="en">' +
      esc(c.literal) +
      "</p></div>" +
      '<div class="after"><b>' +
      heading +
      '</b><div class="row"><p lang="en">' +
      esc(c.natural) +
      "</p>" +
      audio(c.natural, t("朗读推荐句", "Play suggestion")) +
      "</div></div></div>" +
      '<div class="reason">' +
      icon("bulb") +
      "<p>" +
      esc(local(c.note)) +
      "</p></div>" +
      '<div class="response"><b>' +
      t("对方可能会说", "A possible reply") +
      '</b><div class="row"><div><p lang="en">' +
      esc(c.reply[0]) +
      '</p><p class="zh">' +
      esc(c.reply[1]) +
      "</p></div>" +
      audio(c.reply[0], t("朗读接话", "Play reply")) +
      "</div></div>"
    );
  }
  function filters() {
    const q = normalize($("#query").value)
      .replace(/(用英语)?(怎么说|怎么讲|英文怎么说)[？?]?$/, "")
      .trim();
    const type = $("#type").value;
    const result = cards.filter(
      (c) =>
        (!type || c.kind === type) &&
        (!savedOnly || saved.has(c.key)) &&
        (!q || c.search.includes(q)),
    );
    const list = [
      ["", any, result.length],
      ...everydayGroups.map((g) => [
        g.key,
        local(g.title),
        result.filter((c) => c.group === g).length,
      ]),
    ];
    if (category && !list.some(([k, , size]) => k === category && size))
      category = "";
    $("#topics").innerHTML = list
      .map(
        ([k, name, n]) =>
          '<button data-category="' +
          k +
          '" aria-pressed="' +
          (k === category) +
          '" ' +
          (n ? "" : "disabled") +
          "><span>" +
          esc(name) +
          "</span><small>" +
          n +
          "</small></button>",
      )
      .join("");
    $("#topic").innerHTML = list
      .filter(([k, , n]) => !k || n)
      .map(([k, name, n]) => option(k, name + " · " + n))
      .join("");
    $("#topic").value = category;
    return result.filter((c) => !category || c.group.key === category);
  }
  function browse(prefer) {
    stop();
    session = null;
    $("#session").hidden = true;
    $("#session").replaceChildren();
    $("#catalog").hidden = $(".actions").hidden = false;
    counters();
    visible = filters();
    selected = visible.includes(prefer) ? prefer : visible[0];
    const pos = visible.indexOf(selected);
    document.title = selected ? selected.cue[1] + " · " + title : title;
    $("#language").href =
      "everyday.html?lang=" +
      (cn ? "en" : "zh") +
      (selected ? "#" + selected.key : "");
    $("#position").innerHTML = visible.length
      ? "<strong>" +
        esc(category ? local(selected.group.title) : any) +
        "　" +
        (pos + 1) +
        " / " +
        visible.length +
        '</strong><button data-act="practice">' +
        icon("play") +
        t("练习当前列表", "Practice this list") +
        "</button>"
      : "";
    $("#example").innerHTML = selected
      ? "<article>" + cue(selected) + detail(selected) + "</article>"
      : '<div class="empty">' +
        (savedOnly && !saved.size
          ? t("点书签收藏想再练的表达。", "Bookmark any expression to save it.")
          : t("没找到，试试其他关键词。", "No matches. Try another search.")) +
        "</div>";
    $("#browse").innerHTML = selected
      ? '<button data-step="-1" ' +
        (!pos ? "disabled" : "") +
        ">" +
        icon("back") +
        t("上一句", "Previous") +
        '</button><button data-step="1" ' +
        (pos === visible.length - 1 ? "disabled" : "") +
        ">" +
        t("下一句", "Next") +
        icon("arrow") +
        "</button>"
      : "";
    $("#directory").innerHTML = visible
      .map(
        (c) =>
          '<a href="#' +
          c.key +
          '" ' +
          (c === selected ? 'aria-current="true"' : "") +
          "><small>" +
          esc(label(c)) +
          "</small><span>" +
          esc(local([c.cue[0], c.cue[1]])) +
          "</span></a>",
      )
      .join("");
  }
  function reset() {
    $("#query").value = $("#type").value = "";
    savedOnly = false;
    category = "";
  }
  function updateHash() {
    // Preserve the currently displayed example when a learner shares a filtered page.
    const hash = selected ? "#" + selected.key : "";
    if (location.hash !== hash) {
      try {
        window.history.replaceState(
          null,
          "",
          location.pathname + location.search + hash,
        );
      } catch {}
    }
  }
  function changeGroup(k) {
    category = k;
    browse();
    updateHash();
    $("#topics [aria-pressed=true]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  function route() {
    const key = location.hash.slice(1);
    const target = byId.get(key) || cards.find((c) => c.group.key === key);
    if (!target || !visible.includes(target)) {
      reset();
      category = target?.group.key || cards[0].group.key;
    }
    browse(target);
    window.scrollTo(0, 0);
  }
  function choose(c) {
    if (!c) return;
    if (location.hash === "#" + c.key) {
      browse(c);
      window.scrollTo(0, 0);
    } else location.hash = c.key;
  }
  $("#query").oninput = () => {
    category = "";
    browse();
    updateHash();
  };
  $("#type").onchange = () => {
    category = "";
    browse();
    updateHash();
  };
  $("#topic").onchange = (e) => changeGroup(e.target.value);
  $("#reset").onclick = () => {
    reset();
    browse();
    updateHash();
  };
  $("#saved").onclick = () => {
    const was = savedOnly;
    reset();
    savedOnly = !was;
    browse();
    updateHash();
  };
  $("#mix").onclick = () => begin(cards, 10);
  $("#review").onclick = () => begin(cards.filter((c) => missed.has(c.key)));
  function shuffled(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function begin(list, limit = list.length) {
    if (!list.length) return;
    session = {
      queue: shuffled(list).slice(0, limit),
      index: 0,
      wrong: [],
      mode: "choice",
    };
    $("#catalog").hidden = $(".actions").hidden = true;
    $("#session").hidden = false;
    document.title = title;
    question();
  }
  function question() {
    stop();
    const s = session,
      c = s.queue[s.index];
    s.graded = false;
    s.revealed = false;
    const title = t(
      "根据上面的中文和场合，哪句更贴切？",
      "Which line best matches the intent?",
    );
    const prompt =
      {
        R: t(
          "两句都能说。选更常见的美式说法。",
          "Both work. Pick the more typical US wording.",
        ),
        V: t(
          "两句都能说。选更准确传达中文重点的一句。",
          "Both can work. Which better captures the specified nuance?",
        ),
        T: t(
          "留意说话对象和这次想表达的语气。",
          "Choose the tone requested for this situation.",
        ),
      }[c.kind] || title;
    $("#session").innerHTML =
      '<div class="row quizbar"><button data-act="exit">' +
      icon("back") +
      t("返回对照", "Back to examples") +
      "</button><strong>" +
      (s.index + 1) +
      " / " +
      s.queue.length +
      "</strong></div>" +
      '<div class="modes"><button data-mode="choice" aria-pressed="' +
      (s.mode === "choice") +
      '">' +
      t("按情境选句", "Choose a line") +
      '</button><button data-mode="recall" aria-pressed="' +
      (s.mode === "recall") +
      '">' +
      t("先自己说", "Say it first") +
      "</button></div>" +
      "<article>" +
      cue(c, s.mode !== "recall") +
      '<div id="task">' +
      (s.mode === "choice"
        ? "<p>" +
          prompt +
          '</p><div class="answers">' +
          shuffled([c.literal, c.natural])
            .map(
              (v, i) =>
                '<button data-option="' +
                i +
                '" lang="en">' +
                esc(v) +
                "</button>",
            )
            .join("") +
          "</div>"
        : "<p>" +
          t(
            "看中文，试着用英语说一遍。",
            "Try saying it in English before checking.",
          ) +
          "</p>") +
      '<button data-act="reveal">' +
      t("看参考说法", "Show example") +
      '</button></div><div id="feedback" aria-live="polite"></div></article>';
    window.scrollTo(0, 0);
  }
  function grade(ok) {
    const s = session,
      c = s.queue[s.index];
    if (s.graded) return;
    s.graded = true;
    if (ok) missed.delete(c.key);
    else {
      missed.add(c.key);
      s.wrong.push(c);
    }
    persist("missed", missed);
    $("#rating").innerHTML =
      "<b>" +
      (ok ? t("已掌握", "Got it") : t("已加入错题", "Saved for review")) +
      '</b><button class="primary" data-act="next">' +
      (s.index === s.queue.length - 1
        ? t("查看结果", "Results")
        : t("下一题", "Next")) +
      icon("arrow") +
      "</button>";
    $("#rating button").focus({ preventScroll: true });
    $("#rating").scrollIntoView({ block: "nearest" });
  }
  function reveal(option) {
    const s = session,
      c = s.queue[s.index];
    if (s.revealed) return;
    s.revealed = true;
    const ok = option?.textContent === c.natural;
    for (const b of document.querySelectorAll("[data-mode]")) b.disabled = true;
    $("#task").hidden = true;
    const nuanced = ["T", "R", "V"].includes(c.kind);
    const verdict =
      option && nuanced
        ? t("你选了", "Your choice") + " · " + esc(option.textContent)
        : option
          ? (ok
              ? t("这句更贴合题意", "Good fit")
              : t("再看看场合和意思", "Check the intended meaning")) +
            " · " +
            esc(option.textContent)
          : t("对照你刚才的说法", "Compare your wording");
    $("#feedback").innerHTML =
      '<div class="verdict">' +
      verdict +
      "</div>" +
      detail(c) +
      '<div class="row" id="rating"><button data-act="retry">' +
      t("还想再练", "Review later") +
      '</button><button class="primary" data-act="got">' +
      (option ? t("明白了", "Got it") : t("说出来了", "Got it")) +
      "</button></div>";
    if (option && !nuanced) grade(ok);
    else $("#rating").scrollIntoView({ block: "nearest" });
  }
  function advance() {
    stop();
    const s = session;
    if (++s.index < s.queue.length) return question();
    $("#session").innerHTML =
      '<div class="finish"><h2>' +
      t("本轮掌握 ", "Got it ") +
      (s.queue.length - s.wrong.length) +
      " / " +
      s.queue.length +
      "</h2><p>" +
      t(
        "重练答对后，这句话会移出错题。",
        "Answer correctly to clear an item from review.",
      ) +
      '</p><div class="row"><button data-act="exit">' +
      t("返回对照", "Back to examples") +
      "</button>" +
      (s.wrong.length
        ? '<button class="primary" data-act="again">' +
          t("重练本轮错题", "Retry missed") +
          "</button>"
        : "") +
      "</div></div>";
    window.scrollTo(0, 0);
  }
  const action = {
    practice: () => begin(visible),
    exit: () => {
      browse(selected);
      updateHash();
      window.scrollTo(0, 0);
    },
    reveal: () => reveal(),
    next: advance,
    again: () => begin(session.wrong),
    retry: () => grade(false),
    got: () => grade(true),
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.speak) return speak(b);
    if (d.category !== undefined) return changeGroup(d.category);
    if (d.step)
      return choose(visible[visible.indexOf(selected) + Number(d.step)]);
    if (d.save) {
      const key = d.save;
      if (saved.has(key)) saved.delete(key);
      else saved.add(key);
      persist("saved", saved);
      b.setAttribute("aria-pressed", saved.has(key));
      counters();
      if (savedOnly && !session) {
        browse(selected);
        updateHash();
      }
    }
    if (d.act) action[d.act]();
    if (d.option !== undefined) reveal(b);
    if (d.mode) {
      session.mode = d.mode;
      question();
    }
  });
  $("#directory").onclick = (e) => {
    if (e.target.closest("a")?.hash === location.hash) window.scrollTo(0, 0);
  };
  window.addEventListener("hashchange", route);
  route();
})();
