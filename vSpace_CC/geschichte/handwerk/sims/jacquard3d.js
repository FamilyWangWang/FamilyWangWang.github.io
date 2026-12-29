/* Jacquard loom: holes in cards lift the warp threads – lesson HT-B06, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'karte' (k card 'a'…'e') | 'stoff' (art 'leinwand' | 'koeper' | 'herz', r weft rows 0…32) | 'bit' (n places 1…10)
   seen 'k:<k>' · 's:<art>:<r>' · 'b:<n>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.jacquard3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, ROT = 0xb23a3a, CREME = 0xeee2c4, KARTON = 0xb58a4e, HOLZ = 0x8f6238;
const ART = { leinwand: L3('Leinwand', '平纹', 'plain weave'), koeper: L3('Köper', '斜纹', 'twill'), herz: L3('Herz', '心形', 'heart') };
const modell = {
  cam: [V(0.55, 1.05, 1.95), V(0, 0.42, 0)], schem: s => (s.teil === 'karte' ? L3('Karte und Kettfäden', '卡片与经线', 'Card and warp threads') : s.teil === 'stoff' ? L3('Der Kartensatz', '整套卡片', 'The set of cards') : L3('Eine Karte mit n Stellen', '有 n 个位置的卡片', 'A card with n places')),
  init: { teil: 'karte', k: 'e', art: 'leinwand', r: 0, n: 1 },
  ctl: { k: { t: 'seg', many: true, label: L3('Karte (● = Loch)', '卡片（● = 孔）', 'Card (● = hole)'), opts: ['a', 'b', 'c', 'd', 'e'].map(v => [v, Z.LOCH[v].replace(/1/g, '●').replace(/0/g, '○')]), vis: w('karte') }, art: { t: 'seg', label: L3('Muster', '花纹', 'Pattern'), opts: Object.keys(ART).map(v => [v, ART[v]]), vis: w('stoff') }, r: { t: 'sl', min: 0, max: 32, step: 8, fmt: v => nz(v), label: L3('Gewebte Reihen', '织好的行数', 'Rows woven'), vis: w('stoff') }, n: { t: 'sl', min: 1, max: 10, step: 1, fmt: v => nz(v), label: L3('Stellen auf der Karte', '卡片上的位置数', 'Places on the card'), vis: w('bit') } },
  see: s => (s.hide ? [] : s.teil === 'karte' ? ['k:' + s.k] : s.teil === 'stoff' ? [`s:${s.art}:${s.r}`] : ['b:' + s.n]),
  ro: s => (s.teil === 'karte' ? fill(L3('{n} von 8 Kettfäden sind gehoben.', '8 根经线中有 {n} 根被提起。', '{n} of 8 warp threads are lifted.'), { n: Z.LOCH[s.k].split('1').length - 1 }) : s.teil === 'stoff' ? fill(L3('{r} Reihen gewebt. Der Kartensatz hat {k} verschiedene Karten.', '织了 {r} 行。整套有 {k} 张不同的卡片。', '{r} rows woven. The set has {k} different cards.'), { r: s.r, k: Z.kartenZahl(s.art) }) : fill(L3('{n} Stellen, jede mit oder ohne Loch: {k} verschiedene Karten.', '{n} 个位置，每个有孔或无孔：{k} 种不同的卡片。', '{n} places, each with or without a hole: {k} different cards.'), { n: s.n, k: nz(2 ** s.n, 0) })),
  draw(s, g) {
    if (s.teil === 'karte') { const L = Z.LOCH[s.k]; g.rect(28, 30, 284, 40, 'fill:#d6b989'); for (let i = 0; i < 8; i++) { const x = 50 + i * 34, an = L[i] === '1'; if (an) g.dot(x, 50, '#2a241c', 8); else g.s.el('circle', { cx: x, cy: 50, r: 8, style: 'fill:none;stroke:#8a744e;stroke-width:1.2' }); if (!s.hide) { g.dot(x, an ? 116 : 146, COL.red, 6); g.line(x, 74, x, an ? 108 : 138, 'stroke:var(--line);stroke-width:1.2'); } } if (s.hide) g.tx(170, 135, '?', 30, 'middle', COL.red, 700); else { g.tx(6, 119, T(L3('oben', '上', 'up')), 9, 'start'); g.tx(6, 149, T(L3('unten', '下', 'down')), 9, 'start'); } return; }
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'stoff') { const n = Z.kartenZahl(s.art), h = 160 / n; for (let r = 0; r < n; r++) for (let i = 0; i < 16; i++) { const an = Z.hebt(s.art, r, i), cy = 10 + (r + 0.5) * h; if (an) g.dot(90 + i * 10.5, cy, COL.red, Math.min(4, h * 0.4)); else g.dot(90 + i * 10.5, cy, 'var(--line)', Math.min(2, h * 0.2)); } g.tx(20, 94, n + ' ×', 15, 'start', 'var(--text)', 700); return; }
    const a = g.axes({ x0: 0, x1: 10.4, y0: 0, y1: 1080, xs: [2, 4, 6, 8, 10], ys: [256, 512, 1024], xl: 'n', yl: T(L3('Karten', '卡片', 'cards')), l: 42 }); for (let i = 1; i <= s.n; i++) a.dot(i, 2 ** i, i === s.n ? COL.red : COL.gold, i === s.n ? 5 : 3);
  },
  build(s, k) {
    const karte = (x, y, z, L, b = 0.62, h = 0.12, kipp = 0) => { const o = [k.box(b, h, 0.012, KARTON, x, y, z)]; for (let i = 0; i < L.length; i++) if (L[i] === '1') { const c = k.cyl(Math.min(0.018, b / L.length * 0.34), 0.016, 0x1d1812, x - b / 2 + (i + 0.5) * b / L.length, y, z, 14); c.rotation.x = Math.PI / 2; c.castShadow = false; o.push(c); } return o; };
    if (s.teil === 'bit') { const n = s.hide ? 1 : s.n, N = Math.min(2 ** n, 64), sp = N <= 8 ? 2 : N <= 32 ? 4 : 8, ze = Math.ceil(N / sp), br = Math.min(0.62, 1.7 / sp - 0.05), hh = Math.min(0.12, 0.95 / ze - 0.02); for (let i = 0; i < N; i++) karte((i % sp - (sp - 1) / 2) * (br + 0.05), 0.95 - Math.floor(i / sp) * (hh + 0.02) - hh / 2, 0, i.toString(2).padStart(n, '0'), br, hh); if (2 ** n > 64) k.label(V(0, 1.02, 0.02), fill(L3('… {k} Karten, hier 64 davon', '……共 {k} 张，这里显示 64 张', '… {k} cards, 64 of them shown'), { k: nz(2 ** n, 0) })); return; }
    if (s.teil === 'karte') {
      const L = Z.LOCH[s.k]; k.box(1.2, 0.03, 1.2, 0x7a5a3c, 0, 0.0, 0); [-0.5, 0.5].forEach(x => { k.box(0.05, 1.0, 0.05, HOLZ, x, 0.5, -0.05); }); k.box(1.05, 0.05, 0.08, HOLZ, 0, 1.0, -0.05); karte(0, 0.9, 0.08, L, 0.78, 0.13);
      for (let i = 0; i < 8; i++) { const x = -0.39 + (i + 0.5) * 0.0975, an = !s.hide && L[i] === '1', y = an ? 0.42 : 0.26; k.rod(V(x, 0.26, -0.55), V(x, y, -0.05), 0.009, ROT); k.rod(V(x, y, -0.05), V(x, 0.26, 0.5), 0.009, ROT); k.rod(V(x, y, -0.05), V(x, 0.8, -0.05), 0.004, 0xbfb7a6); }
      if (!s.hide) { k.rod(V(-0.62, 0.305, 0.12), V(0.62, 0.305, 0.12), 0.011, CREME); const f = k.ball(0.05, 0x6b4a2e, 0.66, 0.305, 0.12); f.scale.set(1.9, 0.6, 0.8); k.label(V(0.68, 0.33, 0.12), T(L3('Schussfaden', '纬线', 'weft thread'))); } k.label(V(-0.45, 0.28, 0.45), T(L3('Kettfäden', '经线', 'warp threads'))); return;
    }
    const n = s.hide ? 0 : s.r, a = 0.052, z0 = -0.72; k.box(1.1, 0.03, 1.8, 0x7a5a3c, 0, 0.0, 0.05); for (let i = 0; i < 16; i++) k.rod(V((i - 7.5) * a, 0.05, z0), V((i - 7.5) * a, 0.05, 0.94), 0.008, ROT);
    const ge = new THREE.BoxGeometry(a * 0.94, 0.02, 0.048 * 0.94), je = [[], []]; for (let r = 0; r < n; r++) for (let i = 0; i < 16; i++) je[Z.hebt(s.art, r, i) ? 1 : 0].push([(i - 7.5) * a, z0 + (r + 0.5) * 0.048]); je.forEach((l, q) => { if (!l.length) return; const im = new THREE.InstancedMesh(ge.clone(), k.mat(q ? ROT : CREME), l.length), M = new THREE.Matrix4(); l.forEach(([x, z], i) => im.setMatrixAt(i, M.makeTranslation(x, 0.066, z))); im.receiveShadow = true; k.dyn.add(im); });
    const N = Z.kartenZahl(s.art), zeig = Math.min(N, 16); for (let r = 0; r < zeig; r++) karte(0, 0.3 + (r % 8) * 0.09, -0.84 - (r > 7 ? 0.05 : 0), Array.from({ length: 16 }, (_, i) => (Z.hebt(s.art, r, i) ? '1' : '0')).join(''), 0.84, 0.075); k.label(V(0.5, 0.36, -0.84), nz(N) + ' ' + T(L3('Karten', '张卡片', 'cards')));
  }
};
window.Sims = window.Sims || {};
window.Sims.jacquard3d = makeSim({ modell });
