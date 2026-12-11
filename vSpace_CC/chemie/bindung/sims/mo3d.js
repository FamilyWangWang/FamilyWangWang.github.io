/* Chemische Bindung – Molekülorbitale / 分子轨道 / molecular orbitals (ES module).
   Four modes (cfg.mode):
     h2    H₂⁺, H₂, He₂⁺, He₂ from two 1s orbitals. Slider R (nuclear distance in Å), selector orb (bond = σ1s, anti = σ*1s).
           3D: point cloud of the chosen MO (blue +, red −), two nuclei. SVG: MO scheme with electrons and the potential-energy
           curve E(R) of the species (Morse curves with measured Dₑ, Rₑ; He₂ repulsive – its van-der-Waals minimum of
           about 0,001 eV is left out).
           seen: 'h:<mol>', 'min:<mol>' (R within 0,03 Å of Rₑ), 'o:<orb>', 'far:<mol>' (R ≥ 2.5)
     diat  B₂ … Ne₂ and the ions O₂⁺, O₂⁻, O₂²⁻ (slider q, only for O₂). Valence MO scheme (s-p mixing: π2p below σ2p for
           B, C, N; above for O, F, Ne), Aufbau + Hund. Selector orb (s, ss, p, sp, ps, sps) for the 3D cloud; selector view
           (orb | mag): mag = liquid N₂ / O₂ poured between the poles of a strong magnet (only N₂, O₂ with q = 0).
           seen: 'd:<mol>:<q>' (only when not hidden), 'para:<mol>:<q>', 'mag:<mol>', 'o:<mol>:<orb>'
     huck  Hückel π MOs: cb cyclobutadiene (taken as a square), bz benzene, ht hexatriene (open chain). Slider k = number of
           the MO counted from the lowest. 3D: p lobes scaled by the coefficient, nodal planes (rings). SVG: Frost circle /
           levels with electrons, total π energy and delocalisation energy against isolated C=C bonds.
           seen: 'k:<ring>:<k>', 'ring:<ring>' (only when not hidden)
     da    frontier orbitals of cycloadditions: rxn 42 (butadiene + ethene, Diels–Alder) or 22 (ethene + ethene), cond th
           (thermal) or ph (photochemical: the upper component is excited, its old LUMO becomes the SOMO). Slider d
           (distance, 1 far … 0 contact). At d = 0 the new σ bonds form only if the facing lobes match at both ends.
           seen: 'f:<rxn>:<cond>', 'r:<rxn>:<cond>:ok|no' (at d = 0, not hidden)
   cfg.hide hides the answer-bearing parts (bond order, curves, electrons, lobe signs, verdicts) for predictions.
   apply(cfg) keys: mode, mol, R, orb, q, view, ring, k, rxn, cond, d, hide, reset, locked. Registers window.Sims.mo3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const N = (v, d) => I18N.num ? I18N.num(v, d) : (I18N.lang === 'de' ? v.toFixed(d).replace('.', ',') : v.toFixed(d));
const STR = {
  mol: L3('Teilchen', '粒子', 'Species'), R: L3('Kernabstand R', '核间距 R', 'Nuclear distance R'), orb: L3('Orbital im Bild', '显示的轨道', 'Orbital shown'),
  q: L3('Ladung', '电荷', 'Charge'), view: L3('Ansicht', '视图', 'View'), ring: L3('Molekül', '分子', 'Molecule'), k: L3('Molekülorbital Nr.', '分子轨道编号', 'Molecular orbital no.'),
  rxn: L3('Reaktion', '反应', 'Reaction'), cond: L3('Bedingung', '条件', 'Condition'), d: L3('Abstand', '距离', 'Distance'),
  bond: L3('σ1s (bindend)', 'σ1s（成键）', 'σ1s (bonding)'), anti: L3('σ*1s (antibindend)', 'σ*1s（反键）', 'σ*1s (antibonding)'),
  viewO: { orb: L3('Orbital', '轨道', 'orbital'), mag: L3('Magnetversuch', '磁铁实验', 'magnet test') },
  ringO: { cb: L3('Cyclobutadien', '环丁二烯', 'cyclobutadiene'), bz: L3('Benzol', '苯', 'benzene'), ht: L3('Hexatrien (offen)', '己三烯（开链）', 'hexatriene (open)') },
  rxnO: { 42: L3('Butadien + Ethen [4+2]', '丁二烯 + 乙烯 [4+2]', 'butadiene + ethene [4+2]'), 22: L3('Ethen + Ethen [2+2]', '乙烯 + 乙烯 [2+2]', 'ethene + ethene [2+2]') },
  condO: { th: L3('thermisch (Wärme)', '加热', 'thermal (heat)'), ph: L3('photochemisch (UV-Licht)', '光化学（紫外光）', 'photochemical (UV light)') },
  far: L3('weit', '远', 'far'), near: L3('Kontakt', '接触', 'contact'),
  roH: L3('{m}: {e} Elektronen · Bindungsordnung {b} · {s}', '{m}：{e} 个电子 · 键级 {b} · {s}', '{m}: {e} electrons · bond order {b} · {s}'),
  stable: L3('stabil, Rₑ = {r} pm, Dₑ = {d} eV', '稳定，Rₑ = {r} pm，Dₑ = {d} eV', 'stable, Rₑ = {r} pm, Dₑ = {d} eV'),
  unst: L3('keine Bindung (Abstoßung)', '不成键（排斥）', 'no bond (repulsion)'),
  roD: L3('{m}: Bindungsordnung {b} · ungepaarte Elektronen: {u} ({p}) · Bindungslänge {l} pm', '{m}：键级 {b} · 未成对电子：{u}（{p}）· 键长 {l} pm', '{m}: bond order {b} · unpaired electrons: {u} ({p}) · bond length {l} pm'),
  roDE: L3(' · Bindungsenergie {e} kJ/mol', ' · 键能 {e} kJ/mol', ' · bond energy {e} kJ/mol'),
  noMol: L3('{m}: Bindungsordnung 0 – kein Molekül', '{m}：键级 0——不存在分子', '{m}: bond order 0 – no molecule'),
  para: L3('paramagnetisch', '顺磁性', 'paramagnetic'), dia: L3('diamagnetisch', '抗磁性', 'diamagnetic'),
  magHeld: L3('wird zwischen den Polen festgehalten', '被吸在两极之间', 'is held between the poles'), magFall: L3('fließt ungehindert hindurch', '直接流过', 'flows straight through'),
  magNo: L3('Magnetversuch nur mit flüssigem N₂ oder O₂', '磁铁实验只适用于液态 N₂ 或 O₂', 'magnet test only with liquid N₂ or O₂'),
  roK: L3('{m}, MO {k}: E = α {x} · {n} Knotenebene(n) · {o}', '{m}，分子轨道 {k}：E = α {x} · {n} 个节面 · {o}', '{m}, MO {k}: E = α {x} · {n} nodal plane(s) · {o}'),
  occ2: L3('mit 2 Elektronen besetzt', '被 2 个电子占据', 'occupied by 2 electrons'), occ1: L3('mit 1 Elektron besetzt', '被 1 个电子占据', 'occupied by 1 electron'), occ0: L3('leer', '空', 'empty'),
  roF: L3('{r}, {c}: {v}', '{r}，{c}：{v}', '{r}, {c}: {v}'),
  ok: L3('Lappen passen an beiden Enden – symmetrieerlaubt', '两端的瓣都匹配——对称性允许', 'lobes match at both ends – symmetry-allowed'),
  no: L3('an einem Ende entgegengesetzte Vorzeichen – symmetrieverboten', '一端符号相反——对称性禁阻', 'opposite signs at one end – symmetry-forbidden'),
  formed: L3('neue σ-Bindungen gebildet', '形成新的 σ 键', 'new σ bonds formed'), noRx: L3('keine Reaktion', '不反应', 'no reaction'),
  hint: L3('Ziehen: drehen · blau +, rot −', '拖动：旋转 · 蓝色 +，红色 −', 'Drag: rotate · blue +, red −'),
  schem: L3('Energieschema', '能级图', 'Energy diagram'),
  Eaxis: L3('Energie', '能量', 'Energy'), curve: L3('Energie E(R)', '能量 E(R)', 'Energy E(R)'),
  homo: L3('HOMO', 'HOMO', 'HOMO'), lumo: L3('LUMO', 'LUMO', 'LUMO'), somo: L3('SOMO', 'SOMO', 'SOMO'),
  piTot: L3('π-Energie: {a}α + {b}β', 'π 能量：{a}α + {b}β', 'π energy: {a}α + {b}β'),
  deloc: L3('Delokalisierung: {d}β', '离域能：{d}β', 'delocalisation: {d}β'),
  iso: L3('isolierte C=C: {a}α + {b}β', '孤立 C=C：{a}α + {b}β', 'isolated C=C: {a}α + {b}β'),
  diene: L3('Butadien', '丁二烯', 'butadiene'), ethene: L3('Ethen', '乙烯', 'ethene'), excited: L3('angeregt', '激发态', 'excited'),
  top: L3('oben', '上', 'top'), bottom: L3('unten', '下', 'bottom')
};

/* ---------- mode h2 ---------- */
export const H2 = {   // e: electrons, Re in Å, De in eV, Z: Slater exponent of the 1s orbital
  h2p: { e: 1, Re: 1.06, De: 2.79, a: 1.4, Z: 1, nm: 'H₂⁺' },
  h2: { e: 2, Re: 0.74, De: 4.75, a: 1.94, Z: 1, nm: 'H₂' },
  he2p: { e: 3, Re: 1.08, De: 2.47, a: 2.1, Z: 1.69, nm: 'He₂⁺' },
  he2: { e: 4, Re: null, De: 0, a: 2.2, Z: 1.69, nm: 'He₂' }
};
export const boH = m => { const e = H2[m].e, nb = Math.min(2, e), na = Math.max(0, e - 2); return (nb - na) / 2; };
export function EH(m, R) {   // eV, relative to separated fragments
  const M = H2[m];
  if (!M.Re) return 2.0 * Math.exp(-2.6 * (R - 0.6)) - 0.0;
  const x = Math.exp(-M.a * (R - M.Re)); return M.De * (x * x - 2 * x);
}

