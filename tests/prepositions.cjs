const assert = require("node:assert/strict");
const path = require("node:path"),
  fs = require("node:fs"),
  vm = require("node:vm");
const read = (name) =>
  fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const page = read("prepositions.html");
const scripts = [...page.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
new vm.Script(scripts.map(read).join("\n"));
const groups = vm.runInNewContext(
  read("data/prepositions.js") + "\n;prepositionGroups",
);
const scenes = new Map(
  JSON.parse(
    read("data/panoramas.js")
      .split("const panoramas = ")[1]
      .trim()
      .replace(/;$/, ""),
  ).map((s) => [s.id, s]),
);
const bilingual = ([en, zh]) => {
  assert(/[a-z]/i.test(en) && !/\p{Script=Han}/u.test(en), en);
  assert(/\p{Script=Han}/u.test(zh), zh);
};
const used = new Set(),
  ids = new Set(),
  cards = new Set(),
  answers = new Set(),
  words = new Set();
let routes = 0;
assert.equal(
  groups.map((g) => g.id).join(" "),
  "in on at by for to with over through across into under",
);
for (const g of groups) {
  assert(g.ipa.length === 2 && g.ipa.every(Boolean));
  assert.equal(g.pairs.length, 10);
  for (const p of g.pairs) {
    assert(p.id.startsWith(g.id + "/") && !ids.has(p.id), p.id);
    ids.add(p.id);
    bilingual(p.note);
    assert.equal(p.examples.length, 2);
    const [a, b] = p.examples;
    assert.equal(a.word.toLowerCase().split(" ")[0], g.id);
    assert.notEqual(a.word.toLowerCase(), b.word.toLowerCase(), p.id);
    assert.notEqual(a.scene, b.scene, p.id);
    assert.equal(!!a.route, !!b.route, p.id);
    for (const k of ["line", "lead", "meaning"])
      for (const i of [0, 1]) assert.notEqual(a[k][i], b[k][i], p.id + " " + k);
    for (const c of p.examples) {
      const key = p.id + "/" + c.scene;
      assert(!cards.has(key));
      cards.add(key);
      for (const k of ["line", "lead", "meaning", "anchor"]) bilingual(c[k]);
      assert(scenes.has(c.scene), key);
      const pin = scenes.get(c.scene).rows[c.point - 1];
      assert(pin, key);
      assert.deepEqual([...c.xy], pin.slice(0, 2), key);
      assert.deepEqual([...c.anchor], pin.slice(3, 5), key);
      assert(
        c.xy.every((n, i) => n >= 0 && n <= [1774, 887][i]),
        key,
      );
      used.add(c.scene);
      const parts = c.line[0].split("*");
      assert.equal(parts.length, 3, key);
      assert(parts[1].startsWith(c.word + " ") || parts[1] === c.word, key);
      assert(!answers.has(c.line[0]), c.line[0]);
      answers.add(c.line[0]);
      words.add(c.word.toLowerCase());
      if (c.route) {
        routes++;
        assert.equal(c.route.length, 8);
        assert(
          c.route.every(
            (v, i) => Number.isFinite(v) && v >= 0 && v <= [448, 224][i % 2],
          ),
          key,
        );
      }
    }
  }
}
assert.equal(used.size, 100);
assert.equal(routes, 20);
assert.equal(cards.size, 240);
for (const file of [
  "README.md",
  "README.zh-CN.md",
  "README.en.md",
  "app.js",
  "dialogue.js",
  "tools/bundle.py",
]) {
  const src = read(file);
  assert(src.includes("prepositions.html"), file);
  if (file.endsWith(".md"))
    for (const m of src.matchAll(
      /prepositions\.html\?lang=(?:en|zh)#([a-z/-]+)/g,
    ))
      assert(
        groups.some((g) => g.id === m[1]) || ids.has(m[1]) || cards.has(m[1]),
        m[1],
      );
}
console.log(
  "Prepositions:",
  ids.size,
  "pairs,",
  cards.size,
  "exchanges,",
  words.size,
  "target forms,",
  routes,
  "routes,",
  used.size,
  "panoramas",
);
