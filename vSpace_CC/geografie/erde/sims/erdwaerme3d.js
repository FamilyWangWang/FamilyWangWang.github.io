/* Geothermal energy – lesson X-C04, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bohren' (temperature with depth at three places) | 'kreis' (is the water pumped back?)
   bohren: ort 'n' normal 30 °C/km | 'r' Rhine rift 45 | 'i' Iceland 150; tiefe 0…5 km; T = 10 + g · depth      seen 'b:<ort>:<tiefe>'
   kreis:  rueck (water back into the ground), jahre 0…30 step 10; pressure without 100, 70, 50, 35 %, with 100, 98, 96, 95 %      seen 'k:<0|1>:<jahre>'
   Registers window.Sims.erdwaerme3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { haus, baum } from '../../shared/orte.js';
const w = x => s => s.teil === x, G = { n: 30, r: 45, i: 150 };
const ORT = { n: L3('Norddeutschland', '德国北部', 'Northern Germany'), r: L3('Oberrheingraben', '上莱茵裂谷', 'Upper Rhine rift'), i: L3('Island', '冰岛', 'Iceland') };
export const temp = (o, z) => 10 + G[o] * z, druck = (r, j) => (r ? [100, 98, 96, 95] : [100, 70, 50, 35])[j / 10];
const farbe = t => new THREE.Color().lerpColors(new THREE.Color(0xb5a184), new THREE.Color(0xe0401c), Math.max(0, Math.min(1, (t - 10) / 330)));
let uhr = 0;
const modell = {
  cam: [V(0.5, 0.85, 2.1), V(0, 0.42, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bohren', ort: 'n', tiefe: 0, rueck: false, jahre: 0 },
  ctl: {
    ort: { t: 'seg', label: L3('Ort', '地点', 'Place'), opts: ['n', 'r', 'i'].map(o => [o, ORT[o]]), vis: w('bohren') },
    tiefe: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => v + ' km', label: L3('Bohrtiefe', '钻孔深度', 'Drilling depth'), vis: w('bohren') },
    rueck: { t: 'tog', label: L3('Abgekühltes Wasser zurückpumpen', '把冷却的水压回地下', 'Pump the cooled water back'), vis: w('kreis') },
    jahre: { t: 'sl', min: 0, max: 30, step: 10, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Kraftwerk läuft seit', '发电站已运行', 'Plant running for'), vis: w('kreis') }
  },
  see: s => (s.hide ? [] : s.teil === 'bohren' ? [`b:${s.ort}:${s.tiefe}`] : [`k:${s.rueck ? 1 : 0}:${s.jahre}`]),
  ro: s => { if (s.teil === 'kreis') return fill(L3('Druck im heißen Gestein: {p} %', '高温岩层里的压力：{p} %', 'Pressure in the hot rock: {p} %'), { p: druck(s.rueck, s.jahre) }); const t = temp(s.ort, s.tiefe); return fill(L3('{o}, {z} km tief: {t} °C. ', '{o}，{z} km 深：{t} °C。', '{o}, {z} km deep: {t} °C. '), { o: T(ORT[s.ort]), z: s.tiefe, t }) + T(t >= 100 ? L3('Heiß genug, um Strom zu machen.', '够热，可以发电。', 'Hot enough to make electricity.') : t >= 60 ? L3('Gut zum Heizen.', '适合供暖。', 'Good for heating.') : L3('Zu kühl zum Heizen ohne Hilfe.', '太凉，不能直接供暖。', 'Too cool for heating without help.')); },
  draw(s, g) {
    if (s.teil === 'bohren') { const A = g.axes({ x0: 0, x1: 400, y0: -5, y1: 0, xs: [100, 200, 300, 400], ys: [-5, -4, -3, -2, -1, 0], xl: '', l: 36, t: 36, b: 156 }); g.tx(180, 14, T(L3('Temperatur (°C) und Tiefe (km)', '温度（°C）与深度（km）', 'Temperature (°C) and depth (km)')), 9.5, 'middle', 'var(--text)', 700); A.seg(100, 0, 100, -5, `stroke:${COL.red};stroke-dasharray:4 3`); if (s.hide) return; ['n', 'r', 'i'].forEach((o, i) => { const c = [COL.green, COL.gold, COL.red][i]; s.seen.filter(x => x.startsWith('b:' + o)).forEach(x => { const z = +x.split(':')[2]; if (temp(o, z) <= 400) A.dot(temp(o, z), -z, c, 4); }); g.tx(70 + i * 100, 174, T(ORT[o]), 9, 'middle', c, 700); }); return; }
    const A = g.axes({ x0: 0, x1: 30, y0: 0, y1: 100, xs: [10, 20, 30], ys: [0, 25, 50, 75, 100], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Druck im Gestein in %', '岩层压力（%）', 'Pressure in the rock in %')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Jahre', '年', 'years')), 9, 'end'); if (s.hide) return; s.seen.filter(x => x[0] === 'k').forEach(x => { const [, r, j] = x.split(':'); A.dot(+j, druck(r === '1', +j), r === '1' ? COL.green : COL.red, 4.5); });
  },
  build(s, k) {
    const Z = 0.36, Y = 0.8, M = 0.14, h = s.hide, km = z => Y - z * M, o = s.teil === 'bohren' ? s.ort : 'r', fz = [];
    for (let i = 0; i < 10; i++) { const y1 = km(i / 2), y0 = km((i + 1) / 2); k.box(1.6, y1 - y0, 2 * Z, k.mat(h ? 0xa8967a : farbe(temp(o, i / 2 + 0.25)), { roughness: 0.92 }), 0, (y0 + y1) / 2, 0); }
    k.box(1.6, 0.02, 2 * Z, k.mat(o === 'i' ? 0x7f8f5c : 0x9cc063, { roughness: 0.95 }), 0, Y + 0.01, 0); const g = Y + 0.02;
    for (let z = 1; z <= 5; z++) k.label(V(-0.84, km(z) - 0.035, Z), z + ' km');
    if (o === 'i' && !h) { const v = k.add(new THREE.ConeGeometry(0.2, 0.17, 28), k.mat(0x5b5148, { roughness: 0.95 }), 0.55, g + 0.08, -0.12); v.castShadow = true; k.ball(0.028, new THREE.MeshStandardMaterial({ color: 0xff6a1f, emissive: 0xff6a1f, emissiveIntensity: 1 }), 0.55, g + 0.165, -0.12); }
    if (s.teil === 'bohren') {
      [[-0.09, -0.05], [0.09, -0.05], [-0.09, 0.09], [0.09, 0.09]].forEach(([x, z]) => k.rod(V(x * 0.75, g, z + 0.2), V(0, g + 0.3, 0.22), 0.007, 0xb03a2a)); k.box(0.2, 0.014, 0.18, 0x6b7680, 0, g + 0.05, 0.22);
      const z = h ? 0 : s.tiefe; if (z) { k.cyl(0.015, z * M, k.mat(0x2d3338, { metalness: 0.5, roughness: 0.4 }), 0, km(z / 2), Z + 0.01); const t = temp(o, z); k.ball(0.028, new THREE.MeshStandardMaterial({ color: farbe(t), emissive: farbe(t), emissiveIntensity: 0.6 }), 0, km(z), Z + 0.015); k.label(V(0.14, km(z) - 0.03, Z + 0.02), t + ' °C'); }
      haus(k, -0.5, g, 0.05, 1.3); haus(k, -0.38, g, -0.14, 1.3); baum(k, -0.62, g, 0.18, 1.2); baum(k, 0.34, g, 0.2, o === 'i' ? 0.5 : 1.2); return null;
    }
    const zt = km(3), r = !h && s.rueck, p = h ? 100 : druck(s.rueck, s.jahre), n = Math.round(p / 100 * 60), warm = 0xe0532c, kalt = 0x2f78bd;
    k.box(1.6, 0.11, 0.006, k.mat(0xf2c08a), 0, zt, Z + 0.002); for (let i = 0; i < n; i++) k.ball(0.011, r && (i * 37 % 60) < 14 ? kalt : warm, r && (i * 37 % 60) < 14 ? 0.32 + 0.35 * ((i * 7) % 10) / 10 : -0.76 + 1.5 * ((i * 23) % 60) / 60, zt - 0.04 + 0.08 * ((i * 11) % 7) / 6, Z + 0.008);
    k.cyl(0.013, g - zt, warm, -0.35, (g + zt) / 2, Z + 0.014); if (r) k.cyl(0.013, g - zt, kalt, 0.35, (g + zt) / 2, Z + 0.014);
    k.box(0.36, 0.1, 0.18, 0xd9dcdf, -0.1, g + 0.05, 0.15); k.cyl(0.035, 0.17, 0xb8bec4, 0.02, g + 0.085, -0.02); k.rod(V(-0.35, g + 0.03, Z + 0.014), V(-0.27, g + 0.03, 0.2), 0.012, warm); if (r) k.rod(V(0.08, g + 0.03, 0.2), V(0.35, g + 0.03, Z + 0.014), 0.012, kalt); else if (!h) { k.rod(V(0.08, g + 0.02, 0.2), V(0.45, g + 0.01, 0.2), 0.012, 0x7fa9c9); const t = k.cyl(0.14, 0.004, 0x5d9bcf, 0.58, g + 0.003, 0.16, 36); t.castShadow = false; }
    haus(k, -0.6, g, -0.1, 1.3); haus(k, 0.36, g, -0.2, 1.3); k.label(V(-0.1, g + 0.12, 0.15), T(L3('Kraftwerk', '发电站', 'power station'))); k.label(V(-0.52, zt + 0.02, Z + 0.02), T(L3('heißes Wasser im Gestein', '岩层中的热水', 'hot water in the rock')));
    for (let i = 0; i < 6; i++) { fz.push([k.ball(0.02, 0xffb08a, -0.35, zt, Z + 0.018), -0.35, 1, i / 6]); if (r) fz.push([k.ball(0.02, 0x9cc9ee, 0.35, zt, Z + 0.018), 0.35, -1, i / 6]); } return { fz, zt, g, v: h ? 0 : 0.35 * p / 100 };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (o.fz) o.fz.forEach(([b, x, d, r]) => { const u = (r + uhr * o.v) % 1; b.position.y = d > 0 ? o.zt + (o.g - o.zt) * u : o.g - (o.g - o.zt) * u; }); }
};
window.Sims = window.Sims || {};
window.Sims.erdwaerme3d = makeSim({ modell });
