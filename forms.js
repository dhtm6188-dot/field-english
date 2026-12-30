(() => {
  "use strict";
  const kit = practiceKit("field-english.forms.");
  const {
    $,
    esc,
    icon,
    scenes,
    speak,
    stop,
    audio,
    setupVoice,
    readSet,
    persist,
  } = kit;
  const { sheets, keys, answer, match, error, draft, hints } = formModel;
  let { cn, lang } = kit,
    active,
    person = 0,
    mode = "guide",
    demo = false,
    focusKey,
    tab,
    stage;
  const local = (pair) => pair[cn ? 1 : 0],
    tr = (a, b) => (cn ? a : b);
  const text = (id, value) => ($(id).textContent = value);
  const set = (id, content) => ($(id).innerHTML = content);
  const langCode = () => (cn ? "zh-CN" : "en");
  const student = (i) => (i ? "Grace May Chen" : "Minghao Lin");
  const kind = (m) =>
    ({
      guide: tr("逐栏学", "Guided"),
      solo: tr("自己填", "Practice"),
      fix: tr("找 3 处错", "Fix 3 errors"),
    })[m];
  const modal = $("#panel"),
    mobile = () => matchMedia("(max-width: 970px)").matches;
  const allKeys = new Set(
    sheets.flatMap((f) =>
      f.keys.flatMap((k) => [0, 1].map((i) => f.id + "/" + i + "/" + k)),
    ),
  );
  const milestones = new Set(
    sheets.flatMap((f) =>
      [0, 1].flatMap((i) =>
        ["fill", "fix"].map((m) => f.id + "/" + i + "/" + m),
      ),
    ),
  );
  const missed = readSet("review", allKeys),
    done = readSet("completed", milestones);
  // Answers are held only in this tab. Persist only known sheet and field IDs.
  const sessions = new Map();
  function begin() {
    const key =
      active.id + "/" + person + "/" + (mode === "fix" ? "fix" : "fill");
    if (!sessions.has(key))
      sessions.set(key, {
        values: mode === "fix" ? draft(active, person) : {},
        errors: new Map(),
        checkedFields: new Set(),
        checked: false,
        key,
      });
    stage = sessions.get(key);
  }
  const syncProgress = () => {
    const n = new Set(
      Array.from(done, (key) => key.split("/").slice(0, 2).join("/")),
    ).size;
    text(
      "#summary",
      tr(
        "8 个场景 · 32 张模拟表格 · 两套虚构资料 · 已练成 ",
        "8 settings · 32 forms · Two fictional profiles · Completed ",
      ) +
        n +
        " / 32",
    );
    for (const elem of document.querySelectorAll("#sheets a")) {
      const id = elem.hash.slice(1);
      elem.classList.toggle(
        "cleared",
        done.has(id + "/" + person + "/" + (mode === "fix" ? "fix" : "fill")),
      );
    }
  };
  const vid = (k) => active.id + "/" + person + "/" + k;
  const display = (k, i) =>
    answer(k, i).replaceAll(";", " · ") || tr("留空", "Leave blank");
  const get = (k) => stage.values[k] ?? "";
  const index = (f) => String(sheets.indexOf(f) + 1).padStart(2, "0");
  const b = (action, title, cls = "") =>
    `<button type="button" class="${cls}" data-do="${action}">${title}</button>`;
  function heading() {
    document.documentElement.lang = langCode();
    const title = tr(
      "在美国生活，这些英文表格到底怎么填？",
      "How to fill out everyday US forms",
    );
    document.title = local(active.title) + " · " + title;
    $("h1").textContent = title;
    $("#summary").textContent = tr(
      "8 个场景 · 32 张模拟表格 · 每张两套虚构资料",
      "8 settings · 32 practice forms · Two fictional profiles per form",
    );
    $(".brand").href = "index.html?lang=" + lang;
    $("#talk").href = "signs.html?lang=" + lang;
    $("#talk").textContent = tr("看懂标识", "Signs");
    $("#language").textContent = tr("English", "中文");
    set("#search", icon("search") + tr("查字段", "Find a field"));
    set("#review", icon("review") + tr("错题 ", "Review ") + missed.size);
    set(
      "#print",
      icon("book") +
        (demo ? tr("打印答案", "Print key") : tr("打印练习", "Print")),
    );
    set(
      "#topics",
      formTopics
        .map(
          (topic) =>
            `<a href="#${topic.forms[0].id}" ${active.topic === topic ? 'aria-current="page"' : ""}>${esc(local(topic.title))}</a>`,
        )
        .join(""),
    );
    set(
      "#sheets",
      active.topic.forms
        .map(
          (s, i) =>
            `<a href="#${s.id}" ${active.id === s.id ? 'aria-current="page"' : ""}><b>0${i + 1}</b>${esc(local(s.title))}</a>`,
        )
        .join(""),
    );
    set(
      "#safety",
      icon("bulb") +
        `<span>${tr("只用资料卡里的虚构信息。请勿输入真实个人资料。本页不提交表格，刷新即清除填写内容。", "Use the fictional details only. Do not enter personal data. Nothing is submitted. Refreshing clears your entries.")}</span>`,
    );
    $("#close").ariaLabel = tr("关闭", "Close");
    $("#topics").ariaLabel = tr("场景", "Settings");
    $("#sheets").ariaLabel = tr("模拟表格", "Forms");
  }
  function refs() {
    const place = scenes.get(active.scene);
    const entries = formReference.facts(active, person, cn);
    return `<div class="reference-card"><a class="landscape" href="panorama.html?lang=${lang}#${active.scene}/${active.point}"><img alt="" src="${place.thumb}"/><span>${esc(place[lang])} ↗</span></a>
 <div class="ref-caption"><div class="avatar">${person ? "B" : "A"}</div><div><strong lang="en">${student(person)}</strong><small>${tr("虚构资料卡 · 根据下列信息填写", "Fictional profile · Use these facts")}</small></div></div>
 <dl>${entries.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>`;
  }
  const format = (k) => {
    const f = formFields[k];
    return f.type === "y" ? null : hints[f.type];
  };
  function coach() {
    const f = formFields[focusKey],
      k = focusKey;
    const hint = format(k);
    return `<div class="coach"><div class="bar"><span>${tr("当前栏位", "Field guide")} · ${active.keys.indexOf(k) + 1} / ${active.keys.length}</span>
 ${audio(f.label[0])}</div>
 <h3 lang="en">${esc(f.label[0])}</h3>${cn ? `<strong>${esc(f.label[1])}</strong>` : ""}
 <p>${esc(local(f.tip))}</p>
 ${hint ? `<span class="format">${tr("格式", "Format")} · ${hint}</span>` : ""}
 <details class="example"><summary>${tr("看本栏参考填法", "Reveal example")}</summary><strong>${esc(display(k, person))}</strong></details>
 ${!demo ? b("one", icon("check") + tr("核对本栏", "Check field"), "one") : ""}<div class="fieldReview" role="status"></div>
 <div class="bar parts">${b("prevField", icon("back") + tr("上一栏", "Previous"))}${b("nextField", tr("下一栏", "Next") + icon("arrow"))}</div></div>`;
  }
  function talk() {
    const line = (who, pair) =>
      `<div class="exchange"><strong>${who}</strong><div><p lang="en">${esc(pair[0])}</p>${cn ? `<p>${esc(pair[1])}</p>` : ""}</div>${audio(pair[0])}</div>`;
    return `<section class="help"><h3>${tr("不会填，怎么问？", "How to ask for help")}</h3>${line("A", active.ask)}${line("B", active.reply)}${b("play", icon("play") + tr("连听对话", "Play both"))}</section>`;
  }
  function updateCoach() {
    set("#rightCol", coach() + talk());
    if (tab === "coach") set("#body", coach() + talk());
    for (const p of document.querySelectorAll(".coach")) {
      p.querySelector('[data-do="prevField"]').disabled =
        focusKey === active.keys[0];
      p.querySelector('[data-do="nextField"]').disabled =
        focusKey === active.keys.at(-1);
    }
    for (const el of document.querySelectorAll(".field"))
      el.classList.toggle("current", el.dataset.key === focusKey);
    fieldStatus();
    textDock();
  }
  function textDock() {
    set(
      "#dock",
      b("ref", icon("book") + tr("资料卡", "Profile")) +
        b("coach", icon("bulb") + tr("本栏讲解", "Guide")) +
        b(
          demo ? "back" : "check",
          demo ? tr("返回", "Back") : tr("核对整表", "Check"),
          "main-btn",
        ),
    );
  }
  function control(k) {
    const f = formFields[k],
      val = demo ? answer(k, person) : get(k),
      id = "input-" + k,
      disabled = demo ? " disabled" : "";
    const attrs = `id="${id}" aria-labelledby="label-${k}" aria-describedby="msg-${k}" autocomplete="off"${disabled}`;
    if (f.type === "s")
      return `<select ${attrs}><option value="">Select…</option>${f.options.map((o) => `<option value="${esc(o)}" ${o === val ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
    if (f.options) {
      const multi = f.type === "m";
      return `<div class="options" role="group" aria-labelledby="label-${k}">${f.options.map((o, i) => `<label><input type="${multi ? "checkbox" : "radio"}" id="${id}-${i}" name="option-${k}" value="${esc(o)}" ${val.split(";").includes(o) ? "checked" : ""} aria-describedby="msg-${k}"${disabled}>${esc(o)}</label>`).join("")}</div>`;
    }
    const inputmode =
      {
        phone: "tel",
        zip: "numeric",
        year: "numeric",
        int: "numeric",
        oz: "numeric",
        usd: "decimal",
        email: "email",
        url: "url",
      }[f.type] || "text";
    const placeholder = demo && !val ? tr("留空", "Blank") : format(k) || "";
    return `<input type="text" ${attrs} autocapitalize="off" spellcheck="false" maxlength="120" inputmode="${inputmode}" placeholder="${esc(placeholder)}" value="${esc(val)}">`;
  }
  function field(k) {
    const f = formFields[k],
      wide =
        f.type === "m" ||
        f.type === "r" ||
        f.label[0].length > 28 ||
        Math.max(...f.values.map((x) => x.length)) > 26;
    const id = "input-" + k + (f.options && f.type !== "s" ? "-0" : "");
    return `<div class="field ${wide ? "wide" : ""}" data-key="${k}">
 <div class="field-title"><label lang="en" for="${id}" id="label-${k}">${esc(f.label[0])}${!answer(k, person) ? "<small> (Optional)</small>" : ""}</label>
 <button type="button" data-info="${k}" aria-label="${tr("讲解 ", "Explain ")}${esc(f.label[0])}">?</button></div>
 ${cn && mode === "guide" ? `<p class="zh">${esc(f.label[1])}</p>` : ""}
 ${f.type === "m" ? "<small>Check all that apply</small>" : ""}
 ${control(k)}<p class="msg" id="msg-${k}"></p></div>`;
  }
  function render() {
    stop();
    begin();
    heading();
    const s = active;
    set(
      "#profile",
      [0, 1]
        .map(
          (i) =>
            `<button data-profile="${i}" aria-pressed="${person === i}">${tr("资料 ", "Case ")}${i ? "B" : "A"}</button>`,
        )
        .join(""),
    );
    set(
      "#mode",
      ["guide", "solo", "fix"]
        .map(
          (m) =>
            `<button data-mode="${m}" aria-pressed="${mode === m}">${kind(m)}</button>`,
        )
        .join(""),
    );
    $("#demo").textContent = demo
      ? tr("返回我的填写", "Back to my work")
      : tr("看整表示范", "View example");
    $("#demo").setAttribute("aria-pressed", demo);
    set("#leftCol", refs());
    set(
      "#paperHead",
      `<div class="bar doc-line"><span>${tr("英语练习", "PRACTICE")}　${index(s)} / 32</span><b>${demo ? "ANSWER KEY" : "SAMPLE ONLY"}</b></div>
 <h2 lang="en">${esc(s.title[0])}</h2>
 <div class="meta">${demo ? tr("只读示范，你的输入仍保留在当前页。", "Read-only example. Your entries are kept on this page.") : mode === "fix" ? tr("表里预先放了三处错误。对照资料找出来并改正。", "This draft starts with three errors. Find and fix them.") : tr("按资料卡填写，点栏名旁的 ? 查看讲解。", "Use the profile and select ? for help with a field.")}</div>`,
    );
    set(
      "#practice",
      s.sections
        .map(
          (
            [part, ...ks],
            i,
          ) => `<fieldset><legend><b>${String(i + 1).padStart(2, "0")}</b>${esc(formReference.sections[part][0])}${cn && mode === "guide" ? `<small>${esc(formReference.sections[part][1])}</small>` : ""}</legend>
 <div class="fieldset">${ks.map(field).join("")}</div></fieldset>`,
        )
        .join(""),
    );
    set(
      "#tools",
      `<div id="meter"></div><div class="bar">${demo ? b("back", tr("返回练习", "Back to practice"), "main-btn") : b("reset", icon("review") + tr("重练本表", "Reset")) + b("check", icon("check") + tr("核对整表", "Check answers"), "main-btn")}</div>`,
    );
    const at = sheets.indexOf(s);
    const step = (j, caption) =>
      sheets[at + j]
        ? `<a href="#${sheets[at + j].id}">${caption} · ${esc(local(sheets[at + j].title))}</a>`
        : "<span></span>";
    set(
      ".paging",
      step(-1, tr("← 上一张", "← Prev")) + step(1, tr("下一张 →", "Next →")),
    );
    set(
      "#footnote",
      `<a href="docs/forms-practice.pdf" download>${tr("练习册", "Worksheets")} PDF ↓</a><a href="docs/forms-key.pdf" download>${tr("答案册", "Answer key")} PDF ↓</a><a href="docs/forms.csv" download>${tr("下载逐栏中英对照表", "Download field guide")} ↓</a><p>${tr("模拟表格只用于语言学习，真实办理时请看具体机构的说明。页面只记录练习进度和错题编号。", "Fictional language exercises. Follow the actual provider’s instructions. Only progress and missed field IDs are saved.")}</p>`,
    );
    updateCoach();
    refresh();
  }
  function fieldStatus() {
    for (const node of document.querySelectorAll(".fieldReview")) {
      node.textContent =
        demo || !stage.checkedFields.has(focusKey)
          ? ""
          : stage.errors.has(focusKey)
            ? local(stage.errors.get(focusKey))
            : tr("本栏正确", "This field matches.");
      node.classList.toggle("wrong", stage.errors.has(focusKey));
    }
  }
  function refresh() {
    syncProgress();
    fieldStatus();
    const total = active.keys.length,
      filled = active.keys.filter((k) => get(k)).length;
    const complete = stage.checked && !stage.errors.size;
    const count = stage.checked ? total - stage.errors.size : filled;
    for (const el of document.querySelectorAll(".field")) {
      const k = el.dataset.key,
        wrong = !demo && stage.checkedFields.has(k) && stage.errors.has(k);
      el.classList.toggle("bad", wrong);
      el.classList.toggle("ok", !demo && stage.checkedFields.has(k) && !wrong);
      el.querySelector(".msg").textContent = wrong
        ? local(stage.errors.get(k))
        : "";
      el.querySelectorAll("input,select").forEach((node) =>
        node.setAttribute("aria-invalid", String(wrong)),
      );
    }
    $("#tools").hidden = demo;
    set(
      "#meter",
      `<span>${stage.checked ? tr("核对正确", "Correct") : tr("已填写", "Filled")} · ${count} / ${total}</span><progress value="${count}" max="${total}"></progress>`,
    );
    const report = $("#report");
    report.hidden = demo || !stage.checked;
    report.classList.toggle("pass", complete);
    report.innerHTML = complete
      ? icon("check") +
        tr(
          "本表全部正确，含应留空的栏位。",
          "All fields match, including any intentional blanks.",
        ) +
        b("again", tr("换资料练习", "Switch case"))
      : `<strong>${tr("还需修改 ", "Review ")}${stage.errors.size}${tr(" 栏", " fields")}</strong>${b("wrong", tr("定位下一处", "Next issue") + " ↓")}`;
    set("#review", icon("review") + tr("错题 ", "Review ") + missed.size);
  }
  function mark(k) {
    stage.checkedFields.add(k);
    const err = error(k, get(k), person),
      id = vid(k);
    if (err) {
      stage.errors.set(k, err);
      missed.add(id);
    } else {
      stage.errors.delete(k);
      missed.delete(id);
    }
  }
  function check() {
    if (demo) return;
    stop();
    stage.checked = true;
    for (const k of active.keys) mark(k);
    persist("review", missed);
    if (!stage.errors.size) {
      done.add(stage.key);
      persist("completed", done);
    }
    refresh();
    if (stage.errors.size) goField(stage.errors.keys().next().value);
    else $("#report").scrollIntoView({ block: "center" });
  }
  function goField(k, focus = true) {
    if (!active.keys.includes(k)) return;
    focusKey = k;
    updateCoach();
    const el = $('.field[data-key="' + k + '"]');
    el.scrollIntoView({ block: "center" });
    if (focus && !demo && !modal.open)
      el.querySelector("input,select").focus({ preventScroll: true });
  }
  function activate(e) {
    const root = e.target.closest(".field");
    if (root && root.dataset.key !== focusKey) {
      focusKey = root.dataset.key;
      updateCoach();
    }
  }
  $("#practice").addEventListener("focusin", activate);
  $("#practice").addEventListener("click", activate);
  $("#practice").addEventListener("submit", (e) => e.preventDefault());
  $("#practice").addEventListener("input", (e) => {
    const input = e.target;
    if (demo || !input.matches("input,select")) return;
    const root = input.closest(".field"),
      k = root.dataset.key,
      f = formFields[k];
    stage.values[k] =
      f.options && f.type !== "s"
        ? [...root.querySelectorAll(":checked")].map((x) => x.value).join(";")
        : input.value;
    if (stage.checkedFields.has(k)) {
      mark(k);
      persist("review", missed);
      if (stage.checked && !stage.errors.size) {
        done.add(stage.key);
        persist("completed", done);
      }
    }
    refresh();
  });
  $("#practice").addEventListener("keydown", (e) => {
    if (
      e.key === "Enter" &&
      !e.isComposing &&
      e.target.matches('input[type="text"]')
    ) {
      e.preventDefault();
      const next = active.keys[active.keys.indexOf(focusKey) + 1];
      if (next) goField(next);
      else check();
    }
  });
  function openPanel(type) {
    stop();
    tab = type;
    const titles = {
      ref: tr("虚构资料卡", "Fictional profile"),
      coach: tr("逐栏讲解", "Field guide"),
      search: tr("查字段与表格", "Find a field or form"),
      review: tr("需要再练的栏位", "Review fields"),
      reset: tr("重练本表", "Reset this exercise"),
    };
    text("#panel .dialogHead strong", titles[type]);
    if (type === "ref") set("#body", refs());
    else if (type === "coach") updateCoach();
    else if (type === "reset")
      set(
        "#body",
        `<p>${tr("重置这套资料的当前练习？其他表格和资料不受影响。", "Reset this exercise only? Your other forms and cases will be kept.")}</p><div class="bar">${b("cancel", tr("取消", "Cancel"))}${b("confirm", tr("重新开始", "Reset"), "main-btn")}</div>`,
      );
    else if (type === "search") {
      set(
        "#body",
        `<input id="query" type="search" autocomplete="off" placeholder="${tr("搜 ZIP、租金、First Name、日期…", "Search ZIP, rent, date, name…")}" aria-label="${titles.search}"><div id="results"></div>`,
      );
      $("#query").oninput = search;
      search();
    } else {
      const links = [...missed]
        .map((id) => {
          const [group, sheet, i, k] = id.split("/"),
            f = keys.get(group + "/" + sheet);
          return link(f, k, +i);
        })
        .join("");
      set(
        "#body",
        `<p>${tr("核对后有误的栏位会留在这里，改对后自动移除。只保存编号，不保存你填写的内容。", "After checking, missed fields stay here until corrected. Only IDs are saved.")}</p><div class="resultList">${links || tr("还没有错题。", "Nothing to review yet.")}</div>`,
      );
    }
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    if (type === "search") $("#query").focus();
  }
  function link(f, k, i) {
    const label = k ? formFields[k].label : f.title;
    return `<button data-jump="${f.id}" data-field="${k || ""}" data-person="${i}"><b>${esc(label[0])}${cn ? " · " + esc(label[1]) : ""}</b><small>${esc(local(f.topic.title))} · ${esc(local(f.title))} · ${i ? "B" : "A"}</small></button>`;
  }
  function search() {
    const q = $("#query").value.trim().toLowerCase();
    const results = [];
    for (const f of sheets) {
      if (
        !q ||
        f.title.concat(f.topic.title).join(" ").toLowerCase().includes(q)
      )
        results.push(link(f, null, person));
      if (q)
        for (const k of f.keys) {
          const field = formFields[k];
          if (field.label.concat(field.tip).join(" ").toLowerCase().includes(q))
            results.push(link(f, k, person));
        }
    }
    set(
      "#results",
      `<div class="resultList">${results.join("") || tr("没有匹配的字段", "No matches")}</div>`,
    );
  }
  function route() {
    if (modal.open) modal.close();
    const [topic, slug, k] = location.hash.slice(1).split("/");
    active =
      keys.get(topic + "/" + slug) ||
      sheets.find((s) => s.topic.id === topic) ||
      sheets[0];
    demo = false;
    focusKey = active.keys.includes(k) ? k : active.keys[0];
    render();
    if (k && active.keys.includes(k)) {
      goField(k, false);
      if (mobile()) openPanel("coach");
    } else window.scrollTo(0, 0);
  }
  function swap() {
    person = 1 - person;
    demo = false;
    focusKey = active.keys[0];
    render();
  }
  const ops = {
    one: () => {
      if (demo) return;
      mark(focusKey);
      persist("review", missed);
      if (stage.checkedFields.size === active.keys.length) {
        check();
        return;
      }
      refresh();
    },
    check,
    again: swap,
    ref: () => openPanel("ref"),
    coach: () => openPanel("coach"),
    prevField: () => goField(active.keys[active.keys.indexOf(focusKey) - 1]),
    nextField: () => goField(active.keys[active.keys.indexOf(focusKey) + 1]),
    wrong: () => {
      const list = [...stage.errors.keys()];
      if (list.length)
        goField(list[(list.indexOf(focusKey) + 1) % list.length]);
    },
    back: () => {
      demo = false;
      render();
    },
    reset: () => openPanel("reset"),
    cancel: () => modal.close(),
    confirm: () => {
      modal.close();
      sessions.delete(stage.key);
      focusKey = active.keys[0];
      render();
      goField(focusKey, false);
    },
  };
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn || btn.disabled) return;
    const d = btn.dataset;
    if (d.speak) return btn.classList.contains("playing") ? stop() : speak(btn);
    if (d.jump) {
      person = Number(d.person);
      mode = "guide";
      modal.close();
      const hash = "#" + d.jump + (d.field ? "/" + d.field : "");
      if (location.hash === hash) route();
      else location.hash = hash;
      return;
    }
    if (d.info) {
      focusKey = d.info;
      updateCoach();
      if (mobile()) openPanel("coach");
      else $("#rightCol .coach").scrollIntoView({ block: "nearest" });
    }
    if (d.profile != null && Number(d.profile) !== person) swap();
    if (d.mode) {
      mode = d.mode;
      demo = false;
      render();
    }
    if (d.do === "play") {
      const section = btn.closest(".help");
      if (section.querySelector(".playing")) return stop();
      const [a, r] = section.querySelectorAll(".audio");
      return speak(a, () => speak(r));
    }
    if (ops[d.do]) ops[d.do]();
  });
  $("#demo").onclick = () => {
    demo = !demo;
    render();
  };
  $("#language").onclick = () => {
    cn = !cn;
    lang = cn ? "zh" : "en";
    try {
      const u = new URL(location.href);
      u.searchParams.set("lang", lang);
      history.replaceState(null, "", u.href);
    } catch {}
    render();
    localizeVoice();
  };
  $("#search").onclick = () => openPanel("search");
  $("#review").onclick = () => openPanel("review");
  $("#close").onclick = () => modal.close();
  modal.addEventListener("close", () => {
    stop();
    if (!modal.open) tab = null;
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      const r = modal.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        modal.close();
    }
  });
  function printSheet() {
    set("#printable", formWorksheet(active, person, demo, cn, esc));
    fitFormPages();
  }
  window.addEventListener("beforeprint", printSheet);
  $("#print").onclick = () => {
    printSheet();
    window.print();
  };
  window.addEventListener("hashchange", route);
  window.addEventListener("pagehide", () => {
    sessions.clear();
    $("#practice").replaceChildren();
    stage = null;
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) route();
  });
  function localizeVoice() {
    const slow = $("#speed").getAttribute("aria-pressed") === "true";
    text("#speed", slow ? tr("慢速", "Slow") : tr("常速", "Normal"));
    $("#accent").ariaLabel = tr("切换美式或英式发音", "Switch accent");
  }
  setupVoice(localizeVoice);
  route();
})();
