/* Measuring – lessons M-B16, M-C28, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'pendel'  M-B16 timing a pendulum (true period 1,42 s) by hand: keys m 1|10 (swings per measurement), falsch (one swing too many is counted, m = 10 only),
             messen (button, one more measurement, at most 20), cnt = number of measurements, tor (light gate shows the true value); seen 'n:<m>:<cnt>' 'f:<cnt>' 'tor'
   'gerade'  M-C28 best-fit line for a spring (x in cm, F in N, force meter not set to zero, one misread point): keys a 0.1…0.8 (0.02), b −0.4…0.8 (0.05), aus (leave out the outlier), abst (show the distances);
             seen 'aus' 'g:<a>:<b>'
   Registers window.Sims.messen3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';

/* ---------- pendulum and stopwatch ---------- */
export const TP = 1.42;
const ERR = [0.09, -0.06, -0.12, 0.05, 0.14, -0.03, -0.09, 0.11, 0.02, -0.14, 0.07, -0.05, 0.1, -0.1, -0.02, 0.06, 0.12, -0.08, 0.03, -0.11], ERR10 = [-0.08, 0.11, 0.04, -0.13, 0.06, 0.09, -0.05, -0.1, 0.12, 0.01, -0.07, 0.08, -0.03, 0.13, -0.11, 0.05, -0.06, 0.1, -0.12, 0.02];
export const messung = (s, i) => { const t = s.m === 1 ? TP + ERR[i] : (s.falsch ? 9 : 10) * TP + ERR10[i]; return { t: Math.round(t * 100) / 100, T: Math.round(t * 100) / 100 / s.m }; };
export const auswert = s => { const v = Array.from({ length: s.cnt }, (_, i) => messung(s, i).T); return { v, mean: v.reduce((a, b) => a + b, 0) / v.length, lo: Math.min(...v), hi: Math.max(...v) }; };
const zero = s => { s.cnt = 0; };
const modePendel = {
  cam: [V(0.35, 0.75, 1.75), V(0.05, 0.38, 0)], schem: L3('Alle Messwerte für eine Schwingung', '一次摆动时间的所有测量值', 'All measured values for one swing'),
  init: { m: 1, falsch: false, cnt: 0, tor: false },
  ctl: {
    messen: { t: 'btn', label: L3('Mit der Stoppuhr messen', '用秒表测量', 'Measure with the stopwatch') },
    m: { t: 'seg', label: L3('Schwingungen pro Messung', '每次测量的摆动次数', 'Swings per measurement'), opts: [[1, '1'], [10, '10']], on: s => { zero(s); if (s.m === 1) s.falsch = false; } },
    falsch: { t: 'tog', label: L3('Beim Loslassen schon „eins“ zählen', '放手时就数“一”', 'Count "one" already when letting go'), vis: s => s.m === 10, on: zero },
    tor: { t: 'tog', label: L3('Mit der Lichtschranke vergleichen', '与光电门比较', 'Compare with the light gate') }
  },
  act: { messen(s) { if (s.cnt < 20) s.cnt++; } },
  see: s => [...(s.cnt ? [s.falsch ? 'f:' + s.cnt : `n:${s.m}:${s.cnt}`] : []), ...(s.tor ? ['tor'] : [])],
  ro(s) {
    const tail = s.tor ? fill(L3(' · Lichtschranke: {t} s', ' · 光电门：{t} s', ' · light gate: {t} s'), { t: sg(TP, 2) }) : '';
    if (!s.cnt) return T(L3('Noch keine Messung', '还没有测量', 'No measurement yet')) + tail;
    const l = messung(s, s.cnt - 1), a = auswert(s), d = s.m === 1 ? 2 : 3;
    return fill(L3('Messung {i}: {t} s', '第 {i} 次：{t} s', 'measurement {i}: {t} s'), { i: s.cnt, t: sg(l.t, 2) }) + (s.m === 10 ? ' : 10 = ' + sg(l.T, 3) + ' s' : '') + (s.cnt > 1 ? fill(L3(' · Mittelwert {m} s · Werte von {a} bis {b} s', ' · 平均值 {m} s · 数值从 {a} 到 {b} s', ' · mean {m} s · values from {a} to {b} s'), { m: sg(a.mean, d), a: sg(a.lo, d), b: sg(a.hi, d) }) : '') + tail;
  },
  draw(s, g) {
    const A = g.axes({ x0: 1.2, x1: 1.64, y0: 0, y1: 8, xs: [1.2, 1.3, 1.4, 1.5, 1.6], ys: [], xl: 's' }); if (s.hide) return;
    const c = {}; for (let i = 0; i < s.cnt; i++) { const v = messung(s, i).T, q = Math.round(v / 0.011); c[q] = (c[q] || 0) + 1; A.dot(v, 0.75 * c[q], i === s.cnt - 1 ? COL.red : COL.blue, 3.4); }
    if (s.cnt > 1) { const m = auswert(s).mean; A.seg(m, 0, m, 7, 'stroke:#b8862b;stroke-width:2'); g.tx(A.X(m) - 4, 20, T(L3('Mittelwert', '平均值', 'mean')), 9, 'end', COL.gold, 700); }
    if (s.tor) { A.seg(TP, 0, TP, 7.6, 'stroke:#2e8a6e;stroke-width:1.6;stroke-dasharray:4 3'); g.tx(A.X(TP) + 5, 14, T(L3('Lichtschranke', '光电门', 'light gate')), 9, 'start', COL.green, 700); }
  },
  build(s, k) {
    k.box(0.5, 0.03, 0.3, 0x59636b, -0.25, 0.015, 0); k.cyl(0.014, 0.8, 0xaab4ba, -0.42, 0.42, -0.08); k.rod(V(-0.42, 0.78, -0.08), V(-0.12, 0.78, 0), 0.01, k.mat(0xaab4ba)); const O = V(-0.12, 0.78, 0), L = 0.5;
    const pos = a => V(O.x + L * Math.sin(a), O.y - L * Math.cos(a), 0), swing = [0.32, -0.2, 0.12, -0.32, 0.05][s.cnt % 5], P = pos(swing);
    const pts = []; for (let i = 0; i <= 20; i++) pts.push(pos(-0.34 + 0.68 * i / 20)); k.tube(pts, 0.0025, k.mat(0xb7bcbf)); k.rod(O, P, 0.0025, k.mat(0x26323a)); k.ball(0.042, k.mat(0xb8862b, { metalness: 0.5, roughness: 0.35 }), P.x, P.y, P.z);
    const c = k.cyl(0.13, 0.04, 0xdfe6ea, 0.42, 0.2, 0.1, 40); c.rotation.x = Math.PI / 2 - 0.25; k.cyl(0.02, 0.05, 0xc44832, 0.42, 0.35, 0.06); k.rod(V(0.42, 0.2, 0.08), V(0.42, 0.02, 0.02), 0.012, k.mat(0x59636b)); k.box(0.16, 0.02, 0.12, 0x59636b, 0.42, 0.01, 0.02);
    k.label(V(0.42, 0.17, 0.16), s.hide || !s.cnt ? '0,00 s'.replace(',', sg(0.5, 1)[1]) : sg(messung(s, s.cnt - 1).t, 2) + ' s');
    if (s.tor) { [-0.09, 0.09].forEach(z => k.box(0.03, 0.12, 0.02, 0x2f363b, -0.12, 0.27, z)); k.box(0.03, 0.02, 0.2, 0x2f363b, -0.12, 0.2, 0); k.rod(V(-0.12, 0.29, -0.09), V(-0.12, 0.29, 0.09), 0.002, k.mat(0xe03020)); k.cyl(0.01, 0.17, 0x59636b, -0.12, 0.11, 0); k.label(V(-0.12, 0.13, 0.12), T(L3('Lichtschranke', '光电门', 'light gate'))); }
    k.label(V(P.x, P.y - 0.1, 0.02), T(L3('Pendel', '摆', 'pendulum')));
  }
};

