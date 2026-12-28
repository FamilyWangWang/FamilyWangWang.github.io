/* Processor – lesson IR-C04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'addiere' (load, add, store, stop: 12 + 30 = 42 after 12 beats) | 'sprung' (load, add, store, jump: cell 6 grows by 5 every 12 beats)
   n beats: three for every command (fetch, decode, execute)      seen '<teil>:<n>'
   Registers window.Sims.prozessor3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { PROG, PROG2, WERTE_M2, prozessor } from '../../shared/algo.js';
const pr = s => (s.teil === 'sprung' ? PROG2 : PROG), max = s => (s.teil === 'sprung' ? 36 : 12), Z = s => (s.teil === 'sprung' ? prozessor(s.n, PROG2, WERTE_M2) : prozessor(s.n)), BF = { L: L3('lade {a}', '读入 {a}', 'load {a}'), A: L3('addiere {a}', '加上 {a}', 'add {a}'), S: L3('speichere {a}', '存到 {a}', 'store {a}'), J: L3('springe zu {a}', '跳到 {a}', 'jump to {a}'), H: L3('halt', '停止', 'stop') }, bf = ([o, a]) => fill(BF[o], { a }), PH = [L3('bereit', '准备', 'ready'), L3('holen', '取指令', 'fetch'), L3('entschlüsseln', '译码', 'decode'), L3('ausführen', '执行', 'execute')];
const modell = {
  cam: [V(0.05, 1.4, 1.65), V(0, 0.04, 0)], schem: L3('Im Prozessor', '处理器内部', 'Inside the processor'),
  init: { teil: 'addiere', n: 0 },
  ctl: { n: { t: 'sl', min: 0, max: 12, step: 1, fmt: v => String(v), label: L3('Takt', '节拍', 'Beat'), vis: s => s.teil === 'addiere' }, m: { t: 'sl', min: 0, max: 36, step: 1, fmt: v => String(v), label: L3('Takt', '节拍', 'Beat'), vis: s => s.teil === 'sprung', on: s => { s.n = s.m; } } },
  see: s => (s.hide ? [] : [`${s.teil}:${s.n}`]),
  ro: s => { const z = Z(s); if (!s.n) return T(L3('Der Befehlszähler steht auf 0.', '程序计数器指向 0。', 'The program counter is at 0.')); return fill(z.phase === 1 ? L3('Holen: „{b}“. Der Zähler steht schon auf {p}.', '取指令：“{b}”。计数器已经指向 {p}。', 'Fetch: "{b}". The counter is already at {p}.') : z.phase === 2 ? L3('Entschlüsseln: Was bedeutet „{b}“?', '译码：“{b}”是什么意思？', 'Decode: what does "{b}" mean?') : z.halt ? L3('Ausführen: Das Programm ist zu Ende.', '执行：程序结束。', 'Execute: the program has ended.') : L3('Ausführen: „{b}“ ist erledigt.', '执行：“{b}”完成。', 'Execute: "{b}" is done.'), { b: bf(z.ir), p: z.pc }); },
  draw(s, g) {
    const z = Z(s), feld = (x, y, w, h, t, v, c) => { g.rect(x, y, w, h, 'rx:5;fill:none;stroke:' + c + ';stroke-width:1.6'); g.tx(x + w / 2, y + 13, T(t), 8.5, 'middle', 'var(--muted)', 600); g.tx(x + w / 2, y + 33, v, 14, 'middle', s.hide ? COL.red : 'var(--text)', 700); }, q = v => (s.hide ? '?' : v);
    feld(14, 14, 92, 42, L3('Befehlszähler', '程序计数器', 'program counter'), q(z.pc), COL.blue); feld(118, 14, 116, 42, L3('Befehl', '指令', 'command'), q(z.ir ? bf(z.ir) : '–'), COL.violet); feld(246, 14, 80, 42, L3('Akku', '累加器', 'accumulator'), q(z.akku), COL.gold);
    [1, 2, 3].forEach((p, i) => { const x = 62 + i * 108, an = !s.hide && z.phase === p; g.rect(x - 48, 76, 96, 26, `rx:13;fill:${an ? COL.red : 'none'};stroke:${an ? COL.red : 'var(--line)'};stroke-width:1.4`); g.tx(x, 93, T(PH[p]), 10.5, 'middle', an ? '#fff' : 'var(--text)', 700); if (i) g.tx(x - 54, 93, '›', 13); });
    [6, 7, 8].forEach((a, i) => { if (s.teil === 'sprung' && a === 8) return; const x = 62 + i * 108; g.tx(x, 128, fill(L3('Zelle {a}', '单元 {a}', 'cell {a}'), { a }), 9.5); g.tx(x, 152, q(z.mem[a]), 17, 'middle', s.hide ? COL.red : COL.green, 700); });
  },
  build(s, k) {
    const z = Z(s), P = pr(s), an = c => k.mat(c, { emissive: c, emissiveIntensity: 0.5 }), n = s.hide ? 0 : s.n, ph = n ? z.phase : 0, akt = n ? P.indexOf(z.ir) : -1, CP = { pc: V(-0.62, 0.07, -0.28), ir: V(-0.62, 0.07, 0.02), ak: V(-0.62, 0.07, 0.32) }, MZ = a => V(0.42 + (a % 3 - 1) * 0.29, 0.07, (Math.floor(a / 3) - 1) * 0.29);
    k.box(1.85, 0.04, 1.06, 0x1f5a45, 0, 0.02, 0); k.box(0.52, 0.02, 0.96, 0x2b2f33, -0.62, 0.05, 0); k.label(V(-0.62, 0.06, -0.52), T(L3('Prozessor', '处理器', 'processor'))); k.label(V(0.42, 0.06, -0.52), T(L3('Speicher', '存储器', 'memory')));
    [['pc', 0x2f6fae, L3('Zähler', '计数器', 'counter'), z.pc, ph === 1], ['ir', 0x7a4fa3, L3('Befehl', '指令', 'command'), z.ir ? bf(z.ir) : '–', ph === 1 || ph === 2], ['ak', 0xb8862b, L3('Akku', '累加器', 'accumulator'), z.akku, ph === 3 && 'LAS'.includes(z.ir[0])]].forEach(([a, c, t, v, l]) => { const p = CP[a]; k.box(0.4, 0.06, 0.2, l ? an(c) : c, p.x, 0.09, p.z); k.label(V(p.x, 0.12, p.z), `${T(t)}: ${s.hide ? '?' : v}`); });
    for (let a = 0; a < 9; a++) { const p = MZ(a), be = a < 4, da = be || a > 5, l = !s.hide && ((ph === 1 && a === akt) || (ph === 3 && z.ir[0] !== 'H' && z.ir[0] !== 'J' && z.ir[1] === a)); k.box(0.26, 0.05, 0.24, l ? an(0xd9702a) : be ? 0x5d6fa8 : da ? 0x3f8a6a : 0x4b5a55, p.x, 0.065, p.z); const v = be ? bf(P[a]) : a > 5 && !(s.teil === 'sprung' && a === 8) ? (s.hide && (a === 8 || s.teil === 'sprung' && a === 6) ? '?' : z.mem[a]) : ''; k.label(V(p.x, 0.09, p.z), v === '' ? String(a) : `${a}: ${v}`); }
    const pf = (a, b, c) => { const A = V(a.x, 0.2, a.z), B = V(b.x, 0.2, b.z); k.rod(V(a.x, 0.1, a.z), A, 0.008, c); k.rod(A, B, 0.008, c); k.arrow(B, V(b.x, 0.1, b.z), 0.008, c); }; if (ph === 1) pf(MZ(akt), CP.ir, 0xffb020); if (ph === 3) { const [o, a] = z.ir; if (o === 'L' || o === 'A') pf(MZ(a), CP.ak, 0xffb020); else if (o === 'S') pf(CP.ak, MZ(a), 0xffb020); else if (o === 'J') pf(CP.ir, CP.pc, 0xffb020); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.prozessor3d = makeSim({ modell });
