/* Analysis – integral lessons A-D32 to A-D35, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'tank'   A-D32 water tank: rate r(t) = 4 − t (r: 0) or (6t − t²)/3 (r: 1), start content B0; keys t 0–6, r, b0
            content B(t) = B0 + ∫₀ᵗ r. seen 't<r>:<t>:<b0>'
   'stamm'  A-D33 antiderivatives F(x) = x³/12 − x²/2 + C of f(x) = x²/4 − x as parallel wires: keys c 3–6, x 0–6, alle (show the family)
            seen 'c:<c>:<x>' 'alle'
   'zwei'   A-D34 area between f(x) = 4x − x² + v and g(x) = x + v: keys b 0–4 (0.5), v −3…2; seen 'b:<b>:<v>'
   'mittel' A-D35 sand with the profile f(x) = (x² − 6x + 12)/3 on 0…6: keys m 1–4 (0.25, height of the levelling board), glatt; seen 'm:<m>' 'glatt'
   Registers window.Sims.integral3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../idee/sims/kit3d.js';

/* ---------- maths ---------- */
export const rate = [t => 4 - t, t => (6 * t - t * t) / 3], menge = [t => 4 * t - t * t / 2, t => t * t - t ** 3 / 9];
export const sf = x => x * x / 4 - x, SF = (x, c) => x ** 3 / 12 - x * x / 2 + c;
export const zf = x => 4 * x - x * x, zg = x => x, zI = b => 1.5 * b * b - b ** 3 / 3, zA = b => (b <= 3 ? zI(b) : 9 - zI(b));
export const mf = x => (x * x - 6 * x + 12) / 3;

/* ---------- water tank ---------- */
const TS = 0.055;
const modeTank = {
  cam: [V(0.95, 0.85, 1.75), V(0, 0.42, 0)], schem: L3('Zuflussrate und Wassermenge', '流入速度与水量', 'Inflow rate and amount of water'),
  init: { t: 0, r: 0, b0: 0 },
  ctl: {
    t: { t: 'sl', min: 0, max: 6, step: 0.5, fmt: v => nz(v, 1) + ' min', label: L3('Zeit t', '时间 t', 'Time t') },
    b0: { t: 'seg', label: L3('Anfangsmenge B₀', '初始水量 B₀', 'Initial amount B₀'), opts: [[0, '0 L'], [2, '2 L'], [4, '4 L']] },
    r: { t: 'seg', label: L3('Zuflussrate', '流入速度', 'Inflow rate'), opts: [[0, 'r(t) = 4 − t'], [1, 'r(t) = (6t − t²)/3']] }
  },
  see: s => [`t${s.r}:${s.t}:${s.b0}`],
  ro(s) { const r = rate[s.r](s.t), m = menge[s.r](s.t); return fill(L3('t = {t} min · Rate {r} L/min · dazugekommen {m} L · im Tank {b} L', 't = {t} min · 流速 {r} L/min · 增加了 {m} L · 水箱中 {b} L', 't = {t} min · rate {r} L/min · added {m} L · in the tank {b} L'), { t: nz(s.t, 1), r: sg(r, 2), m: sg(m, 2), b: sg(m + s.b0, 2) }); },
  draw(s, g) {
    const f = rate[s.r], F = t => menge[s.r](t) + s.b0, top = 14;
    const A = g.axes({ x0: 0, x1: 6, y0: -2, y1: 4.2, xs: [0, 1, 2, 3, 4, 5, 6], ys: [-2, 0, 2, 4], b: s.hide ? 164 : 86, t: 10, xl: 't', yl: T(L3('Rate r', '流速 r', 'rate r')) });
    if (!s.hide) { A.area(f, () => 0, 0, Math.min(s.t, s.r ? 6 : 4), 'fill:#2f6fae;opacity:.35'); if (!s.r && s.t > 4) A.area(f, () => 0, 4, s.t, 'fill:#c44832;opacity:.35'); }
    A.fn(f, COL.blue, 2); A.dot(s.t, f(s.t), COL.blue);
    if (s.hide) return;
    const C = g.axes({ x0: 0, x1: 6, y0: 0, y1: top, xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 4, 8, 12], t: 102, b: 166, xl: '', yl: T(L3('Menge B', '水量 B', 'amount B')) });
    C.fn(F, COL.green, 1.2, 0, 6, '3 3'); C.fn(F, COL.green, 2.4, 0, s.t); C.dot(s.t, F(s.t), COL.green); C.tan(s.t, F(s.t), f(s.t), 1.1, COL.red);
  },
  build(s, k) {
    const f = rate[s.r](s.t), b = s.hide ? s.b0 : menge[s.r](s.t) + s.b0, w = 0.42, H = 14 * TS, y0 = 0.05;
    k.box(1.1, 0.02, 0.62, 0x9b7a53, 0, 0.01, 0); k.box(w + 0.05, 0.03, w + 0.05, 0x7d858a, 0, 0.035, 0);
    if (b > 0.01) k.box(w - 0.012, b * TS, w - 0.012, k.mat(0x2f7fc4, { transparent: true, opacity: 0.72 }), 0, y0 + b * TS / 2, 0);
    [[0, w / 2], [0, -w / 2]].forEach(([x, z]) => k.add(new THREE.BoxGeometry(w, H, 0.008), k.glass(0xbfe0ee, 0.22), x, y0 + H / 2, z)); [w / 2, -w / 2].forEach(x => k.add(new THREE.BoxGeometry(0.008, H, w), k.glass(0xbfe0ee, 0.22), x, y0 + H / 2, 0));
    for (let i = 0; i <= 14; i += 2) { k.box(i % 4 ? 0.03 : 0.05, 0.004, 0.006, 0x26323a, -w / 2 + (i % 4 ? 0.015 : 0.025), y0 + i * TS, w / 2 + 0.008); if (i % 4 === 0) k.label(V(-w / 2 - 0.05, y0 + i * TS - 0.03, w / 2), i + ' L'); }
    /* inlet above, outlet pump at the side; the jet is as thick as the rate */
    const top = y0 + H + 0.12; k.cyl(0.018, top, 0x8a9298, -0.42, top / 2, -0.1); k.rod(V(-0.42, top, -0.1), V(-0.06, top, -0.1), 0.018, k.mat(0x8a9298)); k.cyl(0.022, 0.05, 0x8a9298, -0.06, top - 0.02, -0.1);
    k.rod(V(w / 2, y0 + 0.03, 0.08), V(0.47, y0 + 0.03, 0.08), 0.018, k.mat(0x8a9298)); k.ball(0.035, 0xc44832, 0.33, y0 + 0.03, 0.08);
    if (s.hide) return;
    const jr = 0.004 + 0.0045 * Math.abs(f), water = k.mat(0x2f7fc4, { transparent: true, opacity: 0.8 });
    if (f > 0.01) { const yb = y0 + b * TS; k.cyl(jr, top - 0.045 - yb, water, -0.06, (top - 0.045 + yb) / 2, -0.1); k.label(V(-0.06, top + 0.01, -0.1), '+' + nz(f, 2) + ' L/min'); }
    else if (f < -0.01) { k.tube([V(0.47, y0 + 0.03, 0.08), V(0.51, y0 + 0.015, 0.08), V(0.53, 0.025, 0.08)], jr, water); k.label(V(0.42, y0 + 0.06, 0.08), nz(f, 2).replace('-', '−') + ' L/min'); }
  }
};