/* ---------- mode diat ---------- */
export const DIAT = {
  b2: { Z: 5, nm: 'B₂', l: 159, E: 290 }, c2: { Z: 6, nm: 'C₂', l: 124, E: 602 }, n2: { Z: 7, nm: 'N₂', l: 110, E: 945 },
  o2: { Z: 8, nm: 'O₂', l: 121, E: 498 }, f2: { Z: 9, nm: 'F₂', l: 142, E: 159 }, ne2: { Z: 10, nm: 'Ne₂', l: null, E: null }
};
export const O2ION = { 1: { nm: 'O₂⁺', l: 112 }, 0: { nm: 'O₂', l: 121 }, '-1': { nm: 'O₂⁻', l: 133 }, '-2': { nm: 'O₂²⁻', l: 149 } };
const ORBS = ['s', 'ss', 'p', 'sp', 'ps', 'sps'];
const ORBNM = { s: 'σ2s', ss: 'σ*2s', p: 'π2p', sp: 'σ2p', ps: 'π*2p', sps: 'σ*2p' };
const BOND = { s: 1, ss: -1, p: 1, sp: 1, ps: -1, sps: -1 }, DEG = { s: 1, ss: 1, p: 2, sp: 1, ps: 2, sps: 1 };
export const order = Z => Z <= 7 ? ['s', 'ss', 'p', 'sp', 'ps', 'sps'] : ['s', 'ss', 'sp', 'p', 'ps', 'sps'];
export function fill(mol, q = 0) {   // → {occ: {orb: [e per spatial orbital]}, bo, unp}
  const Z = DIAT[mol].Z; let n = 2 * (Z - 2) - q; const occ = {};
  order(Z).forEach(o => { const g = DEG[o], a = Array(g).fill(0); for (let pass = 0; pass < 2; pass++) for (let i = 0; i < g && n > 0; i++) { a[i]++; n--; } occ[o] = a; });
  let b = 0, unp = 0; ORBS.forEach(o => occ[o].forEach(x => { b += BOND[o] * x; if (x === 1) unp++; }));
  return { occ, bo: b / 2, unp };
}

