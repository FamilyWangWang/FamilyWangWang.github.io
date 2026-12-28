/* Rocks and the rock cycle – lesson X-B03, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'kristall' (the same melt cools fast or slowly) | 'tiefe' (clay is buried) | 'kreis' (five stations of the cycle)
   kristall: stufe 0…4 → cooling time and grain size (KUE, rounded model values)          seen 'k:<stufe>'
   tiefe:    tiefe 0…30 km, step 1; temperature 10 °C + 25 °C per km; rock from art(tiefe)  seen 't:<rock>'
   kreis:    ort 'magma' | 'vulkan' | 'fluss' | 'meer' | 'tief'                            seen 'o:<ort>'
   Registers window.Sims.gestein3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { block, relief, wuerfel } from '../../shared/relief.js';
export const KUE = [
  [L3('1 Tag', '1 天', '1 day'), 0, L3('Obsidian (Glas)', '黑曜岩（玻璃）', 'obsidian (glass)')],
  [L3('10 Jahre', '10 年', '10 years'), 0.2, L3('Rhyolith', '流纹岩', 'rhyolite')],
  [L3('1000 Jahre', '1000 年', '1000 years'), 1, L3('feinkörniger Granit', '细粒花岗岩', 'fine-grained granite')],
  [L3('100 000 Jahre', '10 万年', '100,000 years'), 3, L3('Granit', '花岗岩', 'granite')],
  [L3('1 Million Jahre', '100 万年', '1 million years'), 6, L3('grobkörniger Granit', '粗粒花岗岩', 'coarse-grained granite')]];
export const grad = d => 10 + 25 * d, art = d => (d < 1 ? 'ton' : d < 8 ? 'tonstein' : d < 14 ? 'schiefer' : d < 22 ? 'glimmer' : d < 28 ? 'gneis' : 'schmelz');
const ART = { ton: [L3('weicher Ton', '软黏土', 'soft clay'), 0], tonstein: [L3('Tonstein', '泥岩', 'mudstone'), 1], schiefer: [L3('Tonschiefer', '板岩', 'slate'), 8], glimmer: [L3('Glimmerschiefer', '云母片岩', 'mica schist'), 14], gneis: [L3('Gneis', '片麻岩', 'gneiss'), 22], schmelz: [L3('beginnt zu schmelzen', '开始熔化', 'begins to melt'), 28] };
const ORT = {
  magma: [L3('Magmakammer', '岩浆房', 'Magma chamber'), L3('Schmelze kühlt langsam ab', '岩浆慢慢冷却', 'melt cools slowly'), L3('Granit', '花岗岩', 'granite')],
  vulkan: [L3('Vulkan', '火山', 'Volcano'), L3('Lava kühlt schnell ab', '熔岩很快冷却', 'lava cools quickly'), L3('Basalt', '玄武岩', 'basalt')],
  fluss: [L3('Fluss', '河流', 'River'), L3('Gestein zerbricht und wird fortgetragen', '岩石破碎并被带走', 'rock breaks up and is carried away'), L3('Kies und Sand', '砾石和沙', 'gravel and sand')],
  meer: [L3('Meer', '海洋', 'Sea'), L3('Schichten werden zusammengepresst', '沉积层被压紧', 'layers are pressed together'), L3('Sandstein', '砂岩', 'sandstone')],
  tief: [L3('Tiefe Kruste', '地壳深处', 'Deep crust'), L3('Druck und Hitze formen um', '高压和高温使岩石变质', 'pressure and heat change the rock'), L3('Gneis', '片麻岩', 'gneiss')] };
const w = x => s => s.teil === x, tiefe = s => (s.hide ? 0 : s.tiefe);
/* textures */
const tex = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), I = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const q = f(x / n, y / n), i = 4 * (y * n + x); I.data[i] = q[0]; I.data[i + 1] = q[1]; I.data[i + 2] = q[2]; I.data[i + 3] = 255; } g.putImageData(I, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const GR = [[214, 196, 186], [206, 160, 146], [236, 232, 226], [168, 166, 166], [52, 48, 50]], GW = [0.28, 0.52, 0.7, 0.88, 1];
/** grains: jittered grid with N × N seeds (Voronoi cells) */
const korn = N => tex(320, (u, v) => { const X = u * N, Y = v * N, a = Math.floor(X), b = Math.floor(Y); let d1 = 9, d2 = 9, id = 0; for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const h = ((i + N) % N) * 131 + ((j + N) % N) * 17, dx = i + 0.15 + 0.7 * wuerfel(h) - X, dy = j + 0.15 + 0.7 * wuerfel(h + 7777) - Y, d = Math.hypot(dx, dy); if (d < d1) { d2 = d1; d1 = d; id = h; } else if (d < d2) d2 = d; } const p = wuerfel(id + 333), c = GR[GW.findIndex(q => p <= q)], k = (d2 - d1 < 0.05 && N < 30 ? 0.72 : 1) * (0.93 + 0.12 * wuerfel(id + 51)); return c.map(q => q * k); });
const rausch = (u, v, q) => wuerfel(Math.floor(u * q) * 57 + Math.floor(v * q) * 311);
const STEIN = {
  ton: (u, v) => { const k = 0.95 + 0.08 * rausch(u, v, 90); return [158 * k, 132 * k, 104 * k]; },
  tonstein: (u, v) => { const k = 0.88 + 0.08 * Math.sin(v * 26) + 0.08 * rausch(u, v, 120); return [142 * k, 126 * k, 108 * k]; },
  schiefer: (u, v) => { const z = Math.sin((v + 0.05 * u) * 170), k = (z > 0.75 ? 0.68 : 1) * (0.94 + 0.08 * rausch(u, v, 100)); return [92 * k, 98 * k, 108 * k]; },
  glimmer: (u, v) => { const z = Math.sin((v + 0.02 * Math.sin(u * 19)) * 90), k = 0.8 + 0.18 * z + (rausch(u, v, 110) > 0.93 ? 0.55 : 0); return [138 * k, 136 * k, 128 * k]; },
  gneis: (u, v) => { const y = v + 0.028 * Math.sin(u * 11) + 0.014 * Math.sin(u * 27 + 2), z = Math.sin(y * 46) + 0.5 * Math.sin(y * 21), k = 0.9 + 0.16 * rausch(u, v, 80); return (z > 0.35 ? [222, 208, 194] : z > -0.3 ? [176, 150, 138] : [70, 66, 68]).map(q => q * k); },
  schmelz: (u, v) => { const y = v + 0.05 * Math.sin(u * 13) + 0.03 * Math.sin(u * 31 + 2), z = Math.sin(y * 40) + 0.5 * Math.sin(y * 17), k = 0.9 + 0.16 * rausch(u, v, 80); return (z > 0.75 ? [255, 132, 40] : z > -0.2 ? [190, 140, 118] : [74, 62, 60]).map(q => q * k); },
  sand: (u, v) => { const k = 0.86 + 0.07 * Math.sin(v * 40) + 0.2 * rausch(u, v, 95); return [208 * k, 172 * k, 116 * k]; },
  basalt: (u, v) => { const k = 0.8 + 0.35 * rausch(u, v, 130); return [68 * k, 68 * k, 72 * k]; },
  kies: (u, v) => { const k = 0.6 + 0.6 * rausch(u, v, 9); return [176 * k, 158 * k, 132 * k]; } };
