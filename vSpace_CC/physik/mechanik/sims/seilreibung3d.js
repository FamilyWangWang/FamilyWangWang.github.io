/* A string round a pencil – lesson M-C32, built on mathe/idee/sims/kit3d.js (ES module).
   model: rope friction, just before slipping: m_hold = 200 g · e^(−μ · φ), φ = 2π · turns; massless string, pencil does not turn, μ = 0,3.
   keys teil 'wind' (n 0.5 … 3.5 turns) | 'dick' (d 8 … 32 mm, 1.5 turns) | 'faden' (mu 0.1 … 0.5, 1.5 turns)
   seen 'n:<n>' · 'd:<d>' · 'm:<mu>'. Registers window.Sims.seilreibung3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, LAST = 200, halt = (n, mu) => LAST * Math.exp(-mu * 2 * Math.PI * n), nn = s => (s.teil === 'wind' ? s.n : 1.5), mm = s => (s.teil === 'faden' ? s.mu : 0.3), masse = s => halt(nn(s), mm(s)), gr = x => nz(x, x < 10 ? 1 : 0);
const modell = {
  cam: [V(0.45, 1.0, 2.05), V(0, 0.55, 0)], schem: () => L3('Nötige Masse am anderen Ende (g)', '另一端至少需要的质量（g）', 'Mass needed at the other end (g)'), init: { teil: 'wind', n: 0.5, d: 8, mu: 0.3 },
  ctl: { n: { t: 'sl', min: 0.5, max: 3.5, step: 1, fmt: v => nz(v, 1), label: L3('Windungen um den Stift', '绕铅笔的圈数', 'Turns round the pencil'), vis: w('wind') }, d: { t: 'sl', min: 8, max: 32, step: 8, fmt: v => nz(v) + ' mm', label: L3('Durchmesser des Stifts', '铅笔的直径', 'Diameter of the pencil'), vis: w('dick') }, mu: { t: 'sl', min: 0.1, max: 0.5, step: 0.1, fmt: v => nz(v, 1), label: L3('Reibungszahl Faden – Stift', '细绳与铅笔的摩擦因数', 'Coefficient of friction string – pencil'), vis: w('faden') } },
  see: s => (s.hide ? [] : [s.teil === 'wind' ? 'n:' + s.n : s.teil === 'dick' ? 'd:' + s.d : 'm:' + Math.round(s.mu * 10) / 10]),
  ro: s => fill(L3('Umschlingung {f}°. Der Becher (200 g) hält ab {m} g am anderen Ende, das sind {k} Büroklammern zu je 1 g.', '缠绕角 {f}°。另一端至少 {m} g 才能拉住杯子（200 g），也就是 {k} 枚各 1 g 的回形针。', 'Angle of wrap {f}°. The cup (200 g) is held from {m} g at the other end, that is {k} paper clip(s) of 1 g each.'), { f: nz(nn(s) * 360), m: nz(masse(s), masse(s) < 1 ? 2 : 1), k: Math.ceil(masse(s) - 1e-9) }),
  draw(s, g) {
    if (s.hide) { g.tx(170, 90, '?', 30, 'middle', COL.red, 700); return; }
    const l = s.teil === 'wind' ? [0.5, 1.5, 2.5, 3.5].map(n => [nz(n, 1), halt(n, 0.3), n === s.n, 'n:' + n]) : s.teil === 'dick' ? [8, 16, 24, 32].map(d => [d + ' mm', halt(1.5, 0.3), d === s.d, 'd:' + d]) : [0.1, 0.2, 0.3, 0.4, 0.5].map(m => [nz(m, 1), halt(1.5, m), Math.abs(m - s.mu) < 0.01, 'm:' + m]), b = 288 / l.length;
    g.line(26, 140, 326, 140, 'stroke:var(--text);stroke-width:1.4'); l.forEach(([n, p, an, key], i) => { const x = 32 + b * (i + 0.5), h = Math.max(1, p * 1.35); if (an || s.seen.includes(key)) { g.rect(x - 19, 140 - h, 38, h, `fill:${COL.blue};opacity:${an ? 0.95 : 0.4}`); g.tx(x, 134 - h, nz(p, p < 1 ? 2 : 1) + ' g', 11.5, 'middle', an ? 'var(--text)' : 'var(--muted)', 700); } g.tx(x, 157, n, 11, 'middle', 'var(--text)', an ? 700 : 500); });
  },
  build(s, k) {
    const r = s.teil === 'dick' ? 0.04 + s.d * 0.0027 : 0.062, y = 0.95, n = nn(s), B = 0.42 + 0.06 * n, x0 = -B / 2, faden = 0xd9482b, seil = 0.011;
    k.box(1.9, 0.04, 0.9, 0xb98d5c, 0, -0.02, 0); [-0.78, 0.78].forEach(x => { k.box(0.06, y - r, 0.12, 0x59636b, x, (y - r) / 2, 0); k.box(0.2, 0.03, 0.4, 0x59636b, x, 0.015, 0); }); k.cyl(r, 1.72, 0xe8b93a, 0, y, 0, 40).rotation.z = Math.PI / 2; k.cyl(r * 0.35, 1.735, 0x33302c, 0, y, 0, 20).rotation.z = Math.PI / 2;
    const q = [], N = Math.round(n * 40); for (let i = 0; i <= N; i++) { const a = i / N * n * 2 * Math.PI; q.push(V(x0 + B * i / N, y + (r + seil) * Math.sin(a), (r + seil) * Math.cos(a))); } k.tube(q, seil, faden);
    const a = V(x0, y, r + seil), e = V(x0 + B, y, -(r + seil)), yb = 0.42; k.rod(a, V(a.x, yb, a.z), seil, faden); k.cyl(0.125, 0.24, 0x3f8fc4, a.x, yb - 0.12, a.z, 40); k.cyl(0.112, 0.004, 0x3a241a, a.x, yb + 0.002, a.z, 40); const hk = []; for (let i = 0; i <= 14; i++) { const t = -Math.PI / 2 + i / 14 * Math.PI; hk.push(V(a.x - 0.115 - 0.07 * Math.cos(t), yb - 0.12 + 0.07 * Math.sin(t), a.z)); } k.tube(hk, 0.016, 0x3f8fc4); k.label(V(a.x - 0.02, yb - 0.33, a.z + 0.1), '200 g');
    const m = s.hide ? 0 : Math.ceil(masse(s) - 1e-9), sp = Math.min(8, Math.ceil(Math.sqrt(m))) || 1, yo = 0.62; k.rod(e, V(e.x, yo, e.z), seil, faden); for (let i = 0; i < m; i++) { const c = i % sp, z = Math.floor(i / sp), x = e.x + (c - (Math.min(sp, m) - 1) / 2) * 0.042, yy = yo - 0.03 - z * 0.05; k.rod(V(x - 0.008, yy + 0.018, e.z), V(x - 0.008, yy - 0.018, e.z), 0.004, 0x8d979e); k.rod(V(x + 0.008, yy + 0.018, e.z), V(x + 0.008, yy - 0.018, e.z), 0.004, 0x8d979e); k.rod(V(x - 0.008, yy + 0.018, e.z), V(x + 0.008, yy + 0.018, e.z), 0.004, 0x8d979e); k.rod(V(x - 0.008, yy - 0.018, e.z), V(x + 0.008, yy - 0.018, e.z), 0.004, 0x8d979e); }
    if (m > 1) k.rod(V(e.x - sp * 0.021, yo, e.z), V(e.x + sp * 0.021, yo, e.z), 0.006, 0x59636b); k.label(V(e.x + 0.24, 0.7, e.z), s.hide ? '?' : nz(masse(s), masse(s) < 1 ? 2 : 1) + ' g');
  }
};
window.Sims = window.Sims || {};
window.Sims.seilreibung3d = makeSim({ modell });
