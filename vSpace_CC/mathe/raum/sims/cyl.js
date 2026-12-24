/* Raumgeometrie – Zylinder abwickeln / 圆柱的展开 / unrolling a cylinder.
   A card cylinder with radius r (1…3 cm, steps of 0.5) and height h (1…8 cm). unroll t = 0 is the closed cylinder,
   t = 1 its net: the lateral surface (Mantel) as a rectangle 2πr × h standing upright, the two circles hinged on its
   top and bottom edge. M = 2πr · h, G = πr², O = 2G + M, V = G · h.
   This file holds the logic, the controls and the 2D net (SVG); sims/cyl3d.js renders 3D.

   apply(cfg) keys: r, h, t (0…1), info (bool: show the formulas), reset (clears seen), locked (any of 'r', 'h', 'unroll')
   state: r, h, t, target (running animation), info, seen ('unrolled', 'dims|r|h'), res { M, G, O, V, u (2πr) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const STR = {
    r: { de: 'Radius r', zh: '半径 r', en: 'Radius r' },
    h: { de: 'Höhe h', zh: '高 h', en: 'Height h' },
    t: { de: 'Abwickeln', zh: '展开', en: 'Unroll' },
    open: { de: '▶ Abwickeln', zh: '▶ 展开', en: '▶ Unroll' },
    close: { de: '◀ Aufrollen', zh: '◀ 卷起来', en: '◀ Roll up' },
    l1: { de: 'Mantel M = 2πr · h = {u} cm · {h} cm ≈ {M} cm² · Kreis G = πr² ≈ {G} cm²', zh: '侧面 M = 2πr · h = {u} cm × {h} cm ≈ {M} cm² · 圆 G = πr² ≈ {G} cm²', en: 'Lateral surface M = 2πr · h = {u} cm · {h} cm ≈ {M} cm² · circle G = πr² ≈ {G} cm²' },
    l2: { de: 'Oberfläche O = 2G + M ≈ {O} cm² · Volumen V = G · h ≈ {V} cm³', zh: '表面积 O = 2G + M ≈ {O} cm² · 体积 V = G · h ≈ {V} cm³', en: 'Surface area S = 2G + M ≈ {O} cm² · volume V = G · h ≈ {V} cm³' },
    hint: { de: 'Wickle den Zylinder ab, dann siehst du seine Flächen.', zh: '把圆柱展开，就能看到它的各个面。', en: 'Unroll the cylinder to see its faces.' }
  };

  window.Sims = window.Sims || {};
  window.Sims.cyl = function (init) {
    const st = Object.assign({ r: 2, h: 5, t: 0, target: null, info: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, btn, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const { r, h } = st, u = 2 * Math.PI * r, G = Math.PI * r * r, M = u * h;
      st.res = { u, G, M, O: 2 * G + M, V: G * h };
      if (st.t >= 0.999) see('unrolled');
      see(`dims|${r}|${h}`);
    }
    function animate(target) {
      if (locked('unroll')) return;
      st.target = target; last = performance.now();
      if (!timer) timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (st.target == null) { clearInterval(timer); timer = null; return; }
        const d = st.target - st.t, s = 0.6 * dt;
        st.t = Math.abs(d) <= s ? st.target : st.t + Math.sign(d) * s;
        if (st.t === st.target) st.target = null;
        update();
      }, 30);
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cyl-svg');
      stage.append(svg);
      ctl.r = Controls.slider({ label: () => T(STR.r), min: 1, max: 3, step: 0.5, value: st.r, format: v => `${N_(v, 1)} cm`, onChange: v => { if (locked('r')) return; st.r = v; update(); } });
      ctl.h = Controls.slider({ label: () => T(STR.h), min: 1, max: 8, step: 1, value: st.h, format: v => `${v} cm`, onChange: v => { if (locked('h')) return; st.h = v; update(); } });
      ctl.t = Controls.slider({ label: () => T(STR.t), min: 0, max: 100, step: 1, value: 0, format: v => `${Math.round(v)} %`, onChange: v => { if (locked('unroll')) return; st.target = null; st.t = v / 100; update(); } });
      btn = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => animate(st.t > 0.5 ? 0 : 1) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.r.el, ctl.h.el), el('div', { class: 'lens-ctl' }, ctl.t.el, btn), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 13, anchor = 'middle', fill = 'var(--text)') => { const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str; t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:600`; };
      svg.innerHTML = '';
      const { r, h } = st, k = 12, W = 2 * Math.PI * 3 * k + 130, H = (8 + 12) * k + 30;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const rw = 2 * Math.PI * r * k, x0 = (W - rw) / 2, y0 = 15 + 2 * r * k;
      S_('rect', { x: x0, y: y0, width: rw, height: h * k, style: 'fill:#e9c46a;stroke:#24302c;stroke-width:1.5' });
      S_('circle', { cx: W / 2, cy: y0 - r * k, r: r * k, style: 'fill:#7fb3d5;stroke:#24302c;stroke-width:1.5' });
      S_('circle', { cx: W / 2, cy: y0 + h * k + r * k, r: r * k, style: 'fill:#7fb3d5;stroke:#24302c;stroke-width:1.5' });
      txt(W / 2, y0 + h * k / 2 + 5, `2πr ≈ ${N_(st.res.u, 2)} cm`, 13, 'middle', '#3a2d10');
      txt(x0 + rw + 6, y0 + h * k / 2 + 5, `h = ${h} cm`, 13, 'start', 'var(--muted)');
    }

    function update() {
      compute();
      ctl.r.set(st.r); ctl.r.disable(locked('r') || st.target != null);
      ctl.h.set(st.h); ctl.h.disable(locked('h') || st.target != null);
      ctl.t.set(Math.round(st.t * 100)); ctl.t.disable(locked('unroll'));
      btn.textContent = st.t > 0.5 ? T(STR.close) : T(STR.open); btn.disabled = locked('unroll');
      const r = st.res, f = s => s.replace('{u}', N_(r.u, 2)).replace('{h}', st.h).replace('{M}', N_(r.M, 2)).replace('{G}', N_(r.G, 2)).replace('{O}', N_(r.O, 2)).replace('{V}', N_(r.V, 2));
      readout.innerHTML = '';
      if (st.info || st.seen.includes('unrolled')) readout.append(el('div', { text: f(T(STR.l1)) }), el('div', { text: f(T(STR.l2)) }));
      else readout.append(el('div', { text: T(STR.hint) }));
      svg.style.display = st.info || st.t >= 0.999 || st.seen.includes('unrolled') ? '' : 'none';
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['r', 'h', 'info'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('t' in cfg) { st.t = cfg.t; st.target = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      unroll() { animate(1); }, rollUp() { animate(0); },
      finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