const stein = n => tex(256, STEIN[n]);
const heiss = (i = 0.7) => new THREE.MeshStandardMaterial({ color: 0xff7a2a, emissive: 0xf05a14, emissiveIntensity: i });
let uhr = 0;
const modell = {
  cam: [V(0.35, 1.25, 1.95), V(0, 0.4, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'kristall', stufe: 0, tiefe: 0, ort: 'magma' },
  ctl: {
    stufe: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(KUE[v][0]), label: L3('Abkühlzeit', '冷却时间', 'Cooling time'), vis: w('kristall') },
    tiefe: { t: 'sl', min: 0, max: 30, step: 1, fmt: v => v + ' km', label: L3('Tiefe', '深度', 'Depth'), vis: w('tiefe') },
    ort: { t: 'seg', many: true, label: L3('Station', '站点', 'Station'), opts: Object.keys(ORT).map(x => [x, ORT[x][0]]), vis: w('kreis') }
  },
  see: s => (s.hide ? [] : s.teil === 'kristall' ? ['k:' + s.stufe] : s.teil === 'tiefe' ? ['t:' + art(s.tiefe)] : ['o:' + s.ort]),
  ro: s => { if (s.teil === 'kristall') { const q = KUE[s.stufe]; return T(q[2]) + ' · ' + (q[1] ? fill(L3('Kristalle etwa {d} mm groß', '晶体约 {d} mm', 'crystals about {d} mm across'), { d: nz(q[1], 1) }) : T(L3('keine Kristalle', '没有晶体', 'no crystals'))); }
    if (s.teil === 'tiefe') return fill(L3('{d} km tief · etwa {t} °C · {a}', '{d} km 深 · 约 {t} °C · {a}', '{d} km deep · about {t} °C · {a}'), { d: s.tiefe, t: grad(s.tiefe), a: T(ART[art(s.tiefe)][0]) });
    const o = ORT[s.ort]; return T(o[0]) + T(L3(': ', '：', ': ')) + T(o[1]) + ' → ' + T(o[2]); },
  draw(s, g) {
    if (s.teil === 'kristall') { g.tx(170, 16, T(L3('Kristallgröße in mm', '晶体大小（mm）', 'Crystal size in mm')), 9.5, 'middle', 'var(--text)', 700); const Y = d => 140 - d * 17; [0, 2, 4, 6].forEach(d => { g.line(30, Y(d), 326, Y(d), 'stroke:var(--line);stroke-width:.6'); g.tx(26, Y(d) + 3, d + '', 8, 'end'); });
      KUE.forEach((q, i) => { const x = 60 + i * 60, k = !s.hide && s.seen.includes('k:' + i); if (k) g.rect(x - 17, Y(q[1]), 34, Math.max(1.5, 140 - Y(q[1])), `fill:${i === s.stufe ? COL.red : COL.grey}`); else g.tx(x, 134, '?', 12); g.tx(x, 154, T(q[0]), 8, 'middle', 'var(--text)', i === s.stufe ? 700 : 500); }); g.tx(326, 172, T(L3('Abkühlzeit', '冷却时间', 'cooling time')), 9, 'end'); return; }
    if (s.teil === 'tiefe') { const d = tiefe(s), X = x => 46 + x * 9, K = ['ton', 'tonstein', 'schiefer', 'glimmer', 'gneis', 'schmelz'], C = ['#9e8468', '#8e7e6c', '#5c626c', '#8a8880', '#b59a8c', '#e8742a']; g.tx(180, 14, T(L3('Temperatur und Gestein in der Tiefe', '不同深度的温度和岩石', 'Temperature and rock at depth')), 9.5, 'middle', 'var(--text)', 700);
      const A = g.axes({ x0: 0, x1: 30, y0: 0, y1: 800, xs: [0, 5, 10, 15, 20, 25, 30], ys: [0, 200, 400, 600, 800], xl: '', l: 46, r: 316, t: 24, b: 124 }); A.fn(grad, COL.red, 1.8); g.tx(40, 22, '°C', 8, 'end'); A.dot(d, grad(d), COL.red, 5);
      K.forEach((n, i) => { const a = ART[n][1], e = i < 5 ? ART[K[i + 1]][1] : 30, k = s.seen.includes('t:' + n) && !s.hide; g.rect(X(a), 140, (e - a) * 9 - 1, 12, k ? 'fill:' + C[i] : 'fill:none;stroke:var(--line)'); if (!k && i) g.tx(X((a + e) / 2), 149.5, '?', 8.5); }); g.tx(316, 170, T(L3('Tiefe in km', '深度（km）', 'depth in km')), 9, 'end'); return; }
    const K = Object.keys(ORT), P = K.map((o, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [170 + 62 * Math.cos(a), 92 + 56 * Math.sin(a)]; }); K.forEach((o, i) => { const p = P[i], q = P[(i + 1) % 5], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L], a = [p[0] + u[0] * 13, p[1] + u[1] * 13], e = [q[0] - u[0] * 15, q[1] - u[1] * 15]; g.line(a[0], a[1], e[0], e[1], `stroke:${COL.grey};stroke-width:1.6`); g.poly([[e[0] + u[0] * 4, e[1] + u[1] * 4], [e[0] - u[0] * 4 - u[1] * 4, e[1] - u[1] * 4 + u[0] * 4], [e[0] - u[0] * 4 + u[1] * 4, e[1] - u[1] * 4 - u[0] * 4]], 'fill:' + COL.grey); });
    K.forEach((o, i) => { const p = P[i], k = !s.hide && s.seen.includes('o:' + o), an = o === s.ort && !s.hide; g.dot(p[0], p[1], an ? COL.red : k ? COL.gold : 'var(--line)', an ? 9 : 7); const r = Math.cos(-Math.PI / 2 + i * 2 * Math.PI / 5), an2 = Math.abs(r) < 0.1 ? 'start' : r > 0 ? 'start' : 'end', x = p[0] + (an2 === 'start' ? 14 : -14); g.tx(x, p[1] - 1, T(ORT[o][0]), 9, an2, 'var(--text)', 700); g.tx(x, p[1] + 10, k ? T(ORT[o][2]) : '?', 8.5, an2, k ? 'var(--text)' : 'var(--muted)'); });
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.88 }, o)), probe = (t, a, x, z, o = {}) => k.box(a, a, a, k.mat(0xffffff, Object.assign({ map: t, roughness: 0.6 }, o)), x, a / 2 + 0.06, z);
    const sockel = (x, z, a) => k.box(a + 0.12, 0.06, a + 0.12, 0x8b969c, x, 0.03, z);
    if (s.teil === 'kristall') {
      const Z = 0.26, y1 = 0.72, ty = [y1 + 0.02, y1 - 0.05, y1 - 0.2, y1 - 0.36, y1 - 0.5][s.stufe], st = s.hide ? 3 : s.stufe, yy = s.hide ? y1 - 0.3 : ty; block(k, x => y1 + 0.015 * Math.sin(x * 9), () => 0.02, -0.88, -0.08, -Z, Z, m(0xa58f74), 40); block(k, x => y1 + 0.006 + 0.015 * Math.sin(x * 9), x => y1 - 0.025 + 0.015 * Math.sin(x * 9), -0.88, -0.08, -Z, Z + 0.003, m(0x7da356), 40);
      if (st === 0 && !s.hide) { const q = k.ball(0.13, heiss(), -0.48, y1 + 0.01, 0.08); q.scale.set(1.5, 0.25, 1); } else { const q = k.ball(0.13, heiss(), -0.48, yy, Z); q.scale.set(1.5, 0.62, 0.12); q.castShadow = false; }
      if (!s.hide) k.label(V(-0.48, yy + 0.05, Z), T(st === 0 ? L3('an der Oberfläche', '在地表', 'at the surface') : st === 1 ? L3('knapp darunter', '地表稍下', 'just below') : L3('tief in der Kruste', '地壳深处', 'deep in the crust')));
      sockel(0.45, 0.05, 0.5); const q = KUE[s.stufe]; const o = s.hide ? k.box(0.5, 0.5, 0.5, heiss(0.75), 0.45, 0.31, 0.05) : q[1] ? probe(korn(Math.min(110, Math.round(50 / q[1]))), 0.5, 0.45, 0.05) : k.box(0.5, 0.5, 0.5, k.mat(0x2b2d36, { roughness: 0.2, metalness: 0.1 }), 0.45, 0.31, 0.05); o.rotation.y = -0.35;
      k.rod(V(0.2, 0.012, 0.52), V(0.7, 0.012, 0.52), 0.007, 0x22282c); [0.2, 0.7].forEach(x => k.box(0.008, 0.03, 0.05, 0x22282c, x, 0.018, 0.52)); k.label(V(0.45, 0.02, 0.56), '5 cm'); if (s.hide) k.label(V(0.45, 0.58, 0.05), T(L3('Schmelze', '岩浆', 'melt'))); return null;
    }
    if (s.teil === 'tiefe') {
      const d = tiefe(s), Z = 0.24, y1 = 0.84, y = x => y1 - x * 0.027, C = [[0, 8, 0xa08c72], [8, 14, 0x8c7a68], [14, 22, 0x7c665a], [22, 28, 0x7a4f42], [28, 30.4, 0x9c4326]]; C.forEach(([a, e, c]) => k.box(0.72, (e - a) * 0.027, 2 * Z, m(c), -0.5, (y(a) + y(e)) / 2, 0)); k.box(0.724, 0.02, 2 * Z + 0.004, m(0x5f97c9), -0.5, y1 + 0.01, 0);
      [0, 10, 20, 30].forEach(q => { k.box(0.05, 0.006, 0.012, 0xf4f4f0, -0.835, y(q), Z + 0.004); if (q) k.label(V(-0.8, y(q) - 0.02, Z), q + ' km'); }); k.box(0.03, d * 0.027 + 0.02, 0.012, 0x3a3f44, -0.42, y1 - d * 0.0135, Z + 0.004);
      const p = k.box(0.09, 0.07, 0.05, new THREE.MeshStandardMaterial({ map: stein(art(d)), emissive: d > 20 ? 0xc8401a : 0x000000, emissiveIntensity: d > 20 ? 0.12 * (d - 20) / 2 : 0 }), -0.42, Math.min(y1 - 0.02, y(d)), Z + 0.012); p.castShadow = false;
      const n = art(d); sockel(0.42, 0.05, 0.5); const o = probe(stein(n), 0.5, 0.42, 0.05, n === 'schmelz' ? { emissive: 0xd04a10, emissiveIntensity: 0.28 } : n === 'glimmer' ? { roughness: 0.3, metalness: 0.25 } : {}); o.scale.y = 1 - 0.006 * Math.min(d, 28); o.position.y = 0.06 + 0.25 * o.scale.y; o.rotation.y = -0.35; if (!s.hide) k.label(V(0.42, 0.6, 0.05), T(ART[n][0])); return null;
    }
    const Z = 0.3, H = (x, z) => { const v = 0.34 * Math.max(0, 1 - Math.hypot(x - 0.42, z * 0.9) / 0.34), b = 0.16 * Math.exp(-(((x - 0.02) / 0.16) ** 2)) * (1 + 0.15 * Math.sin(z * 17 + x * 9)); return 0.4 + Math.min(v, 0.3) + b - 0.2 / (1 + Math.exp((x + 0.38) / 0.035)) - (x > -0.4 && x < 0.1 ? 0.02 * Math.exp(-(((z - 0.05 - 0.05 * Math.sin(x * 14)) / 0.035) ** 2)) : 0); };
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 130, nz: 50, H, y0: 0.02, side: 0xa58f74, color: (x, z, y) => (x < -0.36 ? 0xd8c690 : Math.hypot(x - 0.42, z * 0.9) < 0.3 ? 0x5e5450 : y > 0.52 ? 0x9a8c7c : 0x7da356) }); k.box(0.46, 0.16, 2 * Z - 0.004, k.glass(0x2f78bd, 0.5), -0.62, 0.285, 0);
    [0, 1, 2].forEach(i => block(k, x => Math.min(H(x, Z) - 0.002, 0.195 - i * 0.03 + 0.05 * (x + 0.85) * 0.2), x => Math.min(H(x, Z) - 0.004, 0.168 - i * 0.03 + 0.05 * (x + 0.85) * 0.2), -0.85, -0.3, Z, Z + 0.003, m([0xd9b97c, 0xb99a66, 0xcfae78][i]), 40)); block(k, x => 0.09 + 0.012 * Math.sin(x * 20), () => 0.03, -0.5, 0.2, Z, Z + 0.003, m(0x8a6a62), 50);
    const mk = k.ball(0.12, heiss(0.65), 0.42, 0.16, Z); mk.scale.set(1.5, 0.6, 0.1); mk.castShadow = false; const sl = k.box(0.03, 0.42, 0.012, heiss(0.65), 0.42, 0.36, Z + 0.002); sl.castShadow = false; k.ball(0.045, heiss(0.9), 0.42, 0.69, 0).scale.y = 0.3;
    k.tube(Array.from({ length: 20 }, (_, i) => { const x = 0.06 - 0.44 * i / 19, z = 0.05 + 0.05 * Math.sin(x * 14); return V(x, H(x, z) + 0.008, z); }), 0.011, m(0x2f78bd, { roughness: 0.3 }));
    if (s.hide) return null; const P = { magma: [0.42, 0.16, Z + 0.02], vulkan: [0.42, 0.7, 0.02], fluss: [-0.12, H(-0.12, 0.05) + 0.02, 0.05], meer: [-0.62, 0.19, Z + 0.02], tief: [-0.15, 0.06, Z + 0.02] }, p = P[s.ort], ring = k.add(new THREE.TorusGeometry(0.07, 0.008, 10, 40), new THREE.MeshStandardMaterial({ color: 0xffe14a, emissive: 0xffc800, emissiveIntensity: 0.7 }), p[0], p[1], p[2]); ring.castShadow = false; k.label(V(p[0], p[1] + 0.05, p[2]), T(ORT[s.ort][0]));
    const pr = { magma: () => korn(14), vulkan: () => stein('basalt'), fluss: () => stein('kies'), meer: () => stein('sand'), tief: () => stein('gneis') }[s.ort]; k.box(0.25, 0.03, 0.25, 0x8b969c, 0.74, 0.015, 0.5); const o = k.box(0.17, 0.17, 0.17, k.mat(0xffffff, { map: pr() }), 0.74, 0.115, 0.5); o.rotation.y = -0.3; k.label(V(0.74, 0.21, 0.5), T(ORT[s.ort][2])); return { ring };
  },
  frame(s, dt, r) { if (r.ring) { uhr += Math.min(dt, 0.1); r.ring.scale.setScalar(1 + 0.12 * Math.sin(uhr * 4)); } }
};
window.Sims = window.Sims || {};
window.Sims.gestein3d = makeSim({ modell });
