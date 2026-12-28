/* Ocean currents – lesson D-C02, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'karte' (North Atlantic: wind, gyre, drifting bottle) | 'becken' (tank: water of another temperature and salt content flows in) | 'schnitt' (section equator – north)
   karte:   zeit 0…28 months; four currents with rounded typical speeds 90, 15, 12, 20 km per day, 15 800 km in 27.4 months        seen 'k:28'
            flag orte = Nain and Glasgow (both about 56° north); while hidden only the winds are drawn
   becken:  temp 0…30 °C step 2, salz 31…39 g per kg; the tank holds water of 10 °C and 35 g/kg; density: EOS-80 at the surface
            seen 'b:warm' (at least 20 °C and it sinks), 'b:kalt' (at most 2 °C and it floats)
   schnitt: nothing to set; temperature profile of the tropical Atlantic (rounded typical values); hidden: no currents, no profile
   Heights are strongly exaggerated. Registers window.Sims.ozean3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { block, wuerfel } from '../../shared/relief.js';
export const rho = (t, s) => 999.842594 + 6.793952e-2 * t - 9.09529e-3 * t ** 2 + 1.001685e-4 * t ** 3 - 1.120083e-6 * t ** 4 + 6.536332e-9 * t ** 5
  + s * (0.824493 - 4.0899e-3 * t + 7.6438e-5 * t ** 2 - 8.2467e-7 * t ** 3 + 5.3875e-9 * t ** 4) + s ** 1.5 * (-5.72466e-3 + 1.0227e-4 * t - 1.6546e-6 * t ** 2) + 4.8314e-4 * s ** 2;
export const STROM = [[3200, 90], [2900, 15], [3600, 12], [6100, 20]];
const NAME = [L3('Golfstrom', '湾流', 'Gulf Stream'), L3('Nordatlantikstrom', '北大西洋暖流', 'North Atlantic Current'), L3('Kanarenstrom', '加那利寒流', 'Canary Current'), L3('Nordäquatorialstrom', '北赤道暖流', 'North Equatorial Current')];
const ART = [L3('warm', '暖', 'warm'), L3('warm', '暖', 'warm'), L3('kühl', '凉', 'cool'), L3('warm', '暖', 'warm')], FARBE = [0xd8432b, 0xe58a3c, 0x2f6fc0, 0xd8432b];
const ENDE = []; STROM.reduce((a, [km, v]) => (ENDE.push(a + km / v / 30.4), a + km / v / 30.4), 0);
/* loop of the gyre (degrees east, north); the currents end at the points 4, 7, 12 and back at 0 */
const RING = [[-79.3, 27.5], [-78.5, 31], [-74, 35.5], [-65, 38.5], [-50, 41], [-38, 44], [-25, 46], [-15, 44], [-12.5, 38], [-13, 33], [-17, 28], [-20.5, 21], [-26, 15.5], [-38, 13], [-50, 14], [-60, 17], [-68, 21], [-75, 25], [-79.3, 27.5]], ECK = [0, 4, 7, 12, 18];
const LAND = [
  [[-100, 65], [-64, 65], [-64, 60], [-56, 53], [-60, 50], [-66, 50], [-60, 46.5], [-66, 44], [-70, 42.5], [-74, 40.5], [-76, 35], [-81, 31.5], [-80.3, 26], [-82, 27.5], [-84, 30], [-90, 29.5], [-97, 27], [-97, 21], [-91, 18.5], [-87, 21.5], [-88, 16], [-83, 15], [-83, 10], [-79, 9], [-76, 10.5], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-80, 0], [-78, 7], [-85, 10], [-92, 14.5], [-100, 17]],
  [[-59, 47.7], [-53, 47], [-54, 50], [-57, 51]], [[-85, 22], [-77, 20], [-74.2, 20.2], [-80, 23]], [[-74, 18.4], [-69, 18.4], [-70, 19.8], [-73, 20]], [[-53, 65], [-48, 61], [-43, 60], [-40, 65]], [[-24, 64], [-19, 63.4], [-14, 65], [-22, 65]],
  [[10, 65], [5, 62], [5, 59], [7, 58], [10, 59]], [[10, 57.5], [8, 57], [8.5, 54], [4, 52], [2, 51], [-2, 49.5], [-4.7, 48.4], [-1.2, 46], [-1.5, 43.5], [-9, 43.3], [-9.2, 38.7], [-9, 37], [-6, 36.5], [-5.2, 36.2], [-1, 37], [0, 39], [3, 42], [5, 43.3], [8.5, 44.3], [10, 44]],
  [[10, 37], [0, 36], [-5.5, 35.5], [-9.5, 31], [-13, 27.5], [-17, 21], [-17.5, 15], [-13, 9], [-8, 4.5], [-1, 5], [9, 4.5], [10, 0.5]], [[-5.5, 50], [1.5, 51.2], [1.5, 52.8], [-1.5, 55], [-2, 57.5], [-4, 58.6], [-6, 57], [-3, 54], [-5, 52]], [[-10, 52], [-6, 52.2], [-6, 54.5], [-8, 55.3], [-10, 54]]];
