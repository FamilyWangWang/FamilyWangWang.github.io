/* Houses in an earthquake – lesson TB-C03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'drei' (houses with 3, 15, 40 storeys, own periods 0.3, 1.5, 4 s) | 'schutz' (ten storeys, 1 s; schutz 'ohne' | 'lager' rubber bearings | 'pendel' mass damper) · tb = period of the shaking 0.1…5 s
   seen 'h3' 'h15' 'h40' when tb meets the own period · 's:<schutz>' at tb = 1      amplification from technik/shared/mechanik.js; moves in real time
   Registers window.Sims.beben3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { verstaerkung, haus } from '../../shared/mechanik.js';
import { gruppe, hinein } from '../../shared/teile.js';
const H = [[3, 0.3], [15, 1.5], [40, 4]], uhr = { t: 0 }, FA = [0x3f7fc8, 0x3a9a68, 0xb8862b], FC = [COL.blue, COL.green, COL.gold];
const phase = (T0, Tb, D = 0.05) => { const r = T0 / Tb, q = 2 * D * r; return Math.atan(q) - Math.atan2(q, 1 - r * r); };
const SN = { ohne: L3('ohne Schutz', '没有保护', 'no protection'), lager: L3('auf Gummilagern', '橡胶支座', 'on rubber bearings'), pendel: L3('mit Pendel im Dach', '楼顶装摆', 'with a pendulum at the top') };
const mal = v => (v < 0.1 ? nz(v, 2) : nz(v, 1));
const modell = {
  cam: [V(0.35, 0.8, 2.5), V(0, 0.52, 0)], schem: L3('So stark schwingt das Dach, verglichen mit dem Boden', '楼顶的摆动是地面的几倍', 'How strongly the roof swings compared with the ground'),
  init: { teil: 'drei', tb: 1, schutz: 'ohne' },
  ctl: {
    tb: { t: 'sl', min: 0.1, max: 5, step: 0.1, fmt: v => `${nz(v, 1)} s`, label: L3('Der Boden schwingt hin und her in', '地面来回一次', 'The ground swings to and fro in') },
    schutz: { t: 'seg', many: true, label: L3('Das Haus steht', '这栋楼', 'The house stands'), opts: Object.entries(SN), vis: s => s.teil === 'schutz' }
  },
  see: s => (s.hide ? [] : s.teil === 'drei' ? H.filter(h => Math.abs(h[1] - s.tb) < 0.051).map(h => 'h' + h[0]) : Math.abs(s.tb - 1) < 0.051 ? ['s:' + s.schutz] : []),
  ro(s) {
    if (s.teil === 'schutz') return fill(L3('Das Dach schwingt {v}-mal so weit wie der Boden.', '楼顶的摆幅是地面的 {v} 倍。', 'The roof swings {v} times as far as the ground.'), { v: mal(haus(s.schutz, s.tb)) });
    const V3 = H.map(h => verstaerkung(h[1], s.tb)), i = V3.indexOf(Math.max(...V3)); return V3[i] > 4 ? fill(L3('Das Haus mit {n} Stockwerken schaukelt sich auf!', '{n} 层的楼越晃越厉害！', 'The house with {n} storeys builds up its swing!'), { n: H[i][0] }) : T(L3('Kein Haus schaukelt sich stark auf.', '没有哪栋楼晃得特别厉害。', 'No house builds up a strong swing.'));
  },
  draw(s, g) {
    const R = s.teil === 'drei' ? H.map((h, i) => [fill(L3('{n} Stockwerke', '{n} 层', '{n} storeys'), { n: h[0] }), verstaerkung(h[1], s.tb), FC[i], true]) : ['ohne', 'lager', 'pendel'].map((x, i) => [T(SN[x]), haus(x, s.tb), FC[i], x === s.schutz || s.seen.includes('s:' + x)]);
    R.forEach(([n, v, c, an], i) => { const y = 26 + i * 46; g.tx(14, y, n, 10, 'start', 'var(--text)', 700); if (s.hide) { g.tx(20, y + 22, '?', 16, 'start', COL.red, 700); return; } if (!an) return; g.rect(14, y + 7, Math.max(1.5, v / 10.05 * 240), 15, `fill:${c}`); g.tx(20 + v / 10.05 * 240, y + 19, fill(L3('{v}-mal', '{v} 倍', '{v} times'), { v: mal(v) }), 10, 'start', 'var(--text)', 700); });
    [0, 1, 2].forEach(i => g.line(14 + 240 / 10.05, 30 + i * 46, 14 + 240 / 10.05, 51 + i * 46, 'stroke:var(--text);stroke-dasharray:3 2')); g.line(14 + 240 / 10.05, 148, 14 + 240 / 10.05, 152, 'stroke:var(--muted)'); g.tx(18 + 240 / 10.05, 162, T(L3('wie der Boden', '和地面一样', 'like the ground')), 9, 'start', 'var(--muted)');
  },
  build(s, k) {
    const bo = gruppe(k); hinein(bo, k.box(1.9, 0.05, 0.6, 0x8b7b62, 0, 0.025, 0)); const L = []; uhr.t = 0;
    const bau = (x, n, h, b, c, y0, idx) => { const e = []; for (let i = 0; i < n; i++) { const q = gruppe(k, x, 0, 0); hinein(q, k.box(b, h * 0.62, b * 0.8, c, 0, y0 + (i + 0.36) * h, 0), k.box(b * 1.04, h * 0.2, b * 0.84, 0xe8e2d4, 0, y0 + (i + 0.86) * h, 0)); e.push({ q, x, u: (i + 1) / n }); } L.push({ e, idx }); };
    if (s.teil === 'drei') { H.forEach(([n], i) => { const h = 0.024; bau([-0.62, 0, 0.6][i], n, h, [0.2, 0.2, 0.22][i], FA[i], 0.05, i); if (!s.hide) k.label(V([-0.62, 0, 0.6][i], 0.09 + n * h, 0), fill(L3('{n} Stockwerke', '{n} 层', '{n} storeys'), { n })); }); if (s.hide) k.label(V(0, 1.1, 0), '?'); return { bo, L }; }
    const y0 = s.schutz === 'lager' && !s.hide ? 0.12 : 0.05; bau(0, 10, 0.075, 0.34, 0x3a78b8, y0, 0); let pe = null;
    if (y0 > 0.1) [-0.12, 0.12].forEach(x => [-0.09, 0.09].forEach(z => { const g = gruppe(k, x, 0.085, z); hinein(g, k.cyl(0.035, 0.07, 0x2b2b2b, 0, 0, 0)); L.push({ gum: g, x }); }));
    if (s.schutz === 'pendel' && !s.hide) { pe = gruppe(k, 0, y0 + 0.75, 0); [-1, 1].forEach(i => hinein(pe, k.rod(V(i * 0.13, 0, 0), V(i * 0.13, 0.26, 0), 0.008, 0x555555))); hinein(pe, k.rod(V(-0.13, 0.26, 0), V(0.13, 0.26, 0), 0.008, 0x555555)); const ku = gruppe(k, 0, y0 + 0.75, 0), a = [k.rod(V(0, 0.26, 0), V(0, 0.1, 0), 0.004, 0x333333), k.ball(0.055, 0xd0a03a, 0, 0.08, 0)]; hinein(ku, a); pe.ku = ku; }
    if (s.hide) k.label(V(0, 1.05, 0), '?'); return { bo, L, pe, schutz: s.schutz };
  },
  frame(s, dt, r) {
    if (s.hide || !r.bo) return; uhr.t += Math.min(dt, 0.05); const an = Math.min(1, uhr.t / 1.5), w = 2 * Math.PI * uhr.t / s.tb, A = (s.teil === 'drei' ? 0.007 : 0.012) * an, y = A * Math.sin(w); r.bo.position.x = y;
    r.L.forEach(o => {
      if (o.gum) { const v = haus('lager', s.tb), d = A * v * Math.sin(w + phase(3, s.tb, 0.15)); o.gum.position.x = o.x + (y + d) / 2; o.gum.rotation.z = Math.atan2(y - d, 0.07); return; }
      const T0 = s.teil === 'drei' ? H[o.idx][1] : 1, v = s.teil === 'drei' ? verstaerkung(T0, s.tb) : haus(r.schutz, s.tb), d = A * v * Math.sin(w + (r.schutz === 'lager' ? phase(3, s.tb, 0.15) : phase(T0, s.tb)));
      o.e.forEach(e => { e.q.position.x = e.x + (r.schutz === 'lager' ? d : y + (d - y) * e.u ** 1.3); });
      if (r.pe) { r.pe.position.x = d; r.pe.ku.position.x = d; const p = Math.min(0.09, A * v * 2.4); r.pe.ku.children.forEach(c => { c.position.x = p * Math.sin(w + phase(T0, s.tb) - 1.5) * (c.geometry.type === 'SphereGeometry' ? 1 : 0.5); }); }
    });
  }
};
window.Sims = window.Sims || {};
window.Sims.beben3d = makeSim({ modell });
