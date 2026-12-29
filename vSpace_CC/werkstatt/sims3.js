/* Werkstatt, third round – 3D models of five more challenges (ES module, built on mathe/idee/sims/kit3d.js).
   Same scheme as sims2.js: the design is in the sim state, lv = level, lauf = number of the test run (0: editing). Rules: regeln3.js. Exports MODI3 (modes) and MODELL3. */
import { T, L3, V, COL, THREE, fill, nz } from '../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../technik/shared/teile.js';
import * as R from './regeln3.js';
const uhr = { t: 0 }, halt = s => { s.lauf = 0; }, PI = Math.PI, RAD = PI / 180, klemm = (x, a, b) => Math.max(a, Math.min(b, x)), ab1 = s => s.lv === 1;
const sl = (min, max, step, fmt, de, zh, en, vis) => ({ t: 'sl', min, max, step, fmt, label: L3(de, zh, en), vis, on: halt }), m1 = v => nz(v, 1) + ' m', cm = v => nz(v, 0) + ' cm';
const mensch = (k, x, z, h, c = 0x2f6fae) => { k.cyl(h * 0.13, h * 0.72, c, x, h * 0.36 + 0.01, z, 14); k.ball(h * 0.13, 0xd9a987, x, h * 0.86, z); };

/* ================= trebuchet ================= */
const bp = s => R.pruefeBlide(s, s.lv), FX = x => -0.95 + x * 0.0118, FS = 2.4;
const blide = {
  cam: [V(0.1, 1.0, 2.25), V(0, 0.4, 0)], schem: L3('Flugbahn des Steins', '石弹的飞行轨迹', 'Path of the stone'),
  init: { M: 800, L: 6, l: 1.5, S: 4, e: 40, lv: 0, lauf: 0 },
  ctl: { M: sl(100, 2000, 10, v => nz(v, 0) + ' kg', 'Gegengewicht', '配重', 'Counterweight'), L: sl(4.5, 12, 0.5, m1, 'Langer Arm', '长臂', 'Long arm'), l: sl(0.5, 3.5, 0.1, m1, 'Kurzer Arm', '短臂', 'Short arm'), S: sl(2, 10, 0.5, m1, 'Schlinge', '投石索', 'Sling'), e: sl(0, 90, 5, v => nz(v, 0) + '°', 'Die Schlinge öffnet bei', '投石索松开的角度', 'The sling opens at') },
  ro: s => { const p = bp(s); return fill(L3('Gewicht und Balken: {w} kg · Abwurf mit {v} m/s unter {a}°', '配重加木臂：{w} kg · 抛出速度 {v} m/s，仰角 {a}°', 'Weight and beam: {w} kg · thrown at {v} m/s, angle {a}°'), { w: nz(p.wert, 0), v: nz(p.tempo, 0), a: nz(p.winkel, 0) }); },
  draw(s, g) {
    const p = bp(s), f = 1.9, X = x => 24 + x * f, Y = y => 150 - y * f, lv = s.lv; g.line(4, 151, 336, 151, 'stroke:var(--line);stroke-width:2'); if (lv) { const { x, h } = R.BLIDE.mauer; g.rect(X(x) - 3, Y(h), 6, h * f, 'fill:var(--muted)'); g.rect(X(R.BLIDE.hof[0]), 150, (R.BLIDE.hof[1] - R.BLIDE.hof[0]) * f, 6, 'fill:' + COL.green); } else { g.line(X(R.BLIDE.ziel), 110, X(R.BLIDE.ziel), 151, `stroke:${COL.green};stroke-width:3`); g.tx(X(R.BLIDE.ziel), 104, '150 m', 10, 'middle', COL.green, 700); }
    [0, 50, 100, 150].forEach(x => g.tx(X(x), 170, String(x), 9)); if (!s.lauf) { g.tx(170, 60, T(L3('Teste, um die Bahn zu sehen.', '点“测试”看轨迹。', 'Test to see the path.')), 11, 'middle', 'var(--muted)', 600); return; }
    for (let i = 6; i < p.flug.length; i += 6) { const a = p.flug[i - 6], b = p.flug[i]; if (a[0] < -8 || b[0] > 164) break; g.line(X(a[0]), Y(a[1]), X(b[0]), Y(Math.max(0, b[1])), `stroke:${p.ok ? COL.green : COL.red};stroke-width:2.6`); } if (p.X > -8 && p.X < 164) g.dot(X(p.X), 150, p.ok ? COL.green : COL.red, 5);
  },
  build(s, k) {
    uhr.t = 0; const p = bp(s), f = 0.082, x0 = -0.35, h = R.BLIDE.h * f, zb = -0.3; k.box(2.4, 0.02, 1.7, 0x9db27a, 0, -0.004, 0); [-0.09, 0.09].forEach(z => { k.rod(V(x0 - 0.17, 0, zb + z), V(x0, h + 0.02, zb + z), 0.014, 0x6a4527); k.rod(V(x0 + 0.17, 0, zb + z), V(x0, h + 0.02, zb + z), 0.014, 0x6a4527); }); k.box(0.5, 0.025, 0.24, 0x6a4527, x0, 0.012, zb); k.rod(V(x0, h, zb - 0.1), V(x0, h, zb + 0.1), 0.012, 0x3a3a3a);
    const G = gruppe(k, x0, h, zb), d = 0.01 + 0.00045 * R.balken(s), q = 0.05 * Math.cbrt(s.M / 100); hinein(G, k.box(d, (s.L + s.l) * f, d, 0x8a5a34, 0, (s.l - s.L) * f / 2, 0), k.box(q, q, Math.min(0.16, q), 0x6d757d, 0, s.l * f, 0)); const Q = gruppe(k, 0, 0, 0); hinein(Q, k.rod(V(0, 0, 0), V(0, -s.S * f, 0), 0.004, 0xcfc3a0)); const st = k.ball(0.022, 0x4a4a4a, 0, 0, 0); hinein(Q, st); st.position.set(0, -s.S * f, 0);
    const lage = (a, b) => { G.rotation.z = -a; Q.position.set(x0 - s.L * f * Math.sin(a), h - s.L * f * Math.cos(a), zb); Q.rotation.z = b; }; lage(p.s.weg[0].a, p.s.weg[0].b); mensch(k, x0 + 0.42, zb - 0.1, 0.14);
    k.box(2.1, 0.012, 0.3, 0xd8c79a, 0.05, 0.004, 0.55); const B = R.BLIDE; if (s.lv) { k.box(0.02, B.mauer.h * 0.0118, 0.26, 0x9a948a, FX(B.mauer.x), B.mauer.h * 0.0059, 0.55); k.box((B.hof[1] - B.hof[0]) * 0.0118, 0.006, 0.26, 0x2e8a6e, FX((B.hof[0] + B.hof[1]) / 2), 0.013, 0.55); k.label(V(FX(B.mauer.x), B.mauer.h * 0.0118 + 0.06, 0.55), '35 m'); } else { k.box(0.012, 0.14, 0.26, k.glass(0x2e8a6e, 0.7), FX(B.ziel), 0.07, 0.55); k.label(V(FX(B.ziel), 0.2, 0.55), '150 m'); } k.box(0.03, 0.05, 0.05, 0x6a4527, FX(0), 0.03, 0.55);
    const kl = k.ball(0.014, 0xc44832, FX(0), 0.06, 0.55); kl.visible = false; return { p, lage, st, kl };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const p = r.p, W = p.s.weg, te = W.at(-1).t, t = uhr.t * 0.8; let i = 0; while (i < W.length - 1 && W[i + 1].t < t) i++; r.lage(W[i].a, W[i].b); if (t < te || p.s.fehl) return; r.st.visible = false; const j = Math.min(p.flug.length - 1, Math.floor((uhr.t - te / 0.8) * FS * 100)), q = p.flug[j]; r.kl.visible = Math.abs(q[0]) < 175; let [x, y] = q; if (s.lv && p.grund === 'mauer' && x > R.BLIDE.mauer.x) { x = R.BLIDE.mauer.x - 1; y = Math.max(0, p.hm - (j / p.flug.length) * 40); } r.kl.position.set(FX(x), 0.02 + Math.max(0, y) * 0.0118, 0.55); }
};

