/* Analysis – derivative rules you can touch (ES module), built with idee/sims/kit3d.js. One mode per lesson:
   'bahn'     A-D25 roller coaster f(x) = x³/16 − 3x²/4 + 9x/4 + 1, 0 ≤ x ≤ 8: f′ = (3/16)(x − 2)(x − 6), f″ = (3/8)(x − 4);
              H(2 | 3), T(6 | 1), W(4 | 2). keys x, kurve (0 f · 1 +f′ · 2 +f″), kr (curvature colours)
   'wuerfel'  A-D26 square / cube of edge x grows by h: keys n (2, 3), x, h, aus (pull the pieces apart)
   'rechteck' A-D27 u(t) = 1 + t, v(t) = 1 + t²/4: keys t, h
   'kette'    A-D28 teil 'zahn': gear train with factors a, b, crank turns w; teil 'skala': u = x² + 1, y = u²/4, keys x, dx
   'sinus'    A-D29 point on the unit wheel, velocity arrow: keys w (degrees), abl (show the derivative)
   'efkt'     A-D30 b^x with a ramp from the foot to the point: base 1 / ln b. keys b, x
   'newton'   A-D31 fn 'quad' x² − 2, 'kub' x³ − 2x + 2: keys x0, n
   seen: 'x:<x>:<kurve>' 'kr' · 'n<n>:<x>:<h>' 'aus' · 't:<t>:<h>' · 'z:<a>:<b>:<w>' 's:<x>:<dx>' · 'w:<w>:<abl 0/1>' ·
         'b:<b>:<x>' · 'q|k:<x0>:<n>'
   Registers window.Sims.regel3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../idee/sims/kit3d.js';
const R = Math.PI / 180;
const HL = L3('Zuwachs h', '增量 h', 'Increase h');
const HS = [1, 0.5, 0.1, 0.01].map(v => [v, L3(String(v).replace('.', ','), String(v), String(v))]);

/* ---------- maths (exported for checks) ---------- */
export const bahn = { f: x => x ** 3 / 16 - 3 * x * x / 4 + 9 * x / 4 + 1, d: x => 3 / 16 * (x - 2) * (x - 6), dd: x => 3 / 8 * (x - 4) };
export const uv = { u: t => 1 + t, v: t => 1 + t * t / 4 };
export const newtonF = { quad: [x => x * x - 2, x => 2 * x], kub: [x => x ** 3 - 2 * x + 2, x => 3 * x * x - 2] };
export const newtonSeq = (fn, x0, n) => { const [f, d] = newtonF[fn], s = [x0]; for (let i = 0; i < n; i++) { const x = s[i], m = d(x); if (Math.abs(m) < 1e-9) break; s.push(x - f(x) / m); } return s; };

