const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const scripts = [...read("bills.html").matchAll(/<script src="([^"]+)"/g)].map(
  (m) => m[1],
);
new vm.Script(scripts.map(read).join("\n"));
const { m, groups, terms, view } = vm.runInNewContext(
  ["data/bills.js", "bill-model.js", "bill-view.js"].map(read).join("\n") +
    "\n;({m:billModel,groups:billTopics,terms:billTerms,view:billView})",
);
const scenes = new Map(
  JSON.parse(
    read("data/panoramas.js")
      .split("const panoramas = ")[1]
      .trim()
      .replace(/;$/, ""),
  ).map((s) => [s.id, s.rows]),
);
// Expected results in cents, computed separately from the statement formulas.
const answers = [
  [1266, 734],
  [980, 450],
  [689, 489],
  [3475, 525],
  [540, 3780],
  [3000, 19440],
  [9600, 3200],
  [609, 3049],
  [5880, 9770],
  [2850, 5700],
  [6610, 7210],
  [6800, 1325],
  [40000, 37500],
  [7675, 15175],
  [-4700, 4700],
  [5600, 25600],
  [165000, 132377],
  [72404, 167596],
  [169000, 175250],
  [152000, 122000],
  [2500, 0],
  [80000, 13000],
  [3000, 1500],
  [4000, 2500],
  [12000, 9500],
  [8000, 18000],
  [3000, 12000],
  [4000, 16000],
  [266500, 194000],
  [105000, 87500],
  [199050, 104050],
  [21000, 99000],
  [25670, 4170],
  [5100, 30770],
  [7500, 8500],
  [38000, 34000],
  [4500, 4700],
  [8500, 6500],
  [9000, 5500],
  [5750, 0],
];
const refs = new Set(),
  keys = new Set(),
  kinds = new Set(),
  csv = read("docs/bills.csv").trimEnd().split("\n");
let lines = 0;
const bilingual = ([en, zh]) => {
  assert.match(en, /[a-z]/i);
  assert.match(zh, /\p{Script=Han}/u);
};
assert.equal(groups.length, 10);
assert.equal(m.byId.size, 40);
for (const g of groups) {
  bilingual(g.title);
  bilingual(g.kind);
  assert.equal(g.bills.length, 4);
}
for (const [i, d] of m.all.entries()) {
  assert(d.id.startsWith(d.topic.id + "/"));
  assert(scenes.get(d.scene)?.[d.point - 1], d.id);
  refs.add(d.values.ref);
  for (const item of [d.title, d.ask, d.reply, d.audit.clue, d.note])
    bilingual(item);
  assert.equal(new Set(d.rows.map((r) => r.key)).size, d.rows.length);
  for (const r of d.rows) {
    keys.add(r.key);
    assert(terms[r.key] && r.display);
    if (typeof r.value === "number") assert.equal(m.cents(r.display), r.value);
    assert(csv[++lines].endsWith("#" + d.id + "/" + r.key + '"'));
  }
  assert.deepEqual(
    Array.from(d.tasks, (t) => t.value),
    answers[i],
    d.id,
  );
  for (const q of d.tasks) {
    bilingual(q.ask);
    assert(q.hidden.has(q.key));
    for (const { key } of d.rows)
      if (d.steps[key]?.deps.some((k) => q.hidden.has(k)))
        assert(q.hidden.has(key));
  }
  const audit = m.audit(d);
  assert.equal(audit.length, 2);
  kinds.add(d.audit.kind);
  assert(audit.every((a) => Number.isInteger(a.amount) && terms[a.labelKey]));
  if (d.audit.kind === "offset")
    assert.equal(audit[0].amount + audit[1].amount, 0);
  for (const cn of [true, false])
    assert.doesNotMatch(view.print(d, cn), /undefined|NaN/);
  if (d.topic.id === "eob") {
    const bill = m.companion(d);
    assert.equal(m.companion(bill), d);
    const a = d.values,
      b = bill.values;
    for (const k of ["serviceDate", "claim", "patient"])
      assert.equal(a[k], b[k]);
    assert.equal(a.paid, -b.planCredit);
    assert.equal(a.allowed, a.paid + a.patient);
    assert.equal(b.patient + b.prepaid + (b.correction || 0), b.due);
    assert.match(view.render(d), /THIS IS NOT A BILL/);
  }
}
assert.equal(refs.size, 40);
assert.equal(lines, 445);
assert.equal(csv.length, lines + 1);
assert.deepEqual(kinds, new Set(Object.keys(m.verdicts)));
for (const k of keys) {
  bilingual(terms[k]);
  bilingual(terms[k].slice(2));
}
assert(m.byId.get("pay/salary").tasks[0].hidden.has("deductions"));
assert(m.byId.get("card/credit").tasks[1].hidden.has("newBalance"));
assert.equal(m.cents("−$47.00"), -4700);
assert.equal(m.cents("$2,345.6"), 234560);
for (const s of ["", "1,23", "-", "2e3", "1.234", "$12 extra"])
  assert.equal(m.cents(s), null);
assert.deepEqual(
  { ...m.split(3000, 240, 1, 1800, 4, false) },
  { tip: 540, total: 3781, each: 945, rest: 1 },
);
assert.equal(m.split(3000, 240, 1, 1800, 4, true).tip, 583);
assert.equal(m.split(1, 0, 0, 5000, 1, false).tip, 1);
assert.equal(m.split(1, 0, 0, 5000, 0, false), null);
console.log(
  "Bills: 40 documents, 445 rows,",
  keys.size,
  "labels, 80 sums, 4 matched claims, 5 review outcomes.",
);
