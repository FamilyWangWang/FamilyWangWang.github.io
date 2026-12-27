/* Modern physics – lessons Q-D12, Q-D13, E-D24, K-D11, K-D12, built on mathe/idee/sims/kit3d.js (ES module).
   init.mode:
   'compton'  Q-D12 X-rays on graphite: keys q 'mo' (71,1 pm) | 'cs' (1,874 pm), th 0…180 (5); seen 'c:<q>:<th>'
   'roehre'   Q-D13 X-ray tube: keys m 'mo'|'cu', U 5…50 kV (1), i 10|20 mA; seen 'r:<m>:<U>:<i>'
   'millikan' E-D24 oil drops between plates (d = 6 mm): keys tr 1…6, U 0…600 V (1), note (button: records a hovering drop in notes), raster; seen 'n:<tr>' 'raster'
   'quark'    K-D11 hadrons: keys typ 'baryon'|'meson', q1 q2 q3 'u'|'d' (meson: q1 and anti-q2), r 0.5…2 fm (0.1, meson only); seen 'h:<name>' 'riss'
   'detektor' K-D12 layered detector: keys teil 'e'|'g'|'p'|'n'|'mu'|'nu', p 5|10|20 GeV/c, B 0|2|4 T; seen 't:<teil>' 'b:<teil>:<p>:<B>'
   Registers window.Sims.modern3d(init). */