const MS = 0.0186, P2 = ([x, y]) => [(x + 45) * 0.82 * MS, -(y - 32.5) * MS], W3 = (p, h) => { const q = P2(p); return V(q[0], h, q[1]); };
const BOGEN = ECK.slice(1).map((e, i) => new THREE.CatmullRomCurve3(RING.slice(Math.max(0, ECK[i] - 1), Math.min(19, e + 2)).map(p => W3(p, 0.066))));
/** position after m months: current i and share u of its length, point on the curve */
function ort(m) { const z = Math.min(m, ENDE[3] - 1e-6), i = ENDE.findIndex(e => z < e), a = i ? ENDE[i - 1] : 0, u = (z - a) / (ENDE[i] - a), n = Math.min(19, ECK[i + 1] + 2) - Math.max(0, ECK[i] - 1) - 1, v = ECK[i] ? 1 : 0; return { i, u, p: BOGEN[i].getPoint((v + u * (ECK[i + 1] - ECK[i])) / n) }; }
export const km = m => { let s = 0, z = m; for (const [L, v] of STROM) { const d = Math.min(L, Math.max(0, z) * 30.4 * v); s += d; z -= L / v / 30.4; } return Math.round(s / 100) * 100; };
const PROFIL = [[0, 27], [50, 26], [100, 22], [200, 15], [500, 8], [1000, 5], [2000, 3.5], [3000, 2.7], [4000, 2]], tief = x => { const i = Math.max(1, PROFIL.findIndex(p => p[0] >= x)), [a, b] = PROFIL[i - 1], [c, d] = PROFIL[i]; return b + (d - b) * (x - a) / (c - a); };
const FT = [[0, 0x2454b0], [10, 0x4f9fd0], [20, 0xe59a45], [30, 0xd23a26]], farbe = t => { const i = Math.min(3, Math.max(1, FT.findIndex(f => f[0] >= t))); return new THREE.Color(FT[i - 1][1]).lerp(new THREE.Color(FT[i][1]), Math.min(1, Math.max(0, (t - FT[i - 1][0]) / 10))); };
const RT = rho(10, 35), delta = s => rho(s.temp, s.salz) - RT, lage = s => (delta(s) > 0.2 ? 1 : delta(s) < -0.2 ? -1 : 0), ist = x => s => s.teil === x;
let uhr = 0;
const modell = {
  cam: [V(0.3, 1.35, 2.05), V(0, 0.4, 0)], schem: L3('Übersicht', '概览', 'Overview'), flags: ['orte'],
  init: { teil: 'karte', zeit: 0, temp: 20, salz: 35 },
  ctl: {
    zeit: { t: 'sl', min: 0, max: 28, step: 1, fmt: v => fill(v === 1 ? L3('{v} Monat', '{v} 个月', '{v} month') : L3('{v} Monate', '{v} 个月', '{v} months'), { v }), label: L3('Zeit', '时间', 'Time'), vis: ist('karte') },
    temp: { t: 'sl', min: 0, max: 30, step: 2, fmt: v => v + ' °C', label: L3('Temperatur des Zuflusses', '流入水的温度', 'Temperature of the inflow'), vis: ist('becken') },
    salz: { t: 'sl', min: 31, max: 39, step: 1, fmt: v => v + ' g/kg', label: L3('Salzgehalt des Zuflusses', '流入水的含盐量', 'Salt content of the inflow'), vis: ist('becken') }
  },
  see: s => (s.hide ? [] : s.teil === 'karte' ? (s.zeit === 28 ? ['k:28'] : []) : s.teil === 'becken' ? [...(s.temp >= 20 && lage(s) > 0 ? ['b:warm'] : []), ...(s.temp <= 2 && lage(s) < 0 ? ['b:kalt'] : [])] : []),
  ro(s) {
    if (s.teil === 'karte') return s.orte ? '' : s.zeit === 28 ? fill(L3('nach 28 Monaten wieder vor Florida · {k} km', '28 个月后又回到佛罗里达附近 · {k} km', 'back off Florida after 28 months · {k} km'), { k: sg(15800) }) : fill(L3('{s} · bisher {k} km', '{s} · 累计 {k} km', '{s} · so far {k} km'), { s: T(NAME[ort(s.zeit).i]), k: sg(km(s.zeit)) });
    if (s.teil === 'becken') return fill([L3('Der Zufluss ist leichter: Er schwimmt oben', '流入的水更轻：浮在上面', 'The inflow is lighter: it floats on top'), L3('Fast gleich schwer: Der Zufluss mischt sich', '几乎一样重：流入的水混合开来', 'Almost equally heavy: the inflow mixes'), L3('Der Zufluss ist schwerer: Er sinkt zum Boden', '流入的水更重：沉到底部', 'The inflow is heavier: it sinks to the bottom')][lage(s) + 1], {});
    return T(L3('Oben warm nach Norden, in der Tiefe kalt zurück nach Süden', '上层温暖，向北流；深处寒冷，向南回流', 'Warm at the top towards the north, cold at depth back to the south'));
  },
  draw(s, g) {
    if (s.teil === 'becken') {
      const X = r => 24 + (r - 1018) / 14 * 292; g.tx(170, 20, T(L3('Masse von 1 m³ Meerwasser in kg', '1 m³ 海水的质量（kg）', 'Mass of 1 m³ of sea water in kg')), 10, 'middle', 'var(--text)', 700); g.line(24, 100, 316, 100, 'stroke:var(--text);stroke-width:1.4');
      for (let r = 1018; r <= 1032; r += 2) { g.line(X(r), 96, X(r), 104, 'stroke:var(--text);stroke-width:1'); g.tx(X(r), 116, sg(r), 8); }
      g.line(X(RT), 60, X(RT), 100, `stroke:${COL.grey};stroke-width:2`); g.tx(X(RT), 54, T(L3('Becken: 10 °C, 35 g/kg', '水箱：10 °C，35 g/kg', 'tank: 10 °C, 35 g/kg')), 8.5, 'middle', 'var(--text)', 600);
      const r = rho(s.temp, s.salz), c = '#' + farbe(s.temp).getHexString(); g.line(X(r), 100, X(r), 140, `stroke:${c};stroke-width:2.4`); g.dot(X(r), 100, c, 5); g.tx(Math.min(270, Math.max(70, X(r))), 152, fill(L3('Zufluss: {r} kg', '流入水：{r} kg', 'inflow: {r} kg'), { r: sg(r, 1) }), 9, 'middle', 'var(--text)', 700);
      g.tx(24, 172, T(L3('← leichter', '← 更轻', '← lighter')), 8.5, 'start'); g.tx(316, 172, T(L3('schwerer →', '更重 →', 'heavier →')), 8.5, 'end'); return;
    }
    if (s.teil === 'schnitt') {
      const A = g.axes({ x0: 0, x1: 4000, y0: 0, y1: 30, xs: [0, 1000, 2000, 3000, 4000], ys: [0, 10, 20, 30], xl: '', t: 26, b: 150 }); g.tx(180, 14, T(L3('Temperatur in °C, Atlantik in den Tropen', '热带大西洋的水温（°C）', 'Temperature in °C, Atlantic in the tropics')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 175, T(L3('Tiefe in m', '深度（m）', 'depth in m')), 9, 'end');
      A.dot(0, 27, COL.red, 4.5); A.txt(0, 27, '27 °C', COL.red, 9, 'start', 8, 0); if (!s.hide) { A.fn(tief, COL.blue, 2.4, 0, 4000); A.dot(4000, 2, COL.blue, 4.5); A.txt(4000, 2, '2 °C', COL.blue, 9, 'end', -2, -8); } return;
    }
    if (s.orte) {
      [L3('Ort', '地点', 'Place'), L3('Breite', '纬度', 'Latitude'), L3('Januar im Mittel', '一月平均气温', 'January average')].forEach((h, i) => g.tx([14, 150, 224][i], 34, T(h), 9.5, 'start', 'var(--text)', 700));
      [[L3('Nain, Kanada', '内恩，加拿大', 'Nain, Canada'), L3('unter −15 °C', '低于 −15 °C', 'below −15 °C')], [L3('Glasgow, Schottland', '格拉斯哥，苏格兰', 'Glasgow, Scotland'), L3('etwa 4 °C', '约 4 °C', 'about 4 °C')]].forEach(([o, t], i) => { const y = 78 + i * 42; g.line(10, y - 24, 330, y - 24, 'stroke:var(--line);stroke-width:1'); g.tx(14, y, T(o), 9.5, 'start', 'var(--text)', 600); g.tx(150, y, T(L3('etwa 56° N', '约北纬 56°', 'about 56° N')), 9.5, 'start'); g.tx(224, y, s.hide ? '?' : T(t), 10, 'start', s.hide ? 'var(--muted)' : i ? COL.red : COL.blue, 700); }); return;
    }
    const X = [14, 158, 224, 292]; [L3('Strömung', '洋流', 'Current'), L3('Strecke', '路程', 'Distance'), L3('km pro Tag', '每天 km', 'km per day'), L3('Wasser', '水温', 'Water')].forEach((h, i) => g.tx(X[i], 22, T(h), 9, 'start', 'var(--text)', 700));
    STROM.forEach(([L, v], i) => { const y = 54 + i * 34, k = !s.hide && (s.seen.includes('k:28') || s.zeit >= ENDE[i]); g.line(8, y - 20, 332, y - 20, 'stroke:var(--line);stroke-width:1'); if (!s.hide && s.zeit < 28 && ort(s.zeit).i === i) g.rect(8, y - 18, 324, 30, 'fill:var(--line);opacity:.5'); g.tx(X[0], y, s.hide ? '?' : T(NAME[i]), 9, 'start', 'var(--text)', 600); g.tx(X[1], y, k ? sg(L) + ' km' : '?', 9, 'start'); g.tx(X[2], y, k ? String(v) : '?', 9, 'start'); g.tx(X[3], y, k ? T(ART[i]) : '?', 9, 'start', k ? (i === 2 ? COL.blue : COL.red) : 'var(--muted)', 600); });
  },
  build: (s, k) => ({ karte, becken, schnitt }[s.teil](s, k)),
  frame(s, dt, r) { uhr += Math.min(dt, 0.1); r.tick(uhr); }
};
const punkte = (k, n, r, c = 0xffffff) => { const q = new THREE.InstancedMesh(new THREE.SphereGeometry(r, 10, 8), k.mat(c, { roughness: 0.5 }), n); q.frustumCulled = false; k.dyn.add(q); return q; };
const setz = (im, i, p, c, f = 1) => { const O = setz.o = setz.o || new THREE.Object3D(); O.position.copy(p); O.scale.setScalar(f); O.updateMatrix(); im.setMatrixAt(i, O.matrix); im.setColorAt(i, c); }, fertig = im => { im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; };
function karte(s, k) {
  const m = c => k.mat(c, { roughness: 0.8 }), lauf = !s.hide || s.orte; k.box(1.69, 0.05, 1.22, m(0x3a78b5), 0, 0.025, 0);
  LAND.forEach(Q => { const sh = new THREE.Shape(); Q.map(P2).forEach((p, i) => (i ? sh.lineTo(p[0], -p[1]) : sh.moveTo(p[0], -p[1]))); sh.closePath(); const o = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: false }), m(0xa9b878), 0, 0.05, 0); o.rotation.x = -Math.PI / 2; });
  if (!s.orte) { [-62, -42, -24].forEach(x => { k.arrow(W3([x + 6, 9], 0.15), W3([x - 6, 7], 0.15), 0.009, 0xf4f1e8); k.arrow(W3([x - 6, 50], 0.15), W3([x + 6, 51], 0.15), 0.009, 0xf4f1e8); }); }
  let im = null; const N = 84, C = FARBE.map(c => new THREE.Color(c));
  if (lauf) {
    BOGEN.forEach((b, i) => { const a = i ? ENDE[i - 1] : 0, L = []; for (let j = 0; j <= 24; j++) { const p = ort(a + (ENDE[i] - a) * Math.min(0.9999, j / 24)).p; L.push(V(p.x, 0.056, p.z)); } k.tube(L, 0.007, m(FARBE[i])); });
    k.arrow(W3([-20, 49], 0.066), W3([1, 63], 0.066), 0.008, FARBE[1]); k.arrow(W3([-55, 59], 0.066), W3([-49, 46], 0.066), 0.008, FARBE[2]); im = punkte(k, N, 0.011);
  }
  if (!s.hide && !s.orte) { const p = ort(s.zeit).p, F = new THREE.Group(); [[0.02, 0.075, 0.0375], [0.009, 0.035, 0.09]].forEach(([r, h, y]) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 18), m(0x2e8a4e)); o.position.y = y; o.castShadow = true; F.add(o); }); const kk = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.018, 14), m(0xc79a5b)); kk.position.y = 0.114; F.add(kk); F.position.set(p.x, 0.062, p.z); F.rotation.z = 0.35; k.dyn.add(F); }
  const O1 = [-61.7, 56.5], O2 = [-4.3, 55.9]; if (s.orte) [O1, O2].forEach(o => { const p = W3(o, 0); k.cyl(0.005, 0.1, 0x3a3f44, p.x, 0.13, p.z); k.ball(0.02, 0xc0392b, p.x, 0.19, p.z); });
  const G = new THREE.Group(); G.add(...k.dyn.children.slice()); k.dyn.add(G); G.rotation.x = 0.55; G.position.set(0, 0.42, 0); G.updateMatrixWorld(true); k.box(0.5, 0.32, 0.05, 0x8b969c, 0, 0.16, -0.14); const lab = (p, h, t) => k.label(W3(p, h).applyMatrix4(G.matrix), T(t));
  lab([-94, 40], 0.09, L3('Nordamerika', '北美洲', 'North America')); lab([-1, 22], 0.09, L3('Afrika', '非洲', 'Africa')); if (!s.orte) { lab([-42, 53], 0.15, L3('Westwind', '西风', 'westerly wind')); lab([-42, 5], 0.15, L3('Passatwind', '信风', 'trade wind')); if (!s.hide) lab([-66, 34], 0.07, NAME[0]); } else { lab(O1, 0.2, L3('Nain', '内恩', 'Nain')); lab(O2, 0.2, L3('Glasgow', '格拉斯哥', 'Glasgow')); }
  return { tick(u) { if (!im) return; for (let i = 0; i < N; i++) { const q = ort((u * 0.9 + i / N * ENDE[3]) % ENDE[3]); setz(im, i, q.p, C[q.i]); } fertig(im); } };
}
function becken(s, k) {
  const W = 0.75, D = 0.2, H = 0.52, Y = 0.06, l = lage(s), c = farbe(s.temp), hex = c.getHex(), t0 = uhr; k.box(1.7, 0.05, 0.6, 0x8b969c, 0, 0.025, 0); k.box(2 * W, H, 2 * D, k.glass(0x4f9fd0, 0.3), 0, Y + H / 2, 0);
  const gl = k.glass(0xdfe9ee, 0.22); k.box(2 * W + 0.03, H + 0.08, 0.012, gl, 0, Y + H / 2 + 0.04, -D - 0.008); k.box(2 * W + 0.03, H + 0.08, 0.012, gl, 0, Y + H / 2 + 0.04, D + 0.008); [-1, 1].forEach(q => k.box(0.012, H + 0.08, 2 * D + 0.03, gl, q * (W + 0.008), Y + H / 2 + 0.04, 0));
  k.box(0.24, 0.16, 0.24, m0(k, hex), -0.6, Y + H + 0.24, 0); k.box(0.26, 0.012, 0.26, 0x6a737a, -0.6, Y + H + 0.155, 0); k.cyl(0.022, 0.13, 0x6a737a, -0.6, Y + H + 0.09, 0);
  const S = l ? k.box(2 * W - 0.004, 1, 2 * D + 0.002, k.glass(hex, 0.72), 0, 0, 0) : null, N = 170, im = punkte(k, N, 0.011), top = Y + H; if (S) S.renderOrder = 2;
  k.label(V(-0.4, top + 0.26, 0.1), T(L3('Zufluss', '流入的水', 'inflow'))); k.label(V(0.35, Y + H * 0.5, D), T(L3('Becken: 10 °C, 35 g/kg', '水箱：10 °C，35 g/kg', 'tank: 10 °C, 35 g/kg')));
  return { tick(u) {
    const f = Math.min(1, (u - t0) / 7), d = 0.02 + 0.1 * f; if (S) { S.scale.y = d; S.position.y = l > 0 ? Y + d / 2 + 0.002 : top - d / 2; }
    for (let i = 0; i < N; i++) { const v = (u * 0.16 + i / N) % 1, a = wuerfel(i), b = wuerfel(i + 400) - 0.5, p = V(0, 0, b * 2 * (D - 0.03));
      if (v < 0.12) p.set(-0.6 + 0.02 * b, top + 0.03 - v * 0.6, 0.02 * (a - 0.5)); else { const w = (v - 0.12) / 0.88, ein = Math.min(1, w / 0.3), aus = Math.max(0, (w - 0.22) / 0.78); p.z *= Math.min(1, ein + 0.2 * a); p.x = -0.6 + 0.08 * b * ein + 0.18 * ein * (l > 0 ? 1 : 0.3) + (W + 0.38) * aus * (0.6 + 0.4 * a);
        const ziel = l > 0 ? Y + 0.015 + a * d * 0.8 : l < 0 ? top - 0.012 - a * d * 0.8 : Y + 0.03 + a * (H - 0.06); p.y = (top - 0.04) + (ziel - top + 0.04) * (ein * ein * (3 - 2 * ein)); }
      p.x = Math.min(W - 0.02, p.x); setz(im, i, p, c); } fertig(im); } };
}
const m0 = (k, c) => k.mat(c, { roughness: 0.35 });
function schnitt(s, k) {
  const m = c => k.mat(c, { roughness: 0.85 }), Z = 0.28, W = 0.85, SP = 0.72, boden = x => 0.12 + 0.03 * Math.sin(x * 9) + 0.02 * Math.sin(x * 23 + 1) + 0.6 * Math.max(0, (x - 0.66) / 0.19) ** 1.4; block(k, x => Math.min(boden(x), 0.8), () => 0, -W, W, -Z, Z, m(0x9a7f5e), 140);
  const un = x => SP - (s.hide ? 0 : 0.13 * Math.min(1, Math.max(0, (0.5 - x) / 1.0)) ** 0.8), e = 0.829; block(k, un, x => Math.min(boden(x), un(x)), -W, e, -Z, Z - 0.004, k.glass(s.hide ? 0x3f86c9 : 0x2a5fb4, 0.55), 140); if (!s.hide) block(k, () => SP, un, -W, 0.5, -Z, Z - 0.004, k.glass(0xe07038, 0.55), 80);
  k.box(0.03, 0.035, 2 * Z, m(0xf4f7fa), 0.835, 0.81, 0); const px = -0.62; k.rod(V(px, SP + 0.03, Z + 0.01), V(px, 0.17, Z + 0.01), 0.004, 0x2b2f33); k.ball(0.022, m(0xd23a26), px, SP, Z + 0.012); k.ball(0.022, m(s.hide ? 0x8b969c : 0x2454b0), px, 0.17, Z + 0.012);
  k.label(V(px, SP + 0.04, Z), T(L3('Oberfläche: 27 °C', '海面：27 °C', 'surface: 27 °C'))); k.label(V(px + 0.02, 0.15, Z), T(s.hide ? L3('4000 m tief: ?', '4000 m 深：?', '4000 m down: ?') : L3('4000 m tief: 2 °C', '4000 m 深：2 °C', '4000 m down: 2 °C'))); k.label(V(-0.8, SP + 0.12, -Z), T(L3('Äquator', '赤道', 'equator'))); k.label(V(0.74, 0.86, 0), T(L3('Nordmeer', '北方海域', 'northern seas')));
  if (s.hide) return null; k.arrow(V(-0.3, SP + 0.06, Z), V(0.1, SP + 0.06, Z), 0.01, 0xd23a26); k.arrow(V(0.56, SP - 0.08, Z + 0.02), V(0.56, 0.36, Z + 0.02), 0.01, 0x2454b0); k.arrow(V(0.2, 0.3, Z + 0.02), V(-0.2, 0.3, Z + 0.02), 0.01, 0x2454b0); k.label(V(0.2, 0.33, Z), T(L3('kaltes Tiefenwasser', '寒冷的深层水', 'cold deep water')));
  const N = 150, im = punkte(k, N, 0.01), Q = [], bahn = new THREE.CatmullRomCurve3([[-0.83, 0.68], [-0.3, 0.69], [0.2, 0.7], [0.5, 0.69], [0.6, 0.6], [0.61, 0.42], [0.5, 0.26], [0.2, 0.23], [-0.3, 0.23], [-0.83, 0.24]].map(p => V(p[0], p[1], 0))); for (let i = 0; i <= 200; i++) Q.push(bahn.getPointAt(i / 200)); const F = Q.map((p, i) => farbe(i > 90 ? 2 : Math.max(2, 27 - 25 * Math.max(0, (p.x + 0.5) / 1.05))));
  return { tick(u) { for (let i = 0; i < N; i++) { const v = (u * 0.035 + i / N) % 1, j = Math.floor(v * 200), p = Q[j].clone().lerp(Q[j + 1], v * 200 - j); p.y += (wuerfel(i) - 0.5) * 0.06; p.z = (wuerfel(i + 77) - 0.5) * 2 * (Z - 0.02); p.y = Math.min(SP - 0.01, p.y); setz(im, i, p, F[j]); } fertig(im); } };
}
window.Sims = window.Sims || {};
window.Sims.ozean3d = makeSim({ modell });
