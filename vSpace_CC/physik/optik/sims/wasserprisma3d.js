/* A rainbow from a water box – lesson O-B14, built on mathe/idee/sims/kit3d.js (ES module).
   narrow parallel white beam, 60° to the vertical, into water; mirror under water tilted by b; the light leaves through the surface again.
   sin r = sin 60° / n, exit angle e: sin e = n · sin(2b − r); n from 1,331 (red) to 1,343 (violet); band width on a sheet at distance L = L · (e_violet − e_red).
   keys teil 'spiegel' (b 0 … 35° step 5, L 2 m) | 'blatt' (L 1 … 4 m, b 30°) | 'wasser' (nass 1 | 0, b 30°, L 2 m)
   seen 'b:<b>' · 'L:<L>' · 'n:<0|1>'. The fan in the 3D picture is drawn six times too wide. Registers window.Sims.wasserprisma3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, G = Math.PI / 180, F = [[1.331, 0xe23a2e, '#e23a2e'], [1.3325, 0xf08a24, '#f08a24'], [1.334, 0xf2d22e, '#f2d22e'], [1.336, 0x3fae49, '#3fae49'], [1.339, 0x2f6fe0, '#2f6fe0'], [1.343, 0x7a3fc4, '#7a3fc4']];
const kipp = s => (s.teil === 'spiegel' ? s.b : 30), weit = s => (s.teil === 'blatt' ? s.L : 2), nass = s => s.teil !== 'wasser' || s.nass === 1, brech = n => Math.asin(Math.sin(60 * G) / n), aus = (s, n) => { const q = nass(s) ? n : 1; return Math.asin(Math.max(-1, Math.min(1, q * Math.sin(2 * kipp(s) * G - brech(q))))); };
const streu = s => aus(s, 1.343) - aus(s, 1.331), breit = s => Math.abs(streu(s)) * weit(s) * 100;
const modell = {
  cam: [V(0.25, 0.75, 2.5), V(-0.05, 0.52, 0)], schem: () => L3('Der Lichtfleck auf dem Blatt', '白纸上的光斑', 'The light spot on the sheet'), init: { teil: 'spiegel', b: 0, L: 1, nass: 1 },
  ctl: { b: { t: 'sl', min: 0, max: 35, step: 5, fmt: v => nz(v) + '°', label: L3('Neigung des Spiegels', '镜子的倾角', 'Tilt of the mirror'), vis: w('spiegel') }, L: { t: 'sl', min: 1, max: 4, step: 0.5, fmt: v => nz(v, 1) + ' m', label: L3('Abstand des Blatts', '白纸的距离', 'Distance of the sheet'), vis: w('blatt') }, nass: { t: 'seg', label: L3('Wanne', '水箱', 'Box'), opts: [[1, L3('mit Wasser', '有水', 'with water')], [0, L3('leer', '没有水', 'empty')]], vis: w('wasser') } },
  see: s => (s.hide ? [] : [s.teil === 'spiegel' ? 'b:' + s.b : s.teil === 'blatt' ? 'L:' + s.L : 'n:' + s.nass]),
  ro: s => (breit(s) < 0.05 ? T(L3('Alle Farben verlassen die Wanne in derselben Richtung. Der Fleck ist weiß.', '所有颜色都朝同一方向离开水箱。光斑是白色的。', 'All colours leave the box in the same direction. The spot is white.')) : fill(L3('Rot und Violett laufen um {w}° auseinander. In {l} m Abstand ist das Farbband {b} cm breit.', '红光和紫光分开 {w}°。在 {l} m 远处，彩带宽 {b} cm。', 'Red and violet spread by {w}°. At a distance of {l} m the band of colours is {b} cm wide.'), { w: nz(Math.abs(streu(s)) / G, 2), l: nz(weit(s), 1), b: nz(breit(s), 1) })),
  draw(s, g) {
    const y = 48, h = 56, e = 40; g.rect(12, 20, 316, 112, 'fill:#f7f5ee;stroke:var(--muted);stroke-width:1'); if (s.hide) { g.tx(170, 88, '?', 30, 'middle', COL.red, 700); return; }
    const b = breit(s) * e, x0 = 170 - b / 2; if (b < 2) { g.rect(164, y, 12, h, 'fill:#ffffff;stroke:#c9b458;stroke-width:2'); g.tx(170, 150, T(L3('weiß', '白色', 'white')), 12, 'middle', 'var(--text)', 700); return; }
    F.forEach(([, , c], i) => g.rect(x0 + b * i / 6, y, b / 6 + 0.5, h, 'fill:' + c)); g.line(x0, y + h + 10, x0 + b, y + h + 10, 'stroke:#333;stroke-width:1.6'); g.tx(170, 150, nz(breit(s), 1) + ' cm', 13, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    const y1 = 0.42, M = V(0, 0.17, 0), beta = kipp(s) * G, n = nass(s); k.box(1.9, 0.04, 1.1, 0xb98d5c, 0, -0.02, 0); k.box(0.96, 0.02, 0.5, 0xdfe5e9, 0, 0.01, 0); [[0.96, 0.5, 0.015, 0, 0.25], [0.96, 0.5, 0.015, 0, -0.25], [0.015, 0.5, 0.5, 0.48, 0], [0.015, 0.5, 0.5, -0.48, 0]].forEach(([a, b, c, x, z]) => k.box(a, b, c, k.glass(0xcfe6ee, 0.18), x, 0.26, z)); if (n) k.box(0.94, y1 - 0.02, 0.48, k.glass(0x3f8fc4, 0.3), 0, (y1 + 0.02) / 2, 0);
    const sp = k.box(0.42, 0.016, 0.3, k.mat(0xbfd3dd, { roughness: 0.12, metalness: 0.7 }), 0, 0.158, 0); sp.rotation.z = beta; k.rod(V(Math.cos(beta) * 0.19, 0.158 + Math.sin(beta) * 0.19, -0.1), V(Math.cos(beta) * 0.19, 0.02, -0.1), 0.008, 0x59636b);
    const r = n ? brech(1.336) : 60 * G, E1 = V(-(y1 - M.y) * Math.tan(r), y1, 0), strahl = (a, b, c, q = 0.01) => k.rod(a, b, q, k.mat(c, { emissive: c, emissiveIntensity: 0.55 })), lang = 0.72; strahl(V(E1.x - Math.sin(60 * G) * lang, E1.y + Math.cos(60 * G) * lang, 0), E1, 0xfff3b0, 0.012); strahl(E1, M, 0xfff3b0, 0.012); k.label(V(E1.x - 0.62, E1.y + 0.42, 0), T(L3('Sonnenlicht', '阳光', 'sunlight'))); k.label(V(0.3, 0.06, 0.15), T(L3('Spiegel', '镜子', 'mirror')));
    if (s.hide) { k.label(V(-0.1, 0.85, 0), '?'); return; }
    const mitte = aus(s, 1.337), D = 0.34 + 0.09 * weit(s), bunt = breit(s) >= 0.05, l = bunt ? F : [[1.336, 0xfff3b0]], enden = []; l.forEach(([q, c]) => { const a = 2 * beta - (n ? brech(q) : 60 * G), P = V(M.x - (y1 - M.y) * Math.tan(a), y1, 0), e = mitte + 6 * (aus(s, q) - mitte); strahl(M, P, bunt ? c : 0xfff3b0, 0.005); const Z = V(P.x - Math.sin(e) * D, P.y + Math.cos(e) * D, 0); strahl(P, Z, c, bunt ? 0.007 : 0.012); enden.push(Z); });
    const Z = enden[Math.floor(enden.length / 2)], bl = k.box(0.5, 0.012, 0.36, 0xfbfaf4, Z.x - Math.sin(mitte) * 0.02, Z.y + Math.cos(mitte) * 0.02, 0); bl.rotation.z = mitte; k.label(V(Z.x + 0.3, Z.y + 0.05, 0), T(L3('Blatt', '白纸', 'sheet')) + (bunt ? ': ' + nz(breit(s), 1) + ' cm' : ''));
  }
};
window.Sims = window.Sims || {};
window.Sims.wasserprisma3d = makeSim({ modell });
