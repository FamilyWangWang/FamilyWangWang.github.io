/* Säuren und Basen – Säurestärke und Molekülbau / 酸性强弱与分子结构 / acid strength and molecular structure (ES module).
   Carboxylic acids R–COOH in four series; pKs values (25 °C, literature, rounded):
     cl : CH₃COOH 4.76 · ClCH₂COOH 2.86 · Cl₂CHCOOH 1.29 · Cl₃CCOOH 0.66          (number of Cl atoms)
     hal: CH₃COOH 4.76 · BrCH₂COOH 2.90 · ClCH₂COOH 2.86 · FCH₂COOH 2.59           (kind of halogen)
     pos: butanoic 4.82 · 4-chloro- 4.52 · 3-chloro- 4.05 · 2-chlorobutanoic acid 2.86 (distance of the Cl from COOH)
     alk: HCOOH 3.75 · CH₃COOH 4.76 · CH₃CH₂COOH 4.87                               (alkyl group, +I effect)
   Degree of protolysis at c₀ = 0.1 mol/L from Ks: α = (−Ks + √(Ks² + 4·Ks·c₀)) / (2·c₀).
   3D: ball-and-stick model (orgkit.grow), small cones on the bonds show the shift of the bonding electrons
   (orange: towards a halogen, −I; blue: pushed by alkyl groups, +I), a glow around the acidic H grows as the acid gets stronger.
   Schematic: pKs scale with all acids of the series.
   apply(cfg) keys: series, idx, hide (only the shown acid on the scale – for predictions), reset, locked (any of 'series', 'mol')
   seen: 'm:<id>' for every acid shown. Registers window.Sims.induct3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, grow } from '../../organik/sims/orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  series: L3('Vergleich', '比较', 'Compare'),
  cl: L3('Zahl der Cl', 'Cl 的数目', 'Number of Cl'), hal: L3('Art des Halogens', '卤素种类', 'Kind of halogen'),
  pos: L3('Abstand des Cl', 'Cl 的距离', 'Distance of the Cl'), alk: L3('Alkylrest', '烷基', 'Alkyl group'),
  mol: L3('Säure', '酸', 'Acid'),
  ro: L3('{n} · pKs = {p} · Ks = {k} mol/L · bei c = 0,1 mol/L protolysiert: {a} %', '{n} · pKa = {p} · Ka = {k} mol/L · c = 0.1 mol/L 时电离度：{a} %', '{n} · pKa = {p} · Ka = {k} mol/L · protolysed at c = 0.1 mol/L: {a} %'),
  axis: L3('pKs', 'pKa', 'pKa'), stronger: L3('← stärkere Säure', '← 酸性更强', '← stronger acid'),
  hint: L3('Ziehen: drehen · orange Kegel: Elektronen werden zum Halogen (−I) oder zum O gezogen · blau: Alkylgruppe schiebt Elektronen (+I) · Leuchten um das saure H-Atom', '拖动：旋转 · 橙色锥：电子被拉向卤素（−I）或 O· 蓝色：烷基推电子（+I）· 酸性 H 原子周围的光晕', 'Drag: rotate · orange cones: electrons pulled towards the halogen (−I) or the O · blue: alkyl group pushes electrons (+I) · glow around the acidic H atom'),
  schem: L3('pKs-Skala', 'pKa 标尺', 'pKa scale')
};

/* ---------- acids ---------- */
// chain of n C atoms R1 (next to COOH) … Rn; subs[i] = elements of the non-chain neighbours of R(i+1) (default H)
function chain(n, subs = {}) {
  let node = null;
  for (let i = n; i >= 1; i--) {
    const free = i < n ? 2 : 3, s = subs[i] || [];
    const kids = [...Array(free)].map((_, j) => ({ k: 'R' + i + 'abc'[j], e: s[j] || 'H' }));
    node = node ? { k: 'R' + i, e: 'C', zig: i % 2 === 1 ? 1 : -1, c: [node, ...kids] } : { k: 'R' + i, e: 'C', c: kids };
  }
  return node;
}
const A = (id, n, subs, pKs, f, name) => ({ id, n, subs, pKs, f, name });
export const ACIDS = {
  ac:  A('ac', 1, {}, 4.76, 'CH₃COOH', L3('Essigsäure', '乙酸', 'acetic acid')),
  cl1: A('cl1', 1, { 1: ['Cl'] }, 2.86, 'ClCH₂COOH', L3('Chloressigsäure', '氯乙酸', 'chloroacetic acid')),
  cl2: A('cl2', 1, { 1: ['Cl', 'Cl'] }, 1.29, 'Cl₂CHCOOH', L3('Dichloressigsäure', '二氯乙酸', 'dichloroacetic acid')),
  cl3: A('cl3', 1, { 1: ['Cl', 'Cl', 'Cl'] }, 0.66, 'Cl₃CCOOH', L3('Trichloressigsäure', '三氯乙酸', 'trichloroacetic acid')),
  br1: A('br1', 1, { 1: ['Br'] }, 2.90, 'BrCH₂COOH', L3('Bromessigsäure', '溴乙酸', 'bromoacetic acid')),
  f1:  A('f1', 1, { 1: ['F'] }, 2.59, 'FCH₂COOH', L3('Fluoressigsäure', '氟乙酸', 'fluoroacetic acid')),
  bu:  A('bu', 3, {}, 4.82, 'CH₃CH₂CH₂COOH', L3('Butansäure', '丁酸', 'butanoic acid')),
  cb4: A('cb4', 3, { 3: ['Cl'] }, 4.52, 'ClCH₂CH₂CH₂COOH', L3('4-Chlorbutansäure', '4-氯丁酸', '4-chlorobutanoic acid')),
  cb3: A('cb3', 3, { 2: ['Cl'] }, 4.05, 'CH₃CHClCH₂COOH', L3('3-Chlorbutansäure', '3-氯丁酸', '3-chlorobutanoic acid')),
  cb2: A('cb2', 3, { 1: ['Cl'] }, 2.86, 'CH₃CH₂CHClCOOH', L3('2-Chlorbutansäure', '2-氯丁酸', '2-chlorobutanoic acid')),
  fo:  A('fo', 0, {}, 3.75, 'HCOOH', L3('Ameisensäure', '甲酸', 'formic acid')),
  pr:  A('pr', 2, {}, 4.87, 'CH₃CH₂COOH', L3('Propansäure', '丙酸', 'propanoic acid'))
};
export const SERIES = { cl: ['ac', 'cl1', 'cl2', 'cl3'], hal: ['ac', 'br1', 'cl1', 'f1'], pos: ['bu', 'cb4', 'cb3', 'cb2'], alk: ['fo', 'ac', 'pr'] };
export const alpha = (pKs, c = 0.1) => { const k = 10 ** -pKs; return (-k + Math.sqrt(k * k + 4 * k * c)) / (2 * c); };

