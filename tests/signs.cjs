const assert = require("node:assert/strict"),
  fs = require("node:fs"),
  path = require("node:path"),
  vm = require("node:vm");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const scripts = [...read("signs.html").matchAll(/<script src="([^"]+)"/g)].map(
  (m) => m[1],
);
new vm.Script(scripts.map(read).join("\n"));
const { topics, draw } = vm.runInNewContext(
  read("data/signs.js") +
    "\n" +
    read("sign-art.js") +
    "\n;({topics:signTopics,draw:signArt})",
);
const db = new Map(
  JSON.parse(
    read("data/panoramas.js")
      .split("const panoramas = ")[1]
      .trim()
      .replace(/;$/, ""),
  ).map((p) => [p.id, p.rows]),
);
const bilingual = ([en, zh]) => {
  assert.ok(/[a-z]/i.test(en) && !/\p{Script=Han}/u.test(en), en);
  assert.ok(/\p{Script=Han}/u.test(zh), zh);
};
const ids = new Set(),
  paths = new Set(),
  labels = new Set(),
  art = new Set(),
  used = new Set();
const add = (s, x) => {
  assert(!s.has(x), x);
  s.add(x);
};
assert.equal(
  topics.map((t) => t.id).join(" "),
  "airport road parking market hospital school restroom home",
);
for (const t of topics) {
  bilingual(t.title);
  assert.equal(t.pairs.length, 16);
  add(paths, t.id);
  add(paths, "gallery/" + t.id);
  for (const p of t.pairs) {
    assert(p.id.startsWith(t.id + "/"));
    add(ids, p.id);
    add(paths, p.id);
    bilingual(p.title);
    bilingual(p.note);
    assert.equal(p.examples.length, 2);
    const [a, b] = p.examples;
    for (const key of ["meaning", "reply", "lead"])
      for (let j = 0; j < 2; j++)
        assert.notEqual(a[key][j], b[key][j], p.id + " " + key);
    for (const [i, e] of p.examples.entries()) {
      add(paths, p.id + "/" + (i + 1));
      const label = e.lines.join(" ");
      add(labels, label);
      assert(!/[<>&"]/.test(label));
      assert(!/\d/.test(e.spoken || label), label);
      for (const key of ["meaning", "reply", "lead", "anchor"])
        bilingual(e[key]);
      const anchor = db.get(e.scene)?.[e.point - 1];
      assert(anchor, label);
      assert.deepEqual([...e.xy], anchor.slice(0, 2));
      assert.deepEqual([...e.anchor], anchor.slice(3, 5));
      used.add(e.scene);
      const svg = draw(e);
      assert(
        svg.startsWith("<svg") &&
          svg.endsWith("</svg>") &&
          !/undefined|NaN|<script|<image/.test(svg),
        label,
      );
      add(art, svg.replace(/aria-label=".*?"/, ""));
    }
  }
}
for (const key of [
  "Yield",
  "Tow Away Zone",
  "No Soliciting",
  "No Trespassing",
  "Exact Change Only",
  "Employees Only",
  "Out of Order",
])
  assert(labels.has(key), key);
assert.equal(art.size, 256);
assert.equal(read("docs/signs.csv").trim().split("\n").length, 257);
paths.add("gallery");
for (const name of [
  "README.md",
  "README.en.md",
  "README.zh-CN.md",
  "app.js",
  "dialogue.js",
  "tools/bundle.py",
]) {
  const text = read(name);
  assert(text.includes("signs.html"), name);
  if (name.endsWith(".md"))
    for (const m of text.matchAll(/signs\.html\?lang=(?:en|zh)#([a-z0-9/-]+)/g))
      assert(paths.has(m[1]), m[1]);
}
assert(fs.statSync(path.join(__dirname, "../docs/sign-sheets.zip")).size > 0);
console.log(
  "Sign guide:",
  labels.size,
  "illustrations,",
  ids.size,
  "contrasts,",
  used.size,
  "linked panoramas",
);
