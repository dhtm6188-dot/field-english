const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const load = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const scripts = [
  ...load("replies.html").matchAll(/<script src="([^"]+)"/g),
].map((m) => m[1]);
new vm.Script(scripts.map(load).join("\n"));
const { groups, pairs, roles, moods, scenes } = vm.runInNewContext(
  scripts
    .filter((f) => f.startsWith("data/"))
    .map(load)
    .join("\n") +
    "\n;({groups:replyGroups,pairs:replyComparisons,roles:toneRoles,moods:toneMoods,scenes:panoramas})",
);
function bi(x) {
  assert.equal(x.length, 2);
  assert.match(x[1], /[一-龥]/);
  assert.match(x[0], /[a-z]/i);
  assert.doesNotMatch(x[0], /[一-龥]/);
}
assert.equal(groups.length, 10);
const ids = new Set(),
  seen = new Set(),
  links = new Set(),
  lines = new Set();
for (const g of groups) {
  bi(g.title);
  assert.equal(g.phrases.length, 6);
  for (const p of g.phrases) {
    assert.match(p.id, /^[a-z-]+$/);
    assert(!ids.has(p.id));
    ids.add(p.id);
    bi(p.note);
    assert.equal(p.cases.length, 3);
    for (const field of ["scene", "role", "tone"])
      assert.equal(
        new Set(p.cases.map((c) => c[field])).size,
        3,
        p.id + " " + field,
      );
    for (const field of ["lead", "context", "reply"])
      for (const index of [0, 1])
        assert.equal(
          new Set(p.cases.map((c) => c[field][index])).size,
          3,
          p.id + " " + field,
        );
    for (const c of p.cases) {
      const key = p.id + "/" + c.scene;
      seen.add(c.scene);
      links.add(key);
      for (const pair of [
        roles[c.role],
        moods[c.tone],
        c.context,
        c.lead,
        c.line,
        c.reply,
      ])
        bi(pair);
      for (const a of [c.lead, c.line, c.reply]) {
        assert.match(a[0], /[.?!]$/, key);
        assert.match(a[1], /[？！。]$/, key);
      }
      assert(c.line[0].toLowerCase().includes(p.en.toLowerCase()), key);
      assert(!lines.has(c.line[0]), key);
      lines.add(c.line[0]);
    }
  }
}
assert.equal(ids.size, 60);
assert.equal(links.size, 180);
assert.deepEqual([...seen].sort(), Array.from(scenes, (x) => x.id).sort());
const compared = new Set(),
  pairKeys = new Set();
for (const { pair, note } of pairs) {
  bi(note);
  assert.equal(new Set(pair).size, 2);
  assert.equal(pair.length, 2);
  for (const id of pair) {
    assert(ids.has(id), id);
    compared.add(id);
  }
  pairKeys.add([...pair].sort().join("/"));
}
assert.equal(pairKeys.size, 37);
assert.equal(pairs.length, pairKeys.size);
assert.deepEqual(compared, ids);
for (const file of ["README.md", "README.zh-CN.md", "README.en.md"]) {
  const refs = [
    ...load(file).matchAll(/replies\.html\?lang=(?:zh|en)#([a-z/-]+)/g),
  ].map((m) => m[1]);
  for (const ref of refs) assert(ids.has(ref) || links.has(ref), ref);
  assert(
    [...ids].every((id) => refs.includes(id)),
    file,
  );
}
console.log(
  "Everyday replies:",
  ids.size,
  "expressions,",
  links.size,
  "exchanges,",
  seen.size,
  "settings,",
  pairKeys.size,
  "comparisons",
);
