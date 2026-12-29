const $ = (s) => document.querySelector(s),
  map = $("#map"),
  art = $("#art"),
  bubble = $("#bubble"),
  markers = $("#markers"),
  dialog = $("#words");
const paths = {
  sound: "M11 4 5 9H2v6h3l6 5z M15 8q4 4 0 8 M18 4q8 8 0 16",
  list: "M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12",
  head: "M3 16v-4a9 9 0 0 1 18 0v4 M3 13h4v8H5q-2 0-2-2zM21 13h-4v8h2q2 0 2-2z",
  left: "M20 12H4m7-7-7 7 7 7",
  right: "M4 12h16m-7-7 7 7-7 7",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  fit: "M3 9V3h6 M15 3h6v6 M21 15v6h-6M9 21H3v-6",
  eye: "M2 12Q12 -3 22 12Q12 27 2 12zM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
  close: "M6 6l12 12M18 6 6 18",
};
const svg = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  paths[k] +
  '"/></svg>';
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => el.insertAdjacentHTML("afterbegin", svg(el.dataset.icon)));
const english = new URLSearchParams(location.search).get("lang") !== "zh";
document.documentElement.lang = english ? "en" : "zh-CN";
const t = (zh, en) => (english ? en : zh);
const scenes = $("#scenes");
const groups = [
  ["all", t("全部", "All"), panoramas.map((s) => s.id)],
  [
    "home",
    t("家庭生活", "At home"),
    [
      "entryway",
      "living",
      "bedroom",
      "kitchen",
      "bathroom",
      "laundry",
      "kids",
      "study",
      "balcony",
      "garage",
      "backyard",
    ],
  ],
  [
    "academic",
    t("校园与学术", "Campus & research"),
    [
      "campus",
      "classroom",
      "library",
      "dorm",
      "dininghall",
      "professor",
      "lab",
      "conference",
      "defense",
      "bookstore",
      "stadium",
    ],
  ],
  [
    "health",
    t("医疗与健康", "Health & care"),
    [
      "hospital",
      "clinic",
      "emergency",
      "ward",
      "dental",
      "vision",
      "checkup",
      "imaging",
      "pharmacy",
      "rehab",
      "baby",
      "vet",
    ],
  ],
  [
    "shopping",
    t("购物与消费", "Shopping"),
    [
      "mall",
      "clothing",
      "shoes",
      "furniture",
      "hardware",
      "electronics",
      "convenience",
      "market",
      "farmers",
      "salon",
      "laundromat",
    ],
  ],
  [
    "work",
    t("职业与工作", "Workplaces"),
    [
      "reception",
      "office",
      "meeting",
      "interview",
      "factory",
      "construction",
      "mechanic",
      "warehouse",
      "studio",
      "farm",
      "firehouse",
    ],
  ],
  [
    "travel",
    t("交通出行", "Travel"),
    ["street", "airport", "subway", "station", "hotel", "fuel", "parking"],
  ],
  [
    "errands",
    t("社区办事", "Errands"),
    [
      "immigration",
      "dmv",
      "police",
      "cityhall",
      "community",
      "realty",
      "moving",
      "rental",
      "parcels",
      "publiclibrary",
      "homes",
      "bank",
      "post",
    ],
  ],
  [
    "food",
    t("餐饮与美食", "Food & drink"),
    [
      "diner",
      "chinese",
      "bistro",
      "fastfood",
      "pizza",
      "bakery",
      "dessert",
      "cafe",
      "pub",
      "buffet",
      "kitchenpro",
      "familymeal",
    ],
  ],
  [
    "daily",
    t("运动与休闲", "Leisure"),
    [
      "beach",
      "camping",
      "trail",
      "ski",
      "pool",
      "gym",
      "park",
      "cinema",
      "museum",
      "zoo",
      "fair",
      "concert",
    ],
  ],
];
let group =
  groups.find(
    (g) => g[0] === new URLSearchParams(location.search).get("group"),
  ) || groups[0];
