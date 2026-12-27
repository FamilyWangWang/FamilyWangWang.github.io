/* Blood sugar and insulin – lesson Y-C05, built on mathe/idee/sims/kit3d.js (ES module).
   keys koerper 'gesund' | 'typ1' (no insulin of its own), essen 'brot' | 'saft' | 'nichts' (at t = 30 min), spritze (insulin injection at 30 min, only typ1), t 0…240 min step 10
   Model, steps of 1 min, G in mg per 100 ml, I insulin (model units):
     dG = meal(t) − 0.002·(G − 90) − 0.0003·I·G ;  healthy: dI = 0.08·max(0, G − 90) − 0.06·I ;  injection: I(t) = fixed curve, peak 20 after 60 min
   seen 'z:<koerper>:<essen>:<spritze 1|0>' at t = 240
   Registers window.Sims.zucker3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const ESS = { brot: [190, 45], saft: [190, 18], nichts: [0, 30] }, cache = {}; // total rise without use, time of the fastest uptake
export function lauf(s) {
  const key = [s.koerper, s.essen, +(s.koerper === 'typ1' && s.spritze)].join(); if (cache[key]) return cache[key]; const [D, m] = ESS[s.essen], G = [90], I = [0]; let g = 90, i = 0;
  for (let t = 1; t <= 240; t++) { const u = t - 30, f = u > 0 ? D * u / (m * m) * Math.exp(-u / m) : 0; i = s.koerper === 'gesund' ? i + 0.08 * Math.max(0, g - 90) - 0.06 * i : s.spritze && u > 0 ? 20 * (u / 60) * Math.exp(1 - u / 60) : 0; g += f - 0.002 * (g - 90) - 0.0003 * i * g; G.push(g); I.push(i); }
  return (cache[key] = { G, I });
}
const zuf = i => { const x = Math.sin(i * 37.7 + 4.3) * 43758.5453; return x - Math.floor(x); }; let uhr = 0; const inj = s => s.koerper === 'typ1' && s.spritze, neu = s => { s.t = 0; };
const lage = g => (g < 70 ? L3('zu niedrig', '过低', 'too low') : g <= 140 ? L3('im gesunden Bereich', '在健康范围内', 'in the healthy range') : g <= 180 ? L3('erhöht', '偏高', 'raised') : L3('zu hoch, Zucker gelangt in den Urin', '过高，糖进入尿液', 'too high, sugar gets into the urine'));
const modell = {
  cam: [V(0.35, 0.95, 2.05), V(0, 0.52, 0)], schem: L3('Verlauf', '过程', 'Course'),
  init: { koerper: 'gesund', essen: 'brot', spritze: false, t: 0 },
  ctl: {
    koerper: { t: 'seg', label: L3('Mensch', '人', 'Person'), opts: [['gesund', L3('gesund', '健康', 'healthy')], ['typ1', L3('Diabetes Typ 1', '1 型糖尿病', 'type 1 diabetes')]], on: neu },
    essen: { t: 'seg', label: L3('Nach 30 Minuten', '30 分钟时', 'After 30 minutes'), opts: [['brot', L3('Vollkornbrot', '全麦面包', 'wholemeal bread')], ['saft', L3('Saft', '果汁', 'juice')], ['nichts', L3('nichts essen', '不吃东西', 'eat nothing')]], on: neu },
    spritze: { t: 'tog', label: L3('Insulin nach 30 Minuten gespritzt', '30 分钟时注射胰岛素', 'Insulin injected after 30 minutes'), vis: s => s.koerper === 'typ1', on: neu },
    t: { t: 'sl', min: 0, max: 240, step: 10, fmt: v => v + ' min', label: L3('Zeit', '时间', 'Time') }
  },
  see: s => (!s.hide && s.t === 240 ? [`z:${s.koerper}:${s.essen}:${+inj(s)}`] : []),
  ro: s => { const g = lauf(s).G[s.t]; return fill(L3('nach {t} min: {g} mg Zucker in 100 ml Blut – ', '{t} min：100 ml 血液含糖 {g} mg —— ', 'after {t} min: {g} mg of sugar in 100 ml of blood – '), { t: s.t, g: sg(g) }) + T(lage(Math.round(g))); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 240, y0: 0, y1: 300, xs: [0, 60, 120, 180, 240], ys: [0, 100, 200, 300], xl: '', yl: '', t: 26, b: 152 }); g.tx(180, 14, T(L3('Blutzucker in mg pro 100 ml', '血糖（mg/100 ml）', 'blood sugar in mg per 100 ml')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 176, T(L3('Zeit in min', '时间（min）', 'time in min')), 9, 'end');
    g.rect(34, A.Y(140), 292, A.Y(70) - A.Y(140), 'fill:' + COL.green + ';opacity:.16'); g.tx(322, A.Y(74), T(L3('gesunder Bereich', '健康范围', 'healthy range')), 8.5, 'end', COL.green, 600); g.line(34, A.Y(180), 326, A.Y(180), `stroke:${COL.red};stroke-width:1.1;stroke-dasharray:4 3`); g.line(A.X(30), 26, A.X(30), 152, 'stroke:var(--text);stroke-width:1;stroke-dasharray:3 3');
    if (s.hide) return; const L = lauf(s), k = `z:${s.koerper}:${s.essen}:${+inj(s)}`; s.seen.filter(x => x[0] === 'z' && x !== k).forEach(x => { const [, a, b, c] = x.split(':'), q = lauf({ koerper: a, essen: b, spritze: c === '1' }); A.fn(t => q.G[Math.round(t)], COL.grey, 1.1); });
    const e = s.seen.includes(k) ? 240 : s.t; if (e) A.fn(t => L.G[Math.round(t)], COL.gold, 2.4, 0, e); A.dot(s.t, L.G[s.t], COL.gold, 5);
  },
  build(s, k) {
    /* below: blood vessel cut open, above: a body cell with four sugar gates */
    k.box(1.7, 0.03, 0.7, 0x59636b, 0, 0.015, 0); const gf = k.add(new THREE.CylinderGeometry(0.2, 0.2, 1.6, 48, 1, true, Math.PI * 0.525, Math.PI * 1.35), new THREE.MeshStandardMaterial({ color: 0xc4524a, side: THREE.DoubleSide, roughness: 0.6 }), 0, 0.27, 0); gf.rotation.z = Math.PI / 2;
    const ze = k.add(new THREE.SphereGeometry(1, 48, 32), k.glass(0x9fc7a4, 0.36), 0, 0.84, 0, false); ze.scale.set(0.62, 0.3, 0.34); ze.renderOrder = 6; k.ball(0.1, k.mat(0x4d8a68), 0.3, 0.9, -0.06); k.label(V(0.3, 1.02, 0), T(L3('Körperzelle', '身体细胞', 'body cell'))); k.label(V(-0.62, 0.02, 0.33), T(L3('Blutgefäß', '血管', 'blood vessel')));
    const L = lauf(s), g = s.hide ? 90 : L.G[s.t], i = s.hide ? 0 : L.I[s.t], auf = s.hide ? 0 : Math.min(4, Math.round(i / 5)), X = [-0.36, -0.12, 0.12, 0.36], tor = k.mat(0x7a4fa3);
    X.forEach((x, n) => { const o = n < auf, y = 0.84 - 0.3 * Math.sqrt(1 - (x / 0.62) ** 2); [-1, 1].forEach(q => { const b = k.box(0.03, 0.09, 0.09, tor, x + q * (o ? 0.042 : 0.016), y, 0.0); b.rotation.z = o ? q * 0.22 : 0; }); if (o) k.ball(0.026, k.mat(0x2f6fae), x + 0.085, y - 0.045, 0.05); });
    if (auf) { k.label(V(X[0] + 0.085, 0.49, 0.06), T(L3('Insulin', '胰岛素', 'insulin'))); }
    const n = Math.round(g / 5), pm = k.mat(0xe8b63a, { roughness: 0.3 }), D = [], six = new THREE.CylinderGeometry(0.02, 0.02, 0.014, 6), im = new THREE.SphereGeometry(0.017, 14, 10), bm = k.mat(0x2f6fae); for (let j = 0; j < n; j++) { const o = new THREE.Mesh(six, pm); o.userData = { u: zuf(j), y: zuf(j + 99), z: zuf(j + 199), tor: -1 }; k.dyn.add(o); D.push(o); }
    for (let j = 0; j < Math.min(16, Math.round(i * 0.7)); j++) { const o = new THREE.Mesh(im, bm); o.userData = { u: zuf(j + 400), y: zuf(j + 500), z: zuf(j + 600), tor: -1 }; k.dyn.add(o); D.push(o); }
    for (let j = 0; j < auf * 4; j++) { const o = new THREE.Mesh(six, pm); o.userData = { u: (j % 4) / 4 + zuf(j) * 0.1, tor: j >> 2 }; k.dyn.add(o); D.push(o); }
    return { D, X };
  },
  frame(s, dt, r) { if (!r.D) return; uhr += dt; r.D.forEach(o => { const u = o.userData; if (u.tor < 0) { const v = (u.u + uhr * 0.05) % 1; o.position.set(-0.78 + 1.56 * v, 0.2 + 0.2 * u.y, -0.08 + 0.2 * u.z); } else { const v = (u.u + uhr * 0.25) % 1, x = r.X[u.tor]; o.position.set(x * (1 - 0.3 * v), 0.4 + 0.52 * v, 0); } o.rotation.set(1.2, uhr * 0.5 + u.u * 6, 0); }); }
};
window.Sims = window.Sims || {};
window.Sims.zucker3d = makeSim({ modell });