/* ---------- roller coaster ---------- */
const BK = 0.15, bP = (x, y, z = 0) => V((x - 4) * BK, 0.06 + y * BK, z);
function cart(k, x, y, m) {
  const g = new THREE.Group(), a = Math.atan(m), p = bP(x, y);
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 0.07), k.mat(0xc44832)); body.position.y = 0.045; body.castShadow = true;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.035, 0.07), k.mat(0x8f2f20)); seat.position.set(-0.035, 0.075, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.018, 16, 12), k.mat(0xe8c9a0)); head.position.set(0, 0.09, 0);
  g.add(body, seat, head);
  [[-0.032, 0.035], [0.032, 0.035], [-0.032, -0.035], [0.032, -0.035]].forEach(([u, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 18), k.mat(0x26323a)); w.rotation.x = Math.PI / 2; w.position.set(u, 0.018, z); g.add(w); });
  g.position.copy(p); g.rotation.z = a; k.dyn.add(g);
}
const modeBahn = {
  cam: [V(0.1, 0.75, 1.9), V(0, 0.3, 0)], schem: L3('Höhe, Steigung, Krümmung', '高度、斜率、弯曲', 'Height, slope, curvature'),
  init: { x: 0, kurve: 0, kr: false },
  ctl: {
    x: { t: 'sl', min: 0, max: 8, step: 0.5, label: L3('Stelle x', '位置 x', 'Position x') },
    kurve: { t: 'seg', label: L3('Graphen', '图像', 'Graphs'), opts: [[0, 'f'], [1, 'f, f′'], [2, 'f, f′, f″']] },
    kr: { t: 'tog', label: L3('Links- und Rechtskurven färben', '给左弯和右弯上色', 'Colour left and right bends') }
  },
  see: s => ['x:' + s.x + ':' + s.kurve, ...(s.kr ? ['kr'] : [])],
  ro: s => `x = ${nz(s.x)} · f(x) = ${sg(bahn.f(s.x), 2)}` + (s.kurve > 0 ? ` · f′(x) = ${sg(bahn.d(s.x), 2)}` : '') + (s.kurve > 1 ? ` · f″(x) = ${sg(bahn.dd(s.x), 2)}` : ''),
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 8, y0: -2, y1: 3.5, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8], ys: [-2, -1, 0, 1, 2, 3] });
    if (s.kr) { A.fn(bahn.f, COL.red, 3, 0, 4); A.fn(bahn.f, COL.blue, 3, 4, 8); } else A.fn(bahn.f, COL.gold, 2.4);
    A.txt(8, 3, 'f', COL.gold, 10, 'end', -6, 12);
    if (!s.hide && s.kurve > 0) { A.fn(bahn.d, COL.green, 1.8); A.txt(0, 2.25, 'f′', COL.green, 10, 'start', 5, 6); A.dot(s.x, bahn.d(s.x), COL.green); }
    if (!s.hide && s.kurve > 1) { A.fn(bahn.dd, COL.violet, 1.6, 0, 8, '5 3'); A.txt(0, -1.5, 'f″', COL.violet, 10, 'start', 6, 10); A.dot(s.x, bahn.dd(s.x), COL.violet); }
    if (!s.hide) A.tan(s.x, bahn.f(s.x), bahn.d(s.x), 34, COL.green, 1.4);
    A.dot(s.x, bahn.f(s.x), COL.red, 3.6);
  },
  build(s, k) {
    const rail = (a, e, color) => [-0.03, 0.03].forEach(z => { const p = []; for (let i = 0; i <= 80; i++) { const x = a + (e - a) * i / 80; p.push(bP(x, bahn.f(x), z)); } k.tube(p, 0.006, color); });
    if (s.kr) { rail(0, 4, 0xc44832); rail(4, 8, 0x2f6fae); } else rail(0, 8, 0xb8862b);
    for (let x = 0; x <= 8; x += 0.5) k.box(0.012, 0.006, 0.09, 0x8a6a48, bP(x, 0).x, bP(x, bahn.f(x)).y - 0.007, 0);
    for (let x = 0; x <= 8; x += 1) { const p = bP(x, bahn.f(x)); [-0.03, 0.03].forEach(z => k.cyl(0.005, p.y - 0.006, 0x9aa2a8, p.x, (p.y - 0.006) / 2, z, 10)); }
    k.box(1.4, 0.02, 0.3, 0x7f9f6a, 0, 0.0, 0);
    const y = bahn.f(s.x), m = bahn.d(s.x); cart(k, s.x, y, m);
    if (!s.hide) { const d = V(1, m, 0).normalize().multiplyScalar(0.2), P = bP(s.x, y, 0.075); k.rod(P.clone().sub(d), P.clone().add(d), 0.005, 0x2e8a6e); }
    if (s.kr && !s.hide) { k.label(bP(1.6, 3.5), T(L3('Rechtskurve', '右弯', 'right bend'))); k.label(bP(6.4, 1.7), T(L3('Linkskurve', '左弯', 'left bend'))); k.ball(0.018, 0x7a4fa3, ...bP(4, 2, 0.05).toArray()); k.label(bP(4, 2.4, 0.05), 'W'); }
  }
};

