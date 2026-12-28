/* Truss – lesson TB-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'rahmen' (four bars with pins, pushed by schub 0…50 N; strebe 'ohne' | 'mit') | 'bruecke' (diag 'innen' | 'aussen' | 'kreuz'; seil: inner diagonals are ropes; ort 1…3: where the 100 N hang)
   seen 'r:<strebe>' from 30 N · 'b:<diag>:<s|b>:<ort>'      forces from technik/shared/mechanik.js (+ = pull)
   Registers window.Sims.stab3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { KNOTEN, bruecke } from '../../shared/mechanik.js';
const ZUG = 0xc93f2c, DRUCK = 0x2c68b0, NULL = 0x9aa0a6, cz = '#c93f2c', cd = '#3f7fc8', cn = '#8a8f94';
const seil = s => s.seil || s.diag === 'kreuz', werte = s => bruecke(s.diag, seil(s), s.ort), innen = n => /U.-L2|L2-U|L.-U2|U2-L3/.test(n) && n !== 'L2-U2';
const farbe = (f, c) => c[f > 0.5 ? 0 : f < -0.5 ? 1 : 2];
const modell = {
  cam: [V(0.1, 0.95, 2.0), V(0, 0.32, 0)], schem: L3('Kräfte in den Stäben (rot: Zug, blau: Druck)', '各杆的力（红：受拉，蓝：受压）', 'Forces in the bars (red: pull, blue: push)'),
  init: { teil: 'rahmen', strebe: 'ohne', schub: 0, diag: 'innen', seil: false, ort: 2 },
  ctl: {
    strebe: { t: 'seg', label: L3('Strebe', '斜杆', 'Brace'), opts: [['ohne', L3('ohne', '没有', 'without')], ['mit', L3('mit', '有', 'with')]], vis: s => s.teil === 'rahmen', on: s => { s.schub = 0; } },
    schub: { t: 'sl', min: 0, max: 50, step: 5, fmt: v => `${v} N`, label: L3('Schieben', '推力', 'Push'), vis: s => s.teil === 'rahmen' },
    diag: { t: 'seg', many: true, label: L3('Innere Schrägen', '内部斜杆', 'Inner diagonals'), opts: [['innen', L3('fallen zur Mitte', '向中间下降', 'fall towards the middle')], ['aussen', L3('steigen zur Mitte', '向中间上升', 'rise towards the middle')], ['kreuz', L3('gekreuzte Seile', '交叉的绳子', 'crossed ropes')]], vis: s => s.teil === 'bruecke' },
    seil: { t: 'tog', label: L3('Schrägen sind Seile', '斜杆换成绳子', 'Diagonals are ropes'), vis: s => s.teil === 'bruecke' && s.diag !== 'kreuz' },
    ort: { t: 'seg', label: L3('100 N hängen', '100 N 挂在', '100 N hang'), opts: [[1, L3('links', '左边', 'left')], [2, L3('in der Mitte', '中间', 'in the middle')], [3, L3('rechts', '右边', 'right')]], vis: s => s.teil === 'bruecke' }
  },
  see: s => (s.hide ? [] : s.teil === 'rahmen' ? (s.schub >= 30 ? ['r:' + s.strebe] : []) : [`b:${s.diag}:${seil(s) ? 's' : 'b'}:${s.ort}`]),
  ro(s) {
    if (s.teil === 'rahmen') return s.strebe === 'ohne' ? (s.schub ? T(L3('Der Rahmen klappt weg.', '框架倒向一边。', 'The frame folds over.')) : T(L3('Der Rahmen steht noch.', '框架还立着。', 'The frame is still standing.'))) : fill(L3('Der Rahmen steht. Zug in der Strebe: {f} N', '框架稳稳立着。斜杆受拉：{f} N', 'The frame stands. Pull in the brace: {f} N'), { f: nz(s.schub * Math.SQRT2, 0) });
    const w = werte(s); return w.faellt ? T(L3('Ein Seil wird schlaff, die Brücke gibt nach.', '有绳子松了，桥垮下去。', 'A rope goes slack, the bridge gives way.')) : fill(L3('Die Brücke hält. Oben in der Mitte: {f} N Druck', '桥撑得住。上面中间的杆：受压 {f} N', 'The bridge holds. At the top in the middle: {f} N push'), { f: nz(Math.max(-w.S['U1-U2'], -w.S['U2-U3']), 0) });
  },
  draw(s, g) {
    if (s.teil === 'rahmen') {
      const w = s.strebe === 'ohne' ? s.schub / 50 * 1.1 : 0, a = 90, x0 = 125, y0 = 155, dx = a * Math.sin(w), dy = a * Math.cos(w), P = [[x0, y0], [x0 + a, y0], [x0 + a + dx, y0 - dy], [x0 + dx, y0 - dy]];
      P.forEach((p, i) => { const q = P[(i + 1) % 4]; g.line(p[0], p[1], q[0], q[1], 'stroke:var(--text);stroke-width:4'); }); if (s.strebe === 'mit') { g.line(P[0][0], P[0][1], P[2][0], P[2][1], `stroke:${s.schub ? cz : cn};stroke-width:4`); if (s.schub) g.tx(x0 + a / 2 + 22, y0 - a / 2 + 14, `${nz(s.schub * Math.SQRT2, 0)} N`, 10, 'middle', cz, 700); }
      P.forEach(p => g.dot(p[0], p[1], 'var(--text)', 4)); if (s.schub) { g.line(P[3][0] - 50, P[3][1], P[3][0] - 8, P[3][1], 'stroke:var(--text);stroke-width:2'); g.poly([[P[3][0] - 5, P[3][1]], [P[3][0] - 13, P[3][1] - 4], [P[3][0] - 13, P[3][1] + 4]], 'fill:var(--text)'); g.tx(P[3][0] - 32, P[3][1] - 6, `${s.schub} N`, 9, 'middle', 'var(--text)', 700); } return;
    }
    const X = n => 38 + KNOTEN[n][0] * 66, Y = n => 122 - KNOTEN[n][1] * 66, w = werte(s);
    Object.keys(w.S).forEach(n => {
      const [p, q] = n.split('-'), f = w.S[n], sl = w.schlaff.includes(n), c = s.hide ? cn : sl ? cn : farbe(f, [cz, cd, cn]); g.line(X(p), Y(p), X(q), Y(q), `stroke:${c};stroke-width:${seil(s) && innen(n) ? 1.6 : 3.4}` + (sl && !s.hide ? ';stroke-dasharray:4 3' : ''));
      if (s.hide || (sl && s.diag === 'kreuz')) return; const v = KNOTEN[p][0] === KNOTEN[q][0], h = KNOTEN[p][1] === KNOTEN[q][1], sx = (X(p) + X(q)) / 2, sy = (Y(p) + Y(q)) / 2, au = n === 'L0-U1' || n === 'U3-L4';
      g.tx(sx + (v ? 3 : au ? (n === 'L0-U1' ? -8 : 8) : 0), sy + (h ? (KNOTEN[p][1] ? -5 : 12) : v ? 12 : au ? -4 : -3), sl ? T(L3('schlaff', '松', 'slack')) : nz(Math.abs(f), 0), 8.5, v ? 'start' : au ? (n === 'L0-U1' ? 'end' : 'start') : 'middle', c, 700);
    });
    Object.keys(KNOTEN).forEach(n => g.dot(X(n), Y(n), 'var(--text)', 2.6)); [0, 4].forEach(i => g.poly([[X('L' + i), 125], [X('L' + i) - 7, 137], [X('L' + i) + 7, 137]], 'fill:var(--muted)'));
    const lx = X('L' + s.ort); g.line(lx, 138, lx, 158, 'stroke:var(--text);stroke-width:1.5'); g.poly([[lx, 162], [lx - 4, 154], [lx + 4, 154]], 'fill:var(--text)'); g.tx(lx + 8, 158, '100 N', 9, 'start', 'var(--text)', 700); if (s.hide) g.tx(170, 38, '?', 20, 'middle', COL.red, 700);
  },
  build(s, k) {
    if (s.teil === 'rahmen') {
      const w = s.strebe === 'ohne' ? s.schub / 50 * 1.1 : 0, a = 0.62, dx = a * Math.sin(w), dy = a * Math.cos(w), P = [V(-0.31, 0.07, 0), V(0.31, 0.07, 0), V(0.31 + dx, 0.07 + dy, 0), V(-0.31 + dx, 0.07 + dy, 0)];
      k.box(1.5, 0.03, 0.4, 0x5b6670, 0, 0.015, 0); [0, 1].forEach(i => k.box(0.09, 0.05, 0.14, 0x3d4650, P[i].x, 0.045, 0)); P.forEach((p, i) => { k.rod(p, P[(i + 1) % 4], 0.018, 0xc99a5b); k.rod(p.clone().setZ(-0.045), p.clone().setZ(0.045), 0.024, 0x333333); });
      if (s.strebe === 'mit') { k.rod(P[0], P[2], 0.016, s.schub ? ZUG : NULL); if (s.schub) k.label(V(0.06, 0.34, 0.05), fill(L3('Zug {f} N', '拉力 {f} N', 'pull {f} N'), { f: nz(s.schub * Math.SQRT2, 0) })); }
      if (s.schub) { k.arrow(P[3].clone().add(V(-0.12 - s.schub * 0.006, 0, 0)), P[3].clone().add(V(-0.04, 0, 0)), 0.012, 0x222222); k.label(P[3].clone().add(V(-0.2, 0.05, 0)), `${s.schub} N`); } return null;
    }
    const w = werte(s), e = 0.4, z = 0.13, faellt = w.faellt && !s.hide, tief = {}; if (faellt) { tief['L' + s.ort] = 0.13; if (s.ort === 2) { tief.L2 = 0.15; tief.U2 = 0.15; } else tief['U' + s.ort] = 0.13; }
    const P = (n, zz) => V((KNOTEN[n][0] - 2) * e, 0.36 + KNOTEN[n][1] * e - (tief[n] || 0), zz);
    [-1, 1].forEach(i => { k.box(0.2, 0.33, 0.44, 0xa8a196, i * 0.87, 0.165, 0); });
    Object.keys(w.S).forEach(n => { const [p, q] = n.split('-'), f = w.S[n], sl = w.schlaff.includes(n), ro = seil(s) && innen(n), c = s.hide || sl ? NULL : farbe(f, [ZUG, DRUCK, NULL]); [-z, z].forEach(zz => { const a = P(p, zz), b = P(q, zz); if (ro && sl && !s.hide) { const m = a.clone().add(b).multiplyScalar(0.5).add(V(0, -0.06, 0)); k.tube([a, m, b], 0.005, c); } else k.rod(a, b, ro ? 0.006 : 0.009 + (s.hide ? 0.004 : Math.min(0.012, Math.abs(f) * 0.00011)), c); }); });
    Object.keys(KNOTEN).forEach(n => { k.rod(P(n, -z - 0.02), P(n, z + 0.02), 0.012, 0x333333); });
    for (let i = 0; i < 4; i++) { const a = P('L' + i, 0), b = P('L' + (i + 1), 0), m = a.clone().add(b).multiplyScalar(0.5), o = k.box(a.distanceTo(b) - 0.01, 0.012, 0.22, 0xd2b27a, m.x, m.y + 0.018, 0); o.rotation.z = Math.atan2(b.y - a.y, b.x - a.x); }
    const l = P('L' + s.ort, 0); k.rod(l, l.clone().add(V(0, -0.14, 0)), 0.005, 0x222222); k.cyl(0.055, 0.08, 0x2b2b2b, l.x, l.y - 0.18, 0); k.label(V(l.x + 0.05, l.y - 0.2, 0.08), '100 N'); if (s.hide) k.label(V(0, 0.86, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.stab3d = makeSim({ modell });
