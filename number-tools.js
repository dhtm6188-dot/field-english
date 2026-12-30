// American readings for the local number reader. Exercises have their own curated scripts.
const numberTools = (() => {
  const small =
    "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(
      " ",
    );
  const tens =
    "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
  function integer(n) {
    if (n < 0) return "minus " + integer(-n);
    if (n < 20) return small[n];
    if (n < 100)
      return tens[Math.floor(n / 10)] + (n % 10 ? "-" + small[n % 10] : "");
    for (const [step, unit] of [
      [1e9, "billion"],
      [1e6, "million"],
      [1000, "thousand"],
      [100, "hundred"],
    ]) {
      if (n >= step)
        return (
          integer(Math.floor(n / step)) +
          " " +
          unit +
          (n % step ? " " + integer(n % step) : "")
        );
    }
  }
  const digits = (s) => Array.from(s, (d) => small[Number(d)]).join(" ");
  const pair = (n) => (n < 10 ? "oh " + integer(n) : integer(n));
  const grouped = (s) =>
    s.length < 3 || s[0] === "0"
      ? digits(s)
      : integer(Number(s.slice(0, -2))) +
        " " +
        (s.endsWith("00") ? "hundred" : pair(Number(s.slice(-2))));
  const year = (n) => (n >= 2000 && n < 2010 ? integer(n) : grouped(String(n)));
  const plural = (n, s, p = s + "s") => integer(n) + " " + (n === 1 ? s : p);
  const decimal = (s) => {
    const [a, b] = s.replace(/^-/, "").split(".");
    return (
      (s.startsWith("-") ? "minus " : "") +
      integer(Number(a)) +
      (b ? " point " + digits(b) : "")
    );
  };
  const price = (cents) => {
    const d = Math.floor(cents / 100),
      c = cents % 100;
    return [d || !c ? plural(d, "dollar") : "", c ? plural(c, "cent") : ""]
      .filter(Boolean)
      .join(" and ");
  };
  const months =
    "January February March April May June July August September October November December".split(
      " ",
    );
  const ord =
    "zero first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth".split(
      " ",
    );
  const ordinal = (d) =>
    d <= 20
      ? ord[d]
      : d === 30
        ? "thirtieth"
        : (d < 30 ? "twenty-" : "thirty-") + ord[d % 10];
  const format = (n) => n.toLocaleString("en-US", { maximumFractionDigits: 4 });
  // US customary liquid units, not Imperial. Values are per unit in the target metric measure.
  const units = {
    ft: ["foot", "feet", 0.3048, "m"],
    inch: ["inch", "inches", 2.54, "cm"],
    yd: ["yard", "yards", 0.9144, "m"],
    mi: ["mile", "miles", 1.609344, "km"],
    mph: ["mile per hour", "miles per hour", 1.609344, "km/h"],
    area: ["square foot", "square feet", 0.09290304, "m²"],
    lb: ["pound", "pounds", 0.45359237, "kg"],
    oz: ["ounce", "ounces", 28.349523125, "g"],
    ton: ["short ton", "short tons", 907.18474, "kg"],
    ukgal: ["Imperial gallon", "Imperial gallons", 4.54609, "L"],
    ukpt: ["Imperial pint", "Imperial pints", 568.26125, "mL"],
    ukqt: ["Imperial quart", "Imperial quarts", 1.1365225, "L"],
    ukfloz: ["Imperial fluid ounce", "Imperial fluid ounces", 28.4130625, "mL"],
    floz: ["fluid ounce", "fluid ounces", 29.5735295625, "mL"],
    cup: ["cup", "cups", 236.5882365, "mL"],
    pt: ["pint", "pints", 473.176473, "mL"],
    qt: ["quart", "quarts", 0.946352946, "L"],
    gal: ["gallon", "gallons", 3.785411784, "L"],
    tsp: ["teaspoon", "teaspoons", 4.92892159375, "mL"],
    tbsp: ["tablespoon", "tablespoons", 14.78676478125, "mL"],
  };
  const letter = {
    A: "ay",
    B: "bee",
    C: "see",
    D: "dee",
    I: "eye",
    K: "kay",
    M: "em",
    P: "pee",
  };
  // Expand standalone codes so the voice doesn't treat an initial A as an article.
  const speech = (s) =>
    s
      .replace(/\b([ap])\.m\./gi, (_, c) => letter[c.toUpperCase()] + " em")
      .replace(/\b[B-DK]\b/g, (x) => letter[x])
      .replace(
        /\bA(?= (?:zero|one|two|three|four|five|six|seven|eight|nine)\b|[.,!?]?$)/g,
        "ay",
      );
  const tidy = (s) =>
    s
      .normalize("NFKC")
      .trim()
      .replaceAll("−", "-")
      .replaceAll("⁄", "/")
      .replace(/\s+/g, " ");
  const numeric = (v, limit = 8) =>
    new RegExp("^-?\\d{1," + limit + "}(?:\\.\\d{1,4})?$").test(v);
  function read(type, raw, extra = "") {
    let s = tidy(raw),
      other = tidy(extra);
    let m;
    if (type === "fraction") {
      m = s.match(/^(?:(\d{1,4}) )?(\d{1,3})\/(\d{1,2})$/);
      if (!m || +m[3] < 2 || +m[3] > 31 || +m[2] === 0) return;
      const whole = Number(m[1] || 0),
        top = Number(m[2]),
        bottom = Number(m[3]);
      if (whole && top >= bottom) return;
      const part =
        bottom === 2
          ? top === 1
            ? "half"
            : "halves"
          : (bottom === 4 ? "quarter" : ordinal(bottom)) +
            (top === 1 ? "" : "s");
      return [
        (whole ? integer(whole) + " and " : "") + integer(top) + " " + part,
        "≈ " + format(whole + top / bottom),
      ];
    }
    if (type === "digits") {
      if (!/^\+?[\d(). -]+$/.test(s)) return;
      const n = s.replace(/\D/g, "");
      if (!n || n.length > 15) return;
      const groups =
        n.length === 10
          ? [n.slice(0, 3), n.slice(3, 6), n.slice(6)]
          : n.length === 11 && n[0] === "1"
            ? ["1", n.slice(1, 4), n.slice(4, 7), n.slice(7)]
            : s.match(/\d+/g);
      return [
        (s.startsWith("+") ? "plus " : "") + groups.map(digits).join(", "),
        n,
      ];
    }
    if (type === "date") {
      m = s.match(/^(\d{1,2})\/(\d{1,2})(?:\/([12]\d{3}))?$/);
      if (!m) return;
      const mm = +m[1],
        dd = +m[2],
        y = Number(m[3] || 2000);
      if (
        !mm ||
        mm > 12 ||
        !dd ||
        dd > new Date(Date.UTC(y, mm, 0)).getUTCDate()
      )
        return;
      return [
        months[mm - 1] + " " + ordinal(dd) + (m[3] ? ", " + year(y) : ""),
        [m[3], m[1].padStart(2, "0"), m[2].padStart(2, "0")]
          .filter(Boolean)
          .join("-"),
      ];
    }
    if (type === "time") {
      m = s.match(/^([01]?\d|2[0-3]):([0-5]\d)$/);
      if (!m) return;
      const h = +m[1],
        min = +m[2],
        suffix = h < 12 ? "a.m." : "p.m.";
      const clock =
        integer(h % 12 || 12) + (min ? " " + pair(min) : "") + " " + suffix;
      return [
        !min && (h === 0 || h === 12) ? (h ? "noon" : "midnight") : clock,
        (h % 12 || 12) + ":" + m[2] + " " + suffix,
      ];
    }
    if (type === "year")
      return /^[12]\d{3}$/.test(s) ? [year(+s), s] : undefined;
    if (type === "flight" || type === "room") {
      if (!/^\d{1,4}$/.test(s)) return;
      const name = type === "room" ? "room " : "flight ";
      return [
        name + (s.length < 3 && s[0] !== "0" ? integer(+s) : grouped(s)),
        digits(s),
      ];
    }
    if (type === "height") {
      if (!/^\d{1,2}$/.test(s) || !/^(?:\d|1[01])$/.test(other)) return;
      return [
        plural(+s, "foot", "feet") +
          (+other ? " " + plural(+other, "inch", "inches") : ""),
        "≈ " + format((+s * 12 + +other) * 2.54) + " cm",
      ];
    }
    if (["price", "off"].includes(type)) s = s.replace(/^\$\s*/, "");
    s = s.replace(/^(-?)\./, "$10.");
    if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replaceAll(",", "");
    if (type === "price" || type === "off") {
      if (!/^\d{1,8}(\.\d{1,2})?$/.test(s)) return;
      const cents = Math.round(Number(s) * 100);
      if (type === "off") {
        other = other.replace(/%$/, "");
        if (!/^\d{1,3}(\.\d{1,2})?$/.test(other) || +other > 100) return;
        const net = Math.round(
          (cents * (10000 - Math.round(Number(other) * 100))) / 10000,
        );
        return [
          decimal(other) + " percent off. " + price(net) + " before tax.",
          "$" + (net / 100).toFixed(2),
        ];
      }
      return [price(cents), "$" + (cents / 100).toFixed(2)];
    }
    if (!numeric(s, type === "number" ? 12 : 7)) return;
    const n = Number(s);
    if (type === "number") return [decimal(s), format(n)];
    if (type === "f" || type === "c") {
      const f = type === "f";
      return [
        decimal(s) +
          (Math.abs(n) === 1 ? " degree " : " degrees ") +
          (f ? "Fahrenheit" : "Celsius"),
        "≈ " +
          format(f ? ((n - 32) * 5) / 9 : (n * 9) / 5 + 32) +
          (f ? " °C" : " °F"),
      ];
    }
    if (!Object.hasOwn(units, type) || n < 0) return;
    const [one, many, ratio, symbol] = units[type];
    return [
      decimal(s) + " " + (n === 1 && !s.includes(".") ? one : many),
      "≈ " + format(n * ratio) + " " + symbol,
    ];
  }
  // Preserve meaningful zeroes and letter suffixes. Prompts show the unit or fixed text.
  function dictation(c) {
    const id = c.pair.id;
    const display = tidy(c.display.replaceAll("½", " 1/2"));
    const match =
      display.replace(/^I-/, "I ").match(/-?\d[\d,]*(?:\.\d+)?/g) || [];
    let key = match.map((s) => s.replaceAll(",", "")).join(" ");
    let mask = display.replace(/[\d,]+/g, (s) => s.replace(/\d/g, "_"));
    const canonical = (s) =>
      tidy(s)
        .toLowerCase()
        .replace(/[’′]/g, "'")
        .replace(/[”″]/g, '"')
        .replace(/[–—]/g, "-")
        .replaceAll("½", "1/2");
    const type = id.split("/")[0];
    let compact = false;
    if (
      [
        "deals/flat",
        "time/ampm",
        "time/noon",
        "volume/pint",
        "volume/spoons",
        "counts/scale",
        "temperature/scale",
      ].includes(id)
    ) {
      key = display.replace(" off", "");
      mask = "…";
      compact = true;
    } else if (
      [
        "flights/gate",
        "flights/seat",
        "travel/parking",
        "travel/plate",
        "travel/exit",
        "address/unit",
        "counts/queue",
      ].includes(id)
    ) {
      key = display.split(" ").at(-1);
      mask = display.replace(key, "_".repeat(key.length));
      compact = true;
    } else if (id === "temperature/negative") mask = "±__°F";
    else if (
      display.includes("1/2") ||
      (type === "fractions" && display.includes("/"))
    ) {
      key = display
        .split(" in")[0]
        .split(" cup")[0]
        .split(" lb")[0]
        .split(" gal")[0]
        .trim();
    }
    const exact = (s) =>
      canonical(s.replaceAll("½", " 1/2")).replace(/\s/g, "");
    const compactKey = (s) => exact(s).replace(/([ap])\.m\.?$/, "$1m");
    const matches = (input) => {
      const value = tidy(input.replaceAll("½", " 1/2"));
      if (!value) return false;
      if (exact(value) === exact(display)) return true;
      if (compact) {
        if (id === "counts/scale") return exact(value) === exact(key);
        if (id === "time/noon" || id === "time/ampm") {
          const clock = (t) =>
            compactKey(t).replace(/^0/, "").replace(":00", "");
          return (
            clock(key) === clock(value) ||
            (id === "time/noon" && canonical(value) === c.spoken)
          );
        }
        if (id === "temperature/scale")
          return exact(value).replace("°", "") === exact(key).replace("°", "");
        const stripped = value
          .replace(/^(?:gate|exit|apt\.?|window)\s*/i, "")
          .replace(/\s*off$/i, "");
        return compactKey(stripped) === compactKey(key);
      }
      if (/^\$[\d,]+(?:\.\d\d)?(?: each| total|\/\w+)?$/.test(display)) {
        if (/[a-z]/i.test(value))
          return (
            exact(value).replace(/^\$/, "") ===
            exact(display).replace(/^\$/, "")
          );
        const price = value
          .replace(/^\$/, "")
          .replace(/^\./, "0.")
          .replaceAll(",", "");
        return /^\d+(\.\d{1,2})?$/.test(price) && +price === +key;
      }
      if (id === "temperature/negative")
        return value.replace(/\s*°?f$/i, "") === key;
      if (id === "temperature/range") return value === key;
      if (/^\d+:\d{2}$/.test(display) && /^\d{1,2}:\d\d$/.test(value))
        return value.padStart(5, "0") === display.padStart(5, "0");
      if (
        type === "dates" &&
        display.includes("/") &&
        !display.includes("–") &&
        /^\d{1,2}\/\d{1,2}(\/\d{4})?$/.test(value)
      )
        return (
          value.split("/").map(Number).join("/") ===
          display.split("/").map(Number).join("/")
        );
      if (type === "phone")
        return (
          /^\+?[()\d .-]+$/.test(value) &&
          value.replace(/\D/g, "") === key.replace(/\D/g, "")
        );
      if (
        id === "time/military" ||
        (id === "flights/delay" && display.includes(":"))
      ) {
        const parsed = value
          .toLowerCase()
          .replaceAll(".", "")
          .match(/^(\d{1,2}):(\d{2})\s*([ap])m$/);
        if (parsed && +parsed[1] >= 1 && +parsed[1] <= 12) {
          const h = (+parsed[1] % 12) + (parsed[3] === "p" ? 12 : 0);
          if (id === "time/military") return h + ":" + parsed[2] === display;
          return (
            (h % 12 || 12) + ":" + parsed[2] + (h >= 12 ? " p.m." : " a.m.") ===
            display
          );
        }
      }
      if (key.includes("/"))
        return exact(value) === exact(key) || value === key.replace("/", " ");
      if (!/^[\d,.\s:/×x'″"′–-]+$/i.test(value)) return false;
      const parts = value.replaceAll(",", "").match(/\d+(?:\.\d+)?/g) || [];
      if (value.startsWith("-") || value.startsWith("−")) return false;
      return (
        parts.join(" ") === key ||
        (key.includes(" ") &&
          /^\d+$/.test(value) &&
          value === key.replaceAll(" ", ""))
      );
    };
    return { key, mask, matches };
  }

  return { read, speech, tidy, dictation };
})();
