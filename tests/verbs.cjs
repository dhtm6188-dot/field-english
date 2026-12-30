const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
new vm.Script(source("verbs.js"));
const { phrasalVerbs, panoramas, verbContrasts } = vm.runInNewContext(
  source("data/panoramas.js") +
    "\n" +
    source("data/phrasal-verbs.js") +
    "\n" +
    source("data/verb-contrasts.js") +
    "\n;({panoramas,phrasalVerbs,verbContrasts})",
);
const panoramaIds = new Set(panoramas.map((s) => s.id));
const examples = new Set(),
  scenes = new Set();
function bilingual(pair) {
  assert.equal(pair.length, 2);
  assert.match(pair[0], /[a-z]/i);
  assert.doesNotMatch(pair[0], /[一-龥]/);
  assert.match(pair[1], /[一-龥]/);
  assert.doesNotMatch(pair[1], /\*/);
}
assert.equal(phrasalVerbs.length, 100);
assert.equal(
  new Set(phrasalVerbs.map((x) => x.term)).size,
  phrasalVerbs.length,
);
for (const { term, rule, ipa, uses } of phrasalVerbs) {
  assert.match(term, /^[a-z]+( [a-z]+){1,2}$/);
  assert.ok(
    ipa.length > 0 && ipa.length <= 2 && ipa.every((v) => v.includes("ˈ")),
    term,
  );
  bilingual(rule);
  assert.ok(uses.length >= 3, term);
  assert.equal(new Set(uses.map((x) => x.scene)).size, uses.length, term);
  for (const lang of [0, 1])
    assert.equal(
      new Set(uses.map((x) => x.meaning[lang])).size,
      uses.length,
      term,
    );
  for (const { scene, lines, meaning, setting } of uses) {
    assert.ok(panoramaIds.has(scene), scene);
    scenes.add(scene);
    bilingual(meaning);
    if (setting) bilingual(setting);
    assert.equal(lines.length, 2);
    lines.forEach(bilingual);
    const exchange = lines.map((x) => x[0]).join(" ");
    assert.ok(!examples.has(exchange), exchange);
    examples.add(exchange);
    const targets = lines.filter(([en]) => en.includes("*"));
    assert.equal(targets.length, 1, exchange);
    const parts = targets[0][0].split("*");
    assert.ok(parts.length === 3 || parts.length === 5, exchange);
    const words = parts
      .filter((_, i) => i % 2)
      .join(" ")
      .toLowerCase();
    assert.match(words, /^[a-z]+( [a-z]+)+$/, exchange);
    assert.equal(
      words.slice(words.indexOf(" ")),
      term.slice(term.indexOf(" ")),
      exchange,
    );
  }
}
assert.equal(examples.size, 500);
assert.equal(scenes.size, 100);
console.log(
  "Phrasal verbs:",
  phrasalVerbs.length,
  "verbs,",
  examples.size,
  "exchanges,",
  scenes.size,
  "settings",
);

const families = new Set(phrasalVerbs.map((v) => v.term.split(" ")[0]));
assert.equal(families.size, 26);
assert.equal(verbContrasts.length, 64);
const compared = new Set(),
  matched = new Set();
for (const { terms, examples, topic, note } of verbContrasts) {
  assert.equal(new Set(terms).size, 2);
  assert.equal(terms.length, 2);
  const key = [...terms].sort().join("/");
  assert(!matched.has(key), key);
  matched.add(key);
  assert.equal(examples.length, 2);
  bilingual(topic);
  bilingual(note);
  for (const [i, term] of terms.entries()) {
    compared.add(term);
    bilingual(examples[i]);
    const particle = term.split(" ").slice(1).join(" ");
    assert.ok(examples[i][0].toLowerCase().includes(particle), term);
  }
}
assert.deepEqual(
  [...compared].sort(),
  Array.from(phrasalVerbs, (v) => v.term).sort(),
);
console.log("Families:", families.size, "paired comparisons:", matched.size);
