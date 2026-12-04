/* Organische Chemie – Fette und Öle / 油脂 / fats and oils (ES module).
   view 'tg'  : a triglyceride (glycerol + three identical fatty-acid residues, drawn in the common "E" form) with
                stearic acid (C18:0), oleic acid (C18:1, cis-9) or linoleic acid (C18:2, cis-9, cis-12).
                Hydrogenation (fat hardening) adds H₂ to every C=C: animation p 0 → 1 (orgkit.blend) to the stearate.
   view 'pack': four free fatty acids side by side. Straight (saturated) chains stack at the closest distance at which
                no two C atoms of neighbours come nearer than 4.1 Å; the kinked cis chains (kinks lying flat, turned a little against
                each other about the long axis, as in a liquid) need more room. The spacing is computed, the
                melting temperatures are literature values (stearic acid 69 °C, oleic acid 13 °C, linoleic acid
                below 0 °C).
   Chains: all-trans zigzag (C–C 1.53 Å, 112°); C=C 1.34 Å, 123°, cis (torsion 0°), other torsions 180°.
   apply(cfg) keys: view, acid ('st' | 'ol' | 'li'), hideMp, reset, locked (any of 'view', 'acid', 'hyd')
   seen: 'acid:<a>', 'pack:<a>', 'hyd'
   Registers window.Sims.fat3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, blend, tetraFrom, sp3Two } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  view: L3('Ansicht', '视图', 'View'), tg: L3('Fettmolekül', '油脂分子', 'Fat molecule'), pack: L3('Packung', '堆积', 'Packing'),
  acid: L3('Fettsäure', '脂肪酸', 'Fatty acid'),
  st: L3('Stearinsäure', '硬脂酸', 'stearic acid'), ol: L3('Ölsäure', '油酸', 'oleic acid'), li: L3('Linolsäure', '亚油酸', 'linoleic acid'),
  hyd: L3('Wasserstoff anlagern', '加氢', 'Add hydrogen'),
  sat: L3('gesättigt, keine C=C-Doppelbindung', '饱和，没有 C=C 双键', 'saturated, no C=C double bond'),
  un1: L3('ungesättigt, eine C=C-Doppelbindung (cis)', '不饱和，一个 C=C 双键（顺式）', 'unsaturated, one C=C double bond (cis)'),
  un2: L3('mehrfach ungesättigt, zwei C=C-Doppelbindungen (cis)', '多不饱和，两个 C=C 双键（顺式）', 'polyunsaturated, two C=C double bonds (cis)'),
  roTg: L3('Triglycerid der {a} · {s}', '{a}甘油三酯 · {s}', 'Triglyceride of {a} · {s}'),
  roPk: L3('Vier Moleküle {a} · Schmelztemperatur: {m}', '四个{a}分子 · 熔点：{m}', 'Four molecules of {a} · melting point: {m}'),
  glyc: L3('Glycerin-Teil', '甘油部分', 'glycerol part'), ester: L3('Estergruppe', '酯基', 'ester group'), cis: L3('cis-C=C', '顺式 C=C', 'cis C=C'),
  mpT: L3('Schmelztemperatur', '熔点', 'Melting point'),
  below0: L3('unter 0 °C', '低于 0 °C', 'below 0 °C'),
  hint: L3('Ziehen: drehen · grau C, weiß H, rot O · gelb: C=C-Doppelbindung', '拖动：旋转 · 灰色 C，白色 H，红色 O · 黄色：C=C 双键', 'Drag: rotate · grey C, white H, red O · yellow: C=C double bond'),
  schem: L3('Formel', '结构式', 'Formula')
};
export const ACID = {
  st: { db: [], R: 'C₁₇H₃₅', code: 'C18:0', mp: 69 },
  ol: { db: [9], R: 'C₁₇H₃₃', code: 'C18:1', mp: 13 },
  li: { db: [9, 12], R: 'C₁₇H₃₁', code: 'C18:2', mp: null }
};
const mpText = a => ACID[a].mp == null ? T(STR.below0) : `${ACID[a].mp} °C`;

function makeFlat(init) {
  const st = Object.assign({ view: 'tg', acid: 'st', from: null, p: 0, target: null, hideMp: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bH;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const busy = () => st.target != null;
  const run = animator(st, 'p', 0.4, () => { if (st.target == null && st.p >= 1) { st.from = null; st.p = 0; see('hyd'); } update(); });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    const seg = (k, label, keys, lab) => {
      ctl[k] = Controls.segmented({ label: () => T(label), value: st[k], options: keys.map(x => ({ value: x, label: () => T(STR[x]) })),
        onChange: v => { if (locked(k) || busy()) { ctl[k].set(st[k]); return; } st[k] = v; update(); } });
      ctl[k].el.classList.add('ctl-wrap');
    };
    seg('view', STR.view, ['tg', 'pack']); seg('acid', STR.acid, ['st', 'ol', 'li']);
    bH = el('button', { type: 'button', class: 'btn btn-small', onclick: () => {
      if (locked('hyd') || busy() || st.view !== 'tg' || st.acid === 'st') return;
      st.from = st.acid; st.acid = 'st'; st.p = 0; run(1); update();
    } });
    row = el('div', { class: 'lens-ctl' }, bH);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.view.el, ctl.acid.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 180');
    const s = svgKit(svg), CO = '#c0392b', CY1 = '#b07a12';
    if (st.view === 'tg') {
      const R = ACID[st.from || st.acid].R;
      [0, 1, 2].forEach(i => {
        const y = 40 + i * 44;
        s.txt(40, y, i === 1 ? 'CH' : 'CH₂', 17, 'middle', 'var(--text)', 700);
        s.txt(66, y, '–', 17, 'middle', 'var(--text)', 700);
        s.txt(80, y, 'O', 17, 'middle', CO, 700);
        s.txt(94, y, '–', 17, 'middle', 'var(--text)', 700);
        s.txt(108, y, 'C', 17, 'middle', 'var(--text)', 700);
        s.txt(122, y, '–', 17, 'middle', 'var(--text)', 700);
        s.txt(134, y, R, 17, 'start', st.from || st.acid !== 'st' ? CY1 : 'var(--text)', 700);
        s.txt(108, y - 22, 'O', 14, 'middle', CO, 700);
        [105, 111].forEach(x => s.el('line', { x1: x, y1: y - 19, x2: x, y2: y - 13, style: 'stroke:var(--text);stroke-width:1.4' }));
        if (i < 2) s.el('line', { x1: 40, y1: y + 6, x2: 40, y2: y + 26, style: 'stroke:var(--text);stroke-width:1.5' });
      });
      s.txt(40, 172, T(STR.glyc), 11, 'middle', 'var(--muted)', 700);
      s.txt(226, 172, ACID[st.from || st.acid].code, 13, 'middle', 'var(--muted)', 700);
      return;
    }
    s.txt(10, 20, T(STR.mpT), 12, 'start', 'var(--muted)', 700);
    ['st', 'ol', 'li'].forEach((a, i) => {
      const y = 56 + i * 42, on = a === st.acid;
      if (on) s.el('rect', { x: 6, y: y - 22, width: 288, height: 32, rx: 5, style: 'fill:#b07a12;fill-opacity:0.14' });
      s.txt(14, y, T(STR[a]), 15, 'start', on ? 'var(--text)' : 'var(--muted)', 700);
      s.txt(186, y, ACID[a].code, 13, 'middle', 'var(--muted)', 700);
      s.txt(286, y, st.hideMp ? '?' : mpText(a), 15, 'end', on ? CY1 : 'var(--muted)', 700);
    });
  }
  function update() {
    const b = busy();
    ['view', 'acid'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(b); ctl[k].el.style.display = locked(k) ? 'none' : ''; });
    bH.textContent = T(STR.hyd);
    bH.disabled = b || st.acid === 'st';
    row.style.display = locked('hyd') || st.view !== 'tg' ? 'none' : '';
    if (!b) see((st.view === 'tg' ? 'acid:' : 'pack:') + st.acid);
    const a = st.from || st.acid, kind = T(ACID[a].db.length === 0 ? STR.sat : ACID[a].db.length === 1 ? STR.un1 : STR.un2);
    readout.textContent = st.view === 'tg'
      ? T(STR.roTg).replace('{a}', T(STR[a])).replace('{s}', kind)
      : T(STR.roPk).replace('{a}', T(STR[a])).replace('{m}', st.hideMp ? '?' : mpText(a));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['view', 'acid', 'hideMp']) if (k in cfg) st[k] = cfg[k];
      st.from = null; st.p = 0; st.target = null;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.view.relabel(); ctl.acid.relabel(); update(); }
  };
}

/* ---------- geometry ---------- */
const rad = d => d * Math.PI / 180;
function place(a, b, c, len, ang, tor) {
  const bc = c.clone().sub(b).normalize(), n = b.clone().sub(a).cross(bc).normalize(), m = n.clone().cross(bc);
  const d2 = [-len * Math.cos(rad(ang)), len * Math.sin(rad(ang)) * Math.cos(rad(tor)), len * Math.sin(rad(ang)) * Math.sin(rad(tor))];
  return c.clone().addScaledVector(bc, d2[0]).addScaledVector(m, d2[1]).addScaledVector(n, d2[2]);
}
function mol() { return { atoms: [], bonds: [], keys: {} }; }
function add(m, k, e, p, to, o = 1) { m.keys[k] = m.atoms.length; m.atoms.push([e, p]); if (to) m.bonds.push([m.keys[to], m.keys[k], o]); return p; }
/** carbon chain C1…C18 (C1 = carboxyl C at c1), going along +x with the zigzag in the plane spanned by x and up.
    pre = the atom bonded to C1 on the other side (O of the ester / of the OH). Returns positions C[1..18]. */
