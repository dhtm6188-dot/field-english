// Dialogue content is authored in data/dialogues.js. Only completion flags and
// display preferences are persisted. Personal replies stay in this page's memory.
const dialogueModel = (() => {
  const levels = ["beginner", "intermediate", "advanced"];
  function resolveLevel(requested, saved) {
    return [requested, saved].find((id) => levels.includes(id)) || levels[0];
  }
  // Preserve all existing completion flags as beginner progress.
  function progressKey(level, id) {
    return level === "beginner" ? id : level + "." + id;
  }
  function presentation(level, done, translations, revealed) {
    const guided = level === "beginner";
    return {
      guided,
      listening: !guided && !done,
      independent: level === "advanced" && !done,
      captions: done || guided || revealed,
      translate: (done || guided) && translations,
      choices: !done && level !== "advanced",
      review: done,
    };
  }
  // Several independent conversations may use the same illustration. Keep
  // the conversation ID for progress and route back to the actual panorama.
  function linkLessons(scripts, topics, panoramas) {
    const scenes = new Map(panoramas.map((s) => [s.id, s]));
    const byId = new Map(scripts.map((s) => [s.id, s]));
    return topics.flatMap((topic) =>
      topic.ids.map((id) => {
        const script = byId.get(id);
        const scene = scenes.get(topic.sources?.[id] ?? id);
        const imageTopic = topics.find((g) => g.ids.includes(scene.id));
        return {
          ...script,
          topic,
          scene,
          imageTopic,
          name: script.name || [scene.en, scene.zh],
        };
      }),
    );
  }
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
  return {
    levels,
    resolveLevel,
    progressKey,
    presentation,
    linkLessons,
    round,
    match,
  };
})();
