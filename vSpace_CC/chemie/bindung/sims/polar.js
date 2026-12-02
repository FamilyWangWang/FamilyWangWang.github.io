/* Atombau und Bindung – polare Bindungen und Wasserstoffbrücken / 极性键和氢键 / polar bonds and hydrogen bonds.
   mode 'mol'   : molecule (H2, HCl, H2O, NH3, CH4, CO2). Partial charges from the Pauling EN difference of every bond
                  (more electronegative atom −ΔEN, partner +ΔEN, summed per atom); dipole = Σ q·r (zero for the
                  symmetric CH4 and CO2). School rule used: ΔEN < 0.4 ≈ non-polar bond.
   mode 'stream': thin stream of water or hexane falling from a burette; a rubbed plastic rod at distance d (1…10 cm)
                  pulls the water stream sideways (model: 6 cm²/d², at most 4 cm); hexane barely moves (4 %).
   mode 'hbond' : ice-like cluster of five water molecules joined by hydrogen bonds; clicking the middle molecule marks
                  its four bridges. The 2D panel compares boiling points of hydrides (H2O 100 °C vs H2S −60 °C …).
   EN values from chemie/shared/elements.js. This file holds logic, controls and the 2D panel; polar3d.js renders 3D.

   apply(cfg) keys: mode, mol, mols, liquid, d, center, reset, locked (any of 'mol', 'liquid', 'd', 'pick')
   state: mode, mol, liquid, d, center, seen ('mol|CO2', 'bend|water', 'near|hexane', 'center') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 0) => I18N.num(x, d);
  const SUB = f => f.replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);
  const BOND = { H2: ['H', 'H'], HCl: ['H', 'Cl'], H2O: ['H', 'O'], NH3: ['H', 'N'], CH4: ['H', 'C'], CO2: ['C', 'O'] };
  const DIPOLE = { H2: false, HCl: true, H2O: true, NH3: true, CH4: false, CO2: false };
  const BP = [['H₂O', 100, 'H₂S', -60], ['NH₃', -33, 'PH₃', -88], ['HF', 20, 'HCl', -85], ['CH₄', -161, 'SiH₄', -112]];
  const STR = {
    mol: { de: 'Molekül', zh: '分子', en: 'Molecule' },
    liquid: { de: 'Flüssigkeit', zh: '液体', en: 'Liquid' }, water: { de: 'Wasser', zh: '水', en: 'water' }, hexane: { de: 'Hexan', zh: '己烷', en: 'hexane' },
    d: { de: 'Abstand des Stabs', zh: '棒的距离', en: 'Distance of the rod' },
    readM: { de: 'Bindung {a}–{b}: EN {ea} und {eb}, ΔEN = {d} → {pol} · Dipolmolekül: {dip}', zh: '{a}–{b} 键：EN {ea} 和 {eb}，ΔEN = {d} → {pol} · 极性分子：{dip}', en: 'Bond {a}–{b}: EN {ea} and {eb}, ΔEN = {d} → {pol} · dipole molecule: {dip}' },
    pol: { de: 'polar', zh: '极性键', en: 'polar' }, unpol: { de: 'unpolar', zh: '非极性键', en: 'non-polar' }, weak: { de: 'fast unpolar', zh: '几乎是非极性键', en: 'almost non-polar' },
    yes: { de: 'ja', zh: '是', en: 'yes' }, no: { de: 'nein', zh: '否', en: 'no' },
    readS: { de: '{liq}: Stab {d} cm entfernt, Strahl um {x} cm abgelenkt', zh: '{liq}：棒相距 {d} cm，液流偏转 {x} cm', en: '{liq}: rod {d} cm away, stream deflected by {x} cm' },
    readH: { de: 'Klick auf das mittlere Molekül zeigt seine Wasserstoffbrücken.', zh: '点击中间的分子，可以看到它的氢键。', en: 'Click the middle molecule to see its hydrogen bonds.' },
    readH2: { de: 'Das mittlere Molekül: 4 Wasserstoffbrücken – 2 über seine H-Atome, 2 über seine freien Elektronenpaare.', zh: '中间的分子：4 个氢键——2 个通过它的 H 原子，2 个通过它的孤电子对。', en: 'The middle molecule: 4 hydrogen bonds – 2 through its H atoms, 2 through its lone pairs.' },
    bp: { de: 'Siedetemperaturen in °C (Periode 2 / Periode 3)', zh: '沸点 / °C（第 2 周期 / 第 3 周期）', en: 'Boiling points in °C (period 2 / period 3)' },
    table: { de: ['Flüssigkeit', 'Moleküle', 'Dipole?'], zh: ['液体', '分子', '极性分子？'], en: ['Liquid', 'Molecules', 'Dipoles?'] }
  };

  window.Sims = window.Sims || {};
  window.Sims.polar = function (init) {
    const st = Object.assign({ mode: 'mol', mol: 'HCl', mols: Object.keys(BOND), liquid: 'water', d: 10, center: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, box, readout;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const EN = s => window.CHEM.PROPS.en[window.CHEM.find(s).z];
    const deflect = () => Math.min(4, 6 / (st.d * st.d)) * (st.liquid === 'water' ? 1 : 0.04);

    function compute() {
      if (st.mode === 'mol') see('mol|' + st.mol);
      if (st.mode === 'stream' && st.d <= 3) see(st.liquid === 'water' ? 'bend|water' : 'near|hexane');
      if (st.mode === 'hbond' && st.center) see('center');
    }
    function build(stage, controls) {
      box = el('div', { class: 'polar-box' });
      stage.append(box);
      ctl.mol = Controls.segmented({ label: () => T(STR.mol), options: Object.keys(BOND).map(k => ({ value: k, label: () => SUB(k) })), value: st.mol,
        onChange: v => { if (locked('mol')) return; st.mol = v; update(); } });
      ctl.liquid = Controls.segmented({ label: () => T(STR.liquid), options: ['water', 'hexane'].map(k => ({ value: k, label: () => T(STR[k]) })), value: st.liquid,
        onChange: v => { if (locked('liquid')) return; st.liquid = v; update(); } });
      ctl.d = Controls.slider({ label: () => T(STR.d), min: 1, max: 10, step: 0.5, value: st.d, format: v => `${N_(v, 1)} cm`, onChange: v => { if (locked('d')) return; st.d = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.mol.el, ctl.liquid.el, ctl.d.el), readout);
    }

    function drawPanel() {
      box.innerHTML = '';
      if (st.mode === 'mol') {
        const [a, b] = BOND[st.mol], ea = EN(a), eb = EN(b), neg = eb >= ea ? b : a, pos = neg === b ? a : b, d = Math.abs(eb - ea);
        box.innerHTML = `<div class="polar-bond"><span class="pb-atom">${d >= 0.4 ? '<i class="dp">δ+</i>' : ''}${pos}<small>${N_(EN(pos), 2)}</small></span>`
          + `<span class="pb-line ${d >= 0.4 ? 'is-pol' : ''}"></span><span class="pb-atom">${d >= 0.4 ? '<i class="dm">δ−</i>' : ''}${neg}<small>${N_(EN(neg), 2)}</small></span></div>`;
      } else if (st.mode === 'stream') {
        const t = el('table', { class: 'meter-table eq-table' }), H = T(STR.table);
        t.append(el('tr', {}, ...H.map(h => el('th', { text: h }))));
        t.append(el('tr', { class: st.liquid === 'water' ? 'is-ok' : '' }, el('th', { text: T(STR.water) }), el('td', { text: 'H₂O' }), el('td', { text: T(STR.yes) })));
        t.append(el('tr', { class: st.liquid === 'hexane' ? 'is-ok' : '' }, el('th', { text: T(STR.hexane) }), el('td', { text: 'C₆H₁₄' }), el('td', { text: T(STR.no) })));
        box.append(t);
      } else {
        const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 320 208'); svg.setAttribute('class', 'cov-svg');
        const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
        const txt = (x, y, s, css) => { const t = S_('text', { x, y, 'text-anchor': 'middle' }); t.textContent = s; t.style.cssText = css; };
        const Y = v => 110 - v * 0.42, css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
        S_('line', { x1: 10, y1: Y(0), x2: 310, y2: Y(0), style: 'stroke:#8a958f' });
        txt(160, 12, T(STR.bp), css);
        BP.forEach(([a, va, b, vb], i) => {
          const x = 22 + i * 76;
          [[a, va, '#2f6fae', 0], [b, vb, '#9fb3c8', 30]].forEach(([s, v, c, dx]) => {
            S_('rect', { x: x + dx, y: Math.min(Y(0), Y(v)), width: 26, height: Math.abs(Y(v) - Y(0)), style: `fill:${c}` });
            txt(x + dx + 13, v >= 0 ? Y(v) - 4 : Y(v) + 11, String(v).replace('-', '−'), 'font-size:9.5px;fill:#1d2724;font-weight:600;font-family:var(--font)');
            txt(x + dx + 13, 203, s, css); // below the lowest bar value (CH₄ −161 at y ≈ 189)
          });
        });
        box.append(svg);
      }
    }

    function update() {
      compute();
      const m = st.mode;
      ctl.mol.set(st.mol); ctl.mol.disable(locked('mol')); ctl.mol.el.style.display = m === 'mol' && st.mols.length > 1 ? '' : 'none';
      [...ctl.mol.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.mols.includes(Object.keys(BOND)[i]) ? '' : 'none'; });
      ctl.liquid.set(st.liquid); ctl.liquid.disable(locked('liquid')); ctl.liquid.el.style.display = m === 'stream' ? '' : 'none';
      ctl.d.set(st.d); ctl.d.disable(locked('d')); ctl.d.el.style.display = m === 'stream' ? '' : 'none';
      if (m === 'mol') {
        const [a, b] = BOND[st.mol], d = Math.abs(EN(a) - EN(b));
        readout.textContent = T(STR.readM).replace('{a}', a).replace('{b}', b).replace('{ea}', N_(EN(a), 2)).replace('{eb}', N_(EN(b), 2)).replace('{d}', N_(d, 2))
          .replace('{pol}', T(d === 0 ? STR.unpol : d < 0.4 ? STR.weak : STR.pol)).replace('{dip}', T(DIPOLE[st.mol] ? STR.yes : STR.no));
      } else if (m === 'stream') readout.textContent = T(STR.readS).replace('{liq}', T(STR[st.liquid])).replace('{d}', N_(st.d, 1)).replace('{x}', N_(deflect(), 1));
      else readout.textContent = T(st.center ? STR.readH2 : STR.readH);
      drawPanel();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      BOND, DIPOLE, EN, deflect,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('mols' in cfg) st.mols = cfg.mols.slice();
        ['mode', 'mol', 'liquid', 'd', 'center'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      pickCenter() { if (locked('pick')) return; st.center = !st.center; update(); },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
