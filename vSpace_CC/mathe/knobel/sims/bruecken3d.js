/* Bridges and one-stroke drawings – lesson MK-B07, built on mathe/idee/sims/kit3d.js (ES module).
   keys g 'haus' (house figure, 5 corners, 8 lines) | 'koenig' (Königsberg, 4 pieces of land, 7 bridges) | 'plus' (the same with one more bridge N–S)
        weg = walk as string: start corner, then line numbers, e.g. 'A03…'; grad = show the number of lines at each corner
   seen 'fertig:<g>' (every line once) · 'fest:<g>' (stuck before the end) · 'grad:<g>' · 'start:<g>:<corner>'. Registers window.Sims.bruecken3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
/* corners [x, z]; lines [from, to, bend] : bend = sideways shift of the middle */
const KP = { N: [0, -0.62], S: [0, 0.62], I: [-0.3, 0], O: [0.85, 0] }, KL = [['N', 'I', -0.2], ['N', 'I', 0.14], ['S', 'I', 0.2], ['S', 'I', -0.14], ['N', 'O', 0.1], ['S', 'O', -0.1], ['I', 'O', 0]];
const G = {
  haus: { P: { A: [-0.5, 0.5], B: [0.5, 0.5], C: [0.5, -0.3], D: [-0.5, -0.3], E: [0, -0.8] }, L: [['A', 'B', 0], ['B', 'C', 0], ['C', 'D', 0], ['D', 'A', 0], ['A', 'C', 0], ['B', 'D', 0], ['C', 'E', 0], ['D', 'E', 0]] },
  koenig: { P: KP, L: KL }, plus: { P: KP, L: [...KL, ['N', 'S', -1.05]] }
};
const grade = g => { const d = {}; G[g].L.forEach(([a, b]) => { d[a] = (d[a] || 0) + 1; d[b] = (d[b] || 0) + 1; }); return d; };
const lauf = s => { const L = G[s.g].L; if (!s.weg) return { p: null, u: [], ecken: [] }; let p = s.weg[0]; const u = [...s.weg.slice(1)].map(Number), e = [p]; u.forEach(i => { const [a, b] = L[i]; p = a === p ? b : a; e.push(p); }); return { p, u, ecken: e }; };
const fest = s => { const { p, u } = lauf(s), L = G[s.g].L; return !!p && u.length < L.length && !L.some(([a, b], i) => !u.includes(i) && (a === p || b === p)); };
const ueber = i => s => { const { p, u } = lauf(s), [a, b] = G[s.g].L[i]; if (!p || u.includes(i) || (a !== p && b !== p)) return; s.weg += i; };
const ecke = e => s => { const { p, u } = lauf(s), L = G[s.g].L; if (!p || !u.length) { if (!p || p === e || !L.some(([a, b]) => (a === p && b === e) || (b === p && a === e))) { s.weg = e; return; } } const i = L.findIndex(([a, b], j) => !u.includes(j) && ((a === p && b === e) || (b === p && a === e))); if (i >= 0) s.weg += i; };
const neu = s => { s.weg = ''; }, MITTE = ([a, b, q], P, t) => { const [x1, y1] = P[a], [x2, y2] = P[b], L = Math.hypot(x2 - x1, y2 - y1), h = 4 * t * (1 - t) * q; return [x1 + (x2 - x1) * t - (y2 - y1) / L * h, y1 + (y2 - y1) * t + (x2 - x1) / L * h]; };
const modell = {
  cam: [V(0.1, 2.05, 1.95), V(0, 0.05, -0.08)], schem: L3('Plan: Ecke antippen, dann Linien', '平面图：先点起点，再点线', 'Plan: tap a corner, then lines'), hint: L3('Ziehen: drehen · Start und Wege: antippen', '拖动：旋转 · 起点和路线：点击', 'Drag: rotate · start and ways: tap'),
  init: { g: 'haus', weg: '', grad: false }, act: { neu, zurueck: s => { s.weg = s.weg.slice(0, -1); } }, reset: neu,
  ctl: { g: { t: 'seg', label: L3('Figur', '图形', 'Figure'), opts: [['haus', L3('Haus', '小房子', 'house')], ['koenig', L3('7 Brücken', '7 座桥', '7 bridges')], ['plus', L3('8 Brücken', '8 座桥', '8 bridges')]], on: neu }, grad: { t: 'tog', label: L3('Linien an jeder Ecke zählen', '数每个点连着几条线', 'Count the lines at each corner') }, zurueck: { t: 'btn', label: L3('ein Schritt zurück', '退一步', 'one step back') }, neu: { t: 'btn', label: L3('von vorn', '重新开始', 'start again') } },
  see(s) { if (s.hide) return []; const { u } = lauf(s); return [s.grad && 'grad:' + s.g, u.length === G[s.g].L.length && 'fertig:' + s.g, u.length === G[s.g].L.length && `start:${s.g}:${s.weg[0]}`, fest(s) && 'fest:' + s.g].filter(Boolean); },
  ro(s) { const { p, u } = lauf(s), n = G[s.g].L.length; if (!p) return T(L3('Tippe an, wo du starten willst.', '点一下你想从哪里出发。', 'Tap where you want to start.')); return fill(u.length === n ? L3('Geschafft! Alle {n} Wege genau einmal.', '成功！{n} 条路各走一次。', 'Done! All {n} ways exactly once.') : fest(s) ? L3('Sackgasse: {u} von {n} Wegen benutzt, hier geht es nicht weiter.', '走不动了：走过 {u} 条，共 {n} 条。', 'Dead end: {u} of {n} ways used, no way on from here.') : L3('{u} von {n} Wegen benutzt. Du stehst bei {p}.', '已走 {u} 条，共 {n} 条。你在 {p}。', '{u} of {n} ways used. You are at {p}.'), { u: u.length, n, p }); },
  draw(s, g) {
    const { P, L } = G[s.g], { p, u } = lauf(s), X = s.g === 'haus' ? [170, 104, 95] : [165, 88, 108], W = ([x, y]) => [X[0] + x * X[2] * (s.g === 'haus' ? 1.25 : 1.1), X[1] + y * X[2]], d = grade(s.g);
    L.forEach((l, i) => { const pts = []; for (let t = 0; t <= 20; t++) pts.push(W(MITTE(l, P, t / 20))); const j = u.indexOf(i), e = g.path(pts, `stroke:${j >= 0 ? COL.gold : 'var(--muted)'};stroke-width:${j >= 0 ? 5 : 3}`), f = g.path(pts, 'stroke:transparent;stroke-width:15'); f.style.pointerEvents = 'stroke'; g.tap(f, ueber(i), l[0] + l[1]); if (j >= 0) { const m = W(MITTE(l, P, s.g === 'haus' && (i === 4 || i === 5) ? 0.3 : 0.5)); g.dot(m[0], m[1], 'var(--bg)', 8).style.pointerEvents = 'none'; g.tx(m[0], m[1] + 3.5, j + 1, 10, 'middle', COL.gold, 700).style.pointerEvents = 'none'; } });
    for (const e in P) { const [x, y] = W(P[e]), un = d[e] % 2, c = s.grad ? (un ? COL.red : COL.green) : e === p ? COL.blue : 'var(--text)', o = g.dot(x, y, c, 11); if (e === p) o.style.cssText += ';stroke:' + COL.gold + ';stroke-width:3'; g.tap(o, ecke(e), e); g.tx(x, y + 4, s.grad ? d[e] : e, 12, 'middle', 'var(--bg)', 700).style.pointerEvents = 'none'; }
  },
  build(s, k) {
    const { P, L } = G[s.g], { p, u } = lauf(s), d = grade(s.g), fa = e => (s.grad ? (d[e] % 2 ? 0xc44832 : 0x2e8a6e) : 0x2f6fae);
    if (s.g === 'haus') { k.box(1.9, 0.05, 1.9, 0xd9cfbd, 0, 0, -0.1); L.forEach((l, i) => { const a = V(P[l[0]][0], 0.06, P[l[0]][1]), b = V(P[l[1]][0], 0.06, P[l[1]][1]); k.tap(k.rod(a, b, u.includes(i) ? 0.026 : 0.018, u.includes(i) ? 0xe0a030 : 0x8a8f94), ueber(i)); }); for (const e in P) { k.tap(k.cyl(0.075, 0.09, fa(e), P[e][0], 0.07, P[e][1]), ecke(e)); k.label(V(P[e][0], 0.14, P[e][1]), s.grad ? `${e}: ${d[e]}` : e); } }
    else {
      k.box(3.0, 0.03, 2.1, 0x6fa9d2, 0, 0.018, 0); const gr = 0x9fc27e, H = 0.1; k.tap(k.box(3.0, H, 0.5, gr, 0, 0.05, -0.8), ecke('N')); k.tap(k.box(3.0, H, 0.5, gr, 0, 0.05, 0.8), ecke('S')); const I = k.cyl(0.3, H, gr, -0.3, 0.05, 0, 40); I.scale.z = 0.75; I.scale.x = 1.35; k.tap(I, ecke('I')); k.tap(k.box(0.95, H, 0.56, gr, 1.02, 0.05, 0), ecke('O'));
      const B = [[-0.52, -0.58, -0.52, -0.16], [-0.1, -0.58, -0.1, -0.17], [-0.52, 0.58, -0.52, 0.16], [-0.1, 0.58, -0.1, 0.17], [0.95, -0.58, 0.95, -0.25], [0.95, 0.58, 0.95, 0.25], [0.07, 0, 0.57, 0], [-1.15, -0.58, -1.15, 0.58]];
      L.forEach((l, i) => { const [x1, z1, x2, z2] = B[i], n = i === 7 ? 11 : 5, c = u.includes(i) ? 0xe0a030 : 0x9a6a42, quer = Math.abs(x1 - x2) > 0.1; for (let j = 0; j < n; j++) { const t = (j + 0.5) / n, q = Math.hypot(x2 - x1, z2 - z1) / n * 0.92; k.tap(k.box(quer ? q : 0.13, 0.028, quer ? 0.13 : q, c, x1 + (x2 - x1) * t, 0.11 + 0.055 * Math.sin(Math.PI * t), z1 + (z2 - z1) * t), ueber(i)); } if (u.includes(i)) k.label(V((x1 + x2) / 2, 0.18, (z1 + z2) / 2), String(u.indexOf(i) + 1)); });
      const H2 = (x, z) => { k.box(0.1, 0.1, 0.1, 0xf1e3c6, x, 0.15, z); const o = k.add(new THREE.ConeGeometry(0.085, 0.08, 4), 0xb0503a, x, 0.24, z); o.rotation.y = Math.PI / 4; }; [[-0.8, -0.85], [0.4, -0.9], [0.55, -0.78], [-0.7, 0.9], [0.45, 0.85], [-0.35, 0.06], [1.25, 0.1]].forEach(a => H2(...a));
      const LP = { N: [0.15, -0.8], S: [0.15, 0.85], I: [-0.3, -0.02], O: [1.05, 0] }; for (const e in LP) { const o = k.cyl(0.06, 0.1, fa(e), LP[e][0], 0.15, LP[e][1]); k.tap(o, ecke(e)); k.label(V(LP[e][0], 0.22, LP[e][1]), s.grad ? `${e}: ${d[e]}` : e); }
      if (p) { const [x, z] = LP[p]; k.cyl(0.02, 0.22, 0xe0a030, x, 0.3, z); k.ball(0.045, 0xe0a030, x, 0.43, z); } return null;
    }
    if (p) { const [x, z] = P[p]; k.cyl(0.02, 0.2, 0xe0a030, x, 0.2, z); k.ball(0.045, 0xe0a030, x, 0.32, z); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.bruecken3d = makeSim({ modell });