/* ---------- growing square / cube ---------- */
const modeWuerfel = {
  cam: [V(1.15, 0.95, 1.45), V(0.05, 0.24, 0)], schem: L3('Zuwachs geteilt durch h', '增加量除以 h', 'Growth divided by h'),
  init: { n: 2, x: 3, h: 1, aus: false },
  ctl: {
    n: { t: 'seg', label: L3('Figur', '图形', 'Figure'), opts: [[2, L3('Quadrat x²', '正方形 x²', 'square x²')], [3, L3('Würfel x³', '正方体 x³', 'cube x³')]] },
    x: { t: 'sl', min: 1, max: 5, step: 1, label: L3('Kantenlänge x', '边长 x', 'Edge x') },
    h: { t: 'seg', label: HL, opts: HS },
    aus: { t: 'tog', label: L3('Teile auseinanderziehen', '把各部分拉开', 'Pull the pieces apart') }
  },
  see: s => [`n${s.n}:${s.x}:${s.h}`, ...(s.aus ? ['aus'] : [])],
  ro(s) {
    const { x, h } = s;
    return s.n === 2 ? `x² : ${nz(x * x)} → ${nz((x + h) ** 2, 4)} · ${T(L3('Zuwachs', '增加', 'growth'))} 2·x·h + h² = ${nz(2 * x * h + h * h, 4)} · ${T(L3('geteilt durch h', '除以 h', 'divided by h'))}: ${nz(2 * x + h, 4)}`
      : `x³ : ${nz(x ** 3)} → ${nz((x + h) ** 3, 6)} · ${T(L3('Zuwachs', '增加', 'growth'))} 3·x²·h + 3·x·h² + h³ = ${nz((x + h) ** 3 - x ** 3, 6)} · ${T(L3('geteilt durch h', '除以 h', 'divided by h'))}: ${nz(3 * x * x + 3 * x * h + h * h, 4)}`;
  },
  draw(s, g) {
    const { x, h, n } = s, parts = n === 2 ? [['2x', 2 * x, COL.blue], ['h', h, COL.red]] : [['3x²', 3 * x * x, COL.blue], ['3x·h', 3 * x * h, COL.green], ['h²', h * h, COL.red]];
    const sum = parts.reduce((a, p) => a + p[1], 0), W = 250 / sum;
    if (s.hide) { g.tx(170, 90, '?', 26, 'middle', 'var(--muted)', 600); return; }
    let cx = 45; parts.forEach(p => { g.rect(cx, 30, p[1] * W, 26, `fill:${p[2]}`); cx += p[1] * W; });
    g.tx(45, 22, T(L3('Zuwachs : h', '增加量 : h', 'growth : h')) + ' = ' + nz(sum, 4), 10, 'start', 'var(--text)', 700);
    parts.forEach((p, i) => { g.rect(45, 76 + i * 26, 14, 14, `fill:${p[2]}`); g.tx(66, 87 + i * 26, `${p[0]} = ${nz(p[1], 4)}`, 11, 'start', 'var(--text)', 600); g.tx(180, 87 + i * 26, nz(p[1] / sum * 100, 1) + ' %', 11, 'start', 'var(--muted)', 600); });
  },
  build(s, k) {
    const { x, h, n } = s, U = n === 2 ? 0.18 : 0.11, a = x * U, d = h * U, gap = s.aus ? 0.06 : 0, o = -(a + d) / 2, hide = s.hide;
    const B = (w, hh, dd, m, px, py, pz) => k.box(w, hh, dd, m, o + px + w / 2, 0.012 + py + hh / 2, o + pz + dd / 2);
    if (n === 2) {
      const t = 0.05; B(a, t, a, 0xd8b36a, 0, 0, 0);
      if (!hide) { B(d, t, a, 0x2f6fae, a + gap, 0, 0); B(a, t, d, 0x2f6fae, 0, 0, a + gap); B(d, t, d, 0xc44832, a + gap, 0, a + gap); }
      k.label(V(0, t + 0.02, o + a / 2), 'x²'); if (!hide) { k.label(V(o + a + gap + d / 2 + 0.03, t + 0.01, o + a / 2), 'x·h'); k.label(V(o + a / 2, t + 0.01, o + a + gap + d / 2 + 0.02), 'x·h'); }
    } else {
      B(a, a, a, 0xd8b36a, 0, 0, 0); k.label(V(o + a / 2, a + 0.03, o + a / 2), 'x³');
      if (!hide) {
        const A = a + gap; B(d, a, a, 0x2f6fae, A, 0, 0); B(a, a, d, 0x2f6fae, 0, 0, A); B(a, d, a, 0x2f6fae, 0, A, 0);
        B(d, a, d, 0x2e8a6e, A, 0, A); B(d, d, a, 0x2e8a6e, A, A, 0); B(a, d, d, 0x2e8a6e, 0, A, A); B(d, d, d, 0xc44832, A, A, A);
        k.label(V(o + A + d + 0.02, a / 2, o + a / 2), 'x²·h');
      }
    }
  }
};

