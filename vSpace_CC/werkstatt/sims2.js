/* Werkstatt, second round – 3D models of five more challenges (ES module, built on mathe/idee/sims/kit3d.js).
   Same scheme as sims.js: the design is in the sim state, lv = level, lauf = number of the test run (0: editing). Rules: regeln2.js. Exports MODI2 (modes) and MODELL2. */
import { T, L3, V, COL, THREE, fill, nz } from '../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../technik/shared/teile.js';
import * as R from './regeln2.js';
const uhr = { t: 0 }, halt = s => { s.lauf = 0; }, PI = Math.PI, GRAU = '#8a8f94', klemm = (x, a, b) => Math.max(a, Math.min(b, x));
const sl = (min, max, step, fmt, de, zh, en, vis) => ({ t: 'sl', min, max, step, fmt, label: L3(de, zh, en), vis, on: halt }), m1 = v => nz(v, 1) + ' m', ab1 = s => s.lv === 1;

/* ================= roller coaster ================= */
const adaten = s => R.pruefeAcht(s, s.lv), AT = 1.5, last = n => (n > 5 ? COL.red : n > 3 ? COL.gold : n < 0.15 ? COL.blue : COL.green);
const achterbahn = {
  cam: [V(0.25, 0.75, 2.25), V(0, 0.33, 0)], schem: L3('Bahn und Belastung in g', '轨道和受力（单位 g）', 'Track and load in g'),
  init: { H: 24, Rv: 8, R1: 7.5, R2: 7.5, hb: 6, w: 10, lv: 0, lauf: 0 },
  ctl: { H: sl(14, 40, 0.5, m1, 'Höhe am Start', '起点高度', 'Height at the start'), Rv: sl(4, 20, 0.5, m1, 'Radius im Tal', '谷底半径', 'Radius in the valley'), R1: sl(4, 16, 0.5, m1, 'Looping: Radius unten', '回环：下部半径', 'Loop: radius at the bottom'), R2: sl(3, 12, 0.5, m1, 'Looping: Radius oben', '回环：上部半径', 'Loop: radius at the top'), hb: sl(3, 14, 0.5, m1, 'Hügel: Höhe', '小丘：高度', 'Hill: height', ab1), w: sl(6, 20, 0.5, v => nz(v, 1) + ' m/s', 'Hügel gebaut für Tempo', '小丘按此速度设计', 'Hill built for speed', ab1) },
  ro: s => { const p = adaten(s); return fill(L3('Looping: {h} m hoch · Stahl: {t} t', '回环高 {h} m · 钢材 {t} t', 'Loop: {h} m high · steel: {t} t'), { h: nz(p.hoch, 1), t: nz(p.wert, 1) }); },
  draw(s, g) {
    const p = adaten(s), P = p.P, x0 = -s.H / 0.7, x1 = P.at(-1)[0], f = Math.min(320 / (x1 - x0), 108 / Math.max(s.H, p.hoch)), X = x => 10 + (x - x0) * f, Y = y => 128 - y * f; g.line(6, 129, 334, 129, 'stroke:var(--line);stroke-width:2'); g.line(X(x0), Y(0), X(0), Y(s.H), `stroke:${GRAU};stroke-width:2`);
    for (let i = 4; i < P.length; i += 4) { const n = p.N[Math.min(i, p.N.length - 1)]; g.line(X(P[i - 4][0]), Y(P[i - 4][1]), X(P[i][0]), Y(P[i][1]), `stroke:${i < p.N.length ? last(n) : GRAU};stroke-width:3.4`); }
    if (p.wo) { const q = P[p.wo]; g.s.el('circle', { cx: X(q[0]), cy: Y(q[1]), r: 7, style: `fill:none;stroke:${COL.red};stroke-width:2.4` }); }
    [[COL.blue, L3('schwebt', '失重', 'floating')], [COL.green, '1–3 g'], [COL.gold, '3–5 g'], [COL.red, L3('über 5 g', '超过 5 g', 'over 5 g')]].forEach(([c, n], i) => { g.rect(14 + i * 80, 146, 10, 10, 'fill:' + c); g.tx(28 + i * 80, 155, typeof n === 'string' ? n : T(n), 10, 'start', 'var(--text)', 600); });
  },
  build(s, k) {
    uhr.t = 0; const p = adaten(s), P = p.P, x0 = -s.H / 0.7, x1 = P.at(-1)[0], f = Math.min(2 / (x1 - x0), 0.95 / Math.max(s.H, p.hoch)), z = i => (i < p.l0 ? -0.045 : i > p.l1 ? 0.045 : -0.045 + 0.09 * (i - p.l0) / (p.l1 - p.l0)), O = i => V((P[i][0] - (x0 + x1) / 2) * f, 0.03 + Math.max(0, P[i][1]) * f, z(i)); k.box(2.3, 0.02, 0.7, 0x8fa866, 0, 0.005, 0);
    const Q = []; for (let i = 0; i < P.length; i += 3) Q.push(O(i)); [-0.014, 0.014].forEach(d => k.tube(Q.map(q => q.clone().add(V(0, 0, d))), 0.005, 0xc44832)); const st = V((x0 - (x0 + x1) / 2) * f, 0.03, -0.045); [-0.014, 0.014].forEach(d => k.rod(st.clone().add(V(0, 0, d)), O(0).add(V(0, 0, d)), 0.005, 0x6d757d));
    for (let i = 0; i < P.length; i += 22) if (P[i][1] > 1.5 && Math.cos(P[i][2]) > 0.2) k.rod(V(O(i).x, 0.015, z(i)), O(i), 0.004, 0x9aa3aa); for (let u = 0.2; u < 1; u += 0.2) { const q = st.clone().lerp(O(0), u); k.rod(V(q.x, 0.015, q.z), q, 0.004, 0x9aa3aa); }
    const w = gruppe(k, 0, 0, 0); hinein(w, k.box(0.07, 0.026, 0.036, 0x2f6fae, 0, 0.022, 0), k.ball(0.012, 0xd9a987, -0.015, 0.045, 0), k.ball(0.012, 0xd9a987, 0.015, 0.045, 0)); const o = { w, p, O }; w.position.copy(O(0)); w.rotation.z = -PI / 3; return o;
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05) * AT; const p = r.p, Z = p.zeit, e = p.ok || !p.wo ? Z.length - 1 : Math.min(p.wo, Z.length - 1), t = Math.min(uhr.t, Z[e]); let i = 1; while (i < e && Z[i] < t) i++; r.w.position.copy(r.O(i)); r.w.rotation.z = p.P[i][2]; const u = uhr.t - Z[e]; if (!p.ok && u > 0 && p.grund === 'faellt') r.w.position.y = Math.max(0.03, r.w.position.y - 0.8 * u * u); if (!p.ok && u > 0 && (p.grund === 'schwer' || p.grund === 'wirft')) r.w.position.y += 0.006 * Math.sin(uhr.t * 60); }
};

