/* Organische Chemie – Aminosäuren und Proteine / 氨基酸与蛋白质 / amino acids and proteins (ES module).
   view 'aa'   : one amino acid (glycine, alanine, serine), neutral form H₂N–CHR–COOH or zwitterion H₃N⁺–CHR–COO⁻.
   view 'pep'  : glycine + alanine → glycyl-alanine + water (condensation; animation p 0 → 1 with orgkit.blend; the OH of
                 the first carboxyl group and one H of the second amino group form the water). Peptide group marked.
   view 'chain': a chain of 10 residues built from bond lengths, bond angles and torsion angles (NeRF):
                 N–Cα 1.458, Cα–C 1.525, C–N 1.329, C=O 1.231 Å; N–Cα–C 111.2°, Cα–C–N 116.2°, C–N–Cα 121.7°, ω = 180°.
                 fold 'stretch' φ = ψ = 180° (fully extended), 'helix' φ = −57°, ψ = −47° (α-helix, 3.6 residues per turn);
                 C=O···H–N hydrogen bonds (O···H < 2.4 Å) drawn as dots. Side chains as Cβ (L configuration) with a violet glow.
   apply(cfg) keys: view, aa, zw, linked (bool, no animation), fold, reset, locked (any of 'view', 'aa', 'zw', 'link', 'fold')
   seen: 'aa:<a>', 'zw:<a>', 'link', 'fold:<f>', 'view:<v>'
   Registers window.Sims.pep3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, grow, blend, tetraFrom } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const AA = {
  gly: { n: L3('Glycin (Gly)', '甘氨酸（Gly）', 'glycine (Gly)'), r: 'H' },
  ala: { n: L3('Alanin (Ala)', '丙氨酸（Ala）', 'alanine (Ala)'), r: 'CH₃' },
  ser: { n: L3('Serin (Ser)', '丝氨酸（Ser）', 'serine (Ser)'), r: 'CH₂OH' }
};
const STR = {
  view: L3('Ansicht', '视图', 'View'),
  aa: L3('Aminosäure', '氨基酸', 'amino acid'), pep: L3('Peptidbindung', '肽键', 'peptide bond'), chain: L3('Proteinkette', '蛋白质链', 'protein chain'),
  aaL: L3('Aminosäure', '氨基酸', 'Amino acid'),
  zw: L3('als Zwitterion (wie im Kristall und in Wasser)', '两性离子形式（晶体中和水中）', 'as zwitterion (as in the crystal and in water)'),
  link: L3('Verknüpfen', '连接', 'Link'), unlink: L3('Trennen', '分开', 'Separate'),
  fold: L3('Faltung', '折叠方式', 'Folding'),
  stretch: L3('gestreckt', '伸展', 'stretched'), helix: L3('α-Helix', 'α-螺旋', 'α-helix'),
  amino: L3('Aminogruppe', '氨基', 'amino group'), carboxyl: L3('Carboxylgruppe', '羧基', 'carboxyl group'), side: L3('Seitenkette R', '侧链 R', 'side chain R'),
  pepG: L3('Peptidgruppe', '肽基', 'peptide group'), water: L3('Wasser', '水', 'water'),
  hb: L3('H-Brücken C=O···H–N', 'C=O···H–N 氢键', 'H bonds C=O···H–N'),
  roAA: L3('{n} · Seitenkette R = {r}', '{n} · 侧链 R = {r}', '{n} · side chain R = {r}'),
  roZ: L3(' · Zwitterion: das Proton der COOH-Gruppe sitzt an der NH₂-Gruppe', ' · 两性离子：COOH 基团的质子转移到了 NH₂ 基团上', ' · zwitterion: the proton of the COOH group sits on the NH₂ group'),
  roP0: L3('Glycin und Alanin · noch nicht verknüpft', '甘氨酸和丙氨酸 · 尚未连接', 'glycine and alanine · not linked yet'),
  roP1: L3('Glycyl-Alanin (Gly-Ala) + Wasser · Peptidbindung –CO–NH–', '甘氨酰丙氨酸（Gly-Ala）+ 水 · 肽键 –CO–NH–', 'glycyl-alanine (Gly-Ala) + water · peptide bond –CO–NH–'),
  roS: L3('Gestreckte Kette aus 10 Aminosäuren: Länge {l} nm, keine H-Brücken innerhalb der Kette', '由 10 个氨基酸组成的伸展链：长 {l} nm，链内没有氢键', 'Stretched chain of 10 amino acids: length {l} nm, no hydrogen bonds within the chain'),
  roH: L3('α-Helix aus 10 Aminosäuren: Länge {l} nm, {k} H-Brücken, je 3,6 Aminosäuren pro Windung', '由 10 个氨基酸组成的 α-螺旋：长 {l} nm，{k} 个氢键，每圈 3.6 个氨基酸', 'α-helix of 10 amino acids: length {l} nm, {k} hydrogen bonds, 3.6 amino acids per turn'),
  viewT: L3('Ziehen: drehen · grau C, weiß H, rot O, blau N · violett: Seitenketten', '拖动：旋转 · 灰色 C，白色 H，红色 O，蓝色 N · 紫色：侧链', 'Drag: rotate · grey C, white H, red O, blue N · violet: side chains'),
  schem: L3('Bauplan', '结构', 'Structure')
};

function makeFlat(init) {
  const st = Object.assign({ view: 'aa', aa: 'gly', zw: false, linked: false, p: 0, target: null, fold: 'stretch', seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bL, bU;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const busy = () => st.target != null;
  const run = animator(st, 'p', 0.45, () => { if (st.p >= 1 && st.target == null) st.linked = true; update(); });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    const seg = (k, keys, lab, label) => {
      ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: keys.map(x => ({ value: x, label: lab(x) })),
        onChange: v => { if (locked(k) || busy()) { ctl[k].set(st[k]); return; } st[k] = v; update(); } });
      ctl[k].el.classList.add('ctl-wrap');
    };
    seg('view', ['aa', 'pep', 'chain'], x => () => T(STR[x]), STR.view);
    seg('aa', ['gly', 'ala', 'ser'], x => () => T(AA[x].n), STR.aaL);
    ctl.zw = Controls.toggle({ label: () => T(STR.zw), value: st.zw, onChange: v => { if (locked('zw')) { ctl.zw.set(st.zw); return; } st.zw = v; update(); } });
    bL = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('link') || st.linked || busy()) return; st.p = 0; run(1); update(); } });
    bU = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('link') || busy()) return; st.linked = false; st.p = 0; update(); } });
    row = el('div', { class: 'lens-ctl' }, bL, bU);
    seg('fold', ['stretch', 'helix'], x => () => T(STR[x]), STR.fold);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.view.el, ctl.aa.el, ctl.zw.el, row, ctl.fold.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 180');
    const s = svgKit(svg), CN = '#3558d6', CO = '#c0392b', CR = '#7a4fc0';
    if (st.view === 'aa') {
      const r = AA[st.aa].r, zw = st.zw;
      // H₂N – C(H)(R) – COOH as a small structural formula
      const Y = 78;
      s.txt(70, Y, zw ? 'H₃N⁺' : 'H₂N', 20, 'end', CN, 700);
      s.txt(84, Y, '–', 20, 'middle', 'var(--text)', 700);
      s.txt(104, Y, 'C', 20, 'middle', 'var(--text)', 700);
      s.txt(104, Y - 32, 'H', 17, 'middle', 'var(--text)', 700); s.el('line', { x1: 104, y1: Y - 28, x2: 104, y2: Y - 16, style: 'stroke:var(--text);stroke-width:1.6' });
      s.el('line', { x1: 104, y1: Y + 6, x2: 104, y2: Y + 20, style: 'stroke:var(--text);stroke-width:1.6' }); s.txt(104, Y + 38, r, 17, 'middle', CR, 700);
      s.txt(124, Y, '–', 20, 'middle', 'var(--text)', 700);
      s.txt(136, Y, zw ? 'COO⁻' : 'COOH', 20, 'start', CO, 700);
      s.txt(44, Y + 26, T(STR.amino), 12, 'middle', CN, 700);
      s.txt(180, Y + 26, T(STR.carboxyl), 12, 'middle', CO, 700);
      s.txt(104, Y + 62, T(STR.side), 12, 'middle', CR, 700);
      s.txt(10, 22, T(AA[st.aa].n), 13, 'start', 'var(--text)', 700);
      return;
    }
    if (st.view === 'pep') {
      s.txt(150, 40, st.linked ? 'Gly-Ala + H₂O' : 'Gly + Ala', 18, 'middle', 'var(--text)', 700);
      s.txt(150, 84, '–C–N–', 22, 'middle', st.linked ? '#b07a12' : 'var(--muted)', 700);
      s.txt(128, 62, 'O', 15, 'middle', st.linked ? CO : 'var(--muted)', 700); [126, 130].forEach(x => s.el('line', { x1: x, y1: 65, x2: x, y2: 71, style: `stroke:${st.linked ? '#b07a12' : 'var(--muted)'};stroke-width:1.5` }));
      s.txt(166, 106, 'H', 15, 'middle', st.linked ? 'var(--text)' : 'var(--muted)', 700); s.el('line', { x1: 166, y1: 88, x2: 166, y2: 94, style: `stroke:${st.linked ? '#b07a12' : 'var(--muted)'};stroke-width:1.8` });
      s.txt(150, 136, T(STR.pepG) + ' –CO–NH–', 13, 'middle', st.linked ? '#b07a12' : 'var(--muted)', 700);
      s.txt(150, 162, T(STR.water) + ': OH + H', 12, 'middle', 'var(--muted)', 600);
      return;
    }
    const C = chainGeo(st.fold);
    s.txt(10, 22, T(STR[st.fold]), 14, 'start', 'var(--text)', 700);
    s.txt(10, 50, `φ = ${st.fold === 'helix' ? '−57' : '180'}°   ψ = ${st.fold === 'helix' ? '−47' : '180'}°`, 15, 'start', 'var(--text)', 700);
    s.txt(10, 78, `${I18N.num(C.len / 10, 1)} nm`, 15, 'start', 'var(--text)', 700);
    s.txt(10, 106, `${T(STR.hb)}: ${C.hb.length}`, 13, 'start', st.fold === 'helix' ? '#2f6fae' : 'var(--muted)', 700);
    if (st.fold === 'helix') s.txt(10, 132, (I18N.lang === 'de' ? '3,6 / ' : '3.6 / ') + (I18N.lang === 'de' ? 'Windung' : I18N.lang === 'zh' ? '圈' : 'turn') + (I18N.lang === 'de' ? ' · 0,54 nm' : ' · 0.54 nm'), 13, 'start', 'var(--muted)', 600);
  }
  function update() {
    const b = busy();
    ['view', 'aa', 'fold'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || b); });
    ctl.zw.set(st.zw); ctl.zw.disable(locked('zw'));
    bL.textContent = T(STR.link); bU.textContent = T(STR.unlink);
    bL.disabled = locked('link') || st.linked || b; bU.disabled = locked('link') || !st.linked || b;
    const vis = (e, on) => { e.style.display = on ? '' : 'none'; };
    vis(ctl.aa.el, st.view === 'aa'); vis(ctl.zw.el, st.view === 'aa'); vis(row, st.view === 'pep'); vis(ctl.fold.el, st.view === 'chain');
    see('view:' + st.view);
    let ro;
    if (st.view === 'aa') { see('aa:' + st.aa); if (st.zw) see('zw:' + st.aa); ro = T(STR.roAA).replace('{n}', T(AA[st.aa].n)).replace('{r}', AA[st.aa].r) + (st.zw ? T(STR.roZ) : ''); }
    else if (st.view === 'pep') { if (st.linked) see('link'); ro = st.linked ? T(STR.roP1) : T(STR.roP0); }
    else { see('fold:' + st.fold); const C = chainGeo(st.fold); ro = (st.fold === 'helix' ? T(STR.roH).replace('{k}', C.hb.length) : T(STR.roS)).replace('{l}', I18N.num(C.len / 10, 1)); }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['view', 'aa', 'zw', 'fold']) if (k in cfg) st[k] = cfg[k];
      if ('linked' in cfg) { st.linked = cfg.linked; st.p = cfg.linked ? 1 : 0; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['view', 'aa', 'zw', 'fold'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- amino acid (orgkit.grow) ---------- */
