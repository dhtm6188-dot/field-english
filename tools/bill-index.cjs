// Run with node tools/bill-index.cjs to refresh the bilingual line index.
const fs = require("node:fs"),
  vm = require("node:vm"),
  path = require("node:path");
const root = path.resolve(__dirname, "..");
const { m, terms } = vm.runInNewContext(
  ["data/bills.js", "bill-model.js"]
    .map((f) => fs.readFileSync(path.join(root, f), "utf8"))
    .join("\n") + "\n;({m:billModel, terms:billTerms})",
);
const rows = [
  [
    "类别",
    "案例",
    "Example",
    "单号",
    "English",
    "中文",
    "票面内容",
    "备注",
    "中文讲解",
    "Explanation",
    "逐项学习",
  ],
];
for (const doc of m.all) {
  for (const row of doc.rows) {
    const [label, zh, tip, cn] = terms[row.key];
    rows.push([
      doc.topic.title[1],
      doc.title[1],
      doc.title[0],
      doc.values.ref,
      label,
      zh,
      row.display,
      row.detail || "",
      cn,
      tip,
      "https://dhtm6188-dot.github.io/field-english/bills.html?lang=zh#" +
        doc.id +
        "/" +
        row.key,
    ]);
  }
}
const csv = rows
  .map((row) =>
    row.map((s) => '"' + String(s).replaceAll('"', '""') + '"').join(","),
  )
  .join("\n");
fs.writeFileSync(path.join(root, "docs/bills.csv"), "\uFEFF" + csv + "\n");
