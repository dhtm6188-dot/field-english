const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const srcs = Array.from(
  read("choices.html").matchAll(/<script src="([^"]+)"/g),
  (m) => m[1],
);
new vm.Script(srcs.map(read).join("\n"));
const topics = vm.runInNewContext(read("data/choices.js") + "\n;choiceTopics");
const panos = new Map(
  JSON.parse(
    read("data/panoramas.js")
      .split("const panoramas = ")[1]
      .trim()
      .replace(/;$/, ""),
  ).map((s) => [s.id, s.rows]),
);
const ids = new Set(),
  words = new Set(),
  examples = new Set(),
  scenes = new Set(),
  answers = new Set();
function pair([en, zh]) {
  assert(/[a-z]/i.test(en) && !/\p{Script=Han}/u.test(en), en);
  assert(/\p{Script=Han}/u.test(zh), zh);
}
function unique(set, k) {
  assert(!set.has(k), k);
  set.add(k);
}
assert.equal(topics.length, 10);
let priority = 0;
for (const topic of topics) {
  pair(topic.title);
  assert.equal(topic.sets.length, 5);
  for (const g of topic.sets) {
    unique(ids, g.id);
    assert.match(g.id, /^[a-z-]+$/);
    pair(g.note);
    pair(g.together);
    assert.equal(g.together[0].split("*").length, 2 * g.terms.length + 1, g.id);
    assert(g.terms.length >= 2 && g.terms.length <= 4);
    const groupWords = new Set(),
      prompts = new Set(),
      senses = [new Set(), new Set()];
    for (const t of g.terms) {
      words.add(t.word);
      unique(groupWords, t.word);
      assert(t.ipa.length === 2 && t.ipa.every(Boolean), t.word);
      pair(t.sense);
      t.sense.forEach((s, i) => unique(senses[i], s));
      assert.equal(t.examples.length, 2);
      assert.notEqual(t.examples[0].scene, t.examples[1].scene, t.word);
      t.examples.forEach((c, r) => {
        pair(c.lead);
        pair(c.reply);
        pair(c.anchor);
        unique(
          examples,
          g.id + "/" + (r + 1) + "/" + t.word.replaceAll(" ", "-"),
        );
        unique(prompts, c.lead[0]);
        unique(answers, c.reply[0].replaceAll("*", ""));
        assert.match(c.reply[0], /^[^*]*\*[^*]+\*[^*]*$/);
        const pin = panos.get(c.scene)?.[c.point - 1];
        assert(pin, c.scene);
        assert.deepEqual([...c.xy], pin.slice(0, 2));
        assert.deepEqual([...c.anchor], pin.slice(3, 5));
        scenes.add(c.scene);
        if (["look", "hear", "bring", "say", "borrow"].includes(g.id))
          priority++;
      });
    }
  }
}
assert.equal(ids.size, 50);
assert.equal(examples.size, 264);
assert.equal(words.size, 130);
assert.equal(scenes.size, 100);
assert.equal(priority, 28);
for (const f of [
  "app.js",
  "dialogue.js",
  "tools/bundle.py",
  "README.md",
  "README.zh-CN.md",
  "README.en.md",
]) {
  const src = read(f);
  assert(src.includes("choices.html"), f);
  if (f.endsWith(".md"))
    for (const m of src.matchAll(
      /choices\.html\?lang=(?:en|zh)#([a-z0-9/-]+)/g,
    ))
      assert(
        ids.has(m[1]) ||
          examples.has(m[1]) ||
          topics.some((g) => "topic/" + g.id === m[1]),
        m[1],
      );
}
for (const [file, n] of [
  ["word-choices", 264],
  ["choices-in-context", 50],
])
  assert.equal(
    read("docs/" + file + ".csv")
      .trim()
      .split("\n").length,
    n + 1,
  );
assert(
  fs.statSync(path.join(__dirname, "../docs/word-choice-cards.zip")).size > 0,
);
console.log(
  "Word choice:",
  ids.size,
  "groups,",
  words.size,
  "headwords,",
  examples.size,
  "dialogues,",
  scenes.size,
  "panoramas",
);
