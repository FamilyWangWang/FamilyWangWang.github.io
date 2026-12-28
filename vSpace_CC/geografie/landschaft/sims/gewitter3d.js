/* Thunderstorm and hail – lesson D-C10, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'wolke' (life of a thundercloud) | 'hagel' (updraught and size of hailstones)
   wolke: phase 0…4, tops 3, 7, 12, 12, 9 km      seen 'w:<phase>'
   hagel: auf 10|20|30|40 m/s; largest stone the updraught can carry: D = (v/14)² cm → 0.5, 2.0, 4.6, 8.2      seen 'g:<auf>'
   Registers window.Sims.gewitter3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { wuerfel as W } from '../../shared/relief.js';
import { haus, baum, regen } from '../../shared/orte.js';
const w = x => s => s.teil === x, KM = 0.068, Y0 = 0.08;
export const TOP = [3, 7, 12, 12, 9], korn = v => (v / 14) ** 2;
const PH = [L3('Mittag: kleine Wolke', '中午：小云朵', 'noon: small cloud'), L3('sie quillt auf', '云向上翻涌', 'it billows up'), L3('Eis in der Höhe', '高处出现冰', 'ice at the top'), L3('Gewitter', '雷雨', 'thunderstorm'), L3('sie löst sich auf', '云渐渐消散', 'it dissolves')];
const TE = [L3('Warme Luft steigt auf, Wassertropfen entstehen.', '暖空气上升，形成水滴。', 'Warm air rises, water droplets form.'), L3('Beim Kondensieren wird Wärme frei. Sie treibt die Luft weiter hoch.', '水汽凝结放出热量，推动空气继续上升。', 'Condensation releases heat. It drives the air further up.'), L3('Oben ist es unter −50 °C. Der Amboss breitet sich aus.', '高处低于 −50 °C，云顶像铁砧一样展开。', 'At the top it is below −50 °C. The anvil spreads out.'), L3('Regen und kalte Luft stürzen herab, Blitze zucken.', '雨和冷空气倾泻而下，闪电划过。', 'Rain and cold air rush down, lightning flashes.'), L3('Kalte Abwinde schneiden den Nachschub an warmer Luft ab.', '冷的下沉气流切断了暖空气的补给。', 'Cold downdraughts cut off the supply of warm air.')];
let uhr = 0;
const wolke = (k, L, c = 0xf4f6f8, op = 1) => { const m = op < 1 ? new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: op, roughness: 1, depthWrite: false }) : k.mat(c, { roughness: 1 }), im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), m, L.length), O = new THREE.Object3D(); L.forEach(([x, y, z, r, f = 0.8], i) => { O.position.set(x, y, z); O.scale.set(r, r * f, r); O.updateMatrix(); im.setMatrixAt(i, O.matrix); }); im.frustumCulled = false; im.castShadow = op === 1; im.receiveShadow = true; k.dyn.add(im); return im; };
const modell = {
  cam: [V(0.35, 0.75, 2.35), V(0, 0.48, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'wolke', phase: 0, auf: 10 },
  ctl: {
    phase: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(PH[v]), label: L3('Verlauf', '过程', 'Course'), vis: w('wolke') },
    auf: { t: 'sl', min: 10, max: 40, step: 10, fmt: v => fill(L3('{v} m/s ({k} km/h)', '{v} m/s（{k} km/h）', '{v} m/s ({k} km/h)'), { v, k: Math.round(v * 3.6) }), label: L3('Aufwind', '上升气流', 'Updraught'), vis: w('hagel') }
  },
  see: s => (s.hide ? [] : s.teil === 'wolke' ? ['w:' + s.phase] : ['g:' + s.auf]),
  ro: s => (s.teil === 'wolke' ? fill(L3('Oberkante in {h} km Höhe. ', '云顶高度 {h} km。', 'Top at a height of {h} km. '), { h: TOP[s.phase] }) + T(TE[s.phase]) : fill(L3('Dieser Aufwind trägt Hagelkörner bis {d} cm Durchmesser.', '这样的上升气流能托住直径 {d} cm 以内的冰雹。', 'This updraught carries hailstones up to {d} cm across.'), { d: sg(korn(s.auf), 1) })),
  draw(s, g) {
    if (s.teil === 'wolke') { const Y = h => 154 - h * 10; g.tx(170, 14, T(L3('Höhe und Temperatur', '高度与温度', 'Height and temperature')), 9.5, 'middle', 'var(--text)', 700); [0, 3, 6, 9, 12].forEach(h => { g.line(60, Y(h), 280, Y(h), 'stroke:var(--line)'); g.tx(54, Y(h) + 3, h + ' km', 9, 'end'); g.tx(286, Y(h) + 3, sg(25 - 6.5 * h) + ' °C', 9, 'start', 25 - 6.5 * h < 0 ? COL.blue : COL.red, 700); }); if (!s.hide) { const o = TOP[s.phase], b = s.phase === 4 ? 4 : 1.5; g.rect(146, Y(o), 48, Y(b) - Y(o), `fill:${COL.grey};opacity:.6`); if (s.phase > 1) g.rect(106, Y(o), 128, 12, `fill:${COL.grey};opacity:.6`); } else g.tx(170, 100, '?', 16, 'middle', COL.red, 700); return; }
    const A = g.axes({ x0: 0, x1: 45, y0: 0, y1: 10, xs: [10, 20, 30, 40], ys: [0, 2, 4, 6, 8, 10], xl: '', l: 36, t: 28, b: 148 }); g.tx(180, 14, T(L3('Größtes Hagelkorn in cm', '最大冰雹直径（cm）', 'Largest hailstone in cm')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Aufwind in m/s', '上升气流（m/s）', 'updraught in m/s')), 9, 'end'); if (s.hide) return; if ([10, 20, 30, 40].every(v => s.seen.includes('g:' + v))) A.fn(korn, COL.blue, 1.6); s.seen.filter(x => x[0] === 'g').forEach(x => A.dot(+x.slice(2), korn(+x.slice(2)), COL.red, 4.5));
  },
  build(s, k) {
    k.box(1.7, 0.06, 0.8, k.mat(0x9cc063, { roughness: 0.95 }), 0, 0.05, 0); const pfeil = (x, a, b, c, z = 0.34) => k.arrow(V(x, a, z), V(x, b, z), 0.011, c), rot = 0xd4552f, bl = 0x2f78bd;
    if (s.teil === 'wolke') {
      for (let i = 0; i < 5; i++) haus(k, -0.55 + i * 0.3, Y0, 0.22 - 0.5 * W(i + 4), 0.8); for (let i = 0; i < 8; i++) baum(k, (W(i) - 0.5) * 1.5, Y0, (W(i + 20) - 0.5) * 0.7, 0.8);
      const p = s.phase, y = h => Y0 + h * KM, o = TOP[p], L = [], b = p === 4 ? 5 : 1.5, dn = p === 3 ? 0x8a93a0 : p === 2 ? 0xc3cad3 : p === 4 ? 0xcfd5db : 0xf6f8fa;
      if (p === 0) for (let i = 0; i < 14; i++) L.push([(W(i) - 0.5) * 0.3, y(1.7 + 0.9 * W(i + 30)), (W(i + 60) - 0.5) * 0.2, 0.055 + 0.03 * W(i + 90)]);
      else { const n = p === 4 ? 26 : 20 + o * 5; for (let i = 0; i < n; i++) { const u = W(i + 3), q = (0.24 - 0.08 * u) * (p === 1 ? 0.75 : 1), a = i * 2.4, r = q * Math.sqrt(W(i + 51)); L.push([Math.cos(a) * r, y(b + 0.7) + u * (y(o - 0.8) - y(b + 0.7)), Math.sin(a) * r * 0.75, (p === 4 ? 0.06 : 0.08) + 0.04 * W(i + 90)]); } }
      wolke(k, L, dn); if (p > 1) { const A = []; for (let i = 0; i < 60; i++) { const a = i * 2.4, r = 0.5 * Math.sqrt(W(i + 7)); A.push([Math.cos(a) * r + 0.08, y(o - 0.75) - 0.03 * r + 0.03 * W(i), Math.sin(a) * r * 0.6, 0.1 - 0.05 * r, 0.55]); } wolke(k, A, 0xf6f8fa); }
      if (p < 4) { pfeil(-0.13, 0.12, y(Math.min(o, 6)), rot); k.label(V(-0.24, 0.17, 0.36), T(L3('warmer Aufwind', '暖的上升气流', 'warm updraught'))); } if (p > 2) { pfeil(0.16, y(4), 0.12, bl); k.label(V(0.32, 0.2, 0.36), T(L3('kalter Abwind', '冷的下沉气流', 'cold downdraught'))); }
      if (p > 1) k.label(V(0.52, y(o) + 0.02, 0.2), T(L3('Amboss aus Eis', '冰晶组成的云砧', 'anvil of ice')));
      const r = p === 3 ? regen(k, 240, -0.2, 0.3, Y0, y(2), 0.2) : p === 4 ? regen(k, 50, -0.15, 0.25, Y0, y(4.5), 0.18) : null; let bz = null;
      if (p === 3) { const P = []; for (let i = 0; i <= 9; i++) P.push(V(0.02 + 0.06 * (W(i + 8) - 0.5) * (i % 9 ? 1 : 0) + i * 0.012, y(2.2) - (y(2.2) - Y0) * i / 9, 0.27)); bz = new THREE.Group(); const m = new THREE.MeshStandardMaterial({ color: 0xfff3a0, emissive: 0xffe45c, emissiveIntensity: 1.6 }); for (let i = 0; i < 9; i++) { const d = P[i + 1].clone().sub(P[i]), c = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, d.length(), 6), m); c.position.copy(P[i]).addScaledVector(d, 0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); bz.add(c); } k.dyn.add(bz); }
      return { r, bz };
    }
    const D = s.hide ? 0 : korn(s.auf), X = -0.42, L = []; for (let i = 0; i < 60; i++) { const u = W(i + 3), a = i * 2.4, r = 0.2 + 0.08 * W(i + 51); if (Math.sin(a) > 0.35) continue; L.push([X + Math.cos(a) * r, 0.3 + u * 0.6, Math.sin(a) * r * 0.8, 0.09]); } wolke(k, L, 0xaab3bf);
    const n = s.auf / 10; for (let i = 0; i < n; i++) pfeil(X - 0.12 + i * 0.08, 0.13, 0.32 + n * 0.09, rot, 0.16); k.label(V(X - 0.02, 0.1, 0.42), T(L3('Aufwind', '上升气流', 'updraught')));
    const kg = []; for (let i = 0; i < 9; i++) kg.push(k.ball(Math.max(0.006, D * 0.0032 + 0.005), 0xf2f8fc, X, 0.5, 0.1));
    const S = 0.05, R = D / 2 * S, cx = 0.3, cy = 0.55; if (D) { const N = 1 + Math.round(D), h = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 20, Math.PI, Math.PI), k.mat(0xdcebf5, { side: THREE.DoubleSide })); h.position.set(cx, cy, 0.1); h.castShadow = true; k.dyn.add(h); for (let i = 0; i < 2 * N; i++) { const q = R * (1 - i / (2 * N)), c = new THREE.Mesh(new THREE.CircleGeometry(q, 40), k.mat(i % 2 ? 0x8db8d8 : 0xf4f9fc, { roughness: 0.4 })); c.position.set(cx, cy, 0.101 + i * 0.0006); k.dyn.add(c); } k.label(V(cx, cy + R + 0.02, 0.1), fill(L3('Hagelkorn aufgeschnitten: {d} cm', '切开的冰雹：{d} cm', 'hailstone cut open: {d} cm'), { d: sg(D, 1) })); } else k.label(V(cx, cy, 0.1), '?');
    const tb = 6.7 / 2 * S; k.ball(tb, 0xcddc4a, 0.66, Y0 + tb, 0.12); k.label(V(0.66, Y0 + 2 * tb, 0.12), T(L3('Tennisball 6,7 cm', '网球 6.7 cm', 'tennis ball 6.7 cm'))); k.ball(0.4 * S, 0x6fae4a, 0.4, Y0 + 0.4 * S, 0.22); k.label(V(0.4, Y0 + 0.05, 0.22), T(L3('Erbse 0,8 cm', '豌豆 0.8 cm', 'pea 0.8 cm')));
    return { kg, X };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (o.r) o.r.step(uhr); if (o.bz) { const q = uhr % 2.2; o.bz.visible = q < 0.35 || (q > 0.45 && q < 0.6); } if (o.kg) o.kg.forEach((b, i) => { const a = uhr * 1.1 + i * 0.7, h = 0.12 + s.auf * 0.0045; b.position.set(o.X + 0.13 * Math.cos(a), 0.42 + h + h * Math.sin(a) * 0.8, 0.12 + 0.02 * (i % 3)); }); }
};
window.Sims = window.Sims || {};
window.Sims.gewitter3d = makeSim({ modell });
