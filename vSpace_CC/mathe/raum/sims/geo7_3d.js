/* Geometrie & Daten 7 (Kl. 7–10): Kongruenzsätze, Winkelsumme im Vieleck, Mittelwert/Median an der Wippe, Heron-Verfahren.
   mode 'kong': data set typ 'sss' (4|5|6 cm) · 'sws' (b 5, c 6, α 50°) · 'wsw' (c 6, α 50°, β 60°) · 'ssw' (c 6, a 5, α 50°, angle opposite the shorter side)
                · 'www' (α 50°, β 60°, γ 70°); attempt t 0–3 builds a triangle fitting the data (ssw: two solutions alternate; www: scale 0.6/0.8/1/1.2).
   mode 'eck': regular n-gon (3–10), fan from one corner: n − 2 triangles, angle sum (n − 2)·180°.
   mode 'wippe': blocks at 1, 3, 4, 8 and a movable block p (0–10); support stuetze at the mean ('mittel') or the median ('median').
   mode 'heron': area A (2 or 10 cm²); start rectangle A × 1; step k (0–5): x → (x + A/x)/2.
   apply(cfg) keys: mode, typ, t, n, p, stuetze, A, k, hide, reset, locked
   seen: 'k:<typ>:<t>' · 'v:<n>' · 'w:<p>:<stuetze>' · 'h:<A>:<k>'
   Registers window.Sims.geo7_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const RAD = Math.PI / 180;
const f1 = x => { const r = Math.round(x * 10) / 10; return N(r, Number.isInteger(r) ? 0 : 1); };
export function tri(typ, t) {
  let b, c, al;
  if (typ === 'sss') { c = 6; b = 5; const a = 4; al = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / RAD; }
  else if (typ === 'sws') { b = 5; c = 6; al = 50; }
  else if (typ === 'wsw') { c = 6; al = 50; b = c * Math.sin(60 * RAD) / Math.sin(70 * RAD); }
  else if (typ === 'ssw') { c = 6; al = 50; const pq = c * Math.cos(al * RAD), d = Math.sqrt(pq * pq - (c * c - 25)); b = t % 2 ? pq - d : pq + d; }
  else { c = 6 * [0.6, 0.8, 1, 1.2][t]; al = 50; b = c * Math.sin(60 * RAD) / Math.sin(70 * RAD); }
  const C = [b * Math.cos(al * RAD), b * Math.sin(al * RAD)], a = Math.hypot(C[0] - c, C[1]);
  const be = Math.acos((a * a + c * c - b * b) / (2 * a * c)) / RAD;
  return { A: [0, 0], B: [c, 0], C, a, b, c, al, be, ga: 180 - al - be };
}
export const DATA = [1, 3, 4, 8];
export const mean = p => (DATA.reduce((s, x) => s + x, 0) + p) / 5;
export const median = p => [...DATA, p].sort((x, y) => x - y)[2];
export function heron(A, k) { let x = A; for (let i = 0; i < k; i++) x = (x + A / x) / 2; return [x, A / x]; }
const STR = {
  typ: L3('Gegeben', '已知条件', 'Given'), t: L3('Versuch', '尝试', 'Attempt'),
  typO: { sss: L3('SSS', '边边边', 'SSS'), sws: L3('SWS', '边角边', 'SAS'), wsw: L3('WSW', '角边角', 'ASA'), ssw: L3('SSW', '边边角', 'SSA'), www: L3('WWW', '角角角', 'AAA') },
  n: L3('Anzahl der Ecken n', '边数 n', 'Number of corners n'),
  p: L3('Position des roten Klotzes', '红色木块的位置', 'Position of the red block'), stuetze: L3('Stütze unter', '支点放在', 'Support under'),
  stO: { mittel: L3('Mittelwert', '平均数', 'mean'), median: L3('Median', '中位数', 'median') },
  A: L3('Fläche A', '面积 A', 'Area A'), k: L3('Schritt', '步骤', 'Step'),
  roK: L3('a = {a} cm · b = {b} cm · c = {c} cm · α = {al}° · β = {be}° · γ = {ga}°', 'a = {a} cm · b = {b} cm · c = {c} cm · α = {al}° · β = {be}° · γ = {ga}°', 'a = {a} cm · b = {b} cm · c = {c} cm · α = {al}° · β = {be}° · γ = {ga}°'),
  roV: L3('n = {n} · {d} Dreiecke · Winkelsumme {s}° · jeder Innenwinkel {w}°', 'n = {n} · {d} 个三角形 · 内角和 {s}° · 每个内角 {w}°', 'n = {n} · {d} triangles · angle sum {s}° · each interior angle {w}°'),
  roW: L3('Mittelwert {m} · Median {d} · {z}', '平均数 {m} · 中位数 {d} · {z}', 'mean {m} · median {d} · {z}'),
  bal: L3('Wippe im Gleichgewicht', '跷跷板平衡', 'seesaw balanced'), tiltR: L3('Wippe kippt nach rechts', '跷跷板向右倾斜', 'seesaw tips to the right'), tiltL: L3('Wippe kippt nach links', '跷跷板向左倾斜', 'seesaw tips to the left'),
  roH: L3('Schritt {k}: Seiten {x} cm und {y} cm · Fläche {A} cm²', '第 {k} 步：边长 {x} cm 和 {y} cm · 面积 {A} cm²', 'Step {k}: sides {x} cm and {y} cm · area {A} cm²'),
  tK: L3('Das Dreieck (Versuch, gestrichelt: Versuch 1)', '三角形（虚线：第 1 次尝试）', 'The triangle (dashed: attempt 1)'), tV: L3('Zerlegung in Dreiecke', '分成三角形', 'Splitting into triangles'),
  tW: L3('Die Daten auf der Wippe', '跷跷板上的数据', 'The data on the seesaw'), tH: L3('Rechteck und Quadrat gleicher Fläche', '面积相同的长方形和正方形', 'Rectangle and square of equal area'),
  mean: L3('Mittelwert', '平均数', 'mean'), median: L3('Median', '中位数', 'median'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};

function makeFlat(init) {
  const st = Object.assign({ mode: 'kong', typ: 'sss', t: 0, n: 3, p: 4, stuetze: 'mittel', A: 2, k: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = typeof opts[0] === 'number' ? +v : v; }) });
    ctl.typ = sg('typ', ['sss', 'sws', 'wsw', 'ssw', 'www'], o => T(STR.typO[o])); ctl.t = sl('t', 0, 3, 1, v => N(v + 1, 0));
    ctl.n = sl('n', 3, 10, 1, v => N(v, 0));
    ctl.p = sl('p', 0, 10, 1, v => N(v, 0)); ctl.stuetze = sg('stuetze', ['mittel', 'median'], o => T(STR.stO[o]));
    ctl.A = sg('A', [2, 10], o => N(o, 0) + ' cm²'); ctl.k = sl('k', 0, 5, 1, v => N(v, 0));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ kong: ['typ', 't'], eck: ['n'], wippe: ['p', 'stuetze'], heron: ['A', 'k'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'kong') { see(`k:${st.typ}:${st.t}`); const g = tri(st.typ, st.t); ro = T(STR.roK).replace('{a}', f1(g.a)).replace('{b}', f1(g.b)).replace('{c}', f1(g.c)).replace('{al}', f1(g.al)).replace('{be}', f1(g.be)).replace('{ga}', f1(g.ga)); }
    else if (Mo === 'eck') { see(`v:${st.n}`); const s = (st.n - 2) * 180; ro = T(STR.roV).replace('{n}', N(st.n, 0)).replace('{d}', N(st.n - 2, 0)).replace('{s}', N(s, 0)).replace('{w}', f1(s / st.n)); if (st.n === 3) ro = ro.replace('1 Dreiecke', '1 Dreieck').replace('1 triangles', '1 triangle'); }
    else if (Mo === 'wippe') { see(`w:${st.p}:${st.stuetze}`); const m = mean(st.p), d = median(st.p), sup = st.stuetze === 'mittel' ? m : d, diff = m - sup;
      ro = T(STR.roW).replace('{m}', f1(m)).replace('{d}', N(d, 0)).replace('{z}', T(Math.abs(diff) < 1e-9 ? STR.bal : diff > 0 ? STR.tiltR : STR.tiltL)); }
    else { see(`h:${st.A}:${st.k}`); const [x, y] = heron(st.A, st.k); ro = T(STR.roH).replace('{k}', N(st.k, 0)).replace('{x}', N(x, 4)).replace('{y}', N(y, 4)).replace('{A}', N(st.A, 0)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    const poly = (pts, style) => s.el('polygon', { points: pts.map(p => p.join(',')).join(' '), style });
    tx(170, 13, T(STR[{ kong: 'tK', eck: 'tV', wippe: 'tW', heron: 'tH' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'kong') {
      const sc = 18, O = [100, 150], P = q => [O[0] + q[0] * sc, O[1] - q[1] * sc];
      const g0 = tri(st.typ, 0), g = tri(st.typ, st.t);
      poly([g0.A, g0.B, g0.C].map(P), 'fill:none;stroke:var(--muted);stroke-dasharray:3 2');
      if (st.hide) return;
      poly([g.A, g.B, g.C].map(P), 'fill:#2f6fae;fill-opacity:0.18;stroke:#2f6fae;stroke-width:1.6');
      const [pa, pb, pc] = [g.A, g.B, g.C].map(P);
      tx(pa[0] - 6, pa[1] + 3, 'A', 8, 'end', 'var(--text)', 700); tx(pb[0] + 6, pb[1] + 3, 'B', 8, 'start', 'var(--text)', 700); tx(pc[0], pc[1] - 6, 'C', 8, 'middle', 'var(--text)', 700);
      tx((pa[0] + pb[0]) / 2, pa[1] + 11, 'c = ' + f1(g.c), 7.5, 'middle', '#d0632c', 600);
      tx((pb[0] + pc[0]) / 2 + 8, (pb[1] + pc[1]) / 2, 'a = ' + f1(g.a), 7.5, 'start', '#d0632c', 600);
      tx((pa[0] + pc[0]) / 2 - 8, (pa[1] + pc[1]) / 2, 'b = ' + f1(g.b), 7.5, 'end', '#d0632c', 600);
    } else if (Mo === 'eck') {
      const n = st.n, R = 62, cx = 120, cy = 95, V = [...Array(n)].map((_, i) => { const a = -90 - 180 / n + i * 360 / n; return [cx + R * Math.cos(a * RAD), cy - R * Math.sin(a * RAD)]; });
      poly(V, 'fill:#e8c040;fill-opacity:0.2;stroke:var(--text);stroke-width:1.4');
      if (st.hide) return;
      const cols = ['#2f6fae', '#d0632c', '#2a9d5a', '#a0522d', '#7a4fa0'];
      for (let i = 1; i < n - 1; i++) poly([V[0], V[i], V[i + 1]], `fill:${cols[(i - 1) % 5]};fill-opacity:0.35;stroke:${cols[(i - 1) % 5]}`);
      tx(250, 70, N(n - 2, 0) + ' · 180° = ' + N((n - 2) * 180, 0) + '°', 11, 'middle', 'var(--text)', 700);
      tx(250, 92, T(L3('Innenwinkel', '内角', 'interior angle')) + ': ' + f1((n - 2) * 180 / n) + '°', 9, 'middle', 'var(--muted)', 600);
    } else if (Mo === 'wippe') {
      const X = x => 70 + x * 20, by = 110, m = mean(st.p), d = median(st.p), sup = st.hide ? 5 : (st.stuetze === 'mittel' ? m : d);
      const ang = st.hide ? 0 : Math.max(-14, Math.min(14, (m - sup) * 12));
      poly([[X(sup), by + 2], [X(sup) - 9, by + 22], [X(sup) + 9, by + 22]], 'fill:var(--muted)');
      const g = s.el('g', { transform: `rotate(${ang} ${X(sup)} ${by})` });
      const add = (tag, attrs) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); g.append(e); return e; };
      add('rect', { x: X(0) - 6, y: by - 2, width: X(10) - X(0) + 12, height: 4, style: 'fill:#a0784a' });
      const cnt = {}; [...DATA.map(x => [x, '#2f6fae']), [st.p, '#d0632c']].forEach(([x, c]) => { const h = cnt[x] = (cnt[x] || 0) + 1; add('rect', { x: X(x) - 7, y: by - 2 - 14 * h, width: 14, height: 13, style: `fill:${c}` }); });
      for (let x = 0; x <= 10; x++) tx(X(x), by + 34, N(x, 0), 7);
      if (!st.hide) { tx(X(m), 36, '▼ ' + T(STR.mean), 7.5, 'middle', '#d0632c', 700); tx(X(d), 26, '▼ ' + T(STR.median), 7.5, 'middle', '#2a9d5a', 700);
        line(X(m), 40, X(m), by + 26, 'stroke:#d0632c;stroke-dasharray:2 2'); line(X(d), 30, X(d), by + 26, 'stroke:#2a9d5a;stroke-dasharray:2 2'); }
    } else {
      const sc = st.A === 2 ? 40 : 16, [x, y] = heron(st.A, st.k), r = Math.sqrt(st.A), O = [40, 150];
      s.el('rect', { x: O[0], y: O[1] - y * sc, width: x * sc, height: y * sc, style: 'fill:#2f6fae;fill-opacity:0.25;stroke:#2f6fae;stroke-width:1.5' });
      if (st.hide) return;
      s.el('rect', { x: O[0], y: O[1] - r * sc, width: r * sc, height: r * sc, style: 'fill:none;stroke:#d0632c;stroke-dasharray:3 2' });
      tx(O[0] + x * sc / 2, O[1] + 11, N(x, 4) + ' cm', 7.5, 'middle', '#2f6fae', 600);
      tx(O[0] + x * sc + 4, O[1] - y * sc / 2, N(y, 4) + ' cm', 7.5, 'start', '#2f6fae', 600);
      tx(300, 40, '√' + N(st.A, 0) + ' ≈ ' + N(r, 4), 9, 'end', '#d0632c', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'typ', 't', 'n', 'p', 'stuetze', 'A', 'k'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { kong: [V3(0.05, 0.42, 0.36), V3(0, 0, 0)], eck: [V3(0, 0.4, 0.32), V3(0, 0, 0)], wippe: [V3(0, 0.16, 0.5), V3(0, 0.06, 0)], heron: [V3(0.05, 0.42, 0.34), V3(0, 0, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.kong[0], target: CAM.kong[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  const rod = (p, q, r, color) => { const d = q.clone().sub(p), L = d.length(); const m = add(new THREE.CylinderGeometry(r, r, L, 10), mat(color)); m.position.copy(p).add(q).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.typ, st.t, st.n, st.p, st.stuetze, st.A, st.k, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'kong') {
      const g = tri(st.typ, st.t), s = 0.042, rot = st.t * 55 * RAD, mir = st.t === 3 && st.typ !== 'www' && st.typ !== 'ssw' ? -1 : 1;
      const cx = (g.A[0] + g.B[0] + g.C[0]) / 3, cy = (g.A[1] + g.B[1] + g.C[1]) / 3;
      const P = q => { const x = (q[0] - cx) * mir, y = q[1] - cy; return V3((x * Math.cos(rot) - y * Math.sin(rot)) * s, 0.006, -(x * Math.sin(rot) + y * Math.cos(rot)) * s); };
      const [A, B, C] = [g.A, g.B, g.C].map(P);
      if (st.hide) { [['a', 0xd0632c], ['b', 0x2f6fae], ['c', 0x2a9d5a]].forEach(([n, c], i) => rod(V3(-0.1, 0.005, 0.06 + i * 0.025), V3(0.1, 0.005, 0.06 + i * 0.025), 0.003, c)); add(new THREE.TorusGeometry(0.02, 0.002, 8, 24, Math.PI / 2), mat(0x777b80), -0.06, 0.004, -0.06).rotation.x = -Math.PI / 2; return; }
      rod(B, C, 0.0035, 0xd0632c); rod(C, A, 0.0035, 0x2f6fae); rod(A, B, 0.0035, 0x2a9d5a);
      [A, B, C].forEach(p => add(new THREE.SphereGeometry(0.006, 12, 10), mat(0xe8e2d4), p.x, p.y, p.z));
      label(0, A, 'A'); label(1, B, 'B'); label(2, C, 'C');
      const mid = (p, q) => p.clone().add(q).multiplyScalar(0.5);
      label(3, mid(B, C), 'a = ' + f1(g.a)); label(4, mid(C, A), 'b = ' + f1(g.b)); label(5, mid(A, B), 'c = ' + f1(g.c));
    } else if (Mo === 'eck') {
      const n = st.n, R = 0.11, V = [...Array(n)].map((_, i) => { const a = -90 - 180 / n + i * 360 / n; return [R * Math.cos(a * RAD), R * Math.sin(a * RAD)]; });
      const shape = new THREE.Shape(V.map(([x, y]) => new THREE.Vector2(x, y)));
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.008, bevelEnabled: false }); geo.rotateX(-Math.PI / 2);
      add(geo, mat(0xe8c040, { roughness: 0.4 }));
      if (!st.hide) {
        const cols = [0x2f6fae, 0xd0632c, 0x2a9d5a, 0xa0522d, 0x7a4fa0];
        for (let i = 1; i < n - 1; i++) { const sh = new THREE.Shape([V[0], V[i], V[i + 1]].map(([x, y]) => new THREE.Vector2(x, y))); const gg = new THREE.ShapeGeometry(sh); gg.rotateX(-Math.PI / 2); add(gg, new THREE.MeshBasicMaterial({ color: cols[(i - 1) % 5], transparent: true, opacity: 0.55, side: THREE.DoubleSide }), 0, 0.0095, 0); }
        label(0, V3(0, 0.03, 0), N(n - 2, 0) + ' · 180° = ' + N((n - 2) * 180, 0) + '°');
      }
      const c0 = V[0]; add(new THREE.SphereGeometry(0.005, 12, 10), mat(0xd0632c), c0[0], 0.01, -c0[1]);
    } else if (Mo === 'wippe') {
      const s = 0.026, X = x => (x - 5) * s, m = mean(st.p), d = median(st.p), sup = st.hide ? 5 : (st.stuetze === 'mittel' ? m : d), H = 0.06;
      const ang = st.hide ? 0 : Math.max(-0.24, Math.min(0.24, (m - sup) * 0.2));
      const piv = new THREE.Group(); piv.position.set(X(sup), H, 0); piv.rotation.z = -ang; dyn.add(piv);
      const cone = add(new THREE.ConeGeometry(0.02, H, 3), mat(0x777b80), X(sup), H / 2, 0); cone.rotation.y = Math.PI / 6;
      add(new THREE.BoxGeometry(11 * s, 0.006, 0.04), mat(0xa0784a), X(5) - X(sup), 0.003, 0, piv);
      const cnt = {}; [...DATA.map(x => [x, 0x2f6fae]), [st.p, 0xd0632c]].forEach(([x, c]) => { const h = cnt[x] = (cnt[x] || 0) + 1; add(new THREE.BoxGeometry(0.018, 0.018, 0.018), mat(c), X(x) - X(sup), 0.006 + 0.0095 + (h - 1) * 0.019, 0, piv); });
      if (!st.hide) {
        add(new THREE.ConeGeometry(0.006, 0.014, 12), mat(0xd0632c), X(m), 0.155, 0).rotation.x = Math.PI; label(0, V3(X(m), 0.165, 0), T(STR.mean) + ' ' + f1(m));
        add(new THREE.ConeGeometry(0.006, 0.014, 12), mat(0x2a9d5a), X(d), 0.125, 0).rotation.x = Math.PI; label(1, V3(X(d), 0.135, 0), T(STR.median) + ' ' + N(d, 0));
      }
    } else {
      const s = st.A === 2 ? 0.07 : 0.028, [x, y] = heron(st.A, st.k), r = Math.sqrt(st.A);
      add(new THREE.BoxGeometry(x * s, 0.006, y * s), mat(0x2f6fae, { transparent: true, opacity: 0.8 }), -0.1 + x * s / 2, 0.003, 0.06 - y * s / 2);
      if (!st.hide) {
        const q = [[0, 0], [r, 0], [r, r], [0, r], [0, 0]].map(([u, v]) => V3(-0.1 + u * s, 0.008, 0.06 - v * s));
        dyn.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(q), new THREE.LineBasicMaterial({ color: 0xd0632c })));
        label(0, V3(-0.1 + x * s / 2, 0.01, 0.07), N(x, 4) + ' cm'); label(1, V3(-0.1 + x * s + 0.01, 0.01, 0.06 - y * s / 2), N(y, 4) + ' cm');
      }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.geo7_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
