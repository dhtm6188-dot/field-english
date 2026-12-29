const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = (filename) =>
  fs.readFileSync(path.join(__dirname, "..", filename), "utf8");
const { panoramas, dialogueScenes, dialogueModel } = vm.runInNewContext(
  ["data/panoramas.js", "data/dialogues.js", "dialogue-model.js"]
    .map(source)
    .join("\n") + "\n;({panoramas,dialogueScenes,dialogueModel})",
);
const { round, match } = dialogueModel;
const expected =
  "immigration dmv police cityhall community realty moving rental parcels publiclibrary homes bank post".split(
    " ",
  );
assert.deepEqual(
  Array.from(dialogueScenes, (s) => s.id).sort(),
  expected.sort(),
);
function bilingual(pair) {
  assert.equal(pair.length, 2);
  assert.match(pair[0], /[a-z]/i);
  assert.doesNotMatch(pair[0], /[一-龥]/);
  assert.match(pair[1], /[一-龥]/);
  assert.doesNotMatch(pair.join(""), /[<>]/);
}
let paths = 0,
  questions = 0,
  choices = 0;
for (const s of dialogueScenes) {
  const image = panoramas.find((p) => p.id === s.id);
  assert.ok(image, s.id);
  bilingual(s.role);
  bilingual(s.title);
  assert.equal(s.rounds.length, 6, s.id);
  assert.equal(s.rounds.filter((r) => r.variant).length, 2, s.id);
  const seen = new Set();
  function visit(log) {
    const r = round(s, log);
    if (log.length === s.rounds.length) {
      assert.equal(r, undefined);
      paths++;
      return;
    }
    assert.ok(r, s.id);
    if (!seen.has(r)) {
      seen.add(r);
      questions++;
      for (const p of [r.stage, r.ask]) bilingual(p);
      if (r.role) bilingual(r.role);
      assert.ok(r.ask[0].includes(r.word), r.word);
      assert.ok(
        r.ipa.length >= 1 && r.ipa.length <= 2 && r.ipa.every((i) => i.trim()),
        r.word,
      );
      assert.ok(r.meaning && r.note && r.phrase, r.word);
      assert.ok(
        r.pins.length >= 3 && new Set(r.pins).size === r.pins.length,
        r.word,
      );
      for (const n of r.pins)
        assert.ok(Number.isInteger(n) && image.rows[n - 1], s.id + " " + n);
      assert.equal(r.choices.length, 3);
      assert.equal(new Set(r.choices.map((c) => c.line[0])).size, 3);
      for (const [i, c] of r.choices.entries()) {
        bilingual(c.line);
        bilingual(c.reply);
        assert.ok(c.match.length && c.match.every((word) => word.trim()));
        assert.equal(match(r, c.line[0]), i);
        assert.equal(match(r, "???"), -1);
        choices++;
      }
    }
    for (const key of [0, 1, 2]) visit([...log, { key }]);
  }
  visit([]);
  for (const r of s.rounds) {
    assert.ok(seen.has(r), s.id);
    if (r.variant)
      assert.ok(seen.has(r.variant), s.id + " unreachable variant");
  }
}
const rental = dialogueScenes.find((s) => s.id === "rental");
assert.equal(match(rental.rounds[0], "I have it under Chen."), 0);
assert.equal(match(rental.rounds[0], "Do you have cars available?"), 1);
assert.equal(match(rental.rounds[0], "I booked online."), 2);
assert.equal(match(rental.rounds[0], "Yes and no."), -1);
console.log(
  "Role-play:",
  dialogueScenes.length,
  "scenes,",
  questions,
  "prompts,",
  choices,
  "responses,",
  paths,
  "paths checked",
);