/* ---------- family of antiderivatives ---------- */
const SX = 0.16, SY = 0.09, sP = (x, y, z) => V((x - 3) * SX, 0.04 + y * SY, z), CS = [3, 4, 5, 6];
const modeStamm = {
  cam: [V(0.55, 0.75, 1.7), V(0, 0.25, 0)], schem: L3('F oben, f = F′ unten', '上：F，下：f = F′', 'F above, f = F′ below'),
  init: { c: 3, x: 1, alle: false },
  ctl: {
    x: { t: 'sl', min: 0, max: 6, step: 0.5, label: L3('Stelle x', '位置 x', 'Position x') },
    c: { t: 'sl', min: 3, max: 6, step: 1, label: L3('Konstante C', '常数 C', 'Constant C') },
    alle: { t: 'tog', label: L3('alle vier Drähte zeigen', '显示四条线', 'Show all four wires') }
  },
  see: s => [`c:${s.c}:${s.x}`, ...(s.alle ? ['alle'] : [])],
  ro: s => `x = ${nz(s.x)} · C = ${s.c} · F(x) = ${sg(SF(s.x, s.c), 2)} · F′(x) = f(x) = ${sg(sf(s.x), 2)}`,
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 6, y0: 0, y1: 6.5, xs: [], ys: [0, 2, 4, 6], t: 10, b: 96, xl: '', yl: 'F' });
    if (s.alle) CS.forEach(c => A.fn(x => SF(x, c), COL.grey, 1.2)); A.fn(x => SF(x, s.c), COL.gold, 2.4);
    const C = g.axes({ x0: 0, x1: 6, y0: -1.2, y1: 3.2, xs: [0, 1, 2, 3, 4, 5, 6], ys: [-1, 0, 1, 2, 3], t: 110, b: 166, yl: s.hide ? '' : 'f' });
    g.line(A.X(s.x), 10, A.X(s.x), s.hide ? 96 : 166, 'stroke:var(--muted);stroke-dasharray:2 3;stroke-width:.8');
    if (s.hide) { g.tx(180, 142, '?', 18, 'middle', 'var(--muted)', 600); A.dot(s.x, SF(s.x, s.c), COL.red); return; }
    A.tan(s.x, SF(s.x, s.c), sf(s.x), 1.4, COL.green); A.dot(s.x, SF(s.x, s.c), COL.red); C.fn(sf, COL.green, 2.2); C.dot(s.x, sf(s.x), COL.red);
  },
  build(s, k) {
    k.box(1.12, 0.02, 0.6, 0x9b7a53, 0, 0.01, 0);
    CS.forEach((c, i) => {
      const z = -0.21 + i * 0.14, on = c === s.c; if (!on && !s.alle) return;
      const pts = []; for (let j = 0; j <= 48; j++) { const x = j / 8; pts.push(sP(x, SF(x, c), z)); }
      k.tube(pts, on ? 0.011 : 0.007, k.mat(on ? 0xd8a23a : 0xa9adb0, { metalness: 0.4 })); [0, 6].forEach(x => k.rod(sP(x, 0, z).setY(0.02), sP(x, SF(x, c), z), 0.006, k.mat(0x8a9298)));
      k.label(sP(6.25, SF(6, c), z), 'C = ' + c);
      const p = sP(s.x, SF(s.x, c), z); k.ball(on ? 0.02 : 0.013, 0xc44832, p.x, p.y, p.z);
      if (!s.hide) { const m = sf(s.x) * SY / SX, d = 0.13 / Math.hypot(1, m); k.rod(V(p.x - d, p.y - m * d, z), V(p.x + d, p.y + m * d, z), 0.007, k.mat(0x2e8a6e)); }
    });
  }
};

