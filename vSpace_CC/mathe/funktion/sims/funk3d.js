/* Functions – lessons F-C09 to F-C12 and F-D05 to F-D07, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'parabel' F-C09 y = a(x − d)² + e as a ball's track through rings: keys a −2…2 (0.25), d −2…5, e −3…4, ringe 0|1|2; seen 'p:<a>:<d>:<e>'
             ring set 1 needs a = −0.5, d = 2, e = 3; set 2 needs a = 1, d = 1, e = −2
   'potenz'  F-C10 wire y = xⁿ, turned by w degrees about the y-axis or about the origin: keys n 1–5, achse 'y'|'z', w 0–180 (15), alle; seen 'n:<n>' 'w:<n>:<achse>:<w>' 'alle'
   'licht'   F-C11 light under water I = 100·bˣ: keys b 0.8|0.5, x 0–15 (0.1); seen 'l:<b>:<x>'
   'hyp'     F-C12 teil 'bus': price per person 240/n + e, keys n 4–60 (2), e 5|0; teil 'kurve': y = 1/(x − d) + e2, keys d, e2 −2…2;
             seen 'b:<n>:<e>' 'k:<d>:<e2>'
   'insel'   F-D05 terrain f(x) = k(x + 2)(x − 2)^m, sea level h: keys m 1–3, h −0.4…0.4 (0.2), x −4…4 (0.5); seen 'i:<m>:<h>' 'x:<m>:<x>'
   'rutsche' F-D06 cubic from (0|3) to (L|1) with f′(0) = m0, f′(L) = 0: keys L 2.5…6 (0.5), m0 −1…0.5 (0.5); seen 'r:<L>:<m0>'
   'seerosen' F-D07 f(t) = S/(1 + (S/2 − 1)e^(−t/2)), f(0) = 2: keys t 0–16, S 40|80, expo; seen 't:<S>:<t>' 'expo'
   Registers window.Sims.funk3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../idee/sims/kit3d.js';
const dot = x => String(Math.round(x * 100) / 100);
const board = (k, w, d) => k.box(w, 0.02, d, 0x9b7a53, 0, 0.01, 0);

/* ---------- parabola through rings ---------- */
const RINGS = { 1: [[0, 1], [2, 3], [4, 1]], 2: [[-1, 2], [1, -2], [3, 2]] };
const PS = 0.13, pP = (x, y, z = 0) => V((x - 1.5) * PS, 0.5 + y * PS, z), pf = s => x => s.a * (x - s.d) ** 2 + s.e;
const hit = (s, [x, y]) => Math.abs(pf(s)(x) - y) < 1e-6;
const pTerm = s => {
  const q = s.d === 0 ? 'x²' : `(x ${s.d > 0 ? '−' : '+'} ${Math.abs(s.d)})²`, a = s.a === 1 ? '' : s.a === -1 ? '−' : sg(s.a, 2).replace(/[.,]?0+$/, '') + ' · ';
  return (s.a === 0 ? '' : a + q) + (s.e || s.a === 0 ? (s.a === 0 ? sg(s.e) : ` ${s.e > 0 ? '+' : '−'} ${Math.abs(s.e)}`) : '');
};
const modeParabel = {
  cam: [V(0.35, 0.85, 1.95), V(0, 0.55, 0)], schem: L3('y = a · (x − d)² + e'),
  init: { a: 1, d: 0, e: 0, ringe: 0 },
  ctl: {
    a: { t: 'sl', min: -2, max: 2, step: 0.25, label: L3('Streckung a', '伸缩 a', 'Stretch a') },
    d: { t: 'sl', min: -2, max: 5, step: 1, label: L3('Verschiebung d', '左右平移 d', 'Shift d') },
    e: { t: 'sl', min: -3, max: 4, step: 1, label: L3('Verschiebung e', '上下平移 e', 'Shift e') }
  },
  see: s => [`p:${s.a}:${s.d}:${s.e}`],
  ro: s => 'y = ' + pTerm(s) + (s.a ? fill(L3(' · Scheitel ({d} | {e})', ' · 顶点 ({d} | {e})', ' · vertex ({d} | {e})'), { d: sg(s.d), e: sg(s.e) }) : T(L3(' · keine Parabel mehr, sondern eine Gerade', ' · 不再是抛物线，而是直线', ' · no longer a parabola but a straight line'))) + (s.ringe ? fill(L3(' · Ringe getroffen: {n} von 3', ' · 穿过圆环：{n} / 3', ' · rings hit: {n} of 3'), { n: RINGS[s.ringe].filter(r => hit(s, r)).length }) : ''),
  draw(s, g) {
    const A = g.axes({ x0: -3, x1: 6, y0: -3.5, y1: 5, xs: [-2, 0, 2, 4, 6], ys: [-2, 0, 2, 4], yl: 'y' });
    A.fn(x => x * x, 'var(--muted)', 1.2, -3, 6, '3 3'); if (s.ringe) RINGS[s.ringe].forEach(([x, y]) => g.s.el('circle', { cx: A.X(x), cy: A.Y(y), r: 6, style: `fill:none;stroke-width:2;stroke:${!s.hide && hit(s, [x, y]) ? COL.green : COL.gold}` }));
    if (!s.hide) { A.fn(pf(s), COL.blue, 2.4); A.dot(s.d, s.e, COL.red, 3.5); }
  },
  build(s, k) {
    board(k, 1.35, 0.5); k.add(new THREE.BoxGeometry(9 * PS, 8.5 * PS, 0.006), k.glass(0xe9f0ee, 0.55), 0, 0.5 + 0.75 * PS, -0.1);
    for (let x = -3; x <= 6; x++) k.rod(pP(x, -3.5, -0.095), pP(x, 5, -0.095), x ? 0.0012 : 0.004, k.mat(x ? 0xa9b3b0 : 0x26323a)); for (let y = -3; y <= 5; y++) k.rod(pP(-3, y, -0.095), pP(6, y, -0.095), y ? 0.0012 : 0.004, k.mat(y ? 0xa9b3b0 : 0x26323a));
    [-2, 2, 4].forEach(x => k.label(pP(x, -0.75, -0.09), sg(x))); [-2, 2, 4].forEach(y => k.label(pP(-0.45, y - 0.3, -0.09), sg(y)));
    if (s.ringe) RINGS[s.ringe].forEach((r, i) => { const p = pP(r[0], r[1]), m = i === 1 ? 0 : (r[0] < RINGS[s.ringe][1][0] ? 1 : -1) * (s.ringe === 1 ? 2 : -4), o = k.add(new THREE.TorusGeometry(0.055, 0.009, 12, 36), k.mat(!s.hide && hit(s, r) ? 0x2e8a6e : 0xd8a23a), p.x, p.y, p.z); o.quaternion.setFromUnitVectors(V(0, 0, 1), V(1, m, 0).normalize()); });
    if (s.hide) return;
    const f = pf(s), run = (ok) => { const pts = []; for (let i = 0; i <= 180; i++) { const x = -3 + i * 0.05, y = f(x); if (y >= -3.5 && y <= 5) pts.push(pP(x, y)); else if (pts.length && ok) break; } return pts; };
    if (s.a >= 0) { const L = [], R = []; for (let i = 0; i <= 180; i++) { const x = -3 + i * 0.05, y = f(x); if (y >= -3.5 && y <= 5) (L.length === 0 || R.length === 0) && L.push(pP(x, y)); } k.tube(L, 0.01, k.mat(0x2f6fae)); } else k.tube(run(true), 0.01, k.mat(0x2f6fae));
    const v = pP(s.d, s.e); if (s.a) k.ball(0.026, 0xc44832, v.x, v.y, v.z);
  }
};

