/* Quadcopter – lesson TM-C05, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'schub' (all four rotors n = 0…9000 turns per minute; hovers at 6000) | 'drall' (sinn 'alle' | 'paare') | 'steuern' (sch 'keiner' | 'hinten' | 'vorn' | 'links' | 'rot': which rotors run faster, the opposite ones slower)
   seen 'n:<n>' · 'd:<sinn>' · 'v:<sch>'      lift from technik/shared/mechanik.js; red rotors turn anticlockwise, blue ones clockwise (seen from above); forward = +x
   Registers window.Sims.quad3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { auftrieb } from '../../shared/mechanik.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
const uhr = { t: 0 }, R = [[1, 1, 1], [1, -1, -1], [-1, -1, 1], [-1, 1, -1]];   // x (front +), z (right +), direction (+1 red, anticlockwise)
const SN = { keiner: L3('keiner', '都一样', 'none'), hinten: L3('die hinteren', '后面两个', 'the rear ones'), vorn: L3('die vorderen', '前面两个', 'the front ones'), links: L3('die linken', '左边两个', 'the left ones'), rot: L3('die roten', '红色两个', 'the red ones') };
const tempo = (s, [x, z, d]) => { if (s.teil === 'schub') return s.n; if (s.teil === 'drall') return 6000; const g = { keiner: 0, hinten: -x, vorn: x, links: -z, rot: d }[s.sch]; return 6000 + g * 300; };
const modell = {
  cam: [V(-0.75, 1.15, 2.05), V(0, 0.42, 0)], schem: L3('Von oben gesehen', '从上往下看', 'Seen from above'),
  init: { teil: 'schub', n: 0, sinn: 'alle', sch: 'keiner' },
  ctl: {
    n: { t: 'sl', min: 0, max: 9000, step: 500, fmt: v => fill(L3('{v} pro min', '每分钟 {v} 转', '{v} per min'), { v: nz(v) }), label: L3('Alle vier Rotoren', '四个旋翼', 'All four rotors'), vis: s => s.teil === 'schub' },
    sinn: { t: 'seg', many: true, label: L3('Drehrichtung', '旋转方向', 'Direction of rotation'), opts: [['alle', L3('alle gleich herum', '全部同向', 'all the same way')], ['paare', L3('zwei links-, zwei rechtsherum', '两个左转，两个右转', 'two one way, two the other')]], vis: s => s.teil === 'drall' },
    sch: { t: 'seg', many: true, label: L3('Schneller laufen', '转得更快的是', 'Faster are'), opts: Object.entries(SN), vis: s => s.teil === 'steuern' }
  },
  see: s => (s.hide ? [] : [s.teil === 'schub' ? 'n:' + s.n : s.teil === 'drall' ? 'd:' + s.sinn : 'v:' + s.sch]),
  ro(s) {
    if (s.teil === 'schub') { const f = auftrieb(s.n); return fill(s.n < 6000 ? L3('Auftrieb {f} N, Gewicht 9,8 N: Er bleibt am Boden.', '升力 {f} N，重力 9.8 N：停在地上。', 'Lift {f} N, weight 9.8 N: it stays on the ground.') : s.n === 6000 ? L3('Auftrieb {f} N, Gewicht 9,8 N: Er schwebt.', '升力 {f} N，重力 9.8 N：悬停。', 'Lift {f} N, weight 9.8 N: it hovers.') : L3('Auftrieb {f} N, Gewicht 9,8 N: Er steigt.', '升力 {f} N，重力 9.8 N：上升。', 'Lift {f} N, weight 9.8 N: it climbs.'), { f: nz(f, 1) }); }
    if (s.teil === 'drall') return T(s.sinn === 'alle' ? L3('Der Körper dreht sich in die Gegenrichtung.', '机身朝相反方向旋转。', 'The body turns in the opposite direction.') : L3('Der Körper bleibt ruhig.', '机身保持稳定。', 'The body stays still.'));
    return T({ keiner: L3('Er schwebt auf der Stelle.', '原地悬停。', 'It hovers on the spot.'), hinten: L3('Er neigt sich nach vorn und fliegt vorwärts.', '机头向下倾，向前飞。', 'It tilts forwards and flies ahead.'), vorn: L3('Er neigt sich nach hinten und fliegt rückwärts.', '向后倾，倒着飞。', 'It tilts backwards and flies back.'), links: L3('Er neigt sich nach rechts und fliegt nach rechts.', '向右倾，向右飞。', 'It tilts to the right and flies to the right.'), rot: L3('Er bleibt waagerecht und dreht sich im Uhrzeigersinn.', '保持水平，顺时针转动。', 'It stays level and turns clockwise.') }[s.sch]);
  },
  draw(s, g) {
    const cx = 170, cy = 88, a = 46; const e = a - 18; g.line(cx - e, cy - e, cx + e, cy + e, 'stroke:var(--muted);stroke-width:5'); g.line(cx - e, cy + e, cx + e, cy - e, 'stroke:var(--muted);stroke-width:5'); g.tx(cx + 92, cy + 4, T(L3('vorn →', '前 →', 'front →')), 10, 'start', 'var(--text)', 700);
    R.forEach(r => { const [x, z, d0] = r, X = cx + x * a, Y = cy + z * a, d = s.teil === 'drall' && s.sinn === 'alle' ? 1 : d0, c = d > 0 ? '#c8402e' : '#3a78b8', P = [...Array(15)].map((_, i) => { const w = (d > 0 ? 0 : Math.PI) + (d > 0 ? -1 : 1) * i / 14 * 4.6; return [X + 24 * Math.cos(w), Y + 24 * Math.sin(w)]; }); g.path(P, `stroke:${c};stroke-width:3`); const [q, v] = [P[14], P[13]], l = Math.hypot(q[0] - v[0], q[1] - v[1]), e = [(q[0] - v[0]) / l, (q[1] - v[1]) / l]; g.poly([[q[0] + e[0] * 7, q[1] + e[1] * 7], [q[0] - e[1] * 4.5, q[1] + e[0] * 4.5], [q[0] + e[1] * 4.5, q[1] - e[0] * 4.5]], `fill:${c}`); g.tx(X, Y + 4, s.hide ? '?' : nz(tempo(s, r)), 9.5, 'middle', 'var(--text)', 700); });
    g.tx(12, 168, T(L3('Zahlen: Umdrehungen pro Minute', '数字：每分钟转数', 'Numbers: turns per minute')), 9, 'start', 'var(--muted)');
  },
  build(s, k) {
    uhr.t = 0; k.box(2.0, 0.02, 1.2, 0x8d9a6a, 0, 0.01, 0); k.cyl(0.3, 0.004, 0xd8d2c0, 0, 0.023, 0, 48); const b = gruppe(k, 0, 0, 0), a = 0.27, ro = []; hinein(b, k.box(0.24, 0.06, 0.15, 0x33393f, 0, 0, 0), k.box(0.03, 0.03, 0.06, 0xe8a030, 0.13, 0, 0), [-1, 1].map(i => k.rod(V(-0.12, -0.08, i * 0.08), V(0.12, -0.08, i * 0.08), 0.008, 0x555555)), [-1, 1].flatMap(i => [-0.08, 0.08].map(x => k.rod(V(x, -0.08, i * 0.08), V(x, -0.02, i * 0.05), 0.006, 0x555555))));
    R.forEach(r => { const [x, z, d0] = r, d = s.teil === 'drall' && s.sinn === 'alle' ? 1 : d0, c = d > 0 ? 0xc8402e : 0x3a78b8, n = tempo(s, r); hinein(b, k.rod(V(x * 0.08, 0, z * 0.05), V(x * a, 0.01, z * a), 0.014, 0x59626b), k.cyl(0.03, 0.05, 0x222222, x * a, 0.025, z * a)); const g = gruppe(k, x * a, 0.06, z * a); hinein(g, k.box(0.34, 0.008, 0.032, c, 0, 0, 0)); hinein(b, g); ro.push({ g, d, n }); if (n && !s.hide) { const o = k.cyl(0.175, 0.003, k.glass(c, 0.16), x * a, 0.06, z * a, 40); hinein(b, o); const f = auftrieb(n) / 4 * 0.055 + (s.teil === 'steuern' ? (n - 6000) * 0.00022 : 0); hinein(b, pfeil(k, V(x * a, 0.09, z * a), V(x * a, 0.09 + f, z * a), 0.009, 0x222222)); } });
    if (s.hide) k.label(V(0, 1.0, 0), '?'); const y = s.teil === 'schub' ? 0.11 : 0.45; b.position.y = y; k.label(V(0.88, 0.05, 0), T(L3('vorn', '前', 'front'))); return { b, ro, y };
  },
  frame(s, dt, r) {
    if (!r.b) return; const d = Math.min(dt, 0.05); uhr.t += d; const t = uhr.t; r.ro.forEach(o => { o.g.rotation.y += o.d * o.n / 6000 * 17 * d; }); if (s.hide) return;
    if (s.teil === 'schub') { const z = s.n > 6000 ? 0.62 : s.n === 6000 ? 0.4 : 0.11, v = s.n > 6000 ? (auftrieb(s.n) - 9.81) * 0.05 : 0.35; r.y += Math.max(-v * d, Math.min(v * d, z - r.y)); if (s.n < 6000) r.y = 0.11; r.b.position.y = r.y; return; }
    if (s.teil === 'drall') { if (s.sinn === 'alle') r.b.rotation.y = -Math.min(t, 1.5) * t * 0.8; return; }
    const z = t % 4, k = Math.min(1, z / 0.5), q = { hinten: [1, 0], vorn: [-1, 0], links: [0, 1] }[s.sch]; if (q) { const w = 0.28 * k, x = Math.min(0.5, 0.09 * z * z); r.b.rotation.z = -q[0] * w; r.b.rotation.x = q[1] * w; r.b.position.x = q[0] * x; r.b.position.z = q[1] * x * 0.6; } if (s.sch === 'rot') r.b.rotation.y = -Math.min(t, 1) * t * 0.9;
  }
};
window.Sims = window.Sims || {};
window.Sims.quad3d = makeSim({ modell });
