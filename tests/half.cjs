require("../tools/scene-index.cjs");
const assert = require("node:assert/strict");
const fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const load = (name) =>
  fs.readFileSync(path.join(__dirname, "..", name), "utf8");
const scripts = Array.from(
  load("half.html").matchAll(/<script src="([^"]+)"/g),
  (m) => m[1],
);
new vm.Script(scripts.map(load).join("\n"));
const { groups, panos } = vm.runInNewContext(
  scripts
    .filter((p) => p.startsWith("data/"))
    .map(load)
    .join("\n") + "\n;({groups:halfGroups,panos:panoramas})",
);
const seen = new Set(),
  lines = new Set(),
  scenes = new Set();
const pair = ([en, zh]) => {
  assert.ok(/[a-z]/i.test(en) && !/\p{Script=Han}/u.test(en), en);
  assert.ok(/\p{Script=Han}/u.test(zh), zh);
};
function unique(id) {
  assert.match(id, /^[a-z]+(?:-[a-z]+)*$/);
  assert(!seen.has(id), id);
  seen.add(id);
}
let exchanges = 0;
for (const g of groups) {
  unique(g.id);
  pair(g.title);
  pair(g.intro);
  assert(["restore", "continue", "infer"].includes(g.kind));
  for (const l of g.lessons) {
    unique(l.id);
    pair(l.note);
    assert(!lines.has(l.line));
    lines.add(l.line);
    assert.equal(l.examples.length, 2);
    const [a, b] = l.examples;
    assert.notEqual(a.scene, b.scene);
    for (const k of ["lead", "reply", "full"]) {
      assert.notEqual(a[k][0], b[k][0], l.id + " " + k);
      for (const c of l.examples) pair(c[k]);
    }
    for (const c of l.examples) {
      pair([l.line, c.zh]);
      assert(c.focus && c.full[0].includes(c.focus), l.id);
      assert(
        panos.some((p) => p.id === c.scene && p.thumb),
        c.scene,
      );
      scenes.add(c.scene);
      exchanges++;
    }
  }
}
assert.equal(groups.length, 6);
assert.equal(lines.size, 60);
assert.equal(scenes.size, 100);
assert.equal(exchanges, 120);
for (const f of [
  "app.js",
  "dialogue.js",
  "tools/bundle.py",
  "README.md",
  "README.en.md",
  "README.zh-CN.md",
])
  assert(load(f).includes("half.html"), f);
console.log(
  "What goes unsaid:",
  lines.size,
  "lines,",
  exchanges,
  "exchanges,",
  scenes.size,
  "settings",
);
