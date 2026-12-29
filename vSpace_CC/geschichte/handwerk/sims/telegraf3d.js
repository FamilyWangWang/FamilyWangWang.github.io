/* Electric telegraph – lesson HT-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'morse' (c letter 'e' | 't' | 'a' | 'q') | 'leitung' (l length of the line 20…300 km) | 'relais' (k relays 0…5 on 600 km)
   seen 'm:<c>' · 'l:<l>' · 'r:<k>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.telegraf3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch } from '../../shared/figuren.js';
const w = x => s => s.teil === x, HOLZ = 0x7a5230, KUPFER = 0xb8662f, MESSING = 0xc79a3f, geht = i => i >= Z.TEL.braucht - 1e-9, abschnitt = s => (s.teil === 'relais' ? Z.TEL.weit / (s.k + 1) : s.l);
const modell = {
  cam: [V(0.25, 1.05, 2.75), V(0, 0.28, 0)], schem: s => (s.teil === 'morse' ? L3('Dauer des Zeichens', '信号的长度', 'Length of the sign') : L3('Strom am Ende der Leitung', '线路末端的电流', 'Current at the end of the line')),
  init: { teil: 'morse', c: 't', l: 100, k: 0 },
  ctl: { c: { t: 'seg', label: L3('Buchstabe', '字母', 'Letter'), opts: ['e', 't', 'a', 'q'].map(v => [v, v.toUpperCase()]), vis: w('morse') }, l: { t: 'sl', min: 20, max: 300, step: 20, fmt: v => nz(v) + ' km', label: L3('Länge der Leitung', '线路长度', 'Length of the line'), vis: w('leitung') }, k: { t: 'sl', min: 0, max: 5, step: 1, label: L3('Relais auf 600 km', '600 km 上的中继器', 'Relays on 600 km'), vis: w('relais') } },
  see: s => (s.hide ? [] : s.teil === 'morse' ? ['m:' + s.c] : s.teil === 'leitung' ? ['l:' + s.l] : ['r:' + s.k]),
  ro(s) {
    if (s.teil === 'morse') return fill(L3('{c} = {m}  Dauer: {n} Takte.', '{c} = {m}  时长：{n} 拍。', '{c} = {m}  length: {n} units.'), { c: s.c.toUpperCase(), m: Z.MORSE[s.c].replace(/\./g, '•').replace(/-/g, '—').split('').join(' '), n: Z.einheiten(s.c) });
    const L = abschnitt(s), i = Z.strom(L), o = { l: nz(L, 0), i: nz(i, 1) }; return fill(s.teil === 'relais' ? (geht(i) ? L3('Abschnitte von {l} km, je {i} mA: Die Nachricht kommt an.', '每段 {l} km，电流 {i} mA：消息能送到。', 'Sections of {l} km, {i} mA each: the message arrives.') : L3('Abschnitte von {l} km, je {i} mA: zu schwach.', '每段 {l} km，电流 {i} mA：太弱。', 'Sections of {l} km, {i} mA each: too weak.')) : geht(i) ? L3('{l} km: {i} mA. Der Magnet zieht an.', '{l} km：{i} mA。电磁铁能吸动。', '{l} km: {i} mA. The magnet pulls.') : L3('{l} km: {i} mA. Zu schwach, der Magnet zieht nicht an.', '{l} km：{i} mA。太弱，电磁铁吸不动。', '{l} km: {i} mA. Too weak, the magnet does not pull.'), o);
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'morse') { ['e', 't', 'a', 'q'].forEach((c, i) => { const y = 32 + i * 38, on = c === s.c; g.tx(20, y + 5, c.toUpperCase(), 14, 'start', on ? 'var(--text)' : 'var(--muted)', 700); if (!on && !s.seen.includes('m:' + c)) return; let x = 50; for (const z of Z.MORSE[c]) { const b = (z === '.' ? 1 : 3) * 18; g.rect(x, y - 6, b, 12, 'fill:' + (on ? COL.red : COL.grey)); x += b + 18; } }); return; }
    const a = g.axes({ x0: 0, x1: 620, y0: 0, y1: 100, xs: [100, 200, 300, 600], ys: [20, 60, 100], xl: 'km', yl: 'mA', l: 40 }), L = abschnitt(s), i = Z.strom(L); a.seg(0, Z.TEL.braucht, 620, Z.TEL.braucht, `stroke:${COL.green};stroke-width:1.6;stroke-dasharray:5 3`); a.txt(330, 20, T(L3('nötig: 20 mA', '需要 20 mA', 'needed: 20 mA')), COL.green, 9, 'start', 0, -6); a.fn(x => Z.strom(x), COL.blue, 2, 20, 620); a.dot(L, i, geht(i) ? COL.green : COL.red, 5);
  },
  build(s, k) {
    k.box(2.6, 0.03, 1.1, 0xa9b37c, 0, -0.005, 0); const L = s.hide ? null : abschnitt(s), ok = s.hide ? false : s.teil === 'morse' || geht(Z.strom(L));
    const taste = x => { k.box(0.34, 0.05, 0.2, HOLZ, x, 0.17, 0.05); k.box(0.36, 0.14, 0.24, 0x9a7a55, x, 0.075, 0.05); k.rod(V(x - 0.13, 0.235, 0.05), V(x + 0.12, 0.225, 0.05), 0.011, MESSING); k.cyl(0.03, 0.02, 0x222222, x - 0.13, 0.255, 0.05, 16); k.cyl(0.012, 0.05, MESSING, x + 0.02, 0.21, 0.05, 10); };
    const magnet = (x, an) => { k.box(0.36, 0.14, 0.24, 0x9a7a55, x, 0.075, 0.05); k.box(0.34, 0.05, 0.2, HOLZ, x, 0.17, 0.05); [-0.04, 0.04].forEach(q => k.cyl(0.032, 0.1, KUPFER, x + q, 0.245, 0.05, 20)); const y = an ? 0.305 : 0.345; k.rod(V(x - 0.12, y, 0.05), V(x + 0.13, 0.345, 0.05), 0.011, 0x777777); k.rod(V(x + 0.13, 0.19, 0.05), V(x + 0.13, 0.35, 0.05), 0.01, MESSING); };
    const batterie = x => { for (let i = 0; i < 4; i++) k.cyl(0.035, 0.1, i % 2 ? 0x6a8fa0 : 0x8fb0bf, x - 0.12 + i * 0.08, 0.06, 0.32, 16); };
    const masten = (x0, x1, n) => { const o = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; k.rod(V(x, 0, -0.22), V(x, 0.62, -0.22), 0.014, HOLZ); k.box(0.12, 0.018, 0.018, HOLZ, x, 0.58, -0.22); o.push(V(x, 0.6, -0.22)); } for (let i = 0; i < n; i++) { const a = o[i], b = o[i + 1], m = a.clone().lerp(b, 0.5); m.y -= 0.05; k.tube([a, a.clone().lerp(m, 0.6).add(V(0, -0.008, 0)), m, m.clone().lerp(b, 0.4).add(V(0, -0.008, 0)), b], 0.005, KUPFER); } };
    taste(-0.95); batterie(-0.95); mensch(k, -1.16, 0, 0.12, 0.42); masten(-0.7, 0.7, s.teil === 'leitung' && !s.hide ? Math.max(2, Math.round(s.l / 40)) : 6); magnet(0.95, ok); mensch(k, 1.18, 0, 0.12, 0.42, 0x8a4a3a); k.rod(V(-0.8, 0.22, 0.05), V(-0.7, 0.6, -0.22), 0.004, KUPFER); k.rod(V(0.7, 0.6, -0.22), V(0.9, 0.3, 0.05), 0.004, KUPFER);
    if (s.teil === 'relais' && !s.hide) for (let i = 1; i <= s.k; i++) { const x = -0.72 + 1.44 * i / (s.k + 1); k.box(0.11, 0.1, 0.16, HOLZ, x, 0.05, 0.05); [-0.022, 0.022].forEach(q => k.cyl(0.016, 0.06, KUPFER, x + q, 0.13, 0.05, 12)); k.cyl(0.022, 0.07, 0x6a8fa0, x, 0.035, 0.24, 12); k.rod(V(x, 0.16, 0.05), V(x, 0.57, -0.22), 0.004, KUPFER); }
    if (s.teil === 'morse' && !s.hide) { let x = -0.45, u = 0.066; for (const z of Z.MORSE[s.c]) { const b = (z === '.' ? 1 : 3) * u; k.box(b, 0.03, 0.05, 0xc44832, x + b / 2, 0.05, 0.36); x += b + u; } k.label(V(-0.5, 0.1, 0.36), s.c.toUpperCase()); }
    if (s.teil !== 'morse') k.label(V(0, 0.68, -0.22), s.teil === 'relais' ? '600 km' : s.hide ? '?' : nz(s.l) + ' km'); if (!s.hide) k.label(V(0.95, 0.42, 0.05), ok ? T(L3('Klick!', '咔嗒！', 'click!')) : T(L3('still', '没动静', 'silent')));
  }
};
window.Sims = window.Sims || {};
window.Sims.telegraf3d = makeSim({ modell });