/* ---------- power functions ---------- */
const QX = 0.24, QY = 0.052, qP = (x, y, z = 0) => V(x * QX, 0.56 + y * QY, z);
const pts = (n, z = 0) => { const p = []; for (let i = -80; i <= 80; i++) { const x = i / 40, y = x ** n; if (Math.abs(y) <= 8.001) p.push(qP(x, y, z)); } return p; };
const modePotenz = {
  cam: [V(0.5, 0.8, 1.75), V(0, 0.52, 0)], schem: L3('y = xⁿ'),
  init: { n: 2, achse: 'y', w: 0, alle: false },
  ctl: {
    n: { t: 'seg', label: L3('Exponent n', '指数 n', 'Exponent n'), opts: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']] },
    achse: { t: 'seg', label: L3('Drehen um', '绕着旋转', 'Turn about'), opts: [['y', L3('die y-Achse', 'y 轴', 'the y-axis')], ['z', L3('den Ursprung', '原点', 'the origin')]] },
    w: { t: 'sl', min: 0, max: 180, step: 15, fmt: v => v + '°', label: L3('Drehwinkel', '旋转角', 'Angle of rotation') },
    alle: { t: 'tog', label: L3('alle fünf Graphen zeigen', '显示五条图像', 'Show all five graphs') }
  },
  see: s => ['n:' + s.n, `w:${s.n}:${s.achse}:${s.w}`, ...(s.alle ? ['alle'] : [])],
  ro(s) {
    const even = s.n % 2 === 0, fit = s.w === 180 && ((s.achse === 'y') === even), base = `y = ${s.n === 1 ? 'x' : 'x' + ' ²³⁴⁵'[s.n - 1]} · f(0,5) = ${nz(0.5 ** s.n, 5)} · f(1) = 1 · f(2) = ${2 ** s.n}`.replace('0,5', nz(0.5));
    return base + (s.w === 180 ? ' · ' + T(fit ? L3('deckt sich mit sich selbst', '与自身重合', 'coincides with itself') : L3('deckt sich nicht', '不重合', 'does not coincide')) : '');
  },
  draw(s, g) {
    const A = g.axes({ x0: -2, x1: 2, y0: -8, y1: 8, xs: [-2, -1, 0, 1, 2], ys: [-8, -4, 0, 4, 8], yl: 'y' }), C = [COL.grey, COL.blue, COL.red, COL.green, COL.violet];
    if (s.hide) { g.tx(250, 60, '?', 26, 'middle', 'var(--muted)', 600); return; }
    if (s.alle) [1, 2, 3, 4, 5].forEach(n => A.fn(x => x ** n, C[n - 1], n === s.n ? 2.6 : 1.3)); else A.fn(x => x ** s.n, C[s.n - 1], 2.4);
    [-1, 1].forEach(x => A.dot(x, x ** s.n, COL.gold)); if (s.alle) g.tx(330, 20, 'n = 5 … 1', 8, 'end');
  },
  build(s, k) {
    const C = [0x8a8f94, 0x2f6fae, 0xc44832, 0x2e8a6e, 0x7a4fa3]; board(k, 1.2, 0.5);
    k.rod(qP(-2.15, 0), qP(2.15, 0), 0.005, k.mat(0x26323a)); k.rod(V(0, 0.02, 0), qP(0, 8.8), 0.006, k.mat(0x26323a)); [-2, -1, 1, 2].forEach(x => { k.rod(qP(x, -0.25), qP(x, 0.25), 0.004, k.mat(0x26323a)); k.label(qP(x, -1.4), sg(x)); });
    if (s.alle) { [1, 2, 3, 4, 5].forEach(n => k.tube(pts(n, (n - 3) * 0.05), n === s.n ? 0.011 : 0.007, k.mat(C[n - 1]))); return; }
    k.tube(pts(s.n), 0.006, k.mat(0xb7bcbf)); k.ball(0.02, 0xd8a23a, 0, 0.56, 0);
    const G = new THREE.Group(), m = k.tube(pts(s.n).map(p => V(p.x, p.y - 0.56, 0)), 0.012, k.mat(C[s.n - 1])); k.dyn.remove(m); G.add(m); G.position.y = 0.56; const r = s.w * Math.PI / 180; if (s.achse === 'y') G.rotation.y = r; else G.rotation.z = r;
    k.dyn.add(G); const tip = V(1.4 * QX, 1.4 ** s.n * QY, 0).applyEuler(G.rotation); k.ball(0.022, 0xc44832, tip.x, tip.y + 0.56, tip.z);
  }
};

/* ---------- light under water ---------- */
const I = s => 100 * s.b ** s.x, LD = 0.055;
const modeLicht = {
  cam: [V(0.75, 0.75, 1.75), V(0, 0.48, 0)], schem: L3('Licht in Prozent', '光强（百分数）', 'Light in percent'),
  init: { b: 0.8, x: 0 },
  ctl: {
    b: { t: 'seg', label: L3('Wasser', '水', 'Water'), opts: [[0.8, L3('klar: 80 % je Meter', '清水：每米剩 80 %', 'clear: 80 % per metre')], [0.5, L3('trüb: 50 % je Meter', '浑水：每米剩 50 %', 'murky: 50 % per metre')]] },
    x: { t: 'sl', min: 0, max: 15, step: 0.1, fmt: v => nz(v, 1) + ' m', label: L3('Tauchtiefe x', '潜水深度 x', 'Diving depth x') }
  },
  see: s => [`l:${s.b}:${dot(s.x)}`],
  ro: s => fill(L3('Tiefe {x} m · Licht: 100 % · {b} hoch {x} = {i} %', '深度 {x} m · 光强：100 % · {b} 的 {x} 次方 = {i} %', 'depth {x} m · light: 100 % · {b} to the power {x} = {i} %'), { x: nz(s.x, 1), b: nz(s.b, 1), i: sg(I(s), 1) }),
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 15, y0: 0, y1: 100, xs: [0, 3, 6, 9, 12, 15], ys: [0, 10, 25, 50, 75, 100], xl: 'x in m', yl: '%' });
    if (s.hide) { A.fn(x => 100 * s.b ** x, COL.blue, 2.4, 0, Math.max(s.x, 0.01)); A.dot(s.x, I(s), COL.red); return; }
    A.seg(0, 10, 15, 10, 'stroke:#c44832;stroke-dasharray:4 3;stroke-width:1'); A.fn(x => 100 * s.b ** x, COL.blue, 2.4); A.dot(s.x, I(s), COL.red); A.seg(s.x, 0, s.x, I(s), 'stroke:var(--muted);stroke-dasharray:2 3');
  },
  build(s, k) {
    const top = 0.05 + 15 * LD, w = 0.5; board(k, 1.15, 0.6);
    for (let i = 0; i < 15; i++) { const q = s.b ** (i + 0.5), c = new THREE.Color(0x0b2233).lerp(new THREE.Color(s.b > 0.6 ? 0x9fdcf0 : 0xc3d69a), Math.pow(q, s.b > 0.6 ? 0.95 : 0.55)); k.box(w, LD, 0.32, new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.8, roughness: 0.4, depthWrite: false }), 0, top - (i + 0.5) * LD, -0.02); }
    [0, 3, 6, 9, 12, 15].forEach(x => { k.box(0.05, 0.004, 0.006, 0x26323a, -w / 2 - 0.02, top - x * LD, 0.16); k.label(V(-w / 2 - 0.1, top - x * LD - 0.035, 0.15), x + ' m'); });
    k.cyl(0.05, 0.02, 0xe8c25a, 0.02, top + 0.2, 0, 28); k.add(new THREE.CylinderGeometry(0.045, 0.2, 0.19, 32, 1, true), k.glass(0xffe9a0, 0.35), 0.02, top + 0.1, 0);
    const y = top - s.x * LD, G = new THREE.Group(), body = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.055, 6, 12), k.mat(0xd06a2c)); body.rotation.z = Math.PI / 2; const head = new THREE.Mesh(new THREE.SphereGeometry(0.016, 16, 12), k.mat(0xf0c8a0)); head.position.x = 0.05; const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.03, 6, 10), k.mat(0xe0e4e6)); tank.rotation.z = Math.PI / 2; tank.position.y = 0.022;
    G.add(body, head, tank); [-0.008, 0.008].forEach(z => { const f = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.004, 0.012), k.mat(0x26323a)); f.position.set(-0.06, 0, z); G.add(f); }); G.position.set(0.06, y, 0.2); k.dyn.add(G); k.rod(V(0.06, y, 0.2), V(w / 2 + 0.06, y, 0.2), 0.0025, k.mat(0xc44832));
    if (!s.hide) k.label(V(w / 2 + 0.12, y - 0.03, 0.2), sg(I(s), 1) + ' %');
  }
};

