/* City heat island – lesson GM-C02, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'profil' (section country – suburb – park – centre) | 'mass' (cooling one quarter)
   profil: zeit tag (15:00) | nacht (23:00), ort land|vorstadt|park|zentrum; TEMP                 seen 'z:<zeit>:<ort>'
   mass:   baeume (−1.5 °C), daecher (−0.5 °C), hell (−1 °C) toggles; night temperature 24 − sum   seen 'm:<b><d><h>' (0|1 each)
   Registers window.Sims.stadt3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { wuerfel as W } from '../../shared/relief.js';
import { haus, baum } from '../../shared/orte.js';
export const TEMP = { tag: { land: 30, vorstadt: 31, park: 30, zentrum: 32 }, nacht: { land: 17, vorstadt: 20, park: 20, zentrum: 24 } };
const ORT = { land: [-0.62, L3('Umland', '郊外田野', 'countryside')], vorstadt: [-0.2, L3('Vorstadt', '城郊住宅区', 'suburb')], park: [0.16, L3('Stadtpark', '城市公园', 'city park')], zentrum: [0.55, L3('Zentrum', '市中心', 'centre')] }, KEY = Object.keys(ORT);
export const nacht = s => 24 - (s.baeume ? 1.5 : 0) - (s.daecher ? 0.5 : 0) - (s.hell ? 1 : 0); const w = x => s => s.teil === x, FA = t => new THREE.Color(0x3f86c4).lerp(new THREE.Color(0xd2402a), Math.max(0, Math.min(1, (t - 16) / 16)));
const modell = {
  cam: [V(0.2, 1.05, 1.95), V(0, 0.28, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'profil', zeit: 'tag', ort: 'land', baeume: false, daecher: false, hell: false },
  ctl: {
    zeit: { t: 'seg', label: L3('Sommertag', '夏季的一天', 'Summer day'), opts: [['tag', L3('15 Uhr', '15 点', '3 p.m.')], ['nacht', L3('23 Uhr', '23 点', '11 p.m.')]], vis: w('profil') },
    ort: { t: 'seg', many: true, label: L3('Thermometer', '温度计', 'Thermometer'), opts: KEY.map(x => [x, ORT[x][1]]), vis: w('profil') },
    baeume: { t: 'tog', label: L3('Straßenbäume', '行道树', 'Street trees'), vis: w('mass') },
    daecher: { t: 'tog', label: L3('begrünte Dächer', '绿色屋顶', 'Green roofs'), vis: w('mass') },
    hell: { t: 'tog', label: L3('helle Wände und Wege', '浅色墙面和路面', 'Light walls and paths'), vis: w('mass') }
  },
  see: s => (s.hide ? [] : s.teil === 'profil' ? [`z:${s.zeit}:${s.ort}`] : [`m:${+s.baeume}${+s.daecher}${+s.hell}`]),
  ro: s => (s.teil === 'profil' ? T(ORT[s.ort][1]) + ': ' + TEMP[s.zeit][s.ort] + ' °C' : fill(L3('Luft um 23 Uhr: {t} °C', '23 点的气温：{t} °C', 'air at 11 p.m.: {t} °C'), { t: nz(nacht(s), 1) })),
  draw(s, g) {
    if (s.teil === 'profil') { const Y = t => 150 - (t - 14) * 6.4; g.tx(170, 14, T(L3('Lufttemperatur in °C', '气温（°C）', 'Air temperature in °C')), 9.5, 'middle', 'var(--text)', 700); [15, 20, 25, 30].forEach(t => { g.line(34, Y(t), 326, Y(t), 'stroke:var(--line);stroke-width:.6'); g.tx(30, Y(t) + 3, t, 8.5, 'end'); }); KEY.forEach((o, i) => { const x = 72 + i * 72; g.tx(x, 166, T(ORT[o][1]), 8.5, 'middle', 'var(--text)', o === s.ort ? 700 : 500); if (s.hide) return; [['tag', COL.gold], ['nacht', COL.blue]].forEach(([z, c]) => { if (s.seen.includes(`z:${z}:${o}`)) { g.dot(x, Y(TEMP[z][o]), c, 5); g.tx(x + 9, Y(TEMP[z][o]) + 3, TEMP[z][o] + '°', 9, 'start', 'var(--text)', 700); } }); }); g.tx(40, 26, T(L3('gelb: 15 Uhr · blau: 23 Uhr', '黄：15 点 · 蓝：23 点', 'yellow: 3 p.m. · blue: 11 p.m.')), 8.5, 'start'); return; }
    const t = nacht(s), X = v => 30 + (v - 16) * 31; g.tx(170, 20, T(L3('Nachts um 23 Uhr', '夜里 23 点', 'At 11 p.m.')), 10, 'middle', 'var(--text)', 700); g.rect(30, 70, 279, 22, 'fill:none;stroke:var(--line)'); if (!s.hide) g.rect(30, 70, X(t) - 30, 22, 'fill:' + COL.red); [17, 20, 24].forEach(v => { g.line(X(v), 66, X(v), 98, 'stroke:var(--text);stroke-width:1'); g.tx(X(v), 112, v + ' °C', 9); }); g.tx(X(17), 58, T(L3('Umland', '郊外', 'countryside')), 8.5); g.tx(X(24), 58, T(L3('ohne Maßnahmen', '不采取措施', 'no measures')), 8.5); g.tx(170, 144, s.hide ? '?' : nz(t, 1) + ' °C', 16, 'middle', COL.red, 700);
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.85 }, o));
    if (s.teil === 'profil') {
      const n = s.zeit === 'nacht', y = 0.06, bod = (a, e, c) => k.box(e - a, 0.05, 0.8, m(c), (a + e) / 2, 0.035, 0); bod(-0.88, -0.4, 0x9cc063); bod(-0.4, 0.0, 0xa7b48e); bod(0.0, 0.32, 0x6fa552); bod(0.32, 0.88, 0x77787b);
      [[-0.75, 0.2], [-0.5, -0.2]].forEach(([x, z]) => k.box(0.2, 0.004, 0.3, m(0xd9b84f), x, y + 0.002, z)); for (let i = 0; i < 6; i++) baum(k, -0.84 + 0.42 * W(i), y, -0.36 + 0.04 * i, 1.1); for (let i = 0; i < 12; i++) { const x = -0.34 + 0.1 * (i % 4), z = -0.3 + 0.28 * Math.floor(i / 4); haus(k, x, y, z, 0.95); baum(k, x + 0.045, y, z + 0.09, 0.8); }
      for (let i = 0; i < 22; i++) baum(k, 0.03 + 0.26 * W(i + 5), y, -0.36 + 0.72 * W(i + 60), 1.2 + 0.5 * W(i + 9), i % 2 ? 0x3f7a3a : 0x5b9148); k.cyl(0.07, 0.006, 0x3f86c4, 0.17, y + 0.002, 0.1); for (let i = 0; i < 15; i++) { const x = 0.41 + 0.105 * (i % 5), z = -0.3 + 0.3 * Math.floor(i / 5), h = 0.16 + 0.26 * W(i + 3); k.box(0.075, h, 0.2, m([0xb9aca0, 0xa79c94, 0xc2b19c][i % 3]), x, y + h / 2, z); for (let j = 0; j < Math.floor(h / 0.05); j++) k.box(0.058, 0.014, 0.003, n ? m(0xffe08a, { emissive: 0xffd060, emissiveIntensity: 0.9 }) : m(0x4a5a68), x, y + 0.035 + j * 0.05, z + 0.101); }
      if (n) k.ball(0.05, m(0xf3f0dc, { emissive: 0xf3f0dc, emissiveIntensity: 0.6 }), -0.3, 0.8, -0.45); else k.ball(0.08, m(0xffc83a, { emissive: 0xffb020, emissiveIntensity: 0.9 }), -0.3, 0.8, -0.45);
      const x = ORT[s.ort][0], t = TEMP[s.zeit][s.ort], q = 0.72; k.rod(V(x, y, 0.43), V(x, q, 0.43), 0.005, 0x4a4a4a); k.cyl(0.018, 0.2, k.glass(0xffffff, 0.45), x, q, 0.43); const f = s.hide ? 0.03 : (t - 10) / 24 * 0.18, r = k.cyl(0.011, f, m(0xd2402a, { emissive: 0xd2402a, emissiveIntensity: 0.35 }), x, q - 0.095 + f / 2, 0.43); r.castShadow = false; k.ball(0.024, m(0xd2402a), x, q - 0.11, 0.43); k.label(V(x, q + 0.13, 0.43), T(ORT[s.ort][1]) + (s.hide ? ': ?' : ': ' + t + ' °C'));
      if (!s.hide && n) { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.008, 8, 6), m(0xff7a3a, { emissive: 0xff5a1f, emissiveIntensity: 0.8 }), 60); im.frustumCulled = false; k.dyn.add(im); return { im }; } return null;
    }
    const y = 0.05, st = s.hell ? 0xcfcabd : 0x4a4b4e, wd = s.hell ? 0xf0ebdd : 0x9c7f6c; k.box(1.7, 0.04, 0.9, m(st), 0, 0.03, 0); [-0.27, 0.27].forEach((z, j) => { for (let i = 0; i < 5; i++) { const x = -0.66 + i * 0.33, h = 0.24 + 0.1 * W(i + j * 9); k.box(0.26, h, 0.22, m(wd), x, y + h / 2, z); for (let a = 0; a < 3; a++) for (let b = 0; b < Math.floor(h / 0.08); b++) k.box(0.035, 0.035, 0.003, m(0xffe08a, { emissive: 0xffd060, emissiveIntensity: 0.55 }), x - 0.08 + a * 0.08, y + 0.05 + b * 0.08, z + 0.1115); k.box(0.262, 0.014, 0.222, m(s.daecher ? 0x5f9a45 : s.hell ? 0xe8e2d2 : 0x3f3a38), x, y + h + 0.007, z); if (s.daecher) for (let a = 0; a < 5; a++) k.ball(0.018, 0x4c8a42, x - 0.1 + 0.05 * a, y + h + 0.018, z + 0.07 * (W(a + i * 5) - 0.5)); } });
    if (s.baeume) for (let i = 0; i < 9; i++) { baum(k, -0.78 + i * 0.195, y, 0.02 + 0.05 * (i % 2 ? 1 : -1), 2.1); } if (s.baeume) for (let i = 0; i < 8; i++) baum(k, -0.74 + i * 0.21, y, 0.42, 1.5); k.label(V(0, 0.62, 0), s.hide ? '? °C' : nz(nacht(s), 1) + ' °C'); const n = s.hide ? 0 : Math.round(12 + 26 * (nacht(s) - 21)); const im = n ? new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 8, 6), m(0xff7a3a, { emissive: 0xff5a1f, emissiveIntensity: 0.8 }), n) : null; if (im) { im.frustumCulled = false; k.dyn.add(im); } return { im, mass: true };
  },
  frame(s, dt, o) { if (!o || !o.im) return; const t = performance.now() / 1000, O = new THREE.Object3D(); for (let i = 0; i < o.im.count; i++) { const u = (t * 0.12 + W(i)) % 1; O.position.set(o.mass ? -0.8 + 1.6 * W(i + 70) : 0.36 + 0.48 * W(i + 70), 0.08 + u * (o.mass ? 0.5 : 0.62), (W(i + 170) - 0.5) * 0.7); O.scale.setScalar(1 - 0.6 * u); O.updateMatrix(); o.im.setMatrixAt(i, O.matrix); } o.im.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.stadt3d = makeSim({ modell });
