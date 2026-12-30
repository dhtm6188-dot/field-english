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
    store,
    read,
  } = practiceKit("field-english.listening.");
  const groups = listeningGroups;
  const lessons = groups.flatMap((group) =>
    group.lessons.map((l) => ({ ...l, group })),
  );
  const cards = lessons.flatMap((lesson) =>
    lesson.examples.map((x, i) => ({
      ...x,
      lesson,
      n: i + 1,
      key: lesson.id + "/" + x.scene,
      place: scenes.get(x.scene),
      search: normalize(
        [
          lesson.id,
          lesson.base,
          lesson.hint,
          ...lesson.group.title,
          plain(x.line[0]),
          x.line[1],
          x.informal,
          x.expanded,
          scenes.get(x.scene).zh,
          scenes.get(x.scene).en,
          ...x.reply,
        ].join(" "),
      ),
    })),
  );
  const byId = new Map(cards.map((c) => [c.key, c]));
  const saved = readSet("saved", byId),
    missed = readSet("missed", byId);
  const name = (c) => (cn ? c.place.zh : c.place.en);
  const title = t(
    "为什么单词都认识，美国人说出来却听不懂？",
    "Understanding spoken American English",
  );
  document.documentElement.lang = t("zh-CN", "en");
  $("h1").textContent = title;
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = "replies.html?lang=" + lang;
  $("#talk").textContent = t("口头禅与接话", "Everyday replies");
  $("#language").textContent = t("English", "中文");
  $("#summary").textContent = t(
    "7 类声音变化 · 60 个听辨点 · 120 句美音精听",
    "7 sound patterns · 60 listening points · 120 American English clips",
  );
  $("#search").insertAdjacentHTML("afterbegin", icon("search"));
  $("#query").placeholder = t(
    "搜 didja、pick it up 或场景",
    "Search sounds, words or settings",
  );
  $("#query").ariaLabel = $("#query").placeholder;
  $("#picker").ariaLabel = $("#directory").ariaLabel = t(
    "听辨点",
    "Listening points",
  );
  $("#group").ariaLabel = t("声音变化", "Sound patterns");
  $("#group").innerHTML =
    '<option value="">' +
    t("全部类型", "All patterns") +
    "</option>" +
    groups
      .map(
        (g) =>
          '<option value="' +
          g.id +
          '">' +
          esc(local(g.title)) +
          " · " +
          g.lessons.length +
          "</option>",
      )
      .join("");
  $("#reset").textContent = t("重置", "Reset");
  let active,
    visible = [],
    filtered = [],
    onlySaved = false,
    blind = false,
    quiz = null;
  const speeds = [1, 0.8, 0.65];
  let speed = speeds.includes(Number(read("rate"))) ? Number(read("rate")) : 1;
  let playing = null;
  function stop() {
    if (!playing) return;
    const { el, button, timer, frame, pane } = playing;
    playing = null;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    el.pause();
    el.removeAttribute("src");
    el.load();
    button.classList.remove("playing");
    button.setAttribute("aria-pressed", "false");
    if (pane) {
      pane.style.setProperty("--played", "0%");
      pane.querySelector("input").value = 0;
    }
  }
  function play(button, offset = 0, seek = false) {
    const repeat = button.hasAttribute("data-loop"),
      same = playing?.button === button;
    stop();
    if (same && !seek) return;
    const c = byId.get(button.dataset.play);
    const pane = button.closest(".deck");
    const el = new Audio();
    const job = (playing = { el, button, pane, count: 0 });
    el.preload = "auto";
    el.src = button.hasAttribute("data-reply") ? c.replySrc : c.src;
    el.preservesPitch = true;
    $("#notice").textContent = "";
    button.classList.add("playing");
    button.setAttribute("aria-pressed", "true");
    const error = () => {
      if (playing !== job) return;
      stop();
      $("#notice").textContent = t(
        "无法播放，请检查音频文件或网络后再点播放。",
        "Audio unavailable. Check your connection or local files and press play.",
      );
    };
    function progress() {
      if (playing !== job || !pane) return;
      const amount = el.duration ? el.currentTime / el.duration : 0;
      pane.style.setProperty("--played", 100 * amount + "%");
      pane.querySelector("input").value = Math.round(amount * 1000);
      if (!el.ended) job.frame = requestAnimationFrame(progress);
    }
    function start() {
      if (playing !== job) return;
      job.count++;
      el.playbackRate = speed;
      el.play().catch(error);
    }
    el.onerror = error;
    el.onloadedmetadata = () => {
      if (playing === job && offset) el.currentTime = el.duration * offset;
    };
    el.onplaying = () => {
      cancelAnimationFrame(job.frame);
      progress();
    };
    el.onended = () => {
      if (playing !== job) return;
      if (repeat && job.count < 3) {
        job.timer = setTimeout(() => {
          if (playing === job) {
            el.currentTime = 0;
            start();
          }
        }, 750);
      } else stop();
    };
    start();
  }
  window.addEventListener("pagehide", stop);
  function rateBar() {
    return (
      '<div class="rates" role="group" aria-label="' +
      t("播放速度", "Speed") +
      '">' +
      speeds
        .map(
          (r) =>
            '<button data-rate="' +
            r +
            '" aria-pressed="' +
            (speed === r) +
            '">' +
            r +
            "×</button>",
        )
        .join("") +
      "</div>"
    );
  }
  function bookmark(c) {
    return (
      '<button class="bookmark" data-save="' +
      c.key +
      '" aria-pressed="' +
      saved.has(c.key) +
      '" aria-label="' +
      t("收藏这个场景", "Save this clip") +
      " · " +
      esc(name(c)) +
      '">' +
      icon("book") +
      "</button>"
    );
  }
  function picture(c, quizMode = false) {
    const inside =
      '<img width="448" height="224" alt="" src="' +
      c.place.thumb +
      '"><b>' +
      esc(name(c)) +
      (quizMode ? "" : " ↗") +
      "</b>";
    return quizMode
      ? '<div class="picture">' + inside + "</div>"
      : '<a class="picture" href="panorama.html?lang=' +
          lang +
          "#" +
          c.scene +
          '">' +
          inside +
          "</a>";
  }
  function player(c) {
    const bars = c.wave
      .map(
        (v, i) =>
          '<rect x="' +
          i * 5 +
          '" y="' +
          (51 - Math.max(v, 7) / 2) +
          '" width="3.3" height="' +
          Math.max(v, 7) +
          '" rx="1.6"/>',
      )
      .join("");
    const wave =
      '<svg viewBox="0 0 440 102" preserveAspectRatio="none" aria-hidden="true">' +
      bars +
      "</svg>";
    return (
      '<div class="deck"><button data-play="' +
      c.key +
      '" aria-label="' +
      t("播放或停止样句", "Play or stop clip") +
      '" aria-pressed="false" class="play">' +
      icon("play") +
      "<i></i></button>" +
      '<div class="wave">' +
      wave +
      '<div class="elapsed">' +
      wave +
      '</div><input type="range" min="0" max="1000" value="0" aria-label="' +
      t("从选中位置播放", "Play from this point") +
      '"></div>' +
      '<button data-loop data-play="' +
      c.key +
      '" aria-pressed="false" aria-label="' +
      t("重复三遍", "Repeat three times") +
      '">' +
      icon("review") +
      " ×3</button></div>"
    );
  }
  function solution(c) {
    return (
      '<div class="answer"><div class="row"><small>' +
      t("原句", "Transcript") +
      "</small>" +
      bookmark(c) +
      "</div>" +
      '<p class="target" lang="en">' +
      mark(c.line[0]) +
      '</p><p class="zh" lang="zh-CN">' +
      esc(c.line[1]) +
      "</p>" +
      (c.expanded
        ? '<p class="expand">' +
          t("展开", "Full form") +
          " · " +
          esc(c.expanded) +
          "</p>"
        : "") +
      '<div class="response"><div><small>' +
      t("对方可以这样接", "A possible reply") +
      '</small><p lang="en">' +
      esc(c.reply[0]) +
      '</p><p class="zh" lang="zh-CN">' +
      esc(c.reply[1]) +
      "</p></div>" +
      (c.replySrc
        ? '<button class="audio" data-play="' +
          c.key +
          '" data-reply aria-label="' +
          t("听回应", "Play reply") +
          '">' +
          icon("sound") +
          "</button>"
        : "") +
      "</div></div>"
    );
  }
  function topic(l) {
    return (
      '<div class="explain"><div class="sound"><span>' +
      t("常规写法", "Written form") +
      '</span><strong lang="en">' +
      esc(l.base) +
      "</strong>" +
      icon("arrow") +
      "<span>" +
      (l.group.id === "grammar"
        ? t("还原线索", "Expansion")
        : t("听感提示", "Listen for")) +
      '</span><strong lang="en">' +
      esc(l.hint) +
      "</strong></div><p>" +
      esc(local(l.note)) +
      "</p></div>"
    );
  }
  function update() {
    $("#saved").innerHTML = icon("book") + t("收藏 ", "Saved ") + saved.size;
    $("#saved").setAttribute("aria-pressed", onlySaved);
    $("#review").innerHTML =
      icon("review") + t("错题 ", "Review ") + missed.size;
    $("#review").disabled = !missed.size;
    $("#blind").textContent = blind
      ? t("显示讲解", "Show notes")
      : t("遮住原文", "Hide text");
    $("#blind").setAttribute("aria-pressed", blind);
    $("#mix").innerHTML =
      icon("play") +
      (onlySaved
        ? t("练收藏", "Practice saved")
        : filtered.length < cards.length
          ? t("练筛选结果", "Practice set")
          : t("混合练习", "Mix ten"));
    $("#mix").disabled = !filtered.length;
  }
  const heading = (l) =>
    l.group.id === "short" || l.group.id === "blend"
      ? l.hint.split(" · ")[0]
      : l.base;
  function filters() {
    const q = normalize($("#query").value)
        .replaceAll("’", "'")
        .replaceAll("'", ""),
      g = $("#group").value;
    filtered = cards.filter(
      (c) =>
        (!g || c.lesson.group.id === g) &&
        (!onlySaved || saved.has(c.key)) &&
        (!q || c.search.replaceAll("'", "").includes(q)),
    );
    visible = [...new Set(filtered.map((c) => c.lesson))];
  }
  function browse(focus) {
    stop();
    quiz = null;
    $("#session").hidden = true;
    $("#session").replaceChildren();
    $("#study").hidden = $(".actions").hidden = false;
    filters();
    update();
    if (!visible.includes(active)) active = visible[0];
    const l = active,
      position = visible.indexOf(l);
    document.title = l && !blind ? heading(l) + " · " + title : title;
    $("#language").href =
      "listen.html?lang=" +
      (cn ? "en" : "zh") +
      (l ? "#" + (focus || l.id) : "");
    $("#found").textContent =
      visible.length +
      t(" 个听辨点", " points") +
      " · " +
      filtered.length +
      t(" 句", " clips");
    const navText = (p, i) =>
      blind ? t("听辨点 ", "Point ") + (i + 1) : esc(heading(p));
    $("#directory").innerHTML = visible
      .map(
        (p, i) =>
          '<a href="#' +
          p.id +
          '"' +
          (l === p ? ' aria-current="true"' : "") +
          "><span>" +
          navText(p, i) +
          "</span><small>" +
          esc(local(p.group.title)) +
          "</small></a>",
      )
      .join("");
    $("#picker").innerHTML = visible
      .map(
        (p, i) =>
          '<option value="' +
          p.id +
          '" ' +
          (l === p ? "selected" : "") +
          ">" +
          navText(p, i) +
          "</option>",
      )
      .join("");
    $("#picker").hidden = !l;
    if (!l) {
      $("#panel").innerHTML =
        '<p class="empty">' +
        (onlySaved && !saved.size
          ? t("点原句旁的书签来收藏。", "Save a clip using its bookmark.")
          : t("没有匹配项，请重置筛选。", "No matches. Reset the filters.")) +
        "</p>";
      return;
    }
    const both = cards.filter((c) => c.lesson === l);
    const priority = (c) =>
      focus === c.key ? 2 : Number(filtered.includes(c));
    both.sort((a, b) => priority(b) - priority(a));
    const step = (d, k) =>
      visible[position + d]
        ? '<a href="#' +
          visible[position + d].id +
          '" aria-label="' +
          (d < 0 ? t("上一组", "Previous") : t("下一组", "Next")) +
          '">' +
          icon(k) +
          "</a>"
        : "<span></span>";
    $("#panel").innerHTML =
      '<div class="row heading"><h2>' +
      esc(local(l.group.title)) +
      '</h2><nav class="stepper">' +
      step(-1, "back") +
      "<b>" +
      (position + 1) +
      " / " +
      visible.length +
      "</b>" +
      step(1, "arrow") +
      "</nav>" +
      rateBar() +
      "</div>" +
      '<p class="intro-text">' +
      (blind
        ? t(
            "先听两句，再分别揭晓原文。",
            "Listen to both clips, then reveal each transcript.",
          )
        : esc(local(l.group.intro))) +
      "</p>" +
      (blind
        ? '<button class="uncover" data-uncover="topic">' +
          icon("bulb") +
          t("看听感线索", "Reveal listening clue") +
          '</button><div id="clue" hidden>' +
          topic(l) +
          "</div>"
        : topic(l)) +
      '<div class="twocases">' +
      both
        .map(
          (c) =>
            '<article class="sample" data-key="' +
            c.key +
            '">' +
            picture(c) +
            player(c) +
            (blind
              ? '<button class="uncover" data-uncover="line">' +
                t("看这句原文", "Reveal this line") +
                "</button><div hidden>" +
                solution(c) +
                "</div>"
              : solution(c)) +
            "</article>",
        )
        .join("") +
      "</div>" +
      '<div class="row below"><small>' +
      t(
        "波形可定位。点 ×3 留出跟读间隔。",
        "Use the waveform to seek. Repeat ×3 leaves time to echo.",
      ) +
      '</small><button data-act="pair" class="primary">' +
      icon("play") +
      t("练这两句", "Practice both") +
      "</button></div>" +
      '<p class="foot">' +
      t(
        "美音合成示范。听感会因说话人和语境而异。120 句原句均可播放，日常缩略另有 20 句有声回应。",
        "Synthetic US English. Pronunciation varies by speaker and context. All 120 prompts and 20 replies in Everyday reductions have audio.",
      ) +
      "</p>";
  }
  function clear() {
    $("#query").value = $("#group").value = "";
    onlySaved = false;
  }
  function route() {
    const id = location.hash.slice(1),
      exact = byId.get(id);
    active = exact?.lesson || lessons.find((l) => l.id === id) || lessons[0];
    if (!visible.includes(active) || exact) clear();
    browse(exact?.key);
    $("#directory [aria-current]")?.scrollIntoView({ block: "nearest" });
    window.scrollTo(0, 0);
  }
  function filter() {
    browse();
    const hash = active ? "#" + active.id : "";
    try {
      history.replaceState(
        null,
        "",
        location.pathname + location.search + hash,
      );
    } catch {}
  }
  $("#query").oninput = filter;
  $("#group").onchange = () => {
    active = null;
    filter();
  };
  $("#reset").onclick = () => {
    clear();
    active = null;
    blind = false;
    filter();
  };
  $("#saved").onclick = () => {
    const was = onlySaved;
    clear();
    onlySaved = !was;
    filter();
  };
  $("#picker").onchange = (e) => (location.hash = e.target.value);
  $("#blind").onclick = () => {
    blind = !blind;
    browse(location.hash.slice(1));
  };
  $("#mix").onclick = () =>
    begin(filtered, filtered.length === cards.length ? 10 : filtered.length);
  $("#review").onclick = () => begin(cards.filter((c) => missed.has(c.key)));
  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const modes = {
    choose: t("听音选句", "Choose"),
    gap: t("补听漏词", "Fill gap"),
    write: t("整句听写", "Dictation"),
    echo: t("听完接话", "Reply"),
  };
  function begin(list, count = list.length) {
    if (!list.length) return;
    quiz = {
      queue: shuffle(list).slice(0, count),
      pos: 0,
      wrong: [],
      mode: "choose",
    };
    $("#study").hidden = $(".actions").hidden = true;
    $("#session").hidden = false;
    document.title = title;
    next();
  }
  function next() {
    quiz.c = quiz.queue[quiz.pos];
    quiz.opts = shuffle([plain(quiz.c.line[0]), quiz.c.foil]);
    quiz.done = false;
    question();
  }
  function question() {
    stop();
    const { c, mode, opts } = quiz;
    const task =
      mode === "choose"
        ? "<p>" +
          t(
            "哪一句与录音一致？按常规写法选择。",
            "Which written sentence matches the recording?",
          ) +
          '</p><div class="answers">' +
          opts
            .map(
              (s, i) =>
                '<button lang="en" data-choice="' +
                i +
                '"><b>' +
                "AB"[i] +
                "</b>" +
                esc(s) +
                "</button>",
            )
            .join("") +
          "</div>"
        : mode === "write" || mode === "gap"
          ? '<form><label for="attempt">' +
            (mode === "gap"
              ? t("把空缺处的词按原句补全。", "Type just the missing words.") +
                '<span class="gapped" lang="en">' +
                esc(c.line[0]).replace(/\*[^*]+\*/, "<mark>_____</mark>") +
                "</span>"
              : t(
                  "写出听到的整句。忽略大小写和标点。",
                  "Type the whole sentence. Case and punctuation are ignored.",
                )) +
            '</label><div class="row"><input id="attempt" lang="en" required autocapitalize="off" autocomplete="off" spellcheck="false"><button class="primary">' +
            t("核对", "Check") +
            "</button></div></form>"
          : "<p>" +
            t(
              "听完先用自己的话接一句，再看参考回应。",
              "Say what you would say next, then compare with one possible reply.",
            ) +
            "</p>";
    $("#session").innerHTML =
      '<div class="quizbar"><button data-act="exit">' +
      icon("back") +
      t("返回精听", "Back") +
      "</button><b>" +
      (quiz.pos + 1) +
      " / " +
      quiz.queue.length +
      "</b>" +
      rateBar() +
      '</div><div class="modes">' +
      Object.entries(modes)
        .map(
          ([k, v]) =>
            '<button data-mode="' +
            k +
            '" aria-pressed="' +
            (mode === k) +
            '">' +
            v +
            "</button>",
        )
        .join("") +
      '</div><article><div class="exam">' +
      picture(c, true) +
      player(c) +
      '</div><div id="task">' +
      task +
      '<button data-act="reveal">' +
      t("看原句与讲解", "Show transcript and notes") +
      '</button></div><div id="result" aria-live="polite"></div></article>';
    if (mode === "write" || mode === "gap")
      $("#attempt").form.onsubmit = (e) => {
        e.preventDefault();
        const v = $("#attempt").value.trim();
        if (v) reveal(v);
      };
    window.scrollTo(0, 0);
    play($("#session .play"));
  }
  function grade(ok) {
    const { c, wrong, queue, pos } = quiz;
    if (quiz.done) return;
    quiz.done = true;
    if (ok) missed.delete(c.key);
    else {
      missed.add(c.key);
      wrong.push(c);
    }
    persist("missed", missed);
    $("#rating").innerHTML =
      "<b>" +
      (ok ? t("已掌握", "Got it") : t("已加入错题", "Added to review")) +
      '</b><button class="primary" data-act="next">' +
      (pos + 1 === queue.length
        ? t("看结果", "Results")
        : t("下一句", "Next")) +
      icon("arrow") +
      "</button>";
    $("#rating button").focus({ preventScroll: true });
  }
  function reveal(answer) {
    stop();
    const { c } = quiz;
    $("#task").hidden = true;
    for (const b of document.querySelectorAll("[data-mode]")) b.disabled = true;
    const ok =
      answer &&
      (quiz.mode === "gap"
        ? matchesGap(c, answer)
        : matchesTranscript(c, answer));
    $("#result").innerHTML =
      (answer
        ? '<div class="chosen">' +
          (ok ? t("听对了", "Correct") : t("你的答案", "Your answer")) +
          " · " +
          esc(answer) +
          "</div>"
        : "") +
      solution(c) +
      topic(c.lesson) +
      '<div class="row" id="rating"><button data-act="retry">' +
      t("再练", "Try again") +
      '</button><button class="primary" data-act="got">' +
      t("听懂了", "Got it") +
      "</button></div>";
    if (answer) grade(ok);
    $("#result").scrollIntoView({ block: "nearest" });
  }
  function advance() {
    stop();
    if (++quiz.pos < quiz.queue.length) return next();
    const { queue, wrong } = quiz;
    $("#session").innerHTML =
      '<div class="finish"><h2>' +
      t("本轮掌握 ", "Got it ") +
      (queue.length - wrong.length) +
      " / " +
      queue.length +
      "</h2>" +
      "<p>" +
      t(
        "重练答对后，该句会从错题移除。",
        "A correct answer removes a clip from review.",
      ) +
      "</p>" +
      '<div class="row"><button data-act="exit">' +
      t("返回精听", "Back to study") +
      "</button>" +
      (wrong.length
        ? '<button class="primary" data-act="again">' +
          t("重练本轮错题", "Retry missed") +
          "</button>"
        : "") +
      "</div></div>";
    window.scrollTo(0, 0);
  }
  const actions = {
    pair: () => begin(cards.filter((c) => c.lesson === active)),
    exit: () => {
      browse();
      window.scrollTo(0, 0);
    },
    next: advance,
    retry: () => grade(false),
    got: () => grade(true),
    again: () => begin(quiz.wrong),
    reveal: () => reveal(),
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.play) return play(b);
    if (d.rate) {
      speed = Number(d.rate);
      store("rate", String(speed));
      for (const btn of document.querySelectorAll("[data-rate]"))
        btn.setAttribute(
          "aria-pressed",
          String(Number(btn.dataset.rate) === speed),
        );
      if (playing) playing.el.playbackRate = speed;
    }
    if (d.uncover) {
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
    if (d.choice !== undefined) reveal(quiz.opts[Number(d.choice)]);
    if (d.act) actions[d.act]();
  });
  document.addEventListener("change", (e) => {
    if (e.target.matches(".wave input"))
      play(
        e.target.closest(".deck").querySelector(".play"),
        Math.min(0.98, e.target.value / 1000),
        true,
      );
  });
  window.addEventListener("hashchange", route);
  route();
})();
