/* Säuren und Basen – Puffer / 缓冲溶液 / buffers.
   Two beakers with universal indicator: 100 mL water, and 100 mL acetate buffer (acetic acid 0.1 mol/L + sodium acetate
   0.1 mol/L, pH 4.76). Each click adds 1 mL hydrochloric acid (1 mol/L) or 1 mL sodium hydroxide solution (1 mol/L)
   to BOTH beakers. pH from the exact charge balance (25 °C, Ka = 1.74·10⁻⁵), solved by bisection:
     [H₃O⁺] + [Na⁺] = [OH⁻] + [Cl⁻] + [CH₃COO⁻]
   e.g. +1 mL HCl: water 7.00 → 2.00, buffer 4.76 → 4.67; buffer falls below pH 4 after 8 mL (net) HCl.
   This file holds logic, controls and the diagram (pH against net acid added); buffer3d.js renders 3D.

   apply(cfg) keys: nCl, nNa (mL of acid / base added), reset, locked (any of 'acid', 'base')
   state: nCl, nNa, drop (last addition 'a' | 'b'), dropT, pts {water: [[x, pH]], buffer: [...]}, seen ('hcl1', 'naoh', 'broken') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const KW = 1e-14, KA = 1.74e-5;
  const UNI = [[210, 30, 40], [220, 40, 40], [230, 70, 40], [240, 120, 40], [245, 170, 40], [240, 210, 50], [200, 210, 60], [110, 180, 70], [60, 150, 110], [50, 110, 170], [60, 70, 160], [90, 50, 140], [110, 40, 120], [110, 40, 120], [110, 40, 120]];
  const color = pH => { const p = Math.max(0, Math.min(14, pH)), i = Math.min(13, Math.floor(p)), f = p - i; return UNI[i].map((x, k) => Math.round(x + (UNI[i + 1][k] - x) * f)); };
  function solve(V, Na, Cl, Cac) {
    const f = pH => { const h = Math.pow(10, -pH); return h + Na / V - KW / h - Cl / V - (Cac / V) * KA / (KA + h); };
    let lo = 0, hi = 14; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2;
  }
  const STR = {
    acid: { de: '+ 1 mL Salzsäure', zh: '+ 1 mL 盐酸', en: '+ 1 mL hydrochloric acid' }, base: { de: '+ 1 mL Natronlauge', zh: '+ 1 mL 氢氧化钠溶液', en: '+ 1 mL sodium hydroxide solution' },
    again: { de: 'Neu ansetzen', zh: '重新开始', en: 'Start again' },
    read: { de: 'zugegeben: {a} mL Säure, {b} mL Lauge (je 1 mol/L) · Wasser pH {w} · Puffer pH {p}', zh: '已加入：{a} mL 酸、{b} mL 碱（均为 1 mol/L）· 水 pH {w} · 缓冲溶液 pH {p}', en: 'added: {a} mL acid, {b} mL base (1 mol/L each) · water pH {w} · buffer pH {p}' },
    water: { de: 'Wasser', zh: '水', en: 'water' }, buffer: { de: 'Puffer', zh: '缓冲溶液', en: 'buffer' },
    axX: { de: 'Säure minus Lauge in mL', zh: '酸减去碱 / mL', en: 'acid minus base in mL' }
  };

  window.Sims = window.Sims || {};
  window.Sims.buffer = function (init) {
    const st = Object.assign({ nCl: 0, nNa: 0, drop: null, dropT: 0, pts: null, seen: [], locked: [] }, init);
    let api = null, svg, readout, bA, bB, bAgain;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const pHs = () => { const V = 100 + st.nCl + st.nNa; return { water: solve(V, st.nNa, st.nCl, 0), buffer: solve(V, 10 + st.nNa, st.nCl, 20) }; };
    const record = () => { const p = pHs(), x = st.nCl - st.nNa; if (!st.pts) st.pts = { water: [], buffer: [] }; ['water', 'buffer'].forEach(k => { if (!st.pts[k].some(q => q[0] === x)) st.pts[k].push([x, p[k]]); }); };

    function add(kind) {
      if (locked(kind === 'a' ? 'acid' : 'base')) return;
      if (kind === 'a') st.nCl++; else st.nNa++;
      st.drop = kind; st.dropT = performance.now();
      if (st.nCl >= 1) see('hcl1'); if (st.nNa >= 1) see('naoh');
      if (pHs().buffer < 4) see('broken');
      record(); update();
    }
    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg'); svg.setAttribute('viewBox', '0 0 320 190');
      stage.append(svg);
      bA = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => add('a') });
      bB = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => add('b') });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('acid') && locked('base')) return; st.nCl = 0; st.nNa = 0; st.pts = null; record(); update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, bA, bB, bAgain), readout);
    }
    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const L = 34, R = 310, Tp = 14, B = 156, X = x => L + (R - L) * (x + 12) / 24, Y = p => B - (B - Tp) * p / 14, css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
      S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f' });
      for (let p = 0; p <= 14; p += 2) { S_('line', { x1: L, y1: Y(p), x2: R, y2: Y(p), style: 'stroke:#e2ddd2' }); txt(L - 4, Y(p) + 4, String(p), css, 'end'); }
      for (let x = -12; x <= 12; x += 4) txt(X(x), B + 12, String(x).replace('-', '−'), css);
      S_('line', { x1: X(0), y1: Tp, x2: X(0), y2: B, style: 'stroke:#cfc8ba;stroke-dasharray:3 3' });
      txt(L, Tp - 4, 'pH', css, 'start'); txt((L + R) / 2, B + 26, T(STR.axX), css);
      [['water', '#8a958f'], ['buffer', '#2f6fae']].forEach(([k, c]) => {
        const pts = (st.pts ? st.pts[k] : []).filter(q => Math.abs(q[0]) <= 12).sort((a, b) => a[0] - b[0]);
        if (pts.length > 1) S_('polyline', { points: pts.map(([x, p]) => `${X(x).toFixed(1)},${Y(p).toFixed(1)}`).join(' '), style: `fill:none;stroke:${c};stroke-width:2` });
        pts.forEach(([x, p]) => S_('circle', { cx: X(x), cy: Y(p), r: 2.4, style: `fill:${c}` }));
        if (pts.length) { const l = pts[pts.length - 1]; txt(Math.min(R - 20, X(l[0]) + 4), Y(l[1]) - 6, T(STR[k]), `font-size:10px;font-weight:700;fill:${c};font-family:var(--font)`, 'start'); }
      });
    }
    function update() {
      bA.textContent = T(STR.acid); bB.textContent = T(STR.base); bAgain.textContent = T(STR.again);
      bA.disabled = locked('acid') || st.nCl >= 12; bB.disabled = locked('base') || st.nNa >= 12;
      bAgain.hidden = !(st.nCl || st.nNa) || (locked('acid') && locked('base'));
      const p = pHs();
      readout.textContent = T(STR.read).replace('{a}', st.nCl).replace('{b}', st.nNa).replace('{w}', N_(p.water)).replace('{p}', N_(p.buffer));
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      pHs, color,
      mount(stage, controls, a) { build(stage, controls); record(); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        let changed = false;
        ['nCl', 'nNa'].forEach(k => { if (k in cfg && cfg[k] !== st[k]) { st[k] = cfg[k]; changed = true; } });
        if (changed) { st.pts = null; record(); }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      add, relabel() { update(); }
    };
  };
})();
