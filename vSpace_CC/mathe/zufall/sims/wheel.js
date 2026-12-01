/* Wahrscheinlichkeit – Glücksrad / 幸运转盘 / wheel of fortune.
   A wheel with sectors of given size (weights → angles). The sector under the pointer after a spin is the outcome;
   P(sector) = angle / 360°. Wheels: 'fair4' (1–4, equal), 'unfair' (1: half, 2 and 3: a quarter each),
   'gameA' (payout 0 € half, 1 € quarter, 2 € quarter), 'gameB' (0,50 € half, 1 € half). For the games the stake is
   1 €; E(X) = Σ x · P(x), σ = √(Σ (x − E)² · P(x)): A: E = 0,75 €, σ ≈ 0,83 €; B: E = 0,75 €, σ = 0,25 €.
   One spin is animated; × 10 / × 100 / × 1000 only add to the table. Random numbers from Math.random.
   This file holds the logic, the controls and the table; sims/wheel3d.js renders 3D.

   apply(cfg) keys: wheel, wheels (offered), event (sector indices whose share is reported, with a name), theory (bool),
                    reset (clears counts and seen), clear (clears counts only), locked (any of 'spin', 'many', 'wheel',
                    'theory')
   state: wheel, spins, counts[], last (sector index), spinId, sum / sumSq (payouts), seen ('wheel|…', 'theory') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const WHEELS = {
    fair4:  { sectors: [{ w: 1, label: '1', col: '#e76f51' }, { w: 1, label: '2', col: '#4f97d1' }, { w: 1, label: '3', col: '#e9c46a' }, { w: 1, label: '4', col: '#5fa857' }] },
    unfair: { sectors: [{ w: 2, label: '1', col: '#e76f51' }, { w: 1, label: '2', col: '#4f97d1' }, { w: 1, label: '3', col: '#e9c46a' }] },
    gameA:  { game: true, sectors: [{ w: 2, label: '0 €', pay: 0, col: '#9aa5a0' }, { w: 1, label: '1 €', pay: 1, col: '#4f97d1' }, { w: 1, label: '2 €', pay: 2, col: '#e9c46a' }] },
    gameB:  { game: true, sectors: [{ w: 1, label: { de: '0,50 €', zh: '0.50 €', en: '0.50 €' }, pay: 0.5, col: '#9aa5a0' }, { w: 1, label: '1 €', pay: 1, col: '#4f97d1' }] }
  };
  Object.values(WHEELS).forEach(W => { const tw = W.sectors.reduce((s, x) => s + x.w, 0); let a = 0; W.sectors.forEach(x => { x.p = x.w / tw; x.a0 = a; a += 360 * x.p; x.a1 = a; }); });
  const STR = {
    spin: { de: '↻ Drehen', zh: '↻ 转一次', en: '↻ Spin' },
    many: { de: '× {n}', zh: '× {n}', en: '× {n}' },
    wheel: { de: 'Glücksrad', zh: '转盘', en: 'Wheel' },
    fair4: { de: 'gleich große Felder', zh: '四格一样大', en: 'equal sectors' },
    unfair: { de: 'ungleiche Felder', zh: '格子不一样大', en: 'unequal sectors' },
    gameA: { de: 'Spiel A', zh: '游戏 A', en: 'Game A' },
    gameB: { de: 'Spiel B', zh: '游戏 B', en: 'Game B' },
    theory: { de: 'Wahrscheinlichkeiten zeigen', zh: '显示概率', en: 'Show probabilities' },
    field: { de: 'Feld', zh: '格', en: 'Sector' }, angle: { de: 'Winkel', zh: '角度', en: 'Angle' },
    P: { de: 'P', zh: 'P', en: 'P' }, abs: { de: 'absolut', zh: '频数', en: 'count' }, rel: { de: 'relativ', zh: '频率', en: 'relative' },
    spins: { de: 'Drehungen', zh: '转动次数', en: 'Spins' }, last: { de: 'zuletzt', zh: '上一次', en: 'last' },
    event: { de: '{ev}: {h} von {n}{r}', zh: '{ev}：{n} 次中 {h} 次{r}', en: '{ev}: {h} of {n}{r}' },
    game: { de: 'Einsatz 1 € pro Spiel · mittlere Auszahlung bisher: {m} € · Gewinn pro Spiel im Mittel: {g} €', zh: '每局下注 1 € · 目前平均奖金：{m} € · 平均每局盈亏：{g} €', en: 'Stake 1 € per game · mean payout so far: {m} € · mean profit per game: {g} €' },
    gameT: { de: 'Erwartungswert E(X) = {e} € · Standardabweichung σ ≈ {s} €', zh: '期望 E(X) = {e} € · 标准差 σ ≈ {s} €', en: 'Expected value E(X) = {e} € · standard deviation σ ≈ {s} €' }
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const frac = (w, tw) => { const g = gcd(w, tw); return tw / g === 1 ? '1' : `${w / g}/${tw / g}`; };

  window.Sims = window.Sims || {};
  window.Sims.wheel = function (init) {
    const st = Object.assign({ wheel: 'fair4', wheels: ['fair4'], spins: 0, counts: [], last: null, spinId: 0, sum: 0, sumSq: 0, theory: false, event: null, seen: [], locked: [] }, init);
    let api = null, ctl = {}, table, readout, btn1, btnM = [];
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const W = () => WHEELS[st.wheel];
    const clear = () => { st.spins = 0; st.counts = W().sectors.map(() => 0); st.last = null; st.sum = 0; st.sumSq = 0; };
    clear();

    function spinN(n, animate) {
      const sec = W().sectors;
      for (let i = 0; i < n; i++) {
        let r = Math.random(), k = 0; while (k < sec.length - 1 && r >= sec[k].p) { r -= sec[k].p; k++; }
        st.counts[k]++; st.spins++; st.last = k;
        if (sec[k].pay != null) { st.sum += sec[k].pay; st.sumSq += sec[k].pay ** 2; }
      }
      if (animate) st.spinId++;
      update();
    }

    function build(stage, controls) {
      table = el('div', { class: 'wheel-table' });
      readout = el('p', { class: 'sim-readout ray-readout' });
      stage.append(table, readout);
      btn1 = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (!locked('spin')) spinN(1, true); } });
      btnM = [10, 100, 1000].map(n => el('button', { type: 'button', class: 'btn btn-small', 'data-n': n, onclick: () => { if (!locked('many')) spinN(n, false); } }));
      ctl.wheel = Controls.segmented({ label: () => T(STR.wheel), options: Object.keys(WHEELS).map(k => ({ value: k, label: () => T(STR[k]) })), value: st.wheel,
        onChange: v => { if (locked('wheel')) return; st.wheel = v; clear(); update(); } });
      ctl.theory = Controls.toggle({ label: () => T(STR.theory), value: st.theory, onChange: v => { if (locked('theory')) return; st.theory = v; if (v) see('theory'); update(); } });
      controls.append(el('div', { class: 'lens-ctl' }, btn1, ...btnM), el('div', { class: 'lens-ctl' }, ctl.wheel.el, ctl.theory.el));
    }

    function update() {
      const Wh = W(), sec = Wh.sectors, tw = sec.reduce((s, x) => s + x.w, 0);
      see('wheel|' + st.wheel);
      if (st.counts.length !== sec.length) clear();
      btn1.textContent = T(STR.spin); btn1.disabled = locked('spin');
      btnM.forEach(b => { b.textContent = T(STR.many).replace('{n}', b.dataset.n); b.style.display = locked('many') ? 'none' : ''; });
      ctl.wheel.set(st.wheel); ctl.wheel.disable(locked('wheel'));
      ctl.wheel.el.style.display = st.wheels.length > 1 ? '' : 'none';
      ctl.wheel.el.querySelectorAll('.seg button').forEach((b, i) => { b.style.display = st.wheels.includes(Object.keys(WHEELS)[i]) ? '' : 'none'; });
      ctl.theory.set(st.theory); ctl.theory.disable(locked('theory')); ctl.theory.el.style.display = locked('theory') && !st.theory ? 'none' : '';
      // table
      table.innerHTML = '';
      const t = el('table', { class: 'meter-table' });
      const head = [T(STR.field)].concat(st.theory ? [T(STR.angle), T(STR.P)] : [], [T(STR.abs), T(STR.rel)]);
      t.append(el('tr', {}, ...head.map(h => el('th', { text: h }))));
      sec.forEach((x, k) => {
        const cells = [T(x.label)].concat(st.theory ? [`${N_(x.a1 - x.a0, 0)}°`, frac(x.w, tw)] : [], [String(st.counts[k]), st.spins ? N_(st.counts[k] / st.spins, 3) : '–']);
        const tr = el('tr', {}, ...cells.map((c, i) => el('td', { text: c, class: st.last === k ? 'is-now' : '' })));
        tr.firstChild.style.boxShadow = `inset 5px 0 0 ${x.col}`;
        t.append(tr);
      });
      table.append(t);
      // readout
      readout.innerHTML = '';
      readout.append(el('div', { text: `${T(STR.spins)}: ${st.spins}` + (st.last != null ? ` · ${T(STR.last)}: ${T(sec[st.last].label)}` : '') }));
      if (st.event) {
        const h = st.event.sectors.reduce((s, k) => s + st.counts[k], 0);
        readout.append(el('div', { text: T(STR.event).replace('{ev}', T(st.event.name)).replace('{h}', h).replace('{n}', st.spins).replace('{r}', st.spins ? ` = ${N_(h / st.spins, 3)}` : '') }));
      }
      if (Wh.game) {
        const m = st.spins ? st.sum / st.spins : 0;
        st.res = { mean: m };
        readout.append(el('div', { text: T(STR.game).replace('{m}', st.spins ? N_(m, 3) : '–').replace('{g}', st.spins ? N_(m - 1, 3) : '–') }));
        if (st.theory) {
          const E = sec.reduce((s, x) => s + x.pay * x.p, 0), sd = Math.sqrt(sec.reduce((s, x) => s + (x.pay - E) ** 2 * x.p, 0));
          readout.append(el('div', { text: T(STR.gameT).replace('{e}', N_(E, 2)).replace('{s}', N_(sd, 2)) }));
        }
      } else st.res = {};
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      WHEELS,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.seen = []; clear(); }
        if ('wheel' in cfg && cfg.wheel !== st.wheel) { st.wheel = cfg.wheel; clear(); }
        if (cfg.clear) clear();
        ['wheels', 'theory', 'event'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      spinN,
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
