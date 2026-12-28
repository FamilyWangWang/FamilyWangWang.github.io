/* Polder – lesson GM-B01, built on mathe/idee/sims/kit3d.js (ES module). Sea level = 0 m, polder floor = −4 m.
   key teil: 'bau' (making a polder in 4 steps) | 'pumpe' (rain + seepage against pumps) | 'senkung' (drained peat sinks 1 cm per year)
   bau:     schritt 0 sea | 1 dyke | 2 pumped dry | 3 ditches | 4 fields            seen 'b:<schritt>'
   pumpe:   regen 0…20 mm per day step 5, pumpen 0|1|2 (12 mm per day each), seepage 2 mm per day; anstieg = 10 days, mm   seen 'p:<regen>:<pumpen>'
   senkung: jahre 0…400 step 100; ground +0.5 m − 1 m per 100 years                 seen 't:<jahre>'
   Registers window.Sims.polder3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block } from '../../shared/relief.js';
import { haus, baum, regen } from '../../shared/orte.js';
export const anstieg = (r, p) => Math.max(0, (r + 2 - 12 * p) * 10), boden = j => 0.5 - j / 100;
const w = x => s => s.teil === x, ST = [L3('flaches Meer', '浅海', 'shallow sea'), L3('Deich gebaut', '筑起堤坝', 'dyke built'), L3('leer gepumpt', '抽干海水', 'pumped dry'), L3('Gräben gezogen', '挖好排水沟', 'ditches dug'), L3('Felder und Höfe', '农田和农庄', 'fields and farms')];
const YS = 0.34, M = 0.035; let uhr = 0;
const modell = {
  cam: [V(0.15, 1.15, 1.95), V(0, 0.25, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', schritt: 0, regen: 0, pumpen: 0, jahre: 0 },
  ctl: {
    schritt: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(ST[v]), label: L3('Schritt', '步骤', 'Step'), vis: w('bau') },
    regen: { t: 'sl', min: 0, max: 20, step: 5, fmt: v => v + ' mm', label: L3('Regen pro Tag', '每天降雨', 'Rain per day'), vis: w('pumpe') },
    pumpen: { t: 'seg', label: L3('Pumpen', '水泵', 'Pumps'), opts: [[0, L3('aus', '关', 'off')], [1, L3('eine', '一台', 'one')], [2, L3('zwei', '两台', 'two')]], vis: w('pumpe') },
    jahre: { t: 'sl', min: 0, max: 400, step: 100, fmt: v => fill(L3('{v} Jahre', '{v} 年', '{v} years'), { v }), label: L3('Entwässert seit', '排水已有', 'Drained for'), vis: w('senkung') }
  },
  see: s => (s.hide ? [] : s.teil === 'bau' ? ['b:' + s.schritt] : s.teil === 'pumpe' ? [`p:${s.regen}:${s.pumpen}`] : ['t:' + s.jahre]),
  ro: s => { if (s.teil === 'bau') return T(ST[s.schritt]) + ' · ' + T(s.schritt < 2 ? L3('Boden 4 m unter Wasser', '水底在水面下 4 m', 'floor 4 m under water') : L3('Boden 4 m unter dem Meeresspiegel', '地面比海平面低 4 m', 'floor 4 m below sea level'));
    if (s.teil === 'pumpe') { const a = anstieg(s.regen, s.pumpen); return a ? fill(L3('Nach 10 Tagen steht das Wasser {a} mm höher.', '10 天后水位升高 {a} mm。', 'After 10 days the water is {a} mm higher.'), { a }) : T(L3('Die Pumpen schaffen es: Der Wasserstand bleibt gleich.', '水泵应付得了：水位保持不变。', 'The pumps manage: the water level stays the same.')); }
    return fill(L3('Boden bei {b} m, Meer bei 0 m', '地面 {b} m，海面 0 m', 'ground at {b} m, sea at 0 m'), { b: (boden(s.jahre) > 0 ? '+' : '') + nz(boden(s.jahre), 1) }); },
  draw(s, g) {
    if (s.teil === 'bau') { const n = s.hide ? 0 : s.schritt, B = 108; g.tx(170, 16, T(L3('Schnitt durch Deich und Polder', '堤坝和圩田的剖面', 'Section through dyke and polder')), 9.5, 'middle', 'var(--text)', 700); g.poly([[16, 150], [16, 124], [90, 116], [300, B + 4], [324, 60], [324, 150]], 'fill:#b99a6b'); g.poly(n > 1 ? [[16, 70], [92, 70], [92, 116], [16, 124]] : [[16, 70], [318, 70], [300, B + 4], [90, 116], [16, 124]], `fill:${COL.blue};opacity:.5`); if (n > 0) g.poly([[72, 118], [98, 50], [112, 50], [142, 113]], 'fill:#7da356;stroke:var(--text);stroke-width:.6'); g.line(16, 70, 324, 70, `stroke:${COL.red};stroke-dasharray:4 3;stroke-width:1`); g.tx(320, 66, '0 m', 9, 'end', COL.red, 700); g.tx(220, 128, '−4 m', 9.5, 'middle', '#3a2c18', 700); if (n > 2) [165, 205, 245, 285].forEach(x => g.rect(x, 108, 6, 7, 'fill:' + COL.blue)); return; }
    if (s.teil === 'pumpe') { const P = s.hide ? 0 : 12 * s.pumpen, R = s.regen, z = [[L3('Regen', '降雨', 'rain'), R, COL.blue], [L3('Sickerwasser', '渗水', 'seepage'), 2, COL.gold], [L3('Pumpen schaffen', '水泵能力', 'pumps manage'), P, COL.green]]; g.tx(170, 16, T(L3('Wasser pro Tag in mm', '每天的水量（mm）', 'Water per day in mm')), 9.5, 'middle', 'var(--text)', 700); z.forEach(([n, v, c], i) => { const y = 34 + i * 34; g.tx(16, y + 10, T(n), 9, 'start', 'var(--text)', 600); g.rect(120, y, v * 7, 14, 'fill:' + c); g.tx(126 + v * 7, y + 11, v + ' mm', 9.5, 'start', 'var(--text)', 700); }); g.line(16, 138, 324, 138, 'stroke:var(--line)'); g.tx(170, 158, s.hide ? '?' : fill(L3('nach 10 Tagen: +{a} mm', '10 天后：+{a} mm', 'after 10 days: +{a} mm'), { a: anstieg(R, s.pumpen) }), 11, 'middle', anstieg(R, s.pumpen) && !s.hide ? COL.red : COL.green, 700); return; }
    const A = g.axes({ x0: 0, x1: 400, y0: -4, y1: 1, xs: [100, 200, 300, 400], ys: [-4, -3, -2, -1, 0, 1], xl: '', l: 36, t: 28, b: 150 }); g.tx(180, 14, T(L3('Höhe des Bodens in m über dem Meer', '地面高度（海平面以上，m）', 'Height of the ground in m above the sea')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 170, T(L3('Jahre', '年', 'years')), 9, 'end'); if (s.hide) return; s.seen.filter(x => x[0] === 't').forEach(x => A.dot(+x.slice(2), boden(+x.slice(2)), COL.red, 4));
  },
  build(s, k) {
    const h = s.hide, t = s.teil, n = t === 'bau' ? (h ? 0 : s.schritt) : 4, bo = t === 'senkung' ? YS + M * boden(h ? 0 : s.jahre) : 0.2, dt = 0.12, X0 = -0.28, gr = n > 2 ? [0.02, 0.22, 0.42] : [], Z = 0.46, tro = n > 1;
    const H = (x, z) => { const l = x < -0.5 ? 0.12 : 0.12 + (0.2 - 0.12) * Math.min(1, (x + 0.5) / 0.2), a = x < X0 ? l : x < 0.62 ? bo : bo + (YS + 0.05 - bo) * Math.min(1, (x - 0.62) / 0.12); let y = t === 'senkung' && x > 0.6 ? bo : a; if (n > 0) { const q = Math.abs(x - X0), d = YS + dt - Math.max(0, q - 0.035) * (x < X0 ? 1.6 : 2.2); y = Math.max(y, d); } if (x > X0 + 0.1) gr.forEach(g => { if (Math.abs(x - g) < 0.012) y -= 0.035; }); return y; };
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 340, nz: 30, H, y0: 0.02, side: t === 'senkung' ? 0x6d523a : 0xa98a5c, color: (x, z, y) => { if (n > 0 && Math.abs(x - X0) < 0.12 && y > (x < X0 ? 0.2 : bo + 0.01)) return 0x7da356; if (x < X0) return 0xd6c596; if (n < 2) return x > 0.7 ? 0x8fb564 : 0xd6c596; if (n < 4) return x > 0.7 ? 0x8fb564 : 0x9a8062; if (x > 0.66) return 0x8fb564; if (x < X0 + 0.14) return 0x7da356; const i = gr.filter(g => x > g).length; return [0x9cc063, 0xd9b84f, 0x7fae58, 0xc4a05a][(i + (z > 0 ? 2 : 0)) % 4]; } });
    const wa = k.glass(0x2f78bd, 0.55), xe = tro ? X0 : 0.72, see = k.box(xe + 0.85 - (tro ? 0.075 : 0), 0.002, 2 * Z - 0.002, wa, (xe - 0.85 - (tro ? 0.075 : 0)) / 2, YS, 0); see.castShadow = false; block(k, () => YS, x => Math.min(YS, H(x, Z)), -0.85, xe, Z, Z + 0.003, wa, 120);
    if (t === 'senkung') { k.box(1.1, 0.07, 0.004, k.mat(0xe0cd98, { roughness: 0.9 }), 0.3, 0.055, Z + 0.002); }
    gr.forEach(g => { const b = k.box(0.022, 0.002, 2 * Z - 0.002, 0x3f86c4, g, bo - 0.012, 0); b.castShadow = false; });
    if (tro && t !== 'senkung') { const x = X0 + 0.13, y = bo + 0.01, z = 0.22; k.cyl(0.03, 0.15, 0xd8cbb0, x, y + 0.075, z); const c = k.add(new THREE.ConeGeometry(0.036, 0.04, 12), k.mat(0x6b4a2c), x, y + 0.17, z); c.castShadow = true; }
    let fl = null; if (tro && t !== 'senkung') { fl = new THREE.Group(); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.1, 0.004), k.mat(0xf2ead8)); b.position.set(Math.sin(i * Math.PI / 2) * 0.055, Math.cos(i * Math.PI / 2) * 0.055, 0); b.rotation.z = -i * Math.PI / 2; fl.add(b); } fl.position.set(X0 + 0.13, bo + 0.16, 0.262); k.dyn.add(fl); }
    if (n > 3) { [[0.12, -0.25], [0.32, 0.02], [0.52, -0.3]].forEach(([x, z]) => { haus(k, x, bo, z, 1.15); baum(k, x + 0.06, bo, z - 0.05); }); }
    let r = null; if (t === 'pumpe') { const a = h ? 0 : anstieg(s.regen, s.pumpen), y = bo + 0.002 + a * 0.00035; if (a) { const b = k.box(0.9, 0.002, 2 * Z - 0.002, k.glass(0x2f78bd, 0.5), 0.2, y, 0); b.castShadow = false; block(k, () => y, x => Math.min(y, H(x, Z)), X0 + 0.05, 0.68, Z, Z + 0.003, k.glass(0x2f78bd, 0.5), 80); } if (s.regen) r = regen(k, s.regen * 9, X0 + 0.1, 0.84, 0.22, 0.85, Z - 0.03); for (let i = 0; i < (h ? 0 : s.pumpen); i++) { const z = 0.05 - i * 0.24, P = [V(X0 + 0.2, bo + 0.02, z), V(X0 + 0.09, bo + 0.06, z), V(X0 + 0.02, YS + 0.15, z), V(X0 - 0.06, YS + 0.13, z), V(X0 - 0.13, YS + 0.02, z)]; k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 30, 0.014, 8), k.mat(0x5a6b78, { metalness: 0.4, roughness: 0.45 }), 0, 0, 0); } k.arrow(V(X0 - 0.16, 0.1, Z + 0.02), V(X0 + 0.22, 0.13, Z + 0.02), 0.007, 0x2f78bd); k.label(V(X0 + 0.02, 0.06, Z + 0.03), T(L3('Sickerwasser', '渗水', 'seepage'))); }
    if (t === 'senkung') { k.rod(V(0.32, 0.07, 0.36), V(0.32, YS + 0.045, 0.36), 0.008, 0x8d1f1f); k.ball(0.014, 0xc0392b, 0.32, YS + 0.045, 0.36); k.label(V(0.32, YS + 0.1, 0.36), T(L3('Pfahl im festen Sand', '打在坚硬沙层里的桩', 'post in firm sand'))); k.label(V(0.75, bo + 0.03, -0.1), T(L3('Torfboden', '泥炭土', 'peat soil'))); }
    k.label(V(-0.7, YS + 0.03, 0.2), T(L3('Meer', '海', 'sea'))); if (n > 0) k.label(V(X0, YS + 0.17, -0.2), T(L3('Deich', '堤坝', 'dyke'))); if (tro && t !== 'senkung') k.label(V(0.6, bo + 0.05, 0.3), T(L3('Polder', '圩田', 'polder')));
    return { fl, r };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (o.fl) o.fl.rotation.z = -uhr * 0.9; if (o.r) o.r.step(uhr); }
};
window.Sims = window.Sims || {};
window.Sims.polder3d = makeSim({ modell });
