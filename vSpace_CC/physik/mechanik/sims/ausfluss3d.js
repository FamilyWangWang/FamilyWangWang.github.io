/* A leaking bottle – lesson M-C33, built on mathe/idee/sims/kit3d.js (ES module).
   model: small hole, no friction, g = 9,81 m/s²: v = √(2 g h), range on the table 2 √(h y), level above the hole h(t) = 30 cm (1 − t/80 s)².
   keys teil 'druck' (h 5 … 40 cm above a hole at 10 cm) | 'loch' (y 5 … 35 cm, water 40 cm deep) | 'zeit' (t 0 … 80 s, hole at 10 cm)
   seen 'h:<h>' · 'y:<y>' · 't:<t>'. Registers window.Sims.ausfluss3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, G = 9.81, rest = t => 30 * (1 - t / 80) ** 2;
const H = s => (s.teil === 'druck' ? s.h : s.teil === 'loch' ? 40 - s.y : rest(s.t)), Y = s => (s.teil === 'loch' ? s.y : 10), tempo = s => Math.sqrt(2 * G * H(s) / 100), weit = s => 2 * Math.sqrt(H(s) * Y(s));
const modell = {
  cam: [V(0.15, 0.95, 2.35), V(0.05, 0.45, 0)], schem: s => (s.teil === 'druck' ? L3('Tempo des Strahls (m/s) über der Wasserhöhe (cm)', '水流速度（m/s）与孔上方水深（cm）', 'Speed of the jet (m/s) against the water height (cm)') : s.teil === 'loch' ? L3('Spritzweite (cm) über der Höhe des Lochs (cm)', '射程（cm）与小孔高度（cm）', 'Range (cm) against the height of the hole (cm)') : L3('Wasser über dem Loch (cm) nach der Zeit (s)', '孔上方的水深（cm）随时间（s）的变化', 'Water above the hole (cm) against time (s)')), init: { teil: 'druck', h: 10, y: 10, t: 0 },
  ctl: { h: { t: 'sl', min: 5, max: 40, step: 5, fmt: v => nz(v) + ' cm', label: L3('Wasserhöhe über dem Loch', '孔上方的水深', 'Water height above the hole'), vis: w('druck') }, y: { t: 'sl', min: 5, max: 35, step: 5, fmt: v => nz(v) + ' cm', label: L3('Höhe des Lochs über dem Tisch', '小孔离桌面的高度', 'Height of the hole above the table'), vis: w('loch') }, t: { t: 'sl', min: 0, max: 80, step: 10, fmt: v => nz(v) + ' s', label: L3('Zeit seit dem Öffnen', '打开小孔后的时间', 'Time since opening'), vis: w('zeit') } },
  see: s => (s.hide ? [] : [s.teil === 'druck' ? 'h:' + s.h : s.teil === 'loch' ? 'y:' + s.y : 't:' + s.t]),
  ro: s => (s.teil === 'zeit' ? fill(L3('Über dem Loch stehen {h} cm Wasser, das sind {p} % vom Anfang. Tempo {v} m/s.', '孔上方还有 {h} cm 水，是开始时的 {p}%。速度 {v} m/s。', 'There are {h} cm of water above the hole, that is {p}% of the start. Speed {v} m/s.'), { h: nz(H(s), 1), p: nz(H(s) / 0.3, 1), v: nz(tempo(s), 2) }) : fill(L3('Wasser über dem Loch {h} cm, Tempo {v} m/s, Spritzweite {w} cm.', '孔上方水深 {h} cm，速度 {v} m/s，射程 {w} cm。', 'Water above the hole {h} cm, speed {v} m/s, range {w} cm.'), { h: nz(H(s), 1), v: nz(tempo(s), 2), w: nz(weit(s), 1) })),
  draw(s, g) {
    const D = s.teil, ax = D === 'druck' ? g.axes({ x0: 0, x1: 42, y0: 0, y1: 3.2, xs: [0, 10, 20, 30, 40], ys: [0, 1, 2, 3], xl: 'cm', yl: 'm/s' }) : D === 'loch' ? g.axes({ x0: 0, x1: 42, y0: 0, y1: 46, xs: [0, 10, 20, 30, 40], ys: [0, 10, 20, 30, 40], xl: 'cm', yl: 'cm' }) : g.axes({ x0: 0, x1: 84, y0: 0, y1: 33, xs: [0, 20, 40, 60, 80], ys: [0, 10, 20, 30], xl: 's', yl: 'cm' });
    if (s.hide) { g.tx(190, 80, '?', 30, 'middle', COL.red, 700); return; }
    const f = D === 'druck' ? x => Math.sqrt(2 * G * x / 100) : D === 'loch' ? x => 2 * Math.sqrt(Math.max(0, x * (40 - x))) : rest, key = D === 'druck' ? 'h' : D === 'loch' ? 'y' : 't', l = s.seen.filter(q => q.startsWith(key + ':')).map(q => +q.slice(2));
    if (D === 'zeit' ? s.t > 0 : l.length >= 4) ax.fn(f, COL.blue, 2.4, 0, D === 'zeit' ? s.t : 40); l.forEach(x => ax.dot(x, f(x), COL.blue, 3.5)); ax.dot(s[key], f(s[key]), COL.gold, 5.5);
  },
  build(s, k) {
    const m = 0.02, X = -0.62, R = 0.14, h = s.hide && s.teil === 'zeit' ? 30 : H(s), y = Y(s), oben = (y + h) * m; k.box(2.0, 0.04, 0.8, 0xb98d5c, 0.1, -0.02, 0);
    k.cyl(R, 1.08, k.glass(0xcfe6ee, 0.22), X, 0.54, 0, 48); k.cyl(R, 0.012, 0xdfe5e9, X, 0.006, 0, 48); if (oben > 0.01) k.cyl(R - 0.008, oben, k.glass(0x2f7fb8, 0.55), X, oben / 2, 0, 48); k.rod(V(X + R - 0.01, y * m, 0), V(X + R + 0.02, y * m, 0), 0.016, 0x59636b);
    k.box(1.0, 0.012, 0.09, 0xf4ecd2, X + R + 0.5, 0.006, 0.28); for (let c = 0; c <= 50; c += 10) { k.box(0.006, 0.004, 0.09, 0x333333, X + R + c * m, 0.014, 0.28); if (c && c % 20 === 0) k.label(V(X + R + c * m, 0.0, 0.36), c + ' cm'); }
    k.rod(V(X - R - 0.05, y * m, 0), V(X - R - 0.05, oben, 0), 0.006, COL.gold); k.label(V(X - R - 0.13, (y * m + oben) / 2, 0), s.hide && s.teil === 'zeit' ? '30 cm' : nz(h, 1) + ' cm'); if (s.hide) { k.label(V(0.1, 0.35, 0), '?'); return; }
    if (h > 0.01) { const q = [], W = weit(s); for (let i = 0; i <= 24; i++) { const a = i / 24; q.push(V(X + R + 0.02 + W * a * m, (y * (1 - a * a)) * m + 0.008, 0)); } k.tube(q, 0.013, k.mat(0x3f9fd8, { emissive: 0x17587f, emissiveIntensity: 0.35 })); k.cyl(0.06, 0.006, k.glass(0x3f9fd8, 0.6), X + R + 0.02 + W * m, 0.005, 0, 28); if (s.teil !== 'zeit') k.label(V(X + R + W * m + 0.03, 0.08, 0), nz(W, 1) + ' cm'); }
  }
};
window.Sims = window.Sims || {};
window.Sims.ausfluss3d = makeSim({ modell });