/* ---------- hyperbola ---------- */
const HU = 0.011, price = (n, e) => 240 / n + e, hP = (x, y, z = 0) => V(x * 0.16, 0.52 + y * 0.1, z);
const modeHyp = {
  cam: [V(0.55, 0.8, 1.9), V(0, 0.36, 0)], schem: L3('Graph und Asymptoten', '图像与渐近线', 'Graph and asymptotes'),
  init: { teil: 'bus', n: 10, e: 5, d: 0, e2: 0 },
  ctl: {
    n: { t: 'sl', min: 4, max: 60, step: 2, label: L3('Personen n', '人数 n', 'People n'), vis: s => s.teil === 'bus' },
    e: { t: 'seg', label: L3('Eintritt pro Person', '每人门票', 'Entrance fee per person'), opts: [[5, '5 €'], [0, '0 €']], vis: s => s.teil === 'bus' },
    d: { t: 'sl', min: -2, max: 2, step: 1, label: L3('Verschiebung d', '左右平移 d', 'Shift d'), vis: s => s.teil === 'kurve' },
    e2: { t: 'sl', min: -2, max: 2, step: 1, label: L3('Verschiebung e', '上下平移 e', 'Shift e'), vis: s => s.teil === 'kurve' }
  },
  see: s => [s.teil === 'bus' ? `b:${s.n}:${s.e}` : `k:${s.d}:${s.e2}`],
  ro: s => (s.teil === 'bus' ? fill(L3('Bus: 240 € : {n} = {b} € · Eintritt {e} € · pro Person {p} €', '大巴：240 € ÷ {n} = {b} € · 门票 {e} € · 每人 {p} €', 'coach: €240 ÷ {n} = €{b} · entrance €{e} · per person €{p}'), { n: s.n, b: sg(240 / s.n, 2), e: s.e, p: sg(price(s.n, s.e), 2) })
    : `y = 1/${s.d ? `(x ${s.d > 0 ? '−' : '+'} ${Math.abs(s.d)})` : 'x'}${s.e2 ? ` ${s.e2 > 0 ? '+' : '−'} ${Math.abs(s.e2)}` : ''} · ` + fill(L3('Asymptoten x = {d} und y = {e}', '渐近线 x = {d} 和 y = {e}', 'asymptotes x = {d} and y = {e}'), { d: sg(s.d), e: sg(s.e2) })),
  draw(s, g) {
    if (s.teil === 'bus') {
      const A = g.axes({ x0: 0, x1: 60, y0: 0, y1: 65, xs: [0, 12, 24, 36, 48, 60], ys: [0, 5, 20, 35, 50, 65], xl: 'n', yl: '€' });
      if (!s.hide) A.fn(n => price(n, s.e), COL.blue, 2.4, 3.9, 60); if (s.e && !s.hide) A.seg(0, s.e, 60, s.e, 'stroke:#c44832;stroke-dasharray:5 3;stroke-width:1.4'); A.dot(s.n, price(s.n, s.e), COL.red, 3.5); return;
    }
    const A = g.axes({ x0: -4, x1: 4, y0: -4, y1: 4, xs: [-4, -2, 0, 2, 4], ys: [-4, -2, 0, 2, 4], yl: 'y' }), f = x => 1 / (x - s.d) + s.e2;
    if (s.hide) return; A.seg(s.d, -4, s.d, 4, 'stroke:#c44832;stroke-dasharray:5 3;stroke-width:1.4'); A.seg(-4, s.e2, 4, s.e2, 'stroke:#2e8a6e;stroke-dasharray:5 3;stroke-width:1.4'); A.fn(f, COL.blue, 2.4, -4, s.d - 0.02); A.fn(f, COL.blue, 2.4, s.d + 0.02, 4);
  },
  build(s, k) {
    if (s.teil === 'bus') {
      board(k, 1.45, 0.5); const X = n => (n - 32) * 0.021;
      for (let n = 4; n <= 60; n += 4) { if (s.hide && n !== s.n) continue; const on = n === s.n, b = 240 / n * HU, e = s.e * HU, x = X(n); if (e) k.box(0.05, e, 0.12, on ? 0xd8a23a : 0xe6cf9a, x, 0.02 + e / 2, 0); k.box(0.05, b, 0.12, on ? 0x2f6fae : 0x9dbdd8, x, 0.02 + e + b / 2, 0); }
      if (s.n % 4 || s.hide) { const b = 240 / s.n * HU, e = s.e * HU, x = X(s.n); if (e) k.box(0.03, e, 0.16, 0xd8a23a, x, 0.02 + e / 2, 0.02); k.box(0.03, b, 0.16, 0x2f6fae, x, 0.02 + e + b / 2, 0.02); }
      k.label(V(X(s.n), 0.03 + price(s.n, s.e) * HU, 0.06), s.hide && s.locked.includes('n') && s.n !== 24 ? 'n = ' + s.n : `n = ${s.n}: ${sg(price(s.n, s.e), 2)} €`);
      if (s.e && !s.hide) k.add(new THREE.BoxGeometry(1.35, 0.004, 0.3), k.glass(0xc44832, 0.35), 0, 0.02 + s.e * HU, 0.0);
      [12, 24, 36, 48, 60].forEach(n => k.label(V(X(n), -0.02, 0.2), String(n))); return;
    }
    board(k, 1.45, 0.5); k.rod(hP(-4.2, 0), hP(4.2, 0), 0.005, k.mat(0x26323a)); k.rod(hP(0, -4.4), hP(0, 4.4), 0.005, k.mat(0x26323a)); [-4, -2, 2, 4].forEach(x => k.label(hP(x, -0.7), sg(x)));
    if (s.hide) return; const f = x => 1 / (x - s.d) + s.e2, run = (a, b) => { const p = []; for (let i = 0; i <= 200; i++) { const u = i / 200, x = a + (b - a) * u, y = f(x); if (Math.abs(y) <= 4.2) p.push(hP(x, y)); } return p; };
    k.tube(run(-4.1, s.d - 0.1), 0.01, k.mat(0x2f6fae)); k.tube(run(s.d + 0.1, 4.1), 0.01, k.mat(0x2f6fae));
    k.add(new THREE.BoxGeometry(0.006, 0.86, 0.3), k.glass(0xc44832, 0.35), hP(s.d, 0).x, 0.52, 0); k.add(new THREE.BoxGeometry(1.32, 0.006, 0.3), k.glass(0x2e8a6e, 0.35), 0, hP(0, s.e2).y, 0);
  }
};