const current = () =>
  panoramas.find((s) => s.id === location.hash.slice(1).split("/")[0]) ||
  panoramas.find((s) => s.id === group[2][0]) ||
  panoramas[0];
const scene = current(),
  id = scene.id,
  storeKey = "field-english.panorama." + id;
const data = scene.rows.map(([x, y, cat, en, zh, ex, cn, us, uk]) => ({
  x,
  y,
  cat,
  en,
  zh,
  ex,
  cn,
  ipa: [us, uk || us],
}));
const cats = [
  t("全部", "All"),
  ...scene.categories.map(([en, zh]) => t(zh, en)),
];
let initialAccent = 0;
try {
  initialAccent =
    Number(
      localStorage["field-english.panorama.accent"] ??
        (JSON.parse(localStorage["field-english.v1"] || "{}").accent === "GB"
          ? 1
          : 0),
    ) === 1
      ? 1
      : 0;
} catch {}
document.title = scene.en + " · How Do You Say It?";
$(".brand").href = "index.html?lang=" + t("zh", "en");
$("#city").textContent = scene.en;
if (!english) {
  const small = document.createElement("small");
  small.textContent = scene.zh;
  $("#city").append(small);
}
$("#switch").title = t("切换全景", "Switch panorama");
if (groups.find(g => g[0] === "errands")[2].includes(id)) {
  const link = document.createElement("a");
  link.className = "practice";
  link.href = "dialogue.html?lang=" + t("zh","en") + "#" + id;
  link.title = t("沉浸式对话", "Role-play");
  link.setAttribute("aria-label",link.title);
  link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v16l5-4h10a2 2 0 0 0 2-2zM7 8h9M7 12h6"/></svg><span>'+t("练对话","Role-play")+'</span>';
  $(".tools").append(link);
}
art.src = scene.image;
art.alt = t(scene.zh, scene.en);
$("#words .row b").textContent = t("词表", "Words") + " · " + data.length;
$("#scenes .row b").textContent =
  t("探索全景", "Explore panoramas") + " · " + panoramas.length;
