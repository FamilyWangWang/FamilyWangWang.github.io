/* Learning by reward – lesson IR-C05, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'alt' (cheese top right, v attempts 0 | 5 | 10 | 20 | 50 | 100) | 'neu' (after 100 attempts the cheese is moved to the bottom right, v further attempts)
   The robot shows the way its table takes without trying anything out: 7 steps from 20 attempts on; after moving first to the old place, then 4 steps.
   seen '<teil>:<v>'      Registers window.Sims.lern3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { FB, FH, FALLEN, KAESE, KNEU, LSTART, lerne, gelernterWeg } from '../../shared/algo.js';
const VS = [0, 5, 10, 20, 50, 100], A = 0.24, DXY = [[0, -1], [1, 0], [0, 1], [-1, 0]], ziel = s => (s.teil === 'neu' ? KNEU : KAESE), P = (x, y, h = 0) => V((x - (FB - 1) / 2) * A, h, (y - (FH - 1) / 2) * A), Z = {}, lauf = s => (Z[s.teil + s.v] = Z[s.teil + s.v] || (s.teil === 'neu' ? lerne(s.v, 3, KNEU, lerne(100).Q) : lerne(s.v))), weg = s => gelernterWeg(lauf(s).Q, ziel(s)), da = s => weg(s).at(-1).join() === ziel(s);
const modell = {
  cam: [V(0.15, 1.15, 1.2), V(0, 0.02, 0.02)], schem: L3('Die Versuche', '历次尝试', 'The attempts'),
  init: { teil: 'alt', v: 0 },
  ctl: { v: { t: 'seg', many: true, label: L3('Versuche', '尝试次数', 'Attempts'), opts: VS.map(v => [v, String(v)]) } },
  see: s => (s.hide ? [] : [`${s.teil}:${s.v}`]),
  ro: s => { const w = weg(s); return da(s) ? fill(L3('Nach {v} Versuchen: in {n} Schritten beim Käse', '尝试 {v} 次后：{n} 步走到奶酪', 'After {v} attempts: at the cheese in {n} steps'), { v: s.v, n: w.length - 1 }) : s.teil === 'neu' && w.at(-1).join() === KAESE ? T(L3('Er läuft am Käse vorbei zum alten Platz.', '它从奶酪旁边走过，去了老地方。', 'It walks past the cheese to the old place.')) : s.v ? fill(L3('Nach {v} Versuchen: Er findet den Käse noch nicht.', '尝试 {v} 次后：还找不到奶酪。', 'After {v} attempts: it does not find the cheese yet.'), { v: s.v }) : T(L3('Er weiß noch nichts. Alle Felder sind ihm gleich.', '它还什么都不知道，所有格子都一样。', 'It knows nothing yet. All squares are the same to it.')); },
  draw(s, g) {
    if (s.hide) return g.tx(170, 95, '?', 26, 'middle', COL.red, 700); const L = lauf(s).len, a = g.axes({ x0: 0, x1: Math.max(20, s.v), y0: 0, y1: 40, xs: s.v > 20 ? [0, 25, 50, 75, 100].filter(x => x <= s.v) : [0, 5, 10, 15, 20], ys: [0, 10, 20, 30, 40], xl: T(L3('Versuch', '第几次', 'attempt')), yl: T(L3('Schritte', '步数', 'steps')), l: 30, t: 24, b: 160 }), w = 260 / Math.max(20, s.v); L.forEach((n, i) => a.seg(i + 0.5, 0, i + 0.5, Math.min(40, Math.abs(n)), `stroke:${n > 0 ? COL.green : COL.red};stroke-width:${w * 0.8}`)); g.rect(150, 8, 9, 9, 'fill:' + COL.green); g.tx(163, 16, T(L3('Käse', '奶酪', 'cheese')), 9, 'start'); g.rect(222, 8, 9, 9, 'fill:' + COL.red); g.tx(235, 16, T(L3('Falle', '陷阱', 'trap')), 9, 'start');
  },
  build(s, k) {
    k.box(FB * A + 0.1, 0.03, FH * A + 0.1, 0x6d5a48, 0, 0.015, 0); const { Q } = lauf(s), zi = ziel(s), c = new THREE.Color();
    for (let y = 0; y < FH; y++) for (let x = 0; x < FB; x++) { const q = x + ',' + y, p = P(x, y), f = FALLEN.includes(q), v = Q[q], m = v && !s.hide ? Math.max(...v) : 0; if (f) { k.box(A * 0.92, 0.01, A * 0.92, 0x23262a, p.x, 0.035, p.z); for (let i = 0; i < 4; i++) k.add(new THREE.ConeGeometry(0.025, 0.09, 8), 0xc44832, p.x + (i % 2 - 0.5) * 0.1, 0.085, p.z + (i > 1 ? 0.05 : -0.05)); continue; } c.setHSL(0.36, Math.min(0.75, Math.max(0, m) / 10), 0.78 - Math.min(0.32, Math.max(0, m) / 26)); k.box(A * 0.92, 0.02, A * 0.92, k.mat(c.getHex()), p.x, 0.04, p.z); if (v && q !== zi && !s.hide && m > 0.05) { const [dx, dy] = DXY[v.indexOf(m)]; k.arrow(V(p.x - dx * 0.055, 0.058, p.z - dy * 0.055), V(p.x + dx * 0.075, 0.058, p.z + dy * 0.075), 0.007, 0x2e5f45); } }
    const pz = P(...zi.split(',').map(Number)); const kz = k.add(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 20, 1, false, 0, 1.2), 0xf2c02a, pz.x - 0.03, 0.09, pz.z - 0.03); kz.rotation.y = 0.2; k.label(V(pz.x, 0.15, pz.z), T(L3('Käse', '奶酪', 'cheese'))); if (s.teil === 'neu') { const q = P(...KAESE.split(',').map(Number)); k.label(V(q.x, 0.06, q.z), T(L3('alter Platz', '老地方', 'old place'))); }
    const w = s.hide ? [LSTART] : weg(s), e = w.at(-1), pe = P(...e); for (let i = 1; i < w.length; i++) k.rod(P(...w[i - 1], 0.075), P(...w[i], 0.075), 0.012, da(s) ? 0x2f6fae : 0xc44832); const ps = P(...LSTART); k.label(V(ps.x, 0.03, ps.z + 0.17), T(L3('Start', '起点', 'start'))); k.box(0.1, 0.08, 0.1, 0x3a6ea8, pe.x, 0.11, pe.z + 0.02); k.ball(0.038, 0xdfe6ea, pe.x, 0.185, pe.z + 0.02); [-1, 1].forEach(i => k.ball(0.009, 0x111111, pe.x + i * 0.014, 0.195, pe.z + 0.054)); if (s.hide) k.label(V(pe.x, 0.24, pe.z), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.lern3d = makeSim({ modell });