const Hk = k => ({ k, e: 'H' });
const SIDE = {
  gly: () => Hk('R'),
  ala: () => ({ k: 'R', e: 'C', c: [Hk('R1'), Hk('R2'), Hk('R3')] }),
  ser: () => ({ k: 'R', e: 'C', c: [{ k: 'RO', e: 'O', c: [Hk('ROH')] }, Hk('R1'), Hk('R2')] })
};
export function aminoAcid(aa, zw) {
  const mk = rz => grow({ k: 'Ca', e: 'C', c: [
    { k: 'N', e: 'N', c: zw ? [Hk('N1'), Hk('N2'), Hk('N3')] : [Hk('N1'), Hk('N2')] },
    { k: 'C', e: 'C', h: 2, c: [{ k: 'O1', e: 'O', o: 2 }, { k: 'O2', e: 'O', c: zw ? [] : [{ k: 'HO', e: 'H', rz }] }] },
    SIDE[aa](), Hk('Ha')] });
  if (zw) return mk(0);
  const a = mk(106), b = mk(-106), d = m => m.atoms[m.keys.HO][1].distanceTo(m.atoms[m.keys.O1][1]);
  return d(a) < d(b) ? a : b;
}

/* ---------- backbone by NeRF ---------- */
const rad = d => d * Math.PI / 180;
function place(a, b, c, len, ang, tor) {
  const bc = c.clone().sub(b).normalize(), n = b.clone().sub(a).cross(bc).normalize(), m = n.clone().cross(bc);
  const d2 = [-len * Math.cos(rad(ang)), len * Math.sin(rad(ang)) * Math.cos(rad(tor)), len * Math.sin(rad(ang)) * Math.sin(rad(tor))];
  return c.clone().addScaledVector(bc, d2[0]).addScaledVector(m, d2[1]).addScaledVector(n, d2[2]);
}
/** backbone of nres residues with the given φ/ψ; returns per residue { N, CA, C, O, H (amide H, not for 1), CB } */
export function backbone(nres, phi, psi) {
  const res = [], hs = [];
  let N = V(0, 0, 0), CA = V(1.458, 0, 0), C = place(V(0, 1, 0), N, CA, 1.525, 111.2, -60);
  for (let i = 0; i < nres; i++) {
    const r = { N, CA, C };
    const Nn = place(N, CA, C, 1.329, 116.2, psi);
    r.O = place(N, CA, C, 1.231, 120.5, psi + 180);
    // Cβ of an L amino acid from N, Cα, C
    const b = CA.clone().sub(N), c = C.clone().sub(CA), a = b.clone().cross(c);
    r.CB = CA.clone().addScaledVector(a, -0.58273431).addScaledVector(b, 0.56802827).addScaledVector(c, -0.54067466);
    res.push(r);
    if (i === nres - 1) break;
    const CAn = place(CA, C, Nn, 1.458, 121.7, 180);
    const Cn = place(C, Nn, CAn, 1.525, 111.2, phi);
    // amide H: opposite the bisector of C(i) and Cα(i+1)
    const h = Nn.clone().sub(C).normalize().add(Nn.clone().sub(CAn).normalize()).normalize();
    hs.push(Nn.clone().addScaledVector(h, 1.01));
    N = Nn; CA = CAn; C = Cn;
  }
  res.forEach((r, i) => { if (i > 0) r.H = hs[i - 1]; });
  return res;
}
const CACHE = {};
export function chainGeo(fold) {
  if (CACHE[fold]) return CACHE[fold];
  const R = fold === 'helix' ? backbone(10, -57, -47) : backbone(10, 180, 180);
  const atoms = [], bonds = [], idx = {};
  const add = (k, e, p) => { idx[k] = atoms.length; atoms.push([e, p]); };
  R.forEach((r, i) => {
    add('N' + i, 'N', r.N); add('CA' + i, 'C', r.CA); add('C' + i, 'C', r.C); add('O' + i, 'O', r.O); add('CB' + i, 'C', r.CB);
    if (r.H) add('H' + i, 'H', r.H);
    bonds.push([idx['N' + i], idx['CA' + i], 1], [idx['CA' + i], idx['C' + i], 1], [idx['C' + i], idx['O' + i], 2], [idx['CA' + i], idx['CB' + i], 1]);
    if (r.H) bonds.push([idx['N' + i], idx['H' + i], 1]);
    if (i > 0) bonds.push([idx['C' + (i - 1)], idx['N' + i], 1]);
  });
  const hb = [];
  R.forEach((r, i) => R.forEach((q, j) => { if (q.H && j > i + 2 && r.O.distanceTo(q.H) < 2.4) hb.push([idx['O' + i], idx['H' + j]]); }));
  // axis: from the mean of the first four Cα to the mean of the last four
  const mean = rs => rs.reduce((s, r) => s.add(r.CA), V(0, 0, 0)).multiplyScalar(1 / rs.length);
  const a0 = mean(R.slice(0, 4)), a1 = mean(R.slice(-4)), ax = a1.clone().sub(a0).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(ax, V(1, 0, 0));
  const ctr = a0.clone().add(a1).multiplyScalar(0.5);
  atoms.forEach(a => a[1].sub(ctr).applyQuaternion(q));
  const xs = atoms.map(a => a[1].x);
  const len = R[0].N.distanceTo(R[R.length - 1].C);
  return (CACHE[fold] = { atoms, bonds, hb, idx, span: Math.max(...xs) - Math.min(...xs), len });
}

