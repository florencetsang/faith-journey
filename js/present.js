// Presentation mode: full-screen slides generated from the same content.
(function () {
  const J = window.Journey;
  const overlay = document.getElementById("present");
  const slideEl = document.getElementById("slide");
  const dotsEl = document.getElementById("dots");
  let slides = [];
  let index = 0;

  function buildSlides() {
    const { D, t, esc, paras } = J;
    const out = [];

    out.push(`<div class="s-title">
      <p class="hero-eyebrow" aria-hidden="true">✦ ✧ ✦</p>
      <h1>${esc(t(D.meta.title))}</h1>
      <p class="hero-sub">${esc(t(D.meta.subtitle))}</p>
      <p class="s-intro">${esc(t(D.meta.intro))}</p>
    </div>`);

    const entries = J.visibleEntries().filter((e) => e.present !== false);
    for (const row of J.buildRows(entries)) {
      const col = (track, list) =>
        list.length
          ? `<div class="s-col ${track}"><div class="s-track">${esc(t(D.ui[track]))}</div>${list
              .map(
                (e) => `<div class="s-entry">
                  <h2>${esc(t(e.title))}</h2>
                  ${J.imagesHtml(e)}
                  <div class="s-body">${paras(e.body)}</div>
                  ${e.quote ? `<blockquote class="card-quote">${esc(t(e.quote))}</blockquote>` : ""}
                  <div class="badges">${J.threadBadges(e, false)}</div>
                </div>`
              )
              .join("")}</div>`
          : "";
      const both = row.life.length && row.faith.length;
      out.push(`<div class="s-row${both ? " both" : ""}">
        <div class="s-year">${esc(t(row.year))}</div>
        <div class="s-cols">${col("life", row.life)}${col("faith", row.faith)}</div>
      </div>`);
    }

    out.push(`<div class="s-threads">
      <h2>${esc(t(D.ui.threadsLabel))}</h2>
      <ul>${(D.threads || [])
        .map(
          (th) => `<li style="--c:${th.color}"><span class="s-icon" aria-hidden="true">${th.icon}</span>
            <div><strong>${esc(t(th.label))}</strong><p>${esc(t(th.desc))}</p></div></li>`
        )
        .join("")}</ul>
    </div>`);

    if ((D.reflections || []).length) {
      out.push(`<div class="s-reflections">
        <h2>${esc(t(D.ui.reflections))}</h2>
        <div class="reflections">${D.reflections
          .map((r) => `<article class="reflection"><h3>${esc(t(r.title))}</h3>${paras(r.body)}</article>`)
          .join("")}</div>
      </div>`);
    }

    out.push(`<div class="s-closing">
      <h2>${esc(t(D.closing.title))}</h2>
      <ol class="closing">${D.closing.questions.map((q) => `<li>${esc(t(q))}</li>`).join("")}</ol>
      <blockquote class="key-verse"><p>${esc(t(D.meta.keyVerse.text))}</p><cite>${esc(t(D.meta.keyVerse.ref))}</cite></blockquote>
    </div>`);

    slides = out;
    dotsEl.innerHTML = slides
      .map((_, i) => `<button type="button" class="dot" data-go="${i}" aria-label="${i + 1}"></button>`)
      .join("");
  }

  function show(i) {
    index = Math.max(0, Math.min(slides.length - 1, i));
    slideEl.innerHTML = slides[index];
    slideEl.scrollTop = 0;
    slideEl.classList.remove("enter");
    void slideEl.offsetWidth;
    slideEl.classList.add("enter");
    dotsEl.querySelectorAll(".dot").forEach((d, n) => d.classList.toggle("active", n === index));
    history.replaceState(null, "", `#slide-${index + 1}`);
  }

  function open(i = 0) {
    buildSlides();
    overlay.hidden = false;
    document.body.classList.add("presenting");
    show(i);
    overlay.focus();
  }

  function close() {
    overlay.hidden = true;
    document.body.classList.remove("presenting");
    if (document.fullscreenElement) document.exitFullscreen();
    history.replaceState(null, "", location.pathname + location.search);
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (overlay.requestFullscreen) overlay.requestFullscreen();
  }

  overlay.tabIndex = -1;
  document.getElementById("present-btn").addEventListener("click", () => open(0));
  document.getElementById("exit-btn").addEventListener("click", close);
  document.getElementById("present-lang-btn").addEventListener("click", () => document.getElementById("lang-btn").click());
  document.getElementById("prev-btn").addEventListener("click", () => show(index - 1));
  document.getElementById("next-btn").addEventListener("click", () => show(index + 1));
  dotsEl.addEventListener("click", (e) => {
    const d = e.target.closest("[data-go]");
    if (d) show(Number(d.dataset.go));
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input, textarea, [contenteditable]")) return;
    if (overlay.hidden) {
      if (e.key === "p" || e.key === "P") open(0);
      return;
    }
    switch (e.key) {
      case "ArrowRight": case "PageDown": case " ": e.preventDefault(); show(index + 1); break;
      case "ArrowLeft": case "PageUp": e.preventDefault(); show(index - 1); break;
      case "Home": show(0); break;
      case "End": show(slides.length - 1); break;
      case "Escape": if (!document.fullscreenElement) close(); break;
      case "f": case "F": toggleFullscreen(); break;
    }
  });

  // Re-build slides when the language changes while presenting.
  document.addEventListener("journey:rendered", () => {
    if (!overlay.hidden) { buildSlides(); show(index); }
  });

  // Deep link: index.html#slide-3
  const m = location.hash.match(/^#slide-(\d+)$/);
  if (m) open(Number(m[1]) - 1);
})();
