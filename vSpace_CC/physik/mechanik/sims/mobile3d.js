/* A mobile, torque level by level – lesson M-B19, built on mathe/idee/sims/kit3d.js (ES module).
   rods without mass (model), lengths in cm, masses in g; a = distance of the thread from the left end.
   keys teil 'eins' (rod 40 cm, 20 g left, 60 g right, thread a) | 'zwei' (upper rod 60 cm, thread in the middle; left the small mobile of 80 g, right m; tausch 0/1 swaps the two lower figures, thread stays) | 'bau' (three rods, a1 lowest … a3 top)
   seen 'a:<a>' · 'm:<m>' · 'v:<m>' (swapped) · 'b:<a1>:<a2>:<a3>'. Registers window.Sims.mobile3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, fig = (m, c, f) => ({ m, c, f }), GELB = 0xd9a62e, BLAU = 0x2f6fae, ROT = 0xb0472f, GRUEN = 0x3f8f5f;
const stab = (L, a, l, r, name) => ({ L, a, l, r, name, m: l.m + r.m });
const N = { eins: L3('Stab', '杆', 'rod'), oben: L3('oberer Stab', '上杆', 'upper rod'), mitte: L3('mittlerer Stab', '中杆', 'middle rod'), unten: L3('unterer Stab', '下杆', 'lower rod') };
/** the mobile as a tree; a rod has L, a, l, r, a figure has f */
function baum(s) {
  if (s.teil === 'eins') return stab(40, s.a, fig(20, GELB, 'stern'), fig(60, BLAU, 'kugel'), N.eins);
  if (s.teil === 'zwei') { const g = fig(20, GELB, 'stern'), b = fig(60, BLAU, 'kugel'); return stab(60, 30, stab(40, 30, s.tausch ? b : g, s.tausch ? g : b, N.unten), fig(s.m, ROT, 'kugel'), N.oben); }
  return stab(60, s.a3, stab(60, s.a2, stab(40, s.a1, fig(30, BLAU, 'kugel'), fig(10, GELB, 'stern'), N.unten), fig(20, GRUEN, 'kugel'), N.mitte), fig(20, ROT, 'kugel'), N.oben);
}
const staebe = b => (b.f ? [] : [b, ...staebe(b.l), ...staebe(b.r)]), dm = b => [b.l.m * b.a, b.r.m * (b.L - b.a)], diff = b => { const [x, y] = dm(b); return y - x; }, ruhig = b => Math.abs(diff(b)) < 1e-6;
const lage = b => (ruhig(b) ? L3('waagerecht', '水平', 'level') : diff(b) > 0 ? L3('kippt nach rechts', '向右倾倒', 'tips to the right') : L3('kippt nach links', '向左倾倒', 'tips to the left'));
const E = 1 / 48;
function figur(k, p, f, hide) {
  const r = 0.05 * Math.cbrt(f.m / 10), y = p.y - 0.13; k.rod(p, V(p.x, y, p.z), 0.004, 0x55606a);
  if (f.f === 'stern') { k.ball(r * 0.8, f.c, p.x, y - r, p.z); for (let i = 0; i < 5; i++) { const q = Math.PI / 2 + i * Math.PI * 0.4; k.rod(V(p.x, y - r, p.z), V(p.x + Math.cos(q) * r * 1.5, y - r + Math.sin(q) * r * 1.5, p.z), r * 0.28, f.c); } } else k.ball(r, f.c, p.x, y - r, p.z);
  k.label(V(p.x, y - 2 * r - 0.13, p.z), hide ? '? g' : f.m + ' g');
}
function haenge(k, p, b, s, tief) {
  if (b.f) { figur(k, p, b, s.hide && s.teil === 'zwei' && !s.tausch && b.c === ROT); return; }
  const h = tief ? 0.25 : s.teil === 'bau' ? 0.34 : 0.24, q = V(p.x, p.y - h, p.z), d = diff(b), t = s.hide || ruhig(b) ? 0 : -Math.sign(d) * (0.14 + 0.3 * Math.min(1, Math.abs(d) / 1500)), yaw = tief ? 0.25 * (tief % 2 ? 1 : -1) : 0;
  const ende = a => V(q.x + a * E * Math.cos(t) * Math.cos(yaw), q.y + a * E * Math.sin(t), q.z + a * E * Math.cos(t) * Math.sin(yaw)), l = ende(-b.a), r = ende(b.L - b.a);
  k.rod(p, q, 0.005, 0x55606a); k.rod(l, r, 0.014, 0x8a5a34); k.ball(0.022, ruhig(b) && !s.hide ? 0x3f8f5f : 0xc0392b, q.x, q.y, q.z); haenge(k, l, b.l, s, tief + 1); haenge(k, r, b.r, s, tief + 1);
}
const cm = v => nz(v) + ' cm';
const modell = {
  cam: [V(0.25, 0.78, 3.1), V(0, 0.76, 0)], schem: () => L3('Drehwirkung links und rechts (Masse · Arm)', '左右两边的转动作用（质量 × 力臂）', 'Turning effect left and right (mass · arm)'),
  init: { teil: 'eins', a: 20, m: 40, tausch: 0, a1: 20, a2: 30, a3: 30 },
  ctl: {
    a: { t: 'sl', min: 5, max: 35, step: 5, fmt: cm, label: L3('Faden, Abstand vom linken Ende', '吊线离左端的距离', 'Thread, distance from the left end'), vis: w('eins') },
    m: { t: 'sl', min: 20, max: 120, step: 20, fmt: v => nz(v) + ' g', label: L3('rechte Figur', '右边的挂件', 'right figure'), vis: w('zwei') },
    tausch: { t: 'seg', label: L3('untere Figuren', '下杆的挂件', 'lower figures'), opts: [[0, L3('wie vorher', '原样', 'as before')], [1, L3('vertauscht', '对调', 'swapped')]], vis: w('zwei') },
    a3: { t: 'sl', min: 5, max: 55, step: 5, fmt: cm, label: L3('oben: Faden vom linken Ende', '上杆：吊线离左端', 'top: thread from the left end'), vis: w('bau') },
    a2: { t: 'sl', min: 5, max: 55, step: 5, fmt: cm, label: L3('Mitte: Faden vom linken Ende', '中杆：吊线离左端', 'middle: thread from the left end'), vis: w('bau') },
    a1: { t: 'sl', min: 5, max: 35, step: 5, fmt: cm, label: L3('unten: Faden vom linken Ende', '下杆：吊线离左端', 'bottom: thread from the left end'), vis: w('bau') }
  },
  see: s => (s.hide ? [] : s.teil === 'eins' ? ['a:' + s.a] : s.teil === 'zwei' ? [(s.tausch ? 'v:' : 'm:') + s.m] : ['b:' + [s.a1, s.a2, s.a3].join(':')]),
  ro(s) {
    const b = baum(s), l = staebe(b); if (s.teil === 'eins') return fill(L3('Links: 20 g · {a} cm = {x}. Rechts: 60 g · {b} cm = {y}. Der Stab: {t}.', '左边：20 g × {a} cm = {x}。右边：60 g × {b} cm = {y}。杆：{t}。', 'Left: 20 g · {a} cm = {x}. Right: 60 g · {b} cm = {y}. The rod: {t}.'), { a: b.a, b: b.L - b.a, x: nz(dm(b)[0]), y: nz(dm(b)[1]), t: T(lage(b)) });
    return l.map(q => T(q.name) + ': ' + T(lage(q))).join(' · ');
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 95, '?', 30, 'middle', COL.red, 700); return; }
    const l = staebe(baum(s)), max = Math.max(...l.flatMap(dm)), H = l.length > 1 ? 160 / l.length : 90, y0 = l.length > 1 ? 4 : 36; g.line(170, 4, 170, 162, 'stroke:var(--text);stroke-width:1.4');
    l.forEach((b, i) => { const [x, y] = dm(b), t = y0 + i * H, h = Math.min(26, H * 0.45), ok = ruhig(b), f = v => 112 * v / max; g.tx(8, t + 12, T(b.name) + (ok ? ' ✓' : ''), 10.5, 'start', ok ? COL.green : COL.red, 700); g.rect(170 - f(x), t + 18, f(x), h, `fill:${COL.blue};opacity:.8`); g.rect(170, t + 18, f(y), h, `fill:${COL.gold || COL.red};opacity:.8`); g.tx(170 - f(x) - 5, t + 18 + h / 2 + 4, nz(x), 11, 'end', 'var(--text)', 700); g.tx(170 + f(y) + 5, t + 18 + h / 2 + 4, nz(y), 11, 'start', 'var(--text)', 700); });
  },
  build(s, k) {
    const b = baum(s), y = s.teil === 'eins' ? 1.15 : s.teil === 'zwei' ? 1.3 : 1.55; k.box(1.7, 0.05, 0.12, 0xb89468, 0, y + 0.025, 0); haenge(k, V(s.teil === 'eins' ? 0 : (b.a - b.L / 2) * E, y, 0), b, s, 0); if (s.hide && s.teil !== 'zwei') k.label(V(0, y - 0.05, 0.1), '?');
  }
};
window.Sims = window.Sims || {};
window.Sims.mobile3d = makeSim({ modell });
