/* Chemische Reaktionen – Reaktionsgleichungen ausgleichen / 配平化学方程式 / balancing equations.
   A reaction is a list of species [formula, side] (side 0 = reactants, 1 = products). The learner sets the
   coefficients (1…6); formulas (indices) are fixed. Balanced = every element has the same number of atoms on
   both sides; 'minimal' additionally needs gcd(coefficients) = 1. When balanced, "React" lets the atoms of the
   reactant molecules regroup into the product molecules (t 0 → 1, drawn by equation3d.js).
   This file holds the data, the logic, the controls and the 2D equation + atom tally.

   apply(cfg) keys: rxn, rxns (offered reactions), coef (array), t, reset (clears seen), locked (any of 'rxn', 'coef', 'react')
   state: rxn, coef, t, target, seen ('bal|water', 'react|water' …), res { left, right, els, balanced, minimal, g } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const SUB = f => f.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const parse = f => { const c = {}; f.replace(/([A-Z][a-z]?)(\d*)/g, (_, e, n) => { c[e] = (c[e] || 0) + (n ? +n : 1); return ''; }); return c; };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const RXN = {
    water:   { sp: [['H2', 0], ['O2', 0], ['H2O', 1]], name: { de: 'Wasserstoff + Sauerstoff → Wasser', zh: '氢气 + 氧气 → 水', en: 'hydrogen + oxygen → water' } },
    hcl:     { sp: [['H2', 0], ['Cl2', 0], ['HCl', 1]], name: { de: 'Wasserstoff + Chlor → Chlorwasserstoff', zh: '氢气 + 氯气 → 氯化氢', en: 'hydrogen + chlorine → hydrogen chloride' } },
    ammonia: { sp: [['N2', 0], ['H2', 0], ['NH3', 1]], name: { de: 'Stickstoff + Wasserstoff → Ammoniak', zh: '氮气 + 氢气 → 氨', en: 'nitrogen + hydrogen → ammonia' } },
    methane: { sp: [['CH4', 0], ['O2', 0], ['CO2', 1], ['H2O', 1]], name: { de: 'Methan + Sauerstoff → Kohlenstoffdioxid + Wasser', zh: '甲烷 + 氧气 → 二氧化碳 + 水', en: 'methane + oxygen → carbon dioxide + water' } }
  };
  const STR = {
    rxn: { de: 'Reaktion', zh: '反应', en: 'Reaction' },
    water: { de: 'Wasser', zh: '水', en: 'water' }, hcl: { de: 'Chlorwasserstoff', zh: '氯化氢', en: 'HCl' },
    ammonia: { de: 'Ammoniak', zh: '氨', en: 'ammonia' }, methane: { de: 'Methan', zh: '甲烷', en: 'methane' },
    coef: { de: 'Anzahl {f}', zh: '{f} 的个数', en: 'Number of {f}' },
    react: { de: '▶ Reagieren lassen', zh: '▶ 让它反应', en: '▶ Let it react' }, back: { de: '◀ Zurück', zh: '◀ 退回', en: '◀ Back' },
    el: { de: 'Atomsorte', zh: '原子种类', en: 'Element' }, left: { de: 'links', zh: '左边', en: 'left' }, right: { de: 'rechts', zh: '右边', en: 'right' },
    no: { de: 'Noch nicht ausgeglichen: {e} links {a}, rechts {b}.', zh: '还没配平：{e} 左边 {a} 个，右边 {b} 个。', en: 'Not balanced yet: {e} left {a}, right {b}.' },
    notMin: { de: 'Ausgeglichen – aber mit kleineren Zahlen geht es auch (alle durch {g} teilen).', zh: '配平了——但还可以用更小的数（全部除以 {g}）。', en: 'Balanced – but smaller numbers work too (divide all by {g}).' },
    yes: { de: 'Ausgeglichen ✓ Links und rechts gleich viele Atome jeder Sorte.', zh: '配平了 ✓ 每种原子左右两边一样多。', en: 'Balanced ✓ The same number of atoms of each kind on both sides.' },
    hintReact: { de: 'Erst ausgleichen, dann reagieren lassen.', zh: '先配平，再让它反应。', en: 'Balance first, then let it react.' }
  };

  window.Sims = window.Sims || {};
  window.Sims.equation = function (init) {
    const st = Object.assign({ rxn: 'water', rxns: ['water'], coef: null, t: 0, target: null, seen: [], locked: [] }, init);
    if (!st.coef) st.coef = RXN[st.rxn].sp.map(() => 1);
    let api = null, ctl = {}, steppers = [], eqBox, tally, readout, btnReact, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const sp = RXN[st.rxn].sp, left = {}, right = {}, els = [];
      sp.forEach(([f, side], i) => { const c = parse(f); for (const e in c) { if (!els.includes(e)) els.push(e); const tgt = side ? right : left; tgt[e] = (tgt[e] || 0) + c[e] * st.coef[i]; } });
      const balanced = els.every(e => left[e] === right[e]);
      const g = st.coef.reduce(gcd);
      st.res = { left, right, els, balanced, minimal: balanced && g === 1, g };
      if (st.res.minimal) see('bal|' + st.rxn);
      if (st.t >= 0.999) see('react|' + st.rxn);
    }
    function animate(target) {
      if (locked('react') || (target === 1 && !st.res.balanced)) return;
      st.target = target; last = performance.now();
      if (!timer) timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (st.target == null) { clearInterval(timer); timer = null; return; }
        const d = st.target - st.t, s = 0.5 * dt;
        st.t = Math.abs(d) <= s ? st.target : st.t + Math.sign(d) * s;
        if (st.t === st.target) st.target = null;
        update();
      }, 30);
    }

    function build(stage, controls) {
      eqBox = el('div', { class: 'eq-line' });
      tally = el('div', { class: 'eq-tally' });
      stage.append(eqBox, tally);
      ctl.rxn = Controls.segmented({ label: () => T(STR.rxn), options: Object.keys(RXN).map(k => ({ value: k, label: () => T(STR[k]) })), value: st.rxn,
        onChange: v => { if (locked('rxn')) return; st.rxn = v; st.coef = RXN[v].sp.map(() => 1); st.t = 0; st.target = null; update(); } });
      steppers = [0, 1, 2, 3].map(i => Controls.stepper({ label: () => { const sp = RXN[st.rxn].sp[i]; return sp ? T(STR.coef).replace('{f}', SUB(sp[0])) : ''; }, min: 1, max: 6, value: 1,
        onChange: v => { if (locked('coef')) return; st.coef[i] = v; st.t = 0; st.target = null; update(); } }));
      btnReact = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => animate(st.t > 0.5 ? 0 : 1) });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.rxn.el), el('div', { class: 'lens-ctl eq-steppers' }, ...steppers.map(s => s.el)), el('div', { class: 'lens-ctl' }, btnReact), readout);
    }

    function update() {
      compute();
      const sp = RXN[st.rxn].sp, r = st.res;
      ctl.rxn.set(st.rxn); ctl.rxn.disable(locked('rxn') || st.target != null);
      ctl.rxn.el.style.display = st.rxns.length > 1 ? '' : 'none';
      [...ctl.rxn.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.rxns.includes(Object.keys(RXN)[i]) ? '' : 'none'; });
      steppers.forEach((s, i) => { s.el.style.display = sp[i] ? '' : 'none'; if (sp[i]) { s.set(st.coef[i]); s.relabel(); s.disable(locked('coef') || st.target != null); } });
      btnReact.textContent = st.t > 0.5 ? T(STR.back) : T(STR.react);
      btnReact.disabled = locked('react') || (!r.balanced && st.t < 0.5) || st.target != null;
      // equation line
      const side = s => sp.map((x, i) => [x, i]).filter(([x]) => x[1] === s).map(([x, i]) => `<span class="eq-term"><b class="eq-coef">${st.coef[i] > 1 ? st.coef[i] : ''}</b>${SUB(x[0])}</span>`).join(' + ');
      eqBox.innerHTML = `<div class="eq-name">${T(RXN[st.rxn].name)}</div><div class="eq-formula">${side(0)} <span class="eq-arrow">→</span> ${side(1)}</div>`;
      // tally
      tally.innerHTML = '';
      const t = el('table', { class: 'meter-table eq-table' });
      t.append(el('tr', {}, el('th', { text: T(STR.el) }), el('th', { text: T(STR.left) }), el('th', { text: T(STR.right) })));
      r.els.forEach(e => t.append(el('tr', { class: r.left[e] === r.right[e] ? 'is-ok' : 'is-bad' }, el('th', { text: e }), el('td', { text: String(r.left[e]) }), el('td', { text: String(r.right[e]) }))));
      tally.append(t);
      if (!r.balanced) { const e = r.els.find(x => r.left[x] !== r.right[x]); readout.textContent = T(STR.no).replace('{e}', e).replace('{a}', r.left[e]).replace('{b}', r.right[e]) + ' ' + T(STR.hintReact); }
      else readout.textContent = r.minimal ? T(STR.yes) : T(STR.notMin).replace('{g}', r.g);
      readout.classList.toggle('is-ok', r.minimal);
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      RXN, parse,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('rxns' in cfg) st.rxns = cfg.rxns.slice();
        if ('rxn' in cfg && cfg.rxn !== st.rxn) { st.rxn = cfg.rxn; st.coef = RXN[st.rxn].sp.map(() => 1); st.t = 0; }
        if ('coef' in cfg) { st.coef = cfg.coef.slice(); st.t = 0; }
        if ('t' in cfg) st.t = cfg.t;
        st.target = null;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      react() { animate(1); },
      finish() { if (st.target != null) { st.t = st.target; st.target = null; update(); } },
      relabel() { ctl.rxn.relabel(); steppers.forEach(s => s.relabel()); update(); }
    };
  };
})();