function chain(acid, c1, up, ax = V(1, 0, 0), sk = null) {
  const db = ACID[acid].db, C = [null, c1];
  const L = 1.53, h = L * Math.cos(rad(56)), dx = L * Math.sin(rad(56));
  C[2] = c1.clone().addScaledVector(ax, dx).addScaledVector(up, h);
  let a = c1.clone().addScaledVector(ax, -dx).addScaledVector(up, h), b = c1, c = C[2]; // a: virtual zigzag predecessor
  for (let i = 3; i <= 18; i++) {
    const dbl = db.includes(i - 1), inDb = db.includes(i - 2) || dbl; // bond (i-1)=i is double / atom i-1 is sp2
    const ang = db.includes(i - 1) || db.includes(i - 2) ? 123 : 112;
    // cis C=C: torsion 0; the bonds next to it may be skew (sk = [left, right] torsion in degrees, default 180)
    const tor = db.includes(i - 2) ? 0 : sk && db.includes(i - 1) ? sk[0] : sk && db.includes(i - 3) ? sk[1] : 180;
    C[i] = place(a, b, c, dbl ? 1.34 : (inDb ? 1.50 : L), ang, tor);
    a = b; b = c; c = C[i];
  }
  return C;
}
/** adds the chain carbons (keys pfx+'C'+i) and their H atoms; C1 bonded to 'link' (already in m) */
function addChain(m, pfx, acid, C, link) {
  const db = ACID[acid].db;
  for (let i = 1; i <= 18; i++) add(m, pfx + 'C' + i, 'C', C[i], i === 1 ? link : pfx + 'C' + (i - 1), i > 1 && db.includes(i - 1) ? 2 : 1);
  for (let i = 2; i <= 18; i++) {
    const p = C[i], u = q => q.clone().sub(p).normalize();
    if (i === 18) { tetraFrom(u(C[17]), 0.5).forEach((d, j) => add(m, pfx + 'H18' + 'abc'[j], 'H', p.clone().addScaledVector(d, 1.09), pfx + 'C18')); continue; }
    const a = u(C[i - 1]), b = u(C[i + 1]);
    if (db.includes(i) || db.includes(i - 1)) add(m, pfx + 'H' + i + 'a', 'H', p.clone().addScaledVector(a.clone().add(b).negate().normalize(), 1.09), pfx + 'C' + i);
    else sp3Two(a, b).forEach((d, j) => add(m, pfx + 'H' + i + 'ab'[j], 'H', p.clone().addScaledVector(d, 1.09), pfx + 'C' + i));
  }
}
// found by a search over directions: bond angles at the ester O and the glycerol C within 103–126°, chains 1 and 3 fanned out by ~20°
// skew torsions next to the cis C=C chosen (search) so that no two atoms of different chains come nearer than 2.1 Å
const SKEW = { st: [null, null, null], ol: [[115, 180], null, [-115, 180]], li: [[115, 180], null, [-115, 180]] };
const GEO = { D: [V(-0.166, 0.766, 0.621), V(0.866, 0, 0.5), V(-0.166, -0.766, 0.621)], UP: [V(0, -1, 0), V(0, 0, 1), V(0, 1, 0)], AX: [V(0.93, 0.309, 0.208), V(1, 0, 0), V(0.93, -0.309, 0.208)] };
/** triglyceride in the E form; three identical residues */
export function triglyceride(acid, geo) {
  const m = mol();
  const G = [V(-0.3, 1.27, -0.8), V(0, 0, 0), V(-0.3, -1.27, -0.8)];
  add(m, 'G2', 'C', G[1]); add(m, 'G1', 'C', G[0], 'G2'); add(m, 'G3', 'C', G[2], 'G2');
  // ester O in direction d from the glycerol C, carbonyl C along e = 0.83·x − 0.56·up; chain zigzag spanned by x and up
  const { D, UP, AX } = geo || GEO, SK = (geo && geo.SK) || SKEW[acid];
  const out = { m, O: [] };
  D.forEach((d, k) => {
    const ax = AX ? AX[k].clone().normalize() : V(1, 0, 0), o = G[k].clone().addScaledVector(d.clone().normalize(), 1.43);
    const up = UP[k].clone().addScaledVector(ax, -UP[k].dot(ax)).normalize();
    const c1 = o.clone().addScaledVector(ax.clone().multiplyScalar(0.83).addScaledVector(up, -0.56).normalize(), 1.34);
    const pfx = 'r' + k;
    add(m, pfx + 'O', 'O', o, 'G' + (k + 1));
    const C = chain(acid, c1, up, ax, SK[k]);
    addChain(m, pfx, acid, C, pfx + 'O');
    const uo = o.clone().sub(c1).normalize(), u2 = C[2].clone().sub(c1).normalize();
    add(m, pfx + 'Od', 'O', c1.clone().addScaledVector(uo.add(u2).negate().normalize(), 1.21), pfx + 'C1', 2);
    out.O.push(o);
  });
  // glycerol H
  const u = (p, q) => q.clone().sub(p).normalize();
  [0, 2].forEach(k => sp3Two(u(G[k], G[1]), u(G[k], m.atoms[m.keys['r' + k + 'O']][1])).forEach((d, j) => add(m, 'GH' + k + 'ab'[j], 'H', G[k].clone().addScaledVector(d, 1.09), 'G' + (k + 1))));
  const s = u(G[1], G[0]).add(u(G[1], G[2])).add(u(G[1], m.atoms[m.keys.r1O][1])).negate().normalize();
  add(m, 'GH1a', 'H', G[1].clone().addScaledVector(s, 1.09), 'G2');
  return out;
}
/** free fatty acid, carboxyl C at the origin, chain along +x, zigzag in the x–z plane, turned about x by rot */
export function fattyAcid(acid, rot = 0) {
  const m = mol(), up = V(0, 0, 1);
  const oh = V(Math.cos(rad(154)), 0, Math.sin(rad(154))).multiplyScalar(1.34);
  const C = chain(acid, V(0, 0, 0), up);
  add(m, 'Oh', 'O', oh);
  addChain(m, '', acid, C, 'Oh');
  const uo = oh.clone().normalize(), u2 = C[2].clone().normalize();
  add(m, 'Od', 'O', uo.clone().add(u2).negate().normalize().multiplyScalar(1.21), 'C1', 2);
  add(m, 'Ho', 'H', oh.clone().addScaledVector(V(-1, 0, 0).applyAxisAngle(V(0, 1, 0), rad(-30)), 0.96), 'Oh');
  const q = new THREE.Quaternion().setFromAxisAngle(V(1, 0, 0), rad(rot));
  m.atoms.forEach(a => a[1].applyQuaternion(q));
  return m;
}
const ROT = { st: [0, 0, 0, 0], ol: [90, 110, 70, 100], li: [90, 135, 45, 110] };
/** four fatty acids stacked along y at the smallest spacing (0.1 Å steps) with all C···C between neighbours ≥ 4.1 Å */
export function pack(acid, rots) {
  const mols = (rots || ROT[acid]).map(r => fattyAcid(acid, r));
  const heavy = m => m.atoms.filter(a => a[0] === 'C').map(a => a[1]);
  const off = [0];
  for (let i = 1; i < mols.length; i++) {
    let y = off[i - 1] + 3;
    const A = heavy(mols[i - 1]).map(p => p.clone().add(V(0, off[i - 1], 0))), B = heavy(mols[i]);
    while (Math.min(...A.map(p => Math.min(...B.map(q => p.distanceTo(q.clone().add(V(0, y, 0))))))) < 4.1) y += 0.1;
    off.push(y);
  }
  return { mols, off };
}