if (english) {
  const strings = {
    切换英美口音: "Switch accent",
    词表: "Words",
    打开词表: "Open word list",
    听词找图: "Listen & find",
    关闭: "Close",
    搜索全景或单词: "Search scenes or words",
    搜索英文或中文: "Search English or Chinese",
    上一个: "Previous",
    下一个: "Next",
    听词: "Listen",
    再听一遍: "Replay",
    放大: "Zoom in",
    缩小: "Zoom out",
    全景: "Fit",
    隐藏标记: "Hide markers",
    "手绘全景，可放大和拖动": "Interactive panorama",
  };
  for (const el of document.querySelectorAll(
    "[title],[aria-label],[placeholder]",
  ))
    for (const key of ["title", "aria-label", "placeholder"])
      if (strings[el.getAttribute(key)])
        el.setAttribute(key, strings[el.getAttribute(key)]);
  for (const el of document.querySelectorAll(".tools span"))
    el.textContent = strings[el.textContent];
}
const search = $("#sceneSearch");
$("#sceneGroups").setAttribute("aria-label", t("场景分类", "Scene groups"));
for (const g of groups) {
  const button = document.createElement("button");
  button.textContent = g[1] + " · " + g[2].length;
  button.dataset.group = g[0];
  button.onclick = () => {
    group = g;
    const url = new URL(location.href);
    if (g === groups[0]) url.searchParams.delete("group");
    else url.searchParams.set("group", g[0]);
    try {
      history.replaceState(null, "", url);
    } catch {}
    filterScenes();
  };
  $("#sceneGroups").append(button);
}
function filterScenes() {
  scenes.scrollTop = 0;
  const q = search.value.trim().toLowerCase();
  for (const button of $("#sceneGroups").children) {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.group === group[0]),
    );
  }
  const list = $("#sceneList");
  if (list.dataset.group !== group[0]) {
    // Match keyboard traversal to the visual order, including the kitchen.
    for (const key of group[2]) {
      const tile = list.querySelector('[href="#' + key + '"]');
      if (tile) list.append(tile);
    }
    list.dataset.group = group[0];
  }
  let visible = 0;
  const results = [];
  for (const s of panoramas) {
    const tile = list.querySelector('[href="#' + s.id + '"]');
    if (!group[2].includes(s.id)) {
      tile.hidden = true;
      continue;
    }

    const match =
      !q || [s.en.toLowerCase(), s.zh].some((label) => label.includes(q));
    tile.hidden = !match;
    if (match) visible++;
    if (!q) continue;
    for (const [j, row] of s.rows.entries()) {
      const labels = [row[3].toLowerCase(), row[4]];
      if (labels.some((label) => label.includes(q))) {
        results.push({
          s,
          j,
          row,
          rank: labels.includes(q)
            ? 0
            : labels.some((label) => label.startsWith(q))
              ? 1
              : 2,
        });
      }
    }
  }
  const matches = $("#matches");
  matches.replaceChildren();
  matches.hidden = !q || (visible && !results.length);
  if (matches.hidden) return;
  const title = document.createElement("strong");
  title.textContent = results.length
    ? t("单词与短语", "Words and phrases") + " · " + results.length
    : t("没找到，试试其他单词。", "No matches. Try another word.");
  matches.append(title);
  for (const { s, j, row } of results.sort((a, b) => a.rank - b.rank)) {
    const a = document.createElement("a"),
      sceneName = document.createElement("small");
    a.href = "#" + s.id + "/" + (j + 1);
    sceneName.textContent = t(s.zh, s.en);
    a.append(row[3] + " · " + row[4], sceneName);
    a.onclick = () => {
      scenes.close();
      if (location.hash === a.hash) openLinkedWord();
    };
    matches.append(a);
  }
}
search.oninput = filterScenes;
function openLinkedWord() {
  const [key, number] = location.hash.slice(1).split("/");
  if (key !== id) return;
  const index = Number(number) - 1;
  if (!Number.isInteger(index) || !data[index]) return;
  if (quiz) mode();
  category(data[index].cat + 1);
  select(index, true, false);
}
function picker() {
  window.speechSynthesis?.cancel();
  $("#sceneList").replaceChildren();
  delete $("#sceneList").dataset.group;
  for (const s of panoramas) {
    const a = document.createElement("a"),
      img = document.createElement("img"),
      count = document.createElement("small");
    img.src = s.thumb;
    img.alt = "";
    a.href = "#" + s.id;
    let n = 0;
    try {
      n = JSON.parse(
        localStorage["field-english.panorama." + s.id] || "[]",
      ).length;
    } catch {}
    count.textContent = n + " / " + s.rows.length;
    a.append(img, t(s.zh, s.en), count);
    if (s.id === id && location.hash) a.setAttribute("aria-current", "page");
    a.onclick = () => scenes.close();
    $("#sceneList").append(a);
  }
  search.value = "";
  filterScenes();
  scenes.showModal();
  scenes.scrollTop = 0;
}
scenes.querySelector("button").onclick = () => scenes.close();
scenes.onclick = (e) => {
  if (e.target === scenes && !inside(e, scenes)) scenes.close();
};
$("#switch").onclick = picker;
window.addEventListener("hashchange", () => {
  if (current() !== scene) location.reload();
  else if (!location.hash) picker();
  else openLinkedWord();
});

const featured =
  id === "street"
    ? [
        0, 1, 20, 13, 44, 27, 80, 81, 84, 58, 38, 33, 12, 53, 30, 2, 6, 26, 70,
        10, 75, 51, 90, 5, 78, 35, 93, 65, 41, 71, 14, 61, 36, 18, 32, 69, 15,
        9, 50, 39,
      ]
    : Array.from(
        { length: 20 },
        (_, n) =>
          scene.rows.findIndex((r) => r[2] === n % 5) + Math.floor(n / 5),
      );
const all = [...new Set([...featured, ...data.keys()])],
  seen = new Set();
