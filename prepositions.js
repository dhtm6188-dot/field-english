// Extra presentation and exercise choices for the paired-use lesson player.
function prepositionCourse(kit) {
  const { $, lang, t, esc, icon, local, audio } = kit;
  const routeCards = prepositionGroups.flatMap((g) =>
    g.pairs.filter((p) => p.examples.every((c) => c.route)),
  );
  const image = (c, exam = false) => {
    const [x, y] = c.xy;
    const pin = `<span class="landmark" style="left:${x / 17.74}%;top:${y / 8.87}%"></span>`;
    const graphic = c.route ? trace(c.route) : pin;
    const inner = `<span class="frame"><img width="448" height="224" alt="${esc(c.place[lang])}" src="${c.place.thumb}">${graphic}</span><span class="placebar"><strong>${esc(c.place[lang])}</strong><span>${esc(c.anchor[0])}${!exam ? " ↗" : ""}</span></span>`;
    return exam
      ? `<div class="picture">${inner}</div>`
      : `<a class="picture" href="panorama.html?lang=${lang}#${c.scene}/${c.point}" aria-label="${t("在全景图里找", "Find in panorama")} ${esc(local(c.anchor))}">${inner}</a>`;
  };
  function trace(points) {
    const [x, y, a, b, c, d, u, v] = points;
    const angle = (Math.atan2(v - d, u - c) * 180) / Math.PI;
    const path = `M${x} ${y} C${a} ${b} ${c} ${d} ${u} ${v}`;
    return `<svg viewBox="0 0 448 224" class="path" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="${path}" stroke="#fff" stroke-width="9"/>
 <path d="${path}" stroke="currentColor" stroke-width="5"/>
 <circle cx="${x}" cy="${y}" r="6" fill="currentColor" stroke="white" stroke-width="3"/>
 <path transform="translate(${u} ${v}) rotate(${angle})" d="M-13 -9 L2 0 -13 9" stroke="white" stroke-width="9"/>
 <path transform="translate(${u} ${v}) rotate(${angle})" d="M-13 -9 L2 0 -13 9" stroke="currentColor" stroke-width="5"/></svg>`;
  }
  function startUI(begin, cards) {
    const button = $("#routePractice");
    button.innerHTML = icon("play") + t("看图辨方向 · 20", "Route quiz · 20");
    button.onclick = () =>
      begin(
        cards.filter((c) => c.route),
        20,
        "entry",
      );
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-route]");
      if (!b) return;
      const paths = document.querySelectorAll("#panel .path");
      for (const path of paths) {
        if (
          !path.animate ||
          matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          continue;
        const line = path.querySelector("path:nth-of-type(2)"),
          len = line.getTotalLength();
        line.getAnimations().forEach((anim) => anim.cancel());
        line.animate(
          [
            { strokeDasharray: String(len), strokeDashoffset: String(len) },
            { strokeDasharray: String(len), strokeDashoffset: "0" },
          ],
          { duration: 1150, easing: "ease-in-out" },
        );
      }
    });
  }
  function compareWord(pair) {
    const other = pair.examples[1].word.toLowerCase();
    return `<span class="companion" lang="en"><span aria-hidden="true">↔</span> ${esc(other)} ${audio(other, t("朗读 ", "Play ") + other)}</span>`;
  }
  function header(pair) {
    const index = routeCards.findIndex((p) => p.id === pair.id);
    return `<div class="trailbar"><span>${index >= 0 ? t("箭头示意路线，点图定位参照物", "Arrows show a route. Tap to find the landmark.") : t("圆点标出参照物，点图进入全景", "Dots mark landmarks. Tap a scene to explore.")}</span>
 ${index >= 0 ? `<button data-route>${icon("review")}${t("重画路线", "Replay")}</button>` : ""}
 <a href="#${routeCards[(index + 1) % routeCards.length].id}">${index >= 0 ? t("下一组路线", "Next routes") : t("看路线对照", "See routes")} →</a></div>`;
  }
  return {
    image,
    header,
    compareWord,
    startUI,
    topics: prepositionGroups,
    title: t(
      "英语里的介词到底是怎么用的？",
      "Prepositions in everyday English",
    ),
    summary: t(
      "12 个重点介词 · 120 组用法对照 · 240 段场景对话",
      "12 focus words · 120 contrasts · 240 conversations",
    ),
    search: t(
      "搜介词、搭配或地点，如 across、桥、机场",
      "Search a preposition, phrase or setting",
    ),
    footer: t(
      "箭头是方向示意。对话是假设情境，图中未必出现对话里的每件物品。朗读使用设备语音。",
      "Routes are illustrative. Dialogue details may differ from the scene. Playback uses your device’s voice.",
    ),
  };
}
