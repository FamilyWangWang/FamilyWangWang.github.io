/* Muscle – lesson Y-C07, built on mathe/idee/sims/kit3d.js (ES module). The arm as a lever is in physics M-B15.
   key teil: 'gleiten' (filaments slide past each other) | 'kraft' (force and starting length)
   gleiten: signal 0…4 (calcium); sarcomere 2.6, 2.4, 2.2, 2.0, 1.8 µm; atp = false: the heads stay stuck, the length does not change (2.6 at signal 0, else 2.2)      seen 'g:<signal>:<0|1>'
   kraft:   laenge 1.6…3.6 µm step 0.4; force 70, 100, 89, 61, 32, 4 %      seen 'k:<laenge·10>'
   Registers window.Sims.muskel3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x;
export const sark = (n, a) => (a ? 2.6 - 0.2 * n : n ? 2.2 : 2.6), kraftP = L => ({ 16: 70, 20: 100, 24: 89, 28: 61, 32: 32, 36: 4 })[Math.round(L * 10)];
let uhr = 0;
const modell = {
  cam: [V(0.3, 0.72, 1.75), V(0, 0.42, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'gleiten', signal: 0, atp: true, laenge: 2 },
  ctl: {
    signal: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T([L3('keins', '无', 'none'), L3('schwach', '弱', 'weak'), L3('mittel', '中等', 'medium'), L3('stark', '强', 'strong'), L3('sehr stark', '很强', 'very strong')][v]), label: L3('Signal vom Nerv', '神经信号', 'Signal from the nerve'), vis: w('gleiten') },
    atp: { t: 'tog', label: L3('Energie (ATP) vorhanden', '有能量（ATP）', 'Energy (ATP) available'), vis: w('gleiten') },
    laenge: { t: 'sl', min: 1.6, max: 3.6, step: 0.4, fmt: v => nz(v, 1) + ' µm', label: L3('Länge beim Start', '起始长度', 'Starting length'), vis: w('kraft') }
  },
  see: s => (s.hide ? [] : s.teil === 'gleiten' ? [`g:${s.signal}:${s.atp ? 1 : 0}`] : ['k:' + Math.round(s.laenge * 10)]),
  ro: s => (s.teil === 'gleiten' ? fill(L3('Muskelabschnitt {l} µm lang. ', '肌节长 {l} µm。', 'Muscle section {l} µm long. '), { l: sg(sark(s.signal, s.atp), 1) }) + T(!s.atp ? (s.signal ? L3('Die Köpfchen lassen nicht mehr los: starr!', '横桥松不开了：僵住！', 'The heads cannot let go any more: rigid!') : L3('Ohne Signal greift nichts zu.', '没有信号，什么也不抓。', 'Without a signal nothing grips.')) : s.signal ? L3('Die Fäden gleiten ineinander.', '细丝互相滑入。', 'The filaments slide into each other.') : L3('Der Muskel ist entspannt.', '肌肉放松。', 'The muscle is relaxed.')) : fill(L3('Kraft: {k} % des Höchstwerts', '力量：最大值的 {k} %', 'Force: {k} % of the maximum'), { k: kraftP(s.laenge) })),
  draw(s, g) {
    if (s.teil === 'gleiten') { g.tx(170, 16, T(L3('Länge des Abschnitts und der Fäden', '肌节与细丝的长度', 'Length of the section and of the filaments')), 9.5, 'middle', 'var(--text)', 700); const L = s.hide ? 2.6 : sark(s.signal, s.atp); [[L3('Abschnitt', '肌节', 'section'), L, COL.blue], [L3('dicker Faden', '粗丝', 'thick filament'), 1.6, COL.red], [L3('dünner Faden', '细丝', 'thin filament'), 1, COL.gold]].forEach(([n, v, c], i) => { const y = 36 + i * 40; g.tx(16, y + 14, T(n), 9.5, 'start', 'var(--text)', 600); const q = s.hide && !i; if (q) g.tx(112, y + 14, '?', 12, 'start', COL.red, 700); else { g.rect(106, y, v * 66, 20, 'fill:' + c); g.tx(112 + v * 66, y + 14, sg(v, 1) + ' µm', 9.5, 'start', 'var(--text)', 700); } }); return; }
    const A = g.axes({ x0: 1.2, x1: 4, y0: 0, y1: 100, xs: [1.6, 2, 2.4, 2.8, 3.2, 3.6], ys: [0, 25, 50, 75, 100], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Kraft in %', '力量（%）', 'Force in %')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Länge beim Start in µm', '起始长度（µm）', 'starting length in µm')), 9, 'end'); if (!s.hide) s.seen.filter(x => x[0] === 'k').forEach(x => A.dot(+x.slice(2) / 10, kraftP(+x.slice(2) / 10), COL.red, 4.5));
  },
  build(s, k) {
    const h = s.hide, gl = s.teil === 'gleiten', L = gl ? (h ? 2.6 : sark(s.signal, s.atp)) : s.laenge, M = 0.42, xz = L / 2 * M, Y = 0.44, dick = k.mat(0xb5433a, { roughness: 0.6 }), duenn = k.mat(0xe0b040, { roughness: 0.6 }), zs = k.mat(0x4d7fa8, { roughness: 0.6 }), ko = [];
    [-1, 1].forEach(q => { k.box(0.022, 0.62, 0.46, zs, q * xz, Y, 0); }); const R = [[-0.2, -0.1], [0, -0.1], [0.2, -0.1], [-0.1, 0.1], [0.1, 0.1]]; const akt = gl ? !h && s.signal > 0 : !h, anteil = akt ? (gl ? s.signal / 4 : 1) : 0;
    R.forEach(([y, z], j) => { const b = k.rod(V(-0.8 * M, Y + y, z), V(0.8 * M, Y + y, z), 0.017, dick); [-1, 1].forEach(q => { [[0.05, 0.03], [-0.05, 0.03]].forEach(([dy, dz]) => k.rod(V(q * xz, Y + y + dy, z + dz), V(q * (xz - M), Y + y + dy, z + dz), 0.008, duenn)); for (let i = 0; i < 6; i++) { const x = q * (0.13 + i * 0.105) * M / 0.42 * 0.5 * 1.9; const xx = q * Math.min(0.78 * M, 0.1 * M + i * 0.135 * M), nah = Math.abs(xx) > xz - M - 0.004, zu = akt && nah && (i * 5 + j * 3) % 6 < anteil * 6; [1, -1].forEach(d => { const m = k.ball(0.0125, zu ? 0xff6a3d : 0xd98a80, xx, Y + y + d * (zu ? 0.036 : 0.026), z + 0.02); if (zu && (!gl || s.atp)) ko.push([m, xx, q, i * 0.9 + j]); }); } }); });
    k.label(V(0, Y + 0.24, 0), T(L3('dicker Faden (Myosin)', '粗丝（肌球蛋白）', 'thick filament (myosin)'))); k.label(V(xz - 0.18, Y - 0.27, 0.1), T(L3('dünner Faden (Aktin)', '细丝（肌动蛋白）', 'thin filament (actin)'))); k.label(V(-xz, Y + 0.33, 0), T(L3('Z-Scheibe', 'Z 盘', 'Z-disc')));
    if (akt && (!gl || s.atp)) [-1, 1].forEach(q => k.arrow(V(q * (xz + 0.24), Y, 0.1), V(q * (xz + 0.05), Y, 0.1), 0.01, 0x2e8a6e)); if (gl && !h) for (let i = 0; i < s.signal * 9; i++) k.ball(0.009, 0x8e5fb0, ((i * 37) % 53 / 52 - 0.5) * 2 * xz * 0.95, Y - 0.26 + ((i * 17) % 29) / 28 * 0.52, 0.2 - ((i * 11) % 13) / 12 * 0.4); if (gl && !h && s.signal) k.label(V(0.1, Y - 0.3, 0.2), T(L3('Kalzium-Ionen', '钙离子', 'calcium ions'))); return { ko };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); o.ko.forEach(([m, x, q, r]) => { m.position.x = x - q * 0.014 * Math.sin(uhr * 4 + r); }); }
};
window.Sims = window.Sims || {};
window.Sims.muskel3d = makeSim({ modell });
