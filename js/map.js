// Map tab: scrub Skiles's aerial imagery year by year, 1950 to today.
// Every year is a stop on the slider. Years without imagery show the closest
// EARLIER photo (so the map never shows a building before it existed).
//
// Input: drag or tap the slider, swipe the photo, arrow keys / Page Up / Page Down,
// play button, and a compare mode with a draggable before/after divider.

import { ARTIFACTS, TICKS } from "./data.js";
import { MAP, FRAMES } from "./map-data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const slot = (name) => $(`[data-slot="${name}"]`);
const pad2 = (n) => String(n).padStart(2, "0");
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const START = MAP.start;
const END = MAP.end;
const SPAN = END - START;
const frames = [...FRAMES].sort((a, b) => a.year - b.year);
if (!frames.length) throw new Error("map-data.js: FRAMES is empty");
const latest = frames[frames.length - 1];
const pct = (y) => ((clamp(y, START, END) - START) / SPAN) * 100;

/** Latest frame at or before `year`; the earliest frame for years before it. */
function frameFor(year) {
  let found = frames[0];
  for (const f of frames) {
    if (f.year > year) break;
    found = f;
  }
  return found;
}

// ── DOM ─────────────────────────────────────────────────────────────────────
const viewer = slot("viewer");
const track = slot("track");
const thumb = $("#map-slider");
const layers = [...document.querySelectorAll(".map__frame [data-layer]")];
const outline = slot("outline");
const outlineLabel = slot("outline-label");
const compareEl = slot("compare");
const compareImg = slot("compare-img");
const divider = slot("divider");
const leftLabel = slot("compare-left");
const rightLabel = slot("compare-right");
const playBtn = $('[data-action="play"]');
const compareBtn = slot("compare-btn");
const outlineBtn = $('[data-action="outline"]');
const status = slot("status");

const o = MAP.outline;
Object.assign(outline.style, {
  left: `${o.left * 100}%`, top: `${o.top * 100}%`,
  width: `${o.width * 100}%`, height: `${o.height * 100}%`,
});
compareBtn.textContent = `Compare with ${latest.year}`;

// ── Events (artifacts + timeline notes) by year ─────────────────────────────
const eventsByYear = new Map();
const addEvent = (year, ev) => {
  if (year < START || year > END) return;
  if (!eventsByYear.has(year)) eventsByYear.set(year, []);
  eventsByYear.get(year).push(ev);
};
for (const a of ARTIFACTS) {
  addEvent(a.year, { text: `Artifact ${pad2(a.id)} · ${a.short}`, href: `index.html#artifact-${a.id}` });
}
for (const t of TICKS) if (!t.epilogue) addEvent(t.year, { text: t.label });

// ── Track: decades, imagery dots, artifact pins ─────────────────────────────
const decades = slot("decades");
for (let y = Math.ceil(START / 10) * 10; y <= END; y += 10) {
  const li = document.createElement("li");
  li.className = "map__decade";
  li.style.left = `${pct(y)}%`;
  li.textContent = y;
  decades.append(li);
}
if (END % 10) {
  const li = document.createElement("li");
  li.className = "map__decade map__decade--end";
  li.style.left = "100%";
  li.textContent = END;
  decades.append(li);
}

const shots = slot("shots");
const shotEls = new Map();
for (const f of frames) {
  const li = document.createElement("li");
  li.className = "map__shot";
  li.style.left = `${pct(f.year)}%`;
  shots.append(li);
  shotEls.set(f, li);
}

const pins = slot("pins");
const pinEls = new Map();
const sortedArtifacts = [...ARTIFACTS].filter((a) => a.year >= START && a.year <= END).sort((a, b) => a.year - b.year);
sortedArtifacts.forEach((a, i) => {
  const li = document.createElement("li");
  li.className = "map__pin";
  const prev = sortedArtifacts[i - 1];
  const next = sortedArtifacts[i + 1];
  // Pins a few years apart would overlap: push the pair apart around their years.
  if (next && next.year - a.year < 4) li.classList.add("map__pin--left");
  else if (prev && a.year - prev.year < 4) li.classList.add("map__pin--right");
  li.style.left = `${pct(a.year)}%`;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "map__pin-btn";
  btn.textContent = pad2(a.id);
  btn.setAttribute("aria-label", `Artifact ${a.id}, ${a.yearLabel}: ${a.short}. Show ${a.year} on the map`);
  btn.addEventListener("click", () => {
    stopPlay();
    setYear(a.year);
  });
  li.append(btn);
  pins.append(li);
  pinEls.set(a.year, btn);
});

