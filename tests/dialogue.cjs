const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = (filename) =>
  fs.readFileSync(path.join(__dirname, "..", filename), "utf8");
const { panoramas, dialogueScenes, dialogueTopics, dialogueModel } =
  vm.runInNewContext(
    [
      "data/dialogue-topics.js",
      "data/panoramas.js",
      "data/dialogues.js",
      "dialogue-model.js",
    ]
      .map(source)
      .join("\n") +
      "\n;({panoramas,dialogueScenes,dialogueTopics,dialogueModel})",
  );
const { round, match, levels, progressKey, resolveLevel, presentation } =
  dialogueModel;
assert.deepEqual([...levels], ["beginner", "intermediate", "advanced"]);
assert.equal(resolveLevel("invalid", null), "beginner");
assert.equal(resolveLevel(null, "advanced"), "advanced");
assert.equal(resolveLevel("intermediate", "advanced"), "intermediate");
const keys = new Set();
for (const scene of dialogueScenes) {
  assert.equal(progressKey("beginner", scene.id), scene.id);
  for (const level of levels) keys.add(progressKey(level, scene.id));
}
assert.equal(keys.size, dialogueScenes.length * levels.length);
for (const level of levels) {
  for (const done of [true, false])
    for (const zh of [true, false])
      for (const reveal of [true, false]) {
        const view = presentation(level, done, zh, reveal);
        assert.equal(view.listening, !done && level !== "beginner");
        assert.equal(view.captions, done || reveal || level === "beginner");
        assert.equal(view.translate, zh && (done || level === "beginner"));
        assert.equal(view.choices, !done && level !== "advanced");
        assert.equal(view.independent, !done && level === "advanced");
        assert.equal(view.review, done);
      }
}
const expected = dialogueTopics.flatMap((g) => g.ids);
assert.deepEqual(
  Object.fromEntries(dialogueTopics.map((g) => [g.key, g.ids.length])),
  {
    problems: 10,
    social: 20,
    subtext: 12,
    food: 12,
    shopping: 11,
    travel: 7,
    errands: 13,
    health: 12,
    academic: 11,
    work: 11,
    home: 11,
    daily: 12,
  },
);
assert.equal(new Set(expected).size, 142);
const originalIds = dialogueTopics
  .filter((t) => !t.sources)
  .flatMap((t) => t.ids);
const subtext = dialogueTopics.find((t) => t.key === "subtext");
assert.equal(subtext.sections.length, 6);
assert.deepEqual(
  subtext.sections.flatMap((s) => s.ids),
  subtext.ids,
);
const social = dialogueTopics.find((t) => t.key === "social");
assert.equal(social.sections.length, 4);
assert.deepEqual(
  social.sections.flatMap((s) => s.ids),
  social.ids,
);
for (const group of dialogueTopics.filter((t) => t.sources))
  assert.deepEqual(
    Object.keys(group.sources).sort(),
    Array.from(group.ids).sort(),
  );
