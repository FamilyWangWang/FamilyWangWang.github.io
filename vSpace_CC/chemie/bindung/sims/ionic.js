/* Atombau und Bindung – Ionenbindung / 离子键 / ionic bonding.
   mode 'transfer': a metal atom (Na or Mg) hands its outer electrons one by one to a non-metal atom (Cl or O);
                    both end with a noble-gas configuration: Na⁺ / Cl⁻, Mg²⁺ / O²⁻.
   mode 'lattice' : rock-salt lattice of NaCl, n ions per edge (2…5), Na⁺–Cl⁻ distance 282 pm; view 'pack'
                    (true ionic radii 102 / 181 pm, touching) or 'grid' (small balls and rods). Clicking an ion selects it
                    and marks its direct neighbours (6 inside the crystal).
   Element data from chemie/shared/elements.js. This file holds logic, controls and the 2D panel; ionic3d.js renders 3D.

   apply(cfg) keys: mode, pair ('NaCl' | 'MgO'), moved, n, view, sel, reset, locked (any of 'pair', 'move', 'n', 'view', 'pick')
   state: mode, pair, moved, flying, t, n, view, sel, seen ('ion|NaCl', 'ion|MgO', 'neigh6') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;
  const PAIRS = { NaCl: { a: 11, b: 17, k: 1 }, MgO: { a: 12, b: 8, k: 2 } };
  const SUP = n => { const a = Math.abs(n); return a === 0 ? '' : (a === 1 ? '' : String(a).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])) + (n > 0 ? '⁺' : '⁻'); };
  const STR = {
    pair: { de: 'Partner', zh: '反应物', en: 'Partners' },
    move: { de: '▶ Elektron übergeben', zh: '▶ 转移一个电子', en: '▶ Hand over an electron' },
    again: { de: 'Zurück auf Anfang', zh: '回到开始', en: 'Back to start' },
    n: { de: 'Ionen pro Kante', zh: '每条棱上的离子数', en: 'Ions per edge' },
    view: { de: 'Darstellung', zh: '画法', en: 'View' }, pack: { de: 'Kugelpackung', zh: '堆积模型', en: 'packing' }, grid: { de: 'Gittermodell', zh: '晶格模型', en: 'lattice' },
    tr: { de: '{A}: {ca} · {B}: {cb} · übergeben: {m} von {k}', zh: '{A}：{ca} · {B}：{cb} · 已转移：{m} / {k}', en: '{A}: {ca} · {B}: {cb} · handed over: {m} of {k}' },
    done: { de: ' · beide haben jetzt Edelgaskonfiguration', zh: ' · 两者现在都达到了稀有气体电子构型', en: ' · both now have a noble-gas configuration' },
    lat: { de: '{N} Ionen: {cl} Cl⁻ und {na} Na⁺', zh: '共 {N} 个离子：{cl} 个 Cl⁻ 和 {na} 个 Na⁺', en: '{N} ions: {cl} Cl⁻ and {na} Na⁺' },
    sel: { de: ' · ausgewählt: {ion} mit {k} direkten Nachbarn ({o})', zh: ' · 选中：{ion}，有 {k} 个直接相邻的离子（{o}）', en: ' · selected: {ion} with {k} direct neighbours ({o})' },
    pick: { de: ' · Klick auf ein Ion zeigt seine Nachbarn', zh: ' · 点击一个离子可以看到它的相邻离子', en: ' · click an ion to see its neighbours' },
    radii: { de: 'Radien: Na 186 pm → Na⁺ 102 pm, Cl 99 pm → Cl⁻ 181 pm', zh: '半径：Na 186 pm → Na⁺ 102 pm，Cl 99 pm → Cl⁻ 181 pm', en: 'Radii: Na 186 pm → Na⁺ 102 pm, Cl 99 pm → Cl⁻ 181 pm' },
    radiiMg: { de: 'Radien: Mg 160 pm → Mg²⁺ 72 pm, O 66 pm → O²⁻ 140 pm', zh: '半径：Mg 160 pm → Mg²⁺ 72 pm，O 66 pm → O²⁻ 140 pm', en: 'Radii: Mg 160 pm → Mg²⁺ 72 pm, O 66 pm → O²⁻ 140 pm' },
    layer: { de: 'eine Schicht des Kristalls', zh: '晶体中的一层', en: 'one layer of the crystal' }
  };

  window.Sims = window.Sims || {};
  window.Sims.ionic = function (init) {
    const st = Object.assign({ mode: 'transfer', pair: 'NaCl', pairs: ['NaCl', 'MgO'], moved: 0, flying: false, t: 0, n: 2, view: 'pack', sel: null, seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, readout, bMove, bAgain, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };
    const C = () => window.CHEM;
    const isCl = (i, j, k) => (i + j + k) % 2 === 0;

    function neighbours(idx) {
      const n = st.n, i = Math.floor(idx / (n * n)), j = Math.floor(idx / n) % n, k = idx % n, out = [];
      [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([a, b, c]) => {
        const x = i + a, y = j + b, z = k + c;
        if (x >= 0 && y >= 0 && z >= 0 && x < n && y < n && z < n) out.push(x * n * n + y * n + z);
      });
      return out;
    }
    function compute() {
      const P = PAIRS[st.pair];
      if (st.mode === 'transfer' && st.moved >= P.k) see('ion|' + st.pair);
      if (st.mode === 'lattice' && st.sel != null && neighbours(st.sel).length === 6) see('neigh6');
    }
    function move() {
      const P = PAIRS[st.pair];
      if (locked('move') || st.flying || st.moved >= P.k) return;
      st.flying = true; st.t = 0; last = performance.now();
      timer = setInterval(() => {
        const now = performance.now(); st.t = Math.min(1, st.t + (now - last) / 900); last = now;
        if (st.t >= 1) { clearInterval(timer); timer = null; st.flying = false; st.t = 0; st.moved++; }
        update();
      }, 30);
      update();
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'ionic-svg');
      stage.append(svg);
      ctl.pair = Controls.segmented({ label: () => T(STR.pair), options: Object.keys(PAIRS).map(k => ({ value: k, label: () => k === 'NaCl' ? 'Na + Cl' : 'Mg + O' })), value: st.pair,
        onChange: v => { if (locked('pair') || st.flying) return; st.pair = v; st.moved = 0; update(); } });
      bMove = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: move });
      bAgain = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('move') || st.flying) return; st.moved = 0; update(); } });
      ctl.n = Controls.stepper({ label: () => T(STR.n), min: 2, max: 5, value: st.n, onChange: v => { if (locked('n')) return; st.n = v; st.sel = null; update(); } });
      ctl.view = Controls.segmented({ label: () => T(STR.view), options: ['pack', 'grid'].map(k => ({ value: k, label: () => T(STR[k]) })), value: st.view,
        onChange: v => { if (locked('view')) return; st.view = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.pair.el, bMove, bAgain), el('div', { class: 'lens-ctl' }, ctl.n.el, ctl.view.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, s, css) => { const t = S_('text', { x, y, 'text-anchor': 'middle' }); t.textContent = s; t.style.cssText = css; };
      svg.innerHTML = '';
      if (st.mode === 'transfer') {
        svg.setAttribute('viewBox', '0 0 420 170');
        const P = PAIRS[st.pair], m = st.moved;
        [[P.a, m, 105], [P.b, -m, 315]].forEach(([z, q, cx]) => { // q = charge
          const E = C().E[z], conf = C().shells(z - q), cy = 82;
          conf.forEach((k, i) => {
            const R = 20 + i * 16;
            S_('circle', { cx, cy, r: R, style: 'fill:none;stroke:#8a958f;stroke-width:1.2' });
            for (let j = 0; j < k; j++) { const a = -Math.PI / 2 + 2 * Math.PI * j / k; S_('circle', { cx: cx + R * Math.cos(a), cy: cy + R * Math.sin(a), r: 3.4, style: 'fill:#2f6fd6' }); }
          });
          S_('circle', { cx, cy, r: 11, style: 'fill:#d8392c' });
          txt(cx, cy + 4, z + '+', 'font-size:10px;font-weight:700;fill:#fff;font-family:var(--font)');
          txt(cx, 164, E.sym + SUP(q) + '   ' + conf.map((k, i) => C().SHELL[i] + k).join(' '), 'font-size:13px;font-weight:700;fill:#1d2724;font-family:var(--font)');
        });
        txt(210, 86, '→', 'font-size:26px;fill:#8a958f;font-family:var(--font)');
      } else {
        const n = st.n, c = 26, w = n * c + 20;
        svg.setAttribute('viewBox', `0 0 ${w} ${n * c + 34}`);
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
          const cl = isCl(i, j, 0), x = 10 + i * c + c / 2, y = 10 + j * c + c / 2;
          S_('circle', { cx: x, cy: y, r: cl ? 11 : 7, style: `fill:${cl ? '#3fae4a' : '#8e6cc9'};stroke:#24302c;stroke-width:1` });
          txt(x, y + 4, cl ? '−' : '+', 'font-size:11px;font-weight:700;fill:#fff;font-family:var(--font)');
        }
        txt(w / 2, n * c + 28, T(STR.layer), 'font-size:10px;fill:#55615c;font-family:var(--mono)');
      }
    }

    function update() {
      compute();
      const P = PAIRS[st.pair], tr = st.mode === 'transfer';
      ctl.pair.set(st.pair); ctl.pair.disable(locked('pair') || st.flying);
      [...ctl.pair.el.querySelectorAll('button')].forEach((b, i) => { b.style.display = st.pairs.includes(Object.keys(PAIRS)[i]) ? '' : 'none'; });
      ctl.pair.el.style.display = tr && st.pairs.length > 1 ? '' : 'none';
      bMove.textContent = T(STR.move); bMove.style.display = tr ? '' : 'none'; bMove.disabled = locked('move') || st.flying || st.moved >= P.k;
      bAgain.textContent = T(STR.again); bAgain.hidden = !tr || !st.moved || locked('move');
      ctl.n.set(st.n); ctl.n.disable(locked('n')); ctl.n.el.style.display = tr ? 'none' : '';
      ctl.view.set(st.view); ctl.view.disable(locked('view')); ctl.view.el.style.display = tr ? 'none' : '';
      if (tr) {
        const A = C().E[P.a], B = C().E[P.b], m = st.moved;
        readout.textContent = T(STR.tr).replace('{A}', A.sym + SUP(m)).replace('{B}', B.sym + SUP(-m))
          .replace('{ca}', C().shells(P.a - m).map((k, i) => C().SHELL[i] + k).join(' ')).replace('{cb}', C().shells(P.b + m).map((k, i) => C().SHELL[i] + k).join(' '))
          .replace('{m}', m).replace('{k}', P.k) + (m >= P.k ? T(STR.done) + ' · ' + T(st.pair === 'NaCl' ? STR.radii : STR.radiiMg) : '');
      } else {
        const N = st.n ** 3, cl = Math.ceil(N / 2);
        let s = T(STR.lat).replace('{N}', N).replace('{cl}', cl).replace('{na}', N - cl);
        if (st.sel != null) {
          const n = st.n, i = Math.floor(st.sel / (n * n)), j = Math.floor(st.sel / n) % n, k = st.sel % n, me = isCl(i, j, k);
          s += T(STR.sel).replace('{ion}', me ? 'Cl⁻' : 'Na⁺').replace('{k}', neighbours(st.sel).length).replace('{o}', me ? 'Na⁺' : 'Cl⁻');
        } else s += T(STR.pick);
        readout.textContent = s;
      }
      draw();
      if (api) api.changed();
    }
    return {
      get state() { return st; },
      PAIRS, isCl, neighbours,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('pairs' in cfg) st.pairs = cfg.pairs.slice();
        ['mode', 'pair', 'moved', 'n', 'view', 'sel'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('pair' in cfg && !('moved' in cfg)) st.moved = 0;
        if ('n' in cfg && !('sel' in cfg)) st.sel = null;
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      move, pick(idx) { if (locked('pick')) return; st.sel = st.sel === idx ? null : idx; update(); },
      finish() { if (st.flying) { st.t = 1; } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