/* ---------- growing rectangle: product rule ---------- */
const parts = s => { const { u, v } = uv, a = u(s.t), b = v(s.t), du = u(s.t + s.h) - a, dv = v(s.t + s.h) - b; return { a, b, du, dv }; };
const modeRechteck = {
  cam: [V(0.15, 1.0, 1.35), V(0, 0.16, 0)], schem: L3('Woher kommt der Zuwachs?', '面积从哪里增加？', 'Where does the growth come from?'),
  init: { t: 1, h: 1 },
  ctl: { t: { t: 'sl', min: 0, max: 3, step: 0.5, label: L3('Zeit t (Sekunden)', '时间 t（秒）', 'Time t (seconds)') }, h: { t: 'seg', label: L3('Zeitspanne h', '时间间隔 h', 'Time span h'), opts: HS } },
  see: s => [`t:${s.t}:${s.h}`],
  ro(s) { const p = parts(s), D = p.du * p.b + p.a * p.dv + p.du * p.dv; return `u = ${nz(p.a, 4)} · v = ${nz(p.b, 4)} · A = ${nz(p.a * p.b, 4)} · ΔA = Δu·v + u·Δv + Δu·Δv = ${nz(p.du * p.b, 5)} + ${nz(p.a * p.dv, 5)} + ${nz(p.du * p.dv, 5)} = ${nz(D, 5)} · ΔA / h = ${nz(D / s.h, 3)}`; },
  draw(s, g) {
    const p = parts(s), K = 26, x0 = 60, y0 = 160; g.rect(x0, y0 - p.b * K, p.a * K, p.b * K, 'fill:#d8b36a');
    g.tx(x0 + p.a * K / 2, y0 + 12, 'u', 10, 'middle', 'var(--text)', 700); g.tx(x0 - 8, y0 - p.b * K / 2, 'v', 10, 'end', 'var(--text)', 700);
    if (s.hide) return;
    g.rect(x0 + p.a * K, y0 - p.b * K, p.du * K, p.b * K, `fill:${COL.blue}`); g.rect(x0, y0 - (p.b + p.dv) * K, p.a * K, p.dv * K, `fill:${COL.green}`); g.rect(x0 + p.a * K, y0 - (p.b + p.dv) * K, p.du * K, p.dv * K, `fill:${COL.red}`);
    [['Δu · v / h', p.du * p.b, COL.blue], ['u · Δv / h', p.a * p.dv, COL.green], ['Δu · Δv / h', p.du * p.dv, COL.red]].forEach((q, i) => { g.rect(216, 30 + i * 24, 11, 11, `fill:${q[2]}`); g.tx(232, 39 + i * 24, `${q[0]} = ${nz(q[1] / s.h, 3)}`, 9, 'start', 'var(--text)', 600); });
  },
  build(s, k) {
    const U = 0.17, p = parts(s), a = p.a * U, b = p.b * U, da = p.du * U, db = p.dv * U, ox = -0.42, y0 = 0.07, T0 = 0.02;
    const B = (w, h, m, x, y) => k.box(w, h, T0, m, ox + x + w / 2, y0 + y + h / 2, 0);
    k.box(1.1, 0.02, 0.22, 0x555a60, ox + 0.42, 0.01, 0); [0.05, 0.6].forEach(x => k.box(0.02, 0.06, 0.04, 0x555a60, ox + x, 0.045, 0));
    B(a, b, 0xd8b36a, 0, 0); k.label(V(ox + a / 2, y0 + b / 2, 0.02), 'u · v');
    if (!s.hide) { B(da, b, 0x2f6fae, a, 0); B(a, db, 0x2e8a6e, 0, b); B(da, db, 0xc44832, a, b); if (s.h >= 0.5) { k.label(V(ox + a + da / 2, y0 + b / 2, 0.02), 'Δu · v'); k.label(V(ox + a / 2, y0 + b + db / 2, 0.02), 'u · Δv'); } }
  }
};

