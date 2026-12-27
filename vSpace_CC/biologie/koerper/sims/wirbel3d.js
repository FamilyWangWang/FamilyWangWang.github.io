/* The spine – lesson Y-B05, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bau' (sections of the spine) | 'heben' (lifting a box)
   bau:   was 'hals' 7 | 'brust' 12 | 'lende' 5 | 'kreuz' 5 fused | 'steiss' 4 fused          seen 'b:<was>'
   heben: art 'rund' (bent over) | 'knie' (from the knees), m 0…20 kg step 5                 seen 'h:<art>:<m>'
          force on the lowest disc: (400 N·a + 10·m·b)/0.05 m + 400 N + 10·m   (upper body 400 N, back muscles pull 5 cm behind the disc)
          rund a 0.25 m, b 0.45 m · knie a 0.12 m, b 0.25 m
   Registers window.Sims.wirbel3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const ARM = { rund: [0.25, 0.45], knie: [0.12, 0.25] }, kraft = (art, m) => (400 * ARM[art][0] + 10 * m * ARM[art][1]) / 0.05 + 400 + 10 * m;
const TEIL = { hals: [L3('Halswirbel', '颈椎', 'neck vertebrae'), 7, L3('sehr beweglich, tragen den Kopf', '很灵活，支撑头部', 'very mobile, carry the head')], brust: [L3('Brustwirbel', '胸椎', 'chest vertebrae'), 12, L3('hier setzen die Rippen an', '与肋骨相连', 'the ribs are attached here')], lende: [L3('Lendenwirbel', '腰椎', 'lumbar vertebrae'), 5, L3('am dicksten, tragen am meisten', '最粗，承重最多', 'thickest, carry the most')], kreuz: [L3('Kreuzbein', '骶骨', 'sacrum'), 5, L3('verwachsen, sitzt im Becken', '长在一起，位于骨盆', 'fused, sits in the pelvis')], steiss: [L3('Steißbein', '尾骨', 'tailbone'), 4, L3('Rest eines Schwanzes', '尾巴的残留', 'remains of a tail')] };
const ART = { rund: L3('mit rundem Rücken', '弯着腰', 'with a bent back'), knie: L3('aus den Knien', '屈膝蹲下', 'from the knees') }, bau = s => s.teil === 'bau';
/* centre line of the double S seen from the side: x forward, y up; u 0 (top) … 1 (tailbone) */
const LIN = new THREE.CatmullRomCurve3([[0.0, 1.2], [0.05, 1.08], [0.0, 0.96], [-0.075, 0.8], [-0.07, 0.64], [0.0, 0.5], [0.055, 0.38], [0.02, 0.26], [-0.065, 0.17], [-0.06, 0.08], [-0.02, 0.05]].map(p => V(p[0], p[1], 0)));
const LISTE = (() => { const L = [], add = (t, n, d, r) => { for (let i = 0; i < n; i++) L.push([t, d, r + (t === 'steiss' ? -0.006 * i : t === 'kreuz' ? -0.007 * i : t === 'brust' ? 0.0012 * i : 0)]); }; add('hals', 7, 0.65, 0.04); add('brust', 12, 0.95, 0.047); add('lende', 5, 1.45, 0.064); add('kreuz', 5, 1.0, 0.066); add('steiss', 4, 0.5, 0.028); return L; })();
function saeule(k, P, an, hell) { // vertebrae along a curve, 23 discs (none between the first two vertebrae); P(u) → point, an(teil) → highlighted
  const sum = LISTE.reduce((a, l) => a + l[1], 0), len = P.getLength(); let c = 0;
  LISTE.forEach(([t, d, r], i) => { const u = (c + d / 2) / sum, h = d / sum * len, fest = t === 'kreuz' || t === 'steiss', p = P.getPointAt(u), g = P.getTangentAt(u), q = new THREE.Quaternion().setFromUnitVectors(V(0, -1, 0), g), m = !an(t) ? 0xc9c5ba : hell ? 0xe0a23a : 0xe9dcbf, G = new THREE.Group(); c += d; G.position.copy(p); G.quaternion.copy(q); k.dyn.add(G);
    const me = (geo, col, x, y, z) => { const o = new THREE.Mesh(geo, k.mat(col, { roughness: 0.75 })); o.position.set(x, y, z); o.castShadow = true; G.add(o); return o; };
    me(new THREE.CylinderGeometry(r, r, h * (fest ? 0.99 : 0.72), 24), m, 0, 0, 0); if (i > 0 && i < 24) me(new THREE.CylinderGeometry(r * 0.96, r * 0.96, h * 0.27, 24), an(t) ? 0x5f9fc4 : 0x9db4c0, 0, -h * 0.5, 0);
    if (t !== 'steiss') { const s = me(new THREE.BoxGeometry(r * 1.5, h * 0.3, r * 0.3), m, -r * 1.75, t === 'brust' ? -h * 0.35 : 0, 0); s.rotation.z = t === 'brust' ? 0.5 : 0.12; [-1, 1].forEach(z => me(new THREE.BoxGeometry(r * 0.5, h * 0.3, r * 0.9), m, -r * 0.75, 0, z * r * 1.05)); } });
}
const modell = {
  cam: [V(0.75, 0.85, 1.75), V(0.06, 0.63, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', was: 'hals', art: 'rund', m: 0 },
  ctl: {
    was: { t: 'seg', many: true, label: L3('Abschnitt', '部分', 'Section'), opts: Object.keys(TEIL).map(x => [x, TEIL[x][0]]), vis: bau },
    art: { t: 'seg', label: L3('Heben', '搬东西', 'Lifting'), opts: Object.keys(ART).map(x => [x, ART[x]]), vis: s => !bau(s) },
    m: { t: 'sl', min: 0, max: 20, step: 5, fmt: v => v + ' kg', label: L3('Kiste', '箱子', 'Box'), vis: s => !bau(s) }
  },
  see: s => (s.hide ? [] : [bau(s) ? 'b:' + s.was : `h:${s.art}:${s.m}`]),
  ro: s => (bau(s) ? fill(L3('{n} Wirbel: {t}', '{n} 块椎骨：{t}', '{n} vertebrae: {t}'), { n: TEIL[s.was][1], t: T(TEIL[s.was][2]) }) : fill(L3('Kraft auf die unterste Bandscheibe: rund {f} N, so viel wie das Gewicht von {k} kg', '最下面的椎间盘受力约 {f} N，相当于 {k} kg 的重量', 'force on the lowest disc: about {f} N, as much as the weight of {k} kg'), { f: sg(kraft(s.art, s.m)), k: sg(kraft(s.art, s.m) / 10) })),
  draw(s, g) {
    if (bau(s)) { Object.keys(TEIL).forEach((x, i) => { const y = 30 + i * 32, k = !s.hide && s.seen.includes('b:' + x); if (x === s.was) g.rect(8, y - 17, 324, 28, 'fill:var(--line);opacity:.5'); g.tx(18, y + 2, T(TEIL[x][0]), 10, 'start', 'var(--text)', 700); g.tx(128, y + 2, k ? String(TEIL[x][1]) : '?', 10.5, 'middle', k ? 'var(--text)' : 'var(--muted)', 700); if (k) g.tx(150, y + 2, T(TEIL[x][2]), 9, 'start', 'var(--text)'); }); return; }
    const A = g.axes({ x0: 0, x1: 20, y0: 0, y1: 5000, xs: [0, 5, 10, 15, 20], ys: [0, 1000, 2000, 3000, 4000, 5000], xl: '', yl: '', l: 40, t: 24, b: 150 }); g.tx(326, 174, T(L3('Kiste in kg', '箱子（kg）', 'box in kg')), 9, 'end'); g.tx(183, 14, T(L3('Kraft auf die Bandscheibe in N', '椎间盘受力（N）', 'force on the disc in N')), 9.5, 'middle', 'var(--text)', 700);
    if (s.hide) return; ['rund', 'knie'].forEach((a, i) => { const c = i ? COL.green : COL.red; if (a === s.art || s.seen.some(x => x.startsWith('h:' + a))) { A.fn(m => kraft(a, m), c, a === s.art ? 2.2 : 1.3); A.txt(12, kraft(a, 12), T(ART[a]), c, 9, 'end', -4, -7); } }); A.dot(s.m, kraft(s.art, s.m), s.art === 'rund' ? COL.red : COL.green, 5);
  },
  build(s, k) {
    k.box(1.7, 0.02, 0.8, 0x7f8a90, 0.05, 0.01, 0);
    if (bau(s)) { saeule(k, LIN, t => s.hide || s.was === t, !s.hide); k.rod(V(0.42, 0.02, -0.2), V(0.42, 1.25, -0.2), 0.012, k.mat(0x59636b)); [0.2, 0.7, 1.1].forEach(y => k.rod(V(0.42, y, -0.2), V(0.0, y, -0.02), 0.006, k.mat(0x59636b))); if (!s.hide) { const M = { hals: 1.1, brust: 0.78, lende: 0.42, kreuz: 0.22, steiss: 0.08 }; k.label(V(0.24, M[s.was] - 0.03, 0.05), T(TEIL[s.was][0])); } return null; }
    /* figure seen from the side, forward = +x */
    const haut = k.glass(0xe9b795, 0.32), rund = s.art === 'rund', H = rund ? V(-0.18, 0.62, 0) : V(-0.27, 0.36, 0), KN = rund ? V(-0.1, 0.34, 0) : V(0.05, 0.36, 0), F = V(-0.12, 0.05, 0), S = rund ? V(0.3, 0.72, 0) : V(-0.02, 0.8, 0), Ko = rund ? V(0.46, 0.68, 0) : V(0.08, 0.99, 0), Ha = rund ? V(0.36, 0.3, 0) : V(0.2, 0.36, 0);
    const kap = (a, b, r, z = 0) => { const d = b.clone().sub(a), o = k.add(new THREE.CapsuleGeometry(r, d.length(), 8, 22), haut, 0, 0, 0, false); o.position.copy(a).addScaledVector(d, 0.5); o.position.z += z; o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); o.renderOrder = 5; };
    [-0.09, 0.09].forEach(z => { kap(H, KN, 0.062, z); kap(KN, F, 0.047, z); kap(F.clone().add(V(0, -0.0, 0)), F.clone().add(V(0.12, 0, 0)), 0.03, z); kap(S, Ha, 0.036, z); }); kap(H, S, 0.115); const kf = k.add(new THREE.SphereGeometry(0.095, 28, 20), haut, Ko.x, Ko.y, Ko.z, false); kf.renderOrder = 5;
    const mid = H.clone().add(S).multiplyScalar(0.5).add(rund ? V(-0.05, 0.12, 0) : V(-0.035, 0.0, 0)), P = new THREE.CatmullRomCurve3([H.clone().add(V(-0.03, 0, 0)), mid, S.clone().add(V(-0.02, 0.02, 0))]); for (let i = 0; i < 13; i++) { const u = i / 12, p = P.getPointAt(u), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), P.getTangentAt(u)), o = k.cyl(0.032 - 0.008 * u, 0.026, 0xe9dcbf, p.x, p.y, p.z); o.quaternion.copy(q); }
    const L5 = P.getPointAt(0.04), rot = new THREE.MeshStandardMaterial({ color: 0xc44832, emissive: 0xc44832, emissiveIntensity: s.hide ? 0 : 0.5 }), sc = k.ball(0.04, rot, L5.x, L5.y, L5.z); sc.scale.y = 0.5;
    if (s.m) { const w = 0.15 + s.m * 0.006; k.box(w, w * 0.8, w * 1.2, 0xb98a55, Ha.x + 0.05, Ha.y - w * 0.4, 0); }
    if (!s.hide) { const f = kraft(s.art, s.m) / 4400 * 0.36; k.arrow(V(L5.x - 0.17, L5.y + f, 0.12), V(L5.x - 0.17, L5.y, 0.12), 0.011, k.mat(0xc44832)); k.label(V(L5.x - 0.2, L5.y + f + 0.03, 0.12), sg(kraft(s.art, s.m)) + ' N'); }
    k.label(V(L5.x + 0.02, L5.y - 0.13, 0.14), T(L3('unterste Bandscheibe', '最下面的椎间盘', 'lowest disc'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.wirbel3d = makeSim({ modell });