import { THREE, T, L3, V, COL, sg, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const same = s => L3(s, s, s), rad = d => d * Math.PI / 180;

/* ---------- Compton effect ---------- */
export const LC = 2.426, HC = 1239.84;   // pm; keV·pm
export const compton = (q, th) => { const l = q === 'mo' ? 71.1 : 1.874, d = LC * (1 - Math.cos(rad(th))), l2 = l + d, E = HC / l, E2 = HC / l2; return { l, d, l2, E, E2, Ee: E - E2, phi: th === 0 ? 90 : Math.atan2(E2 * Math.sin(rad(th)), E - E2 * Math.cos(rad(th))) * 180 / Math.PI }; };
const modeCompton = {
  cam: [V(0.2, 1.25, 1.45), V(0, 0.1, 0)], schem: L3('Spektrum am Detektor', '探测器测得的谱', 'Spectrum at the detector'),
  init: { q: 'mo', th: 90 },
  ctl: {
    q: { t: 'seg', label: L3('Strahlung', '射线', 'Radiation'), opts: [['mo', L3('Röntgen 71,1 pm', 'X 射线 71.1 pm', 'X-rays 71.1 pm')], ['cs', L3('Gamma 1,87 pm', 'γ 射线 1.87 pm', 'gamma 1.87 pm')]] },
    th: { t: 'sl', min: 0, max: 180, step: 5, fmt: v => sg(v) + '°', label: L3('Winkel des Detektors θ', '探测器的角度 θ', 'Angle of the detector θ') }
  },
  see: s => [`c:${s.q}:${s.th}`],
  ro(s) {
    const c = compton(s.q, s.th), k = s.q === 'mo' ? 2 : 0;
    return fill(L3('λ = {l} pm → λ′ = {l2} pm · Δλ = {d} pm · Photon {E} keV → {E2} keV · Elektron erhält {e} keV', 'λ = {l} pm → λ′ = {l2} pm · Δλ = {d} pm · 光子 {E} keV → {E2} keV · 电子得到 {e} keV', 'λ = {l} pm → λ′ = {l2} pm · Δλ = {d} pm · photon {E} keV → {E2} keV · electron receives {e} keV'),
      { l: sg(c.l, 2), l2: sg(c.l2, 2), d: sg(c.d, 2), E: sg(c.E, k), E2: sg(c.E2, k), e: sg(c.Ee, k) });
  },
  draw(s, g) {
    const c = compton(s.q, s.th), mo = s.q === 'mo', A = g.axes(mo ? { x0: 69, x1: 78, y0: 0, y1: 1.15, xs: [70, 71, 72, 73, 74, 75, 76, 77], ys: [], xl: 'λ in pm' } : { x0: 0, x1: 8, y0: 0, y1: 1.15, xs: [0, 1, 2, 3, 4, 5, 6, 7], ys: [], xl: 'λ in pm' });
    if (s.hide) return; const w = mo ? 0.22 : 0.16, pk = m => x => Math.exp(-(((x - m) / w) ** 2)), f = mo && s.th ? x => 0.55 * pk(c.l)(x) + 0.85 * pk(c.l2)(x) : pk(c.l2);
    A.seg(c.l, 0, c.l, 1.1, 'stroke:#8a8f94;stroke-width:1.2;stroke-dasharray:4 3'); A.fn(f, COL.blue, 2.2); g.tx(A.X(c.l) - 4, 18, 'λ', 9, 'end', COL.grey, 700);
    if (s.th) { A.seg(c.l2, 0, c.l2, 1, 'stroke:#c44832;stroke-width:1.2'); g.tx(A.X(c.l2) + 5, 32, 'λ′', 9, 'start', COL.red, 700); }
  },
  build(s, k) {
    const y = 0.16, c = compton(s.q, s.th), a = rad(s.th), dir = V(Math.cos(a), 0, -Math.sin(a)), O = V(0, y, 0);
    k.cyl(0.62, 0.012, 0xd7dbde, 0, 0.006, 0, 64); for (let d = 0; d <= 180; d += 15) { const u = V(Math.cos(rad(d)), 0, -Math.sin(rad(d))); k.rod(u.clone().multiplyScalar(0.56).setY(0.014), u.clone().multiplyScalar(d % 45 ? 0.585 : 0.61).setY(0.014), 0.002, k.mat(0x39424a)); if (d % 45 === 0) k.label(u.clone().multiplyScalar(0.68).setY(-0.01), d + '°'); }
    k.box(0.3, 0.2, 0.2, 0x59636b, -0.86, 0.1, 0); k.cyl(0.03, 0.12, 0x2f363b, -0.66, y, 0).rotation.z = Math.PI / 2; k.label(V(-0.86, 0.22, 0), T(s.q === 'mo' ? L3('Röntgenröhre', 'X 射线管', 'X-ray tube') : L3('Cs-137', '铯-137', 'Cs-137')));
    k.box(0.09, 0.16, 0.09, 0x33363a, 0, 0.09, 0); k.label(V(0, 0.2, 0.02), T(L3('Graphit', '石墨', 'graphite')));
    const arm = k.box(0.5, 0.012, 0.04, 0x8d979e, dir.x * 0.3, 0.022, dir.z * 0.3); arm.rotation.y = a;
    const det = k.cyl(0.045, 0.16, 0xb8862b, dir.x * 0.56, y, dir.z * 0.56); det.quaternion.setFromUnitVectors(V(0, 1, 0), dir); k.rod(V(dir.x * 0.56, 0.02, dir.z * 0.56), V(dir.x * 0.56, y, dir.z * 0.56), 0.012, k.mat(0x59636b));
    k.label(V(dir.x * 0.56, y + 0.05, dir.z * 0.56), T(L3('Detektor', '探测器', 'detector')));
    k.arrow(V(-0.6, y, 0), V(-0.05, y, 0), 0.008, k.mat(0x7a4fa3));
    if (s.hide) return; k.arrow(O.clone().addScaledVector(dir, 0.06), O.clone().addScaledVector(dir, 0.46), 0.008, k.mat(s.th ? 0xc44832 : 0x7a4fa3));
    if (s.th) { const f = rad(c.phi), e = V(Math.cos(f), 0, Math.sin(f)), len = 0.12 + 0.26 * Math.sqrt(c.Ee / (compton(s.q, 180).Ee)); k.arrow(O.clone().addScaledVector(e, 0.06), O.clone().addScaledVector(e, 0.08 + len), 0.007, k.mat(0x2f6fae)); k.ball(0.018, 0x2f6fae, e.x * (0.11 + len), y, e.z * (0.11 + len)); k.label(V(e.x * (0.11 + len), y - 0.09, e.z * (0.11 + len) + 0.03), T(L3('Elektron', '电子', 'electron'))); }
  }
};

/* ---------- X-ray tube ---------- */
export const AN = { mo: { Z: 42, K: 20.0, a: 71.1, b: 63.2 }, cu: { Z: 29, K: 8.98, a: 154.2, b: 139.2 } };
export const lmin = U => HC / U;
const brems = (m, U, i) => x => { const l0 = lmin(U); return x <= l0 ? 0 : 1.25e5 * (AN[m].Z / 42) * (i / 10) * (1 / l0 - 1 / x) / (x * x) / 25; };
const lines = (m, U, i) => (U > AN[m].K ? (i / 10) * (0.22 + 0.42 * Math.min(1.6, (U / AN[m].K - 1)) ** 1.1) : 0);
const modeRoehre = {
  cam: [V(0.25, 0.7, 1.7), V(0, 0.27, 0)], schem: L3('Spektrum der Röntgenstrahlung', 'X 射线谱', 'X-ray spectrum'),
  init: { m: 'mo', U: 15, i: 10 },
  ctl: {
    m: { t: 'seg', label: L3('Anode', '阳极', 'Anode'), opts: [['mo', L3('Molybdän', '钼', 'molybdenum')], ['cu', L3('Kupfer', '铜', 'copper')]] },
    U: { t: 'sl', min: 5, max: 50, step: 1, fmt: v => sg(v) + ' kV', label: L3('Beschleunigungsspannung U', '加速电压 U', 'Accelerating voltage U') },
    i: { t: 'seg', label: L3('Elektronenstrom', '电子流', 'Electron current'), opts: [[10, '10 mA'], [20, '20 mA']] }
  },
  see: s => [`r:${s.m}:${s.U}:${s.i}`],
  ro(s) {
    const a = AN[s.m]; return fill(L3('U = {U} kV · kürzeste Wellenlänge {l} pm · ', 'U = {U} kV · 最短波长 {l} pm · ', 'U = {U} kV · shortest wavelength {l} pm · '), { U: s.U, l: sg(lmin(s.U), 1) })
      + (s.U > a.K ? fill(L3('Linien bei {b} pm und {a} pm', '谱线在 {b} pm 和 {a} pm', 'lines at {b} pm and {a} pm'), { a: sg(a.a, 1), b: sg(a.b, 1) }) : T(L3('keine Linien', '没有谱线', 'no lines')));
  },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 260, y0: 0, y1: 2.6, xs: [0, 50, 100, 150, 200, 250], ys: [], xl: 'λ in pm', yl: T(L3('Intensität', '强度', 'intensity')) }), a = AN[s.m]; if (s.hide) return;
    const f = brems(s.m, s.U, s.i), h = lines(s.m, s.U, s.i) * 1.25, F = x => Math.min(2.55, f(x)); A.area(() => 0, F, Math.max(1, lmin(s.U)), 260, 'fill:#2f6fae;opacity:.22'); A.fn(F, COL.blue, 2, 1, 260);
    if (lmin(s.U) < 258) { A.dot(lmin(s.U), 0, COL.green, 4); g.tx(A.X(lmin(s.U)), 154, 'λmin', 8, 'middle', COL.green, 700); }
    if (h) { [[a.a, 1, 'Kα'], [a.b, 0.45, 'Kβ']].forEach(([l, q, n]) => { const y0 = F(l), y1 = Math.min(2.5, y0 + h * q); A.seg(l, y0, l, y1, 'stroke:#c44832;stroke-width:2.6'); g.tx(A.X(l) + (n === 'Kα' ? 4 : -4), A.Y(y1) + 5, n, 8, n === 'Kα' ? 'start' : 'end', COL.red, 700); }); }
  },
  build(s, k) {
    const y = 0.34; k.box(1.3, 0.02, 0.4, 0x7d8890, 0, 0.01, 0); [-0.45, 0.45].forEach(x => k.box(0.05, y - 0.16, 0.12, 0x59636b, x, (y - 0.16) / 2 + 0.02, 0));
    const tube = k.add(new THREE.CapsuleGeometry(0.19, 0.78, 10, 28), k.glass(0xbcdce8, 0.22), 0, y, 0); tube.rotation.z = Math.PI / 2;
    k.rod(V(-0.62, y, 0), V(-0.36, y, 0), 0.014, k.mat(0x59636b)); const cup = k.cyl(0.075, 0.07, 0x8d979e, -0.35, y, 0); cup.rotation.z = Math.PI / 2;
    const fil = k.add(new THREE.TorusGeometry(0.032, 0.006, 8, 20), new THREE.MeshStandardMaterial({ color: 0xffb35c, emissive: s.i === 20 ? 0xff9a2e : 0xd86a14, emissiveIntensity: 1 }), -0.305, y, 0); fil.rotation.y = Math.PI / 2; k.label(V(-0.36, y + 0.08, 0), T(L3('Glühkathode', '热阴极', 'hot cathode')));
    k.rod(V(0.62, y, 0), V(0.3, y, 0), 0.035, k.mat(0xa9743c)); const col = s.m === 'mo' ? 0x9aa6ad : 0xb87333; const sh = new THREE.Shape(); sh.moveTo(0.16, -0.09); sh.lineTo(0.34, -0.09); sh.lineTo(0.34, 0.09); sh.lineTo(0.26, 0.09); sh.closePath(); k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false }), k.mat(col, { metalness: 0.5, roughness: 0.4 }), 0, y, -0.07); k.label(V(0.36, y + 0.12, 0), T(s.m === 'mo' ? L3('Anode aus Molybdän', '钼阳极', 'molybdenum anode') : L3('Anode aus Kupfer', '铜阳极', 'copper anode')));
    const n = s.i === 20 ? 4 : 2; for (let j = 0; j < n; j++) { const dy = (j - (n - 1) / 2) * 0.022, hx = 0.21 + (dy + 0.09) * 0.0; k.arrow(V(-0.29, y + dy, 0), V(hx - 0.012 + dy * 0.5, y + dy, 0), 0.004, k.mat(0x2f6fae)); }
    k.label(V(-0.08, y + 0.03, 0.05), T(L3('Elektronen', '电子', 'electrons')));
    if (s.hide) return; const P = V(0.2, y - 0.02, 0); [-0.1, 0, 0.1].forEach(d => k.arrow(P, V(0.14 + d, 0.035, 0.3), 0.004, k.mat(0x7a4fa3))); k.label(V(0.14, 0.0, 0.36), T(L3('Röntgenstrahlung', 'X 射线', 'X-rays')));
  }
};

