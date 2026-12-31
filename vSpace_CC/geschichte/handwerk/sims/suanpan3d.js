/* The suanpan (Chinese abacus) – lesson HT-B10, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'stab' (o 0…2 beads above, u 0…5 beads below on one rod) | 'zahl' (a b c d digits of a four-digit number) | 'plus' (e start digit 0…9, p 1…9 added, nach shows the result)
   seen 'w:<o>:<u>' · 'z:<number>' · 'p:<rule>' (only when nach is on). numbers from geschichte/shared/zahlen.js. Registers window.Sims.suanpan3d(init). */
import { T, L3, V, THREE, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { gruppe } from '../../shared/figuren.js';
const w = x => s => s.teil === x, PI = Math.PI, HOLZ = 0x5b3420, PERLE = 0x9a5a2c, AKTIV = 0xd0472f;
const ST = [L3('Tausender', '千位', 'thousands'), L3('Hunderter', '百位', 'hundreds'), L3('Zehner', '十位', 'tens'), L3('Einer', '个位', 'ones')];
const zahl = s => 1000 * s.a + 100 * s.b + 10 * s.c + s.d, dig = (label) => ({ t: 'sl', min: 0, max: 9, step: 1, fmt: v => String(v), label, vis: w('zahl') });
const REGEL = {
  direkt: (e, p) => fill(L3('Perlen direkt zum Balken schieben: +{p}.', '直接拨珠靠梁：+{p}。', 'Push beads straight to the beam: +{p}.'), { p }),
  fuenf: (e, p) => fill(L3('Unten reichen die Perlen nicht: +5 oben, dafür −{q} unten.', '下珠不够：上珠 +5，下珠 −{q}。', 'Not enough beads below: +5 above, −{q} below.'), { q: 5 - p % 5 }) + (p > 5 ? ' ' + T(L3('Das macht den Übertrag auf die Fünf.', '这样就凑成了五。', 'This makes up the five.')) : ''),
  zehn: (e, p) => fill(L3('Der Stab ist zu voll: −{q} hier, +1 beim linken Nachbarn.', '这一档放不下：本档 −{q}，左边一档 +1。', 'The rod is too full: −{q} here, +1 on the left neighbour.'), { q: 10 - p })
};
/** beads per rod, left to right: [above, below] */
const lage = s => (s.teil === 'stab' ? [[0, 0], [0, 0], [s.o, s.u], [0, 0], [0, 0]] : (s.teil === 'zahl' ? [0, s.a, s.b, s.c, s.d] : (r => [0, 0, 0, s.nach ? r.uebertrag : 0, s.nach ? r.neu : s.e])(Z.perlPlus(s.e, s.p))).map(z => [z >= 5 ? 1 : 0, z % 5]));
const modell = {
  cam: [V(0, 2.55, 1.55), V(0, 0.0, 0.06)], schem: s => ({ stab: L3('Der Wert eines Stabes', '一档的数值', 'The value of one rod'), zahl: L3('Die eingestellte Zahl', '拨出的数', 'The number that is set'), plus: L3('Der Rechenweg', '拨珠的方法', 'How the beads move') })[s.teil],
  init: { teil: 'stab', o: 0, u: 0, a: 0, b: 0, c: 0, d: 0, e: 7, p: 1, nach: false },
  ctl: {
    o: { t: 'sl', min: 0, max: 2, step: 1, fmt: v => String(v), label: L3('Perlen oben am Balken', '靠梁的上珠', 'Beads above at the beam'), vis: w('stab') }, u: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => String(v), label: L3('Perlen unten am Balken', '靠梁的下珠', 'Beads below at the beam'), vis: w('stab') },
    a: dig(ST[0]), b: dig(ST[1]), c: dig(ST[2]), d: dig(ST[3]),
    e: { t: 'sl', min: 0, max: 9, step: 1, fmt: v => String(v), label: L3('Am Anfang steht', '原来的数', 'At the start'), vis: w('plus') }, p: { t: 'sl', min: 1, max: 9, step: 1, fmt: v => '+' + v, label: L3('Dazu kommt', '加上', 'Add'), vis: w('plus') }, nach: { t: 'tog', label: L3('Perlen verschieben', '拨珠', 'Move the beads'), vis: w('plus') }
  },
  see: s => (s.hide ? [] : s.teil === 'stab' ? [`w:${s.o}:${s.u}`] : s.teil === 'zahl' ? ['z:' + zahl(s)] : s.nach ? ['p:' + Z.perlPlus(s.e, s.p).regel] : []),
  ro(s) {
    if (s.teil === 'stab') return fill(L3('{o} · 5 + {u} · 1 = {w}', '{o} × 5 + {u} × 1 = {w}', '{o} · 5 + {u} · 1 = {w}'), { o: s.o, u: s.u, w: Z.perlWert(s.o, s.u) });
    if (s.teil === 'zahl') return fill(L3('Eingestellt: {z}', '拨出的数：{z}', 'Set: {z}'), { z: zahl(s) });
    return s.nach ? `${s.e} + ${s.p} = ${s.e + s.p}. ` + REGEL[Z.perlPlus(s.e, s.p).regel](s.e, s.p) : fill(L3('Auf dem Einerstab steht {e}.', '个位上是 {e}。', 'The ones rod shows {e}.'), { e: s.e });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'stab') { const x = Z.perlWert(s.o, s.u); for (let i = 0; i < 15; i++) g.rect(20 + i * 20, 96, 17, 26, `fill:${i < x ? (i < 5 * s.o ? COL.blue : COL.red) : 'var(--line)'}`); g.tx(170, 62, String(x), 34, 'middle', 'var(--text)', 700); g.tx(20, 146, T(L3('blau: Perlen oben (je 5)', '蓝色：上珠（每颗 5）', 'blue: beads above (5 each)')), 11, 'start', COL.blue, 700); g.tx(20, 163, T(L3('rot: Perlen unten (je 1)', '红色：下珠（每颗 1）', 'red: beads below (1 each)')), 11, 'start', COL.red, 700); return; }
    if (s.teil === 'zahl') { [s.a, s.b, s.c, s.d].forEach((z, i) => { const x = 50 + i * 80; g.rect(x - 34, 34, 68, 92, 'fill:none;stroke:var(--line);stroke-width:1.5'); g.tx(x, 94, String(z), 38, 'middle', z ? COL.red : COL.grey, 700); g.tx(x, 146, T(ST[i]), 11, 'middle', 'var(--text)', 700); }); return; }
    const r = Z.perlPlus(s.e, s.p); g.tx(170, 46, `${s.e} + ${s.p} = ${s.nach ? s.e + s.p : '…'}`, 26, 'middle', 'var(--text)', 700); if (!s.nach) return;
    const B = r.regel === 'zehn' ? [[T(ST[2]), '+1', COL.green], [T(ST[3]), '−' + (10 - s.p), COL.red]] : r.regel === 'fuenf' ? [[T(L3('oben', '上珠', 'above')), '+5', COL.green], [T(L3('unten', '下珠', 'below')), '−' + (5 - s.p % 5), COL.red]] : [[T(ST[3]), '+' + s.p, COL.green]];
    B.forEach(([n, v, c], i) => { const x = B.length === 1 ? 170 : 100 + i * 140; g.rect(x - 52, 72, 104, 66, `fill:none;stroke:${c};stroke-width:2`); g.tx(x, 94, n, 12, 'middle', 'var(--text)', 700); g.tx(x, 126, v, 24, 'middle', c, 700); });
  },
  build(s, k) {
    k.box(2.6, 0.04, 1.7, 0xc9a57c, 0, -0.05, 0.02); const P = 0.32, B = 0.23, r = 0.125, h = 0.115, top = -0.24, x0 = -2 * P, o = [], put = q => (o.push(q), q), L = lage(s);
    // the frame lies on the table: z towards the viewer, the beam at z = top
    const zO = top - 0.38, zU = top + 0.86; [[zO - 0.04], [zU + 0.04]].forEach(([z]) => put(k.box(5 * P + 0.18, 0.14, 0.08, HOLZ, 0, 0.09, z))); [-1, 1].forEach(e => put(k.box(0.08, 0.14, zU - zO + 0.16, HOLZ, e * (2.5 * P + 0.05), 0.09, (zU + zO) / 2))); put(k.box(5 * P + 0.1, 0.12, 0.05, HOLZ, 0, 0.09, top));
    const perle = (x, z, an) => { const b = k.add(new THREE.SphereGeometry(r, 26, 16), an ? AKTIV : PERLE, x, 0.09, z); b.scale.set(1.1, 0.82, h / (2 * r)); return b; };
    for (let i = 0; i < 5; i++) { const x = x0 + i * P, [ob, un] = L[i]; k.rod(V(x, 0.09, zO), V(x, 0.09, zU), 0.014, 0xcbb98f); const f = 0.03; for (let j = 0; j < 2; j++) { const an = j < ob; perle(x, an ? top - f - h * (j + 0.5) : zO + h * (1 - j + 0.5), an); } for (let j = 0; j < 5; j++) { const an = j < un; perle(x, an ? top + f + h * (j + 0.5) : zU - h * (4 - j + 0.5), an); } }
    if (s.teil === 'stab') { k.label(V(0.98, 0.16, zO + 0.14), T(L3('oben: je 5', '上珠：每颗 5', 'above: 5 each'))); k.label(V(0.98, 0.16, top + 0.42), T(L3('unten: je 1', '下珠：每颗 1', 'below: 1 each'))); k.label(V(-0.98, 0.16, top), T(L3('Balken', '横梁', 'beam'))); }
    else [0, 1, 2, 3].forEach(i => { if (s.teil === 'zahl' || i > 1) k.label(V(x0 + (i + 1) * P, 0.2, zO - 0.1), T(s.teil === 'zahl' ? L3(['T', 'H', 'Z', 'E'][i], ['千', '百', '十', '个'][i], ['Th', 'H', 'T', 'O'][i]) : ST[i]).replace(/^(ones|tens|Einer|Zehner)$/, m => m)); });
  }
};
window.Sims = window.Sims || {};
window.Sims.suanpan3d = makeSim({ modell });
