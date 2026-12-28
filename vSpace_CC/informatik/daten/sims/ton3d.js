/* Sound as numbers – lesson IN-B06, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'stufen' (every measured value is rounded to 2^b steps, b 1…6) | 'rate' (a tone of 800 Hz measured fs times a second; blue = real tone, red = slowest tone through all samples)
   seen 's:<b>' | 'r:<fs>'      window: 'stufen' two waves, 'rate' 10 ms
   Registers window.Sims.ton3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { TON, gehoert, stufe } from '../../shared/algo.js';
const w = x => s => s.teil === x, S = Math.sin, PI2 = 2 * Math.PI, NS = 32, welle = i => S(PI2 * 2 * i / NS) * 0.98, zahl = s => Math.floor(s.fs / 100) + 1;
const modell = {
  cam: [V(0.1, 0.85, 1.95), V(0, 0.3, 0)], schem: L3('Welle und Messwerte', '声波与测量值', 'Wave and measured values'),
  init: { teil: 'stufen', b: 1, fs: 4000 },
  ctl: { b: { t: 'sl', min: 1, max: 6, step: 1, fmt: v => `${v} bit`, label: L3('Bits pro Messwert', '每个测量值的比特数', 'Bits per value'), vis: w('stufen') }, fs: { t: 'sl', min: 800, max: 4000, step: 100, fmt: v => nz(v), label: L3('Messungen pro Sekunde', '每秒测量次数', 'Measurements per second'), vis: w('rate') } },
  see: s => (s.hide ? [] : [s.teil === 'stufen' ? 's:' + s.b : 'r:' + s.fs]),
  ro: s => { if (s.teil === 'stufen') return fill(L3('{b} Bit: {n} mögliche Stufen', '{b} 比特：{n} 个等级', '{b} bits: {n} possible steps'), { b: s.b, n: 2 ** s.b }); const h = Math.abs(gehoert(s.fs)); return fill(h === TON ? L3('Ton: 800 Hz. Aus den Messwerten entsteht wieder ein Ton von 800 Hz.', '原声：800 Hz。由测量值还原出 800 Hz 的声音。', 'Tone: 800 Hz. From the measured values a tone of 800 Hz arises again.') : h ? L3('Ton: 800 Hz. Aus den Messwerten entsteht ein falscher Ton von {h} Hz.', '原声：800 Hz。由测量值得到错误的 {h} Hz。', 'Tone: 800 Hz. From the measured values a wrong tone of {h} Hz arises.') : L3('Ton: 800 Hz. Alle Messwerte sind 0: Stille.', '原声：800 Hz。所有测量值都是 0：没有声音。', 'Tone: 800 Hz. All measured values are 0: silence.'), { h }); },
  draw(s, g) {
    const X = x => 16 + x * 308, Y = y => 82 - y * 56, kurve = (f, st) => g.path([...Array(241).keys()].map(i => [X(i / 240), Y(f(i / 240))]), st); g.line(16, 82, 324, 82, 'stroke:var(--line);stroke-width:1');
    if (s.teil === 'stufen') { kurve(x => S(PI2 * 2 * x) * 0.98, `stroke:${COL.blue};stroke-width:1.6`); if (!s.hide) { const p = []; for (let i = 0; i < NS; i++) { const y = Y(stufe(welle(i), s.b)); p.push([X(i / NS), y], [X((i + 1) / NS), y]); } g.path(p, `stroke:${COL.red};stroke-width:2`); } g.tx(170, 164, s.hide ? '?' : `2${'⁰¹²³⁴⁵⁶'[s.b]} = ${2 ** s.b}`, 13, 'middle', s.hide ? COL.red : 'var(--text)', 700); return; }
    kurve(x => S(PI2 * 8 * x), `stroke:${COL.blue};stroke-width:1.3`); if (!s.hide) { const h = gehoert(s.fs); kurve(x => S(PI2 * h / 100 * x), `stroke:${COL.red};stroke-width:2.4`); for (let i = 0; i < zahl(s); i++) { const x = i * 100 / s.fs; if (x <= 1.0001) g.dot(X(x), Y(S(PI2 * 8 * x)), COL.gold, 3.4); } } g.tx(170, 164, s.hide ? '800 Hz → ?' : `800 Hz → ${Math.abs(gehoert(s.fs))} Hz`, 13, 'middle', s.hide || Math.abs(gehoert(s.fs)) !== TON ? COL.red : COL.green, 700);
  },
  build(s, k) {
    const X = x => -0.85 + 1.7 * x, Y = y => 0.32 + y * 0.2, roh = (f, z, r, c, n = 200) => k.tube([...Array(n + 1).keys()].map(i => V(X(i / n), Y(f(i / n)), z)), r, c); k.box(1.86, 0.03, 0.62, 0x5a636b, 0, 0.015, 0);
    if (s.teil === 'stufen') { roh(x => S(PI2 * 2 * x) * 0.98, -0.12, 0.009, 0x2f6fae); if (!s.hide) { for (let i = 0; i < NS; i++) { const y = Y(stufe(welle(i), s.b)); k.box(1.7 / NS * 0.88, y - 0.03, 0.12, 0xd9702a, X((i + 0.5) / NS), 0.03 + (y - 0.03) / 2, 0.1); } if (s.b < 5) for (let j = 0; j < 2 ** s.b; j++) k.box(1.72, 0.002, 0.002, 0x8a949b, 0, Y(j / (2 ** s.b - 1) * 2 - 1), 0.17); } else k.label(V(0, 0.55, 0.1), '?'); return null; }
    roh(x => S(PI2 * 8 * x), -0.14, 0.008, 0x2f6fae, 320); k.label(V(-0.7, 0.55, -0.14), T(L3('Ton', '原声', 'tone'))); if (s.hide) { k.label(V(0.1, 0.4, 0.14), '?'); return null; } for (let i = 0; i < zahl(s); i++) { const x = i * 100 / s.fs; if (x > 1.0001) break; const y = Y(S(PI2 * 8 * x)); k.rod(V(X(x), 0.03, 0), V(X(x), y, 0), 0.004, 0x8a6a20); k.ball(0.017, 0xf2b02a, X(x), y, 0); } const h = gehoert(s.fs); roh(x => S(PI2 * h / 100 * x), 0.14, 0.012, Math.abs(h) === TON ? 0x2e9a5e : 0xd23b2a, 320); k.label(V(0.7, 0.55, 0.14), T(L3('aus den Zahlen', '由数字还原', 'from the numbers'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.ton3d = makeSim({ modell });
