/* Knee-jerk reflex and conscious movement – lesson Y-C02, built on mathe/idee/sims/kit3d.js (ES module).
   key weg: 'reflex' (muscle – spinal cord – muscle, 1.0 m) | 'bewusst' (via the brain, 2.6 m, 150 ms of processing)
   huelle: nerve fibres with insulating sheath (50 m/s) or without (1 m/s) · button los: tap with the hammer
   times: path / speed + 1 ms at the synapse (reflex) or 150 ms (brain) + 10 ms for the muscle
   seen '<weg>:<1|0>' when the signal has arrived.  Registers window.Sims.reflex3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const WEG = { reflex: 1.0, bewusst: 2.6 }, V50 = s => (s.huelle ? 50 : 1);
export const zeiten = s => { const l = WEG[s.weg] / V50(s) * 1000, u = s.weg === 'reflex' ? 1 : 150; return { l, u, m: 10, g: l + u + 10 }; };
const DAUER = s => (s.weg === 'reflex' && s.huelle ? 2.6 : 5);
const M1 = V(0.0, 0.62, 0), S1 = V(-0.5, 0.66, -0.02), H1 = V(-0.44, 1.2, 0);
const SENS = [M1, V(-0.14, 0.58, 0), V(-0.34, 0.55, 0), S1], MOT = [S1, V(-0.34, 0.49, 0.03), V(-0.12, 0.52, 0.03), V(0.05, 0.6, 0.03)], AUF = [S1, V(-0.52, 0.85, -0.02), V(-0.49, 1.03, 0), H1];
const C = p => new THREE.CatmullRomCurve3(p);
let lauf = { n: 0, t: 9 };
const modell = {
  cam: [V(0.35, 1.0, 2.25), V(-0.08, 0.64, 0)], schem: L3('Zeit vom Schlag bis zur Bewegung', '从敲击到动作的时间', 'Time from the tap to the movement'),
  init: { weg: 'reflex', huelle: true, n: 0, fin: 0 },
  ctl: {
    weg: { t: 'seg', label: L3('Weg des Signals', '信号的路线', 'Path of the signal'), opts: [['reflex', L3('Reflex', '反射', 'reflex')], ['bewusst', L3('bewusst', '有意识', 'conscious')]], on: s => { s.n = s.fin = 0; } },
    huelle: { t: 'tog', label: L3('Nervenfasern mit Hülle', '神经纤维有髓鞘', 'Nerve fibres with sheath'), on: s => { s.n = s.fin = 0; } },
    los: { t: 'btn', label: L3('Mit dem Hammer klopfen', '用小锤敲一下', 'Tap with the hammer') }
  },
  reset: s => { s.n = s.fin = 0; }, ready: s => { s.n = s.fin = 0; },
  act: { los(s, update) { s.fin = 0; const n = s.n = (s.n || 0) + 1, w = s.weg, h = s.huelle; setTimeout(() => { if (s.n === n && s.weg === w && s.huelle === h && !s.fin) { s.fin = n; update(); } }, DAUER(s) * 1000 + 450); } },
  see: s => (s.fin && !s.hide ? [s.weg + ':' + +s.huelle] : []),
  ro: s => {
    if (!s.n) return ''; if (!s.fin) return T(L3('Zeitlupe: Das Signal ist unterwegs …', '慢动作：信号正在路上……', 'slow motion: the signal is on its way …'));
    const z = zeiten(s); return fill(L3('{a} m Weg mit {v} m/s: {l} ms · ', '路程 {a} m，速度 {v} m/s：{l} ms · ', '{a} m at {v} m/s: {l} ms · '), { a: nz(WEG[s.weg]), v: V50(s), l: sg(z.l) }) + fill(s.weg === 'reflex' ? L3('Umschalten im Rückenmark {u} ms', '在脊髓中转接 {u} ms', 'switching in the spinal cord {u} ms') : L3('Verarbeiten im Gehirn {u} ms', '大脑处理 {u} ms', 'processing in the brain {u} ms'), z) + fill(L3(' · Muskel {m} ms → zusammen {g} ms', ' · 肌肉 {m} ms → 共 {g} ms', ' · muscle {m} ms → {g} ms in all'), { m: z.m, g: sg(z.g) });
  },
  draw(s, g) {
    const R = [['reflex', true, L3('Reflex', '反射', 'reflex')], ['bewusst', true, L3('bewusst', '有意识', 'conscious')], ['reflex', false, L3('Reflex ohne Hülle', '反射，无髓鞘', 'reflex, no sheath')]], c = [COL.blue, COL.violet, COL.gold];
    R.forEach(([w, h, n], i) => { const y = 32 + i * 38, z = zeiten({ weg: w, huelle: h }), an = !s.hide && s.seen.includes(w + ':' + +h), f = 170 / 1011; g.tx(110, y + 4, T(n), 9.5, 'end', w === s.weg && h === s.huelle ? 'var(--text)' : 'var(--muted)', 700); if (!an) return g.tx(122, y + 4, '?', 11, 'start'); let x = 116; [z.l, z.u, z.m].forEach((v, j) => { g.rect(x, y - 9, Math.max(0.8, v * f), 18, 'fill:' + c[j]); x += Math.max(0.8, v * f); }); g.tx(x + 5, y + 4, sg(z.g) + ' ms', 10, 'start', 'var(--text)', 700); });
    [L3('unterwegs in den Nerven', '在神经中传导', 'travelling in the nerves'), L3('umschalten / verarbeiten', '转接／处理', 'switching / processing'), L3('Muskel', '肌肉', 'muscle')].forEach((n, i) => { const x = [14, 146, 276][i]; g.rect(x, 152, 9, 9, 'fill:' + c[i]); g.tx(x + 13, 160, T(n), 8.5, 'start'); });
  },
  build(s, k) {
    const haut = o => k.glass(0xe9b795, o || 0.33), rohr = (a, b, r) => { const d = b.clone().sub(a), o = k.add(new THREE.CapsuleGeometry(r, d.length(), 10, 28), haut(), 0, 0, 0, false); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); o.renderOrder = 5; return o; };
    k.box(0.72, 0.05, 0.42, 0x7a5a3c, -0.3, 0.42, 0); [[-0.6, -0.16], [-0.6, 0.16], [0, -0.16], [0, 0.16]].forEach(p => k.box(0.04, 0.4, 0.04, 0x5f452e, p[0], 0.2, p[1]));
    rohr(V(-0.42, 0.66, 0), V(-0.42, 0.9, 0), 0.14); const kopf = k.add(new THREE.SphereGeometry(0.135, 36, 24), haut(), -0.42, 1.2, 0, false); kopf.scale.y = 1.15; kopf.renderOrder = 5; rohr(V(-0.4, 0.55, 0), V(0.1, 0.55, 0), 0.085);
    const hirn = k.ball(0.09, k.mat(0xd9a3a8, { roughness: 0.8 }), -0.43, 1.23, 0); hirn.scale.set(1.1, 0.85, 0.95); k.tube([V(-0.51, 0.5, -0.02), S1, V(-0.52, 0.85, -0.02), V(-0.49, 1.03, 0), V(-0.44, 1.18, 0)], 0.018, k.mat(0xd9b64a));
    const mus = k.add(new THREE.SphereGeometry(1, 30, 20), k.mat(0xb8433a, { roughness: 0.6 }), -0.02, 0.6, 0); mus.scale.set(0.17, 0.034, 0.05);
    const ner = (p, c) => { k.tube(C(p).getPoints(24), 0.008, k.mat(c)); if (s.huelle) for (let i = 0; i < 9; i++) { const u = (i + 0.5) / 9, q = C(p), a = q.getPoint(Math.max(0, u - 0.035)), b = q.getPoint(Math.min(1, u + 0.035)); k.rod(a, b, 0.0145, k.mat(0xf3efe2)); } };
    ner(SENS, 0x2f6fae); ner(MOT, 0xc44832);
    const G = new THREE.Group(); G.position.set(0.12, 0.55, 0); k.dyn.add(G); const add = (geo, mt, x, y) => { const o = new THREE.Mesh(geo, mt); o.position.set(x, y, 0); o.renderOrder = 5; G.add(o); return o; }; add(new THREE.CapsuleGeometry(0.062, 0.32, 10, 26), haut(0.45), 0, -0.2); const fu = add(new THREE.CapsuleGeometry(0.04, 0.11, 8, 20), haut(0.45), 0.06, -0.42); fu.rotation.z = Math.PI / 2;
    const kn = add(new THREE.SphereGeometry(0.035, 20, 14), k.mat(0xeadfc4), 0.07, 0.01); kn.scale.x = 0.6;
    const Ha = new THREE.Group(); Ha.position.set(0.55, 0.62, 0); k.dyn.add(Ha); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 12), k.mat(0x8a8f94)); st.rotation.z = Math.PI / 2; st.position.x = -0.17; Ha.add(st); const ko = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.11, 20), k.mat(0x3a3f44)); ko.position.x = -0.34; Ha.add(ko); Ha.rotation.z = -0.55;
    const P = k.ball(0.026, new THREE.MeshStandardMaterial({ color: 0xffd23c, emissive: 0xffb400, emissiveIntensity: 0.9 }), 0, 0, 0); P.visible = false; P.renderOrder = 9; P.material.depthTest = false;
    k.label(V(-0.4, 1.36, 0), T(L3('Gehirn', '大脑', 'brain'))); k.label(V(-0.6, 0.78, 0), T(L3('Rückenmark', '脊髓', 'spinal cord'))); k.label(V(0.0, 0.66, 0), T(L3('Streckmuskel', '伸肌', 'extensor muscle')));
    if (s.n !== lauf.n || !s.n) lauf = { n: s.n, t: s.n && !s.fin ? 0 : 99 };
    return { G, Ha, P, sens: C(SENS), mot: C(MOT), auf: C(AUF) };
  },
  frame(s, dt, r) {
    lauf.t += dt; const D = DAUER(s), t = lauf.t - 0.3, z = zeiten(s), u = t / D; // u = 0 tap … 1 leg starts to move
    r.Ha.rotation.z = lauf.t < 0.3 ? -0.55 + 0.75 * lauf.t / 0.3 : Math.max(-0.55, 0.2 - 1.2 * Math.max(0, t - 0.1)); if (lauf.t > 50) r.Ha.rotation.z = -0.55;
    const kick = Math.max(0, Math.min(1.2, t - D)); r.G.rotation.z = lauf.t > 50 ? 0 : 0.75 * Math.sin(Math.min(1, kick / 1.2) * Math.PI);
    r.P.visible = u >= 0 && u < 1; if (!r.P.visible) return;
    const a = z.l / z.g / 2, b = (z.u) / z.g, e = 2 * a + b; let p;
    if (s.weg === 'reflex') p = u < a ? r.sens.getPoint(u / a) : u < a + b ? S1 : u < e ? r.mot.getPoint((u - a - b) / a) : r.mot.getPoint(1);
    else { const q = a * 0.4; p = u < q ? r.sens.getPoint(u / q) : u < a ? r.auf.getPoint((u - q) / (a - q)) : u < a + b ? H1 : u < e - q ? r.auf.getPoint(1 - (u - a - b) / (a - q)) : u < e ? r.mot.getPoint((u - e + q) / q) : r.mot.getPoint(1); }
    r.P.position.copy(p); r.P.scale.setScalar(1 + 0.25 * Math.sin(lauf.t * 14));
  }
};
window.Sims = window.Sims || {};
window.Sims.reflex3d = makeSim({ modell });
