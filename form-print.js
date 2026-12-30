// Shared print layout. Only the fictional source data is ever printed.
function formWorksheet(s, person, key, cn, esc) {
  const lang = (zh, en) => (cn ? zh : en);
  const offset = formModel.sheets.indexOf(s);
  const page = String(offset * 2 + person + 1).padStart(2, "0");
  const id = person ? "B" : "A";
  const info = formReference.facts(s, person, cn);
  const field = (k) => {
    const f = formFields[k];
    const hint = f.options
      ? f.options.join(" / ")
      : formModel.hints[f.type] || "";
    const value = formModel.answer(k, person);
    return `<div class="printRow"><div><b>${esc(f.label[0])}</b>${cn ? " · " + esc(f.label[1]) : ""}
  ${hint ? `<small>${esc(hint)}</small>` : ""}</div><strong>${key ? esc(value.replaceAll(";", " / ") || lang("留空", "Leave blank")) : ""}</strong></div>`;
  };
  return `<section class="leaf" lang="${lang("zh-CN", "en")}"><div class="leaf-content">
 <div class="printBrand"><span>How Do You Say It?　·　${esc(s.topic.title[0])}</span><strong>${key ? "ANSWER KEY" : "PRACTICE ONLY"}　/　${id}</strong></div>
 <h2>${esc(s.title[0])} ${cn ? `<span>${esc(s.title[1])}</span>` : ""}</h2>
 <p>${lang("英语填表练习 · 仅使用下面的虚构资料。无对应信息或由工作人员填写的栏位按说明留空。", "Use only these fictional details. Leave non-applicable and staff-only boxes empty.")}</p>
 <div class="factsPrint">${info.map(([k, v]) => `<div>${esc(k)}　<b>${esc(v)}</b></div>`).join("")}</div>
 ${s.sections.map(([h, ...ks], i) => `<h3>0${i + 1}　${esc(formReference.sections[h][0])}${cn ? "　" + esc(formReference.sections[h][1]) : ""}</h3>${ks.map(field).join("")}`).join("")}
 <div class="printTalk"><p><b>A</b>　${esc(s.ask[0])} ${cn ? esc(s.ask[1]) : ""}</p><p><b>B</b>　${esc(s.reply[0])} ${cn ? esc(s.reply[1]) : ""}</p></div>
 </div><div class="printFoot"><span>${lang("第", "Form ")}${offset + 1}${lang(" 张 · 资料 ", " · Profile ")}${id}　　 dhtm6188-dot.github.io/field-english/forms.html#${s.id}</span><b>${page} / 64</b></div></section>`;
}
function fitFormPages() {
  for (const page of document.querySelectorAll("#printable .leaf")) {
    const body = page.querySelector(".leaf-content");
    body.style.zoom = "";
    const ratio =
      (page.clientHeight - page.querySelector(".printFoot").offsetHeight - 8) /
      body.offsetHeight;
    if (ratio < 1) body.style.zoom = Math.floor(ratio * 99) / 100;
  }
}
