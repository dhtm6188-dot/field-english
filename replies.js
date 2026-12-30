// The exchange page shares the phrase browser, playback and review queue with tones.js.
function replyPractice(kit) {
  "use strict";
  const { $, t, local, esc, icon, audio, speak } = kit;
  const phrases = new Map(
    replyGroups.flatMap((g) => g.phrases.map((p) => [p.id, p])),
  );
  const modes = {
    choose: t("接下一句", "Continue"),
    listen: t("听懂用意", "Listen for intent"),
    recall: t("自己开口", "Say it first"),
  };
  const labels = [
    t("开场", "Opener"),
    t("接话", "Response"),
    t("再接一句", "Follow-up"),
  ];
  function highlight(text, phrase) {
    const i = text.toLowerCase().indexOf(phrase.toLowerCase());
    if (i < 0 || !phrase) return esc(text);
    return (
      esc(text.slice(0, i)) +
      "<mark>" +
      esc(text.slice(i, i + phrase.length)) +
      "</mark>" +
      esc(text.slice(i + phrase.length))
    );
  }
  function turn(c, n, translate = true) {
    const [en, zh] = [c.lead, c.line, c.reply][n];
    const who = n === 1 ? "B" : "A";
    return (
      '<div class="turn turn-' +
      n +
      '"><div><b>' +
      who +
      " · " +
      labels[n] +
      '</b><p lang="en">' +
      highlight(en, n === 1 ? c.p.en : "") +
      "</p>" +
      (translate ? '<p lang="zh-CN" class="zh">' + esc(zh) + "</p>" : "") +
      "</div>" +
      audio(en, t("听", "Play ") + labels[n] + " · " + en) +
      "</div>"
    );
  }
  function exchange(c, bookmark) {
    const full = [c.lead, c.line, c.reply].map((pair) => pair[0]).join(" ");
    return (
      turn(c, 0) +
      turn(c, 1) +
      turn(c, 2) +
      '<div class="controls"><button data-speak="' +
      esc(full) +
      '">' +
      icon("play") +
      t("听完整对话", "Play all") +
      "</button>" +
      bookmark(c) +
      "</div>"
    );
  }
  function compare(p) {
    return (
      '<section class="cross"><h3>' +
      t("换一句，意思差在哪儿？", "How do these differ?") +
      "</h3>" +
      replyComparisons
        .filter((x) => x.pair.includes(p.id))
        .map(
          ({ pair, note }) =>
            '<div class="contrast"><div>' +
            pair
              .map((id) =>
                id === p.id
                  ? "<b>" + esc(p.en) + "</b>"
                  : '<a href="#' +
                    id +
                    '">' +
                    esc(phrases.get(id).en) +
                    icon("arrow") +
                    "</a>",
              )
              .join("<span> / </span>") +
            "</div><p>" +
            esc(local(note)) +
            "</p></div>",
        )
        .join("") +
      "</section>"
    );
  }
  function question(s) {
    const { target: c, mode, options, index, queue } = s;
    const listen = mode === "listen",
      recall = mode === "recall";
    const instructions = listen
      ? t(
          "听前两句，B 在表达什么？",
          "Listen to the first two lines. What does B mean?",
        )
      : recall
        ? t(
            "你是 B。试着用上面的表达接话，再听完整示范。",
            "You are B. Respond with this expression, then compare.",
          )
        : t(
            "你是 A。听完 B 的回应，哪一句最能把这段对话接下去？",
            "You are A. What fits best after B’s reply?",
          );
    const transcript = turn(c, 0, false) + (recall ? "" : turn(c, 1, false));
    const context = listen
      ? '<button class="hear" data-speak="' +
        esc(c.lead[0] + " " + c.line[0]) +
        '">' +
        icon("sound") +
        t("再听一次", "Play again") +
        "</button><details><summary>" +
        t("看英文原句", "Show transcript") +
        "</summary>" +
        transcript +
        "</details>"
      : '<div class="prompt"><img alt="" width="448" height="224" src="' +
        esc(c.scene.thumb) +
        '"><div><b>' +
        esc(local([c.scene.en, c.scene.zh])) +
        " · " +
        esc(local(toneRoles[c.role])) +
        "</b>" +
        transcript +
        "</div></div>";
    const optionsHTML = recall
      ? ""
      : '<div class="answers">' +
        options
          .map(
            (v, i) =>
              '<button data-option="' +
              i +
              '"><b>' +
              (i + 1) +
              "</b><span>" +
              esc(listen ? local(v.context) : v.reply[0]) +
              "</span></button>",
          )
          .join("") +
        "</div>";
    $("#session").innerHTML =
      '<div class="quizbar"><button data-act="exit">' +
      icon("back") +
      t("返回对照", "Back to phrases") +
      "</button><b>" +
      (index + 1) +
      " / " +
      queue.length +
      "</b></div>" +
      '<div class="modes">' +
      Object.entries(modes)
        .map(
          ([k, v]) =>
            '<button data-mode="' +
            k +
            '" aria-pressed="' +
            (mode === k) +
            '">' +
            v +
            "</button>",
        )
        .join("") +
      "</div>" +
      '<article><h2 lang="en">' +
      esc(c.p.en) +
      '</h2><div id="task"><p>' +
      instructions +
      "</p>" +
      context +
      optionsHTML +
      '<button class="reveal" data-act="show">' +
      t("看参考对话", "Show example") +
      '</button></div><div id="feedback" aria-live="polite"></div></article>';
    window.scrollTo(0, 0);
    if (listen) speak($(".hear"));
  }
  function explain(c, pick) {
    if (!pick || pick === c) return "";
    return (
      '<div class="other"><b>' +
      t("你选的答案更适合", "Your choice fits here") +
      " · " +
      esc(local([pick.scene.en, pick.scene.zh])) +
      " · " +
      esc(local(pick.context)) +
      "</b>" +
      '<p lang="en">' +
      esc(pick.lead[0]) +
      '</p><p lang="en">' +
      esc(pick.line[0]) +
      '</p><p lang="en">' +
      esc(pick.reply[0]) +
      "</p>" +
      '<button data-speak="' +
      esc([pick.lead, pick.line, pick.reply].map((x) => x[0]).join(" ")) +
      '">' +
      icon("sound") +
      t("听这段", "Play this exchange") +
      "</button></div>"
    );
  }
  return { modes, exchange, compare, question, explain };
}