/* ================= wind turbine ================= */
const wp = s => R.pruefeWind(s, s.lv), KOST = [['rotor', L3('Rotor', '叶轮', 'rotor')], ['turm', L3('Turm', '塔', 'tower')], ['gen', L3('Generator', '发电机', 'generator')], ['rest', L3('Bau, Kabel', '地基、电缆', 'site, cable')]];
const wind = {
  cam: [V(0.55, 0.85, 2.3), V(0, 0.52, 0)], schem: L3('Leistung bei jedem Wind, und wie oft er weht', '每种风速下的功率，以及它出现的多少', 'Power at every wind, and how often it blows'),
  init: { r: 30, h: 60, p: 3, n: 3, u: 7, lv: 0, lauf: 0 },
  ctl: { r: sl(20, 90, 2, v => nz(v, 0) + ' m', 'Länge der Flügel', '叶片长度', 'Length of the blades'), h: sl(40, 160, 5, v => nz(v, 0) + ' m', 'Höhe der Nabe', '轮毂高度', 'Height of the hub'), p: sl(0.5, 8, 0.25, v => nz(v, 2) + ' MW', 'Größe des Generators', '发电机功率', 'Size of the generator'), n: sl(1, 5, 1, String, 'Zahl der Flügel', '叶片数', 'Number of blades'), u: sl(3, 12, 0.5, v => nz(v, 1), 'Flügelspitze : Wind (Schnelllaufzahl)', '叶尖速度 ÷ 风速', 'Blade tip : wind (tip speed ratio)') },
  ro: s => { const p = wp(s); return fill(L3('Strom im Jahr: {e} GWh · Baukosten: {g} Mio. € · {c} ct je kWh', '年发电量 {e} GWh · 造价 {g} 百万欧元 · 每千瓦时 {c} 欧分', 'Electricity a year: {e} GWh · cost: €{g} million · {c} ct per kWh'), { e: nz(p.E, 1), g: nz(p.geld, 1), c: nz(p.wert, 2) }); },
  draw(s, g) {
    const p = wp(s), X = v => 26 + v * 6.9, Y = y => 128 - y * 100 / 8; p.Pv.forEach(([v, P, f]) => { if (v < 28) g.rect(X(v - 0.25), 128 - f * 1900, 2.9, f * 1900, `fill:${COL.blue};opacity:.28`); }); const q = p.Pv.filter(x => x[0] < 28); q.forEach((a, i) => { if (i) g.line(X(q[i - 1][0]), Y(q[i - 1][1]), X(a[0]), Y(a[1]), `stroke:${COL.red};stroke-width:2.6`); }); g.line(26, 128, 222, 128, 'stroke:var(--text);stroke-width:1.4'); g.line(26, 20, 26, 128, 'stroke:var(--text);stroke-width:1.4'); [0, 10, 20].forEach(v => g.tx(X(v), 141, String(v), 9)); g.tx(222, 141, 'm/s', 9, 'end'); [4, 8].forEach(v => g.tx(22, Y(v) + 3, String(v), 9, 'end')); g.tx(30, 16, 'MW', 9, 'start');
    g.rect(26, 152, 9, 9, 'fill:' + COL.red); g.tx(39, 160, T(L3('Leistung', '功率', 'power')), 10, 'start', 'var(--text)', 600); g.rect(104, 152, 9, 9, `fill:${COL.blue};opacity:.4`); g.tx(117, 160, T(L3('Häufigkeit', '出现频率', 'how often')), 10, 'start', 'var(--text)', 600);
    KOST.forEach(([a, n], i) => { const y = 22 + i * 34, w = p.preis[a]; g.tx(236, y, T(n), 10, 'start', 'var(--text)', 600); g.rect(236, y + 5, Math.min(62, w * 14), 11, 'fill:' + COL.gold); g.tx(240 + Math.min(62, w * 14), y + 14, nz(w, 1), 10, 'start', 'var(--text)', 700); });
  },
  build(s, k) {
    uhr.t = 0; const f = 0.0047, H = s.h * f, rr = s.r * f, p = wp(s); k.box(2.4, 0.02, 1.6, s.lv ? 0x8fa866 : 0xcdbb8a, 0, -0.004, 0); if (!s.lv) k.box(2.4, 0.012, 0.6, 0x4c88b8, 0, 0.004, -0.55); else for (let i = 0; i < 26; i++) { const x = ((i * 37) % 23) / 10 - 1.1, z = ((i * 19) % 13) / 13 * 0.75 - 0.75; if (Math.abs(x) > 0.1) k.add(new THREE.ConeGeometry(0.035, 0.11, 7), 0x3f6b46, x, 0.055, z); }
    [[0.7, 0.45], [0.88, 0.3], [0.98, 0.52]].forEach(([x, z]) => { k.box(0.055, 0.03, 0.05, 0xe8d9bc, x, 0.015, z); k.add(new THREE.ConeGeometry(0.045, 0.025, 4), 0xa8492c, x, 0.043, z); });
    const w = 0.01 + rr * 0.035; k.add(new THREE.CylinderGeometry(w * 0.6, w * 1.2, H, 20), 0xeef0f1, 0, H / 2, 0); const q = 0.02 + 0.006 * Math.sqrt(s.p); k.box(q * 1.3, q, q * 2.6, 0xdfe3e6, 0, H, 0.01); const G = gruppe(k, 0, H, q * 1.3 + 0.02); hinein(G, k.ball(q * 0.62, 0xc44832, 0, 0, 0)); const br = rr * 0.55 / (s.n * s.u) * 1.6 + 0.004;
    for (let i = 0; i < s.n; i++) { const b = new THREE.Group(), sh = new THREE.Shape(); sh.moveTo(-br * 0.3, 0.01); sh.lineTo(br * 0.7, rr * 0.18); sh.lineTo(br * 0.12, rr); sh.lineTo(-br * 0.12, rr); sh.lineTo(-br * 0.3, 0.01); const m = k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.005, bevelEnabled: false }), 0xf6f7f8, 0, 0, 0); b.add(m); b.rotation.z = i * 2 * PI / s.n; G.add(b); }
    if (s.lv) { const y = R.WIND.ort[1].max * f; k.rod(V(-0.8, y, 0), V(0.8, y, 0), 0.004, 0xc44832); k.label(V(-0.8, y + 0.05, 0), '180 m'); } k.label(V(w + 0.09, H * 0.5, 0), nz(s.h, 0) + ' m'); return { G, om: Math.min(R.WIND.spitze, s.u * p.vm) / s.r };
  },
  frame(s, dt, r) { const v = s.lauf ? (uhr.t += Math.min(dt, 0.05), Math.min(1, uhr.t)) : 0.12; r.G.rotation.z -= Math.min(dt, 0.05) * r.om * v; }
};