/* ---------- chain rule: gears and three rulers ---------- */
const uK = x => x * x + 1, yK = u => u * u / 4;
function gear(k, r, z, m, x, y, zz, ang) {
  const g = new THREE.Group(), sh = new THREE.Shape(), t = 0.016;
  for (let i = 0; i < z; i++) [[0, r - t / 2], [0.28, r - t / 2], [0.36, r + t / 2], [0.64, r + t / 2], [0.72, r - t / 2]].forEach(([f, q], j) => { const a = (i + f) / z * 2 * Math.PI, X = q * Math.cos(a), Y = q * Math.sin(a); i + j ? sh.lineTo(X, Y) : sh.moveTo(X, Y); });
  sh.closePath();
  const o = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }), k.mat(m, { metalness: 0.25, roughness: 0.4 })); o.castShadow = true; g.add(o);
  const mark = new THREE.Mesh(new THREE.BoxGeometry(r * 0.75, 0.012, 0.006), k.mat(0xffffff)); mark.position.set(r * 0.42, 0, 0.032); g.add(mark);
  g.position.set(x, y, zz); g.rotation.z = ang; k.dyn.add(g);
}
const modeKette = {
  cam: [V(0.1, 0.8, 1.7), V(0, 0.3, 0)], schem: L3('Die Faktoren', '各个倍数', 'The factors'),
  init: { teil: 'zahn', a: 2, b: 3, w: 0, x: 1, dx: 0.5 },
  ctl: {
    a: { t: 'seg', label: L3('Faktor A → B', 'A → B 的倍数', 'Factor A → B'), opts: [[1, '1'], [2, '2'], [3, '3']], vis: s => s.teil === 'zahn' },
    b: { t: 'seg', label: L3('Faktor B → C', 'B → C 的倍数', 'Factor B → C'), opts: [[1, '1'], [2, '2'], [3, '3']], vis: s => s.teil === 'zahn' },
    w: { t: 'sl', min: 0, max: 1, step: 0.05, label: L3('Umdrehungen von A', 'A 转的圈数', 'Turns of A'), vis: s => s.teil === 'zahn' },
    x: { t: 'seg', label: L3('Stelle x', '位置 x', 'Position x'), opts: [[0.5, L3('0,5', '0.5', '0.5')], [1, '1'], [1.5, L3('1,5', '1.5', '1.5')]], vis: s => s.teil === 'skala' },
    dx: { t: 'seg', label: L3('Schritt Δx', '步长 Δx', 'Step Δx'), opts: HS.slice(1), vis: s => s.teil === 'skala' }
  },
  see: s => [s.teil === 'zahn' ? `z:${s.a}:${s.b}:${s.w}` : `s:${s.x}:${s.dx}`],
  ro(s) {
    if (s.teil === 'zahn') return fill(L3('A: {a} Umdrehungen · B: {b} · C: {c}', 'A：{a} 圈 · B：{b} · C：{c}', 'A: {a} turns · B: {b} · C: {c}'), { a: nz(s.w), b: nz(s.w * s.a), c: nz(s.w * s.a * s.b) });
    const u = uK(s.x), y = yK(u), du = uK(s.x + s.dx) - u, dy = yK(u + du) - y;
    return `x = ${nz(s.x)} → u = ${nz(u, 4)} → y = ${nz(y, 4)} · Δx = ${nz(s.dx)} → Δu = ${nz(du, 4)} → Δy = ${nz(dy, 5)} · Δu/Δx = ${nz(du / s.dx, 3)} · Δy/Δu = ${nz(dy / du, 3)} · Δy/Δx = ${nz(dy / s.dx, 3)}`;
  },
  draw(s, g) {
    const z = s.teil === 'zahn', u = uK(s.x), du = uK(s.x + s.dx) - u, dy = yK(u + du) - yK(u), f1 = z ? s.a : du / s.dx, f2 = z ? s.b : dy / du, N3 = z ? ['A', 'B', 'C'] : ['x', 'u', 'y'], C = [COL.gold, COL.blue, COL.red];
    [60, 170, 280].forEach((x, i) => { g.s.el('circle', { cx: x, cy: 90, r: 22, style: `fill:none;stroke:${C[i]};stroke-width:3` }); g.tx(x, 95, N3[i], 14, 'middle', 'var(--text)', 700); });
    [[84, 146, f1], [194, 256, f2]].forEach(q => { g.line(q[0], 90, q[1], 90, 'stroke:var(--text);stroke-width:1.4'); g.poly([[q[1], 90], [q[1] - 7, 86], [q[1] - 7, 94]], 'fill:var(--text)'); g.tx((q[0] + q[1]) / 2, 82, '× ' + nz(q[2], 3), 11, 'middle', 'var(--text)', 700); });
    if (!s.hide) { g.path([[60, 118], [60, 146], [280, 146], [280, 118]], 'stroke:var(--muted);stroke-width:1.2'); g.tx(170, 162, `× ${nz(f1 * f2, 3)}`, 12, 'middle', COL.green, 700); }
  },
  build(s, k) {
    if (s.teil === 'zahn') {
      const r0 = 0.075, ra = r0 * s.a, rb = r0 * s.b, y = 0.33, xB = ra + r0 - 0.35, xA = -0.35, xC = xB + rb + r0, w = s.w * 2 * Math.PI, Z = 12;
      k.box(1.3, 0.02, 0.3, 0x8a6a48, 0, 0.01, 0);
      [[xA, 0], [xB, 0.02], [xC, 0.05]].forEach(([x]) => { k.box(0.03, y, 0.02, 0x9aa2a8, x, y / 2, -0.05); const c = k.cyl(0.008, 0.18, 0x555a60, x, y, 0.02, 12); c.rotation.x = Math.PI / 2; });
      gear(k, ra, Z * s.a, 0xb8862b, xA, y, -0.02, -w); gear(k, r0, Z, 0x2f6fae, xB, y, -0.02, w * s.a + Math.PI + Math.PI / Z); gear(k, rb, Z * s.b, 0x2f6fae, xB, y, 0.04, w * s.a); gear(k, r0, Z, 0xc44832, xC, y, 0.04, -w * s.a * s.b + Math.PI + Math.PI / Z);
      k.label(V(xA, y + ra + 0.03, 0), 'A'); k.label(V(xB, y + Math.max(r0, rb) + 0.03, 0.05), 'B'); k.label(V(xC, y + r0 + 0.03, 0.05), 'C');
      return;
    }
    const U = 0.17, o = -0.6, zs = [-0.28, 0, 0.28], mx = [2, 5, 6.25], cols = [0xb8862b, 0x2f6fae, 0xc44832];
    const a = [s.x, uK(s.x), yK(uK(s.x))], e = [s.x + s.dx, uK(s.x + s.dx), yK(uK(s.x + s.dx))];
    zs.forEach((z, i) => {
      k.box((mx[i] + 0.4) * U, 0.02, 0.07, 0xe6d3a8, o + (mx[i] + 0.4) * U / 2 - 0.2 * U, 0.02, z);
      for (let v = 0; v <= mx[i] + 1e-9; v += 0.5) k.box(0.003, 0.002, v % 1 ? 0.025 : 0.05, 0x3a3a3a, o + v * U, 0.032, z);
      const w = Math.max(0.003, (e[i] - a[i]) * U); k.box(w, 0.012, 0.05, cols[i], o + a[i] * U + w / 2, 0.038, z);
      k.cyl(0.008, 0.07, cols[i], o + a[i] * U, 0.065, z, 12); if (s.dx > 0.05) k.cyl(0.006, 0.055, cols[i], o + e[i] * U, 0.058, z, 12);
      k.label(V(o - 0.07, 0.05, z), ['x', 'u', 'y'][i]);
      if (i) { k.rod(V(o + a[i - 1] * U, 0.09, zs[i - 1]), V(o + a[i] * U, 0.09, z), 0.0025, 0x555a60); if (s.dx > 0.05) k.rod(V(o + e[i - 1] * U, 0.08, zs[i - 1]), V(o + e[i] * U, 0.08, z), 0.002, 0x9aa2a8); }
    });
  }
};

