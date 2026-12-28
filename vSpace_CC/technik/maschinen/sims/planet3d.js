/* Planetary gear – lesson TM-C04, built on mathe/idee/sims/kit3d.js (ES module).
   keys fest 'ring' | 'traeger' | 'sonne' | 'block'; a = turns of the driving part 0…7 (the ring drives when the sun is held, otherwise the sun)
   seen 'd:<fest>' from 3.5 turns · 'v:<fest>' at 7 turns      sun 24, planets 18, ring 60 teeth, numbers from technik/shared/mechanik.js
   Registers window.Sims.planet3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { planeten } from '../../shared/mechanik.js';
import { gruppe, hinein, zahnrad, hohlrad } from '../../shared/teile.js';
const N = { sonne: L3('Sonne', '太阳轮', 'sun'), traeger: L3('Träger', '行星架', 'carrier'), ring: L3('Hohlrad', '齿圈', 'ring') }, C = { sonne: 0xd0a03a, traeger: 0xc8402e, ring: 0x3a78b8 }, CC = { sonne: COL.gold, traeger: COL.red, ring: COL.blue };
const an = f => (f === 'sonne' ? 'ring' : 'sonne'), ab = f => (f === 'traeger' ? 'ring' : 'traeger');
const modell = {
  cam: [V(0.35, 0.95, 2.05), V(0, 0.62, 0)], schem: L3('Umdrehungen', '圈数', 'Turns'),
  init: { fest: 'ring', a: 0 },
  ctl: {
    fest: { t: 'seg', many: true, label: L3('Festgehalten wird', '固定住', 'Held fast is'), opts: [['ring', L3('das Hohlrad', '齿圈', 'the ring')], ['traeger', L3('der Träger', '行星架', 'the carrier')], ['sonne', L3('die Sonne', '太阳轮', 'the sun')], ['block', L3('nichts, alles verriegelt', '不固定，全部锁在一起', 'nothing, all locked together')]], on: s => { s.a = 0; } },
    a: { t: 'sl', min: 0, max: 7, step: 0.5, fmt: v => nz(v, 1), label: L3('Antrieb drehen', '转动输入轮', 'Turn the driving part') }
  },
  see: s => (s.hide ? [] : [...(s.a >= 3.5 ? ['d:' + s.fest] : []), ...(s.a === 7 ? ['v:' + s.fest] : [])]),
  ro(s) { const w = planeten(s.fest, s.a), x = ab(s.fest), y = an(s.fest); return fill(L3('{y}: {a} Umdrehungen hinein · {x}: {b} heraus', '{y}：输入 {a} 圈 · {x}：输出 {b} 圈', '{y}: {a} turns in · {x}: {b} out'), { y: T(N[y]), a: nz(s.a, 1), x: T(N[x]), b: nz(w[x], 1) }) + (w[x] < -0.01 ? T(L3(' (rückwärts)', '（反向）', ' (backwards)')) : ''); },
  draw(s, g) {
    const w = planeten(s.fest, s.a); ['sonne', 'traeger', 'ring'].forEach((n, i) => { const y = 28 + i * 46, v = w[n], x0 = 130, f = 24; g.tx(14, y + 12, T(N[n]), 11, 'start', 'var(--text)', 700); g.line(x0, y - 6, x0, y + 24, 'stroke:var(--muted)'); if (s.hide) { g.tx(x0 + 20, y + 14, '?', 15, 'start', COL.red, 700); return; } if (s.fest === n) { g.tx(x0 + 8, y + 13, T(L3('fest', '固定', 'held')), 10, 'start', 'var(--muted)', 700); return; } g.rect(v < 0 ? x0 + v * f : x0, y, Math.abs(v) * f, 16, `fill:${CC[n]}`); g.tx(v < 0 ? x0 + 6 : x0 + 6 + v * f, y + 12, nz(v, 1), 10, 'start', 'var(--text)', 700); });
    if (!s.hide) g.tx(14, 164, T(L3('links vom Strich: rückwärts', '竖线左边：反向', 'left of the line: backwards')), 9, 'start', 'var(--muted)');
  },
  build(s, k) {
    const u = 0.0098, cy = 0.66, rs = 24 * u, rp = 18 * u, rr = 60 * u, M = 42 * u, w = s.hide ? planeten(s.fest, 0) : planeten(s.fest, s.a), G = () => gruppe(k, 0, cy, 0), dre = v => -v * 2 * Math.PI; k.box(1.3, 0.03, 0.6, 0x5b6670, 0, 0.015, 0);
    const so = G(), ri = G(), tr = G(); hinein(ri, hohlrad(k, { r: rr, z: 60, ra: rr + 0.055, b: 0.07, m: C.ring }), k.box(0.02, 0.05, 0.074, 0xffffff, 0, rr + 0.03, 0));
    hinein(so, zahnrad(k, { r: rs, z: 24, b: 0.08, m: C.sonne, loch: 0.02 }), k.rod(V(0, 0, -0.2), V(0, 0, 0.06), 0.03, 0x555d66), k.box(0.018, 0.08, 0.006, 0xffffff, 0, rs * 0.72, 0.043));
    [0, 1, 2].forEach(i => { const a = i * 2 * Math.PI / 3 + dre(w.traeger), p = gruppe(k, M * Math.cos(a), cy + M * Math.sin(a), 0); hinein(p, zahnrad(k, { r: rp, z: 18, b: 0.07, m: 0x3a9a68, loch: 0.018 }), k.box(0.012, 0.06, 0.006, 0xffffff, 0, rp * 0.6, 0.038)); p.rotation.z = Math.PI / 18 + dre(w.planet); });
    const arme = [0, 1, 2].flatMap(i => { const a = i * 2 * Math.PI / 3, q = V(M * Math.cos(a), M * Math.sin(a), 0.085); return [k.rod(V(0, 0, 0.085), q, 0.02, C.traeger), k.rod(q.clone().setZ(-0.05), q.clone().setZ(0.1), 0.02, C.traeger)]; }); hinein(tr, arme, k.rod(V(0, 0, 0.07), V(0, 0, 0.1), 0.055, C.traeger)); so.rotation.z = dre(w.sonne); ri.rotation.z = dre(w.ring); tr.rotation.z = dre(w.traeger);
    if (s.fest === 'ring') [-1, 1].forEach(i => k.box(0.12, cy - 0.35, 0.12, 0x46505a, i * 0.38, (cy - 0.35) / 2 + 0.03, -0.02)); k.label(V(0, cy + rr + 0.12, 0), s.hide ? '?' : s.fest === 'block' ? T(L3('verriegelt', '锁在一起', 'locked')) : fill(L3('{n} fest', '{n}固定', '{n} held'), { n: T(N[s.fest]) })); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.planet3d = makeSim({ modell });
