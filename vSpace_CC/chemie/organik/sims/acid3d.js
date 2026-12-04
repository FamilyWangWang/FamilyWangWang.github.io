/* Organische Chemie – Carbonsäuren / 羧酸 / carboxylic acids (ES module).
   view 'mol'  : one acid of the homologous series, n = 1…6 C atoms (methanoic … hexanoic acid), carboxyl group marked.
   view 'dimer': two molecules joined by two hydrogen bonds O–H···O=C (centrosymmetric dimer, H···O 1.65 Å).
   view 'ion'  : the carboxylate anion after giving away the proton: both C–O bonds equal (1.27 Å), the negative charge
                 spread over both O atoms (cloud).
   Geometry from orgkit.grow (C=O 1.21, C–O 1.34, O–H 0.96 Å; O–H syn to C=O).
   Boiling points (°C) acids n = 1…6: 101, 118, 141, 164, 186, 205; alcohols with the same molar mass (ethanol …
   heptan-1-ol: 46 … 116 g/mol): 78, 97, 117, 138, 157, 176.
   apply(cfg) keys: view, n, hideBp, reset, locked (any of 'view', 'n')
   seen: 'n:<n>', 'view:<v>'
   Registers window.Sims.acid3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, grow } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });

export const BP = [101, 118, 141, 164, 186, 205];
export const BPALC = [78, 97, 117, 138, 157, 176];
export const MM = [46, 60, 74, 88, 102, 116];
const NAMES = [
  L3('Methansäure (Ameisensäure)', '甲酸（蚁酸）', 'methanoic acid (formic acid)'),
  L3('Ethansäure (Essigsäure)', '乙酸（醋酸）', 'ethanoic acid (acetic acid)'),
  L3('Propansäure (Propionsäure)', '丙酸', 'propanoic acid'),
  L3('Butansäure (Buttersäure)', '丁酸（酪酸）', 'butanoic acid (butyric acid)'),
  L3('Pentansäure (Valeriansäure)', '戊酸', 'pentanoic acid'),
  L3('Hexansäure (Capronsäure)', '己酸', 'hexanoic acid')
];
const ANION = [
  L3('Methanoat (Formiat)', '甲酸根离子', 'methanoate (formate)'),
  L3('Ethanoat (Acetat)', '乙酸根离子（醋酸根）', 'ethanoate (acetate)'),
  L3('Propanoat', '丙酸根离子', 'propanoate'),
  L3('Butanoat', '丁酸根离子', 'butanoate'),
  L3('Pentanoat', '戊酸根离子', 'pentanoate'),
  L3('Hexanoat', '己酸根离子', 'hexanoate')
];
const ALC = ['Ethanol', 'Propan-1-ol', 'Butan-1-ol', 'Pentan-1-ol', 'Hexan-1-ol', 'Heptan-1-ol'];
const ALCZH = ['乙醇', '1-丙醇', '1-丁醇', '1-戊醇', '1-己醇', '1-庚醇'];
const SUB = d => String(d).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[c]);
export const formula = n => n === 1 ? 'HCOOH' : n === 2 ? 'CH₃COOH' : `C${SUB(n - 1)}H${SUB(2 * n - 1)}COOH`;
const SOL = n => n <= 4 ? L3('mit Wasser unbegrenzt mischbar', '与水以任意比例互溶', 'miscible with water in all proportions') : L3('in Wasser nur wenig löslich', '在水中溶解度很小', 'only slightly soluble in water');
const STR = {
  view: L3('Ansicht', '视图', 'View'),
  mol: L3('Molekül', '分子', 'molecule'), dimer: L3('zwei Moleküle', '两个分子', 'two molecules'), ion: L3('Säure-Anion', '酸根离子', 'acid anion'),
  n: L3('Anzahl C-Atome', '碳原子数', 'Number of C atoms'),
  carb: L3('Carboxylgruppe –COOH', '羧基 –COOH', 'carboxyl group –COOH'),
  hb: L3('Wasserstoffbrücke', '氢键', 'hydrogen bond'),
  neg: L3('negative Ladung auf beide O verteilt', '负电荷分布在两个 O 原子上', 'negative charge spread over both O'),
  bpT: L3('Siedetemperatur in °C', '沸点（°C）', 'Boiling point in °C'),
  acidL: L3('Carbonsäure', '羧酸', 'carboxylic acid'), alcL: L3('Alkohol gleicher Molekülmasse', '分子质量相同的醇', 'alcohol of the same molecular mass'),
  roMol: L3('{name} · {f} · M = {m} g/mol · Siedetemperatur {bp} · {sol}', '{name} · {f} · M = {m} g/mol · 沸点 {bp} · {sol}', '{name} · {f} · M = {m} g/mol · boiling point {bp} · {sol}'),
  roDim: L3('Zwei Moleküle {name} bilden über zwei Wasserstoffbrücken ein Paar (Dimer)', '两个{name}分子通过两个氢键结合成一对（二聚体）', 'Two molecules of {name} form a pair (dimer) via two hydrogen bonds'),
  roIon: L3('{an}: beide C–O-Bindungen gleich lang (127 pm), die negative Ladung ist auf beide O-Atome verteilt', '{an}：两个 C–O 键一样长（127 pm），负电荷分布在两个 O 原子上', '{an}: both C–O bonds equally long (127 pm), the negative charge is spread over both O atoms'),
  eqT: L3('Protolyse in Wasser', '在水中的质子转移', 'Protolysis in water'),
  lenT: L3('Bindungslängen', '键长', 'Bond lengths'),
  inAcid: L3('in der Säure', '在酸分子中', 'in the acid'), inIon: L3('im Anion', '在酸根离子中', 'in the anion'),
  view3: L3('Ziehen: drehen · grau C, weiß H, rot O · grüner Schein: Carboxylgruppe', '拖动：旋转 · 灰色 C，白色 H，红色 O · 绿色光晕：羧基', 'Drag: rotate · grey C, white H, red O · green glow: carboxyl group'),
  schem: L3('Eigenschaften', '性质', 'Properties')
};
const alcName = (n, lang) => lang === 'zh' ? ALCZH[n - 1] : lang === 'en' ? ALC[n - 1].replace('Ethanol', 'ethanol').replace(/^(\w+)-1-ol/, (m, a) => a.toLowerCase() + '-1-ol') : ALC[n - 1];

function makeFlat(init) {
  const st = Object.assign({ view: 'mol', n: 2, hideBp: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.view = Controls.segmented({ label: () => T(STR.view), value: st.view, options: ['mol', 'dimer', 'ion'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('view')) { ctl.view.set(st.view); return; } st.view = v; update(); } });
    ctl.view.el.classList.add('ctl-wrap');
    ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 6, value: st.n, onChange: v => { if (locked('n')) { ctl.n.set(st.n); return; } st.n = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.view.el, ctl.n.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 184');
    const s = svgKit(svg);
    if (st.view === 'ion') {
      s.txt(10, 22, T(STR.eqT), 12, 'start', 'var(--muted)', 700);
      const R = st.n === 1 ? 'H' : st.n === 2 ? 'CH₃' : `C${SUB(st.n - 1)}H${SUB(2 * st.n - 1)}`;
      s.txt(10, 46, `${R}COOH + H₂O ⇌ ${R}COO⁻ + H₃O⁺`, st.n > 2 ? 12.5 : 14, 'start', 'var(--text)', 700);
      s.txt(10, 84, T(STR.lenT), 12, 'start', 'var(--muted)', 700);
      s.txt(10, 108, `${T(STR.inAcid)}: C=O 121 pm, C–O 134 pm`, 13.5, 'start', 'var(--text)', 700);
      s.txt(10, 132, `${T(STR.inIon)}: 2 × C–O 127 pm`, 13.5, 'start', '#2f6fae', 700);
      s.txt(10, 162, T(STR.neg), 12, 'start', 'var(--muted)', 600);
      return;
    }
    // boiling point chart
    s.txt(10, 16, T(STR.bpT), 12, 'start', 'var(--text)', 700);
    const X0 = 36, Yb = 148, Hs = 112, sc = v => Hs * v / 220, w = 40;
    [0, 100, 200].forEach(v => { s.el('line', { x1: X0 - 4, y1: Yb - sc(v), x2: 296, y2: Yb - sc(v), style: 'stroke:var(--line);stroke-width:1' }); s.txt(X0 - 7, Yb - sc(v) + 4, String(v), 10, 'end', 'var(--muted)', 600); });
    for (let i = 0; i < 6; i++) {
      const x = X0 + 4 + i * 43, cur = i + 1 === st.n;
      if (!st.hideBp || !cur) {
        s.el('rect', { x, y: Yb - sc(BP[i]), width: w / 2, height: sc(BP[i]), style: `fill:${cur ? '#3f7d3a' : '#9cc49a'}` });
        s.el('rect', { x: x + w / 2, y: Yb - sc(BPALC[i]), width: w / 2 - 4, height: sc(BPALC[i]), style: `fill:${cur ? '#7a828c' : '#c4c9cf'}` });
        if (cur) s.txt(x + w / 4, Yb - sc(BP[i]) - 4, String(BP[i]), 11, 'middle', '#3f7d3a', 700);
        if (cur) s.txt(x + w * 0.73, Yb - sc(BPALC[i]) - 4, String(BPALC[i]), 11, 'middle', '#5a626c', 700);
      } else s.txt(x + w / 2 - 2, Yb - 30, '?', 18, 'middle', 'var(--muted)', 700);
      s.txt(x + w / 2 - 2, Yb + 14, 'C' + (i + 1), 11, 'middle', cur ? 'var(--text)' : 'var(--muted)', 700);
    }
    s.el('rect', { x: 10, y: 166, width: 10, height: 10, style: 'fill:#3f7d3a' }); s.txt(24, 175, T(STR.acidL), 11, 'start', 'var(--muted)', 600);
    s.el('rect', { x: 110, y: 166, width: 10, height: 10, style: 'fill:#7a828c' }); s.txt(124, 175, T(STR.alcL), 11, 'start', 'var(--muted)', 600);
  }
  function update() {
    ctl.view.set(st.view); ctl.view.disable(locked('view'));
    ctl.n.set(st.n); ctl.n.disable(locked('n'));
    see('n:' + st.n); see('view:' + st.view);
    const name = T(NAMES[st.n - 1]), lang = I18N.lang;
    readout.textContent = st.view === 'mol'
      ? T(STR.roMol).replace('{name}', name).replace('{f}', formula(st.n)).replace('{m}', MM[st.n - 1]).replace('{bp}', st.hideBp ? '?' : BP[st.n - 1] + ' °C').replace('{sol}', T(SOL(st.n))) + (st.hideBp ? '' : ` (${alcName(st.n, lang)}: ${BPALC[st.n - 1]} °C)`)
      : st.view === 'dimer' ? T(STR.roDim).replace('{name}', name) : T(STR.roIon).replace('{an}', T(ANION[st.n - 1]));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      for (const k of ['view', 'n', 'hideBp']) if (k in cfg) st[k] = cfg[k];
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.view.relabel(); ctl.n.relabel(); update(); }
  };
}

/* ---------- molecules ---------- */
const Hk = k => ({ k, e: 'H' });
function chain(len) {
  let node = null;
  for (let i = len; i >= 1; i--) {
    const z = i % 2 === 1 ? 1 : -1;
    node = node ? { k: 'R' + i, e: 'C', zig: z, c: [node, Hk('R' + i + 'a'), Hk('R' + i + 'b')] } : { k: 'R' + i, e: 'C', c: [Hk('R' + i + 'a'), Hk('R' + i + 'b'), Hk('R' + i + 'c')] };
  }
  return node;
}
/** carboxylic acid with n C atoms; keys Ca (carboxyl C), Oa (=O), Ob (–O–), Hb (acidic H) */
export function acid(n) {
  const R = n > 1 ? chain(n - 1) : Hk('R1');
  const mk = rz => grow({ k: 'Ca', e: 'C', h: 2, c: [{ k: 'Oa', e: 'O', o: 2 }, R, { k: 'Ob', e: 'O', c: [{ k: 'Hb', e: 'H', rz }] }] });
  // O–H syn to C=O: of the two in-plane choices take the one with H closer to Oa
  const a = mk(106), b = mk(-106);
  const d = m => m.atoms[m.keys.Hb][1].distanceTo(m.atoms[m.keys.Oa][1]);
  return d(a) < d(b) ? a : b;
}
/** the anion: without Hb, both C–O 1.27 Å along the old bond directions */
export function anion(n) {
  const m = acid(n), ca = m.atoms[m.keys.Ca][1];
  ['Oa', 'Ob'].forEach(k => { const p = m.atoms[m.keys[k]][1]; p.copy(ca.clone().add(p.clone().sub(ca).normalize().multiplyScalar(1.27))); });
  const ih = m.keys.Hb;
  const atoms = m.atoms.filter((_, i) => i !== ih), map = i => i > ih ? i - 1 : i;
  const bonds = m.bonds.filter(([i, j]) => i !== ih && j !== ih).map(([i, j, o]) => [map(i), map(j), o === 2 ? 1 : o]);
  const keys = {}; for (const k in m.keys) if (k !== 'Hb') keys[k] = map(m.keys[k]);
  return { atoms, bonds, keys };
}
/** centrosymmetric dimer: the second molecule is the first turned by 180° about z through the centre */
export function dimer(n) {
  const m = acid(n), P = k => m.atoms[m.keys[k]][1];
  const u = P('Hb').clone().sub(P('Ob')).normalize();
  const oa2 = P('Hb').clone().addScaledVector(u, 1.65);
  const c = oa2.clone().add(P('Oa')).multiplyScalar(0.5);
  const atoms = [...m.atoms.map(([e, p]) => [e, p.clone()]), ...m.atoms.map(([e, p]) => [e, V(2 * c.x - p.x, 2 * c.y - p.y, p.z)])];
  const N = m.atoms.length;
  const bonds = [...m.bonds, ...m.bonds.map(([i, j, o]) => [i + N, j + N, o])];
  const hb = [[m.keys.Hb, m.keys.Oa + N], [m.keys.Hb + N, m.keys.Oa]];
  return { atoms, bonds, hb, keys: m.keys, N };
}

