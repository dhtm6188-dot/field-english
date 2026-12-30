// Shared playback, display and browser storage helpers for the practice pages.
function practiceKit(prefix) {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  const cn = params.get("lang") === "zh",
    lang = cn ? "zh" : "en";
  const t = (zh, en) => (cn ? zh : en);
  const local = (pair) => pair[cn ? 1 : 0];
  const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  const plain = (s) => s.replaceAll("*", "");
  const mark = (s) => esc(s).replace(/\*([^*]+)\*/g, "<mark>$1</mark>");
  const normalize = (s) =>
    s.toLowerCase().replace(/[’‘]/g, "'").trim().replace(/\s+/g, " ");
  const paths = {
    sound: "M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14",
    book: "M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5z",
    search: "M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0m-2 5 6 6",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    back: "M20 12H4m6-6-6 6 6 6",
    review: "M3 12a9 9 0 1 1 3 7M3 5v7h7m2-5v5l4 2",
    play: "M7 4l12 8-12 8z",
    bulb: "M9 17h6m-5 4h4M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9",
    check: "M4 12l5 5L20 6",
  };
  const icon = (name) =>
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    paths[name] +
    '"/></svg>';
  const scenes = new Map(panoramas.map((p) => [p.id, p]));
  const read = (k) => {
    try {
      return localStorage.getItem(prefix + k);
    } catch {
      return null;
    }
  };
  function store(k, val) {
    try {
      localStorage.setItem(prefix + k, val);
    } catch {
      $("#notice").textContent = t(
        "浏览器无法保存进度，本页仍可练习。",
        "Progress is available on this page only.",
      );
    }
  }
  function readSet(k, byId) {
    try {
      return new Set(JSON.parse(read(k) || "[]").filter((x) => byId.has(x)));
    } catch {
      return new Set();
    }
  }
  const persist = (key, set) => store(key, JSON.stringify([...set]));
  let uk = read("accent") === "UK",
    slow = read("speed") === "slow",
    speaking;
  function stop() {
    if (!speaking) return;
    speaking.el.classList.remove("playing");
    speaking = null;
    window.speechSynthesis?.cancel();
  }
  function speak(el, onEnd) {
    stop();
    const synth = window.speechSynthesis;
    const unavailable = () => {
      $("#notice").textContent = t(
        "暂时无法朗读，请检查浏览器英语语音设置。",
        "Playback unavailable. Check your English voice settings.",
      );
    };
    if (!synth || !window.SpeechSynthesisUtterance) return unavailable();
    const u = new SpeechSynthesisUtterance(el.dataset.speak);
    u.lang = uk ? "en-GB" : "en-US";
    const voices = synth
      .getVoices()
      .filter((x) => x.lang.replace("_", "-") === u.lang);
    u.voice = voices.find((x) => x.localService) || voices[0] || null;
    u.rate = slow ? 0.69 : 0.94;
    speaking = { u, el };
    el.classList.add("playing");
    u.onend = u.onerror = (e) => {
      if (speaking?.u !== u) return;
      speaking = null;
      el.classList.remove("playing");
      if (e.type === "end") onEnd?.();
      if (e.type === "error" && !["interrupted", "canceled"].includes(e.error))
        unavailable();
    };
    try {
      synth.speak(u);
    } catch {
      stop();
      unavailable();
    }
  }
  const audio = (text, label = t("朗读", "Play")) =>
    '<button type="button" class="audio" aria-label="' +
    esc(label) +
    '" data-speak="' +
    esc(plain(text)) +
    '">' +
    icon("sound") +
    "</button>";
  function updateVoice() {
    $("#accent").innerHTML = icon("sound") + (uk ? "UK" : "US");
    $("#accent").ariaLabel = t("切换美式或英式发音", "Switch accent");
    $("#speed").textContent = slow ? t("慢速", "Slow") : t("常速", "Normal");
    $("#speed").setAttribute("aria-pressed", slow);
  }
  function setupVoice(refresh = () => {}) {
    updateVoice();
    $("#accent").onclick = () => {
      stop();
      uk = !uk;
      store("accent", uk ? "UK" : "US");
      updateVoice();
      refresh();
    };
    $("#speed").onclick = () => {
      stop();
      slow = !slow;
      store("speed", slow ? "slow" : "normal");
      updateVoice();
      refresh();
    };
    window.addEventListener("pagehide", stop);
  }
  return {
    $,
    cn,
    lang,
    t,
    local,
    esc,
    plain,
    mark,
    normalize,
    icon,
    scenes,
    read,
    store,
    readSet,
    persist,
    stop,
    speak,
    audio,
    setupVoice,
    get uk() {
      return uk;
    },
  };
}
