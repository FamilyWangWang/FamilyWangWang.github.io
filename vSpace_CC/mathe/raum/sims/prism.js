/* Raumgeometrie – Prismen / 棱柱 / prisms.
   An upright prism whose base is a right triangle with legs a = 3 cm, b = 4 cm (hypotenuse c = 5 cm), height h (1…8 cm).
   G = a·b/2 = 6 cm², V = G·h, lateral area M = (a + b + c)·h, surface area O = 2G + M.
   mode 'build': triangular slices 1 cm thick are stacked (one slice = G · 1 cm = 6 cm³) inside the glass outline.
   mode 'net'  : unfold t = 0 closed … 1 flat: the side faces turn about their upright edges into one strip
                 (a + b + c) × h, the two triangles swing out from the front face.
   This file holds the logic, the controls and the 2D net (SVG); sims/prism3d.js renders 3D.

   apply(cfg) keys: mode, h, layers, t, reset (clears seen), locked (any of 'h', 'layer', 'unfold')
   state: mode, h, layers, t, target, seen ('full', 'unfolded'), res { G, V, M, O, u } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 0) => I18N.num(x, d);
  const A = 3, B = 4, C = 5;
  const STR = {
    h: { de: 'Höhe h', zh: '高 h', en: 'Height h' },
    layer: { de: '＋ Scheibe legen', zh: '＋ 放一片', en: '＋ Add a slice' },
    clear: { de: 'Ausräumen', zh: '清空', en: 'Clear out' },
    t: { de: 'Aufklappen', zh: '展开', en: 'Unfold' },
    open: { de: '◀ Aufklappen', zh: '◀ 展开', en: '◀ Unfold' }, close: { de: '▶ Zuklappen', zh: '▶ 合上', en: '▶ Close' },
    build: { de: 'Scheiben: {k} von {h} · Volumen bisher {v} cm³', zh: '已放 {k} 片，共 {h} 片 · 目前体积 {v} cm³', en: 'Slices: {k} of {h} · volume so far {v} cm³' },
    full: { de: ' · voll: V = G · h = 6 cm² · {h} cm = {V} cm³', zh: ' · 满了：V = G · h = 6 cm² × {h} cm = {V} cm³', en: ' · full: V = G · h = 6 cm² · {h} cm = {V} cm³' },
    net: { de: 'Mantel M = (3 + 4 + 5) cm · {h} cm = {M} cm² · O = 2 · 6 cm² + {M} cm² = {O} cm²', zh: '侧面积 M = (3 + 4 + 5) cm × {h} cm = {M} cm² · O = 2 × 6 cm² + {M} cm² = {O} cm²', en: 'Lateral area M = (3 + 4 + 5) cm · {h} cm = {M} cm² · S = 2 · 6 cm² + {M} cm² = {O} cm²' },
    netHint: { de: 'Klappe das Prisma ganz auf.', zh: '把棱柱完全展开。', en: 'Unfold the prism completely.' }
  };

  window.Sims = window.Sims || {};
  window.Sims.prism = function (init) {
    const st = Object.assign({ mode: 'build', h: 6, layers: 0, t: 0, target: null, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, btnLayer, btnClear, btnFold, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const G = A * B / 2;
      if (st.layers > st.h) st.layers = st.h;
      st.res = { G, V: G * st.h, M: (A + B + C) * st.h, O: 2 * G + (A + B + C) * st.h, u: A + B + C };
      if (st.mode === 'build' && st.layers === st.h) see('full');
      if (st.mode === 'net' && st.t >= 0.999) see('unfolded');
    }
    function animate(target) {
      if (locked('unfold')) return;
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
      svg.setAttribute('class', 'prism-svg');
      stage.append(svg);
      ctl.h = Controls.stepper({ label: () => T(STR.h) + ' (cm)', min: 1, max: 8, value: st.h, onChange: v => { if (locked('h')) return; st.h = v; st.layers = 0; update(); } });
      btnLayer = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (locked('layer') || st.layers >= st.h) return; st.layers++; update(); } });
      btnClear = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('layer')) return; st.layers = 0; update(); } });
      ctl.t = Controls.slider({ label: () => T(STR.t), min: 0, max: 100, step: 1, value: 0, format: v => `${Math.round(v)} %`, onChange: v => { if (locked('unfold')) return; st.target = null; st.t = v / 100; update(); } });
      btnFold = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => animate(st.t > 0.5 ? 0 : 1) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.h.el, btnLayer, btnClear, ctl.t.el, btnFold), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, size = 12) => { const t = S_('text', { x, y, 'text-anchor': 'middle' }); t.textContent = s; t.style.cssText = `font-size:${size}px;fill:#1d2724;font-family:var(--font);font-weight:600`; };
      svg.innerHTML = '';
      const k = 14, h = st.h, W = (A + B + C) * k + 40, H = (h + 2 * B) * k + 20;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const x0 = 20, y0 = 10 + B * k;
      // strip of side faces 3 | 5 | 4 (front, hypotenuse, back)
      [[A, '#8ab17d'], [C, '#7fb3d5'], [B, '#e9c46a']].reduce((x, [w, col]) => { S_('rect', { x, y: y0, width: w * k, height: h * k, style: `fill:${col};stroke:#24302c;stroke-width:1.5` }); txt(x + w * k / 2, y0 + h * k / 2 + 4, `${w}·${h}`); return x + w * k; }, x0);
      // triangles on the front face (legs a along the edge, b away from it)
      S_('polygon', { points: `${x0},${y0} ${x0 + A * k},${y0} ${x0},${y0 - B * k}`, style: 'fill:#f08a6c;stroke:#24302c;stroke-width:1.5' });
      S_('polygon', { points: `${x0},${y0 + h * k} ${x0 + A * k},${y0 + h * k} ${x0},${y0 + h * k + B * k}`, style: 'fill:#f08a6c;stroke:#24302c;stroke-width:1.5' });
    }

    function update() {
      compute();
      const m = st.mode, r = st.res;
      ctl.h.set(st.h); ctl.h.disable(locked('h') || st.target != null);
      btnLayer.textContent = T(STR.layer); btnLayer.style.display = m === 'build' ? '' : 'none'; btnLayer.disabled = locked('layer') || st.layers >= st.h;
      btnClear.textContent = T(STR.clear); btnClear.hidden = m !== 'build' || !st.layers || locked('layer');
      ctl.t.set(Math.round(st.t * 100)); ctl.t.disable(locked('unfold')); ctl.t.el.style.display = m === 'net' ? '' : 'none';
      btnFold.textContent = st.t > 0.5 ? T(STR.close) : T(STR.open); btnFold.style.display = m === 'net' ? '' : 'none'; btnFold.disabled = locked('unfold');
      if (m === 'build') readout.textContent = T(STR.build).replace('{k}', st.layers).replace('{h}', st.h).replace('{v}', N_(st.layers * r.G)) + (st.layers === st.h ? T(STR.full).replace('{h}', st.h).replace('{V}', N_(r.V)) : '');
      else readout.textContent = st.t >= 0.999 ? T(STR.net).replace(/\{h\}/g, st.h).replace(/\{M\}/g, N_(r.M)).replace('{O}', N_(r.O)) : T(STR.netHint);
      svg.style.display = m === 'net' && st.t >= 0.999 ? '' : 'none';
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      A, B, C,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['mode', 'h', 'layers'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('t' in cfg) { st.t = cfg.t; st.target = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      addLayer() { btnLayer.click(); }, unfold() { animate(1); }, toggle() { animate(st.t > 0.5 ? 0 : 1); },
      finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
