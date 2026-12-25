/* Vektoren – Raumgeometrie für Fortgeschrittene / 立体几何进阶 / advanced solid geometry (ES module).
   Same axes as sims/coords3d.js (x₁ towards the viewer, x₂ right, x₃ up).
   mode 'cross' : vectors a⃗, b⃗ (components −3 … 3) from O, their cross product a⃗ × b⃗ (purple) and the parallelogram they span
                  (area |a⃗ × b⃗|). spat: a third vector c⃗ and the parallelepiped (Spat), volume V = |(a⃗ × b⃗) · c⃗|.
   mode 'mirror': point P (−3 … 3) reflected
                  mt 'point' at Z(1 | 1 | 1): P' = 2Z − P
                  mt 'line'  at the x₃-axis: P' = (−p₁ | −p₂ | p₃)
                  mt 'plane' at E: x₁ + 2x₂ + 2x₃ = 6 (n⃗ = (1 | 2 | 2), |n⃗| = 3): P' = P − 2 · (n⃗ · P − 6) / 9 · n⃗, foot F = P − (n⃗ · P − 6) / 9 · n⃗.
   mode 'sphere': sphere K with centre M(0 | 0 | 2) and radius r = 3: (x⃗ − m⃗)² = 9. Point Q (x₁, x₂ −3 … 3, x₃ −1 … 5): inside / on / outside.
                  tp: tangent plane at Q if Q lies on K: (q⃗ − m⃗) · (x⃗ − m⃗) = 9.
                  cut: horizontal plane x₃ = k (k −2 … 6); circle of radius √(9 − (k − 2)²) if |k − 2| < 3, touching point if |k − 2| = 3.
   mode 'central': a point lamp L(l₁ | l₂ | l₃) (l₁, l₂ −2 … 1, l₃ 3 … 6) and a figure:
                  fig 'mast' pole from F(1 | 1 | 0) to T(1 | 1 | 2) · 'masts' poles at (1 | −1) and (1 | 1), height 2
                  · 'plate' horizontal square at height 2 with corners (±1 | ±1 | 2).
                  Shadow on the ground: P' = L + t · (P − L), t = l₃ / (l₃ − p₃).
   hide: hide results (cross product, P', status, shadow points). Z (cfg): target point [x₁, x₂] for the shadow of T.
   apply(cfg) keys: mode, a, b, c, spat, mt, P, Q, tp, cut, k, L, fig, Z, hide, reset,
                    locked (any of 'a', 'b', 'c', 'spat', 'mt', 'P', 'Q', 'tp', 'cut', 'k', 'L', 'fig')
   seen: 'x:<a>|<b>' + 'c:<a×b>' · 'V:<volume>' (spat on) · 'm:<mt>:<P>' · 'fix:<mt>' (P' = P) · 'q:<Q>:<in|on|out>' · 'tp:<Q>' · 'k:<k>:<cut|touch|miss>'
         · 'L:<fig>:<L>' · 'Z' (shadow of T on Z) · 'sq:<t>' (plate shadow scale factor t).
   Registers window.Sims.geo3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d } from '../../idee/sims/wrap3d.js';
import { setupSpace, arrow, W, sprite, rod, V3, U, LIFT } from './coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  spat: L3('Dritter Vektor c⃗ (Spat)', '第三个向量 c⃗（平行六面体）', 'Third vector c⃗ (parallelepiped)'),
  mt: L3('Spiegelung', '对称变换', 'Reflection'), mP: L3('am Punkt Z', '关于点 Z', 'in the point Z'), mL: L3('an der x₃-Achse', '关于 x₃ 轴', 'in the x₃-axis'), mE: L3('an der Ebene E', '关于平面 E', 'in the plane E'),
  tp: L3('Tangentialebene in Q', 'Q 点处的切平面', 'Tangent plane at Q'), cut: L3('Schnittebene x₃ = k', '截平面 x₃ = k', 'Cutting plane x₃ = k'), k: L3('k', 'k', 'k'),
  fig: L3('Figur', '物体', 'Figure'), fM: L3('Mast', '旗杆', 'Pole'), fMM: L3('Zwei Masten', '两根旗杆', 'Two poles'), fPl: L3('Platte', '平板', 'Plate'),
  area: L3('Fläche des Parallelogramms: |a⃗ × b⃗| = {A}', '平行四边形的面积：|a⃗ × b⃗| = {A}', 'Area of the parallelogram: |a⃗ × b⃗| = {A}'),
  vol: L3('Volumen des Spats: V = |(a⃗ × b⃗) · c⃗| = {V}', '平行六面体的体积：V = |(a⃗ × b⃗) · c⃗| = {V}', 'Volume of the parallelepiped: V = |(a⃗ × b⃗) · c⃗| = {V}'),
  par: L3('a⃗ und b⃗ sind parallel: a⃗ × b⃗ = o⃗', 'a⃗ 与 b⃗ 平行：a⃗ × b⃗ = o⃗', 'a⃗ and b⃗ are parallel: a⃗ × b⃗ = o⃗'),
  flat: L3('c⃗ liegt in der Ebene von a⃗ und b⃗: V = 0', 'c⃗ 在 a⃗ 与 b⃗ 所在的平面内：V = 0', 'c⃗ lies in the plane of a⃗ and b⃗: V = 0'),
  fix: L3('P liegt auf dem Spiegelobjekt: P\' = P', 'P 在对称中心（轴、面）上：P\' = P', 'P lies on the mirror: P\' = P'),
  dist: L3('Abstand von P zu E: d = |n⃗ · p⃗ − 6| / 3 = {d}', 'P 到 E 的距离：d = |n⃗ · p⃗ − 6| / 3 = {d}', 'Distance from P to E: d = |n⃗ · p⃗ − 6| / 3 = {d}'),
  in: L3('Q liegt innerhalb der Kugel.', 'Q 在球内。', 'Q lies inside the sphere.'), on: L3('Q liegt auf der Kugel.', 'Q 在球面上。', 'Q lies on the sphere.'), out: L3('Q liegt außerhalb der Kugel.', 'Q 在球外。', 'Q lies outside the sphere.'),
  tpNo: L3('Eine Tangentialebene gibt es nur in Punkten der Kugel.', '只有球面上的点才有切平面。', 'A tangent plane exists only at points of the sphere.'),
  cCut: L3('Die Ebene x₃ = {k} schneidet K in einem Kreis mit Radius ρ = √(9 − ({k} − 2)²) = {r}.', '平面 x₃ = {k} 与 K 相交于一个圆，半径 ρ = √(9 − ({k} − 2)²) = {r}。', 'The plane x₃ = {k} cuts K in a circle of radius ρ = √(9 − ({k} − 2)²) = {r}.'),
  cTouch: L3('Die Ebene x₃ = {k} berührt K in genau einem Punkt.', '平面 x₃ = {k} 与 K 恰好相切于一点。', 'The plane x₃ = {k} touches K in exactly one point.'),
  cMiss: L3('Die Ebene x₃ = {k} hat keinen Punkt mit K gemeinsam.', '平面 x₃ = {k} 与 K 没有公共点。', 'The plane x₃ = {k} has no point in common with K.'),
  onZ: L3('Die Schattenspitze T\' liegt auf Z ✓', '影子顶端 T\' 落在 Z 上 ✓', 'The shadow tip T\' lies on Z ✓'),
  sq: L3('Schatten der Platte: Quadrat mit Seitenlänge {s} = {t} · 2 (Streckfaktor t = {t})', '平板的影子：边长为 {s} = {t} × 2 的正方形（放大倍数 t = {t}）', 'Shadow of the plate: square with side {s} = {t} · 2 (scale factor t = {t})'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Rechnung', '计算', 'Calculation')
};
const fmt = v => { const r = Math.round(v * 100) / 100, d = Number.isInteger(r) ? 0 : Number.isInteger(Math.round(r * 1000) / 100) ? 1 : 2; return (r < -1e-12 ? '−' : '') + I18N.num(Math.abs(r), d); };
const vf = v => `(${v.map(fmt).join(' | ')})`;
const key = v => v.map(x => Math.round(x * 100) / 100).join(',');
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a, b) => a.map((x, i) => x - b[i]), add = (a, b) => a.map((x, i) => x + b[i]), mul = (a, s) => a.map(x => x * s);
const NE = [1, 2, 2], DE = 6, Z0 = [1, 1, 1], M = [0, 0, 2], R2 = 9;
export function mirror(mt, P) {
  if (mt === 'point') return { img: sub(mul(Z0, 2), P), F: Z0 };
  if (mt === 'line') return { img: [-P[0], -P[1], P[2]], F: [0, 0, P[2]] };
  const s = (dot(NE, P) - DE) / 9; return { img: sub(P, mul(NE, 2 * s)), F: sub(P, mul(NE, s)), d: Math.abs(dot(NE, P) - DE) / 3 };
}
export const shadow = (L, P) => { const t = L[2] / (L[2] - P[2]); return add(L, mul(sub(P, L), t)); };
const FIG = { mast: [[[1, 1, 0], [1, 1, 2]]], masts: [[[1, -1, 0], [1, -1, 2]], [[1, 1, 0], [1, 1, 2]]], plate: [] };
const PLATE = [[1, 1, 2], [1, -1, 2], [-1, -1, 2], [-1, 1, 2]];

function makeFlat(init) {
  const st = Object.assign({ mode: 'cross', a: [2, 0, 0], b: [0, 2, 0], c: [0, 0, 2], spat: false, mt: 'point', P: [2, 1, 3], Q: [0, 0, 2], tp: false, cut: false, k: 2,
    L: [0, 0, 4], fig: 'mast', Z: null, hide: false, seen: [], locked: [], res: {} }, init);
  let api = null, ctl = {}, info, readout, rows = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    const r = {};
    if (st.mode === 'cross') {
      r.n = cross(st.a, st.b); r.A = Math.hypot(...r.n); r.V = Math.abs(dot(r.n, st.c));
      see(`x:${key(st.a)}|${key(st.b)}`); see('c:' + key(r.n)); if (st.spat) see('V:' + Math.round(r.V * 100) / 100);
    } else if (st.mode === 'mirror') {
      Object.assign(r, mirror(st.mt, st.P)); r.fix = st.P.every((x, i) => Math.abs(x - r.img[i]) < 1e-9);
      see(`m:${st.mt}:${key(st.P)}`); if (r.fix) see('fix:' + st.mt);
    } else if (st.mode === 'sphere') {
      const d2 = dot(sub(st.Q, M), sub(st.Q, M)); r.d2 = d2; r.pos = Math.abs(d2 - R2) < 1e-9 ? 'on' : d2 < R2 ? 'in' : 'out';
      see(`q:${key(st.Q)}:${r.pos}`); if (st.tp && r.pos === 'on') see('tp:' + key(st.Q));
      const h = Math.abs(st.k - 2); r.kpos = Math.abs(h - 3) < 1e-9 ? 'touch' : h < 3 ? 'cut' : 'miss'; r.rho = r.kpos === 'cut' ? Math.sqrt(R2 - h * h) : 0;
      if (st.cut) see(`k:${st.k}:${r.kpos}`);
    } else {
      const poles = FIG[st.fig];
      r.poles = poles.map(([f, t]) => ({ f, t, s: shadow(st.L, t) }));
      r.plate = st.fig === 'plate' ? PLATE.map(p => shadow(st.L, p)) : null;
      r.t = st.L[2] / (st.L[2] - 2);
      see(`L:${st.fig}:${key(st.L)}`);
      if (st.Z && r.poles.length) { const s = r.poles[r.poles.length - 1].s; r.onZ = Math.abs(s[0] - st.Z[0]) < 1e-9 && Math.abs(s[1] - st.Z[1]) < 1e-9; if (r.onZ) see('Z'); }
      if (r.plate) see('sq:' + Math.round(r.t * 100) / 100);
    }
    st.res = r;
  }
  function build(stage, controls) {
    info = el('div', { class: 'coords-info space-info' });
    stage.append(info);
    const steppers = (name, sym, mins, maxs) => {
      ctl[name] = [0, 1, 2].map(i => Controls.stepper({ label: () => `${sym}${'₁₂₃'[i]}`, min: mins[i], max: maxs[i], value: st[name][i], onChange: v => { if (locked(name)) { ctl[name][i].set(st[name][i]); return; } st[name][i] = v; update(); } }));
      rows[name] = el('div', { class: 'lens-ctl' }, ...ctl[name].map(c => c.el));
    };
    steppers('a', 'a', [-3, -3, -3], [3, 3, 3]); steppers('b', 'b', [-3, -3, -3], [3, 3, 3]); steppers('c', 'c', [-3, -3, -3], [3, 3, 3]);
    steppers('P', 'p', [-3, -3, -3], [3, 3, 3]); steppers('Q', 'q', [-3, -3, -1], [3, 3, 5]); steppers('L', 'l', [-2, -2, 3], [1, 1, 6]);
    const tog = k => { ctl[k] = Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: b => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = b; update(); } }); };
    tog('spat'); tog('tp'); tog('cut');
    ctl.mt = Controls.segmented({ label: () => T(STR.mt), value: st.mt, options: [['point', STR.mP], ['line', STR.mL], ['plane', STR.mE]].map(([v, s]) => ({ value: v, label: () => T(s) })), onChange: v => { if (locked('mt')) { ctl.mt.set(st.mt); return; } st.mt = v; update(); } });
    ctl.fig = Controls.segmented({ label: () => T(STR.fig), value: st.fig, options: [['mast', STR.fM], ['masts', STR.fMM], ['plate', STR.fPl]].map(([v, s]) => ({ value: v, label: () => T(s) })), onChange: v => { if (locked('fig')) { ctl.fig.set(st.fig); return; } st.fig = v; update(); } });
    ctl.k = Controls.slider({ label: () => T(STR.k), min: -2, max: 6, step: 0.5, value: st.k, format: v => fmt(v), onChange: v => { if (locked('k')) return; st.k = Math.round(v * 2) / 2; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(rows.a, rows.b, ctl.spat.el, rows.c, ctl.mt.el, rows.P, rows.Q, ctl.tp.el, ctl.cut.el, ctl.k.el, ctl.fig.el, rows.L, readout);
  }
  const line = (text, cls = 'space-eq') => el('div', { class: cls, html: I18N.vec(text) });
  function update() {
    compute();
    const r = st.res, M0 = st.mode, H = st.hide;
    const vis = (e, on) => { e.style.display = on ? '' : 'none'; };
    vis(rows.a, M0 === 'cross' && !locked('a')); vis(rows.b, M0 === 'cross' && !locked('b')); vis(ctl.spat.el, M0 === 'cross' && !locked('spat')); vis(rows.c, M0 === 'cross' && st.spat && !locked('c'));
    vis(ctl.mt.el, M0 === 'mirror' && !locked('mt')); vis(rows.P, M0 === 'mirror' && !locked('P'));
    vis(rows.Q, M0 === 'sphere' && !locked('Q')); vis(ctl.tp.el, M0 === 'sphere' && !locked('tp')); vis(ctl.cut.el, M0 === 'sphere' && !locked('cut')); vis(ctl.k.el, M0 === 'sphere' && st.cut && !locked('k'));
    vis(ctl.fig.el, M0 === 'central' && !locked('fig')); vis(rows.L, M0 === 'central' && !locked('L'));
    ['a', 'b', 'c', 'P', 'Q', 'L'].forEach(n => ctl[n].forEach((c, i) => { c.set(st[n][i]); c.relabel(); }));
    ['spat', 'tp', 'cut', 'mt', 'fig', 'k'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    info.innerHTML = '';
    let ro = '';
    if (M0 === 'cross') {
      info.append(line(`a⃗ = ${vf(st.a)}   b⃗ = ${vf(st.b)}`));
      info.append(line(H ? 'a⃗ × b⃗ = ?' : `a⃗ × b⃗ = (${fmt(st.a[1])} · ${fmt(st.b[2])} − ${fmt(st.a[2])} · ${fmt(st.b[1])} | ${fmt(st.a[2])} · ${fmt(st.b[0])} − ${fmt(st.a[0])} · ${fmt(st.b[2])} | ${fmt(st.a[0])} · ${fmt(st.b[1])} − ${fmt(st.a[1])} · ${fmt(st.b[0])})`));
      if (!H) info.append(line(`a⃗ × b⃗ = ${vf(r.n)}`, 'coords-p'));
      if (st.spat) info.append(line(`c⃗ = ${vf(st.c)}`));
      ro = H ? '' : r.A < 1e-9 ? T(STR.par) : T(STR.area).replace('{A}', fmt(r.A) + (Number.isInteger(Math.round(r.A * 100) / 100) ? '' : ` = √${fmt(r.A * r.A)}`));
      if (st.spat && !H) ro += ' · ' + (r.V < 1e-9 && r.A > 1e-9 ? T(STR.flat) : T(STR.vol).replace('{V}', fmt(r.V)));
    } else if (M0 === 'mirror') {
      info.append(line(st.mt === 'point' ? 'Z(1 | 1 | 1)' : st.mt === 'line' ? `g: ${T(L3('x₃-Achse', 'x₃ 轴', 'x₃-axis'))}` : 'E: x₁ + 2x₂ + 2x₃ = 6,   n⃗ = (1 | 2 | 2)'));
      info.append(line(`P${vf(st.P)}`, 'coords-p'));
      if (!H) {
        if (st.mt === 'point') info.append(line(`p⃗' = 2 · z⃗ − p⃗`));
        else if (st.mt === 'plane') info.append(line(`p⃗' = p⃗ − 2 · (n⃗ · p⃗ − 6) / 9 · n⃗ = p⃗ − 2 · (${fmt(dot(NE, st.P))} − 6) / 9 · n⃗`));
        info.append(line(`P'${vf(r.img)}`, 'coords-q'));
        if (st.mt === 'plane') info.append(line(`F${vf(r.F)}`));
        ro = r.fix ? T(STR.fix) : st.mt === 'plane' ? T(STR.dist).replace('{d}', fmt(r.d)) : '';
      }
    } else if (M0 === 'sphere') {
      info.append(line('K: (x⃗ − m⃗)² = 9,   M(0 | 0 | 2),   r = 3'));
      info.append(line(`Q${vf(st.Q)}:   (q⃗ − m⃗)² = ${H ? '?' : fmt(r.d2)}`, 'coords-p'));
      if (st.tp && r.pos === 'on' && !H) { const v = sub(st.Q, M); info.append(line(`T: ${vf(v)} · (x⃗ − m⃗) = 9   ⇔   ${planeEq(v, 9 + dot(v, M))}`, 'coords-q')); }
      if (!H) ro = T(STR[r.pos]) + (st.tp && r.pos !== 'on' ? ' ' + T(STR.tpNo) : '');
      if (st.cut && !H) ro += ' ' + (r.kpos === 'cut' ? T(STR.cCut).replaceAll('{k}', fmt(st.k)).replace('{r}', fmt(r.rho)) : r.kpos === 'touch' ? T(STR.cTouch).replace('{k}', fmt(st.k)) : T(STR.cMiss).replace('{k}', fmt(st.k)));
    } else {
      info.append(line(`L${vf(st.L)}   P' = L + t · (P − L),   t = l₃ / (l₃ − p₃)`));
      if (!H) {
        r.poles.forEach((p, i) => info.append(line(`T${r.poles.length > 1 ? '₁₂'[i] : ''}${vf(p.t)} → t = ${fmt(st.L[2] / (st.L[2] - 2))} → T${r.poles.length > 1 ? '₁₂'[i] : ''}'${vf(p.s)}`, 'coords-p')));
        if (r.plate) info.append(line(`t = ${fmt(st.L[2])} / (${fmt(st.L[2])} − 2) = ${fmt(r.t)}`, 'coords-p'));
      }
      if (st.Z) info.append(line(`Z${vf([st.Z[0], st.Z[1], 0])}`, 'coords-q'));
      if (r.onZ) ro = T(STR.onZ);
      else if (r.plate && !H) ro = T(STR.sq).replace('{s}', fmt(2 * r.t)).replaceAll('{t}', fmt(r.t));
    }
    readout.innerHTML = I18N.vec(ro); readout.style.display = ro ? '' : 'none';
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['a', 'b', 'c', 'P', 'Q', 'L'].forEach(k => { if (cfg[k]) st[k] = cfg[k].slice(); });
      ['mode', 'spat', 'mt', 'tp', 'cut', 'k', 'fig', 'Z'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}
function planeEq(n, d) {
  const terms = []; n.forEach((c, i) => { if (Math.abs(c) < 1e-9) return; const s = Math.abs(c) === 1 ? '' : fmt(Math.abs(c)); terms.push({ neg: c < 0, t: `${s}x${'₁₂₃'[i]}` }); });
  return terms.map((t, i) => (i ? (t.neg ? ' − ' : ' + ') : (t.neg ? '−' : '')) + t.t).join('') + ' = ' + fmt(d);
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(3.0, 2.75, 4.2), target: V3(0.1, 0.85, 0.2), fov: 34, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45 });
  const { scene } = bench;
  setupSpace(scene);
  const dyn = new THREE.Group(); scene.add(dyn);
  const tr = (pts, color, op = 0.3) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap(p => { const w = W(...p); return [w.x, w.y, w.z]; }), 3)); g.computeVertexNormals(); return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, side: THREE.DoubleSide, depthWrite: false })); };
  const ball = (p, color, r = 0.035) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), new THREE.MeshStandardMaterial({ color, roughness: 0.3 })); m.position.copy(W(...p)); return m; };
  const lab = (text, p, color, off = V3(0.07, 0.08, 0.05), size = 0.14) => { const s = sprite(text, color, size); s.position.copy(W(...p)).add(off); return s; };
  const dashed = (p, q, color) => { const n = Math.max(2, Math.round(W(...p).distanceTo(W(...q)) / 0.05)), g = new THREE.Group(); for (let i = 0; i < n; i += 2) g.add(rod(W(...p).lerp(W(...q), i / n), W(...p).lerp(W(...q), Math.min(1, (i + 1) / n)), color, 0.005)); return g; };
  // sphere (static, shown in sphere mode)
  const sphG = new THREE.Group(); scene.add(sphG);
  { const s = new THREE.Mesh(new THREE.SphereGeometry(3 * U, 48, 32), new THREE.MeshStandardMaterial({ color: 0x6fa8dc, transparent: true, opacity: 0.22, depthWrite: false, roughness: 0.4 })); s.position.copy(W(...M)); sphG.add(s);
    const lm = new THREE.LineBasicMaterial({ color: 0x3f6fa0, transparent: true, opacity: 0.45 });
    for (let k = 1; k < 6; k++) { const ph = k * Math.PI / 6, pts = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * 2 * Math.PI; pts.push(W(M[0] + 3 * Math.sin(ph) * Math.cos(a), M[1] + 3 * Math.sin(ph) * Math.sin(a), M[2] + 3 * Math.cos(ph))); } sphG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm)); }
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 6, pts = []; for (let i = 0; i <= 64; i++) { const ph = i / 64 * 2 * Math.PI; pts.push(W(M[0] + 3 * Math.sin(ph) * Math.cos(a), M[1] + 3 * Math.sin(ph) * Math.sin(a), M[2] + 3 * Math.cos(ph))); } sphG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm)); }
    sphG.add(ball(M, 0x3f6fa0, 0.03)); sphG.add(lab('M', M, '#3f6fa0', V3(-0.08, 0.06, 0.05))); }
  // plane E (mirror)
  const planeG = new THREE.Group(); scene.add(planeG);
  { // E: x1 + 2x2 + 2x3 = 6, draw as a quad through points with x1, x2 in −3 … 4 range
    const z3 = (a, b) => (6 - a - 2 * b) / 2, c = [[-1, -1], [4, -1], [4, 2.5], [-1, 2.5]].map(([a, b]) => [a, b, z3(a, b)]);
    planeG.add(tr([c[0], c[1], c[2], c[0], c[2], c[3]], 0x8a5bb8, 0.13));
    for (let i = 0; i < 4; i++) planeG.add(rod(W(...c[i]), W(...c[(i + 1) % 4]), 0x8a5bb8, 0.004));
    planeG.add(lab('E', c[2], '#8a5bb8', V3(0.05, 0.05, 0), 0.16)); }
  const lamp = new THREE.Group(); scene.add(lamp);
  { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffd24a })); lamp.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.35, depthWrite: false })); lamp.add(h);
    const s = sprite('L', '#b07c14', 0.14); s.position.set(0.09, 0.08, 0); lamp.add(s); }
  let k0 = '';
  function sync() {
    const st = flat.state, r = st.res, H = st.hide;
    const k2 = JSON.stringify([st.mode, st.a, st.b, st.c, st.spat, st.mt, st.P, st.Q, st.tp, st.cut, st.k, st.L, st.fig, st.Z, H]);
    if (k2 === k0) return; k0 = k2;
    dyn.clear();
    sphG.visible = st.mode === 'sphere'; planeG.visible = st.mode === 'mirror' && st.mt === 'plane'; lamp.visible = st.mode === 'central';
    const O = [0, 0, 0];
    if (st.mode === 'cross') {
      const { a, b, c } = st;
      dyn.add(arrow(W(...O), W(...a), 0xc44832, 0.012)); dyn.add(lab('a⃗', a, '#c44832'));
      dyn.add(arrow(W(...O), W(...b), 0x2f8a4a, 0.012)); dyn.add(lab('b⃗', b, '#2f8a4a'));
      const ab = add(a, b);
      dyn.add(tr([O, a, ab, O, ab, b], 0xd08a10, 0.28));
      dyn.add(dashed(a, ab, 0x9a7a30)); dyn.add(dashed(b, ab, 0x9a7a30));
      if (!H && r.A > 1e-9) { dyn.add(arrow(W(...O), W(...r.n), 0x7a3fb0, 0.013)); dyn.add(lab('a⃗×b⃗', r.n, '#7a3fb0', V3(0.12, 0.08, 0.05), 0.2)); }
      if (st.spat) {
        dyn.add(arrow(W(...O), W(...c), 0x2c63b8, 0.012)); dyn.add(lab('c⃗', c, '#2c63b8'));
        const P8 = [O, a, ab, b].flatMap(p => [p, add(p, c)]);
        const E = [[0, 2], [2, 4], [4, 6], [6, 0], [1, 3], [3, 5], [5, 7], [7, 1], [2, 3], [4, 5], [6, 7]];
        E.forEach(([i, j]) => dyn.add(rod(W(...P8[i]), W(...P8[j]), 0x2c63b8, 0.004)));
        const top = [c, add(a, c), add(ab, c), add(b, c)];
        dyn.add(tr([top[0], top[1], top[2], top[0], top[2], top[3]], 0x2c63b8, 0.12));
        [[O, a, add(a, c), c], [a, ab, add(ab, c), add(a, c)], [ab, b, add(b, c), add(ab, c)], [b, O, c, add(b, c)]].forEach(q => dyn.add(tr([q[0], q[1], q[2], q[0], q[2], q[3]], 0x2c63b8, 0.08)));
      }
    } else if (st.mode === 'mirror') {
      dyn.add(ball(st.P, 0xc44832)); dyn.add(lab('P', st.P, '#c44832'));
      if (st.mt === 'point') { dyn.add(ball(Z0, 0x24302c, 0.03)); dyn.add(lab('Z', Z0, '#24302c', V3(-0.08, 0.08, 0.05))); }
      if (st.mt === 'line') dyn.add(rod(W(0, 0, -3.2), W(0, 0, 4.8), 0x8a5bb8, 0.014));
      if (!H) {
        dyn.add(ball(r.img, 0x2c63b8)); dyn.add(lab('P\'', r.img, '#2c63b8'));
        if (!r.fix) dyn.add(dashed(st.P, r.img, 0x555555));
        if (st.mt !== 'point' && !r.fix) { dyn.add(ball(r.F, 0x8a5bb8, 0.022)); dyn.add(lab('F', r.F, '#8a5bb8', V3(-0.08, 0.06, 0.05), 0.12)); }
      }
      // drop lines to the floor help to read positions
      [st.P].concat(H ? [] : [r.img]).forEach(p => { if (Math.abs(p[2]) > 1e-9) dyn.add(dashed(p, [p[0], p[1], 0], 0xb0b8b4)); });
    } else if (st.mode === 'sphere') {
      const col = H ? 0x24302c : r.pos === 'on' ? 0x2f8a4a : r.pos === 'in' ? 0x2c63b8 : 0xc44832;
      dyn.add(ball(st.Q, col)); dyn.add(lab('Q', st.Q, '#24302c'));
      if (!H) dyn.add(dashed(M, st.Q, 0x555555));
      if (st.tp && r.pos === 'on' && !H) {
        const v = sub(st.Q, M), n = v.map(x => x / 3), u1 = Math.abs(n[2]) < 0.9 ? cross(n, [0, 0, 1]) : cross(n, [1, 0, 0]), l1 = Math.hypot(...u1), e1 = mul(u1, 1 / l1), e2 = cross(n, e1), s = 1.8;
        const c = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([p, q]) => add(st.Q, add(mul(e1, p), mul(e2, q))));
        dyn.add(tr([c[0], c[1], c[2], c[0], c[2], c[3]], 0xe08a1e, 0.35));
        for (let i = 0; i < 4; i++) dyn.add(rod(W(...c[i]), W(...c[(i + 1) % 4]), 0xa05a10, 0.004));
      }
      if (st.cut) {
        const s = 3.6, c = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([p, q]) => [p, q, st.k]);
        dyn.add(tr([c[0], c[1], c[2], c[0], c[2], c[3]], 0x8a5bb8, 0.14));
        if (!H && r.kpos !== 'miss') {
          if (r.kpos === 'cut') { const pts = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * 2 * Math.PI; pts.push(W(r.rho * Math.cos(a), r.rho * Math.sin(a), st.k)); } for (let i = 0; i < 80; i++) dyn.add(rod(pts[i], pts[i + 1], 0x7a3fb0, 0.007)); }
          else dyn.add(ball([0, 0, st.k], 0x7a3fb0, 0.03));
        }
      }
    } else {
      lamp.position.copy(W(...st.L));
      dyn.add(dashed(st.L, [st.L[0], st.L[1], 0], 0xb0a070));
      const sh = new THREE.MeshBasicMaterial({ color: 0x2b3236, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide });
      r.poles.forEach((p, i) => {
        dyn.add(rod(W(...p.f), W(...p.t), 0x5f6b72, 0.016)); dyn.add(ball(p.t, 0xc44832, 0.03));
        dyn.add(lab('T' + (r.poles.length > 1 ? '₁₂'[i] : ''), p.t, '#c44832', V3(-0.08, 0.08, 0)));
        if (!H) {
          dyn.add(rod(W(...p.f).add(V3(0, 0.004, 0)), W(...p.s).add(V3(0, 0.004, 0)), 0x2b3236, 0.016));
          dyn.add(rod(W(...st.L), W(...p.s), 0xf2b632, 0.005)); dyn.add(ball(p.s, 0x24302c, 0.026));
          dyn.add(lab('T' + (r.poles.length > 1 ? '₁₂'[i] : '') + '\'', p.s, '#24302c'));
        }
      });
      if (r.plate) {
        dyn.add(tr([PLATE[0], PLATE[1], PLATE[2], PLATE[0], PLATE[2], PLATE[3]], 0x8a6a3a, 0.75));
        for (let i = 0; i < 4; i++) dyn.add(rod(W(...PLATE[i]), W(...PLATE[(i + 1) % 4]), 0x5a4020, 0.006));
        if (!H) {
          const S = r.plate, m = new THREE.Mesh(new THREE.BufferGeometry(), sh);
          m.geometry.setAttribute('position', new THREE.Float32BufferAttribute([S[0], S[1], S[2], S[0], S[2], S[3]].flatMap(p => { const w = W(...p); return [w.x, w.y + 0.003, w.z]; }), 3)); dyn.add(m);
          S.forEach(p => dyn.add(rod(W(...st.L), W(...p), 0xf2b632, 0.004)));
        }
      }
      if (st.Z) { const z = new THREE.Mesh(new THREE.RingGeometry(0.035, 0.055, 24), new THREE.MeshBasicMaterial({ color: 0x2c63b8, side: THREE.DoubleSide })); z.rotation.x = -Math.PI / 2; z.position.copy(W(st.Z[0], st.Z[1], 0)).add(V3(0, 0.005, 0)); dyn.add(z); dyn.add(lab('Z', [st.Z[0], st.Z[1], 0], '#2c63b8', V3(0.07, 0.06, 0.06))); }
    }
  }
  bench.onFrame(sync);
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geo3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
