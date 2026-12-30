const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const load = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const scripts = Array.from(
  load("numbers.html").matchAll(/<script src="([^"]+)"/g),
  (m) => m[1],
);
new vm.Script(scripts.map(load).join("\n"));
const { topics, read, dictation, speech } = vm.runInNewContext(
  load("data/numbers.js") +
    "\n" +
    load("number-tools.js") +
    "\n;({topics:numberTopics,...numberTools})",
);
const scenes = new Map(
  JSON.parse(
    load("data/panoramas.js")
      .split("const panoramas = ")[1]
      .trim()
      .replace(/;$/, ""),
  ).map((s) => [s.id, s.rows]),
);
const unique = (set, x) => {
  assert(!set.has(x), x);
  set.add(x);
};
const pair = ([e, z]) => {
  assert(/[a-z]/i.test(e) && !/\p{Script=Han}/u.test(e), e);
  assert(/\p{Script=Han}/u.test(z), z);
};
const ids = new Set(),
  groups = new Set(),
  keys = new Set(),
  used = new Set(),
  numbers = [];
assert.equal(topics.length, 16);
for (const g of topics) {
  unique(ids, g.id);
  pair(g.title);
  assert.equal(g.pairs.length, 8, g.id);
  for (const p of g.pairs) {
    unique(groups, p.id);
    pair(p.title);
    pair(p.note);
    assert(p.id.startsWith(g.id + "/"));
    assert.equal(p.examples.length, 2);
    for (const [index, c] of p.examples.entries()) {
      const counter = p.examples[1 - index];
      unique(keys, p.id + "/" + (index + 1));
      pair(c.anchor);
      pair(c.lead);
      pair(c.reply);
      const point = scenes.get(c.scene)?.[c.point - 1];
      assert(point, c.scene);
      assert.deepEqual([...c.anchor], point.slice(3, 5));
      assert.deepEqual([...c.xy], point.slice(0, 2));
      used.add(c.scene);
      assert.notEqual(c.display, counter.display);
      assert.notEqual(c.spoken, counter.spoken);
      assert.match(c.display, /[0-9½]/);
      const parts = c.reply[0].split("*");
      assert.equal(parts.length, 3);
      assert.equal(parts[1].toLowerCase(), c.spoken.toLowerCase());
      assert(!/\d/.test(c.lead[0] + c.reply[0]), p.id);
      assert(speech(c.spoken).length > 0);
      const d = dictation({ ...c, pair: p }),
        other = dictation({ ...counter, pair: p });
      assert(d.matches(c.display) && d.matches(d.key), p.id + " " + d.key);
      assert(
        !d.matches(counter.display) && !d.matches(other.key) && !d.matches(""),
        p.id + " " + counter.display,
      );
      if (c.display.includes("555-")) {
        assert.match(c.display, /555-01\d\d$/);
        numbers.push(c.display);
      }
    }
  }
}
assert.equal(keys.size, 256);
assert.equal(used.size, 100);
assert.equal(numbers.length, 6);
const result = (kind, x, y) => read(kind, x, y)?.[0];
const value = (kind, x, y) => read(kind, x, y)?.[1];
assert.equal(result("price", "$4.05"), "four dollars and five cents");
assert.equal(result("price", "4.50"), "four dollars and fifty cents");
assert.equal(result("price", ".75"), "seventy-five cents");
assert.equal(result("price", "0"), "zero dollars");
assert.equal(value("off", "80", "20%"), "$64.00");
assert.equal(value("off", "80", "80"), "$16.00");
assert.equal(value("off", "0.05", "50"), "$0.03");
assert.equal(result("date", "03/04/2027"), "March fourth, twenty twenty-seven");
assert.equal(
  result("date", "02/29/2024"),
  "February twenty-ninth, twenty twenty-four",
);
assert.equal(result("date", "12/31"), "December thirty-first");
assert.equal(result("time", "00:00"), "midnight");
assert.equal(result("time", "12:00"), "noon");
assert.equal(result("time", "14:05"), "two oh five p.m.");
assert.equal(result("digits", "02138"), "zero two one three eight");
assert.equal(result("room", "305"), "room three oh five");
assert.equal(result("flight", "1205"), "flight twelve oh five");
assert.equal(result("flight", "007"), "flight zero zero seven");
assert.equal(result("year", "2008"), "two thousand eight");
assert.equal(result("number", "1,200,000"), "one million two hundred thousand");
assert.equal(result("number", "0.05"), "zero point zero five");
assert.equal(result("fraction", "1 3/4"), "one and three quarters");
assert.equal(value("height", "5", "9"), "≈ 175.26 cm");
assert.equal(value("f", "32"), "≈ 0 °C");
assert.equal(value("c", "25"), "≈ 77 °F");
assert.equal(value("gal", "1"), "≈ 3.7854 L");
assert.equal(value("ukgal", "1"), "≈ 4.5461 L");
assert.equal(value("pt", "1"), value("floz", "16"));
assert.equal(value("ukpt", "1"), value("ukfloz", "20"));
assert.equal(value("lb", "1"), "≈ 0.4536 kg");
assert.equal(value("ft", "1"), "≈ 0.3048 m");
assert.equal(value("inch", "12"), "≈ 30.48 cm");
assert.equal(value("tsp", "3"), value("tbsp", "1"));
for (const args of [
  ["off", "20", "101"],
  ["height", "5", "12"],
  ["date", "02/29/2025"],
  ["date", "13/02"],
  ["time", "24:00"],
  ["time", "2:61"],
  ["price", "1.255"],
  ["digits", "one"],
  ["fraction", "3/0"],
  ["lb", "-1"],
  ["flight", "12345"],
  ["number", ""],
])
  assert.equal(read(...args), undefined, args.join(" "));
const test = (id, i, x) => {
  const pair = topics.flatMap((t) => t.pairs).find((p) => p.id === id);
  return dictation({ ...pair.examples[i], pair }).matches(x);
};
assert(test("prices/cents", 1, "4.5"));
assert(!test("prices/cents", 0, "4.50"));
assert(!test("address/zip", 0, "2138"));
assert(!test("temperature/negative", 0, "5"));
assert(test("time/military", 0, "6:40 pm"));
assert(test("time/noon", 1, "midnight"));
assert(test("time/ampm", 0, "6:30 am"));
assert(!test("time/ampm", 0, "6:30 pm"));
assert(test("phone/phone", 0, "2125550148"));
assert(!test("phone/phone", 0, "2125550184"));
assert.equal(load("docs/numbers.csv").trim().split("\n").length, 257);
for (const f of [
  "app.js",
  "dialogue.js",
  "tools/bundle.py",
  "README.md",
  "README.zh-CN.md",
  "README.en.md",
]) {
  const s = load(f);
  assert(s.includes("numbers.html"), f);
  if (f.endsWith(".md"))
    for (const m of s.matchAll(/numbers\.html\?lang=(?:en|zh)#([a-z0-9/-]+)/g))
      assert(ids.has(m[1]) || groups.has(m[1]) || keys.has(m[1]), m[1]);
}
assert(fs.statSync(path.join(__dirname, "../docs/number-sheets.zip")).size > 0);
console.log(
  "Number reading:",
  groups.size,
  "pairs,",
  keys.size,
  "exchanges,",
  used.size,
  "panoramas",
);
