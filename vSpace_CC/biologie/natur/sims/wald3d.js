/* Forest – lesson J-B08, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'stock' (four storeys in summer) | 'jahr' (light on the ground through the year)
   stock: stock 'b' tree 100 % | 's' shrub 15 % | 'k' herb 5 % | 'm' moss 2 % light (beech forest in summer, rounded)      seen 'k:<stock>'
   jahr:  monat 0…5 = February, April, June, August, October, December; baum 'b' beech: 60, 50, 2, 2, 20, 60 % | 'f' spruce: 5 %; anemones flower only in the beech forest in April      seen 'j:<baum>:<monat>'
   Registers window.Sims.wald3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, r01 = i => { const q = Math.sin(i * 127.1 + 3.7) * 43758.5453; return q - Math.floor(q); };
export const LICHT = { b: [60, 50, 2, 2, 20, 60], f: [5, 5, 5, 5, 5, 5] }, STL = { b: 100, s: 15, k: 5, m: 2 };
const MO = [L3('Februar', '二月', 'February'), L3('April', '四月', 'April'), L3('Juni', '六月', 'June'), L3('August', '八月', 'August'), L3('Oktober', '十月', 'October'), L3('Dezember', '十二月', 'December')];
const ST = { b: L3('Baumschicht', '乔木层', 'Tree layer'), s: L3('Strauchschicht', '灌木层', 'Shrub layer'), k: L3('Krautschicht', '草本层', 'Herb layer'), m: L3('Moosschicht', '苔藓层', 'Moss layer') };
const WE = { b: L3('Buche, Eiche; Eichhörnchen, Specht', '山毛榉、橡树；松鼠、啄木鸟', 'beech, oak; squirrel, woodpecker'), s: L3('Hasel, Holunder; Amsel, Haselmaus', '榛树、接骨木；乌鸫、睡鼠', 'hazel, elder; blackbird, dormouse'), k: L3('Farne, Gräser; Reh, Hummel', '蕨类、草；狍子、熊蜂', 'ferns, grasses; roe deer, bumblebee'), m: L3('Moose, Pilze; Käfer, Asseln', '苔藓、蘑菇；甲虫、鼠妇', 'mosses, fungi; beetles, woodlice') }; let uhr = 0;
const BX = [[-0.62, -0.12], [-0.2, 0.08], [0.22, -0.14], [0.62, 0.06]];
const modell = {
  cam: [V(0.35, 0.75, 2.1), V(0, 0.45, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'stock', stock: 'b', monat: 2, baum: 'b' },
  ctl: {
    stock: { t: 'seg', many: true, label: L3('Stockwerk', '层', 'Storey'), opts: ['b', 's', 'k', 'm'].map(x => [x, ST[x]]), vis: w('stock') },
    monat: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => T(MO[v]), label: L3('Monat', '月份', 'Month'), vis: w('jahr') },
    baum: { t: 'seg', label: L3('Wald', '森林', 'Forest'), opts: [['b', L3('Buchen', '山毛榉', 'beech')], ['f', L3('Fichten', '云杉', 'spruce')]], vis: w('jahr') }
  },
  see: s => (s.hide ? [] : s.teil === 'stock' ? ['k:' + s.stock] : [`j:${s.baum}:${s.monat}`]),
  ro: s => (s.teil === 'stock' ? fill(L3('{n}: {l} % des Lichts · {w}', '{n}：{l} % 的光 · {w}', '{n}: {l} % of the light · {w}'), { n: T(ST[s.stock]), l: STL[s.stock], w: T(WE[s.stock]) }) : fill(L3('{m}: {l} % des Lichts kommen am Boden an', '{m}：{l} % 的光照到地面', '{m}: {l} % of the light reaches the ground'), { m: T(MO[s.monat]), l: LICHT[s.baum][s.monat] })),
  draw(s, g) {
    if (s.teil === 'stock') { g.tx(170, 16, T(L3('Licht in den Stockwerken im Sommer', '夏天各层的光照', 'Light in the storeys in summer')), 9.5, 'middle', 'var(--text)', 700); ['b', 's', 'k', 'm'].forEach((x, i) => { const y = 32 + i * 34, da = !s.hide && s.seen.includes('k:' + x); g.tx(120, y + 15, T(ST[x]), 9.5, 'end', x === s.stock ? COL.red : 'var(--text)', 600); if (da) { g.rect(128, y, STL[x] * 1.6, 22, 'fill:' + COL.gold); g.tx(134 + STL[x] * 1.6, y + 15, STL[x] + ' %', 9.5, 'start', 'var(--text)', 700); } else g.tx(132, y + 15, '?', 11, 'start', COL.red, 700); }); return; }
    const A = g.axes({ x0: -0.6, x1: 5.6, y0: 0, y1: 75, ys: [0, 25, 50, 75], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Licht am Waldboden in %', '林地的光照（%）', 'Light on the forest floor in %')), 9.5, 'middle', 'var(--text)', 700); MO.forEach((m, i) => g.tx(A.X(i), 158, T(m), 7.5)); g.tx(120, 174, T(L3('Buchen', '山毛榉', 'beech')), 9, 'middle', COL.green, 700); g.tx(240, 174, T(L3('Fichten', '云杉', 'spruce')), 9, 'middle', COL.blue, 700); if (!s.hide) s.seen.filter(x => x[0] === 'j').forEach(x => { const [, b, m] = x.split(':'); A.dot(+m, LICHT[b][+m], b === 'b' ? COL.green : COL.blue, 4.5); });
  },
  build(s, k) {
    const ja = s.teil === 'jahr', m = ja ? s.monat : 2, fi = ja && s.baum === 'f', h = s.hide, laub = fi ? 1 : [0, 0.12, 1, 1, 0.55, 0][m], Z = 0.32, X = 0.88, an = x => !ja && !h && s.stock === x, hell = (x, c) => (ja || h || an(x) ? c : new THREE.Color(c).lerp(new THREE.Color(0xcfd2c8), 0.62)), rinde = k.mat(ja || h || an('b') ? 0x7c7468 : 0xbab6ae, { roughness: 0.9 });
    k.box(2 * X, 0.07, 2 * Z, k.mat(0x6a4c33, { roughness: 1 }), 0, 0.035, 0); k.box(2 * X, 0.008, 2 * Z, k.mat(fi ? 0x7a5b3c : m === 4 || m === 5 || m === 0 ? 0xa3713d : 0x8a7a45, { roughness: 1 }), 0, 0.073, 0);
    const kro = [];
    BX.forEach(([x, z], i) => { if (fi) { k.cyl(0.02, 0.8, k.mat(0x6b4a33, { roughness: 0.9 }), x, 0.47, z); for (let j = 0; j < 5; j++) { const c = k.add(new THREE.ConeGeometry(0.21 - 0.032 * j, 0.2, 18), k.mat(0x2f5d3a, { roughness: 0.9 }), x, 0.52 + j * 0.095, z); c.castShadow = true; } return; }
      k.cyl(0.026, 0.5, rinde, x, 0.32, z); for (let j = 0; j < 7; j++) { const a = j * 2.4 + i, r = 0.13 + 0.05 * (j % 2), e = V(x + r * Math.cos(a), 0.68 + 0.035 * j, z + r * 0.8 * Math.sin(a)); k.rod(V(x, 0.5 + 0.02 * j, z), e, 0.008, rinde); if (laub > 0.3 || (laub && j % 2)) { const f = k.ball(laub < 0.3 ? 0.035 : 0.115 * (0.75 + 0.25 * laub), k.mat(hell('b', m === 4 ? 0xd08a35 : laub < 0.3 ? 0xb5d36a : 0x4f8f3d), { roughness: 0.9 }), e.x, e.y + 0.02, e.z); f.scale.y = 0.8; kro.push(f); } } });
    if (!fi) [[-0.42, 0.16], [0.02, 0.2], [0.44, 0.18]].forEach(([x, z], i) => { for (let j = 0; j < 5; j++) { const a = j * 1.26 + i, e = V(x + 0.055 * Math.cos(a), 0.2 + 0.015 * j, z + 0.045 * Math.sin(a)); k.rod(V(x, 0.075, z), e, 0.0045, hell('s', 0x7a6248)); if (laub) k.ball(laub < 0.3 ? 0.018 : 0.036, hell('s', m === 4 ? 0xc9a23a : 0x7bb04e), e.x, e.y, e.z); } });
    const kra = fi ? 4 : laub < 0.3 && m !== 1 ? 0 : 22; for (let i = 0; i < kra; i++) { const x = -0.82 + 1.64 * r01(i), z = -Z + 0.04 + (2 * Z - 0.08) * r01(i + 50); for (let j = 0; j < 3; j++) k.rod(V(x, 0.077, z), V(x + 0.022 * Math.cos(j * 2.1), 0.115 + 0.02 * r01(i + j), z + 0.022 * Math.sin(j * 2.1)), 0.0032, hell('k', 0x5c9c48)); if (!ja && i % 4 === 0) k.ball(0.009, hell('k', 0x9b59b6), x, 0.135, z); }
    if (ja && !fi && m === 1 && !h) for (let i = 0; i < 70; i++) { const b = k.ball(0.011, 0xffffff, -0.84 + 1.68 * r01(i + 200), 0.108, -Z + 0.03 + (2 * Z - 0.06) * r01(i + 300)); b.scale.y = 0.45; }
    const mo = ja && !fi && laub < 0.3 ? 10 : 18; for (let i = 0; i < mo; i++) { const b = k.ball(0.03, hell('m', 0x7f9a3e), -0.8 + 1.6 * r01(i + 80), 0.077, -Z + 0.04 + (2 * Z - 0.08) * r01(i + 130)); b.scale.y = 0.35; }
    const L = h ? 0 : ja ? LICHT[s.baum][m] : STL[s.stock], N = 34, tr = []; for (let i = 0; i < N; i++) { const x = -0.8 + 1.6 * (i + 0.5) / N, z = Z * (r01(i + 7) - 0.5) * 1.5, durch = h ? false : ja ? (i * 13) % N < L / 100 * N : false, u = h ? 0.98 : ja ? (durch ? 0.08 : 0.82) : { b: 0.86, s: 0.3, k: 0.14, m: 0.09 }[s.stock], zeig = ja || h || (i * 13) % N < Math.max(1, L / 100 * N); if (zeig) k.rod(V(x + 0.05, 1.06, z), V(x + 0.05 * (u - 0.08), u, z), 0.0035, k.glass(0xf2c02e, 0.85)); }
    if (!ja && !h) k.label(V(0.8, { b: 0.8, s: 0.24, k: 0.13, m: 0.07 }[s.stock], 0.2), T(ST[s.stock])); if (ja && !fi && m === 1 && !h) k.label(V(0, 0.12, Z), T(L3('Buschwindröschen', '银莲花', 'wood anemones'))); return { kro };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); (o.kro || []).forEach((b, i) => { b.rotation.z = 0.06 * Math.sin(uhr * 1.2 + i); }); }
};
window.Sims = window.Sims || {};
window.Sims.wald3d = makeSim({ modell });