/* ---------- area between two graphs ---------- */
const ZX = 0.24, ZY = 0.1, ZB = 0.36, zP = (x, y, z = 0) => V((x - 2) * ZX, ZB + y * ZY, z);
const modeZwei = {
  cam: [V(0.3, 0.72, 1.85), V(0, 0.42, 0)], schem: L3('Fläche zwischen f und g', 'f 与 g 之间的面积', 'Area between f and g'),
  init: { b: 0, v: 0 },
  ctl: {
    b: { t: 'sl', min: 0, max: 4, step: 0.5, label: L3('rechte Grenze b', '右端点 b', 'Right boundary b') },
    v: { t: 'sl', min: -3, max: 2, step: 1, label: L3('beide Graphen verschieben um', '两个图像一起平移', 'Shift both graphs by') }
  },
  see: s => [`b:${s.b}:${s.v}`],
  ro: s => fill(L3('b = {b} · Integral von f − g: {i} · Fläche: {a}', 'b = {b} · f − g 的积分：{i} · 面积：{a}', 'b = {b} · integral of f − g: {i} · area: {a}'), { b: nz(s.b), i: sg(zI(s.b), 2), a: sg(zA(s.b), 2) }),
  draw(s, g) {
    const f = x => zf(x) + s.v, h = x => zg(x) + s.v, A = g.axes({ x0: 0, x1: 4, y0: -3, y1: 6.4, xs: [0, 1, 2, 3, 4], ys: [-2, 0, 2, 4, 6] });
    A.area(f, h, 0, Math.min(3, s.b), 'fill:#2e8a6e;opacity:.35'); A.area(h, f, 3, s.b, 'fill:#c44832;opacity:.35');
    A.fn(f, COL.gold, 2.4); A.fn(h, COL.blue, 2.4); A.txt(1.5, f(1.5), 'f', COL.gold, 11, 'middle', -6, -6); A.txt(1, h(1), 'g', COL.blue, 11, 'start', 6, 12);
  },
  build(s, k) {
    const f = x => zf(x) + s.v, h = x => zg(x) + s.v, w = 0.16;
    k.box(1.3, 0.02, 0.5, 0x9b7a53, 0, 0.01, 0); k.box(1.16, 0.006, 0.36, k.glass(0x7fc4de, 0.4), 0, ZB, 0); [[-0.57, 0.17], [0.57, 0.17], [-0.57, -0.17], [0.57, -0.17]].forEach(([x, z]) => k.cyl(0.008, ZB, 0x8a9298, x, ZB / 2, z));
    const M = c => k.mat(c, { transparent: true, opacity: 0.82 });
    if (s.b > 0) k.slab(f, h, 0, Math.min(3, s.b), zP, -w / 2, w / 2, M(0x3fa07f)); if (s.b > 3) k.slab(h, f, 3, s.b, zP, -w / 2, w / 2, M(0xd0604a));
    [[f, 0xd8a23a, 'f'], [h, 0x2f6fae, 'g']].forEach(([q, c, n]) => { [-w / 2, w / 2].forEach(z => k.tube(Array.from({ length: 41 }, (_, i) => zP(i / 10, q(i / 10), z)), 0.008, k.mat(c))); k.label(zP(n === 'f' ? 1.2 : 1, q(n === 'f' ? 1.2 : 1) - (n === 'g' ? 0.9 : 0), w / 2), n); });
    [0, 1, 2, 3, 4].forEach(x => k.label(zP(x, -0.45, 0.2), String(x)));
  }
};