/* ---------- dipeptide condensation (keys shared between A and B) ---------- */
let PEP = null;
export function dipeptide() {
  if (PEP) return PEP;
  const R = backbone(2, -120, 130);
  const r1 = R[0], r2 = R[1];
  const atoms = [], bonds = [], keys = {};
  const add = (k, e, p, to, o = 1) => { keys[k] = atoms.length; atoms.push([e, p.clone()]); if (to) bonds.push([keys[to], keys[k], o]); };
  const hOn = (c, nb, len) => { const d = nb.reduce((s, p) => s.add(p.clone().sub(c).normalize()), V(0, 0, 0)).negate().normalize(); return c.clone().addScaledVector(d, len); };
  // residue 1 (glycine): N-terminal NH₂
  add('N1', 'N', r1.N); add('Ca1', 'C', r1.CA, 'N1'); add('C1', 'C', r1.C, 'Ca1'); add('O1', 'O', r1.O, 'C1', 2);
  const tf = tetraFrom(r1.CA.clone().sub(r1.N).normalize(), 0.6);
  add('H1a', 'H', r1.N.clone().addScaledVector(tf[0], 1.01), 'N1'); add('H1b', 'H', r1.N.clone().addScaledVector(tf[1], 1.01), 'N1');
  add('R1', 'H', r1.CA.clone().add(r1.CB.clone().sub(r1.CA).normalize().multiplyScalar(1.09)), 'Ca1');
  add('Ha1', 'H', hOn(r1.CA, [r1.N, r1.C, r1.CB], 1.09), 'Ca1');
  // residue 2 (alanine): amide H, C-terminal COOH
  add('N2', 'N', r2.N, 'C1'); add('Hn', 'H', r2.H, 'N2'); add('Ca2', 'C', r2.CA, 'N2'); add('C2', 'C', r2.C, 'Ca2');
  add('Cb', 'C', r2.CB, 'Ca2');
  const tb = tetraFrom(r2.CB.clone().sub(r2.CA).normalize().negate(), 0.3);
  tb.forEach((d, i) => add('Hb' + i, 'H', r2.CB.clone().addScaledVector(d, 1.09), 'Cb'));
  add('Ha2', 'H', hOn(r2.CA, [r2.N, r2.C, r2.CB], 1.09), 'Ca2');
  add('O2', 'O', place(r2.N, r2.CA, r2.C, 1.21, 122, 130 + 180), 'C2', 2);
  const ot = place(r2.N, r2.CA, r2.C, 1.34, 112, 130);
  add('Ot', 'O', ot, 'C2'); add('Ht', 'H', place(r2.CA, r2.C, ot, 0.96, 107, 180), 'Ot');
  const B0 = { atoms, bonds: bonds.slice(), keys: { ...keys } };
  // A: the two free amino acids – cut C1–N2, add OH to C1 and an H to N2, move residue 2 away
  const c1 = r1.C, n2 = r2.N, u = n2.clone().sub(c1).normalize();
  const shift = u.clone().multiplyScalar(3.4);
  const A = { atoms: [], bonds: [], keys: {} };
  const k2 = new Set(['N2', 'Hn', 'Ca2', 'C2', 'Cb', 'Hb0', 'Hb1', 'Hb2', 'Ha2', 'O2', 'Ot', 'Ht']);
  for (const k in keys) { A.keys[k] = A.atoms.length; const [e, p] = atoms[keys[k]]; A.atoms.push([e, k2.has(k) ? p.clone().add(shift) : p.clone()]); }
  bonds.forEach(([i, j, o]) => { const ki = Object.keys(keys).find(k => keys[k] === i), kj = Object.keys(keys).find(k => keys[k] === j); if ((ki === 'C1' && kj === 'N2') || (ki === 'N2' && kj === 'C1')) return; A.bonds.push([A.keys[ki], A.keys[kj], o]); });
  const ow = c1.clone().addScaledVector(u, 1.34);
  A.keys.Ow = A.atoms.length; A.atoms.push(['O', ow]); A.bonds.push([A.keys.C1, A.keys.Ow, 1]);
  const hw = place(r1.CA, c1, ow, 0.96, 107, 180);
  A.keys.Hw = A.atoms.length; A.atoms.push(['H', hw]); A.bonds.push([A.keys.Ow, A.keys.Hw, 1]);
  const n2s = n2.clone().add(shift);
  A.keys.Hw2 = A.atoms.length; A.atoms.push(['H', n2s.clone().addScaledVector(u, -1.01)]); A.bonds.push([A.keys.N2, A.keys.Hw2, 1]);
  // B: dipeptide + water below the peptide bond
  // water: the free place 3.2 Å from the peptide bond farthest from all atoms
  const mid = c1.clone().add(n2).multiplyScalar(0.5);
  let w = null, best = -1;
  for (let a = 0; a < 360; a += 15) for (let b = -15; b <= 45; b += 15) {
    const q = mid.clone().add(V(Math.cos(rad(b)) * Math.cos(rad(a)), Math.sin(rad(b)), Math.cos(rad(b)) * Math.sin(rad(a))).multiplyScalar(3.2));
    const dmin = Math.min(...B0.atoms.map(([, p]) => p.distanceTo(q)));
    if (dmin > best) { best = dmin; w = q; }
  }
  const B = { atoms: B0.atoms.map(([e, p]) => [e, p.clone()]), bonds: B0.bonds.slice(), keys: { ...B0.keys } };
  [['Ow', 'O', w], ['Hw', 'H', w.clone().add(V(-0.76, 0.59, 0))], ['Hw2', 'H', w.clone().add(V(0.76, 0.59, 0))]].forEach(([k, e, p]) => { B.keys[k] = B.atoms.length; B.atoms.push([e, p]); });
  B.bonds.push([B.keys.Ow, B.keys.Hw, 1], [B.keys.Ow, B.keys.Hw2, 1]);
  return (PEP = { A, B });
}

