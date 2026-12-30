// All matching is against the fictional profile, never a real-world eligibility check.
const formModel = (() => {
  const fields = formFields;
  const sheets = formTopics.flatMap((topic) =>
    topic.forms.map((f) => ({
      ...f,
      topic,
      keys: f.sections.flatMap(([, ...keys]) => keys),
    })),
  );
  const keys = new Map(sheets.map((f) => [f.id, f]));
  const hints = {
    date: "MM/DD/YYYY",
    month: "MM/YYYY",
    year: "YYYY",
    email: "name@example.com",
    phone: "(000) 000-0000",
    usd: "USD",
    zip: "5 digits",
    time: "h:mm AM/PM",
    int: "123",
    oz: "0–15",
    url: "https://…",
    m: "Check all that apply",
  };
  const words = (s) =>
    s
      .normalize("NFKC")
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  function normalize(type, input) {
    const s = words(input);
    if (!s) return "";
    if (type === "m") return s.split(";").map(words).sort().join(";");
    if (type === "date" || type === "month") {
      const m = s.match(
        type === "date"
          ? /^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/
          : /^(\d{1,2})[\/-](\d{4})$/,
      );
      return m
        ? m
            .slice(1)
            .map((x) => x.padStart(2, "0"))
            .join("/")
        : s;
    }
    if (type === "time") {
      const m = s
        .replace(/\./g, "")
        .match(/^0?(\d{1,2}):([0-5]\d)\s*([ap]m)?$/);
      if (!m || +m[1] > 23 || (m[3] && (+m[1] < 1 || +m[1] > 12))) return s;
      const h = +m[1];
      return (
        (h % 12 || 12) + ":" + m[2] + " " + (m[3] || (h >= 12 ? "pm" : "am"))
      );
    }
    if (
      type === "usd" &&
      /^\$?\s*(?:\d+|\d{1,3}(?:,\d{3})+)?(?:\.\d{1,2})?$/.test(s)
    ) {
      const digits = s.replace(/[$, ]/g, "");
      if (digits) return String(+digits);
    }
    if ((type === "int" || type === "oz") && /^\d+$/.test(s)) return String(+s);
    if (type === "phone" && /^[\d\-\s.()]+$/.test(s))
      return s.replace(/\D/g, "");
    if (type === "unit")
      return s
        .replace(/^(?:(?:apt|unit|suite|ste)\.?\s*|#)/, "")
        .replace(/\s/g, "");
    if (type === "code") return s.replace(/[ -]/g, "");
    if (type === "url") return input.trim().replace(/\/$/, "");
    if (type === "text") return s.replace(/\./g, "");
    if (type === "address") {
      const abbr = {
        street: "st",
        road: "rd",
        avenue: "ave",
        lane: "ln",
        boulevard: "blvd",
        north: "n",
        west: "w",
        south: "s",
        east: "e",
        apartment: "apt",
        suite: "ste",
        massachusetts: "ma",
        washington: "wa",
      };
      return s
        .replace(/[.,]/g, " ")
        .replace(/\b[a-z]+\b/g, (t) => (Object.hasOwn(abbr, t) ? abbr[t] : t))
        .trim()
        .replace(/\s+/g, " ");
    }
    return s;
  }
  const answer = (key, i) => fields[key].values[i];
  const match = (k, value, i) =>
    normalize(fields[k].type, value) ===
    normalize(fields[k].type, answer(k, i));
  function error(k, v, i) {
    if (match(k, v, i)) return null;
    const f = fields[k],
      a = answer(k, i),
      val = v.trim();
    if (!a)
      return [
        "This field stays blank in this case. Clear it.",
        "这份资料不需要填写本栏，请清空。",
      ];
    if (!val)
      return [
        "This case needs an answer here.",
        "这个情境需要填写，请对照资料卡。",
      ];
    const swapped = {
      first: "last",
      last: "first",
      given: "family",
      family: "given",
      childFirst: "childLast",
      childLast: "childFirst",
      mobile: "emphone",
      emphone: "mobile",
      routing: "accountRef",
      accountRef: "routing",
      member: "groupID",
      groupID: "member",
      checkin: "checkout",
      checkout: "checkin",
      arrival: "departure",
      departure: "arrival",
      shipZip: "sendZip",
      sendZip: "shipZip",
      gross: "annual",
      annual: "gross",
      roomTotal: "folio",
      folio: "roomTotal",
      subtotal: "total",
      total: "subtotal",
    };
    const other = swapped[k];
    if (other && match(other, val, i))
      return [
        "That belongs in " + fields[other].label[0] + ". " + f.tip[0],
        "你填的是「" + fields[other].label[1] + "」。" + f.tip[1],
      ];
    if (f.type === "date") {
      const [m, d, y] = a.split("/");
      if (normalize("date", val) === [d, m, y].join("/"))
        return [
          "The day and month are reversed. Put the month first.",
          "月和日写反了。这张表先月、再日、最后四位年份。",
        ];
      return [
        "Check the date and use month/day/year.",
        "核对是哪一天，按月、日、四位年份填写。",
      ];
    }
    if (
      ["zip", "code"].includes(f.type) &&
      a.startsWith("0") &&
      val === a.replace(/^0+/, "")
    )
      return ["Keep the leading zeroes.", "编号最前面的零不能省略。"];
    if (f.type === "phone")
      return [
        "Check the contact and all ten digits, including the area code.",
        "请核对是谁的电话，含区号共十位。",
      ];
    if (f.type === "m")
      return [
        "Match every selection. Check for a missing or extra item.",
        "逐项核对，看看有没有漏选或多选。",
      ];
    if (k === "middleI" && match("middle", val, i))
      return ["Use only the initial.", "这里仅填首字母。"];
    return f.tip;
  }
  // Each proofreading exercise has three deliberate errors. Other fields start with the reference value.
  const traps = {
    "arrival/traveler": "given family dob",
    "arrival/trip": "origin port companions",
    "arrival/customs": "food goods qty",
    "arrival/baggage": "flight bagtag bagCount",
    "hotel/checkin": "first last nights",
    "hotel/room": "requests bed checkin",
    "hotel/vehicle": "carMake plateState carRental",
    "hotel/checkout": "nights roomTotal folio",
    "rent/apply": "apt rent deposit",
    "rent/history": "zip currentRent landlord",
    "rent/income": "gross occupation contactOK",
    "rent/walkthrough": "condition photo keys",
    "bank/open": "account ownership debit",
    "bank/verify": "issuer same zip",
    "bank/deposit": "subtotal cashback total",
    "bank/payroll": "routing accountRef allocation",
    "health/register": "first last dob",
    "health/emergency": "mobile emphone patRelation",
    "health/coverage": "member groupID subrel",
    "health/visit": "visitDate interpreter allergy",
    "school/enroll": "childFirst childLast grade",
    "school/guardian": "pickupRel written mobile",
    "school/program": "days afterSchool grade",
    "school/course": "section courseAction credits",
    "job/apply": "payPeriod payRate available",
    "job/history": "from hours priorTitle",
    "job/education": "degree graduation skills",
    "job/reference": "refRel permissionRef refTel",
    "mail/address": "shipZip shipUnit shipState",
    "mail/return": "sendZip shipZip sender",
    "mail/package": "width pounds ounces",
    "mail/pickup": "packages window location",
  };
  function draft(sheet, i) {
    const copy = Object.fromEntries(sheet.keys.map((k) => [k, answer(k, i)]));
    const swaps = {
      first: "last",
      last: "first",
      childFirst: "childLast",
      childLast: "childFirst",
      given: "family",
      family: "given",
      origin: "port",
      port: "origin",
      rent: "deposit",
      deposit: "rent",
      routing: "accountRef",
      accountRef: "routing",
      member: "groupID",
      groupID: "member",
      mobile: "emphone",
      emphone: "mobile",
      sendZip: "shipZip",
      shipZip: "sendZip",
    };
    for (const k of traps[sheet.id].split(" ")) {
      const a = answer(k, i);
      let v = answer(k, 1 - i);
      if (k === "dob" && !i) v = "08/03/1995";
      else if (k === "gross") v = answer("annual", i);
      else if (
        k === "section" ||
        (fields[k].type === "zip" && a.startsWith("0"))
      )
        v = a.slice(1);
      else if (k === "nights") v = String(+a + 1);
      else if (k === "grade" && sheet.keys.includes("completed"))
        v = answer("completed", i);
      else if (swaps[k] && sheet.keys.includes(swaps[k]))
        v = answer(swaps[k], i);
      if (
        fields[k].options &&
        !["m"].includes(fields[k].type) &&
        !fields[k].options.includes(v)
      )
        v = answer(k, 1 - i);
      copy[k] = v;
    }
    return copy;
  }
  return { sheets, keys, hints, normalize, answer, match, error, draft };
})();
