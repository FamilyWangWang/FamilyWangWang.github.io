/* Open-cast lignite mine – lesson GM-C05, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'grube' (the pit moves through the land) | 'see' (the last hole is filled with water)
   grube: jahr 0…40 step 10; 20 million t of lignite and 100 million m³ of overburden per year; the village goes between year 10 and 20      seen 'g:<jahr>'
   see:   quelle 'g' groundwater only 20 million m³/yr | 'f' with river water 80 million m³/yr; volume 800 million m³; jahre 0…40      seen 's:<quelle>:<jahre>'
   Registers window.Sims.tagebau3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel as W } from '../../shared/relief.js';
import { haus, baum } from '../../shared/orte.js';
const { I18N } = window.CC, zahl = v => I18N.num(v, 0), w = x => s => s.teil === x;
export const voll = (q, j) => Math.min(100, j * (q === 'f' ? 80 : 20) / 8);
const YB = 0.6, YK = 0.2, DK = 0.07, X0 = -0.85; let uhr = 0;
const modell = {
  cam: [V(0.35, 1.1, 1.9), V(0, 0.32, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'grube', jahr: 0, quelle: 'g', jahre: 0 },
  ctl: {
    jahr: { t: 'sl', min: 0, max: 40, step: 10, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Abbau seit', '开采已有', 'Mining for'), vis: w('grube') },
    quelle: { t: 'seg', label: L3('Das Wasser kommt', '水来自', 'The water comes'), opts: [['g', L3('nur aus dem Boden', '只有地下水', 'only from the ground')], ['f', L3('auch aus dem Fluss', '再加上河水', 'also from the river')]], vis: w('see') },
    jahre: { t: 'sl', min: 0, max: 40, step: 10, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Pumpen aus seit', '停泵已有', 'Pumps off for'), vis: w('see') }
  },
  see: s => (s.hide ? [] : s.teil === 'grube' ? ['g:' + s.jahr] : [`s:${s.quelle}:${s.jahre}`]),
  ro: s => (s.teil === 'grube' ? (s.jahr ? fill(L3('Bisher {k} Millionen t Kohle und {a} Millionen m³ Abraum', '至今采煤 {k} 百万吨，挖走覆土 {a} 百万 m³', 'So far {k} million t of coal and {a} million m³ of overburden'), { k: zahl(20 * s.jahr), a: zahl(100 * s.jahr) }) : T(L3('Noch liegt die Kohle unter Feldern und einem Dorf.', '煤还埋在农田和村庄下面。', 'The coal still lies under fields and a village.'))) : fill(L3('Der See ist zu {p} % gefüllt.', '湖已蓄水 {p} %。', 'The lake is {p} % full.'), { p: voll(s.quelle, s.jahre) })),
  draw(s, g) {
    if (s.teil === 'grube') { g.tx(170, 16, T(L3('Für 1 Tonne Braunkohle …', '开采 1 吨褐煤……', 'For 1 tonne of lignite …')), 10, 'middle', 'var(--text)', 700); if (s.hide) { g.tx(170, 100, '?', 18, 'middle', COL.red, 700); return; } g.rect(40, 116, 30, 26, 'fill:#3b2c22'); g.tx(55, 160, T(L3('1 t Kohle', '1 吨煤', '1 t of coal')), 9.5, 'middle', 'var(--text)', 700); for (let i = 0; i < 5; i++) g.rect(120 + i * 36, 110, 32, 32, 'fill:#b0915f;stroke:var(--card)'); g.tx(208, 160, T(L3('5 m³ Erde müssen weg', '要挖走 5 m³ 土', '5 m³ of earth must go')), 9.5, 'middle', 'var(--text)', 700); g.tx(170, 60, T(L3('und das Grundwasser wird abgepumpt', '还要抽走地下水', 'and the groundwater is pumped away')), 9.5, 'middle', COL.blue, 700); return; }
    const A = g.axes({ x0: 0, x1: 40, y0: 0, y1: 100, xs: [10, 20, 30, 40], ys: [0, 25, 50, 75, 100], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Wasser im See in %', '湖中水量（%）', 'Water in the lake in %')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Jahre', '年', 'years')), 9, 'end'); if (s.hide) return; s.seen.filter(x => x[0] === 's').forEach(x => { const [, q, j] = x.split(':'); A.dot(+j, voll(q, +j), q === 'f' ? COL.green : COL.red, 4.5); });
  },
  build(s, k) {
    const Z = 0.44, see = s.teil === 'see', h = s.hide, j = see ? 40 : h ? 0 : s.jahr, a = -0.78 + (j - 10) / 30 * 0.92, e = a + 0.26, S1 = 0.12, S2 = 0.17, auf = j > 0;
    const st = u => Math.floor(u * 3.999) / 3 * 0.55 + u * 0.45, H = x => { if (!auf) return YB; if (x < a - S1) return see ? YB : YB - 0.02; if (x < a) return YK + (YB - 0.02 - YK) * st((a - x) / S1); if (x <= e) return YK; if (x < e + S2) return YK + (YB - YK) * st((x - e) / S2); return YB; };
    relief(k, { x0: X0, x1: 0.85, z0: -Z, z1: Z, nx: 420, nz: 24, H, y0: 0.03, side: 0xb0915f, color: (x, z) => { if (!auf || x > e + S2) return [0x9cc063, 0xd9b84f, 0x7fae58][Math.floor((x + 1 + (z > 0 ? 0.3 : 0)) * 5) % 3]; if (x < a - S1) return see || x < a - 0.36 ? 0xa9c77a : 0xb7a27c; if (x < a) return 0xa68c66; if (x <= e) return 0x4a3a2d; return 0xc9a878; } });
    const kohle = k.mat(0x33261d, { roughness: 0.8 }), x1 = auf ? e : X0; block(k, () => YK + DK, () => YK, x1 + (auf ? 0.02 : 0), 0.85, Z, Z + 0.004, kohle, 60); if (auf && a - S1 > X0 + 0.02) block(k, x => H(x) - 0.001, () => YK, X0, a - S1, Z, Z + 0.004, k.mat(0x9b8c78, { roughness: 0.95 }), 60);
    k.label(V(0.7, YK + 0.02, Z + 0.02), T(L3('Braunkohle', '褐煤', 'lignite'))); if (auf && !see && j > 10) k.label(V((X0 + a - S1) / 2, 0.42, Z + 0.02), T(L3('wieder aufgefüllt', '已回填', 'filled up again')));
    if (!see) {
      const gw = x => { const base = 0.53; if (!auf) return base; const d = x < a ? a - x : x > e ? x - e : 0; return Math.max(YK - 0.02, Math.min(base, YK - 0.02 + (base - YK + 0.02) * Math.min(1, d / 0.75) ** 0.6)); }, P = []; for (let i = 0; i <= 60; i++) { const x = X0 + 1.7 * i / 60; P.push(V(x, gw(x), Z + 0.012)); } k.tube(P, 0.006, 0x2f78bd); k.label(V(auf ? 0.62 : -0.5, gw(auf ? 0.62 : -0.5) + 0.005, Z + 0.02), T(L3('Grundwasser', '地下水', 'groundwater')));
      if (j < 20) { [[-0.0, 0.05], [0.1, 0.16], [0.12, -0.02], [0.0, -0.12], [0.2, 0.08]].forEach(([x, z], i) => { if (x > e + S2 + 0.03 || !auf) haus(k, x + 0.08, YB, z, 1.05); }); k.box(0.035, 0.1, 0.035, 0xe3dcc8, 0.13, YB + 0.05, 0.07); const c = k.add(new THREE.ConeGeometry(0.03, 0.06, 4), k.mat(0x54687a), 0.13, YB + 0.13, 0.07); c.rotation.y = Math.PI / 4; k.label(V(0.13, YB + 0.17, 0.07), T(L3('Dorf', '村庄', 'village'))); }
      for (let i = 0; i < 16; i++) { const x = 0.35 + 0.48 * W(i), z = (W(i + 9) - 0.5) * 0.8; if (!auf || x > e + S2 + 0.03) baum(k, x, YB, z, 0.9); }
      let rad = null; if (auf) { const x = e - 0.02, y = YK; k.box(0.1, 0.03, 0.08, 0x3a4147, x - 0.12, y + 0.02, 0.1); k.box(0.06, 0.09, 0.05, 0xd9a441, x - 0.12, y + 0.08, 0.1); k.rod(V(x - 0.12, y + 0.12, 0.1), V(x + 0.05, y + 0.19, 0.1), 0.01, 0xd9a441); k.rod(V(x - 0.12, y + 0.12, 0.1), V(x - 0.26, y + 0.15, 0.1), 0.009, 0xd9a441); k.rod(V(x - 0.12, y + 0.2, 0.1), V(x + 0.05, y + 0.19, 0.1), 0.003, 0x555555); rad = new THREE.Group(); const m = k.mat(0x8c5a2a, { metalness: 0.4 }); const t = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 8, 24), m); rad.add(t); for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, 0.03), m); b.position.set(Math.cos(i * Math.PI / 4) * 0.052, Math.sin(i * Math.PI / 4) * 0.052, 0); rad.add(b); } rad.position.set(x + 0.06, y + 0.19, 0.12); k.dyn.add(rad); k.label(V(x - 0.1, y + 0.22, 0.1), T(L3('Schaufelradbagger', '斗轮挖掘机', 'bucket-wheel excavator'))); }
      return { rad };
    }
    const p = h ? 0 : voll(s.quelle, s.jahre), y = YK + (YB - 0.035 - YK) * Math.sqrt(p / 100); if (p) { const wa = k.glass(0x2f78bd, 0.6), L = x => { let q = x; return q; }; let xa = a, xb = e; for (let i = 0; i <= 200; i++) { const x = a - S1 + S1 * i / 200; if (H(x) < y) { xa = x; break; } } for (let i = 200; i >= 0; i--) { const x = e + S2 * i / 200; if (H(x) < y) { xb = x; break; } } const o = k.box(xb - xa, 0.002, 2 * Z - 0.004, wa, (xa + xb) / 2, y, 0); o.castShadow = false; block(k, () => y, x => Math.min(y, H(x)), xa, xb, Z - 0.002, Z + 0.002, wa, 120); }
    for (let i = 0; i < 22; i++) { const x = X0 + 0.03 + (a - S1 - 0.08 - X0) * W(i), z = (W(i + 9) - 0.5) * 0.8; baum(k, x, YB, z, 0.7); } if (s.quelle === 'f' && !h) { k.rod(V(0.84, YB + 0.02, -0.2), V(e + S2 * 0.85, YB + 0.02, -0.2), 0.016, 0x5a6b78); k.rod(V(e + S2 * 0.85, YB + 0.015, -0.2), V(e + S2 * 0.6, Math.max(y, YB - 0.2), -0.2), 0.012, k.glass(0x4c9be0, 0.8)); k.label(V(0.72, YB + 0.05, -0.2), T(L3('Rohr vom Fluss', '来自河流的管道', 'pipe from the river'))); }
    if (p === 100) { const b = k.box(0.05, 0.012, 0.024, 0xffffff, (a + e) / 2, y + 0.008, 0.1); b.castShadow = true; k.rod(V((a + e) / 2, y, 0.1), V((a + e) / 2, y + 0.09, 0.1), 0.002, 0x6b4a2c); const sg = new THREE.Shape(); sg.moveTo(0, 0); sg.lineTo(0.045, 0); sg.lineTo(0, 0.07); sg.closePath(); k.add(new THREE.ExtrudeGeometry(sg, { depth: 0.001, bevelEnabled: false }), k.mat(0xffffff, { side: THREE.DoubleSide }), (a + e) / 2 + 0.003, y + 0.017, 0.1); }
    return {};
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (o.rad) o.rad.rotation.z = -uhr * 1.2; }
};
window.Sims = window.Sims || {};
window.Sims.tagebau3d = makeSim({ modell });