/* ---------- mean value: levelling sand ---------- */
const MX = 0.17, MY = 0.13, mP = (x, y, z = 0) => V((x - 3) * MX, 0.05 + y * MY, z);
const cut = m => { let a = 0; const n = 600; for (let i = 0; i < n; i++) a += Math.max(0, mf((i + 0.5) / n * 6) - m) * 6 / n; return a; }, gap = m => { let a = 0; const n = 600; for (let i = 0; i < n; i++) a += Math.max(0, m - mf((i + 0.5) / n * 6)) * 6 / n; return a; };
const modeMittel = {
  cam: [V(0.35, 0.72, 1.8), V(0, 0.28, 0)], schem: L3('Berge und Lücken', '凸起与缺口', 'Hills and gaps'),
  init: { m: 3, glatt: false },
  ctl: {
    m: { t: 'sl', min: 1, max: 4, step: 0.25, label: L3('Höhe m des Bretts', '木板的高度 m', 'Height m of the board'), vis: s => !s.glatt },
    glatt: { t: 'tog', label: L3('Sand glatt streichen', '把沙子抹平', 'Level the sand') }
  },
  see: s => [`m:${nz(s.m).replace(',', '.')}`, ...(s.glatt ? ['glatt'] : [])],
  ro: s => (s.glatt ? T(L3('Sandhöhe überall 2 dm · Querschnitt 6 · 2 = 12 dm²', '沙面高度处处为 2 dm · 截面积 6 · 2 = 12 dm²', 'Sand height 2 dm everywhere · cross-section 6 · 2 = 12 dm²')) : fill(L3('m = {m} dm · Sand über dem Brett: {a} dm² · Lücken darunter: {b} dm²', 'm = {m} dm · 木板以上的沙：{a} dm² · 以下的缺口：{b} dm²', 'm = {m} dm · sand above the board: {a} dm² · gaps below: {b} dm²'), { m: nz(s.m), a: sg(cut(s.m), 2), b: sg(gap(s.m), 2) })),
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 6, y0: 0, y1: 4.3, xs: [0, 1, 2, 3, 4, 5, 6], ys: [0, 1, 2, 3, 4] }), f = s.glatt ? () => 2 : mf;
    A.area(f, () => 0, 0, 6, 'fill:#d8b36a;opacity:.35');
    if (!s.hide && !s.glatt) { A.area(x => Math.max(s.m, mf(x)), () => s.m, 0, 6, 'fill:#c44832;opacity:.45'); A.area(() => s.m, x => Math.min(s.m, mf(x)), 0, 6, 'fill:#2f6fae;opacity:.4'); A.seg(0, s.m, 6, s.m, 'stroke:var(--text);stroke-width:1.6'); }
    A.fn(mf, COL.gold, 2.2, 0, 6, s.glatt ? '3 3' : ''); if (s.glatt) A.seg(0, 2, 6, 2, 'stroke:#b8862b;stroke-width:2.4');
  },
  build(s, k) {
    const f = s.glatt ? () => 2 : mf, w = 0.3, W = 6 * MX;
    k.box(W + 0.16, 0.025, w + 0.12, 0x9b7a53, 0, 0.0125, 0); k.box(W + 0.03, 0.02, w + 0.03, 0xb99668, 0, 0.037, 0);
    k.slab(f, () => 0, 0, 6, mP, -w / 2, w / 2, k.mat(0xc98a3c, { roughness: 1 }));
    [w / 2 + 0.008, -w / 2 - 0.008].forEach(z => k.add(new THREE.BoxGeometry(W + 0.03, 4.3 * MY, 0.006), k.glass(0xbfe0ee, z > 0 ? 0.08 : 0.18), 0, 0.05 + 2.15 * MY, z)); [-1, 1].forEach(q => k.add(new THREE.BoxGeometry(0.008, 4.3 * MY, w + 0.02), k.glass(0xbfe0ee, 0.25), q * (W / 2 + 0.008), 0.05 + 2.15 * MY, 0));
    [0, 1, 2, 3, 4].forEach(y => k.label(V(-W / 2 - 0.07, 0.05 + y * MY - 0.035, w / 2), String(y)));
    if (!s.hide && !s.glatt) k.add(new THREE.BoxGeometry(W - 0.01, 0.012, w + 0.06), k.mat(0x7a4fa3, { transparent: true, opacity: 0.55 }), 0, 0.05 + s.m * MY, 0);
  }
};

window.Sims = window.Sims || {};
window.Sims.integral3d = makeSim({ tank: modeTank, stamm: modeStamm, zwei: modeZwei, mittel: modeMittel });
