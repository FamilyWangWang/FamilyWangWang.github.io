/* Joints – lesson Y-B03, built on mathe/idee/sims/kit3d.js (ES module).
   key typ: 'scharnier' (elbow) | 'sattel' (base of the thumb) | 'kugel' (shoulder, hip)
   a to and fro · b sideways · c turning about the bone's own axis, each −60…60° (the bone stops at the limits of the joint)
   spur: show every place the tip can reach.  seen '<typ>:<a|b|c>' as soon as that slider was moved, 'spur:<typ>'
   Registers window.Sims.gelenk3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const LIM = { scharnier: { a: [0, 60], b: [0, 0], c: [0, 0] }, sattel: { a: [-40, 40], b: [-40, 40], c: [0, 0] }, kugel: { a: [-60, 60], b: [-60, 60], c: [-60, 60] } };
const TYP = { scharnier: [L3('Scharniergelenk', '铰链关节', 'hinge joint'), L3('z. B. Ellenbogen', '如：肘', 'e.g. elbow')], sattel: [L3('Sattelgelenk', '鞍状关节', 'saddle joint'), L3('z. B. Daumen', '如：拇指', 'e.g. thumb')], kugel: [L3('Kugelgelenk', '球窝关节', 'ball-and-socket joint'), L3('z. B. Schulter', '如：肩', 'e.g. shoulder')] };
const ACH = { a: L3('vor und zurück', '前后', 'to and fro'), b: L3('zur Seite', '左右', 'sideways'), c: L3('um sich selbst drehen', '绕自身转动', 'turning about itself') };
const frei = (typ, x) => LIM[typ][x][1] > 0, RAD = Math.PI / 180;
const ist = (s, x) => Math.min(LIM[s.typ][x][1], Math.max(LIM[s.typ][x][0], s[x]));
const R = 0.12, LEN = 0.52, C = V(0, 0.5, 0);
/** transform of the moving bone for the angles a, b, c (degrees) */
function lage(typ, a, b, c) {
  const M = new THREE.Matrix4(), t = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z), rz = new THREE.Matrix4().makeRotationZ(-a * RAD), rx = new THREE.Matrix4().makeRotationX(b * RAD), ry = new THREE.Matrix4().makeRotationY(c * RAD);
  M.multiply(t(C.x, C.y, C.z));
  if (typ === 'sattel') return M.multiply(t(0, R, 0)).multiply(rz).multiply(t(0, -R, 0)).multiply(t(0, -R, 0)).multiply(rx).multiply(t(0, R, 0));
  return M.multiply(rz).multiply(rx).multiply(ry);
}
function sattelGeo(h, unten) { // block whose top (or bottom) is a saddle surface
  const g = new THREE.BoxGeometry(0.2, h, 0.2, 18, 1, 18), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), y = P.getY(i), f = (x * x - z * z) / (2 * R); if (unten === 'beide' || (unten ? y < 0 : y > 0)) P.setY(i, y + f); }
  g.computeVertexNormals(); return g;
}
const modell = {
  cam: [V(0.98, 1.05, 1.86), V(0, 0.49, 0)], schem: L3('Was geht?', '能怎样动？', 'What is possible?'),
  init: { typ: 'scharnier', a: 0, b: 0, c: 0, spur: false },
  ctl: {
    typ: { t: 'seg', many: true, label: L3('Gelenk', '关节', 'Joint'), opts: ['scharnier', 'sattel', 'kugel'].map(x => [x, TYP[x][0]]), on: s => { s.a = s.b = s.c = 0; } },
    a: { t: 'sl', min: -60, max: 60, step: 10, fmt: v => sg(v) + '°', label: ACH.a },
    b: { t: 'sl', min: -60, max: 60, step: 10, fmt: v => sg(v) + '°', label: ACH.b },
    c: { t: 'sl', min: -60, max: 60, step: 10, fmt: v => sg(v) + '°', label: ACH.c },
    spur: { t: 'tog', label: L3('Alle möglichen Orte zeigen', '显示所有能到达的位置', 'Show all reachable places') }
  },
  see: s => (s.hide ? [] : [...['a', 'b', 'c'].filter(x => s[x]).map(x => s.typ + ':' + x), ...(s.spur ? ['spur:' + s.typ] : [])]),
  ro: s => { const m = ['a', 'b', 'c'].filter(x => s[x]); if (!m.length) return T(TYP[s.typ][0]) + ' · ' + T(TYP[s.typ][1]);
    return m.map(x => T(ACH[x]) + ': ' + (!frei(s.typ, x) ? T(L3('blockiert', '卡住', 'blocked')) : ist(s, x) !== s[x] ? fill(L3('Anschlag bei {w}°', '到 {w}° 为止', 'stops at {w}°'), { w: sg(ist(s, x)) }) : sg(s[x]) + '°')).join(' · '); },
  draw(s, g) {
    const X = [170, 230, 290], kopf = [L3('vor/zurück', '前后', 'to/fro'), L3('zur Seite', '左右', 'sideways'), L3('drehen', '转动', 'turning')];
    kopf.forEach((h, i) => g.tx(X[i], 24, T(h), 9, 'middle', 'var(--text)', 700));
    ['scharnier', 'sattel', 'kugel'].forEach((ty, r) => {
      const y = 58 + r * 42; if (ty === s.typ) g.rect(8, y - 20, 324, 36, 'fill:var(--line);opacity:.5'); g.line(8, y - 22, 332, y - 22, 'stroke:var(--line);stroke-width:1');
      g.tx(16, y - 3, T(TYP[ty][0]), 10, 'start', 'var(--text)', 700); g.tx(16, y + 10, T(TYP[ty][1]), 8.5, 'start');
      ['a', 'b', 'c'].forEach((x, i) => { const k = !s.hide && s.seen.includes(ty + ':' + x), f = frei(ty, x); g.tx(X[i], y + 4, k ? (f ? '✓' : '✗') : '?', k ? 16 : 11, 'middle', k ? (f ? COL.green : COL.red) : 'var(--muted)', 700); });
    });
  },
  build(s, k) {
    const kn = () => k.mat(0xeadfc4, { roughness: 0.7 }), knorp = () => k.mat(0x8fc3d8, { roughness: 0.25, side: THREE.DoubleSide });
    k.cyl(0.36, 0.03, 0x59636b, 0, 0.015, 0, 48);
    const G = new THREE.Group(); k.dyn.add(G); G.matrixAutoUpdate = false; G.matrix.copy(lage(s.typ, ist(s, 'a'), ist(s, 'b'), ist(s, 'c')));
    const m = (geo, mt, x, y, z) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, z); o.castShadow = true; G.add(o); return o; };
    const schaft = (y0, y1) => { m(new THREE.CylinderGeometry(0.036, 0.05, y1 - y0, 24), kn(), 0, (y0 + y1) / 2, 0); m(new THREE.SphereGeometry(0.052, 24, 16), kn(), 0, y1, 0); const f = m(new THREE.BoxGeometry(0.13, 0.03, 0.035), k.mat(0xc44832), 0.07, y1, 0); f.castShadow = false; };
    if (s.typ === 'scharnier') {
      /* roller on the lower bone, claw with a hook on the upper bone: the hook meets the lower bone at 0°, the front edge at about 60° */
      k.cyl(0.05, 0.4, kn(), 0, 0.23, 0); const w = k.cyl(0.092, 0.32, knorp(), 0, C.y, 0, 48); w.rotation.x = Math.PI / 2; [-1, 1].forEach(z => { const e = k.cyl(0.055, 0.012, kn(), 0, C.y, z * 0.164, 32); e.rotation.x = Math.PI / 2; });
      const h = new THREE.Shape(); h.absarc(0, 0, 0.128, 0.06, Math.PI + 1.05, false); h.absarc(0, 0, 0.096, Math.PI + 1.05, 0.06, true); const eg = new THREE.ExtrudeGeometry(h, { depth: 0.17, bevelEnabled: false, curveSegments: 40 }); eg.translate(0, 0, -0.085); m(eg, kn(), 0, 0, 0);
      schaft(0.11, LEN);
    } else if (s.typ === 'kugel') {
      k.cyl(0.05, 0.36, kn(), 0, 0.2, 0); k.add(new THREE.SphereGeometry(0.128, 40, 20, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.48), k.mat(0xeadfc4, { side: THREE.DoubleSide, roughness: 0.7 }), 0, C.y, 0); k.add(new THREE.SphereGeometry(0.114, 40, 20, 0, Math.PI * 2, Math.PI * 0.53, Math.PI * 0.47), knorp(), 0, C.y, 0);
      m(new THREE.SphereGeometry(0.1, 36, 24), knorp(), 0, 0, 0); schaft(0.08, LEN);
    } else {
      k.cyl(0.05, 0.34, kn(), 0, 0.2, 0); k.add(sattelGeo(0.1, false), kn(), 0, C.y - 0.066, 0); k.add(sattelGeo(0.014, 'beide'), knorp(), 0, C.y - 0.009, 0);
      m(sattelGeo(0.014, 'beide'), knorp(), 0, 0.009, 0); m(sattelGeo(0.09, true), kn(), 0, 0.061, 0); schaft(0.1, LEN);
    }
    if (s.spur && !s.hide) { const L = LIM[s.typ], geo = new THREE.SphereGeometry(0.011, 10, 8), mt = k.mat(0x7a4fa3), P = []; for (let a = L.a[0]; a <= L.a[1]; a += 10) for (let b = L.b[0]; b <= L.b[1]; b += 10) P.push(V(0, LEN, 0).applyMatrix4(lage(s.typ, a, b, 0))); const im = new THREE.InstancedMesh(geo, mt, P.length), M = new THREE.Matrix4(); P.forEach((p, i) => im.setMatrixAt(i, M.makeTranslation(p.x, p.y, p.z))); k.dyn.add(im); }
    k.label(V(0.32, 0.42, 0.1), T(L3('Knorpel', '软骨', 'cartilage')));
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.gelenk3d = makeSim({ modell });
