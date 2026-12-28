/* Meanders and oxbow lakes – lesson D-B05, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bogen' (one bend cut open: speed and depth at three places) | 'lauf' (a river bend through 500 years)
   bogen: ort 'innen' | 'mitte' | 'aussen'  → ORT [speed m/s, depth m]            seen 'o:<ort>'
   lauf:  zeit 0…500 years, step 50; sine-generated curve, angle om(zeit); from 450 on the neck is cut through    seen 'z:<zeit>', 'altarm'
   Registers window.Sims.maeander3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const ORT = { innen: [0.3, 0.5], mitte: [0.9, 2], aussen: [1.3, 3] }, SCHNITT = 450, om = z => 0.45 + 1.65 * Math.min(z, 400) / 400;
const N = 240, LUFT = 3; // straight distance 3 km between start and end
/** centre line for the time z: points in km, x from 0 to LUFT, central loop towards the viewer; returns { P, L (km), a, b } (a…b = loop that is cut off) */
export function lauf(z) {
  const w = om(z), P = [[0, 0]]; for (let i = 1; i <= N; i++) { const s = (i - 0.5) / N, h = Math.sin(Math.PI * s) ** 0.5, q = w * (0.35 + 0.65 * h) * Math.cos(3 * Math.PI * (s - 0.5) + Math.PI / 2) * -1; P.push([P[i - 1][0] + Math.cos(q), P[i - 1][1] + Math.sin(q)]); }
  const f = LUFT / (P[N][0] - P[0][0]), Q = P.map((p, i) => [p[0] * f, (p[1] - P[N][1] * i / N) * f]); let a = 0, b = 0, m = 9; for (let i = 50; i <= 95; i++) { const j = N - i, d = Math.hypot(Q[i][0] - Q[j][0], Q[i][1] - Q[j][1]); if (d < m) { m = d; a = i; b = j; } }
  const len = R => R.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - R[i][0], p[1] - R[i][1]), 0), cut = z >= SCHNITT, R = cut ? [...Q.slice(0, a + 1), ...Q.slice(b)] : Q; return { P: R, L: len(R), see: cut ? Q.slice(a + 5, b - 4) : null, hals: m };
}
const w = x => s => s.teil === x, ON = { innen: L3('Innenseite', '内侧', 'inside'), mitte: L3('Mitte', '中间', 'middle'), aussen: L3('Außenseite', '外侧', 'outside') };
let uhr = 0;
const modell = {
  cam: [V(0.15, 1.6, 1.6), V(0, 0.2, 0.05)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bogen', ort: 'mitte', zeit: 0 },
  ctl: {
    ort: { t: 'seg', label: L3('Messstelle', '测量点', 'Measuring point'), opts: Object.keys(ON).map(x => [x, ON[x]]), vis: w('bogen') },
    zeit: { t: 'sl', min: 0, max: 500, step: 50, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Vergangene Zeit', '经过的时间', 'Time passed'), vis: w('lauf') }
  },
  see: s => (s.hide ? [] : s.teil === 'bogen' ? ['o:' + s.ort] : ['z:' + s.zeit, ...(s.zeit >= SCHNITT ? ['altarm'] : [])]),
  ro: s => { if (s.teil === 'bogen') { const o = ORT[s.ort]; return T(ON[s.ort]) + fill(L3(': {v} m/s schnell · {d} m tief', '：流速 {v} m/s · 深 {d} m', ': {v} m/s fast · {d} m deep'), { v: nz(o[0], 1), d: nz(o[1], 1) }); }
    const l = lauf(s.zeit); return fill(s.zeit >= SCHNITT ? L3('Fluss {l} km lang · die Schleife ist ein Altarm', '河长 {l} km · 弯道成了牛轭湖', 'river {l} km long · the loop is an oxbow lake') : L3('Fluss {l} km lang · Luftlinie 3 km', '河长 {l} km · 直线距离 3 km', 'river {l} km long · straight line 3 km'), { l: nz(l.L, 1) }); },
  draw(s, g) {
    if (s.teil === 'bogen') { const A = g.axes({ x0: 0, x1: 4, y0: 0, y1: 3.2, xs: [], ys: [0, 1, 2, 3], xl: '', t: 30, b: 138 }); g.tx(180, 16, T(L3('blau: Tempo in m/s · braun: Tiefe in m', '蓝：流速（m/s） · 棕：深度（m）', 'blue: speed in m/s · brown: depth in m')), 9.5, 'middle', 'var(--text)', 700); Object.keys(ORT).forEach((o, i) => { const x = A.X(0.7 + i * 1.3), k = !s.hide && s.seen.includes('o:' + o); if (k) ORT[o].forEach((v, j) => { const y = A.Y(v); g.rect(x - 22 + j * 23, y, 20, 138 - y, 'fill:' + [COL.blue, '#a5794c'][j]); g.tx(x - 12 + j * 23, y - 4, nz(v, 1), 8.5, 'middle', 'var(--text)', 700); }); else g.tx(x, 130, '?', 13); g.tx(x, 154, T(ON[o]), 9.5, 'middle', 'var(--text)', o === s.ort ? 700 : 500); }); return; }
    const A = g.axes({ x0: 0, x1: 500, y0: 2, y1: 8, xs: [0, 100, 200, 300, 400, 500], ys: [2, 4, 6, 8], xl: '', t: 28, b: 146 }); g.tx(180, 14, T(L3('Länge des Flusses in km', '河流长度（km）', 'Length of the river in km')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Jahre', '年', 'years')), 9, 'end'); if (!s.hide) { s.seen.filter(x => x[0] === 'z').forEach(x => A.dot(+x.slice(2), lauf(+x.slice(2)).L, COL.blue, 2.8)); A.dot(s.zeit, lauf(s.zeit).L, COL.red, 5); }
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o));
    if (s.teil === 'bogen') { // bend around a centre behind the cut face; the cut runs through the bend at z = Z
      const Z = 0.42, xi = -0.34, xa = 0.4, y1 = 0.42, tief = 0.075, bett = x => { const u = (x - xi) / (xa - xi); return u <= 0 || u >= 1 ? 0 : tief * 3 * (u < 0.86 ? (u / 0.86) ** 1.25 : ((1 - u) / 0.14) ** 0.6); }, cx = -0.95, H = (x, z) => { const r = Math.hypot(x - cx, (z - Z) * 0.9) + cx; const h = y1 + (r > xa ? 0.05 : 0) + 0.004 * Math.sin(x * 17 + z * 13); return h - bett(r) - (r <= xi + 0.3 && r > xi - 0.12 ? 0.012 * Math.max(0, (r - xi + 0.12) / 0.42) : 0); };
      relief(k, { x0: -0.85, x1: 0.85, z0: -0.5, z1: Z, nx: 170, nz: 90, H, y0: 0.02, side: 0xa58c6a, color: (x, z) => { const r = Math.hypot(x - cx, (z - Z) * 0.9) + cx; return r > xa ? 0x7da356 : r > xi - 0.12 ? 0xe2d2a0 : 0x7da356; } });
      const yw = y1 - 0.012; const sh = new THREE.Shape(); sh.absarc(0, 0, xa - cx - 0.004, 0, 1.25, false); sh.absarc(0, 0, xi - cx + 0.02, 1.25, 0, true); const wa = k.add(new THREE.ShapeGeometry(sh, 40), k.glass(0x2f78bd, 0.62), cx, yw, Z); wa.rotation.x = -Math.PI / 2; wa.scale.y = 1 / 0.9; block(k, () => yw, x => Math.min(yw, H(x, Z)), xi + 0.02, xa - 0.004, Z, Z + 0.003, k.glass(0x2f78bd, 0.6), 60);
      k.label(V(0.62, y1 + 0.07, Z - 0.1), T(L3('Steilufer', '陡岸', 'steep bank'))); k.label(V(-0.45, y1 + 0.02, Z - 0.1), T(L3('Kiesbank', '砾石滩', 'gravel bank'))); if (!s.hide) { const x = { innen: xi + 0.12, mitte: 0.09, aussen: 0.27 }[s.ort]; k.rod(V(x, y1 + 0.16, Z), V(x, y1 - bett(x), Z), 0.006, 0xc0392b); k.ball(0.02, 0xc0392b, x, y1 + 0.17, Z); }
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 10, 8), m(0xffffff), 42); im.frustumCulled = false; k.dyn.add(im); return s.hide ? null : { im, cx, Z, xi, xa, yw };
    }
    const z = s.hide ? 0 : s.zeit, l = lauf(z), M = 0.55, X = p => (p[0] - LUFT / 2) * M, ZZ = p => 0 - p[1] * M * 0.8, F = [...l.P], y1 = 0.2; k.box(1.7, 0.18, 1.16, m(0x9a8468), 0, 0.09, 0); k.box(1.7, 0.02, 1.16, m(0x86ad5e), 0, 0.19, 0);
    const ufer = (P, r, c, y) => k.tube(P.map(p => V(X(p), y, ZZ(p))), r, c); const st = P => P.filter((p, i) => i % 3 === 0 || i === P.length - 1); if (z) { const alt = lauf(0).P; ufer(st(alt), 0.012, m(0xb9b27a), y1 - 0.006); } const kies = ufer(st(F), 0.042, m(0xdccb98), y1 - 0.034); const fl = ufer(st(F), 0.033, m(0x2f78bd, { roughness: 0.25 }), y1 - 0.018); if (l.see) { ufer(st(l.see), 0.036, m(0x6f9c4c), y1 - 0.028); ufer(st(l.see), 0.03, m(0x4a8f9c, { roughness: 0.25 }), y1 - 0.018); const q = l.see[Math.floor(l.see.length / 2)]; k.label(V(X(q), y1 + 0.03, ZZ(q)), T(L3('Altarm', '牛轭湖', 'oxbow lake'))); }
    for (let i = 0; i < 46; i++) { const x = (wuerfel(i) - 0.5) * 1.6, zz = (wuerfel(i + 80) - 0.5) * 1.08; if (F.concat(l.see || []).some(p => Math.hypot(X(p) - x, ZZ(p) - zz) < 0.08)) continue; k.add(new THREE.ConeGeometry(0.02, 0.07, 9), m(0x3a7a3c), x, y1 + 0.034, zz); }
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 10, 8), m(0xffffff), 16); im.frustumCulled = false; k.dyn.add(im); return { im, W: F.map(p => [X(p), ZZ(p)]), y: y1 + 0.017, L: l.L };
  },
  frame(s, dt, r) {
    if (!r.im) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(), n = r.im.count; for (let i = 0; i < n; i++) { if (r.W) { const u = (uhr * 0.22 / r.L + i / n) % 1 * (r.W.length - 1), j = Math.floor(u), f = u - j, a = r.W[j], b = r.W[Math.min(j + 1, r.W.length - 1)]; O.position.set(a[0] + (b[0] - a[0]) * f, r.y, a[1] + (b[1] - a[1]) * f); } else { const q = i % 3, o = ORT[['innen', 'mitte', 'aussen'][q]], x = [r.xi + 0.12, 0.09, 0.27][q] + 0.03 * (wuerfel(i) - 0.5), R = x - r.cx, a = (uhr * o[0] * 0.28 / R + wuerfel(i + 9)) % 1 * 1.0; O.position.set(r.cx + R * Math.cos(a), r.yw + 0.006, r.Z - R * Math.sin(a) / 0.9); } O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); } r.im.instanceMatrix.needsUpdate = true;
  }
};
window.Sims = window.Sims || {};
window.Sims.maeander3d = makeSim({ modell });