/* ================= fairy lights ================= */
const N6 = [0, 1, 2, 3, 4, 5], straenge = s => N6.map(i => ({ r: s['r' + i], b: s.lv === 1 ? s['b' + i] : 0, w: s['w' + i] })), lctl = { sel: { t: 'seg', many: true, label: L3('Strang', '灯串', 'String'), opts: N6.map(i => [i, String(i + 1)]) } }, linit = { sel: 0, lv: 0, lauf: 0 };
N6.forEach(i => { const da = s => s.sel === i; lctl['r' + i] = sl(0, 6, 1, String, `Strang ${i + 1}: rote LEDs (2 V)`, `第 ${i + 1} 串：红色 LED（2 V）`, `String ${i + 1}: red LEDs (2 V)`, da); lctl['b' + i] = sl(0, 4, 1, String, `Strang ${i + 1}: blaue LEDs (3 V)`, `第 ${i + 1} 串：蓝色 LED（3 V）`, `String ${i + 1}: blue LEDs (3 V)`, s => da(s) && s.lv === 1); lctl['w' + i] = sl(0, R.E12.length - 1, 1, v => nz(R.E12[v], 0) + ' Ω', `Strang ${i + 1}: Widerstand`, `第 ${i + 1} 串：电阻`, `String ${i + 1}: resistor`, da); Object.assign(linit, { ['r' + i]: i ? 0 : 3, ['b' + i]: 0, ['w' + i]: 9 }); });
const licht = {
  cam: [V(0.15, 1.0, 1.9), V(0, 0.36, 0)], schem: L3('Strom in jedem Strang (erlaubt: 10 bis 20 mA)', '每串的电流（允许 10–20 mA）', 'Current in every string (allowed: 10 to 20 mA)'), init: linit, ctl: lctl,
  ro: s => { const p = R.pruefeLicht(straenge(s), s.lv); return fill(s.lv ? L3('Verbaut: {r} von {a} roten, {b} von {c} blauen LEDs · Strom: {i} mA', '已用：红 {r}/{a}，蓝 {b}/{c} · 总电流 {i} mA', 'Used: {r} of {a} red, {b} of {c} blue LEDs · current: {i} mA') : L3('Verbaut: {r} von {a} LEDs · Strom: {i} mA', '已用 LED：{r}/{a} · 总电流 {i} mA', 'Used: {r} of {a} LEDs · current: {i} mA'), { r: p.rot, a: p.zr, b: p.blau, c: p.zb, i: nz(p.wert, 1) }); },
  draw(s, g) {
    const S = straenge(s), p = R.pruefeLicht(S, s.lv), X = i => 186 + klemm(i, 0, 26) * 5; g.rect(X(10), 8, 50, 152, `fill:${COL.green};opacity:.18`); [0, 10, 20].forEach(i => g.tx(X(i), 174, String(i), 9)); g.tx(326, 174, 'mA', 9, 'end');
    N6.forEach(i => { const y = 21 + i * 25.5, q = p.da.find(x => x.i === i); g.tx(8, y + 4, String(i + 1), 11, 'start', s.sel === i ? COL.gold : 'var(--muted)', 700); if (!q) return; let x = 24; for (let j = 0; j < q.r; j++, x += 15) g.dot(x, y, COL.red, 5.5); for (let j = 0; j < q.b; j++, x += 15) g.dot(x, y, COL.blue, 5.5); g.tx(172, y + 4, nz(q.V, 0) + ' V', 10, 'end', 'var(--text)', 600); const c = q.f ? COL.red : COL.green; g.line(X(q.lo), y, X(q.hi), y, `stroke:${c};stroke-width:5;opacity:.5`); g.dot(X(q.I), y, c, 5); });
  },
  build(s, k) {
    uhr.t = 0; const p = R.pruefeLicht(straenge(s), s.lv); k.box(1.9, 0.02, 0.9, 0x9a6f45, 0, 0.005, 0); k.box(1.35, 0.72, 0.03, 0x24303a, 0.2, 0.42, -0.2); k.box(0.24, 0.17, 0.13, 0x2b2f33, -0.78, 0.1, 0.05); k.cyl(0.018, 0.03, 0xc44832, -0.84, 0.2, 0.05); k.cyl(0.018, 0.03, 0x8a8f94, -0.72, 0.2, 0.05); k.label(V(-0.78, 0.24, 0.05), '12 V'); [[-0.84, -0.47, 0xc44832], [-0.72, 0.86, 0x555b61]].forEach(([x, e, c]) => { k.rod(V(x, 0.21, 0.05), V(e, 0.21, -0.17), 0.005, c); k.rod(V(e, 0.21, -0.17), V(e, 0.74, -0.17), 0.005, c); });
    const L = []; p.da.forEach(q => { const y = 0.74 - q.i * 0.1, n = q.r + q.b; k.rod(V(-0.47, y, -0.17), V(0.86, y, -0.17), 0.003, 0xb8bec4); const w = k.cyl(0.013, 0.08, 0xd9c08a, -0.36, y, -0.165); w.rotation.z = PI / 2; for (let j = 0; j < n; j++) { const c = j < q.r ? 0xff3a22 : 0x3f7fff, m = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.05, roughness: 0.3 }); k.ball(0.025, m, -0.2 + j * 0.13, y, -0.16); L.push({ m, q }); } }); return { L };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const u = Math.min(1, uhr.t / 0.8); r.L.forEach(({ m, q }) => { m.emissiveIntensity = q.f === 'hell' ? (uhr.t < 1.3 ? 2.4 * u : 0) : q.f === 'dunkel' ? 0.18 * u : 1.3 * u; if (q.f === 'hell' && uhr.t > 1.3) m.color.set(0x222222); }); }
};

