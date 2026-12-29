// Dialogue content is authored in data/dialogues.js. Only completion flags and
// display preferences are persisted. Personal replies stay in this page's memory.
const dialogueModel = (() => {
  function round(scene, log) {
    const base = scene.rounds[log.length];
    return base?.variant && log.at(-1)?.key === base.variant.branch
      ? base.variant
      : base;
  }
  function normalize(s) {
    return s
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[^a-z0-9']+/g, " ")
      .trim();
  }
  function match(r, value) {
    const text = normalize(value);
    if (!text) return -1;
    const exact = r.choices.findIndex((c) => normalize(c.line[0]) === text);
    if (exact >= 0) return exact;
    const words = " " + text + " ";
    // Only suggest a reading when a single intention matches.
    const hits = r.choices.map((c) =>
      c.match.some((tag) => words.includes(" " + normalize(tag) + " ")),
    );
    return hits.filter(Boolean).length === 1 ? hits.indexOf(true) : -1;
  }
  return { round, match };
})();