/* ---------- mode huck ---------- */
export function huckel(ring) {   // MOs sorted by energy (x in E = α + xβ, β negative → larger x = lower energy); c: coefficients
  const out = [];
  if (ring === 'ht') { const n = 6; for (let k = 1; k <= n; k++) out.push({ x: 2 * Math.cos(k * Math.PI / (n + 1)), c: Array.from({ length: n }, (_, j) => Math.sqrt(2 / (n + 1)) * Math.sin((j + 1) * k * Math.PI / (n + 1))), nodes: k - 1 }); return out; }
  const n = ring === 'cb' ? 4 : 6;
  for (let k = 0; k <= n / 2; k++) {
    const x = 2 * Math.cos(2 * Math.PI * k / n), f = k === 0 || 2 * k === n ? Math.sqrt(1 / n) : Math.sqrt(2 / n);
    out.push({ x, c: Array.from({ length: n }, (_, j) => f * Math.cos(2 * Math.PI * k * j / n + (2 * k === n ? 0 : 0))), nodes: k, ph: 0 });
    if (k > 0 && 2 * k < n) out.push({ x, c: Array.from({ length: n }, (_, j) => f * Math.sin(2 * Math.PI * k * j / n)), nodes: k, ph: 1 });
  }
  out.sort((a, b) => b.x - a.x);
  return out;
}
export function huckOcc(ring) {   // 6 π electrons for bz and ht, 4 for cb; Hund for degenerate levels
  const M = huckel(ring); let n = ring === 'cb' ? 4 : 6; const occ = M.map(() => 0);
  for (let i = 0; i < M.length && n > 0;) {
    let j = i; while (j + 1 < M.length && Math.abs(M[j + 1].x - M[i].x) < 1e-9) j++;
    for (let pass = 0; pass < 2; pass++) for (let t = i; t <= j && n > 0; t++) { occ[t]++; n--; }
    i = j + 1;
  }
  const E = M.reduce((s, m, i) => s + occ[i] * m.x, 0), nIso = ring === 'cb' ? 2 : 3;
  return { occ, E, Eiso: 2 * nIso, deloc: E - 2 * nIso };
}

/* ---------- mode da ---------- */
const BUT = [[0.372, 0.602, 0.602, 0.372], [0.602, 0.372, -0.372, -0.602], [0.602, -0.372, -0.372, 0.602], [0.372, -0.602, 0.602, -0.372]];
const BUTX = [1.618, 0.618, -0.618, -1.618];
const ETH = [[0.707, 0.707], [0.707, -0.707]], ETHX = [1, -1];
export function fmo(rxn, cond) {   // top component: HOMO (thermal) or SOMO of the excited state; bottom: LUMO
  const top = rxn === '42' ? BUT[cond === 'th' ? 1 : 2] : ETH[cond === 'th' ? 0 : 1];
  const bot = ETH[1];
  const t1 = top[0], t2 = top[top.length - 1], s1 = Math.sign(t1 * bot[0]), s2 = Math.sign(t2 * bot[1]);
  return { top, bot, ok: s1 === s2, flip: s1 < 0 && s2 < 0 };
}

/* ---------- orbital clouds ---------- */
function cloud(psi, box, n = 5200, gamma = 1.4, extra = []) {   // rejection sampling of |ψ|^γ; returns {pos, col}
  const [x0, x1, y0, y1, z0, z1] = box; let mx = 0; const G = 40;   // maximum: grid scan plus given points (nuclei)
  for (let i = 0; i <= G; i++) for (let j = 0; j <= G; j++) for (let k = 0; k <= G; k++) { const v = Math.abs(psi(x0 + (x1 - x0) * i / G, y0 + (y1 - y0) * j / G, z0 + (z1 - z0) * k / G)); if (v > mx) mx = v; }
  extra.forEach(([x, y, z]) => { const v = Math.abs(psi(x, y, z)); if (v > mx) mx = v; });
  mx = Math.pow(mx, gamma) * 1.05;
  const pos = [], col = []; let tries = 0;
  while (pos.length < 3 * n && tries < 3000000) {
    tries++; const x = x0 + (x1 - x0) * Math.random(), y = y0 + (y1 - y0) * Math.random(), z = z0 + (z1 - z0) * Math.random(), v = psi(x, y, z);
    if (Math.random() * mx < Math.pow(Math.abs(v), gamma)) { pos.push(x, y, z); if (v >= 0) col.push(0.18, 0.43, 0.75); else col.push(0.8, 0.22, 0.18); }
  }
  return { pos, col };
}
const A0 = 0.529;
const s1 = (Z, x, y, z) => Math.exp(-Z * Math.hypot(x, y, z) / A0);
const s2 = (x, y, z) => { const r = Math.hypot(x, y, z); return (1 - r / 0.9) * Math.exp(-r / 0.45); };
const p2 = (u, x, y, z) => u * Math.exp(-Math.hypot(x, y, z) / 0.42);
export function psiDiat(orb, R) {
  const a = -R / 2, b = R / 2;
  switch (orb) {
    case 's': return (x, y, z) => s2(x - a, y, z) + s2(x - b, y, z);
    case 'ss': return (x, y, z) => s2(x - a, y, z) - s2(x - b, y, z);
    case 'sp': return (x, y, z) => p2(x - a, x - a, y, z) - p2(x - b, x - b, y, z);
    case 'sps': return (x, y, z) => p2(x - a, x - a, y, z) + p2(x - b, x - b, y, z);
    case 'p': return (x, y, z) => p2(y, x - a, y, z) + p2(y, x - b, y, z);
    default: return (x, y, z) => p2(y, x - a, y, z) - p2(y, x - b, y, z);
  }
}

