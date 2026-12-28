/* Blood vessels – lesson Y-C12, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'druck' (pressure along the way) | 'tempo' (total cross-section and speed) | 'bein' (valves and muscle pump in the leg)
   druck, tempo: ort 1 aorta … 5 vena cava       seen 'd:<ort>' or 'v:<ort>'
   bein: haltung 'steh' | 'geh', klappe 'heil' | 'kaputt'       seen 'b:<haltung>:<klappe>'
   Registers window.Sims.ader3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = (...x) => s => x.includes(s.teil); let uhr = 0;
/** mean pressure in mmHg, total cross-section in cm², speed in cm/s; area · speed is about 80 cm³/s everywhere */
export const ORTE = [null, { p: 100, a: 4, v: 20 }, { p: 90, a: 20, v: 4 }, { p: 25, a: 2500, v: 0.03 }, { p: 8, a: 80, v: 1 }, { p: 3, a: 8, v: 10 }], FUSS = { 'steh:heil': 90, 'steh:kaputt': 90, 'geh:heil': 25, 'geh:kaputt': 60 };
const ON = [null, L3('Aorta', '主动脉', 'aorta'), L3('Arterien', '动脉', 'arteries'), L3('Kapillaren', '毛细血管', 'capillaries'), L3('Venen', '静脉', 'veins'), L3('Hohlvene', '腔静脉', 'vena cava')], OX = [0, -0.86, -0.44, 0, 0.44, 0.86], VZ = [0, 0.5, 0.3, 0.035, 0.12, 0.36];
const OC = ['', COL.red, COL.red, COL.violet, COL.blue, COL.blue], YM = 0.5;
const modell = {
  cam: [V(0.0, 0.95, 2.1), V(0, 0.46, 0)], schem: L3('Messwerte', '测量值', 'Readings'),
  init: { teil: 'druck', ort: 1, haltung: 'steh', klappe: 'heil' },
  ctl: {
    ort: { t: 'seg', many: true, label: L3('Messstelle', '测量位置', 'Measuring point'), opts: [1, 2, 3, 4, 5].map(i => [i, ON[i]]), vis: w('druck', 'tempo') },
    haltung: { t: 'seg', label: L3('Der Mensch', '这个人', 'The person'), opts: [['steh', L3('steht still', '站着不动', 'stands still')], ['geh', L3('geht', '走路', 'walks')]], vis: w('bein') },
    klappe: { t: 'seg', label: L3('Venenklappen', '静脉瓣', 'Valves in the vein'), opts: [['heil', L3('dicht', '关得严', 'tight')], ['kaputt', L3('undicht', '关不严', 'leaky')]], vis: w('bein') }
  },
  see: s => (s.hide ? [] : s.teil === 'bein' ? [`b:${s.haltung}:${s.klappe}`] : [(s.teil === 'druck' ? 'd:' : 'v:') + s.ort]),
  ro: s => { if (s.teil === 'bein') return fill(L3('Druck in der Fußvene: {p} mmHg', '脚部静脉压力：{p} mmHg', 'pressure in the vein of the foot: {p} mmHg'), { p: FUSS[s.haltung + ':' + s.klappe] }); const o = ORTE[s.ort]; return s.teil === 'druck' ? fill(L3('{n}: mittlerer Druck {p} mmHg', '{n}：平均压力 {p} mmHg', '{n}: mean pressure {p} mmHg'), { n: T(ON[s.ort]), p: o.p }) : fill(L3('{n}: alle zusammen {a} cm² Querschnitt, Tempo {v} cm/s', '{n}：总横截面积 {a} cm²，流速 {v} cm/s', '{n}: together {a} cm² of cross-section, speed {v} cm/s'), { n: T(ON[s.ort]), a: nz(o.a, 0), v: nz(o.v, 2) }); },
  draw(s, g) {
    if (s.teil === 'bein') { g.tx(170, 16, T(L3('Druck in der Fußvene in mmHg', '脚部静脉的压力（mmHg）', 'pressure in the vein of the foot in mmHg')), 9.5, 'middle', 'var(--text)', 700); [['steh:heil', L3('steht', '站着', 'stands')], ['geh:heil', L3('geht', '走路', 'walks')], ['steh:kaputt', L3('steht, undicht', '站着，不严', 'stands, leaky')], ['geh:kaputt', L3('geht, undicht', '走路，不严', 'walks, leaky')]].forEach(([n, l], i) => { const x = 28 + i * 78, da = (s.seen.includes('b:' + n) && !(s.hide && n[0] === 'g')) || (!s.hide && s.haltung + ':' + s.klappe === n), an = s.haltung + ':' + s.klappe === n; if (da) { g.rect(x, 146 - FUSS[n] * 1.2, 50, FUSS[n] * 1.2, `fill:${COL.blue};opacity:${an ? 1 : 0.5}`); g.tx(x + 25, 140 - FUSS[n] * 1.2, FUSS[n], 11, 'middle', 'var(--text)', 700); } else g.tx(x + 25, 138, '?', 14, 'middle', COL.red, 700); g.tx(x + 25, 161, T(l), 8.5, 'middle', an ? COL.red : 'var(--text)', 600); }); return; }
    const dr = s.teil === 'druck'; g.tx(dr ? 170 : 128, 16, T(dr ? L3('mittlerer Druck in mmHg', '平均压力（mmHg）', 'mean pressure in mmHg') : L3('alle zusammen: Querschnitt', '合计：横截面积', 'together: cross-section')), 9.5, 'middle', 'var(--text)', 700); if (!dr) g.tx(262, 16, T(L3('Tempo in cm/s', '流速（cm/s）', 'speed in cm/s')), 9.5, 'middle', 'var(--text)', 700);
    if (s.hide) return g.tx(170, 100, '?', 30, 'middle', COL.red, 700);
    for (let i = 1; i <= 5; i++) { const da = s.seen.includes((dr ? 'd:' : 'v:') + i) || s.ort === i, an = s.ort === i, o = ORTE[i];
      if (dr) { const x = 18 + (i - 1) * 63; if (da) { g.rect(x, 146 - o.p * 1.08, 46, o.p * 1.08, `fill:${OC[i]};opacity:${an ? 1 : 0.55}`); g.tx(x + 23, 141 - o.p * 1.08, o.p, 11, 'middle', 'var(--text)', 700); } else g.tx(x + 23, 138, '?', 14, 'middle', COL.red, 700); g.tx(x + 23, 161, T(ON[i]), 8.5, 'middle', an ? COL.red : 'var(--text)', 600); }
      else { const y = 40 + (i - 1) * 28; g.tx(12, y + 4, T(ON[i]), 9.5, 'start', an ? COL.red : 'var(--text)', 700); if (da) { g.tx(160, y + 4, nz(o.a, 0) + ' cm²', 10.5, 'end', 'var(--text)', 600); g.rect(196, y - 7, Math.max(1, o.v * 4.6), 14, `fill:${OC[i]};opacity:${an ? 1 : 0.55}`); g.tx(202 + o.v * 4.6, y + 4, nz(o.v, 2), 10.5, 'start', 'var(--text)', 700); } else g.tx(196, y + 5, '?', 13, 'start', COL.red, 700); } }
  },
  build(s, k) {
    const h = s.hide;
    if (s.teil === 'bein') {
      const x0 = -0.05, haut = k.glass(0xe3b592, 0.28), K = [0.3, 0.55, 0.8], ge = s.haltung === 'geh'; const bein = new THREE.LatheGeometry([[0.13, 0.08], [0.13, 0.16], [0.2, 0.4], [0.24, 0.6], [0.2, 0.85], [0.21, 1.0]].map(p => new THREE.Vector2(p[0], p[1])), 48); k.add(bein, haut, x0, 0, 0); const fu = k.add(new THREE.SphereGeometry(1, 30, 20), haut, x0 - 0.11, 0.06, 0); fu.scale.set(0.27, 0.06, 0.11);
      k.rod(V(x0 - 0.13, 0.1, -0.06), V(x0 - 0.13, 0.98, -0.06), 0.026, 0xeee6d3); const mu = [-1, 1].map(q => { const m = k.add(new THREE.SphereGeometry(1, 28, 20), 0xa8473e, x0 + 0.05 + q * 0.112, 0.58, 0.02); m.scale.set(0.045, 0.26, 0.075); return m; });
      const X = x0 + 0.05; k.rod(V(X, 0.07, 0.05), V(X, 1.0, 0.05), 0.06, k.glass(0x5a80d8, 0.3)); const fl = K.map(y => [-1, 1].map(q => { const g = new THREE.Group(); g.position.set(X + q * 0.057, y, 0.05); const m = new THREE.Mesh(new THREE.BoxGeometry(s.klappe === 'heil' ? 0.058 : 0.034, 0.012, 0.085), k.mat(0xffd34d)); m.position.x = -q * (s.klappe === 'heil' ? 0.029 : 0.017); g.add(m); k.dyn.add(g); return [g, q]; }));
      const z = []; for (let i = 0; i < 26; i++) z.push([k.ball(0.014, 0x2c4590, X, 0, 0.05), i / 26, (i * 0.618 % 1 - 0.5) * 0.075, (i * 0.382 % 1 - 0.5) * 0.06]);
      k.label(V(X + 0.2, 1.0, 0.05), T(L3('zum Herzen', '流向心脏', 'to the heart'))); k.arrow(V(X, 1.02, 0.05), V(X, 1.16, 0.05), 0.012, COL.blue); k.label(V(X + 0.28, 0.54, 0.05), T(L3('Klappe', '瓣膜', 'valve'))); k.rod(V(X + 0.2, 0.56, 0.05), V(X + 0.03, 0.55, 0.06), 0.003, 0x333a40); k.label(V(x0 - 0.36, 0.62, 0), T(L3('Wadenmuskel', '小腿肌肉', 'calf muscle'))); k.rod(V(x0 - 0.26, 0.62, 0), V(x0 - 0.05, 0.6, 0.05), 0.003, 0x333a40);
      k.label(V(X + 0.42, 0.13, 0.1), h ? '?' : FUSS[s.haltung + ':' + s.klappe] + ' mmHg'); k.rod(V(X + 0.28, 0.13, 0.1), V(X + 0.02, 0.11, 0.06), 0.003, 0x333a40); return { mu, fl, z, X, ge, kap: s.klappe === 'kaputt' };
    }
    const rot = 0xc23a32, blau = 0x3b57a8, W = [], yA = [0.2, 0, -0.2], zA = [-0.05, 0.08, -0.05]; k.rod(V(-1.02, YM, 0), V(-0.68, YM, 0), 0.078, k.glass(rot, 0.6)); k.rod(V(0.68, YM, 0), V(1.02, YM, 0), 0.092, k.glass(blau, 0.6)); k.ball(0.079, k.glass(rot, 0.6), -0.68, YM, 0); k.ball(0.093, k.glass(blau, 0.6), 0.68, YM, 0);
    const ga = k.glass(rot, 0.6), gv = k.glass(blau, 0.6); yA.forEach((y, a) => { k.tube([V(-0.68, YM + y * 0.1, 0), V(-0.56, YM + y * 0.75, zA[a] * 0.7), V(-0.44, YM + y, zA[a]), V(-0.28, YM + y * 1.05, zA[a])], 0.036, ga); k.tube([V(0.68, YM + y * 0.1, 0), V(0.56, YM + y * 0.75, zA[a] * 0.7), V(0.44, YM + y, zA[a]), V(0.28, YM + y * 1.05, zA[a])], 0.046, gv); });
    for (let i = 0; i < 27; i++) { const a = Math.floor(i / 9), j = i % 9, y = YM + yA[a] * 1.05, yy = y + (Math.floor(j / 3) - 1) * 0.062, zz = zA[a] + (j % 3 - 1) * 0.075, wo = q => 0.012 * Math.sin(i * 2.3 + q * 9), P = [V(-0.28, y, zA[a]), V(-0.2, (y + yy) / 2, (zz + zA[a]) / 2), V(-0.12, yy + wo(1), zz), V(0, yy + wo(2), zz), V(0.12, yy + wo(3), zz), V(0.2, (y + yy) / 2, (zz + zA[a]) / 2), V(0.28, y, zA[a])]; k.tube(P.slice(0, 4), 0.0065, 0xc05a55); k.tube(P.slice(3), 0.0065, 0x6a65b0);
      if (s.teil === 'tempo' && !h) { const e = new THREE.CatmullRomCurve3([V(-1.0, YM + yA[a] * 0.1, (j % 3 - 1) * 0.03), V(-0.68, YM + yA[a] * 0.1, 0), V(-0.44, YM + yA[a], zA[a]), ...P, V(0.44, YM + yA[a], zA[a]), V(0.68, YM + yA[a] * 0.1, 0), V(1.0, YM + yA[a] * 0.1, (j % 3 - 1) * 0.04)]); W.push([k.ball(0.014, 0xb3251f, 0, 0, 0), e, i * 0.37 % 1]); } }
    [-0.7, 0.7].forEach(x => { k.rod(V(x, 0.02, -0.02), V(x, YM - 0.09, -0.02), 0.014, 0x59616a); k.cyl(0.08, 0.02, 0x59616a, x, 0.01, -0.02); }); [1, 2, 3, 4, 5].forEach(i => k.label(V(OX[i], i === 3 ? 0.14 : i === 2 || i === 4 ? 0.13 : 0.27, 0.1), T(ON[i])));
    if (!h) { const x = OX[s.ort], r = [0, 0.11, 0.3, 0.33, 0.31, 0.125][s.ort], t = k.add(new THREE.TorusGeometry(1, 0.012 / r, 10, 60), 0xe3a13a, x, YM, 0); t.scale.set(r * 0.62, r, r); t.rotation.y = Math.PI / 2; const o = ORTE[s.ort]; k.label(V(x, YM + r + 0.05, 0), s.teil === 'druck' ? o.p + ' mmHg' : nz(o.v, 2) + ' cm/s'); }
    k.arrow(V(-0.25, 0.98, 0), V(0.25, 0.98, 0), 0.01, 0x8a8f94); return { W, zeit: 0 };
  },
  frame(s, dt, o) {
    const d = Math.min(dt, 0.1); uhr += d;
    if (o.W) { o.W.forEach(e => { const p = e[1].getPoint(e[2]), x = Math.abs(p.x), v = p.x < 0 ? (x > 0.66 ? VZ[1] : x > 0.26 ? VZ[2] : VZ[3]) : x > 0.66 ? VZ[5] : x > 0.26 ? VZ[4] : VZ[3]; e[2] = (e[2] + d * v / 2) % 1; e[0].position.copy(e[1].getPoint(e[2])); }); return; }
    if (!o.mu) return; const t = (uhr * 0.7) % 1, druck = o.ge && !s.hide ? Math.max(0, Math.sin(2 * Math.PI * t)) : 0; o.mu.forEach(m => { m.scale.x = 0.045 + 0.018 * druck; m.scale.y = 0.26 - 0.02 * druck; }); const ge = o.ge && !s.hide, auf = ge ? (t < 0.5 ? 1 : 0) : 0.35;
    o.fl.forEach((r, i) => r.forEach(([g, q]) => { const a = o.kap ? 0.75 : i === 0 && ge ? 1 - auf : auf; g.rotation.z = -q * (0.1 + 1.15 * a); })); const v = ge ? (t < 0.5 ? 0.34 : o.kap ? -0.24 : 0.02) : 0.03; o.z.forEach(e => { e[1] = (e[1] + d * v + 1) % 1; e[0].position.set(o.X + e[2] * 0.9, 0.09 + 0.88 * e[1], 0.05 + e[3]); });
  }
};
window.Sims = window.Sims || {};
window.Sims.ader3d = makeSim({ modell });
