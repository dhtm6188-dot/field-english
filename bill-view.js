// Same statement renderer for the interactive course and the printed workbook.
const billView = (() => {
  const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const heading = {
    market: "PURCHASE DETAIL",
    dining: "GUEST CHECK",
    utilities: "SERVICE & CHARGES",
    card: "ACCOUNT SUMMARY",
    pay: "CURRENT PAY PERIOD",
    medical: "SERVICE & PAYMENT DETAIL",
    eob: "CLAIM SUMMARY",
    rent: "RESIDENT ACTIVITY",
    flight: "FARE & PAYMENT DETAIL",
    parking: "CITATION SUMMARY",
  };
  const wordmarks = {
    market: "MARKET",
    dining: "TABLE",
    utilities: "UTILITY",
    card: "CARD",
    pay: "PAYROLL",
    medical: "PATIENT",
    eob: "HEALTH PLAN",
    rent: "HOUSING",
    flight: "FLIGHT",
    parking: "PARKING",
  };
  const important = new Set([
    "total",
    "due",
    "balance",
    "newBalance",
    "net",
    "ledger",
    "patient",
    "refund",
    "returned",
    "share",
    "paid",
    "checking",
    "cardRefund",
    "extras",
  ]);
  const cuts = new Set([
    "subtotal",
    "beforeTip",
    "current",
    "gross",
    "allowed",
    "assessed",
    "deductionsOut",
    "billed",
    "ticketPrice",
    "difference",
    "deductions",
  ]);
  function render(
    doc,
    { selected = "", hidden = new Set(), paper = false } = {},
  ) {
    const cat = doc.topic.id,
      slip = ["market", "dining"].includes(cat);
    function line(row) {
      const key = row.key;
      const [label] = billTerms[key];
      const attrs = paper
        ? ""
        : `type="button" data-line="${key}" aria-pressed="${selected === key}"`;
      const tag = paper ? "div" : "button";
      const cls = [
        "item",
        important.has(key) ? "strong" : cuts.has(key) ? "sum" : "",
        typeof row.value === "string" ? "meta" : "",
        row.value < 0 && !hidden.has(key) ? "credit" : "",
        hidden.has(key) ? "covered" : "",
      ].join(" ");
      const shown = hidden.has(key) ? "$ ____" : row.display;
      return `<${tag} ${attrs} class="${cls}"><span>${esc(label)}${row.detail ? `<small>${esc(row.detail)}</small>` : ""}</span><b>${esc(shown)}</b></${tag}>`;
    }
    const title =
      doc.id === "card/pending"
        ? "Card activity"
        : doc.id === "rent/moveout"
          ? "Move-out statement"
          : doc.id === "parking/receipt"
            ? "Payment receipt"
            : doc.id === "market/return"
              ? "Return receipt"
              : doc.id === "flight/change"
                ? "Exchange quote"
                : doc.id === "flight/round"
                  ? "Itinerary quote"
                  : doc.topic.kind[0];
    const status =
      cat === "eob"
        ? "THIS IS NOT A BILL"
        : cat === "parking"
          ? "PRACTICE ONLY · NOT A REAL CITATION"
          : cat === "pay"
            ? "NOT A CHECK"
            : cat === "flight"
              ? "SAMPLE · NOT VALID FOR TRAVEL"
              : "";
    const lines = doc.rows.filter((r) => typeof r.value === "number"),
      meta = doc.rows.filter((r) => typeof r.value === "string");
    const block = `<div class="headingLine"><span>${heading[cat]}</span><span>USD</span></div>`;
    return `<article lang="en" class="paper ${cat} ${slip ? "slip" : ""}">
 <div class="letterhead"><div class="issuer"><span>${esc(doc.issuer)}</span><em>DEMO</em></div>
 <h2>${esc(title)}</h2></div>
 ${status ? `<div class="stamp">${status}</div>` : ""}
 <div class="metaBlock">${meta.map(line).join("")}</div>
 ${block}
 <div class="entries">${lines.map(line).join("")}</div>
 <div class="paperEnd">${slip ? `<i></i><span>THANK YOU · SAMPLE</span>` : `<span>${wordmarks[cat]} · TRAINING COPY</span><span>NOT FOR PAYMENT</span>`}</div>
 </article>`;
  }
  function print(doc, cn = true) {
    const { money, all, verdicts } = billModel;
    const i = all.indexOf(doc),
      name = cn ? 1 : 0;
    const question = (q, j) =>
      `<div class="paperQuestion"><b>0${j + 1}</b> ${esc(q.ask[name])}<p>USD __________________</p></div>`;
    const hidden = new Set(doc.tasks.flatMap((x) => [...x.hidden]));
    const shown = new Set();
    function solution(q, j) {
      const steps = [];
      function visit(key) {
        if (!hidden.has(key) || shown.has(key) || !doc.steps[key]) return;
        const step = doc.steps[key];
        step.deps.forEach(visit);
        shown.add(key);
        const label =
          key === q.key ? String(j + 1) + "." : billTerms[key][name];
        steps.push(
          `<span>${esc(label)}　${esc(step.trace)} = ${money(step.value)}</span>`,
        );
      }
      visit(q.key);
      return steps.join("");
    }
    const info = doc.rows.filter((r) => r.key !== "date" && r.key !== "ref");
    return `<section class="leaf"><div class="leafInner">
 <div class="pageBrand"><b>How Do You Say It? · ${esc(doc.topic.title[0])}</b><span>${String(i + 1).padStart(2, "0")} / 40</span></div>
 <h2 class="leafHead">${esc(doc.title[0])} ${cn ? " · " + esc(doc.title[1]) : ""}</h2>
 <div class="printGrid"><div>${render(doc, { paper: true, hidden })}</div><div class="printRight">
 <h3>${cn ? "核对金额" : "Check the amounts"}</h3>${doc.tasks.map(question).join("")}
 <h3>${cn ? "另附查重练习" : "Compare records"}</h3>
 <div class="paperAudit">${billModel
   .audit(doc)
   .map(
     (r) =>
       `<div><b>${esc(billTerms[r.labelKey][0])}</b> · ${r.status} · ${money(r.amount)}</div>`,
   )
   .join("")}</div>
 <p>${esc(doc.audit.clue[name])}</p>
 <p>${cn ? "你会如何判断？" : "What do you conclude?"} __________________</p>
 <h3>${cn ? "看懂每一行" : "Line items"}</h3>${info.map((r) => `<div class="vocab"><b>${esc(billTerms[r.key][0])}</b><span>${esc(billTerms[r.key][1])}</span></div>`).join("")}
 </div></div>
 <div class="printTalk"><b>A　${esc(doc.ask[0])}</b>${cn ? "　" + esc(doc.ask[1]) : ""}<br><b>B　${esc(doc.reply[0])}</b>${cn ? "　" + esc(doc.reply[1]) : ""}</div>
 <div class="printKey"><strong>${cn ? "参考答案" : "Answer key"}</strong>${doc.tasks.map(solution).join("")}<span>3. ${esc(verdicts[doc.audit.kind][name])}</span></div>
 <p class="lessonNote">${esc(doc.note[name])}</p></div>
 <div class="pageEnd"><span>${cn ? "英语学习示例 · 不能用于缴款或报销" : "Fictional examples · Not for payment or reimbursement"}</span><b>dhtm6188-dot.github.io/field-english/bills.html#${doc.id}</b></div></section>`;
  }
  function fit() {
    for (const page of document.querySelectorAll("#printable .leaf")) {
      const inner = page.firstElementChild;
      inner.style.zoom = "";
      const ratio =
        (page.clientHeight - page.lastElementChild.offsetHeight - 6) /
        inner.offsetHeight;
      if (ratio < 1) inner.style.zoom = Math.floor(ratio * 99) / 100;
    }
  }
  return { render, print, fit };
})();