export function acidMol(id) {
  const a = ACIDS[id], R = a.n ? chain(a.n, a.subs) : { k: 'R1', e: 'H' };
  const mk = rz => grow({ k: 'Ca', e: 'C', h: 2, first: V(-1, 0, 0), c: [R, { k: 'Oa', e: 'O', o: 2 }, { k: 'Ob', e: 'O', c: [{ k: 'Hb', e: 'H', rz }] }] });
  const m1 = mk(106), m2 = mk(-106), d = m => m.atoms[m.keys.Hb][1].distanceTo(m.atoms[m.keys.Oa][1]);
  return d(m1) < d(m2) ? m1 : m2;
}
const PULL = { F: 1.25, Cl: 1, Br: 0.85 };
/** electron shifts: [keyFrom, keyTo, strength, push] – the electrons move towards keyTo */
export function shifts(id, alkyl) {
  const a = ACIDS[id], out = [], acc = {};
  const addB = (f, t, s, push) => { const k = f + '>' + t; acc[k] = acc[k] || { f, t, s: 0, push }; acc[k].s += s; };
  for (let i = 1; i <= a.n; i++) (a.subs[i] || []).forEach((e, j) => {
    const p = PULL[e]; if (!p) return;
    addB('R' + i, 'R' + i + 'abc'[j], p);
    for (let k = i; k >= 1; k--) addB(k > 1 ? 'R' + (k - 1) : 'Ca', 'R' + k, p * 0.45 ** (i - k + 1));
  });
  if (alkyl) for (let i = 1; i <= a.n; i++) addB('R' + i, i > 1 ? 'R' + (i - 1) : 'Ca', 0.35 * 0.6 ** (i - 1), true);
  for (const k in acc) out.push([acc[k].f, acc[k].t, acc[k].s, !!acc[k].push]);
  return out;
}

