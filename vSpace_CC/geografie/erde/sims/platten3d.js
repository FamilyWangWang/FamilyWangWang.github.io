/* Plate boundaries and the opening of the South Atlantic – lesson X-B01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'grenze' (block model of one boundary) | 'atlantik' (South America and Africa drift apart)
   grenze:   art 'tauch' | 'falten' | 'graben' | 'seit', zeit 0…20 million years (step 2)      seen 'p:<art>' at zeit = 20
             all plates move at 5 cm per year relative to each other → 50 km per million years, 1000 km in 20 million years
   atlantik: mio 0…150 million years (step 2), 4 cm per year → distance NE Brazil – Cameroon = 40 km · mio (today about 5100 km → 128)          seen 'a:<mio>'
   The block model is not to scale (heights exaggerated). Registers window.Sims.platten3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { block, band, glow } from '../../shared/relief.js';
export const weg = z => 50 * z, breite = m => 40 * m;
const ART = {
  tauch: [L3('Ozean trifft Kontinent', '海洋板块遇大陆板块', 'Ocean meets continent'), L3('aufeinander zu', '相向', 'together'), L3('ja', '有', 'yes'), L3('flach bis sehr tief', '浅到很深', 'shallow to very deep'), L3('Anden', '安第斯山脉', 'Andes')],
  falten: [L3('Kontinent trifft Kontinent', '大陆板块遇大陆板块', 'Continent meets continent'), L3('aufeinander zu', '相向', 'together'), L3('fast keine', '几乎没有', 'hardly any'), L3('meist flach', '多为浅层', 'mostly shallow'), L3('Himalaya', '喜马拉雅山脉', 'Himalayas')],
  graben: [L3('Platten gehen auseinander', '板块分离', 'Plates move apart'), L3('auseinander', '背向', 'apart'), L3('ja', '有', 'yes'), L3('flach', '浅层', 'shallow'), L3('Mittelatlantischer Rücken', '大西洋中脊', 'Mid-Atlantic Ridge')],
  seit: [L3('Platten gleiten vorbei', '板块错动', 'Plates slide past'), L3('aneinander vorbei', '平行错动', 'past each other'), L3('fast keine', '几乎没有', 'hardly any'), L3('flach', '浅层', 'shallow'), L3('San-Andreas-Verwerfung', '圣安德烈亚斯断层', 'San Andreas Fault')]
};
const MJ = v => fill(L3('{v} Mio. Jahre', '{z}', '{v} million years'), { v, z: v >= 100 ? nz(v / 100, 2) + ' 亿年' : v ? v * 100 + ' 万年' : '0 年' }), gr = s => s.teil === 'grenze', Z = 0.3;
const F = { mantel: 0xd8783c, tief: 0xb9553a, ozean: 0x56616b, neu: 0x7d5a4e, kont: 0xb98f5e, kont2: 0x9c7548, kont3: 0xd0ad7a, gruen: 0x7da356, wasser: 0x3f86c9 };
/* coast lines (degrees east, north), simplified; the first eleven points of both lists belong together */
const SA = [[-50, 1], [-44, -2.5], [-35, -5.5], [-35, -9], [-39, -16], [-41, -22], [-48, -27], [-51, -32], [-57.5, -38], [-62, -40], [-66, -46], [-69, -52], [-68, -55], [-73, -53], [-75, -46], [-73, -38], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0], [-77, 7], [-72, 12], [-62, 10], [-52, 5]];
const AF = [[-8, 4.5], [-1, 5], [8, 4.5], [9.5, 1], [9, -2], [13, -9], [12, -17], [14.5, -23], [16, -29], [18, -33], [20, -35], [26, -34], [32, -28], [35, -24], [35, -19], [40, -15], [39, -5], [48, 5], [51, 12], [43, 12], [38, 20], [-17, 20], [-17, 14], [-13, 9]];
const MS = 0.0118, dreh = 47 * Math.PI / 180;
function sued(m) { // South America after m million years: turned and shifted so that the coasts fit at m = 0 and today's gap is reached at 128
  const f = m / 128, a = dreh * (1 - f), [ax, ay] = SA[2], zx = 7.2 + (ax - 7.2) * f, zy = 4 + (ay - 4) * f, c = Math.cos(a), s = Math.sin(a);
  return SA.map(([x, y]) => [zx + (x - ax) * c - (y - ay) * s, zy + (x - ax) * s + (y - ay) * c]);
}
const P2 = ([x, y]) => [(x + 15) * MS, -(y + 16) * MS];
const modell = {
  cam: [V(0.5, 1.3, 2.05), V(0, 0.36, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'grenze', art: 'tauch', zeit: 0, mio: 0 },
  ctl: {
    art: { t: 'seg', many: true, label: L3('Plattengrenze', '板块边界', 'Plate boundary'), opts: Object.keys(ART).map(x => [x, ART[x][0]]), vis: gr, on: s => { s.zeit = 0; } },
    zeit: { t: 'sl', min: 0, max: 20, step: 2, fmt: MJ, label: L3('Zeit', '时间', 'Time'), vis: gr },
    mio: { t: 'sl', min: 0, max: 150, step: 2, fmt: MJ, label: L3('Zeit seit der Trennung', '分离后的时间', 'Time since the split'), vis: s => !gr(s) }
  },
  see: s => (s.hide ? [] : gr(s) ? (s.zeit === 20 ? ['p:' + s.art] : []) : ['a:' + s.mio]),
  ro: s => (gr(s) ? fill(L3('nach {t} Mio. Jahren: Platten um {w} km gegeneinander verschoben (5 cm pro Jahr)', '{z}后：板块相对移动了 {w} km（每年 5 cm）', 'after {t} million years: plates have shifted by {w} km relative to each other (5 cm per year)'), { t: s.zeit, z: MJ(s.zeit), w: sg(weg(s.zeit)) })
    : fill(L3('{t} Mio. Jahre · 4 cm pro Jahr · Abstand der Küsten {w} km', '{z} · 每年 4 cm · 两岸相距 {w} km', '{t} million years · 4 cm per year · distance of the coasts {w} km'), { t: s.mio, z: MJ(s.mio), w: sg(breite(s.mio)) })),
  draw(s, g) {
    if (!gr(s)) {
      const A = g.axes({ x0: 0, x1: 150, y0: 0, y1: 6000, xs: [0, 50, 100, 150], ys: [0, 2000, 4000, 6000], xl: '', t: 26, b: 152, l: 42 }); g.tx(180, 14, T(L3('Abstand Nordostbrasilien – Kamerun in km', '巴西东北部与喀麦隆的距离（km）', 'Distance NE Brazil – Cameroon in km')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 176, T(L3('Millionen Jahre', '百万年', 'million years')), 9, 'end');
      if (!s.hide) { if (s.mio) A.fn(breite, COL.blue, 2.4, 0, s.mio); A.dot(s.mio, breite(s.mio), COL.blue, 5); } return;
    }
    const X = [10, 122, 196, 262]; [L3('Grenze', '边界', 'Boundary'), L3('Vulkane', '火山', 'Volcanoes'), L3('Erdbeben', '地震', 'Earthquakes'), L3('Beispiel', '例子', 'Example')].forEach((h, i) => g.tx(X[i], 18, T(h), 9, 'start', 'var(--text)', 700));
    Object.keys(ART).forEach((a, i) => { const y = 46 + i * 36, k = !s.hide && s.seen.includes('p:' + a), D = ART[a]; g.line(8, y - 20, 332, y - 20, 'stroke:var(--line);stroke-width:1'); if (a === s.art) g.rect(8, y - 18, 324, 32, 'fill:var(--line);opacity:.5');
      const zwei = (x, t, c = 'var(--text)', w = 500, n = 17) => { const W = T(t).split(' '); let z = ['', '']; W.forEach(q => { if (!z[1] && (z[0] + ' ' + q).length <= n) z[0] = (z[0] + ' ' + q).trim(); else z[1] = (z[1] + ' ' + q).trim(); }); if (z[1]) { g.tx(x, y - 3, z[0], 8, 'start', c, w); g.tx(x, y + 7, z[1], 8, 'start', c, w); } else g.tx(x, y + 2, z[0], 8, 'start', c, w); };
      zwei(X[0], D[0], 'var(--text)', 700, 20); if (!k) return [1, 2, 3].forEach(j => g.tx(X[j], y + 2, '?', 10, 'start')); zwei(X[1], D[2], 'var(--text)', 500, 12); zwei(X[2], D[3], 'var(--text)', 500, 12); zwei(X[3], D[4], 'var(--text)', 500, 15); });
  },
  build(s, k) {
    if (!gr(s)) return atlantik(s, k);
    const u = s.hide ? 0 : s.zeit / 20, m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.8 }, o)), W = 0.85, c = v => () => v, lab = (x, y, z, t) => k.label(V(x, y, z), T(t)), beben = P => { if (!s.hide && u > 0.05) P.forEach(p => { glow(k, 0.016, p[0], p[1], Z + 0.012, 0xfff2a0, 0.8); k.add(new THREE.TorusGeometry(0.028, 0.004, 8, 24), m(0xfff2a0), p[0], p[1], Z + 0.012); }); };
    const meer = (a, e, y0, y1) => block(k, c(y1), c(y0), a, e, -Z, Z - 0.004, k.glass(F.wasser, 0.5), 2), pf = (x, y, d, z = 0) => k.arrow(V(x - d * 0.11, y, z), V(x + d * 0.11, y, z), 0.011, 0xc0392b);
    k.box(2 * W, 0.12, 2 * Z, m(F.tief), 0, 0.06, 0); k.box(2 * W, 0.34, 2 * Z - 0.002, m(F.mantel), 0, 0.29, 0);
    if (s.art === 'tauch') {
      const Lg = 0.16 + 0.44 * u, pts = []; for (let i = 0; i <= 12; i++) pts.push([-W + (W - 0.16) * i / 12, 0.5]); let x = -0.16, y = 0.5, w = 0; for (let i = 0; i < 40; i++) { const d = Lg / 40; w = Math.min(0.85, w + 4.6 * d); x += Math.cos(w) * d; y -= Math.sin(w) * d; pts.push([x, y]); }
      if (s.hide) { block(k, c(0.55), c(0.45), -W, -0.01, -Z, Z + 0.003, m(F.ozean), 2); block(k, c(0.61), c(0.4), 0.01, W, -Z, Z + 0.003, m(F.kont), 2); block(k, c(0.63), c(0.609), 0.01, W, -Z, Z + 0.004, m(F.gruen), 2); meer(-W, 0.01, 0.55, 0.61); pf(-0.55, 0.72, 1); pf(0.65, 0.76, -1); lab(-0.6, 0.55, Z, L3('Ozeanplatte', '海洋板块', 'ocean plate')); lab(0.62, 0.52, Z, L3('Kontinentplatte', '大陆板块', 'continental plate')); return null; } // while predicting: nothing dives yet
      band(k, pts, 0.1, -Z, Z + 0.006, m(F.ozean)); const berg = q => 0.63 + (0.03 + 0.09 * u) * Math.exp(-(((q - 0.3) / 0.13) ** 2)) + 0.012 * u * Math.sin(q * 60) * Math.exp(-(((q - 0.3) / 0.16) ** 2)), un = q => Math.max(0.36, 0.55 - Math.max(0, q + 0.07) * 1.05);
      block(k, q => berg(q) - 0.02, un, -0.05, W, -Z, Z + 0.003, m(F.kont)); block(k, berg, q => berg(q) - 0.021, 0.0, W, -Z, Z + 0.004, m(F.gruen)); meer(-W, 0.0, 0.55, 0.61);
      const ins = -0.72 + 0.5 * u; if (ins < -0.2) k.add(new THREE.ConeGeometry(0.05, 0.1, 20), m(0x4a4038), ins, 0.6, 0.05);
      if (!s.hide && u > 0) [-0.17, 0.02, 0.2].forEach((z, i) => { const h = 0.13 * u, bx = 0.29 + 0.03 * (i % 2); k.add(new THREE.CylinderGeometry(0.014, 0.075, h, 22), m(0x6a5648), bx, berg(bx) + h / 2 - 0.02, z); glow(k, 0.016, bx, berg(bx) + h - 0.018, z); });
      if (!s.hide && u > 0.3) for (let i = 0; i < 4; i++) { const g0 = glow(k, 0.018, 0.27 + 0.012 * (i % 2), 0.33 + i * 0.075, Z + 0.004); g0.scale.set(0.8, 1.5, 0.5); }
      beben(pts.filter((p, i) => i > 16 && i % 6 === 0)); pf(-0.55, 0.72, 1); pf(0.65, 0.76, -1); lab(-0.6, 0.55, Z, L3('Ozeanplatte', '海洋板块', 'ocean plate')); lab(0.62, 0.52, Z, L3('Kontinentplatte', '大陆板块', 'continental plate')); if (!s.hide && u) lab(-0.09, 0.6, 0.1, L3('Tiefseerinne', '海沟', 'deep-sea trench'));
    } else if (s.art === 'falten') {
      const lu = 0.16 * Math.max(0, 1 - u / 0.4), v = Math.max(0, (u - 0.3) / 0.7), G = q => Math.exp(-((q / 0.24) ** 2)), hi = q => 0.63 + 0.2 * v * G(q) * (1 + 0.16 * Math.sin(q * 42) + 0.1 * Math.sin(q * 17 + 1)), lo = q => 0.36 - 0.19 * v * G(q), sch = (q, f) => lo(q) + (hi(q) - lo(q)) * f + 0.022 * v * G(q) * Math.sin(q * 48 + f * 3);
      [[-W, -lu], [lu, W]].forEach(([a, e]) => { block(k, q => sch(q, 0.36), lo, a, e, -Z, Z + 0.003, m(F.kont2)); block(k, q => sch(q, 0.7), q => sch(q, 0.36), a, e, -Z, Z + 0.003, m(F.kont)); block(k, q => hi(q) - 0.018, q => sch(q, 0.7), a, e, -Z, Z + 0.003, m(F.kont3)); });
      const N = 85; for (let i = 0; i < N; i++) { const a = -W + 2 * W * i / N, e = a + 2 * W / N, q = (a + e) / 2; if (Math.abs(q) < lu) continue; const h = hi(q); block(k, hi, x => hi(x) - 0.0185, a, e, -Z, Z + 0.004, m(h > 0.79 ? 0xf4f6f8 : h > 0.71 ? 0x9a8c7c : F.gruen), 2); }
      if (lu > 0.01) { block(k, c(0.5), c(0.42), -lu, lu, -Z, Z + 0.002, m(F.ozean), 2); meer(-lu, lu, 0.5, 0.6); }
      beben(v > 0.1 ? [[-0.1, 0.5], [0.08, 0.56], [0.2, 0.47], [-0.22, 0.55]] : []); pf(-0.6, 0.76, 1); pf(0.6, 0.76, -1); lab(-0.62, 0.52, Z, L3('Kontinentplatte', '大陆板块', 'continental plate')); lab(0.62, 0.52, Z, L3('Kontinentplatte', '大陆板块', 'continental plate')); if (!s.hide && v > 0.5) lab(0, 0.86, 0, L3('Faltengebirge', '褶皱山脉', 'fold mountains'));
    } else if (s.art === 'graben') {
      const g2 = 0.32 * u, hi = q => 0.55 + 0.055 * Math.exp(-Math.abs(q) / 0.16) - 0.03 * Math.exp(-((q / 0.02) ** 2)), lo = q => 0.51 - 0.07 * Math.min(1, Math.abs(q) / 0.35);
      block(k, hi, lo, -W, -g2, -Z, Z + 0.003, m(F.ozean)); block(k, hi, lo, g2, W, -Z, Z + 0.003, m(F.ozean));
      const n = Math.round(u * 5); [-1, 1].forEach(d => { for (let i = 0; i < n; i++) { const a = g2 * i / n, e = g2 * (i + 1) / n; block(k, hi, lo, Math.min(d * a, d * e), Math.max(d * a, d * e), -Z, Z + 0.003, m([0xb4573a, 0x9a5a44, 0x855a4c, 0x745a52, 0x685b57][i]), 8); } });
      meer(-W, W, 0.552, 0.68); for (let i = 0; i < 6; i++) { const q = glow(k, 0.022 - 0.0015 * i, 0.012 * (i % 2 ? 1 : -1), 0.3 + i * 0.04, Z + 0.002); q.scale.set(0.9, 1.4, 0.4); } if (!s.hide && u) k.box(0.014, 0.012, 2 * Z - 0.02, new THREE.MeshStandardMaterial({ color: 0xff6a1f, emissive: 0xff5a10, emissiveIntensity: 0.9 }), 0, hi(0) + 0.004, 0);
      beben([[-0.05, 0.535], [0.05, 0.53], [0.01, 0.52]]); pf(-0.5, 0.79, -1); pf(0.5, 0.79, 1); lab(-0.66, 0.52, Z, L3('Ozeanplatte', '海洋板块', 'ocean plate')); lab(0.66, 0.52, Z, L3('Ozeanplatte', '海洋板块', 'ocean plate')); if (!s.hide && u > 0.3) lab(0.0, 0.62, 0.05, L3('neuer Meeresboden', '新的洋底', 'new sea floor'));
    } else {
      const d = 0.13 * u; [[-1, d], [1, -d]].forEach(([q, dz]) => { const x = q * W / 2; k.box(W - 0.006, 0.27, 2 * Z, m(q < 0 ? F.kont : F.kont3), x, 0.49, dz); k.box(W - 0.006, 0.018, 2 * Z, m(q < 0 ? F.gruen : 0x8fae62), x, 0.634, dz); [-0.13, 0.12].forEach(z => k.box(W - 0.006, 0.005, 0.035, m(F.wasser, { roughness: 0.3 }), x, 0.645, z + dz)); for (let i = 0; i < 9; i++) k.add(new THREE.ConeGeometry(0.022, 0.07, 12), m(0x3f7a3a), x + (i % 5 - 2) * 0.15, 0.675, dz + (i < 5 ? -0.22 : 0.02) + 0.03 * (i % 2)); });
      k.box(0.008, 0.29, 2 * Z + 2 * d, m(0x5a4334), 0, 0.5, 0); if (!s.hide && u) [-0.16, 0, 0.17].forEach(z => glow(k, 0.018, 0, 0.65, z, 0xfff2a0, 0.8)); k.arrow(V(-0.45, 0.78, -0.12), V(-0.45, 0.78, 0.14), 0.011, 0xc0392b); k.arrow(V(0.45, 0.78, 0.14), V(0.45, 0.78, -0.12), 0.011, 0xc0392b);
      lab(-0.55, 0.5, Z + d, L3('Platte A', '板块 A', 'plate A')); lab(0.55, 0.5, Z, L3('Platte B', '板块 B', 'plate B')); if (!s.hide && u > 0.3) lab(0, 0.66, 0.02, L3('Verwerfung', '断层', 'fault'));
    }
    lab(-0.5, 0.2, Z, L3('Mantel: fest, aber zäh fließend', '地幔：固态，但能缓慢流动', 'mantle: solid but slowly flowing')); return null;
  }
};
function atlantik(s, k) {
  const m = s.hide ? 0 : s.mio, S = sued(m).map(P2), A = AF.map(P2), mat = c => k.mat(c, { roughness: 0.8 }); k.box(1.76, 0.05, 1.02, mat(0x3a78b5), -0.02, 0.025, 0.02);
  const land = (Q, c, h) => { const sh = new THREE.Shape(); Q.forEach((p, i) => (i ? sh.lineTo(p[0], -p[1]) : sh.moveTo(p[0], -p[1]))); sh.closePath(); const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.008, bevelSegments: 2 }), mat(c), 0, 0.05, 0); o.rotation.x = -Math.PI / 2; };
  land(S, 0x8fb05e, 0.05); land(A, 0xc9ad6a, 0.05);
  if (m >= 20) [[0.5, 0xff7a30, 0.009], [0.25, 0x7fb0dc, 0.004], [0.75, 0x7fb0dc, 0.004]].forEach(([f, c, r]) => k.tube(Array.from({ length: 11 }, (_, i) => V(S[i][0] + (A[i][0] - S[i][0]) * f, 0.055, S[i][1] + (A[i][1] - S[i][1]) * f)), r, f === 0.5 ? new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.6 }) : mat(c)));
  const G = new THREE.Group(); G.add(...k.dyn.children.slice()); k.dyn.add(G); G.rotation.x = 0.5; G.position.set(0, 0.36, 0); G.scale.setScalar(1.08); G.updateMatrixWorld(true); k.box(0.5, 0.3, 0.05, 0x8b969c, 0, 0.15, -0.12); const L = (x, y, z, t) => k.label(V(x, y, z).applyMatrix4(G.matrix), T(t)); // map tilted towards the viewer
  const mitte = Q => [Q.reduce((a, p) => a + p[0], 0) / Q.length, Q.reduce((a, p) => a + p[1], 0) / Q.length], a = mitte(S), b = mitte(A); L(a[0], 0.1, a[1], L3('Südamerika', '南美洲', 'South America')); L(b[0] + 0.06, 0.1, b[1], L3('Afrika', '非洲', 'Africa')); if (m >= 60) L((S[9][0] + A[9][0]) / 2, 0.06, (S[9][1] + A[9][1]) / 2 + 0.1, L3('Mittelozeanischer Rücken', '大洋中脊', 'mid-ocean ridge')); return null;
}
window.Sims = window.Sims || {};
window.Sims.platten3d = makeSim({ modell });
