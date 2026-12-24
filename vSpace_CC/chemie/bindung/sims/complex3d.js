/* Atombau und Bindung – Komplexverbindungen / 配位化合物 / coordination compounds (ES module).
   Ball-and-stick models in ångström: M–N 2.05, M–O 2.05 (Cu²⁺ axial 2.40: Jahn–Teller elongation), M–C(CN) 1.92, M–Cl 2.30;
   N–H 1.01, O–H 0.96, C≡N 1.15. Chelate rings (en, edta) are drawn without their H atoms.
   Directions: linear ±x · tetrahedral (±1,±1,±1) with even sign count · square planar ±x, ±z · octahedral ±x, ±y, ±z.
   mode 'geo'  : [Ag(NH₃)₂]⁺ (CN 2, linear), [Zn(NH₃)₄]²⁺ (4, tetrahedral), [PtCl₄]²⁻ (4, square planar), [Co(NH₃)₆]³⁺, [Fe(CN)₆]⁴⁻ (6, octahedral)
   mode 'chel' : [Ni(NH₃)₆]²⁺ lg β₆ = 8.6, [Ni(en)₃]²⁺ lg β₃ = 18.3, [Ni(edta)]²⁻ lg K = 18.6
   mode 'split': octahedral d splitting; [Ti(H₂O)₆]³⁺ d¹ λmax ≈ 500 nm, [Cu(H₂O)₆]²⁺ d⁹ ≈ 800 nm, [Cu(NH₃)₄(H₂O)₂]²⁺ d⁹ ≈ 600 nm;
                 Δ (kJ/mol) = 119 627 / λ(nm). Absorbed light → the complementary colour is seen.
   mode 'exch' : [Cu(H₂O)₆]²⁺ + n NH₃ (n = 0…4, equatorial) and then edta⁴⁻ (lg β₄(NH₃) ≈ 13, lg K(edta) ≈ 18.8).
   apply(cfg) keys: mode, list (cx ids for the selector), cx, poly, orb ('none'|'eg'|'t2g'), exc, n, edta, hideQ ([cx ids]: charge shown as '?'), hideB (stability values hidden), reset,
     locked (any of 'cx', 'poly', 'orb', 'exc', 'add')
   seen: 'cx:<id>', 'poly', 'orb:<o>', 'exc:<cx>', 'n:<k>', 'edta'. Registers window.Sims.complex3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { ELEM } from '../../shared/molecules.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  cx: L3('Komplex', '配合物', 'Complex'), poly: L3('Polyeder zeigen', '显示多面体', 'Show polyhedron'),
  orb: L3('d-Orbitale', 'd 轨道', 'd orbitals'), none: L3('keine', '不显示', 'none'),
  light: L3('Licht einstrahlen', '照射光', 'Shine light'), dark: L3('Licht aus', '关闭光', 'Light off'),
  addN: L3('NH₃ zugeben', '加入 NH₃', 'Add NH₃'), addE: L3('EDTA zugeben', '加入 EDTA', 'Add EDTA'), again: L3('↺ Von vorn', '↺ 重新开始', '↺ From the start'),
  lin: L3('linear', '直线形', 'linear'), tet: L3('tetraedrisch', '正四面体', 'tetrahedral'), sq: L3('quadratisch-planar', '平面正方形', 'square planar'), oct: L3('oktaedrisch', '八面体', 'octahedral'),
  roGeo: L3('Zentralion {m} · Liganden: {l} · Koordinationszahl {k} · {g} · Ladung: {q}', '中心离子 {m} · 配体：{l} · 配位数 {k} · {g} · 电荷：{q}', 'central ion {m} · ligands: {l} · coordination number {k} · {g} · charge: {q}'),
  roChel: L3('{f} · {l} · Koordinationszahl 6 · lg β = {b}', '{f} · {l} · 配位数 6 · lg β = {b}', '{f} · {l} · coordination number 6 · lg β = {b}'),
  mono: L3('6 einzähnige Liganden', '6 个单齿配体', '6 monodentate ligands'), bi: L3('3 zweizähnige Liganden', '3 个双齿配体', '3 bidentate ligands'), hexa: L3('1 sechszähniger Ligand', '1 个六齿配体', '1 hexadentate ligand'),
  roSplit: L3('{f} · {m} (d{d}) · Δ ≈ {D} kJ/mol · absorbiert ≈ {l} nm ({a}) · Farbe der Lösung: {c}', '{f} · {m}（d{d}）· Δ ≈ {D} kJ/mol · 吸收 ≈ {l} nm（{a}）· 溶液颜色：{c}', '{f} · {m} (d{d}) · Δ ≈ {D} kJ/mol · absorbs ≈ {l} nm ({a}) · colour of the solution: {c}'),
  roExch: L3('{f} · NH₃-Liganden: {n} von 4 · Farbe: {c}', '{f} · NH₃ 配体：{n}/4 · 颜色：{c}', '{f} · NH₃ ligands: {n} of 4 · colour: {c}'),
  roEdta: L3('{f} · EDTA hat alle Liganden verdrängt · lg K ≈ 18,8 (Kupfer-Tetrammin: lg β₄ ≈ 13)', '{f} · EDTA 取代了所有配体 · lg K ≈ 18.8（四氨合铜：lg β₄ ≈ 13）', '{f} · EDTA has displaced all ligands · lg K ≈ 18.8 (copper tetrammine: lg β₄ ≈ 13)'),
  c_none: L3('farblos', '无色', 'colourless'), c_red: L3('rotbraun', '红棕色', 'red-brown'), c_or: L3('gelborange', '橙黄色', 'yellow-orange'), c_ye: L3('hellgelb', '浅黄色', 'pale yellow'),
  c_bv: L3('blauviolett', '蓝紫色', 'blue-violet'), c_vi: L3('violett', '紫色', 'violet'), c_bl: L3('blau', '蓝色', 'blue'), c_lb: L3('hellblau', '浅蓝色', 'light blue'),
  c_db: L3('tiefblau', '深蓝色', 'deep blue'), c_gr: L3('grün', '绿色', 'green'),
  a500: L3('blaugrün', '蓝绿光', 'blue-green'), a600: L3('orange', '橙光', 'orange'), a800: L3('rot/infrarot', '红光/红外', 'red/infrared'),
  free: L3('freies Ion', '自由离子', 'free ion'), inOct: L3('im Oktaederfeld', '在八面体场中', 'in an octahedral field'),
  spec: L3('sichtbares Licht', '可见光', 'visible light'), absb: L3('absorbiert', '被吸收', 'absorbed'), seen: L3('man sieht', '看到的颜色', 'you see'),
  stab: L3('Stabilität (lg β)', '稳定性（lg β）', 'Stability (lg β)'),
  part: L3('{a} Teilchen → {b} Teilchen', '{a} 个粒子 → {b} 个粒子', '{a} particles → {b} particles'),
  ax: L3('axial', '轴向', 'axial'), eq: L3('äquatorial', '赤道', 'equatorial'),
  slots: L3('Plätze am Cu²⁺', 'Cu²⁺ 上的配位位置', 'Sites on Cu²⁺'),
  hint: L3('Ziehen: drehen · gelb: koordinative Bindung (Elektronenpaar des Liganden) · rechts die Lösung', '拖动：旋转 · 黄色：配位键（配体的电子对）· 右边是溶液', 'Drag: rotate · yellow: coordinate bond (electron pair of the ligand) · right: the solution'),
  schem: L3('Komplex', '配合物', 'Complex')
};
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
const chg = q => q === 0 ? '' : (Math.abs(q) === 1 ? '' : sup(Math.abs(q))) + (q > 0 ? '⁺' : '⁻');
const LIG = { NH3: { q: 0, f: 'NH₃', don: 'N' }, H2O: { q: 0, f: 'H₂O', don: 'O' }, CN: { q: -1, f: 'CN⁻', don: 'C' }, Cl: { q: -1, f: 'Cl⁻', don: 'Cl' }, en: { q: 0, f: 'en', don: 'N' }, edta: { q: -4, f: 'edta⁴⁻', don: 'N/O' } };
const MET = { Ag: { q: 1, color: 0xc9ccd2, r: 0.55 }, Zn: { q: 2, color: 0x8a9bb0, r: 0.5 }, Pt: { q: 2, color: 0xd6d0c0, r: 0.55 }, Co: { q: 3, color: 0x2f5fa8, r: 0.5 },
  Fe: { q: 2, color: 0xc7772e, r: 0.5 }, Ni: { q: 2, color: 0x58a35a, r: 0.5 }, Ti: { q: 3, color: 0x9aa3ad, r: 0.52 }, Cu: { q: 2, color: 0xc26a3a, r: 0.5 } };
const MQ = m => m + sup(MET[m].q) + '⁺';
// solution colours
const COL = { none: 0xeef3f7, red: 0xb5432f, or: 0xe8a33a, ye: 0xeedd78, bv: 0x5f63d0, vi: 0x9a5cc9, bl: 0x3f86d6, lb: 0x8cc8ec, db: 0x2a3fb8 };
export const CX = {
  ag: { m: 'Ag', geo: 'lin', ligs: ['NH3', 'NH3'], f: '[Ag(NH₃)₂]', c: 'none' },
  zn: { m: 'Zn', geo: 'tet', ligs: ['NH3', 'NH3', 'NH3', 'NH3'], f: '[Zn(NH₃)₄]', c: 'none' },
  pt: { m: 'Pt', geo: 'sq', ligs: ['Cl', 'Cl', 'Cl', 'Cl'], f: '[PtCl₄]', c: 'red' },
  co: { m: 'Co', geo: 'oct', ligs: Array(6).fill('NH3'), f: '[Co(NH₃)₆]', c: 'or' },
  fe: { m: 'Fe', geo: 'oct', ligs: Array(6).fill('CN'), f: '[Fe(CN)₆]', c: 'ye' },
  nia: { m: 'Ni', geo: 'oct', ligs: Array(6).fill('NH3'), f: '[Ni(NH₃)₆]', c: 'bv', lgb: 8.6, kind: 'mono' },
  nien: { m: 'Ni', geo: 'oct', ligs: ['en', 'en', 'en'], f: '[Ni(en)₃]', c: 'vi', lgb: 18.3, kind: 'bi' },
  niedta: { m: 'Ni', geo: 'oct', ligs: ['edta'], f: '[Ni(edta)]', c: 'bl', lgb: 18.6, kind: 'hexa' },
  ti: { m: 'Ti', geo: 'oct', ligs: Array(6).fill('H2O'), f: '[Ti(H₂O)₆]', c: 'vi', d: 1, lam: 500 },
  cuw: { m: 'Cu', geo: 'oct', ligs: Array(6).fill('H2O'), f: '[Cu(H₂O)₆]', c: 'lb', d: 9, lam: 800, jt: true },
  cua: { m: 'Cu', geo: 'oct', ligs: ['NH3', 'NH3', 'H2O', 'H2O', 'NH3', 'NH3'], f: '[Cu(NH₃)₄(H₂O)₂]', c: 'db', d: 9, lam: 600, jt: true }
};
export const charge = id => { const c = CX[id]; return MET[c.m].q + c.ligs.reduce((s, l) => s + LIG[l].q, 0); };
export const formula = id => CX[id].f + chg(charge(id));
export const delta = lam => Math.round(119627 / lam);
const DIRS = {
  lin: [[1, 0, 0], [-1, 0, 0]],
  tet: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(v => v.map(c => c / Math.sqrt(3))),
  sq: [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]],
  oct: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]     // order: +x −x +y −y +z −z
};
const EN_PAIRS = [[0, 2], [3, 4], [1, 5]];                   // (+x,+y), (−y,+z), (−x,−z): cis pairs
// copper in exchange mode: equatorial sites +x, −x, +z, −z are taken by NH₃ in this order, ±y stay H₂O (axial)
const exchLigs = n => { const L = Array(6).fill('H2O'); [0, 1, 4, 5].slice(0, n).forEach(i => { L[i] = 'NH3'; }); return L; };
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const exchF = n => n === 0 ? '[Cu(H₂O)₆]²⁺' : `[Cu(NH₃)${n > 1 ? SUB[n] : ''}(H₂O)${SUB[6 - n]}]²⁺`;
const mixCol = (a, b, t) => { const A = new THREE.Color(a), B = new THREE.Color(b); return A.lerp(B, t).getHex(); };
const exchCol = (n, edta) => edta ? COL.bl : mixCol(COL.lb, COL.db, n / 4);
const exchName = (n, edta) => edta ? 'c_bl' : n === 0 ? 'c_lb' : n === 4 ? 'c_db' : 'c_bl';
/** approximate RGB of a wavelength (nm) for the spectrum bar */
function wl(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else r = 1;
  const f = l < 420 ? 0.3 + 0.7 * (l - 380) / 40 : l > 700 ? 0.3 + 0.7 * (780 - l) / 80 : 1;
  return `rgb(${Math.round(255 * r * f)},${Math.round(255 * g * f)},${Math.round(255 * b * f)})`;
}

