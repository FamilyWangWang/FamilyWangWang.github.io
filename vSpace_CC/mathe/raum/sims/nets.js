/* Raumgeometrie – Würfelnetze / 正方体展开图 / nets of a cube.
   A net is six unit squares on a grid. Folding: the root square stays on the table; every other square is joined to
   the square it was reached from (depth-first search over the grid) and turns up by fold · 90° about that shared edge.
   Which cube face a square ends up on is found by "rolling" a cube over the net (faces 0 bottom, 1 top, 2 back, 3 front,
   4 right, 5 left; opposite pairs 0–1, 2–3, 4–5). The net folds into a cube exactly when the six squares land on six
   different faces. (Checked: of the 35 free hexominoes exactly 11 are cube nets.)
   This file holds the logic, the controls and the 2D view (SVG); sims/nets3d.js renders 3D.

   apply(cfg) keys: net (id), nets (ids offered in the selector), fold (0…1), labels ('none' | 'num'), reset (clears seen),
                    locked (any of 'net', 'fold')
   state: net, fold, seen ('fold|<net>' once a net was folded completely), res { valid, face[], dup[] (squares that land
          on a face already taken), opposite (map square → opposite square) } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t;

  const n141 = (a, b) => [[0, 1], [1, 1], [2, 1], [3, 1], [a, 0], [b, 2]];
  const NETS = {
    A: { cells: n141(1, 1), root: 1 },                                         // cross
    B: { cells: n141(0, 2), root: 1 },
    C: { cells: [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 0]], root: 1 },   // U – no net
    D: { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], root: 2 },   // staircase
    E: { cells: [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]], root: 2 },   // 3–3
    F: { cells: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], root: 4 },   // 2 × 3 – no net
    G: { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]], root: 2 },   // 2–3–1
    H: { cells: [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [3, 1]], root: 3 },   // with a 2 × 2 block – no net
    die: { cells: [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], root: 0, nums: [1, 2, 3, 4, 5, 6] }
  };
  const COLORS = ['#f2b632', '#f08a3c', '#e25b45', '#4f97d1', '#5fa857', '#9a78d0'];

  const STR = {
    net:    { de: 'Form', zh: '图形', en: 'Shape' },
    fold:   { de: 'Falten', zh: '折叠', en: 'Fold' },
    doFold: { de: '▶ Zusammenfalten', zh: '▶ 折起来', en: '▶ Fold up' },
    unfold: { de: '◀ Aufklappen', zh: '◀ 展开', en: '◀ Unfold' },
    cube:   { de: 'Ein Würfel – das ist ein Würfelnetz ✓', zh: '是正方体——这是正方体的展开图 ✓', en: 'A cube – this is a net of a cube ✓' },
    noCube: { de: 'Kein Würfel ✗ – rot: Quadrate, die übereinanderliegen · offene Seiten: {m}', zh: '不是正方体 ✗——红色：重叠的正方形 · 空着的面：{m} 个', en: 'No cube ✗ – red: squares lying on top of each other · open faces: {m}' },
    folding:{ de: 'Zum Prüfen ganz zusammenfalten.', zh: '完全折起来才能检验。', en: 'Fold up completely to check.' },
    tested: { de: 'Geprüft', zh: '已检验', en: 'Checked' }
  };

  // roll a cube one square in the direction (dx, dy); o = [bottom, top, back, front, right, left]
  function roll(o, dx, dy) {
    const [d, u, n, s, e, w] = o;
    if (dx === 1) return [e, w, n, s, u, d];
    if (dx === -1) return [w, e, n, s, d, u];
    if (dy === 1) return [s, n, d, u, e, w];
    return [n, s, u, d, e, w];
  }
  /** Fold tree and the cube face of every square. */
  function analyse(net) {
    const cells = net.cells, key = c => c[0] + ',' + c[1];
    const idx = new Map(cells.map((c, i) => [key(c), i]));
    const face = cells.map(() => -1), parent = cells.map(() => -1), dir = cells.map(() => [0, 0]);
    face[net.root] = 0;
    const stack = [[net.root, [0, 1, 2, 3, 4, 5]]], seen = new Set([net.root]);
    while (stack.length) {
      const [i, o] = stack.pop();
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const j = idx.get(key([cells[i][0] + dx, cells[i][1] + dy]));
        if (j == null || seen.has(j)) continue;
        seen.add(j); parent[j] = i; dir[j] = [dx, dy];
        const o2 = roll(o, dx, dy); face[j] = o2[0]; stack.push([j, o2]);
      }
    }
    const taken = new Map(), dup = [];
    face.forEach((f, i) => { if (taken.has(f)) { if (!dup.includes(taken.get(f))) dup.push(taken.get(f)); dup.push(i); } else taken.set(f, i); });
    const opposite = {};
    face.forEach((f, i) => { const j = face.findIndex(g => g === (f ^ 1)); if (j >= 0) opposite[i] = j; });
    return { face, parent, dir, valid: taken.size === 6, dup, missing: 6 - taken.size, opposite };
  }

  window.Sims = window.Sims || {};
  window.Sims.nets = function (init) {
    const st = Object.assign({ net: 'A', nets: ['A'], fold: 0, target: null, labels: 'none', seen: [], locked: [] }, init);
    let api = null, ctl = {}, svg, verdict, foldBtn, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      st.res = analyse(NETS[st.net]);
      if (st.fold >= 0.999) see('fold|' + st.net);
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'nets-svg');
      verdict = el('p', { class: 'sim-readout ray-readout' });
      stage.append(svg, verdict);
      ctl.net = Controls.segmented({ label: () => T(STR.net), options: Object.keys(NETS).filter(k => k !== 'die').map(k => ({ value: k, label: () => k })),
        value: st.net, onChange: v => { if (locked('net')) return; st.net = v; st.fold = 0; st.target = null; update(); } });
      ctl.fold = Controls.slider({ label: () => T(STR.fold), min: 0, max: 100, step: 1, value: 0,
        format: v => `${Math.round(v)} %`, onChange: v => { st.target = null; st.fold = v / 100; update(); } });
      foldBtn = el('button', { type: 'button', class: 'btn btn-small', onclick: () => toggle() });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.net.el, ctl.fold.el, foldBtn));
    }

    function toggle() {
      if (locked('fold')) return;
      st.target = st.fold > 0.5 ? 0 : 1; startTimer();
    }

    function startTimer() {
      if (timer) return;
      last = performance.now();
      timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (st.target == null) { clearInterval(timer); timer = null; return; }
        const d = st.target - st.fold, step = 0.7 * dt;
        st.fold = Math.abs(d) <= step ? st.target : st.fold + Math.sign(d) * step;
        if (st.fold === st.target) st.target = null;
        update();
      }, 30);
    }

    function draw() {
      const net = NETS[st.net], r = st.res, S = 60, pad = 14;
      const xs = net.cells.map(c => c[0]), ys = net.cells.map(c => c[1]);
      const w = (Math.max(...xs) + 1) * S + 2 * pad, h = (Math.max(...ys) + 1) * S + 2 * pad;
      const offered = st.nets.filter(k => k !== 'die');
      const thumbs = offered.length > 1, TH = thumbs ? 70 : 0;
      const W = Math.max(w, thumbs ? offered.length * 64 : 0);
      svg.setAttribute('viewBox', `0 0 ${W} ${h + TH}`);
      svg.innerHTML = '';
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs, parent = svg) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
      const ox = (W - w) / 2 + pad;
      const done = st.fold >= 0.999;
      net.cells.forEach((c, i) => {
        const bad = done && r.dup.includes(i);
        S_('rect', { x: ox + c[0] * S, y: pad + c[1] * S, width: S, height: S, fill: bad ? '#e5484d' : COLORS[i], stroke: '#24302c', 'stroke-width': 2, opacity: 0.9 });
        const t = S_('text', { x: ox + c[0] * S + S / 2, y: pad + c[1] * S + S / 2 + 8, 'text-anchor': 'middle', class: 'sim-label' });
        t.textContent = net.nums ? String(net.nums[i]) : i === net.root ? '▼' : '';
      });
      if (thumbs) {
        offered.forEach((k, n) => {
          const g = S_('g', { transform: `translate(${(W - offered.length * 64) / 2 + n * 64 + 4} ${h + 6})` });
          const nn = NETS[k], s = 9;
          nn.cells.forEach(c => S_('rect', { x: c[0] * s, y: c[1] * s + 4, width: s, height: s, fill: k === st.net ? '#2f6fae' : '#9aa5a0', stroke: '#fff', 'stroke-width': 1 }, g));
          const tt = S_('text', { x: 28, y: 50, 'text-anchor': 'middle', class: 'sim-muted' }, g);
          const ok = st.seen.includes('fold|' + k) ? (analyse(nn).valid ? ' ✓' : ' ✗') : '';
          tt.textContent = k + ok;
        });
      }
      verdict.textContent = !done ? T(STR.folding)
        : r.valid ? T(STR.cube) : T(STR.noCube).replace('{m}', r.missing);
    }

    function update() {
      compute();
      ctl.net.set(st.net); ctl.net.disable(locked('net'));
      ctl.net.el.style.display = st.nets.filter(k => k !== 'die').length > 1 ? '' : 'none';
      ctl.fold.set(Math.round(st.fold * 100)); ctl.fold.disable(locked('fold'));
      foldBtn.textContent = st.fold > 0.5 ? T(STR.unfold) : T(STR.doFold);
      foldBtn.disabled = locked('fold');
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      NETS, analyse, COLORS,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if ('net' in cfg && cfg.net !== st.net && !('fold' in cfg)) { st.fold = 0; st.target = null; }
        ['net', 'nets', 'labels'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('fold' in cfg) { st.fold = cfg.fold; st.target = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        if (!st.nets.includes(st.net)) st.net = st.nets[0];
        update();
      },
      toggle,
      /** testing aid: finish a running fold animation at once */
      finish() { if (st.target != null) { st.fold = st.target; st.target = null; update(); } },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
