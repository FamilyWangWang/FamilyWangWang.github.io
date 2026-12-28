/* How a city grows – lesson GM-B04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'zeit' (one city in five periods) | 'dichte' (land for 10,000 people in four kinds of housing)
   zeit:   epoche 0 (1400) | 1 (1750) | 2 (1900) | 3 (1970) | 4 today; inhabitants 5,000, 8,000, 120,000, 250,000, 280,000      seen 'z:<epoche>'
   dichte: form 'e' detached 250 ha | 'r' terraced 100 ha | 'h' towers with green 50 ha | 'b' city blocks 40 ha      seen 'd:<form>'
   Registers window.Sims.stadtbau3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { wuerfel as W } from '../../shared/relief.js';
import { haus, baum } from '../../shared/orte.js';
const { I18N } = window.CC, zahl = v => I18N.num(v, 0), w = x => s => s.teil === x;
export const EW = [5000, 8000, 120000, 250000, 280000], HA = { e: 250, r: 100, h: 50, b: 40 };
const JZ = [L3('um 1400', '约 1400 年', 'around 1400'), L3('um 1750', '约 1750 年', 'around 1750'), L3('um 1900', '约 1900 年', 'around 1900'), L3('um 1970', '约 1970 年', 'around 1970'), L3('heute', '今天', 'today')];
const TE = [L3('Enge Gassen hinter der Stadtmauer', '城墙里是狭窄的小巷', 'narrow lanes behind the town wall'), L3('Die Mauer begrenzt die Stadt noch immer.', '城墙仍然限制着城市。', 'The wall still limits the town.'), L3('Mauer weg, Bahnhof, Fabriken und Mietshäuser da', '城墙拆了，有了火车站、工厂和出租楼房', 'wall gone; station, factories and blocks of flats'), L3('Mit dem Auto hinaus: Hochhäuser und Vororte am Rand', '开车住到城外：边缘出现高楼和郊区', 'out by car: tower blocks and suburbs at the edge'), L3('Büros im Zentrum, Märkte an der Autobahn, Wohnungen in alten Fabriken', '市中心是办公楼，高速公路旁是大卖场，旧工厂变成住宅', 'offices in the centre, superstores by the motorway, flats in old factories')];
const FN = { e: L3('Einfamilienhäuser', '独栋住宅', 'Detached houses'), r: L3('Reihenhäuser', '联排住宅', 'Terraced houses'), h: L3('Hochhäuser im Grünen', '绿地中的高楼', 'Towers in green space'), b: L3('Häuserblocks', '围合式街区', 'City blocks') };
const modell = {
  cam: [V(0.35, 1.05, 1.5), V(0, 0.09, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'zeit', epoche: 0, form: 'e' },
  ctl: {
    epoche: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(JZ[v]), label: L3('Zeit', '时间', 'Time'), vis: w('zeit') },
    form: { t: 'seg', many: true, label: L3('10 000 Menschen wohnen in', '1 万人住在', '10,000 people live in'), opts: ['e', 'r', 'h', 'b'].map(f => [f, FN[f]]), vis: w('dichte') }
  },
  see: s => (s.hide ? [] : s.teil === 'zeit' ? ['z:' + s.epoche] : ['d:' + s.form]),
  ro: s => (s.teil === 'zeit' ? fill(L3('{n} Einwohner · ', '{n} 居民 · ', '{n} inhabitants · '), { n: zahl(EW[s.epoche]) }) + T(TE[s.epoche]) : fill(L3('{f}: {a} Hektar für 10 000 Menschen', '{f}：1 万人需要 {a} 公顷', '{f}: {a} hectares for 10,000 people'), { f: T(FN[s.form]), a: HA[s.form] })),
  draw(s, g) {
    if (s.teil === 'zeit') { g.tx(170, 16, T(L3('Einwohner der Modellstadt', '模型城市的居民数', 'Inhabitants of the model city')), 9.5, 'middle', 'var(--text)', 700); EW.forEach((n, i) => { const x = 28 + i * 60, h = n / 280000 * 96, an = !s.hide && s.seen.includes('z:' + i); g.tx(x + 22, 164, T(JZ[i]), 8, 'middle', i === s.epoche ? COL.red : 'var(--muted)', 600); if (an) { g.rect(x + 4, 146 - h, 36, h, 'fill:' + (i === s.epoche ? COL.red : COL.blue)); g.tx(x + 22, 140 - h, zahl(n), 8.5, 'middle', 'var(--text)', 700); } else g.tx(x + 22, 140, '?', 10, 'middle', COL.red, 700); }); g.line(24, 146, 326, 146, 'stroke:var(--text)'); return; }
    g.tx(170, 16, T(L3('Fläche für 10 000 Menschen in Hektar', '1 万人需要的面积（公顷）', 'Land for 10,000 people in hectares')), 9.5, 'middle', 'var(--text)', 700); ['e', 'r', 'h', 'b'].forEach((f, i) => { const y = 34 + i * 32, an = !s.hide && s.seen.includes('d:' + f); g.tx(16, y + 13, T(FN[f]), 9, 'start', 'var(--text)', 600); if (an) { g.rect(130, y, HA[f] * 0.62, 18, 'fill:' + (f === s.form ? COL.red : COL.blue)); g.tx(136 + HA[f] * 0.62, y + 13, HA[f] + ' ha', 9.5, 'start', 'var(--text)', 700); } else g.tx(136, y + 13, '?', 10, 'start', COL.red, 700); });
  },
  build(s, k) {
    const Y = 0.06, B = 0.8, D = 0.46, dach = [0xa8492c, 0xb85a38, 0x8f3f28]; k.box(2 * B, 0.05, 2 * D, k.mat(0x9cc063, { roughness: 0.95 }), 0, 0.034, 0);
    const kasten = (x, z, a, h, b, c) => k.box(a, h, b, k.mat(c, { roughness: 0.8 }), x, Y + h / 2, z), weg = (x, z, a, b, c = 0x6d7276) => { const o = k.box(a, 0.003, b, k.mat(c, { roughness: 0.9 }), x, Y + 0.0015, z); o.castShadow = false; };
    const hof = (x, z, q, h, c) => { const d = q * 0.26; kasten(x, z - (q - d) / 2, q, h, d, c); kasten(x, z + (q - d) / 2, q, h, d, c); kasten(x - (q - d) / 2, z, d, h, q - 2 * d, c); kasten(x + (q - d) / 2, z, d, h, q - 2 * d, c); };
    if (s.teil === 'zeit') {
      const e = s.hide ? 0 : s.epoche, F = z => -0.3 + 0.05 * Math.sin(z * 9), R = 0.17; for (let i = 0; i < 24; i++) { const z = -D + (i + 0.5) * 2 * D / 24; const o = k.box(0.075, 0.003, 2 * D / 24 + 0.002, 0x3f86c4, F(z), Y + 0.001, z); o.castShadow = false; }
      kasten(0, 0, 0.05, 0.05, 0.09, 0xd9cdb4); kasten(0, 0.055, 0.03, 0.15, 0.03, 0xd9cdb4); const sp = k.add(new THREE.ConeGeometry(0.024, 0.08, 4), k.mat(0x54687a), 0, Y + 0.19, 0.055); sp.rotation.y = Math.PI / 4;
      const N = e === 0 ? 44 : 60; let c = 0; for (let i = 0; i < 200 && c < N; i++) { const a = i * 2.4, r = 0.055 + (R - 0.075) * Math.sqrt(i / 110); if (r > R - 0.02) break; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 0.045 && z > -0.065 && z < 0.09) continue; haus(k, x, Y, z, 0.38 + 0.08 * W(i), 0xe8d9bc, dach[i % 3]); c++; }
      if (e < 2) { for (let i = 0; i < 28; i++) { const a = i / 28 * 2 * Math.PI, o = k.box(0.042, i % 4 ? 0.045 : 0.075, i % 4 ? 0.012 : 0.026, k.mat(0x9a9288, { roughness: 0.95 }), Math.cos(a) * R, Y + (i % 4 ? 0.022 : 0.037), Math.sin(a) * R); o.rotation.y = -a + Math.PI / 2; } if (e === 1) for (let i = 0; i < 5; i++) haus(k, 0.26 + 0.08 * W(i), Y, -0.2 + i * 0.09, 0.5); k.label(V(R, Y + 0.08, 0.05), T(L3('Stadtmauer', '城墙', 'town wall'))); }
      else { for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * Math.PI, x = Math.cos(a) * R, z = Math.sin(a) * R; baum(k, x, Y, z, 0.42); } k.label(V(-0.12, Y + 0.05, 0.13), T(L3('Grünring statt Mauer', '城墙变成绿化环', 'green ring instead of the wall')));
        for (let i = -3; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x = i * 0.092, z = j * 0.092, r = Math.hypot(x, z); if (r < R + 0.055 || r > 0.4 || x < -0.2 || (x > 0.2 && z > 0.17) || Math.abs(z) > 0.4) continue; hof(x, z, 0.074, 0.05, [0xd8b98f, 0xcfa98a, 0xe0c9a0][(i + j + 9) % 3]); }
        weg(0.36, 0.41, 0.88, 0.016, 0x4a4440); kasten(0.24, 0.36, 0.13, 0.05, 0.05, 0xb98a5c); k.label(V(0.24, Y + 0.06, 0.36), T(L3('Bahnhof', '火车站', 'station')));
        [[0.42, 0.33], [0.5, 0.33]].forEach(([x, z], i) => { kasten(x, z, 0.065, e === 4 ? 0.06 : 0.045, 0.07, e === 4 ? 0xc9785a : 0x8d5a48); if (e < 4) k.cyl(0.007, 0.15, 0x7a4a3a, x + 0.02, Y + 0.075, z - 0.02); }); k.label(V(0.52, Y + 0.09, 0.3), T(e === 4 ? L3('Wohnungen in der alten Fabrik', '旧工厂里的住宅', 'flats in the old factory') : L3('Fabriken', '工厂', 'factories'))); }
      if (e > 2) { for (let i = 0; i < 6; i++) kasten(0.62 + 0.07 * (i % 2), -0.36 + 0.08 * Math.floor(i / 2) * 1.2, 0.036, 0.17 + 0.03 * (i % 3), 0.036, 0xcfd6da); k.label(V(0.65, Y + 0.23, -0.3), T(L3('Hochhäuser', '高楼', 'tower blocks'))); for (let i = 0; i < 30; i++) haus(k, -0.74 + 0.07 * (i % 5), Y, -0.38 + 0.085 * Math.floor(i / 5) + (i > 14 ? 0.24 : 0), 0.45, 0xf0e8d6, dach[i % 3]); k.label(V(-0.62, Y + 0.05, -0.3), T(L3('Vorort', '郊区', 'suburb'))); weg(0.54, -0.02, 0.022, 0.86); }
      if (e > 3) { [[0.04, -0.13], [-0.09, -0.12], [0.13, -0.09]].forEach(([x, z], i) => k.box(0.036, 0.22 + 0.04 * i, 0.036, k.mat(0x7fb0cc, { metalness: 0.5, roughness: 0.2 }), x, Y + 0.11 + 0.02 * i, z)); [[0.67, 0.08], [0.67, 0.2]].forEach(([x, z]) => { weg(x, z, 0.19, 0.1, 0x8a8f94); kasten(x + 0.03, z, 0.09, 0.028, 0.07, 0xd9a441); }); k.label(V(0.69, Y + 0.04, 0.12), T(L3('Einkaufsmärkte', '大卖场', 'superstores'))); k.label(V(0.05, Y + 0.28, -0.12), T(L3('Büros', '办公楼', 'offices'))); }
      return null;
    }
    if (s.hide) { k.label(V(0, 0.12, 0), '?'); return null; }
    const f = s.form, A = HA[f] / 250 * (1.52 * 0.86), a = Math.min(1.52, Math.sqrt(A * 1.6)), b = A / a; weg(0, 0, a, b, f === 'h' ? 0xb7d28a : 0xd9d2c0);
    if (f === 'e') for (let i = 0; i < 15; i++) for (let j = 0; j < 9; j++) { const x = -a / 2 + (i + 0.5) * a / 15, z = -b / 2 + (j + 0.5) * b / 9; haus(k, x, Y, z, 0.6, 0xf0e8d6, dach[(i + j) % 3]); if ((i + j) % 2) baum(k, x + 0.04, Y, z + 0.03, 0.5); }
    if (f === 'r') for (let i = 0; i < 16; i++) for (let j = 0; j < 6; j++) haus(k, -a / 2 + (i + 0.5) * a / 16, Y, -b / 2 + (j + 0.5) * b / 6, 0.78, [0xf0e8d6, 0xe3c98f, 0xd7dfe2][i % 3], dach[j % 3]);
    if (f === 'b') for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const q = 0.1, x = -a / 2 + (i + 0.5) * a / 4, z = -b / 2 + (j + 0.5) * b / 3; hof(x, z, q, 0.085, [0xd8b98f, 0xcfa98a, 0xe0c9a0][(i + j) % 3]); baum(k, x, Y, z, 0.6); }
    if (f === 'h') for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = -a / 2 + (i + 0.5) * a / 4, z = -b / 2 + (j + 0.5) * b / 2; kasten(x, z, 0.055, 0.27, 0.055, 0xcfd6da); baum(k, x + 0.055, Y, z + 0.05, 0.7); baum(k, x - 0.05, Y, z - 0.055, 0.7); }
    if (HA[f] < 150) for (let i = 0; i < 40; i++) { const x = (W(i) - 0.5) * 1.5, z = (W(i + 50) - 0.5) * 0.84; if (Math.abs(x) < a / 2 + 0.05 && Math.abs(z) < b / 2 + 0.05) continue; baum(k, x, Y, z, 0.85, 0x4c8a42); }
    k.label(V(0, Y + (f === 'h' ? 0.3 : f === 'b' ? 0.13 : 0.09), 0), HA[f] + ' ha'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.stadtbau3d = makeSim({ modell });
