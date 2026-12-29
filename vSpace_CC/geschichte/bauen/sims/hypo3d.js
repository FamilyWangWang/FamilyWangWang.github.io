/* Roman floor heating – lesson HA-B05, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'feuer' (d floor '10' | '30' | '50' cm, h hours of fire 0…24) | 'nacht' (d, h hours without fire 0…24) | 'holz' (a outside −8…12 °C)
   seen 'f:<d>:<h>' · 'n:<d>:<h>' · 'a:<a>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.hypo3d(init). */
import { T, L3, V, THREE, COL, fill, nz, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch } from '../../shared/figuren.js';
const w = x => s => s.teil === x, wb = s => s.teil !== 'holz', ZIEGEL = 0xb5603f, PUTZ = 0xe6d8bd, temp = s => (s.teil === 'feuer' ? Z.anheizen : Z.auskuehlen)(+s.d / 100, s.h);
const farbe = t => new THREE.Color(0x8fa6b8).lerp(new THREE.Color(0xd9542f), Math.max(0, Math.min(1, (t - 12) / 23))).getHex(), UN = { feuer: 'f', nacht: 'n' };
const modell = {
  cam: [V(0.75, 1.05, 2.25), V(0, 0.28, 0)], schem: s => (s.teil === 'holz' ? L3('Holz für einen Raum am Tag', '一个房间每天用的木柴', 'Wood for one room per day') : s.teil === 'feuer' ? L3('Der Boden wird warm', '地面变热', 'The floor warms up') : L3('Das Feuer ist aus', '火已熄灭', 'The fire is out')),
  init: { teil: 'feuer', d: '10', h: 0, a: 12 },
  ctl: { d: { t: 'seg', label: L3('Dicke des Bodens', '地板厚度', 'Thickness of the floor'), opts: ['10', '30', '50'].map(v => [v, v + ' cm']), vis: wb }, h: { t: 'sl', min: 0, max: 24, step: 1, fmt: v => nz(v) + ' h', label: L3('Stunden', '小时', 'Hours'), vis: wb }, a: { t: 'sl', min: -8, max: 12, step: 5, fmt: v => sg(v) + ' °C', label: L3('Temperatur draußen', '室外温度', 'Temperature outside'), vis: w('holz') } },
  see: s => (s.hide ? [] : s.teil === 'holz' ? ['a:' + s.a] : [`${UN[s.teil]}:${s.d}:${s.h}`]),
  ro(s) {
    if (s.teil === 'holz') return fill(L3('Draußen {a} °C, drinnen 22 °C: {m} kg Buchenholz am Tag.', '室外 {a} °C，室内 22 °C：每天要 {m} kg 山毛榉木柴。', '{a} °C outside, 22 °C inside: {m} kg of beech wood per day.'), { a: sg(s.a), m: nz(Z.holzTag(s.a), 0) });
    return fill(s.teil === 'feuer' ? L3('{h} h Feuer: Der Boden ist {t} °C warm.', '烧火 {h} 小时：地面 {t} °C。', '{h} h of fire: the floor is at {t} °C.') : L3('{h} h ohne Feuer: Der Boden hat noch {t} °C.', '熄火 {h} 小时：地面还有 {t} °C。', '{h} h without fire: the floor is still at {t} °C.'), { h: s.h, t: nz(temp(s), 0) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'holz') { const a = g.axes({ x0: -10, x1: 15, y0: 0, y1: 120, xs: [-10, -5, 5, 10, 15], ys: [0, 40, 80, 120], xl: '°C', yl: 'kg' }); a.fn(Z.holzTag, COL.red, 2.4, -9, 14); a.dot(s.a, Z.holzTag(s.a), COL.gold, 5.5); return; }
    const a = g.axes({ x0: 0, x1: 25, y0: 0, y1: 40, xs: [0, 6, 12, 18, 24], ys: [0, 10, 20, 30, 40], xl: 'h', yl: '°C' }), f = s.teil === 'feuer' ? Z.anheizen : Z.auskuehlen; ['10', '30', '50'].forEach((d, i) => { const an = d === s.d; if (an || s.seen.some(x => x.startsWith(UN[s.teil] + ':' + d))) { a.fn(h => f(+d / 100, h), an ? COL.red : COL.grey, an ? 2.6 : 1.3, 0, 24); a.txt(24, f(+d / 100, 24), d + ' cm', an ? COL.red : COL.grey, 9, 'end', 0, s.teil === 'feuer' ? (d === '10' ? -5 : 11) : -5); } }); a.dot(s.h, temp(s), COL.gold, 5.5);
  },
  build(s, k) {
    if (s.teil === 'holz') {
      const m = s.hide ? 0 : Math.round(Z.holzTag(s.a) / 3); k.box(2.3, 0.02, 1.3, 0xb7ab8a, 0, -0.01, 0); for (let i = 0; i < m; i++) { const r = Math.floor(i / 9); k.rod(V(-0.1 + (i % 9) * 0.09 + (r % 2) * 0.045, 0.045 + r * 0.079, -0.25), V(-0.1 + (i % 9) * 0.09 + (r % 2) * 0.045, 0.045 + r * 0.079, 0.25), 0.043, [0x9a6b40, 0x86592f, 0xab7c4e][i % 3]); } if (m) k.label(V(0.27, 0.1 + Math.ceil(m / 9) * 0.079, 0), nz(Z.holzTag(s.a), 0) + ' kg'); mensch(k, -0.5, 0, 0.15, 0.42); k.box(0.5, 0.42, 0.12, ZIEGEL, -0.85, 0.21, -0.35); k.box(0.2, 0.2, 0.13, 0x2a1c14, -0.85, 0.1, -0.345); k.ball(0.06, k.mat(0xf08a2c, { emissive: 0xf08a2c, emissiveIntensity: 0.8 }), -0.85, 0.06, -0.29); return;
    }
    const m = 0.36, d = +s.d / 100 * m, t = s.hide ? 12 : temp(s), an = s.teil === 'feuer' && (s.hide || s.h > 0), y1 = 0.2, x0 = -0.72, x1 = 0.72, z0 = -0.45, z1 = 0.35, xm = 0; k.box(2.4, 0.02, 1.3, 0xb7ab8a, 0, -0.01, 0);
    for (let x = x0 + 0.08; x < x1; x += 0.18) for (let z = z0 + 0.08; z < z1; z += 0.18) for (let q = 0; q < 5; q++) k.box(0.07, 0.036, 0.07, ZIEGEL, x, 0.02 + q * 0.04, z);
    k.box(x1 - x0, d, z1 - z0, farbe(t), xm, y1 + d / 2, (z0 + z1) / 2); k.box(x1 - x0, 0.006, z1 - z0, farbe(t + 1), xm, y1 + d + 0.003, (z0 + z1) / 2); const o = y1 + d, hw = 0.62; k.box(x1 - x0 + 0.1, o + hw, 0.05, PUTZ, xm, (o + hw) / 2, z0 - 0.025); k.box(0.05, o + hw, z1 - z0, PUTZ, x1 + 0.025, (o + hw) / 2, (z0 + z1) / 2); for (let z = z0 + 0.06; z < z1 - 0.05; z += 0.11) k.box(0.02, hw - 0.02, 0.085, ZIEGEL, x1 - 0.012, o + hw / 2, z);
    k.box(0.05, y1, 0.22, PUTZ, x0 - 0.02, y1 / 2, z0 + 0.12); k.box(0.05, y1, 0.22, PUTZ, x0 - 0.02, y1 / 2, z1 - 0.1); k.box(0.3, 0.03, 0.4, 0x7d6a55, x0 - 0.2, 0.015, -0.05); [0, 1, 2].forEach(q => k.rod(V(x0 - 0.3, 0.05, -0.15 + q * 0.1), V(x0 - 0.08, 0.05, -0.12 + q * 0.07), 0.02, 0x6d4a2c)); if (an) { [[-0.2, 0.11, 0], [-0.14, 0.09, -0.09], [-0.24, 0.085, -0.1]].forEach(([x, y, z]) => { const c = k.add(new THREE.ConeGeometry(0.04, 0.15, 12), k.mat(0xf08a2c, { emissive: 0xe8641c, emissiveIntensity: 0.9 }), x0 + x, y + 0.03, z); c.castShadow = false; }); [-0.27, 0.0, 0.2].forEach(z => k.arrow(V(x0 + 0.02, 0.1, z), V(x0 + 0.55, 0.1, z), 0.009, 0xe8641c)); k.arrow(V(x1 - 0.012, o + 0.1, z1 + 0.02), V(x1 - 0.012, o + hw + 0.06, z1 + 0.02), 0.009, 0xe8641c); }
    mensch(k, -0.15, o, 0.0, 0.42); if (!s.hide) k.label(V(0.25, o + 0.02, 0.15), nz(t, 0) + ' °C'); k.label(V(x0 - 0.2, 0.22, 0), T(an ? L3('Feuer', '火', 'fire') : L3('kein Feuer', '没有火', 'no fire'))); k.label(V(0.35, 0.05, z1 + 0.02), T(L3('Pfeiler aus Ziegeln', '砖柱', 'pillars of tiles')));
  }
};
window.Sims = window.Sims || {};
window.Sims.hypo3d = makeSim({ modell });
