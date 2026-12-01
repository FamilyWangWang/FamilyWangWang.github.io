/* Wahrscheinlichkeit – Urne und Baumdiagramm / 摸球与树状图 / urns and tree diagrams.
   An urn holds r red and b blue balls. Two balls are drawn one after the other, either with replacement (the first
   ball goes back before the second draw) or without. Results RR, RB, BR, BB are counted.
   Probabilities: with replacement P(R) = r/(r+b) on both stages; without replacement the second stage depends on the
   first (e.g. after red: (r−1)/(r+b−1)). Path rule: multiply along a path; sum rule: add the paths of an event.
   Random numbers from Math.random. One animated draw ("Ziehen") or many at once (×100, ×1000).
   This file holds the logic, the controls and the 2D tree diagram (SVG); sims/urn3d.js renders 3D.

   apply(cfg) keys: r, b, replace (bool), reset (clears counts and seen), theory (bool: probabilities on the branches),
                    mark ('RR' | 'RB' | 'BR' | 'BB' | 'same' | 'mixed' | null), locked (any of 'draw', 'many', 'theory',
                    'mark', 'reset')
   state: r, b, replace, runs, counts { RR, RB, BR, BB }, last ['R','B'] or null, drawId, theory, mark, seen */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 3) => I18N.num(x, d);
  const PATHS = ['RR', 'RB', 'BR', 'BB'];
  const EVENTS = { same: ['RR', 'BB'], mixed: ['RB', 'BR'] };

  const STR = {
    draw: { de: '✋ Zweimal ziehen', zh: '✋ 摸两次', en: '✋ Draw twice' },
    many: { de: '× {n}', zh: '× {n}', en: '× {n}' },
    reset: { de: '↺ Neu anfangen', zh: '↺ 重新开始', en: '↺ Start again' },
    theory: { de: 'Wahrscheinlichkeiten an den Ästen', zh: '在树枝上标出概率', en: 'Probabilities on the branches' },
    with: { de: 'mit Zurücklegen', zh: '放回', en: 'with replacement' },
    without: { de: 'ohne Zurücklegen', zh: '不放回', en: 'without replacement' },
    runs: { de: 'Durchgänge', zh: '轮数', en: 'Runs' },
    last: { de: 'zuletzt', zh: '上一轮', en: 'last' },
    R: { de: 'rot', zh: '红', en: 'red' }, B: { de: 'blau', zh: '蓝', en: 'blue' },
    stage1: { de: '1. Zug', zh: '第 1 次', en: '1st draw' }, stage2: { de: '2. Zug', zh: '第 2 次', en: '2nd draw' },
    mark: { de: 'Ereignis', zh: '事件', en: 'Event' },
    same: { de: 'gleiche Farben', zh: '颜色相同', en: 'same colours' },
    mixed: { de: 'verschiedene Farben', zh: '颜色不同', en: 'different colours' },
    info: { de: '{ev}: gemessen {h} von {n}{rel}{th}', zh: '{ev}：实测 {n} 轮中 {h} 轮{rel}{th}', en: '{ev}: measured {h} of {n}{rel}{th}' },
    theoryIs: { de: ' · berechnet {p}', zh: ' · 计算值 {p}', en: ' · calculated {p}' },
    clickHint: { de: 'Klicke auf ein Blatt des Baums (RR, RB, …), um einen Pfad zu markieren.', zh: '点击树上的一片叶子（RR、RB……）来标出一条路径。', en: 'Click a leaf of the tree (RR, RB, …) to mark a path.' }
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const frac = (n, d) => { const g = gcd(n, d) || 1; return d / g === 1 ? String(n / g) : `${n / g}/${d / g}`; };

  window.Sims = window.Sims || {};
  window.Sims.urn = function (init) {
    const st = Object.assign({ r: 3, b: 2, replace: true, runs: 0, counts: { RR: 0, RB: 0, BR: 0, BB: 0 }, last: null, drawId: 0, theory: false, mark: null, seen: [], locked: [] }, init);
    let api = null, svg, readout, info, btnDraw, btnM = [], btnR, ctlTheory, ctlMark;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    /** probability of each stage on a path as [numerator, denominator] */
    function stageP(path) {
      const n = st.r + st.b, c1 = path[0], c2 = path[1];
      const p1 = [c1 === 'R' ? st.r : st.b, n];
      let r2 = st.r, b2 = st.b, n2 = n;
      if (!st.replace) { if (c1 === 'R') r2--; else b2--; n2--; }
      return [p1, [c2 === 'R' ? r2 : b2, n2]];
    }
    function pathP(path) { const [a, b] = stageP(path); return [a[0] * b[0], a[1] * b[1]]; }
    function eventPaths(m) { return EVENTS[m] || (m ? [m] : []); }
    function eventP(m) { const ps = eventPaths(m).map(pathP); return [ps.reduce((s, p) => s + p[0], 0), ps.length ? ps[0][1] : 1]; }

    function drawRun() {
      let r = st.r, b = st.b; const res = [];
      for (let k = 0; k < 2; k++) {
        const red = Math.random() * (r + b) < r;
        res.push(red ? 'R' : 'B');
        if (!st.replace) { if (red) r--; else b--; }
      }
      return res;
    }
    function drawN(n, animate) {
      for (let i = 0; i < n; i++) { const res = drawRun(); st.counts[res.join('')]++; st.runs++; st.last = res; }
      if (animate) st.drawId++;
      update();
    }
    function setMark(m) { if (locked('mark')) return; st.mark = m; see('mark|' + m); update(); }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'urn-svg');
      info = el('p', { class: 'sim-readout ray-readout' });
      stage.append(svg, info);
      btnDraw = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (!locked('draw')) drawN(1, true); } });
      btnM = [100, 1000].map(n => el('button', { type: 'button', class: 'btn btn-small', 'data-n': n, onclick: () => { if (!locked('many')) drawN(n, false); } }));
      btnR = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('reset')) return; st.runs = 0; st.counts = { RR: 0, RB: 0, BR: 0, BB: 0 }; st.last = null; update(); } });
      ctlTheory = Controls.toggle({ label: () => T(STR.theory), value: st.theory, onChange: v => { if (locked('theory')) return; st.theory = v; if (v) see('theory'); update(); } });
      ctlMark = Controls.segmented({ label: () => T(STR.mark), options: ['same', 'mixed'].map(k => ({ value: k, label: () => T(STR[k]) })), value: null, onChange: v => setMark(v) });
      readout = el('p', { class: 'sim-hint' });
      controls.append(el('div', { class: 'lens-ctl' }, btnDraw, ...btnM, btnR), el('div', { class: 'lens-ctl' }, ctlTheory.el, ctlMark.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 14, anchor = 'middle', fill = 'var(--text)', w = 600) => { const t = S_('text', { x, y, 'text-anchor': anchor, 'pointer-events': 'none' }); t.textContent = str; t.style.cssText = `font-size:${size * fs}px;fill:${fill};font-family:var(--font);font-weight:${w}`; return t; };
      const W = 520, H = 290;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.innerHTML = '';
      const fs = window.matchMedia('(max-width: 600px)').matches ? 1.35 : 1; // phones: bigger text
      const col = { R: '#c0392b', B: '#2c63b8' };
      const root = [24, 140], s1 = { R: [160, 75], B: [160, 205] };
      const leaf = { RR: [300, 40], RB: [300, 110], BR: [300, 170], BB: [300, 240] };
      const marked = eventPaths(st.mark), lastP = st.last ? st.last.join('') : null;
      txt(160, 18, T(STR.stage1), 12, 'middle', 'var(--muted)', 500); txt(300, 18, T(STR.stage2), 12, 'middle', 'var(--muted)', 500);
      const branch = (a, b, color, on, label) => {
        S_('line', { x1: a[0], y1: a[1], x2: b[0] - 12, y2: b[1], style: `stroke:${on ? color : 'var(--muted)'};stroke-width:${on ? 4 : 2};opacity:${on ? 1 : 0.6}` });
        if (label) txt((a[0] + b[0]) / 2 - 6, (a[1] + b[1]) / 2 - 7, label, 14, 'middle', color, 700);
      };
      S_('circle', { cx: root[0], cy: root[1], r: 5, style: 'fill:var(--text)' });
      ['R', 'B'].forEach(c => {
        const on1 = marked.some(p => p[0] === c) || (lastP && lastP[0] === c);
        const p1 = stageP(c + 'R')[0];
        branch(root, s1[c], col[c], on1, st.theory ? frac(...p1) : '');
        S_('circle', { cx: s1[c][0], cy: s1[c][1], r: 11, style: `fill:${col[c]}` });
        ['R', 'B'].forEach(d => {
          const path = c + d, on = marked.includes(path) || lastP === path;
          branch(s1[c], leaf[path], col[d], on, st.theory ? frac(...stageP(path)[1]) : '');
          S_('circle', { cx: leaf[path][0], cy: leaf[path][1], r: 11, style: `fill:${col[d]}` });
          const n = st.counts[path], hit = S_('rect', { x: leaf[path][0] - 16, y: leaf[path][1] - 22, width: 190, height: 44, style: 'fill:transparent;cursor:pointer' });
          hit.addEventListener('click', () => setMark(path));
          txt(leaf[path][0] + 20, leaf[path][1] - 2, path + (st.theory ? `   P = ${frac(...pathP(path))}` : ''), 14, 'start', marked.includes(path) ? '#c44832' : 'var(--text)', 700);
          txt(leaf[path][0] + 20, leaf[path][1] + 15, `${n}` + (st.runs ? ` / ${st.runs} = ${N_(n / st.runs)}` : ''), 12, 'start', 'var(--muted)', 500);
        });
      });
    }

    function update() {
      btnDraw.textContent = T(STR.draw); btnDraw.disabled = locked('draw');
      btnM.forEach(b => { b.textContent = T(STR.many).replace('{n}', b.dataset.n); b.style.display = locked('many') ? 'none' : ''; });
      btnR.textContent = T(STR.reset); btnR.hidden = !st.runs || locked('reset');
      ctlTheory.set(st.theory); ctlTheory.disable(locked('theory')); ctlTheory.el.style.display = locked('theory') && !st.theory ? 'none' : '';
      ctlMark.set(EVENTS[st.mark] ? st.mark : null); ctlMark.disable(locked('mark')); ctlMark.el.style.display = locked('mark') ? 'none' : '';
      const last = st.last ? ` · ${T(STR.last)}: ${T(STR[st.last[0]])}, ${T(STR[st.last[1]])}` : '';
      readout.textContent = `${st.r} × ${T(STR.R)}, ${st.b} × ${T(STR.B)} · ${T(st.replace ? STR.with : STR.without)} · ${T(STR.runs)}: ${st.runs}${last}`;
      if (st.mark) {
        const h = eventPaths(st.mark).reduce((s, p) => s + st.counts[p], 0), ev = EVENTS[st.mark] ? T(STR[st.mark]) : st.mark;
        const pe = eventP(st.mark);
        info.textContent = T(STR.info).replace('{ev}', ev).replace('{h}', h).replace('{n}', st.runs).replace('{rel}', st.runs ? ` = ${N_(h / st.runs)}` : '')
          .replace('{th}', st.theory ? T(STR.theoryIs).replace('{p}', `${frac(...pe)} = ${N_(pe[0] / pe[1])}`) : '');
      } else info.textContent = T(STR.clickHint);
      info.style.display = locked('mark') && !st.mark ? 'none' : '';
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      pathP, stageP,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) { st.runs = 0; st.counts = { RR: 0, RB: 0, BR: 0, BB: 0 }; st.last = null; st.seen = []; st.mark = null; }
        ['r', 'b', 'replace', 'theory', 'mark'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      drawN,
      relabel() { ctlTheory.relabel(); ctlMark.relabel(); update(); }
    };
  };
})();
