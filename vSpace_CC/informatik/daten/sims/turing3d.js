/* Turing machine – lesson IN-D01, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'plus':  binary + 1; w = tape '1011' | '1111' | '1000'; n steps                                                         seen 'p:<w>' when it has stopped
   teil 'bau':   own rules: a = symbol written when 0 is read, b = when 1 is read, r = direction; tape 0110; aim: 1001           seen 'gut' when stopped with 1001
   teil 'lauf':  m = '2' (6 steps, 4 ones) | '3' (14, 6) | '4' (107, 13) busy beavers, 'ewig' (never stops); n 0…120              seen 'h:<m>' (stopped), 'l:<m>' (still running at ≥ 100)
   Registers window.Sims.turing3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const PLUS = { A0: '1LH', A1: '0LA', A_: '1LH' };
const BIB = { 2: { A0: '1RB', A1: '1LB', B0: '1LA', B1: '1RH' }, 3: { A0: '1RB', A1: '1RH', B0: '0RC', B1: '1RB', C0: '1LC', C1: '1LA' }, 4: { A0: '1RB', A1: '1LB', B0: '1LA', B1: '0LC', C0: '1RH', C1: '1LD', D0: '1RD', D1: '0RA' }, ewig: { A0: '1RB', A1: '1LA', B0: '1LA', B1: '1RB' } };
export const lauf = (P, band, pos, leer, N) => { const t = { ...band }; let p = pos, z = 'A', k = 0; while (k < N && z !== 'H') { const c = t[p] ?? leer, r = P[z + c]; if (!r) { z = 'H'; break; } t[p] = r[0]; p += r[1] === 'R' ? 1 : -1; z = r[2]; k++; } return { t, p, z, k, c: t[p] ?? leer }; };
const band = w => Object.fromEntries([...w].map((c, i) => [i, c])), prog = s => (s.teil === 'plus' ? PLUS : s.teil === 'bau' ? { A0: s.a + s.r + 'A', A1: s.b + s.r + 'A' } : BIB[s.m]);
const lage = s => (s.teil === 'plus' ? lauf(PLUS, band(s.w), 3, '_', s.n) : s.teil === 'bau' ? lauf(prog(s), band('0110'), 0, '_', s.q) : lauf(BIB[s.m], {}, 0, '0', s.n));
const fertig = s => (s.teil === 'bau' ? lauf(prog(s), band('0110'), 0, '_', s.q + 1).z === 'H' : lage(s).z === 'H'), wort = l => { const k = Object.keys(l.t).map(Number).sort((a, b) => a - b); return k.map(i => l.t[i]).join('').replace(/_/g, ''); };
const is = x => s => s.teil === x, FZ = { A: 0x2f6fae, B: 0xe0a21e, C: 0x4aa05a, D: 0x8a4fc0, H: 0xc44832 };
const modell = {
  cam: [V(0, 0.95, 1.75), V(0, 0.25, 0)], schem: L3('Regeln', '规则', 'Rules'), init: { teil: 'plus', w: '1011', n: 0, q: 0, a: '0', b: '1', r: 'L', m: '2' },
  ctl: {
    w: { t: 'seg', label: L3('Zahl auf dem Band', '带子上的数', 'Number on the tape'), opts: [['1011', '1011 (11)'], ['1000', '1000 (8)'], ['1111', '1111 (15)']], vis: is('plus') },
    m: { t: 'seg', many: true, label: L3('Maschine', '机器', 'Machine'), opts: [['2', L3('2 Zustände', '2 个状态', '2 states')], ['3', L3('3 Zustände', '3 个状态', '3 states')], ['4', L3('4 Zustände', '4 个状态', '4 states')], ['ewig', L3('Maschine X', '机器 X', 'machine X')]], vis: is('lauf') },
    a: { t: 'seg', label: L3('Liest sie 0, schreibt sie', '读到 0 时写', 'Reading 0 it writes'), opts: [['0', '0'], ['1', '1']], vis: is('bau') }, b: { t: 'seg', label: L3('Liest sie 1, schreibt sie', '读到 1 时写', 'Reading 1 it writes'), opts: [['0', '0'], ['1', '1']], vis: is('bau') }, r: { t: 'seg', label: L3('Danach geht sie', '然后移动', 'Then it moves'), opts: [['L', L3('nach links', '向左', 'left')], ['R', L3('nach rechts', '向右', 'right')]], vis: is('bau') },
    q: { t: 'sl', min: 0, max: 5, step: 1, label: L3('Schritte', '步数', 'Steps'), vis: is('bau') }, n: { t: 'sl', min: 0, max: 120, step: 1, label: L3('Schritte', '步数', 'Steps'), vis: is('lauf') }, n1: { t: 'btn', label: L3('Ein Schritt', '走一步', 'One step'), vis: is('plus') }, n0: { t: 'btn', label: L3('Von vorn', '重新开始', 'Start again'), vis: is('plus') }
  },
  act: { n1: s => { if (lage(s).z !== 'H') s.n++; }, n0: s => { s.n = 0; } },
  see: s => { if (s.hide) return []; const f = fertig(s); return s.teil === 'plus' ? (f ? ['p:' + s.w] : []) : s.teil === 'bau' ? (f && wort(lage(s)) === '1001' ? ['gut'] : []) : f ? ['h:' + s.m] : s.n >= 100 ? ['l:' + s.m] : []; },
  ro: s => { const l = lage(s), f = fertig(s), e = Object.values(l.t).filter(x => x === '1').length; return s.teil === 'lauf' ? fill(f ? L3('Angehalten nach {k} Schritten, {e} Einsen auf dem Band', '走了 {k} 步后停机，带子上有 {e} 个 1', 'stopped after {k} steps, {e} ones on the tape') : L3('Schritt {k}: läuft noch, {e} Einsen auf dem Band', '第 {k} 步：仍在运行，带子上有 {e} 个 1', 'step {k}: still running, {e} ones on the tape'), { k: l.k, e }) : fill(f ? L3('Fertig. Auf dem Band steht {b}.', '完成。带子上是 {b}。', 'Finished. The tape reads {b}.') : L3('Schritt {k}, Zustand {z}, gelesen wird {c}', '第 {k} 步，状态 {z}，正在读 {c}', 'step {k}, state {z}, reading {c}'), { b: wort(l), k: l.k, z: l.z, c: l.c === '_' ? T(L3('leer', '空格', 'blank')) : l.c }); },
  draw(s, g) {
    const P = prog(s), l = lage(s), f = fertig(s), K = Object.keys(P), sp = [44, 104, 164, 228, 292], h = Math.min(26, 128 / K.length); [L3('Zustand', '状态', 'state'), L3('liest', '读', 'reads'), L3('schreibt', '写', 'writes'), L3('geht', '移动', 'moves'), L3('dann', '然后', 'then')].forEach((n, i) => g.tx(sp[i], 16, T(n), 9, 'middle', 'var(--muted)', 600)); g.line(14, 22, 326, 22, 'stroke:var(--line)');
    K.forEach((q, i) => { const y = 26 + i * h, r = P[q]; if (!s.hide && !f && q === l.z + l.c) g.rect(12, y, 316, h - 2, 'fill:rgba(224,162,30,.4)'); const Z = [q[0], q[1] === '_' ? T(L3('leer', '空', 'blank')) : q[1], r[0], r[1] === 'R' ? '→' : '←', r[2] === 'H' ? T(L3('Halt', '停机', 'halt')) : r[2]]; Z.forEach((v, j) => g.tx(sp[j], y + h / 2 + 3, v, 10.5, 'middle', 'var(--text)', 700)); }); if (s.teil === 'bau') g.tx(170, 100, T(L3('Leeres Feld: Halt', '遇到空格：停机', 'Blank square: halt')), 9.5);
    g.tx(170, 172, s.hide ? '?' : f ? T(L3('Halt', '停机', 'Halt')) : T(L3('Die passende Regel ist markiert.', '正在用的规则已标出。', 'The matching rule is marked.')), 9.2, 'middle', f && !s.hide ? COL.red : 'var(--muted)', 600);
  },
  build(s, k) {
    const l = s.hide && s.teil === 'lauf' ? lauf(BIB[s.m], {}, 0, '0', 0) : lage(s), gross = s.teil !== 'lauf', b = gross ? 0.17 : 0.105, von = gross ? -3 : -11, bis = gross ? 7 : 8, mi = gross ? 1.5 : -2; k.box((bis - von + 1) * b + 0.1, 0.05, b * 1.5, 0x4a5563, ((von + bis) / 2 - mi) * b, 0, 0);
    for (let i = von; i <= bis; i++) { const c = l.t[i] ?? (gross ? '_' : '0'), x = (i - mi) * b; k.box(b * 0.92, b * 0.5, b * 0.92, c === '1' ? 0xe0a21e : c === '0' ? 0xdfe6ec : 0x7b8794, x, 0.05 + b * 0.25, 0); if (c === '1') k.box(b * 0.13, 0.012, b * 0.5, 0x20262e, x, 0.056 + b * 0.5, 0); else if (c === '0') { const o = k.add(new THREE.TorusGeometry(b * 0.19, b * 0.055, 10, 28), 0x20262e, x, 0.056 + b * 0.5, 0); o.rotation.x = Math.PI / 2; o.scale.y = 1.35; } }
    const f = s.hide ? false : fertig(s), z = f ? 'H' : l.z, x = (l.p - mi) * b, y = 0.05 + b * 0.5; k.add(new THREE.ConeGeometry(b * 0.22, b * 0.5, 24), k.mat(FZ[z]), x, y + b * 0.36, 0).rotation.x = Math.PI; k.box(b * 1.15, b * 0.95, b * 1.0, k.mat(FZ[z], { roughness: 0.4 }), x, y + b * 1.1, 0); k.ball(b * 0.13, k.mat(f ? 0x555555 : 0x9affa0, { emissive: f ? 0x000000 : 0x40ff60, emissiveIntensity: f ? 0 : 0.8 }), x, y + b * 1.62, b * 0.2); k.label(V(x, y + b * 1.95, 0), f ? T(L3('Halt', '停机', 'halt')) : T(L3('Zustand', '状态', 'state')) + ' ' + l.z); [-1, 1].forEach(q => k.rod(V(-0.9, 0.03, q * b * 0.85), V(0.9, 0.03, q * b * 0.85), 0.008, k.mat(0x9aa7b4))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.turing3d = makeSim({ modell });
