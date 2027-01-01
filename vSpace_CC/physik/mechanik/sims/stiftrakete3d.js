/* A ballpoint pen jumps off the table: spring energy becomes height – lesson M-C37, built on mathe/idee/sims/kit3d.js (ES module).
   model: spring 200 N/m, energy ½ D s², g = 10 N/kg, no friction, no air; height = rise of the pen above the pressed-down position, h = ½ D s² / (m g).
   part 'mine': the spring accelerates only the case; at full extension the case jerks the refill along (perfectly inelastic), so the fraction M_case / m_total of the energy is left.
   keys teil 'weg' (s 5 … 20 mm, m 10 g) | 'masse' (m 10 … 40 g, s 20 mm) | 'mine' (p refill 0 | 2 | 4 | 5 g of 10 g in all, s 20 mm)
   seen 's:<s>' · 'm:<m>' · 'p:<p>'. Registers window.Sims.stiftrakete3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil);
const wert = (t, x) => { const s = t === 'weg' ? x : 20, m = t === 'masse' ? x : 10, p = t === 'mine' ? x : 0, E = 0.1 * s * s, rest = E * (1 - p / m); return { E, rest, h: rest / m * 10, v0: Math.sqrt(2 * E / (m - p)), v: Math.sqrt(2 * rest / m) }; }; /* mJ, cm, m/s */
const KEY = { weg: 's', masse: 'm', mine: 'p' }, WERTE = { weg: [5, 10, 15, 20], masse: [10, 20, 30, 40], mine: [0, 2, 4, 5] }, REF = { weg: 20, masse: 10, mine: 0 }, jetzt = s => wert(s.teil, s[KEY[s.teil]]);
const modell = {
  cam: [V(0.2, 1.15, 3.1), V(0.02, 0.84, 0)], schem: () => L3('Sprunghöhe und Energie', '跳起高度与能量', 'Jump height and energy'), init: { teil: 'weg', s: 20, m: 10, p: 0 },
  ctl: {
    s: { t: 'sl', min: 5, max: 20, step: 5, fmt: v => nz(v) + ' mm', label: L3('Feder zusammengedrückt um', '弹簧压缩', 'Spring compressed by'), vis: w('weg') },
    m: { t: 'sl', min: 10, max: 40, step: 10, fmt: v => nz(v) + ' g', label: L3('Masse des Stifts', '笔的质量', 'Mass of the pen'), vis: w('masse') },
    p: { t: 'seg', label: L3('Mine, die erst mitgerissen wird', '后来才被带起的笔芯', 'Refill that is jerked along later'), opts: [0, 2, 4, 5].map(x => [x, x + ' g']), vis: w('mine') }
  },
  see: s => (s.hide ? [] : [KEY[s.teil] + ':' + s[KEY[s.teil]]]),
  ro: s => { const r = jetzt(s); return fill(s.teil === 'mine' ? L3('Hülse zuerst {a} m/s, nach dem Ruck alles zusammen {v} m/s. Höhe {h} cm.', '笔壳先是 {a} m/s，猛拉之后整支笔 {v} m/s。高度 {h} cm。', 'Case first {a} m/s, after the jerk everything together {v} m/s. Height {h} cm.') : L3('Abspringen mit {v} m/s, Höhe {h} cm.', '起跳速度 {v} m/s，高度 {h} cm。', 'Take-off at {v} m/s, height {h} cm.'), { a: nz(r.v0, 2), v: nz(r.v, 2), h: nz(r.h, 1) }); },
  draw(s, g) {
    const t = s.teil, Y = h => 142 - h * 2.9, x0 = 34, un = t === 'weg' ? ' mm' : ' g', x = s[KEY[t]]; [0, 10, 20, 30, 40].forEach(h => { g.line(x0, Y(h), 212, Y(h), 'stroke:var(--muted);stroke-width:0.5;opacity:0.45'); g.tx(x0 - 5, Y(h) + 3, nz(h), 9.5, 'end'); }); g.tx(x0 - 4, 14, T(L3('Höhe in cm', '高度，cm', 'height in cm')), 10, 'start', 'var(--text)', 700); g.line(x0, Y(0), 212, Y(0), 'stroke:var(--text);stroke-width:1.4');
    WERTE[t].forEach((z, i) => { const X = x0 + 10 + i * 43, da = z === x, h = wert(t, z).h; g.tx(X + 14, 156, nz(z) + un, 10, 'middle', 'var(--text)', da ? 700 : 500); if (s.hide && da) { g.tx(X + 14, 120, '?', 24, 'middle', COL.red, 700); return; } if (!(da || s.seen.includes(KEY[t] + ':' + z) || (s.hide && z === REF[t]))) return; g.rect(X, Y(h), 28, h * 2.9, `fill:${da ? COL.red : COL.grey};opacity:${da ? 1 : 0.45};stroke:var(--text);stroke-width:0.8`); });
    const r = jetzt(s), e = v => v * 2.9, bx = 262; g.tx(280, 14, T(L3('Energie in mJ', '能量，mJ', 'energy in mJ')), 10, 'middle', 'var(--text)', 700); g.line(232, 142, 334, 142, 'stroke:var(--text);stroke-width:1.4'); if (s.hide) { g.tx(bx + 18, 100, '?', 24, 'middle', COL.red, 700); return; }
    g.rect(bx, 142 - e(r.rest), 36, e(r.rest), `fill:${COL.blue};stroke:var(--text);stroke-width:0.8`); g.tx(bx + 18, 156, T(L3('Höhe', '高度', 'height')) + ' ' + nz(r.rest, 1), 10, 'middle', COL.blue, 700); if (r.E - r.rest > 0.01) { g.rect(bx, 142 - e(r.E), 36, e(r.E - r.rest), `fill:${COL.gold};stroke:var(--text);stroke-width:0.8`); g.tx(bx + 18, 170, T(L3('Ruck', '猛拉', 'jerk')) + ' ' + nz(r.E - r.rest, 1), 10, 'middle', COL.gold, 700); }
  },
  build(s, k) {
    const r = jetzt(s), S = 3, G = new THREE.Group(), q = o => { G.add(o); return o; }, d = s.teil === 'masse' ? 0.032 + 0.0006 * s.m : 0.038; k.box(2.4, 0.04, 1.2, 0xb98d5c, 0, -0.02, 0); k.dyn.add(G);
    k.box(0.14, 1.5, 0.02, 0xf3e2b3, -0.55, 0.75, -0.1); for (let h = 0; h <= 50; h += 5) k.box(h % 10 ? 0.05 : 0.09, 0.006, 0.006, 0x333333, -0.5 - (h % 10 ? 0 : 0.02), h / 100 * S + 0.003, -0.087); [0, 20, 40].forEach(h => k.label(V(-0.76, h / 100 * S - 0.03, -0.1), h + ' cm'));
    q(k.cyl(d, 0.34, 0x1e66b0, 0, 0.24, 0)); q(k.cyl(d * 1.04, 0.05, 0xd9dee2, 0, 0.2, 0)); q(k.add(new THREE.ConeGeometry(d, 0.1, 24), 0xd9dee2, 0, 0.46, 0)); q(k.box(0.014, 0.2, 0.02, 0xd9dee2, d + 0.012, 0.17, 0)); q(k.cyl(d * 0.5, 0.07, s.teil === 'mine' ? 0xf57c00 : 0xd9dee2, 0, 0.035, 0)); if (s.teil === 'masse') for (let i = 1; i < s.m / 10; i++) q(k.cyl(d * 1.5, 0.035, 0x6b747b, 0, 0.27 + 0.045 * i, 0));
    if (s.hide) { k.label(V(0.35, 0.6, 0), '?'); return null; }
    const H = r.h / 100 * S; k.rod(V(-0.48, H + 0.003, -0.05), V(0.45, H + 0.003, -0.05), 0.006, 0xd84315); k.label(V(0.56, H - 0.03, 0), nz(r.h, 1) + ' cm'); G.position.y = H; return { G, H, t: 0 };
  },
  frame(s, dt, r) { const a = 3.2, tf = Math.sqrt(2 * r.H / a); r.t += Math.min(dt, 0.1); const T0 = 2 * tf + 0.9, t = (r.t + tf) % T0; r.G.position.y = t < 2 * tf ? Math.max(0, r.H - a / 2 * (t - tf) ** 2) : 0; }
};
window.Sims = window.Sims || {};
window.Sims.stiftrakete3d = makeSim({ modell });
