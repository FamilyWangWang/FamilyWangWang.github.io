/* Vektoren – Geraden, Ebenen, Skalarprodukt, Lagebeziehungen / 直线、平面、数量积、位置关系 / lines, planes, dot product, relative positions.
   Same axes as sims/coords.js (x₁ towards the viewer, x₂ right, x₃ up).
   mode 'line' : g: x⃗ = a⃗ + t·u⃗; the point X(t) moves with the slider t (−3…3, steps 0.5); u⃗ can be set with steppers.
                 Optional points B (target) and C (test point). seen: 'X|x1,x2,x3', 'onC' (C lies on the line).
   mode 'plane': E: x⃗ = a⃗ + s·u⃗ + t·v⃗; X(s, t) with two sliders (−1…2.5); optional trace points (Spurpunkte) and the
                 trace triangle. seen: 'X|…', 'trace'.
   mode 'dot'  : vectors a⃗ (fixed by the lesson) and b⃗ (steppers) from the origin; a⃗·b⃗, lengths and the angle
                 φ with cos φ = a⃗·b⃗ / (|a⃗|·|b⃗|). seen: 'orth' (a⃗·b⃗ = 0, b⃗ ≠ 0⃗), 'neg' (a⃗·b⃗ < 0).
   mode 'lines': the fixed line g: (0|−2|1) + t·(1|1|0) and a second line h chosen from four cases: 'par', 'ident', 'cut',
                 'skew'; optional shortest connection (distance). seen: 'h|case', 'dist|case'.
   This file holds the logic, the controls and the info panel; sims/space3d.js renders 3D.

   apply(cfg) keys: mode, a, u, v, b, t, s, B, C, trace, h, hs (offered cases), dist, reset, locked (any of 't', 's',
                    'u', 'b', 'h', 'trace', 'dist') */
