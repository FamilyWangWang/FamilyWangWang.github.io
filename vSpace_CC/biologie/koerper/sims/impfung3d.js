/* Vaccination and immune memory – lesson Y-C03, built on mathe/idee/sims/kit3d.js (ES module).
   keys impf (vaccinated on day 0), erreger 'gleich' | 'anders' (another virus than in the vaccine), t day 0…90 step 2; infection on day 60.
   Model units: antibodies A(t) against the virus that comes, amount of virus B(t); ill while B > 100.
     without memory: antibodies rise from day 67, peak about 100 · with memory: from day 62, peak about 1000
   seen 'e:<impf 1|0>:<erreger>' at t = 90
   Registers window.Sims.impfung3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const TI = 60, schutz = s => s.impf && s.erreger === 'gleich';
const glock = (t, a, m, b) => (t <= a ? 0 : t < m ? Math.sin((t - a) / (m - a) * Math.PI / 2) ** 2 : Math.exp(-(t - m) / b));
export const anti = (s, t) => { const v = schutz(s) ? Math.pow(10, 1.6 * glock(t, 6, 16, 90)) - 1 : 0; return v + (t > TI ? (schutz(s) ? 1000 * glock(t, 62, 69, 70) : 100 * glock(t, 67, 76, 50)) : 0); };
export const virus = (s, t) => { if (t < TI) return 0; const d = t - TI; return schutz(s) ? 60 * glock(t, 59, 63, 1.3) : 5000 * glock(t, 60, 68, 2.4) * (d < 0 ? 0 : 1); };
const krank = (s, t) => virus(s, t) > 100, lg = x => Math.log10(Math.max(1, x)), zuf = i => { const x = Math.sin(i * 45.17 + 9.1) * 43758.5453; return x - Math.floor(x); };
let uhr = 0;
const modell = {
  cam: [V(0.5, 1.0, 2.05), V(0, 0.52, 0)], schem: L3('Verlauf', '过程', 'Course'),
  init: { impf: false, erreger: 'gleich', t: 0 },
  ctl: {
    impf: { t: 'tog', label: L3('Am Tag 0 geimpft', '第 0 天接种疫苗', 'Vaccinated on day 0'), on: s => { s.t = 0; } },
    erreger: { t: 'seg', label: L3('Am Tag 60 kommt', '第 60 天入侵的是', 'On day 60 comes'), opts: [['gleich', L3('das Virus aus der Impfung', '疫苗针对的病毒', 'the virus of the vaccine')], ['anders', L3('ein anderes Virus', '另一种病毒', 'another virus')]], on: s => { s.t = 0; } },
    t: { t: 'sl', min: 0, max: 90, step: 2, label: L3('Tag', '第几天', 'Day') }
  },
  see: s => (!s.hide && s.t === 90 ? [`e:${+s.impf}:${s.erreger}`] : []),
  ro: s => { const p = [fill(L3('Tag {t}', '第 {t} 天', 'day {t}'), { t: s.t })]; if (s.t === 0 && s.impf) p.push(T(L3('Impfung', '接种', 'vaccination'))); if (s.t === TI) p.push(T(L3('Ansteckung', '感染', 'infection'))); if (s.t > TI) p.push(T(krank(s, s.t) ? L3('krank', '患病', 'ill') : s.t < 67 && !schutz(s) ? L3('angesteckt, noch ohne Beschwerden', '已感染，还没有症状', 'infected, no symptoms yet') : virus(s, s.t) > 1 ? L3('kaum Beschwerden', '几乎没有症状', 'hardly any symptoms') : L3('gesund', '健康', 'healthy'))); else if (s.t < TI) p.push(T(L3('gesund', '健康', 'healthy'))); return p.join(' · '); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 90, y0: 0, y1: 4, xs: [0, 20, 40, 60, 80], ys: [], xl: '', yl: '', t: 26, b: 154 }); [0, 1, 2, 3, 4].forEach(e => { g.tx(30, A.Y(e) + 3, e < 4 ? String(10 ** e) : '10⁴', 8, 'end'); if (e) g.line(34, A.Y(e), 326, A.Y(e), 'stroke:var(--line);stroke-width:.6'); });
    g.tx(326, 176, T(L3('Tag', '天', 'day')), 9, 'end'); g.rect(60, 6, 9, 9, 'fill:' + COL.blue); g.tx(73, 14, T(L3('Antikörper', '抗体', 'antibodies')), 9.5, 'start', 'var(--text)', 600); g.rect(150, 6, 9, 9, 'fill:' + COL.red); g.tx(163, 14, T(L3('Viren', '病毒', 'viruses')), 9.5, 'start', 'var(--text)', 600);
    g.line(A.X(TI), 26, A.X(TI), 154, 'stroke:var(--text);stroke-width:1;stroke-dasharray:3 3'); g.tx(A.X(TI) - 4, 36, T(L3('Ansteckung', '感染', 'infection')), 8.5, 'end'); g.line(A.X(TI), A.Y(2), 326, A.Y(2), `stroke:${COL.red};stroke-width:1.2;stroke-dasharray:4 3`); g.tx(A.X(TI) - 4, A.Y(2) + 3, T(L3('ab hier krank', '超过此线就患病', 'ill above this')), 8.5, 'end', COL.red, 600);
    if (s.hide) return; const bis = s.seen.includes(`e:${+s.impf}:${s.erreger}`) ? 90 : s.t;
    if (bis > 0) { A.fn(t => lg(anti(s, t)), COL.blue, 2.2, 0, bis); A.fn(t => lg(virus(s, t)), COL.red, 2.2, TI, Math.max(TI, bis)); } A.dot(s.t, lg(anti(s, s.t)), COL.blue, 4.5); if (s.t >= TI) A.dot(s.t, lg(virus(s, s.t)), COL.red, 4.5);
  },
  build(s, k) {
    /* a piece of tissue in a glass tray */
    k.box(1.7, 0.05, 0.9, 0x59636b, 0, 0.025, 0); const gl = k.box(1.6, 0.9, 0.8, k.glass(0xe8b9a8, 0.16), 0, 0.51, 0); gl.renderOrder = 6; for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const z = k.ball(0.088, k.mat(0xe3a893, { roughness: 0.8 }), -0.72 + i * 0.18, 0.08, -0.33 + j * 0.165); z.scale.y = 0.55; }
    if (s.hide) return null;
    const a = Math.round(lg(anti(s, s.t)) * 14), v = Math.round(lg(virus(s, s.t)) * 9), mem = (s.impf && s.t >= 14) ? 4 : 0, neu = s.t >= 74 ? 4 : 0, ort = i => V(-0.68 + zuf(i) * 1.36, 0.22 + zuf(i + 300) * 0.62, -0.3 + zuf(i + 600) * 0.6);
    const imp = s.impf ? 0x2f6fae : 0, D = []; const G = (o, i, w) => { o.userData.p = ort(i); o.userData.i = i; o.userData.w = w; o.position.copy(o.userData.p); k.dyn.add(o); D.push(o); return o; };
    const vc = s.erreger === 'gleich' ? 0xc44832 : 0x8a5fb8, vk = new THREE.SphereGeometry(0.042, 18, 12), vs = new THREE.ConeGeometry(0.009, 0.03, 6).translate(0, 0.052, 0), vm = k.mat(vc);
    for (let i = 0; i < v; i++) { const o = new THREE.Group(); o.add(new THREE.Mesh(vk, vm)); for (let q = 0; q < 12; q++) { const y = 1 - (q + 0.5) / 6, r = Math.sqrt(1 - y * y), w = q * 2.4, c = new THREE.Mesh(vs, vm); c.quaternion.setFromUnitVectors(V(0, 1, 0), V(Math.cos(w) * r, y, Math.sin(w) * r)); o.add(c); } G(o, i + 1, 1); }
    const ab = new THREE.CylinderGeometry(0.0075, 0.0075, 0.05, 8), am = k.mat(0x2f6fae); for (let i = 0; i < a; i++) { const o = new THREE.Group(), st = new THREE.Mesh(ab, am); st.position.y = -0.025; o.add(st); [-1, 1].forEach(q => { const m = new THREE.Mesh(ab, am); m.position.set(q * 0.018, 0.018, 0); m.rotation.z = -q * 0.75; o.add(m); }); o.rotation.set(zuf(i) * 6, zuf(i + 5) * 6, zuf(i + 9) * 6); G(o, i + 101, 1.6); }
    const zell = (n, c, off) => { for (let i = 0; i < n; i++) { const o = new THREE.Group(), h = new THREE.Mesh(new THREE.SphereGeometry(0.075, 26, 18), k.glass(c, 0.5)), ke = new THREE.Mesh(new THREE.SphereGeometry(0.045, 20, 14), k.mat(c)); h.renderOrder = 3; o.add(ke, h); G(o, off + i, 0.5); o.userData.p.y = o.position.y = 0.3 + 0.13 * i; } };
    if (mem) zell(mem, 0x2e8a6e, 401); if (neu && !schutz(s)) zell(neu, s.erreger === 'gleich' ? 0x2e8a6e : 0x7a4fa3, 431);
    const M = D.filter(o => o.userData.i >= 401); if (M.length) k.label(M[0].userData.p.clone().add(V(0, 0.08, 0)), T(L3('Gedächtniszellen', '记忆细胞', 'memory cells'))); if (v) k.label(D[0].userData.p.clone().add(V(0, 0.05, 0)), T(L3('Virus', '病毒', 'virus')));
    return { D };
  },
  frame(s, dt, r) { if (!r.D) return; uhr += dt; r.D.forEach(o => { const u = o.userData, w = u.w; o.position.set(u.p.x + 0.035 * w * Math.sin(uhr * 0.7 * w + u.i), u.p.y + 0.02 * w * Math.sin(uhr * 0.9 * w + u.i * 1.7), u.p.z + 0.03 * w * Math.cos(uhr * 0.6 * w + u.i * 2.3)); o.rotation.y += dt * 0.3 * w; }); }
};
window.Sims = window.Sims || {};
window.Sims.impfung3d = makeSim({ modell });
