const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const html = read("forms.html");
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
new vm.Script(scripts.map(read).join("\n"));
const { m, defs, groups, ref, printPage } = vm.runInNewContext(
  ["data/forms.js", "form-model.js", "form-reference.js", "form-print.js"]
    .map(read)
    .join("\n") +
    "\n;({m:formModel,defs:formFields,groups:formTopics,ref:formReference,printPage:formWorksheet})",
);
const scenes = new Map(
  JSON.parse(
    read("data/panoramas.js")
      .split("const panoramas = ")[1]
      .trim()
      .replace(/;$/, ""),
  ).map((s) => [s.id, s.rows]),
);
const pair = ([en, zh]) => {
  assert(/[a-z]/i.test(en) && !/\p{Script=Han}/u.test(en), en);
  assert(/\p{Script=Han}/u.test(zh), zh);
};
const seen = new Set(),
  uses = new Set();
assert.equal(groups.length, 8);
assert.equal(m.keys.size, 32);
for (const g of groups) {
  pair(g.title);
  assert.equal(g.forms.length, 4);
}
for (const f of m.sheets) {
  pair(f.title);
  pair(f.ask);
  pair(f.reply);
  assert(scenes.get(f.scene)?.[f.point - 1], f.id);
  assert.equal(new Set(f.keys).size, f.keys.length);
  for (const [section] of f.sections) pair(ref.sections[section]);
  for (const k of f.keys) {
    const d = defs[k];
    assert(d, f.id + "/" + k);
    seen.add(k);
    uses.add(f.id + "/" + k);
    pair(d.label);
    pair(d.tip);
    if (
      [
        "passport",
        "plate",
        "accountRef",
        "routing",
        "member",
        "groupID",
        "idCode",
      ].includes(k)
    )
      assert(d.type === "s" && d.options.every((v) => v.includes("DEMO")));
    for (const s of d.values) {
      if (d.type === "phone") assert.match(s, /^\d\d\d-555-01\d\d$/);
      if (d.type === "email") assert(s.endsWith("@example.com"));
      if (d.options)
        for (const v of s.split(";")) assert(d.options.includes(v), v);
      if (d.type === "date" && s) assert.match(s, /^\d\d\/\d\d\/\d{4}$/);
    }
  }
  for (const i of [0, 1]) {
    const draft = m.draft(f, i),
      issues = [];
    assert.deepEqual(Object.keys(draft), [...f.keys]);
    for (const k of f.keys) {
      const golden = m.answer(k, i);
      assert(m.match(k, golden, i), k);
      assert.equal(m.error(k, golden, i), null);
      if (!m.match(k, draft[k], i)) {
        issues.push(k);
        pair(m.error(k, draft[k], i));
      }
    }
    assert.equal(issues.length, 3, f.id + "/" + i);
    for (const cn of [true, false]) {
      const facts = ref.facts(f, i, cn);
      assert(facts.length >= 4 && facts.every((x) => x.every(Boolean)), f.id);
      for (const key of [false, true]) {
        const html = printPage(f, i, key, cn, (s) => s);
        assert(!html.includes("undefined"));
        assert.equal(
          (html.match(/class="printRow"/g) || []).length,
          f.keys.length,
        );
      }
    }
  }
}
assert.equal(uses.size, 368);
assert.equal(seen.size, Object.keys(defs).length);
assert(m.match("dob", "3/8/1995", 0));
assert(!m.match("dob", "08/03/1995", 0));
assert(m.match("mobile", "(617) 555-0138", 0));
assert(m.match("state", "ma", 0));
assert(!m.match("zip", "2118", 0));
assert(!m.match("section", "3", 0));
assert(m.match("annual", "$72,000.00", 0));
assert(!m.match("annual", "", 0));
assert(m.match("eta", "16:30", 0));
assert(!m.match("eta", "4:30 AM", 0));
assert(m.match("middle", "", 0));
assert(!m.match("middle", "Hao", 0));
assert(m.match("shipUnit", "Suite 520", 0));
assert(m.match("line1", "84 Sample Street", 0));
assert(!m.match("shipLine", "315 Example Rd", 0));
assert(m.match("days", "Thu;Tue", 0));
assert(!m.match("days", "Thu", 0));
for (const i of [0, 1]) {
  const n = (k) => +m.answer(k, i);
  assert.equal(n("gross") * 12, n("annual"));
  assert.equal(n("subtotal"), n("cash") + n("coins") + n("check"));
  assert.equal(n("total"), n("subtotal") - n("cashback"));
  assert.equal(n("roomTotal"), n("rate") * n("nights"));
  assert.equal(n("folio"), n("roomTotal") + n("incidentals"));
  assert.equal(n("pounds") * 16 + n("ounces"), i ? 12 : 38);
}
assert(html.includes("form-action 'none'"));
assert(html.includes("connect-src 'none'"));
assert(!html.includes('type="file"'));
assert(!html.includes('type="password"'));
assert.equal(read("docs/forms.csv").trim().split("\n").length, 369);
for (const file of [
  "app.js",
  "dialogue.js",
  "tools/bundle.py",
  "README.md",
  "README.zh-CN.md",
  "README.en.md",
]) {
  const s = read(file);
  assert(s.includes("forms.html"), file);
  for (const m0 of s.matchAll(/forms\.html\?lang=(?:en|zh)#([\w/-]+)/g))
    assert(
      m.keys.has(m0[1]) ||
        uses.has(m0[1]) ||
        groups.some((g) => g.id === m0[1]),
      m0[1],
    );
}
console.log(
  "Form practice:",
  m.sheets.length,
  "worksheets,",
  seen.size,
  "field definitions,",
  uses.size,
  "field slots, 64 correction scenarios",
);
