/* Differential – lesson TM-C01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'kurve' (axle on a bend: radius 4…20 m, weg 0…90°, achse 'starr' | 'diff') | 'getriebe' (cage 10 turns/s, links 0…20 turns/s) | 'eis' (left wheel on ice: gas 0…100 %, sperre)
   seen 'k:<achse>:<radius>' at 90° · 'g:<links>' · 'e:<offen|zu>' at full throttle      numbers from technik/shared/mechanik.js
   Registers window.Sims.diff3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { SPUR, EIS, kurve, rechts, antrieb } from '../../shared/mechanik.js';
import { gruppe, hinein, zahnrad, kegelrad } from '../../shared/teile.js';
const an = s => antrieb(s.gas, s.sperre), tempo = s => { if (s.teil === 'getriebe') return s.hide ? [0, 0, 0] : [s.links, 10, rechts(s.links)]; const a = an(s); return s.hide || !s.gas ? [0, 0, 0] : a.faehrt ? [5, 5, 5] : a.dreht ? [s.gas / 5, s.gas / 10, 0] : [0, 0, 0]; };
const modell = {
  cam: [V(0.35, 1.0, 1.95), V(0, 0.26, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'kurve', radius: 6, weg: 0, achse: 'starr', links: 10, gas: 0, sperre: false },
  ctl: {
    achse: { t: 'seg', label: L3('Achse', '车轴', 'Axle'), opts: [['starr', L3('starr', '刚性', 'rigid')], ['diff', L3('mit Differential', '带差速器', 'with differential')]], vis: s => s.teil === 'kurve', on: s => { s.weg = 0; } },
    radius: { t: 'sl', min: 4, max: 20, step: 2, fmt: v => `${v} m`, label: L3('Kurvenradius', '弯道半径', 'Radius of the bend'), vis: s => s.teil === 'kurve' },
    weg: { t: 'sl', min: 0, max: 90, step: 5, fmt: v => `${v}°`, label: L3('Durch die Kurve fahren', '驶过弯道', 'Drive round the bend'), vis: s => s.teil === 'kurve' },
    links: { t: 'sl', min: 0, max: 20, step: 1, fmt: v => fill(L3('{v} pro s', '每秒 {v} 圈', '{v} per s'), { v }), label: L3('Linkes Rad, Umdrehungen', '左轮转速', 'Left wheel, turns'), vis: s => s.teil === 'getriebe' },
    sperre: { t: 'tog', label: L3('Differentialsperre', '差速锁', 'Differential lock'), vis: s => s.teil === 'eis', on: s => { s.gas = 0; } },
    gas: { t: 'sl', min: 0, max: 100, step: 10, fmt: v => `${v} %`, label: L3('Gas', '油门', 'Throttle'), vis: s => s.teil === 'eis' }
  },
  see: s => (s.hide ? [] : s.teil === 'kurve' ? (s.weg === 90 ? [`k:${s.achse}:${s.radius}`] : []) : s.teil === 'getriebe' ? ['g:' + s.links] : s.gas === 100 ? ['e:' + (s.sperre ? 'zu' : 'offen')] : []),
  ro(s) {
    if (s.teil === 'kurve') { const w = kurve(s.radius, s.weg), d = w.aussen - w.innen; return fill(L3('Innen {i} m, außen {a} m', '内侧 {i} m，外侧 {a} m', 'Inside {i} m, outside {a} m'), { i: nz(w.innen, 1), a: nz(w.aussen, 1) }) + (s.weg ? ' · ' + (s.achse === 'starr' ? fill(L3('ein Reifen rutscht {d} m', '有一只轮胎打滑 {d} m', 'one tyre slips {d} m'), { d: nz(d, 2) }) : T(L3('beide Räder rollen', '两只轮子都在滚动', 'both wheels roll'))) : ''); }
    if (s.teil === 'getriebe') return fill(L3('Links {l}, Korb 10, rechts {r} Umdrehungen pro Sekunde', '左 {l}，差速器壳 10，右 {r}（圈/秒）', 'Left {l}, cage 10, right {r} turns per second'), { l: s.links, r: rechts(s.links) });
    const a = an(s); return !s.gas ? T(L3('Das Auto steht. Links ist Eis.', '车停着，左轮下面是冰。', 'The car is standing. There is ice on the left.')) : T(a.faehrt ? L3('Das Auto fährt los.', '车开动了。', 'The car sets off.') : a.dreht ? L3('Das linke Rad dreht durch, das Auto steht.', '左轮空转，车不动。', 'The left wheel spins, the car stands still.') : L3('Zu wenig Kraft, das Auto steht.', '力量不够，车不动。', 'Too little force, the car stands still.'));
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'kurve') { const w = kurve(s.radius, s.weg), mx = kurve(20, 90).aussen, L = [[L3('inneres Rad', '内侧轮', 'inner wheel'), w.innen, COL.blue], [L3('äußeres Rad', '外侧轮', 'outer wheel'), w.aussen, COL.gold]]; L.forEach(([n, v, c], i) => { const y = 34 + i * 48; g.tx(14, y, T(n), 10, 'start', 'var(--text)', 700); g.rect(14, y + 7, v / mx * 250, 15, `fill:${c}`); g.tx(20 + v / mx * 250, y + 19, `${nz(v, 2)} m`, 10, 'start', 'var(--text)', 700); }); g.tx(14, 146, fill(L3('Unterschied: {d} m', '相差：{d} m', 'Difference: {d} m'), { d: nz(w.aussen - w.innen, 2) }), 12, 'start', COL.red, 700); return; }
    if (s.teil === 'getriebe') { const a = g.axes({ x0: 0, x1: 4, y0: 0, y1: 20, xs: [], ys: [0, 5, 10, 15, 20], xl: '', yl: T(L3('Umdrehungen pro Sekunde', '每秒圈数', 'turns per second')), l: 34, t: 12, b: 150 }); [[s.links, COL.blue, L3('links', '左', 'left')], [10, COL.grey, L3('Korb', '壳', 'cage')], [rechts(s.links), COL.gold, L3('rechts', '右', 'right')]].forEach(([v, c, n], i) => { const x = a.X(0.5 + i * 1.2); g.rect(x, a.Y(v), 44, a.Y(0) - a.Y(v), `fill:${c}`); g.tx(x + 22, a.Y(v) - 4 < 10 ? 22 : a.Y(v) - 4, v, 10, 'middle', 'var(--text)', 700); g.tx(x + 22, 163, T(n), 10, 'middle', 'var(--text)', 700); }); return; }
    const a = an(s), y = [30, 76]; [[L3('links auf Eis', '左轮（冰面）', 'left on ice'), a.eis, COL.blue], [L3('rechts auf Asphalt', '右轮（柏油路）', 'right on asphalt'), a.strasse, COL.gold]].forEach(([n, v, c], i) => { g.tx(14, y[i], T(n), 10, 'start', 'var(--text)', 700); g.rect(14, y[i] + 7, v / 1600 * 230, 15, `fill:${c}`); g.tx(20 + v / 1600 * 230, y[i] + 19, `${nz(v, 0)} Nm`, 10, 'start', 'var(--text)', 700); }); g.tx(14, 132, fill(L3('zusammen {s} Nm, nötig {n} Nm', '合计 {s} Nm，需要 {n} Nm', 'together {s} Nm, needed {n} Nm'), { s: nz(a.eis + a.strasse, 0), n: EIS.noetig }), 12, 'start', a.faehrt ? '#3a9a68' : COL.red, 700);
  },
  build(s, k) {
    if (s.teil === 'kurve') {
      const u = 1.35 / 21, c = V(-0.72, 0, 0.55), w = s.weg * Math.PI / 180, P = (r, a, h) => V(c.x + r * u * Math.cos(a), h, c.z - r * u * Math.sin(a)); k.box(1.75, 0.03, 1.6, 0x74836a, 0.02, 0.0, -0.08); const st = new THREE.RingGeometry((s.radius - 1.9) * u, (s.radius + 1.9) * u, 60, 1, 0, Math.PI / 2), o = k.add(st, 0x4a5158, c.x, 0.017, c.z); o.rotation.x = -Math.PI / 2;
      const n = s.hide ? 0 : w, bahn = (r, m) => { if (n > 0.05) k.tube([...Array(31).keys()].map(i => P(r, n * i / 30, 0.024)), 0.007, m); }; bahn(s.radius - SPUR / 2, 0x3f8fe0); bahn(s.radius + SPUR / 2, 0xf0b429); const rad = [-1, 1].map(e => P(s.radius + e * SPUR / 2, n, 0.055)), t = V(-Math.sin(n), 0, -Math.cos(n)), q = V(Math.cos(n), 0, -Math.sin(n)); k.rod(rad[0], rad[1], 0.008, 0xd5dbe0); rad.forEach((p, i) => { k.rod(p.clone().addScaledVector(q, -0.014), p.clone().addScaledVector(q, 0.014), 0.036, i ? 0xf0b429 : 0x3f8fe0); }); const m = rad[0].clone().add(rad[1]).multiplyScalar(0.5), kar = k.box(0.075, 0.05, 0.2, 0xb8372a, m.x + t.x * 0.06, 0.1, m.z + t.z * 0.06); kar.rotation.y = n; if (s.achse === 'diff') k.ball(0.022, 0x2e8a6e, m.x, 0.055, m.z);
      const d = kurve(s.radius, s.weg); if (n > 0.3) { k.label(P(s.radius - SPUR / 2 - 1.2, n * 0.5, 0.05), `${nz(d.innen, 1)} m`); k.label(P(s.radius + SPUR / 2 + 1.0, n * 0.5, 0.05), `${nz(d.aussen, 1)} m`); } return null;
    }
    const y = 0.42, eis = s.teil === 'eis', steel = 0xa8b2bc; k.box(1.7, 0.02, 0.7, 0x5b6670, 0, 0.005, 0); if (eis) { k.box(0.42, 0.012, 0.6, 0xbfe6f7, -0.62, 0.022, 0); k.box(0.42, 0.012, 0.6, 0x34393e, 0.62, 0.022, 0); }
    const rad = e => { const g = gruppe(k, e * 0.62, y, 0), a = k.rod(V(-0.05, 0, 0), V(0.05, 0, 0), eis ? 0.385 : 0.3, 0x24282c), f = k.rod(V(-0.056, 0, 0), V(0.056, 0, 0), eis ? 0.24 : 0.19, 0xc7ced5), sp = [0, 1, 2, 3, 4].map(i => { const w = i * Math.PI * 0.4; return k.rod(V(e * 0.062, 0, 0), V(e * 0.062, 0.18 * Math.cos(w), 0.18 * Math.sin(w)), 0.016, i ? 0x5c666f : 0xd23b2a); }); hinein(g, a, f, sp); return g; };
    const L = rad(-1), R = rad(1), welle = e => { const g = gruppe(k, 0, y, 0), kr = kegelrad(k, { r: 0.135, z: 16, b: 0.07, m: e < 0 ? 0x3f8fe0 : 0xf0b429 }), h = new THREE.Group(); h.add(kr); h.position.x = e * 0.125; if (e > 0) h.rotation.y = Math.PI; g.add(h); hinein(g, k.rod(V(e * 0.12, 0, 0), V(e * 0.58, 0, 0), 0.026, steel)); return g; }, wl = welle(-1), wr = welle(1);
    const korb = gruppe(k, 0, y, 0), pl = [1, -1].map(e => { const g = new THREE.Group(), kr = kegelrad(k, { r: 0.115, z: 12, b: 0.06, m: 0x2e8a6e }), h = new THREE.Group(); h.add(kr); h.rotation.z = -Math.PI / 2; h.position.y = 0.128; g.add(h); const q = new THREE.Group(); q.rotation.x = e > 0 ? 0 : Math.PI; q.add(g); korb.add(q); return g; }); hinein(korb, k.rod(V(0, -0.22, 0), V(0, 0.22, 0), 0.014, 0x30363c)); [-1, 1].forEach(e => hinein(korb, k.box(0.36, 0.022, 0.1, 0xb8862b, 0, e * 0.225, 0)));
    const tk = zahnrad(k, { r: 0.27, z: 36, b: 0.035, m: 0xb8862b, loch: 0.17 }); tk.rotation.y = Math.PI / 2; tk.position.set(0.2, 0, 0); korb.add(tk); const an2 = gruppe(k, 0.2 - 0.02, y, 0.36), kg = kegelrad(k, { r: 0.075, z: 10, b: 0.05, m: steel }); kg.rotation.y = Math.PI / 2; an2.add(kg); hinein(an2, k.rod(V(0, 0, 0), V(0, 0, 0.26), 0.022, steel));
    const v = tempo(s); if (s.sperre && eis) k.box(0.05, 0.09, 0.09, 0xd23b2a, 0.32, y, 0); if (s.hide) k.label(V(0, 0.86, 0), '?'); else if (!eis) { k.label(V(-0.62, 0.78, 0), `${s.links}`); k.label(V(0.62, 0.78, 0), `${rechts(s.links)}`); k.label(V(0, 0.74, 0), '10'); } return { L, R, wl, wr, korb, pl, an2, v };
  },
  frame(s, dt, r) {
    if (!r.korb) return; const f = Math.min(dt, 0.05) * 0.5, [l, c, q] = r.v; r.L.rotation.x += l * f; r.wl.rotation.x += l * f; r.R.rotation.x += q * f; r.wr.rotation.x += q * f; r.korb.rotation.x += c * f; r.an2.rotation.z += c * f * 3.6; r.pl.forEach((p, i) => { p.rotation.y += (i ? 1 : 1) * (l - c) * f * 1.33; });
  }
};
window.Sims = window.Sims || {};
window.Sims.diff3d = makeSim({ modell });
