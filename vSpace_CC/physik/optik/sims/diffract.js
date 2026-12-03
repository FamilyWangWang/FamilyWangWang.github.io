/* Optik – diffraction and interference of laser light (wave optics).
   A laser (λ = 650 nm red, 532 nm green, 405 nm violet; in 'grating' also a white lamp) shines through
     'single'  : a single slit of width b = 0.1 or 0.2 mm          I ∝ sinc²(π b sinθ / λ)
     'double'  : a double slit, slit distance g = 0.25 or 0.5 mm, each slit 0.06 mm wide
                 I ∝ cos²(π g sinθ / λ) · sinc²(π s sinθ / λ)
     'grating' : a grating with 100, 300 or 600 lines per mm (g = 1 mm / lines); maxima at g sinθ = kλ, drawn as
                 narrow lines (about 100 illuminated slits).
   on a screen at the distance a = 1 or 2 m. Screen position x = a · tanθ. A movable cursor on the screen measures x.
   Results for the lessons (small-angle values from the exact formulas):
     single, 650 nm, b = 0.2 mm, a = 2 m: 1st minimum at x = 6.5 mm; b = 0.1 mm: 13.0 mm; 532 nm, b = 0.2 mm: 5.3 mm.
     double, 650 nm, g = 0.5 mm, a = 2 m: fringe spacing 2.6 mm, 3rd maximum at 7.8 mm; g = 0.25 mm: 15.6 mm.
     grating 300/mm, a = 1 m: 1st order at 198.8 mm (650 nm), 161.7 mm (532 nm), 122.4 mm (405 nm).
   This file holds the physics, the controls and the 2D view (intensity graph); sims/diffract3d.js renders 3D.

   apply(cfg) keys: mode, modes, lam (405|532|650|'white'), lams (allowed list), b (mm), g (mm), lines, a (m), cur (mm),
                    records, cols, reset, locked (any of 'mode','lam','b','g','lines','a','cur','record')
   state.res = { xMin1 (single), dx (double), xk: [x of orders 1..3] (grating), span (mm, half width of the view) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T_ = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const S_W = 0.06, NSLIT = 100;

  const STR = {
    mode:   { de: 'Hindernis', zh: '障碍物', en: 'Obstacle' },
    single: { de: 'Einzelspalt', zh: '单缝', en: 'Single slit' },
    double: { de: 'Doppelspalt', zh: '双缝', en: 'Double slit' },
    grating:{ de: 'Gitter', zh: '光栅', en: 'Grating' },
    lam:    { de: 'Lichtquelle', zh: '光源', en: 'Light source' },
    white:  { de: 'weißes Licht', zh: '白光', en: 'white light' },
    b:      { de: 'Spaltbreite b', zh: '缝宽 b', en: 'Slit width b' },
    g:      { de: 'Spaltabstand g', zh: '双缝间距 g', en: 'Slit distance g' },
    lines:  { de: 'Striche pro mm', zh: '每毫米刻线数', en: 'Lines per mm' },
    a:      { de: 'Abstand zum Schirm a', zh: '到光屏的距离 a', en: 'Distance to the screen a' },
    cur:    { de: 'Messmarke auf dem Schirm', zh: '光屏上的测量标记', en: 'Measuring mark on the screen' },
    screen: { de: 'Helligkeit auf dem Schirm', zh: '光屏上的亮度', en: 'Brightness on the screen' },
    record: { de: 'Messmarke eintragen', zh: '记录标记位置', en: 'Record the mark' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    hint:   { de: 'Im 3D-Bild: Messmarke auf dem Schirm ziehen · Schirm anklicken: Abstand 1 m / 2 m. Feineinstellung: Schieberegler anklicken und die Pfeiltasten benutzen.', zh: '在 3D 画面中：在光屏上拖动测量标记 · 点击光屏：距离 1 m / 2 m。微调：点击滑块后用方向键。', en: 'In the 3D view: drag the measuring mark on the screen · click the screen: distance 1 m / 2 m. Fine adjustment: click the slider and use the arrow keys.' }
  };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  /** wavelength (nm) → CSS rgb */
  function lamRGB(l) {
    let r = 0, g = 0, b = 0;
    if (l < 440) { r = -(l - 440) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = -(l - 510) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = -(l - 645) / 65; } else { r = 1; }
    const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
    return [r * f, g * f, b * f];
  }
  const sinc2 = u => (Math.abs(u) < 1e-9 ? 1 : (Math.sin(u) / u) ** 2);

  window.Sims = window.Sims || {};
  window.Sims.diffract = function (init) {
    const st = Object.assign({ mode: 'single', modes: ['single', 'double', 'grating'], lam: 650, lams: [650, 532, 405], b: 0.2, g: 0.5, lines: 300, a: 2,
      cur: 0, records: [], cols: null, locked: [] }, init);
    let api, svg, ctl = {}, readout, tableBox, recBtn, clrBtn, hint;
    const locked = k => st.locked.includes(k);

    const span = () => st.mode === 'grating' ? 600 : 40;        // mm, half width of the screen view
    const step = () => st.mode === 'grating' ? 1 : 0.1;

    /** relative intensity (0…1) at screen position x (mm) for wavelength l (nm) */
    function intensity(x, l) {
      const s = x / Math.hypot(x, st.a * 1000), lam = l * 1e-6;   // mm
      if (st.mode === 'single') return sinc2(Math.PI * st.b * s / lam);
      if (st.mode === 'double') return Math.cos(Math.PI * st.g * s / lam) ** 2 * sinc2(Math.PI * S_W * s / lam);
      const g = 1 / st.lines, phi = Math.PI * g * s / lam;
      const den = NSLIT * Math.sin(phi);
      return Math.abs(den) < 1e-9 ? 1 : (Math.sin(NSLIT * phi) / den) ** 2;
    }
    /** x (mm) of the k-th grating order for wavelength l */
    function gratingX(k, l) { const s = k * l * 1e-6 * st.lines; return s >= 1 ? null : st.a * 1000 * Math.tan(Math.asin(s)); }

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 280', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.mode = Controls.segmented({ label: () => T_(STR.mode), options: ['single', 'double', 'grating'].map(v => ({ value: v, label: () => T_(STR[v]) })), value: st.mode, onChange: v => api_.setMode(v) });
      ctl.lam = Controls.segmented({ label: () => T_(STR.lam), options: [650, 532, 405, 'white'].map(v => ({ value: v, label: () => (v === 'white' ? T_(STR.white) : `${v} nm`) })), value: st.lam, onChange: v => { st.lam = v; update(); } });
      ctl.b = Controls.segmented({ label: () => T_(STR.b), options: [0.1, 0.2].map(v => ({ value: v, label: () => `${N_(v, 1)} mm` })), value: st.b, onChange: v => { st.b = v; update(); } });
      ctl.g = Controls.segmented({ label: () => T_(STR.g), options: [0.25, 0.5].map(v => ({ value: v, label: () => `${N_(v, 2)} mm` })), value: st.g, onChange: v => { st.g = v; update(); } });
      ctl.lines = Controls.segmented({ label: () => T_(STR.lines), options: [100, 300, 600].map(v => ({ value: v, label: () => String(v) })), value: st.lines, onChange: v => { st.lines = v; update(); } });
      ctl.a = Controls.segmented({ label: () => T_(STR.a), options: [1, 2].map(v => ({ value: v, label: () => `${v} m` })), value: st.a, onChange: v => { st.a = v; update(); } });
      ctl.cur = Controls.slider({ label: () => T_(STR.cur), min: -400, max: 400, step: 1, value: Math.round(st.cur / step()), format: v => `x = ${N_(v * step(), st.mode === 'grating' ? 0 : 1)} mm`, onChange: v => api_.setCur(v * step()) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mode.el, ctl.lam.el, ctl.b.el, ctl.g.el, ctl.lines.el, ctl.a.el, ctl.cur.el), readout,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function results() {
      const l = st.lam === 'white' ? 650 : st.lam;
      return {
        span: span(),
        xMin1: st.a * 1000 * Math.tan(Math.asin(l * 1e-6 / st.b)),
        dx: st.a * 1000 * l * 1e-6 / st.g,
        xk: [1, 2, 3].map(k => gratingX(k, l))
      };
    }

    function update(silent) {
      if (!st.modes.includes(st.mode)) st.mode = st.modes[0];
      if (st.lam === 'white' && st.mode !== 'grating') st.lam = 650;
      const sp = span();
      st.cur = Math.max(-sp, Math.min(sp, Math.round(st.cur / step()) * step()));
      st.res = results();
      const m = st.mode;
      const show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
      show(ctl.mode, !locked('mode') && st.modes.length > 1);
      [...ctl.mode.el.querySelectorAll('button')].forEach((b, i) => { b.hidden = !st.modes.includes(['single', 'double', 'grating'][i]); });
      [...ctl.lam.el.querySelectorAll('button')].forEach((b, i) => { const v = [650, 532, 405, 'white'][i]; b.hidden = !st.lams.includes(v) || (v === 'white' && m !== 'grating'); });
      show(ctl.b, m === 'single'); show(ctl.g, m === 'double'); show(ctl.lines, m === 'grating');
      ['mode', 'lam', 'b', 'g', 'lines', 'a'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k)); });
      const n = Math.round(sp / step());
      const inp = ctl.cur.el.querySelector('input');
      if (inp) { inp.min = -n; inp.max = n; }
      ctl.cur.set(Math.round(st.cur / step())); ctl.cur.disable(locked('cur'));
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      draw();
      if (!silent && api) api.changed();
    }

    function txt(x, y, s, attrs = {}) {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    }

    /** sampled pattern as [x, r, g, b] (0…1) — also used by the 3D screen */
    function pattern(n = 600) {
      const sp = span(), out = [];
      const white = st.lam === 'white';
      const lams = white ? Array.from({ length: 61 }, (_, i) => 400 + i * 5) : [st.lam];
      for (let i = 0; i <= n; i++) {
        const x = -sp + 2 * sp * i / n;
        let r = 0, g = 0, b = 0;
        lams.forEach(l => {
          let I;
          if (st.mode === 'grating') {
            const w = Math.max(white ? 3.2 : 1.6, 2 * sp / n * 1.2);
            I = 0; for (let k = -3; k <= 3; k++) { const xk = k === 0 ? 0 : Math.sign(k) * (gratingX(Math.abs(k), l) ?? 1e9); I += [1, 0.6, 0.35, 0.2][Math.abs(k)] * Math.exp(-(((x - xk) / w) ** 2)); }
          } else I = intensity(x, l);
          const c = lamRGB(l), wgt = white ? 0.55 : 1;
          r += c[0] * I * wgt; g += c[1] * I * wgt; b += c[2] * I * wgt;
        });
        out.push([x, Math.min(1, r), Math.min(1, g), Math.min(1, b)]);
      }
      return out;
    }

    function draw() {
      svg.innerHTML = '';
      const sp = span(), x0 = 50, w = 540, X = x => x0 + (x + sp) / (2 * sp) * w;
      const pat = pattern(540);
      // screen strip
      pat.forEach((p, i) => { if (i < pat.length - 1) S('rect', { x: X(p[0]), y: 20, width: w / 540 + 0.6, height: 46, fill: `rgb(${Math.round(Math.pow(p[1], 0.45) * 255)},${Math.round(Math.pow(p[2], 0.45) * 255)},${Math.round(Math.pow(p[3], 0.45) * 255)})` }, svg); });
      S('rect', { x: x0, y: 20, width: w, height: 46, fill: 'none', stroke: 'var(--line)' }, svg);
      // intensity graph
      const gy = 230, gh = 140;
      S('line', { x1: x0, y1: gy, x2: x0 + w, y2: gy, stroke: 'var(--muted)' }, svg);
      const lum = p => Math.max(p[1], p[2], p[3]);
      S('polyline', { points: pat.map(p => `${X(p[0]).toFixed(1)},${(gy - lum(p) * gh).toFixed(1)}`).join(' '), fill: 'none', stroke: st.lam === 'white' ? '#999' : `rgb(${lamRGB(st.lam).map(v => Math.round(v * 220)).join(',')})`, 'stroke-width': 2 }, svg);
      const tick = st.mode === 'grating' ? 200 : 10;
      for (let x = -sp; x <= sp + 1e-9; x += tick) { S('line', { x1: X(x), y1: gy, x2: X(x), y2: gy + 6, stroke: 'var(--muted)' }, svg); if (X(x) < x0 + w - 100) txt(X(x), gy + 24, N_(x, 0)); }   // no number under the axis label at the right end
      txt(x0 + w, gy + 44, 'x / mm', { 'text-anchor': 'end' });
      // cursor
      const cx = X(st.cur);
      S('line', { x1: cx, y1: 14, x2: cx, y2: gy, stroke: '#e8eaec', 'stroke-width': 1.5, 'stroke-dasharray': '5 3' }, svg);
      S('path', { d: `M ${cx - 7} 10 L ${cx + 7} 10 L ${cx} 20 Z`, fill: '#f1c40f' }, svg);
      const lamTxt = st.lam === 'white' ? T_(STR.white) : `λ = ${st.lam} nm`;
      const obj = st.mode === 'single' ? `b = ${N_(st.b, 1)} mm` : st.mode === 'double' ? `g = ${N_(st.g, 2)} mm` : `${st.lines} / mm`;
      readout.textContent = `${lamTxt}  ·  ${T_(STR[st.mode])}: ${obj}  ·  a = ${st.a} m  ·  ${T_(STR.cur)}: x = ${N_(st.cur, st.mode === 'grating' ? 0 : 1)} mm`;
      recBtn.textContent = '＋ ' + T_(STR.record); clrBtn.textContent = T_(STR.clear); clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T_(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, fn) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: fn(x) }))));
      const COLS = {
        lam: () => row('λ', x => (x.lam === 'white' ? T_(STR.white) : `${x.lam} nm`)),
        b: () => row('b', x => `${N_(x.b, 1)} mm`),
        g: () => row('g', x => `${N_(x.g, 2)} mm`),
        lines: () => row(T_(STR.lines), x => String(x.lines)),
        a: () => row('a', x => `${x.a} m`),
        x: () => row('x', x => `${N_(x.x, x.mode === 'grating' ? 0 : 1)} mm`),
        lamS: () => row('λ = b · x / a', x => `${N_(x.b * x.x / (x.a * 1000) * 1e6, 0)} nm`),
        lamD3: () => row('λ = g · x₃ / (3a)', x => `${N_(x.g * x.x / (3 * x.a * 1000) * 1e6, 0)} nm`),
        lamG: () => row('λ = sin(arctan(x/a)) / n', x => `${N_(Math.sin(Math.atan(x.x / (x.a * 1000))) / x.lines * 1e6, 0)} nm`)
      };
      const cols = st.cols || ['lam', 'a', 'x'];
      cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T_(STR.table)), tbl);
    }

    const api_ = {
      get state() { return st; },
      lamRGB, pattern, span,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); },
      apply(cfg) {
        Object.assign(st, cfg);
        if (cfg.reset) delete st.reset;
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!('cols' in cfg)) st.cols = null;
        update(true);
      },
      setMode(m) { if (locked('mode') || !st.modes.includes(m)) return; if (m !== st.mode) { st.mode = m; st.cur = 0; st.records = []; } update(); },
      setCur(x) { if (locked('cur')) return; st.cur = x; update(); },
      setA(a) { if (locked('a')) return; st.a = a; update(); },
      record() {
        if (locked('record')) return;
        const rec = { mode: st.mode, lam: st.lam, b: st.b, g: st.g, lines: st.lines, a: st.a, x: Math.abs(st.cur) };
        st.records = st.records.filter(r => !(r.mode === rec.mode && r.lam === rec.lam && r.b === rec.b && r.g === rec.g && r.lines === rec.lines && r.a === rec.a)).concat(rec).slice(-10);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); draw(); }
    };
    return api_;
  };
})();
