/* Areas on the geoboard: Pick's formula – lesson MK-B16, built on mathe/idee/sims/kit3d.js (ES module).
   7 × 5 nails (distance 1). keys p 'x,y x,y …' corners in order, zu (rubber band closed); tap a nail: add a corner, tap the first corner: close; crossing bands are refused
        teil 'frei' | 'formel' (also shows I + B/2 − 1)
   area A, nails inside I, nails on the rim B. seen 'A:<area>' · 'f:<area>:<I>:<B>' (closed figures). Registers window.Sims.nagel3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../idee/sims/kit3d.js';
const NX = 7, NY = 5, PK = s => (s.p ? s.p.split(' ').map(x => x.split(',').map(Number)) : []), neu = s => { s.p = ''; s.zu = false; }, ggt = (a, b) => (b ? ggt(b, a % b) : Math.abs(a));
const kr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]), auf = (a, b, c) => kr(a, b, c) === 0 && Math.min(a[0], b[0]) <= c[0] && c[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= c[1] && c[1] <= Math.max(a[1], b[1]);
const trifft = (a, b, c, d) => (kr(a, b, c) * kr(a, b, d) < 0 && kr(c, d, a) * kr(c, d, b) < 0) || auf(a, b, c) || auf(a, b, d) || auf(c, d, a) || auf(c, d, b);
export const mess = P => { const n = P.length; let A = 0, B = 0, I = 0; P.forEach((a, i) => { const b = P[(i + 1) % n]; A += a[0] * b[1] - a[1] * b[0]; B += ggt(b[0] - a[0], b[1] - a[1]); }); for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) { const q = [x, y]; if (P.some((a, i) => auf(a, P[(i + 1) % n], q))) continue; let c = false; P.forEach((a, i) => { const b = P[(i + 1) % n]; if (a[1] > y !== b[1] > y && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); if (c) I++; } return { A: Math.abs(A) / 2, B, I }; };
const tipp = (x, y) => s => {
  const P = s.zu ? [] : PK(s), q = [x, y]; if (s.zu) neu(s); if (P.length > 2 && P[0][0] === x && P[0][1] === y) { const l = P.at(-1); for (let i = 1; i < P.length - 2; i++) if (trifft(l, q, P[i], P[i + 1])) return; if (auf(l, q, P[1]) || auf(P.at(-2), l, q) || auf(l, q, P.at(-2)) || auf(P[0], P[1], l)) return; if (mess(P).A) s.zu = true; return; }
  if (P.some(a => a[0] === x && a[1] === y)) return; const l = P.at(-1); if (l) { for (let i = 0; i < P.length - 2; i++) if (trifft(l, q, P[i], P[i + 1])) return; if (P.length > 1 && (auf(l, q, P.at(-2)) || auf(P.at(-2), l, q))) return; } P.push(q); s.p = P.map(a => a.join(',')).join(' ');
};
const modell = {
  cam: [V(0.05, 1.5, 1.35), V(0, 0, 0.04)], schem: L3('Nägel antippen, am Ende wieder den ersten', '依次点钉子，最后再点第一个', 'Tap nails, finally the first one again'), hint: L3('Ziehen: drehen · Nägel: antippen', '拖动：旋转 · 点钉子：拉皮筋', 'Drag: rotate · tap nails'), init: { teil: 'frei', p: '', zu: false }, reset: neu, act: { neu }, ctl: { neu: { t: 'btn', label: L3('Gummi abnehmen', '取下皮筋', 'take off the band') } },
  see: s => { if (s.hide || !s.zu) return []; const { A, I, B } = mess(PK(s)); return ['A:' + A, `f:${A}:${I}:${B}`]; },
  ro(s) { const P = PK(s); if (!s.zu) return P.length ? T(L3('Weitere Nägel antippen. Zum Schließen den ersten noch einmal.', '继续点钉子。再点第一个就闭合。', 'Tap more nails. Tap the first one again to close.')) : T(L3('Tippe einen Nagel an.', '点一个钉子。', 'Tap a nail.')); const { A, I, B } = mess(P); return fill(s.teil === 'formel' ? L3('Innen {I}, Rand {B}: {I} + {B} : 2 − 1 = {A} Kästchen', '内部 {I}，边上 {B}：{I} + {B} ÷ 2 − 1 = {A} 格', 'Inside {I}, rim {B}: {I} + {B} : 2 − 1 = {A} squares') : L3('Nägel innen: {I}, Nägel am Rand: {B}, Fläche: {A} Kästchen', '内部钉子：{I}，边上钉子：{B}，面积：{A} 格', 'Nails inside: {I}, nails on the rim: {B}, area: {A} squares'), { A: nz(A, 1), I, B }); },
  draw(s, g) {
    const P = PK(s), q = 34, X = p => [170 + (p[0] - 3) * q, 90 - (p[1] - 2) * q]; for (let x = 0; x < NX; x++) g.line(...X([x, 0]), ...X([x, NY - 1]), 'stroke:var(--line);stroke-width:.8'); for (let y = 0; y < NY; y++) g.line(...X([0, y]), ...X([NX - 1, y]), 'stroke:var(--line);stroke-width:.8');
    if (P.length > 1) { if (s.zu) g.poly(P.map(X), `fill:${COL.blue};fill-opacity:.3;stroke:${COL.red};stroke-width:3;stroke-linejoin:round`); else g.path(P.map(X), `stroke:${COL.red};stroke-width:3`); }
    for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) { const [u, v] = X([x, y]); let c = 'var(--muted)', r = 3.5; if (s.zu && !s.hide) { const rand = P.some((a, i) => auf(a, P[(i + 1) % P.length], [x, y])); if (rand) { c = COL.red; r = 5; } else if (innen(P, x, y)) { c = COL.gold; r = 5; } } else if (P.some(a => a[0] === x && a[1] === y)) { c = COL.red; r = 5; } g.dot(u, v, c, r); g.tap(g.s.el('circle', { cx: u, cy: v, r: 15, style: 'fill:transparent' }), tipp(x, y), `${x + 1}/${y + 1}`); }
  },
  build(s, k) {
    const P = PK(s), d = 0.26, Q = (p, h = 0.1) => V((p[0] - 3) * d, h, -(p[1] - 2) * d); k.box(NX * d + 0.02, 0.05, NY * d + 0.02, 0xc9a26a, 0, 0, 0);
    if (s.zu) { const sh = new THREE.Shape(); P.forEach((p, i) => { const v = Q(p); i ? sh.lineTo(v.x, -v.z) : sh.moveTo(v.x, -v.z); }); const m = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.01, bevelEnabled: false }), 0x8fb9dd, 0, 0.026, 0); m.rotation.x = -Math.PI / 2; }
    for (let i = 0; i < P.length - (s.zu ? 0 : 1); i++) k.rod(Q(P[i], 0.085), Q(P[(i + 1) % P.length], 0.085), 0.011, 0xc44832);
    for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) { let c = 0x8a8f94; if (s.zu && !s.hide) { if (P.some((a, i) => auf(a, P[(i + 1) % P.length], [x, y]))) c = 0xc44832; else if (innen(P, x, y)) c = 0xe0a030; } else if (P.some(a => a[0] === x && a[1] === y)) c = 0xc44832; const v = Q([x, y]); k.cyl(0.013, 0.1, 0x9aa1a8, v.x, 0.07, v.z, 10); const h = k.cyl(0.032, 0.014, c, v.x, 0.125, v.z, 18); k.tap(h, tipp(x, y)); const f = k.add(new THREE.BoxGeometry(d * 0.9, 0.13, d * 0.9), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), v.x, 0.08, v.z, false); k.tap(f, tipp(x, y)); } return null;
  }
};
function innen(P, x, y) { let c = false; P.forEach((a, i) => { const b = P[(i + 1) % P.length]; if (a[1] > y !== b[1] > y && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; }); return c; }
window.Sims = window.Sims || {};
window.Sims.nagel3d = makeSim({ modell });
