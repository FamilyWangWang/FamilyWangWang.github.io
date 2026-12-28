/* Eye – lesson Y-B08, built on mathe/idee/sims/kit3d.js (ES module). Lens optics and glasses are in physics O-B07.
   key teil: 'pupille' (iris and brightness) | 'fleck' (blind spot)
   pupille: licht 0…4; diameter 8, 6, 4, 3, 2 mm; light let in ~ d²      seen 'p:<licht>'
   fleck:   winkel 0…30° step 5 to the side of the point the left eye looks at (left eye, star to the left; +z in the scene); the image of 15° falls on the optic nerve and vanishes; beide = both eyes open      seen 'f:<winkel>:<0|1>'
   Registers window.Sims.auge3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, rad = a => a * Math.PI / 180;
export const PD = [8, 6, 4, 3, 2], weg = (a, b) => a === 15 && !b, menge = l => (PD[l] / 2) ** 2;
const LI = [L3('Nacht', '夜晚', 'night'), L3('Kerze', '烛光', 'candle'), L3('Zimmer', '室内', 'room'), L3('bedeckter Tag', '阴天', 'cloudy day'), L3('Sonne', '阳光', 'sunshine')];
const modell = {
  cam: [V(-0.2, 0.85, 1.62), V(-0.08, 0.43, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'pupille', licht: 2, winkel: 0, beide: false },
  ctl: {
    licht: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(LI[v]), label: L3('Helligkeit', '亮度', 'Brightness'), vis: w('pupille') },
    winkel: { t: 'sl', min: 0, max: 30, step: 5, fmt: v => v + '°', label: L3('Stern seitlich vom Blickpunkt', '星星偏离注视点', 'Star to the side of the point you look at'), vis: w('fleck') },
    beide: { t: 'tog', label: L3('beide Augen offen', '两只眼睛都睁开', 'both eyes open'), vis: w('fleck') }
  },
  see: s => (s.hide ? [] : s.teil === 'pupille' ? ['p:' + s.licht] : [`f:${s.winkel}:${s.beide ? 1 : 0}`]),
  ro: s => (s.teil === 'pupille' ? fill(L3('Pupille {d} mm weit: {m}-mal so viel Licht wie bei 2 mm', '瞳孔直径 {d} mm：进光量是 2 mm 时的 {m} 倍', 'pupil {d} mm wide: {m} times as much light as at 2 mm'), { d: PD[s.licht], m: nz(menge(s.licht), 2) }) : T(weg(s.winkel, s.beide) ? L3('Der Stern ist verschwunden!', '星星不见了！', 'The star has vanished!') : L3('Der Stern ist zu sehen.', '能看见星星。', 'The star can be seen.'))),
  draw(s, g) {
    if (s.teil === 'pupille') { g.tx(170, 16, T(L3('Das Auge von vorn', '从正面看眼睛', 'The eye from the front')), 9.5, 'middle', 'var(--text)', 700); const d = s.hide ? 0 : PD[s.licht]; g.dot(170, 94, '#f4f1ea', 66); g.dot(170, 94, '#5b8fb0', 44); if (d) g.dot(170, 94, '#111', d * 3.67); else g.tx(170, 100, '?', 20, 'middle', '#fff', 700); g.tx(170, 174, d ? d + ' mm' : '?', 10, 'middle', 'var(--text)', 700); return; }
    g.tx(170, 16, T(L3('Was das Auge sieht', '眼睛看到的画面', 'What the eye sees')), 9.5, 'middle', 'var(--text)', 700); g.rect(20, 28, 300, 110, 'fill:#f7f5ee;stroke:var(--line)'); g.line(272, 83, 288, 83, 'stroke:#222;stroke-width:3'); g.line(280, 75, 280, 91, 'stroke:#222;stroke-width:3'); g.tx(280, 112, T(L3('Blickpunkt', '注视点', 'look here')), 8.5, 'middle', '#444', 600); if (!s.hide && !weg(s.winkel, s.beide)) { const x = 280 - s.winkel * 8, P = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, a = -Math.PI / 2 + i * Math.PI / 5; P.push([x + r * Math.cos(a), 83 + r * Math.sin(a)]); } g.poly(P, 'fill:' + COL.red); } if (s.hide) g.tx(140, 90, '?', 18, 'middle', COL.red, 700); [0, 10, 20, 30].forEach(a => g.tx(280 - a * 8, 152, a + '°', 8.5));
  },
  build(s, k) {
    const C = V(0.18, 0.46, 0), R = 0.34, h = s.hide, half = (r, m) => { const o = k.add(new THREE.SphereGeometry(r, 48, 32, Math.PI, Math.PI), m, C.x, C.y, C.z); return o; };
    const lf = s.teil === 'pupille' ? s.licht : 2; half(R, k.mat(0xf4f1ea, { side: THREE.DoubleSide, roughness: 0.5 })); half(R - 0.012, k.mat(0xa8452f, { side: THREE.DoubleSide, roughness: 0.8 })); half(R - 0.022, k.mat(0xf0b07a, { side: THREE.DoubleSide, roughness: 0.7 }));
    const ho = k.add(new THREE.SphereGeometry(0.17, 32, 24), k.glass(0xbfe0f2, 0.35), C.x - 0.235, C.y, 0); ho.scale.x = 0.95;
    const d = h ? 0 : PD[lf], rp = (d || 4) * 0.014, ri = 0.155, xi = C.x - 0.27; const ir = k.add(new THREE.RingGeometry(rp, ri, 48, 1), k.mat(0x4f8fb5, { side: THREE.DoubleSide, roughness: 0.6 }), xi, C.y, 0); ir.rotation.y = Math.PI / 2; const li = k.add(new THREE.SphereGeometry(0.115, 32, 24), k.glass(0xe8f4fb, 0.75), xi + 0.065, C.y, 0); li.scale.x = 0.5;
    const an = rad(15), hi = a => V(C.x + (R - 0.03) * Math.cos(a), C.y, -(R - 0.03) * Math.sin(a)), nv = hi(an); k.tube([nv, V(C.x + R + 0.07, C.y - 0.01, nv.z - 0.03), V(C.x + R + 0.24, C.y - 0.04, nv.z - 0.1), V(C.x + R + 0.4, C.y - 0.06, nv.z - 0.15)], 0.036, 0xe9cf7a); k.ball(0.036, 0xfff0b0, nv.x, nv.y, nv.z); const gf = hi(0); k.ball(0.02, 0x8a3a1f, gf.x, gf.y, gf.z + 0.004);
    k.label(V(xi, C.y + 0.16, 0), T(L3('Iris', '虹膜', 'iris'))); k.label(V(C.x + R + 0.3, C.y - 0.02, nv.z - 0.1), T(L3('Sehnerv', '视神经', 'optic nerve'))); k.label(V(C.x + 0.08, C.y + R - 0.02, 0), T(L3('Netzhaut', '视网膜', 'retina'))); if (s.teil === 'fleck') k.label(V(gf.x, gf.y - 0.1, 0.03), T(L3('Gelber Fleck', '黄斑', 'yellow spot')));
    if (s.teil === 'pupille') { const n = h ? 0 : [3, 5, 9, 14, 22][lf]; for (let i = 0; i < n; i++) { const a = i * 2.4, r = 0.15 * Math.sqrt((i + 0.5) / n), y = C.y + Math.cos(a) * r, z = Math.sin(a) * r, du = r < rp; k.rod(V(-0.85, y, z), V(xi - 0.004, y, z), 0.0035, k.glass(0xf2c02e, 0.85)); if (du) k.rod(V(xi, y, z), V(gf.x, gf.y, 0.002), 0.003, k.glass(0xf2c02e, 0.7)); } return null; }
    const kn = V(xi + 0.065, C.y, 0), X = -0.8, ziel = a => V(X, C.y, Math.tan(rad(a)) * (kn.x - X)); k.box(0.012, 0.32, 0.95, 0xf7f5ee, X - 0.02, C.y, 0.18); k.box(0.012, 0.012, 0.07, 0x222222, X - 0.008, C.y, 0); k.box(0.012, 0.07, 0.012, 0x222222, X - 0.008, C.y, 0); k.rod(ziel(0), gf, 0.0035, 0x555555);
    if (!h) { const st = ziel(s.winkel), b = hi(rad(s.winkel)), v = weg(s.winkel, s.beide), sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.018 : 0.042, a = Math.PI / 2 + i * Math.PI / 5; i ? sh.lineTo(r * Math.cos(a), r * Math.sin(a)) : sh.moveTo(r * Math.cos(a), r * Math.sin(a)); } const e = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.01, bevelEnabled: false }), k.mat(0xc0392b), st.x - 0.012, st.y, st.z); e.rotation.y = Math.PI / 2; k.rod(st, b, 0.0045, v ? 0x999999 : 0xc0392b); k.ball(0.016, v ? 0x777777 : 0xc0392b, b.x, b.y, b.z); }
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.auge3d = makeSim({ modell });