function makeFlat(init) {
  const st = Object.assign({ mode: 'h2', mol: 'h2', R: 2.0, orb: 'bond', q: 0, view: 'orb', ring: 'bz', k: 1, rxn: '42', cond: 'th', d: 1, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const MOLS = { h2: ['h2p', 'h2', 'he2p', 'he2'], diat: ['b2', 'c2', 'n2', 'o2', 'f2', 'ne2'] };
  const molName = m => (H2[m] || DIAT[m]).nm;
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const seg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(v => ({ value: v, label: () => lab(v) })), onChange: guard(k, v => { st[k] = v; }) });
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    ctl.mol = seg('mol', [...MOLS.h2, ...MOLS.diat], v => molName(v));
    ctl.R = sl('R', 0.3, 3, 0.02, v => N(v * 100, 0) + ' pm');
    ctl.orb = seg('orb', ['bond', 'anti', ...ORBS], v => v === 'bond' || v === 'anti' ? T(STR[v]) : ORBNM[v]);
    ctl.q = sl('q', -2, 1, 1, v => v === 0 ? '0' : (v > 0 ? '+' : '−') + Math.abs(v));
    ctl.view = seg('view', ['orb', 'mag'], v => T(STR.viewO[v]));
    ctl.ring = seg('ring', ['cb', 'bz', 'ht'], v => T(STR.ringO[v]));
    ctl.k = sl('k', 1, 6, 1, v => String(v));
    ctl.rxn = seg('rxn', ['42', '22'], v => T(STR.rxnO[v]));
    ctl.cond = seg('cond', ['th', 'ph'], v => T(STR.condO[v]));
    ctl.d = sl('d', 0, 1, 0.1, v => v === 0 ? T(STR.near) : v === 1 ? T(STR.far) : N(v, 1));
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => {
    const M = st.mode;
    if (M === 'h2') return ['mol', 'R', 'orb'];
    if (M === 'diat') return ['mol', ...(st.mol === 'o2' ? ['q'] : []), 'view', ...(st.view === 'orb' ? ['orb'] : [])];
    if (M === 'huck') return ['ring', 'k'];
    return ['rxn', 'cond', 'd'];
  };
  function opts() {   // only the options of this mode in the shared selectors
    const show = (c, ok) => c.el.querySelectorAll('button').forEach(b => { b.style.display = ok(b) ? '' : 'none'; });
    const molOk = MOLS[st.mode] || [], all = [...MOLS.h2, ...MOLS.diat];
    ctl.mol.el.querySelectorAll('button').forEach((b, i) => { b.style.display = molOk.includes(all[i]) ? '' : 'none'; });
    const orbAll = ['bond', 'anti', ...ORBS], orbOk = st.mode === 'h2' ? ['bond', 'anti'] : ORBS;
    ctl.orb.el.querySelectorAll('button').forEach((b, i) => { b.style.display = orbOk.includes(orbAll[i]) ? '' : 'none'; });
    void show;
  }
  const kMax = () => st.ring === 'cb' ? 4 : 6;
  function update() {
    const M = st.mode, vis = visible();
    if (M === 'h2' && !MOLS.h2.includes(st.mol)) st.mol = 'h2';
    if (M === 'diat' && !MOLS.diat.includes(st.mol)) st.mol = 'o2';
    if (M === 'h2' && !['bond', 'anti'].includes(st.orb)) st.orb = 'bond';
    if (M === 'diat' && !ORBS.includes(st.orb)) st.orb = 'ps';
    if (M === 'diat' && st.mol !== 'o2') st.q = 0;
    if (st.k > kMax()) st.k = kMax();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = vis.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); ctl[k].relabel(); });
    opts();
    let ro = '';
    if (M === 'h2') {
      const H = H2[st.mol], b = boH(st.mol);
      see('o:' + st.orb);
      if (!st.hide) { see('h:' + st.mol); if (H.Re && Math.abs(st.R - H.Re) <= 0.03) see('min:' + st.mol); if (st.R >= 2.5) see('far:' + st.mol); }
      ro = T(STR.roH).replace('{m}', H.nm).replace('{e}', H.e).replace('{b}', N(b, b % 1 ? 1 : 0)).replace('{s}', H.Re ? T(STR.stable).replace('{r}', N(H.Re * 100, 0)).replace('{d}', N(H.De, 2)) : T(STR.unst));
    } else if (M === 'diat') {
      const f = fill(st.mol, st.q), D = DIAT[st.mol], nm = st.mol === 'o2' ? O2ION[st.q].nm : D.nm, len = st.mol === 'o2' ? O2ION[st.q].l : D.l;
      see('o:' + st.mol + ':' + st.orb);
      if (!st.hide) { see(`d:${st.mol}:${st.q}`); if (f.unp > 0) see(`para:${st.mol}:${st.q}`); if (st.view === 'mag' && st.q === 0 && (st.mol === 'n2' || st.mol === 'o2')) see('mag:' + st.mol); }
      if (f.bo <= 0) ro = T(STR.noMol).replace('{m}', nm);
      else ro = T(STR.roD).replace('{m}', nm).replace('{b}', N(f.bo, f.bo % 1 ? 1 : 0)).replace('{u}', f.unp).replace('{p}', T(f.unp ? STR.para : STR.dia)).replace('{l}', len) + (st.q === 0 && D.E ? T(STR.roDE).replace('{e}', D.E) : '');
      if (st.view === 'mag' && !(st.q === 0 && (st.mol === 'n2' || st.mol === 'o2'))) ro = T(STR.magNo);
      else if (st.view === 'mag') ro = nm + ': ' + T(f.unp ? STR.magHeld : STR.magFall) + ' (' + T(f.unp ? STR.para : STR.dia) + ')';
    } else if (M === 'huck') {
      const Ms = huckel(st.ring), m = Ms[st.k - 1], occ = huckOcc(st.ring).occ[st.k - 1];
      if (!st.hide) { see(`k:${st.ring}:${st.k}`); see('ring:' + st.ring); }
      const ax = Math.abs(m.x), x = ax < 1e-9 ? '' : (m.x > 0 ? '+ ' : '− ') + (Math.abs(ax - 1) < 1e-9 ? '' : N(ax, Math.abs(ax - Math.round(ax)) < 1e-9 ? 0 : 3)) + 'β';
      ro = T(STR.roK).replace('{m}', T(STR.ringO[st.ring])).replace('{k}', st.k).replace('{x}', x).replace('{n}', m.nodes).replace('{o}', T(occ === 2 ? STR.occ2 : occ === 1 ? STR.occ1 : STR.occ0));
    } else {
      const F = fmo(st.rxn, st.cond);
      see(`f:${st.rxn}:${st.cond}`);
      if (st.d === 0 && !st.hide) see(`r:${st.rxn}:${st.cond}:${F.ok ? 'ok' : 'no'}`);
      ro = T(STR.roF).replace('{r}', T(STR.rxnO[st.rxn])).replace('{c}', T(STR.condO[st.cond])).replace('{v}', T(F.ok ? STR.ok : STR.no)) + (st.d === 0 ? ' · ' + T(F.ok ? STR.formed : STR.noRx) : '');
    }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  /* ---------- diagrams ---------- */
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), M = st.mode;
    const lev = (x, y, w, bold) => s.el('line', { x1: x - w / 2, y1: y, x2: x + w / 2, y2: y, style: `stroke:var(--ink);stroke-width:${bold ? 2 : 1.3}` });
    const el2 = (x, y, n) => { if (n >= 1) s.txt(x, y - 2, n === 2 ? '↑↓' : '↑', 10, 'middle', '#2f6fae', 700); };
    const dash = (x1, y1, x2, y2) => s.el('line', { x1, y1, x2, y2, style: 'stroke:var(--muted);stroke-width:0.8;stroke-dasharray:2 2' });
    if (M === 'h2') {
      const H = H2[st.mol], eb = Math.min(2, H.e), ea = Math.max(0, H.e - 2);
      s.txt(10, 12, T(STR.Eaxis) + ' ↑', 9, 'start', 'var(--muted)', 600);
      const yA = 95, yB = 130, yS = 60, xL = 25, xR = 125, xM = 75;
      lev(xL, yA, 24); lev(xR, yA, 24); lev(xM, yB, 28, true); lev(xM, yS, 28, true);
      dash(xL + 12, yA, xM - 14, yB); dash(xR - 12, yA, xM + 14, yB); dash(xL + 12, yA, xM - 14, yS); dash(xR - 12, yA, xM + 14, yS);
      s.txt(xL, yA + 13, '1s', 9, 'middle', 'var(--muted)', 600); s.txt(xR, yA + 13, '1s', 9, 'middle', 'var(--muted)', 600);
      s.txt(xM, yB + 13, 'σ1s', 9, 'middle', 'var(--ink)', 700); s.txt(xM, yS + 13, 'σ*1s', 9, 'middle', 'var(--ink)', 700);
      if (!st.hide) { el2(xM, yB, eb); el2(xM, yS, ea); const fa = Math.ceil(H.e / 2), fb = Math.floor(H.e / 2); el2(xL, yA, fa); el2(xR, yA, fb); s.txt(xM, 180, 'BO = ' + N(boH(st.mol), boH(st.mol) % 1 ? 1 : 0), 10, 'middle', '#b4521f', 700); }
      // E(R) curve
      const X0 = 160, X1 = 292, Y0 = 20, Y1 = 160, Emin = -5, Emax = 3, px = R => X0 + (X1 - X0) * (R - 0.3) / 2.7, py = E => Y0 + (Y1 - Y0) * (Emax - E) / (Emax - Emin);
      s.txt(X0, 12, T(STR.curve), 9, 'start', 'var(--muted)', 600);
      s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y1, style: 'stroke:var(--muted)' }); s.el('line', { x1: X0, y1: py(0), x2: X1, y2: py(0), style: 'stroke:var(--muted)' });
      s.txt(X1, py(0) - 4, 'R', 9, 'end', 'var(--muted)', 600); s.txt(X0 - 3, py(0) + 3, '0', 8, 'end', 'var(--muted)', 600);
      [1, 2, 3].forEach(r => { s.el('line', { x1: px(r), y1: py(0) - 2, x2: px(r), y2: py(0) + 2, style: 'stroke:var(--muted)' }); s.txt(px(r), py(0) + 11, N(r * 100, 0), 7.5, 'middle', 'var(--muted)', 600); });
      if (!st.hide) {
        let d = ''; for (let R = 0.3; R <= 3.0001; R += 0.02) { const E = Math.max(Emin, Math.min(Emax, EH(st.mol, R))); d += (d ? 'L' : 'M') + px(R).toFixed(1) + ',' + py(E).toFixed(1); }
        s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:1.8' });
        const E = EH(st.mol, st.R); if (E <= Emax) s.el('circle', { cx: px(st.R), cy: py(Math.max(Emin, E)), r: 3.2, style: 'fill:#c0392b' });
        if (H.Re) { dash(px(H.Re), py(-H.De), px(H.Re), py(0)); s.txt(px(H.Re) + 3, py(-H.De) + 11, 'Rₑ', 8.5, 'start', 'var(--muted)', 700); }
      } else s.txt((X0 + X1) / 2, 95, '?', 18, 'middle', 'var(--muted)', 700);
    } else if (M === 'diat') {
      const f = fill(st.mol, st.q), Z = DIAT[st.mol].Z, ordr = order(Z);
      const Y = { s: 160, ss: 135 }, base = { s: 160, ss: 135 };
      const up = ordr.filter(o => !Y[o]); const ys = [105, 85, 60, 35]; up.forEach((o, i) => { Y[o] = ys[i]; }); void base;
      s.txt(8, 12, T(STR.Eaxis) + ' ↑', 9, 'start', 'var(--muted)', 600);
      const xL = 30, xR = 230, xM = 130;
      // atomic levels
      lev(xL, 150, 22); lev(xR, 150, 22); [-1, 0, 1].forEach(i => { lev(xL + i * 13 - 0, 78, 10); lev(xR + i * 13, 78, 10); });
      s.txt(xL, 163, '2s', 8.5, 'middle', 'var(--muted)', 600); s.txt(xR, 163, '2s', 8.5, 'middle', 'var(--muted)', 600); s.txt(xL, 71, '2p', 8.5, 'middle', 'var(--muted)', 600); s.txt(xR, 71, '2p', 8.5, 'middle', 'var(--muted)', 600);
      ORBS.forEach(o => {
        const y = Y[o], g = DEG[o];
        const xs = g === 2 ? [xM - 13, xM + 13] : [xM];
        xs.forEach((x, i) => { lev(x, y, g === 2 ? 20 : 26, o === st.orb); if (!st.hide) el2(x, y, f.occ[o][i]); });
        dash(xL + 18, o === 's' || o === 'ss' ? 150 : 78, xM - (g === 2 ? 24 : 14), y); dash(xR - 18, o === 's' || o === 'ss' ? 150 : 78, xM + (g === 2 ? 24 : 14), y);
      });
      ORBS.forEach(o => { const tl = s.txt(xM + 34, Y[o] + 3, ORBNM[o], 8.5, 'start', o === st.orb ? '#b4521f' : 'var(--ink)', 700); tl.style.paintOrder = 'stroke'; tl.style.stroke = 'var(--surface)'; tl.style.strokeWidth = '4px'; });
      if (!st.hide) {
        const nm = st.mol === 'o2' ? O2ION[st.q].nm : DIAT[st.mol].nm;
        s.txt(292, 98, nm, 11, 'end', 'var(--ink)', 700);
        s.txt(292, 115, 'BO = ' + N(f.bo, f.bo % 1 ? 1 : 0), 10, 'end', '#b4521f', 700);
        s.txt(292, 131, T(f.unp ? STR.para : STR.dia), 9, 'end', f.unp ? '#b4521f' : 'var(--muted)', 700);
      }
    } else if (M === 'huck') {
      const Ms = huckel(st.ring), H = huckOcc(st.ring), n = st.ring === 'cb' ? 4 : 6, py = x => 95 + 32 * x;   // β < 0: larger x = lower energy = further down
      s.txt(8, 12, T(STR.Eaxis) + ' ↑', 9, 'start', 'var(--muted)', 600);
      s.el('line', { x1: 20, y1: py(0), x2: 150, y2: py(0), style: 'stroke:var(--muted);stroke-dasharray:3 3' }); s.txt(152, py(0) + 3, 'α', 9, 'start', 'var(--muted)', 700);
      if (st.ring !== 'ht') { const cx = 80, r = 64; s.el('circle', { cx, cy: py(0), r, style: 'fill:none;stroke:var(--muted);stroke-width:0.8' });
        const pts = []; for (let j = 0; j < n; j++) { const a = Math.PI / 2 + 2 * Math.PI * j / n; pts.push([cx + r * Math.cos(a), py(0) + r * Math.sin(a)]); }
        s.el('polygon', { points: pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' '), style: 'fill:none;stroke:var(--muted);stroke-width:0.8' }); }
      // levels (degenerate pairs side by side)
      const groups = []; Ms.forEach((m, i) => { const g = groups.find(G => Math.abs(G.x - m.x) < 1e-9); if (g) g.i.push(i); else groups.push({ x: m.x, i: [i] }); });
      groups.forEach(G => { const xs = G.i.length === 2 ? [62, 98] : [80]; G.i.forEach((i, t) => { lev(xs[t], py(G.x), 22, i === st.k - 1); if (!st.hide) el2(xs[t], py(G.x), H.occ[i]); if (i === st.k - 1) s.el('circle', { cx: xs[t] - 15, cy: py(G.x), r: 2.5, style: 'fill:#b4521f' }); }); });
      [2, 1, -1, -2].forEach(x => s.txt(18, py(x) + 3, (x > 0 ? '+' : '−') + Math.abs(x) + 'β', 7.5, 'end', 'var(--muted)', 600));
      if (!st.hide) {
        const f = v => N(v, Math.abs(v - Math.round(v)) < 1e-6 ? 0 : 2), ne = st.ring === 'cb' ? 4 : 6;
        s.txt(292, 60, T(STR.piTot).replace('{a}', ne).replace('{b}', f(H.E)), 9.5, 'end', 'var(--ink)', 700);
        s.txt(292, 78, T(STR.iso).replace('{a}', ne).replace('{b}', f(H.Eiso)), 9, 'end', 'var(--muted)', 600);
        s.txt(292, 98, (Math.abs(H.deloc) < 1e-6 ? T(STR.deloc).replace('{d}β', '0') : T(STR.deloc).replace('{d}', f(H.deloc))), 10, 'end', '#b4521f', 700);
      }
      s.txt(292, 175, 'β < 0', 8.5, 'end', 'var(--muted)', 600);
    } else {
      const F = fmo(st.rxn, st.cond), top42 = st.rxn === '42', ex = st.cond === 'ph';
      const py = x => 95 + 28 * x;   // β < 0
      s.txt(8, 12, T(STR.Eaxis) + ' ↑', 9, 'start', 'var(--muted)', 600);
      const tx = top42 ? BUTX : ETHX, xT = 60, xB = 200;
      const tocc = tx.map((x, i) => { const nE = top42 ? 4 : 2, hom = nE / 2 - 1; if (!ex) return i <= hom ? 2 : 0; return i < hom ? 2 : i === hom || i === hom + 1 ? 1 : 0; });
      tx.forEach((x, i) => { lev(xT, py(x), 26, false); if (!st.hide) el2(xT, py(x), tocc[i]); });
      ETHX.forEach((x, i) => { lev(xB, py(x), 26, false); if (!st.hide) el2(xB, py(x), i === 0 ? 2 : 0); });
      s.txt(xT, 178, T(top42 ? STR.diene : STR.ethene) + (ex ? ' (' + T(STR.excited) + ')' : ''), 9, 'middle', 'var(--ink)', 700);
      s.txt(xB, 178, T(STR.ethene), 9, 'middle', 'var(--ink)', 700);
      const hi = top42 ? (ex ? 2 : 1) : (ex ? 1 : 0);
      s.txt(xT - 17, py(tx[hi]) + 3, T(ex ? STR.somo : STR.homo), 8, 'end', '#b4521f', 700);
      s.txt(xB + 17, py(-1) + 3, T(STR.lumo), 8, 'start', '#b4521f', 700);
      s.el('line', { x1: xT + 15, y1: py(tx[hi]), x2: xB - 15, y2: py(-1), style: 'stroke:#b4521f;stroke-width:1.3;stroke-dasharray:4 3' });
      if (!st.hide) s.txt(150, 30, F.ok ? '✓ ' + T(L3('erlaubt', '允许', 'allowed')) : '✗ ' + T(L3('verboten', '禁阻', 'forbidden')), 12, 'middle', F.ok ? '#2a9d5b' : '#c0392b', 700);
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'mol', 'R', 'orb', 'q', 'view', 'ring', 'k', 'rxn', 'cond', 'd'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

const CAM = { h2: [V(0.2, 1.05, 2.3), V(0, 0.6, 0)], diat: [V(0.2, 1.05, 2.3), V(0, 0.6, 0)], mag: [V(0.12, 1.0, 2.1), V(0, 0.6, 0)], huck: [V(0, 1.75, 1.9), V(0, 0.5, 0)], da: [V(0.7, 1.35, 2.3), V(0, 0.85, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.h2[0], target: CAM.h2[1], fov: 34, minDistance: 0.8, maxDistance: 6, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  let S = 0.3;   // scene units per Å (0.45 for the orbital clouds)
  const sph = new THREE.SphereGeometry(1, 20, 14), cylG = new THREE.CylinderGeometry(1, 1, 1, 12);
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const nucM = mat(0x333333), cM = mat(0x505050), hM = mat(0xf2f2f2), bM = mat(0xb8bcc2), gM = mat(0x2a9d5b);
  const lobeP = new THREE.MeshStandardMaterial({ color: 0x2f6fae, transparent: true, opacity: 0.6, roughness: 0.4 }), lobeN = new THREE.MeshStandardMaterial({ color: 0xc0392b, transparent: true, opacity: 0.6, roughness: 0.4 }), lobeG = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, transparent: true, opacity: 0.5, roughness: 0.4 });
  const root = new THREE.Group(); scene.add(root);
  const lab1 = bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) }), lab2 = bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) });
  const ball = (p, r, m, g = root) => { const b = new THREE.Mesh(sph, m); b.position.copy(p); b.scale.setScalar(r); g.add(b); return b; };
  const stick = (A, B, r, m, g = root) => { const d = B.clone().sub(A), c = new THREE.Mesh(cylG, m); c.position.copy(A).add(B).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(V(0, 1, 0), d.clone().normalize()); c.scale.set(r, d.length(), r); g.add(c); return c; };
  const lobe = (p, dir, size, m, g = root) => { const b = new THREE.Mesh(sph, m); b.scale.set(size * 0.55, size, size * 0.55); b.position.copy(p).addScaledVector(dir, size); b.quaternion.setFromUnitVectors(V(0, 1, 0), dir); g.add(b); return b; };
  let key = '', mode0 = '';
  function points(c, pos0) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(c.pos.map((v, i) => v * S + [pos0.x, pos0.y, pos0.z][i % 3]), 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c.col, 3));
    return new THREE.Points(g, new THREE.PointsMaterial({ size: 0.016, vertexColors: true, transparent: true, opacity: 0.75, depthWrite: false }));
  }
  function slice(psi, xr, yr, pos0) {   // the plane z = 0 through the axis, coloured by sign, intensity ∝ |ψ|²
    const W = 160, Hh = Math.round(W * yr / xr), cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
    const cx = cv.getContext('2d'), img = cx.createImageData(W, Hh), vals = []; let mx = 0;
    for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const v = psi(-xr + 2 * xr * (i + 0.5) / W, yr - 2 * yr * (j + 0.5) / Hh, 0); vals.push(v); mx = Math.max(mx, Math.abs(v)); }
    vals.forEach((v, n) => { const a = Math.min(1, (v / mx) ** 2 * 1.6), o = n * 4; if (v >= 0) { img.data[o] = 47; img.data[o + 1] = 111; img.data[o + 2] = 174; } else { img.data[o] = 192; img.data[o + 1] = 57; img.data[o + 2] = 43; } img.data[o + 3] = Math.round(235 * a ** 0.7); });
    cx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * xr * S, 2 * yr * S), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false }));
    m.position.copy(pos0); return m;
  }
  function build(st) {
    root.clear(); lab1.show(false); lab2.show(false); bench.table.visible = !(st.mode === 'h2' || st.mode === 'diat' && st.view === 'orb'); S = st.mode === 'huck' ? 0.3 : st.mode === 'da' ? 0.5 : 0.42;
    const C0 = V(0, 0.6, 0);
    if (st.mode === 'h2') {
      const H = H2[st.mol], R = st.R, Z = H.Z, sg = st.orb === 'bond' ? 1 : -1;
      const psi = (x, y, z) => s1(Z, x + R / 2, y, z) + sg * s1(Z, x - R / 2, y, z);
      const ext = 1.6 / Z + 0.4;
      root.add(slice(psi, R / 2 + ext, ext, C0)); root.add(points(cloud(psi, [-R / 2 - ext, R / 2 + ext, -ext, ext, -ext, ext], 3500, 2, [[-R / 2, 0, 0], [R / 2, 0, 0], [0, 0, 0]]), C0));
      [-1, 1].forEach(sx => ball(C0.clone().add(V(sx * R / 2 * S, 0, 0)), 0.022, nucM));
      lab1.retarget(C0.clone().add(V(-R / 2 * S, 0.0, 0))); lab1.text = Z > 1 ? 'He' : 'H'; lab1.show(true);
      lab2.retarget(C0.clone().add(V(R / 2 * S, 0.0, 0))); lab2.text = Z > 1 ? 'He' : 'H'; lab2.show(true);
    } else if (st.mode === 'diat') {
      const D = DIAT[st.mol], len = (st.mol === 'o2' ? O2ION[st.q].l : D.l || 300) / 100;
      if (st.view === 'orb') {
        const ext = 1.5;
        root.add(slice(psiDiat(st.orb, len), len / 2 + ext, ext, C0)); root.add(points(cloud(psiDiat(st.orb, len), [-len / 2 - ext, len / 2 + ext, -ext, ext, -ext, ext], 3500, 2, [[-len / 2, 0, 0], [len / 2, 0, 0], [0, 0, 0]]), C0));
        [-1, 1].forEach(sx => ball(C0.clone().add(V(sx * len / 2 * S, 0, 0)), 0.03, nucM));
        const sym = D.nm.replace(/[₂⁺⁻²]/g, '');
        lab1.retarget(C0.clone().add(V(-len / 2 * S, 0, 0))); lab1.text = sym; lab1.show(true); lab2.retarget(C0.clone().add(V(len / 2 * S, 0, 0))); lab2.text = sym; lab2.show(true);
      } else {
        // magnet: two pole pieces, a Dewar flask above, a stream of liquid, a dish below
        const mM = mat(0x7a7f87), redM = mat(0xb03a2e);
        const ok = st.q === 0 && (st.mol === 'n2' || st.mol === 'o2'), para = ok && fill(st.mol, 0).unp > 0;
        [-1, 1].forEach(sx => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.22), sx < 0 ? redM : mM); p.position.set(sx * 0.2, 0.55, 0); root.add(p); });
        const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.06), mM); yoke.position.set(0, 0.55, -0.14); root.add(yoke);   // back plate closes the magnetic circuit
        [-1, 1].forEach(sx => { const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.44, 0.2), mM); post.position.set(sx * 0.29, 0.22, 0); root.add(post); });
        const lM = new THREE.MeshStandardMaterial({ color: st.mol === 'o2' ? 0x6fa8dc : 0xe6eef5, transparent: true, opacity: 0.85, roughness: 0.2 });
        const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.14, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xc9d3dc, side: THREE.DoubleSide, metalness: 0.4, roughness: 0.3 })); cup.position.set(0.02, 1.02, 0); cup.rotation.z = 0.5; root.add(cup);
        const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.04, 24), new THREE.MeshStandardMaterial({ color: 0xdfe4ea, roughness: 0.4 })); dish.position.set(0, 0.02, 0.0); root.add(dish);
        if (ok && !st.hide) {
          if (para) { stick(V(0, 0.97, 0), V(0, 0.6, 0), 0.012, lM); const blob = new THREE.Mesh(sph, lM); blob.scale.set(0.07, 0.055, 0.06); blob.position.set(0, 0.56, 0); root.add(blob); }
          else { stick(V(0, 0.97, 0), V(0, 0.04, 0), 0.012, lM); const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.01, 24), lM); pool.position.set(0, 0.045, 0); root.add(pool); }
          lab1.retarget(V(0.08, 1.05, 0)); lab1.text = T(L3('flüssiges ', '液态 ', 'liquid ')) + DIAT[st.mol].nm; lab1.show(true);
        }
        lab2.retarget(V(-0.19, 0.67, 0)); lab2.text = 'N'; lab2.show(true);
      }
    } else if (st.mode === 'huck') {
      const Ms = huckel(st.ring), m = Ms[st.k - 1], n = m.c.length, C1 = V(0, 0.45, 0);
      const pos = []; if (st.ring === 'ht') { for (let j = 0; j < n; j++) pos.push(V((j - 2.5) * 1.25, 0, (j % 2 ? 0.36 : -0.36))); }
      else { const r = st.ring === 'cb' ? 1.0 : 1.39; for (let j = 0; j < n; j++) { const a = 2 * Math.PI * j / n + (st.ring === 'cb' ? Math.PI / 4 : 0); pos.push(V(r * Math.cos(a), 0, -r * Math.sin(a))); } }
      const P = pos.map(p => p.clone().multiplyScalar(S).add(C1));
      P.forEach((p, j) => { ball(p, 0.035, cM); const nx = st.ring === 'ht' ? (j === 0 || j === n - 1 ? V((j === 0 ? -1 : 1), 0, 0) : V(0, 0, j % 2 ? 1 : -1)) : pos[j].clone().normalize(); const hp = p.clone().addScaledVector(nx, 1.08 * S); ball(hp, 0.022, hM); stick(p, hp, 0.008, bM); });
      for (let j = 0; j < n - (st.ring === 'ht' ? 1 : 0); j++) stick(P[j], P[(j + 1) % n], 0.012, bM);
      const mx = Math.max(...m.c.map(Math.abs));
      m.c.forEach((c, j) => { if (Math.abs(c) < 1e-6) return; const sz = 0.16 * Math.abs(c) / mx + 0.0; const up = st.hide ? lobeG : (c > 0 ? lobeP : lobeN), dn = st.hide ? lobeG : (c > 0 ? lobeN : lobeP); lobe(P[j], V(0, 1, 0), sz * 0.75, up); lobe(P[j], V(0, -1, 0), sz * 0.75, dn); });
      if (!st.hide && st.ring !== 'ht' && m.nodes > 0) {
        // nodal planes through the ring axis, where the coefficient pattern changes sign
        const pm = new THREE.MeshBasicMaterial({ color: 0x7b3fe0, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false });
        const k = m.nodes, off = st.ring === 'cb' ? Math.PI / 4 : 0;
        for (let t = 0; t < k; t++) { const a = (m.ph ? 0 : Math.PI / 2) / k + t * Math.PI / k + off; const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.5), pm); pl.position.copy(C1); pl.rotation.y = a; root.add(pl); }
      }
    } else {
      const F = fmo(st.rxn, st.cond), gap = 0.12 + 0.42 * st.d, yB = 0.6, yT = yB + gap;
      const top = st.rxn === '42' ? [V(-1.40, 0, 0.58), V(-0.73, 0, -0.58), V(0.73, 0, -0.58), V(1.40, 0, 0.58)] : [V(-0.67, 0, 0.3), V(0.67, 0, 0.3)];
      const bot = [V(-0.67, 0, 0.3), V(0.67, 0, 0.3)];
      const PT = top.map(p => p.clone().multiplyScalar(S).add(V(0, yT, 0))), PB = bot.map(p => p.clone().multiplyScalar(S).add(V(0, yB, 0)));
      [PT, PB].forEach((P, w) => { P.forEach(p => ball(p, 0.03, cM)); for (let j = 0; j < P.length - 1; j++) stick(P[j], P[j + 1], 0.01, bM); });
      const formed = st.d === 0 && F.ok && !st.hide;
      const sg = F.flip ? -1 : 1;
      F.top.forEach((c, j) => { const sz = 0.075 * Math.abs(c) / 0.602 * (st.rxn === '42' ? 1 : 0.602 / 0.707); const m1 = st.hide ? lobeG : (c > 0 ? lobeP : lobeN), m2 = st.hide ? lobeG : (c > 0 ? lobeN : lobeP); if (!formed || (j > 0 && j < F.top.length - 1)) { lobe(PT[j], V(0, 1, 0), sz, m1); lobe(PT[j], V(0, -1, 0), sz, m2); } });
      F.bot.forEach((c0, j) => { const c = c0 * sg, sz = 0.075 * 0.85; const m1 = st.hide ? lobeG : (c > 0 ? lobeP : lobeN), m2 = st.hide ? lobeG : (c > 0 ? lobeN : lobeP); if (!formed) { lobe(PB[j], V(0, -1, 0), sz, m1); lobe(PB[j], V(0, 1, 0), sz, m2); } });
      // NB: facing lobes: lower lobe of the top atom has sign −c_top; upper lobe of the bottom atom has sign −c_bot·sg … drawn so that
      // matching colours mean bonding overlap (the bottom phase is flipped when both ends mismatch).
      const ends = [[PT[0], PB[0]], [PT[PT.length - 1], PB[1]]];
      if (formed) ends.forEach(([a, b]) => stick(a, b, 0.012, gM));
      else if (st.d === 0 && !st.hide) { const xM = new THREE.MeshBasicMaterial({ color: 0xc0392b }); const bad = Math.sign(F.top[F.top.length - 1] * F.bot[1] * sg) !== Math.sign(F.top[0] * F.bot[0] * sg) ? (Math.sign(F.top[0] * F.bot[0] * sg) < 0 ? 0 : 1) : -1;
        if (bad >= 0) { const [a, b] = ends[bad], mid = a.clone().add(b).multiplyScalar(0.5); [1, -1].forEach(t => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.012), xM); c.position.copy(mid).add(V(0, 0, 0.12)); c.rotation.z = t * Math.PI / 4; root.add(c); }); } }
      lab1.retarget(PT[PT.length - 1].clone().add(V(0.12, 0, 0))); lab1.text = T(st.rxn === '42' ? STR.diene : STR.ethene) + (st.cond === 'ph' ? '*' : ''); lab1.show(true);
      lab2.retarget(PB[1].clone().add(V(0.12, 0, 0))); lab2.text = T(STR.ethene); lab2.show(true);
    }
  }
  bench.onFrame(() => {
    const st = flat.state, cm = st.mode === 'diat' && st.view === 'mag' ? 'mag' : st.mode;
    if (cm !== mode0) { mode0 = cm; camera.position.copy(CAM[cm][0]); controls.target.copy(CAM[cm][1]); controls.update(); }
    const k = JSON.stringify([st.mode, st.mol, st.R, st.orb, st.q, st.view, st.ring, st.k, st.rxn, st.cond, st.d, st.hide, I18N.lang]);
    if (k !== key) { key = k; build(st); }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.mo3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
