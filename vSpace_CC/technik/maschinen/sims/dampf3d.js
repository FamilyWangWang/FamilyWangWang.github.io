/* Steam engine – lesson TM-C03, built on mathe/idee/sims/kit3d.js (ES module).
   keys winkel 0…360° (crank angle, 0 = piston far left); fuellung 100 | 50 | 33 | 25 (% of the stroke with steam let in); bild 'moment' | 'pv' (window)
   seen 'w:<winkel>' · 'f:<fuellung>'      piston, turning effect, pressure and work from technik/shared/mechanik.js (8 bar, pressure · volume constant, no back pressure)
   Registers window.Sims.dampf3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { DAMPF, kolben, moment, druckbei, arbeit } from '../../shared/mechanik.js';
import { gruppe, hinein } from '../../shared/teile.js';
const E = s => (s.fuellung === 33 ? 1 / 3 : s.fuellung / 100), hub = s => { const x = kolben(s.winkel) / 2, hin = s.winkel < 180; return { x: hin ? x : 1 - x, hin }; }, tot = s => s.winkel % 180 === 0;
const modell = {
  cam: [V(0.1, 0.95, 2.2), V(0.02, 0.32, 0)], schem: L3('Messung an der Maschine', '机器上的测量', 'Measurement at the engine'),
  init: { winkel: 40, fuellung: 100, bild: 'moment' },
  ctl: {
    winkel: { t: 'sl', min: 0, max: 360, step: 5, fmt: v => `${v}°`, label: L3('Schwungrad drehen', '转动飞轮', 'Turn the flywheel') },
    fuellung: { t: 'seg', label: L3('Dampf strömt ein auf', '进汽行程占', 'Steam let in for'), opts: [[100, L3('ganzem Weg', '全程', 'the whole way')], [50, '1/2'], [33, '1/3'], [25, '1/4']], many: true }
  },
  see: s => (s.hide ? [] : ['w:' + s.winkel, 'f:' + s.fuellung]),
  ro(s) {
    if (s.bild === 'pv') return fill(L3('Arbeit pro Hub: {a} % · Dampf: {d} %', '每冲程做功：{a} % · 用汽：{d} %', 'Work per stroke: {a} % · steam: {d} %'), { a: nz(arbeit(E(s)), 0), d: s.fuellung });
    return tot(s) ? T(L3('Totpunkt: Der Dampf drückt, aber nichts dreht sich.', '死点：蒸汽在推，却什么也转不动。', 'Dead centre: the steam pushes, but nothing turns.')) : fill(L3('Dampf drückt von {s}. Drehwirkung: {m} %', '蒸汽从{s}推。转动效果：{m} %', 'Steam pushes from the {s}. Turning effect: {m} %'), { s: T(hub(s).hin ? L3('links', '左边', 'left') : L3('rechts', '右边', 'right')), m: nz(moment(s.winkel), 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.bild === 'pv') { const e = E(s), a = g.axes({ x0: 0, x1: 100, y0: 0, y1: 9, xs: [25, 50, 75, 100], ys: [2, 4, 6, 8], xl: T(L3('% des Wegs', '行程 %', '% of the way')), yl: 'bar', l: 30, t: 14, b: 152 }); a.area(x => druckbei(x / 100, e), () => 0, 0, 100, `fill:${COL.gold};opacity:.45`); a.fn(x => druckbei(x / 100, e), COL.red, 2.4, 0.01, 100); g.tx(300, 40, `${T(L3('Arbeit', '功', 'work'))} ${nz(arbeit(e), 0)} %`, 12, 'end', 'var(--text)', 700); return; }
    const a = g.axes({ x0: 0, x1: 360, y0: 0, y1: 115, xs: [90, 180, 270, 360], ys: [50, 100], xl: '°', yl: T(L3('Drehwirkung in %', '转动效果（%）', 'turning effect in %')), l: 34, t: 14, b: 152 }); a.fn(moment, COL.blue, 2); a.dot(s.winkel, moment(s.winkel), COL.red, 4.5);
  },
  build(s, k) {
    const u = 0.15, y = 0.42, { hin } = hub(s), xk = -0.7 + kolben(s.winkel) * u, w = s.winkel * Math.PI / 180, cx = 0.62, p = s.hide ? -0.35 : xk; k.box(1.95, 0.05, 0.62, 0x4a545e, 0.02, 0.025, 0); k.box(0.56, 0.24, 0.24, 0x6c7681, -0.55, 0.16, 0);
    const gl = k.glass(0xa9b6c2, 0.28), cyl = k.add(new THREE.CylinderGeometry(0.13, 0.13, 0.42, 36, 1, true), gl, -0.55, y, 0); cyl.rotation.z = Math.PI / 2; [-0.77, -0.33].forEach(x => k.rod(V(x - 0.012, y, 0), V(x + 0.012, y, 0), 0.145, 0x59646e));
    const zy = (a, b, c, o) => { if (b - a < 0.006) return; const m = k.add(new THREE.CylinderGeometry(0.122, 0.122, b - a, 32), k.glass(c, o), (a + b) / 2, y, 0); m.rotation.z = Math.PI / 2; }; if (!s.hide) { const x01 = hub(s).x, dr = tot(s) ? 1 : druckbei(Math.max(x01, 0.001), E(s)) / DAMPF.p; zy(-0.758, xk - 0.018, hin ? 0xe8442c : 0x9fc4dd, hin ? 0.18 + 0.5 * dr : 0.3); zy(xk + 0.018, -0.342, hin ? 0x9fc4dd : 0xe8442c, hin ? 0.3 : 0.18 + 0.5 * dr); }
    k.rod(V(p - 0.018, y, 0), V(p + 0.018, y, 0), 0.12, 0x2b3036); const kx = p + 0.46; k.rod(V(p, y, 0), V(kx, y, 0), 0.014, 0xd5dbe0); k.box(0.06, 0.06, 0.06, 0xb8862b, kx, y, 0); [-1, 1].forEach(e => k.box(0.42, 0.015, 0.05, 0x7d8894, -0.09, y + e * 0.042, 0)); [-0.29, 0.11].forEach(x => k.box(0.03, 0.36, 0.05, 0x59646e, x, 0.22, -0.06));
    const W = s.hide ? Math.PI * 0.5 : w, kz = V(cx - u * Math.cos(W), y + u * Math.sin(W), 0.02); if (!s.hide) k.rod(V(kx, y, 0.02), kz, 0.015, 0xc93f2c); const fr = gruppe(k, cx, y, -0.12), ring = k.add(new THREE.TorusGeometry(0.34, 0.03, 12, 60), 0x2e3b47, 0, 0, 0); hinein(fr, ring, [0, 1, 2, 3, 4, 5].map(i => { const q = i * Math.PI / 3; return k.rod(V(0, 0, 0), V(0.33 * Math.cos(q), 0.33 * Math.sin(q), 0), 0.013, 0x2e3b47); })); fr.rotation.z = -W;
    k.rod(V(cx, y, -0.2), V(cx, y, 0.0), 0.022, 0xaeb7bf); if (!s.hide) { k.rod(V(cx, y, 0.0), V(kz.x, kz.y, 0.0), 0.02, 0xb8862b); k.rod(kz.clone().setZ(-0.02), kz.clone().setZ(0.05), 0.017, 0x222222); } [-0.24, -0.02].forEach(z => k.box(0.05, y - 0.05, 0.03, 0x59646e, cx, y / 2 + 0.02, z));
    k.box(0.36, 0.1, 0.16, 0x7a848e, -0.55, y + 0.2, 0); const off = s.hide ? 0 : hin ? 0.05 : -0.05; k.box(0.12, 0.05, 0.1, 0xd8a92c, -0.55 + off, y + 0.275, 0); k.rod(V(-0.55 + off, y + 0.275, 0), V(-0.2, y + 0.275, 0), 0.007, 0xd5dbe0); const zu = !s.hide && hub(s).x > E(s) + 1e-6 && !tot(s);
    if (!s.hide) { k.arrow(V(-0.55 + (hin ? -0.12 : 0.12), y + 0.42, 0), V(-0.55 + (hin ? -0.15 : 0.15), y + 0.26, 0), 0.01, zu ? 0x8a8f94 : 0xe8442c); k.label(V(-0.55, y + 0.46, 0), T(zu ? L3('Dampf abgesperrt', '蒸汽已切断', 'steam cut off') : L3('Dampf', '蒸汽', 'steam'))); if (tot(s)) k.label(V(cx, y + 0.42, 0), T(L3('Totpunkt', '死点', 'dead centre'))); } else k.label(V(0, 0.95, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.dampf3d = makeSim({ modell });
