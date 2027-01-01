/* Seeing through circuits by symmetry: bridge and resistor cube – lesson E-C23, built on mathe/idee/sims/kit3d.js (ES module).
   model: ideal source 12 V; the network is solved exactly (node potentials). 'bruecke': four resistors of 10 Ω and a middle one; 'verh': upper branch 10 Ω and 20 Ω, lower branch 30 Ω and x, 10 Ω with an ideal ammeter in the middle;
   'wuerfel': 12 edges of 12 Ω each, current in and out at opposite corners of the cube (10 Ω), of a face (9 Ω) or of an edge (7 Ω).
   keys teil 'bruecke' (m 10 | 100 | 0 wire | -1 removed) | 'verh' (x 10 … 90 Ω) | 'wuerfel' (p 0 space diagonal, 1 face diagonal, 2 edge)
   seen 'm:<m>' · 'x:<x>' · 'p:<p>'. Registers window.Sims.symmetrie3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), UQ = 12;
/* potentials of n nodes: edges [a, b, R], node q at 12 V, node z at 0 V */
const loes = (n, E, q, z) => { const A = [...Array(n)].map(() => Array(n + 1).fill(0)); E.forEach(([a, b, R]) => { const g = 1 / R; A[a][a] += g; A[b][b] += g; A[a][b] -= g; A[b][a] -= g; }); [[q, UQ], [z, 0]].forEach(([i, u]) => { A[i].fill(0); A[i][i] = 1; A[i][n] = u; }); for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j; [A[i], A[p]] = [A[p], A[i]]; for (let j = 0; j < n; j++) if (j !== i) { const f = A[j][i] / A[i][i]; for (let k = i; k <= n; k++) A[j][k] -= f * A[i][k]; } } const u = A.map((r, i) => r[n] / r[i]); return { u, I: E.reduce((t, [a, b, R]) => t + (a === q ? (u[a] - u[b]) / R : b === q ? (u[b] - u[a]) / R : 0), 0) }; };
const wid = s => (s.teil === 'verh' ? [10, 20, 30, s.x, 10] : [10, 10, 10, 10, s.m]), EB = s => { const r = wid(s), e = [[0, 1, r[0]], [1, 3, r[1]], [0, 2, r[2]], [2, 3, r[3]]]; if (r[4] >= 0) e.push([1, 2, Math.max(r[4], 1e-6)]); return e; };
const br = s => { const l = loes(4, EB(s), 0, 3), R = wid(s)[4], d = Math.round((l.u[1] - l.u[2]) * 1e6) / 1e6; return { ...l, im: R > 0 ? d / R : 0 }; };
const KW = []; for (let a = 0; a < 8; a++) [1, 2, 4].forEach(b => { if (!(a & b)) KW.push([a, a | b, 12]); }); const ZIEL = [7, 3, 1], wf = s => loes(8, KW, 0, ZIEL[s.p]);
const ohm = m => (m === 0 ? T(L3('Draht', '导线', 'wire')) : m < 0 ? T(L3('leer', '空', 'empty')) : nz(m) + ' Ω'), farbe = u => new THREE.Color(0x2f6fae).lerp(new THREE.Color(0xd84315), u / UQ).getHex(), css = u => '#' + new THREE.Color(0x2f6fae).lerp(new THREE.Color(0xd84315), u / UQ).getHexString();
const modell = {
  cam: [V(0.25, 1.35, 1.95), V(0, 0.22, 0)], schem: s => (s.teil === 'wuerfel' ? L3('Ecken nach ihrer Spannung geordnet', '按电位排列的顶点', 'Corners sorted by their voltage') : L3('Schaltplan mit Spannungen gegen den Minuspol', '电路图与对负极的电压', 'Circuit diagram with voltages against the negative pole')), init: { teil: 'bruecke', m: 10, x: 30, p: 0 },
  ctl: {
    m: { t: 'seg', label: L3('In der Mitte', '中间', 'In the middle'), opts: [[10, '10 Ω'], [100, '100 Ω'], [0, L3('nur ein Draht', '只有导线', 'just a wire')], [-1, L3('nichts', '什么也没有', 'nothing')]], vis: w('bruecke') },
    x: { t: 'sl', min: 10, max: 90, step: 10, fmt: v => nz(v) + ' Ω', label: L3('Widerstand x', '电阻 x', 'Resistor x'), vis: w('verh') },
    p: { t: 'seg', label: L3('Anschluss an', '接在', 'Connected to'), opts: [[0, L3('Ecken quer durch den Würfel', '立方体对角的两顶点', 'opposite corners of the cube')], [1, L3('Ecken quer über eine Fläche', '一个面对角的两顶点', 'opposite corners of a face')], [2, L3('benachbarten Ecken', '相邻两顶点', 'neighbouring corners')]], vis: w('wuerfel') }
  },
  see: s => (s.hide ? [] : [s.teil === 'bruecke' ? 'm:' + s.m : s.teil === 'verh' ? 'x:' + s.x : 'p:' + s.p]),
  ro: s => { if (s.teil === 'wuerfel') { const l = wf(s); return fill(L3('Gesamtstrom {i} A, Gesamtwiderstand {r} Ω.', '总电流 {i} A，总电阻 {r} Ω。', 'Total current {i} A, total resistance {r} Ω.'), { i: nz(l.I, 2), r: nz(UQ / l.I, 1) }); } const l = br(s), f = { i: nz(Math.abs(l.im), 3), r: nz(UQ / l.I, 1) }; return fill(Math.abs(l.im) < 1e-4 ? L3('In der Mitte fließt kein Strom. Gesamtwiderstand {r} Ω.', '中间没有电流。总电阻 {r} Ω。', 'No current flows in the middle. Total resistance {r} Ω.') : l.im > 0 ? L3('In der Mitte fließen {i} A von oben nach unten. Gesamtwiderstand {r} Ω.', '中间有 {i} A 从上往下流。总电阻 {r} Ω。', '{i} A flow downwards in the middle. Total resistance {r} Ω.') : L3('In der Mitte fließen {i} A von unten nach oben. Gesamtwiderstand {r} Ω.', '中间有 {i} A 从下往上流。总电阻 {r} Ω。', '{i} A flow upwards in the middle. Total resistance {r} Ω.'), f); },
  draw(s, g) {
    const st = 'stroke:var(--text);stroke-width:1.6';
    if (s.teil === 'wuerfel') {
      if (s.hide) { g.tx(170, 100, '?', 34, 'middle', COL.red, 700); return; } const l = wf(s), X = u => 300 - u / UQ * 260, gr = {}; l.u.forEach((u, i) => { const key = nz(u, 2); (gr[key] = gr[key] || []).push(i); }); const pos = []; Object.values(gr).forEach(a => a.forEach((i, j) => { pos[i] = [X(l.u[i]), s.p === 2 ? (a.length > 1 ? (j ? 112 : 46) : i > 1 ? 138 : 79) : 82 + (j - (a.length - 1) / 2) * 40]; }));
      KW.forEach(([a, b]) => { const I = Math.abs(l.u[a] - l.u[b]) / 12, same = I < 1e-6; if (same) { const [x, y] = pos[a], [x2, y2] = pos[b]; g.path([[x, y], [x + 14, (y + y2) / 2], [x2, y2]], 'stroke:var(--muted);stroke-width:1;stroke-dasharray:3 3'); } else g.line(...pos[a], ...pos[b], `stroke:var(--text);stroke-width:${(0.8 + I * 5).toFixed(1)};opacity:0.55`); }); pos.forEach(([x, y], i) => g.dot(x, y, css(l.u[i]), 6));
      Object.values(gr).sort((a, b) => l.u[b[0]] - l.u[a[0]]).forEach((a, i, al) => g.tx(X(l.u[a[0]]), 158 + (al.length > 5 && (i === 2 || i === 3) ? 13 : 0), nz(l.u[a[0]], 1) + ' V', 10, 'middle', 'var(--text)', 600)); return;
    }
    const P = [[46, 88], [170, 30], [170, 146], [294, 88]], r = wid(s), l = br(s), EE = [[0, 1], [1, 3], [0, 2], [2, 3]], uns = s.hide;
    const wd = (a, b, R) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d, h = 17, q = 7; g.line(...a, ...b, st); g.poly([[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => [mx + i * h * ux - j * q * uy, my + i * h * uy + j * q * ux]), 'fill:var(--bg);' + st); return [mx, my]; };
    EE.forEach(([a, b], i) => { const [x, y] = wd(P[a], P[b], r[i]); g.tx(x + (i % 2 ? 14 : -14), y + (i < 2 ? -12 : 20), (s.teil === 'verh' && i === 3 ? 'x = ' : '') + nz(r[i]) + ' Ω', 11, i % 2 ? 'start' : 'end', 'var(--text)', 700); });
    if (r[4] > 0) wd(P[1], P[2], r[4]); else if (r[4] === 0) g.line(...P[1], ...P[2], st); g.tx(182, 84, ohm(r[4]), 11, 'start', 'var(--text)', 700); g.tx(182, 100, uns ? '? A' : nz(Math.abs(l.im), 3) + ' A', 11, 'start', COL.red, 700); if (!uns && Math.abs(l.im) > 1e-4) { const d = Math.sign(l.im); g.poly([[152, 88 - 7 * d], [162, 88 - 7 * d], [157, 88 + 6 * d]], `fill:${COL.red}`); }
    P.forEach(([x, y], i) => g.dot(x, y, uns && (i === 1 || i === 2) ? 'var(--muted)' : css(l.u[i]), 5)); g.tx(40, 74, '12 V', 11, 'middle', 'var(--text)', 700); g.tx(300, 74, '0 V', 11, 'middle', 'var(--text)', 700); g.tx(170, 20, uns ? '?' : nz(l.u[1], 1) + ' V', 11, 'middle', uns ? COL.red : 'var(--text)', 700); g.tx(170, 166, uns ? '?' : nz(l.u[2], 1) + ' V', 11, 'middle', uns ? COL.red : 'var(--text)', 700);
  },
  build(s, k) {
    k.box(2.2, 0.04, 1.3, 0xb98d5c, 0, -0.02, 0); const wd = (a, b, r, c) => { k.rod(a, b, 0.01, 0xb8722c); if (r) { const m = a.clone().lerp(b, 0.36), n = a.clone().lerp(b, 0.64); k.rod(m, n, r, c || 0xd8c08a); k.rod(a.clone().lerp(b, 0.44), a.clone().lerp(b, 0.47), r * 1.04, 0xc62828); k.rod(a.clone().lerp(b, 0.53), a.clone().lerp(b, 0.56), r * 1.04, 0x1e66b0); } };
    if (s.teil === 'wuerfel') {
      const l = wf(s), c = 0.6, Q = i => V((i & 1 ? 1 : -1) * c / 2, 0.08 + (i & 4 ? c : 0), (i & 2 ? -1 : 1) * c / 2), G = ZIEL[s.p]; KW.forEach(([a, b]) => wd(Q(a), Q(b), 0.024)); for (let i = 0; i < 8; i++) k.ball(0.036, s.hide && i && i !== G ? 0x8a8f94 : farbe(l.u[i]), Q(i).x, Q(i).y, Q(i).z);
      const a = Q(0), b = Q(G), e = V(0.85, 0.12, b.z < 0 ? -0.2 : 0.42); k.box(0.22, 0.14, 0.24, 0x37474f, -0.85, 0.07, 0.3); k.label(V(-0.85, 0.16, 0.3), '12 V'); k.tube([V(-0.74, 0.07, 0.3), V(-0.55, 0.06, 0.34), a], 0.012, 0xc62828); k.tube([b, b.clone().lerp(e, 0.5).add(V(0.05, 0.06, 0)), e, V(0.86, 0.05, 0.3), V(0.75, 0.03, 0.52), V(0, 0.02, 0.56), V(-0.75, 0.02, 0.5), V(-0.85, 0.05, 0.42)], 0.012, 0x222222); k.label(V(0.75, 0.62, 0), s.hide ? '? Ω' : nz(UQ / l.I, 1) + ' Ω'); return;
    }
    const l = br(s), r = wid(s), y = 0.06, P = [V(-0.62, y, 0), V(0, y, -0.42), V(0, y, 0.42), V(0.62, y, 0)], h = (i) => k.label(P[[0, 1, 0, 2][i]].clone().lerp(P[[1, 3, 2, 3][i]], 0.5).add(V(i % 2 ? 0.1 : -0.1, 0.05, i < 2 ? -0.05 : 0.05)), (s.teil === 'verh' && i === 3 ? 'x = ' : '') + nz(r[i]) + ' Ω');
    [[0, 1], [1, 3], [0, 2], [2, 3]].forEach(([a, b], i) => { wd(P[a], P[b], 0.035); h(i); }); if (r[4] >= 0) wd(P[1], P[2], r[4] > 0 ? 0.035 : 0, 0xa8c8e0); k.label(V(0.02, 0.12, 0), s.hide ? '? A' : nz(Math.abs(l.im), 3) + ' A'); P.forEach((p, i) => k.ball(0.035, s.hide && (i === 1 || i === 2) ? 0x8a8f94 : farbe(l.u[i]), p.x, p.y, p.z));
    k.box(0.2, 0.14, 0.24, 0x37474f, -0.95, 0.07, 0); k.label(V(-0.95, 0.16, 0), '12 V'); k.tube([V(-0.86, 0.07, 0), V(-0.75, 0.07, 0), P[0]], 0.012, 0xc62828); k.tube([P[3], V(0.85, 0.04, 0.1), V(0.75, 0.02, 0.56), V(0, 0.015, 0.58), V(-0.8, 0.02, 0.5), V(-0.93, 0.05, 0.12)], 0.012, 0x222222);
  }
};
window.Sims = window.Sims || {};
window.Sims.symmetrie3d = makeSim({ modell });
