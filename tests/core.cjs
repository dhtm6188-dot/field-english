require("../tools/scene-index.cjs");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const load = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const scripts = Array.from(
  load("core.html").matchAll(/<script src="([^"]+)"/g),
  (m) => m[1],
);
new vm.Script(scripts.map(load).join("\n"));
const { verbs, panos } = vm.runInNewContext(
  scripts
    .filter((f) => f.startsWith("data/"))
    .map(load)
    .join("\n") + "\n;({verbs:coreVerbs,panos:panoramas})",
);
const heads = new Set(verbs.map((v) => v.id)),
  primary = "get take make put run hold work go".split(" ");
assert.equal(verbs.length, 12);
assert.equal(heads.size, verbs.length);
for (const k of primary) assert(heads.has(k));
const ids = new Set(),
  scenes = new Set(),
  lines = new Set(),
  keys = new Set();
function bilingual(pair) {
  assert.equal(pair.length, 2);
  assert(/[a-z]/i.test(pair[0]) && !/\p{Script=Han}/u.test(pair[0]), pair[0]);
  assert(/\p{Script=Han}/u.test(pair[1]), pair[1]);
}
for (const v of verbs) {
  assert.equal(v.pairs.length, primary.includes(v.id) ? 10 : 5);
  assert.equal(v.forms.length, 4);
  assert(v.forms.every((x) => /^[a-z]+$/.test(x)));
  assert.equal(v.ipa.length, 2);
  assert(v.ipa.every((s) => s.length > 0));
  assert(heads.has(v.contrast.other) && v.id !== v.contrast.other);
  for (const k of ["first", "second", "note"]) bilingual(v.contrast[k]);
  for (const p of v.pairs) {
    assert(!ids.has(p.id) && p.id.startsWith(v.id + "/"), p.id);
    ids.add(p.id);
    bilingual(p.note);
    assert.equal(p.examples.length, 2);
    const [a, b] = p.examples;
    assert.notEqual(a.scene, b.scene, p.id);
    for (const k of ["meaning", "line", "lead"])
      for (let i = 0; i < 2; i++)
        assert.notEqual(a[k][i], b[k][i], p.id + " " + k);
    for (const c of p.examples) {
      for (const k of ["lead", "line", "meaning"]) bilingual(c[k]);
      assert(
        panos.some((x) => x.id === c.scene && x.thumb),
        c.scene,
      );
      scenes.add(c.scene);
      keys.add(p.id + "/" + c.scene);
      const parts = c.line[0].split("*");
      assert.equal(parts.length, 3, c.line[0]);
      assert(parts[1].split(/[^a-zA-Z]+/).includes(c.word), c.line[0]);
      assert([v.id, ...v.forms].includes(c.word.toLowerCase()), c.word);
      const answer = parts.join("");
      assert(!lines.has(answer), answer);
      lines.add(answer);
    }
  }
}
assert.equal(ids.size, 100);
assert.equal(keys.size, 200);
assert.equal(scenes.size, 100);
for (const file of [
  "README.md",
  "README.zh-CN.md",
  "README.en.md",
  "app.js",
  "dialogue.js",
  "tools/bundle.py",
]) {
  const src = load(file);
  assert(src.includes("core.html"), file);
  if (file.endsWith(".md"))
    for (const m of src.matchAll(/core\.html\?lang=(?:en|zh)#([a-z/-]+)/g))
      assert(heads.has(m[1]) || ids.has(m[1]) || keys.has(m[1]), m[1]);
}
console.log(
  "Everyday verbs:",
  verbs.length,
  "verbs,",
  ids.size,
  "pairs,",
  lines.size,
  "exchanges,",
  scenes.size,
  "settings",
);