/* ================= telescope ================= */
const tp = s => R.pruefeRohr(s, s.lv);
const rohr = {
  cam: [V(0.35, 0.95, 2.5), V(0, 0.48, 0)], schem: L3('Blick durch das Fernrohr', '望远镜里看到的', 'View through the telescope'),
  init: { D: 40, f: 100, o: 25, lv: 0, lauf: 0 },
  ctl: { D: sl(10, 200, 1, v => nz(v, 0) + ' mm', 'Öffnung (Durchmesser)', '口径', 'Opening (diameter)'), f: sl(20, 500, 5, cm, 'Brennweite', '焦距', 'Focal length'), o: sl(4, 60, 1, v => nz(v, 0) + ' mm', 'Brennweite des Okulars', '目镜焦距', 'Focal length of the eyepiece') },
  ro: s => { const p = tp(s); return fill(L3('Vergrößerung: {m}-fach · Unschärfe: {b}″ (erlaubt {z}″)', '放大 {m} 倍 · 模糊 {b}″（允许 {z}″）', 'Magnification: {m} times · blur: {b}″ (allowed {z}″)'), { m: nz(p.M, 0), b: nz(p.blur, 1), z: nz(R.ROHR.ziel[s.lv], 1) }); },
  draw(s, g) {
    const p = tp(s), z = R.ROHR.ziel[s.lv], cx = 92, cy = 88, E = (a, st) => g.s.el('ellipse', { ...a, style: st }), px = p.M * (s.lv ? 0.085 : 0.045), mm = s.lv ? Math.min(40, px * 0.9) : Math.min(3, px), bl = Math.min(16, p.blur * mm * (s.lv ? 0.15 : 0.3)), hell = klemm(p.pup / 0.8, 0.15, 1), F = `filter:blur(${bl.toFixed(1)}px);opacity:${hell.toFixed(2)};`; g.s.el('circle', { cx, cy, r: 78, style: 'fill:#070a12;stroke:var(--line);stroke-width:2' });
    if (!s.lv) { const q = mm; E({ cx, cy, rx: 9 * q, ry: 8.4 * q }, F + 'fill:#e9cf94'); g.s.el('ellipse', { cx, cy, rx: 17 * q, ry: 6 * q, transform: `rotate(-14 ${cx} ${cy})`, style: F + `fill:none;stroke:#d9c08a;stroke-width:${3.6 * q}` }); } else { const d = 1.4 * mm, rs = klemm(p.blur * mm * 0.35, 1.5, 40); [[-1, '#ffe2a8'], [1, '#bcd6ff']].forEach(([v, c]) => g.s.el('circle', { cx: cx + v * d / 2, cy, r: rs, style: F + 'fill:' + c })); }
    g.tx(190, 22, T(L3('Was macht unscharf?', '什么造成模糊？', 'What causes the blur?')), 10, 'start', 'var(--text)', 700); [[L3('Beugung (Öffnung klein)', '衍射（口径小）', 'diffraction (small opening)'), p.beug, COL.blue], [s.lv ? L3('Spiegelform (Kugel)', '镜面形状（球面）', 'mirror shape (sphere)') : L3('Farbränder (Linse)', '色差（透镜）', 'colour fringes (lens)'), p.fehler, COL.violet]].forEach(([n, w, c], i) => { const y = 44 + i * 34; g.tx(190, y, T(n), 10, 'start', 'var(--text)', 600); const b = Math.min(100, w / z * 60); g.rect(190, y + 5, b, 11, 'fill:' + c); g.tx(194 + b, y + 14, nz(w, 1) + '″', 10, 'start', 'var(--text)', 700); }); g.line(250, 47, 250, 98, `stroke:${COL.green};stroke-width:2;stroke-dasharray:4 3`);
    [[L3('Lichtbündel', '光束宽度', 'light beam'), nz(p.pup, 2) + ' mm', p.pup >= R.ROHR.pupille[0]], [L3('Vergrößerung', '放大', 'magnification'), nz(p.M, 0) + '×', p.M * z >= R.ROHR.auge]].forEach(([n, w, ok], i) => { g.tx(190, 126 + i * 20, T(n), 10, 'start', 'var(--text)', 600); g.tx(330, 126 + i * 20, w, 11, 'end', ok ? COL.green : COL.red, 700); });
  },
  build(s, k) {
    uhr.t = 0; const f = Math.min(0.42, 1.75 / (s.f / 100 + 0.2)), L = (s.f / 100 + (s.lv ? 0.06 : 0)) * f, d = Math.max(0.012, s.D / 1000 * f * 0.65), w = 24 * RAD, G = gruppe(k, 0, 0.62, 0); k.box(2.4, 0.02, 1.5, 0x3f5a4a, 0, -0.004, 0);
    const ro = k.add(new THREE.CylinderGeometry(d + 0.006, d + 0.006, L, 28, 1, true), new THREE.MeshStandardMaterial({ color: s.lv ? 0x2f6fae : 0x9a6a3a, side: THREE.DoubleSide, roughness: 0.5, transparent: true, opacity: 0.55 }), 0, 0, 0); ro.rotation.z = -PI / 2; hinein(G, ro); const an = (a, b, c) => { const o = k.rod(a, b, 0.0035, c); hinein(G, o); };
    if (!s.lv) { const li = k.ball(d + 0.004, k.glass(0xbfe3ff, 0.75), L / 2, 0, 0); li.scale.x = 0.25; const ok = k.cyl(0.012, 0.05, 0x222222, -L / 2 - 0.02, 0, 0); ok.rotation.z = PI / 2; hinein(G, li, ok); [-1, 1].forEach(v => { an(V(L / 2 + 0.25, v * d, 0), V(L / 2, v * d, 0), 0xf2d24a); an(V(L / 2, v * d, 0), V(-L / 2, 0, 0), 0xf2d24a); }); }
    else { const sp = k.cyl(d + 0.003, 0.012, 0xdfe8ee, -L / 2, 0, 0, 28); sp.rotation.z = PI / 2; const x = L / 2 - d - 0.05, fs = k.box(0.004, Math.max(0.012, tp(s).fang * d * 2.4), Math.max(0.012, tp(s).fang * d * 1.8), 0xdfe8ee, x, 0, 0); fs.rotation.z = PI / 4; const ok = k.cyl(0.012, 0.05, 0x222222, x, d + 0.03, 0); hinein(G, sp, fs, ok); [-1, 1].forEach(v => { an(V(L / 2 + 0.25, v * d * 0.9, 0), V(-L / 2, v * d * 0.9, 0), 0xf2d24a); an(V(-L / 2, v * d * 0.9, 0), V(x, 0, 0), 0xf2d24a); }); an(V(x, 0, 0), V(x, d + 0.01, 0), 0xf2d24a); }
    G.rotation.z = w; [0, 2.1, 4.2].forEach(a => k.rod(V(0, 0.6, 0), V(0.2 * Math.cos(a), 0, 0.2 * Math.sin(a)), 0.01, 0x6a4527)); mensch(k, s.lv ? 0.75 : -0.95, 0.42, 1.5 * f); k.label(V(0, 0.62 + d + 0.12, 0), cm(s.f)); return { G, w };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); r.G.rotation.z = r.w + 0.12 * Math.sin(Math.min(1, uhr.t / 1.8) * PI); }
};

