/* Sharing sweets with two dividers (stars and bars) – lesson MK-B25, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'reihe' (n 2 | 3 | 5 equal sweets for three children; n + 2 places, two of them hold dividers; tap a sweet to put a divider there)
        | 'mind' (n 6 sweets, everybody gets at least one: dividers stand in two of the five gaps); a, b = places of the dividers
   seen 'r<n>:<x>,<y>,<z>' · 'm<n>:<x>,<y>,<z>'. Registers window.Sims.bonbon3d(init). */
import { T, L3, V, COL, THREE, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, vert = s => { const [a, b] = [Math.min(s.a, s.b), Math.max(s.a, s.b)]; return s.teil === 'reihe' ? [a, b - a - 1, s.n + 1 - b] : [a + 1, b - a, s.n - 1 - b]; }, key = s => `${s.teil === 'reihe' ? 'r' : 'm'}${s.n}:`;
const setz = i => s => { if (i === s.a || i === s.b) return; s.a = s.b; s.b = i; }, start = s => { s.a = 0; s.b = 1; }, zahl = s => { const n = s.teil === 'reihe' ? s.n : s.n - 3; return (n + 1) * (n + 2) / 2; }, da = s => s.seen.filter(x => x.startsWith(key(s))).length;
const KI = ['Ada', 'Ben', 'Cem'], KF = [0x2f6fae, 0xc44832, 0x2e8a6e], KC = [COL.blue, COL.red, COL.green];
const modell = {
  cam: [V(0.1, 1.35, 1.95), V(0, 0.08, 0.05)], schem: s => fill(L3('Alle Verteilungen ({k})', '所有分法（{k} 种）', 'All distributions ({k})'), { k: s.hide ? '?' : zahl(s) }), hint: L3('Ziehen: drehen · antippen: Trennstab setzen', '拖动：旋转 · 点击：放隔板', 'Drag: rotate · tap: put a divider'), init: { teil: 'reihe', n: 5, a: 0, b: 1 }, reset: start,
  ctl: { n: { t: 'seg', label: L3('Bonbons', '糖果', 'Sweets'), opts: [[2, '2'], [3, '3'], [5, '5']], on: start, vis: w('reihe') } },
  see: s => (s.hide ? [] : [key(s) + vert(s).join()]),
  ro(s) { const v = vert(s); return fill(L3('Ada {x}, Ben {y}, Cem {z}. Gefunden: {d} Verteilungen', 'Ada {x} 颗，Ben {y} 颗，Cem {z} 颗。已找到 {d} 种分法', 'Ada {x}, Ben {y}, Cem {z}. Found: {d} distributions'), { x: v[0], y: v[1], z: v[2], d: da(s) }); },
  draw(s, g) {
    const u = s.teil === 'reihe' ? 0 : 1, M = s.n - 3 * u, q = Math.min(46, 150 / (M + 1)), v = vert(s).join(); if (s.hide) { g.tx(170, 104, '?', 40, 'middle', COL.red, 700); return; }
    for (let a = 0; a <= M; a++) for (let b = 0; b <= M - a; b++) { const c = M - a - b, t = [a + u, b + u, c + u].join(), x = 170 + (b - c) * (M > 3 ? 27 : 36), y = 20 + (M - a) * q, ok = s.seen.includes(key(s) + t), ich = t === v; g.rect(x - (M > 3 ? 25 : 33), y - 11, M > 3 ? 50 : 66, 22, `rx:5;fill:${ich ? COL.gold : ok ? COL.green : 'none'};stroke:${ok ? 'none' : 'var(--line)'};stroke-width:1.3`); g.tx(x, y + 4, ok ? t.replace(/,/g, ' ') : '·', 12, 'middle', ok ? '#fff' : 'var(--muted)', 700); }
  },
  build(s, k) {
    k.box(2.5, 0.05, 1.4, 0xd9cfbd, 0, 0, 0.02); const P = s.teil === 'reihe' ? s.n + 2 : s.n, d = Math.min(0.3, 2.1 / P), X = i => (i - (P - 1) / 2) * d, z = -0.3, bo = (x, y, zz, c, r = 0.07) => { const o = k.ball(r, c, x, y, zz); o.scale.set(1.15, 0.72, 0.9); return o; }, stab = (x, f) => { const o = k.box(0.03, 0.3, 0.26, 0x3b4046, x, 0.175, z); if (f) k.tap(o, f); };
    const st = [s.a, s.b].sort((a, b) => a - b), kind = i => (s.teil === 'reihe' ? (i < st[0] ? 0 : i < st[1] ? 1 : 2) : i <= st[0] ? 0 : i <= st[1] ? 1 : 2);
    for (let i = 0; i < P; i++) { if (s.teil === 'reihe') k.box(d * 0.9, 0.01, 0.3, 0xf3ecdd, X(i), 0.03, z); if (s.teil === 'reihe' && st.includes(i)) stab(X(i)); else { const o = bo(X(i), 0.085, z, s.hide ? 0xd9a5b8 : KF[kind(i)]); if (s.teil === 'reihe') k.tap(o, setz(i)); } }
    if (s.teil === 'mind') for (let i = 0; i < P - 1; i++) { const x = (X(i) + X(i + 1)) / 2; if (st.includes(i)) stab(x); else k.tap(k.box(0.07, 0.02, 0.26, 0xf3ecdd, x, 0.035, z), setz(i)); }
    const v = vert(s); KI.forEach((n, i) => { const x = (i - 1) * 0.72; const t = k.cyl(0.26, 0.03, KF[i], x, 0.04, 0.34, 32); t.material.roughness = 0.4; k.cyl(0.23, 0.012, 0xffffff, x, 0.058, 0.34, 32); k.label(V(x, 0.06, 0.68), n); if (!s.hide) for (let j = 0; j < v[i]; j++) { const a = j * 2 * Math.PI / Math.max(5, v[i]), r = v[i] === 1 ? 0 : 0.14; bo(x + r * Math.cos(a), 0.1, 0.34 + r * Math.sin(a), KF[i], 0.06); } }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.bonbon3d = makeSim({ modell });
