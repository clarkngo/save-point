(function () {
  "use strict";

  const MOODS = window.MOODS || [];
  const GAMES = window.GAMES || [];

  const SESSION_LABEL = { bite: "Bite-sized", short: "An afternoon or two", long: "Longer play" };
  const INTENSITY_LABEL = { gentle: "Gentle", moderate: "Some heavier moments", heavy: "Heavy themes" };

  const $ = (id) => document.getElementById(id);
  const moodsEl = $("moods");
  const cardsEl = $("cards");
  const countEl = $("count");
  const sessionEl = $("session");
  const intensityEl = $("intensity");
  const heavyNote = $("heavy-note");

  const state = { moods: new Set(), session: "", intensity: "" };

  // Restore filters from the URL so a filtered view can be shared.
  const params = new URLSearchParams(location.search);
  (params.get("mood") || "").split(",").filter(Boolean).forEach((m) => {
    if (MOODS.some((x) => x.id === m)) state.moods.add(m);
  });
  if (SESSION_LABEL[params.get("time")]) state.session = params.get("time");
  if (INTENSITY_LABEL[params.get("weight")]) state.intensity = params.get("weight");
  sessionEl.value = state.session;
  intensityEl.value = state.intensity;

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    });
    (children || []).forEach((c) => node.appendChild(c));
    return node;
  }

  function renderMoods() {
    moodsEl.replaceChildren(
      ...MOODS.map((m) => {
        const b = el("button", {
          type: "button",
          class: "mood",
          "data-mood": m.id,
          "aria-pressed": String(state.moods.has(m.id))
        }, [
          el("span", { class: "mood-emoji", "aria-hidden": "true", text: m.emoji }),
          el("span", { text: m.label })
        ]);
        b.addEventListener("click", () => {
          state.moods.has(m.id) ? state.moods.delete(m.id) : state.moods.add(m.id);
          b.setAttribute("aria-pressed", String(state.moods.has(m.id)));
          update();
        });
        return b;
      })
    );
  }

  function matches(g) {
    if (state.moods.size && !g.moods.some((m) => state.moods.has(m))) return false;
    if (state.session && g.session !== state.session) return false;
    if (state.intensity && g.intensity !== state.intensity) return false;
    return true;
  }

  // Games matching more of the chosen moods come first, then gentler ones.
  function score(g) {
    const overlap = g.moods.filter((m) => state.moods.has(m)).length;
    const weight = { gentle: 0, moderate: 1, heavy: 2 }[g.intensity];
    return overlap * 10 - weight;
  }

  // A calm generated tile for games without artwork (or if the image fails to load).
  function fallbackArt(g) {
    let h = 0;
    for (const ch of g.title) h = (h * 31 + ch.charCodeAt(0)) % 360;
    const tile = el("div", { class: "art art-fallback", "aria-hidden": "true" }, [
      el("span", { text: g.title })
    ]);
    tile.style.setProperty("--hue", h);
    return tile;
  }

  function artwork(g) {
    if (!g.art) return fallbackArt(g);
    const img = el("img", {
      class: "art",
      src: g.art,
      alt: "",
      loading: "lazy",
      decoding: "async",
      width: "460",
      height: "215",
      referrerpolicy: "no-referrer"
    });
    if (g.artPosition) img.style.objectPosition = g.artPosition;
    img.addEventListener("error", () => img.replaceWith(fallbackArt(g)), { once: true });
    return img;
  }

  function card(g) {
    const moodLabels = g.moods
      .map((id) => MOODS.find((m) => m.id === id))
      .filter(Boolean);

    const notes = g.notes.length
      ? el("details", { class: "notes" }, [
          el("summary", { text: `Content notes (${g.notes.length})` }),
          el("ul", {}, g.notes.map((n) => el("li", { text: n })))
        ])
      : el("p", { class: "notes none", text: "No major content notes" });

    return el("li", { class: `card weight-${g.intensity}` }, [
      artwork(g),
      el("div", { class: "card-top" }, [
        el("h3", { text: g.title }),
        el("span", { class: "year", text: String(g.year) })
      ]),
      el("p", { class: "platforms", text: g.platforms }),
      el("p", { class: "why", text: g.why }),
      el("ul", { class: "chips", "aria-label": "Details" }, [
        el("li", { class: "chip", text: SESSION_LABEL[g.session] }),
        el("li", { class: `chip weight weight-${g.intensity}`, text: INTENSITY_LABEL[g.intensity] }),
        ...moodLabels.map((m) => el("li", { class: "chip mood-chip", title: m.label, text: m.emoji + " " + m.label }))
      ]),
      notes
    ]);
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.moods.size) p.set("mood", [...state.moods].join(","));
    if (state.session) p.set("time", state.session);
    if (state.intensity) p.set("weight", state.intensity);
    const qs = p.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  }

  function update() {
    const list = GAMES.filter(matches).sort((a, b) => score(b) - score(a) || a.title.localeCompare(b.title));
    cardsEl.replaceChildren(...list.map(card));

    if (!list.length) {
      cardsEl.appendChild(el("li", { class: "empty" }, [
        el("p", { text: "Nothing matches all of that yet. Try loosening a filter, or suggest a game that fits." })
      ]));
    }

    const any = state.moods.size || state.session || state.intensity;
    countEl.textContent = any
      ? `${list.length} ${list.length === 1 ? "game" : "games"} for how you're feeling`
      : `All ${list.length} games`;

    heavyNote.hidden = !(state.moods.has("process") || state.intensity === "heavy");
    syncUrl();
  }

  sessionEl.addEventListener("change", () => { state.session = sessionEl.value; update(); });
  intensityEl.addEventListener("change", () => { state.intensity = intensityEl.value; update(); });
  $("reset").addEventListener("click", () => {
    state.moods.clear();
    state.session = state.intensity = "";
    sessionEl.value = intensityEl.value = "";
    renderMoods();
    update();
  });

  renderMoods();
  update();
})();
