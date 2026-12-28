/* Wandering dunes – lesson D-B08, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'wind' (which wind moves sand) | 'wandern' (a dune moves; height, time, plants)
   wind:    v 0…16 m/s step 1; sand starts to move at VAB = 6 m/s; amount ~ (v − 5)³ in rounded model units   seen 'v:<v>', 'ruhig' (v = 5), 'los' (v = 6)
   wandern: hoehe 5 | 10 | 20 m, jahre 0…20, pflanzen (toggle); speed = 100 m² per year : height → 20, 10, 5 m per year
            seen 'd:<hoehe>:<0|1>:<jahre>', 'f:<hoehe>:<0|1>' (jahre = 20)
   windward side about 12°, lee side about 33°. Registers window.Sims.duene3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const VAB = 6, menge = v => (v < VAB ? 0 : (v - 5) ** 3), tempo = h => 100 / h, weit = (h, j, p) => (p ? 0 : tempo(h) * j);
const w = x => s => s.teil === x, TL = Math.tan(12 * Math.PI / 180), TS = Math.tan(33 * Math.PI / 180);
let uhr = 0;
const modell = {
  cam: [V(0.2, 1.2, 1.9), V(0, 0.26, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'wind', v: 0, hoehe: 5, jahre: 0, pflanzen: false },
  ctl: {
    v: { t: 'sl', min: 0, max: 16, step: 1, fmt: v => fill(L3('{v} m/s', '{v} m/s', '{v} m/s'), { v }), label: L3('Wind', '风速', 'Wind'), vis: w('wind') },
    hoehe: { t: 'seg', label: L3('Höhe der Düne', '沙丘高度', 'Height of the dune'), opts: [[5, '5 m'], [10, '10 m'], [20, '20 m']], vis: w('wandern') },
    jahre: { t: 'sl', min: 0, max: 20, step: 2, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Vergangene Zeit', '经过的时间', 'Time passed'), vis: w('wandern') },
    pflanzen: { t: 'tog', label: L3('mit Strandhafer bepflanzt', '种上滨草', 'planted with marram grass'), vis: w('wandern') }
  },
  see: s => (s.hide ? [] : s.teil === 'wind' ? ['v:' + s.v, ...(s.v === 5 ? ['ruhig'] : s.v === 6 ? ['los'] : [])] : [`d:${s.hoehe}:${+s.pflanzen}:${s.jahre}`, ...(s.jahre === 20 ? [`f:${s.hoehe}:${+s.pflanzen}`] : [])]),
  ro: s => { if (s.teil === 'wind') return s.v < VAB ? T(L3('Der Sand bleibt liegen.', '沙子不动。', 'The sand stays put.')) : fill(L3('Sand hüpft über den Boden · Menge im Modell: {m}', '沙粒贴着地面跳跃 · 模型中的沙量：{m}', 'sand hops over the ground · amount in the model: {m}'), { m: sg(menge(s.v)) });
    return s.pflanzen ? T(L3('Die Pflanzen bremsen den Wind: Die Düne bleibt stehen.', '植物减弱了风：沙丘停住了。', 'The plants slow the wind: the dune stands still.')) : fill(L3('{t} m pro Jahr · bisher {w} m gewandert', '每年 {t} m · 已移动 {w} m', '{t} m per year · moved {w} m so far'), { t: sg(tempo(s.hoehe)), w: sg(weit(s.hoehe, s.jahre)) }); },
  draw(s, g) {
    if (s.teil === 'wind') { const A = g.axes({ x0: 0, x1: 16, y0: 0, y1: 1400, xs: [0, 2, 4, 6, 8, 10, 12, 14, 16], ys: [0, 350, 700, 1050, 1400], xl: '', l: 40, t: 28, b: 146 }); g.tx(180, 14, T(L3('bewegter Sand (Modellwerte)', '被吹动的沙量（模型值）', 'moved sand (model values)')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Wind in m/s', '风速（m/s）', 'wind in m/s')), 9, 'end'); if (!s.hide) { s.seen.filter(x => x[0] === 'v').forEach(x => A.dot(+x.slice(2), menge(+x.slice(2)), COL.gold, 3)); A.dot(s.v, menge(s.v), COL.red, 5); } return; }
    const A = g.axes({ x0: 0, x1: 20, y0: 0, y1: 400, xs: [0, 5, 10, 15, 20], ys: [0, 100, 200, 300, 400], xl: '', l: 40, t: 28, b: 146 }); g.tx(180, 14, T(L3('gewanderter Weg in m', '移动的距离（m）', 'distance moved in m')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Jahre', '年', 'years')), 9, 'end'); if (s.hide) return; [5, 10, 20].forEach((h, i) => { if (s.seen.includes(`f:${h}:0`)) { A.fn(j => weit(h, j), [COL.red, COL.blue, COL.green][i], 1.8); A.txt([14, 15, 16][i], weit(h, [14, 15, 16][i]), h + ' m', [COL.red, COL.blue, COL.green][i], 9, 'end', -4, -5); } }); A.dot(s.jahre, weit(s.hoehe, s.jahre, s.pflanzen), COL.red, 5);
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.92 }, o)), Z = 0.36, wi = s.teil === 'wind', y1 = 0.12, M = wi ? 1 : 0.0135, h = wi ? 0.3 : s.hoehe * M, off = wi ? 0.32 : -0.5 + (s.hide ? 0 : weit(s.hoehe, s.jahre, s.pflanzen)) * 0.0029, D = (x, z) => { const q = x - off - (wi ? 0 : 0.05 * (z / Z) ** 2) - 0.012 * Math.sin(z * 9), a = q < 0 ? h + q * TL * (wi ? 1 : 1.25) : h - q * TS * (wi ? 1 : 1.25); return Math.max(0, a); }, H = (x, z) => y1 + D(x, z) + (D(x, z) > 0.004 || wi ? 0.0025 * Math.sin((x + 0.02 * Math.sin(z * 9)) * 150) : 0);
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 330, nz: 60, H, y0: 0.02, side: 0xd2b06a, color: (x, z) => (x > off && D(x, z) > 0.004 ? 0xd9b869 : D(x, z) > 0.004 || wi ? 0xecd08a : 0xb9b27a) });
    for (let i = 1; i < 5; i++) { const a = h * i / 5; if (a * 1 < 0.02) continue; block(k, x => Math.min(y1 + D(x, Z), y1 + h - (x - off) * TS * (wi ? 1 : 1.25) - i * 0.055 * (h / 0.3)), x => Math.min(y1 + D(x, Z), y1 + h - (x - off) * TS * (wi ? 1 : 1.25) - i * 0.055 * (h / 0.3)) - 0.003, off - h * 1.6, Math.min(0.84, off + h * 1.3), Z, Z + 0.002, m(0xa8874a), 120); }
    k.arrow(V(-0.8, y1 + 0.5, 0), V(-0.8 + (wi ? 0.08 + 0.02 * (s.hide ? 8 : s.v) : 0.28), y1 + 0.5, 0), 0.013, 0x3f7fb5); k.label(V(-0.7, y1 + 0.53, 0), T(L3('Wind', '风', 'wind')));
    if (!wi) { const xh = 0.66, y = y1; k.box(0.1, 0.055, 0.1, 0xe8d9bc, xh, y + 0.027, 0); const d = k.add(new THREE.ConeGeometry(0.085, 0.045, 4), m(0xa8492c), xh, y + 0.077, 0); d.rotation.y = Math.PI / 4; k.label(V(xh, y + 0.11, 0), T(L3('Dorf', '村庄', 'village'))); if (s.pflanzen) { const O = new THREE.Object3D(), im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.004, 0.035, 5), m(0x6f8f3c), 420); im.frustumCulled = false; for (let i = 0; i < 420; i++) { const x = off - h * 4 + (h * 5.2) * wuerfel(i), z = (wuerfel(i + 500) - 0.5) * 2 * Z * 0.96; O.position.set(Math.max(-0.84, x), H(Math.max(-0.84, x), z) + 0.014, z); O.rotation.z = -0.25; O.updateMatrix(); im.setMatrixAt(i, O.matrix); } k.dyn.add(im); } }
    else if (!s.hide) { k.label(V(-0.25, H(-0.25, Z) + 0.01, Z), T(L3('Luv: flach', '迎风坡：平缓', 'windward: gentle'))); k.label(V(0.58, H(0.58, Z) + 0.03, Z), T(L3('Lee: steil', '背风坡：陡', 'lee: steep'))); }
    const n = wi ? (s.hide ? 0 : Math.min(160, Math.round(menge(s.v) ** 0.72 * 1.1 + (s.v >= VAB ? 6 : 0)))) : s.hide || s.pflanzen ? 0 : 60; if (!n) return null; const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0065, 7, 6), m(0xb8863a), n); im.frustumCulled = false; k.dyn.add(im); return { im, H, Z, off, a: wi ? -0.84 : Math.max(-0.84, off - h * 3.6), e: off + 0.05 * (h / 0.3), sp: wi ? 0.05 + 0.03 * s.v : 0.3, hop: Math.min(0.06, h * 0.3) };
  },
  frame(s, dt, r) { if (!r.im) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(); for (let i = 0; i < r.im.count; i++) { const L = r.e - r.a, u = (uhr * r.sp / L * (0.7 + 0.6 * wuerfel(i + 3)) + wuerfel(i)) % 1, x = r.a + u * L, z = (wuerfel(i + 300) - 0.5) * 2 * r.Z * 0.96, q = (u * L / 0.12 + wuerfel(i + 60)) % 1; O.position.set(x, r.H(x, z) + 0.005 + r.hop * 4 * q * (1 - q) * (0.4 + 0.6 * wuerfel(i + 90)), z); O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); } r.im.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.duene3d = makeSim({ modell });
