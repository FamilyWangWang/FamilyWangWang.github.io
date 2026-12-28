/* Tropical cyclones – lesson D-C05, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bau' (storm cut open: outer bands, eye wall, eye; hemisphere) | 'motor' (water temperature) | 'land' (hours after landfall)
   bau:   ort 'rand' | 'wand' | 'auge', halb 'nord' | 'sued'                seen 'o:<ort>', 'n:<halb>'
   motor: grad 23…31 °C; below 27 °C no storm; wind = 120 + 30·(grad − 27) km/h (model)      seen 't:<grad>'
   land:  std 0…48 h step 6; wind = 200·0.5^(std/12) km/h                    seen 'l:<std>'
   Registers window.Sims.hurrikan3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { wuerfel } from '../../shared/relief.js';
export const windT = g => (g < 27 ? 0 : 120 + 30 * (g - 27)), windL = h => 200 * 0.5 ** (h / 12), ORTE = { rand: [70, L3('äußere Regenbänder', '外围雨带', 'outer rain bands'), L3('Schauer', '阵雨', 'showers')], wand: [220, L3('Augenwand', '眼墙', 'eye wall'), L3('stärkster Regen', '最强的雨', 'heaviest rain')], auge: [15, L3('Auge', '风眼', 'eye'), L3('fast windstill, oft blauer Himmel', '几乎无风，常见蓝天', 'almost calm, often blue sky')] };
const w = x => s => s.teil === x, rd = x => Math.round(x / 5) * 5; let uhr = 0;
const modell = {
  cam: [V(0.15, 1.75, 1.7), V(0, 0.16, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', ort: 'rand', halb: 'nord', grad: 23, std: 0 },
  ctl: {
    ort: { t: 'seg', label: L3('Messflug', '飞机测量', 'Research flight'), opts: Object.keys(ORTE).map(x => [x, ORTE[x][1]]), vis: w('bau') },
    halb: { t: 'seg', label: L3('Erdhälfte', '半球', 'Hemisphere'), opts: [['nord', L3('Nordhalbkugel', '北半球', 'northern hemisphere')], ['sued', L3('Südhalbkugel', '南半球', 'southern hemisphere')]], vis: w('bau') },
    grad: { t: 'sl', min: 23, max: 31, step: 1, fmt: v => v + ' °C', label: L3('Temperatur des Meeres', '海水温度', 'Temperature of the sea'), vis: w('motor') },
    std: { t: 'sl', min: 0, max: 48, step: 6, fmt: v => fill(L3('{v} Stunden', '{v} 小时', '{v} hours'), { v }), label: L3('Zeit über Land', '登陆后的时间', 'Time over land'), vis: w('land') }
  },
  see: s => (s.hide ? [] : s.teil === 'bau' ? ['o:' + s.ort, 'n:' + s.halb] : s.teil === 'motor' ? ['t:' + s.grad] : ['l:' + s.std]),
  ro: s => { if (s.teil === 'bau') { const o = ORTE[s.ort]; return fill(L3('{o}: Wind etwa {v} km/h · {r} · dreht {d}', '{o}：风速约 {v} km/h · {r} · {d}旋转', '{o}: wind about {v} km/h · {r} · turns {d}'), { o: T(o[1]), v: o[0], r: T(o[2]), d: T(s.halb === 'nord' ? L3('gegen den Uhrzeigersinn', '逆时针', 'anticlockwise') : L3('im Uhrzeigersinn', '顺时针', 'clockwise')) }); }
    if (s.teil === 'motor') return s.grad < 27 ? T(L3('Zu kühl: Es bleibt bei einzelnen Gewittern.', '太凉：只有零散的雷雨。', 'Too cool: only single thunderstorms form.')) : fill(L3('Wirbelsturm mit bis zu {v} km/h', '热带气旋，最大风速 {v} km/h', 'tropical cyclone with up to {v} km/h'), { v: sg(windT(s.grad)) });
    return fill(L3('noch {v} km/h · {z}', '还有 {v} km/h · {z}', 'still {v} km/h · {z}'), { v: sg(rd(windL(s.std))), z: T(windL(s.std) >= 119 ? L3('Hurrikan', '飓风', 'hurricane') : windL(s.std) >= 62 ? L3('Tropensturm', '热带风暴', 'tropical storm') : L3('Regengebiet', '降雨区', 'area of rain')) }); },
  draw(s, g) {
    if (s.teil === 'bau') { g.tx(170, 14, T(L3('Wind in km/h, von links nach rechts durch den Sturm', '从左到右穿过风暴的风速（km/h）', 'Wind in km/h, from left to right through the storm')), 9, 'middle', 'var(--text)', 700); g.line(20, 146, 320, 146, 'stroke:var(--text)'); [['rand', 55], ['wand', 120], ['auge', 170], ['wand', 220], ['rand', 285]].forEach(([o, x]) => { const v = ORTE[o][0], k = !s.hide && s.seen.includes('o:' + o); if (k) { g.rect(x - 16, 146 - v * 0.5, 32, v * 0.5, 'fill:' + (o === s.ort ? COL.red : COL.blue)); g.tx(x, 142 - v * 0.5, v, 9, 'middle', 'var(--text)', 700); } else g.tx(x, 136, '?', 13); g.tx(x, 160, T({ rand: L3('außen', '外围', 'outside'), wand: L3('Wand', '眼墙', 'wall'), auge: L3('Auge', '眼', 'eye') }[o]), 9, 'middle', 'var(--text)', o === s.ort ? 700 : 500); }); return; }
    const mo = s.teil === 'motor', A = g.axes(mo ? { x0: 22.5, x1: 31.5, y0: 0, y1: 260, xs: [23, 25, 27, 29, 31], ys: [0, 50, 100, 150, 200, 250], xl: '', l: 36, t: 28, b: 146 } : { x0: 0, x1: 48, y0: 0, y1: 220, xs: [0, 12, 24, 36, 48], ys: [0, 50, 100, 150, 200], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('stärkster Wind in km/h', '最大风速（km/h）', 'strongest wind in km/h')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(mo ? L3('Meer in °C', '海水（°C）', 'sea in °C') : L3('Stunden über Land', '登陆后（小时）', 'hours over land')), 9, 'end'); if (s.hide) return;
    const p = mo ? 't:' : 'l:', f = mo ? windT : windL, x = mo ? s.grad : s.std; s.seen.filter(a => a.startsWith(p)).forEach(a => A.dot(+a.slice(2), f(+a.slice(2)), COL.blue, 3)); A.dot(x, f(x), COL.red, 5);
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.9 }, o)), W = wuerfel, R = 0.8, Y = 0.1, land = s.teil === 'land', st = s.hide ? (s.teil === 'bau' ? 1 : 0) : s.teil === 'bau' ? 1 : s.teil === 'motor' ? windT(s.grad) / 240 : windL(s.std) / 200;
    const warm = s.teil === 'motor' ? (s.hide ? 0.3 : (s.grad - 23) / 8) : 0.42, wf = warm < 0.5 ? new THREE.Color(0x2f78bd).lerp(new THREE.Color(0x43b3a5), warm * 2) : new THREE.Color(0x43b3a5).lerp(new THREE.Color(0xe8934a), warm * 2 - 1); k.cyl(R + 0.06, 0.1, m(land ? 0x2f78bd : wf, { roughness: 0.35 }), 0, 0.05, 0, 72); if (land) { const q = k.add(new THREE.CylinderGeometry(R + 0.062, R + 0.062, 0.106, 72, 1, false, 0.12, Math.PI * 1.5), m(0x86ad5e), 0, 0.053, 0); q.receiveShadow = true; }
    const dr = s.teil === 'bau' && s.halb === 'sued' && !s.hide ? -1 : 1, offen = !land && s.teil === 'bau', col = c => m(c, { transparent: true, opacity: 0.93 });
    if (st < 0.1) { for (let i = 0; i < 6; i++) { const a = i * 1.1 + 0.3, r = 0.25 + 0.4 * W(i); for (let j = 0; j < 5; j++) { const o = k.ball(0.05 + 0.03 * W(i * 5 + j), col(0xe8edf2), r * Math.cos(a) + 0.09 * (W(j + i * 7) - 0.5), 0.34 + 0.13 * W(j + i), r * Math.sin(a) + 0.09 * (W(j + i * 9) - 0.5)); o.castShadow = false; } } return null; }
    const N = Math.round(1500 * (0.35 + 0.65 * st)), im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.027, 7, 5), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), N), P = []; im.frustumCulled = false; const c = new THREE.Color();
    for (let i = 0; i < N; i++) { const wand = i < N * 0.3, t = W(i), a0 = W(i + 1000) * Math.PI * 2, arm = i % 3; let r, y, a; if (wand) { r = 0.135 + 0.05 * W(i + 50); y = 0.13 + 0.3 * t; r += 0.09 * Math.max(0, t - 0.55); a = a0; } else { const f = i % 6 === 0; r = f ? 0.2 + 0.2 * t : 0.19 + (0.33 + 0.24 * st) * t ** 0.9; a = dr * (Math.log(r / 0.13) * 2.3) + arm * 2.094 + (0.6 - 0.25 * t) * (W(i + 77) + W(i + 177) - 1); y = f ? 0.42 - 0.08 * t : 0.18 + 0.2 * W(i + 31) * (1 - 0.6 * t); if (f) a = a0; } P.push([r, a, y, 0.55 + 0.75 * W(i + 200)]); c.setScalar(Math.min(1, 0.66 + 0.85 * y)); im.setColorAt(i, c); } k.dyn.add(im);
    if (!s.hide && s.teil === 'bau') { const r = { rand: 0.62, wand: 0.19, auge: 0 }[s.ort]; k.rod(V(r, 0.1, 0.0), V(r, 0.62, 0.0), 0.005, 0xc0392b); k.ball(0.022, 0xc0392b, r, 0.63, 0); k.label(V(r, 0.64, 0), T(ORTE[s.ort][1])); }
    if (land) k.label(V(0.5, 0.12, 0.5), T(L3('Land', '陆地', 'land'))); const re = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0022, 0.0022, 0.03, 5), m(0x2f6fae), Math.round(110 * st)); re.frustumCulled = false; k.dyn.add(re); return { im, P, dr, st, offen: offen && !s.hide, re };
  },
  frame(s, dt, r) { if (!r.im) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(); r.P.forEach(([d, a, y, g], i) => { const v = 0.55 * r.st, b = a - r.dr * uhr * v, x = d * Math.cos(b), z = d * Math.sin(b); let q = g; if (r.offen && z > 0.02 && Math.abs(x) < 0.8) q = 0; O.position.set(x, y, z); O.scale.set(q * 1.25, q * 0.8, q * 1.25); O.updateMatrix(); r.im.setMatrixAt(i, O.matrix); }); r.im.instanceMatrix.needsUpdate = true; O.scale.setScalar(1); for (let i = 0; i < r.re.count; i++) { const a = wuerfel(i) * 6.283, d = i % 2 ? 0.12 + 0.07 * wuerfel(i + 5) : 0.25 + 0.35 * wuerfel(i + 5); O.position.set(d * Math.cos(a), 0.3 - 0.2 * ((uhr * 1.1 + wuerfel(i + 9)) % 1), d * Math.sin(a)); O.updateMatrix(); r.re.setMatrixAt(i, O.matrix); } r.re.instanceMatrix.needsUpdate = true; }
};
window.Sims = window.Sims || {};
window.Sims.hurrikan3d = makeSim({ modell });
