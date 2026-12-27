/* Breathing – lesson Y-B01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'glocke' (bell-jar model) | 'zug' (breaths per minute, depth, dead space)
   glocke: z membrane pulled down 0…5 cm (100 mL per cm) · loch hole in the jar · bild 'modell'|'koerper'
           seen 'z:<z>:<loch 0|1>', 'k:0' / 'k:5' (body view)
   zug:    v volume of one breath in L · f breaths per minute · of each breath 0.15 L stay in the airways (dead space)
           seen '<v>x<f>'
   Registers window.Sims.atmung3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const TOT = 0.15, frisch = (v, f) => Math.max(0, v - TOT) * f;
const luft = s => (s.loch ? 0 : s.z * 100);
let phase = 0;

function lunge(k, grp, x, sc, mat) { // one lung lobe: egg shape, pointed at the top
  const geo = new THREE.SphereGeometry(1, 40, 28), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i), q = 1 - 0.32 * Math.max(0, y) - (y < -0.55 ? 0.25 * (-0.55 - y) : 0), X = P.getX(i); P.setXYZ(i, X * q * (X * Math.sign(x) < 0 ? 0.62 : 1), Math.max(-0.82, y), P.getZ(i) * q); }
  geo.computeVertexNormals(); const o = new THREE.Mesh(geo, mat); o.position.set(x, 0, 0); o.castShadow = true; grp.add(o); return o;
}
/** chest: ribs, windpipe, two lungs, diaphragm; pose(a) with a = 0 (breathed out) … 1 (deep breath in) */
function brust(k) {
  const g = new THREE.Group(); k.dyn.add(g);
  const luftr = k.mat(0xe7e2d2), kn = () => k.mat(0xefe6cf, { roughness: 0.7, transparent: true, opacity: 0.75 });
  const mesh = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.26, 18), luftr, 0, 0.99, 0); for (let i = 0; i < 6; i++) { const r = mesh(new THREE.TorusGeometry(0.029, 0.006, 8, 24), k.mat(0xc9c0a6), 0, 0.89 + i * 0.04, 0); r.rotation.x = Math.PI / 2; }
  [-1, 1].forEach(a => { const o = mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.17, 14), luftr, a * 0.055, 0.82, 0); o.rotation.z = a * 0.85; });
  const ribs = []; for (let i = 0; i < 7; i++) { const w = 0.27 + 0.05 * Math.sin((i + 1) / 8 * 3), r = mesh(new THREE.TorusGeometry(w, 0.012, 8, 60, Math.PI * 1.5), kn(), 0, 0.92 - i * 0.085, 0); r.rotation.set(Math.PI / 2 + 0.16, 0, Math.PI * 0.75); r.scale.y = 0.7; ribs.push(r); }
  mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.74, 14), k.mat(0xefe6cf), 0, 0.64, -0.2);
  const lm = k.mat(0xe59a94, { roughness: 0.7 }), L = [lunge(k, g, -0.15, 1, lm), lunge(k, g, 0.15, 1, lm.clone())];
  const dg = new THREE.SphereGeometry(1, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), D = mesh(dg, k.mat(0xa8382f, { side: THREE.DoubleSide, roughness: 0.6 }), 0, 0.3, 0);
  const pose = a => {
    const top = 0.17 - 0.115 * a; D.scale.set(0.29 + 0.012 * a, top, 0.2 + 0.012 * a);
    const yt = 0.9, yb = 0.3 + top * 0.8, h = (yt - yb) / 1.82, w = 0.138 + 0.014 * a; L.forEach(o => { o.scale.set(w, h, w * 1.1); o.position.y = yb + 0.82 * h; });
    ribs.forEach(r => { r.scale.x = 1 + 0.05 * a; r.scale.y = 0.7 + 0.06 * a; r.rotation.x = Math.PI / 2 + 0.16 - 0.1 * a; });
  };
  return { pose };
}
function glocke(s, k) {
  const y0 = 0.42, H = 0.56, R = 0.3, rot = k.mat(0xc0392b, { side: THREE.DoubleSide, roughness: 0.6 });
  // stand
  k.box(0.7, 0.03, 0.5, 0x59636b, 0, 0.015, 0); [-1, 1].forEach(a => k.rod(V(a * 0.33, 0.03, 0), V(a * 0.33, y0 + 0.02, 0), 0.012, 0x7d858c)); const ring = k.add(new THREE.TorusGeometry(R + 0.012, 0.014, 10, 60), k.mat(0x7d858c), 0, y0, 0); ring.rotation.x = Math.PI / 2;
  const pr = [[R, 0], [R, H * 0.6], [R * 0.93, H * 0.78], [R * 0.7, H * 0.93], [R * 0.3, H], [0.05, H + 0.015], [0.05, H + 0.07]].map(p => new THREE.Vector2(p[0], p[1]));
  const jar = k.add(new THREE.LatheGeometry(new THREE.SplineCurve(pr).getPoints(40), 60), k.glass(0xbfdfee, 0.22), 0, y0, 0); jar.renderOrder = 4;
  k.cyl(0.055, 0.06, 0x7a4a2c, 0, y0 + H + 0.055, 0);
  // Y tube
  const gl = () => k.mat(0x9fc3d6, { transparent: true, opacity: 0.75 }); k.rod(V(0, y0 + H + 0.2, 0), V(0, y0 + 0.44, 0), 0.016, gl()); [-1, 1].forEach(a => k.rod(V(0, y0 + 0.44, 0), V(a * 0.115, y0 + 0.36, 0), 0.014, gl()));
  // balloons: 60 mL at rest, each takes half of the air
  const q = Math.cbrt((60 + luft(s) / 2) / 60) * 0.062; [-1, 1].forEach(a => { const b = k.add(new THREE.SphereGeometry(1, 36, 24), k.mat(0xe88a84, { roughness: 0.35, transparent: true, opacity: 0.9 }), a * 0.125, y0 + 0.355 - q * 1.2, 0); b.scale.set(q, q * 1.25, q); });
  // rubber membrane
  const d = s.z * 0.032, mp = []; for (let i = 0; i <= 24; i++) { const x = i / 24; mp.push(new THREE.Vector2(Math.max(0.0005, x * R), -d * (1 - x * x) ** 0.8)); } k.add(new THREE.LatheGeometry(mp, 60), rot, 0, y0, 0);
  k.rod(V(0, y0 - d, 0), V(0, y0 - d - 0.07, 0), 0.008, 0x333333); k.ball(0.024, k.mat(0x333333), 0, y0 - d - 0.09, 0);
  if (s.loch) { const h = k.add(new THREE.TorusGeometry(0.03, 0.009, 10, 30), k.mat(0xc0392b), R * 0.72, y0 + 0.24, R * 0.72); h.rotation.y = Math.PI / 4; if (s.z && !s.hide) k.arrow(V(R * 0.72 + 0.17, y0 + 0.24, R * 0.72 + 0.17), V(R * 0.72 + 0.01, y0 + 0.24, R * 0.72 + 0.01), 0.01, k.mat(0x2f7fc4)); }
  if (s.z && !s.loch && !s.hide) k.arrow(V(0.07, y0 + H + 0.27, 0), V(0.07, y0 + H + 0.1, 0), 0.01, k.mat(0x2f7fc4));
  if (!s.hide) { k.label(V(-0.17, y0 + 0.24, 0.05), T(L3('Ballons', '气球', 'balloons'))); k.label(V(R * 0.6, y0 - d * 0.6, R * 0.5), T(L3('Gummihaut', '橡皮膜', 'rubber sheet'))); if (s.loch) k.label(V(R * 0.72, y0 + 0.28, R * 0.72), T(L3('Loch', '小孔', 'hole'))); }
}
function draw(s, g) {
  if (s.teil === 'glocke') {
    const A = g.axes({ x0: 0, x1: 5, y0: 0, y1: 550, xs: [1, 2, 3, 4, 5], ys: [0, 100, 200, 300, 400, 500], xl: '', yl: 'mL' });
    g.tx(326, 158, T(L3('Gummihaut gezogen (cm)', '橡皮膜下拉（cm）', 'rubber sheet pulled (cm)')), 8.5, 'end', 'var(--muted)'); g.tx(180, 20, T(L3('Luft, die in die Ballons strömt', '流入气球的空气', 'air flowing into the balloons')), 9.5, 'middle', 'var(--text)', 700);
    if (s.hide) return; const zeig = [0, 1].filter(l => l === +s.loch || s.seen.some(x => /^z:[1-5]/.test(x) && x.endsWith(':' + l)));
    if (zeig.includes(0)) A.fn(x => 100 * x, COL.blue, 2, 0, 5, s.loch ? '4 3' : ''); if (zeig.includes(1)) A.fn(() => 3, COL.red, 2, 0, 5, s.loch ? '' : '4 3'); A.dot(s.z, Math.max(3, luft(s)), s.loch ? COL.red : COL.blue, 5); return;
  }
  const A = g.axes({ x0: 0, x1: 15, y0: 0, y1: 3.2, l: 30, r: 216, xs: [0, 5, 10, 15], ys: [0, 1, 2, 3], xl: '', yl: 'L' }); g.tx(216, 158, T(L3('Zeit in s', '时间（s）', 'time in s')), 8.5, 'end', 'var(--muted)');
  A.fn(t => s.v * (1 - Math.cos(2 * Math.PI * s.f / 60 * t)) / 2, COL.blue, 2);
  if (s.hide) return; const ges = s.v * s.f, fr = frisch(s.v, s.f), hy = 118 / Math.max(10, ges), X = 246;
  g.rect(X, 150 - ges * hy, 30, (ges - fr) * hy, 'fill:#b9b3a2'); g.rect(X, 150 - fr * hy, 30, fr * hy, 'fill:' + COL.green); g.line(X - 6, 150, X + 90, 150, 'stroke:var(--text);stroke-width:1');
  g.tx(X + 15, 144 - ges * hy, nz(ges, 1) + ' L', 9.5, 'middle', 'var(--text)', 700); g.tx(X + 36, 150 - fr * hy / 2 + 3, nz(fr, 1) + ' L', 10, 'start', COL.green, 700); g.tx(X + 15, 163, T(L3('pro Minute', '每分钟', 'per minute')), 8.5, 'middle', 'var(--muted)');
}
const zug = s => s.teil === 'zug';
const modell = {
  cam: [V(0.48, 1.04, 2.1), V(0, 0.64, 0)], schem: L3('Messung', '测量', 'Measurement'),
  init: { teil: 'glocke', z: 0, loch: false, bild: 'modell', v: 0.5, f: 12 },
  ctl: {
    bild: { t: 'seg', label: L3('Ansicht', '视图', 'View'), opts: [['modell', L3('Modell', '模型', 'model')], ['koerper', L3('Körper', '身体', 'body')]], vis: s => !zug(s) },
    z: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => v + ' cm', label: L3('Gummihaut herunterziehen', '向下拉橡皮膜', 'Pull the rubber sheet down'), vis: s => !zug(s) },
    loch: { t: 'tog', label: L3('Loch in der Glocke', '玻璃罩上有小孔', 'Hole in the jar'), vis: s => !zug(s) && s.bild === 'modell' },
    v: { t: 'sl', min: 0.25, max: 3, step: 0.25, fmt: v => nz(v) + ' L', label: L3('Luft pro Atemzug', '每次呼吸的空气', 'Air per breath'), vis: zug },
    f: { t: 'sl', min: 10, max: 40, step: 2, fmt: v => v + ' / min', label: L3('Atemzüge pro Minute', '每分钟呼吸次数', 'Breaths per minute'), vis: zug }
  },
  see: s => (s.hide ? [] : zug(s) ? [s.v + 'x' + s.f] : s.bild === 'koerper' ? ['k:' + s.z] : [`z:${s.z}:${+s.loch}`]),
  ro: s => {
    if (zug(s)) return fill(L3('{v} L × {f} = {g} L pro Minute · davon {x} L frisch in den Lungenbläschen', '{v} L × {f} = 每分钟 {g} L · 其中 {x} L 新鲜空气到达肺泡', '{v} L × {f} = {g} L per minute · of this {x} L fresh in the alveoli'), { v: nz(s.v), f: s.f, g: nz(s.v * s.f, 2), x: nz(frisch(s.v, s.f), 2) });
    if (s.bild === 'koerper') return T(s.z === 0 ? L3('Zwerchfell entspannt und gewölbt · ausgeatmet', '膈肌放松、向上拱起 · 已呼气', 'diaphragm relaxed and domed · breathed out') : s.z < 5 ? L3('Zwerchfell spannt sich an und wird flacher · Luft strömt ein', '膈肌收缩、变平 · 空气流入', 'diaphragm tightens and flattens · air flows in') : L3('Zwerchfell angespannt und flach · eingeatmet', '膈肌收紧、变平 · 已吸气', 'diaphragm tight and flat · breathed in'));
    return fill(L3('Raum in der Glocke: +{a} mL · Luft in den Ballons: +{b} mL', '罩内空间：+{a} mL · 气球中的空气：+{b} mL', 'space in the jar: +{a} mL · air in the balloons: +{b} mL'), { a: s.z * 100, b: luft(s) }) + (s.loch && s.z ? ' · ' + T(L3('die Luft kommt durch das Loch', '空气从小孔进来', 'the air comes in through the hole')) : '');
  },
  draw,
  build(s, k) {
    if (!zug(s) && s.bild === 'modell') { glocke(s, k); return null; }
    k.cyl(0.42, 0.03, 0x59636b, 0, 0.015, 0, 48); k.rod(V(0, 0.03, -0.2), V(0, 0.3, -0.2), 0.016, 0x7d858c);
    const b = brust(k); b.pose(zug(s) ? 0 : s.z / 5);
    if (!s.hide) { k.label(V(0.17, 0.74, 0.1), T(L3('Lunge', '肺', 'lung'))); k.label(V(0.2, 0.31, 0.12), T(L3('Zwerchfell', '膈肌', 'diaphragm'))); k.label(V(0, 1.08, 0), T(L3('Luftröhre', '气管', 'windpipe'))); }
    return b;
  },
  frame(s, dt, b) { if (!zug(s)) return; phase = (phase + dt * s.f / 60) % 1; b.pose(Math.pow(s.v / 3, 0.6) * (1 - Math.cos(2 * Math.PI * phase)) / 2); }
};
window.Sims = window.Sims || {};
window.Sims.atmung3d = makeSim({ modell });
