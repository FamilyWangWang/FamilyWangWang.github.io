/* Plants grow towards the light – lesson J-C04, built on mathe/idee/sims/kit3d.js (ES module).
   keys licht 'links' | 'rechts' | 'oben' | 'dunkel', spitze 'frei' | 'hut' (light-tight cap) | 'manschette' (light-tight sleeve below the tip) | 'ab' (tip cut off),
        lage 'steht' | 'liegt', std 0…24 h step 2
   Model: bend(t) = 60°·(1 − e^(−t/8)) towards side light if the tip sees it; lying pot: 80°·(1 − e^(−t/8)) upwards if the tip is there; growth 1 mm per hour, without tip 0.1
   seen 'v:<licht>:<spitze>:<lage>' at std = 24
   Registers window.Sims.trieb3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const SP = { frei: L3('unverändert', '不处理', 'unchanged'), hut: L3('Hut auf der Spitze', '尖端戴帽', 'cap on the tip'), manschette: L3('Manschette unten', '下部套管', 'sleeve below'), ab: L3('Spitze abgeschnitten', '切去尖端', 'tip cut off') }, LI = { links: L3('von links', '来自左边', 'from the left'), rechts: L3('von rechts', '来自右边', 'from the right'), oben: L3('von oben', '来自上方', 'from above'), dunkel: L3('dunkel', '黑暗', 'dark') };
const seit = s => s.licht === 'links' || s.licht === 'rechts', sieht = s => s.spitze === 'frei' || s.spitze === 'manschette';
/** angle in degrees: positive = towards the light (standing) or upwards (lying) */
export const biegung = (s, t = s.std) => { const f = 1 - Math.exp(-t / 8); if (s.spitze === 'ab') return 0; if (s.lage === 'liegt') return 80 * f; return seit(s) && sieht(s) ? 60 * f : 0; }, zuwachs = (s, t = s.std) => (s.spitze === 'ab' ? 0.1 : 1) * t;
const neu = s => { s.std = 0; }, key = s => `v:${s.licht}:${s.spitze}:${s.lage}`;
const modell = {
  cam: [V(0.15, 0.85, 1.95), V(0, 0.5, 0)], schem: L3('Verlauf', '过程', 'Course'),
  init: { licht: 'links', spitze: 'frei', lage: 'steht', std: 0 },
  ctl: {
    licht: { t: 'seg', label: L3('Licht', '光', 'Light'), opts: Object.keys(LI).map(x => [x, LI[x]]), on: neu },
    spitze: { t: 'seg', many: true, label: L3('Spitze des Keimlings', '幼苗尖端', 'Tip of the seedling'), opts: Object.keys(SP).map(x => [x, SP[x]]), on: neu },
    lage: { t: 'seg', label: L3('Topf', '花盆', 'Pot'), opts: [['steht', L3('steht', '直立', 'standing')], ['liegt', L3('liegt', '平放', 'lying')]], on: neu },
    std: { t: 'sl', min: 0, max: 24, step: 2, fmt: v => v + ' h', label: L3('Zeit', '时间', 'Time') }
  },
  see: s => (!s.hide && s.std === 24 ? [key(s)] : []),
  ro: s => { const b = biegung(s); return fill(L3('nach {t} h: {z} mm gewachsen, ', '{t} h 后：长了 {z} mm，', 'after {t} h: grown by {z} mm, '), { t: s.std, z: nz(zuwachs(s), 1) }) + (b > 0.5 ? fill(s.lage === 'liegt' ? L3('{b}° nach oben gebogen', '向上弯了 {b}°', 'bent {b}° upwards') : L3('{b}° zum Licht gebogen', '向光弯了 {b}°', 'bent {b}° towards the light'), { b: sg(b) }) : T(L3('nicht gebogen', '没有弯曲', 'not bent'))); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 24, y0: 0, y1: 90, xs: [0, 4, 8, 12, 16, 20, 24], ys: [0, 30, 60, 90], xl: '', yl: '', t: 26, b: 152 }); g.tx(180, 14, T(L3('Krümmung in Grad', '弯曲角度（°）', 'bend in degrees')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 176, T(L3('Zeit in h', '时间（h）', 'time in h')), 9, 'end'); if (s.hide) return;
    s.seen.filter(x => x[0] === 'v' && x !== key(s)).forEach(x => { const [, licht, spitze, lage] = x.split(':'); A.fn(t => biegung({ licht, spitze, lage }, t), COL.grey, 1.2); }); const e = s.seen.includes(key(s)) ? 24 : s.std; if (e) A.fn(t => biegung(s, t), COL.green, 2.4, 0, e); A.dot(s.std, biegung(s), COL.green, 5);
  },
  build(s, k) {
    k.box(1.7, 0.03, 0.7, 0x59636b, 0, 0.015, 0); const li = s.lage === 'liegt', G = new THREE.Group(); G.position.set(li ? -0.5 : 0, li ? 0.27 : 0.03, 0); if (li) G.rotation.z = -Math.PI / 2; k.dyn.add(G); const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m.isMaterial ? m : k.mat(m)); o.position.set(x, y, z); o.castShadow = !o.material.transparent; o.receiveShadow = true; G.add(o); return o; };
    const po = add(new THREE.CylinderGeometry(0.21, 0.155, 0.3, 40, 1, true), new THREE.MeshStandardMaterial({ color: 0xb5633c, side: THREE.DoubleSide, roughness: 0.8 }), 0, 0.15, 0); add(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 40), 0x4a3728, 0, 0.27, 0); add(new THREE.CylinderGeometry(0.155, 0.155, 0.01, 40), 0xb5633c, 0, 0.005, 0); if (li) { k.box(0.05, 0.08, 0.3, 0x7a5a3a, -0.42, 0.06, 0); k.box(0.05, 0.05, 0.3, 0x7a5a3a, -0.26, 0.045, 0); }
    /* stem: lower part straight, bend grows in the zone below the tip; dir −1 = to the left (standing), lying: "up" is local −x after the turn */
    const b = s.hide ? 0 : biegung(s) * Math.PI / 180, dir = li ? -1 : s.licht === 'links' ? -1 : 1, L = 0.36 + (s.hide ? 0 : zuwachs(s) * 0.0075), n = 44, P = [V(0, 0.27, 0)], W = [0], end = s.spitze === 'ab' ? n - 5 : n; for (let i = 1; i <= n; i++) { const u = i / n, a = b * Math.min(1, Math.max(0, (u - 0.22) / 0.6)); const l = P[i - 1]; P.push(V(l.x + dir * Math.sin(a) * L / n, l.y + Math.cos(a) * L / n, 0)); W.push(a); }
    const TA = i => V(dir * Math.sin(W[i]), Math.cos(W[i]), 0), R = 0.042, gr = k.mat(0x9cc26a), sp = k.mat(0x6f9f45); const tub = (i0, i1, r, m) => { const o = add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P.slice(i0, i1 + 1)), (i1 - i0) * 2, r, 24, false), m, 0, 0, 0); return o; }; tub(0, Math.min(end, 37), R, gr); if (end > 37) { tub(36, end, R * 0.98, sp); const e = add(new THREE.SphereGeometry(R * 0.98, 24, 16), sp, P[n].x, P[n].y, 0); e.scale.y = 1.0; } else { const e = add(new THREE.CylinderGeometry(R, R, 0.004, 24), 0xd9e8b8, P[end].x, P[end].y, 0); e.quaternion.setFromUnitVectors(V(0, 1, 0), TA(end)); }
    /* cell rings: drawn on the surface, wider apart on the outer side of the bend */
    for (let i = 3; i < end - 1; i += 3) { const o = add(new THREE.TorusGeometry(R * 1.005, 0.0016, 6, 30), 0x5f8a3a, P[i].x, P[i].y, 0); o.quaternion.setFromUnitVectors(V(0, 0, 1), TA(i)); }
    if (s.spitze === 'hut') { const o = add(new THREE.CylinderGeometry(R * 1.35, R * 1.35, 0.11, 28), 0x23272a, P[n - 3].x, P[n - 3].y, 0), h = add(new THREE.SphereGeometry(R * 1.35, 24, 12, 0, 6.3, 0, 1.57), 0x23272a, P[n - 3].x + TA(n).x * 0.054, P[n - 3].y + TA(n).y * 0.054, 0); [o, h].forEach(x => x.quaternion.setFromUnitVectors(V(0, 1, 0), TA(n))); }
    if (s.spitze === 'manschette') tub(4, 15, R * 1.4, k.mat(0x23272a));
    /* growth hormone: orange dots, more on the shaded / lower side */
    if (!s.hide && s.spitze !== 'ab' && s.std > 0) { const f = b > 0.02 ? 1 : 0; for (let i = 0; i < 26; i++) { const j = 15 + Math.floor(i * 0.95), aus = f ? (i % 5 === 0 ? 1 : -1) : i % 2 ? 1 : -1, a = W[j], nx = Math.cos(a) * dir * aus, ny = -Math.sin(a) * aus; add(new THREE.SphereGeometry(0.0105, 12, 8), k.mat(0xe0702a, { emissive: 0xe0702a, emissiveIntensity: 0.35 }), P[j].x + nx * R * 0.86, P[j].y + ny * R * 0.86, 0.026); } }
    /* lamp */
    const la = (x, y, w) => { const o = k.add(new THREE.ConeGeometry(0.11, 0.16, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0x3a4248, side: THREE.DoubleSide }), x, y, 0); o.rotation.z = w; k.ball(0.05, k.mat(0xffe28a, { emissive: 0xffd34d, emissiveIntensity: 1 }), x - 0.05 * Math.sin(-w), y - 0.05 * Math.cos(w), 0); }, S = []; if (s.licht === 'links' || s.licht === 'rechts') { const q = s.licht === 'links' ? -1 : 1; k.rod(V(q * 0.76, 0.03, 0), V(q * 0.76, 0.66, 0), 0.012, k.mat(0x3a4248)); la(q * 0.72, 0.68, -q * Math.PI / 2 * 1); [0.56, 0.66, 0.76].forEach(y => k.arrow(V(q * 0.56, y, 0), V(q * 0.34, y, 0), 0.006, k.mat(0xe0b02e))); } else if (s.licht === 'oben') { const x = li ? 0.05 : 0; la(x, 1.2, 0); k.rod(V(x, 1.27, 0), V(x, 1.4, 0), 0.01, k.mat(0x3a4248)); [-0.09, 0, 0.09].forEach(d => k.arrow(V(x + d, 1.08, 0), V(x + d, 0.92, 0), 0.006, k.mat(0xe0b02e))); }
    if (s.licht === 'dunkel') { const o = k.box(1.6, 1.12, 0.66, k.glass(0x1b2126, 0.34), 0, 0.6, 0); o.renderOrder = 9; } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.trieb3d = makeSim({ modell });
