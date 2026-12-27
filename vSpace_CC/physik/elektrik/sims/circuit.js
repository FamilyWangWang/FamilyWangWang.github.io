/* Elektrizität – circuit bench: battery, switch and 1–3 bulbs in series or parallel.
   Physics: ideal battery U, identical ohmic bulbs R (12 Ω, rated 6 V / 3 W).
   Dots show the conventional current (+ → −); their speed is proportional to the current.

   apply(cfg) keys: mode 'series'|'parallel', n 1..3, present [bool×3], closed, meters,
                    U (volts), locked: any of 'mode','n','meters','switch','bulbs','meter'
                    spots (bool): show measuring points for an ammeter (only with n = 2)
                    meterAt: id of the measuring point the ammeter is connected to, or null
                    measured: { spotId: current } readings taken with the switch closed
   state: the same keys plus sol = { I, Ib[], Ub[], b[], meterI } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const NS = 'http://www.w3.org/2000/svg';

  const STR = {
    bulbs:   { de: 'Lampen', zh: '灯泡', en: 'Bulbs' },
    meters:  { de: 'Messwerte anzeigen', zh: '显示测量值', en: 'Show readings' },
    hint:    { de: 'Klicke auf den Schalter zum Ein- und Ausschalten. Klicke auf eine Lampe, um sie heraus- oder hineinzudrehen.',
               zh: '点击开关可以接通或断开电路；点击灯泡可以把它拧下或拧上。',
               en: 'Click the switch to turn it on or off. Click a bulb to unscrew it or screw it back in.' },
    total:   { de: 'Strom in der Hauptleitung', zh: '干路电流', en: 'Current in the main line' },
    battery: { de: 'Spannung der Quelle', zh: '电源电压', en: 'Source voltage' },
    meterAt: { de: 'Amperemeter an Messstelle', zh: '电流表接在测量点', en: 'Ammeter at point' },
    table:   { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    spotHint:{ de: 'Klicke auf eine Messstelle (A, B, C …), um das Amperemeter dort anzuschließen.',
               zh: '点击一个测量点（A、B、C……），把电流表接到那里。',
               en: 'Click a measuring point (A, B, C …) to connect the ammeter there.' },
    removed: { de: 'heraus', zh: '已拧下', en: 'out' },
    lamp:    { de: 'L', zh: 'L', en: 'L' },
    switchL: { de: 'Schalter', zh: '开关', en: 'Switch' },
    bulbAria:{ de: 'Lampe', zh: '灯泡', en: 'Bulb' }
  };

  const R = 12, U0 = 6;
  const L = 80, RX = 530, TOP = 70, BOT = 310, MID = 190;
  const SERIES_X = { 1: [300], 2: [230, 380], 3: [190, 300, 410] };
  const PAR_X = { 1: [380], 2: [310, 460], 3: [270, 385, 500] };

  /* Measuring points (only for two bulbs). label: shown name; x,y: position in the 2D diagram.
     The same ids are used by the 3D bench. */
  const SPOTS = {
    series:   [{ id: 'A', label: 'A', x: RX, y: MID }, { id: 'B', label: 'B', x: 305, y: BOT }, { id: 'C', label: 'C', x: 150, y: BOT }],
    parallel: [{ id: 'main', label: 'I', x: 240, y: TOP }, { id: 'b1', label: 'I₁', x: 310, y: 255 }, { id: 'b2', label: 'I₂', x: 460, y: 255 }]
  };
  const spotsFor = st => (st.spots && st.n === 2) ? SPOTS[st.mode] : [];
  function spotCurrent(st, sol, id) {
    if (!id) return 0;
    if (id === 'b1') return sol.Ib[0];
    if (id === 'b2') return sol.Ib[1];
    return sol.I;
  }

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  const ptsAttr = pts => pts.map(p => p.join(',')).join(' ');

  function solve(st) {
    const n = st.n, pres = st.present.slice(0, n), U = st.U;
    const Ib = [], Ub = [];
    let I = 0;
    if (st.mode === 'series') {
      const ok = st.closed && pres.every(Boolean);
      I = ok ? U / (n * R) : 0;
      for (let i = 0; i < n; i++) { Ib[i] = pres[i] ? I : 0; Ub[i] = pres[i] ? I * R : null; }
    } else {
      for (let i = 0; i < n; i++) {
        Ib[i] = st.closed && pres[i] ? U / R : 0;
        Ub[i] = pres[i] ? (st.closed ? U : 0) : null;
        I += Ib[i];
      }
    }
    const Pn = U0 * U0 / R;
    const b = Ib.map((x, i) => pres[i] ? Math.min(1.5, x * x * R / Pn) : 0);
    const sol = { I, Ib, Ub, b };
    sol.meterI = spotCurrent(st, sol, st.meterAt);
    return sol;
  }

  function layout(st, sol) {
    const n = st.n;
    const g = { wires: [], segs: [], bulbs: [], junctions: [], sw: null };
    if (st.mode === 'series') {
      const pts = [[L, MID - 10], [L, TOP], [RX, TOP], [RX, BOT], [L, BOT], [L, MID + 10]];
      g.wires.push(pts);
      g.segs.push({ pts, I: sol.I });
      g.sw = { x: 305, y: TOP };
      SERIES_X[n].forEach((x, i) => g.bulbs.push({ x, y: BOT, i, label: 'below' }));
    } else {
      const xs = PAR_X[n], xe = xs[n - 1];
      const after = k => sol.Ib.slice(k).reduce((a, c) => a + c, 0);
      g.wires.push([[L, MID - 10], [L, TOP], [xe, TOP]]);
      g.wires.push([[L, MID + 10], [L, BOT], [xe, BOT]]);
      xs.forEach(x => g.wires.push([[x, TOP], [x, BOT]]));
      g.segs.push({ pts: [[L, MID - 10], [L, TOP], [xs[0], TOP]], I: sol.I });
      for (let k = 1; k < n; k++) g.segs.push({ pts: [[xs[k - 1], TOP], [xs[k], TOP]], I: after(k) });
      xs.forEach((x, k) => g.segs.push({ pts: [[x, TOP], [x, BOT]], I: sol.Ib[k] }));
      for (let k = n - 1; k >= 1; k--) g.segs.push({ pts: [[xs[k], BOT], [xs[k - 1], BOT]], I: after(k) });
      g.segs.push({ pts: [[xs[0], BOT], [L, BOT], [L, MID + 10]], I: sol.I });
      for (let k = 0; k < n - 1; k++) g.junctions.push([xs[k], TOP], [xs[k], BOT]);
      g.sw = { x: 170, y: TOP };
      xs.forEach((x, i) => g.bulbs.push({ x, y: MID, i, label: 'right' }));
    }
    // precompute lengths for flow dots
    g.segs.forEach(s => {
      s.cum = [0];
      for (let k = 1; k < s.pts.length; k++) {
        const [x0, y0] = s.pts[k - 1], [x1, y1] = s.pts[k];
        s.cum.push(s.cum[k - 1] + Math.hypot(x1 - x0, y1 - y0));
      }
      s.len = s.cum[s.cum.length - 1];
    });
    return g;
  }

  function pointAt(seg, d) {
    const { pts, cum } = seg;
    let k = 1;
    while (k < cum.length - 1 && cum[k] < d) k++;
    const t = (d - cum[k - 1]) / ((cum[k] - cum[k - 1]) || 1);
    return [pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * t, pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * t];
  }

  window.Sims = window.Sims || {};
  window.Sims.circuit = function (init) {
    const st = Object.assign({ mode: 'series', n: 2, present: [true, true, true], closed: false, meters: false, U: 6, locked: [],
      spots: false, meterAt: null, measured: {} }, init);
    let api, svg, gWires, gFlow, gParts, gText, readout, ctl = {}, geo, dots = [], raf = 0, last = 0;
    const uid = 'c' + Math.random().toString(36).slice(2, 7);
    const locked = k => st.locked.includes(k);
    const num = (x, d) => I18N.num(x, d);

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 600 410', role: 'img' });
      const defs = S('defs', {}, svg);
      const grad = S('radialGradient', { id: uid + 'glow' }, defs);
      S('stop', { offset: '0', style: 'stop-color:var(--glow);stop-opacity:.85' }, grad);
      S('stop', { offset: '1', style: 'stop-color:var(--glow);stop-opacity:0' }, grad);
      gWires = S('g', {}, svg);
      gFlow = S('g', {}, svg);
      gParts = S('g', {}, svg);
      gText = S('g', { class: 'sim-text' }, svg);
      stage.append(svg);

      ctl.mode = Controls.segmented({
        options: [
          { value: 'series', label: () => I18N.termText('reihe') },
          { value: 'parallel', label: () => I18N.termText('parallel') }
        ],
        value: st.mode,
        onChange: v => { st.mode = v; st.present = [true, true, true]; st.meterAt = null; st.measured = {}; update(); }
      });
      ctl.n = Controls.stepper({ label: () => T(STR.bulbs), min: 1, max: 3, value: st.n,
        onChange: v => { st.n = v; st.present = [true, true, true]; update(); } });
      ctl.meters = Controls.toggle({ label: () => T(STR.meters), value: st.meters,
        onChange: v => { st.meters = v; update(); } });
      readout = el('p', { class: 'sim-readout' });
      const hint = el('p', { class: 'sim-hint' });
      ctl.hint = hint;
      controls.append(ctl.mode.el, ctl.n.el, ctl.meters.el, readout, hint);
    }

    function update(silent) {
      if (st.meterAt && !spotsFor(st).some(p => p.id === st.meterAt)) st.meterAt = null;
      st.sol = solve(st);
      if (st.meterAt && st.closed) st.measured = Object.assign({}, st.measured, { [st.meterAt]: st.sol.meterI });
      geo = layout(st, st.sol);
      draw();
      ctl.mode.set(st.mode); ctl.n.set(st.n); ctl.meters.set(st.meters);
      ctl.mode.disable(locked('mode')); ctl.n.disable(locked('n')); ctl.meters.disable(locked('meters'));
      if (!silent && api) api.changed();
    }

    function draw() {
      [gWires, gFlow, gParts, gText].forEach(g => { g.innerHTML = ''; });
      const wireStyle = { fill: 'none', stroke: 'var(--wire)', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' };
      geo.wires.forEach(p => S('polyline', Object.assign({ points: ptsAttr(p) }, wireStyle), gWires));
      geo.junctions.forEach(([x, y]) => S('circle', { cx: x, cy: y, r: 5, fill: 'var(--wire)' }, gWires));

      // flow dots
      dots = [];
      geo.segs.forEach(seg => {
        const count = Math.max(1, Math.floor(seg.len / 26));
        const items = [];
        for (let j = 0; j < count; j++) items.push(S('circle', { r: 3.4, fill: 'var(--flow)' }, gFlow));
        dots.push({ seg, items, phase: 0, spacing: seg.len / count });
      });
      placeDots();
      gFlow.style.display = st.hideFlow ? 'none' : '';

      drawBattery();
      drawSwitch(geo.sw);
      geo.bulbs.forEach(drawBulb);
      spotsFor(st).forEach(drawSpot);

      // readout
      const sol = st.sol;
      const spots = spotsFor(st);
      if (spots.length) {
        readout.innerHTML = '';
        const at = spots.find(p => p.id === st.meterAt);
        readout.append(el('span', { class: 'meter-now', text: at ? `${T(STR.meterAt)} ${at.label}: ${num(sol.meterI, 2)} A` : '' }));
        const tbl = el('table', { class: 'meter-table' });
        const head = el('tr', {}, el('th', { text: T(STR.table) }), ...spots.map(p => el('th', { text: p.label })));
        const row = el('tr', {}, el('td', { text: 'I' }), ...spots.map(p => el('td', {
          class: p.id === st.meterAt ? 'is-now' : '',
          text: p.id in st.measured ? `${num(st.measured[p.id], 2)} A` : '–' })));
        tbl.append(head, row);
        readout.append(tbl);
        readout.hidden = false;
      } else {
        readout.textContent = st.meters
          ? `${T(STR.total)}: I = ${num(sol.I, 2)} A  ·  ${T(STR.battery)}: U = ${num(st.U, 1)} V`
          : '';
        readout.hidden = !st.meters;
      }
      ctl.hint.textContent = T(STR.hint) + (spots.length ? ' ' + T(STR.spotHint) : '');
      svg.setAttribute('aria-label', `${I18N.termText(st.mode === 'series' ? 'reihe' : 'parallel')}, ${st.n} × ${T(STR.bulbAria)}, I = ${num(sol.I, 2)} A`);
    }

    function drawBattery() {
      const y1 = MID - 8, y2 = MID + 8;
      S('line', { x1: L - 24, y1, x2: L + 24, y2: y1, stroke: 'var(--wire)', 'stroke-width': 3 }, gParts);
      S('line', { x1: L - 12, y1: y2, x2: L + 12, y2, stroke: 'var(--wire)', 'stroke-width': 7 }, gParts);
      S('text', { x: L - 38, y: y1 + 2, class: 'sim-sign' }, gText).textContent = '+';
      S('text', { x: L - 38, y: y2 + 12, class: 'sim-sign' }, gText).textContent = '−';
      S('text', { x: L + 32, y: MID + 6, class: 'sim-label' }, gText).textContent = `${num(st.U, 0)} V`;
    }

    function drawSwitch({ x, y }) {
      const g = S('g', { class: 'sim-hit' + (locked('switch') ? ' is-locked' : ''), tabindex: locked('switch') ? -1 : 0, role: 'button',
        'aria-pressed': String(st.closed), 'aria-label': T(STR.switchL) }, gParts);
      S('rect', { x: x - 34, y: y - 34, width: 68, height: 50, fill: 'transparent' }, g);
      S('line', { x1: x - 22, y1: y, x2: x + 22, y2: y, stroke: 'var(--surface)', 'stroke-width': 7 }, g);
      const endX = st.closed ? x + 22 : x + 16, endY = st.closed ? y : y - 22;
      S('line', { x1: x - 22, y1: y, x2: endX, y2: endY, stroke: 'var(--wire)', 'stroke-width': 3, 'stroke-linecap': 'round', class: 'sw-blade' }, g);
      S('circle', { cx: x - 22, cy: y, r: 4.5, fill: 'var(--surface)', stroke: 'var(--wire)', 'stroke-width': 2.5 }, g);
      S('circle', { cx: x + 22, cy: y, r: 4.5, fill: 'var(--surface)', stroke: 'var(--wire)', 'stroke-width': 2.5 }, g);
      S('text', { x, y: y - 30, 'text-anchor': 'middle', class: 'sim-label sim-muted' }, gText).textContent = T(STR.switchL);
      const act = () => { if (locked('switch')) return; st.closed = !st.closed; update(); };
      g.addEventListener('click', act);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    }

    function drawBulb({ x, y, i, label }) {
      const present = st.present[i], b = st.sol.b[i];
      const g = S('g', { class: 'sim-hit' + (locked('bulbs') ? ' is-locked' : ''), tabindex: locked('bulbs') ? -1 : 0, role: 'button',
        'aria-label': `${T(STR.bulbAria)} ${i + 1}`, 'aria-pressed': String(!present) }, gParts);
      S('circle', { cx: x, cy: y, r: 30, fill: 'transparent' }, g);
      if (present && b > 0) S('circle', { cx: x, cy: y, r: 34 + 30 * Math.sqrt(b), fill: `url(#${uid}glow)`, opacity: Math.min(1, Math.sqrt(b) * 1.1) }, g);
      if (present) {
        S('circle', { cx: x, cy: y, r: 18, fill: 'var(--bulb-off)', stroke: 'var(--wire)', 'stroke-width': 2.5 }, g);
        if (b > 0) S('circle', { cx: x, cy: y, r: 16.8, fill: 'var(--bulb-on)', opacity: Math.min(1, Math.sqrt(b)) }, g);
        const d = 12.7;
        S('path', { d: `M${x - d},${y - d}L${x + d},${y + d}M${x - d},${y + d}L${x + d},${y - d}`, stroke: 'var(--wire)', 'stroke-width': 2.5 }, g);
      } else {
        S('circle', { cx: x, cy: y, r: 18, fill: 'var(--surface)', stroke: 'var(--muted)', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, g);
      }
      const name = `${T(STR.lamp)}${i + 1}`;
      const below = label === 'below';
      const lx = below ? x : x + 26, ly = below ? y + 40 : y - 10;
      const anchor = below ? 'middle' : 'start';
      const nameT = S('text', { x: lx, y: ly, 'text-anchor': anchor, class: 'sim-label' }, gText);
      nameT.textContent = name;
      if (!present) {
        S('text', { x: lx, y: ly + 17, 'text-anchor': anchor, class: 'sim-label sim-muted' }, gText).textContent = T(STR.removed);
      } else if (st.meters) {
        const lines = [`${num(st.sol.Ib[i], 2)} A`, `${num(st.sol.Ub[i], 1)} V`];
        lines.forEach((s, k) => {
          S('text', { x: lx, y: ly + 19 + k * 19, 'text-anchor': anchor, class: 'sim-meter' }, gText).textContent = s;
        });
      }
      const act = () => { if (locked('bulbs')) return; st.present[i] = !st.present[i]; update(); };
      g.addEventListener('click', act);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    }

    function drawSpot(p) {
      const { x, y } = p;
      const vertical = x === L || x === RX || (st.mode === 'parallel' && p.id !== 'main');
      const here = st.meterAt === p.id;
      const g = S('g', { class: 'sim-hit' + (locked('meter') ? ' is-locked' : ''), tabindex: locked('meter') ? -1 : 0, role: 'button',
        'aria-label': `${T(STR.meterAt)} ${p.label}`, 'aria-pressed': String(here) }, gParts);
      S('rect', { x: x - 24, y: y - 24, width: 48, height: 48, fill: 'transparent' }, g);
      if (here) {
        S('circle', { cx: x, cy: y, r: 17, fill: 'var(--surface)', stroke: 'var(--wire)', 'stroke-width': 2.5 }, g);
        S('text', { x, y: y + 7, 'text-anchor': 'middle', class: 'sim-label' }, g).textContent = 'A';
      } else {
        S('circle', { cx: x, cy: y, r: 8, fill: 'var(--surface)', stroke: 'var(--accent)', 'stroke-width': 2.5, 'stroke-dasharray': '3 3' }, g);
      }
      const lx = vertical ? x + 24 : x, ly = vertical ? y + 6 : y - 24;
      S('text', { x: lx, y: ly, 'text-anchor': vertical ? 'start' : 'middle', class: 'sim-label sim-spot' }, gText).textContent = p.label;
      const act = () => { if (locked('meter')) return; st.meterAt = p.id; update(); };
      g.addEventListener('click', act);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    }

    function placeDots() {
      dots.forEach(d => {
        const still = d.seg.I <= 1e-9;
        d.items.forEach((c, j) => {
          const s = (d.phase + j * d.spacing) % d.seg.len;
          const [x, y] = pointAt(d.seg, s);
          c.setAttribute('cx', x.toFixed(1));
          c.setAttribute('cy', y.toFixed(1));
          c.setAttribute('opacity', still ? 0.35 : 0.95);
        });
      });
    }

    function tick(t) {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      dots.forEach(d => { d.phase = (d.phase + Math.min(260, d.seg.I * 120) * dt) % d.seg.len; });
      placeDots();
      raf = requestAnimationFrame(tick);
    }

    return {
      get state() { return st; },
      toggleSwitch() { if (locked('switch')) return; st.closed = !st.closed; update(); },
      toggleBulb(i) { if (locked('bulbs')) return; st.present[i] = !st.present[i]; update(); },
      placeMeter(id) { if (locked('meter') || st.meterAt === id) return; st.meterAt = id; update(); },
      spots() { return spotsFor(st); },
      mount(stage, controls, a) {
        api = a;
        build(stage, controls);
        update(true);
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) raf = requestAnimationFrame(tick);
      },
      apply(cfg) {
        const reset = ('mode' in cfg && cfg.mode !== st.mode) || ('n' in cfg && cfg.n !== st.n);
        Object.assign(st, cfg);
        st.hideFlow = !!cfg.hideFlow;
        if (reset && !cfg.present) st.present = [true, true, true];
        if (cfg.present) st.present = cfg.present.slice();
        if (reset && !('meterAt' in cfg)) st.meterAt = null;
        if (reset && !cfg.measured) st.measured = {};
        if (cfg.measured) st.measured = Object.assign({}, cfg.measured);
        if (!cfg.locked) st.locked = [];
        update(true);
      },
      relabel() {
        ['mode', 'n', 'meters'].forEach(k => ctl[k].relabel());
        draw();
      }
    };
  };
})();
