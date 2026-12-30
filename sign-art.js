// Vector teaching illustrations. Road symbols are simplified and not to engineering scale.
const signArt = (() => {
  const red = "#bc202d",
    ink = "#151d24",
    yellow = "#ffcf26",
    white = "#fffefa",
    green = "#067049",
    blue = "#11477f";
  const paths = {
    up: "M3 13l6-2 4-8h2l-1 8 6 2v2l-6-1-1 6 3 1v1H8v-1l3-1-1-6-7 1z",
    down: "M2 4l3 1 3 6 12 5 2 3-5 0L3 13z M9 12l3-8 2 1-1 9 M2 21h19",
    bag: "M4 7h16v13H4z M9 7V3h6v4 M8 7v13m8-13v13M7 21v1m10-1v1",
    belt: "M2 16h20v5H2z M5 16V7h14v9 M10 7V4h4v3M6 18h.2m5 0h.2m5 0h.2",
    desk: "M2 14h20M4 14v7h16v-7M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 14q4-7 8 0M15 10h6V5h-6z",
    screen: "M2 4h20v13H2zM12 17v3M7 21h10M6 8h8M6 12h5",
    shield: "M12 2l9 4v5q0 7-9 11-9-4-9-11V6zM7 11l4 4 6-7",
    plane: "M10 3q2-3 4 0v6l8 5v2l-8-2v5l3 2v1l-5-1-5 1v-1l3-2v-5l-8 2v-2l8-5z",
    id: "M2 5h20v14H2zM8 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 16q3-5 6 0M14 9h5m-5 4h4",
    transfer: "M3 7h18l-4-4m4 4-4 4M21 17H3l4-4m-4 4 4 4",
    car: "M3 12l3-8h12l3 8v6H3zM3 11h18M6 14h2m8 0h2M5 18v3m14-3v3",
    taxi: "M3 12l3-6h12l3 6v6H3zM3 12h18M6 15h2m8 0h2M5 18v3m14-3v3M9 6V3h6v3",
    turn: "M21 21v-9a7 7 0 0 0-7-7H4m5-4L4 5l5 5",
    clock: "M12 2a10 10 0 1 0 .01 0M12 6v6l5 3",
    alert: "M12 2 1 21h22zM12 9v5m0 3v.3",
    cancel: "M5 5l14 14M5 19 19 5",
    dive: "M2 8h7l5 5m3 0a1.5 1.5 0 1 0 .01 0M2 18q2-2 4 0t4 0 4 0 4 0 4 0M3 3l18 18",
    search: "M10 3a7 7 0 1 0 .01 0M15 15l7 7",
    info: "M12 2a10 10 0 1 0 .01 0M11 11h1v6m-2 0h4M12 7v.1",
    exit: "M12 4H3v16h9M9 12h13l-5-5m5 5-5 5",
    lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3",
    phone: "M6 2h12v20H6zM10 5h4M11 19h2",
    bus: "M4 4Q12 1 20 4v15H4zM4 13h16M4 7h16M6 19v2m12-2v2M7 16h1m8 0h1",
    walk: "M14 2a1.5 1.5 0 1 0 .01 0M5 12l2-4 6-2 3 5 4 1M13 7l-3 6 5 3 2 6M10 13l-2 5-5 3",
    ticket: "M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 8v1m0 3v1m0 3v1",
    pay: "M4 2h16v20H4zM7 5h10v6H7zM8 15h1m3 0h1m3 0h1M8 18h8",
    plug: "M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-14 0zM12 18v4",
    cash: "M2 5h20v14H2zM12 9a3 3 0 1 0 .01 0M5 10v4m14-4v4",
    scan: "M3 7V3h4m10 0h4v4m0 10v4h-4M7 21H3v-4M6 9v6m4-7v8m4-7v6m4-7v8",
    cart: "M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
    queue:
      "M4 3a2 2 0 1 0 .01 0M11 3a2 2 0 1 0 .01 0M18 3a2 2 0 1 0 .01 0M4 10v11m7-11v11m7-11v11M1 14h22",
    card: "M2 5h20v14H2zM2 10h20M5 15h5",
    leaf: "M4 18C0 5 13 7 20 2Q23 23 6 20M3 22l12-12",
    food: "M4 2v6q3 6 6 0V2M7 2v20m12 0V2q-5 3-5 11h5",
    cold: "M12 2v20M3 7l18 10M3 17 21 7M9 3l3 3 3-3M9 21l3-3 3 3M3 10l4-1-1-4M21 14l-4 1 1 4",
    box: "M2 7l10-5 10 5v11l-10 5L2 18zM2 7l10 5 10-5M12 12v11M7 5l10 5",
    tag: "M2 2h11l9 9-11 11-9-9zM8 6a2 2 0 1 0 .01 0",
    next: "M2 12h20l-7-7m7 7-7 7",
    person: "M12 3a4 4 0 1 0 .01 0M3 21q0-7 9-7t9 7z",
    bed: "M2 5v16m20 0v-9H10v4M2 17h20M6 10a2 2 0 1 0 .01 0",
    calendar: "M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M7 14h3m4 0h3M7 17h3",
    hand: "M5 13V6q1.5-2 3 0v5-8q1.5-2 3 0v8-9q1.5-2 3 0v9-7q1.5-2 3 0v10l3-3q3-1 2 2l-6 8H8l-6-8q-1-3 1-2z",
    water: "M12 2Q4 12 4 15a8 7 0 0 0 16 0Q20 12 12 2zM8 15q0 3 3 3",
    mask: "M5 7l7-2 7 2v9l-7 4-7-4zM5 9Q0 4 2 13l3 3m14-7q5-5 3 4l-3 3M9 11h6m-6 3h6",
    magnet: "M3 3h6v10a3 3 0 0 0 6 0V3h6v10a9 9 0 0 1-18 0zM3 8h6m6 0h6",
    lab: "M8 3h8M10 3v7L3 21h18l-7-11V3M7 15h10",
    talk: "M2 4h20v13H9l-6 5V4M7 9h10m-10 4h6",
    access:
      "M11 2a1.7 1.7 0 1 0 .01 0M10 7l1 7h6l3 6 2-1M11 10h5M7 10a6 6 0 1 0 7 7",
    file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6",
    quiet: "M2 9h4l6-5v16l-6-5H2zM16 9l6 6m0-6-6 6",
    camera: "M2 7h5l2-3h6l2 3h5v13H2zM12 10a3.5 3.5 0 1 0 .01 0M2 2l20 20",
    bell: "M4 17h16l-2-3V9a6 6 0 1 0-12 0v5zM10 20q2 3 4 0M12 2V1",
    bike: "M5 14a4 4 0 1 0 .01 0M19 14a4 4 0 1 0 .01 0M5 18l4-9 3 9H5m7 0 5-10 2 10m-2-10-2-4h-3M6 8h5",
    book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
    eye: "M1 12Q12-3 23 12 12 27 1 12zM12 8a4 4 0 1 0 .01 0",
    door: "M3 21h18M5 21V3h14v18M15 12v1",
    weight: "M2 10v4m3-8v12m3-9v6m0-3h8m0-3v6m3-9v12m3-8v4",
    family:
      "M6 2a2 2 0 1 0 .01 0M6 8v14M2 14V9h8v5M17 9a2 2 0 1 0 .01 0M17 15v7m-4-6h8",
    man: "M12 2a2 2 0 1 0 .01 0M6 15V8h12v7M10 8v14m4-14v14",
    woman: "M12 2a2 2 0 1 0 .01 0M6 12l3-4h6l3 4M12 8l-5 9h10zM10 17v5m4-5v5",
    broom: "M19 2 11 13M8 10l7 5-3 7-10-7zM5 17l3-3m0 5 3-3",
    tool: "M20 5l-4 4-3-3 4-4q-8-1-7 8l-8 8 4 4 8-8q9 1 6-9z",
    paper: "M6 3h11q5 3 0 8H6q-5-4 0-8M17 3q-4 4 0 8M4 8v13l4-2 4 2 3-2V9",
    sync: "M3 10A9 9 0 0 1 20 8l-5-1m5 1V3M21 14A9 9 0 0 1 4 16l5 1m-5-1v5",
    air: "M2 8h12a3 3 0 1 0-3-3M4 12h15a2 2 0 1 0-2-2M2 16h11a3 3 0 1 1-3 3",
    baby: "M12 4a9 9 0 1 0 .01 0M9 12v.4m6-.4v.4M9 16q3 3 6 0M10 4q0-4 5-2",
    key: "M8 3a6 6 0 1 0 .01 0M12 13l9 9m-5-5 3-3m0 6 3-3",
    mail: "M2 5h20v14H2zM2 5l10 8 10-8",
    home: "M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7",
    dog: "M6 8L3 5q-3 9 0 9l4-6h10l4 6q3 0 0-9l-4 3M5 12v4q7 11 14 0v-4M9 13v1m6-1v1m-4 3h2",
    recycle:
      "M5 9l4-7h4l4 7-4-1m4 1 1-4M19 11l4 7-2 3h-8l3-3m-3 3 3 2M10 21H3l-2-3 4-7 1 4m-1-4-4 1",
    stairs: "M2 21h5v-5h5v-5h5V6h5M2 4h8m0 0v4m0-4L2 12",
    people:
      "M12 3a3 3 0 1 0 .01 0M6 21v-6q6-6 12 0v6M4 6a2 2 0 1 0 .01 0M20 6a2 2 0 1 0 .01 0M2 19v-5h2m18 5v-5h-2",
  };
  function icon(k, x, y, s, color) {
    const wrap = (inner) =>
      `<g transform="translate(${x - s / 2} ${y - s / 2}) scale(${s / 24})">${inner}</g>`;
    if (k === "rest")
      return (
        icon("man", x - s * 0.25, y, s * 0.67, color) +
        icon("woman", x + s * 0.25, y, s * 0.67, color)
      );
    if (k === "rx") return wrap(label("Rx", 12, 12, 22, 18, color));
    if (k === "cross")
      return wrap(`<path fill="${color}" d="M8 1h8v7h7v8h-7v7H8v-7H1V8h7z"/>`);
    if (!paths[k]) throw Error("Unknown sign symbol " + k);
    return wrap(
      `<path d="${paths[k]}" stroke="${color}" stroke-width="1.95" stroke-linejoin="round" stroke-linecap="round" fill="none"/>`,
    );
  }
  function label(str, x, y, width, max, color = ink) {
    const n = [...str].reduce(
      (sum, ch) =>
        sum +
        ("ilIj !.'".includes(ch)
          ? 0.31
          : "MWmw".includes(ch)
            ? 0.95
            : /[A-Z]/.test(ch)
              ? 0.74
              : 0.58),
      0,
    );
    const size = Math.min(max, width / n);
    return `<text x="${x}" y="${y + size * 0.34}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${size}" fill="${color}" text-anchor="middle" textLength="${Math.min(width, n * size)}" lengthAdjust="spacingAndGlyphs">${str.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</text>`;
  }
  const rect = (x, y, w, h, r, c, b = "none", s = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${b}" stroke-width="${s}"/>`;
  const circle = (x, y, r, c, b = "none", w = 0) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
  const path = (d, c, b = "none", w = 0) =>
    `<path d="${d}" stroke-linejoin="round" fill="${c}" stroke="${b}" stroke-width="${w}"/>`;
  const lines = (arr, x, y, width, size, step, color = ink) =>
    arr
      .map((str, i) =>
        label(
          str,
          x,
          y + step * (i - (arr.length - 1) / 2),
          width,
          size,
          color,
        ),
      )
      .join("");
  const plate = (x, y, w, h, color, border) =>
    rect(x, y, w, h, 10, color) +
    rect(x + 6, y + 6, w - 12, h - 12, 7, "none", border, 3);
  const palette = {
    nav: ["#10263d", "#ffd24a", white],
    display: ["#111e2a", "#ffbb37", "#ffcb49"],
    blue: [blue, white, white],
    med: ["#006961", white, white],
    red: [white, red, red],
    yellow: [yellow, ink, ink],
    green: ["#006342", white, white],
  };
  function panel(c) {
    const [kind, k] = c.art.split(".");
    const a = c.lines.map((x) => x.toUpperCase()),
      txt = c.lines;
    if (k) {
      const [bg, accent, fg] = palette[kind],
        rail = kind === "nav",
        tower = kind === "red" || kind === "yellow",
        desk = kind === "display";
      const content = tower || desk ? a : txt;
      const h = txt.length > 1 ? 158 : 130,
        top = 114 - h / 2;
      return (
        rect(11, top, 418, h, 9, bg) +
        rect(
          17,
          top + 6,
          406,
          h - 12,
          6,
          "none",
          rail ? "#44607b" : accent,
          tower ? 3 : 1.5,
        ) +
        icon(k, 65, 114, 64, accent) +
        rect(108, top + 21, 1.8, h - 42, 0, accent) +
        lines(content, 262, 114, 270, txt.length === 1 ? 42 : 34, 38, fg) +
        (rail ? rect(19, top + 8, 400, 5, 2, accent) : "")
      );
    }
    if (kind === "stop")
      return (
        path("M177 9H263L325 71V157L263 219H177L115 157V71Z", red, white, 7) +
        label("STOP", 220, 114, 178, 69, white)
      );
    if (kind === "yield")
      return (
        path("M98 16H342L220 218Z", red, white, 7) +
        path("M140 42H300L220 171Z", white) +
        label("YIELD", 220, 78, 109, 36, red)
      );
    if (kind === "entry")
      return (
        circle(220, 114, 104, red, white, 5) +
        rect(135, 98, 170, 32, 0, white) +
        label("DO NOT", 220, 66, 146, 34, white) +
        label("ENTER", 220, 163, 140, 36, white)
      );
    if (kind === "oneway")
      return (
        plate(40, 58, 360, 112, ink, white) +
        path("M58 82H326V69L385 114 326 159V146H58Z", white) +
        label("ONE WAY", 196, 114, 228, 44)
      );
    if (kind === "danger" || kind === "clear" || kind === "emergency") {
      const col = kind === "clear" ? green : red;
      return (
        plate(39, 37, 362, 154, col, white) +
        lines(a, 220, 114, 320, Math.min(65, 110 / a.length), 40, white)
      );
    }
    if (
      kind === "rule" ||
      kind === "permit" ||
      kind === "prohibit" ||
      kind === "leftzone" ||
      kind === "bothzone"
    ) {
      const col = kind === "rule" ? ink : kind === "permit" ? green : red,
        arrow = kind.endsWith("zone");
      const base = plate(60, 16, 320, 196, white, col);
      return (
        base +
        lines(a, 220, arrow ? 91 : 114, 280, 43, 46, col) +
        (arrow
          ? path("M115 171l34-19v12h143v14H149v12z", col) +
            (kind === "bothzone" ? path("M325 171l-34-19v38z", col) : "")
          : "")
      );
    }
    if (kind === "sale")
      return (
        rect(44, 20, 352, 188, 4, "#ffed98") +
        rect(44, 20, 352, 44, 2, red) +
        label("SPECIAL", 220, 42, 190, 26, white) +
        lines(a, 220, 134, 320, 53, 51, "#992022")
      );
    if (kind === "tow")
      return (
        plate(71, 10, 298, 208, white, red) +
        path(
          "M111 120V72h27l25 30h46v18ZM168 98l58-57h24v8h-22l-45 49ZM246 49h5v34h-5ZM220 109h17l17-20h38l17 20h12v14H220Z",
          ink,
        ) +
        [129, 190, 244, 299]
          .map((x) => circle(x, 124, 10, ink, white, 2))
          .join("") +
        label("TOW AWAY ZONE", 220, 169, 255, 31, red)
      );
    if (kind === "access" || kind === "accessvan")
      return (
        plate(117, 9, 206, 210, white, green) +
        lines(["RESERVED", "PARKING"], 220, 43, 165, 22, 22, green) +
        rect(164, 71, 112, 106, 6, blue) +
        icon("access", 220, 122, 90, white) +
        label(
          kind === "access" ? "PERMIT ONLY" : "VAN ACCESSIBLE",
          220,
          194,
          166,
          17,
          green,
        )
      );
    if (kind === "nopark" || kind === "noleft" || kind === "nouturn") {
      const pic =
        kind === "nopark"
          ? label("P", 220, 114, 95, 135)
          : kind === "noleft"
            ? path("M240 182V106h-39v26l-48-39 48-38v26h64v101Z", ink)
            : path(
                "M249 178V101a29 29 0 0 0-58 0v14h22l-34 43-34-43h22v-14a53 53 0 0 1 106 0v77Z",
                ink,
              );
      return (
        plate(113, 7, 214, 214, white, ink) +
        pic +
        circle(220, 114, 86, "none", red, 13) +
        path("M159 53 281 175", "none", red, 13)
      );
    }
    if (kind === "speed" || kind === "schoolspeed") {
      const sch = kind === "schoolspeed";
      return (
        plate(137, 6, 166, 216, white, ink) +
        (sch
          ? rect(147, 16, 146, 28, 2, "#c6ee34") +
            label("SCHOOL", 220, 30, 120, 23) +
            label("WHEN FLASHING", 220, 198, 137, 15)
          : "") +
        lines(["SPEED", "LIMIT"], 220, sch ? 74 : 56, 125, 29, 27) +
        label(sch ? "20" : "35", 220, sch ? 143 : 147, 113, 78)
      );
    }
    if (kind === "walksignal" || kind === "handsignal")
      return (
        plate(120, 14, 200, 200, "#14171a", "#52565a") +
        icon(
          kind === "walksignal" ? "walk" : "hand",
          220,
          114,
          146,
          kind === "walksignal" ? white : "#ff7230",
        )
      );
    if (kind === "rightonly" || kind === "keep" || kind === "bikelane") {
      const sign = plate(130, 7, 180, 214, white, ink);
      if (kind === "bikelane")
        return (
          sign +
          icon("bike", 220, 76, 124, ink) +
          lines(["BIKE", "LANE"], 220, 168, 129, 34, 33)
        );
      if (kind === "rightonly")
        return (
          sign +
          path(
            "M185 139V79q0-24 26-24h21V30l45 37-45 35V79h-12q-11 0-11 10v50Z",
            ink,
          ) +
          label("ONLY", 220, 176, 140, 41)
        );
      return (
        sign +
        rect(158, 118, 47, 75, 14, ink) +
        path("M236 177V85h-24l34-49 33 49h-24V177Z", ink)
      );
    }
    if (kind === "rail")
      return (
        circle(220, 114, 104, yellow, ink, 4) +
        circle(220, 114, 95, "none", ink, 3) +
        path("M158 51L282 177M158 177L282 51", "none", ink, 14) +
        label("R", 162, 114, 38, 37) +
        label("R", 278, 114, 38, 37)
      );
    if (kind === "crossbuck")
      return (
        [-29, 29]
          .map(
            (a, i) =>
              `<g transform="rotate(${a} 220 114)">${rect(41, 92, 358, 44, 2, white, ink, 2)}${i ? label("RAIL", 117, 114, 83, 29) + label("ROAD", 323, 114, 91, 29) : ""}</g>`,
          )
          .reverse()
          .join("") +
        `<g transform="rotate(-29 220 114)">${label("CROSSING", 220, 114, 178, 31)}</g>`
      );
    if (kind === "freeway")
      return (
        plate(65, 24, 310, 180, green, white) +
        label("Downtown", 220, 67, 242, 34, white) +
        rect(76, 105, 288, 87, 2, yellow) +
        label("EXIT", 139, 148, 87, 32) +
        label("ONLY", 299, 148, 104, 32) +
        path("M212 119h16v35h15l-23 25-23-25h15Z", ink)
      );
    if (kind === "detour")
      return (
        plate(46, 62, 348, 104, "#ff8325", ink) +
        label("DETOUR", 170, 114, 194, 42) +
        path("M276 107h62V89l34 25-34 25v-18h-62z", ink)
      );
    if (kind === "school")
      return (
        path("M220 8L319 85V211H121V85Z", "#cafe39", ink, 5) +
        icon("walk", 251, 123, 109, ink) +
        icon("walk", 183, 135, 85, ink)
      );
    if (kind === "wet")
      return (
        path("M148 11H292L326 215H114Z", yellow, ink, 3) +
        label("CAUTION", 220, 45, 134, 26) +
        icon("alert", 220, 108, 76, ink) +
        label("WET FLOOR", 220, 175, 158, 29)
      );
    const diamond = rect(
      147,
      41,
      146,
      146,
      8,
      kind === "work" ? "#ff8425" : yellow,
      ink,
      5,
    );
    const symbol = {
      warn: lines(["NO", "OUTLET"], 220, 114, 129, 32, 32),
      work: lines(["ROAD", "WORK", "AHEAD"], 220, 114, 112, 26, 25),
      ped:
        icon("walk", 220, 107, 128, ink) +
        path("M161 163h42m27 0h49", "none", ink, 6),
      bikewarn: icon("bike", 220, 107, 134, ink),
      bump: path("M145 132h18q57-65 114 0h18v12H145z", ink),
      merge: path(
        "M203 178V77h-17l26-36 26 36h-17V178ZM259 153v-15q0-12-39-48v24q22 20 22 28v11Z",
        ink,
      ),
      added:
        path(
          "M191 163V88h-14l22-31 22 31h-14v75ZM269 154l-25-23q-8-8-8-21V88h-14l22-31 22 31h-14v22q0 7 6 12l23 21Z",
          ink,
        ) + path("M221 156v-12m0-9v-12m0-9v-12", "none", ink, 4),
      slip:
        icon("car", 220, 85, 72, ink) +
        path(
          "M204 111c-51 28 40 24-3 55m36-55c-51 28 40 24-3 55",
          "none",
          ink,
          7,
        ),
      height:
        path(
          "M216 22h8v29h13l-17 22-17-22h13ZM216 206h8v-29h13l-17-22-17 22h13Z",
          ink,
        ) + label("12′–6″", 220, 114, 151, 39),
      curve: path(
        "M173 161Q172 92 233 74L227 54L274 79L244 120L238 96Q194 111 195 161Z",
        ink,
      ),
    }[kind];
    if (!symbol) throw Error("Unknown road panel " + kind);
    const warning = `<g transform="rotate(45 220 114)">${diamond}</g>` + symbol;
    return kind === "curve"
      ? `<g transform="translate(55 -3) scale(.75)">${warning}</g>` +
          plate(164, 163, 112, 59, yellow, ink) +
          label("25 MPH", 220, 192, 88, 24)
      : warning;
  }
  return (c) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 228" class="signface" role="img" aria-label="${c.lines.join(" ").replaceAll("&", "&amp;")}">${panel(c)}</svg>`;
})();