/* ---------- derivative of the sine ---------- */
const PI_T = [[0.5, 'π/2'], [1, 'π'], [1.5, '3π/2'], [2, '2π']];
const modeSinus = {
  cam: [V(0.25, 0.75, 1.75), V(0.1, 0.42, 0)], schem: L3('Höhe und Steiggeschwindigkeit', '高度与上升速度', 'Height and rate of climb'),
  init: { w: 0, abl: false },
  ctl: { w: { t: 'sl', min: 0, max: 360, step: 15, fmt: v => nz(v) + '°', label: L3('Drehwinkel', '转过的角', 'Angle turned') }, abl: { t: 'tog', label: L3('senkrechten Anteil des Pfeils zeigen', '显示箭头的竖直分量', 'Show the vertical part of the arrow') } },
  see: s => [`w:${s.w}:${s.abl ? 1 : 0}`],
  ro: s => `t = ${nz(s.w)}° = ${nz(s.w * R, 3)} · ${T(L3('Höhe', '高度', 'height'))} sin t = ${sg(Math.sin(s.w * R), 3)}` + (s.abl ? ` · ${T(L3('senkrechter Anteil', '竖直分量', 'vertical part'))} = ${sg(Math.cos(s.w * R), 3)}` : ''),
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 2 * Math.PI, y0: -1.2, y1: 1.2, ys: [-1, 0, 1], xl: 't' }), t = s.w * R;
    PI_T.forEach(([q, n]) => { g.line(A.X(q * Math.PI), 12, A.X(q * Math.PI), 164, 'stroke:var(--line);stroke-width:.6'); g.tx(A.X(q * Math.PI) - 3, A.Y(0) + 11, n, 8, 'end'); });
    A.fn(Math.sin, COL.gold, 1, 0, 2 * Math.PI, '2 3'); if (t) A.fn(Math.sin, COL.gold, 2.4, 0, t);
    if (!s.hide && s.abl) { if (t) A.fn(Math.cos, COL.green, 2.2, 0, t); A.dot(t, Math.cos(t), COL.green); }
    if (!s.hide) A.tan(t, Math.sin(t), Math.cos(t), 26, COL.blue, 1.4);
    A.dot(t, Math.sin(t), COL.red, 3.6);
  },
  build(s, k) {
    const r = 0.28, c = V(-0.05, 0.44, 0), t = s.w * R, P = V(c.x + r * Math.cos(t), c.y + r * Math.sin(t), 0.03);
    k.box(1.2, 0.02, 0.35, 0x8a6a48, 0.05, 0.01, 0); k.box(0.03, 0.44, 0.03, 0x9aa2a8, c.x, 0.22, -0.04);
    k.add(new THREE.TorusGeometry(r, 0.008, 12, 90), 0x9a8560, c.x, c.y, 0);
    for (let i = 0; i < 6; i++) k.rod(V(c.x, c.y, 0), V(c.x + r * Math.cos(t + i * Math.PI / 3), c.y + r * Math.sin(t + i * Math.PI / 3), 0), 0.003, 0xb9a27a);
    k.rod(V(c.x - r - 0.12, c.y, 0), V(c.x + r + 0.45, c.y, 0), 0.0025, 0x777777);
    k.ball(0.022, 0xc44832, P.x, P.y, P.z); k.rod(V(P.x, c.y, 0.03), P, 0.005, 0xb8862b); if (Math.abs(Math.sin(t)) > 0.25) k.label(V(P.x, (P.y + c.y) / 2, 0.03), 'sin t');
    if (!s.hide) { const e = V(P.x - r * Math.sin(t), P.y + r * Math.cos(t), 0.03); k.arrow(P, e, 0.006, 0x2f6fae);
      if (s.abl) { k.arrow(V(P.x, P.y, 0.05), V(P.x, P.y + r * Math.cos(t), 0.05), 0.006, 0x2e8a6e); k.rod(V(P.x, e.y, 0.04), e, 0.002, 0x9aa2a8); } }
  }
};

