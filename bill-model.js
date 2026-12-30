// Bill values are integer cents. The expression grammar supports only sums,
// differences and single scaled amounts. A rate rounds once on its own line.
const billModel = (() => {
  const money = (n) =>
    (n < 0 ? "−" : "") +
    "$" +
    (Math.abs(n) / 100).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  function cents(s) {
    const v = String(s).normalize("NFKC").trim().replaceAll("−", "-");
    const m = v.match(
      /^(-)?\$?((?:\d{1,8}|\d{1,2}(?:,\d{3}){1,2}))(?:\.(\d{1,2}))?$/,
    );
    if (!m) return null;
    return (
      (m[1] ? -1 : 1) *
      (Number(m[2].replaceAll(",", "")) * 100 +
        Number((m[3] || "").padEnd(2, "0")))
    );
  }
  function scale(n, num, den) {
    if (!Number.isSafeInteger(n * num) || den <= 0) throw Error("Bad rate");
    return (
      Math.sign(n) * Math.floor((Math.abs(n * num) * 2 + den) / (den * 2)) || 0
    );
  }
  function evaluate(expr, values) {
    const get = (k) => {
      const n = /^\d+$/.test(k) ? Number(k) : values[k];
      if (!Number.isSafeInteger(n)) throw Error("Unknown amount " + k);
      return n;
    };
    const rule = expr.match(/^(\w+)([*/])(\d+(?:\.\d+)?)$/);
    if (rule) {
      const [, key, op, ratio] = rule,
        base = get(key);
      const den = 10 ** (ratio.split(".")[1]?.length || 0),
        num = Number(ratio.replace(".", ""));
      const value = op === "*" ? scale(base, num, den) : scale(base, den, num);
      const factor =
        ratio.startsWith("0.") && op === "*" ? (100 * num) / den + "%" : ratio;
      return {
        value,
        deps: [key],
        trace: money(base) + (op === "*" ? " × " : " ÷ ") + factor,
      };
    }
    const tokens = expr.split(/([+-])/);
    const deps = tokens.filter((s, i) => !(i % 2) && !/^\d+$/.test(s));
    let value = get(tokens[0]),
      trace = money(value);
    for (let i = 1; i < tokens.length; i += 2) {
      const amount = get(tokens[i + 1]) * (tokens[i] === "-" ? -1 : 1);
      value += amount;
      trace += (amount < 0 ? " − " : " + ") + money(Math.abs(amount));
    }
    return { value, trace, deps };
  }
  function prepare(doc, topic) {
    const values = {},
      steps = {},
      rows = doc.rows.map((r) => {
        if (r.calc) steps[r.key] = evaluate(r.calc, values);
        const value = r.calc ? steps[r.key].value : r.value;
        values[r.key] = value;
        return {
          ...r,
          value,
          display: typeof value === "number" ? money(value) : value,
        };
      });
    for (const [k, expr] of Object.entries(doc.extra || {})) {
      steps[k] = evaluate(expr, values);
      values[k] = steps[k].value;
    }
    const tasks = doc.tasks.map((t) => {
      const hidden = new Set([t.key]);
      // A sign change alone would disclose the magnitude on the statement.
      const signed = doc.extra?.[t.key]?.match(/^0-(\w+)$/);
      if (signed) hidden.add(signed[1]);
      for (const row of rows)
        if (steps[row.key]?.deps.some((d) => hidden.has(d)))
          hidden.add(row.key);
      const step = steps[t.key];
      if (!step) throw Error("Exercise needs a formula: " + t.key);
      return { ...t, ...step, hidden };
    });
    return { ...doc, topic, rows, values, tasks, steps };
  }
  const all = billTopics.flatMap((topic) =>
    topic.bills.map((doc) => prepare(doc, topic)),
  );
  const byId = new Map(all.map((doc) => [doc.id, doc]));
  function companion(doc) {
    const [topic, slug] = doc.id.split("/");
    if (topic === "eob" || topic === "medical")
      return byId.get((topic === "eob" ? "medical" : "eob") + "/" + slug);
  }
  const verdicts = {
    repeat: ["Possible duplicate — request details", "疑似重复，需要核对"],
    twice: ["Two separate items supported by records", "两笔有独立依据"],
    offset: ["A matching reversal cancels the entry", "已由反向记录抵销"],
    pending: ["A hold is still pending", "一笔仍待处理"],
    summary: ["One item is shown in two views", "同一项在两处展示"],
  };
  // These comparison extracts are distinct from the clean statements.
  function audit(doc) {
    const { key, kind } = doc.audit;
    const value = doc.values[key],
      ref = doc.values.ref;
    const pair = {
      repeat: [
        ["Posted", ref],
        ["Posted", ref],
      ],
      twice: [
        ["Recorded", ref + "-A"],
        ["Recorded", ref + "-B"],
      ],
      offset: [
        ["Posted", ref],
        ["Reversal", ref],
      ],
      pending: [
        ["Pending", ref],
        ["Posted", ref],
      ],
      summary: [
        ["Summary", ref],
        ["Detail", ref],
      ],
    }[kind];
    if (kind === "summary") {
      if (doc.topic.id === "pay") pair[1][0] = "YTD detail";
      if (doc.topic.id === "medical") {
        pair[0][0] = "Plan";
        pair[1][0] = "Provider";
      }
      if (doc.id === "eob/visit") {
        pair[0][0] = "Plan";
        pair[1][0] = "Receipt";
      }
      if (doc.id === "eob/scan") {
        pair[0][0] = "Claim";
        pair[1][0] = "YTD detail";
      }
      if (doc.topic.id === "parking") {
        pair[0][0] = "Notice";
        pair[1][0] = "Portal";
      }
    }
    return pair.map(([status, code], i) => ({
      status,
      code,
      key,
      labelKey:
        i && doc.id === "flight/round"
          ? "inbound"
          : i && doc.id === "eob/clinic"
            ? "coinsurance"
            : key,
      amount:
        i && kind === "offset"
          ? -value || 0
          : !i && kind === "pending"
            ? (doc.values.hold ?? doc.values.pending ?? value)
            : value,
    }));
  }
  function split(base, tax, fee, rate, guests, onTax) {
    if (
      [base, tax, fee, rate, guests].some(
        (n) => !Number.isSafeInteger(n) || n < 0,
      ) ||
      rate > 10000 ||
      guests < 1 ||
      guests > 50
    )
      return null;
    const tip = scale(base + (onTax ? tax : 0), rate, 10000),
      total = base + tax + fee + tip;
    const each = Math.floor(total / guests),
      rest = total - each * guests;
    return { tip, total, each, rest };
  }
  return { money, cents, all, byId, companion, verdicts, audit, split };
})();