/* ---------- 3D ---------- */
const CY = 0.6;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.2, 2.7), target: V(0, CY - 0.05, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(0, CY, 0); scene.add(holder);
  const ball = new THREE.SphereGeometry(1, 20, 14);
  const rM = new THREE.MeshStandardMaterial({ color: 0x9a5cd8, transparent: true, opacity: 0.25, depthWrite: false });
  const pM = new THREE.MeshStandardMaterial({ color: 0xf0b030, transparent: true, opacity: 0.25, depthWrite: false });
  const hbM = new THREE.MeshStandardMaterial({ color: 0x3f8fe0, emissive: 0x0a3060 });
  const labs = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }));
  let key = '';
  function fit(atoms, maxSC = 0.24) {
    const xs = atoms.map(a => a[1].x), ys = atoms.map(a => a[1].y), zs = atoms.map(a => a[1].z);
    const c = V((Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2, (Math.max(...zs) + Math.min(...zs)) / 2);
    const span = Math.max(Math.max(...xs) - Math.min(...xs), (Math.max(...ys) - Math.min(...ys)) * 1.6);
    return { c, SC: Math.min(maxSC, 2.4 / (span + 1.5)) };
  }
  function sync() {
    const st = flat.state, p = st.linked ? 1 : st.p;
    const k = [st.view, st.aa, st.zw, p.toFixed(3), st.fold, I18N.lang].join('|');
    if (k === key) return; key = k;
    holder.clear(); labs.forEach(l => l.show(false));
    const lab = (i, txt, pos) => { labs[i].retarget(pos.clone().add(holder.position)); labs[i].text = txt; labs[i].show(true); };
    const glow = (m, pos, r) => { const g = new THREE.Mesh(ball, m); g.scale.setScalar(r); g.position.copy(pos); holder.add(g); };
    if (st.view === 'aa') {
      const m = aminoAcid(st.aa, st.zw), { c, SC } = fit(m.atoms, 0.27);
      const P = q => q.clone().sub(c).multiplyScalar(SC);
      holder.add(buildModel({ atoms: m.atoms.map(([e, q]) => [e, q.x - c.x, q.y - c.y, q.z - c.z]), bonds: m.bonds }, SC).group);
      const at = kk => P(m.atoms[m.keys[kk]][1]);
      glow(rM, at('R'), 0.7 * SC);
      lab(0, T(STR.amino) + (st.zw ? ' (+)' : ''), at('N').add(V(0, -0.5 * SC - 0.05, 0)));
      lab(1, T(STR.carboxyl) + (st.zw ? ' (−)' : ''), at('C').add(V(0, 0.55 * SC + 0.1, 0)));
      lab(2, 'R', at('R').add(V(0, 0.45 * SC + 0.06, 0)));
      return;
    }
    if (st.view === 'pep') {
      const { A, B } = dipeptide(), m = blend(A, B, p, null);
      const all = [...A.atoms, ...B.atoms], { c, SC } = fit(all, 0.24);
      holder.add(buildModel({ atoms: m.atoms.map(([e, x, y, z]) => [e, x - c.x, y - c.y, z - c.z]), bonds: m.bonds }, SC).group);
      const P = i => V(m.atoms[i][1] - c.x, m.atoms[i][2] - c.y, m.atoms[i][3] - c.z).multiplyScalar(SC);
      const iA = kk => A.keys[kk];
      if (p >= 1) {
        const mid = P(iA('C1')).add(P(iA('N2'))).multiplyScalar(0.5);
        glow(pM, mid, 0.8 * SC);
        lab(0, T(STR.pepG), mid.clone().add(V(0, 0.55 * SC + 0.12, 0)));
        lab(1, T(STR.water), P(iA('Ow')).add(V(0, -0.5 * SC - 0.06, 0)));
      } else if (p === 0) {
        lab(0, 'Gly', P(iA('Ca1')).add(V(0, 0.6 * SC + 0.12, 0)));
        lab(1, 'Ala', P(iA('Ca2')).add(V(0, 0.6 * SC + 0.12, 0)));
      }
      return;
    }
    const G = chainGeo(st.fold), { c, SC } = fit(G.atoms, 0.2);
    holder.add(buildModel({ atoms: G.atoms.map(([e, q]) => [e, q.x - c.x, q.y - c.y, q.z - c.z]), bonds: G.bonds }, SC).group);
    const P = i => G.atoms[i][1].clone().sub(c).multiplyScalar(SC);
    for (let i = 0; i < 10; i++) glow(rM, P(G.idx['CB' + i]), 0.55 * SC);
    G.hb.forEach(([i, j]) => { const a = P(i), b = P(j); for (let s = 1; s < 5; s++) { const d = new THREE.Mesh(ball, hbM); d.scale.setScalar(0.08 * SC); d.position.copy(a).lerp(b, s / 5); holder.add(d); } });
    lab(0, 'N', P(G.idx.N0).add(V(-0.1, 0.1, 0))); lab(1, 'C', P(G.idx.C9).add(V(0.1, 0.1, 0)));
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.pep3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.viewT);