/** atoms [[el, [x,y,z]]], bonds [[i,j,order]], coord [atom index of each donor] for complex spec {m, geo, ligs, jt} */
export function buildComplex(spec) {
  const atoms = [[spec.m, [0, 0, 0]]], bonds = [], coord = [];
  const add = (e, p) => { atoms.push([e, p]); return atoms.length - 1; };
  const v = a => new THREE.Vector3(...a), arr = p => [p.x, p.y, p.z];
  const perp = d => { const u = Math.abs(d.y) < 0.9 ? new THREE.Vector3(0, 1, 0).cross(d).normalize() : new THREE.Vector3(1, 0, 0).cross(d).normalize(); return [u, d.clone().cross(u).normalize()]; };
  const dirs = DIRS[spec.geo].map(v);
  const dist = (d, base) => spec.jt && Math.abs(d.y) > 0.9 ? 2.4 : base;
  const chain = (A, B, inner, oxo) => {     // A–X–Y–B outside the A, B edge
    const a = v(atoms[A][1]), b = v(atoms[B][1]), m = a.clone().add(b).normalize();
    const p1 = a.clone().addScaledVector(b.clone().sub(a), 0.28).addScaledVector(m, 1.1), p2 = a.clone().addScaledVector(b.clone().sub(a), 0.72).addScaledVector(m, 1.1);
    const i1 = add(inner[0], arr(p1)), i2 = add(inner[1], arr(p2));
    bonds.push([A, i1, 1], [i1, i2, 1], [i2, B, 1]);
    if (oxo) { const o = add('O', arr(p2.clone().addScaledVector(m, 1.05).addScaledVector(p2.clone().sub(p1).normalize(), 0.45))); bonds.push([i2, o, 2]); }
  };
  if (spec.ligs[0] === 'en' || spec.ligs[0] === 'edta') {
    const D = dirs.map(d => add(spec.ligs[0] === 'edta' ? 'O' : 'N', arr(d.clone().multiplyScalar(2.05))));
    D.forEach(i => coord.push(i));
    if (spec.ligs[0] === 'en') EN_PAIRS.forEach(([p, q]) => chain(D[p], D[q], ['C', 'C']));
    else {
      atoms[D[0]][0] = 'N'; atoms[D[2]][0] = 'N';             // N at +x, +y; O at −y, +z (from N +x) and −x, −z (from N +y)
      chain(D[0], D[2], ['C', 'C']);
      chain(D[0], D[3], ['C', 'C'], true); chain(D[0], D[4], ['C', 'C'], true);
      chain(D[2], D[1], ['C', 'C'], true); chain(D[2], D[5], ['C', 'C'], true);
    }
    return { atoms, bonds, coord };
  }
  spec.ligs.forEach((l, k) => {
    const d = dirs[k], [u, w] = perp(d);
    if (l === 'NH3') {
      const N = d.clone().multiplyScalar(dist(d, 2.05)), i = add('N', arr(N)); coord.push(i);
      for (let j = 0; j < 3; j++) { const ph = j * 2 * Math.PI / 3 + 0.3, h = N.clone().addScaledVector(d, 0.337).addScaledVector(u, 0.95 * Math.cos(ph)).addScaledVector(w, 0.95 * Math.sin(ph)); bonds.push([i, add('H', arr(h)), 1]); }
    } else if (l === 'H2O') {
      const O = d.clone().multiplyScalar(dist(d, 2.05)), i = add('O', arr(O)); coord.push(i);
      [-1, 1].forEach(sg => { const h = O.clone().addScaledVector(d, 0.59).addScaledVector(u, 0.76 * sg); bonds.push([i, add('H', arr(h)), 1]); });
    } else if (l === 'CN') {
      const C = d.clone().multiplyScalar(1.92), i = add('C', arr(C)); coord.push(i);
      bonds.push([i, add('N', arr(C.clone().addScaledVector(d, 1.15))), 3]);
    } else if (l === 'Cl') coord.push(add('Cl', arr(d.clone().multiplyScalar(2.3))));
  });
  return { atoms, bonds, coord };
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'geo', list: ['co'], cx: 'co', poly: false, orb: 'none', exc: false, n: 0, edta: false, hideQ: [], hideB: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, sCx, tPoly, sOrb, bLight, bN, bE, bAgain, rowEx;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const geoName = g => T(STR[g]);
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sCx = Controls.segmented({ label: () => T(STR.cx), value: st.cx, options: st.list.map(k => ({ value: k, label: () => st.hideQ.includes(k) ? CX[k].f + '?' : formula(k) })),
      onChange: v => { if (locked('cx')) { sCx.set(st.cx); return; } st.cx = v; st.exc = false; update(); } });
    tPoly = Controls.toggle({ label: () => T(STR.poly), value: st.poly, onChange: v => { if (locked('poly')) { tPoly.set(st.poly); return; } st.poly = v; update(); } });
    sOrb = Controls.segmented({ label: () => T(STR.orb), value: st.orb, options: ['none', 'eg', 't2g'].map(k => ({ value: k, label: () => k === 'none' ? T(STR.none) : k === 'eg' ? 'e_g' : 't₂g' })),
      onChange: v => { if (locked('orb')) { sOrb.set(st.orb); return; } st.orb = v; update(); } });
    bLight = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('exc')) return; st.exc = !st.exc; update(); } });
    bN = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('add') || st.edta || st.n >= 4) return; st.n++; update(); } });
    bE = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('add') || st.edta) return; st.edta = true; update(); } });
    bAgain = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('add')) return; st.n = 0; st.edta = false; update(); } });
    rowEx = el('div', { class: 'lens-ctl' }, bN, bE, bAgain);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sCx.el, tPoly.el, sOrb.el, el('div', { class: 'lens-ctl' }, bLight), rowEx, readout);
  }
  const cur = () => st.mode === 'exch' ? (st.edta ? { m: 'Cu', geo: 'oct', ligs: ['edta'], f: '[Cu(edta)]²⁻', c: 'bl' } : { m: 'Cu', geo: 'oct', ligs: exchLigs(st.n), f: exchF(st.n), jt: true }) : CX[st.cx];
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'geo') {
      st.list.forEach((k, i) => {
        const y = 22 + i * 32, on = k === st.cx, c = CX[k], hid = st.hideQ.includes(k);
        s.el('rect', { x: 6, y: y - 15, width: 288, height: 26, rx: 5, style: `fill:${on ? 'rgba(90,79,179,0.14)' : 'none'};stroke:${on ? '#5a4fb3' : 'var(--muted)'};stroke-opacity:${on ? 1 : 0.3}` });
        s.txt(14, y + 3, hid ? c.f + '?' : formula(k), 12, 'start', on ? '#4a3f9f' : 'var(--ink)', 700);
        s.txt(150, y + 3, 'KZ ' + c.ligs.length, 10.5, 'start', 'var(--muted)', 600);
        s.txt(286, y + 3, geoName(c.geo), 10.5, 'end', 'var(--muted)', 600);
      });
    } else if (st.mode === 'chel') {
      const X0 = 92, W = 190;
      s.txt(6, 14, T(STR.stab), 10, 'start', 'var(--muted)', 600);
      ['nia', 'nien', 'niedta'].forEach((k, i) => {
        const y = 32 + i * 30, c = CX[k], on = k === st.cx, w = st.hideB ? 18 : W * c.lgb / 20;
        s.txt(X0 - 6, y + 4, formula(k), 10.5, 'end', on ? '#4a3f9f' : 'var(--ink)', 700);
        s.el('rect', { x: X0, y: y - 8, width: w, height: 16, rx: 3, style: `fill:#5a4fb3;fill-opacity:${on ? 0.85 : 0.35}` });
        s.txt(X0 + w + 4, y + 4, st.hideB ? '?' : I18N.num(c.lgb, 1), 10.5, 'start', 'var(--muted)', 700);
      });
      s.txt(150, 136, '[Ni(NH₃)₆]²⁺ + 3 en → [Ni(en)₃]²⁺ + 6 NH₃', 10.5, 'middle', 'var(--ink)', 600);
      s.txt(150, 152, T(STR.part).replace('{a}', 4).replace('{b}', 7), 10.5, 'middle', '#b4521f', 700);
      s.txt(150, 172, '[Ni(NH₃)₆]²⁺ + edta⁴⁻ → [Ni(edta)]²⁻ + 6 NH₃', 10.5, 'middle', 'var(--ink)', 600);
      s.txt(150, 186, T(STR.part).replace('{a}', 2).replace('{b}', 7), 10.5, 'middle', '#b4521f', 700);
    } else if (st.mode === 'split') {
      const c = CX[st.cx], D = delta(c.lam), Y = v => 104 - v * 0.28;
      s.txt(40, 182, T(STR.free), 9.5, 'middle', 'var(--muted)', 600); s.txt(132, 182, T(STR.inOct), 9.5, 'middle', 'var(--muted)', 600);
      const lvl = (x, y, n, e, lab) => {
        for (let i = 0; i < n; i++) {
          const x0 = x + i * 20;
          s.el('line', { x1: x0, y1: y, x2: x0 + 15, y2: y, style: 'stroke:var(--ink);stroke-width:1.6' });
          const k = e[i] || 0;
          if (k >= 1) s.txt(x0 + 7.5, y - 2, k >= 2 ? '↑↓' : '↑', 11, 'middle', '#c0392b', 700);
        }
        if (lab) s.txt(x + n * 20 + 2, y + 4, lab, 10, 'start', 'var(--muted)', 700);
      };
      // free ion: 5 degenerate (no electrons drawn there)
      for (let i = 0; i < 5; i++) s.el('line', { x1: 8 + i * 13, y1: Y(0), x2: 18 + i * 13, y2: Y(0), style: 'stroke:var(--muted);stroke-width:1.4' });
      const yE = Y(0.6 * D), yT = Y(-0.4 * D);
      s.el('path', { d: `M72,${Y(0)} L92,${yE} M72,${Y(0)} L92,${yT}`, style: 'stroke:var(--muted);stroke-dasharray:2 2' });
      let t2 = c.d === 1 ? [1, 0, 0] : [2, 2, 2], eg = c.d === 1 ? [0, 0] : [2, 1];
      if (st.exc) { if (c.d === 1) { t2 = [0, 0, 0]; eg = [1, 0]; } else { t2 = [2, 2, 1]; eg = [2, 2]; } }
      lvl(96, yE, 2, eg, 'e_g'); lvl(96, yT, 3, t2, 't₂g');
      s.el('line', { x1: 168, y1: yE, x2: 168, y2: yT, style: 'stroke:#5a4fb3;stroke-width:1.4' });
      s.txt(172, (yE + yT) / 2 + 4, 'Δ ≈ ' + D, 10, 'start', '#5a4fb3', 700);
      // spectrum
      const SX = 212, SW = 82, sx = l => SX + SW * (l - 380) / 400;
      s.txt(SX + SW / 2, 14, T(STR.spec), 9.5, 'middle', 'var(--muted)', 600);
      for (let l = 380; l < 780; l += 5) s.el('rect', { x: sx(l), y: 20, width: SW / 80 + 0.4, height: 14, style: `fill:${wl(l)}` });
      const lx = Math.min(sx(c.lam), SX + SW);
      s.el('path', { d: `M${lx},38 l-4,7 h8 Z`, style: 'fill:var(--ink)' });
      s.txt(lx, 56, '≈ ' + c.lam + ' nm', 9.5, c.lam > 700 ? 'end' : 'middle', 'var(--ink)', 700);
      s.txt(SX + SW / 2, 70, T(STR.absb) + ': ' + T(STR['a' + c.lam]), 9.5, 'middle', 'var(--muted)', 600);
      s.txt(SX + SW / 2, 96, T(STR.seen) + ':', 9.5, 'middle', 'var(--muted)', 600);
      s.el('rect', { x: SX + 16, y: 102, width: SW - 32, height: 24, rx: 4, style: `fill:#${new THREE.Color(COL[c.c]).getHexString()};stroke:var(--muted)` });
      s.txt(SX + SW / 2, 140, T(STR['c_' + c.c]), 10, 'middle', 'var(--ink)', 700);
    } else {
      s.txt(6, 14, T(STR.slots), 10, 'start', 'var(--muted)', 600);
      const L = st.edta ? Array(6).fill('edta') : exchLigs(st.n), names = ['+x', '−x', '+y', '−y', '+z', '−z'];
      L.forEach((l, i) => {
        const x = 12 + i * 47, c = l === 'NH3' ? '#3558d6' : l === 'H2O' ? '#d8392c' : '#5a4fb3';
        s.el('rect', { x, y: 24, width: 40, height: 26, rx: 4, style: `fill:${c};fill-opacity:0.18;stroke:${c}` });
        s.txt(x + 20, 41, l === 'edta' ? 'edta' : LIG[l].f, 10.5, 'middle', c, 700);
        s.txt(x + 20, 62, T(i === 2 || i === 3 ? STR.ax : STR.eq), 8.5, 'middle', 'var(--muted)', 600);
      });
      s.txt(150, 92, st.edta ? exchF(st.n) + ' + edta⁴⁻ → [Cu(edta)]²⁻' + (st.n ? ' + ' + (st.n > 1 ? st.n + ' ' : '') + 'NH₃' : '') + ' + ' + (6 - st.n) + ' H₂O' : '[Cu(H₂O)₆]²⁺ + n NH₃ → [Cu(NH₃)ₙ(H₂O)₆₋ₙ]²⁺ + n H₂O', 9.5, 'middle', 'var(--ink)', 600);
      s.el('rect', { x: 110, y: 110, width: 80, height: 40, rx: 6, style: `fill:#${new THREE.Color(exchCol(st.n, st.edta)).getHexString()};stroke:var(--muted)` });
      s.txt(150, 166, T(STR[exchName(st.n, st.edta)]), 10.5, 'middle', 'var(--ink)', 700);
    }
  }
  function update() {
    if (!st.list.includes(st.cx) && st.mode !== 'exch') st.cx = st.list[0];
    const c = CX[st.cx];
    if (st.mode !== 'exch') see('cx:' + st.cx);
    if (st.poly) see('poly');
    if (st.mode === 'split' && st.orb !== 'none') see('orb:' + st.orb);
    if (st.mode === 'split' && st.exc) see('exc:' + st.cx);
    if (st.mode === 'exch') { see('n:' + st.n); if (st.edta) see('edta'); }
    sCx.set(st.cx); tPoly.set(st.poly); sOrb.set(st.orb);
    sCx.el.style.display = st.mode === 'exch' || locked('cx') || st.list.length < 2 ? 'none' : '';
    tPoly.el.style.display = (st.mode === 'geo' || st.mode === 'chel') && !locked('poly') ? '' : 'none';
    sOrb.el.style.display = st.mode === 'split' && !locked('orb') ? '' : 'none';
    bLight.parentNode.style.display = st.mode === 'split' && !locked('exc') ? '' : 'none';
    rowEx.style.display = st.mode === 'exch' && !locked('add') ? '' : 'none';
    bLight.textContent = T(st.exc ? STR.dark : STR.light);
    bN.textContent = T(STR.addN); bE.textContent = T(STR.addE); bAgain.textContent = T(STR.again);
    bN.disabled = st.edta || st.n >= 4; bE.disabled = st.edta; bAgain.disabled = st.n === 0 && !st.edta;
    sCx.relabel();
    let ro = '';
    if (st.mode === 'geo') {
      const cnt = {}; c.ligs.forEach(l => { cnt[l] = (cnt[l] || 0) + 1; });
      const lq = Object.entries(cnt).map(([l, n]) => `${n} ${LIG[l].f}`).join(', ');
      const q = charge(st.cx), ql = LIG[c.ligs[0]].q, sg = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
      const qs = (ql ? `${sg(MET[c.m].q)} + ${c.ligs.length}·(${sg(ql)}) = ` : '') + sg(q);
      ro = T(STR.roGeo).replace('{m}', MQ(c.m)).replace('{l}', lq).replace('{k}', c.ligs.length).replace('{g}', geoName(c.geo))
        .replace('{q}', st.hideQ.includes(st.cx) ? '?' : qs);
    } else if (st.mode === 'chel') ro = T(STR.roChel).replace('{f}', formula(st.cx)).replace('{l}', T(STR[c.kind])).replace('{b}', st.hideB ? '?' : I18N.num(c.lgb, 1));
    else if (st.mode === 'split') ro = T(STR.roSplit).replace('{f}', formula(st.cx)).replace('{m}', MQ(c.m)).replace('{d}', sup(c.d)).replace('{D}', delta(c.lam)).replace('{l}', c.lam).replace('{a}', T(STR['a' + c.lam])).replace('{c}', T(STR['c_' + c.c]));
    else ro = st.edta ? T(STR.roEdta).replace('{f}', '[Cu(edta)]²⁻') : T(STR.roExch).replace('{f}', exchF(st.n)).replace('{n}', st.n).replace('{c}', T(STR[exchName(st.n, st.edta)]));
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    get model() { return cur(); },
    get solCol() { return st.mode === 'exch' ? exchCol(st.n, st.edta) : COL[CX[st.cx].c]; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'cx', 'poly', 'orb', 'exc', 'n', 'edta'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hideQ = cfg.hideQ ? cfg.hideQ.slice() : [];
      st.hideB = !!cfg.hideB;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function lobeGeo(L, p) {
  const pts = [];
  for (let i = 0; i <= 28; i++) { const th = Math.PI / 2 * (1 - i / 28), r = L * Math.cos(th) ** p; pts.push(new THREE.Vector2(r * Math.sin(th), r * Math.cos(th))); }
  return new THREE.LatheGeometry(pts, 32);
}
function createView(container, flat) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const bench = createBench(container, { cameraPos: V(0.35, 0.95, 2.1), target: V(0.12, 0.5, 0), fov: 34, minDistance: 0.9, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const S = 0.155, root = new THREE.Group(); root.scale.setScalar(S); root.position.set(-0.14, 0.56, 0); scene.add(root);
  const mol = new THREE.Group(), polyG = new THREE.Group(), orbG = new THREE.Group(); root.add(mol, polyG, orbG);
  const sph = new THREE.SphereGeometry(1, 28, 20), cyl = new THREE.CylinderGeometry(1, 1, 1, 12);
  const mats = {}, matOf = (c) => mats[c] || (mats[c] = new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.05 }));
  const bondM = new THREE.MeshStandardMaterial({ color: 0xb9c0c7, roughness: 0.4 }), coordM = new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.4, emissive: 0x3a2a00 });
  const polyM = new THREE.MeshStandardMaterial({ color: 0x8f86e0, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
  const polyL = new THREE.LineBasicMaterial({ color: 0x5a4fb3 });
  const stick = (A, B, r, m, g, off = 0, w = null) => {
    const d = B.clone().sub(A), len = d.length(), mm = new THREE.Mesh(cyl, m);
    mm.position.copy(A).add(B).multiplyScalar(0.5); if (off && w) mm.position.addScaledVector(w, off);
    mm.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); mm.scale.set(r, len, r); g.add(mm);
  };
  // solution vial
  const vial = new THREE.Group(); vial.position.set(0.66, 0, 0.05); scene.add(vial);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.42, 32, 1, true), glass); tube.position.y = 0.23; vial.add(tube);
  const liqM = new THREE.MeshStandardMaterial({ color: 0x8cc8ec, transparent: true, opacity: 0.85, roughness: 0.2 });
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.28, 32), liqM); liq.position.y = 0.16; vial.add(liq);
  const base = new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glass); base.position.y = 0.02; vial.add(base);
  // light beam for 'split'
  const beamM = new THREE.MeshBasicMaterial({ color: 0x40d0a0, transparent: true, opacity: 0.55, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.2, 16), beamM); beam.rotation.z = Math.PI / 2; beam.position.set(-2.9, 0, 0); root.add(beam);
  // d orbitals: e_g along the axes (orange), t2g between the axes (blue)
  const egM = new THREE.MeshStandardMaterial({ color: 0xe07a2a, transparent: true, opacity: 0.55, roughness: 0.5, depthWrite: false });
  const t2M = new THREE.MeshStandardMaterial({ color: 0x3f7fd0, transparent: true, opacity: 0.5, roughness: 0.5, depthWrite: false });
  const lg = lobeGeo(1.55, 2.2), lgS = lobeGeo(1.25, 2.2);
  const lobe = (geo, m, dir, g) => { const o = new THREE.Mesh(geo, m); o.quaternion.setFromUnitVectors(V(0, 1, 0), dir.clone().normalize()); g.add(o); };
  const egG = new THREE.Group(), t2G = new THREE.Group(); orbG.add(egG, t2G);
  [V(1, 0, 0), V(-1, 0, 0), V(0, 0, 1), V(0, 0, -1)].forEach(d => lobe(lgS, egM, d, egG));               // d(x²−y²) in the horizontal plane
  [V(0, 1, 0), V(0, -1, 0)].forEach(d => lobe(lg, egM, d, egG));                                          // d(z²) along the vertical axis
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.17, 12, 40), egM); ring.rotation.x = Math.PI / 2; egG.add(ring);
  [[1, 0, 1], [1, 0, -1], [1, 1, 0], [1, -1, 0], [0, 1, 1], [0, 1, -1]].forEach(([x, y, z]) => { lobe(lgS, t2M, V(x, y, z), t2G); lobe(lgS, t2M, V(-x, -y, -z), t2G); });
  let key = '';
  function rebuild(spec) {
    mol.clear(); polyG.clear();
    const B = buildComplex(spec), P = B.atoms.map(a => V(...a[1]));
    B.atoms.forEach(([e, p], i) => {
      const info = i === 0 ? MET[e] : ELEM[e], m = new THREE.Mesh(sph, matOf(info.color));
      m.scale.setScalar(i === 0 ? info.r * 1.25 : info.r * 0.72); m.position.copy(P[i]); m.castShadow = true; mol.add(m);
    });
    B.bonds.forEach(([a, b, o]) => {
      const A = P[a], C = P[b], u = C.clone().sub(A).normalize(); let w = u.clone().cross(V(0, 1, 0)); if (w.length() < 0.2) w = u.clone().cross(V(1, 0, 0)); w.normalize();
      const offs = o === 2 ? [-0.11, 0.11] : o === 3 ? [-0.16, 0, 0.16] : [0];
      offs.forEach(dx => stick(A, C, o > 1 ? 0.055 : 0.08, bondM, mol, dx, w));
    });
    B.coord.forEach(i => stick(P[0], P[i], 0.07, coordM, mol));
    // polyhedron through the donor atoms (convex hull, brute force)
    const D = B.coord.map(i => P[i]);
    if (D.length === 2) polyG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(D), polyL));
    else {
      const tri = [];
      for (let a = 0; a < D.length; a++) for (let b = a + 1; b < D.length; b++) for (let c = b + 1; c < D.length; c++) {
        const n = D[b].clone().sub(D[a]).cross(D[c].clone().sub(D[a])); if (n.length() < 1e-6) continue;
        let pos = 0, neg = 0; D.forEach((p, k) => { if (k === a || k === b || k === c) return; const s = p.clone().sub(D[a]).dot(n); if (s > 1e-3) pos++; else if (s < -1e-3) neg++; });
        if (!pos || !neg) tri.push(D[a], D[b], D[c]);
      }
      const g = new THREE.BufferGeometry().setFromPoints(tri); g.computeVertexNormals();
      polyG.add(new THREE.Mesh(g, polyM));
      const edges = []; for (let a = 0; a < D.length; a++) for (let b = a + 1; b < D.length; b++) {
        const dd = D[a].distanceTo(D[b]), mn = Math.min(...D.map((p, k) => k === a ? 99 : p.distanceTo(D[a])));
        if (dd < mn * 1.05 || D.length === 4) edges.push(D[a], D[b]);
      }
      if (D.length === 4 && spec.geo === 'sq') { edges.length = 0; [0, 2, 1, 3, 0].forEach((k, i, A) => { if (i) edges.push(D[A[i - 1]], D[k]); }); }
      polyG.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(edges), polyL));
    }
  }
  bench.onFrame(() => {
    const st = flat.state, spec = flat.model, k = st.mode + '|' + (st.mode === 'exch' ? st.n + ':' + st.edta : st.cx);
    if (k !== key) { key = k; rebuild(spec); }
    polyG.visible = st.poly && (st.mode === 'geo' || st.mode === 'chel');
    orbG.visible = st.mode === 'split' && st.orb !== 'none';
    egG.visible = st.orb === 'eg'; t2G.visible = st.orb === 't2g';
    beam.visible = st.mode === 'split' && st.exc;
    if (beam.visible) { const lam = CX[st.cx].lam; beamM.color.set(lam >= 780 ? '#c02020' : (() => { const c = wl(lam).match(/\d+/g).map(Number); return new THREE.Color(c[0] / 255, c[1] / 255, c[2] / 255); })()); }
    liqM.color.setHex(flat.solCol);
    liqM.opacity = flat.solCol === COL.none ? 0.25 : 0.85;
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.complex3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