/* ---------- island: zeros and multiplicity ---------- */
const KM = { 1: 0.2, 2: 0.1, 3: 0.05 }, inf = m => x => KM[m] * (x + 2) * (x - 2) ** m, IX = 0.15, IY = 0.11, IB = 0.36, clip = y => Math.max(-2.4, Math.min(2.4, y));
export const shores = (m, h) => { const f = inf(m), r = []; let a = f(-4) - h; const n = 8000; for (let i = 1; i <= n; i++) { const x = -4 + 8 * i / n, b = f(x) - h; if (Math.abs(b) < 1e-12) { r.push(x); a = f(x + 4 / n) - h; i++; continue; } if (a * b < 0) r.push(x - 4 / n); a = b; } return r; };
const modeInsel = {
  cam: [V(0.45, 0.85, 1.75), V(0, 0.33, 0)], schem: L3('Querschnitt', '剖面', 'Cross-section'),
  init: { m: 1, h: 0, x: -4 },
  ctl: {
    m: { t: 'seg', label: L3('Vielfachheit m', '重数 m', 'Multiplicity m'), opts: [[1, '(x + 2)(x − 2)'], [2, '(x + 2)(x − 2)²'], [3, '(x + 2)(x − 2)³']] },
    x: { t: 'sl', min: -4, max: 4, step: 0.5, label: L3('Wanderer an der Stelle x', '行人的位置 x', 'Walker at position x') },
    h: { t: 'sl', min: -0.4, max: 0.4, step: 0.2, fmt: v => sg(v, 1), label: L3('Wasserstand h', '水位 h', 'Water level h') }
  },
  see: s => [`i:${s.m}:${dot(s.h)}`, `x:${s.m}:${s.x}`],
  ro: s => { const y = inf(s.m)(s.x), r = shores(s.m, s.h); return fill(L3('x = {x} · f(x) = {y} · {l} · Uferstellen bei x = {r}', 'x = {x} · f(x) = {y} · {l} · 岸边位置 x = {r}', 'x = {x} · f(x) = {y} · {l} · shore at x = {r}'), { x: nz(s.x, 1), y: sg(y, 2), l: T(Math.abs(y - s.h) < 1e-9 ? L3('am Ufer', '在岸边', 'at the shore') : y > s.h ? L3('an Land', '在陆地上', 'on land') : L3('unter Wasser', '在水下', 'under water')), r: r.map(x => nz(x, 2)).join('; ') }); },
  draw(s, g) {
    const f = inf(s.m), A = g.axes({ x0: -4, x1: 4, y0: -2.4, y1: 2.4, xs: [-4, -2, 0, 2, 4], ys: [-2, -1, 0, 1, 2] });
    if (s.hide) { g.tx(A.X(2), A.Y(1.2), '?', 22, 'middle', 'var(--muted)', 600); A.fn(f, COL.gold, 2.4, -4, 1.2); return; }
    A.area(() => s.h, x => Math.min(s.h, clip(f(x))), -4, 4, 'fill:#2f7fc4;opacity:.35'); A.fn(f, COL.gold, 2.4); if (s.h) A.seg(-4, s.h, 4, s.h, 'stroke:#2f7fc4;stroke-width:1.2'); shores(s.m, s.h).forEach(x => A.dot(x, s.h, COL.red, 3.5)); A.dot(s.x, f(s.x), COL.green);
  },
  build(s, k) {
    const f = inf(s.m), P = (x, y) => V(x * IX, IB + y * IY, 0), D = 0.34, e = s.hide ? 1.2 : 4;
    k.slab(x => clip(f(x)), () => -2.9, -4, e, P, -D, D * 0.5, k.mat(0x8f7440, { roughness: 1 }), 160);
    k.box((e + 4) * IX - 0.002, (s.h + 2.88) * IY, 1.5 * D - 0.004, k.mat(0x2f7fc4, { transparent: true, opacity: 0.45, depthWrite: false }), (e - 4) / 2 * IX, IB + (s.h - 2.88) / 2 * IY, -D * 0.25);
    k.box(8 * IX + 0.06, 0.02, 1.5 * D + 0.06, 0x7d6a4c, 0, IB - 2.95 * IY, -D * 0.25);
    [-4, -2, 0, 2, 4].forEach(x => k.label(V(x * IX, IB - 2.9 * IY - 0.05, D * 0.5 + 0.03), sg(x)));
    if (s.hide) return; const y = clip(f(s.x)), p = P(s.x, y); k.cyl(0.012, 0.05, 0xc44832, p.x, p.y + 0.028, 0.1); k.ball(0.015, 0xf0c8a0, p.x, p.y + 0.066, 0.1);
    shores(s.m, s.h).forEach(x => k.rod(V(x * IX, IB + s.h * IY + 0.004, -D), V(x * IX, IB + s.h * IY + 0.004, D * 0.5 + 0.004), 0.006, k.mat(0xf2ede0)));
  }
};