/* ---------- Millikan ---------- */
export const E0 = 1.602, DPL = 6e-3, DROPS = [[0.8, 2], [0.7, 1], [0.9, 3], [1.0, 4], [0.85, 2], [0.95, 5]].map(([r, n]) => { const m = 4 / 3 * Math.PI * (r * 1e-6) ** 3 * 886; return { r, n, m, Uh: m * 9.81 * DPL / (n * E0 * 1e-19) }; });
export const qOf = (d, U) => d.m * 9.81 * DPL / U * 1e19;   // charge in 10^-19 C if the drop hovers at U
const hov = s => Math.round(DROPS[s.tr - 1].Uh) === s.U;
const DR = s => DROPS[s.tr - 1];
const modeMillikan = {
  cam: [V(0.5, 0.75, 1.65), V(0, 0.34, 0)], schem: L3('Gemessene Ladungen', '测得的电荷', 'Measured charges'),
  init: { tr: 1, U: 0, notes: [], raster: false },
  reset(s) { s.notes = []; },
  ctl: {
    tr: { t: 'seg', label: L3('Öltröpfchen', '油滴', 'Oil drop'), opts: [1, 2, 3, 4, 5, 6].map(i => [i, i + '']), on: s => { s.U = 0; } },
    U: { t: 'sl', min: 0, max: 600, step: 1, fmt: v => sg(v) + ' V', label: L3('Spannung an den Platten U', '极板电压 U', 'Voltage across the plates U') },
    note: { t: 'btn', label: L3('Tröpfchen schwebt: Ladung eintragen', '油滴悬浮：记录电荷', 'Drop hovers: record the charge') },
    raster: { t: 'tog', label: L3('Vielfache von 1,6 · 10⁻¹⁹ C zeigen', '显示 1.6 · 10⁻¹⁹ C 的倍数', 'Show multiples of 1.6 · 10⁻¹⁹ C') }
  },
  act: { note(s) { if (hov(s) && !s.notes.includes(s.tr)) s.notes = [...s.notes, s.tr]; } },
  see: s => [...s.notes.map(i => 'n:' + i), ...(s.raster ? ['raster'] : [])],
  ro(s) {
    const d = DR(s), m = sg(d.m * 1e15, 2), h = hov(s), Fe = d.Uh ? s.U / d.Uh : 0;
    return fill(L3('Tröpfchen {i}: m = {m} · 10⁻¹⁵ kg · ', '油滴 {i}：m = {m} · 10⁻¹⁵ kg · ', 'drop {i}: m = {m} · 10⁻¹⁵ kg · '), { i: s.tr, m }) + (h ? fill(L3('schwebt bei {U} V → q = {q} · 10⁻¹⁹ C', '在 {U} V 时悬浮 → q = {q} · 10⁻¹⁹ C', 'hovers at {U} V → q = {q} · 10⁻¹⁹ C'), { U: s.U, q: sg(qOf(d, s.U), 2) }) : T(Fe < 0.98 ? L3('es sinkt', '在下落', 'it sinks') : Fe > 1.02 ? L3('es steigt', '在上升', 'it rises') : Fe < 1 ? L3('es sinkt ganz langsam', '在很慢地下落', 'it sinks very slowly') : L3('es steigt ganz langsam', '在很慢地上升', 'it rises very slowly')));
  },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 6.6, y0: 0, y1: 9, xs: [1, 2, 3, 4, 5, 6], ys: s.raster ? [] : [0, 2, 4, 6, 8], xl: T(L3('Tröpfchen', '油滴', 'drop')), yl: 'q in 10⁻¹⁹ C' }); if (s.hide) return;
    if (s.raster) for (let n = 1; n <= 5; n++) { A.seg(0, n * E0, 6.6, n * E0, 'stroke:#2e8a6e;stroke-width:1;stroke-dasharray:4 3'); g.tx(30, A.Y(n * E0) + 3, n + ' e', 8, 'end', COL.green, 700); }
    s.notes.forEach(i => { const d = DROPS[i - 1]; A.dot(i, qOf(d, Math.round(d.Uh)), COL.red, 4); });
  },
  build(s, k) {
    const d = DR(s), y1 = 0.62, y0 = 0.14, pl = k.mat(0xaab4ba, { metalness: 0.5, roughness: 0.35 }), q = d.Uh ? s.U / d.Uh : 0;
    k.cyl(0.42, 0.03, pl, 0, y1, 0, 48); k.cyl(0.42, 0.03, pl, 0, y0, 0, 48); [[-0.36, -0.2], [0.36, -0.2], [0, -0.41]].forEach(([x, z]) => k.cyl(0.014, y1 - y0, k.glass(0xe8f2f6, 0.5), x, (y0 + y1) / 2, z)); k.cyl(0.05, y0, 0x59636b, 0, y0 / 2, 0);
    k.label(V(-0.44, y1, 0.05), s.U ? '+' : '0 V'); k.label(V(-0.44, y0 - 0.02, 0.05), s.U ? '−' : '0 V');
    k.rod(V(0.95, 0.38, 0.35), V(0.62, 0.38, 0.23), 0.045, k.mat(0x26323a)); k.rod(V(0.62, 0.38, 0.23), V(0.52, 0.38, 0.19), 0.03, k.mat(0xb8862b)); k.cyl(0.02, 0.36, 0x59636b, 0.8, 0.18, 0.295); k.label(V(0.85, 0.42, 0.32), T(L3('Mikroskop', '显微镜', 'microscope')));
    k.ball(0.026 * d.r / 0.8, k.mat(0xd9a531, { roughness: 0.25 }), 0, 0.38, 0); if (s.hide) return;
    const L = 0.15; k.arrow(V(0, 0.38 - 0.03, 0), V(0, 0.38 - 0.03 - L, 0), 0.007, k.mat(0x59636b)); k.label(V(0.06, 0.24, 0.02), 'F_G'); if (q > 0.05) { const l = Math.min(0.2, L * q); k.arrow(V(0, 0.41, 0), V(0, 0.41 + l, 0), 0.007, k.mat(0xc44832)); k.label(V(0.06, 0.45, 0.02), 'F_el'); }
  }
};

