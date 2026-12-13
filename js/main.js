import { SITE, PRECIS, EPILOGUE, ARTIFACTS, ERAS, TICKS, TIMELINE } from "./data.js";
import { createTimeline } from "./timeline.js";
import { createModal } from "./modal.js";

const $ = (sel, el = document) => el.querySelector(sel);
const slot = (name) => $(`[data-slot="${name}"]`);
const pad2 = (n) => String(n).padStart(2, "0");
const byId = new Map(ARTIFACTS.map((a) => [a.id, a]));

// ── Static text ─────────────────────────────────────────────────────────────
function fillParagraphs(el, paragraphs) {
  for (const t of paragraphs) {
    const p = document.createElement("p");
    p.textContent = t;
    el.append(p);
  }
}
slot("course").textContent = SITE.course;
slot("subtitle").textContent = SITE.subtitle;
slot("authors").textContent = `An exhibit by ${SITE.authors.join(", ").replace(/, ([^,]*)$/, ", and $1")}`;
fillParagraphs(slot("precis"), PRECIS);
fillParagraphs(slot("epilogue"), EPILOGUE.paragraphs);
slot("footer").textContent = `${SITE.course} · ${SITE.authors.join(", ")}`;

// ── Era background (two layers, crossfade) ─────────────────────────────────
const layers = [...document.querySelectorAll(".bg__layer")];
let activeLayer = 0;
let activeEra = null;
let swapToken = 0;
const preloaded = new Set();

const eraIndexFor = (year) => {
  let idx = 0;
  ERAS.forEach((e, i) => { if (year >= e.from) idx = i; });
  return idx;
};
function preload(src) {
  if (!src || preloaded.has(src)) return;
  preloaded.add(src);
  const img = new Image();
  img.decoding = "async";
  img.src = src;
}
function showEra(idx) {
  const era = ERAS[idx];
  if (era === activeEra) return;
  activeEra = era;
  slot("era-name").textContent = era.name;
  slot("era-credit").textContent = era.credit;
  preload(ERAS[idx - 1]?.img);
  preload(ERAS[idx + 1]?.img);

  const current = layers[activeLayer];
  const currentImg = current.querySelector("img");
  if (currentImg.getAttribute("src") === era.img) { current.dataset.kind = era.kind; return; }

  const token = ++swapToken;
  const nextIdx = 1 - activeLayer;
  const next = layers[nextIdx];
  const img = next.querySelector("img");
  next.dataset.kind = era.kind;
  img.src = era.img;
  const reveal = () => {
    if (token !== swapToken) return;       // a newer era won the race
    next.classList.add("is-active");
    current.classList.remove("is-active");
    activeLayer = nextIdx;
  };
  (img.decode ? img.decode() : Promise.resolve()).then(reveal, reveal);
}

// ── Marker card ────────────────────────────────────────────────────────────
const card = slot("marker-card");
function showMarker(a) {
  if (!a) { card.hidden = true; return; }
  slot("mc-num").textContent = `Artifact ${pad2(a.id)}`;
  slot("mc-year").textContent = a.yearLabel;
  slot("mc-phase").textContent = a.phase;
  slot("mc-title").textContent = a.short;
  slot("mc-maker").textContent = `${a.maker}, ${a.date}`;
  card.hidden = false;
}

// ── Modal + URL hash ───────────────────────────────────────────────────────
const hashFor = (id) => `#artifact-${id}`;
const idFromHash = () => {
  const m = /^#artifact-(\d+)$/.exec(location.hash);
  return m && byId.has(Number(m[1])) ? Number(m[1]) : null;
};
function setHash(id) {
  const url = id ? hashFor(id) : location.pathname + location.search;
  history.replaceState(null, "", url);
}

const modal = createModal($("#artifact-modal"), ARTIFACTS, {
  onNavigate(id) {
    if (id) timeline.goToArtifact(id, { animate: false });
    setHash(id);
  },
});

const timeline = createTimeline($(".timeline"), {
  start: TIMELINE.start,
  end: TIMELINE.end,
  artifacts: ARTIFACTS,
  ticks: TICKS,
  onYear(y) {
    slot("year").textContent = y;
    showEra(eraIndexFor(y));
  },
  onMarker: showMarker,
  onActivate(id) {
    modal.open(id);
    setHash(id);
  },
});

$('[data-action="open-current"]').addEventListener("click", (e) => {
  const a = timeline.currentArtifact();
  if (a) {
    modal.open(a.id, { focusReturn: e.currentTarget });
    setHash(a.id);
  }
});

// Deep links: index.html#artifact-3 → move dot, show stage, open pop-up.
function openFromHash() {
  const id = idFromHash();
  if (!id) return;
  $("#timeline").scrollIntoView({ behavior: "instant", block: "start" });
  timeline.goToArtifact(id, { animate: false });
  if (modal.currentId() !== id || !modal.isOpen()) modal.open(id, { focusReturn: $(".timeline__dot") });
}
window.addEventListener("hashchange", openFromHash);
openFromHash();
