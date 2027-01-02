/* The hidden collision: track diagram, mass ratio, sticking – lesson M-C43, built on mathe/idee/sims/kit3d.js (ES module).
   model: straight track of 4 m without friction; the middle 1.2 … 2.8 m is covered. A (blue) starts at 0 m with 0.6 m/s, B (gold) at 4 m with −0.4 m/s: they meet after 4 s at 2.4 m.
   keys teil 'ort' (x, t: the guess; masses 1 and 3) | 'masse' (k = mass of B / mass of A, elastic; the measured tracks belong to k = 3) | 'klett' (k; they stick together)
   zeit 0 … 8 s for the picture. seen 'o:<x>:<t>' · 'k:<k>' · 's:<k>'. Registers window.Sims.verdeckt3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil), UA = 0.6, UB = -0.4, XS = 2.4, TS = 4;
const nach = (k, klett) => { const m = (UA + UB * k) / (1 + k); return klett ? [m, m] : [2 * m - UA, 2 * m - UB]; };
const ort = (s, t) => { const [a, b] = nach(s.teil === 'ort' ? 3 : s.k, s.teil === 'klett'); return t <= TS ? [UA * t, 4 + UB * t] : [XS + a * (t - TS), XS + b * (t - TS)]; };
const modell = {
  cam: [V(0.05, 1.15, 2.25), V(0, 0.12, 0.05)], init: { teil: 'ort', x: 2, t: 3, k: 1, zeit: 0 },
  schem: L3('Ort und Zeit: das Fahrtbild', '位置和时间：运动图', 'Position and time: the track diagram'),
  ctl: {
    zeit: { t: 'sl', min: 0, max: 8, step: 0.5, fmt: v => nz(v) + ' s', label: L3('Uhrzeit im Bild', '画面中的时刻', 'Time in the picture') },
    x: { t: 'sl', min: 1.4, max: 2.8, step: 0.2, fmt: v => nz(v) + ' m', label: L3('Vermuteter Ort', '猜测的位置', 'Guessed place'), vis: w('ort') },
    t: { t: 'sl', min: 2, max: 6, step: 0.5, fmt: v => nz(v) + ' s', label: L3('Vermutete Zeit', '猜测的时刻', 'Guessed time'), vis: w('ort') },
    k: { t: 'sl', min: 1, max: 5, step: 0.5, fmt: v => nz(v), label: L3('Masse von Gold : Masse von Blau', '金色质量 ÷ 蓝色质量', 'Mass of gold : mass of blue'), vis: w('masse', 'klett') }
  },
  see: s => (s.hide ? [] : [s.teil === 'ort' ? 'o:' + s.x + ':' + s.t : (s.teil === 'masse' ? 'k:' : 's:') + s.k]),
  ro: s => {
    if (s.teil === 'ort') return s.x === XS && s.t === TS ? T(L3('Alle vier Linien laufen gerade durch diesen Punkt.', '四条线都笔直地通过这一点。', 'All four lines run straight through this point.')) : T(L3('Die Linien haben noch einen Knick an der falschen Stelle.', '这些线在不该弯的地方弯了。', 'The lines still bend in the wrong place.'));
    const [a, b] = nach(s.k, s.teil === 'klett'); return s.teil === 'klett' ? (Math.abs(a) < 1e-9 ? T(L3('Das Paar bleibt unter der Haube stehen.', '两者停在罩子下面。', 'The pair stays still under the cover.')) : fill(L3('Gemeinsames Tempo danach: {a} m/s.', '之后的共同速度：{a} m/s。', 'Common velocity afterwards: {a} m/s.'), { a: sg(a, 2) })) : fill(L3('Nach dem Stoß: Blau {a} m/s, Gold {b} m/s.', '碰后：蓝 {a} m/s，金 {b} m/s。', 'After the collision: blue {a} m/s, gold {b} m/s.'), { a: sg(a, 2), b: sg(b, 2) });
  },
  draw(s, g) {
    const X = x => 44 + x / 4 * 270, Y = t => 152 - t / 8 * 134; g.rect(X(1.2), 18, X(2.8) - X(1.2), 134, 'fill:var(--muted);opacity:0.22'); [0, 1, 2, 3, 4].forEach(x => { g.line(X(x), 152, X(x), 18, 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(X(x), 165, nz(x) + (x === 4 ? ' m' : ''), 10); }); [0, 2, 4, 6, 8].forEach(t => { g.line(44, Y(t), 314, Y(t), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(39, Y(t) + 3, nz(t) + (t === 8 ? ' s' : ''), 10, 'end'); });
    const teil = (f, c, st, a, e) => { let p = []; const fl = () => { g.path(p, `stroke:${c};${st}`); p = []; }; for (let i = 0; i <= 320; i++) { const t = a + (e - a) * i / 320, x = f(t); if (x >= -0.01 && x <= 4.01 && (x <= 1.2 || x >= 2.8)) p.push([X(x), Y(t)]); else fl(); } fl(); };
    const kurve = (q, st) => [0, 1].forEach(i => teil(t => ort(q, t)[i], i ? COL.gold : COL.blue, st, 0, 8)), M = { teil: 'masse', k: 3 };
    if (s.teil === 'klett') kurve(s.hide ? { teil: 'klett', k: s.k } : s, 'stroke-width:3'); else kurve(M, 'stroke-width:3');
    if (s.hide) { if (s.teil === 'klett') g.rect(40, 18, 280, Y(4.6) - 18, 'fill:var(--bg)'); return g.tx(X(2), Y(4) + 6, '?', 26, 'middle', COL.red, 700); }
    if (s.teil === 'ort') { const p = [X(s.x), Y(s.t)]; [[1.2, 2, COL.blue], [2.8, 3, COL.gold], [1.2, 4 + 1.2 / 0.9, COL.blue], [2.8, 8, COL.gold]].forEach(([x, t, c]) => g.line(X(x), Y(t), ...p, `stroke:${c};stroke-width:1.5;stroke-dasharray:4 3`)); g.dot(...p, COL.red, 5); return; }
    [0, 1].forEach(i => g.path([[0, 0], [TS, 0], [8, 0]].map(([t]) => [Math.max(44, Math.min(314, X(ort(s, t)[i]))), Y(t)]).filter((_, n) => n < 2), `stroke:${i ? COL.gold : COL.blue};stroke-width:1.5;stroke-dasharray:4 3`)); const e = nach(s.k, s.teil === 'klett'); [0, 1].forEach(i => { let t = 8, x = XS + e[i] * 4; if (x < 0) { t = TS + XS / -e[i]; x = 0; } if (x > 4) { t = TS + 1.6 / e[i]; x = 4; } g.line(X(XS), Y(TS), X(x), Y(t), `stroke:${i ? COL.gold : COL.blue};stroke-width:1.8;stroke-dasharray:4 3`); }); g.dot(X(XS), Y(TS), COL.red, 4);
  },
  build(s, k) {
    const P = x => -1.2 + x * 0.6; k.box(2.6, 0.06, 0.3, 0x9aa4ab, 0, 0.0, 0); k.box(2.6, 0.03, 0.02, 0x6c757c, 0, 0.045, 0.14); k.box(2.6, 0.03, 0.02, 0x6c757c, 0, 0.045, -0.14); for (let x = 0; x <= 4; x++) k.text(nz(x) + ' m', P(x), 0.006, 0.28, 0.085, { color: '#3b3128' });
    const offen = !s.hide, h = k.box((2.8 - 1.2) * 0.6, 0.26, 0.34, k.glass(0x4b5b67, offen && s.teil !== 'ort' ? 0.35 : 0.96), P(2), 0.17, 0); h.castShadow = true; const [a, b] = ort(s, s.zeit), r = Math.cbrt(s.teil === 'ort' || s.hide ? 1 : s.k);
    const wagen = (x, c, q) => { if (x < -0.15 || x > 4.15) return; const H = 0.09 * q; k.box(0.11, H, 0.15, c, P(x), 0.05 + H / 2, 0); }; const versteckt = s.hide && s.zeit > 1.9; if (!versteckt) { const kl = s.teil === 'klett' && s.zeit > TS ? 0.0 : 0; wagen(a - 0.09 + kl, 0x2f6fae, 1); wagen(b + 0.09, 0xe0b040, r); }
    k.label(V(P(2), 0.32, 0), s.hide ? '?' : nz(s.zeit) + ' s');
    if (s.teil === 'ort' && !s.hide) { k.box(0.012, 0.34, 0.012, 0xc44832, P(s.x), 0.2, 0.2); k.ball(0.022, 0xc44832, P(s.x), 0.37, 0.2); }
    const v = s.zeit < TS ? [UA, UB] : nach(s.teil === 'ort' ? 3 : s.k, s.teil === 'klett'); if (!s.hide) [[a - 0.09, v[0], 0x2f6fae, 0], [b + 0.09, v[1], 0xb8862b, 0.07]].forEach(([x, u, c, y]) => { if (Math.abs(u) > 0.02 && x > -0.1 && x < 4.1 && (x < 1.2 || x > 2.8)) k.arrow(V(P(x), 0.24 + y, 0), V(P(x) + u * 0.35, 0.24 + y, 0), 0.01, c); });
  }
};
window.Sims = window.Sims || {};
window.Sims.verdeckt3d = makeSim({ modell });
