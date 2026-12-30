(() => {
  "use strict";
  const kit = practiceKit("field-english.bills.");
  const {
    $,
    esc,
    normalize,
    lang,
    cn,
    t,
    local,
    icon,
    scenes,
    audio,
    speak,
    stop,
    setupVoice,
    readSet,
    persist,
  } = kit;
  const { all, byId, cents, money, companion, verdicts, audit, split } =
    billModel;
  const modes = {
    read: t("逐项读", "Read"),
    math: t("算金额", "Calculate"),
    audit: t("查重复", "Check entries"),
    ask: t("问明细", "Ask"),
  };
  const title = t(
    "在美国生活，这些英文账单和票据到底怎么看？",
    "Reading US bills and receipts",
  );
  const topicOf = (d) => d.topic.id;
  const summaryIds = {
    market: "total",
    dining: "total",
    utilities: "due",
    card: "newBalance",
    pay: "net",
    medical: "due",
    eob: "patient",
    rent: "due",
    flight: "ticketPrice",
    parking: "due",
  };
  const groupDocs = (d) => all.filter((x) => x.topic === d.topic);
  const billKeys = new Set(
    all.flatMap((d) =>
      ["math1", "math2", "audit", "ask"].map((m) => d.id + "/" + m),
    ),
  );
  const missed = readSet("missed", billKeys),
    done = readSet("done", billKeys);
  const set = (q, html) => ($(q).innerHTML = html);
  const text = (q, value) => ($(q).textContent = value);
  const mobile = () => matchMedia("(max-width:820px)").matches;
  const popup = $("#popup");
  let doc,
    line,
    mode = "read",
    idx = 0,
    checked = false;
  const button = (op, label, cls = "") =>
    `<button type="button" class="${cls}" data-op="${op}">${label}</button>`;
  const badge = (d) => String(all.indexOf(d) + 1).padStart(2, "0");
  const quizId = () =>
    doc.id + "/" + (mode === "math" ? "math" + (idx + 1) : mode);
  const name = (k) => billTerms[k][cn ? 1 : 0];
  const task = () => doc.tasks[idx];
  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function close() {
    if (popup.open) popup.close();
  }
  function modal(caption, html) {
    stop();
    text(".pophead strong", caption);
    set("#popbody", html);
    if (!popup.open) popup.showModal();
    popup.scrollTop = 0;
  }
  document.documentElement.lang = cn ? "zh-CN" : "en";
  $("h1").textContent = title;
  text(
    "#summary",
    t(
      "10 类票据 · 40 张模拟账单 · 逐行点读，亲手核账",
      "40 sample documents in 10 categories · Explore each line and check the math",
    ),
  );
  $(".brand").href = "index.html?lang=" + lang;
  $("#talk").href = "forms.html?lang=" + lang;
  text("#talk", t("模拟填表", "Practice forms"));
  text("#language", t("English", "中文"));
  set("#lookup", icon("search") + t("查账单词", "Find a term"));
  set("#split", icon("check") + t("小费分账", "Tip & split"));
  $("#close").ariaLabel = t("关闭", "Close");
  $("#topics").ariaLabel = t("票据类型", "Categories");
  $("#cases").ariaLabel = t("模拟票据", "Examples");
  $("#modes").ariaLabel = t("练习方式", "Activities");
  setupVoice();
  function progress() {
    set("#review", icon("review") + t("错题 ", "Review ") + missed.size);
    const n = [...done].filter((k) => k.startsWith(doc.id + "/")).length;
    set(
      "#score",
      `<span>${t("本张", "This bill")} ${n} / 4</span><progress max="4" value="${n}"></progress><small>${t("累计 ", "Overall ")}${done.size} / ${billKeys.size}</small>`,
    );
  }
  const talkLine = (speaker, p) =>
    `<div class="speech"><b>${speaker}</b><div><strong lang="en">${esc(p[0])}</strong>${cn ? `<p>${esc(p[1])}</p>` : ""}</div>${audio(p[0])}</div>`;
  const talk = (d) =>
    `<div class="talkBox">${talkLine("A", d.ask)}${talkLine("B", d.reply)}${button("play", icon("play") + t("连听对话", "Play exchange"))}</div>`;
  const tip = (d) =>
    `<div class="insight">${icon("bulb")}<span>${esc(local(d.note))}</span></div>`;
  function context() {
    const place = scenes.get(doc.scene);
    return `<a class="panolink" href="panorama.html?lang=${lang}#${doc.scene}/${doc.point}"><img width="104" height="60" src="${place.thumb}" alt=""><span><small>${t("关联全景", "Related panorama")} · ${esc(place[lang])} ↗</small><strong>${esc(local(doc.title))}</strong></span></a>`;
  }
  function field(row, allowAmounts = true) {
    const k = row.key,
      [en, zh, tipEn, tipZh] = billTerms[k],
      step = doc.steps[k];
    const spoken =
      typeof row.value === "number"
        ? (row.value < 0 ? "minus " : "") +
          numberTools.read("price", (Math.abs(row.value) / 100).toFixed(2))[0]
        : "";
    return `<div class="guide">
 <div class="headingRow"><div><small>${t("账单第 ", "Line ")}${doc.rows.indexOf(row) + 1} / ${doc.rows.length}</small><h3 lang="en">${esc(en)}</h3>${cn ? `<b>${esc(zh)}</b>` : ""}</div>${audio(en, t("听字段发音", "Play label"))}</div>
 <p>${esc(cn ? tipZh : tipEn)}</p>
 ${allowAmounts ? `<div class="equation"><small>${step ? t("本行怎么算", "How this line adds up") : t("本行读数", "On this document")}</small><b>${step ? esc(step.trace) + " = " : ""}${esc(row.display)}</b>${spoken ? `<div class="sayMoney"><span lang="en">${esc(spoken)}</span>${audio(spoken, t("听金额", "Play amount"))}</div>` : ""}</div>` : ""}
 </div>`;
  }
  function select(k, manual = false) {
    const row = doc.rows.find((x) => x.key === k);
    if (!row) return;
    line = k;
    const explain = mode === "read";
    document
      .querySelectorAll("#desk [data-line]")
      .forEach((el) =>
        el.setAttribute("aria-pressed", el.dataset.line === line),
      );
    if (explain) {
      readLesson();
      $("#language").hash = doc.id + "/" + k;
    }
    if (manual && (!explain || mobile()))
      modal(t("逐项讲解", "Line guide"), field(row, explain || checked));
  }
  function readLesson() {
    const i = doc.rows.findIndex((r) => r.key === line);
    set(
      "#lesson",
      field(doc.rows[i]) +
        `<div class="fieldnav">${button("prev", icon("back") + t("上一行", "Previous"))}${button("next", t("下一行", "Next") + icon("arrow"))}</div>` +
        tip(doc),
    );
    $("#lesson [data-op=prev]").disabled = i === 0;
    $("#lesson [data-op=next]").disabled = i === doc.rows.length - 1;
    const match = companion(doc);
    set(
      "#related",
      (match
        ? button(
            "compare",
            icon("book") +
              t("并排核对保险说明和医院账单", "Reconcile bill and EOB"),
            "compareBtn",
          )
        : "") +
        context() +
        `<h4>${t("需要问清楚时", "Ask about a charge")}</h4>` +
        talk(doc),
    );
  }
  function compare() {
    const partner = companion(doc);
    if (!partner) return;
    const m = topicOf(doc) === "medical" ? doc : partner,
      e = companion(m);
    const items = [
      [t("理赔编号", "Claim ID"), e.values.claim, m.values.claim],
      [
        t("服务日期", "Service date"),
        e.values.serviceDate,
        m.values.serviceDate,
      ],
      [
        t("原始收费", "Billed"),
        e.values.billed,
        m.values.billed ?? m.values.visit ?? m.values.lab,
      ],
      [t("协议减免", "Discount"), e.values.notAllowed, m.values.contract],
      [t("保险支付", "Plan payment"), e.values.paid, m.values.planCredit],
      [t("个人承担", "Patient share"), e.values.patient, m.values.patient],
      [t("个人已付", "Already paid"), "—", m.values.prepaid],
      [t("追加抵扣", "Extra credit"), "—", m.values.correction ?? "—"],
      [t("本单待付", "Due now"), t("非缴费单", "Not a bill"), m.values.due],
    ];
    const cell = (x) => (typeof x === "number" ? money(x) : x);
    modal(
      t("同一次就诊，两张单", "One visit, two documents"),
      `<p>${t("先对编号和日期。保险支付在医院一侧是减项，横线表示该单未列此项。", "Match the ID and service date. The plan payment reduces the provider balance. A dash means the item is not listed.")}</p><table><thead><tr><th>${t("项目", "Item")}</th><th>EOB</th><th>${t("医疗账单", "Bill")}</th></tr></thead><tbody>${items.map(([k, l, r]) => `<tr><th>${esc(k)}</th><td>${esc(cell(l))}</td><td>${esc(cell(r))}</td></tr>`).join("")}</tbody></table>
 <div class="equation"><small>${t("医院账单剩余应付", "Provider balance")}</small><b>${m.steps.due.trace} = ${money(m.values.due)}</b></div>
 <a class="jump" href="#${partner.id}">${t("打开另一张", "Open linked document")} · ${esc(local(partner.topic.title))} →</a>`,
    );
  }
  function paintPaper() {
    const hidden = mode === "math" && !checked ? task().hidden : new Set();
    set(
      "#desk",
      billView.render(doc, { selected: mode === "read" ? line : "", hidden }) +
        `<small class="paperHint">${t("点票面任意一行看讲解。所有金额以美元显示。", "Tap any line to explore it. Amounts in USD.")}</small>`,
    );
  }
  function menu() {
    const group = groupDocs(doc);
    document.title = local(doc.title) + " · " + title;
    $("#language").href =
      "bills.html?lang=" + (cn ? "en" : "zh") + "#" + doc.id;
    set(
      "#topics",
      billTopics
        .map(
          (g) =>
            `<a href="#${g.bills[0].id}" ${g === doc.topic ? 'aria-current="page"' : ""}>${esc(local(g.title))}</a>`,
        )
        .join(""),
    );
    set(
      "#cases",
      group
        .map(
          (d, i) =>
            `<a href="#${d.id}" ${d === doc ? 'aria-current="page"' : ""}><span>0${i + 1}</span>${esc(local(d.title))}</a>`,
        )
        .join(""),
    );
    set(
      "#modes",
      Object.entries(modes)
        .map(
          ([id, label]) =>
            `<button data-mode="${id}" aria-pressed="${id === mode}">${label}</button>`,
        )
        .join(""),
    );
    const page = all.indexOf(doc);
    const jump = (i, label) =>
      all[i]
        ? `<a href="#${all[i].id}">${label} · ${esc(local(all[i].title))}</a>`
        : "<span></span>";
    set(
      "#pages",
      jump(page - 1, t("← 上一张", "← Previous")) +
        `<small>${badge(doc)} / 40</small>` +
        jump(page + 1, t("下一张 →", "Next →")),
    );
    progress();
  }
  function render(scroll = false) {
    stop();
    checked = false;
    menu();
    $("#language").hash =
      doc.id +
      "/" +
      (mode === "read" ? line : mode === "math" ? "math" + (idx + 1) : mode);
    paintPaper();
    $(".workspace").classList.toggle("exercise", mode !== "read");
    if (mode === "read") readLesson();
    else exercise();
    if (scroll && mobile())
      $(mode === "read" ? "#desk" : "#lesson").scrollIntoView({
        block: "start",
      });
  }
  function route() {
    close();
    const [type, key, fieldKey] = location.hash.slice(1).split("/");
    doc =
      byId.get(type + "/" + key) ||
      all.find((d) => topicOf(d) === type) ||
      all[0];
    const linked = doc.rows.some((r) => r.key === fieldKey);
    line = linked
      ? fieldKey
      : doc.values[summaryIds[type]] !== undefined
        ? summaryIds[type]
        : doc.rows.find((r) => typeof r.value === "number").key;
    if (doc.id === "market/basket" && !linked) line = "broccoli";
    if (fieldKey === "math1" || fieldKey === "math2") {
      mode = "math";
      idx = fieldKey === "math2" ? 1 : 0;
    } else {
      mode = ["audit", "ask"].includes(fieldKey) ? fieldKey : "read";
      idx = 0;
    }
    render();
    if (linked) {
      $('#desk [data-line="' + line + '"]').scrollIntoView({ block: "center" });
      if (mobile()) select(line, true);
    } else if (mode !== "read" && mobile())
      $("#lesson").scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  // Two related records and two unrelated context lines. This never changes the example bill.
  let auditLines = [],
    flagged = new Set();
  function makeAudit(doc) {
    flagged = new Set();
    const rows = audit(doc);
    const extras = doc.rows.filter(
      (r) =>
        !rows.some((x) => x.labelKey === r.key) &&
        typeof r.value === "number" &&
        ![
          "balance",
          "due",
          "newBalance",
          "total",
          "assessed",
          "net",
          "patient",
          "ticketPrice",
          "subtotal",
          "deductions",
        ].includes(r.key),
    );
    extras.sort((a, b) => Number(!a.value) - Number(!b.value));
    return shuffle(
      rows.concat(
        extras.slice(0, 2).map((r, i) => ({
          key: r.key,
          code: doc.values.ref + "-" + (i + 5),
          status: "Recorded",
          amount: r.value,
        })),
      ),
    );
  }
  function auditLabel(d) {
    return d.id === "flight/round"
      ? t("航段票款", "Flight legs")
      : d.id === "eob/clinic"
        ? t("个人分摊", "Member share")
        : name(d.audit.key);
  }
  function toggleEntry(i) {
    if (flagged.has(i)) flagged.delete(i);
    else if (flagged.size < 2) flagged.add(i);
    else {
      flagged.clear();
      flagged.add(i);
    }
    document
      .querySelectorAll("[data-entry]")
      .forEach((b, j) => b.setAttribute("aria-pressed", flagged.has(j)));
    const picked = flagged.size === 2;
    const right =
      picked &&
      [...flagged].every((idx) => auditLines[idx].key === doc.audit.key);
    $("#verdicts").hidden = !right;
    text(
      "#finding",
      right
        ? t(
            "已选中关联记录。结合编号、正负号和状态判断。",
            "Now check the references, signs and status.",
          )
        : picked
          ? t(
              "再看项目名称。点一下重新选两行。",
              "Check the line names. Tap to pick again.",
            )
          : t("已选 ", "Selected ") + flagged.size + " / 2",
    );
  }
  function exercise() {
    const d = doc;
    let html = "";
    const taskTitle = (phrase) =>
      `<div class="quizTitle">${esc(local(d.title))} · ${phrase}</div>`;
    if (mode === "math") {
      html =
        `<div class="problemTabs">${d.tasks.map((q, i) => `<button data-idx="${i}" aria-pressed="${idx === i}">${t("第 ", "Problem ")}${i + 1}${t(" 题", "")}</button>`).join("")}</div>` +
        `<h3>${esc(local(task().ask))}</h3><p class="subtle">${t("按这张样票核算，美元保留两位小数，负数带负号。相关合计已遮住。", "Use this sample only. Answer in dollars to the nearest cent. Keep minus signs. Dependent totals are hidden.")}</p>
  <form id="calc" autocomplete="off"><label for="amount">USD</label><input id="amount" type="text" maxlength="18" inputmode="${task().value < 0 ? "text" : "decimal"}" autocomplete="off" spellcheck="false" placeholder="0.00" required><button class="main">${t("核对", "Check")}</button></form><p id="validation" role="status"></p>`;
    } else if (mode === "audit") {
      const rows = (auditLines = makeAudit(d));
      html =
        taskTitle(t("另附核查记录", "Separate review extract")) +
        `<h3>${t("找出两条关联记录", "Find the two related entries")}</h3>
 <p class="subtle">${t("练习摘录与原票分开。先选两行，再判断能否重复计入。", "A separate practice extract. Pick two records, then decide whether to count both.")}</p>
 <div class="ledger"><b>${t("核查", "Check")} · ${esc(auditLabel(d))}</b>
 ${rows.map((r, i) => `<button data-entry="${i}" aria-pressed="false"><span><strong>${esc(billTerms[r.labelKey || r.key][0])}</strong><code>${esc(r.code)} · ${r.status}</code></span><b>${money(r.amount)}</b></button>`).join("")}</div>
 <p id="finding" role="status">${t("已选 0 / 2", "Selected 0 / 2")}</p>
 <div class="options" id="verdicts" hidden>${shuffle(Object.keys(verdicts))
   .map((k) => `<button data-answer="${k}">${esc(local(verdicts[k]))}</button>`)
   .join("")}</div>`;
    } else {
      html =
        taskTitle(t("询问明细", "Ask about the details")) +
        `<h3>${cn ? esc(d.ask[1]) : "Which question best fits this reply?"}</h3>
  ${cn ? "" : talkLine("B", d.reply)}
  <p class="subtle">${t("先自己说一次，再选出最符合用意的问法。不录音。", "Say it aloud, then pick a question. No recording.")}</p>
  <div class="options">${shuffle(groupDocs(d))
    .map(
      (other) =>
        `<button lang="en" data-answer="${other.id}">${esc(other.ask[0])}</button>`,
    )
    .join("")}</div>`;
    }
    set(
      "#lesson",
      `<div id="problem">${html}<div class="exerciseNav">${button("skip", t("看示范", "Show answer"))}${mobile() ? button("paper", t("查看票面 ↓", "View document ↓")) : ""}</div></div><div id="result" aria-live="polite"></div>`,
    );
    set("#related", "");
    if (mode === "math")
      $("#calc").onsubmit = (e) => {
        e.preventDefault();
        const raw = $("#amount").value;
        const value = cents(raw);
        if (value == null) {
          text(
            "#validation",
            t(
              "请输入美元金额，例如 12.50 或 -5.00。",
              "Enter a dollar amount, such as 12.50 or -5.00.",
            ),
          );
          return;
        }
        reveal(value);
      };
  }
  function reveal(pick) {
    if (checked) return;
    stop();
    checked = true;
    const seen = pick === undefined;
    const target =
      mode === "math"
        ? task().value
        : mode === "audit"
          ? doc.audit.kind
          : doc.id;
    const correct = pick === target;
    const id = quizId();
    if (correct) {
      done.add(id);
      missed.delete(id);
    } else {
      missed.add(id);
      done.delete(id);
    }
    persist("done", done);
    persist("missed", missed);
    progress();
    paintPaper();
    $("#problem").hidden = true;
    const result = correct
      ? t("答对了", "Correct")
      : seen
        ? t("示范 · 已加入复习", "Example · Added to review")
        : t("再核对一下 · 已加入复习", "Check again · Added to review");
    let html = "";
    if (mode === "math") {
      const q = task();
      const steps = [...new Set(q.deps)].filter((k) => doc.steps[k]);
      html =
        `<p>${esc(local(q.ask))}</p>${!seen && !correct ? `<p>${t("你的答案", "Your answer")} · ${money(pick)}</p>` : ""}
 ${steps.map((k) => `<div class="equation partial"><small>${esc(name(k))}</small><b>${doc.steps[k].trace} = ${money(doc.values[k])}</b></div>`).join("")}
 <div class="equation"><small>${t("按票面计算", "Calculation")}</small><b>${q.trace} = ${money(q.value)}</b></div>` +
        tip(doc);
    } else if (mode === "audit") {
      html =
        `<h3>${esc(local(verdicts[target]))}</h3><p>${esc(local(doc.audit.clue))}</p>` +
        (target === "repeat"
          ? talkLine("A", [
              "Could you check why this entry appears twice?",
              "能帮我查一下为什么这一项出现了两次吗？",
            ])
          : talkLine("A", [
              "Could you show me how these entries relate to each other?",
              "能解释一下这两条记录的关系吗？",
            ])) +
        `<p class="subtle">${t("仅凭金额相同不能认定重复收费。先核实单号、明细和状态。", "Equal amounts alone are inconclusive. Check references, line items and status.")}</p>`;
    } else html = talk(doc) + tip(doc);
    set(
      "#result",
      `<h4 class="${correct ? "pass" : "miss"}">${result}</h4>${html}<div class="row">${button("retry", t("再练", "Retry"))}${button("nextTask", t("下一题", "Next") + icon("arrow"), "main")}</div>`,
    );
    if (mobile()) $("#lesson").scrollIntoView({ block: "start" });
  }
  function nextTask() {
    if (mode === "math" && idx === 0) idx = 1;
    else if (mode === "math") mode = "audit";
    else if (mode === "audit") mode = "ask";
    else {
      const d = all[(all.indexOf(doc) + 1) % all.length];
      return jump(d.id + "/math1");
    }
    render(true);
  }
  function jump(hash) {
    close();
    if (location.hash === "#" + hash) route();
    else location.hash = hash;
  }
  function search() {
    const q = normalize($("#query").value);
    const list = [];
    for (const d of all) {
      if (
        !q ||
        normalize([...d.title, ...d.topic.title, d.issuer].join(" ")).includes(
          q,
        )
      )
        list.push([d.id, local(d.title), local(d.topic.title)]);
      if (q)
        for (const r of d.rows) {
          const a = billTerms[r.key];
          if (
            normalize(
              [...a, r.detail || "", String(r.display)].join(" "),
            ).includes(q)
          )
            list.push([
              d.id + "/" + r.key,
              cn ? a[0] + " · " + a[1] : a[0],
              local(d.title),
            ]);
        }
    }
    set(
      "#results",
      list
        .map(
          ([hash, en, zh]) =>
            `<button data-jump="${hash}"><strong>${esc(en)}</strong><small>${esc(zh)}</small></button>`,
        )
        .join("") || t("没有匹配的字段。", "No matching line items."),
    );
  }
  $("#lookup").onclick = () => {
    modal(
      t("查字段或票据", "Search the guide"),
      `<input id="query" type="search" autocomplete="off" aria-label="${t("搜索", "Search")}" placeholder="${t("搜 Subtotal、共付额、kWh…", "Try copay, flight, kWh…")}"><div id="results"></div>`,
    );
    $("#query").oninput = search;
    search();
    $("#query").focus();
  };
  $("#review").onclick = () => {
    const rows = [...missed].map((id) => {
      const [topic, k, m] = id.split("/"),
        d = byId.get(topic + "/" + k);
      return `<button data-jump="${id}"><b>${esc(local(d.title))}</b><small>${m.startsWith("math") ? modes.math + " " + m.at(-1) : modes[m]}</small></button>`;
    });
    modal(
      t("错题和示范", "Review"),
      `<p>${t("答错或查看示范后会加入复习。重新答对就会移出。", "Incorrect and revealed items stay here until you answer correctly.")}</p><div id="results">${rows.join("") || t("暂时没有错题。", "Nothing to review yet.")}</div>`,
    );
  };
  $("#split").onclick = () => {
    const check =
      doc.id === "dining/tip" || doc.id === "dining/service"
        ? doc
        : byId.get("dining/tip");
    const amount = (n) => (n / 100).toFixed(2);
    const controls = [
      ["base", t("税前餐费", "Before tax"), amount(check.values.subtotal)],
      ["tax", t("税额", "Tax"), amount(check.values.tax)],
      [
        "fee",
        t("已含服务费", "Service fee"),
        amount(check.values.service || 0),
      ],
      [
        "rate",
        t("自选小费 %", "Optional tip %"),
        check.values.service ? "0" : "18",
      ],
      ["guests", t("人数", "People"), check.values.service ? "6" : "2"],
    ];
    modal(
      t("小费与分账试算", "Tip and split calculator"),
      `<p>${t("输入税前餐费、税额和已收服务费。小费比例自选，示例不代表统一标准。", "Enter food and drinks, tax and service charge separately. Tip percentages are examples only.")}</p><div id="splitter">${controls.map(([id, l, v]) => `<label>${l}<input type="text" id="s-${id}" inputmode="decimal" autocomplete="off" maxlength="12" value="${v}"></label>`).join("")}<label>${t("小费基数", "Tip basis")}<select id="basis"><option value="food">${t("税前餐费", "Before tax")}</option><option value="tax">${t("餐费和税", "With tax")}</option></select></label></div>
 <div id="estimate" aria-live="polite"></div><p>${t("服务费只加一次，不纳入小费基数。分不尽时把余下的美分逐一分给前几份。", "Service is added once and excluded from the tip basis. The first shares absorb any leftover cents.")}</p>`,
    );
    function calculate() {
      const [base, tax, fee, rate] = controls
        .slice(0, 4)
        .map(([k]) => cents($("#s-" + k).value));
      const guests = Number($("#s-guests").value);
      const r = split(
        base,
        tax,
        fee,
        rate,
        guests,
        $("#basis").value === "tax",
      );
      if (!r)
        return text(
          "#estimate",
          t(
            "请填非负金额、小费 0 至 100，人数 1 至 50 的整数。",
            "Check the amounts, tip of 0 to 100 and 1 to 50 people.",
          ),
        );
      const share = r.rest
        ? `${r.rest} × ${money(r.each + 1)} + ${guests - r.rest} × ${money(r.each)}`
        : `${guests} × ${money(r.each)}`;
      set(
        "#estimate",
        `<div class="equation"><span>${t("小费", "Tip")}　${money(r.tip)}</span><strong>${t("合计", "Total")}　${money(r.total)}</strong><b>${share}</b></div>`,
      );
    }
    $("#splitter").oninput = calculate;
    calculate();
  };
  const ops = {
    prev: () => step(-1),
    next: () => step(1),
    compare,
    skip: () => reveal(),
    retry: () => render(true),
    nextTask,
    paper: () => $("#desk").scrollIntoView({ block: "start" }),
  };
  function step(n) {
    const r = doc.rows[doc.rows.findIndex((x) => x.key === line) + n];
    if (!r) return;
    select(r.key);
    $('#desk [data-line="' + r.key + '"]').scrollIntoView({ block: "nearest" });
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.speak) return b.classList.contains("playing") ? stop() : speak(b);
    if (d.entry != null) return toggleEntry(Number(d.entry));
    if (d.line) return select(d.line, true);
    if (d.jump) return jump(d.jump);
    if (d.mode) {
      mode = d.mode;
      idx = 0;
      render(true);
      return;
    }
    if (d.idx != null) {
      idx = Number(d.idx);
      render(true);
      return;
    }
    if (d.answer != null && !b.closest("[hidden]")) return reveal(d.answer);
    if (d.op === "play") {
      const area = b.closest(".talkBox");
      if (area.querySelector(".playing")) return stop();
      const [a, r] = area.querySelectorAll(".audio");
      speak(a, () => speak(r));
      return;
    }
    if (ops[d.op]) ops[d.op]();
  });
  $("#close").onclick = close;
  popup.addEventListener("close", stop);
  popup.addEventListener("click", (e) => {
    if (e.target !== popup) return;
    const r = popup.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      close();
  });
  set(
    "#resources",
    `<button data-print>${t("打印本张", "Print worksheet")}</button><a href="docs/bills-workbook.pdf" download>${t("下载练习册", "Workbook")} PDF ↓</a><a href="docs/bills.csv" download>${t("逐项中英对照", "Field guide")} CSV ↓</a><p>${t("虚构样票，仅供语言与算术练习。费率、条款和日期均为示例，不办理付款、理赔或申诉。请勿输入真实账单信息。", "Fictional practice documents. Amounts, dates and terms are examples. No payments, claims or appeals are processed. Do not enter personal information.")}</p>`,
  );
  function printSheet() {
    set("#printable", billView.print(doc, cn));
    billView.fit();
  }
  window.addEventListener("beforeprint", printSheet);
  $("[data-print]").onclick = () => {
    printSheet();
    window.print();
  };
  window.addEventListener("hashchange", route);
  route();
})();