/* ---------- slide: cubic from conditions ---------- */
export const slide = (L, m) => { const a = (m * L + 4) / L ** 3, b = (-6 - 2 * m * L) / L ** 2; return { a, b, f: x => a * x ** 3 + b * x * x + m * x + 3, d: x => 3 * a * x * x + 2 * b * x + m, steep: Math.min(m, a > 0 ? (() => { const x = -b / (3 * a); return x >= 0 && x <= L ? 3 * a * x * x + 2 * b * x + m : m; })() : m) }; };
const RS = 0.17, rP = (x, y, z = 0) => V((x - 2.4) * RS, 0.03 + y * RS, z);
const modeRutsche = {
  cam: [V(0.7, 0.75, 1.75), V(0.05, 0.28, 0)], schem: L3('Profil der Rutsche', '滑梯的侧面', 'Profile of the slide'),
  init: { L: 4, m0: 0 },
  ctl: {
    L: { t: 'sl', min: 2.5, max: 6, step: 0.5, fmt: v => nz(v, 1) + ' m', label: L3('Länge am Boden L', '水平长度 L', 'Length on the ground L') },
    m0: { t: 'sl', min: -1, max: 0.5, step: 0.5, label: L3('Steigung oben f′(0)', '顶端斜率 f′(0)', 'Slope at the top f′(0)') }
  },
  see: s => [`r:${s.L}:${s.m0}`],
  ro(s) { const q = slide(s.L, s.m0); return `f(x) = ${sg(q.a, 4)}x³ ${q.b < 0 ? '−' : '+'} ${sg(Math.abs(q.b), 3)}x²${s.m0 ? ` ${s.m0 < 0 ? '−' : '+'} ${nz(Math.abs(s.m0))}x` : ''} + 3 · ` + fill(L3('steilste Stelle: Steigung {k}, Winkel {w}°', '最陡处：斜率 {k}，角度 {w}°', 'steepest place: slope {k}, angle {w}°'), { k: sg(q.steep, 2), w: sg(Math.atan(-q.steep) * 180 / Math.PI, 0) }); },
  draw(s, g) {
    const q = slide(s.L, s.m0), A = g.axes({ x0: -1, x1: 6.5, y0: 0, y1: 3.6, xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 1, 2, 3] });
    A.seg(-1, 3, 0, 3, 'stroke:#8a8f94;stroke-width:3'); A.seg(s.L, 1, Math.min(6.5, s.L + 0.5), 1, 'stroke:#8a8f94;stroke-width:3'); A.dot(0, 3, COL.red); A.dot(s.L, 1, COL.red);
    if (s.hide) return; A.fn(q.f, COL.blue, 2.6, 0, s.L); const x = -q.b / (3 * q.a); if (q.a > 0 && x > 0 && x < s.L) { A.tan(x, q.f(x), q.d(x), 1.1, COL.green); A.dot(x, q.f(x), COL.green); } A.tan(0, 3, s.m0, 0.6, COL.gold);
  },
  build(s, k) {
    const q = slide(s.L, s.m0), w = 0.075, st = k.mat(0x8a9298, { metalness: 0.4 }); k.box(1.45, 0.02, 0.6, 0x9cbf7a, 0.05, 0.01, 0);
    const top = rP(-0.5, 3); k.box(RS, 0.014, 0.17, 0xb98a52, top.x, top.y, 0); [[-0.95, 0.075], [-0.95, -0.075], [-0.05, 0.075], [-0.05, -0.075]].forEach(([x, z]) => k.rod(rP(x, 0, z), rP(x, 3.9, z), 0.007, st)); [0.075, -0.075].forEach(z => k.rod(rP(-0.95, 3.9, z), rP(-0.05, 3.9, z), 0.006, st));
    for (let i = 1; i <= 6; i++) k.rod(rP(-0.98, i * 0.43, -0.075), rP(-0.98, i * 0.43, 0.075), 0.006, st);
    const end = rP(s.L, 0); k.rod(end, rP(s.L, 1), 0.008, st);
    if (s.hide) return; const N = 48, sh = new THREE.Shape(); for (let i = 0; i <= N; i++) { const x = s.L * i / N, p = rP(x, q.f(x)); i ? sh.lineTo(p.x, p.y) : sh.moveTo(p.x, p.y); } for (let i = N; i >= 0; i--) { const x = s.L * i / N, p = rP(x, q.f(x)); sh.lineTo(p.x, p.y - 0.012); }
    k.add(new THREE.ExtrudeGeometry(sh, { depth: 2 * w, bevelEnabled: false }), k.mat(0x2f6fae, { metalness: 0.2, roughness: 0.35 }), 0, 0, -w); [w, -w].forEach(z => k.tube(Array.from({ length: 41 }, (_, i) => { const x = s.L * i / 40; return rP(x, q.f(x) + 0.12, z); }), 0.008, k.mat(0xd8a23a)));
    const x = q.a > 0 ? -q.b / (3 * q.a) : 0; if (x > 0 && x < s.L) { const p = rP(x, q.f(x)); k.ball(0.03, 0xc44832, p.x, p.y + 0.04, 0); }
  }
};