// ── Image layers (crossfade, decode before reveal) ──────────────────────────
const cache = new Map();
function preload(f) {
  if (!f || cache.has(f.src)) return;
  const img = new Image();
  img.decoding = "async";
  img.src = f.src;
  cache.set(f.src, img);
}
let preloadedAll = false;
function preloadAll() {
  if (preloadedAll || navigator.connection?.saveData) return;
  preloadedAll = true;
  frames.forEach(preload);
}

const altFor = (f) => f.year < MAP.completed
  ? `Aerial photograph, ${f.year}, of the future site of the Skiles Classroom Building on the Georgia Tech campus.`
  : `Aerial view, ${f.year}, of the Skiles Classroom Building and the surrounding Georgia Tech campus.`;

let activeLayer = 0;
let shownFrame = null;
let swapToken = 0;
function showFrame(f) {
  if (f === shownFrame) return;
  shownFrame = f;
  const i = frames.indexOf(f);
  preload(frames[i - 1]);
  preload(frames[i + 1]);

  const current = layers[activeLayer];
  if (current.getAttribute("src") === f.src) {
    current.alt = altFor(f);
    return;
  }
  const token = ++swapToken;
  const nextIdx = 1 - activeLayer;
  const next = layers[nextIdx];
  next.src = f.src;
  const reveal = () => {
    if (token !== swapToken) return; // a newer frame won the race
    next.alt = altFor(f);
    current.alt = "";
    next.classList.add("is-active");
    current.classList.remove("is-active");
    activeLayer = nextIdx;
  };
  (next.decode ? next.decode() : Promise.resolve()).then(reveal, reveal);
}

// ── State ───────────────────────────────────────────────────────────────────
let year = null;
let playing = false;

function renderEvents(y) {
  const ul = slot("events");
  ul.replaceChildren();
  for (const ev of eventsByYear.get(y) || []) {
    const li = document.createElement("li");
    li.className = "map__event" + (ev.href ? "" : " map__event--note");
    if (ev.href) {
      const a = document.createElement("a");
      a.href = ev.href;
      a.textContent = ev.text;
      li.append(a);
    } else {
      li.textContent = ev.text;
    }
    ul.append(li);
  }
}

function describe(y, f) {
  return f.year === y
    ? { caption: `Photographed ${f.date}`, gap: false, short: `${y}, photo from ${f.date}` }
    : { caption: `No imagery for ${y} · showing ${f.year}`, gap: true, short: `${y}, no photo; showing ${f.year}` };
}

function setYear(target) {
  const y = clamp(Math.round(target), START, END);
  if (y === year) return;
  year = y;
  const f = frameFor(y);
  const d = describe(y, f);

  track.style.setProperty("--pos", (pct(y) / 100).toFixed(5));
  thumb.setAttribute("aria-valuenow", y);
  thumb.setAttribute("aria-valuetext", d.short);
  slot("thumb-label").textContent = y;
  slot("year").textContent = y;
  const caption = slot("caption");
  caption.textContent = d.caption;
  caption.classList.toggle("is-gap", d.gap);
  slot("credit").textContent = `Image: ${f.source}`;
  slot("count").textContent = `Photo ${frames.indexOf(f) + 1} of ${frames.length}`;

  for (const [frame, el] of shotEls) el.classList.toggle("is-current", frame === f);
  for (const [py, btn] of pinEls) btn.classList.toggle("is-current", py === y);

  const future = f.year < MAP.completed;
  outline.classList.toggle("is-future", future);
  outlineLabel.textContent = future ? "Future site of Skiles" : "Skiles";
  leftLabel.textContent = y;

  renderEvents(y);
  showFrame(f);
  scheduleHash();
  scheduleStatus(d);
}

