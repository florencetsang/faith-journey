// Renders the page from window.JOURNEY (content/journey.js).
(function () {
  const D = window.JOURNEY;
  const state = {
    lang: localStorage.getItem("journey-lang") || D.defaultLang || "en",
    filter: "all",
    thread: null
  };

  // ---------- helpers ----------
  const t = (v) => {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    return v[state.lang] != null && v[state.lang] !== "" ? v[state.lang] : v.en || "";
  };
  const getPath = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), D);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const paras = (s) =>
    t(s).split(/\n\s*\n/).filter(Boolean).map((p) => `<p>${esc(p)}</p>`).join("");
  const threadById = Object.fromEntries((D.threads || []).map((th) => [th.id, th]));

  const visibleEntries = () =>
    (D.entries || []).filter((e) => !e.draft).slice().sort((a, b) => a.sortKey - b.sortKey);

  // Entries sharing the same year label form one row.
  function buildRows(entries) {
    const rows = [];
    const byKey = new Map();
    for (const e of entries) {
      const key = typeof e.year === "object" ? e.year.en : String(e.year);
      if (!byKey.has(key)) {
        const row = { key, year: e.year, sortKey: e.sortKey, life: [], faith: [] };
        byKey.set(key, row);
        rows.push(row);
      }
      byKey.get(key)[e.track === "faith" ? "faith" : "life"].push(e);
    }
    return rows.sort((a, b) => a.sortKey - b.sortKey);
  }

  function threadBadges(e, asButtons = true) {
    return (e.threads || [])
      .filter((id) => threadById[id])
      .map((id) => {
        const th = threadById[id];
        const tag = asButtons ? "button" : "span";
        const attrs = asButtons ? ` type="button" data-thread="${id}"` : "";
        return `<${tag} class="badge" style="--c:${th.color}"${attrs}><span aria-hidden="true">${th.icon}</span> ${esc(t(th.label))}</${tag}>`;
      })
      .join("");
  }

  function imagesHtml(e) {
    if (!e.images || !e.images.length) return "";
    return `<div class="media${e.images.length > 1 ? " multi" : ""}">${e.images
      .map(
        (img) =>
          `<figure><img src="${esc(img.src)}" alt="${esc(t(img.alt))}" loading="lazy" />${
            img.caption ? `<figcaption>${esc(t(img.caption))}</figcaption>` : ""
          }</figure>`
      )
      .join("")}</div>`;
  }

  function cardHtml(e) {
    const track = e.track === "faith" ? "faith" : "life";
    return `<article class="card ${track}" id="entry-${esc(e.id)}" data-id="${esc(e.id)}" data-threads="${(e.threads || []).join(" ")}">
      <div class="card-tag">${esc(t(D.ui[track]))} · ${esc(t(e.year))}</div>
      <h3>${esc(t(e.title))}</h3>
      ${imagesHtml(e)}
      <div class="card-body">${paras(e.body)}</div>
      ${e.quote ? `<blockquote class="card-quote">${esc(t(e.quote))}</blockquote>` : ""}
      <div class="badges">${threadBadges(e)}</div>
    </article>`;
  }

  // ---------- rendering ----------
  function applyStaticText() {
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    document.title = `${t(D.meta.title)} — ${t(D.meta.subtitle)}`;
    document.querySelectorAll("[data-t]").forEach((el) => {
      el.textContent = t(getPath(el.dataset.t));
    });
    document.getElementById("lang-btn").textContent = t(D.ui.langToggle);
  }

  function renderThreadChips() {
    const wrap = document.getElementById("thread-chips");
    wrap.innerHTML =
      (D.threads || [])
        .map(
          (th) =>
            `<button type="button" class="chip thread${state.thread === th.id ? " active" : ""}" data-thread="${th.id}" style="--c:${th.color}"><span aria-hidden="true">${th.icon}</span> ${esc(t(th.label))}</button>`
        )
        .join("") +
      (state.thread ? `<button type="button" class="chip clear" data-thread="">${esc(t(D.ui.clear))} ✕</button>` : "");
    const hint = document.getElementById("threads-hint");
    hint.textContent = state.thread ? t(threadById[state.thread].desc) : t(D.ui.threadsHint);
    hint.style.setProperty("--c", state.thread ? threadById[state.thread].color : "");
    document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("active", b.dataset.filter === state.filter));
  }

  function renderTimeline() {
    const tl = document.getElementById("timeline");
    const svg = document.getElementById("constellation");
    tl.querySelectorAll(".row").forEach((r) => r.remove());
    tl.classList.toggle("single", state.filter !== "all");

    const entries = visibleEntries().filter((e) => state.filter === "all" || e.track === state.filter);
    const rows = buildRows(entries);
    const html = rows
      .map((row) => {
        // Threads present on both sides of this row = a visible "correlation".
        const lifeT = new Set(row.life.flatMap((e) => e.threads || []));
        const shared = [...new Set(row.faith.flatMap((e) => e.threads || []))].filter((id) => lifeT.has(id) && threadById[id]);
        const links = shared
          .map((id) => `<span class="link-dot" style="--c:${threadById[id].color}" title="${esc(t(threadById[id].label))}">${threadById[id].icon}</span>`)
          .join("");
        return `<div class="row${shared.length ? " linked" : ""}">
          <div class="col life">${row.life.map(cardHtml).join("")}</div>
          <div class="spine"><span class="year">${esc(t(row.year))}</span>${links ? `<span class="links">${links}</span>` : ""}</div>
          <div class="col faith">${row.faith.map(cardHtml).join("")}</div>
        </div>`;
      })
      .join("");
    svg.insertAdjacentHTML("afterend", html);
    applyThreadHighlight();
  }

  function applyThreadHighlight() {
    document.querySelectorAll(".card").forEach((c) => {
      const has = !state.thread || c.dataset.threads.split(" ").includes(state.thread);
      c.classList.toggle("dim", !has);
      c.classList.toggle("lit", !!state.thread && has);
    });
    drawConstellation();
  }

  // Connect highlighted cards like stars in a constellation.
  function drawConstellation() {
    const tl = document.getElementById("timeline");
    const svg = document.getElementById("constellation");
    svg.innerHTML = "";
    svg.setAttribute("width", tl.scrollWidth);
    svg.setAttribute("height", tl.scrollHeight);
    if (!state.thread) return;
    const color = threadById[state.thread].color;
    const base = tl.getBoundingClientRect();
    const single = window.matchMedia("(max-width: 760px)").matches || state.filter !== "all";
    const pts = [...tl.querySelectorAll(".card.lit")].map((c) => {
      const r = c.getBoundingClientRect();
      const isLife = c.classList.contains("life");
      const x = single ? r.left - base.left - 10 : isLife ? r.right - base.left : r.left - base.left;
      return [x, r.top - base.top + 30];
    });
    if (!pts.length) return;
    const ns = "http://www.w3.org/2000/svg";
    if (pts.length > 1) {
      const pl = document.createElementNS(ns, "polyline");
      pl.setAttribute("points", pts.map((p) => p.join(",")).join(" "));
      pl.setAttribute("stroke", color);
      pl.setAttribute("class", "const-line");
      svg.appendChild(pl);
    }
    for (const [x, y] of pts) {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("cx", x);
      c.setAttribute("cy", y);
      c.setAttribute("r", 5);
      c.setAttribute("fill", color);
      c.setAttribute("class", "const-star");
      svg.appendChild(c);
    }
  }

  function renderReflections() {
    document.getElementById("reflections").innerHTML = (D.reflections || [])
      .map((r) => `<article class="reflection"><h3>${esc(t(r.title))}</h3>${paras(r.body)}</article>`)
      .join("");
    document.getElementById("closing").innerHTML = ((D.closing && D.closing.questions) || [])
      .map((q) => `<li>${esc(t(q))}</li>`)
      .join("");
  }

  function renderAll() {
    applyStaticText();
    renderThreadChips();
    renderTimeline();
    renderReflections();
    document.dispatchEvent(new CustomEvent("journey:rendered"));
  }

  function setThread(id) {
    state.thread = id && id !== state.thread ? id : null;
    renderThreadChips();
    applyThreadHighlight();
  }

  // ---------- events ----------
  document.addEventListener("click", (ev) => {
    const th = ev.target.closest("[data-thread]");
    if (th && !th.closest("#present")) return setThread(th.dataset.thread);
    const f = ev.target.closest("[data-filter]");
    if (f) {
      state.filter = f.dataset.filter;
      renderThreadChips();
      renderTimeline();
    }
  });
  document.getElementById("lang-btn").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "zh" : "en";
    localStorage.setItem("journey-lang", state.lang);
    renderAll();
  });
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawConstellation, 120);
  });
  window.addEventListener("load", drawConstellation);

  // Shared with present.js
  window.Journey = { D, state, t, esc, paras, buildRows, visibleEntries, threadById, threadBadges, imagesHtml };

  renderAll();
})();
