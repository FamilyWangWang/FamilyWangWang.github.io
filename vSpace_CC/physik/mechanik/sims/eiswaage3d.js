/* Density of ice with nothing but a kitchen scale – lesson M-C36, built on mathe/idee/sims/kit3d.js (ES module).
   model: scale with a beaker of water set to zero; water 1 g/cm³, ice 0.92 g/cm³, piece of 100 cm³ = 92 g; stone 100 cm³ = 250 g; needle and thread without volume and mass.
   floating: the scale shows the mass; completely under water, not touching the bottom: the scale shows the mass of the displaced water (whoever holds the body supplies or takes the rest).
   keys teil 'eis' (z 0 beside, 1 floats, 2 pushed under by a needle) | 'stein' (z 0 beside, 1 hangs on a thread under water, 2 lies on the bottom) | 'genau' (g volume 10 … 200 cm³, readings rounded to whole grams)
   seen 'e:<z>' · 's:<z>' · 'g:<g>'. Registers window.Sims.eiswaage3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), RHO = 0.92;
const zeigt = s => (s.teil === 'eis' ? [0, 92, 100][s.z] : s.teil === 'stein' ? [0, 100, 250][s.z] : Math.round(s.g));
const bereich = g => { const m = Math.round(g * RHO), v = Math.round(g); return { m, v, a: (m - 0.5) / (v + 0.5), b: (m + 0.5) / (v - 0.5) }; };
const modell = {
  cam: [V(0.15, 1.15, 2.15), V(0, 0.5, 0)], schem: s => (s.teil === 'genau' ? L3('Welche Dichten passen zu den Anzeigen?', '哪些密度与读数相符？', 'Which densities fit the readings?') : L3('Anzeige der Waage', '秤的读数', 'Reading of the scale')), init: { teil: 'eis', z: 0, g: 10 },
  ctl: {
    ze: { t: 'seg', label: L3('Eis', '冰', 'Ice'), opts: [[0, L3('daneben', '放在旁边', 'beside')], [1, L3('schwimmt', '漂浮', 'floats')], [2, L3('ganz untergetaucht', '完全压入水中', 'completely under water')]], vis: w('eis'), on: s => { s.z = s.ze; } },
    zs: { t: 'seg', label: L3('Stein', '石头', 'Stone'), opts: [[0, L3('daneben', '放在旁边', 'beside')], [1, L3('hängt im Wasser', '悬在水中', 'hangs in the water')], [2, L3('liegt am Boden', '躺在杯底', 'lies on the bottom')]], vis: w('stein'), on: s => { s.z = s.zs; } },
    g: { t: 'sl', min: 10, max: 200, step: 10, fmt: v => nz(v) + ' cm³', label: L3('Größe des Eisstücks', '冰块的大小', 'Size of the piece of ice'), vis: w('genau') }
  },
  ready: s => { s.ze = s.z; s.zs = s.z; },
  see: s => (s.hide ? [] : [s.teil === 'eis' ? 'e:' + s.z : s.teil === 'stein' ? 's:' + s.z : 'g:' + s.g]),
  ro: s => { if (s.teil === 'genau') { const b = bereich(s.g); return fill(L3('Schwimmend {m} g, untergetaucht {v} g. Die Dichte liegt zwischen {a} und {b} g/cm³.', '漂浮时 {m} g，压入水中 {v} g。密度在 {a} 到 {b} g/cm³ 之间。', 'Floating {m} g, pushed under {v} g. The density lies between {a} and {b} g/cm³.'), { m: nz(b.m), v: nz(b.v), a: nz(b.a, 2), b: nz(b.b, 2) }); } return fill(L3('Die Waage zeigt {x} g.', '秤显示 {x} g。', 'The scale shows {x} g.'), { x: nz(zeigt(s)) }); },
  draw(s, g) {
    if (s.teil === 'genau') {
      const X = r => 30 + (r - 0.8) / 0.22 * 290, y = 110; g.line(X(0.8), y, X(1.02), y, 'stroke:var(--text);stroke-width:1.4'); for (let i = 0; i <= 4; i++) { const r = 0.8 + i * 0.05; g.line(X(r), y - 4, X(r), y + 4, 'stroke:var(--text);stroke-width:1.2'); g.tx(X(r), y + 17, nz(r, 2), 10); } g.tx(X(1.02), y + 33, 'g/cm³', 10, 'end');
      if (s.hide) { g.tx(170, 80, '?', 30, 'middle', COL.red, 700); return; }
      const b = bereich(s.g); g.rect(X(b.a), y - 42, X(b.b) - X(b.a), 26, `fill:${COL.blue};opacity:0.55;stroke:var(--text);stroke-width:0.8`); g.line(X(RHO), y - 50, X(RHO), y, `stroke:${COL.red};stroke-width:1.6;stroke-dasharray:4 3`); g.tx(X(RHO), y - 56, T(L3('Eis im Modell', '模型中的冰', 'ice in the model')), 10, 'middle', COL.red, 700); g.tx(170, 24, `${nz(b.m)} g : ${nz(b.v)} g`, 13, 'middle', 'var(--text)', 700); return;
    }
    const st = s.teil === 'stein', max = st ? 250 : 100, H = v => v / max * 100, N = st ? [L3('hängt im Wasser', '悬在水中', 'hangs in the water'), L3('liegt am Boden', '躺在杯底', 'lies on the bottom')] : [L3('schwimmt', '漂浮', 'floats'), L3('untergetaucht', '压入水中', 'under water')], W = st ? [100, 250] : [92, 100];
    g.line(40, 140, 320, 140, 'stroke:var(--text);stroke-width:1.4');
    [0, 1].forEach(i => { const x = 75 + i * 130, da = s.z === i + 1, war = s.seen.includes((st ? 's:' : 'e:') + (i + 1)); g.tx(x + 30, 156, T(N[i]), 10.5, 'middle', 'var(--text)', da ? 700 : 500); if (s.hide && da) { g.tx(x + 30, 100, '?', 28, 'middle', COL.red, 700); return; } if (!da && !war) return; g.rect(x, 140 - H(W[i]), 60, H(W[i]), `fill:${i ? COL.blue : COL.gold};opacity:${da ? 1 : 0.35};stroke:var(--text);stroke-width:0.8`); g.tx(x + 30, 133 - H(W[i]), nz(W[i]) + ' g', 12, 'middle', 'var(--text)', 700); });
  },
  build(s, k) {
    const st = s.teil === 'stein', gn = s.teil === 'genau', z = gn ? 2 : s.z, vol = gn ? s.g : 100, a = 0.25 * Math.cbrt(vol / 100), r = 0.155, lv = 0.62 + (z ? (st ? 0.07 : z === 1 ? 0.065 : 0.07 * vol / 100) : 0), boden = 0.2;
    k.box(2.4, 0.04, 1.4, 0xb98d5c, 0, -0.02, 0); k.box(0.95, 0.12, 0.8, 0xe8ecef, 0, 0.06, 0); k.cyl(0.36, 0.02, 0xb9c2c8, 0, 0.13, 0, 40); k.box(0.34, 0.07, 0.01, 0x24332b, 0, 0.06, 0.405);
    k.cyl(0.34, 0.03, k.glass(0xffffff, 0.5), 0, 0.16, 0, 40); k.cyl(0.345, 0.75, k.glass(0xffffff, 0.14), 0, 0.53, 0, 40); k.cyl(0.33, lv - 0.18, k.glass(0x5fb4e0, 0.3), 0, (lv + 0.18) / 2, 0, 40);
    k.label(V(0, 0.0, 0.5), s.hide ? '? g' : gn ? `${nz(bereich(s.g).m)} g / ${nz(bereich(s.g).v)} g` : nz(zeigt(s)) + ' g');
    if (st) { const y = z === 2 ? boden + r : z === 1 ? 0.42 : r; if (!z) { k.ball(r, 0x7b6f66, 0.85, y, 0.1); k.label(V(0.85, 2 * r + 0.02, 0.1), '250 g, 100 cm³'); return; } k.ball(r, 0x7b6f66, 0, y, 0);
      k.cyl(0.02, 1.25, 0x6b747b, -0.75, 0.625, -0.1); k.rod(V(-0.75, 1.22, -0.1), V(0, 1.22, 0), 0.018, 0x6b747b); k.cyl(0.14, 0.02, 0x59636a, -0.75, 0.01, -0.1); if (z === 1) k.rod(V(0, y + r, 0), V(0, 1.22, 0), 0.006, 0x222222); else k.tube([V(0, y + r, 0), V(0.1, 0.6, 0.05), V(-0.06, 0.85, 0.03), V(0.05, 1.05, 0), V(0, 1.22, 0)], 0.006, 0x222222); return; }
    const eis = (x, y, zz) => { const o = k.box(a, a, a, k.mat(0xdaf1fb, { transparent: true, opacity: 0.85, roughness: 0.2 }), x, y, zz); o.rotation.y = 0.5; };
    if (!z) { eis(0.85, a / 2, 0.1); k.label(V(0.85, a + 0.02, 0.1), '100 cm³'); return; }
    if (z === 1) { eis(0, lv - 0.42 * a, 0); return; }
    const y = lv - a / 2 - 0.03; eis(0, y, 0); k.rod(V(0, y + a / 2, 0), V(0, 1.1, 0), 0.008, 0x8a9299); k.ball(0.03, 0xc62828, 0, 1.12, 0); k.arrow(V(0.14, 1.18, 0), V(0.14, 0.98, 0), 0.012, 0xd84315);
  }
};
window.Sims = window.Sims || {};
window.Sims.eiswaage3d = makeSim({ modell });