/* ---------- best-fit line ---------- */
export const PTS = [[1, 0.76], [2, 1.09], [3, 1.59], [4, 1.96], [5, 2.45], [6, 1.82], [7, 3.2], [8, 3.68]], AUS = 5;
export const used = s => PTS.filter((_, i) => !(s.aus && i === AUS));
export const mittel = s => { const u = used(s); return u.reduce((q, [x, y]) => q + Math.abs(y - s.a * x - s.b), 0) / u.length; };
const GX = x => (x - 4.5) * 0.14, GY = y => 0.06 + y * 0.17;
const modeGerade = {
  cam: [V(0.3, 0.75, 1.75), V(0, 0.36, 0)], schem: L3('Kraft F über der Dehnung x', '力 F 与伸长 x', 'Force F against extension x'),
  init: { a: 0.2, b: 0, aus: false, abst: true },
  ctl: {
    a: { t: 'sl', min: 0.1, max: 0.8, step: 0.02, fmt: v => sg(v, 2) + ' N/cm', label: L3('Steigung a', '斜率 a', 'Slope a') },
    b: { t: 'sl', min: -0.4, max: 0.8, step: 0.05, fmt: v => sg(v, 2) + ' N', label: L3('Achsenabschnitt b', '截距 b', 'Intercept b') },
    aus: { t: 'tog', label: L3('Ausreißer weglassen (und notieren!)', '舍去异常点（并记录下来！）', 'Leave out the outlier (and note it down!)') },
    abst: { t: 'tog', label: L3('Abstände zur Geraden zeigen', '显示到直线的距离', 'Show the distances to the line') }
  },
  see: s => [`g:${s.a}:${s.b}`, ...(s.aus ? ['aus'] : [])],
  ro: s => fill(L3('F = {a} N/cm · x {b} N · mittlerer Abstand der Punkte: {d} N', 'F = {a} N/cm · x {b} N · 各点的平均距离：{d} N', 'F = {a} N/cm · x {b} N · mean distance of the points: {d} N'), { a: sg(s.a, 2), b: (s.b < 0 ? '− ' : '+ ') + sg(Math.abs(s.b), 2), d: sg(mittel(s), 2) }),
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 9, y0: 0, y1: 4.5, xs: [0, 1, 2, 3, 4, 5, 6, 7, 8], ys: [0, 1, 2, 3, 4], xl: 'x in cm', yl: 'F in N' }), f = x => s.a * x + s.b;
    PTS.forEach(([x, y], i) => { const o = s.aus && i === AUS; if (!s.hide && s.abst && !o) A.seg(x, y, x, Math.max(0, Math.min(4.5, f(x))), 'stroke:#c44832;stroke-width:1.6'); A.dot(x, y, o ? COL.grey : COL.blue, 4); if (o) g.tx(A.X(x), A.Y(y) + 14, T(L3('weggelassen', '已舍去', 'left out')), 8); });
    if (!s.hide) { A.fn(f, COL.gold, 2.2); if (s.b >= 0) A.dot(0, s.b, COL.green, 3.5); }
  },
  build(s, k) {
    k.box(1.42, 0.03, 0.34, 0x59636b, 0, 0.015, 0); k.box(1.36, 0.82, 0.02, 0xe3e8ea, 0, 0.44, -0.06);
    for (let y = 0; y <= 4; y++) { k.box(1.3, 0.003, 0.004, 0xb7bfc4, 0, GY(y), -0.047); k.label(V(-0.74, GY(y) - 0.03, -0.04), y + ' N'); } for (let x = 0; x <= 9; x++) { k.box(0.003, 0.76, 0.004, 0xb7bfc4, GX(x), 0.44, -0.047); if (x % 2 === 0) k.label(V(GX(x), 0.0, 0.05), x + ' cm'); }
    const f = x => s.a * x + s.b;
    PTS.forEach(([x, y], i) => { const o = s.aus && i === AUS, z = 0.02; const p = k.cyl(0.008, 0.08, 0x8d979e, GX(x), GY(y), -0.01); p.rotation.x = Math.PI / 2; k.ball(0.022, o ? 0xb7bcbf : 0x2f6fae, GX(x), GY(y), z + 0.02); if (!s.hide && s.abst && !o) k.rod(V(GX(x), GY(y), z + 0.02), V(GX(x), GY(f(x)), z + 0.02), 0.005, k.mat(0xc44832)); });
    if (!s.hide) { let x0 = 0, x1 = 9; const lim = y => Math.max(-0.25, Math.min(4.55, y)); if (f(x1) > 4.55) x1 = (4.55 - s.b) / s.a; if (f(x0) < -0.25) x0 = (-0.25 - s.b) / s.a; k.rod(V(GX(x0), GY(lim(f(x0))), 0.04), V(GX(x1), GY(lim(f(x1))), 0.04), 0.008, k.mat(0xb8862b)); }
  }
};

window.Sims = window.Sims || {};
window.Sims.messen3d = makeSim({ pendel: modePendel, gerade: modeGerade });