/* ---------- quarks ---------- */
const QC = { u: 2, d: -1 }, NAMEN = { uud: L3('Proton', '质子', 'proton'), udd: L3('Neutron', '中子', 'neutron'), uuu: same('Δ⁺⁺'), ddd: same('Δ⁻') };
export const hadron = s => { if (s.typ === 'baryon') { const k = [s.q1, s.q2, s.q3].sort().reverse().join(''); return { key: k, q: QC[s.q1] + QC[s.q2] + QC[s.q3], name: NAMEN[k] }; } const q = QC[s.q1] - QC[s.q2]; return { key: s.q1 + 'a' + s.q2, q, name: q > 0 ? same('π⁺') : q < 0 ? same('π⁻') : same('π⁰') }; };
const third = n => (n < 0 ? '−' : n > 0 ? '+' : '') + (n % 3 ? Math.abs(n) + '/3' : Math.abs(n) / 3), RB = 1.3, RIG = 0.9;
const riss = s => s.typ === 'meson' && s.r >= RB - 1e-9;
const uds = [['u', 'u (+2/3)'], ['d', 'd (−1/3)']];
const modeQuark = {
  cam: [V(0.15, 0.75, 1.55), V(0, 0.33, 0)], schem: L3('Ladungen addieren', '把电荷加起来', 'Adding up the charges'),
  init: { typ: 'baryon', q1: 'u', q2: 'u', q3: 'u', r: 0.8 },
  ctl: {
    typ: { t: 'seg', label: L3('Teilchenart', '粒子种类', 'Kind of particle'), opts: [['baryon', L3('drei Quarks', '三个夸克', 'three quarks')], ['meson', L3('Quark und Antiquark', '夸克和反夸克', 'quark and antiquark')]] },
    q1: { t: 'seg', label: L3('Quark 1', '夸克 1', 'Quark 1'), opts: uds }, q2: { t: 'seg', label: L3('Quark 2 (beim Paar: davon das Antiquark)', '夸克 2（成对时取它的反夸克）', 'Quark 2 (in a pair: its antiquark)'), opts: uds },
    q3: { t: 'seg', label: L3('Quark 3', '夸克 3', 'Quark 3'), opts: uds, vis: s => s.typ === 'baryon' },
    r: { t: 'sl', min: 0.5, max: 2, step: 0.1, fmt: v => sg(v, 1) + ' fm', label: L3('Auseinanderziehen: Abstand', '拉开：距离', 'Pull apart: distance'), vis: s => s.typ === 'meson' }
  },
  see: s => ['h:' + hadron(s).key, ...(riss(s) ? ['riss'] : [])],
  ro(s) {
    const h = hadron(s), qs = s.typ === 'baryon' ? [s.q1, s.q2, s.q3].map(q => QC[q]) : [QC[s.q1], -QC[s.q2]];
    const base = `${qs.map(q => '(' + third(q) + ')').join(' + ')} = ${third(h.q)} · ` + T(h.name); if (s.typ === 'baryon') return base;
    return base + ' · ' + (riss(s) ? T(L3('Aus der Energie ist ein neues Paar entstanden: zwei Teilchen, kein freies Quark', '能量变成了新的一对夸克：得到两个粒子，而没有单个的夸克', 'The energy has made a new pair: two particles, no free quark')) : fill(L3('Energie im Feld etwa {E} GeV', '场中的能量约 {E} GeV', 'energy in the field about {E} GeV'), { E: sg(RIG * s.r, 1) }));
  },
  draw(s, g) {
    const A = g.axes({ x0: -2.2, x1: 2.4, y0: 0, y1: 4, xs: [], ys: [], xl: '' }), qs = s.typ === 'baryon' ? [[s.q1, 1], [s.q2, 1], [s.q3, 1]] : [[s.q1, 1], [s.q2, -1]];
    for (let i = -6; i <= 6; i++) { const x = i / 3; A.seg(x, 0, x, i % 3 ? 0.12 : 0.28, 'stroke:var(--text);stroke-width:1'); if (i % 3 === 0) g.tx(A.X(x), 176, third(i), 9); } g.tx(330, 158, T(L3('Ladung in e', '电荷（e）', 'charge in e')), 8, 'end');
    let x = 0; qs.forEach(([q, f], i) => { const c = QC[q] * f / 3, y = 3.4 - i * 0.95, col = c > 0 ? COL.red : COL.blue; const e = A.X(x + c), b = e - Math.sign(c) * 9; g.line(A.X(x), A.Y(y), b, A.Y(y), `stroke:${col};stroke-width:5`); g.poly([[b, A.Y(y) - 7], [b, A.Y(y) + 7], [e, A.Y(y)]], 'fill:' + col); g.tx(A.X(x + c / 2), A.Y(y) - 8, (f < 0 ? 'Anti-' : '') + q, 9, 'middle', col, 700); x += c; });
    if (!s.hide) { A.dot(x, 0.1, COL.green, 5); A.seg(x, 0, x, 3.7, 'stroke:#2e8a6e;stroke-width:1;stroke-dasharray:3 3'); }
  },
  build(s, k) {
    const y = 0.36, spring = (a, b, n = 7) => { const d = b.clone().sub(a), L = d.length(), u = d.clone().normalize(), v = new THREE.Vector3(0, 0, 1), w = u.clone().cross(v), pts = []; for (let i = 0; i <= n * 10; i++) { const t = i / (n * 10), f = t * n * 6.283; pts.push(a.clone().addScaledVector(u, L * t).addScaledVector(v, 0.02 * Math.sin(f)).addScaledVector(w, 0.02 * Math.cos(f))); } k.tube(pts, 0.005, k.mat(0xd9a531)); };
    const q = (p, f, col, anti) => { k.ball(0.062, k.mat(col, { roughness: 0.35 }), p.x, p.y, p.z); if (anti) { const t = k.add(new THREE.TorusGeometry(0.074, 0.007, 8, 32), k.mat(0xf2f2ee), p.x, p.y, p.z); t.rotation.x = 0.2; } k.label(V(p.x, p.y + 0.03, p.z + 0.07), (anti ? 'Anti-' : '') + f + ' ' + third(QC[f] * (anti ? -1 : 1))); };
    k.cyl(0.2, 0.02, 0x59636b, 0, 0.01, 0);
    if (s.typ === 'baryon') { const P = [90, 210, 330].map(a => V(0.15 * Math.cos(rad(a)), y + 0.15 * Math.sin(rad(a)), 0)); spring(P[0], P[1]); spring(P[1], P[2]); spring(P[2], P[0]); q(P[0], s.q1, 0xc44832); q(P[1], s.q2, 0x2e8a6e); q(P[2], s.q3, 0x2f6fae); k.ball(0.29, k.glass(0xb7cfdc, 0.2), 0, y, 0); if (!s.hide) k.label(V(0, y + 0.31, 0), T(hadron(s).name)); return; }
    const x = s.r * 0.24, a = V(-x, y, 0), b = V(x, y, 0);
    if (!riss(s)) { spring(a, b, 8); const c = k.ball(0.14, k.glass(0xb7cfdc, 0.2), 0, y, 0); c.scale.set((x + 0.12) / 0.14, 1, 1); q(a, s.q1, 0xc44832); q(b, s.q2, 0x3fb8b0, true); return; }
    const g1 = V(-x + 0.2, y, 0), g2 = V(x - 0.2, y, 0); spring(a, g1, 4); spring(g2, b, 4); q(a, s.q1, 0xc44832); q(g1, 'u', 0x3fb8b0, true); q(g2, 'u', 0xc44832); q(b, s.q2, 0x3fb8b0, true); [-x + 0.1, x - 0.1].forEach(c => { const o = k.ball(0.13, k.glass(0xb7cfdc, 0.2), c, y, 0); o.scale.set(1.5, 1, 1); });
  }
};