/* ================= water channel ================= */
const ip = s => R.pruefeRinne(s, s.lv), HX = (x, y, h) => V((x - 5) * 0.21, 0.02 + (h - 15) * 0.0042, -y * 0.21), seite = v => (v === 0 ? T(L3('Mitte', '中间', 'middle')) : fill(v > 0 ? L3('{k} km nach Norden', '向北 {k} km', '{k} km to the north') : L3('{k} km nach Süden', '向南 {k} km', '{k} km to the south'), { k: nz(Math.abs(v), 1) }));
const rinne = {
  cam: [V(0.0, 1.55, 1.75), V(0, 0.18, 0)], schem: L3('Schnitt entlang der Leitung', '沿水道的剖面', 'Section along the channel'),
  init: { a: 0, b: 0, c: 0, d: 0, e: 0, lv: 0, lauf: 0 },
  ctl: Object.fromEntries('abcde'.split('').map((q, i) => [q, sl(-3, 3, 0.1, seite, `Punkt ${i + 1}`, `第 ${i + 1} 点`, `Point ${i + 1}`)])),
  ro: s => { const p = ip(s); return fill(L3('Länge: {l} km · höchste Brücke: {h} m · Tunnel: {t} km · Kosten: {w}', '全长 {l} km · 最高的桥 {h} m · 隧道 {t} km · 花费 {w}', 'Length: {l} km · highest bridge: {h} m · tunnels: {t} km · cost: {w}'), { l: nz(p.L, 1), h: nz(p.hoch, 0), t: nz(p.tunnel, 1), w: nz(p.wert, 1) }); },
  draw(s, g) {
    const p = ip(s), X = q => 24 + q / p.L * 300, Y = h => 160 - h * 1.12; g.poly([[24, 168], ...p.P.map((q, i) => [X(q[2]), Y(p.H[i])]), [324, 168]], 'fill:var(--muted);opacity:.55'); for (let i = 2; i < p.P.length; i += 2) { const d = p.Z[i] - p.H[i], c = d > R.RINNE.bmax[s.lv] ? COL.red : d > 2 ? COL.gold : d < -5 ? COL.violet : COL.blue; g.line(X(p.P[i - 2][2]), Y(p.Z[i - 2]), X(p.P[i][2]), Y(p.Z[i]), `stroke:${c};stroke-width:3.4`); if (d > 2 && i % 4 === 0) g.line(X(p.P[i][2]), Y(p.Z[i]), X(p.P[i][2]), Y(p.H[i]), `stroke:${c};stroke-width:1.2`); }
    R.RINNE.xs.forEach((x, i) => { const q = p.P.find(v => v[0] >= x - 1e-6); g.tx(X(q[2]), 178, String(i + 1), 10, 'middle', 'var(--text)', 700); }); [[COL.blue, L3('Graben', '水渠', 'ditch')], [COL.gold, L3('Brücke', '桥', 'bridge')], [COL.violet, L3('Tunnel', '隧道', 'tunnel')]].forEach(([c, n], i) => { g.rect(24 + i * 90, 6, 10, 10, 'fill:' + c); g.tx(38 + i * 90, 15, T(n), 10, 'start', 'var(--text)', 600); });
  },
  build(s, k) {
    uhr.t = 0; const nx = 90, ny = 54, geo = new THREE.PlaneGeometry(1, 1, nx, ny), pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color(), [wx, wy, wr] = R.RINNE.wald; for (let i = 0; i < pos.count; i++) { const x = (i % (nx + 1)) / nx * 10, y = 3 - Math.floor(i / (nx + 1)) / ny * 6, h = R.boden(x, y), v = HX(x, y, h); pos.setXYZ(i, v.x, v.y, v.z); const u = klemm((h - 20) / 105, 0, 1); c.setHSL(0.28 - 0.18 * u, 0.32, 0.36 + 0.26 * u); if (s.lv && Math.hypot(x - wx, y - wy) < wr) c.set(0xb5564a); c.toArray(col, i * 3); } geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); k.add(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide }), 0, 0, 0);
    const p = ip(s), O = i => HX(p.P[i][0], p.P[i][1], p.Z[i]), Q = []; for (let i = 0; i < p.P.length; i += 3) Q.push(O(i)); Q.push(O(p.P.length - 1)); k.tube(Q, 0.009, 0x2f8fd0); for (let i = 0; i < p.P.length; i += 4) { const d = p.Z[i] - p.H[i]; if (d > 2) k.rod(HX(p.P[i][0], p.P[i][1], p.H[i]), O(i), 0.005, d > R.RINNE.bmax[s.lv] ? 0xc44832 : 0xe0c98a); }
    R.RINNE.xs.forEach((x, i) => { const y = s['abcde'[i]], h = Math.max(R.boden(x, y), p.Z[p.P.findIndex(v => v[0] >= x - 1e-6)]); k.label(HX(x, y, h).add(V(0, 0.05, 0)), String(i + 1)); }); const A = HX(0, -0.5, 100), B = HX(10, 0.5, 92); k.label(A.clone().add(V(0.02, 0.09, 0)), T(L3('Quelle', '泉水', 'spring'))); k.label(B.clone().add(V(-0.02, 0.09, 0)), T(L3('Stadt', '城市', 'town'))); k.box(0.07, 0.05, 0.09, 0xe8d9bc, B.x, B.y, B.z);
    const w = k.ball(0.022, 0x9fdcff, 0, 0, 0); w.position.copy(O(0)); return { w, O, p, n: p.P.length - 1 };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const e = r.p.ok ? r.n : r.p.grund === 'hoch' ? r.p.wo : Math.max(0, r.p.P.findIndex(([x, y]) => Math.hypot(x - R.RINNE.wald[0], y - R.RINNE.wald[1]) < R.RINNE.wald[2])); const i = Math.min(e, Math.floor(uhr.t / 3 * r.n)); r.w.position.copy(r.O(i)); if (!r.p.ok && i === e && r.p.grund === 'hoch') r.w.position.y = Math.max(0.03, r.w.position.y - 0.6 * Math.max(0, uhr.t - 3 * e / r.n) ** 2); }
};