/* ================= glider ================= */
const gleiter = {
  cam: [V(0.55, 0.8, 1.9), V(0, 0.42, 0)], schem: L3('Was bremst? Und wo liegt der Schwerpunkt?', '什么在产生阻力？重心在哪里？', 'What slows it down? And where is the centre of gravity?'),
  init: { b: 60, c: 10, a: 2, v: 20, g: 0, lv: 0, lauf: 0 },
  ctl: { b: sl(40, 150, 5, v => nz(v, 0) + ' cm', 'Spannweite', '翼展', 'Wingspan'), c: sl(4, 20, 1, v => nz(v, 0) + ' cm', 'Flügeltiefe', '翼弦', 'Depth of the wing'), a: sl(1, 12, 0.5, v => nz(v, 1) + '°', 'Anstellwinkel', '迎角', 'Angle of attack'), v: sl(6, 40, 2, v => nz(v, 0) + ' %', 'Leitwerk (Anteil der Flügelfläche)', '尾翼（占机翼面积）', 'Tail (share of the wing area)'), g: sl(0, 60, 1, v => nz(v, 0) + ' g', 'Gewicht in der Nase', '机头配重', 'Weight in the nose') },
  ro: s => { const p = R.pruefeGleiter(s, s.lv); return fill(L3('Masse: {m} g · Tempo: {v} m/s · Gleitzahl: {z}', '质量 {m} g · 速度 {v} m/s · 滑翔比 {z}', 'Mass: {m} g · speed: {v} m/s · glide ratio: {z}'), { m: nz(p.m, 0), v: nz(p.V, 1), z: nz(p.zahl, 1) }); },
  draw(s, g) {
    const p = R.pruefeGleiter(s, s.lv), B = [[L3('Reibung und Form', '摩擦与形状', 'friction and shape'), p.CD0, COL.blue], [L3('Wirbel vom Auftrieb', '升力产生的涡流', 'vortices from lift'), p.CDi, COL.violet]]; B.forEach(([n, w, c], i) => { const y = 16 + i * 38, d = w / p.CL; g.tx(16, y, T(n), 10, 'start', 'var(--text)', 600); g.rect(16, y + 5, Math.min(250, d / 0.2 * 250), 14, 'fill:' + c); g.tx(22 + Math.min(250, d / 0.2 * 250), y + 16, '+' + nz(d * 100, 1) + ' m', 10, 'start', 'var(--text)', 700); });
    const X = v => 170 + klemm(v, -0.45, 0.6) * 230, y = 128; g.rect(X(0.05), y - 8, X(0.3) - X(0.05), 16, `fill:${COL.green};opacity:.3`); g.line(X(-0.4), y, X(0.6), y, 'stroke:var(--muted);stroke-width:1.4'); g.dot(X(p.rand), y, p.rand < 0.05 || p.rand > 0.3 ? COL.red : COL.green, 6.5); g.tx(X(-0.4), y + 24, T(L3('schwanzlastig', '尾重', 'tail-heavy')), 10, 'start', 'var(--text)', 600); g.tx(X(0.6), y + 24, T(L3('kopflastig', '头重', 'nose-heavy')), 10, 'end', 'var(--text)', 600); g.tx(X(0.175), y - 13, T(L3('stabil', '稳定', 'stable')), 10, 'middle', COL.green, 700);
  },
  build(s, k) {
    uhr.t = 0; const f = 0.95, b = s.b / 100 * f, c = s.c / 100 * f, St = s.b * s.c * s.v / 1e6, tb = Math.sqrt(St * 4) * f, tc = tb / 4, l = R.GLEIT.arm * f, G = gruppe(k, s.lauf ? -0.75 : 0, s.lauf ? 0.75 : 0.45, 0); k.box(2.4, 0.02, 1.7, 0x9db27a, 0, -0.01, 0);
    const fl = k.box(c, 0.07 * c + 0.004, b, 0xe8cf9a, -c * 0.4 + 0.02, 0.022, 0); fl.rotation.z = s.a * PI / 180; hinein(G, fl, k.rod(V(0.24, 0, 0), V(-l - tc, 0.004, 0), 0.009, 0xb98f55), k.box(tc, 0.005, tb, 0xe8cf9a, -l, 0.012, 0), k.box(tc, tb * 0.35, 0.005, 0xc44832, -l, tb * 0.17 + 0.01, 0), k.ball(0.012 + 0.006 * Math.cbrt(s.g), 0x4a525a, 0.24, 0, 0)); if (!s.lauf) k.label(V(0, 0.6, b / 2), nz(s.b, 0) + ' cm'); else { G.scale.setScalar(0.45); k.box(0.12, 0.72, 0.12, 0x8a8f94, -0.95, 0.36, 0); } return { G, p: R.pruefeGleiter(s, s.lv) };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const t = uhr.t, p = r.p, g = p.grund, u = Math.min(1, t / 3.2), G = r.G; if (p.ok) { const fall = 0.62 * klemm(p.wert / 18, 0.15, 1); G.position.set(-0.75 + 1.7 * u, 0.75 - fall * u, 0); G.rotation.z = -fall / 1.7; return; } if (g === 'nase') { const e = Math.min(1, t / 1.4); G.position.set(-0.75 + 0.8 * e, 0.75 - 0.7 * e * e, 0); G.rotation.z = -1.2 * e; return; } if (g === 'schwanz' || g === 'abriss') { const e = Math.min(1, t / 2.6), w = Math.sin(e * PI * 3); G.position.set(-0.75 + 0.9 * e, Math.max(0.05, 0.75 + 0.12 * w * (1 - e) - 0.7 * e * e), 0); G.rotation.z = e < 1 ? 0.7 * Math.cos(e * PI * 3) : -0.4; return; } const e = Math.min(1, t / 1.6); G.position.set(-0.75 + 0.5 * e, 0.75 - 0.7 * e * e, 0); G.rotation.x = 1.4 * e; }
};

