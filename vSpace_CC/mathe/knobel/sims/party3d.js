/* Six people at a party – lesson MK-B21 (Ramsey), built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'party' (n 5 | 6 people in a circle, f = one letter per pair: 'r' know each other, 'b' do not; tap a line to change it)
        | 'beweis' (person A and five others: r 0 … 5 = how many A knows; q 0 … 3 = lines of the same colour among three chosen ones)
   seen 'z:<n>:<triangles of one colour>' · 'b:<r>:<q>'. Registers window.Sims.party3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, RO = 0xd9682f, BL = 0x2f6fae, RC = '#d9682f', LB = 'ABCDEF';
const paare = n => { const p = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) p.push([i, j]); return p; };
const PP = { 5: paare(5), 6: paare(6) }, neu = s => { s.f = 'b'.repeat(PP[s.n].length); };
const drei = (n, f) => { const P = PP[n], c = (i, j) => f[P.findIndex(([a, b]) => a === i && b === j)], r = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if (c(i, j) === c(j, k) && c(i, j) === c(i, k)) r.push([i, j, k, c(i, j)]); return r; };
const kipp = i => s => { s.f = s.f.slice(0, i) + (s.f[i] === 'r' ? 'b' : 'r') + s.f.slice(i + 1); };
const ort = (i, n) => { const a = i * 2 * Math.PI / n; return [Math.sin(a), -Math.cos(a)]; };
/* proof picture: A on the left, five others on an arc */
const BO = i => (i ? [0.15 + 0.62 * Math.cos((i - 3) * 0.52), 0.92 * Math.sin((i - 3) * 0.52)] : [-0.85, 0]);
const beweis = s => { const rot = s.r >= 3, ids = rot ? [1, 2, 3] : [3, 4, 5], c = rot ? 'r' : 'b', o = rot ? 'b' : 'r', K = [[0, 1], [1, 2], [0, 2]], L = K.map(([a, b], i) => [ids[a], ids[b], i < s.q ? c : o]); return { ids, c, o, L, tri: s.q ? [0, ids[K[0][0]], ids[K[0][1]], c] : [...ids, o] }; };
const fc = c => (c === 'r' ? RC : COL.blue), fb = c => (c === 'r' ? RO : BL);
const modell = {
  cam: [V(0.05, 2.1, 1.75), V(0, 0.04, -0.14)], schem: s => (s.teil === 'party' ? L3('Plan: durchgezogen = kennen sich', '平面图：实线 = 互相认识', 'Plan: solid = know each other') : L3('Der Beweis in zwei Schritten', '分两步证明', 'The proof in two steps')), hint: L3('Ziehen: drehen · Linie antippen: Farbe wechseln', '拖动：旋转 · 点线：换颜色', 'Drag: rotate · tap a line: change its colour'),
  init: { teil: 'party', n: 5, f: 'b'.repeat(10), r: 3, q: 0 }, act: { neu }, reset: neu,
  ctl: { n: { t: 'seg', label: L3('Personen', '人数', 'People'), opts: [[5, '5'], [6, '6']], on: neu, vis: w('party') }, neu: { t: 'btn', label: L3('alle auf „kennen sich nicht“', '全部设为“不认识”', 'set all to “do not know”'), vis: w('party') }, r: { t: 'sl', min: 0, max: 5, step: 1, label: L3('A kennt', 'A 认识的人数', 'A knows'), vis: w('beweis') }, q: { t: 'sl', min: 0, max: 3, step: 1, label: L3('Linien derselben Farbe unter den dreien', '三人之间同色线的条数', 'Lines of the same colour among the three'), vis: w('beweis') } },
  see: s => (s.hide ? [] : s.teil === 'party' ? [`z:${s.n}:${drei(s.n, s.f).length}`] : [`b:${s.r}:${s.q}`]),
  ro(s) {
    if (s.teil === 'party') { const D = drei(s.n, s.f), r = [...s.f].filter(x => x === 'r').length; return fill(D.length ? L3('{r} Paare kennen sich, {b} nicht. Dreiecke in einer Farbe: {d}', '{r} 对认识，{b} 对不认识。同色三角形：{d} 个', '{r} pairs know each other, {b} do not. Triangles of one colour: {d}') : L3('{r} Paare kennen sich, {b} nicht. Kein Dreieck in einer Farbe!', '{r} 对认识，{b} 对不认识。没有同色三角形！', '{r} pairs know each other, {b} do not. No triangle of one colour!'), { r, b: s.f.length - r, d: D.length }); }
    const B = beweis(s), x = B.tri.slice(0, 3).map(i => LB[i]).join(', '); return fill(B.tri[3] === 'r' ? L3('A kennt {r} und kennt {b} nicht. {x} kennen sich alle drei.', 'A 认识 {r} 人，不认识 {b} 人。{x} 三人互相认识。', 'A knows {r} and does not know {b}. {x} all know each other.') : L3('A kennt {r} und kennt {b} nicht. Von {x} kennt keiner den anderen.', 'A 认识 {r} 人，不认识 {b} 人。{x} 三人互不认识。', 'A knows {r} and does not know {b}. Nobody among {x} knows another.'), { r: s.r, b: 5 - s.r, x });
  },
  draw(s, g) {
    const pt = (x, y, l, hi) => { g.dot(x, y, hi ? 'var(--text)' : COL.grey, 12); g.tx(x, y + 4, l, 12, 'middle', hi ? 'var(--bg)' : '#fff', 700).style.pointerEvents = 'none'; }, li = (a, b, c, W) => g.line(...a, ...b, `stroke:${fc(c)};stroke-width:${W}` + (c === 'b' ? ';stroke-dasharray:5 4' : ''));
    if (s.teil === 'party') {
      const X = i => { const [x, y] = ort(i, s.n); return [170 + 84 * x, 92 + 74 * y]; }, D = drei(s.n, s.f), K = new Set(D.flatMap(([a, b, c]) => [a + '' + b, b + '' + c, a + '' + c]));
      if (!s.hide) D.slice(0, 3).forEach(([a, b, c, f]) => g.poly([a, b, c].map(X), `fill:${fc(f)};fill-opacity:.16`));
      PP[s.n].forEach(([a, b], i) => { li(X(a), X(b), s.f[i], !s.hide && K.has(a + '' + b) ? 4 : 2); const t = g.line(...X(a), ...X(b), 'stroke:transparent;stroke-width:12'); t.style.pointerEvents = 'stroke'; g.tap(t, kipp(i), LB[a] + LB[b]); });
      for (let i = 0; i < s.n; i++) pt(...X(i), LB[i], true); return;
    }
    const X = i => { const [x, y] = BO(i); return [150 + 95 * x, 90 + 84 * y]; }, B = beweis(s); if (s.hide) { for (let i = 0; i < 6; i++) pt(...X(i), LB[i], true); g.tx(300, 96, '?', 26, 'middle', COL.red, 700); return; }
    g.poly(B.tri.slice(0, 3).map(X), `fill:${fc(B.tri[3])};fill-opacity:.25`); for (let i = 1; i < 6; i++) li(X(0), X(i), i <= s.r ? 'r' : 'b', B.ids.includes(i) ? 3.5 : 1.5); B.L.forEach(([a, b, c]) => li(X(a), X(b), c, 3)); for (let i = 0; i < 6; i++) pt(...X(i), LB[i], !i || B.ids.includes(i));
  },
  build(s, k) {
    k.cyl(1.02, 0.05, 0xd9cfbd, 0, 0, 0, 48); const pers = (x, z, l, c, ax, az) => { k.cyl(0.055, 0.15, c, x, 0.1, z); k.ball(0.05, 0xf0cfa8, x, 0.215, z); k.label(V(x + ax, 0.22, z + az), l); }, patch = (A, c) => { const h = new THREE.Shape(A.map(([x, z]) => new THREE.Vector2(x, -z))), m = k.add(new THREE.ShapeGeometry(h), k.glass(c, 0.3), 0, 0.03, 0); m.rotation.x = -Math.PI / 2; };
    const FA = [0x7a4fa3, 0x2e8a6e, 0xb8862b, 0x8a5a44, 0x3b4046, 0xa84a6a];
    if (s.teil === 'party') {
      const X = i => ort(i, s.n).map(v => v * 0.72), D = drei(s.n, s.f); if (!s.hide) D.slice(0, 3).forEach(([a, b, c, f]) => patch([a, b, c].map(X), fb(f)));
      PP[s.n].forEach(([a, b], i) => { const A = X(a), B = X(b), r = s.f[i] === 'r', o = k.rod(V(A[0], 0.05, A[1]), V(B[0], 0.05, B[1]), r ? 0.016 : 0.009, fb(s.f[i])), t = k.rod(V(A[0], 0.05, A[1]), V(B[0], 0.05, B[1]), 0.035, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); o.castShadow = false; t.castShadow = false; k.tap(t, kipp(i)); });
      for (let i = 0; i < s.n; i++) { const [x, z] = X(i); pers(x, z, LB[i], FA[i], x * 0.14, z * 0.05); } return null;
    }
    const X = i => { const [x, z] = BO(i); return [x * 0.85, z * 0.72]; }, B = beweis(s), li = (a, b, c, r) => { const A = X(a), C = X(b), o = k.rod(V(A[0], 0.05, A[1]), V(C[0], 0.05, C[1]), r, fb(c)); o.castShadow = false; };
    if (!s.hide) { patch(B.tri.slice(0, 3).map(X), fb(B.tri[3])); for (let i = 1; i < 6; i++) li(0, i, i <= s.r ? 'r' : 'b', B.ids.includes(i) ? 0.016 : 0.007); B.L.forEach(([a, b, c]) => li(a, b, c, 0.014)); }
    for (let i = 0; i < 6; i++) { const [x, z] = X(i); pers(x, z, LB[i], FA[i], i ? 0.1 : -0.1, 0); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.party3d = makeSim({ modell });