try {
  for (let i of JSON.parse(localStorage[storeKey] || "[]"))
    if (data[i]) seen.add(i);
} catch {}
let at = 0,
  cat = 0,
  accent = initialAccent,
  quiz = false,
  choices = [],
  answer = -1,
  won = false,
  hidden = false,
  W,
  H,
  s,
  ox,
  oy,
  min,
  max;
const pool = () =>
  cat === 0 ? all : [...data.keys()].filter((i) => data[i].cat === cat - 1);
const note = () =>
  ($(".note").textContent = quiz
    ? t(
        "听发音，点出对应的圆点 · 可重复播放或切换下一题",
        "Listen again or skip to the next question.",
      )
    : english
      ? "Tap a dot · Drag to explore · Pinch or scroll to zoom · Find every word in the list."
      : "点图学词 · 拖动探索 · 滚轮或双指缩放 · 词表可定位全部 " +
        data.length +
        " 个学习点");
function say(txt) {
  if (!window.speechSynthesis) {
    $(".note").textContent = t(
      "此浏览器暂不支持朗读",
      "Speech playback is unavailable.",
    );
    if (quiz) $("#task").textContent = txt;
    return;
  }
  speechSynthesis.cancel();
  // Standalone "bow" is the ribbon on the parcel.
  const spoken =
    txt === "bow" ? "beau" : txt.replace(/\bPO box\b/gi, "P O box")
      .replace(/\bCT\b/g, "C T")
      .replace(/\bIV\b/g, "I V");
  const u = new SpeechSynthesisUtterance(spoken);
  u.lang = accent ? "en-GB" : "en-US";
  u.rate = 0.9;
  const v = speechSynthesis
    .getVoices()
    .filter((v) => v.lang.replace("_", "-") === u.lang);
  u.voice = v.find((v) => v.localService) || v[0] || null;
  u.onerror = (e) => {
    if (!["canceled", "interrupted"].includes(e.error)) {
      $(".note").textContent = t(
        "当前设备无法朗读，请检查英语语音库",
        "Speech unavailable. Check device voices.",
      );
      if (quiz) $("#task").textContent = data[answer].en;
    }
  };
  speechSynthesis.speak(u);
}
function progress() {
  $("#count").textContent =
    t("已探索 ", "Seen ") + seen.size + "/" + data.length;
  $("#bar").style.width = (100 * seen.size) / data.length + "%";
}
function save(i) {
  seen.add(i);
  try {
    localStorage[storeKey] = JSON.stringify([...seen]);
  } catch {}
  progress();
}
function card() {
  const w = data[at];
  for (const key of ["zh", "translation", "term", "ipa"])
    $("#" + key).textContent = {
      zh: w.zh,
      translation: w.cn,
      term: w.en,
      ipa: "/" + w.ipa[accent] + "/",
    }[key];
  $("#sentence").textContent = w.ex;
  $("#sentence").insertAdjacentHTML("beforeend", svg("sound"));
  $("#accent").textContent = accent ? "UK" : "US";
}
function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}
function bound() {
  const limit = (n, len, full) =>
    len < full ? (full - len) / 2 : clamp(n, full - len, 0);
  ox = limit(ox, 1774 * s, W);
  oy = limit(oy, 887 * s, H);
}
function center(i) {
  ox = W / 2 - data[i].x * s;
  oy = H / 2 - data[i].y * s;
  bound();
}
function reset(fit = false) {
  W = map.clientWidth;
  H = map.clientHeight;
  min = Math.min(W / 1774, H / 887);
  max = Math.max(1.5, min * 4);
  s = fit ? min : Math.max(W / 1774, H / 887);
  center(at);
  render();
}
const pos = (i) => [data[i].x * s + ox, data[i].y * s + oy];
function label(i) {
  bubble.hidden = true;
  if (i == null || hidden || quiz) return;
  const [x, y] = pos(i);
  if (x < 4 || x > W - 4 || y < 4 || y > H - 4) return;
  bubble.textContent = data[i].en;
  bubble.className =
    "bubble" + (i === at ? " active" : "") + (y < 68 ? " below" : "");
  bubble.hidden = false;
  let half = bubble.offsetWidth / 2,
    bx = clamp(
      x,
      half + 6,
      W - half - 6 - (y < 215 && !map.classList.contains("left") ? 50 : 0),
    );
  bubble.style.left = bx + "px";
  bubble.style.top = y + (y < 68 ? 22 : -21) + "px";
  bubble.style.setProperty(
    "--pos",
    clamp(half + x - bx, 9, 2 * half - 9) + "px",
  );
}
function render() {
  bound();
  art.style.cssText =
    "width:" +
    1774 * s +
    "px;height:" +
    887 * s +
    "px;left:" +
    ox +
    "px;top:" +
    oy +
    "px";
  markers.replaceChildren();
  bubble.hidden = true;
  if (hidden) return;
  const [cx, cy] = pos(at);
  const left = !quiz && cx > W - 65 && cy < 180;
  map.classList.toggle("left", left);
  const drawn = [],
    list = quiz ? choices : [...new Set([at, ...pool()])];
  const step = cat
    ? 39
    : Math.max(
        W < 700 && !cat ? 61 : 40,
        Math.min(105, W * 0.092) * Math.min(1, Math.pow(min / s, 0.84)),
      );
  for (const i of list) {
    const [x, y] = pos(i);
    if (
      x < 5 ||
      x > W - 5 ||
      y < 5 ||
      y > H - 5 ||
      (!quiz && (left ? x < 62 : x > W - 62) && y < 178)
    )
      continue;
    if (!quiz && drawn.some(([a, b]) => Math.hypot(x - a, y - b) < step))
      continue;
    if (
      !cat &&
      !quiz &&
      drawn.length >=
        Math.min(
          Math.ceil((W * H) / 16000) + 3,
          Math.max(10, Math.round((14 * s) / min)),
        )
    )
      break;
    drawn.push([x, y]);
    const pin = document.createElement("button");
    pin.className =
      "pin" +
      (quiz ? " answer" : i === at ? " current" : seen.has(i) ? " seen" : "");
    pin.dataset.id = i;
    pin.style.left = x + "px";
    pin.style.top = y + "px";
    pin.setAttribute(
      "aria-label",
      quiz ? t("选项 ", "Choice ") + drawn.length : data[i].en,
    );
    pin.onmouseenter = pin.onfocus = () => label(i);
    pin.onmouseleave = pin.onblur = () => label(at);
    pin.onclick = () => (quiz ? guess(i, pin) : select(i, false));
    markers.append(pin);
  }
  label(at);
}
function zoom(next, x = W / 2, y = H / 2) {
  const k = clamp(next, min, max) / s;
  ox = x - (x - ox) * k;
  oy = y - (y - oy) * k;
  s *= k;
  render();
}
function reveal(i) {
  const [x, y] = pos(i);
  if (x < 30 || x > W - 64 || y < 35 || y > H - 20) center(i);
}
function select(i, focus = false, audio = true) {
  at = i;
  save(i);
  show(true);
  card();
  if (focus) {
    s = Math.min(max, Math.max(min * 1.65, 0.77));
    center(i);
  } else reveal(i);
  render();
  if (audio) say(data[i].en);
}
function show(yes) {
  hidden = !yes;
  const b = $("[data-icon=eye]");
  b.classList.toggle("on", hidden);
  b.title = hidden
    ? t("显示标记", "Show markers")
    : t("隐藏标记", "Hide markers");
  b.setAttribute("aria-label", b.title);
}
function category(n) {
  cat = n;
  [...$(".choices").children].forEach((b, i) => {
    b.classList.toggle("on", i === cat);
    b.setAttribute("aria-pressed", String(i === cat));
  });
  if (quiz) {
    round();
    return;
  }
  at = pool()[0];
  window.speechSynthesis?.cancel();
  show(true);
  card();
  reset();
}
cats.forEach((text, n) => {
  const b = document.createElement("button");
  b.textContent = text;
  b.onclick = () => category(n);
  $(".choices").append(b);
});
function step(n) {
  if (quiz) {
    round();
    return;
  }
  const a = pool();
  select(a[(a.indexOf(at) + n + a.length) % a.length]);
}
$("#prev").onclick = () => step(-1);
$("#next").onclick = () => step(1);
$("#say").onclick = () => {
  save(at);
  say(data[at].en);
};
$("#sentence").onclick = () => {
  save(at);
  say(data[at].ex);
};
$("#accent").onclick = () => {
  accent = 1 - accent;
  try {
    localStorage["field-english.panorama.accent"] = accent;
  } catch {}
  card();
  say(data[quiz ? answer : at].en);
};
const zoomButtons = $("#zoom").children;
zoomButtons[0].onclick = () => zoom(s * 1.4);
zoomButtons[1].onclick = () => zoom(s / 1.4);
zoomButtons[2].onclick = () => reset(true);
zoomButtons[3].onclick = () => {
  show(hidden);
  render();
};
function fill() {
  const q = $("#words input").value.trim().toLowerCase();
  $("#list").replaceChildren();
  data.forEach((p, i) => {
    if (
      ![p.en.toLowerCase(), p.zh, p.ex.toLowerCase(), p.cn].some((t) =>
        t.includes(q),
      )
    )
      return;
    const b = document.createElement("button");
    b.textContent = (seen.has(i) ? "✓ " : "") + p.en;
    if (seen.has(i)) b.className = "done";
    const small = document.createElement("small");
    small.textContent = p.zh;
    b.append(small);
    b.onclick = () => {
      dialog.close();
      if (quiz) mode();
      category(p.cat + 1);
      select(i, true);
    };
    $("#list").append(b);
  });
  if (!$("#list").children.length)
    $("#list").textContent = t(
      "没有匹配的词，换个词试试。",
      "No matches. Try another word.",
    );
}
$("#library").onclick = () => {
  $("#words input").value = "";
  fill();
  dialog.showModal();
  $("#words input").focus();
};
$("#words input").oninput = fill;
dialog.querySelector("button").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog && !inside(e, dialog)) dialog.close();
};
function inside(e, el) {
  const r = el.getBoundingClientRect();
  return (
    e.clientX >= r.left &&
    e.clientX <= r.right &&
    e.clientY >= r.top &&
    e.clientY <= r.bottom
  );
}
function mode() {
  quiz = !quiz;
  $(".details").hidden = quiz;
  $(".question").hidden = !quiz;
  $("#prev").hidden = quiz;
  $("#zoom").hidden = quiz;
  $("#quiz").innerHTML =
    svg(quiz ? "close" : "head") +
    "<span>" +
    (quiz ? t("退出练习", "Exit quiz") : t("听词找图", "Listen & find")) +
    "</span>";
  $("#quiz").setAttribute(
    "aria-label",
    ($("#quiz").title = quiz
      ? t("退出练习", "Exit quiz")
      : t("听词找图", "Listen & find")),
  );
  window.speechSynthesis?.cancel();
  show(true);
  note();
  if (quiz) round();
  else {
    card();
    reset();
  }
}
function round() {
  won = false;
  choices = [];
  reset(true);
  const shuffled = pool().slice();
  for (let j = shuffled.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    [shuffled[j], shuffled[k]] = [shuffled[k], shuffled[j]];
  }
  for (const i of shuffled) {
    const [x, y] = pos(i);
    if (x < 14 || x > W - 14 || y < 14 || y > H - 14) continue;
    if (
      choices.every(
        (j) => Math.hypot(pos(j)[0] - x, pos(j)[1] - y) > Math.min(120, W / 7),
      )
    )
      choices.push(i);
    if (choices.length >= 4) break;
  }
  if (choices.length < 3) {
    const far = pool().filter(
      (i) =>
        pos(i).every((v, j) => v >= 5 && v <= (j ? H : W) - 5) &&
        !choices.includes(i),
    );
    while (choices.length < 3 && far.length) {
      const dist = (i) =>
        Math.min(
          ...choices.map((j) =>
            Math.hypot(pos(j)[0] - pos(i)[0], pos(j)[1] - pos(i)[1]),
          ),
        );
      far.sort((a, b) => dist(b) - dist(a));
      choices.push(far.shift());
    }
  }
  answer = choices[Math.floor(Math.random() * choices.length)];
  $("#task").textContent = t(
    "听一听，图里哪个位置是它？",
    "Listen and choose a dot.",
  );
  $("#feedback").textContent = "";
  render();
  say(data[answer].en);
}
function guess(i, b) {
  if (won) return;
  if (i !== answer) {
    b.classList.add("miss");
    $("#feedback").textContent = t("再试一次", "Try again");
    say(data[answer].en);
    return;
  }
  won = true;
  at = i;
  save(i);
  b.classList.add("hit");
  $("#task").textContent = "✓ " + data[i].en + " · " + data[i].zh;
  $("#feedback").textContent = t("答对了！", "Correct!");
  say(data[i].ex);
}
$("#quiz").onclick = mode;
$("#again").onclick = () => say(data[answer].en);
const pts = new Map();
let drag = null,
  moved = false;