/* ================= dam ================= */
const damm = {
  cam: [V(0.75, 0.9, 1.9), V(0, 0.32, 0)], schem: L3('Querschnitt: Wo trifft die Gesamtkraft den Boden?', '横截面：合力落在地基的哪里？', 'Cross-section: where does the total force meet the ground?'),
  init: { k: 8, a: 6, u: 0, dr: false, lv: 0, lauf: 0 },
  ctl: { k: sl(4, 12, 0.5, m1, 'Breite der Krone', '坝顶宽度', 'Width of the crest'), a: sl(0, 60, 1, m1, 'Schräge zur Talseite', '下游坡脚伸出', 'Slope on the valley side'), u: sl(0, 30, 1, m1, 'Schräge zur Wasserseite', '上游坡脚伸出', 'Slope on the water side'), dr: { t: 'tog', label: L3('Drainage unter der Mauer (kostet wie 45 m³)', '坝底排水（相当于 45 m³ 的花费）', 'Drains under the wall (cost as much as 45 m³)'), vis: ab1, on: halt } },
  ro: s => { const p = R.pruefeDamm(s, s.lv); return fill(L3('Beton: {v} m³ pro Meter Mauer · Breite am Boden: {b} m', '混凝土：每米坝长 {v} m³ · 底宽 {b} m', 'Concrete: {v} m³ per metre of wall · width at the base: {b} m'), { v: nz(p.wert, 0), b: nz(p.B, 1) }); },
  draw(s, g) {
    const p = R.pruefeDamm(s, s.lv), f = Math.min(2.7, 200 / Math.max(30, p.B)), x0 = 150 - p.B * f / 2, X = x => x0 + x * f, Y = y => 138 - y * 2.7; g.poly([[4, Y(40)], [X(s.u * 40 / 42), Y(40)], [X(0), Y(0)], [4, Y(0)]], `fill:${COL.blue};opacity:.35`); g.poly([[X(0), Y(0)], [X(s.u), Y(42)], [X(s.u + s.k), Y(42)], [X(p.B), Y(0)]], 'fill:var(--muted)'); g.rect(0, Y(0), 340, 6, 'fill:var(--line)');
    if (p.B > 0) g.rect(X(p.B / 3), Y(0), p.B / 3 * f, 6, `fill:${COL.green}`); if (s.lv === 1) { const A = 26 * (s.dr ? 1 / 3 : 1); g.poly([[X(0), Y(0) + 8], [X(0), Y(0) + 8 + A], [X(p.B), Y(0) + 8]], `fill:${COL.violet};opacity:.45`); }
    const x = X(klemm(p.x, -4, p.B + 8)), dx = p.P / Math.max(1, p.N) * 60; g.line(x - dx, Y(0) - 60, x, Y(0) - 3, `stroke:${COL.red};stroke-width:3`); g.dot(x, Y(0), COL.red, 5); g.tx(334, 22, fill(L3('Halt: {h}-fach', '抗滑：{h} 倍', 'Grip: {h} times'), { h: nz(p.halt, 2) }), 11, 'end', p.halt < 1.4 ? COL.red : COL.green, 700); g.tx(334, 36, T(L3('nötig: 1,4-fach', '需要：1.4 倍', 'needed: 1.4 times')), 9, 'end', 'var(--muted)', 600); g.tx(334, 176, T(L3('grün: mittleres Drittel', '绿色：中间三分之一', 'green: middle third')), 9, 'end', COL.green, 700);
  },
  build(s, k) {
    uhr.t = 0; const m = 0.0155, p = R.pruefeDamm(s, s.lv), x0 = -p.B * m / 2, z = 0.8, G = gruppe(k, x0, 0.06, 0), sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(p.B * m, 0); sh.lineTo((s.u + s.k) * m, 42 * m); sh.lineTo(s.u * m, 42 * m); sh.closePath(); hinein(G, k.add(new THREE.ExtrudeGeometry(sh, { depth: z, bevelEnabled: false }), 0xb5b1a8, 0, 0, -z / 2)); k.box(2.4, 0.06, z, 0x8a7a62, 0, 0.03, 0); k.box(1.2 - p.B * m / 2, 0.012, z, 0x8fa866, 0.6 + p.B * m / 4, 0.066, 0);
    const w = k.add(new THREE.BoxGeometry(1, 1, 1), k.glass(0x3f8fc4, 0.6), 0, 0, 0); w.renderOrder = 4; const pegel = h => { const xr = x0 + s.u * m * h / 42 / 2; w.scale.set(xr + 1.2, Math.max(0.001, h * m), z - 0.01); w.position.set((xr - 1.2) / 2, 0.06 + h * m / 2, 0); }; pegel(s.lauf ? 0 : 40); [[0.75, 0.2], [0.95, -0.15]].forEach(([x, q]) => { k.box(0.09, 0.06, 0.07, 0xe8d9bc, x, 0.1, q); k.add(new THREE.ConeGeometry(0.07, 0.045, 4), 0xa8492c, x, 0.152, q); }); return { G, p, pegel, x0, m };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const t = uhr.t, p = r.p, auf = Math.min(1, t / 2.4); r.pegel(40 * auf); const e = t - 2.4; if (p.ok || e < 0) return; if (p.grund === 'rutscht') r.G.position.x = r.x0 + Math.min(0.35, 0.3 * e * e); else { const w = -Math.min(p.grund === 'riss' ? 0.1 : 0.9, 0.35 * e * e), B = p.B * r.m; r.G.rotation.z = w; r.G.position.set(r.x0 + B - B * Math.cos(w), 0.06 - B * Math.sin(w), 0); } }
};

