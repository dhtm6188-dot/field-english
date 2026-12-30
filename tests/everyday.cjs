const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const source = (name) =>
  fs.readFileSync(path.join(__dirname, "..", name), "utf8");
for (const file of ["practice-kit.js", "everyday.js"])
  new vm.Script(source(file), { filename: file });
const { groups, scenes } = vm.runInNewContext(
  source("data/panoramas.js") +
    "\n" +
    source("data/everyday.js") +
    "\n;({groups:everydayGroups,scenes:panoramas})",
);
const keys = new Set(),
  seen = new Set(),
  types = new Set(),
  natural = new Set();
function pair(value) {
  assert.equal(value.length, 2);
  assert.match(value[0], /[A-Za-z]/);
  assert.doesNotMatch(value[0], /[一-龥]/);
  assert.match(value[1], /[一-龥]/);
}
assert.equal(groups.length, 16);
for (const group of groups) {
  pair(group.title);
  assert.match(group.key, /^[a-z]+$/);
  assert.equal(group.cards.length, 15);
  for (const c of group.cards) {
    const k = group.key + "/" + c.id;
    assert.match(c.id, /^[a-z]+$/);
    assert(!keys.has(k), k);
    keys.add(k);
    types.add(c.kind);
    seen.add(c.scene);
    for (const v of [c.cue, c.note, c.reply]) pair(v);
    for (const example of [c.literal, c.natural, c.reply[0], c.note[0]]) {
      assert.match(example, /[.?!]$/, k);
      assert.doesNotMatch(example, /[一-龥<>]/, k);
    }
    assert.notEqual(c.literal.toLowerCase(), c.natural.toLowerCase(), k);
    assert(!natural.has(c.natural), k);
    natural.add(c.natural);
  }
}
assert.equal(keys.size, 240);
assert.deepEqual([...seen].sort(), Array.from(scenes, (s) => s.id).sort());
assert.deepEqual([...types].sort(), ["L", "M", "R", "T", "V"]);
for (const doc of ["README.md", "README.zh-CN.md", "README.en.md"]) {
  for (const [, link] of source(doc).matchAll(
    /everyday\.html\?lang=(?:zh|en)#([a-z/-]+)/g,
  )) {
    assert(
      keys.has(link) || groups.some((g) => g.key === link),
      doc + " " + link,
    );
  }
}
console.log(
  "Everyday English:",
  keys.size,
  "contrasts in",
  groups.length,
  "topics across",
  seen.size,
  "scenes",
);
