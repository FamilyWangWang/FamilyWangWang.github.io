/* Säuren und Basen – Titration / 滴定 / titration.
   20 mL hydrochloric acid (c_A = 0.1 mol/L, or an "unknown" value) with bromothymol blue in a flask; sodium hydroxide
   solution c_B = 0.1 mol/L from a 50 mL burette. Volume added v in steps of 0.1 mL (stored as an integer in tenths).
   pH of the mixture (strong acid + strong base, 25 °C):
     d = (c_A·V_A − c_B·V) / (V_A + V)  (excess acid in mol/L, negative = excess base)
     [H₃O⁺] = (d + √(d² + 4·10⁻¹⁴)) / 2,  pH = −lg [H₃O⁺]
   e.g. 19.9 mL → pH 3.60, 20.0 mL → 7.00, 20.1 mL → 10.40.
   Bromothymol blue: yellow below pH 6.0, green 6.0…7.6, blue above 7.6.
   This file holds the logic, the controls and the titration curve (SVG); sims/titration3d.js renders 3D.

   apply(cfg) keys: cA, unknown (bool: hide c_A), v (tenths of mL), reset (clears seen), locked (any of 'add', 'refill')
   state: cA, VA, cB, v, flow, unknown, pts [[v, pH]], seen ('green', 'green|u', 'over'), res { V, pH, col, zone } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d) => I18N.num(x, d);
  const STR = {
    add1: { de: '+ 1 mL', zh: '+ 1 mL', en: '+ 1 mL' }, add01: { de: '+ 0,1 mL (Tropfen)', zh: '+ 0.1 mL（一滴）', en: '+ 0.1 mL (drop)' },
    flow: { de: 'Hahn offen', zh: '打开活塞', en: 'Tap open' }, refill: { de: 'Neu ansetzen', zh: '重新开始', en: 'Start again' },
    read: { de: 'V(Natronlauge) = {v} mL · pH = {p}', zh: 'V（氢氧化钠溶液）= {v} mL · pH = {p}', en: 'V(NaOH solution) = {v} mL · pH = {p}' },
    acid: { de: '20 mL Salzsäure, c = {c} mol/L', zh: '20 mL 盐酸，c = {c} mol/L', en: '20 mL hydrochloric acid, c = {c} mol/L' },
    unknown: { de: '?', zh: '？', en: '?' },
    zone: { y: { de: 'gelb – sauer', zh: '黄色——酸性', en: 'yellow – acidic' }, g: { de: 'grün – neutral', zh: '绿色——中性', en: 'green – neutral' }, b: { de: 'blau – basisch', zh: '蓝色——碱性', en: 'blue – basic' } },
    axV: { de: 'V(Natronlauge) in mL', zh: 'V（氢氧化钠溶液）/ mL', en: 'V(NaOH solution) in mL' }
  };
  const KW = 1e-14;
  const lerp = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * t));
  const YEL = [232, 196, 40], GRN = [62, 160, 84], BLU = [38, 88, 196];
  const color = pH => pH <= 6 ? YEL : pH >= 7.6 ? BLU : pH < 6.8 ? lerp(YEL, GRN, (pH - 6) / 0.8) : lerp(GRN, BLU, (pH - 6.8) / 0.8);

  window.Sims = window.Sims || {};
  window.Sims.titration = function (init) {
    const st = Object.assign({ cA: 0.1, VA: 20, cB: 0.1, v: 0, flow: false, unknown: false, pts: [], seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, acidLine, readout, b1, b01, bRefill, timer = null;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const pHof = v => { const V = v / 10, d = (st.cA * st.VA - st.cB * V) / (st.VA + V); return -Math.log10((d + Math.sqrt(d * d + 4 * KW)) / 2); };

    function compute() {
      const pH = pHof(st.v), zone = pH < 6 ? 'y' : pH <= 7.6 ? 'g' : 'b';
      st.res = { V: st.v / 10, pH, col: color(pH), zone };
      if (!st.pts.length || st.pts[st.pts.length - 1][0] !== st.v) st.pts.push([st.v, pH]);
      if (zone === 'g') see(st.unknown ? 'green|u' : 'green');
      if (zone === 'b') see('over');
    }
    function add(n) { if (locked('add')) return; st.v = Math.min(450, st.v + n); update(); }
    function setFlow(on) {
      st.flow = on && !locked('add');
      if (st.flow && !timer) timer = setInterval(() => { if (!st.flow || st.v >= 450) { st.flow = false; clearInterval(timer); timer = null; update(); return; } add(1); }, 120);
    }

    function build(stage, controls) {
      acidLine = el('div', { class: 'titr-acid' });
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'titr-svg'); svg.setAttribute('viewBox', '0 0 320 204');
      stage.append(acidLine, svg);
      b1 = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => add(10) });
      b01 = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => add(1) });
      ctl.flow = Controls.toggle({ label: () => T(STR.flow), value: false, onChange: v => { setFlow(v); update(); } });
      bRefill = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('refill')) return; st.flow = false; st.v = 0; st.pts = []; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, b1, b01), el('div', { class: 'lens-ctl' }, ctl.flow.el, bRefill), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, anchor = 'middle', size = 11) => { const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = s; t.style.cssText = `font-size:${size}px;fill:#55615c;font-family:var(--font)`; };
      svg.innerHTML = '';
      const L = 34, R = 310, Tp = 18, B = 172, X = v => L + (R - L) * v / 40, Y = p => B - (B - Tp) * p / 14;
      S_('rect', { x: L, y: Y(7.6), width: R - L, height: Y(6) - Y(7.6), style: 'fill:rgba(62,160,84,.16)' });
      for (let p = 0; p <= 14; p += 2) { S_('line', { x1: L, y1: Y(p), x2: R, y2: Y(p), style: 'stroke:#e2ddd2;stroke-width:1' }); txt(L - 5, Y(p) + 4, String(p), 'end'); }
      for (let v = 0; v <= 40; v += 10) { S_('line', { x1: X(v), y1: Tp, x2: X(v), y2: B, style: 'stroke:#e2ddd2;stroke-width:1' }); txt(X(v), B + 13, String(v)); }
      S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f;stroke-width:1' });
      txt(L, 10, 'pH', 'middle', 11);
      txt((L + R) / 2, B + 27, T(STR.axV));
      const pts = st.pts.filter(([v]) => v <= 400).sort((a, b) => a[0] - b[0]);
      if (pts.length > 1) S_('polyline', { points: pts.map(([v, p]) => `${X(v / 10).toFixed(1)},${Y(p).toFixed(1)}`).join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      pts.forEach(([v, p]) => S_('circle', { cx: X(v / 10), cy: Y(p), r: 2.2, style: `fill:rgb(${color(p).join(',')});stroke:#1d2724;stroke-width:.6` }));
    }

    function update() {
      compute();
      const r = st.res;
      b1.textContent = T(STR.add1); b01.textContent = T(STR.add01);
      b1.disabled = b01.disabled = locked('add') || st.flow || st.v >= 450;
      ctl.flow.set(st.flow); ctl.flow.disable(locked('add'));
      bRefill.textContent = T(STR.refill); bRefill.hidden = locked('refill') || st.v === 0;
      acidLine.textContent = T(STR.acid).replace('{c}', st.unknown ? T(STR.unknown) : N_(st.cA, 2));
      readout.textContent = T(STR.read).replace('{v}', N_(r.V, 1)).replace('{p}', N_(r.pH, 2)) + ' · ' + T(STR.zone[r.zone]);
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      color,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['cA', 'unknown'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('v' in cfg) { st.v = cfg.v; st.pts = []; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        if (locked('add')) st.flow = false;
        update();
      },
      add(n) { add(n); },
      relabel() { ctl.flow.relabel(); update(); }
    };
  };
})();