/* ---------- layered particle detector ---------- */
const LAY = { sp: [0.15, 1.2], em: [1.35, 1.8], had: [1.9, 2.9], mu: [4, 7] }, MSC = 0.1, BR = 3.4;
const TT = { e: { q: -1, stop: 1.5, sp: 1, em: 1, had: 0, mu: 0, c: 0x2f6fae, n: L3('Elektron', '电子', 'electron') }, g: { q: 0, stop: 1.5, sp: 0, em: 1, had: 0, mu: 0, c: 0xd8a23a, n: L3('Photon', '光子', 'photon') }, p: { q: 1, stop: 2.4, sp: 1, em: 0.25, had: 1, mu: 0, c: 0xc44832, n: L3('Proton', '质子', 'proton') },
  n: { q: 0, stop: 2.4, sp: 0, em: 0, had: 1, mu: 0, c: 0x6d757c, n: L3('Neutron', '中子', 'neutron') }, mu: { q: -1, stop: 7.6, sp: 1, em: 0.12, had: 0.12, mu: 1, c: 0x2e8a6e, n: L3('Myon', 'μ 子', 'muon') }, nu: { q: 0, stop: 7.6, sp: 0, em: 0, had: 0, mu: 0, c: 0xb06fc0, n: L3('Neutrino', '中微子', 'neutrino') } };
