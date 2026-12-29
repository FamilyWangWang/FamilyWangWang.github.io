/* Paper bridge – lesson TB-B05, built on mathe/idee/sims/kit3d.js (ES module).
   keys form 'flach' | 'u' | 'zick2' (zigzag 2 cm high) | 'zick1' (zigzag 1 cm high) | 'wabe' (corrugated board, 3 sheets), m load in g 0…1000 step 20, x position of the load 'mitte' | 'rand', schnitt (cross-section labels)
   seen '<form>:<max>' when the bridge collapses · 'h:<form>:<m>' holds. Model values for one A4 sheet (5 g), gap 20 cm. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const FORM = { flach: [10, 5, 0], u: [120, 5, 2], zick2: [260, 5, 2], zick1: [140, 5, 1], wabe: [900, 15, 1] };
const NAME = { flach: L3('flach', '平放', 'flat'), u: L3('Ränder hochgeknickt', '两边折起', 'edges folded up'), zick2: L3('Zickzack, 2 cm hoch', '锯齿形，高 2 cm', 'zigzag, 2 cm high'), zick1: L3('Zickzack, 1 cm hoch', '锯齿形，高 1 cm', 'zigzag, 1 cm high'), wabe: L3('Wellpappe, 3 Blätter', '瓦楞纸板，3 张纸', 'corrugated, 3 sheets') };
const maxi = s => FORM[s.form][0] * (s.x === 'rand' ? 2 : 1), bruch = s => s.m > maxi(s), biegung = s => (bruch(s) ? 1 : 0.35 * s.m / maxi(s));
const quer = f => { const B = 21; if (f === 'flach') return [[-10.5, 0], [10.5, 0]]; if (f === 'u') return [[-8.5, 2], [-8.5, 0], [8.5, 0], [8.5, 2]]; const H = f === 'zick2' ? 2 : 1, n = f === 'zick2' ? 8 : 16, br = f === 'wabe' ? 20 : 14, p = []; for (let i = 0; i <= n; i++) p.push([-br / 2 + br * i / n, i % 2 ? H : 0]); return p; };
const modell = {
  cam: [V(0.95, 0.75, 1.5), V(0, 0.28, 0)], schem: L3('Querschnitt der Brücke', '桥的横截面', 'Cross-section of the bridge'),
  init: { form: 'flach', m: 0, x: 'mitte' },
  ctl: {
    form: { t: 'seg', many: true, label: L3('Papier falten', '折纸方式', 'Fold the paper'), opts: Object.keys(FORM).map(f => [f, NAME[f]]), on: s => { s.m = 0; } },
    m: { t: 'sl', min: 0, max: 1000, step: 20, fmt: v => nz(v) + ' g', label: L3('Last', '载重', 'Load') },
    x: { t: 'seg', label: L3('Last steht', '载重放在', 'Load stands'), opts: [['mitte', L3('in der Mitte', '中间', 'in the middle')], ['rand', L3('nahe am Rand', '靠近边上', 'near the edge')]], on: s => { s.m = 0; } }
  },
  see: s => (s.hide ? [] : bruch(s) ? ['b:' + s.form + ':' + s.x] : ['h:' + s.form + ':' + s.m]),
  ro: s => (bruch(s) ? fill(L3('Eingestürzt bei {m} g!', '{m} g 时塌了！', 'Collapsed at {m} g!'), { m: s.m }) : fill(L3('Trägt {m} g. Eigene Masse der Brücke: {e} g', '承住了 {m} g。桥自身质量：{e} g', 'Carries {m} g. Mass of the bridge itself: {e} g'), { m: s.m, e: FORM[s.form][1] })),
  draw(s, g) {
    const p = quer(s.form), S = 13, y0 = s.form === 'flach' ? 80 : 95, X = x => 170 + x * S, Y = y => y0 - y * S; if (s.form === 'wabe') [0, 1].forEach(h => g.line(X(-10), Y(h), X(10), Y(h), 'stroke:' + COL.gold + ';stroke-width:3')); g.path(p.map(([x, y]) => [X(x), Y(y)]), 'stroke:' + COL.blue + ';stroke-width:3;stroke-linejoin:round');
    const H = s.form === 'flach' ? 0 : FORM[s.form][2]; if (H) { g.line(26, Y(0), 26, Y(H), 'stroke:' + COL.red + ';stroke-width:2'); g.tx(26, Y(0) + 16, H + ' cm', 11, 'middle', COL.red, 700); }
    g.tx(170, 34, T(NAME[s.form]), 13, 'middle', 'var(--text)', 700); const xs = s.seen.filter(q => q.startsWith('b:')).map(q => q.split(':')).filter(q => q[2] === 'mitte').map(q => q[1]); if (!s.hide) xs.forEach((f, i) => { const b = 128 + i * 11; if (i < 5) { g.tx(170, b, T(NAME[f]), 9, 'end', 'var(--muted)', 600); g.tx(180, b, '≤ ' + FORM[f][0] + ' g', 9, 'start', 'var(--text)', 700); } });
  },
  build(s, k) {
    k.box(1.9, 0.03, 0.9, 0xc79a63, 0, -0.011, 0); const M = 0.025, Yo = 0.36, L = 29.7, br = s.hide ? 0 : biegung(s), ein = !s.hide && bruch(s); [-1, 1].forEach(d => { [0, 1, 2, 3].forEach(i => k.box(0.42, 0.085, 0.62, [0x7a3b3b, 0x355c7d, 0x4e7a51, 0x8a6a3a][i], d * (10 * M + 0.21) + (i % 2) * 0.006, 0.05 + i * 0.09, 0)); });
    const q = quer(s.form), rows = [q]; if (s.form === 'wabe') rows.push([[-10, 0], [10, 0]], [[-10, 1.02], [10, 1.02]]);
    const n = 40, durch = u => { const a = Math.abs(u) * L / 2; if (a >= 10) return ein ? (a - 10) * 0.35 : 0; const t = a / 10; return ein ? -(1 - t) * 12.5 : -br * 1.6 * (1 - t * t); };
    rows.forEach((r, ri) => { const pos = [], idx = []; for (let i = 0; i <= n; i++) { const u = i / n * 2 - 1; r.forEach(([z, y]) => { pos.push(u * L / 2 * M, Yo + 0.012 + y * M * (ein ? 0.45 : 1) + durch(u) * M, z * M); }); } const c = r.length; for (let i = 0; i < n; i++) for (let j = 0; j < c - 1; j++) { const a = i * c + j; idx.push(a, a + 1, a + c, a + 1, a + c + 1, a + c); } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); const flat = geo.toNonIndexed(); flat.computeVertexNormals(); geo.dispose(); const o = k.add(flat, new THREE.MeshStandardMaterial({ color: s.form === 'wabe' ? (ri ? 0xd9b98a : 0xc9a271) : 0xf7f7f2, side: THREE.DoubleSide, roughness: 0.8 }), 0, 0, 0); o.castShadow = true; });
    if (s.m) { const px = s.x === 'rand' ? 6 * M : 0, H = s.form === 'flach' ? 0 : FORM[s.form][2], y = Yo + 0.014 + H * M * (ein ? 0.45 : 1) + durch(px / (L / 2 * M)) * M, r = 0.045 + 0.05 * Math.cbrt(s.m / 1000), h = r * 1.5; k.box(0.13, 0.008, Math.max(0.2, H ? 0.36 : 0.2), 0x8a6a42, px, y + 0.004, 0); k.cyl(r, h, 0x8a9299, px, y + 0.008 + h / 2, 0, 32); k.cyl(r * 0.35, 0.02, 0x59626a, px, y + 0.018 + h, 0, 20); k.label(V(px, y + h + 0.06, 0), s.m + ' g'); }
    k.label(V(0, 0.03, 0.42), '20 cm'); k.rod(V(-0.25, 0.01, 0.38), V(0.25, 0.01, 0.38), 0.005, 0xc44832);
  }
};
window.Sims = window.Sims || {};
window.Sims.papier3d = makeSim({ modell });
