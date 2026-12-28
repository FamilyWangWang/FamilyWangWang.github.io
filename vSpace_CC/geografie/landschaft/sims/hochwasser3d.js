/* Floods – lesson D-B06, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'stadt' (same rain, river straight or natural, with or without a retention basin) | 'zwei' (flood waves of two rivers meet)
   stadt: fluss 'gerade' | 'natur', becken (toggle), zeit 0…60 h step 2; discharge q(t) = 100 + wave(t, k), wave = same volume, k = 7 h or 11 h → peak after 2k
          the basin takes everything above 450 m³/s and gives it back later; the town is flooded above GRENZ = 500 m³/s
          seen 'z:<fluss>:<0|1>:<zeit>', 'n:<fluss>:<0|1>' (peak passed, zeit ≥ 30)
   zwei:  verz 0…24 h, step 2: the wave of river B comes later                 seen 'v:<verz>'
   Registers window.Sims.hochwasser3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel } from '../../shared/relief.js';
export const GRENZ = 500, KAPP = 450, KZ = { gerade: 7, natur: 11 }, welle = (t, k, S = 600) => (t <= 0 ? 0 : S * (7 / k) * (t / (2 * k)) ** 2 * Math.exp(2 - t / k));
const TAB = {}; export function gang(f, b) { const key = f + b; if (TAB[key]) return TAB[key]; const R = []; let V0 = 0; for (let i = 0; i <= 240; i++) { let q = 100 + welle(i / 4, KZ[f]); if (b) { if (q > KAPP) { V0 += (q - KAPP) * 900; q = KAPP; } else if (V0 > 0 && i / 4 > 2 * KZ[f]) { const r = Math.min(KAPP - q, 150, V0 / 900); q += r; V0 -= r * 900; } } R.push([q, V0]); } return (TAB[key] = R); }
export const abfluss = (f, b, t) => gang(f, b ? 1 : 0)[Math.round(t * 4)][0], spitze = (f, b) => Math.max(...gang(f, b ? 1 : 0).map(x => x[0])), summe = v => { let m = 0; for (let t = 0; t <= 60; t += 0.25) m = Math.max(m, 200 + welle(t, 7, 300) + welle(t - v, 7, 300)); return m; };
const w = x => s => s.teil === x, rd = x => Math.round(x / 10) * 10;
let uhr = 0;
const modell = {
  cam: [V(0.35, 1.45, 1.75), V(0, 0.28, 0)], schem: L3('Abfluss in der Stadt', '城市处的流量', 'Discharge in the town'),
  init: { teil: 'stadt', fluss: 'gerade', becken: false, zeit: 0, verz: 0 },
  ctl: {
    fluss: { t: 'seg', label: L3('Flusslauf oberhalb', '上游河道', 'River upstream'), opts: [['gerade', L3('begradigt', '裁直', 'straightened')], ['natur', L3('natürlich, mit Auen', '天然，有河滩湿地', 'natural, with floodplains')]], vis: w('stadt') },
    becken: { t: 'tog', label: L3('Rückhaltebecken', '滞洪区', 'Retention basin'), vis: w('stadt') },
    zeit: { t: 'sl', min: 0, max: 60, step: 2, fmt: v => fill(L3('{v} Stunden', '{v} 小时', '{v} hours'), { v }), label: L3('Zeit nach dem Regen', '下雨后的时间', 'Time after the rain'), vis: w('stadt') },
    verz: { t: 'sl', min: 0, max: 24, step: 2, fmt: v => fill(L3('{v} Stunden später', '晚 {v} 小时', '{v} hours later'), { v }), label: L3('Welle von Fluss B kommt', '河流 B 的洪峰到达', 'The wave of river B arrives'), vis: w('zwei') }
  },
  see: s => (s.hide ? [] : s.teil === 'stadt' ? [`z:${s.fluss}:${+s.becken}:${s.zeit}`, ...(s.zeit >= 30 ? [`n:${s.fluss}:${+s.becken}`] : [])] : ['v:' + s.verz]),
  ro: s => { if (s.teil === 'zwei') return fill(L3('Höchster Abfluss nach dem Zusammenfluss: {q} m³/s · {z}', '汇合后的最大流量：{q} m³/s · {z}', 'highest discharge after the rivers join: {q} m³/s · {z}'), { q: rd(summe(s.verz)), z: T(summe(s.verz) > 700 ? L3('Hochwasser', '洪水', 'flood') : L3('kein Schaden', '没有损失', 'no damage')) });
    const q = abfluss(s.fluss, s.becken, s.zeit); return fill(L3('{q} m³/s · Stadt: {z}', '{q} m³/s · 城市：{z}', '{q} m³/s · town: {z}'), { q: rd(q), z: T(q > GRENZ ? L3('überflutet', '被淹', 'flooded') : L3('trocken', '没有被淹', 'dry')) }); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 60, y0: 0, y1: 800, xs: [0, 12, 24, 36, 48, 60], ys: [0, 200, 400, 600, 800], xl: '', l: 38, t: 26, b: 146 }); g.tx(180, 14, T(L3('Abfluss in m³/s', '流量（m³/s）', 'Discharge in m³/s')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Stunden', '小时', 'hours')), 9, 'end'); const gr = s.teil === 'zwei' ? 700 : GRENZ; A.seg(0, gr, 60, gr, `stroke:${COL.red};stroke-width:1.2;stroke-dasharray:4 3`); A.txt(60, gr, T(L3('Stadt läuft voll', '城市开始被淹', 'town floods')), COL.red, 8.5, 'end', -2, -4); if (s.hide) return;
    if (s.teil === 'zwei') { A.fn(t => 100 + welle(t, 7, 300), COL.green, 1.5); A.fn(t => 100 + welle(t - s.verz, 7, 300), COL.gold, 1.5); A.fn(t => 200 + welle(t, 7, 300) + welle(t - s.verz, 7, 300), COL.blue, 2.4); return; }
    s.seen.filter(x => x[0] === 'n').forEach(x => { const [, f, b] = x.split(':'); if (f !== s.fluss || +b !== +s.becken) A.fn(t => abfluss(f, +b, t), COL.grey, 1.2, 0, 60, '4 3'); }); if (s.zeit) A.fn(t => abfluss(s.fluss, s.becken, t), COL.blue, 2.2, 0, s.zeit); A.dot(s.zeit, abfluss(s.fluss, s.becken, s.zeit), COL.blue, 5);
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o)), zw = s.teil === 'zwei', nat = !zw && s.fluss === 'natur', Z = 0.52, y1 = 0.26, za = x => (zw ? 0 : nat && x < 0.1 ? 0.13 * Math.sin((x + 0.85) * 13.2) * Math.min(1, (0.1 - x) * 6) : 0), arm = (x, q) => q * 0.3 * Math.max(0, Math.min(1, (0 - x) / 0.6)), d = (x, z) => (zw ? Math.min(Math.abs(z - arm(x, 1)), Math.abs(z - arm(x, -1))) : Math.abs(z - za(x)));
    const q = s.hide ? 100 : zw ? summe(s.verz) : abfluss(s.fluss, s.becken, s.zeit), G = zw ? 700 : GRENZ, H = (x, z) => { const r = d(x, z), hang = 0.2 * Math.max(0, (-z - 0.36) / 0.16) ** 1.5 + 0.09 * Math.max(0, (z - 0.3) / 0.22) ** 1.4; return y1 + hang - 0.1 * Math.max(0, 1 - (r / 0.055) ** 2) + (r > 0.055 && r < 0.09 ? 0.006 : 0) + (r > 0.085 ? 0.005 : 0) + (r > 0.1 ? 0.03 * Math.min(1, (r - 0.1) / 0.3) : 0); };
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 170, nz: 110, H, y0: 0.02, side: 0xa58c6a, color: (x, z) => (d(x, z) < 0.05 ? 0xb9a37c : nat && x < 0.05 && Math.abs(z) < 0.27 ? 0x6b9a58 : 0x8fb564) });
    const h = q <= G ? y1 - 0.075 + 0.078 * (q - 100) / (G - 100) : y1 + 0.009 + 0.027 * Math.min(1, (q - G) / 200), hm = (q <= G ? h : h); const wa = k.box(1.698, 0.002, 2 * Z - 0.004, k.glass(0x2f78bd, 0.72), 0, hm, 0); wa.castShadow = false; if (nat && !s.hide && q > 260) { for (let i = 0; i < 3; i++) { const o = k.cyl(1, 0.003, k.glass(0x2f78bd, 0.55), -0.62 + i * 0.27, y1 + 0.022, (i % 2 ? 0.15 : -0.15)); o.scale.set(0.13, 1, 0.1); } }
    const haus = (x, z, i) => { const y = H(x, z), b = 0.05 + 0.012 * wuerfel(i); k.box(b, 0.05, b * 0.8, [0xe8d9bc, 0xd8d2c4, 0xe3c7a8][i % 3], x, y + 0.02, z); const r = k.add(new THREE.ConeGeometry(b * 0.74, 0.035, 4), m(0xa8492c), x, y + 0.062, z); r.rotation.y = Math.PI / 4; }; let n = 0; for (let i = 0; i < 4; i++) for (const z of [-0.22, -0.14, 0.14, 0.22]) haus(0.38 + i * 0.12, z, n++); k.label(V(0.56, y1 + 0.13, -0.2), T(L3('Stadt', '城市', 'town')));
    const baum = (x, z) => { const y = H(x, z); k.cyl(0.005, 0.03, 0x6b4a2c, x, y + 0.014, z); k.ball(0.024, m(0x4f8a40), x, y + 0.045, z); }; if (nat) for (let i = 0; i < 30; i++) { const x = -0.82 + 0.85 * wuerfel(i), z = (wuerfel(i + 40) - 0.5) * 0.6; if (d(x, z) > 0.075) baum(x, z); }
    if (!zw && s.becken) { const v = s.hide ? 0 : gang(s.fluss, 1)[Math.round(s.zeit * 4)][1], vm = Math.max(1, ...gang(s.fluss, 1).map(a => a[1])), x = 0.14, z = 0.26; [[0, 0.11, 0.24, 0.012], [0, -0.11, 0.24, 0.012]].forEach(([a, c, b, t]) => k.box(b, 0.055, t, 0x9a8a5c, x + a, y1 + 0.045, z + c)); [-0.12, 0.12].forEach(a => k.box(0.012, 0.055, 0.232, 0x9a8a5c, x + a, y1 + 0.045, z)); if (v > 0) k.box(0.228, 0.004 + 0.045 * v / vm, 0.208, k.glass(0x2f78bd, 0.75), x, y1 + 0.022 + 0.022 * v / vm, z); k.label(V(x, y1 + 0.09, z), T(L3('Becken', '滞洪区', 'basin'))); }
    if (zw) { k.label(V(-0.6, y1 + 0.02, 0.3), T(L3('Fluss A', '河流 A', 'river A'))); k.label(V(-0.6, y1 + 0.02, -0.3), T(L3('Fluss B', '河流 B', 'river B'))); }
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 8, 6), m(0xffffff), 24); im.frustumCulled = false; k.dyn.add(im); return { im, za, arm, zw, h: hm + 0.006, v: 0.08 + 0.12 * q / 700 };
  },
  frame(s, dt, r) { uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(); for (let i = 0; i < r.im.count; i++) { const x = -0.84 + 1.68 * ((uhr * r.v + wuerfel(i)) % 1); O.position.set(x, r.h, r.zw ? r.arm(x, i % 2 ? 1 : -1) : r.za(x)); O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); } r.im.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.hochwasser3d = makeSim({ modell });
