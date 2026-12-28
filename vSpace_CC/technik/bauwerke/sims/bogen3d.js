/* Stone arch – lesson TB-C01, built on mathe/idee/sims/kit3d.js (ES module).
   keys form 'rund' (semicircle) | 'flach' (rise 2 m); dicke 0.2…1.2 m; last 0…200 kN (weight on each abutment); geruest (scaffold still there)
   seen without scaffold: 'a:<form>:<steht|bricht|rutscht>' and 'd:<form>:<dicke>'      line of thrust from technik/shared/mechanik.js; window: half arch with the line
   Registers window.Sims.bogen3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { BOGEN, bogen, bogenfall } from '../../shared/mechanik.js';
const M = 0.13, fall = s => (s.geruest ? 'geruest' : bogenfall(s.form, s.dicke, s.last));
const stein = (r, a, b, h) => { const s = new THREE.Shape(), ri = r - h / 2, ra = r + h / 2; for (let i = 0; i <= 6; i++) { const w = a + (b - a) * i / 6; i ? s.lineTo(ra * Math.sin(w), ra * Math.cos(w)) : s.moveTo(ra * Math.sin(w), ra * Math.cos(w)); } for (let i = 6; i >= 0; i--) { const w = a + (b - a) * i / 6; s.lineTo(ri * Math.sin(w), ri * Math.cos(w)); } s.closePath(); return s; };
const modell = {
  cam: [V(0.25, 0.95, 2.15), V(0, 0.36, 0)], schem: L3('Der Weg der Kraft durch den halben Bogen', '力穿过半个拱的路线', 'The path of the force through half the arch'),
  init: { form: 'rund', dicke: 0.8, last: 0, geruest: true },
  ctl: {
    form: { t: 'seg', label: L3('Form', '形状', 'Shape'), opts: [['rund', L3('Halbkreis', '半圆', 'semicircle')], ['flach', L3('flacher Bogen', '扁拱', 'flat arch')]], on: s => { s.geruest = true; } },
    dicke: { t: 'sl', min: 0.2, max: 1.2, step: 0.1, fmt: v => `${nz(v, 1)} m`, label: L3('Dicke der Steine', '石块厚度', 'Thickness of the stones'), on: s => { s.geruest = true; } },
    last: { t: 'sl', min: 0, max: 200, step: 20, fmt: v => `${v} kN`, label: L3('Gewicht je Widerlager', '每个拱座的重量', 'Weight of each abutment'), on: s => { s.geruest = true; } },
    geruest: { t: 'tog', label: L3('Holzgerüst steht', '木架还在', 'Wooden scaffold stands') }
  },
  see: s => (s.hide || s.geruest ? [] : [`a:${s.form}:${fall(s)}`, `d:${s.form}:${s.dicke}`]),
  ro(s) {
    const f = fall(s), b = bogen(s.form, s.dicke); if (f === 'geruest') return T(L3('Das Gerüst trägt die Steine.', '木架撑着石块。', 'The scaffold carries the stones.')); if (f === 'bricht') return T(L3('Der Bogen ist zu dünn und bricht ein.', '拱太薄，塌了。', 'The arch is too thin and collapses.'));
    return fill(f === 'steht' ? L3('Der Bogen steht. Er schiebt mit {h} kN nach außen.', '拱稳稳立着。它以 {h} kN 向外推。', 'The arch stands. It pushes outwards with {h} kN.') : L3('Der Bogen schiebt mit {h} kN nach außen und drückt die Widerlager weg.', '拱以 {h} kN 向外推，把拱座推开了。', 'The arch pushes outwards with {h} kN and shoves the abutments away.'), { h: nz(b.H, 0) });
  },
  draw(s, g) {
    const b = bogen(s.form, s.dicke), q = 24, x0 = 60, y0 = 160 - 0, cy = y0 + (b.R - BOGEN.f[s.form]) * q, P = (th, r) => [x0 + r * Math.sin(th) * q, cy - r * Math.cos(th) * q], ri = b.R - s.dicke / 2, ra = b.R + s.dicke / 2, n = 5.5, d = b.be / n;
    for (let i = 0; i < 6; i++) { const a = i ? (i - 0.5) * d : 0, e = (i + 0.5) * d, p = []; for (let j = 0; j <= 4; j++) p.push(P(a + (e - a) * j / 4, ra)); for (let j = 4; j >= 0; j--) p.push(P(a + (e - a) * j / 4, ri)); g.poly(p, 'fill:#b9ad97;stroke:#4a443a;stroke-width:1'); }
    g.line(x0, 8, x0, 168, 'stroke:var(--muted);stroke-width:.8;stroke-dasharray:3 3'); if (s.hide) { g.tx(270, 60, '?', 24, 'middle', COL.red, 700); return; }
    g.path(b.pts.map(([t, r]) => P(t, r)), `stroke:${b.passt ? '#1f7a4d' : COL.red};stroke-width:2.6`); const e = b.pts[b.pts.length - 1], [ex, ey] = P(e[0], e[1]), h = Math.min(90, b.H * 0.42);
    if (!s.geruest) { g.line(ex + 12, ey, ex + 12 + h, ey, `stroke:${COL.red};stroke-width:3`); g.poly([[ex + 20 + h, ey], [ex + 10 + h, ey - 5], [ex + 10 + h, ey + 5]], `fill:${COL.red}`); g.tx(ex + 16, ey - 8, `${T(L3('Schub', '推力', 'thrust'))} ${nz(b.H, 0)} kN`, 10, 'start', 'var(--text)', 700); }
    g.tx(334, 18, b.passt ? T(L3('Kraftlinie bleibt im Stein', '力线留在石块内', 'line of force stays in the stone')) : T(L3('Kraftlinie verlässt den Stein', '力线跑出石块', 'line of force leaves the stone')), 9, 'end', b.passt ? '#3a9a68' : COL.red, 700);
  },
  build(s, k) {
    const b = bogen(s.form, s.dicke), f = s.hide ? 'geruest' : fall(s), t = 0.24, sch = f === 'rutscht' ? 0.09 : 0, d = 2 * b.be / 11, base = 0.2, cy = base - (b.R - BOGEN.f[s.form]) * M, kaputt = f === 'bricht' || f === 'rutscht';
    k.box(2.1, 0.02, 0.7, 0x7d8a6b, 0, 0.01, 0); const w = 0.17 + s.last * 0.0007, hh = base + s.last * 0.0011;
    [-1, 1].forEach(e => { const xi = e * (BOGEN.a * M - s.dicke * M / 2 - 0.01 + w / 2 + sch); k.box(w, base - 0.02, 0.34, 0x8d8273, xi, base / 2 + 0.01, 0); if (s.last) k.box(w - s.dicke * M - 0.02 > 0.04 ? w - s.dicke * M - 0.02 : 0.04, s.last * 0.0013, 0.34, 0x6f6658, e * (BOGEN.a * M + s.dicke * M / 2 + 0.03 + Math.max(0.04, w - s.dicke * M - 0.02) / 2 + sch), base + s.last * 0.00065, 0); });
    for (let i = 0; i < 11; i++) {
      const a = -b.be + i * d, m = a + d / 2, g = new THREE.ExtrudeGeometry(stein(b.R * M, a + 0.004, a + d - 0.004, s.dicke * M), { depth: t, bevelEnabled: false }); g.translate(0, 0, -t / 2);
      const o = k.add(g, i === 5 ? 0xd8b36a : i % 2 ? 0xb9ad97 : 0xa89c86, 0, cy, 0);
      if (kaputt) { g.translate(-b.R * M * Math.sin(m), -b.R * M * Math.cos(m), 0); const rnd = Math.sin(i * 12.9) * 0.5, px = b.R * M * Math.sin(m) * (i === 0 || i === 10 ? 0.98 : 0.82); o.position.set(px, 0.03 + s.dicke * M / 2 + (i % 3) * 0.035, rnd * 0.12); o.rotation.set(0, rnd * 0.7, m + rnd * 0.9 + (i % 2 ? 0.4 : -0.3)); }
    }
    if (f === 'geruest') { const ri = b.R * M - s.dicke * M / 2; for (const z of [-0.09, 0.09]) { const p = [...Array(25).keys()].map(i => { const w2 = -b.be * 0.93 + i / 24 * b.be * 1.86; return V((ri - 0.014) * Math.sin(w2), cy + (ri - 0.014) * Math.cos(w2), z); }); k.tube(p, 0.011, 0xc58f4a); [0, 6, 12, 18, 24].forEach(i => k.rod(p[i], V(p[i].x, 0.02, z), 0.009, 0xc58f4a)); } }
    else if (f === 'steht') { const e = b.pts[b.pts.length - 1]; [-1, 1].forEach(q => { k.tube(b.pts.map(([th, r]) => V(q * r * M * Math.sin(th), cy + r * M * Math.cos(th), t / 2 + 0.008)), 0.007, 0x1f7a4d); const x = q * e[1] * M * Math.sin(e[0]); k.arrow(V(x, base - 0.05, 0.2), V(x + q * (0.08 + b.H * 0.0016), base - 0.05, 0.2), 0.011, 0xc93f2c); }); k.label(V(0.72, base + 0.02, 0.2), `${nz(b.H, 0)} kN`); }
    if (s.hide) k.label(V(0, 0.98, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.bogen3d = makeSim({ modell });
