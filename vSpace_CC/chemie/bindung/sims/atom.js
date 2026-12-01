/* Atombau und Bindung – Atombau / 原子结构 / atomic structure (shell model, Z = 1…20).
   Element data and the shell rule from chemie/shared/elements.js (window.CHEM). The 2D panel draws the shell
   diagram and a small periodic table (main groups I–VIII, periods 1–4) whose cells can be clicked.
   This file holds the logic, the controls and the 2D drawing; sims/atom3d.js renders 3D.

   apply(cfg) keys: z, reset (clears seen), locked (any of 'z')
   state: z, seen ('el|11' …), res { el, conf, valence } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const STR = {
    z: { de: 'Ordnungszahl Z', zh: '原子序数 Z', en: 'Atomic number Z' },
    read: { de: '{name} {sym}: {p} Protonen, {n} Neutronen, {e} Elektronen · Schalen {conf} · {v} Außenelektronen · Hauptgruppe {g}, Periode {per}',
            zh: '{name} {sym}：{p} 个质子，{n} 个中子，{e} 个电子 · 电子层 {conf} · 最外层 {v} 个电子 · 第 {g} 主族，第 {per} 周期',
            en: '{name} {sym}: {p} protons, {n} neutrons, {e} electrons · shells {conf} · {v} outer electrons · main group {g}, period {per}' },
    pse: { de: 'Ausschnitt aus dem Periodensystem (anklicken)', zh: '元素周期表的一部分（可以点击）', en: 'Part of the periodic table (click)' }
  };

  window.Sims = window.Sims || {};
  window.Sims.atom = function (init) {
    const st = Object.assign({ z: 6, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const C = () => window.CHEM;

    function compute() {
      const E = C().E[st.z], conf = C().shells(st.z);
      st.res = { el: E, conf, valence: conf[conf.length - 1] };
      see('el|' + st.z);
    }
    function setZ(z) { if (locked('z')) return; st.z = Math.max(1, Math.min(20, z)); update(); }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'atom-svg'); svg.setAttribute('viewBox', '0 0 480 186');
      stage.append(svg);
      ctl.z = Controls.stepper({ label: () => T(STR.z), min: 1, max: 20, value: st.z, onChange: v => setZ(v) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.z.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs, parent = svg) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
      const txt = (x, y, s, css, parent) => { const t = S_('text', { x, y, 'text-anchor': 'middle' }, parent); t.textContent = s; t.style.cssText = css; return t; };
      svg.innerHTML = '';
      const r = st.res, cx = 80, cy = 86;
      // shell diagram
      r.conf.forEach((k, i) => {
        const R = 22 + i * 17;
        S_('circle', { cx, cy, r: R, style: 'fill:none;stroke:#8a958f;stroke-width:1.2' });
        for (let j = 0; j < k; j++) { const a = -Math.PI / 2 + 2 * Math.PI * j / k; S_('circle', { cx: cx + R * Math.cos(a), cy: cy + R * Math.sin(a), r: 3.6, style: 'fill:#2f6fd6' }); }
        txt(cx + R * Math.cos(-2.4) - 2, cy + R * Math.sin(-2.4) - 3, C().SHELL[i], 'font-size:10px;fill:#55615c;font-family:var(--mono)');
      });
      S_('circle', { cx, cy, r: 12, style: 'fill:#d8392c' });
      txt(cx, cy + 4, st.z + '+', 'font-size:11px;font-weight:700;fill:#fff;font-family:var(--font)');
      // periodic table excerpt
      const x0 = 172, y0 = 22, w = 37, h = 36;
      txt(x0 + 4 * w, 12, T(STR.pse), 'font-size:10px;fill:#55615c;font-family:var(--mono)');
      for (let g = 1; g <= 8; g++) txt(x0 + (g - 0.5) * w, y0 + 4 * h + 13, C().ROMAN[g], 'font-size:10px;fill:#55615c;font-family:var(--mono)');
      C().E.forEach(E => {
        if (!E) return;
        const x = x0 + (E.group - 1) * w, y = y0 + (E.period - 1) * h, on = E.z === st.z;
        const g = S_('g', { class: 'pse-cell', 'data-z': E.z, style: locked('z') ? '' : 'cursor:pointer' });
        S_('rect', { x: x + 1, y: y + 1, width: w - 2, height: h - 2, rx: 3, style: `fill:${on ? '#2f6fd6' : E.group === 8 ? '#eae4f6' : '#f6f2ea'};stroke:#b9b2a4` }, g);
        txt(x + w / 2, y + 12, String(E.z), `font-size:9px;fill:${on ? '#dfe8ff' : '#7b857f'};font-family:var(--mono)`, g);
        txt(x + w / 2, y + 28, E.sym, `font-size:14px;font-weight:700;fill:${on ? '#fff' : '#1d2724'};font-family:var(--font)`, g);
        g.addEventListener('click', () => setZ(E.z));
      });
    }

    function update() {
      compute();
      const r = st.res, E = r.el;
      ctl.z.set(st.z); ctl.z.disable(locked('z'));
      readout.textContent = T(STR.read).replace('{name}', T(E.name)).replace('{sym}', E.sym).replace('{p}', st.z).replace('{n}', E.n).replace('{e}', st.z)
        .replace('{conf}', r.conf.map((k, i) => C().SHELL[i] + k).join(' ')).replace('{v}', r.valence).replace('{g}', C().ROMAN[E.group]).replace('{per}', E.period);
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('z' in cfg) st.z = cfg.z;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { ctl.z.relabel(); update(); }
    };
  };
})();