assert.equal(originalIds.length, 100);
assert.deepEqual(
  Array.from(originalIds).sort(),
  Array.from(panoramas, (p) => p.id).sort(),
);
assert.deepEqual(
  Array.from(dialogueScenes, (s) => s.id).sort(),
  Array.from(expected).sort(),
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
const lessons = dialogueModel.linkLessons(
  dialogueScenes,
  dialogueTopics,
  panoramas,
);
for (const s of lessons) {
  const image = s.scene;
  assert.ok(image, s.id);
  assert.ok(s.imageTopic.ids.includes(image.id));
  bilingual(s.name);
  if (s.topic.sources) {
    assert.notEqual(s.id, image.id);
    assert.equal(image.id, s.topic.sources[s.id]);
    if (s.topic === subtext) {
      const { cases, options } = s.inference;
      assert.equal(options.length, 3);
      options.forEach(bilingual);
      assert.equal(cases.length, 2);
      assert.notEqual(cases[0].key, cases[1].key);
      assert.notDeepEqual(cases[0].setup, cases[1].setup);
      for (const c of cases) {
        bilingual(c.setup);
        bilingual(c.why);
        assert.ok(Number.isInteger(c.key) && options[c.key]);
      }
      bilingual(cases[1].response);
    } else {
      assert.equal(s.quick.length, 3);
      if (s.topic === social) {
        assert.deepEqual(
          Array.from(s.quick, (pair) => Array.from(pair)),
          [
            [0, 0],
            [0, 1],
            [0, 2],
          ],
        );
        for (const c of s.rounds[0].choices) bilingual(c.tone);
      } else assert.equal(new Set(s.quick.map(([turn]) => turn)).size, 3);
      for (const [turn, key] of s.quick)
        bilingual(s.rounds[turn].choices[key].line);
    }
    for (const level of levels)
      assert.notEqual(progressKey(level, s.id), progressKey(level, image.id));
  } else assert.equal(image.id, s.id);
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
      assert.ok(r.stage[0].length && r.stage[1].length);
      if (r.variant) assert.ok([0, 1, 2].includes(r.variant.branch), s.id);

      assert.ok(
        r.ipa.length >= 1 && r.ipa.length <= 2 && r.ipa.every((i) => i.trim()),
        r.word,
      );
      assert.ok(r.meaning && r.note && r.phrase, r.word);
      if (s.topic.sections) bilingual([r.noteEn, r.note]);
      assert.ok(
        r.pins.length >= 3 && new Set(r.pins).size === r.pins.length,
        r.word,
      );
      for (const n of r.pins)
        assert.ok(Number.isInteger(n) && image.rows[n - 1], s.id + " " + n);
      assert.equal(r.choices.length, 3);
      // The advanced fallback branches on the other speaker's reply.
      assert.equal(new Set(r.choices.map((c) => c.reply[0])).size, 3, r.ask[0]);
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
// These routes should respond to what the learner actually said.
for (const [id, turn, choice, topic] of [
  ["movie-plans", 0, 1, "Wait"],
  ["coffee-sometime", 2, 1, "Recording"],
  ["cold-room", 2, 0, "Time"],
  ["gift-fit", 0, 0, "Sleeves"],
  ["perfect-timing", 0, 1, "Mood"],
  ["dinner-invite", 0, 1, "Guest"],
  ["rain-check", 0, 0, "Alternative"],
  ["rain-check", 2, 2, "Repair"],
  ["split-check", 3, 2, "Payment"],
  ["roommate-rules", 0, 2, "Visit"],
  ["push-back", 3, 1, "Staff"],
  ["bad-news", 3, 2, "Break"],
  ["wrong-order", 2, 0, "Refund"],
  ["missing-package", 0, 2, "Photo"],
  ["double-charge", 2, 0, "Pending"],
  ["clogged-toilet", 0, 2, "Overflow"],
  ["no-heat", 0, 1, "Pattern"],
  ["short-haircut", 2, 2, "Photo"],
  ["lost-bag", 2, 2, "Lookup"],
  ["canceled-flight", 2, 1, "Refund"],
  ["price-check", 2, 1, "Difference"],
  ["noisy-neighbor", 0, 1, "Bass"],
  ["bistro", 2, 0, "Steak"],
  ["cafe", 0, 0, "Milk"],
  ["shoes", 2, 0, "Width"],
  ["clothing", 3, 1, "Alterations"],
  ["airport", 2, 2, "Cabin"],
  ["parking", 2, 1, "Locate"],
  ["clinic", 0, 0, "Cough"],
  ["ward", 2, 1, "Allergy"],
  ["pharmacy", 0, 1, "Refill"],
  ["professor", 2, 1, "Data"],
  ["defense", 2, 0, "Causality"],
  ["bookstore", 3, 1, "Rental"],
  ["meeting", 2, 0, "Pilot"],
  ["interview", 0, 2, "Switch"],
  ["mechanic", 0, 0, "Noise"],
  ["entryway", 0, 1, "Rain"],
  ["kitchen", 0, 0, "Pasta"],
  ["bathroom", 0, 1, "Toothbrush"],
  ["laundry", 2, 1, "Receipt"],
  ["backyard", 2, 1, "Vegetables"],
  ["trail", 2, 2, "Stop"],
  ["gym", 0, 0, "Sets"],
  ["cinema", 2, 0, "Together"],
  ["zoo", 0, 2, "Penguins"],
  ["concert", 0, 1, "Scan"],
]) {
  const s = dialogueScenes.find((s) => s.id === id);
  const log = Array.from({ length: turn + 1 }, () => ({ key: choice }));
  assert.equal(round(s, log).stage[0], topic, id);
  log.at(-1).key = (choice + 1) % 3;
  assert.notEqual(round(s, log).stage[0], topic, id);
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