/* ---------- lily pads: logistic growth ---------- */
export const logi = (S, t) => S / (1 + (S / 2 - 1) * Math.exp(-t / 2));
const PADS = (() => { const p = []; let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 80; i++) { const a = i * 2.399963, q = Math.sqrt((i + 0.5) / 80); p.push([q * Math.cos(a), q * Math.sin(a), 0.85 + 0.25 * rnd(), rnd() * 6.3, rnd()]); } const o = p.map((_, i) => i).sort((a, b) => p[a][4] - p[b][4]); return o.map(i => p[i]); })();
const modeSee = {
  cam: [V(0.3, 1.15, 1.45), V(0, 0.05, 0)], schem: L3('Anzahl der Blätter', '叶片数量', 'Number of pads'),
  init: { t: 0, S: 80, expo: false },
  ctl: {
    t: { t: 'sl', min: 0, max: 16, step: 1, fmt: v => v + ' ' + T(L3('Wochen', '周', 'weeks')), label: L3('Zeit t', '时间 t', 'Time t') },
    S: { t: 'seg', label: L3('Platz im Teich', '池塘的容量', 'Room in the pond'), opts: [[80, L3('80 Blätter', '80 片叶', '80 pads')], [40, L3('40 Blätter', '40 片叶', '40 pads')]] },
    expo: { t: 'tog', label: L3('mit unbegrenztem Wachstum vergleichen', '与无限增长作比较', 'Compare with unlimited growth') }
  },
  see: s => [`t:${s.S}:${s.t}`, ...(s.expo ? ['expo'] : [])],
  ro(s) { const f = logi(s.S, s.t), e = 2 * Math.exp(s.t / 2); return fill(L3('t = {t} · f(t) = {f} Blätter · Zuwachs {r} pro Woche', 't = {t} · f(t) = {f} 片叶 · 每周增加 {r}', 't = {t} · f(t) = {f} pads · growth {r} per week'), { t: s.t, f: sg(f, 1), r: sg(0.5 * f * (1 - f / s.S), 1) }) + (s.expo ? fill(L3(' · unbegrenzt wären es {e}', ' · 无限增长时为 {e}', ' · unlimited it would be {e}'), { e: sg(e, e < 100 ? 1 : 0) }) : ''); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 16, y0: 0, y1: 100, xs: [0, 4, 8, 12, 16], ys: [0, 20, 40, 60, 80], xl: 't', yl: '' }), f = t => logi(s.S, t);
    if (s.hide) { A.fn(f, COL.green, 2.4, 0, Math.max(s.t, 0.01)); A.dot(s.t, f(s.t), COL.red); return; }
    A.seg(0, s.S, 16, s.S, 'stroke:#c44832;stroke-dasharray:5 3;stroke-width:1.2'); if (s.expo) A.fn(t => 2 * Math.exp(t / 2), COL.violet, 1.6, 0, 16, '4 3'); A.fn(f, COL.green, 2.4); A.dot(s.t, f(s.t), COL.red, 3.5); A.tan(s.t, f(s.t), 0.5 * f(s.t) * (1 - f(s.t) / s.S), 1.6, COL.red, 1.3);
  },
  build(s, k) {
    const R = s.S === 80 ? 0.58 : 0.58 / Math.SQRT2; k.cyl(0.72, 0.03, 0x86a86a, 0, 0.0, 0, 64); k.cyl(R + 0.055, 0.045, 0xa89878, 0, 0.015, 0, 64); k.cyl(R + 0.03, 0.02, k.mat(0x2b6f8f, { roughness: 0.25 }), 0, 0.033, 0, 64);
    const n = Math.round(logi(s.S, s.t)), sc = Math.sqrt(s.S) / Math.sqrt(80), list = s.S === 80 ? PADS : PADS.slice(0, 80).filter(p => Math.hypot(p[0], p[1]) <= Math.SQRT1_2).slice(0, 40);
    list.slice(0, n).forEach((p, i) => { const rr = 0.052 * p[2], g = new THREE.CylinderGeometry(rr, rr * 0.96, 0.006, 26, 1, false, p[3], 5.75), o = k.add(g, k.mat(i % 3 ? 0x4f9a4c : 0x3f8a52, { side: THREE.DoubleSide }), p[0] * (0.58 - 0.045), 0.048 + (i % 4) * 0.0015, p[1] * (0.58 - 0.045)); if (i % 9 === 0) k.add(new THREE.ConeGeometry(0.016, 0.024, 7), 0xf0c4d4, o.position.x, 0.064, o.position.z); });
    if (!s.hide) k.label(V(0, 0.12, -R - 0.05), n + ' / ' + s.S);
  }
};

window.Sims = window.Sims || {};
window.Sims.funk3d = makeSim({ parabel: modeParabel, potenz: modePotenz, licht: modeLicht, hyp: modeHyp, insel: modeInsel, rutsche: modeRutsche, seerosen: modeSee });
