// Draggable horizontal timeline.
// createTimeline(root, opts) → { setYear, goToArtifact, year, currentArtifact }
//
// opts: { start, end, artifacts, ticks,
//         onYear(yearInt), onMarker(artifact|null), onActivate(artifactId) }

const SNAP_RADIUS = 1.5;      // years: release within this distance of a marker → snap to it
const TWEEN_MS = 380;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const pad2 = (n) => String(n).padStart(2, "0");

export function createTimeline(root, opts) {
  const { start, end, artifacts, ticks = [], onYear = () => {}, onMarker = () => {}, onActivate = () => {} } = opts;
  const span = end - start;
  const track = root.querySelector(".timeline__track");
  const dot = root.querySelector(".timeline__dot");
  const dotLabel = root.querySelector(".timeline__dot-label");
  const sorted = [...artifacts].sort((a, b) => a.year - b.year);

  let year = start;          // continuous value while dragging
  let shownYear = null;      // last integer year reported
  let current = undefined;   // artifact under the dot (or null)
  let tween = 0;
  let targetYear = start;   // where the dot is heading (differs from `year` mid-animation)

  const pct = (y) => ((y - start) / span) * 100;

  // ── Render decades, ticks, markers ────────────────────────────────────────
  const decades = root.querySelector(".timeline__decades");
  for (let y = Math.ceil(start / 10) * 10; y <= end; y += 10) {
    const li = document.createElement("li");
    li.className = "timeline__decade";
    li.style.left = `${pct(y)}%`;
    li.textContent = `${y}`;
    decades.append(li);
  }

  const tickList = root.querySelector(".timeline__ticks");
  for (const t of ticks) {
    const li = document.createElement("li");
    li.className = "timeline__tick" + (t.epilogue ? " timeline__tick--epilogue" : "");
    li.style.left = `${pct(t.year)}%`;
    const s = document.createElement("span");
    s.textContent = `${t.year} · ${t.label}`;
    li.append(s);
    tickList.append(li);
  }

  const markerList = root.querySelector(".timeline__markers");
  const markerEls = new Map();
  let prevYear = -Infinity;
  for (const a of sorted) {
    const li = document.createElement("li");
    // Markers this close would overlap on the rail; drop the later one below it.
    li.className = "timeline__marker" + (a.year - prevYear < 3 ? " timeline__marker--low" : "");
    prevYear = a.year;
    li.style.left = `${pct(a.year)}%`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "timeline__marker-btn";
    btn.dataset.id = a.id;
    btn.setAttribute("aria-label", `Artifact ${a.id}, ${a.yearLabel}: ${a.short}. Open`);
    const num = document.createElement("span");
    num.className = "timeline__marker-num";
    num.textContent = pad2(a.id);
    const label = document.createElement("span");
    label.className = "timeline__marker-label";
    label.textContent = a.short;
    btn.append(num, label);
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      goToArtifact(a.id);
      onActivate(a.id);
    });
    // Don't let a press on a marker start a rail drag.
    btn.addEventListener("pointerdown", (e) => e.stopPropagation());
    li.append(btn);
    markerList.append(li);
    markerEls.set(a.id, li);
  }

  // ── Core state update ────────────────────────────────────────────────────
  function render(y) {
    year = clamp(y, start, end);
    track.style.setProperty("--pos", ((year - start) / span).toFixed(5));
    const yi = Math.round(year);
    if (yi !== shownYear) {
      shownYear = yi;
      dotLabel.textContent = yi;
      dot.setAttribute("aria-valuenow", yi);
      const a = sorted.find((x) => x.year === yi) || null;
      dot.setAttribute("aria-valuetext", a ? `${yi}, Artifact ${a.id}: ${a.short}` : `${yi}`);
      onYear(yi);
      if (a !== current) {
        if (current) markerEls.get(current.id)?.classList.remove("is-current");
        if (a) markerEls.get(a.id)?.classList.add("is-current");
        current = a;
        onMarker(a);
      }
    }
  }

  function setYear(target, { animate = true } = {}) {
    cancelAnimationFrame(tween);
    target = clamp(target, start, end);
    targetYear = target;
    if (!animate || reducedMotion() || Math.abs(target - year) < 0.01) return render(target);
    const from = year;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / TWEEN_MS);
      const e = 1 - Math.pow(1 - t, 3); // easeOutCubic
      render(from + (target - from) * e);
      if (t < 1) tween = requestAnimationFrame(step);
    };
    tween = requestAnimationFrame(step);
  }

  function goToArtifact(id, o) {
    const a = sorted.find((x) => x.id === Number(id));
    if (a) setYear(a.year, o);
  }

  function snapTarget(y) {
    let best = null;
    for (const a of sorted) {
      const d = Math.abs(a.year - y);
      if (d <= SNAP_RADIUS && (!best || d < Math.abs(best.year - y))) best = a;
    }
    return best ? best.year : Math.round(y);
  }

  // ── Pointer dragging (mouse / touch / pen) ───────────────────────────────
  let dragging = false;
  const yearFromX = (clientX) => {
    const r = track.getBoundingClientRect();
    return start + clamp((clientX - r.left) / r.width, 0, 1) * span;
  };

  function onDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    dragging = true;
    cancelAnimationFrame(tween);
    track.setPointerCapture(e.pointerId);
    document.body.classList.add("is-dragging");
    dot.focus({ preventScroll: true });
    // Pressing on the rail (not the dot) jumps there smoothly.
    if (e.target === dot || dot.contains(e.target)) render(year);
    else setYear(yearFromX(e.clientX));
    e.preventDefault();
  }
  function onMove(e) {
    if (!dragging) return;
    cancelAnimationFrame(tween);
    targetYear = yearFromX(e.clientX);
    render(targetYear);
  }
  function onUp(e) {
    if (!dragging) return;
    dragging = false;
    document.body.classList.remove("is-dragging");
    if (track.hasPointerCapture?.(e.pointerId)) track.releasePointerCapture(e.pointerId);
    setYear(snapTarget(year));
  }
  track.addEventListener("pointerdown", onDown);
  track.addEventListener("pointermove", onMove);
  track.addEventListener("pointerup", onUp);
  track.addEventListener("pointercancel", onUp);
  track.addEventListener("lostpointercapture", onUp);

  // ── Keyboard (slider pattern) ─────────────────────────────────────────────
  dot.addEventListener("keydown", (e) => {
    const yi = Math.round(targetYear);
    let next = null;
    switch (e.key) {
      case "ArrowRight": case "ArrowUp": next = yi + 1; break;
      case "ArrowLeft": case "ArrowDown": next = yi - 1; break;
      case "PageUp": next = (sorted.find((a) => a.year > yi) || { year: end }).year; break;
      case "PageDown": next = ([...sorted].reverse().find((a) => a.year < yi) || { year: start }).year; break;
      case "Home": next = start; break;
      case "End": next = end; break;
      case "Enter": case " ":
        if (current) { e.preventDefault(); onActivate(current.id); }
        return;
      default: return;
    }
    e.preventDefault();
    setYear(next, { animate: e.key.startsWith("Page") || e.key === "Home" || e.key === "End" });
  });

  render(start);

  return {
    setYear,
    goToArtifact,
    year: () => Math.round(year),
    currentArtifact: () => current,
  };
}
