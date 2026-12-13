import { SITE, ARTIFACTS, WORKS_CITED } from "./data.js";

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

function renderFooter() {
  const f = document.querySelector('[data-slot="footer"]');
  if (f) f.textContent = `${SITE.course} · ${SITE.authors.join(", ")}`;
}

const pad = (n) => String(n).padStart(2, "0");

/* ---------- Index of Objects ---------- */
function card(a, lead) {
  const link = el("a", "obj" + (lead ? " obj--lead" : ""));
  link.href = `index.html#artifact-${a.id}`;
  const fig = el("div", "obj__thumb");
  if (a.primary && a.primary.src) {
    const img = el("img");
    img.src = a.primary.src;
    img.alt = a.primary.alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    fig.append(img);
  } else {
    fig.classList.add("obj__thumb--empty");
    fig.append(el("span", null, "Image not yet available"));
  }
  const body = el("div", "obj__body");
  body.append(el("span", "obj__num", pad(a.id)));
  const meta = el("p", "obj__meta");
  meta.append(el("span", null, a.yearLabel), el("span", "obj__phase", a.phase));
  body.append(meta, el("h3", "obj__title", a.short), el("p", "obj__maker", a.maker),
    el("p", "obj__label", `Label by ${a.contributor}`));
  link.append(fig, body);
  return link;
}

function renderIndex() {
  const root = document.querySelector('[data-slot="catalog"]');
  if (!root) return;
  const phases = [];
  ARTIFACTS.forEach((a) => {
    let g = phases.find((p) => p.name === a.phase);
    if (!g) phases.push((g = { name: a.phase, items: [] }));
    g.items.push(a);
  });
  let first = true;
  phases.forEach((g, i) => {
    const sec = el("section", "phase");
    const h = el("h2", "phase__name");
    h.append(el("span", "phase__idx", pad(i + 1)), document.createTextNode(g.name));
    sec.append(h);
    const list = el("div", "phase__items");
    g.items.forEach((a) => { list.append(card(a, first)); first = false; });
    sec.append(list);
    root.append(sec);
  });
}

/* ---------- Works Cited ---------- */
const URL_RE = /(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:edu|org|com|gov|net)\/[^\s]*/gi;

function renderCitation(text) {
  const li = el("li", "cited__item");
  let last = 0;
  for (const m of text.matchAll(URL_RE)) {
    let url = m[0];
    while (/[.,;:)]$/.test(url)) url = url.slice(0, -1);
    li.append(document.createTextNode(text.slice(last, m.index)));
    const a = el("a", null, url);
    a.href = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    a.rel = "noopener";
    li.append(a);
    last = m.index + url.length;
  }
  li.append(document.createTextNode(text.slice(last)));
  return li;
}

function renderCited() {
  const ol = document.querySelector('[data-slot="works-cited"]');
  if (ol) WORKS_CITED.forEach((t) => ol.append(renderCitation(t)));
  const box = document.querySelector('[data-slot="credits"]');
  if (!box) return;
  ARTIFACTS.forEach((a) => {
    const caps = [];
    if (a.primary && a.primary.caption) caps.push(a.primary.caption);
    (a.body || []).forEach((b) => { if (b.fig && b.fig.caption) caps.push(b.fig.caption); });
    if (!caps.length) return;
    const g = el("div", "credits__group");
    g.append(el("h3", "credits__title", `${pad(a.id)} · ${a.short}`));
    const ul = el("ul", "credits__list");
    caps.forEach((c) => ul.append(el("li", null, c)));
    g.append(ul);
    box.append(g);
  });
}

renderFooter();
renderIndex();
renderCited();
