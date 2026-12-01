/* Raumgeometrie – Quader / 长方体 / cuboids.
   A cuboid a × b × c (whole centimetres, 1…6) in three modes:
   'build'  : unit cubes (1 cm³) are laid layer by layer: one layer holds a · b cubes, c layers fill it → V = a · b · c.
   'surface': the six faces as card panels; fold = 1 is the closed box, fold = 0 the unfolded net (bottom in the
              middle, front / back / left / right around it, lid on the back) → O = 2 (ab + ac + bc).
   'diag'   : glass box with the face diagonal e of the bottom (e² = a² + b²), the edge c and the space diagonal d
              (d² = e² + c² = a² + b² + c²); the right triangle e, c, d can be shown.
   This file holds the logic, the controls and the 2D view (SVG); sims/blocks3d.js renders 3D.

   apply(cfg) keys: mode, a, b, c, layers, fold, face (bool), tri (bool), hide (bool: d shown as '?', for predictions), reset (clears seen), locked (any of 'a', 'b',
                    'c', 'layer', 'fold', 'face', 'tri')
   state: mode, a, b, c, layers, fold, target (running fold animation), face, tri, seen ('full', 'unfold', 'face', 'tri'),
          res { V, O, e, d } */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);

  const STR = {
    a: { de: 'Länge a', zh: '长 a', en: 'Length a' },
    b: { de: 'Breite b', zh: '宽 b', en: 'Width b' },
    c: { de: 'Höhe c', zh: '高 c', en: 'Height c' },
    layer: { de: '＋ Schicht legen', zh: '＋ 放一层', en: '＋ Add a layer' },
    clear: { de: 'Ausräumen', zh: '清空', en: 'Clear out' },
    unfold: { de: '◀ Aufklappen', zh: '◀ 展开', en: '◀ Unfold' },
    close: { de: '▶ Zuklappen', zh: '▶ 合上', en: '▶ Close' },
    face: { de: 'Flächendiagonale e', zh: '面对角线 e', en: 'Face diagonal e' },
    tri: { de: 'Dreieck e, c, d', zh: '三角形 e、c、d', en: 'Triangle e, c, d' },
    buildInfo: { de: 'Schichten: {k} von {c} · Würfel: {n}', zh: '层数：{k} / {c} · 小正方体：{n} 个', en: 'Layers: {k} of {c} · cubes: {n}' },
    full: { de: ' · voll: V = {a} · {b} · {c} = {V} cm³', zh: ' · 满了：V = {a} × {b} × {c} = {V} cm³', en: ' · full: V = {a} · {b} · {c} = {V} cm³' },
    surfInfo: { de: 'O = 2 · ({a}·{b} + {a}·{c} + {b}·{c}) = {O} cm²', zh: 'O = 2 × ({a}×{b} + {a}×{c} + {b}×{c}) = {O} cm²', en: 'S = 2 · ({a}·{b} + {a}·{c} + {b}·{c}) = {O} cm²' },
    surfHint: { de: 'Klappe den Quader auf, um seine Oberfläche zu sehen.', zh: '把长方体展开，就能看到它的表面。', en: 'Unfold the cuboid to see its surface.' },
    diagInfo: { de: 'd = √({a}² + {b}² + {c}²) = √{s} ≈ {d} cm', zh: 'd = √({a}² + {b}² + {c}²) = √{s} ≈ {d} cm', en: 'd = √({a}² + {b}² + {c}²) = √{s} ≈ {d} cm' },
    faceInfo: { de: 'e = √({a}² + {b}²) = √{s} ≈ {e} cm · ', zh: 'e = √({a}² + {b}²) = √{s} ≈ {e} cm · ', en: 'e = √({a}² + {b}²) = √{s} ≈ {e} cm · ' }
  };

  window.Sims = window.Sims || {};
  window.Sims.blocks = function (init) {
    const st = Object.assign({ mode: 'build', a: 4, b: 3, c: 2, layers: 0, fold: 1, target: null, face: false, tri: false, hide: false, seen: [], locked: [], layerId: 0 }, init);
    let api = null, ctl = {}, svg, readout, btnLayer, btnClear, btnFold, timer = null, last = 0;
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const { a, b, c } = st;
      st.res = { V: a * b * c, O: 2 * (a * b + a * c + b * c), e: Math.hypot(a, b), d: Math.hypot(a, b, c) };
      if (st.layers > st.c) st.layers = st.c;
      if (st.mode === 'build' && st.layers === st.c) see('full');
      if (st.mode === 'surface' && st.fold <= 0.001) see('unfold');
      if (st.mode === 'diag' && st.face) see('face');
      if (st.mode === 'diag' && st.tri) see('tri');
    }
    function setDim(k, v) { if (locked(k)) return; st[k] = v; st.layers = 0; update(); }

    function startFold(target) {
      if (locked('fold')) return;
      st.target = target; last = performance.now();
      if (!timer) timer = setInterval(() => {
        const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
        if (st.target == null) { clearInterval(timer); timer = null; return; }
        const d = st.target - st.fold, s = 0.8 * dt;
        st.fold = Math.abs(d) <= s ? st.target : st.fold + Math.sign(d) * s;
        if (st.fold === st.target) st.target = null;
        update();
      }, 30);
    }

    function build(stage, controls) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'blocks-svg');
      stage.append(svg);
      ['a', 'b', 'c'].forEach(k => { ctl[k] = Controls.stepper({ label: () => T(STR[k]) + ' (cm)', min: 1, max: 6, value: st[k], onChange: v => setDim(k, v) }); });
      btnLayer = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => { if (locked('layer') || st.layers >= st.c) return; st.layers++; st.layerId++; update(); } });
      btnClear = el('button', { type: 'button', class: 'link-btn', onclick: () => { if (locked('layer')) return; st.layers = 0; update(); } });
      btnFold = el('button', { type: 'button', class: 'btn btn-primary btn-small', onclick: () => startFold(st.fold > 0.5 ? 0 : 1) });
      ctl.face = Controls.toggle({ label: () => T(STR.face), value: st.face, onChange: v => { if (locked('face')) return; st.face = v; update(); } });
      ctl.tri = Controls.toggle({ label: () => T(STR.tri), value: st.tri, onChange: v => { if (locked('tri')) return; st.tri = v; if (v) st.face = true; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      controls.append(el('div', { class: 'lens-ctl' }, ctl.a.el, ctl.b.el, ctl.c.el),
        el('div', { class: 'lens-ctl' }, btnLayer, btnClear, btnFold, ctl.face.el, ctl.tri.el), readout);
    }

    function draw() {
      const ns = 'http://www.w3.org/2000/svg';
      const S_ = (tag, attrs) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
      const txt = (x, y, str, size = 14, anchor = 'middle', fill = 'var(--text)') => { const t = S_('text', { x, y, 'text-anchor': anchor }); t.textContent = str; t.style.cssText = `font-size:${size}px;fill:${fill};font-family:var(--font);font-weight:600`; };
      svg.innerHTML = '';
      const { a, b, c } = st;
      if (st.mode === 'build') {
        // top view: a × b grid, number of layers in every cell
        const u = 34, W = 6 * u + 60, H = 6 * u + 50;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const x0 = (W - a * u) / 2, y0 = 30;
        for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
          S_('rect', { x: x0 + i * u, y: y0 + j * u, width: u - 2, height: u - 2, rx: 3, style: `fill:${st.layers ? '#e9c46a' : 'var(--surface-2)'};stroke:var(--line)` });
          if (st.layers) txt(x0 + i * u + u / 2 - 1, y0 + j * u + u / 2 + 4, st.layers, 13, 'middle', '#3a2d10');
        }
        if (st.layers) txt(W / 2, 18, `${a} · ${b} = ${a * b}`, 14, 'middle', 'var(--muted)');
      } else if (st.mode === 'surface') {
        // the net: bottom a×b, front/back a×c, left/right c×b, lid on the back
        const u = 15, W = (2 * c + a) * u + 40, H = (2 * c + 2 * b) * u + 30;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const ox = 20 + c * u, oy = 15 + (b + c) * u; // top-left of the bottom face
        const R = (x, y, w, h, col, label) => { S_('rect', { x, y, width: w, height: h, style: `fill:${col};stroke:#24302c;stroke-width:1.5` }); txt(x + w / 2, y + h / 2 + 5, label, 12, 'middle', '#1d2724'); };
        R(ox, oy, a * u, b * u, '#e9c46a', `${a}·${b}`);                  // bottom
        R(ox, oy + b * u, a * u, c * u, '#8ab17d', `${a}·${c}`);          // front
        R(ox, oy - c * u, a * u, c * u, '#8ab17d', `${a}·${c}`);          // back
        R(ox, oy - c * u - b * u, a * u, b * u, '#e9c46a', `${a}·${b}`);  // lid
        R(ox - c * u, oy, c * u, b * u, '#7fb3d5', `${c}·${b}`);          // left
        R(ox + a * u, oy, c * u, b * u, '#7fb3d5', `${c}·${b}`);          // right
      } else {
        // right triangle e, c, d
        const W = 300, H = 200, sx = 230 / Math.max(st.res.e, 1), sy = 140 / 6;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const A = [30, 170], C = [30 + st.res.e * sx, 170], G = [C[0], 170 - c * sy];
        S_('path', { d: `M${A} L${C} L${G} Z`, style: 'fill:rgba(196,72,50,.15);stroke:#c44832;stroke-width:2.5' });
        S_('path', { d: `M${C[0] - 12},170 v-12 h12`, style: 'fill:none;stroke:var(--text);stroke-width:1.5' });
        txt((A[0] + C[0]) / 2, 190, `e ≈ ${N_(st.res.e)}`, 14, 'middle', '#2f6fae');
        txt(C[0] + 8, (C[1] + G[1]) / 2 + 5, `c = ${c}`, 14, 'start');
        txt((A[0] + G[0]) / 2 - 10, (A[1] + G[1]) / 2 - 8, st.hide ? 'd = ?' : `d ≈ ${N_(st.res.d)}`, 14, 'end', '#c44832');
      }
    }

    function update() {
      compute();
      const m = st.mode, r = st.res;
      ['a', 'b', 'c'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || st.target != null); });
      btnLayer.textContent = T(STR.layer); btnLayer.style.display = m === 'build' ? '' : 'none'; btnLayer.disabled = locked('layer') || st.layers >= st.c;
      btnClear.textContent = T(STR.clear); btnClear.hidden = m !== 'build' || !st.layers || locked('layer');
      btnFold.textContent = st.fold > 0.5 ? T(STR.unfold) : T(STR.close); btnFold.style.display = m === 'surface' ? '' : 'none'; btnFold.disabled = locked('fold');
      ctl.face.set(st.face); ctl.face.disable(locked('face')); ctl.face.el.style.display = m === 'diag' ? '' : 'none';
      ctl.tri.set(st.tri); ctl.tri.disable(locked('tri')); ctl.tri.el.style.display = m === 'diag' ? '' : 'none';
      const f = s => s.replace(/\{a\}/g, st.a).replace(/\{b\}/g, st.b).replace(/\{c\}/g, st.c);
      if (m === 'build') readout.textContent = T(STR.buildInfo).replace('{k}', st.layers).replace('{c}', st.c).replace('{n}', st.layers * st.a * st.b)
        + (st.layers === st.c ? f(T(STR.full)).replace('{V}', r.V) : '');
      else if (m === 'surface') readout.textContent = st.fold <= 0.001 ? f(T(STR.surfInfo)).replace('{O}', r.O) : T(STR.surfHint);
      else if (st.hide) readout.textContent = 'd = ?';
      else readout.textContent = (st.face ? f(T(STR.faceInfo)).replace('{s}', st.a ** 2 + st.b ** 2).replace('{e}', N_(r.e)) : '')
        + f(T(STR.diagInfo)).replace('{s}', st.a ** 2 + st.b ** 2 + st.c ** 2).replace('{d}', N_(r.d));
      draw();
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['mode', 'a', 'b', 'c', 'layers', 'face', 'tri', 'hide'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        if ('fold' in cfg) { st.fold = cfg.fold; st.target = null; }
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      /** testing aid: finish a running fold animation */
      finish() { if (st.target != null) { st.fold = st.target; st.target = null; update(); } },
      addLayer() { btnLayer.click(); },
      unfold() { startFold(0); },
      relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
    };
  };
})();