function gesture() {
  const [[x, y], [a, b] = [x, y]] = [...pts.values()];
  return { x: (x + a) / 2, y: (y + b) / 2, d: Math.hypot(x - a, y - b) };
}
map.onpointerdown = (e) => {
  if (quiz || e.target.closest("#zoom")) return;
  if (!pts.size) moved = false;
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  drag = gesture();
  if (pts.size > 1) moved = true;
};
window.addEventListener("pointermove", (e) => {
  if (!pts.has(e.pointerId) || !drag) return;
  pts.set(e.pointerId, [e.clientX, e.clientY]);
  const t = gesture(),
    dx = t.x - drag.x,
    dy = t.y - drag.y;
  if (!moved && Math.hypot(dx, dy) < 5) return;
  moved = true;
  ox += dx;
  oy += dy;
  if (t.d && drag.d) {
    const r = map.getBoundingClientRect();
    zoom((s * t.d) / drag.d, t.x - r.left, t.y - r.top);
  } else render();
  drag = t;
});
function up(e) {
  pts.delete(e.pointerId);
  drag = pts.size ? gesture() : null;
}
window.addEventListener("pointerup", up);
window.addEventListener("pointercancel", up);
map.addEventListener(
  "click",
  (e) => {
    if (e.target.closest("#zoom") || quiz) return;
    if (moved && e.detail) {
      e.stopPropagation();
      return;
    }
    if (e.target.closest("button") || hidden) return;
    const r = map.getBoundingClientRect(),
      x = e.clientX - r.left,
      y = e.clientY - r.top;
    const closest = pool()
      .map((i) => [i, Math.hypot(pos(i)[0] - x, pos(i)[1] - y)])
      .sort((a, b) => a[1] - b[1])[0];
    if (closest[1] < Math.max(25, 55 * s)) select(closest[0]);
  },
  true,
);
map.addEventListener(
  "wheel",
  (e) => {
    if (quiz || (s <= min && e.deltaY > 0) || (s >= max && e.deltaY < 0))
      return;
    e.preventDefault();
    const r = map.getBoundingClientRect();
    zoom(
      s * Math.exp(-e.deltaY * 0.003),
      e.clientX - r.left,
      e.clientY - r.top,
    );
  },
  { passive: false },
);
window.onkeydown = (e) => {
  if (dialog.open || scenes.open) return;
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft" && !quiz) step(-1);
  if (e.key === "Escape" && quiz) mode();
};
new ResizeObserver(() => {
  if (map.clientWidth !== W || map.clientHeight !== H) {
    if (quiz) round();
    else reset();
  }
}).observe(map);
category(0);
progress();
note();

if (!location.hash) picker();
else openLinkedWord();
