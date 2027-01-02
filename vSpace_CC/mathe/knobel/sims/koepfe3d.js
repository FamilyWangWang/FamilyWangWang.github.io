/* Heads and legs: two equations, three unknowns – lesson MK-B33, built on mathe/idee/sims/kit3d.js (ES module).
   teil 'zwei' (a hens, b sheep: 12 heads, 34 legs) | 'drei' (a hens, b sheep, c beetles: 10 heads, 36 legs) | 'preis' (x, y, z figures at 5, 2 and 1 euro: 12 figures, 30 euro)
   seen '<teil>:<1st>:<2nd>:<3rd>' when both totals are right. Registers window.Sims.koepfe3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const Z = { zwei: [12, 34], drei: [10, 36], preis: [12, 30] }, F = { tier: [2, 4, 6], preis: [5, 2, 1] }, FA = [COL.gold, COL.blue, COL.red], FH = [0xe0b040, 0xf2efe8, 0x8c2f22];
const geld = s => s.teil === 'preis', N = s => (geld(s) ? [s.x, s.y, s.z] : [s.a, s.b, s.teil === 'zwei' ? 0 : s.c]), W = s => (geld(s) ? F.preis : F.tier), sum = s => { const n = N(s), w = W(s); return [n[0] + n[1] + n[2], n[0] * w[0] + n[1] * w[1] + n[2] * w[2]]; }, ok = s => { const [k, b] = sum(s), z = Z[s.teil]; return k === z[0] && b === z[1]; };
const sl = (l, v) => ({ t: 'sl', min: 0, max: 12, step: 1, label: l, vis: v }), ti = s => !geld(s);
const modell = {
  cam: [V(0.05, 1.3, 2.3), V(0.05, 0.2, 0)], init: { teil: 'zwei', a: 12, b: 0, c: 0, x: 0, y: 0, z: 12 }, schem: s => (geld(s) ? L3('Figuren und Preise', '小雕像与价格', 'Figures and prices') : L3('Köpfe und Beine', '头和脚', 'Heads and legs')),
  ctl: { a: sl(L3('Hühner (2 Beine)', '鸡（2 条腿）', 'Hens (2 legs)'), ti), b: sl(L3('Schafe (4 Beine)', '羊（4 条腿）', 'Sheep (4 legs)'), ti), c: sl(L3('Käfer (6 Beine)', '甲虫（6 条腿）', 'Beetles (6 legs)'), s => s.teil === 'drei'), x: sl(L3('große Figuren (5 €)', '大雕像（5 欧元）', 'large figures (5 €)'), geld), y: sl(L3('mittlere Figuren (2 €)', '中雕像（2 欧元）', 'medium figures (2 €)'), geld), z: sl(L3('kleine Figuren (1 €)', '小雕像（1 欧元）', 'small figures (1 €)'), geld) },
  see: s => (!s.hide && ok(s) ? [s.teil + ':' + N(s).join(':')] : []),
  ro(s) { const [k, b] = sum(s), z = Z[s.teil]; return fill(geld(s) ? L3('{k} Figuren (gesucht {p}) · {b} € (gesucht {q} €)', '{k} 个雕像（目标 {p}）· {b} 欧元（目标 {q} 欧元）', '{k} figures (wanted {p}) · {b} € (wanted {q} €)') : L3('{k} Köpfe (gesucht {p}) · {b} Beine (gesucht {q})', '{k} 个头（目标 {p}）· {b} 条腿（目标 {q}）', '{k} heads (wanted {p}) · {b} legs (wanted {q})'), { k, b, p: z[0], q: z[1] }) + (ok(s) ? ' ✓' : ''); },
  draw(s, g) {
    const n = N(s), w = W(s), [k, b] = sum(s), z = Z[s.teil], L = geld(s) ? [L3('groß', '大', 'large'), L3('mittel', '中', 'medium'), L3('klein', '小', 'small')] : [L3('Hühner', '鸡', 'hens'), L3('Schafe', '羊', 'sheep'), L3('Käfer', '甲虫', 'beetles')], m = s.teil === 'zwei' ? 2 : 3;
    g.tx(150, 18, T(geld(s) ? L3('Anzahl', '数量', 'number') : L3('Köpfe', '头', 'heads')), 11); g.tx(270, 18, T(geld(s) ? L3('Preis in €', '价格（欧元）', 'price in €') : L3('Beine', '腿', 'legs')), 11);
    for (let i = 0; i < m; i++) { const y = 42 + i * 26; g.tx(12, y, T(L[i]), 13, 'start', FA[i], 700); g.tx(150, y, s.hide ? '?' : n[i], 14, 'middle', 'var(--text)', 700); g.tx(270, y, s.hide ? '?' : n[i] + ' · ' + w[i] + ' = ' + n[i] * w[i], 13, 'middle', 'var(--text)', 600); }
    const y = 42 + m * 26; g.line(110, y - 16, 320, y - 16, 'stroke:var(--text);stroke-width:1'); if (!s.hide) { g.tx(150, y + 2, k, 16, 'middle', k === z[0] ? COL.green : COL.red, 700); g.tx(270, y + 2, b, 16, 'middle', b === z[1] ? COL.green : COL.red, 700); } g.tx(12, y + 28, T(L3('gesucht', '目标', 'wanted')), 12, 'start'); g.tx(150, y + 28, z[0], 14, 'middle', 'var(--text)', 700); g.tx(270, y + 28, z[1], 14, 'middle', 'var(--text)', 700);
  },
  build(s, k) {
    k.box(2.6, 0.05, 1.5, 0xcfd9b8, 0, -0.025, 0); const n = N(s), [kk, bb] = sum(s), z = Z[s.teil]; if (s.hide) { k.label(V(-0.2, 0.3, 0), '?'); return null; }
    const X = i => -1.0 + i * 0.145, ZR = [0.5, 0, -0.5];
    for (let t = 0; t < 3; t++) for (let i = 0; i < n[t]; i++) { const x = X(i), q = ZR[t];
      if (geld(s)) { const h = [0.34, 0.22, 0.13][t], r = [0.06, 0.048, 0.036][t], f = [0x7a4fa3, 0x2f6fae, 0x2e8a6e][t]; k.cyl(r, 0.03, 0x6b4f2a, x, 0.015, q); const c = k.add(new THREE.ConeGeometry(r * 0.95, h, 18), f, x, 0.03 + h / 2, q); c.castShadow = true; k.ball(r * 0.62, f, x, 0.03 + h, q); continue; }
      const be = (dx, dz, h, f) => k.rod(V(x + dx, h, q + dz), V(x + dx, 0, q + dz), 0.009, f);
      if (t === 0) { be(-0.018, 0, 0.1, 0xd07a20); be(0.018, 0, 0.1, 0xd07a20); const o = k.ball(0.055, FH[0], x, 0.14, q); o.scale.set(0.85, 1, 1.2); k.ball(0.03, FH[0], x, 0.21, q + 0.045); k.ball(0.012, 0xc44832, x, 0.245, q + 0.045); }
      if (t === 1) { for (const a of [-0.03, 0.03]) for (const d of [-0.06, 0.06]) be(a, d, 0.1, 0x3b3b3b); const o = k.ball(0.07, FH[1], x, 0.15, q); o.scale.set(0.85, 0.8, 1.35); k.ball(0.034, 0x3b3b3b, x, 0.19, q + 0.1); }
      if (t === 2) { for (const d of [-0.05, 0, 0.05]) for (const a of [-1, 1]) k.rod(V(x + a * 0.03, 0.05, q + d), V(x + a * 0.078, 0, q + d * 1.3), 0.007, 0x222222); const o = k.ball(0.055, FH[2], x, 0.06, q); o.scale.set(0.85, 0.65, 1.35); k.ball(0.026, 0x222222, x, 0.06, q + 0.085); } }
    const B = (x, v, ziel, f, t) => { const h = v / ziel * 0.55; k.box(0.13, Math.min(h, 1.1), 0.13, v === ziel ? 0x2e8a6e : f, x, Math.min(h, 1.1) / 2, -0.35); k.box(0.2, 0.012, 0.2, 0x222222, x, 0.55, -0.35); k.label(V(x, Math.max(Math.min(h, 1.1), 0.56) + 0.04, -0.35), t); };
    B(0.9, kk, z[0], 0xe0a030, kk + ' / ' + z[0]); B(1.13, bb, z[1], 0x4f8fd0, bb + ' / ' + z[1]); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.koepfe3d = makeSim({ modell });
