const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const root = path.join(__dirname, "..");
const load = (name) => fs.readFileSync(path.join(root, name), "utf8");
const scripts = Array.from(
  load("listen.html").matchAll(/<script src="([^"]+)"/g),
  (m) => m[1],
);
new vm.Script(scripts.map(load).join("\n"));
const { groups, panos, full, gap } = vm.runInNewContext(
  scripts
    .filter((f) => f.startsWith("data/") || f === "listen-model.js")
    .map(load)
    .join("\n") +
    "\n;({groups:listeningGroups,panos:panoramas,full:matchesTranscript,gap:matchesGap})",
);
const ids = new Set(),
  cases = new Set(),
  seen = new Set(),
  recordings = new Set(),
  sentences = new Set();
function pair(x) {
  assert.equal(x.length, 2);
  assert.match(x[0], /[A-Za-z]/);
  assert.doesNotMatch(x[0], /[一-龥]/);
  assert.match(x[1], /[一-龥]/);
}
assert.equal(groups.length, 7);
assert.equal(new Set(groups.map((g) => g.id)).size, groups.length);
for (const g of groups) {
  pair(g.title);
  pair(g.intro);
  for (const l of g.lessons) {
    assert(!ids.has(l.id));
    ids.add(l.id);
    assert.match(l.id, /^[a-z-]+$/);
    pair(l.note);
    assert(l.hint && l.base);
    assert.equal(l.examples.length, 2);
    assert.notEqual(l.examples[0].scene, l.examples[1].scene);
    for (const x of l.examples) {
      const key = l.id + "/" + x.scene;
      cases.add(key);
      seen.add(x.scene);
      pair(x.line);
      pair(x.reply);
      const [before, part, after, ...rest] = x.line[0].split("*");
      assert(part && after != null && !rest.length, key);
      const sentence = before + part + after;
      assert(!sentences.has(sentence), sentence);
      sentences.add(sentence);
      assert(full(x, sentence.toUpperCase()), key);
      assert(gap(x, part), key);
      assert(!gap(x, "nonsense"), key);
      assert(!full(x, x.foil), key);
      if (x.informal) assert(full(x, x.informal), key);
      if (x.expanded) assert(gap(x, x.expanded), key);
      assert.equal(x.wave.length, 88);
      assert(
        x.wave.every((n) => Number.isInteger(n) && n >= 0 && n <= 100) &&
          Math.max(...x.wave) === 100,
        key,
      );
      assert.equal(Boolean(x.replySrc), g.id === "short");
      for (const file of [x.src, x.replySrc].filter(Boolean)) {
        assert.match(file, /^assets\/listening\/\d{3}(-reply)?\.mp3$/);
        assert(!recordings.has(file), file);
        recordings.add(file);
        const bytes = fs.readFileSync(path.join(root, file));
        assert(
          bytes.length > 4000 && bytes.subarray(0, 3).toString() === "ID3",
          file,
        );
      }
    }
  }
}
assert.equal(ids.size, 60);
assert.equal(cases.size, 120);
assert.equal(recordings.size, 140);
assert.deepEqual([...seen].sort(), Array.from(panos, (x) => x.id).sort());
const get = (id) =>
  groups.flatMap((g) => g.lessons).find((l) => l.id === id).examples;
assert(gap(get("gotta")[1], "gotta"));
assert(full(get("gonna")[0], "I'm gonna grab some coffee!"));
assert(!gap(get("id")[1], "I would"));
assert(!gap(get("hes")[0], "he has"));
assert(!gap(get("shouldve")[0], "should of"));
console.log(
  "Listening:",
  ids.size,
  "points,",
  cases.size,
  "dialogue prompts,",
  recordings.size,
  "clips",
);
