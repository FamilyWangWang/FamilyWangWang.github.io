/* Vektoren – Punkte im räumlichen Koordinatensystem / 空间直角坐标系中的点 / points in a 3D coordinate system.
   German school convention: x₁ points towards the viewer, x₂ to the right, x₃ up. A point P(x₁ | x₂ | x₃) with whole
   coordinates −4…4 (x₃: −1…4, the table is below) is reached from the origin by going x₁ along the x₁-axis, x₂ parallel to the x₂-axis and x₃ up.
   Optionally a second point Q is shown (its coordinates stay hidden until P sits on Q).
   |OP| = √(x₁² + x₂² + x₃²) (Pythagoras in space).
   This file holds the logic, the controls and the info panel; sims/coords3d.js renders 3D.

   mode 'vec' (lesson V-D01): a figure (points `shape`, named `names`) is moved by the vector v = (v₁, v₂, v₃) (each −3…3);
   the image is shown with an arrow from every point to its image; an optional `target` figure is reached when
   shape + v = target. seen gets 'v|v1,v2,v3' and 'onTarget'.
   apply(cfg) keys: mode ('point' | 'vec'), v, shape, names, target, p [x1,x2,x3], q [x1,x2,x3] or null, path (bool: show the way along the axes), dist (bool: show |OP|),
                    reset (clears seen), locked (any of 'x1', 'x2', 'x3')
   state: p, q, path, dist, seen ('at|x1,x2,x3', 'onQ'), res { where, d } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const STR = {
    x: ['x₁', 'x₂', 'x₃'],
    origin: { de: 'P ist der Ursprung.', zh: 'P 是原点。', en: 'P is the origin.' },
    axis: { de: 'P liegt auf der {a}-Achse.', zh: 'P 在 {a} 轴上。', en: 'P lies on the {a}-axis.' },
    plane: { de: 'P liegt in der {a}{b}-Ebene.', zh: 'P 在 {a}{b} 平面上。', en: 'P lies in the {a}{b}-plane.' },
    free: { de: 'P liegt auf keiner Achse und in keiner Koordinatenebene.', zh: 'P 既不在坐标轴上，也不在坐标平面上。', en: 'P lies on no axis and in no coordinate plane.' },
    dist: { de: '|OP| = √({a}² + {b}² + {c}²) = √{s} ≈ {d}', zh: '|OP| = √({a}² + {b}² + {c}²) = √{s} ≈ {d}', en: '|OP| = √({a}² + {b}² + {c}²) = √{s} ≈ {d}' },
    qHidden: { de: 'Q( ? | ? | ? )', zh: 'Q( ? | ? | ? )', en: 'Q( ? | ? | ? )' },
    onQ: { de: 'P liegt genau auf Q ✓', zh: 'P 正好在 Q 上 ✓', en: 'P sits exactly on Q ✓' },
    v: ['v₁', 'v₂', 'v₃'],
    onTarget: { de: 'Die Figur liegt genau auf dem Ziel ✓', zh: '图形正好落在目标上 ✓', en: 'The figure sits exactly on the target ✓' },
    len: { de: 'Länge |v⃗| = √({a}² + {b}² + {c}²) ≈ {d}', zh: '长度 |v⃗| = √({a}² + {b}² + {c}²) ≈ {d}', en: 'Length |v⃗| = √({a}² + {b}² + {c}²) ≈ {d}' }
  };
  const fmt = v => (v < 0 ? '−' + -v : String(v));
  const fsq = v => (v < 0 ? '(' + fmt(v) + ')' : fmt(v)); // base of a square

  window.Sims = window.Sims || {};
  window.Sims.coords = function (init) {
    const st = Object.assign({ mode: 'point', p: [2, 3, 4], q: null, path: true, dist: false, v: [0, 0, 0], shape: [], names: [], target: null, seen: [], locked: [] }, init);
    let api = null, ctl = [], vctl = [], info, readout, rowP, rowV;
    const add = (a, b) => a.map((x, i) => x + b[i]);
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const p = st.p, zeros = p.map(v => v === 0);
      const n0 = zeros.filter(Boolean).length;
      let where;
      if (n0 === 3) where = T(STR.origin);
      else if (n0 === 2) where = T(STR.axis).replace('{a}', STR.x[zeros.indexOf(false)]);
      else if (n0 === 1) { const ax = [0, 1, 2].filter(i => !zeros[i]); where = T(STR.plane).replace('{a}', STR.x[ax[0]]).replace('{b}', STR.x[ax[1]]); }
      else where = T(STR.free);
      st.res = { where, d: Math.hypot(...p), onQ: !!st.q && st.q.every((v, i) => v === p[i]) };
      see('at|' + p.join(','));
      if (st.res.onQ) see('onQ');
      if (st.mode === 'vec') {
        st.res.image = st.shape.map(q => add(q, st.v));
        st.res.onTarget = !!st.target && st.target.every((q, i) => q.every((x, k) => x === st.res.image[i][k]));
        see('v|' + st.v.join(','));
        if (st.res.onTarget) { see('onTarget'); see('onTarget|' + st.target.map(q => q.join(',')).join(';')); }
      }
    }

    function build(stage, controls) {
      info = el('div', { class: 'coords-info' });
      stage.append(info);
      ctl = [0, 1, 2].map(i => Controls.stepper({ label: () => STR.x[i], min: i === 2 ? -1 : -4, max: 4, value: st.p[i], onChange: v => { if (locked('x' + (i + 1))) return; st.p[i] = v; update(); } }));
      vctl = [0, 1, 2].map(i => Controls.stepper({ label: () => STR.v[i], min: i === 2 ? -1 : -3, max: 3, value: st.v[i], onChange: v => { if (locked('v' + (i + 1))) return; st.v[i] = v; update(); } }));
      readout = el('p', { class: 'sim-readout ray-readout' });
      rowP = el('div', { class: 'lens-ctl' }, ...ctl.map(c => c.el)); rowV = el('div', { class: 'lens-ctl' }, ...vctl.map(c => c.el));
      controls.append(rowP, rowV, readout);
    }

    function colVec(name, v) {
      return el('div', { class: 'colvec' }, el('span', { class: 'colvec-name', html: I18N.vec(name) + ' =' }), el('span', { class: 'colvec-body' }, ...v.map(x => el('span', { text: fmt(x) }))));
    }
    function updateVec() {
      vctl.forEach((c, i) => { c.set(st.v[i]); c.disable(locked('v' + (i + 1))); });
      info.innerHTML = '';
      info.append(colVec('v⃗', st.v));
      const list = el('div', { class: 'vec-list' });
      st.shape.forEach((q, i) => list.append(el('div', { text: `${st.names[i]}( ${q.map(fmt).join(' | ')} ) → ${st.imgNames ? st.imgNames[i] : st.names[i] + '′'}( ${st.res.image[i].map(fmt).join(' | ')} )` })));
      info.append(list);
      const v = st.v;
      readout.innerHTML = I18N.vec(st.res.onTarget ? T(STR.onTarget) : T(STR.len).replace('{a}', fsq(v[0])).replace('{b}', fsq(v[1])).replace('{c}', fsq(v[2])).replace('{d}', N_(Math.hypot(...v))));
      readout.style.display = '';
      if (api) api.changed();
    }
    function update() {
      compute();
      rowP.style.display = st.mode === 'vec' ? 'none' : ''; rowV.style.display = st.mode === 'vec' ? '' : 'none';
      if (st.mode === 'vec') return updateVec();
      ctl.forEach((c, i) => { c.set(st.p[i]); c.disable(locked('x' + (i + 1))); });
      const p = st.p;
      info.innerHTML = '';
      info.append(el('div', { class: 'coords-p', text: `P( ${p.map(fmt).join(' | ')} )` }));
      if (st.q) info.append(el('div', { class: 'coords-q', text: st.res.onQ ? `Q( ${st.q.map(fmt).join(' | ')} )` : T(STR.qHidden) }));
      info.append(el('p', { class: 'sim-hint', text: st.res.where }));
      const s = p[0] ** 2 + p[1] ** 2 + p[2] ** 2;
      readout.textContent = st.res.onQ ? T(STR.onQ) : st.dist ? T(STR.dist).replace('{a}', fsq(p[0])).replace('{b}', fsq(p[1])).replace('{c}', fsq(p[2])).replace('{s}', s).replace('{d}', N_(st.res.d)) : '';
      readout.style.display = readout.textContent ? '' : 'none';
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      fmt,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        if (cfg.p) st.p = cfg.p.slice();
        if (cfg.v) st.v = cfg.v.slice();
        if (cfg.shape) st.shape = cfg.shape.map(q => q.slice());
        if (cfg.names) st.names = cfg.names.slice();
        if ('imgNames' in cfg) st.imgNames = cfg.imgNames ? cfg.imgNames.slice() : null;
        if ('target' in cfg) st.target = cfg.target ? cfg.target.map(q => q.slice()) : null;
        if (cfg.mode) st.mode = cfg.mode;
        if ('q' in cfg) st.q = cfg.q ? cfg.q.slice() : null;
        ['path', 'dist'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { ctl.forEach(c => c.relabel()); vctl.forEach(c => c.relabel()); update(); }
    };
  };
})();
