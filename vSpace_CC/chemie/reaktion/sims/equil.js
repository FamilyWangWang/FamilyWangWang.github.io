/* Chemische Reaktionen – chemisches Gleichgewicht / 化学平衡 / chemical equilibrium.
   mode 'model': the classic transfer model ("Stechheber-Versuch"). Two equal measuring cylinders, A starts with 100 mL,
                 B empty. Each round a wide tube takes a column from A (fraction α = 0.2 of the volume in A, because the
                 column is as high as the liquid) and empties it into B, while a narrow tube does the same from B to A
                 (β = 0.1). Equilibrium when α·V_A = β·V_B → V_A : V_B = β : α = 1 : 2 (33.3 / 66.7 mL); transfers go on.
                 "Refill A" adds 30 mL to A; the system settles again at 1 : 2 (43.3 / 86.7 mL).
   mode 'no2'  : sealed ampoule with the real equilibrium 2 NO2 (brown) ⇌ N2O4 (colourless), forward reaction
                 exothermic. In ice water it is pale, at room temperature light brown, in hot water dark brown
                 (qualitative colour only).
   This file holds logic, controls and the 2D panel; equil3d.js renders 3D.

   apply(cfg) keys: mode, bath ('ice' | 'room' | 'hot'), resetModel (bool), reset, locked (any of 'round', 'refill', 'bath')
   state: mode, VA, VB, rounds, hist [[VA, VB]], last {dA, dB}, refilled, u (round animation 0…1), queue,
          bath, col (current brown level 0…1), seen ('eq', 'shift', 'no2|ice', 'no2|hot') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 1) => I18N.num(x, d);
  const AL = 0.2, BE = 0.1, BROWN = { ice: 0.12, room: 0.42, hot: 0.88 };
  const STR = {
    one: { de: '▶ 1 Runde', zh: '▶ 1 轮', en: '▶ 1 round' }, ten: { de: '▶▶ 10 Runden', zh: '▶▶ 10 轮', en: '▶▶ 10 rounds' },
    refill: { de: '+ 30 mL Wasser in A', zh: '往 A 里加 30 mL 水', en: '+ 30 mL water into A' }, again: { de: 'Neu beginnen', zh: '重新开始', en: 'Start again' },
    bath: { de: 'Ampulle in', zh: '安瓿放在', en: 'Ampoule in' }, ice: { de: 'Eiswasser (0 °C)', zh: '冰水（0 °C）', en: 'ice water (0 °C)' }, room: { de: 'Luft (20 °C)', zh: '空气（20 °C）', en: 'air (20 °C)' }, hot: { de: 'heißes Wasser (80 °C)', zh: '热水（80 °C）', en: 'hot water (80 °C)' },
    readM: { de: 'Runde {n}: V(A) = {a} mL, V(B) = {b} mL · zuletzt von A nach B {da} mL, von B nach A {db} mL', zh: '第 {n} 轮：V(A) = {a} mL，V(B) = {b} mL · 上一轮从 A 到 B {da} mL，从 B 到 A {db} mL', en: 'Round {n}: V(A) = {a} mL, V(B) = {b} mL · last round A → B {da} mL, B → A {db} mL' },
    readN: { ice: { de: 'Fast farblos: überwiegend N₂O₄.', zh: '几乎无色：主要是 N₂O₄。', en: 'Almost colourless: mostly N₂O₄.' }, room: { de: 'Hellbraun: NO₂ und N₂O₄ nebeneinander.', zh: '浅棕色：NO₂ 和 N₂O₄ 同时存在。', en: 'Light brown: NO₂ and N₂O₄ side by side.' }, hot: { de: 'Dunkelbraun: deutlich mehr NO₂.', zh: '深棕色：NO₂ 明显更多。', en: 'Dark brown: clearly more NO₂.' } },
    axR: { de: 'Runde', zh: '轮次', en: 'round' }
  };

  window.Sims = window.Sims || {};
  window.Sims.equil = function (init) {
    const st = Object.assign({ mode: 'model', VA: 100, VB: 0, rounds: 0, hist: [[100, 0]], last: null, refilled: false, u: 0, queue: 0, bath: 'room', col: BROWN.room, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, bOne, bTen, bRefill, bAgain, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function round() {
      const dA = AL * st.VA, dB = BE * st.VB;
      st.VA += dB - dA; st.VB += dA - dB; st.rounds++; st.last = { dA, dB }; st.hist.push([st.VA, st.VB]);
      if (Math.abs(dA - dB) < 0.1) { see('eq'); if (st.refilled) see('shift'); } // transfers equal to 0.1 mL: no visible change any more
    }
    function tick() {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
      let busy = false;
      if (st.queue > 0) {
        busy = true;
        const before = st.u; st.u = Math.min(1, st.u + dt / 0.7);
        if (before < 0.55 && st.u >= 0.55) round();
        if (st.u >= 1) { st.u = 0; st.queue--; }
      }
      if (st.mode === 'no2') {
        const tg = BROWN[st.bath], d = tg - st.col;
        if (Math.abs(d) > 0.002) { st.col += d * Math.min(1, dt * 2.5); busy = true; } else { st.col = tg; if (st.bath !== 'room') see('no2|' + st.bath); }
      }
      update();
      if (!busy) { clearInterval(timer); timer = null; }
    }
    const start = () => { if (!timer) { last = performance.now(); timer = setInterval(tick, 30); } };
    function rounds(n) { if (locked('round')) return; st.queue += n; start(); }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'cov-svg'); svg.setAttribute('viewBox', '0 0 320 180');
      stage.append(svg);
      bOne = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => rounds(1) });
      bTen = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => rounds(10) });
      bRefill = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('refill') || st.queue) return; st.VA += 30; st.refilled = true; st.hist.push([st.VA, st.VB]); update(); } });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('round') || st.queue) return; Object.assign(st, { VA: 100, VB: 0, rounds: 0, hist: [[100, 0]], last: null, refilled: false }); update(); } });
      ctl.bath = Controls.segmented({ label: () => T(STR.bath), options: ['ice', 'room', 'hot'].map(k => ({ value: k, label: () => T(STR[k]) })), value: st.bath, onChange: v => { if (locked('bath')) return; st.bath = v; start(); update(); } });
      ctl.bath.el.classList.add('ctl-wrap');
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, bOne, bTen, bRefill, bAgain, ctl.bath.el), readout);
    }
    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css, a = 'middle') => { const t = S_('text', { x, y, 'text-anchor': a }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      const css = 'font-size:10px;fill:#55615c;font-family:var(--font)';
      if (st.mode === 'model') {
        const n = Math.max(20, st.hist.length - 1), L = 34, R = 310, Tp = 14, B = 150, X = i => L + (R - L) * i / n, Y = v => B - (B - Tp) * v / 140;
        S_('rect', { x: L, y: Tp, width: R - L, height: B - Tp, style: 'fill:none;stroke:#8a958f' });
        for (let v = 0; v <= 140; v += 20) { S_('line', { x1: L, y1: Y(v), x2: R, y2: Y(v), style: 'stroke:#e2ddd2' }); if (v % 40 === 0) txt(L - 4, Y(v) + 4, String(v), css, 'end'); }
        txt(L, Tp - 4, 'V / mL', css, 'start'); txt((L + R) / 2, B + 24, T(STR.axR), css);
        for (let i = 0; i <= n; i += n > 40 ? 10 : 5) txt(X(i), B + 12, String(i), css);
        [[0, '#2f6fae', 'A'], [1, '#d0632c', 'B']].forEach(([j, c, name]) => {
          S_('polyline', { points: st.hist.map((h, i) => `${X(i).toFixed(1)},${Y(h[j]).toFixed(1)}`).join(' '), style: `fill:none;stroke:${c};stroke-width:2` });
          const h = st.hist[st.hist.length - 1]; txt(Math.min(R - 8, X(st.hist.length - 1) + 8), Y(h[j]) - 5, name, `font-size:11px;font-weight:700;fill:${c};font-family:var(--font)`);
        });
      } else {
        txt(160, 60, '2 NO₂  ⇌  N₂O₄', 'font-size:24px;font-weight:700;fill:#1d2724;font-family:var(--font)');
        S_('circle', { cx: 92, cy: 100, r: 16, style: `fill:rgba(150,70,20,0.9)` });
        S_('circle', { cx: 228, cy: 100, r: 16, style: 'fill:rgba(240,240,236,1);stroke:#b9b2a4' });
        txt(92, 134, T({ de: 'braun', zh: '棕色', en: 'brown' }), css); txt(228, 134, T({ de: 'farblos', zh: '无色', en: 'colourless' }), css);
        txt(160, 160, T({ de: 'Hinreaktion exotherm, Rückreaktion endotherm', zh: '正反应放热，逆反应吸热', en: 'forward reaction exothermic, back reaction endothermic' }), css);
      }
    }
    function update() {
      const m = st.mode === 'model', busy = st.queue > 0;
      [bOne, bTen, bRefill, bAgain].forEach(b => { b.style.display = m ? '' : 'none'; });
      bOne.textContent = T(STR.one); bTen.textContent = T(STR.ten); bRefill.textContent = T(STR.refill); bAgain.textContent = T(STR.again);
      bOne.disabled = bTen.disabled = locked('round') || busy; bRefill.disabled = locked('refill') || busy || st.refilled; bAgain.hidden = !m || !st.rounds || locked('round') || busy;
      ctl.bath.set(st.bath); ctl.bath.disable(locked('bath')); ctl.bath.el.style.display = m ? 'none' : '';
      if (m) readout.textContent = T(STR.readM).replace('{n}', st.rounds).replace('{a}', N_(st.VA)).replace('{b}', N_(st.VB)).replace('{da}', st.last ? N_(st.last.dA) : '–').replace('{db}', st.last ? N_(st.last.dB) : '–');
      else readout.textContent = T(STR.readN[st.bath]);
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      AL, BE, BROWN,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; if (st.mode === 'no2') start(); },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('mode' in cfg) st.mode = cfg.mode;
        if (cfg.resetModel) Object.assign(st, { VA: 100, VB: 0, rounds: 0, hist: [[100, 0]], last: null, refilled: false, u: 0, queue: 0 });
        if ('bath' in cfg) { st.bath = cfg.bath; st.col = BROWN[cfg.bath]; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      rounds, finish() { if (st.queue > 0 && st.u >= 0.55) st.queue--; /* this round is already counted */ while (st.queue > 0) { round(); st.queue--; } st.u = 0; st.col = BROWN[st.bath]; if (st.bath !== 'room') see('no2|' + st.bath); update(); },
      relabel() { ctl.bath.relabel(); update(); }
    };
  };
})();