/* ---------- b^x and its ramp ---------- */
const modeE = {
  cam: [V(-0.15, 0.75, 1.75), V(0.0, 0.33, 0)], schem: L3('Graph, Tangente und Rampe', '图像、切线和坡道', 'Graph, tangent and ramp'),
  init: { b: 2, x: 1 },
  ctl: { b: { t: 'sl', min: 1.5, max: 3.5, step: 0.01, fmt: v => nz(v), label: L3('Basis b', '底数 b', 'Base b') }, x: { t: 'sl', min: -1, max: 2, step: 0.5, label: L3('Stelle x', '位置 x', 'Position x') } },
  see: s => [`b:${s.b}:${s.x}`],
  ro(s) { const y = s.b ** s.x, l = Math.log(s.b); return `f(x) = ${nz(s.b)}ˣ · ${fill(L3('Höhe {y} · Steigung {m} · Steigung : Höhe = {q} · Grundlänge der Rampe {g}', '高度 {y} · 斜率 {m} · 斜率 : 高度 = {q} · 坡道底边长 {g}', 'height {y} · slope {m} · slope : height = {q} · base of the ramp {g}'), { y: nz(y, 3), m: nz(y * l, 3), q: nz(l, 3), g: nz(1 / l, 3) })}`; },
  draw(s, g) {
    const f = x => s.b ** x, y = f(s.x), l = Math.log(s.b), A = g.axes({ x0: -3.5, x1: 2.2, y0: 0, y1: 12.5, xs: [-3, -2, -1, 0, 1, 2], ys: [0, 2, 4, 6, 8, 10, 12] });
    A.fn(f, COL.gold, 2.2); if (!s.hide) { A.area(x => y + y * l * (x - s.x), () => 0, s.x - 1 / l, s.x, 'fill:#2e8a6e;opacity:.35'); A.seg(s.x - 1 / l, 0, s.x, y, `stroke:${COL.green};stroke-width:1.8`); }
    A.seg(s.x, 0, s.x, y, `stroke:${COL.red};stroke-width:1.4`); A.dot(s.x, y, COL.red, 3.6);
  },
  build(s, k) {
    const KX = 0.24, KY = 0.062, P = (x, y, z = 0) => V((x + 0.6) * KX, 0.03 + y * KY, z), f = x => s.b ** x, y = f(s.x), l = Math.log(s.b);
    k.box(1.5, 0.02, 0.42, 0x8a6a48, 0, 0.01, 0);
    for (let x = -3; x <= 2; x++) { k.box(0.003, 0.002, 0.36, 0xe6d3a8, P(x, 0).x, 0.021, 0); k.label(P(x, 0, 0.2).setY(0.0), nz(x)); }
    k.slab(f, () => 0, -3.5, 2.1, P, -0.12, -0.09, k.glass(0xd8b36a, 0.5)); const p = []; for (let i = 0; i <= 100; i++) { const x = -3.5 + 5.6 * i / 100; p.push(P(x, f(x), -0.085)); } k.tube(p, 0.006, 0xb8862b);
    k.box(0.02, y * KY, 0.12, 0xc44832, P(s.x, 0).x + 0.01, 0.03 + y * KY / 2, 0);
    if (!s.hide) { k.slab(x => y + y * l * (x - s.x), () => 0, s.x - 1 / l, s.x, P, -0.05, 0.05, 0x2e8a6e, 2); k.rod(P(s.x - 1 / l, 0, 0.09).setY(0.028), P(s.x, 0, 0.09).setY(0.028), 0.005, 0x2f6fae); k.label(P(s.x - 0.5 / l, 0, 0.11), nz(1 / l, 2)); }
    k.ball(0.014, 0xc44832, ...P(s.x, y, 0).toArray());
  }
};