function stepPhoto(dir) {
  const current = frameFor(year);
  if (dir > 0) {
    const next = frames.find((f) => f.year > year);
    setYear(next ? next.year : END);
  } else if (current.year < year && current.year >= START) {
    setYear(current.year); // in a gap: go back to the photo being shown
  } else {
    const prev = frames[frames.indexOf(current) - 1];
    setYear(prev ? Math.max(prev.year, START) : START);
  }
}

// ── URL hash (#1972) and screen-reader status ──────────────────────────────
let hashTimer = 0;
function scheduleHash() {
  clearTimeout(hashTimer);
  hashTimer = setTimeout(() => history.replaceState(null, "", `#${year}`), 250);
}
function readHash() {
  const m = /^#(\d{4})$/.exec(location.hash);
  return m ? clamp(Number(m[1]), START, END) : null;
}
window.addEventListener("hashchange", () => {
  const y = readHash();
  if (y != null) setYear(y);
});

let statusTimer = 0;
function scheduleStatus(d) {
  clearTimeout(statusTimer);
  if (playing) return;
  statusTimer = setTimeout(() => { status.textContent = `${year}. ${d.caption}.`; }, 500);
}

// ── Slider: drag, tap, keyboard ─────────────────────────────────────────────
const yearFromX = (clientX) => {
  const r = track.getBoundingClientRect();
  return START + clamp((clientX - r.left) / r.width, 0, 1) * SPAN;
};
let drag = null;
track.addEventListener("pointerdown", (e) => {
  if (e.button > 0 || e.target.closest(".map__pin-btn")) return;
  stopPlay();
  drag = { id: e.pointerId, x: e.clientX };
  track.setPointerCapture(e.pointerId);
  document.body.classList.add("is-scrubbing");
  thumb.focus({ preventScroll: true });
  preloadAll();
  setYear(yearFromX(e.clientX));
  e.preventDefault();
});
track.addEventListener("pointermove", (e) => {
  if (drag && e.pointerId === drag.id) setYear(yearFromX(e.clientX));
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const tapped = Math.abs(e.clientX - drag.x) < 6;
  drag = null;
  document.body.classList.remove("is-scrubbing");
  if (track.hasPointerCapture?.(e.pointerId)) track.releasePointerCapture(e.pointerId);
  if (tapped && e.type === "pointerup") {
    // A tap near a photo dot lands on that photo (dots are small for fingers).
    const raw = yearFromX(e.clientX);
    let best = null;
    for (const f of frames) {
      const dist = Math.abs(f.year - raw);
      if (f.year >= START && dist <= 1.5 && (!best || dist < Math.abs(best.year - raw))) best = f;
    }
    if (best) setYear(best.year);
  }
}
track.addEventListener("pointerup", endDrag);
track.addEventListener("pointercancel", endDrag);
track.addEventListener("lostpointercapture", endDrag);

function handleYearKey(e) {
  let next = null;
  switch (e.key) {
    case "ArrowRight": case "ArrowUp": next = year + 1; break;
    case "ArrowLeft": case "ArrowDown": next = year - 1; break;
    case "PageUp": stepPhoto(1); break;
    case "PageDown": stepPhoto(-1); break;
    case "Home": next = START; break;
    case "End": next = END; break;
    default: return false;
  }
  stopPlay();
  if (next != null) setYear(next);
  return true;
}
thumb.addEventListener("keydown", (e) => { if (handleYearKey(e)) e.preventDefault(); });
// Arrow keys also work when nothing in particular has focus.
document.addEventListener("keydown", (e) => {
  if (e.defaultPrevented || e.target !== document.body || e.altKey || e.ctrlKey || e.metaKey) return;
  if (handleYearKey(e)) e.preventDefault();
});

// ── Photo: swipe to step between photos; in compare mode, drag the divider ─
let swipe = null;
let dividerDrag = null;
let split = 50;
function setSplit(p) {
  split = clamp(p, 4, 96);
  viewer.style.setProperty("--split", `${split}%`);
  divider.setAttribute("aria-valuenow", Math.round(split));
}
function splitFromX(clientX) {
  const r = viewer.getBoundingClientRect();
  return ((clientX - r.left) / r.width) * 100;
}

viewer.addEventListener("pointerdown", (e) => {
  if (e.button > 0 || !e.isPrimary) return;
  if (comparing) {
    dividerDrag = e.pointerId;
    viewer.setPointerCapture(e.pointerId);
    setSplit(splitFromX(e.clientX));
    e.preventDefault();
    return;
  }
  swipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
});
viewer.addEventListener("pointermove", (e) => {
  if (dividerDrag === e.pointerId) setSplit(splitFromX(e.clientX));
});
viewer.addEventListener("pointerup", (e) => {
  if (dividerDrag === e.pointerId) { dividerDrag = null; return; }
  if (!swipe || swipe.id !== e.pointerId) return;
  const dx = e.clientX - swipe.x;
  const dy = e.clientY - swipe.y;
  swipe = null;
  if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    stopPlay();
    preloadAll();
    stepPhoto(dx < 0 ? 1 : -1); // swipe left = forward in time, like turning a page
  }
});
viewer.addEventListener("pointercancel", () => { swipe = null; dividerDrag = null; });
viewer.addEventListener("lostpointercapture", (e) => { if (dividerDrag === e.pointerId) dividerDrag = null; });

