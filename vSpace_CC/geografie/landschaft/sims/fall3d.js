/* Waterfall – lesson D-B13, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'zyklus' (p 0 … 4 phase) | 'gestein' (b 'schicht' | 'gleich', j 0 … 4 time steps) | 'zeit' (z 0 … 12 thousand years; 11 km in 12 000 years, rounded average for Niagara Falls)
   'gestein' is a sketch: a cap of hard rock keeps the step steep while it retreats, uniform rock turns it into a ramp.
   seen 'p:<p>' · '<b>:<j>' · 'z:<z>'. Registers window.Sims.fall3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, KM = z => 11 * z / 12, OB = 0.62, UN = 0.16, HART = 0.13;
const PH = [L3('Wasser stürzt über die Kante', '水越过边缘落下', 'Water falls over the edge'), L3('Am Fuß entsteht ein tiefes Becken', '脚下冲出一个深潭', 'A deep pool forms at the foot'), L3('Weiches Gestein wird ausgehöhlt, hartes hängt über', '软岩被掏空，硬岩悬在外面', 'Soft rock is hollowed out, hard rock overhangs'), L3('Der Überhang bricht ab', '悬空的岩石断裂', 'The overhang breaks off'), L3('Neue Kante weiter flussaufwärts', '新的边缘更靠上游', 'New edge further upstream')];
/* profile of the river bed from the left (upstream) to the right as [x, y] */
function profil(s) {
  if (s.teil === 'gestein' && s.b === 'gleich') { const j = s.hide ? 0 : s.j, b = 0.02 + j * 0.3; return { bett: [[-1.3, OB], [0.2 - b * 1.1, OB], [0.2 + b, UN], [1.3, UN]], x: 0.2 - b * 1.1, rampe: j > 0 }; }
  const x = s.teil === 'zyklus' ? (s.p === 4 || s.p === 3 ? 0.06 : 0.26) : s.teil === 'gestein' ? 0.3 - (s.hide ? 0 : s.j) * 0.2 : 1.0 - s.z * 0.15, tief = s.teil === 'zyklus' ? [0, 0.08, 0.1, 0.1, 0.06][s.p] : 0.07, hohl = s.teil === 'zyklus' ? [0, 0.05, 0.19, 0.01, 0.03][s.p] : 0.05;
  return { bett: [[-1.3, OB], [x, OB], [x, OB - HART], [x - hohl, OB - HART - 0.03], [x - hohl, UN], [x + 0.03, UN - tief], [x + 0.2, UN - tief], [x + 0.34, UN], [1.3, UN]], x, hohl };
}
const modell = {
  cam: [V(0.75, 1.35, 2.75), V(0, 0.34, 0)], schem: s => (s.teil === 'zeit' ? L3('Weg des Wasserfalls', '瀑布走过的路', 'Path of the waterfall') : L3('Schnitt durch das Flussbett', '河床剖面', 'Section through the river bed')), init: { teil: 'zyklus', p: 0, b: 'schicht', j: 0, z: 0 },
  ctl: {
    p: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => nz(v + 1) + ' / 5', label: L3('Schritt', '步骤', 'Step'), vis: w('zyklus') },
    b: { t: 'seg', label: L3('Untergrund', '岩石', 'Rock'), opts: [['schicht', L3('hart über weich', '上硬下软', 'hard over soft')], ['gleich', L3('überall gleich', '处处相同', 'the same everywhere')]], vis: w('gestein') },
    j: { t: 'sl', min: 0, max: 4, step: 1, label: L3('Zeit (Stufe)', '时间（级）', 'Time (level)'), vis: w('gestein') },
    z: { t: 'sl', min: 0, max: 12, step: 1, fmt: v => nz(v * 1000), label: L3('Jahre seit der Eiszeit', '冰期结束后的年数', 'Years since the ice age'), vis: w('zeit') }
  },
  see: s => (s.hide ? [] : [s.teil === 'zyklus' ? 'p:' + s.p : s.teil === 'gestein' ? s.b + ':' + s.j : 'z:' + s.z]),
  ro(s) {
    if (s.teil === 'zyklus') return T(PH[s.p]); if (s.teil === 'zeit') return fill(L3('Nach {j} Jahren: {k} km weiter flussaufwärts.', '{j} 年后：向上游移动了 {k} km。', 'After {j} years: {k} km further upstream.'), { j: nz(s.z * 1000), k: nz(KM(s.z), 1) });
    return T(s.j === 0 ? L3('Am Anfang: eine steile Stufe.', '开始时：陡直的台阶。', 'At the start: a steep step.') : s.b === 'schicht' ? L3('Die Stufe bleibt steil und wandert flussaufwärts.', '台阶仍然陡直，并向上游移动。', 'The step stays steep and moves upstream.') : L3('Die Stufe wird zur Rampe: Stromschnellen statt Wasserfall.', '台阶变成斜坡：不再是瀑布，而是急流。', 'The step becomes a ramp: rapids instead of a waterfall.'));
  },
  draw(s, g) {
    if (s.teil === 'zeit') { const X = km => 310 - km * 23.6; g.line(X(0), 96, X(11.4), 96, 'stroke:var(--line);stroke-width:6'); [0, 2, 4, 6, 8, 10].forEach(q => g.tx(X(q), 116, q + ' km', 10)); g.tx(X(0), 140, T(L3('alter Steilhang', '原来的陡崖', 'old cliff')), 10.5, 'end', 'var(--text)', 600); if (s.hide) { g.tx(170, 70, '?', 26, 'middle', COL.red, 700); return; } g.line(X(0), 96, X(KM(s.z)), 96, `stroke:${COL.blue};stroke-width:6`); g.dot(X(KM(s.z)), 96, COL.red, 6); g.tx(Math.max(60, X(KM(s.z))), 78, nz(KM(s.z), 1) + ' km', 13, 'middle', COL.red, 700); return; }
    const P = profil(s), X = x => 170 + x * 118, Y = y => 165 - y * 195, schicht = !(s.teil === 'gestein' && s.b === 'gleich'); g.poly([...P.bett.map(([x, y]) => [X(x), Y(y)]), [X(1.3), 168], [X(-1.3), 168]], 'fill:#a9815a'); if (schicht) g.rect(X(-1.3), Y(OB), X(P.x) - X(-1.3), HART * 195, 'fill:#6d7479');
    g.line(X(-1.3), Y(OB) - 3, X(P.x), Y(OB) - 3, `stroke:${COL.blue};stroke-width:5`); g.line(X(schicht ? P.x + 0.06 : P.bett[2][0]), Y(UN) - 3, X(1.3), Y(UN) - 3, `stroke:${COL.blue};stroke-width:5`); if (schicht) g.line(X(P.x + 0.05), Y(OB) - 3, X(P.x + 0.07), Y(UN), `stroke:${COL.blue};stroke-width:6`); else g.line(X(P.x), Y(OB) - 3, X(P.bett[2][0]), Y(UN) - 3, `stroke:${COL.blue};stroke-width:5`);
    if (schicht) g.tx(X(-1.25), Y(OB - 0.085), T(L3('hart', '硬', 'hard')), 11, 'start', '#fff', 700); g.tx(X(-1.25), Y(0.25), T(schicht ? L3('weich', '软', 'soft') : L3('gleichmäßig', '均匀', 'uniform')), 11, 'start', '#fff', 700); if (s.hide) g.tx(X(0.75), Y(0.5), '?', 28, 'middle', COL.red, 700);
  },
  build(s, k) {
    const P = profil(s), schicht = !(s.teil === 'gestein' && s.b === 'gleich'), ext = (pts, m, z0, z1) => { const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath(); return k.add(new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false }), m, 0, 0, z0); };
    ext([...P.bett, [1.3, 0], [-1.3, 0]], 0xa9815a, -0.3, 0.4); if (schicht) k.box(P.x + 1.3, HART, 0.704, 0x6d7479, (P.x - 1.3) / 2, OB - HART / 2, 0.05);
    k.box(2.6, OB - HART + 0.1, 0.3, 0x9a744f, 0, (OB - HART + 0.1) / 2, -0.46); k.box(2.6, HART, 0.3, schicht ? 0x7b8287 : 0xa9815a, 0, OB + 0.1 - HART / 2, -0.46); k.box(2.6, 0.02, 0.3, 0x6f9a4a, 0, OB + 0.11, -0.46); for (let i = 0; i < 9; i++) k.add(new THREE.ConeGeometry(0.05, 0.17, 9), 0x2f6b3c, -1.15 + i * 0.28, OB + 0.2, -0.48 + 0.07 * (i % 2));
    const blau = k.mat(0x3f9bd8, { transparent: true, opacity: 0.85 }), xr = schicht ? P.x + 0.05 : P.x; k.box(xr + 1.3, 0.03, 0.6, blau, (xr - 1.3) / 2, OB + 0.015, 0.05); const r = [];
    if (schicht) { k.box(0.045, OB - UN + 0.04, 0.56, k.mat(0xbfe2f5, { transparent: true, opacity: 0.8 }), P.x + 0.07, (OB + UN) / 2 + 0.01, 0.05); k.box(1.3 - P.x - 0.05, 0.04, 0.6, blau, (1.3 + P.x + 0.05) / 2, UN + 0.02, 0.05); for (let i = 0; i < 30; i++) r.push({ o: k.ball(0.022, 0xffffff, 0, 0, 0), i }); } else { const a = V(P.x, OB + 0.015, 0.05), b = V(P.bett[2][0], UN + 0.02, 0.05), d = b.clone().sub(a), o = k.box(d.length(), 0.03, 0.6, blau, 0, 0, 0); o.position.copy(a).addScaledVector(d, 0.5); o.rotation.z = Math.atan2(d.y, d.x); k.box(1.3 - b.x, 0.04, 0.6, blau, (1.3 + b.x) / 2, UN + 0.02, 0.05); }
    if (s.teil === 'zyklus' && s.p >= 3) [[0.13, 0.02], [0.24, 0.22], [0.2, -0.14], [0.33, 0.05]].forEach(([x, z], i) => { const o = k.box(0.1, 0.08, 0.1, 0x6d7479, P.x + x, UN + 0.03, z); o.rotation.set(0.3 * i, 0.7 * i, 0.4); });
    if (s.teil === 'zeit') { k.box(0.02, 0.5, 0.02, 0xc44832, 1.05, 0.5, 0.42); k.label(V(1.05, 0.78, 0.42), '0 km'); } if (s.hide) k.label(V(0.7, 0.55, 0.3), '?'); else if (s.teil === 'zeit') k.label(V(P.x, OB + 0.16, 0.2), nz(KM(s.z), 1) + ' km'); return { r, x: P.x, t: 0 };
  },
  frame(s, dt, q) { q.t += Math.min(dt, 0.1); q.r.forEach(({ o, i }) => { const u = (i * 0.137 + q.t * 0.9) % 1; o.position.set(q.x + 0.1 + 0.1 * u * (i % 3), UN + 0.05 + 0.16 * u * (1 - u) * 2, 0.05 + ((i * 0.37) % 1 - 0.5) * 0.55); }); }
};
window.Sims = window.Sims || {};
window.Sims.fall3d = makeSim({ modell });