/* ---------- Newton ---------- */
const modeNewton = {
  cam: [V(0.1, 0.8, 1.75), V(0, 0.32, 0)], schem: L3('Tangenten bis zur x-Achse', '切线画到 x 轴', 'Tangents down to the x-axis'),
  init: { fn: 'quad', x0: 3, n: 0 },
  ctl: {
    fn: { t: 'seg', label: L3('Funktion', '函数', 'Function'), opts: [['quad', 'x² − 2'], ['kub', 'x³ − 2x + 2']] },
    x0: { t: 'sl', min: -3, max: 3, step: 0.5, label: L3('Startwert x₀', '初始值 x₀', 'Starting value x₀') },
    n: { t: 'sl', min: 0, max: 6, step: 1, label: L3('Anzahl der Schritte', '步数', 'Number of steps') }
  },
  see: s => [`${s.fn[0]}:${s.x0}:${s.n}`],
  ro(s) {
    const q = newtonSeq(s.fn, s.x0, s.n), i = q.length - 1, SUB = '₀₁₂₃₄₅₆', f = newtonF[s.fn][0];
    if (i < s.n) return `x${SUB[i]} = ${sg(q[i], 5)} · ` + T(L3('Hier ist die Tangente waagerecht: Sie trifft die x-Achse nie.', '这里的切线是水平的：它永远不与 x 轴相交。', 'Here the tangent is horizontal: it never meets the x-axis.'));
    return q.map((x, j) => `x${SUB[j]} = ${sg(x, j ? 5 : 1)}`).join(' · ') + ` · f(x${SUB[i]}) = ${sg(f(q[i]), 5)}`;
  },
  draw(s, g) {
    const [f] = newtonF[s.fn], A = g.axes({ x0: -3.2, x1: 3.2, y0: -4, y1: 8, xs: [-3, -2, -1, 0, 1, 2, 3], ys: [-4, -2, 0, 2, 4, 6, 8] }), q = newtonSeq(s.fn, s.x0, s.n);
    A.fn(f, COL.gold, 2.2);
    q.forEach((x, i) => { const y = Math.max(-4, Math.min(8, f(x))); A.seg(x, 0, x, y, 'stroke:var(--muted);stroke-width:.8;stroke-dasharray:2 2'); A.dot(x, f(x), COL.red, 2.8); if (i < q.length - 1) { const x1 = q[i + 1], t = f(x) === y ? 0 : (f(x) - y) / f(x); A.seg(x + (x1 - x) * t, y, x1, 0, `stroke:${COL.blue};stroke-width:1.3`); } });
    A.dot(q[q.length - 1], 0, COL.green, 3.4);
  },
  build(s, k) {
    const KX = 0.2, KY = 0.05, P = (x, y, z = 0) => V(x * KX, 0.27 + y * KY, z), [f, d] = newtonF[s.fn], cl = y => Math.max(-4.4, Math.min(8, y)), q = newtonSeq(s.fn, s.x0, s.n);
    k.box(1.45, 0.02, 0.3, 0x8a6a48, 0, 0.01, 0); [-0.68, 0.68].forEach(x => k.box(0.02, 0.27, 0.02, 0x9aa2a8, x, 0.135, -0.03));
    k.box(1.4, 0.006, 0.12, k.glass(0x7fb6d6, 0.45), 0, 0.27, 0); for (let x = -3; x <= 3; x++) { k.box(0.003, 0.012, 0.12, 0x3a3a3a, x * KX, 0.27, 0); }
    [-3, 0, 3].forEach(x => k.label(P(x, 0, 0.09).setY(0.22), nz(x)));
    let cur = []; for (let i = 0; i <= 200; i++) { const x = -3.2 + 6.4 * i / 200, y = f(x); if (y >= -4.4 && y <= 8) cur.push(P(x, y)); else if (cur.length) { k.tube(cur, 0.006, 0xb8862b); cur = []; } } if (cur.length) k.tube(cur, 0.006, 0xb8862b);
    q.forEach((x, i) => { const y = cl(f(x)); if (Math.abs(x) > 3.4) return; if (Math.abs(f(x)) <= 8) k.ball(0.013, 0xc44832, ...P(x, y, 0.012).toArray()); k.rod(P(x, 0, 0.012), P(x, y, 0.012), 0.002, 0x9aa2a8);
      if (i < q.length - 1) { const xs = x + (y - f(x)) / d(x); k.rod(P(xs, y, 0.014), P(Math.max(-3.4, Math.min(3.4, q[i + 1])), 0, 0.014), 0.004, 0x2f6fae); } });
    const e = q[q.length - 1]; if (Math.abs(e) <= 3.4) { k.ball(0.016, 0x2e8a6e, ...P(e, 0, 0.03).toArray()); k.label(P(e, 0, 0.05), 'x' + '₀₁₂₃₄₅₆'[q.length - 1]); }
  }
};

window.Sims = window.Sims || {};
window.Sims.regel3d = makeSim({ bahn: modeBahn, wuerfel: modeWuerfel, rechteck: modeRechteck, kette: modeKette, sinus: modeSinus, efkt: modeE, newton: modeNewton });