/* ================= tower in an earthquake ================= */
const qp = s => R.pruefeTurm(s, s.lv), UEB = 9, TQ = 2, SH = 0.145;
const turm = {
  cam: [V(0.8, 0.8, 2.1), V(0, 0.5, 0)], schem: L3('So stark verschiebt sich jedes Stockwerk', '每一层错动多少', 'How far each storey shifts'),
  init: { a: 40, b: 40, c: 40, p: 0, q: 1.6, lv: 0, lauf: 0 },
  ctl: { a: sl(20, 100, 2, cm, 'Stützen in Stockwerk 1 und 2', '第 1、2 层的柱子', 'Pillars of storeys 1 and 2'), b: sl(20, 100, 2, cm, 'Stützen in Stockwerk 3 und 4', '第 3、4 层的柱子', 'Pillars of storeys 3 and 4'), c: sl(20, 100, 2, cm, 'Stützen in Stockwerk 5 und 6', '第 5、6 层的柱子', 'Pillars of storeys 5 and 6'), p: sl(0, 60, 2, v => nz(v, 0) + ' t', 'Pendel unter dem Dach: Masse', '楼顶摆锤：质量', 'Pendulum below the roof: mass', ab1), q: sl(0.5, 2.5, 0.05, v => nz(v, 2) + ' s', 'Pendel: Zeit für einmal hin und her', '摆锤：来回一次的时间', 'Pendulum: time for once to and fro', ab1) },
  ro: s => { const p = qp(s); return fill(L3('Stahl{x}: {t} t · Der Turm schwingt in {q} s einmal hin und her.', '钢材{x}：{t} t · 楼来回摆一次要 {q} 秒。', 'Steel{x}: {t} t · the tower swings to and fro once in {q} s.'), { x: s.lv ? T(L3(' (Pendel zählt ein Viertel)', '（摆锤按四分之一计）', ' (the pendulum counts a quarter)')) : '', t: nz(p.wert, 1), q: nz(p.per, 2) }); },
  draw(s, g) {
    const p = qp(s), T3 = R.TURM; g.tx(28, 14, T(L3('im Erdbeben (cm)', '地震时（cm）', 'in the earthquake (cm)')), 10, 'start', 'var(--text)', 700); g.tx(214, 14, T(L3('im Sturm (cm)', '大风时（cm）', 'in a storm (cm)')), 10, 'start', 'var(--text)', 700); const f = 62, h = 170; for (let j = 0; j < 6; j++) { const y = 146 - j * 24, e = p.cm[j], w = p.wcm[j]; g.tx(16, y + 11, String(j + 1), 11, 'middle', 'var(--text)', 700); if (s.lauf) { g.rect(28, y, Math.min(140, e * f), 14, 'fill:' + (e > T3.grenze ? COL.red : COL.green)); g.tx(Math.min(140, e * f) + 32, y + 11, nz(e, 1), 10, 'start', 'var(--text)', 700); } g.rect(214, y, Math.min(84, w * h), 14, 'fill:' + (w > T3.wmax ? COL.red : COL.blue)); g.tx(Math.min(84, w * h) + 218, y + 11, nz(w, 2), 10, 'start', 'var(--text)', 700); }
    [[28 + T3.grenze * f, 1], [214 + T3.wmax * h, 1]].forEach(([x]) => g.line(x, 20, x, 164, 'stroke:var(--text);stroke-width:1.6;stroke-dasharray:4 3')); if (!s.lauf) g.tx(76, 92, '?', 26, 'middle', 'var(--muted)', 700);
  },
  build(s, k) {
    uhr.t = 0; const p = qp(s), Bo = k.box(1.1, 0.04, 0.8, s.lv ? 0xa58a5f : 0x8a8f94, 0, 0.0, 0), D = [], S = [], w = [s.a, s.a, s.b, s.b, s.c, s.c]; k.box(2.4, 0.02, 1.6, 0x9db27a, 0, -0.004, 0);
    for (let j = 0; j < 6; j++) { D.push(k.box(0.46, 0.018, 0.36, 0xd9dde0, 0, 0.02 + (j + 1) * SH, 0)); const d = 0.006 + w[j] * 0.00042; for (const x of [-0.2, 0.2]) for (const z of [-0.15, 0.15]) { const o = k.box(d, SH - 0.016, d, s.lv && w[j] > R.TURM.dick ? 0xc44832 : 0x4f6f8f, x, 0.02 + (j + 0.5) * SH, z); S.push({ o, j, x }); } }
    let P = null; if (s.lv && s.p) { P = gruppe(k, 0, 0.02 + 6 * SH, 0); const l = 0.1; hinein(P, k.rod(V(0, 0, 0), V(0, -l, 0), 0.004, 0x333333), k.ball(0.016 + 0.007 * Math.cbrt(s.p), 0xe0b040, 0, -l, 0)); } const lage = (u, kn = -1, f = 0) => { const X = j => (j < 0 ? 0 : u[j] * UEB), yy = j => 0.02 + (j + 1) * SH - (kn >= 0 && j >= kn ? f * (SH - 0.03) : 0); for (let j = 0; j < 6; j++) D[j].position.set(X(j), yy(j), 0); S.forEach(({ o, j, x }) => { const y0 = j ? yy(j - 1) : 0.02, y1 = yy(j), a = X(j - 1), b = X(j) + (j === kn ? f * 0.1 : 0), h = y1 - y0; o.position.set(x + (a + b) / 2, (y0 + y1) / 2, o.position.z); o.rotation.z = -Math.atan2(b - a, h); o.scale.y = Math.max(0.1, Math.hypot(b - a, h) / SH); }); if (P) { P.position.set(X(5), yy(5), 0); P.rotation.z = klemm((u[6] - u[5]) * UEB / 0.1, -1.2, 1.2); } };
    let i0 = -1; if (p.grund === 'bruch') i0 = p.spur.findIndex(u => { const j = p.stock - 1; return Math.abs(u[j] - (j ? u[j - 1] : 0)) * 100 > R.TURM.grenze; }); return { p, lage, i0, Bo };
  },
  frame(s, dt, r) { if (!s.lauf) return; uhr.t += Math.min(dt, 0.05); const p = r.p, S = p.spur; if (p.grund === 'wind' || p.grund === 'dick') { const a = p.grund === 'wind' ? 0.012 * Math.sin(uhr.t * 4) : 0; r.lage([1, 2, 3, 4, 5, 6, 6].map(q => a * q / 6 * 1.6)); return; } const i = Math.min(S.length - 1, Math.floor(uhr.t * TQ / (R.TURM.dt * 5))); r.Bo.position.x = i < S.length - 200 ? 0.012 * Math.sin(uhr.t * 23) : 0; if (r.i0 >= 0 && i >= r.i0) { const f = Math.min(1, ((i - r.i0) * R.TURM.dt * 5 / TQ / 0.5) ** 2); r.lage(S[r.i0], p.stock - 1, f); } else r.lage(S[i]); }
};
export const MODI3 = { blide, wind, rohr, rinne, turm };
export const MODELL3 = {
  blide: { pruefe: bp, dauer: s => { const p = bp(s); return p.s.weg.at(-1).t / 0.8 + (p.s.fehl ? 0.3 : p.flug.length / 100 / FS + 0.5); }, keys: ['M', 'L', 'l', 'S', 'e'] },
  wind: { pruefe: wp, dauer: () => 3.5, keys: ['r', 'h', 'p', 'n', 'u'] },
  rohr: { pruefe: tp, dauer: () => 2, keys: ['D', 'f', 'o'] },
  rinne: { pruefe: ip, dauer: () => 3.6, keys: ['a', 'b', 'c', 'd', 'e'] },
  turm: { pruefe: qp, dauer: s => { const g = qp(s).grund; return g === 'wind' || g === 'dick' ? 2.5 : 6.5; }, keys: ['a', 'b', 'c', 'p', 'q'] }
};
