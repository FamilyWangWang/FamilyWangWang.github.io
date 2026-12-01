/* Säuren und Basen – Titration / 滴定 / titration.
   20 mL acid (c_A = 0.1 mol/L, or an "unknown" value) with an indicator in a flask; sodium hydroxide solution
   c_B = 0.1 mol/L from a 50 mL burette. Volume added v in steps of 0.1 mL (stored as an integer in tenths).
   Acids: hydrochloric acid HCl (strong) or acetic acid CH3COOH (weak, Ka = 1.74·10⁻⁵, pKa = 4.76).
   pH from the exact charge balance (25 °C), solved by bisection:
     [H₃O⁺] + [Na⁺] = [OH⁻] + [Cl⁻] + [CH₃COO⁻],  [OH⁻] = Kw / [H₃O⁺],  [CH₃COO⁻] = C·Ka / (Ka + [H₃O⁺])
   HCl: 19.9 mL → pH 3.60, 20.0 mL → 7.00, 20.1 mL → 10.40 (same as d = (c_A·V_A − c_B·V)/(V_A + V)).
   Acetic acid: start ≈ 2.88, 10 mL (half-equivalence) → 4.76 = pKa, 20 mL (equivalence) ≈ 8.73.
   Indicators (transition ranges): bromothymol blue 6.0–7.6 yellow/green/blue, phenolphthalein 8.2–10 colourless/pink,
   methyl orange 3.1–4.4 red/orange/yellow.
   This file holds the logic, the controls and the titration curve (SVG); sims/titration3d.js renders 3D.

   apply(cfg) keys: cA, acid ('HCl' | 'HAc'), acids, ind ('btb' | 'pp' | 'mo'), inds, unknown (bool), v (tenths of mL),
                    reset (clears seen), locked (any of 'add', 'refill', 'acid', 'ind')
   state: cA, VA, cB, v, flow, unknown, acid, ind, pts [[v, pH]],
          seen ('green', 'green|u', 'over' for bromothymol blue; 'mid|<ind>|<acid>' when the indicator is in its
                transition range; 'half|<acid>' at exactly 10.0 mL), res { V, pH, col, zone } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d) => I18N.num(x, d);
  const KW = 1e-14;
  const ACID = {
    HCl: { Ka: null, name: { de: 'Salzsäure', zh: '盐酸', en: 'hydrochloric acid' } },
    HAc: { Ka: 1.74e-5, name: { de: 'Essigsäure', zh: '醋酸', en: 'acetic acid' } }
  };
  const lerp = (a, b, t) => a.map((x, i) => Math.round(x + (b[i] - x) * Math.max(0, Math.min(1, t))));
  const IND = {
    btb: { lo: 6.0, hi: 7.6, cols: [[232, 196, 40], [62, 160, 84], [38, 88, 196]], name: { de: 'Bromthymolblau', zh: '溴百里酚蓝', en: 'bromothymol blue' },
           zone: [{ de: 'gelb – sauer', zh: '黄色——酸性', en: 'yellow – acidic' }, { de: 'grün – neutral', zh: '绿色——中性', en: 'green – neutral' }, { de: 'blau – basisch', zh: '蓝色——碱性', en: 'blue – basic' }] },
    pp:  { lo: 8.2, hi: 10.0, cols: [[236, 238, 240], [240, 150, 200], [200, 30, 140]], name: { de: 'Phenolphthalein', zh: '酚酞', en: 'phenolphthalein' },
           zone: [{ de: 'farblos', zh: '无色', en: 'colourless' }, { de: 'rosa – Umschlag', zh: '粉红——变色中', en: 'pink – changing' }, { de: 'pink', zh: '紫红色', en: 'deep pink' }] },
    mo:  { lo: 3.1, hi: 4.4, cols: [[214, 52, 40], [240, 140, 40], [240, 200, 60]], name: { de: 'Methylorange', zh: '甲基橙', en: 'methyl orange' },
           zone: [{ de: 'rot', zh: '红色', en: 'red' }, { de: 'orange – Umschlag', zh: '橙色——变色中', en: 'orange – changing' }, { de: 'gelb', zh: '黄色', en: 'yellow' }] }
  };
  const colorOf = (ind, pH) => { const I = IND[ind], m = (I.lo + I.hi) / 2; return pH <= I.lo ? I.cols[0] : pH >= I.hi ? I.cols[2] : pH < m ? lerp(I.cols[0], I.cols[1], (pH - I.lo) / (m - I.lo)) : lerp(I.cols[1], I.cols[2], (pH - m) / (I.hi - m)); };
  const STR = {
    add1: { de: '+ 1 mL', zh: '+ 1 mL', en: '+ 1 mL' }, add01: { de: '+ 0,1 mL (Tropfen)', zh: '+ 0.1 mL（一滴）', en: '+ 0.1 mL (drop)' },
    flow: { de: 'Hahn offen', zh: '打开活塞', en: 'Tap open' }, refill: { de: 'Neu ansetzen', zh: '重新开始', en: 'Start again' },
    acidSel: { de: 'Säure', zh: '酸', en: 'Acid' }, indSel: { de: 'Indikator', zh: '指示剂', en: 'Indicator' },
    read: { de: 'V(Natronlauge) = {v} mL · pH = {p}', zh: 'V（氢氧化钠溶液）= {v} mL · pH = {p}', en: 'V(NaOH solution) = {v} mL · pH = {p}' },
    acid: { de: '20 mL {a}, c = {c} mol/L · {i}', zh: '20 mL {a}，c = {c} mol/L · {i}', en: '20 mL {a}, c = {c} mol/L · {i}' },
    unknown: { de: '?', zh: '？', en: '?' },
    axV: { de: 'V(Natronlauge) in mL', zh: 'V（氢氧化钠溶液）/ mL', en: 'V(NaOH solution) in mL' }
  };

  window.Sims = window.Sims || {};
  window.Sims.titration = function (init) {
    const st = Object.assign({ cA: 0.1, VA: 20, cB: 0.1, v: 0, flow: false, unknown: false, acid: 'HCl', acids: ['HCl'], ind: 'btb', inds: ['btb'], pts: [], seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, acidLine, readout, b1, b01, bRefill, timer = null;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    function pHof(v) {
      const V = v / 10, Vt = st.VA + V, C = st.cA * st.VA / Vt, Na = st.cB * V / Vt, Ka = ACID[st.acid].Ka;
      const f = pH => { const h = Math.pow(10, -pH), A = Ka == null ? C : C * Ka / (Ka + h); return h + Na - KW / h - A; };
      let lo = 0, hi = 14;
      for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; }
      return (lo + hi) / 2;
    }

    function compute() {
      const pH = pHof(st.v), I = IND[st.ind], zi = pH < I.lo ? 0 : pH <= I.hi ? 1 : 2;
      st.res = { V: st.v / 10, pH, col: colorOf(st.ind, pH), zone: zi };
      if (!st.pts.length || st.pts[st.pts.length - 1][0] !== st.v) st.pts.push([st.v, pH]);
      if (st.ind === 'btb' && st.acid === 'HCl') { if (zi === 1) see(st.unknown ? 'green|u' : 'green'); if (zi === 2) see('over'); }
      if (zi === 1) see(`mid|${st.ind}|${st.acid}`);
      if (st.v === 100) see('half|' + st.acid);
    }
    function add(n) { if (locked('add')) return; st.v = Math.min(450, st.v + n); update(); }
    function setFlow(on) {
      st.flow = on && !locked('add');
      if (st.flow && !timer) timer = setInterval(() => { if (!st.flow || st.v >= 450) { st.flow = false; clearInterval(timer); timer = null; update(); return; } add(1); }, 120);
    }
    const restart = () => { st.flow = false; st.v = 0; st.pts = []; };

    function build(stage, controls) {
      acidLine = el('div', { class: 'titr-acid' });
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'titr-svg'); svg.setAttribute('viewBox', '0 0 320 204');
      stage.append(acidLine, svg);
      b1 = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => add(10) });
      b01 = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => add(1) });
      ctl.flow = Controls.toggle({ label: () => T(STR.flow), value: false, onChange: v => { setFlow(v); update(); } });
      bRefill = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('refill')) return; restart(); update(); } });
      ctl.acid = Controls.segmented({ label: () => T(STR.acidSel), options: Object.keys(ACID).map(k => ({ value: k, label: () => T(ACID[k].name) })), value: st.acid,
        onChange: v => { if (locked('acid')) return; st.acid = v; restart(); update(); } });
      ctl.ind = Controls.segmented({ label: () => T(STR.indSel), options: Object.keys(IND).map(k => ({ value: k, label: () => T(IND[k].name) })), value: st.ind,
        onChange: v => { if (locked('ind')) return; st.ind = v; restart(); update(); } });
      ctl.acid.el.classList.add('ctl-wrap'); ctl.ind.el.classList.add('ctl-wrap');
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.acid.el, ctl.ind.el), el('div', { class: 'lens-ctl' }, b1, b01), el('div', { class: 'lens-ctl' }, ctl.flow.el, bRefill), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, anchor = 'middle', size = 11) => { const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = s; t.style.cssText = `font-size:${size}px;fill:#55615c;font-family:var(--font)`; };
      svg.innerHTML = '';
      const L = 34, R = 310, Tp = 18, B = 172, X = v => L + (R - L) * v / 40, Y = p => B - (B - Tp) * p / 14, I = IND[st.ind];
      S_('rect', { x: L, y: Y(I.hi), width: R - L, height: Y(I.lo) - Y(I.hi), style: `fill:rgba(${I.cols[1].join(',')},.18)` });
      for (let p = 0; p <= 14; p += 2) { S_('line', { x1: L, y1: Y(p), x2: R, y2: Y(p), style: 'stroke:#e2ddd2;stroke-width:1' }); txt(L - 5, Y(p) + 4, String(p), 'end'); }
      for (let v = 0; v <= 40; v += 10) { S_('line', { x1: X(v), y1: Tp, x2: X(v), y2: B, style: 'stroke:#e2ddd2;stroke-width:1' }); txt(X(v), B + 13, String(v)); }
      S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f;stroke-width:1' });
      txt(L, 10, 'pH', 'middle', 11);
      txt((L + R) / 2, B + 27, T(STR.axV));
      const pts = st.pts.filter(([v]) => v <= 400).sort((a, b) => a[0] - b[0]);
      if (pts.length > 1) S_('polyline', { points: pts.map(([v, p]) => `${X(v / 10).toFixed(1)},${Y(p).toFixed(1)}`).join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
      pts.forEach(([v, p]) => S_('circle', { cx: X(v / 10), cy: Y(p), r: 2.2, style: `fill:rgb(${colorOf(st.ind, p).join(',')});stroke:#1d2724;stroke-width:.6` }));
    }

    function update() {
      compute();
      const r = st.res;
      b1.textContent = T(STR.add1); b01.textContent = T(STR.add01);
      b1.disabled = b01.disabled = locked('add') || st.flow || st.v >= 450;
      ctl.flow.set(st.flow); ctl.flow.disable(locked('add'));
      bRefill.textContent = T(STR.refill); bRefill.hidden = locked('refill') || st.v === 0;
      ctl.acid.set(st.acid); ctl.acid.disable(locked('acid')); ctl.acid.el.style.display = st.acids.length > 1 ? '' : 'none';
      ctl.ind.set(st.ind); ctl.ind.disable(locked('ind')); ctl.ind.el.style.display = st.inds.length > 1 ? '' : 'none';
      [...ctl.ind.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.inds.includes(Object.keys(IND)[i]) ? '' : 'none'; });
      acidLine.textContent = T(STR.acid).replace('{a}', T(ACID[st.acid].name)).replace('{c}', st.unknown ? T(STR.unknown) : N_(st.cA, 2)).replace('{i}', T(IND[st.ind].name));
      readout.textContent = T(STR.read).replace('{v}', N_(r.V, 1)).replace('{p}', N_(r.pH, 2)) + ' · ' + T(IND[st.ind].zone[r.zone]);
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      color: p => colorOf(st.ind, p), pHof,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['acids', 'inds'].forEach(k => { if (k in cfg) st[k] = cfg[k].slice(); });
        ['cA', 'unknown', 'acid', 'ind'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('v' in cfg) { st.v = cfg.v; st.pts = []; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        if (locked('add')) st.flow = false;
        update();
      },
      add(n) { add(n); },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
