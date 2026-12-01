/* Atombau und Bindung – Elektronenpaarbindung / 共价键 / covalent bonding.
   mode 'approach': two hydrogen atoms at distance d (25…300 pm). Energy model curve (Morse):
                    E(d) = D·(1 − e^(−a(d − d₀)))² − D, D = 436 kJ/mol, d₀ = 74 pm, a = 0.0194 /pm
                    → E(74) = −436, E(150) ≈ −177, E(40) ≈ −56, E(35) ≈ +122 kJ/mol.
   mode 'octet'   : Lewis structures (valence dashes, all lone pairs) of H2, Cl2, HCl, H2O, O2, N2; the toggle draws a
                    circle around every atom and counts its electrons (bonding pairs count for both atoms): 8, H: 2.
   This file holds logic, controls and the 2D panel; covalent3d.js renders 3D (models from chemie/shared/molecules.js).

   apply(cfg) keys: mode, d, mol, mols, octet, reset, locked (any of 'd', 'mol', 'octet')
   state: mode, d, mol, octet, seen ('min', 'close', 'oct|N2' …), res { E } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 0) => I18N.num(x, d);
  const D = 436, D0 = 74, A = 0.0194;
  const energy = d => { const x = 1 - Math.exp(-A * (d - D0)); return D * x * x - D; };
  const SUB = f => f.replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);
  // Lewis layouts: atoms along a line (x in units), bond order between neighbours, lone pairs per atom
  const LEWIS = {
    H2:  { at: [['H', -1], ['H', 1]], b: [1], lp: [[], []] },
    Cl2: { at: [['Cl', -1], ['Cl', 1]], b: [1], lp: [['up', 'down', 'left'], ['up', 'down', 'right']] },
    HCl: { at: [['H', -1], ['Cl', 1]], b: [1], lp: [[], ['up', 'down', 'right']] },
    H2O: { at: [['H', -2], ['O', 0], ['H', 2]], b: [1, 1], lp: [[], ['up', 'down'], []] },
    O2:  { at: [['O', -1], ['O', 1]], b: [2], lp: [['up', 'down'], ['up', 'down']] },
    N2:  { at: [['N', -1], ['N', 1]], b: [3], lp: [['left'], ['right']] }
  };
  const STR = {
    d: { de: 'Abstand der Kerne d', zh: '原子核间距 d', en: 'Distance between the nuclei d' },
    mol: { de: 'Molekül', zh: '分子', en: 'Molecule' },
    octet: { de: 'Elektronen um jedes Atom zählen', zh: '数每个原子周围的电子', en: 'count the electrons around each atom' },
    readA: { de: 'd = {d} pm · Energie E = {E} kJ/mol', zh: 'd = {d} pm · 能量 E = {E} kJ/mol', en: 'd = {d} pm · energy E = {E} kJ/mol' },
    minA: { de: ' · Minimum: Bindungslänge 74 pm', zh: ' · 最低点：键长 74 pm', en: ' · minimum: bond length 74 pm' },
    repel: { de: ' · die Kerne stoßen sich ab', zh: ' · 原子核互相排斥', en: ' · the nuclei repel each other' },
    readO: { de: '{m} insgesamt: {b} bindende und {l} freie Elektronenpaare', zh: '{m} 一共：{b} 对成键电子对，{l} 对孤电子对', en: '{m} in total: {b} bonding and {l} lone pairs' },
    axD: { de: 'Abstand d in pm', zh: '距离 d / pm', en: 'distance d in pm' }, axE: { de: 'E in kJ/mol', zh: 'E / (kJ/mol)', en: 'E in kJ/mol' }
  };

  window.Sims = window.Sims || {};
  window.Sims.covalent = function (init) {
    const st = Object.assign({ mode: 'approach', d: 250, mol: 'Cl2', mols: Object.keys(LEWIS), octet: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      st.res = { E: energy(st.d) };
      if (st.mode === 'approach') { if (Math.abs(st.d - D0) <= 2) see('min'); if (st.d <= 35) see('close'); }
      else if (st.octet) see('oct|' + st.mol);
    }
    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg');
      stage.append(svg);
      ctl.d = Controls.slider({ label: () => T(STR.d), min: 25, max: 300, step: 1, value: st.d, format: v => `${Math.round(v)} pm`, onChange: v => { if (locked('d')) return; st.d = Math.round(v); update(); } });
      ctl.mol = Controls.segmented({ label: () => T(STR.mol), options: Object.keys(LEWIS).map(k => ({ value: k, label: () => SUB(k) })), value: st.mol,
        onChange: v => { if (locked('mol')) return; st.mol = v; update(); } });
      ctl.octet = Controls.toggle({ label: () => T(STR.octet), value: st.octet, onChange: v => { if (locked('octet')) return; st.octet = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.d.el, ctl.mol.el, ctl.octet.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, anchor = 'middle') => { const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      if (st.mode === 'approach') {
        svg.setAttribute('viewBox', '0 0 320 200');
        const L = 44, R = 310, Tp = 12, B = 168, X = d => L + (R - L) * d / 300, Y = E => Tp + (B - Tp) * (200 - E) / 700;
        S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f' });
        for (let E = -400; E <= 200; E += 200) { S_('line', { x1: L, y1: Y(E), x2: R, y2: Y(E), style: `stroke:${E === 0 ? '#8a958f' : '#e2ddd2'}` }); txt(L - 4, Y(E) + 4, String(E), 'font-size:10px;fill:#55615c;font-family:var(--font)', 'end'); }
        for (let d = 0; d <= 300; d += 50) txt(X(d), B + 13, String(d), 'font-size:10px;fill:#55615c;font-family:var(--font)');
        txt((L + R) / 2, B + 27, T(STR.axD), 'font-size:10px;fill:#55615c;font-family:var(--font)');
        txt(L, Tp - 2, T(STR.axE), 'font-size:10px;fill:#55615c;font-family:var(--font)', 'start');
        const pts = []; for (let d = 25; d <= 300; d += 2) { const E = energy(d); if (E <= 200) pts.push(`${X(d).toFixed(1)},${Y(E).toFixed(1)}`); }
        S_('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#2f6fae;stroke-width:2' });
        const E = st.res.E;
        if (E <= 200) S_('circle', { cx: X(st.d), cy: Y(E), r: 5, style: 'fill:#d8392c;stroke:#fff;stroke-width:1.5' });
        else S_('path', { d: `M${X(st.d) - 5},${Tp + 9} L${X(st.d) + 5},${Tp + 9} L${X(st.d)},${Tp + 1} Z`, style: 'fill:#d8392c' });
        return;
      }
      const M = LEWIS[st.mol], u = M.at.length === 3 ? 58 : 46, cx = 160, cy = 74;
      svg.setAttribute('viewBox', '0 0 320 150');
      const pos = M.at.map(([, x]) => cx + x * u / (M.at.length === 3 ? 2 : 1) * (M.at.length === 3 ? 1.6 : 1));
      const line = (x1, y1, x2, y2) => S_('line', { x1, y1, x2, y2, style: 'stroke:#1d2724;stroke-width:3;stroke-linecap:round' });
      const hw = i => (M.at[i][0].length > 1 ? 18 : 11) + 5;
      M.b.forEach((o, i) => { const a = pos[i] + hw(i), b = pos[i + 1] - hw(i + 1), offs = o === 1 ? [0] : o === 2 ? [-5, 5] : [-8, 0, 8]; offs.forEach(dy => line(a, cy + dy, b, cy + dy)); });
      M.at.forEach(([s], i) => {
        txt(pos[i], cy + 9, s, 'font-size:26px;font-weight:700;fill:#1d2724;font-family:var(--font)');
        const w = s.length > 1 ? 22 : 16;
        M.lp[i].forEach(dir => ({ up: () => line(pos[i] - 9, cy - 24, pos[i] + 9, cy - 24), down: () => line(pos[i] - 9, cy + 25, pos[i] + 9, cy + 25),
          left: () => line(pos[i] - w - 5, cy - 9, pos[i] - w - 5, cy + 9), right: () => line(pos[i] + w + 5, cy - 9, pos[i] + w + 5, cy + 9) })[dir]());
        if (st.octet) {
          const bonds = (M.b[i - 1] || 0) + (M.b[i] || 0), n = 2 * bonds + 2 * M.lp[i].length, H = s === 'H';
          S_('circle', { cx: pos[i], cy, r: H ? 30 : 38, style: `fill:none;stroke:${H ? '#2f6fd6' : '#d0632c'};stroke-width:2;stroke-dasharray:5 4` });
          txt(pos[i], cy + (H ? 52 : 62), n + ' e⁻', `font-size:13px;font-weight:700;fill:${H ? '#2f6fd6' : '#d0632c'};font-family:var(--font)`);
        }
      });
    }

    function update() {
      compute();
      const ap = st.mode === 'approach';
      ctl.d.set(st.d); ctl.d.disable(locked('d')); ctl.d.el.style.display = ap ? '' : 'none';
      ctl.mol.set(st.mol); ctl.mol.disable(locked('mol')); ctl.mol.el.style.display = ap || st.mols.length < 2 ? 'none' : '';
      [...ctl.mol.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.mols.includes(Object.keys(LEWIS)[i]) ? '' : 'none'; });
      ctl.octet.set(st.octet); ctl.octet.disable(locked('octet')); ctl.octet.el.style.display = ap ? 'none' : '';
      if (ap) {
        const E = st.res.E;
        readout.textContent = T(STR.readA).replace('{d}', st.d).replace('{E}', (E > 0 ? '+' : E < 0 ? '−' : '') + N_(Math.abs(E))) + (Math.abs(st.d - D0) <= 2 ? T(STR.minA) : E > 0 ? T(STR.repel) : '');
      } else {
        const M = LEWIS[st.mol];
        readout.textContent = T(STR.readO).replace('{m}', SUB(st.mol)).replace('{b}', M.b.reduce((a, b) => a + b, 0)).replace('{l}', M.lp.flat().length);
      }
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      energy, LEWIS,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('mols' in cfg) st.mols = cfg.mols.slice();
        ['mode', 'd', 'mol', 'octet'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
