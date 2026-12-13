// Artifact pop-up. Vanilla ES module. All exhibit text is inserted via textContent.

const SVG_NS = 'http://www.w3.org/2000/svg';
const ICONS = {
  prev: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  close: 'M6 6l12 12M18 6L6 18',
};

function icon(name) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '20');
  svg.setAttribute('height', '20');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'square');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', ICONS[name]);
  svg.appendChild(path);
  return svg;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

const pad = (n) => String(n).padStart(2, '0');

export function createModal(dialogEl, artifacts, { onNavigate } = {}) {
  const list = artifacts;
  let current = null; // artifact object
  let returnFocus = null;
  let lightbox = null;

  const indexOf = (id) => list.findIndex((a) => String(a.id) === String(id));
  const notify = (id) => { if (typeof onNavigate === 'function') onNavigate(id); };

  // ---------- Lightbox ----------
  function ensureLightbox() {
    if (lightbox) return lightbox;
    const dlg = el('dialog', 'lightbox');
    dlg.setAttribute('aria-label', 'Enlarged image');
    const btn = el('button', 'lightbox__close');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Close enlarged image');
    btn.appendChild(icon('close'));
    const img = el('img', 'lightbox__img');
    const cap = el('p', 'lightbox__caption');
    dlg.append(btn, img, cap);
    btn.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    // Keep Esc local to the lightbox.
    dlg.addEventListener('cancel', (e) => e.stopPropagation());
    dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape') e.stopPropagation(); });
    dlg.addEventListener('close', () => { img.removeAttribute('src'); });
    document.body.appendChild(dlg);
    lightbox = { dlg, img, cap, btn };
    return lightbox;
  }

  function openLightbox(fig, opener) {
    const lb = ensureLightbox();
    lb.img.alt = fig.alt || '';
    lb.img.src = fig.full || fig.src;
    lb.cap.textContent = fig.caption || '';
    lb.dlg.addEventListener('close', () => {
      if (opener && opener.isConnected) opener.focus({ preventScroll: true });
    }, { once: true });
    lb.dlg.showModal();
    lb.btn.focus();
  }

  // ---------- Rendering ----------
  function figureEl(fig, { eager, primary }) {
    const figure = el('figure', 'modal__figure' + (primary ? ' modal__figure--primary' : ''));
    const btn = el('button', 'modal__zoom');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Enlarge image: ' + (fig.alt || 'artifact image'));
    const img = document.createElement('img');
    img.src = fig.src;
    img.alt = fig.alt || '';
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    btn.appendChild(img);
    const hint = el('span', 'modal__zoom-hint', 'Enlarge');
    hint.setAttribute('aria-hidden', 'true');
    btn.appendChild(hint);
    btn.addEventListener('click', () => openLightbox(fig, btn));
    figure.appendChild(btn);
    if (fig.caption) figure.appendChild(el('figcaption', 'modal__caption', fig.caption));
    return figure;
  }

  function navButton(kind, label, onClick) {
    const b = el('button', 'modal__iconbtn modal__iconbtn--' + kind);
    b.type = 'button';
    b.setAttribute('aria-label', label);
    b.appendChild(icon(kind));
    b.addEventListener('click', onClick);
    return b;
  }

  function render(a) {
    const idx = indexOf(a.id);
    const prev = idx > 0 ? list[idx - 1] : null;
    const next = idx < list.length - 1 ? list[idx + 1] : null;
    const num = pad(idx + 1);

    const panel = el('div', 'modal__panel');
    panel.setAttribute('role', 'document');

    // Top bar
    const bar = el('div', 'modal__bar');
    const status = el('p', 'modal__status');
    status.append(
      el('span', 'modal__status-count', `Artifact ${num} of ${pad(list.length)}`),
      el('span', 'modal__status-sep', ' · '),
      el('span', 'modal__status-phase', a.phase || '')
    );
    const tools = el('div', 'modal__tools');
    const prevBtn = navButton('prev', prev ? `Previous artifact: ${prev.short}` : 'Previous artifact', () => go(prev));
    const nextBtn = navButton('next', next ? `Next artifact: ${next.short}` : 'Next artifact', () => go(next));
    prevBtn.disabled = !prev;
    nextBtn.disabled = !next;
    const closeBtn = navButton('close', 'Close artifact', close);
    closeBtn.classList.add('modal__iconbtn--close');
    tools.append(prevBtn, nextBtn, closeBtn);
    bar.append(status, tools);

    // Header
    const header = el('header', 'modal__header');
    header.appendChild(el('p', 'modal__number', num)).setAttribute('aria-hidden', 'true');
    const hText = el('div', 'modal__heading');
    const h2 = el('h2', 'modal__title', a.title);
    h2.id = 'modal-title';
    h2.tabIndex = -1;
    hText.appendChild(h2);
    hText.appendChild(el('p', 'modal__maker', a.maker));
    hText.appendChild(el('p', 'modal__date', a.date));
    hText.appendChild(el('p', 'modal__contributor', `Label by ${a.contributor}`));
    header.appendChild(hText);

    panel.append(bar, header);

    // Primary figure or placeholder
    if (a.primary) {
      panel.appendChild(figureEl(a.primary, { eager: true, primary: true }));
    } else {
      const plate = el('div', 'modal__plate');
      plate.appendChild(el('p', 'modal__plate-text', 'Image not yet available'));
      panel.appendChild(plate);
    }

    // Body
    const body = el('div', 'modal__body');
    for (const block of a.body || []) {
      if (block.p != null) body.appendChild(el('p', 'modal__p', block.p));
      else if (block.fig) body.appendChild(figureEl(block.fig, { eager: false, primary: false }));
    }
    panel.appendChild(body);

    // Transition
    if (a.transition) {
      const bq = el('aside', 'modal__transition');
      bq.setAttribute('aria-labelledby', 'modal-transition-label');
      const lab = el('p', 'modal__transition-label', 'Next in the story');
      lab.id = 'modal-transition-label';
      bq.append(lab, el('p', 'modal__transition-text', a.transition));
      panel.appendChild(bq);
    }

    // Connections
    const conns = (a.connections || []).filter((c) => indexOf(c.id) >= 0);
    if (conns.length) {
      const sec = el('section', 'modal__connects');
      const hid = 'modal-connects-label';
      sec.setAttribute('aria-labelledby', hid);
      const h = el('h3', 'modal__section-label', 'Connects to');
      h.id = hid;
      const ul = el('ul', 'modal__chips');
      for (const c of conns) {
        const t = list[indexOf(c.id)];
        const li = el('li', 'modal__chip-item');
        const b = el('button', 'modal__chip');
        b.type = 'button';
        b.append(
          el('span', 'modal__chip-num', pad(indexOf(c.id) + 1)),
          el('span', 'modal__chip-title', t.short),
          el('span', 'modal__chip-note', c.note || '')
        );
        b.addEventListener('click', () => go(t));
        li.appendChild(b);
        ul.appendChild(li);
      }
      sec.append(h, ul);
      panel.appendChild(sec);
    }

    // Footer
    const foot = el('footer', 'modal__footer');
    const cite = el('div', 'modal__cite');
    cite.append(el('h3', 'modal__section-label', 'Citation (MLA)'), el('p', 'modal__citation', a.citation));
    const pn = el('nav', 'modal__pager');
    pn.setAttribute('aria-label', 'Artifact navigation');
    const mk = (t, dir) => {
      if (!t) return el('span', 'modal__pagebtn modal__pagebtn--empty');
      const b = el('button', `modal__pagebtn modal__pagebtn--${dir}`);
      b.type = 'button';
      const small = el('span', 'modal__pagebtn-dir', dir === 'prev' ? 'Previous' : 'Next');
      const strong = el('span', 'modal__pagebtn-title', `${pad(indexOf(t.id) + 1)} ${t.short}`);
      b.append(small, strong);
      b.addEventListener('click', () => go(t));
      return b;
    };
    pn.append(mk(prev, 'prev'), mk(next, 'next'));
    foot.append(cite, pn);
    panel.appendChild(foot);

    dialogEl.replaceChildren(panel);
    dialogEl.setAttribute('aria-labelledby', 'modal-title');
    return { panel, h2 };
  }

  function show(a) {
    current = a;
    const { panel, h2 } = render(a);
    panel.scrollTop = 0;
    dialogEl.scrollTop = 0;
    h2.focus({ preventScroll: true });
  }

  // ---------- Public ----------
  function go(target) {
    if (!target) return;
    notify(target.id);
    show(target);
  }

  function open(id, { focusReturn } = {}) {
    const a = list[indexOf(id)];
    if (!a) return;
    if (dialogEl.open) {
      if (focusReturn) returnFocus = focusReturn;
      show(a);
      return;
    }
    returnFocus = focusReturn || (document.activeElement !== document.body ? document.activeElement : null);
    document.documentElement.classList.add('modal-open');
    show(a);
    dialogEl.showModal();
    const h = dialogEl.querySelector('#modal-title');
    if (h) h.focus({ preventScroll: true });
  }

  function close() {
    if (dialogEl.open) dialogEl.close();
  }

  dialogEl.addEventListener('close', () => {
    document.documentElement.classList.remove('modal-open');
    current = null;
    dialogEl.replaceChildren();
    const r = returnFocus;
    returnFocus = null;
    if (r && r.isConnected && typeof r.focus === 'function') r.focus({ preventScroll: true });
    notify(null);
  });

  dialogEl.addEventListener('click', (e) => {
    if (e.target === dialogEl) close();
  });

  dialogEl.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (!current) return;
    const idx = indexOf(current.id);
    const target = list[idx + (e.key === 'ArrowRight' ? 1 : -1)];
    if (!target) return;
    e.preventDefault();
    go(target);
  });

  return {
    open,
    close,
    isOpen: () => dialogEl.open,
    currentId: () => (current ? current.id : null),
  };
}
