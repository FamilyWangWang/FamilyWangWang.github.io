/* Altitude zones – lesson D-B09, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'berg' (climb the Alps or the Andes) | 'warm' (a 3000 m peak in the Alps, warmer climate)
   berg: ort 'alpen' | 'anden', hoehe 0…6000 m step 100 (stops at the summit); yearly mean T = T0 − 6 °C per km      seen 'h:<ort>:<hoehe>', 'null:<ort>' (T = 0 °C)
   warm: plus 0…4 °C, step 1; every zone moves up by 1000/6 ≈ 167 m per °C                              seen 'w:<plus>'
   Registers window.Sims.stufen3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { wuerfel } from '../../shared/relief.js';
export const ORT = {
  alpen: { n: L3('Alpen (Mont Blanc)', '阿尔卑斯山（勃朗峰）', 'Alps (Mont Blanc)'), t0: 12, top: 4800, z: [[0, 0x5f9a48, L3('Laub- und Mischwald', '阔叶林和混交林', 'broadleaf and mixed forest')], [1200, 0x2f6b3c, L3('Nadelwald', '针叶林', 'conifer forest')], [2000, 0xa3b45c, L3('Matten, Zwergsträucher', '高山草甸', 'alpine meadows')], [2900, 0xf2f6f9, L3('Fels, Schnee und Eis', '岩石、雪和冰', 'rock, snow and ice')]] },
  anden: { n: L3('Anden am Äquator (Chimborazo)', '赤道附近的安第斯山（钦博拉索山）', 'Andes at the equator (Chimborazo)'), t0: 27, top: 6300, z: [[0, 0x1f7a3a, L3('Regenwald, Bananen', '热带雨林，香蕉', 'rainforest, bananas')], [1000, 0x5f9a48, L3('Bergwald, Kaffee', '山地森林，咖啡', 'mountain forest, coffee')], [2000, 0x8aa84a, L3('Nebelwald, Kartoffeln', '云雾林，土豆', 'cloud forest, potatoes')], [3500, 0xc4b468, L3('Grasland Páramo', '高寒草原', 'páramo grassland')], [4800, 0xf2f6f9, L3('Schnee und Eis', '雪和冰', 'snow and ice')]] } };
export const temp = (o, h) => ORT[o].t0 - 0.006 * h, hebung = p => p * 1000 / 6, hh = s => Math.min(s.hoehe, ORT[s.ort].top);
export const stufe = (o, h, d = 0) => { let r = 0; ORT[o].z.forEach((q, i) => { if (h >= (i ? q[0] + d : 0)) r = i; }); return r; };
const w = x => s => s.teil === x, css = c => '#' + c.toString(16).padStart(6, '0'), rd = x => Math.round(x / 10) * 10;
const modell = {
  cam: [V(0.2, 1.35, 2.0), V(0, 0.36, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'berg', ort: 'alpen', hoehe: 0, plus: 0 },
  ctl: {
    ort: { t: 'seg', many: true, label: L3('Gebirge', '山脉', 'Mountains'), opts: Object.keys(ORT).map(x => [x, ORT[x].n]), vis: w('berg') },
    hoehe: { t: 'sl', min: 0, max: 6000, step: 100, fmt: v => sg(v) + ' m', label: L3('Höhe über dem Meer', '海拔', 'Height above sea level'), vis: w('berg') },
    plus: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => '+' + v + ' °C', label: L3('Es wird wärmer um', '气温升高', 'It gets warmer by'), vis: w('warm') }
  },
  see: s => (s.hide ? [] : s.teil === 'berg' ? [`h:${s.ort}:${hh(s)}`, ...(Math.abs(temp(s.ort, hh(s))) < 0.05 ? ['null:' + s.ort] : [])] : ['w:' + s.plus]),
  ro: s => { if (s.teil === 'berg') { const h = hh(s); return fill(L3('{h} m · Jahresmittel {t} °C · {z}', '{h} m · 年平均 {t} °C · {z}', '{h} m · yearly mean {t} °C · {z}'), { h: sg(h), t: nz(temp(s.ort, h), 1), z: T(ORT[s.ort].z[stufe(s.ort, h)][2]) }); }
    const d = hebung(s.plus); return fill(L3('Waldgrenze etwa {a} m · Schneegrenze etwa {b} m · {c}', '林线约 {a} m · 雪线约 {b} m · {c}', 'tree line about {a} m · snow line about {b} m · {c}'), { a: sg(rd(2000 + d)), b: sg(rd(2900 + d)), c: T(2900 + d < 3000 ? L3('Gipfel weiß', '山顶是白的', 'summit white') : L3('kein Schnee, der den Sommer übersteht', '没有能熬过夏天的雪', 'no snow survives the summer')) }); },
  draw(s, g) {
    if (s.teil === 'berg') { const M = h => 158 - h * 0.0208; g.tx(170, 13, T(L3('Höhenstufen: ? = noch nicht besucht', '垂直带：？ = 还没去过', 'Altitude zones: ? = not visited yet')), 9.5, 'middle', 'var(--text)', 700); Object.keys(ORT).forEach((o, j) => { const x = 40 + j * 152, q = ORT[o]; q.z.forEach((z, i) => { const e = i < q.z.length - 1 ? q.z[i + 1][0] : q.top, k = !s.hide && s.seen.some(a => { const [t, b, h] = a.split(':'); return t === 'h' && b === o && stufe(o, +h) === i; }); g.rect(x, M(e), 26, M(z[0]) - M(e) - 0.8, k ? 'fill:' + css(z[1]) : 'fill:none;stroke:var(--line)'); g.tx(x + 30, (M(e) + M(z[0])) / 2 + 3, k ? T(z[2]) : '?', 8, 'start', k ? 'var(--text)' : 'var(--muted)', 600); }); g.tx(x + 13, 171, T(o === 'alpen' ? L3('Alpen', '阿尔卑斯', 'Alps') : L3('Anden', '安第斯', 'Andes')), 9, 'middle', 'var(--text)', o === s.ort ? 700 : 500); if (o === s.ort) g.poly([[x - 2, M(hh(s))], [x - 10, M(hh(s)) - 4], [x - 10, M(hh(s)) + 4]], 'fill:' + COL.red); }); [0, 2000, 4000, 6000].forEach(h => g.tx(28, M(h) + 3, sg(h / 1000), 8, 'end')); g.tx(28, 22, 'km', 8, 'end'); return; }
    const X = p => 70 + p * 58, Y = h => 156 - h * 0.044; g.tx(170, 13, T(L3('Gipfel 3000 m: Was wächst wo?', '3000 m 的山峰：哪里长什么？', '3000 m peak: what grows where?')), 9.5, 'middle', 'var(--text)', 700); [0, 1000, 2000, 3000].forEach(h => g.tx(34, Y(h) + 3, sg(h) + ' m', 8, 'end')); for (let p = 0; p <= 4; p++) { const k = !s.hide && s.seen.includes('w:' + p), d = hebung(p); if (k) ORT.alpen.z.forEach((z, i) => { const a = i ? z[0] + d : 0, e = Math.min(3000, i < 3 ? ORT.alpen.z[i + 1][0] + d : 3000); if (e > a) g.rect(X(p) - 20, Y(e), 40, Y(a) - Y(e), 'fill:' + css(z[1])); }); else { g.rect(X(p) - 20, Y(3000), 40, Y(0) - Y(3000), 'fill:none;stroke:var(--line)'); g.tx(X(p), 95, '?', 13); } g.tx(X(p), 170, '+' + p + ' °C', 9, 'middle', 'var(--text)', p === s.plus ? 700 : 500); }
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.92 }, o)), wa = s.teil === 'warm', o = wa ? 'alpen' : s.ort, q = ORT[o], top = wa ? 3000 : q.top, d = wa && !s.hide ? hebung(s.plus) : 0, KM = wa ? 0.27 : 0.13, y0 = 0.05, HT = top / 1000 * KM, R = 0.74;
    const n = 110, P = [], C = [], I = [], c = new THREE.Color(), prof = r => (1 - r) ** 1.25, gr = (a, r) => 0.055 * Math.sin(a * 7 + 1) * Math.sin(Math.PI * r) + 0.03 * Math.sin(a * 13 + r * 9) * Math.sin(Math.PI * r);
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n * 1.5; i++) { const r = j / n, a = i / (n * 1.5) * Math.PI * 2, y = Math.max(0, HT * Math.min(1, prof(r) + gr(a, r))); P.push(R * 1.05 * r * Math.cos(a), y0 + y, R * 0.7 * r * Math.sin(a)); const h = y / KM * 1000 + 70 * Math.sin(a * 17 + r * 30); c.set(s.hide ? 0x9a9a94 : q.z[stufe(o, h, d)][1]); const f = 0.93 + 0.12 * wuerfel(i * 31 + j * 17); C.push(c.r * f, c.g * f, c.b * f); }
    const W = Math.floor(n * 1.5) + 1; for (let j = 0; j < n; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i, b = a + W; I.push(a, a + 1, b, a + 1, b + 1, b); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); k.add(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, side: THREE.DoubleSide }), 0, 0, 0); k.box(1.72, 0.05, 1.16, m(s.hide ? 0x9a9a94 : q.z[0][1]), 0, 0.025, 0);
    const xs = -0.8; k.box(0.012, HT + 0.02, 0.012, 0x3a4046, xs, y0 + HT / 2, 0.3); for (let h = 0; h <= top; h += 1000) { k.box(0.05, 0.006, 0.014, 0x3a4046, xs, y0 + h / 1000 * KM, 0.3); if (h % (wa ? 1000 : 2000) === 0) k.label(V(xs, y0 + h / 1000 * KM - 0.02, 0.3), sg(h) + ' m'); }
    if (!wa && !s.hide) { const h = hh(s), u = 1 - Math.min(1, h / top) ** 0.8, a = 1.25; let r = u; for (let i = 0; i < 40; i++) { const y = Math.max(0, HT * Math.min(1, prof(r) + gr(a, r))) / KM * 1000; r += (y - h) / top * 0.3; r = Math.max(0, Math.min(1, r)); } const x = R * 1.05 * r * Math.cos(a), z = R * 0.7 * r * Math.sin(a), y = y0 + h / 1000 * KM; k.cyl(0.014, 0.05, 0xc0392b, x, y + 0.03, z); k.ball(0.016, 0xe8bf9c, x, y + 0.07, z); k.label(V(x + 0.02, y + 0.09, z), nz(temp(s.ort, h), 1) + ' °C'); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.stufen3d = makeSim({ modell });
