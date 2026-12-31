/* Cooling coffee – lesson W-C16, built on mathe/idee/sims/kit3d.js (ES module).
   model: Newton's law of cooling, room 20 °C, 200 g of coffee at 80 °C with time constant 40 min; 50 g of milk at 5 °C; mixture 250 g with the same loss → 50 min.
   keys teil 'kurve' | 'milch' (w 'erst' | 'spaet') | 'gefaess' (g 'offen' | 'schaum' | 'deckel' | 'teller', time constants 40 / 60 / 75 / 15 min); t 0…60 min, step 4
   seen 't:<t>' · 'w:<w>:<t>' · 'g:<g>:<t>'. Registers window.Sims.kaffee3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, misch } from '../../../shared/labor3.js';
const U = 20, A = 80, TAU = { offen: 40, schaum: 60, deckel: 75, teller: 15 }, ab = (a, tau, t) => U + (a - U) * Math.exp(-t / tau), mix = x => (200 * x + 50 * 5) / 250, erst = t => ab(mix(A), 50, t), schwarz = t => ab(A, 40, t), spaet = t => mix(schwarz(t));
const tem = s => (s.teil === 'milch' ? (s.w === 'erst' ? erst(s.t) : spaet(s.t)) : ab(A, s.teil === 'gefaess' ? TAU[s.g] : 40, s.t)), w = x => s => s.teil === x;
const W = { erst: L3('Milch sofort hinein', '马上加奶', 'milk in at once'), spaet: L3('Milch erst am Ende', '最后才加奶', 'milk only at the end') };
const G = { offen: L3('offene Tasse', '敞口杯', 'open cup'), schaum: L3('mit Schaumhaube', '盖一层奶泡', 'with a layer of foam'), deckel: L3('mit Deckel', '盖盖子', 'with a lid'), teller: L3('flache Schale', '浅盘', 'flat bowl') }, GC = { offen: COL.red, schaum: COL.gold, deckel: COL.green, teller: COL.blue };
const lathe = (k, p, m, x = 0, y = 0, z = 0) => k.add(new THREE.LatheGeometry(p.map(([a, b]) => new THREE.Vector2(a, b)), 44), m, x, y, z);
const modell = {
  cam: [V(0.45, 1.15, 1.9), V(0.03, 0.34, 0)], schem: L3('Abkühlungskurve (Modell)', '冷却曲线（模型）', 'Cooling curve (model)'), init: { teil: 'kurve', w: 'erst', g: 'offen', t: 0 },
  ctl: { w: { t: 'seg', label: L3('Wann kommt die Milch dazu?', '什么时候加奶？', 'When is the milk added?'), opts: Object.entries(W), vis: w('milch') }, g: { t: 'seg', many: true, label: L3('Gefäß', '容器', 'Vessel'), opts: Object.entries(G), vis: w('gefaess') }, t: { t: 'sl', min: 0, max: 60, step: 4, fmt: v => nz(v) + ' min', label: L3('Zeit bis zum Trinken', '到喝的时候过了多久', 'Time until drinking') } },
  see: s => (s.hide ? [] : [s.teil === 'kurve' ? 't:' + s.t : s.teil === 'milch' ? 'w:' + s.w + ':' + s.t : 'g:' + s.g + ':' + s.t]),
  ro: s => fill(L3('{n}, nach {t} min: {x} °C. Zimmer: 20 °C.', '{n}，{t} min 后：{x} °C。室温 20 °C。', '{n}, after {t} min: {x} °C. Room: 20 °C.'), { n: T(s.teil === 'milch' ? W[s.w] : s.teil === 'gefaess' ? G[s.g] : L3('Schwarzer Kaffee', '黑咖啡', 'Black coffee')), t: s.t, x: nz(tem(s), 1) }),
  draw(s, g) {
    const a = g.axes({ x0: 0, x1: 63, y0: 0, y1: 90, xs: [0, 20, 40, 60], ys: [0, 20, 40, 60, 80], xl: 'min', yl: '°C' }); a.seg(0, U, 63, U, 'stroke:' + COL.grey + ';stroke-width:1.4;stroke-dasharray:5 3'); a.txt(62, U, T(L3('Zimmer', '室温', 'room')), COL.grey, 10, 'end', 0, 13); if (s.hide) return;
    if (s.teil === 'kurve') { a.fn(t => ab(A, 40, t), COL.red, 2.4, 0, Math.max(0.5, s.t)); a.dot(s.t, tem(s), COL.red, 5.5); return; }
    if (s.teil === 'gefaess') { Object.keys(G).forEach((h, i) => { const da = s.seen.some(x => x.startsWith('g:' + h)), nun = h === s.g; if (!da && !nun) return; a.fn(t => ab(A, TAU[h], t), GC[h], nun ? 2.6 : 1.4, 0, 62); g.tx(326, 20 + i * 13, T(G[h]), 10, 'end', GC[h], 700); }); a.dot(s.t, tem(s), GC[s.g], 5.5); return; }
    const beide = ['erst', 'spaet'].every(q => s.seen.some(x => x.startsWith('w:' + q))); if (s.w === 'erst' || beide) { a.fn(erst, COL.gold, s.w === 'erst' ? 2.6 : 1.4, 0, Math.max(0.5, s.t)); a.dot(s.t, erst(s.t), COL.gold, s.w === 'erst' ? 5.5 : 3.5); g.tx(326, 20, T(W.erst), 10, 'end', COL.gold, 700); }
    if (s.w === 'spaet' || beide) { a.fn(schwarz, COL.red, s.w === 'spaet' ? 2.6 : 1.4, 0, Math.max(0.5, s.t)); a.seg(s.t, schwarz(s.t), s.t, spaet(s.t), 'stroke:' + COL.red + ';stroke-width:1.6;stroke-dasharray:3 2'); a.dot(s.t, spaet(s.t), COL.red, s.w === 'spaet' ? 5.5 : 3.5); g.tx(326, 33, T(W.spaet), 10, 'end', COL.red, 700); }
  },
  build(s, k) {
    tisch(k, 1.7, 1.0); const q = s.hide ? A : tem(s), g = s.teil === 'gefaess' ? s.g : 'offen', flach = g === 'teller', milch = s.teil === 'milch' && !s.hide, braun = milch ? 0xb98a5e : 0x3a2114, WEISS = 0xf4f1ea, keramik = k.mat(WEISS, { side: THREE.DoubleSide, roughness: 0.35 });
    const voll = milch ? 0.36 : 0.3, oben = flach ? 0.14 : voll + 0.02;
    if (flach) { lathe(k, [[0.001, 0.02], [0.2, 0.02], [0.4, 0.09], [0.47, 0.17]], keramik); k.cyl(0.43, 0.006, k.mat(braun, { roughness: 0.2 }), 0, 0.135, 0, 44); }
    else { lathe(k, [[0.001, 0.02], [0.15, 0.02], [0.19, 0.06], [0.215, 0.24], [0.225, 0.44]], keramik); const h = k.add(new THREE.TorusGeometry(0.095, 0.022, 12, 28), keramik, 0.255, 0.25, 0); h.renderOrder = 0; k.cyl(0.21, 0.008, k.mat(braun, { roughness: 0.2 }), 0, voll + 0.02, 0, 44); }
    if (g === 'schaum') { lathe(k, [[0.001, 0.43], [0.12, 0.425], [0.19, 0.4], [0.212, 0.36], [0.212, 0.33]], k.mat(0xfffaf0, { roughness: 1, side: THREE.DoubleSide })); [[0.05, 0.06], [-0.08, 0.02], [0.02, -0.09], [-0.03, 0.12], [0.11, -0.04]].forEach(([x, z]) => k.ball(0.028, k.mat(0xfff6e4, { roughness: 1 }), x, 0.42, z)); }
    if (g === 'deckel') { k.cyl(0.235, 0.025, 0x6b4a2f, 0, 0.455, 0, 44); k.ball(0.035, 0x6b4a2f, 0, 0.49, 0); }
    if (g !== 'deckel') { const n = Math.round(Math.max(0, q - 24) / 7 * (g === 'schaum' ? 0.4 : 1)); for (let i = 0; i < n; i++) { const a = i * 2.4, r = (flach ? 0.3 : 0.12) * Math.sqrt((i + 0.5) / 9), o = k.ball(0.028 + 0.006 * (i % 3), k.glass(0xffffff, 0.35), Math.cos(a) * r, (g === 'schaum' ? 0.5 : oben + 0.12) + (i % 4) * 0.07, Math.sin(a) * r); o.scale.y = 1.8; } }
    k.rod(V(-0.13, oben - 0.02, 0), V(-0.29, oben + 0.4, 0), 0.012, k.glass(0xeaf2f5, 0.8)); const l = Math.min(1, q / 90); k.rod(V(-0.13, oben - 0.02, 0), V(-0.13 - 0.16 * l, oben - 0.02 + 0.42 * l, 0.004), 0.009, 0xc0392b); k.label(V(-0.42, oben + 0.36, 0), s.hide ? '? °C' : nz(q, 1) + ' °C');
    if (s.teil === 'milch') { const x = 0.58, leer = milch; lathe(k, [[0.001, 0.01], [0.085, 0.01], [0.095, 0.08], [0.07, 0.17], [0.085, 0.22]], k.mat(0xbfd3de, { side: THREE.DoubleSide }), x, 0, 0.12); if (!leer) k.cyl(0.075, 0.006, 0xffffff, x, 0.15, 0.12, 30); k.label(V(x, 0.26, 0.12), T(leer ? L3('Milch ist drin', '奶已倒入', 'milk is in') : L3('Milch 5 °C', '牛奶 5 °C', 'milk 5 °C'))); }
  }
};
window.Sims = window.Sims || {};
window.Sims.kaffee3d = makeSim({ modell });