export const radius = (p, B) => (B ? p / (0.3 * B) : Infinity);
export const track = (teil, p, B) => { const t = TT[teil], pts = [[0, 0]]; let x = 0, y = 0, a = rad(62); const ds = 0.04; while (Math.hypot(x, y) < t.stop && pts.length < 400) { const b = Math.hypot(x, y) < BR ? B : -B / 2; a -= t.q * 0.3 * b / p * ds; x += Math.cos(a) * ds; y += Math.sin(a) * ds; pts.push([x, y]); } return pts; };
const LN = { sp: L3('Spurdetektor', '径迹探测器', 'Tracker'), em: L3('EM-Kalorimeter', '电磁量能器', 'EM calorimeter'), had: L3('Hadronkalorimeter', '强子量能器', 'Hadron calorimeter'), mu: L3('Myonkammern', 'μ 子室', 'Muon chambers') }, LCOL = { sp: 0xdfe6ea, em: 0x7fb08a, had: 0xd9b36a, mu: 0x7f97b8 };
const modeDetektor = {
  cam: [V(0.35, 0.95, 2.3), V(0, 0.74, 0)], schem: L3('Signal in jeder Schicht', '每一层中的信号', 'Signal in each layer'),
  init: { teil: 'e', p: 10, B: 4 },
  ctl: {
    teil: { t: 'seg', label: L3('Teilchen', '粒子', 'Particle'), opts: ['e', 'g', 'p', 'n', 'mu', 'nu'].map(x => [x, TT[x].n]) },
    p: { t: 'seg', label: L3('Impuls', '动量', 'Momentum'), opts: [[5, '5 GeV/c'], [10, '10 GeV/c'], [20, '20 GeV/c']] },
    B: { t: 'seg', label: L3('Magnetfeld im Inneren', '内部磁场', 'Magnetic field inside'), opts: [[0, L3('aus', '关', 'off')], [2, '2 T'], [4, '4 T']] }
  },
  see: s => ['t:' + s.teil, `b:${s.teil}:${s.p}:${s.B}`],
  ro(s) {
    const t = TT[s.teil], a = ['sp', 'em', 'had', 'mu'].filter(l => t[l] > 0.5).map(l => T(LN[l])), R = radius(s.p, s.B);
    return T(t.n) + ' · ' + (a.length ? T(L3('Signal: ', '信号：', 'signal: ')) + a.join(' + ') : T(L3('kein Signal', '没有信号', 'no signal'))) + ' · ' + (t.q && s.B ? fill(L3('gekrümmte Bahn, r = {r} m', '弯曲的径迹，r = {r} m', 'curved path, r = {r} m'), { r: sg(R, 1) }) : T(L3('gerade Bahn', '直线径迹', 'straight path')));
  },
  draw(s, g) {
    ['sp', 'em', 'had', 'mu'].forEach((l, i) => { const v = s.hide ? 0 : TT[s.teil][l], y = 14 + i * 41; g.tx(122, y + 17, T(LN[l]), 9, 'end', 'var(--text)', 600); g.rect(130, y, 190, 26, 'fill:none;stroke:var(--line);stroke-width:1'); if (v) g.rect(130, y, 190 * v, 26, 'fill:' + (v > 0.5 ? '#2e8a6e' : '#8a8f94') + ';opacity:.75'); if (s.hide) g.tx(225, y + 17, '?', 11, 'middle'); });
  },
  build(s, k) {
    const y0 = 0.76, ring = (r0, r1, col, z0, z1) => { const sh = new THREE.Shape(); sh.absarc(0, 0, r1 * MSC, 0, Math.PI * 2, false); const h = new THREE.Path(); if (r0) { h.absarc(0, 0, r0 * MSC, 0, Math.PI * 2, true); sh.holes.push(h); } k.add(new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false, curveSegments: 48 }), k.mat(col, { roughness: 0.7 }), 0, y0, z0); };
    k.box(0.9, 0.05, 0.3, 0x59636b, 0, 0.025, -0.12); ring(0.02, 0.15, 0x39424a, -0.2, 0.0); [[0.35, 0.4], [0.6, 0.65], [0.85, 0.9], [1.1, 1.15]].forEach(([a, b]) => ring(a, b, LCOL.sp, -0.2, 0)); ring(...LAY.em, LCOL.em, -0.2, 0); ring(...LAY.had, LCOL.had, -0.2, 0); ring(3.05, 3.35, 0xb87333, -0.2, 0); for (let i = 0; i < 3; i++) { ring(4 + i * 1.1, 4.25 + i * 1.1, LCOL.mu, -0.2, 0); ring(4.4 + i * 1.1, 4.95 + i * 1.1, 0x8f5048, -0.2, -0.04); } ring(0, 7.2, 0xe6eaec, -0.215, -0.202);
    k.label(V(0.02, y0 - 0.1, 0.02), T(LN.sp)); k.label(V(-0.16, y0 - 0.02, 0.02), T(LN.em)); k.label(V(0.17, y0 - 0.2, 0.02), T(LN.had)); k.label(V(-0.4, y0 - 0.43, 0.02), T(LN.mu)); k.label(V(-0.27, y0 + 0.15, 0.02), T(L3('Magnetspule', '磁体线圈', 'magnet coil')));
    if (s.hide) return; const t = TT[s.teil], pts = track(s.teil, s.p, s.B).map(([x, y]) => V(x * MSC, y0 + y * MSC, 0.012)), m = () => k.mat(t.c);
    if (t.q) k.tube(pts, 0.0055, m()); else for (let i = 0; i + 4 < pts.length; i += 8) k.rod(pts[i], pts[i + 4], 0.004, m());
    const e = pts[pts.length - 1], n = pts[pts.length - 2]; if (t.stop < 7) { const u = e.clone().sub(n).normalize(), w = V(-u.y, u.x, 0), big = s.teil === 'e' || s.teil === 'g' ? 0.05 : 0.08; [-0.6, -0.3, 0, 0.3, 0.6].forEach(f => { const q = e.clone().addScaledVector(u, big * (1 - Math.abs(f) * 0.5) * 0.7).addScaledVector(w, big * f); k.rod(e.clone().addScaledVector(u, -big * 0.35), q, 0.0035, m()); k.ball(0.008, m(), q.x, q.y, q.z); }); } else k.arrow(n, e.clone().addScaledVector(e.clone().sub(n).normalize(), 0.05), 0.0055, m());
  }
};

window.Sims = window.Sims || {};
window.Sims.modern3d = makeSim({ compton: modeCompton, roehre: modeRoehre, millikan: modeMillikan, quark: modeQuark, detektor: modeDetektor });
