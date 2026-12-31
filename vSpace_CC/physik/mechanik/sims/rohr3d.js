/* Water through a straw – lesson M-C34, built on mathe/idee/sims/kit3d.js (ES module).
   model: laminar flow, water level 20 cm above the straw, straw 20 cm above the table, ν = 10⁻⁶ m²/s, g = 9,81 m/s²:
   g h = v² + 32 ν L v / d² (v mean speed); range = v √(2 y / g); flow = v π d²/4.
   keys teil 'lang' (L 5 … 100 cm, d 2 mm) | 'dick' (d 1 … 3 mm, L 50 cm) | 'viele' (b 1: one straw 2 mm · 2: four straws 1 mm, L 50 cm)
   seen 'L:<L>' · 'd:<d>' · 'b:<b>'. Registers window.Sims.rohr3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, tempo = (L, d) => { const a = 32 * L / 100 / (d * d); return (-a + Math.sqrt(a * a + 4 * 9.81 * 0.2)) / 2; };
const LL = s => (s.teil === 'lang' ? s.L : 50), dd = s => (s.teil === 'lang' ? 2 : s.teil === 'dick' ? s.d : s.b === 1 ? 2 : 1), zahl = s => (s.teil === 'viele' && s.b === 2 ? 4 : 1), vv = s => tempo(LL(s), dd(s)), weite = s => vv(s) * Math.sqrt(0.4 / 9.81) * 100, fluss = s => zahl(s) * vv(s) * Math.PI * dd(s) ** 2 / 4;
const modell = {
  cam: [V(0.0, 0.8, 1.98), V(-0.2, 0.2, 0)], schem: s => (s.teil === 'lang' ? L3('Spritzweite (cm) über der Länge des Halms (cm)', '射程（cm）与吸管长度（cm）', 'Range (cm) against the length of the straw (cm)') : L3('Wasser pro Sekunde (cm³)', '每秒流出的水（cm³）', 'Water per second (cm³)')), init: { teil: 'lang', L: 5, d: 1, b: 1 },
  ctl: { L: { t: 'sl', min: 5, max: 100, step: 5, fmt: v => nz(v) + ' cm', label: L3('Länge des Halms', '吸管长度', 'Length of the straw'), vis: w('lang') }, d: { t: 'sl', min: 1, max: 3, step: 0.5, fmt: v => nz(v, 1) + ' mm', label: L3('Innendurchmesser', '内径', 'Inner diameter'), vis: w('dick') }, b: { t: 'seg', label: L3('Halme', '吸管', 'Straws'), opts: [[1, L3('einer, 2 mm', '一根，2 mm', 'one, 2 mm')], [2, L3('vier, je 1 mm', '四根，各 1 mm', 'four, 1 mm each')]], vis: w('viele') } },
  see: s => (s.hide ? [] : [s.teil === 'lang' ? 'L:' + s.L : s.teil === 'dick' ? 'd:' + s.d : 'b:' + s.b]),
  ro: s => fill(L3('Tempo {v} m/s, Spritzweite {w} cm, Wassermenge {q} cm³ pro Sekunde.', '速度 {v} m/s，射程 {w} cm，水量每秒 {q} cm³。', 'Speed {v} m/s, range {w} cm, amount of water {q} cm³ per second.'), { v: nz(vv(s), 2), w: nz(weite(s), 1), q: nz(fluss(s), 2) }),
  draw(s, g) {
    if (s.teil === 'lang') { const ax = g.axes({ x0: 0, x1: 105, y0: 0, y1: 27, xs: [0, 20, 40, 60, 80, 100], ys: [0, 10, 20], xl: 'cm', yl: 'cm' }); if (s.hide) { g.tx(190, 80, '?', 30, 'middle', COL.red, 700); return; } const f = L => tempo(L, 2) * Math.sqrt(0.4 / 9.81) * 100, l = s.seen.filter(q => q.startsWith('L:')).map(q => +q.slice(2)); if (l.length >= 3) ax.fn(f, COL.blue, 2.4, Math.min(...l), Math.max(...l)); l.forEach(x => ax.dot(x, f(x), COL.blue, 3.5)); ax.dot(s.L, f(s.L), COL.gold, 5.5); return; }
    if (s.hide) { g.tx(170, 90, '?', 30, 'middle', COL.red, 700); return; }
    const l = s.teil === 'dick' ? [1, 1.5, 2, 2.5, 3].map(d => [nz(d, 1) + ' mm', tempo(50, d) * Math.PI * d * d / 4, d === s.d, 'd:' + d]) : [[T(L3('einer, 2 mm', '一根，2 mm', 'one, 2 mm')), fluss({ teil: 'viele', b: 1 }), s.b === 1, 'b:1'], [T(L3('vier, je 1 mm', '四根，各 1 mm', 'four, 1 mm each')), fluss({ teil: 'viele', b: 2 }), s.b === 2, 'b:2']], b = 288 / l.length, m = s.teil === 'dick' ? 20 : 70;
    g.line(26, 140, 326, 140, 'stroke:var(--text);stroke-width:1.4'); l.forEach(([n, p, an, key], i) => { const x = 32 + b * (i + 0.5), h = Math.max(1, p * m); if (an || s.seen.includes(key)) { g.rect(x - 19, 140 - h, 38, h, `fill:${COL.blue};opacity:${an ? 0.95 : 0.4}`); g.tx(x, 134 - h, nz(p, 2), 11.5, 'middle', an ? 'var(--text)' : 'var(--muted)', 700); } g.tx(x, 157, n, 11, 'middle', 'var(--text)', an ? 700 : 500); });
  },
  build(s, k) {
    const m = 0.01, L = LL(s) * m, x0 = -0.72, y = 0.2, oben = y + 0.2, r = 0.012 + dd(s) * 0.006, n = zahl(s), wasser = k.mat(0x3f9fd8, { emissive: 0x17587f, emissiveIntensity: 0.35 }); k.box(2.2, 0.04, 0.8, 0xb98d5c, 0.2, -0.02, 0); k.box(0.3, y - 0.05, 0.3, 0x59636b, x0 - 0.13, (y - 0.05) / 2, 0);
    k.cyl(0.13, 0.34, k.glass(0xcfe6ee, 0.25), x0 - 0.13, y - 0.05 + 0.17, 0, 48); k.cyl(0.122, oben - y + 0.05, k.glass(0x2f7fb8, 0.55), x0 - 0.13, (oben + y - 0.05) / 2, 0, 48); k.rod(V(x0 - 0.29, y, 0), V(x0 - 0.29, oben, 0), 0.006, COL.gold); k.label(V(x0 - 0.3, oben + 0.02, 0), '20 cm'); if (L > 0.45) k.box(0.03, y - r, 0.05, 0x59636b, x0 + L - 0.08, (y - r) / 2, 0);
    for (let i = 0; i < n; i++) { const z = n === 1 ? 0 : (i - 1.5) * 0.05; k.rod(V(x0 - 0.02, y, z), V(x0 + L, y, z), r, k.mat(0xe8574a, { transparent: true, opacity: 0.75 })); if (!s.hide) { const q = [], W = weite(s) * m; for (let j = 0; j <= 20; j++) { const a = j / 20; q.push(V(x0 + L + W * a, y * (1 - a * a) + 0.006, z)); } k.tube(q, Math.max(0.006, r * 0.6), wasser); k.cyl(0.035, 0.005, k.glass(0x3f9fd8, 0.6), x0 + L + W, 0.004, z, 24); } }
    k.label(V(x0 + L / 2, y + 0.07, 0), nz(LL(s)) + ' cm'); k.label(V(x0 + L + (s.hide ? 0.14 : weite(s) * m + 0.08), 0.1, 0), s.hide ? '?' : nz(weite(s), 1) + ' cm');
  }
};
window.Sims = window.Sims || {};
window.Sims.rohr3d = makeSim({ modell });
