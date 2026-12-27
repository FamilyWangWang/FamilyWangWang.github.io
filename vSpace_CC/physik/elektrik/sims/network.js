/* Elektrizität – circuit board with two holders. An adjustable power supply (0…12 V), an ammeter in the main line and
   one voltmeter whose two leads can be clipped across the supply, holder 1, holder 2, the connecting lead or both holders.
   The holders sit alone ('single'), in series or in parallel. Parts: resistors 50 / 100 / 200 Ω and three bulbs
   (6 V / 3 W, 12 V / 1.2 W, 12 V / 3 W) whose filament resistance rises with the current
   (model I = I_n · (U / U_n)^0.55, as in sims/ohm.js); a bulb above 1.4 · U_n burns out. Meters ideal.
   Optional power read-out with a stopwatch: E = P · t (the clock restarts when anything changes).
   This file holds the physics, the controls and the 2D circuit diagram; sims/network3d.js renders 3D.

   apply(cfg) keys: topo ('single'|'series'|'parallel'), topos [allowed], c1, c2 (part keys or 'none'), comps [allowed],
                    U (V), vAt ('src'|'s1'|'s2'|'w'|'both'), power (bool), cols [table columns], records, locked
                    (any of 'topo','c1','c2','U','vAt','record','timer')
   state.res = { I (A), I1, I2, U1, U2, Uv (voltmeter, V), P, P1, P2, b1, b2 (brightness 0…), shownU, shownI (mA) }
   state.blown = [bool, bool]; state.timer = { run, t (s), E (J) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N = (x, d = 2) => I18N.num(x, d);
  const NS = 'http://www.w3.org/2000/svg';
  const EXP = 0.55;

  const PARTS = {
    r50:  { R: 50,  name: { de: '50 Ω', zh: '50 Ω', en: '50 Ω' } },
    r100: { R: 100, name: { de: '100 Ω', zh: '100 Ω', en: '100 Ω' } },
    r200: { R: 200, name: { de: '200 Ω', zh: '200 Ω', en: '200 Ω' } },
    l6:   { Un: 6,  In: 0.5,  name: { de: 'Lampe 6 V / 3 W', zh: '灯泡 6 V / 3 W', en: 'bulb 6 V / 3 W' } },
    l12:  { Un: 12, In: 0.1,  name: { de: 'Lampe 12 V / 1,2 W', zh: '灯泡 12 V / 1.2 W', en: 'bulb 12 V / 1.2 W' } },
    l12h: { Un: 12, In: 0.25, name: { de: 'Lampe 12 V / 3 W', zh: '灯泡 12 V / 3 W', en: 'bulb 12 V / 3 W' } },
    none: { open: true, name: { de: 'leer', zh: '空', en: 'empty' } },
    // test objects for conductors / insulators and the short circuit
    wire:  { R: 0.05, mat: 'wire', name: { de: 'dicker Draht', zh: '粗导线', en: 'thick wire' } },
    cu:    { R: 0.05, mat: 'cu', name: { de: 'Kupferdraht', zh: '铜丝', en: 'copper wire' } },
    fe:    { R: 0.1, mat: 'fe', name: { de: 'Eisennagel', zh: '铁钉', en: 'iron nail' } },
    graph: { R: 20, mat: 'graph', name: { de: 'Bleistiftmine', zh: '铅笔芯', en: 'pencil lead' } },
    salt:  { R: 200, mat: 'salt', name: { de: 'Salzwasser', zh: '盐水', en: 'salt water' } },
    plast: { open: true, mat: 'plast', name: { de: 'Kunststoff', zh: '塑料', en: 'plastic' } },
    wood:  { open: true, mat: 'wood', name: { de: 'Holz', zh: '木头', en: 'wood' } },
    glass: { open: true, mat: 'glass', name: { de: 'Glas', zh: '玻璃', en: 'glass' } },
    rubber:{ open: true, mat: 'rubber', name: { de: 'Gummi', zh: '橡胶', en: 'rubber' } }
  };
  const isLamp = k => !!(PARTS[k] && PARTS[k].Un);
  const isMat = k => !!(PARTS[k] && PARTS[k].mat);
  const curOf = (k, U) => PARTS[k].R ? U / PARTS[k].R : PARTS[k].In * Math.pow(Math.max(0, U) / PARTS[k].Un, EXP);
  const volOf = (k, I) => PARTS[k].R ? I * PARTS[k].R : PARTS[k].Un * Math.pow(Math.max(0, I) / PARTS[k].In, 1 / EXP);

  const STR = {
    topo:   { de: 'Schaltung', zh: '电路', en: 'Circuit' },
    single: { de: 'ein Bauteil', zh: '一个元件', en: 'one part' },
    c1:     { de: 'Halter 1', zh: '支架 1', en: 'Holder 1' },
    c2:     { de: 'Halter 2', zh: '支架 2', en: 'Holder 2' },
    U:      { de: 'Spannung am Netzgerät', zh: '电源电压', en: 'Power supply voltage' },
    vAt:    { de: 'Voltmeter angeschlossen an', zh: '电压表接在', en: 'Voltmeter connected across' },
    src:    { de: 'Netzgerät', zh: '电源', en: 'supply' },
    wire:   { de: 'Kabel', zh: '导线', en: 'lead' },
    record: { de: 'Messwerte eintragen', zh: '记录这组数据', en: 'Record values' },
    clear:  { de: 'Tabelle leeren', zh: '清空表格', en: 'Clear table' },
    table:  { de: 'Messtabelle', zh: '测量记录', en: 'Readings' },
    volt:   { de: 'Voltmeter', zh: '电压表', en: 'Voltmeter' },
    amp:    { de: 'Amperemeter', zh: '电流表', en: 'Ammeter' },
    power:  { de: 'Leistung', zh: '功率', en: 'Power' },
    start:  { de: '▶ Stoppuhr starten', zh: '▶ 开始计时', en: '▶ Start stopwatch' },
    stop:   { de: '■ Stoppuhr anhalten', zh: '■ 停止计时', en: '■ Stop stopwatch' },
    reset:  { de: 'zurück auf 0', zh: '归零', en: 'reset' },
    energy: { de: 'Energie', zh: '电能', en: 'Energy' },
    blown:  { de: 'durchgebrannt!', zh: '烧断了！', en: 'burnt out!' },
    circ:   { de: 'Schaltung', zh: '电路', en: 'Circuit' },
    fuse:   { de: 'Sicherung', zh: '保险丝', en: 'Fuse' },
    noFuse: { de: 'keine', zh: '无', en: 'none' },
    fuseOut:{ de: 'Die Sicherung ist durchgebrannt – der Stromkreis ist unterbrochen.', zh: '保险丝熔断了——电路被切断了。', en: 'The fuse has blown – the circuit is broken.' },
    newFuse:{ de: 'Neue Sicherung einsetzen', zh: '换上新的保险丝', en: 'Fit a new fuse' },
    hot:    { de: 'Achtung: Riesiger Strom – die Kabel werden heiß! (Brandgefahr)', zh: '危险：电流非常大——导线会发烫！（有起火危险）', en: 'Warning: huge current – the leads get hot! (fire risk)' },
    part:   { de: 'Bauteil', zh: '元件', en: 'Part' },
    hint:   { de: 'Im 3D-Bild: Drehknopf am Netzgerät ziehen; ein Klick auf das Netzgerät, ein Bauteil oder das Verbindungskabel schließt das Voltmeter dort an.',
              zh: '在 3D 画面中：拖动电源上的旋钮；点击电源、元件或连接导线，就把电压表接到那里。',
              en: 'In the 3D view: drag the knob on the power supply; click the supply, a part or the connecting lead to clip the voltmeter there.' }
  };
  const MAT_COLOR = { wire: '#c8743a', cu: '#c8743a', fe: '#6f767e', graph: '#3a3a3a', salt: '#6ab6ea', plast: '#2c7fd0', wood: '#b07a3e', glass: '#9fc9e0', rubber: '#222222' };
  const TOPO_NAME = { single: () => T(STR.single), series: () => I18N.termText('reihe'), parallel: () => I18N.termText('parallel') };

  function S(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  /* Solve the circuit. open[i]: holder i conducts nothing (empty or burnt out). */
  function solve(st) {
    const U = st.fuseBlown ? 0 : st.U, k1 = st.c1, k2 = st.c2;
    const open = [PARTS[k1].open || st.blown[0], PARTS[k2].open || st.blown[1]];
    if (st.ri > 0) return solveRi(st, U, k1, k2, open);
    let I1 = 0, I2 = 0, U1 = 0, U2 = 0, I = 0;
    if (st.topo === 'single') {
      U1 = U; I1 = open[0] ? 0 : curOf(k1, U); I = I1;
    } else if (st.topo === 'parallel') {
      U1 = U2 = U;
      I1 = open[0] ? 0 : curOf(k1, U); I2 = open[1] ? 0 : curOf(k2, U); I = I1 + I2;
    } else if (open[0] || open[1]) {
      // open series loop: no current; the whole voltage sits across the single gap (none if both are open)
      U1 = open[0] && !open[1] ? U : 0;
      U2 = open[1] && !open[0] ? U : 0;
    } else {
      let lo = 0, hi = 2;
      for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (volOf(k1, m) + volOf(k2, m) > U) hi = m; else lo = m; }
      I = I1 = I2 = (lo + hi) / 2;
      U1 = volOf(k1, I); U2 = U - U1;
    }
    const Uv = { src: U, s1: U1, s2: U2, w: 0, both: st.topo === 'series' ? U : U1 }[st.vAt] ?? 0;
    const bright = (k, Ux, Ix) => isLamp(k) ? Ux * Ix / 3 : 0;   // relative to 3 W, so the 1.2 W bulb glows dimmer
    return { I, I1, I2, U1, U2, Uv, P: U * I, P1: U1 * I1, P2: U2 * I2,
      b1: bright(k1, U1, I1), b2: st.topo === 'single' ? 0 : bright(k2, U2, I2), open };
  }

  /* The same with a supply of internal resistance r_i: find the terminal voltage V (single / parallel) or the current
     (series) by bisection. An open fuse makes the whole circuit dead (U = 0). */
  function solveRi(st, U, k1, k2, open) {
    const ri = st.ri;
    let I1 = 0, I2 = 0, U1 = 0, U2 = 0, I = 0, V = U;
    const load = (k, o, x) => o ? 0 : curOf(k, x);
    if (st.topo === 'series') {
      if (!(open[0] || open[1])) {
        let lo = 0, hi = U / ri;
        for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (ri * m + volOf(k1, m) + volOf(k2, m) > U) hi = m; else lo = m; }
        I = I1 = I2 = (lo + hi) / 2; V = U - ri * I; U1 = volOf(k1, I); U2 = V - U1;
      } else { U1 = open[0] && !open[1] ? U : 0; U2 = open[1] && !open[0] ? U : 0; }
    } else {
      const par = st.topo === 'parallel';
      let lo = 0, hi = U;
      for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; const Il = load(k1, open[0], m) + (par ? load(k2, open[1], m) : 0); if ((U - m) / ri > Il) lo = m; else hi = m; }
      V = (lo + hi) / 2;
      U1 = V; U2 = par ? V : 0;
      I1 = load(k1, open[0], V); I2 = par ? load(k2, open[1], V) : 0; I = I1 + I2;
    }
    const Uv = { src: V, s1: U1, s2: U2, w: 0, both: st.topo === 'series' ? V : U1 }[st.vAt] ?? 0;
    const bright = (k, Ux, Ix) => isLamp(k) ? Ux * Ix / 3 : 0;   // relative to 3 W, so the 1.2 W bulb glows dimmer
    return { I, I1, I2, U1, U2, Uv, P: V * I, P1: U1 * I1, P2: U2 * I2,
      b1: bright(k1, U1, I1), b2: st.topo === 'single' ? 0 : bright(k2, U2, I2), open, V };
  }

  window.Sims = window.Sims || {};
  window.Sims.network = function (init) {
    const st = Object.assign({ topo: 'series', topos: ['single', 'series', 'parallel'], c1: 'l6', c2: 'l6',
      comps: ['l6', 'l12', 'l12h', 'none'], U: 12, vAt: 'src', power: false, cols: ['vAt', 'Uv'], records: [], locked: [],
      blown: [false, false], timer: { run: false, t: 0, E: 0 }, ri: 0, fuse: 0, fuseBlown: false, fuseCount: 0 }, init); // fuseCount: how often the fuse has blown since it was set
    let api, svg, ctl = {}, readout, powerBox, fuseBtn, warn, timerBtn, timerReset, timerOut, tableBox, recBtn, clrBtn, hint, raf = 0, lastT = 0;
    const locked = k => st.locked.includes(k);
    const VATS = ['src', 's1', 's2', 'w', 'both'];
    const vatsFor = topo => topo === 'single' ? ['src', 's1'] : topo === 'parallel' ? ['src', 's1', 's2'] : VATS;
    const vatLabel = (v, s = st) => {
      if (v === 'src') return T(STR.src);
      if (v === 'w') return T(STR.wire);
      if (v === 'both') return slotNameOf(s, 1) + ' + ' + slotNameOf(s, 2);
      return slotNameOf(s, v === 's1' ? 1 : 2);
    };
    const slotNameOf = (s, i) => { const k = i === 1 ? s.c1 : s.c2; return k === 'none' ? T(i === 1 ? STR.c1 : STR.c2) : (isLamp(k) ? 'L' : isMat(k) ? 'X' : 'R') + (i === 1 ? '₁' : '₂'); };

    function build(stage, controls) {
      svg = S('svg', { viewBox: '0 0 640 330', role: 'img', class: 'ray-svg lens-svg' });
      stage.append(svg);
      ctl.topo = Controls.segmented({ label: () => T(STR.topo), options: ['single', 'series', 'parallel'].map(v => ({ value: v, label: TOPO_NAME[v] })), value: st.topo,
        onChange: v => { st.topo = v; if (!vatsFor(v).includes(st.vAt)) st.vAt = 'src'; resetTimer(); update(); } });
      const partOpts = Object.keys(PARTS).map(k => ({ value: k, label: () => T(PARTS[k].name) }));
      ctl.c1 = Controls.segmented({ label: () => T(STR.c1), options: partOpts, value: st.c1, onChange: v => { st.c1 = v; st.blown[0] = false; resetTimer(); update(); } });
      ctl.c2 = Controls.segmented({ label: () => T(STR.c2), options: partOpts, value: st.c2, onChange: v => { st.c2 = v; st.blown[1] = false; resetTimer(); update(); } });
      ctl.U = Controls.slider({ label: () => T(STR.U), min: 0, max: 12, step: 1, value: st.U, format: v => `${N(v, 0)} V`, onChange: v => { st.U = v; resetTimer(); update(); } });
      ctl.vAt = Controls.segmented({ label: () => T(STR.vAt), options: VATS.map(v => ({ value: v, label: () => vatLabel(v) })), value: st.vAt, onChange: v => { st.vAt = v; update(); } });
      ['c1', 'c2', 'vAt'].forEach(k => ctl[k].el.classList.add('is-many'));
      readout = el('p', { class: 'sim-readout ray-readout' });
      timerBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.toggleTimer() });
      timerReset = el('button', { type: 'button', class: 'link-btn', style: 'white-space:nowrap', onclick: () => { if (!locked('timer')) { resetTimer(); update(); } } });
      timerOut = el('span', { class: 'sim-readout' });
      powerBox = el('div', { class: 'ray-rec' }, timerBtn, timerOut, timerReset);
      ctl.fuse = Controls.segmented({ label: () => T(STR.fuse), options: [0, 2].map(v => ({ value: v, label: () => v ? '2 A' : T(STR.noFuse) })), value: st.fuse,
        onChange: v => { st.fuse = v; st.fuseBlown = false; update(); } });
      fuseBtn = el('button', { type: 'button', class: 'btn btn-small', style: 'white-space:nowrap', onclick: () => api_.newFuse() });
      warn = el('p', { class: 'lens-status is-bad' });
      recBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => api_.record() });
      clrBtn = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (!locked('record')) { st.records = []; update(); } } });
      tableBox = el('div', { class: 'ray-table-box' });
      hint = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.topo.el, ctl.c1.el, ctl.c2.el, ctl.U.el, ctl.vAt.el, ctl.fuse.el), warn, fuseBtn, readout, powerBox,
        el('div', { class: 'ray-rec' }, recBtn, clrBtn), tableBox, hint);
    }

    function resetTimer() { st.timer = { run: false, t: 0, E: 0 }; }

    function update(silent) {
      if (!PARTS[st.c1]) st.c1 = 'l6';
      if (!PARTS[st.c2]) st.c2 = 'l6';
      if (!st.topos.includes(st.topo)) st.topo = st.topos[0];
      if (!vatsFor(st.topo).includes(st.vAt)) st.vAt = 'src';
      st.U = Math.max(0, Math.min(12, Math.round(st.U)));
      let r = solve(st);
      // a bulb far above its rated voltage burns out (then it conducts nothing)
      [[st.c1, r.U1, 0], [st.c2, r.U2, 1]].forEach(([k, Ux, i]) => {
        if (i === 1 && st.topo === 'single') return;
        if (isLamp(k) && !st.blown[i] && Ux > 1.4 * PARTS[k].Un && !r.open[i]) { st.blown[i] = true; }
      });
      r = solve(st);
      if (st.fuse > 0 && !st.fuseBlown && r.I > st.fuse) { st.fuseBlown = true; st.fuseCount++; r = solve(st); }
      r.hot = !(st.fuse > 0) && r.I > 3;                    // without a fuse the leads get hot
      r.shownU = Math.round(r.Uv * 100) / 100;
      r.shownI = Math.round(r.I * 10000) / 10;
      st.res = r;
      draw();
      Object.keys(ctl).forEach(key => { ctl[key].set(st[key]); ctl[key].disable(locked(key)); });
      ctl.vAt.relabel();
      ctl.topo.el.style.display = st.topos.length < 2 ? 'none' : '';
      ctl.c2.el.style.display = st.topo === 'single' ? 'none' : '';
      [ctl.c1, ctl.c2].forEach(c => c.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.comps.includes(Object.keys(PARTS)[i]); }));
      ctl.topo.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !st.topos.includes(['single', 'series', 'parallel'][i]); });
      const vs = vatsFor(st.topo);
      ctl.vAt.el.querySelectorAll('button').forEach((b, i) => { b.hidden = !vs.includes(VATS[i]); });
      recBtn.disabled = locked('record');
      recBtn.parentNode.style.display = locked('record') && !st.records.length ? 'none' : '';
      powerBox.style.display = st.power ? '' : 'none';
      ctl.fuse.el.style.display = st.showFuse ? '' : 'none';
      fuseBtn.style.display = st.fuseBlown ? '' : 'none';
      fuseBtn.textContent = T(STR.newFuse);
      fuseBtn.disabled = locked('newfuse');
      warn.textContent = st.fuseBlown ? T(STR.fuseOut) : r.hot ? T(STR.hot) : '';
      warn.style.display = warn.textContent ? '' : 'none';
      timerBtn.disabled = locked('timer');
      if (!silent && api) api.changed();
    }

    const txt = (x, y, s, attrs = {}) => {
      const t = S('text', Object.assign({ x, y, 'text-anchor': 'middle', class: 'ray-medium ray-small' }, attrs), svg);
      t.textContent = s;
      return t;
    };
    const line = (pts, attrs = {}) => S('polyline', Object.assign({ points: pts.map(p => p.join(',')).join(' '), fill: 'none', stroke: 'var(--wire, #333)', 'stroke-width': 3, 'stroke-linejoin': 'round' }, attrs), svg);

    /* One part symbol centred at (x, y), horizontal (w = 70). Returns nothing; draws into svg. */
    function part(k, x, y, b, blown, name) {
      S('rect', { x: x - 40, y: y - 6, width: 80, height: 12, fill: 'var(--surface)', stroke: 'none' }, svg);
      if (isMat(k)) {
        line([[x - 40, y], [x - 26, y]]); line([[x + 26, y], [x + 40, y]]);
        S('circle', { cx: x - 26, cy: y, r: 4, fill: 'var(--wire, #333)' }, svg);
        S('circle', { cx: x + 26, cy: y, r: 4, fill: 'var(--wire, #333)' }, svg);
        S('rect', { x: x - 24, y: y - 5, width: 48, height: 10, rx: 3, fill: MAT_COLOR[PARTS[k].mat] }, svg);
      } else if (isLamp(k)) {
        if (b > 0.02 && !blown) S('circle', { cx: x, cy: y, r: 18 + 9 * Math.min(1.3, Math.sqrt(b)), fill: '#ffd34d', opacity: Math.min(0.75, 0.25 + 0.5 * Math.sqrt(b)) }, svg);
        line([[x - 40, y], [x - 16, y]]); line([[x + 16, y], [x + 40, y]]);
        S('circle', { cx: x, cy: y, r: 16, fill: 'var(--surface)', stroke: 'var(--wire, #333)', 'stroke-width': 2.5 }, svg);
        const d = 11.3;
        S('path', { d: `M${x - d},${y - d}L${x + d},${y + d}M${x - d},${y + d}L${x + d},${y - d}`, stroke: blown ? '#c0392b' : 'var(--wire, #333)', 'stroke-width': 2.5 }, svg);
      } else if (PARTS[k].R) {
        line([[x - 40, y], [x - 24, y]]); line([[x + 24, y], [x + 40, y]]);
        S('rect', { x: x - 24, y: y - 10, width: 48, height: 20, fill: 'var(--surface)', stroke: 'var(--wire, #333)', 'stroke-width': 2.5 }, svg);
      } else {
        line([[x - 40, y], [x - 14, y]]); line([[x + 14, y], [x + 40, y]]);
        S('circle', { cx: x - 14, cy: y, r: 4, fill: 'var(--surface)', stroke: 'var(--wire, #333)', 'stroke-width': 2 }, svg);
        S('circle', { cx: x + 14, cy: y, r: 4, fill: 'var(--surface)', stroke: 'var(--wire, #333)', 'stroke-width': 2 }, svg);
      }
      return name;
    }

    function meter(x, y, letter, color) {
      S('circle', { cx: x, cy: y, r: 15, fill: 'var(--surface)', stroke: color, 'stroke-width': 2.5 }, svg);
      txt(x, y + 6, letter, { class: 'ray-medium', fill: color, 'font-weight': 700 });
    }

    function draw() {
      svg.innerHTML = '';
      const r = st.res, topo = st.topo;
      const L = 60, TOP = 50, BOT = 250, RX = 580, MID = 150;
      const vCol = '#1f4fb0', aCol = '#c0392b';
      // terminals of each voltmeter target in this layout: [pA, pB, voltmeter centre]
      const P = {};
      // battery / supply symbol on the left side
      line([[L, TOP], [L, MID - 12]]); line([[L, MID + 12], [L, BOT]]);
      S('line', { x1: L - 20, y1: MID - 8, x2: L + 20, y2: MID - 8, stroke: 'var(--wire, #333)', 'stroke-width': 3 }, svg);
      S('line', { x1: L - 10, y1: MID + 8, x2: L + 10, y2: MID + 8, stroke: 'var(--wire, #333)', 'stroke-width': 7 }, svg);
      txt(L - 30, MID - 4, '+', { class: 'ray-medium' });
      txt(L - 30, MID + 22, '−', { class: 'ray-medium' });
      txt(L + 26, MID + 6, `${N(st.U, 0)} V`, { 'text-anchor': 'start' });
      P.src = [[L, TOP + 40], [L, BOT - 40], [L + 95, MID]];
      // ammeter in the top line
      const AX = 170;
      line([[L, TOP], [AX - 15, TOP]]);
      meter(AX, TOP, 'A', aCol);
      if (st.showFuse && st.fuse > 0) {
        S('rect', { x: 92, y: TOP - 7, width: 36, height: 14, fill: 'var(--surface)', stroke: 'var(--wire, #333)', 'stroke-width': 2.5 }, svg);
        if (!st.fuseBlown) line([[92, TOP], [128, TOP]]);
      }
      txt(AX, TOP - 22, `${N(r.shownI, 1)} mA`, { fill: aCol });
      const names = [1, 2].map(i => slotNameOf(st, i));
      const lab = (x, y, i) => {
        const k = i === 1 ? st.c1 : st.c2;
        const t = txt(x, y, names[i - 1] + ': ' + T(PARTS[k].name));
        // line height from the real font (larger on phones)
        if (st.blown[i - 1]) txt(x, y + Math.max(20, t.getBBox().height * 0.95), T(STR.blown), { fill: '#c0392b' });
      };
      if (topo === 'parallel') {
        const NL = 280, NR = 520, Y1 = 110, Y2 = 210, X = 400;
        line([[AX + 15, TOP], [NL, TOP], [NL, Y2]]);
        line([[NL, Y1], [X - 40, Y1]]); line([[X + 40, Y1], [NR, Y1]]);
        line([[NL, Y2], [X - 40, Y2]]); line([[X + 40, Y2], [NR, Y2]]);
        line([[NR, Y1], [NR, BOT + 40], [L, BOT + 40], [L, BOT]]);
        [[NL, Y1], [NR, Y2]].forEach(([x, y]) => S('circle', { cx: x, cy: y, r: 5, fill: 'var(--wire, #333)' }, svg));
        part(st.c1, X, Y1, r.b1, st.blown[0]); part(st.c2, X, Y2, r.b2, st.blown[1]);
        lab(X, Y1 + 42, 1); lab(X, Y2 + 42, 2);
        P.s1 = [[X - 40, Y1], [X + 40, Y1], [X, Y1 - 38]];
        P.s2 = [[X - 40, Y2], [X + 40, Y2], [X, Y2 - 38]];
      } else {
        line([[AX + 15, TOP], [RX, TOP], [RX, BOT]]);
        const single = topo === 'single';
        const X1 = single ? 380 : 230, X2 = 430;
        line([[RX, BOT], single ? [X1 + 40, BOT] : [X2 + 40, BOT]]);
        part(st.c1, X1, BOT, r.b1, st.blown[0]);
        if (!single) { line([[X2 - 40, BOT], [X1 + 40, BOT]], { 'stroke-width': 4 }); part(st.c2, X2, BOT, r.b2, st.blown[1]); }
        line([[X1 - 40, BOT], [L, BOT]]);
        lab(X1, BOT + 44, 1);
        if (!single) lab(X2, BOT + 44, 2);
        P.s1 = [[X1 - 40, BOT], [X1 + 40, BOT], [X1, BOT - 58]];
        P.s2 = [[X2 - 40, BOT], [X2 + 40, BOT], [X2, BOT - 58]];
        P.w = [[X1 + 44, BOT], [X2 - 44, BOT], [(X1 + X2) / 2, BOT - 58]];
        P.both = [[X1 - 40, BOT], [X2 + 40, BOT], [(X1 + X2) / 2, BOT - 108]];
      }
      // voltmeter across the chosen target
      const tg = P[st.vAt];
      if (tg) {
        const [a, b, c] = tg;
        const dash = { stroke: vCol, 'stroke-width': 2, 'stroke-dasharray': '6 4' };
        if (st.vAt === 'src') { line([a, [c[0], a[1]], [c[0], c[1] - 15]], dash); line([b, [c[0], b[1]], [c[0], c[1] + 15]], dash); }
        else { line([a, [a[0], c[1]], [c[0] - 15, c[1]]], dash); line([b, [b[0], c[1]], [c[0] + 15, c[1]]], dash); }
        [a, b].forEach(p => S('circle', { cx: p[0], cy: p[1], r: 4, fill: vCol }, svg));
        meter(c[0], c[1], 'V', vCol);
        // beside the meter for the supply and for the parallel branches (above it would sit on holder 1's name),
        // past the dashed lead on the right
        const side = st.vAt === 'src' ? 22 : topo === 'parallel' ? 48 : 0;
        txt(c[0] + side, c[1] + (side ? 6 : -22), `${N(r.shownU, 2)} V`, { fill: vCol, 'text-anchor': side ? 'start' : 'middle', 'font-weight': 600 });
      }

      readout.textContent = `${T(STR.volt)} (${vatLabel(st.vAt)}): U = ${N(r.shownU, 2)} V  ·  ${T(STR.amp)}: I = ${N(r.shownI, 1)} mA`
        + (st.power ? `  ·  ${T(STR.power)} P = U · I = ${N(st.U * r.shownI / 1000, 2)} W` : '');
      timerBtn.textContent = T(st.timer.run ? STR.stop : STR.start);
      timerReset.textContent = T(STR.reset);
      timerOut.textContent = `t = ${N(st.timer.t, 1)} s  ·  ${T(STR.energy)} E = ${N(st.timer.E, 1)} J`;
      recBtn.textContent = '＋ ' + T(STR.record);
      clrBtn.textContent = T(STR.clear);
      clrBtn.hidden = !st.records.length;
      drawTable();
      hint.textContent = T(STR.hint);
      svg.setAttribute('aria-label', readout.textContent);
    }

    function drawTable() {
      tableBox.innerHTML = '';
      if (!st.records.length) return;
      const tbl = el('table', { class: 'meter-table' });
      const row = (hd, f) => tbl.append(el('tr', {}, el('th', { html: hd }), ...st.records.map(x => el('td', { text: f(x) }))));
      const circ = x => x.topo === 'single' ? T(PARTS[x.c1].name)
        : `${T(PARTS[x.c1].name)} ${x.topo === 'series' ? '+' : '‖'} ${T(PARTS[x.c2].name)}`;
      const COLS = {
        circ: () => row(T(STR.circ), circ),
        c1: () => row(T(STR.part), x => T(PARTS[x.c1].name)),
        U: () => row('U', x => `${N(x.U, 0)} V`),
        vAt: () => row(T(STR.vAt), x => vatLabel(x.vAt, x)),
        Uv: () => row('U<sub>V</sub>', x => `${N(x.Uv, 2)} V`),
        I: () => row('I', x => `${N(x.I, 1)} mA`),
        R: () => row('R = U / I', x => x.I > 0 ? `${N(x.U / (x.I / 1000), 1)} Ω` : '–'),
        P: () => row('P = U · I', x => `${N(x.U * x.I / 1000, 2)} W`)
      };
      st.cols.forEach(c => COLS[c] && COLS[c]());
      tableBox.append(el('div', { class: 'sim-readout' }, T(STR.table)), tbl);
    }

    function tick() {
      const t = performance.now();
      const dt = lastT ? Math.min(2, (t - lastT) / 1000) : 0;
      lastT = t;
      if (st.timer.run) {
        st.timer.t += dt;
        st.timer.E += st.U * st.res.I * dt;
        timerOut.textContent = `t = ${N(st.timer.t, 1)} s  ·  ${T(STR.energy)} E = ${N(st.timer.E, 1)} J`;
        if (Math.floor(st.timer.t * 2) !== Math.floor((st.timer.t - dt) * 2) && api) api.changed();
      }
    }

    const api_ = {
      get state() { return st; },
      PARTS, isLamp, vatsFor,
      mount(stage, controls, a) { api = a; build(stage, controls); update(true); if (!raf) raf = setInterval(tick, 100); },
      apply(cfg) {
        const keepBlown = !('c1' in cfg || 'c2' in cfg || 'U' in cfg || 'topo' in cfg);
        Object.assign(st, cfg);
        if (cfg.records) st.records = cfg.records.slice();
        if (!cfg.locked) st.locked = [];
        if (!keepBlown) st.blown = [false, false];
        if ('c1' in cfg || 'c2' in cfg || 'U' in cfg || 'topo' in cfg || 'power' in cfg) resetTimer();
        if ('fuse' in cfg && !('fuseBlown' in cfg)) { st.fuseBlown = false; st.fuseCount = 0; }
        update(true);
      },
      newFuse() { if (locked('newfuse')) return; st.fuseBlown = false; update(); },
      setU(u) {
        if (locked('U')) return;
        const v = Math.max(0, Math.min(12, Math.round(u)));
        if (v !== st.U) { st.U = v; resetTimer(); update(); }
      },
      setVAt(v) {
        if (locked('vAt') || !vatsFor(st.topo).includes(v) || v === st.vAt) return;
        st.vAt = v; update();
      },
      toggleTimer() {
        if (locked('timer')) return;
        st.timer.run = !st.timer.run;
        update();
      },
      /** testing aid: let the stopwatch run for `s` seconds at once */
      runFor(s) { st.timer.t += s; st.timer.E += st.U * st.res.I * s; update(); },
      record() {
        if (locked('record')) return;
        const r = st.res;
        const rec = { topo: st.topo, c1: st.c1, c2: st.c2, U: st.U, vAt: st.vAt, Uv: r.shownU, I: r.shownI };
        const same = x => x.topo === rec.topo && x.c1 === rec.c1 && (rec.topo === 'single' || x.c2 === rec.c2) && x.U === rec.U && x.vAt === rec.vAt;
        st.records = st.records.filter(x => !same(x)).concat(rec).slice(-12);
        update();
      },
      relabel() { Object.keys(ctl).forEach(k => ctl[k].relabel()); update(true); }
    };
    return api_;
  };
})();