divider.addEventListener("keydown", (e) => {
  const steps = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10 };
  if (e.key in steps) setSplit(split + steps[e.key]);
  else if (e.key === "Home") setSplit(0);
  else if (e.key === "End") setSplit(100);
  else return;
  e.preventDefault();
});

// ── Compare + outline toggles ──────────────────────────────────────────────
let comparing = false;
function setCompare(on) {
  comparing = on;
  compareBtn.setAttribute("aria-pressed", String(on));
  viewer.classList.toggle("is-comparing", on);
  for (const el of [compareEl, divider, leftLabel, rightLabel]) el.hidden = !on;
  if (on) {
    if (compareImg.getAttribute("src") !== latest.src) {
      compareImg.src = latest.src;
      compareImg.alt = altFor(latest);
    }
    rightLabel.textContent = latest.year;
    setSplit(split);
  }
}
compareBtn.addEventListener("click", () => setCompare(!comparing));
outlineBtn.addEventListener("click", () => {
  const on = outlineBtn.getAttribute("aria-pressed") !== "true";
  outlineBtn.setAttribute("aria-pressed", String(on));
  outline.hidden = !on;
});

// ── Play through the years ──────────────────────────────────────────────────
const HOLD_PHOTO_MS = 1100; // pause on years that have a new photo
const HOLD_GAP_MS = 90;     // tick quickly through years without one
let playTimer = 0;
function tick() {
  if (!playing) return;
  if (year >= END) { stopPlay(); return; }
  setYear(year + 1);
  playTimer = setTimeout(tick, frameFor(year).year === year ? HOLD_PHOTO_MS : HOLD_GAP_MS);
}
function startPlay() {
  preloadAll();
  if (year >= END) setYear(START);
  playing = true;
  playBtn.setAttribute("aria-pressed", "true");
  playBtn.setAttribute("aria-label", "Pause");
  playTimer = setTimeout(tick, reducedMotion() ? 300 : 600);
}
function stopPlay() {
  if (!playing) return;
  playing = false;
  clearTimeout(playTimer);
  playBtn.setAttribute("aria-pressed", "false");
  playBtn.setAttribute("aria-label", "Play through the years");
}
playBtn.addEventListener("click", () => (playing ? stopPlay() : startPlay()));
$('[data-action="prev"]').addEventListener("click", () => { stopPlay(); preloadAll(); stepPhoto(-1); });
$('[data-action="next"]').addEventListener("click", () => { stopPlay(); preloadAll(); stepPhoto(1); });
document.addEventListener("visibilitychange", () => { if (document.hidden) stopPlay(); });

// ── Start ──────────────────────────────────────────────────────────────────
setYear(readHash() ?? START);
const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1200));
window.addEventListener("load", () => idle(preloadAll), { once: true });