(function () {
  'use strict';
  const { I18N, el } = window.CC;
  const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
  const fmt = v => { const r = Math.round(v * 100) / 100, d = Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 1000) / 100) ? 1 : 2; return (r < 0 ? '−' : '') + I18N.num(Math.abs(r), d); };
  const vf = v => `(${v.map(fmt).join(' | ')})`;
  const add = (a, b) => a.map((x, i) => x + b[i]), mul = (k, a) => a.map(x => k * x), sub = (a, b) => a.map((x, i) => x - b[i]);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), len = a => Math.hypot(...a);
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const eq = (a, b) => a.every((x, i) => Math.abs(x - b[i]) < 1e-9);

  const G = { a: [0, -2, 1], u: [1, 1, 0] };
  const H = {
    par:   { b: [0, 1, 1], v: [1, 1, 0] },
    ident: { b: [2, 0, 1], v: [-2, -2, 0] },
    cut:   { b: [1, -1, 3], v: [0, 0, -1] },
    skew:  { b: [2, 0, 3], v: [1, -1, 0] }
  };
  const STR = {
    t: { de: 'Parameter t', zh: '参数 t', en: 'Parameter t' }, s: { de: 'Parameter s', zh: '参数 s', en: 'Parameter s' },
    u: ['u₁', 'u₂', 'u₃'], b: ['b₁', 'b₂', 'b₃'],
    trace: { de: 'Spurpunkte zeigen', zh: '显示与坐标轴的交点', en: 'Show axis intercepts' },
    dist: { de: 'kürzeste Verbindung zeigen', zh: '显示最短连线', en: 'Show shortest connection' },
    h: { de: 'Gerade h', zh: '直线 h', en: 'Line h' },
    par: { de: 'parallel', zh: '平行', en: 'parallel' }, ident: { de: 'identisch', zh: '重合', en: 'identical' },
    cut: { de: 'schneidend', zh: '相交', en: 'intersecting' }, skew: { de: 'windschief', zh: '异面', en: 'skew' },
    onC: { de: 'C liegt auf der Geraden ✓', zh: 'C 在直线上 ✓', en: 'C lies on the line ✓' },
    notC: { de: 'C liegt nicht auf der Geraden.', zh: 'C 不在直线上。', en: 'C does not lie on the line.' },
    atB: { de: 'X liegt auf B ✓', zh: 'X 与 B 重合 ✓', en: 'X sits on B ✓' },
    dotLine: { de: 'a⃗ · b⃗ = {p} · |a⃗| = {la} · |b⃗| = {lb} · Winkel φ ≈ {phi}°', zh: 'a⃗ · b⃗ = {p} · |a⃗| = {la} · |b⃗| = {lb} · 夹角 φ ≈ {phi}°', en: 'a⃗ · b⃗ = {p} · |a⃗| = {la} · |b⃗| = {lb} · angle φ ≈ {phi}°' },
    zeroB: { de: 'b⃗ ist der Nullvektor – er hat keine Richtung.', zh: 'b⃗ 是零向量——它没有方向。', en: 'b⃗ is the zero vector – it has no direction.' },
    linesPar: { de: 'Die Richtungsvektoren sind Vielfache voneinander, und der Punkt von h liegt nicht auf g: parallel.', zh: '方向向量互为倍数，h 上的点不在 g 上：平行。', en: 'The direction vectors are multiples of each other and the point of h is not on g: parallel.' },
    distIs: { de: ' Abstand ≈ {d}', zh: '距离 ≈ {d}', en: ' Distance ≈ {d}' },
    linesIdent: { de: 'Die Richtungsvektoren sind Vielfache voneinander, und der Punkt von h liegt auf g: identisch.', zh: '方向向量互为倍数，h 上的点也在 g 上：重合。', en: 'The direction vectors are multiples of each other and the point of h lies on g: identical.' },
    linesCut: { de: 'Nicht parallel, gemeinsamer Punkt S{S} (t = {t}, s = {s}): schneidend.', zh: '不平行，有公共点 S{S}（t = {t}，s = {s}）：相交。', en: 'Not parallel, common point S{S} (t = {t}, s = {s}): intersecting.' },
    linesSkew: { de: 'Nicht parallel und kein gemeinsamer Punkt: windschief.', zh: '不平行，也没有公共点：异面。', en: 'Not parallel and no common point: skew.' }
  };

  /** relation of g and h: kind, intersection, closest points and distance */
  function relate(a, u, b, v) {
    const n = cross(u, v);
    if (len(n) < 1e-9) {
      const w = sub(b, a), c = cross(w, u), d = len(c) / len(u);
      if (d < 1e-9) return { kind: 'ident', d: 0 };
      const t = dot(w, u) / dot(u, u);
      return { kind: 'par', d, P: add(a, mul(t, u)), Q: b };
    }
    // closest points: solve for t, s minimising |a + t u − b − s v|
    const w0 = sub(a, b), A = dot(u, u), B = dot(u, v), C = dot(v, v), D = dot(u, w0), E = dot(v, w0), den = A * C - B * B;
    const t = (B * E - C * D) / den, s = (A * E - B * D) / den;
    const P = add(a, mul(t, u)), Q = add(b, mul(s, v)), d = len(sub(P, Q));
    return d < 1e-9 ? { kind: 'cut', d: 0, P, Q, t, s } : { kind: 'skew', d, P, Q, t, s };
  }

  window.Sims = window.Sims || {};
  window.Sims.space = function (init) {
    const st = Object.assign({ mode: 'line', a: [1, 0, 1], u: [1, 1, 0], v: [0, 1, 0], b: [1, 0, 0], t: 0, s: 0, B: null, C: null, trace: false, h: 'par', hs: ['par'], dist: false, seen: [], locked: [] }, init);
    let api = null, ctl = {}, info, readout, rows = {};
    const locked = k => st.locked.includes(k);
    const see = t => { if (!st.seen.includes(t)) st.seen.push(t); };

    function compute() {
      const r = {};
      if (st.mode === 'line') {
        r.X = add(st.a, mul(st.t, st.u));
        r.onB = !!st.B && eq(r.X, st.B);
        r.onC = !!st.C && len(st.u) > 0 && len(cross(sub(st.C, st.a), st.u)) < 1e-9;
        if (r.onC) see('onC');
      } else if (st.mode === 'plane') {
        r.X = add(add(st.a, mul(st.s, st.u)), mul(st.t, st.v));
        r.n = cross(st.u, st.v);
        if (st.trace) see('trace');
      } else if (st.mode === 'dot') {
        r.p = dot(st.a, st.b); r.la = len(st.a); r.lb = len(st.b);
        r.phi = r.lb > 0 ? Math.acos(Math.max(-1, Math.min(1, r.p / (r.la * r.lb)))) * 180 / Math.PI : null;
        if (r.lb > 0 && Math.abs(r.p) < 1e-9) see('orth');
        if (r.p < 0) see('neg');
      } else {
        const h = H[st.h];
        Object.assign(r, relate(G.a, G.u, h.b, h.v), { hb: h.b, hv: h.v });
        see('h|' + st.h); if (st.dist) see('dist|' + st.h);
      }
      if (r.X) see('X|' + r.X.map(x => Math.round(x * 100) / 100).join(','));
      st.res = r;
    }

    function build(stage, controls) {
      info = el('div', { class: 'coords-info space-info' });
      stage.append(info);
      ctl.s = Controls.slider({ label: () => T(STR.s), min: -1, max: 2.5, step: 0.5, value: st.s, format: v => fmt(v), onChange: v => { if (locked('s')) return; st.s = v; update(); } });
      ctl.t = Controls.slider({ label: () => T(STR.t), min: -3, max: 3, step: 0.5, value: st.t, format: v => fmt(v), onChange: v => { if (locked('t')) return; st.t = v; update(); } });
      ctl.u = [0, 1, 2].map(i => Controls.stepper({ label: () => STR.u[i], min: -3, max: 3, value: st.u[i], onChange: v => { if (locked('u')) return; st.u[i] = v; update(); } }));
      ctl.b = [0, 1, 2].map(i => Controls.stepper({ label: () => STR.b[i], min: i === 2 ? -1 : -3, max: 3, value: st.b[i], onChange: v => { if (locked('b')) return; st.b[i] = v; update(); } }));
      ctl.trace = Controls.toggle({ label: () => T(STR.trace), value: st.trace, onChange: v => { if (locked('trace')) return; st.trace = v; update(); } });
      ctl.dist = Controls.toggle({ label: () => T(STR.dist), value: st.dist, onChange: v => { if (locked('dist')) return; st.dist = v; update(); } });
      ctl.h = Controls.segmented({ label: () => T(STR.h), options: ['par', 'ident', 'cut', 'skew'].map(k => ({ value: k, label: () => T(STR[k]) })), value: st.h, onChange: v => { if (locked('h')) return; st.h = v; update(); } });
      readout = el('p', { class: 'sim-readout ray-readout' });
      rows.st = el('div', { class: 'lens-ctl' }, ctl.s.el, ctl.t.el);
      rows.u = el('div', { class: 'lens-ctl' }, ...ctl.u.map(c => c.el));
      rows.b = el('div', { class: 'lens-ctl' }, ...ctl.b.map(c => c.el));
      rows.x = el('div', { class: 'lens-ctl' }, ctl.h.el, ctl.trace.el, ctl.dist.el);
      controls.append(rows.st, rows.u, rows.b, rows.x, readout);
    }

    function line(text, cls = '') { return el('div', { class: cls, html: I18N.vec(text) }); }
    function update() {
      compute();
      const m = st.mode, r = st.res;
      ctl.s.set(st.s); ctl.s.disable(locked('s')); ctl.s.el.style.display = m === 'plane' ? '' : 'none';
      ctl.t.set(st.t); ctl.t.disable(locked('t')); ctl.t.el.style.display = m === 'line' || m === 'plane' ? '' : 'none';
      rows.st.style.display = m === 'line' || m === 'plane' ? '' : 'none';
      ctl.u.forEach((c, i) => { c.set(st.u[i]); c.disable(locked('u')); }); rows.u.style.display = m === 'line' && !locked('u') ? '' : 'none';
      ctl.b.forEach((c, i) => { c.set(st.b[i]); c.disable(locked('b')); }); rows.b.style.display = m === 'dot' ? '' : 'none';
      ctl.trace.set(st.trace); ctl.trace.disable(locked('trace')); ctl.trace.el.style.display = m === 'plane' ? '' : 'none';
      ctl.dist.set(st.dist); ctl.dist.disable(locked('dist')); ctl.dist.el.style.display = m === 'lines' ? '' : 'none';
      ctl.h.set(st.h); ctl.h.disable(locked('h')); ctl.h.el.style.display = m === 'lines' && st.hs.length > 1 ? '' : 'none';
      ctl.h.el.querySelectorAll('.seg button').forEach((bt, i) => { bt.style.display = st.hs.includes(['par', 'ident', 'cut', 'skew'][i]) ? '' : 'none'; });
      rows.x.style.display = m === 'plane' || m === 'lines' ? '' : 'none';
      info.innerHTML = '';
      let ro = '';
      if (m === 'line') {
        info.append(line(`g: x⃗ = ${vf(st.a)} + t · ${vf(st.u)}`, 'space-eq'), line(`X = ${vf(r.X)}`, 'coords-p'));
        if (st.B) info.append(line(`B${vf(st.B)}`, 'coords-q'));
        if (st.C) info.append(line(`C${vf(st.C)}`, 'coords-c'));
        ro = r.onB ? T(STR.atB) : st.C ? T(r.onC ? STR.onC : STR.notC) : '';
      } else if (m === 'plane') {
        info.append(line(`E: x⃗ = ${vf(st.a)} + s · ${vf(st.u)} + t · ${vf(st.v)}`, 'space-eq'), line(`X = ${vf(r.X)}`, 'coords-p'));
        if (st.B) info.append(line(`${st.Bn || 'P'}${vf(st.B)}`, 'coords-q'));
        ro = st.B && eq(r.X, st.B) ? '✓' : '';
      } else if (m === 'dot') {
        info.append(line(`a⃗ = ${vf(st.a)}`, 'space-eq'), line(`b⃗ = ${vf(st.b)}`, 'coords-q'),
          line(`a⃗ · b⃗ = ${st.a.map((x, i) => `${fmt(x)}·${st.b[i] < 0 ? '(' + fmt(st.b[i]) + ')' : fmt(st.b[i])}`).join(' + ')} = ${fmt(r.p)}`, 'space-eq'));
        ro = r.lb > 0 ? T(STR.dotLine).replace('{p}', fmt(r.p)).replace('{la}', N_(r.la)).replace('{lb}', N_(r.lb)).replace('{phi}', N_(r.phi, 1)) : T(STR.zeroB);
      } else {
        info.append(line(`g: x⃗ = ${vf(G.a)} + t · ${vf(G.u)}`, 'space-eq'), line(`h: x⃗ = ${vf(r.hb)} + s · ${vf(r.hv)}`, 'space-eq h'));
        const d = N_(r.d);
        ro = r.kind === 'par' ? T(STR.linesPar) : r.kind === 'ident' ? T(STR.linesIdent)
          : r.kind === 'cut' ? T(STR.linesCut).replace('{S}', vf(r.P)).replace('{t}', fmt(r.t)).replace('{s}', fmt(r.s)) : T(STR.linesSkew);
        if (st.dist && (r.kind === 'par' || r.kind === 'skew')) ro += T(STR.distIs).replace('{d}', d);
      }
      readout.innerHTML = I18N.vec(ro); readout.style.display = ro ? '' : 'none';
      if (api) api.changed();
    }

    return {
      get state() { return st; },
      G, H, relate, add, mul,
      mount(stage, controls, a) { build(stage, controls); update(); api = a; },
      apply(cfg) {
        if (cfg.reset) st.seen = [];
        ['mode', 'a', 'u', 'v', 'b', 'B', 'C', 'h', 'hs'].forEach(k => { if (k in cfg) st[k] = Array.isArray(cfg[k]) ? cfg[k].slice() : cfg[k]; });
        if ('B' in cfg) st.Bn = cfg.Bn || 'P';
        ['t', 's', 'trace', 'dist'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
        st.locked = cfg.locked ? cfg.locked.slice() : [];
        update();
      },
      relabel() { ['s', 't', 'trace', 'dist', 'h'].forEach(k => ctl[k].relabel()); ctl.u.forEach(c => c.relabel()); ctl.b.forEach(c => c.relabel()); update(); }
    };
  };
})();
