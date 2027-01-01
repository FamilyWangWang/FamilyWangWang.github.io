/* Vegetation zones – lesson D-B14, built on mathe/idee/sims/kit3d.js (ES module).
   typical rounded climates (model values); dryness limit for evenly spread rain after Köppen: 20 · T + 140 mm a year, desert below half of it
   keys teil 'reise' (o 0 … 5 station) | 'regel' (T −10 … 30 °C, always 400 mm) | 'lauf' (e 0 … 4 K warming in 100 years; 160 km per K, trees spread 50 km per century: model values)
   seen 'o:<o>' · 'r:<wald|trocken>:<T>' · 'e:<e>'. Registers window.Sims.zone3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, grenze = t => Math.max(0, 20 * t + 140), zuf = (i, a) => { const x = Math.sin(i * 127.1 + a * 311.7) * 43758.5453; return x - Math.floor(x); };
const ORT = [
  { n: L3('Regenwald', '热带雨林', 'rainforest'), t: 26, r: 2200, g: 0x3c6b34, v: 'regen', f: '#2e6b2a' }, { n: L3('Savanne', '热带草原', 'savanna'), t: 26, r: 800, g: 0xc2a24a, v: 'savanne', f: '#c29a2a' }, { n: L3('Wüste', '荒漠', 'desert'), t: 26, r: 30, g: 0xe2c48a, v: 'wueste', f: '#d8a860' },
  { n: L3('Laubwald', '落叶阔叶林', 'deciduous forest'), t: 9, r: 700, g: 0x5d8a3f, v: 'laub', f: '#5d9a3f' }, { n: L3('Taiga', '北方针叶林', 'taiga'), t: -2, r: 450, g: 0x5f7a4a, v: 'taiga', f: '#2f6f5f' }, { n: L3('Tundra', '苔原', 'tundra'), t: -10, r: 250, g: 0x93a083, v: 'tundra', f: '#8a9aa0' }];
const artRegel = s => (400 >= grenze(s.T) ? (s.T <= -6 ? 'tundra' : s.T < 4 ? 'taiga' : 'laub') : 400 >= grenze(s.T) / 2 ? 'steppe' : 'wueste'), feucht = s => 400 >= grenze(s.T);
const REGEL = { tundra: L3('Zu kalt für Wald: Tundra.', '对森林来说太冷：苔原。', 'Too cold for forest: tundra.'), taiga: L3('Es reicht für Nadelwald.', '足够长针叶林。', 'It is enough for conifer forest.'), laub: L3('Es reicht für Wald.', '足够长森林。', 'It is enough for forest.'), steppe: L3('Zu trocken für Wald: Steppe.', '对森林来说太干：草原。', 'Too dry for forest: steppe.'), wueste: L3('Viel zu trocken: Wüste.', '干得多：荒漠。', 'Much too dry: desert.') };
function pflanzen(k, art, x0, x1) {
  const n = { regen: 46, savanne: 6, wueste: 3, laub: 24, taiga: 34, tundra: 26, steppe: 60 }[art], f = (x1 - x0) / 2;
  for (let i = 0; i < n * Math.max(0.35, f); i++) { const x = x0 + 0.06 + (x1 - x0 - 0.12) * zuf(i, 1), z = -0.52 + 1.04 * zuf(i, 2), q = zuf(i, 3), Y = 0.06;
    if (art === 'regen') { const h = 0.32 + 0.4 * q; k.cyl(0.012, h, 0x6d5138, x, Y + h / 2, z, 6); k.add(new THREE.SphereGeometry(0.11, 9, 6), [0x2c6a2f, 0x3a8038, 0x1f5527][i % 3], x, Y + h, z).scale.y = 0.6; }
    else if (art === 'savanne') { const h = 0.26 + 0.06 * q; k.cyl(0.014, h, 0x7a5b3a, x, Y + h / 2, z, 6); k.add(new THREE.SphereGeometry(0.16, 10, 6), 0x7d8f36, x, Y + h, z).scale.y = 0.25; }
    else if (art === 'laub') { const h = 0.16 + 0.07 * q; k.cyl(0.014, h, 0x6d5138, x, Y + h / 2, z, 6); k.add(new THREE.SphereGeometry(0.1, 9, 7), [0x5f9a3c, 0x77ab48][i % 2], x, Y + h + 0.05, z); }
    else if (art === 'taiga') k.add(new THREE.ConeGeometry(0.05, 0.28 + 0.1 * q, 8), [0x2d5f45, 0x356b4d][i % 2], x, Y + 0.16, z); else if (art === 'tundra') k.add(new THREE.SphereGeometry(0.03 + 0.025 * q, 7, 5), [0x8b5f3a, 0x7a8f4a, 0xb9b9a8][i % 3], x, Y, z).scale.y = 0.5;
    else if (art === 'wueste') k.add(new THREE.SphereGeometry(0.3, 14, 8), 0xe8cf98, x, 0.03, z).scale.y = 0.22; else k.add(new THREE.ConeGeometry(0.03, 0.1, 5), [0xb7a24c, 0x9c9a48][i % 2], x, Y + 0.04, z); }
  if (art === 'savanne') for (let i = 0; i < 70 * f; i++) k.add(new THREE.ConeGeometry(0.014, 0.08, 4), 0xd0b04a, x0 + (x1 - x0) * zuf(i, 7), 0.09, -0.55 + 1.1 * zuf(i, 8));
}
const BODEN = { regen: 0x3c6b34, savanne: 0xc2a24a, wueste: 0xe2c48a, laub: 0x5d8a3f, taiga: 0x5f7a4a, tundra: 0x93a083, steppe: 0xb9a860 };
const modell = {
  cam: [V(0.5, 1.35, 2.35), V(0, 0.22, 0)], schem: s => (s.teil === 'lauf' ? L3('Wer ist schneller?', '谁更快？', 'Who is faster?') : L3('Wärme, Regen und die Trockengrenze', '温度、降水与干燥界线', 'Warmth, rain and the limit of dryness')), init: { teil: 'reise', o: 0, T: 0, e: 0 },
  ctl: {
    o: { t: 'seg', label: L3('Reiseziel', '目的地', 'Destination'), opts: ORT.map((o, i) => [i, o.n]), many: true, vis: w('reise') }, T: { t: 'sl', min: -10, max: 30, step: 2, fmt: v => nz(v) + ' °C', label: L3('Jahresmittel der Temperatur', '年平均气温', 'Mean temperature of the year'), vis: w('regel') },
    e: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => '+' + nz(v) + ' °C', label: L3('Erwärmung in 100 Jahren', '100 年内升温', 'Warming in 100 years'), vis: w('lauf') }
  },
  see: s => (s.hide ? [] : [s.teil === 'reise' ? 'o:' + s.o : s.teil === 'regel' ? 'r:' + (feucht(s) ? 'wald' : 'trocken') + ':' + s.T : 'e:' + s.e]),
  ro(s) {
    if (s.teil === 'reise') { const o = ORT[s.o]; return fill(L3('{n}: {t} °C im Jahresmittel, {r} mm Regen und Schnee.', '{n}：年平均 {t} °C，降水 {r} mm。', '{n}: {t} °C on average, {r} mm of rain and snow.'), { n: T(o.n), t: nz(o.t), r: nz(o.r) }); }
    if (s.teil === 'regel') return fill(L3('400 mm Regen, nötig sind {g} mm. ', '降水 400 mm，需要 {g} mm。', '400 mm of rain, {g} mm are needed. '), { g: nz(grenze(s.T)) }) + T(REGEL[artRegel(s)]);
    return fill(L3('Klimazone: {k} km nach Norden. Bäume: höchstens {b} km.', '气候带北移 {k} km，树木最多 {b} km。', 'Climate zone: {k} km northwards. Trees: at most {b} km.'), { k: nz(s.e * 160), b: nz(s.e ? 50 : 0) });
  },
  draw(s, g) {
    if (s.teil === 'lauf') { const L = km => km * 0.4; [[L3('Klimazone', '气候带', 'climate zone'), s.e * 160, COL.red], [L3('Bäume', '树木', 'trees'), s.e ? 50 : 0, COL.green]].forEach(([n, km, c], i) => { const y = 40 + i * 62; g.tx(20, y - 6, T(n), 11.5, 'start', 'var(--text)', 700); g.line(20, y, 20, y + 26, 'stroke:var(--text);stroke-width:1.2'); if (s.hide) { g.tx(40, y + 21, '?', 22, 'middle', COL.red, 700); return; } g.rect(20, y, L(km), 26, `fill:${c}`); g.tx(28 + L(km), y + 18, nz(km) + ' km', 12, 'start', 'var(--text)', 700); }); return; }
    const A = g.axes({ l: 42, r: 326, t: 14, b: 158, x0: -12, x1: 30, y0: 0, y1: 2400, xs: [-10, 0, 10, 20, 30], ys: [0, 800, 1600, 2400], xl: '', yl: 'mm' }); g.tx(36, 168, '°C', 9, 'end'); A.area(grenze, () => 0, -7, 30, 'fill:#d8a860;opacity:.45'); g.tx(A.X(29), A.Y(150), T(L3('zu trocken für Wald', '对森林太干', 'too dry for forest')), 9, 'end', 'var(--text)', 600);
    if (s.teil === 'reise') ORT.forEach((o, i) => { const da = i === s.o; if (!da && !s.seen.includes('o:' + i)) return; A.dot(o.t, o.r, o.f, da ? 6 : 4); if (da) A.txt(o.t, o.r, T(o.n), 'var(--text)', 11, o.t > 15 ? 'end' : 'start', o.t > 15 ? -9 : 9, -5); }); else { A.seg(-12, 400, 30, 400, `stroke:${COL.blue};stroke-width:1.6`); A.txt(-11, 400, '400 mm', COL.blue, 10, 'start', 0, -5); if (s.hide) g.tx(190, 70, '?', 26, 'middle', COL.red, 700); else A.dot(s.T, 400, COL.red, 5.5); }
  },
  build(s, k) {
    if (s.teil === 'lauf') { const X = km => 0.95 - km * 0.0026 - 0.2, xk = X(s.e * 160), xb = X(s.e ? 50 : 0); k.box(2.3, 0.06, 1.15, 0x93a083, 0, 0.03, 0); k.box(1.15 - xb, 0.064, 1.15, 0x5f7a4a, (1.15 + xb) / 2, 0.034, 0); pflanzen(k, 'taiga', xb, 1.13); k.label(V(-1.0, 0.2, 0.5), T(L3('Norden', '北', 'north'))); if (s.hide) { k.label(V(0.1, 0.5, 0), '?'); return null; } k.box(0.02, 0.4, 1.15, k.glass(0xc44832, 0.55), xk, 0.26, 0); k.label(V(xk, 0.5, 0.5), nz(s.e * 160) + ' km'); return null; }
    const art = s.teil === 'reise' ? ORT[s.o].v : s.hide ? null : artRegel(s); k.box(2.1, 0.06, 1.15, art ? BODEN[art] : 0xb0aa9a, 0, 0.03, 0); if (art) pflanzen(k, art, -1.05, 1.05); else k.label(V(0, 0.4, 0), '?');
    const r = s.teil === 'reise' ? ORT[s.o].r : 400, t = s.teil === 'reise' ? ORT[s.o].t : s.T; k.cyl(0.07, 0.9, k.glass(0xbfd8e8, 0.3), 0.97, 0.47, 0.52); k.cyl(0.06, r / 2400 * 0.88, 0x3f7fd0, 0.97, 0.03 + r / 2400 * 0.44, 0.52); k.label(V(0.97, 0.94, 0.52), nz(r) + ' mm'); if (!(s.teil === 'regel' && s.hide)) k.label(V(-1.05, 0.55, 0.5), nz(t) + ' °C'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.zone3d = makeSim({ modell });