/* ================= house ================= */
const TEILE = [['w', L3('Wände', '墙', 'walls')], ['d', L3('Dach', '屋顶', 'roof')], ['b', L3('Boden', '地面', 'floor')], ['f', L3('Fenster', '窗', 'windows')], ['l', L3('Lüften', '通风', 'airing')]], cm = v => nz(v, 0) + ' cm';
const haus = {
  cam: [V(1.0, 0.95, 1.8), V(0, 0.32, 0)], schem: L3('Wohin geht die Wärme im Winter? (kWh)', '冬天热量去哪儿了？（kWh）', 'Where does the heat go in winter? (kWh)'),
  init: { w: 4, d: 4, b: 0, f: 2, s: 8, lv: 0, lauf: 0 },
  ctl: { w: sl(0, 30, 2, cm, 'Dämmung der Wände', '墙体保温', 'Insulation of the walls'), d: sl(0, 40, 2, cm, 'Dämmung des Dachs', '屋顶保温', 'Insulation of the roof'), b: sl(0, 20, 2, cm, 'Dämmung des Bodens', '地面保温', 'Insulation of the floor'), f: { t: 'seg', label: L3('Fensterscheiben', '窗玻璃层数', 'Panes in the windows'), opts: [[2, '2'], [3, '3']], on: halt }, s: sl(2, 40, 2, v => nz(v, 0) + ' m²', 'Fenster nach Süden', '朝南的窗', 'Windows facing south') },
  ro: s => { const p = R.pruefeHaus(s, s.lv); return fill(L3('Kosten: {p} € von {g} €', '花费：{p} 欧元（预算 {g} 欧元）', 'Cost: €{p} of €{g}'), { p: nz(p.preis, 0), g: nz(R.HAUS.geld[s.lv], 0) }); },
  draw(s, g) {
    const p = R.pruefeHaus(s, s.lv), M = Math.max(6000, ...Object.values(p.verlust)); TEILE.forEach(([q, n], i) => { const y = 14 + i * 24, w = p.verlust[q] / M * 190; g.tx(74, y + 10, T(n), 10, 'end', 'var(--text)', 600); g.rect(80, y, w, 14, `fill:${COL.red}`); g.tx(85 + w, y + 11, nz(p.verlust[q], 0), 10, 'start', 'var(--text)', 700); }); g.tx(74, 144, T(L3('geschenkt', '白得的热', 'for free')), 10, 'end', 'var(--text)', 600); g.rect(80, 134, p.nutz / M * 190, 14, `fill:${COL.gold}`); g.tx(85 + p.nutz / M * 190, 145, '−' + nz(p.nutz, 0), 10, 'start', 'var(--text)', 700); const a = p.preis / R.HAUS.geld[s.lv]; g.rect(80, 160, 240, 8, 'fill:var(--line)'); g.rect(80, 160, Math.min(1, a) * 240, 8, `fill:${a > 1 ? COL.red : COL.green}`); g.tx(74, 168, '€', 10, 'end', 'var(--text)', 700);
  },
  build(s, k) {
    uhr.t = 0; const p = R.pruefeHaus(s, s.lv), e = q => 0.004 + q * 0.0016, B = 0.8, H = 0.44, D = 0.62, y0 = 0.04 + e(s.b); k.box(2.3, 0.02, 1.7, 0xf2f5f7, 0, 0.005, 0); k.box(B + 0.06, e(s.b), D + 0.06, 0xe6c65a, 0, 0.02 + e(s.b) / 2, 0); k.box(B, H, D, 0xe8d9bc, 0, y0 + H / 2, 0); const dw = e(s.w); if (s.w) k.box(B + 2 * dw, H - 0.02, D + 2 * dw, k.glass(0xe6c65a, 0.45), 0, y0 + H / 2, 0);
    const dach = (c, o) => { const sh = new THREE.Shape(), b = B / 2 + 0.05 + o; sh.moveTo(-b, 0); sh.lineTo(b, 0); sh.lineTo(0, 0.3 + o * 1.3); sh.closePath(); const q = k.add(new THREE.ExtrudeGeometry(sh, { depth: D + 0.08, bevelEnabled: false }), c, 0, y0 + H, -D / 2 - 0.04); return q; }; dach(0xa8492c, 0); if (s.d) dach(k.glass(0xe6c65a, 0.45), e(s.d));
    const fl = s.s / 40, nf = Math.max(1, Math.round(s.s / 5)), sp = Math.ceil(nf / 2), hh = 0.16, bb = Math.min(0.17, 0.62 * fl / nf / hh * 1.1 + 0.03); for (let i = 0; i < nf; i++) { const r = Math.floor(i / sp), c = i % sp; k.box(bb, hh, 0.012, k.mat(0x9fd0ff, { emissive: 0xffd27a, emissiveIntensity: 0.35 }), (c - (sp - 1) / 2) * (0.74 / Math.max(sp, 3)), y0 + 0.12 + r * 0.2, D / 2 + dw + 0.004); }
    const so = k.ball(0.09, new THREE.MeshStandardMaterial({ color: 0xffd24a, emissive: 0xffc21a, emissiveIntensity: s.lv ? 0.25 : 1 }), 0.95, 1.0, 0.75); if (s.lv) k.add(new THREE.ConeGeometry(0.5, 0.9, 5), 0x8f9aa3, 0.95, 0.44, -0.3); const pf = (q, a, b) => { const w = klemm(p.verlust[q] / 6000, 0.05, 1.5), z = a.clone().lerp(b, Math.min(1, 0.35 + w * 0.6)); k.arrow(a, z, 0.006 + 0.012 * w, 0xc44832); };
    pf('w', V(-B / 2 - dw, y0 + 0.24, 0.1), V(-1.0, y0 + 0.24, 0.1)); pf('d', V(-0.12, y0 + H + 0.24, 0), V(-0.42, y0 + H + 0.62, 0)); pf('b', V(-0.2, 0.06, D / 2 + 0.05), V(-0.2, 0.03, D / 2 + 0.5)); pf('f', V(0.28, y0 + 0.3, D / 2 + dw + 0.02), V(0.4, y0 + 0.36, D / 2 + 0.55)); const flocke = [...Array(26)].map((_, i) => k.ball(0.008, 0xffffff, ((i * 37) % 23) / 11 - 1.05, ((i * 17) % 13) / 13 + 0.05, ((i * 29) % 17) / 11 - 0.75)); return { so, flocke };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const w = 0.4 + (uhr.t % 2) / 2 * 2.3; r.so.position.set(1.25 * Math.cos(w), 0.25 + 0.85 * Math.sin(w), 0.75); r.flocke.forEach((o, i) => { o.position.y -= dt * (0.18 + 0.02 * (i % 5)); if (o.position.y < 0.02) o.position.y = 1.05; }); }
};
export const MODI2 = { achterbahn, licht, gleiter, damm, haus };
export const MODELL2 = {
  achterbahn: { pruefe: adaten, dauer: s => { const p = adaten(s), Z = p.zeit; return (p.ok || !p.wo ? Z.at(-1) : Z[Math.min(p.wo, Z.length - 1)]) / AT + 0.8; }, keys: ['H', 'Rv', 'R1', 'R2', 'hb', 'w'] },
  licht: { pruefe: s => R.pruefeLicht(straenge(s), s.lv), dauer: () => 2, keys: N6.flatMap(i => ['r' + i, 'b' + i, 'w' + i]) },
  gleiter: { pruefe: s => R.pruefeGleiter(s, s.lv), dauer: s => (R.pruefeGleiter(s, s.lv).ok ? 3.4 : 2.8), keys: ['b', 'c', 'a', 'v', 'g'] },
  damm: { pruefe: s => R.pruefeDamm(s, s.lv), dauer: s => (R.pruefeDamm(s, s.lv).ok ? 2.7 : 4), keys: ['k', 'a', 'u', 'dr'] },
  haus: { pruefe: s => R.pruefeHaus(s, s.lv), dauer: () => 4, keys: ['w', 'd', 'b', 'f', 's'] }
};