/* ---------- 3D ---------- */
const CY = 0.62;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.2, 1.9, 2.35), target: V(0, CY - 0.05, 0), fov: 34, minDistance: 1.0, maxDistance: 7, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(0, CY, 0); holder.rotation.x = -Math.PI / 2; scene.add(holder); // model y → depth, model z → up
  holder.updateMatrixWorld();
  const ball = new THREE.SphereGeometry(1, 18, 12);
  const dM = new THREE.MeshStandardMaterial({ color: 0xf0b030, transparent: true, opacity: 0.4, depthWrite: false });
  const labs = [0, 1, 2, 3].map(() => bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }));
  let key = '';
  function sync() {
    const st = flat.state;
    const k = [st.view, st.acid, st.from, st.p.toFixed(3), I18N.lang].join('|');
    if (k === key) return; key = k;
    holder.clear(); labs.forEach(l => l.show(false));
    const lab = (i, t, q) => { labs[i].retarget(holder.localToWorld(q.clone())); labs[i].text = t; labs[i].show(true); };
    const glow = (p, r) => { const g = new THREE.Mesh(ball, dM); g.scale.setScalar(r); g.position.copy(p); holder.add(g); };
    if (st.view === 'tg') {
      const src = st.from || st.acid, A = triglyceride(src), B = triglyceride('st');
      const box = new THREE.Box3().setFromPoints(A.m.atoms.map(a => a[1])), ctr = box.getCenter(V(0, 0, 0)), sz = box.getSize(V(0, 0, 0));
      const SC = Math.min(0.074, 1.9 / sz.x, 1.25 / sz.y, 0.9 / sz.z);
      const m = st.from ? blend(A.m, B.m, st.p, null) : { atoms: A.m.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: A.m.bonds };
      holder.add(buildModel({ atoms: m.atoms.map(([e, x, y, z]) => [e, x - ctr.x, y - ctr.y, z - ctr.z]), bonds: m.bonds }, SC).group);
      const P = q => q.clone().sub(ctr).multiplyScalar(SC);
      if (!st.from || st.p < 0.5) ACID[src].db.forEach(d => [0, 1, 2].forEach(r => {
        const i = A.m.keys['r' + r + 'C' + d], j = A.m.keys['r' + r + 'C' + (d + 1)];
        glow(V(...m.atoms[i].slice(1)).add(V(...m.atoms[j].slice(1))).multiplyScalar(0.5).sub(ctr).multiplyScalar(SC), 0.9 * SC);
      }));
      lab(0, T(STR.glyc), P(V(-1.2, 0, -0.4)).add(V(-0.1, 0, 0)));
      lab(1, T(STR.ester), P(A.O[0]).add(V(0, 0, 0.14)));
      if (ACID[src].db.length && (!st.from || st.p < 0.5)) {
        const i = A.m.keys.r0C9, j = A.m.keys.r0C10;
        lab(2, T(STR.cis), V(...m.atoms[i].slice(1)).add(V(...m.atoms[j].slice(1))).multiplyScalar(0.5).sub(ctr).multiplyScalar(SC).add(V(0, 0, 0.16)));
      }
    } else {
      const { mols, off } = pack(st.acid);
      const box = new THREE.Box3(); mols.forEach((mm, i) => mm.atoms.forEach(a => box.expandByPoint(a[1].clone().add(V(0, off[i], 0)))));
      const ctr = box.getCenter(V(0, 0, 0)), sz = box.getSize(V(0, 0, 0)), SC = 0.052; // same scale for all three acids, so the room they need can be compared
      mols.forEach((mm, i) => {
        holder.add(buildModel({ atoms: mm.atoms.map(([e, p]) => [e, p.x - ctr.x, p.y + off[i] - ctr.y, p.z - ctr.z]), bonds: mm.bonds }, SC).group);
        ACID[st.acid].db.forEach(d => {
          const p = mm.atoms[mm.keys['C' + d]][1].clone().add(mm.atoms[mm.keys['C' + (d + 1)]][1]).multiplyScalar(0.5).add(V(0, off[i], 0));
          glow(p.sub(ctr).multiplyScalar(SC), 0.9 * SC);
        });
      });
      lab(0, flat.state.hideMp ? T(STR.mpT) + ': ?' : T(STR.mpT) + ': ' + mpText(st.acid), V(0, 0, (sz.z / 2 + 3) * SC));
    }
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.fat3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