/* ---------- 3D ---------- */
const CY = 0.55;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.2, 2.6), target: V(0, CY - 0.05, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(0, CY, 0); scene.add(holder);
  const ball = new THREE.SphereGeometry(1, 24, 16);
  const glowM = new THREE.MeshStandardMaterial({ color: 0x4fbf5a, transparent: true, opacity: 0.24, depthWrite: false });
  const negM = new THREE.MeshStandardMaterial({ color: 0x3f6fff, transparent: true, opacity: 0.28, depthWrite: false });
  const hbM = new THREE.MeshStandardMaterial({ color: 0x3f8fe0, emissive: 0x0a3060 });
  const labC = bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }), labH = bench.label(V(0, 0, 0), { offset: V(0, 0, 0) });
  let key = '';
  function sync() {
    const st = flat.state, k = [st.view, st.n, I18N.lang].join('|');
    if (k === key) return; key = k;
    holder.clear(); labC.show(false); labH.show(false);
    const m = st.view === 'dimer' ? dimer(st.n) : st.view === 'ion' ? anion(st.n) : acid(st.n);
    const xs = m.atoms.map(a => a[1].x), ys = m.atoms.map(a => a[1].y);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    const span = Math.max(Math.max(...xs) - Math.min(...xs), (Math.max(...ys) - Math.min(...ys)) * 1.6);
    const SC = Math.min(0.26, 2.3 / (span + 1.5));
    const P = p => V(p.x - cx, p.y - cy, p.z).multiplyScalar(SC);
    const model = buildModel({ atoms: m.atoms.map(([e, p]) => [e, p.x - cx, p.y - cy, p.z]), bonds: m.bonds }, SC);
    holder.add(model.group);
    const at = k => P(m.atoms[m.keys[k]][1]);
    if (st.view === 'ion') {
      // delocalised charge: an ellipsoid over O–C–O
      const a = at('Oa'), b = at('Ob'), c = at('Ca');
      const mid = a.clone().add(b).multiplyScalar(0.5).lerp(c, 0.25);
      const e = new THREE.Mesh(ball, negM); e.position.copy(mid);
      e.scale.set(a.distanceTo(b) * 0.66, 0.5 * SC, 0.42 * SC);
      e.quaternion.setFromUnitVectors(V(1, 0, 0), b.clone().sub(a).normalize());
      holder.add(e);
      labC.retarget(mid.clone().add(holder.position).add(V(0, 0.25 * SC + 0.08, 0))); labC.text = '−'; labC.show(true);
    } else {
      const glow = (c, o1, o2) => { const g = new THREE.Mesh(ball, glowM); g.scale.setScalar(1.05 * SC); g.position.copy(c).add(o1).add(o2).multiplyScalar(1 / 3); holder.add(g); };
      glow(at('Ca'), at('Oa'), at('Ob'));
      if (st.view === 'dimer') {
        const N = m.N, Q = i => P(m.atoms[i][1]);
        glow(Q(m.keys.Ca + N), Q(m.keys.Oa + N), Q(m.keys.Ob + N));
        m.hb.forEach(([i, j]) => {
          const a = Q(i), b = Q(j);
          for (let s = 1; s < 6; s++) { const d = new THREE.Mesh(ball, hbM); d.scale.setScalar(0.07 * SC); d.position.copy(a).lerp(b, s / 6); holder.add(d); }
        });
        const a = Q(m.hb[0][0]), b = Q(m.hb[0][1]);
        labH.retarget(a.clone().lerp(b, 0.5).add(holder.position).add(V(0, 0.09, 0))); labH.text = T(STR.hb); labH.show(true);
      } else {
        labC.retarget(at('Ca').add(holder.position).add(V(0, 0.42 * SC + 0.1, 0))); labC.text = T(STR.carb); labC.show(true);
      }
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.acid3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view3);