/* ---------- flat part ---------- */
function makeFlat(init) {
  const st = Object.assign({ series: 'cl', idx: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, sSer, sMol;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const cur = () => SERIES[st.series][Math.min(st.idx, SERIES[st.series].length - 1)];
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sSer = Controls.segmented({ label: () => T(STR.series), value: st.series, options: ['cl', 'hal', 'pos', 'alk'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('series')) { sSer.set(st.series); return; } st.series = v; st.idx = 0; update(); } });
    sMol = Controls.segmented({ label: () => T(STR.mol), value: st.idx, options: [0, 1, 2, 3].map(i => ({ value: i, label: () => { const id = SERIES[st.series][i]; return id ? ACIDS[id].f : ''; } })),
      onChange: v => { if (locked('mol')) { sMol.set(st.idx); return; } st.idx = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sSer.el, sMol.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg), ids = SERIES[st.series], X0 = 128, W = 156, px = p => X0 + W * p / 5, Y0 = 24, rh = 34;
    for (let p = 0; p <= 5; p++) {
      s.el('line', { x1: px(p), y1: Y0 - 6, x2: px(p), y2: Y0 + rh * ids.length - 8, style: 'stroke:var(--muted);stroke-opacity:0.25' });
      s.txt(px(p), Y0 + rh * ids.length + 6, String(p), 10, 'middle', 'var(--muted)', 600);
    }
    s.txt(X0 + W, Y0 + rh * ids.length + 20, T(STR.axis), 10, 'end', 'var(--muted)', 600);
    s.txt(X0, Y0 + rh * ids.length + 20, T(STR.stronger), 10, 'start', '#b4521f', 700);
    ids.forEach((id, i) => {
      const a = ACIDS[id], y = Y0 + rh * i, on = id === cur();
      if (st.hide && !on) { s.txt(X0 - 8, y + 4, a.f, 10.5, 'end', 'var(--muted)', 600); s.txt(X0 + W / 2, y + 4, '?', 11, 'middle', 'var(--muted)', 700); return; }
      s.txt(X0 - 8, y + 4, a.f, 10.5, 'end', on ? 'var(--text)' : 'var(--muted)', on ? 800 : 600);
      s.el('line', { x1: X0, y1: y, x2: px(a.pKs), y2: y, style: `stroke:${on ? '#d0632c' : 'var(--muted)'};stroke-width:${on ? 3 : 1.5};stroke-opacity:${on ? 0.9 : 0.4}` });
      s.el('circle', { cx: px(a.pKs), cy: y, r: on ? 5.5 : 4, style: `fill:${on ? '#d0632c' : 'var(--surface, #fff)'};stroke:${on ? '#d0632c' : 'var(--muted)'};stroke-width:1.4` });
      s.txt(px(a.pKs) + (a.pKs > 4.2 ? -8 : 8), y - 7, I18N.num(a.pKs, 2), 10, a.pKs > 4.2 ? 'end' : 'start', on ? '#b4521f' : 'var(--muted)', 700);
    });
  }
  function update() {
    const ids = SERIES[st.series];
    if (st.idx >= ids.length) st.idx = ids.length - 1;
    sSer.set(st.series); sMol.set(st.idx); sMol.relabel();
    sMol.el.querySelectorAll('button').forEach((b, i) => { b.style.display = i < ids.length ? '' : 'none'; });
    sSer.el.style.display = locked('series') ? 'none' : '';
    sMol.el.style.display = locked('mol') ? 'none' : '';
    const a = ACIDS[cur()], k = 10 ** -a.pKs;
    see('m:' + a.id);
    const e = Math.floor(Math.log10(k)), m = k / 10 ** e, sup = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
    const kS = `${I18N.num(m, 1)} · 10${String(e).split('').map(c => sup[c]).join('')}`;
    readout.textContent = T(STR.ro).replace('{n}', T(a.name) + ' ' + a.f).replace('{p}', I18N.num(a.pKs, 2)).replace('{k}', kS).replace('{a}', I18N.num(alpha(a.pKs) * 100, alpha(a.pKs) < 0.1 ? 1 : 0));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('series' in cfg) st.series = cfg.series;
      if ('idx' in cfg) st.idx = cfg.idx;
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.8, 2.2), target: V(0, 0.5, 0), fov: 34, minDistance: 0.9, maxDistance: 6, designAspect: 1.6, maxPolar: 1.55 });
  const { scene } = bench;
  const S = 0.2;
  const holder = new THREE.Group(); scene.add(holder);
  const coneG = new THREE.ConeGeometry(0.16, 0.42, 20);
  const pullM = new THREE.MeshStandardMaterial({ color: 0xe07a2a, emissive: 0x5a2600, roughness: 0.4 });
  const pushM = new THREE.MeshStandardMaterial({ color: 0x3f7fd0, emissive: 0x0d2448, roughness: 0.4 });
  const glowM = new THREE.MeshBasicMaterial({ color: 0xff8a3d, transparent: true, opacity: 0.22, depthWrite: false });
  const glow = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), glowM);
  const hLab = bench.label(V(0, 0, 0), { offset: V(0, 0.09, 0) });
  const hW = V(0, 0, 0); hLab.retarget(hW);
  let key = '', model = null, hIdx = 0;
  function rebuild(id, series) {
    if (model) holder.remove(model.group);
    const m = acidMol(id);
    const mol = { atoms: m.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: m.bonds };
    model = buildModel(mol, S); hIdx = m.keys.Hb;
    // centre the molecule (bounding box) above the table
    const box = new THREE.Box3(); model.pos.forEach(p => box.expandByPoint(p));
    const c = box.getCenter(V(0, 0, 0));
    model.group.position.set(-c.x, 0.55 - c.y, -c.z);
    holder.add(model.group);
    const P = k => model.pos[m.keys[k]];
    shifts(id, series === 'alk').forEach(([f, t, s, push]) => {
      const a = P(f), b = P(t), cone = new THREE.Mesh(coneG, push ? pushM : pullM);
      cone.position.copy(a).lerp(b, 0.5);
      cone.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize());
      cone.scale.setScalar(S * Math.min(1.5, 0.55 + 0.6 * s));
      model.group.add(cone);
    });
    // acidic H: glow; the O–H bond gets a cone towards O
    const pk = ACIDS[id].pKs, h = P('Hb'), o = P('Ob');
    const oc = new THREE.Mesh(coneG, pullM); oc.position.copy(h).lerp(o, 0.5); oc.quaternion.setFromUnitVectors(V(0, 1, 0), o.clone().sub(h).normalize());
    oc.scale.setScalar(S * (0.55 + 0.18 * (5 - pk))); model.group.add(oc);
    glow.scale.setScalar(S * (0.45 + 0.17 * (5 - pk))); glow.position.copy(h); model.group.add(glow);
  }
  bench.onFrame(() => {
    const st = flat.state, ids = SERIES[st.series], id = ids[Math.min(st.idx, ids.length - 1)], k = id + '|' + st.series;
    if (k !== key) { key = k; rebuild(id, st.series); }
    hW.copy(model.pos[hIdx]); model.group.localToWorld(hW); hLab.text = 'δ+'; hLab.show(true);
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.induct3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
