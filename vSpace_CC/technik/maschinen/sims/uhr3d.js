/* Pendulum clock – lesson TM-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'hemmung' (escape wheel with 30 teeth; anker 'ohne' | 'mit'; laenge 10…120 cm; kg 1 | 2 weight) | 'raeder' (going train: z teeth of the first wheel, pinions 8, second wheel 60)
   seen 'ohne' · 'l:<laenge>:<kg>' · 'z:<z>'      T = 2π·√(l/g), numbers from technik/shared/mechanik.js; the movement runs in real time (train: 60×)
   Registers window.Sims.uhr3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { periode, umlauf, minutenrad } from '../../shared/mechanik.js';
import { gruppe, hinein, zahnrad } from '../../shared/teile.js';
const RAD = 0.23, A = 0.1, uhr = { t: 0 }, CY = 0.86, YG = 0.52, faden = (r, y) => { r.gew.position.y = y; r.seil.scale.y = (CY - y - 0.05) / (CY - YG - 0.05); r.seil.position.y = (CY + y + 0.05) / 2; };
const modell = {
  cam: [V(0.35, 0.78, 2.35), V(0, 0.6, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'hemmung', anker: 'ohne', laenge: 50, kg: 1, z: 48 },
  ctl: {
    anker: { t: 'seg', label: L3('Anker und Pendel', '擒纵叉和摆', 'Anchor and pendulum'), opts: [['ohne', L3('ohne', '没有', 'without')], ['mit', L3('mit', '有', 'with')]], vis: s => s.teil === 'hemmung' },
    laenge: { t: 'sl', min: 10, max: 120, step: 1, fmt: v => `${v} cm`, label: L3('Länge des Pendels', '摆长', 'Length of the pendulum'), vis: s => s.teil === 'hemmung' && s.anker === 'mit' },
    kg: { t: 'seg', label: L3('Antriebsgewicht', '驱动重锤', 'Driving weight'), opts: [[1, '1 kg'], [2, '2 kg']], vis: s => s.teil === 'hemmung' },
    z: { t: 'sl', min: 40, max: 80, step: 4, fmt: v => fill(L3('{v} Zähne', '{v} 齿', '{v} teeth'), { v }), label: L3('Grünes Rad', '绿色齿轮', 'Green wheel'), vis: s => s.teil === 'raeder' }
  },
  see: s => (s.hide ? [] : s.teil === 'raeder' ? ['z:' + s.z] : [s.anker === 'ohne' ? 'ohne' : `l:${s.laenge}:${s.kg}`]),
  ro(s) {
    if (s.teil === 'raeder') return fill(L3('Der Minutenzeiger braucht {m} Minuten für eine Runde.', '分针走一圈要 {m} 分钟。', 'The minute hand needs {m} minutes for one round.'), { m: nz(minutenrad(s.z), 1) });
    if (s.anker === 'ohne') return T(L3('Das Gewicht saust hinunter, das Rad wird immer schneller.', '重锤直往下掉，轮子越转越快。', 'The weight rushes down, the wheel gets faster and faster.'));
    return fill(L3('Hin und her: {t} s · eine Radumdrehung: {u} s', '一个来回：{t} s · 轮子转一圈：{u} s', 'To and fro: {t} s · one turn of the wheel: {u} s'), { t: nz(periode(s.laenge), 2), u: nz(umlauf(s.laenge), 1) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'raeder') { const m = minutenrad(s.z), ok = Math.abs(m - 60) < 0.01, Z = [[L3('Sekundenzeiger', '秒针', 'second hand'), '1 min'], [L3('Minutenzeiger', '分针', 'minute hand'), `${nz(m, 1)} min`], [L3('Stundenzeiger', '时针', 'hour hand'), `${nz(m * 12 / 60, 2)} h`]]; g.tx(16, 24, T(L3('Zeit für eine Runde', '走一圈的时间', 'Time for one round')), 10, 'start', 'var(--muted)', 700); Z.forEach(([n, v], i) => { g.tx(16, 52 + i * 26, T(n), 12, 'start', 'var(--text)', 700); g.tx(300, 52 + i * 26, v, 12, 'end', i && ok ? '#3a9a68' : i ? COL.red : 'var(--text)', 700); }); g.tx(16, 142, `${s.z} : 8 · 60 : 8 = ${nz(m, 1)}`, 12, 'start', 'var(--text)', 700); return; }
    if (s.anker === 'ohne') { const a = g.axes({ x0: 0, x1: 3, y0: 0, y1: 10, xs: [1, 2, 3], ys: [], xl: 's', yl: T(L3('Tempo des Rads', '轮子的转速', 'speed of the wheel')), l: 30, t: 14, b: 150 }); a.fn(x => x * 3.1, COL.red, 2.4); return; }
    const a = g.axes({ x0: 0, x1: 120, y0: 0, y1: 2.5, xs: [20, 40, 60, 80, 100, 120], ys: [0.5, 1, 1.5, 2, 2.5], xl: 'cm', yl: T(L3('s für einmal hin und her', '一个来回的秒数', 's for once to and fro')), l: 34, t: 14, b: 152, dy: 1 }); a.fn(periode, COL.blue, 2); a.dot(s.laenge, periode(s.laenge), COL.red, 4.5); a.txt(s.laenge, periode(s.laenge), `${nz(periode(s.laenge), 2)} s`, 'var(--text)', 10, s.laenge > 70 ? 'end' : 'start', s.laenge > 70 ? -7 : 7, s.laenge > 70 ? -7 : 14);
  },
  build(s, k) {
    k.box(1.7, 0.02, 0.5, 0x5b6670, 0, 0.01, 0);
    if (s.teil === 'raeder') {
      const u = 0.0045, z0 = 0, P = [V(-0.62, 0.58, z0)], y = 0.58; k.box(1.65, 1.1, 0.02, 0xcdb48a, 0.02, 0.57, -0.16); const r8 = 8 * u, r1 = s.z * u, r2 = 60 * u, x1 = P[0].x + r8 + r1, x2 = x1 + r8 + r2;
      const a = gruppe(k, P[0].x, y, 0), b = gruppe(k, x1, y, 0), c = gruppe(k, x2, y, 0); hinein(a, zahnrad(k, { r: r8, z: 8, b: 0.06, m: 0xb8862b, loch: 0.006 })); hinein(a, k.box(0.012, 0.2, 0.008, 0xd23b2a, 0, 0.09, 0.09), k.rod(V(0, 0, -0.14), V(0, 0, 0.1), 0.008, 0x444444));
      hinein(b, zahnrad(k, { r: r1, z: s.z, b: 0.03, m: 0x2e8a6e, loch: 0.012, speichen: 5 })); const kl = zahnrad(k, { r: r8, z: 8, b: 0.06, m: 0xb8862b, loch: 0.006, tz: -0.06 }); hinein(b, kl, k.rod(V(0, 0, -0.14), V(0, 0, 0.05), 0.008, 0x444444));
      hinein(c, zahnrad(k, { r: r2, z: 60, b: 0.03, m: 0x2f6fae, loch: 0.012, speichen: 5, tz: -0.06 }), k.rod(V(0, 0, -0.14), V(0, 0, 0.1), 0.008, 0x444444), k.box(0.016, 0.26, 0.008, 0x1c1c1c, 0, 0.12, 0.09)); k.label(V(P[0].x, y + 0.26, 0.08), T(L3('Sekunden', '秒', 'seconds'))); k.label(V(x2, y + 0.3, 0.08), T(L3('Minuten', '分', 'minutes'))); k.label(V(x1, y - r1 - 0.06, 0.05), fill(L3('{z} Zähne', '{z} 齿', '{z} teeth'), { z: s.z })); if (s.hide) k.label(V(0, 1.12, 0), '?'); return { a, b, c };
    }
    const cy = 0.86, x0 = 0; k.box(0.9, 1.3, 0.02, 0xcdb48a, 0, 0.67, -0.14); const w = gruppe(k, x0, cy, 0), sh = new THREE.Shape(); for (let i = 0; i < 30; i++) { const a = i * 2 * Math.PI / 30, b = a + 2 * Math.PI / 30 * 0.45, q = a - 2 * Math.PI / 30 * 0.55; [[q, RAD * 0.86], [a, RAD * 1.0], [b, RAD * 0.86]].forEach(([p, r], j) => (i || j ? sh.lineTo(r * Math.cos(p), r * Math.sin(p)) : sh.moveTo(r * Math.cos(p), r * Math.sin(p)))); } sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.024, bevelEnabled: false }); g.translate(0, 0, -0.012); hinein(w, k.add(g, 0xd0a03a, 0, 0, 0), k.box(0.012, 0.15, 0.006, 0xd23b2a, 0, 0.075, 0.02), k.rod(V(0, 0, -0.13), V(0, 0, 0.03), 0.012, 0x444444)); const tr = k.cyl(0.05, 0.05, 0x8a5a2c, 0, 0, -0.06); tr.rotation.x = Math.PI / 2; hinein(w, tr);
    const seil = k.rod(V(x0 - 0.05, cy, -0.06), V(x0 - 0.05, YG + 0.05, -0.06), 0.004, 0x222222), gew = k.cyl(s.kg === 2 ? 0.05 : 0.036, 0.1, 0x6d747b, x0 - 0.05, YG, -0.06), gl = null; let pen = null;
    if (s.anker === 'mit') { pen = gruppe(k, x0, cy + RAD * 1.3, 0.0); const L = s.laenge * 0.0092, arm = [-1, 1].flatMap(e => [k.rod(V(0, 0, 0), V(e * RAD * 0.74, -RAD * 0.52, 0), 0.012, 0x4a545e), k.rod(V(e * RAD * 0.74, -RAD * 0.52, 0), V(e * RAD * 0.62, -RAD * 0.72, 0), 0.01, 0x4a545e)]); hinein(pen, arm, k.rod(V(0, 0, 0.05), V(0, -L, 0.05), 0.007, 0x7a2f22)); const li = k.cyl(0.06, 0.024, 0xb8372a, 0, -L, 0.05); li.rotation.x = Math.PI / 2; hinein(pen, li, k.rod(V(0, 0, -0.13), V(0, 0, 0.06), 0.01, 0x444444)); }
    if (s.hide) k.label(V(0.3, 1.2, 0), '?'); uhr.t = 0; return { w, pen, seil, gew, gl };
  },
  frame(s, dt, r) {
    const d = Math.min(dt, 0.05); if (r.a) { if (s.hide) return; const v = -2 * Math.PI / 10 * d; r.a.rotation.z += v; r.b.rotation.z -= v * 8 / s.z; r.c.rotation.z += v * 8 / s.z * 8 / 60; return; } if (!r.w || s.hide) return; uhr.t += d; const t = uhr.t;
    if (!r.pen) { const z = t % 3.4, q = Math.min(1, z / 2.2); r.w.rotation.z = -14 * z * z; faden(r, YG - 0.43 * q * q); return; }
    const P = periode(s.laenge), ph = t / P * 2, n = Math.floor(ph), f = ph - n, st = Math.min(1, f / 0.18), zahn = Math.PI / 30; r.pen.rotation.z = A * Math.cos(Math.PI * ph) ; r.w.rotation.z = -(n + st) * zahn; faden(r, YG - (n % 340) * 0.0012);
  }
};
window.Sims = window.Sims || {};
window.Sims.uhr3d = makeSim({ modell });
