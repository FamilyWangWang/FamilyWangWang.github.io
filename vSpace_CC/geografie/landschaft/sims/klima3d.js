/* Climate diagrams – lesson D-C08, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'lesen' (choose a place and a month) | 'raten' (match the diagrams A, B, C with a place)
   ORTE: monthly means [°C] and rain [mm], rounded; a month is dry (arid) if rain < 2 · temperature
   lesen: ort, monat                                                         seen 'l:<ort>:<monat>'
   raten: diagramm 'A' | 'B' | 'C' (RAET), tipp in ORTE or '-'               seen 'ok:<diagramm>'
   Registers window.Sims.klima3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { karte, kugel, ort3 } from '../../shared/welt.js';
import { mon, kurz } from './passat3d.js';
export const ORTE = {
  berlin: [52.5, 13.4, L3('Berlin', '柏林', 'Berlin'), [1, 2, 5, 10, 14, 18, 20, 19, 15, 10, 5, 2], [45, 35, 40, 35, 55, 60, 65, 60, 45, 45, 45, 45]],
  singapur: [1.3, 103.8, L3('Singapur', '新加坡', 'Singapore'), [27, 27, 28, 28, 29, 28, 28, 28, 28, 28, 27, 27], [220, 105, 150, 165, 170, 135, 155, 155, 165, 170, 255, 330]],
  assuan: [24.1, 32.9, L3('Assuan', '阿斯旺', 'Aswan'), [16, 18, 22, 27, 32, 34, 34, 34, 32, 28, 22, 17], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
  rom: [41.9, 12.5, L3('Rom', '罗马', 'Rome'), [8, 9, 11, 14, 18, 23, 25, 25, 21, 17, 13, 9], [65, 75, 60, 80, 55, 35, 20, 35, 75, 115, 115, 80]],
  jakutsk: [62, 129.7, L3('Jakutsk (Sibirien)', '雅库茨克（西伯利亚）', 'Yakutsk (Siberia)'), [-38, -33, -19, -4, 8, 16, 19, 15, 6, -8, -28, -37], [9, 8, 6, 10, 20, 35, 39, 37, 31, 18, 16, 10]] };
export const RAET = { A: 'rom', B: 'jakutsk', C: 'singapur' }, trocken = (o, i) => ORTE[o][4][i] < 2 * ORTE[o][3][i];
const w = x => s => s.teil === x, wer = s => (s.teil === 'raten' ? RAET[s.diagramm] : s.ort), O5 = Object.keys(ORTE).map(x => [x, ORTE[x][2]]);
const HI = { rom: L3('Schau auf Sommer: warm und trocken.', '看夏天：又热又干。', 'Look at the summer: warm and dry.'), jakutsk: L3('Schau auf die Wintermonate.', '看冬天的几个月。', 'Look at the winter months.'), singapur: L3('Gibt es hier überhaupt Jahreszeiten?', '这里有四季吗？', 'Are there any seasons here at all?') };
const modell = {
  cam: [V(0.1, 1.2, 2.0), V(0, 0.34, 0)], schem: L3('Klimadiagramm', '气候图', 'Climate diagram'),
  init: { teil: 'lesen', ort: 'berlin', monat: 1, diagramm: 'A', tipp: '-' },
  ctl: {
    ort: { t: 'seg', many: true, label: L3('Ort', '地点', 'Place'), opts: O5, vis: w('lesen') },
    monat: { t: 'sl', min: 1, max: 12, step: 1, fmt: mon, label: L3('Monat', '月份', 'Month'), vis: w('lesen') },
    diagramm: { t: 'seg', label: L3('Diagramm', '气候图', 'Diagram'), opts: ['A', 'B', 'C'].map(x => [x, x]), vis: w('raten'), on: s => { s.tipp = '-'; } },
    tipp: { t: 'seg', many: true, label: L3('Das gehört zu …', '它属于……', 'It belongs to …'), opts: O5, vis: w('raten') }
  },
  see: s => (s.hide ? [] : s.teil === 'lesen' ? [`l:${s.ort}:${s.monat}`] : s.tipp === RAET[s.diagramm] ? ['ok:' + s.diagramm] : []),
  ro: s => { if (s.teil === 'raten') return s.tipp === '-' ? T(L3('Wähle einen Ort.', '选一个地点。', 'Choose a place.')) : s.tipp === RAET[s.diagramm] ? fill(L3('Richtig: Diagramm {d} gehört zu {o}.', '对了：气候图 {d} 属于{o}。', 'Correct: diagram {d} belongs to {o}.'), { d: s.diagramm, o: T(ORTE[s.tipp][2]) }) : T(L3('Das passt nicht. ', '不对。', 'That does not fit. ')) + T(HI[RAET[s.diagramm]]);
    const o = ORTE[s.ort], i = s.monat - 1; return fill(L3('{o}, {m}: {t} °C · {r} mm Regen · {z}', '{o}，{m}：{t} °C · 雨 {r} mm · {z}', '{o}, {m}: {t} °C · {r} mm of rain · {z}'), { o: T(o[2]), m: mon(s.monat), t: sg(o[3][i]), r: o[4][i], z: T(trocken(s.ort, i) ? L3('trockener Monat', '干旱月', 'dry month') : L3('feuchter Monat', '湿润月', 'humid month')) }); },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30); return; } const o = ORTE[wer(s)], b = 158, t0 = 24, Yt = t => b - (t + 40) / 103 * (b - t0), Yr = r => Yt(r <= 100 ? r / 2 : 50 + (r - 100) / 20), X = i => 40 + (i + 0.5) * 21.5; g.tx(170, 13, s.teil === 'raten' ? T(L3('Diagramm ', '气候图 ', 'Diagram ')) + s.diagramm : T(o[2]), 10, 'middle', 'var(--text)', 700);
    [-40, -20, 0, 20, 40].forEach(t => { g.line(40, Yt(t), 298, Yt(t), 'stroke:var(--line);stroke-width:' + (t ? 0.6 : 1.2)); g.tx(36, Yt(t) + 3, sg(t), 8, 'end', COL.red, 600); }); [0, 40, 80, 200, 300].forEach(r => g.tx(302, Yr(r) + 3, r, 8, 'start', COL.blue, 600)); g.tx(36, 20, '°C', 8.5, 'end', COL.red, 700); g.tx(302, 12, 'mm', 8.5, 'start', COL.blue, 700);
    o[4].forEach((r, i) => { g.rect(X(i) - 8, Yr(r), 16, Yt(0) - Yr(r), `fill:${COL.blue};opacity:${s.teil === 'lesen' && i !== s.monat - 1 ? 0.55 : 0.9}`); g.tx(X(i), 170, kurz(i + 1), 8.5, 'middle', 'var(--text)', s.teil === 'lesen' && i === s.monat - 1 ? 700 : 500); }); g.path(o[3].map((t, i) => [X(i), Yt(t)]), `stroke:${COL.red};stroke-width:2.2`); o[3].forEach((t, i) => g.dot(X(i), Yt(t), COL.red, s.teil === 'lesen' && i === s.monat - 1 ? 4.5 : 2.2));
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.85 }, o)), o = ORTE[wer(s)], X = i => -0.82 + i * 0.1, yN = 0.3, S = 0.0062, a = new THREE.Color(), hid = s.hide;
    k.box(1.24, 0.04, 0.5, m(0xc8b592), -0.27, 0.02, 0.02); for (let i = 0; i < 12; i++) {
      const r = hid ? 0 : o[4][i], t = hid ? 0 : o[3][i], x = X(i), h = r / 330 * 0.62; k.box(0.092, 0.006, 0.2, m(hid ? 0xb8b0a0 : trocken(wer(s), i) ? 0xe6c878 : 0x7fae5c), x, 0.043, 0.13); const gl = k.cyl(0.036, 0.66, k.glass(0xd6e8f2, 0.2), x, 0.376, 0.13, 20); gl.castShadow = false; if (h > 0.002) k.cyl(0.033, h, m(0x2f78bd, { roughness: 0.3 }), x, 0.047 + h / 2, 0.13, 20);
      k.cyl(0.007, 0.62, m(0xe8ecee), x, 0.35, -0.12, 10); a.setHSL(t > 0 ? 0.13 - 0.13 * Math.min(1, t / 32) : 0.57, 0.75, t > 0 ? 0.5 : 0.62); if (!hid) { const y = yN + t * S; k.ball(0.026, m(a.getHex()), x, y, -0.12); if (Math.abs(t) > 0.5) k.rod(V(x, yN, -0.12), V(x, y, -0.12), 0.011, m(a.getHex())); }
      if (s.teil === 'lesen' && i === s.monat - 1 && !hid) k.box(0.1, 0.012, 0.52, m(0xc0392b), x, 0.036, 0.02); }
    k.box(1.2, 0.003, 0.003, m(0x3a4046), -0.27, yN, -0.12); k.label(V(0.36, yN - 0.03, -0.12), '0 °C'); k.label(V(-0.82, 0.68, -0.12), T(L3('Temperatur', '气温', 'temperature'))); k.label(V(X(11), 0.7, 0.13), T(L3('Regen', '降水', 'rain')));
    const z = s.teil === 'raten' ? (s.tipp === '-' ? null : s.tipp) : s.ort, L0 = z ? ORTE[z][1] - 10 : 40, Y = 0.36, R = 0.24, gx = 0.66; const kg = kugel(k, R, L0, karte(), Y); kg.position.x = gx; if (z && !hid) { const p = ort3(R + 0.004, ORTE[z][0], ORTE[z][1], L0, Y); k.ball(0.014, 0xc0392b, p.x + gx, p.y, p.z); k.label(V(p.x + gx, p.y, p.z), T(ORTE[z][2]).split(/[ （]/)[0]); } k.cyl(0.012, 0.1, 0x7a5a3a, gx, 0.07, 0); k.cyl(0.12, 0.02, 0x7a5a3a, gx, 0.01, 0); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.klima3d = makeSim({ modell });
