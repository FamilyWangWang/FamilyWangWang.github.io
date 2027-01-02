/* Midpoints of a quadrilateral – lesson MK-B26, built on mathe/idee/sims/kit3d.js (ES module).
   keys P (four corners [x, y] on a 9 × 7 peg board, A B C D in this order), akt (chosen corner 0 … 3, -1 none), h 0 … 5 (corner C lifted), diag (show the diagonals)
   Tap a corner, then a peg. Inner figure = quadrilateral of the midpoints.
   seen 'i:<kind>' (kind p parallelogram | r rectangle | o rhombus | q square; only for h = 0) · 'dell' (dented outer figure, h = 0) · 'h:<h>'. Registers window.Sims.mitten3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../idee/sims/kit3d.js';
const NA = 'ABCD', W = 9, H = 7, START = [[0, 1], [7, 0], [8, 5], [2, 6]], mit = (p, q) => p.map((x, i) => (x + q[i]) / 2);
const raum = s => s.P.map(([x, y], i) => [x, y, i === 2 ? s.h * 0.8 : 0]), M = s => { const E = raum(s); return E.map((e, i) => mit(e, E[(i + 1) % 4])); };
const diff = (p, q) => q.map((x, i) => x - p[i]), dot = (a, b) => a.reduce((n, x, i) => n + x * b[i], 0), len = a => Math.sqrt(dot(a, a));
const kreuz = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
const schnitt = (a, b, c, d) => kreuz(a, b, c) * kreuz(a, b, d) < 0 && kreuz(c, d, a) * kreuz(c, d, b) < 0, ueber = P => schnitt(P[0], P[1], P[2], P[3]) || schnitt(P[1], P[2], P[3], P[0]);
const fl2 = P => P.reduce((n, p, i) => { const q = P[(i + 1) % 4]; return n + p[0] * q[1] - p[1] * q[0]; }, 0), ecken = P => P.map((p, i) => kreuz(p, P[(i + 1) % 4], P[(i + 2) % 4]));
const dell = P => { const e = ecken(P); return !ueber(P) && e.every(x => x !== 0) && e.some(x => x > 0) && e.some(x => x < 0); };
const daten = s => { const E = raum(s), d = diff(E[0], E[2]), e = diff(E[1], E[3]), senk = Math.abs(dot(d, e)) < 1e-9, gleich = Math.abs(len(d) - len(e)) < 1e-9, platt = s.h === 0 && Math.abs(d[0] * e[1] - d[1] * e[0]) < 1e-9; return { d, e, senk, gleich, platt, art: platt ? '-' : senk && gleich ? 'q' : senk ? 'r' : gleich ? 'o' : 'p' }; };
const ART = { p: L3('ein Parallelogramm', '平行四边形', 'a parallelogram'), r: L3('ein Rechteck', '长方形', 'a rectangle'), o: L3('eine Raute', '菱形', 'a rhombus'), q: L3('ein Quadrat', '正方形', 'a square'), '-': L3('platt gedrückt, weil die Diagonalen parallel sind', '压扁了，因为两条对角线平行', 'squashed flat because the diagonals are parallel') };
const waehle = i => s => { s.akt = s.akt === i ? -1 : i; }, setze = (x, y) => s => { const j = s.P.findIndex(p => p[0] === x && p[1] === y); if (j >= 0) return waehle(j)(s); if (s.akt < 0) return; s.P = s.P.map((p, i) => (i === s.akt ? [x, y] : p)); };
const modell = {
  cam: [V(0.1, 1.9, 1.75), V(0, 0.12, -0.02)], schem: L3('Plan: außen das Viereck, innen die Mitten', '平面图：外面是四边形，里面是中点', 'Plan: the quadrilateral outside, the midpoints inside'), hint: L3('Ecke antippen, dann einen Stift', '点一个顶点，再点一个钉子', 'Tap a corner, then a peg'),
  init: { P: START, akt: -1, h: 0, diag: false }, act: { neu(s) { s.P = START; s.akt = -1; s.h = 0; } }, reset(s) { s.P = START; s.akt = -1; s.h = 0; },
  ctl: { h: { t: 'sl', min: 0, max: 5, step: 1, label: L3('Ecke C anheben', '抬起顶点 C', 'Lift corner C') }, diag: { t: 'tog', label: L3('Diagonalen zeigen', '显示对角线', 'show the diagonals') }, neu: { t: 'btn', label: L3('zurücksetzen', '恢复', 'start again') } },
  see(s) { if (s.hide) return []; const d = daten(s); return [!s.h && d.art !== '-' && !ueber(s.P) && 'i:' + d.art, !s.h && dell(s.P) && 'dell', 'h:' + s.h].filter(Boolean); },
  ro(s) {
    const d = daten(s), A = fl2(s.P) / 2, t = [fill(L3('Innen: {a}', '里面：{a}', 'Inside: {a}'), { a: T(ART[d.art]) })];
    t.push(fill(L3('Diagonalen {x} und {y}, {s}', '对角线 {x} 和 {y}，{s}', 'diagonals {x} and {y}, {s}'), { x: nz(len(d.d), 2), y: nz(len(d.e), 2), s: T(d.senk ? L3('senkrecht zueinander', '互相垂直', 'at right angles') : L3('nicht senkrecht', '不垂直', 'not at right angles')) }));
    if (!s.h && !ueber(s.P)) t.push(fill(L3('Fläche außen {a}, innen {b}', '外面积 {a}，内面积 {b}', 'area outside {a}, inside {b}'), { a: nz(Math.abs(A), 2), b: nz(Math.abs(A) / 2, 2) })); if (s.h) t.push(T(L3('Das Viereck ist nicht mehr eben', '四边形已不在一个平面内', 'The quadrilateral is no longer flat'))); return t.join(' · ');
  },
  draw(s, g) {
    const X = ([x, y]) => [70 + x * 25, 15 + y * 25]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = g.s.el('circle', { cx: X([x, y])[0], cy: X([x, y])[1], r: 9, style: 'fill:transparent' }); g.dot(...X([x, y]), 'var(--muted)', 1.6); g.tap(c, setze(x, y), `${x + 1} ${y + 1}`); }
    g.poly(s.P.map(X), 'fill:var(--accent, #2f6fae);fill-opacity:.12;stroke:var(--text);stroke-width:2;pointer-events:none');
    if (s.diag && !s.hide) { g.line(...X(s.P[0]), ...X(s.P[2]), `stroke:${COL.green};stroke-width:1.8;stroke-dasharray:5 4`); g.line(...X(s.P[1]), ...X(s.P[3]), `stroke:${COL.violet};stroke-width:1.8;stroke-dasharray:5 4`); }
    if (!s.hide) { const m = M(s); g.poly(m.map(X), `fill:${COL.gold};fill-opacity:.35;stroke:${COL.gold};stroke-width:2.4;pointer-events:none`); m.forEach(p => g.dot(...X(p), COL.red, 4)); }
    s.P.forEach((p, i) => { const [x, y] = X(p), c = g.s.el('circle', { cx: x, cy: y, r: 10, style: `fill:${i === s.akt ? COL.gold : '#f4f1ea'};stroke:${COL.blue};stroke-width:2.5` }); g.tap(c, waehle(i), NA[i]); const t = g.tx(x, y + 4, NA[i], 11, 'middle', '#22262b', 700); t.style.pointerEvents = 'none'; });
  },
  build(s, k) {
    const q = 0.19, X = ([x, y, z = 0], d = 0) => V((x - 4) * q, 0.13 + z * q + d, (y - 3) * q); k.box(W * q + 0.1, 0.05, H * q + 0.1, 0xd9cfbd, 0, 0, 0);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = X([x, y]); k.tap(k.cyl(0.014, 0.1, 0x9c8f78, p.x, 0.07, p.z, 10), setze(x, y)); const f = k.box(q * 0.94, 0.012, q * 0.94, 0xe6ddca, p.x, 0.03, p.z); k.tap(f, setze(x, y)); }
    const E = raum(s), m = M(s); E.forEach((e, i) => { k.rod(X(e), X(E[(i + 1) % 4]), 0.014, 0x2f6fae); k.tap(k.ball(i === s.akt ? 0.055 : 0.044, i === s.akt ? 0xf2c230 : 0xf4f1ea, ...X(e).toArray()), waehle(i)); k.label(X(e, 0.03), NA[i]); }); if (s.h) k.rod(V(X(E[2]).x, 0.03, X(E[2]).z), X(E[2]), 0.01, 0x8a8f94);
    if (s.diag && !s.hide) { k.rod(X(E[0], -0.01), X(E[2], -0.01), 0.007, 0x2e8a6e); k.rod(X(E[1], -0.01), X(E[3], -0.01), 0.007, 0x7a4fa3); }
    if (!s.hide) { const p = m.map(e => X(e, 0.012)); p.forEach((a, i) => { k.rod(a, p[(i + 1) % 4], 0.011, 0xe0a030); k.ball(0.024, 0xc44832, a.x, a.y, a.z); }); const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute([0, 1, 2, 0, 2, 3].flatMap(i => p[i].toArray()), 3)); G.computeVertexNormals(); k.add(G, k.glass(0xe0a030, 0.4), 0, 0, 0); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.mitten3d = makeSim({ modell });
