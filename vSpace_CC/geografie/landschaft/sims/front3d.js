/* Weather fronts – lesson D-C01, built on mathe/idee/sims/kit3d.js (ES module).
   keys art 'warm' | 'kalt', zeit −14…6 h step 1 (0 = the front passes the weather station)      seen 'f:<art>' at zeit = 6
   warm: 25 km/h, boundary rises 1 km in 150 km, steady rain 1.5 mm/h from 300 km ahead of the front up to the front (12 h, 18 mm), 6 → 13 °C
   cold: 40 km/h, boundary rises 1 km in 75 km, heavy rain 10 mm/h in an 80 km wide band behind the front (2 h, 20 mm), 13 → 5 °C
   Heights are strongly exaggerated (about 44 times). Registers window.Sims.front3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { block, wuerfel } from '../../shared/relief.js';
export const F = { warm: { v: 25, a: -12, e: 0, r: 1.5, T: [6, 13] }, kalt: { v: 40, a: 0, e: 2, r: 10, T: [13, 5] } };
export const temp = (a, t) => { const f = F[a]; return f.T[0] + (f.T[1] - f.T[0]) * Math.min(1, Math.max(0, (t + 0.5) / 1)); }, summe = (a, t) => F[a].r * Math.min(F[a].e - F[a].a, Math.max(0, t - F[a].a)), regnet = (a, t) => t >= F[a].a && t < F[a].e;
let uhr = 0; const KM = 1 / 400, HK = 0.11, TOP = 0.86, G = 0.06;
const zt = t => (t < 0 ? fill(L3('{n} h vor der Front', '锋面到达前 {n} 小时', '{n} h before the front'), { n: -t }) : t ? fill(L3('{n} h nach der Front', '锋面经过后 {n} 小时', '{n} h after the front'), { n: t }) : T(L3('Front ist da', '锋面到达', 'front is here')));
const modell = {
  cam: [V(0.35, 1.4, 2.05), V(0, 0.42, 0)], schem: L3('Messwerte der Wetterstation', '气象站的测量值', 'Readings of the weather station'),
  init: { art: 'warm', zeit: -14 },
  ctl: {
    art: { t: 'seg', label: L3('Front', '锋', 'Front'), opts: [['warm', L3('Warmfront', '暖锋', 'warm front')], ['kalt', L3('Kaltfront', '冷锋', 'cold front')]], on: s => { s.zeit = -14; } },
    zeit: { t: 'sl', min: -14, max: 6, step: 1, fmt: zt, label: L3('Zeit', '时间', 'Time') }
  },
  see: s => (!s.hide && s.zeit === 6 ? ['f:' + s.art] : []),
  ro: s => fill(L3('{z} · {t} °C · {r} · bisher {m} mm', '{z} · {t} °C · {r} · 累计 {m} mm', '{z} · {t} °C · {r} · so far {m} mm'), { z: zt(s.zeit), t: nz(temp(s.art, s.zeit), 1), r: regnet(s.art, s.zeit) ? fill(L3('Regen {x} mm pro Stunde', '降雨每小时 {x} mm', 'rain {x} mm per hour'), { x: nz(F[s.art].r, 1) }) : T(L3('kein Regen', '无雨', 'no rain')), m: nz(summe(s.art, s.zeit), 1) }),
  draw(s, g) {
    const xs = [-12, -8, -4, 0, 4], f = F[s.art]; const A = g.axes({ x0: -14, x1: 6, y0: 0, y1: 15, xs, ys: [0, 5, 10, 15], xl: '', t: 20, b: 78 }), B = g.axes({ x0: -14, x1: 6, y0: 0, y1: 10, xs, ys: [0, 5, 10], xl: '', t: 106, b: 154 });
    g.tx(34, 12, T(L3('Temperatur in °C', '气温（°C）', 'Temperature in °C')), 9, 'start', COL.red, 700); g.tx(34, 100, T(L3('Regen in mm pro Stunde', '降雨（mm/小时）', 'Rain in mm per hour')), 9, 'start', COL.blue, 700); g.tx(328, 178, T(L3('Stunden (0 = Front)', '小时（0 = 锋面到达）', 'hours (0 = front)')), 8.5, 'end'); if (s.hide) return;
    const e = s.seen.includes('f:' + s.art) ? 6 : s.zeit; if (e > -14) A.fn(t => temp(s.art, t), COL.red, 2.2, -14, e); if (e > f.a) g.rect(B.X(f.a), B.Y(f.r), B.X(Math.min(e, f.e)) - B.X(f.a), B.Y(0) - B.Y(f.r), `fill:${COL.blue};opacity:.75`); [A, B].forEach(q => q.seg(s.zeit, 0, s.zeit, q === A ? 15 : 10, 'stroke:var(--text);stroke-width:1.2;stroke-dasharray:3 3')); A.dot(s.zeit, temp(s.art, s.zeit), COL.red, 4);
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.85 }, o)), Z = 0.3, W = 0.85, warm = s.art === 'warm', t = s.hide ? (warm ? -4 : -3) : s.zeit, xf = F[s.art].v * t * KM; k.box(2 * W, G, 2 * Z, m(0x7da356), 0, G / 2, 0); k.box(2 * W, G - 0.012, 0.004, m(0x9a8468), 0, (G - 0.012) / 2, Z + 0.002);
    const gr = x => { const d = warm ? x - xf : xf - x; return d <= 0 ? G : s.hide ? TOP : Math.min(TOP, G + d / KM * HK / (warm ? 150 : 75) + (warm ? 0 : 0.05 * (1 - Math.exp(-d / 0.03)))); }, gl = (c, o) => { const q = k.glass(c, o); return q; };
    const a = Math.max(-W, Math.min(W, xf)), kalt = warm ? [a, W] : [-W, a]; if (kalt[1] - kalt[0] > 0.004) { block(k, gr, () => G, kalt[0], kalt[1], -Z, Z, gl(0x3f7fc8, 0.42), 80); const P = []; for (let i = 0; i <= 40; i++) { const x = kalt[0] + (kalt[1] - kalt[0]) * i / 40; P.push(V(x, gr(x), Z)); } k.tube(P, 0.004, 0x2458a0); } block(k, () => TOP, gr, -W, W, -Z, Z, gl(0xe07a4a, 0.16), 120);
    /* front symbols on the ground */
    if (Math.abs(xf) < W) { const c = warm ? 0xc0392b : 0x2458a0; k.box(0.012, 0.008, 2 * Z, c, xf, G + 0.004, 0); for (let i = 0; i < 4; i++) { const z = -Z + 0.075 + i * 0.15, o = warm ? k.add(new THREE.CylinderGeometry(0.045, 0.045, 0.008, 24, 1, false, 0, Math.PI), m(c), xf, G + 0.004, z) : k.add(new THREE.CylinderGeometry(0.05, 0.05, 0.008, 3, 1, false, Math.PI / 2), m(c), xf + 0.02, G + 0.004, z); o.castShadow = false; } }
    /* station */
    k.box(0.07, 0.055, 0.06, 0xf4f1e8, 0, G + 0.07, 0.12); [-0.028, 0.028].forEach(x => k.cyl(0.004, 0.05, 0x8a7a60, x, G + 0.022, 0.12)); k.box(0.085, 0.01, 0.075, 0xe8e4da, 0, G + 0.102, 0.12); [[-0.5, -0.1], [0.42, 0.1], [0.6, -0.14], [-0.3, 0.16]].forEach(([x, z], i) => { k.box(0.06, 0.045, 0.05, 0xe6d6b8, x, G + 0.022, z); const d = k.add(new THREE.ConeGeometry(0.052, 0.035, 4), m(0xa8492c), x, G + 0.062, z); d.rotation.y = Math.PI / 4; });
    k.label(V(0, G + 0.1, 0.14), T(L3('Wetterstation', '气象站', 'weather station')));
    const O = new THREE.Object3D(), C = [], put = (x, y, z, r, c) => { if (Math.abs(x) < W - 0.02) C.push([x, y, z, r, c]); };
    if (warm) for (let i = 0; i < 190; i++) { const d = wuerfel(i) * 640 * KM, km = d / KM, x = xf + d, y0 = G + km * HK / 150, dick = km < 300 ? 0.16 : km < 450 ? 0.07 : 0.025; put(x, Math.min(TOP - 0.03, y0 + 0.035 + dick * wuerfel(i + 300)), (wuerfel(i + 600) - 0.5) * 2 * Z * 0.86, km < 300 ? 0.045 + 0.02 * wuerfel(i + 9) : km < 450 ? 0.035 : 0.018, km < 300 ? 0x9aa2aa : km < 450 ? 0xc6ccd1 : 0xf4f7fa); }
    else for (let i = 0; i < 150; i++) { const h = wuerfel(i), b = h > 0.82 ? 0.17 : 0.09 + 0.03 * Math.sin(h * 14); put(xf - 0.085 + (wuerfel(i + 300) - 0.5) * 2 * b, 0.33 + h * 0.5, (wuerfel(i + 600) - 0.5) * 2 * Z * 0.8, 0.05 + 0.02 * wuerfel(i + 9), h < 0.2 ? 0x6f777f : h < 0.5 ? 0xb4bbc2 : 0xf2f5f7); }
    if (!s.hide && C.length) { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), m(0xffffff), C.length), q = new THREE.Color(); im.frustumCulled = false; C.forEach(([x, y, z, r, c], i) => { O.position.set(x, y, z); O.scale.set(r * 1.3, r * 0.8, r); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, q.set(c)); }); k.dyn.add(im); }
    const kx = Math.max(-0.66, Math.min(0.66, warm ? Math.max(xf + 0.35, 0.3) : xf - 0.3)), wx = Math.max(-0.66, Math.min(0.66, warm ? xf - 0.25 : xf + 0.35)); if (kalt[1] - kalt[0] > 0.2) k.label(V(kx, G + 0.03, Z), T(L3('kalte Luft', '冷空气', 'cold air'))); k.label(V(wx, warm ? 0.52 : 0.4, Z), T(L3('warme Luft', '暖空气', 'warm air')));
    if (s.hide) return null; const n = warm ? 150 : 170, re = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0022, 0.0022, warm ? 0.03 : 0.045, 5), m(0x2f6fc0), n); re.frustumCulled = false; k.dyn.add(re); return { re, xf, warm, gr };
  },
  frame(s, dt, r) {
    if (!r.re) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(); for (let i = 0; i < r.re.count; i++) { const x = r.warm ? r.xf + wuerfel(i) * 300 * KM : r.xf - wuerfel(i) * 80 * KM, o = r.warm ? r.gr(x) + 0.05 : 0.36, v = (uhr * (r.warm ? 0.8 : 1.6) + wuerfel(i + 50)) % 1; O.position.set(x, o - v * (o - G), (wuerfel(i + 99) - 0.5) * 0.54); O.scale.setScalar(Math.abs(x) < 0.84 ? 1 : 0); O.updateMatrix(); r.re.setMatrixAt(i, O.matrix); } r.re.instanceMatrix.needsUpdate = true;
  }
};
window.Sims = window.Sims || {};
window.Sims.front3d = makeSim({ modell });
