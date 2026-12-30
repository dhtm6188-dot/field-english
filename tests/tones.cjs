const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const source = (name) =>
  fs.readFileSync(path.join(__dirname, "..", name), "utf8");
new vm.Script(source("tones.js"));
const { groups, roles, moods, scenes } = vm.runInNewContext(
  source("data/panoramas.js") +
    "\n" +
    source("data/conversation-tags.js") +
    "\n" +
    source("data/tones.js") +
    "\n;({groups:toneGroups,roles:toneRoles,moods:toneMoods,scenes:panoramas})",
);
function bilingual(pair) {
  assert.equal(pair.length, 2);
  assert.match(pair[0], /[a-z]/i);
  assert.doesNotMatch(pair[0], /[一-龥]/);
  assert.match(pair[1], /[一-龥]/);
}
const ids = new Set(),
  seen = new Set(),
  situations = new Set(),
  chinese = new Set(),
  lines = new Set();
assert.equal(groups.length, 10);
assert.equal(new Set(groups.map((g) => g.id)).size, groups.length);
for (const g of groups) {
  bilingual(g.title);
  assert.equal(g.phrases.length, 6);
  for (const p of g.phrases) {
    assert.match(p.id, /^[a-z-]+$/);
    assert(!ids.has(p.id), p.id);
    ids.add(p.id);
    assert.match(p.zh, /[一-龥]/);
    chinese.add(p.zh);
    bilingual(p.note);
    assert.equal(p.cases.length, 4, p.id);
    for (const key of ["role", "tone", "scene"])
      assert.equal(
        new Set(p.cases.map((c) => c[key])).size,
        4,
        p.id + " " + key,
      );
    assert.equal(p.cases.filter((c) => c.shift).length, 1);
    for (const c of p.cases) {
      const k = p.id + "/" + c.scene;
      seen.add(c.scene);
      situations.add(k);
      bilingual(roles[c.role]);
      bilingual(moods[c.tone]);
      bilingual(c.context);
      for (const line of [
        c.line,
        c.reply,
        ...(c.shift ? [c.shift.line] : []),
      ]) {
        bilingual(line);
        assert.match(line[0], /[.!?]$/, k);
        assert.match(line[1], /[。！？]$/, k);
      }
      if (c.shift) {
        bilingual(c.shift.context);
        assert.notEqual(c.line[0], c.shift.line[0], k);
      }
      assert(!lines.has(c.line[0]), k);
      lines.add(c.line[0]);
    }
  }
}
assert.equal(chinese.size, 60);
assert.equal(situations.size, 240);
assert.deepEqual([...seen].sort(), Array.from(scenes, (x) => x.id).sort());
for (const doc of ["README.md", "README.en.md", "README.zh-CN.md"]) {
  const refs = [
    ...source(doc).matchAll(/tones\.html\?lang=(?:zh|en)#([a-z/-]+)/g),
  ];
  assert.ok(refs.length >= 60, doc);
  for (const [, key] of refs) assert(ids.has(key) || situations.has(key), key);
}
console.log(
  "One phrase, four ways:",
  ids.size,
  "phrases,",
  situations.size,
  "situations,",
  seen.size,
  "scenes",
);
