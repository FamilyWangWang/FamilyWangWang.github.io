/* Mathematische Intuition – shared frame for the 3D sims of this field (ES module).
   wrap3d(flat, createView, schemTitle) builds the usual stage: 3D bench with hint + reset button, below it the
   schematic (2D view of the flat sim) and the controls. createView(benchEl, flat) must return { sync, bench }.
   schemTitle(state) → { de, zh, en }. */
const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' }
};

export function wrap3d(flat, createView, schemTitle, hintText = STR.view) {
  let view = null, hint, resetBtn, titleEl;
  const labels = () => { hint.textContent = T(typeof hintText === 'function' ? hintText(flat.state) : hintText); titleEl.textContent = T(schemTitle(flat.state)); };
  return {
    get state() { return flat.state; },
    get flat() { return flat; },
    mount(stage, controls, api) {
      stage.classList.add('stage-3d');
      const benchEl = el('div', { class: 'bench' });
      const schem = el('div', { class: 'schematic' });
      titleEl = el('div', { class: 'schematic-title' });
      const schemBody = el('div', { class: 'schematic-body' });
      schem.append(titleEl, schemBody);
      hint = el('div', { class: 'bench-hint' });
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.bench.resetView() });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { labels(); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      window.__bench = view.bench; // debugging aid
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); labels(); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
}

/** Small SVG helpers for the flat sims: s = svgKit(svg) → s.el(tag, attrs), s.txt(x, y, str, size, anchor, fill, weight) */
export function svgKit(svg) {
  const ns = 'http://www.w3.org/2000/svg';
  const mk = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
  const txt = (x, y, str, size = 14, anchor = 'middle', fill = 'var(--text)', weight = 600) => {
    const t = mk('text', { x, y, 'text-anchor': anchor }); t.textContent = str;
    t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:${weight}`; return t;
  };
  return { el: mk, txt };
}

/** A timer that moves state[key] towards state.target (per second: speed) and calls update() each tick. */
export function animator(st, key, speed, update) {
  let timer = null, last = 0;
  return function start(target) {
    st.target = target; last = performance.now();
    if (!timer) timer = setInterval(() => {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      if (st.target == null) { clearInterval(timer); timer = null; return; }
      const d = st.target - st[key], s = (typeof speed === 'function' ? speed() : speed) * dt;
      st[key] = Math.abs(d) <= s ? st.target : st[key] + Math.sign(d) * s;
      if (st[key] === st.target) st.target = null;
      update();
    }, 30);
  };
}
