/* Organische Chemie – Ester / 酯 / esters (ES module).
   A carboxylic acid (methanoic, ethanoic, butanoic) and an alcohol (methanol, ethanol, pentan-1-ol) react to an ester
   and water (catalyst: conc. sulfuric acid). The water forms from the OH of the acid and the H of the alcohol's OH
   group (shown by ¹⁸O labelling: the alcohol's O stays in the ester). Geometry: the ester is grown with orgkit.grow
   (planar zigzag chains); acid and alcohol are cut out of it, so the animation (blend, p 0 → 1) only moves atoms.
   Equilibrium: K = 4 (ethanoic acid + ethanol; similar for the other pairs). With 1 mol acid and n mol alcohol the
   ester formed is x = [4(1+n) − √(16(1+n)² − 48n)] / 6 mol: n = 1 → 67 %, 2 → 85 %, 3 → 90 %, 4 → 93 %, 5 → 95 %.
   Smells (school tables; '–' where none is given): ethyl methanoate rum, ethyl ethanoate glue / nail polish remover,
   pentyl ethanoate pear / banana, methyl butanoate apple, ethyl butanoate pineapple, pentyl butanoate apricot.
   apply(cfg) keys: acid ('ameise' | 'essig' | 'butter'), alc ('methanol' | 'ethanol' | 'pentanol'), reacted (bool, no
                    animation), n (1…5), mark (bool, ¹⁸O label on the alcohol's O), hide (no yield), reset (clears seen),
                    locked (any of 'acid', 'alc', 'react', 'n', 'mark')
   seen: 'react:<acid>:<alc>', 'n:<n>'
   Registers window.Sims.ester3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, grow, blend } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
export const ACIDS = {
  ameise: { n: L3('Methansäure', '甲酸', 'methanoic acid'), r: 'H', len: 0, st: L3('Methansäure', '甲酸', 'methanoate') },
  essig: { n: L3('Ethansäure', '乙酸', 'ethanoic acid'), r: 'CH₃', len: 1, st: L3('Ethansäure', '乙酸', 'ethanoate') },
  butter: { n: L3('Butansäure', '丁酸', 'butanoic acid'), r: 'C₃H₇', len: 3, st: L3('Butansäure', '丁酸', 'butanoate') }
};
export const ALCS = {
  methanol: { n: L3('Methanol', '甲醇', 'methanol'), r: 'CH₃', len: 1, st: L3('methylester', '甲酯', 'methyl') },
  ethanol: { n: L3('Ethanol', '乙醇', 'ethanol'), r: 'C₂H₅', len: 2, st: L3('ethylester', '乙酯', 'ethyl') },
  pentanol: { n: L3('Pentan-1-ol', '1-戊醇', 'pentan-1-ol'), r: 'C₅H₁₁', len: 5, st: L3('pentylester', '戊酯', 'pentyl') }
};
const SMELL = {
  ameise: { methanol: null, ethanol: L3('Rum', '朗姆酒', 'rum'), pentanol: null },
  essig: { methanol: null, ethanol: L3('Klebstoff, Nagellackentferner', '胶水、洗甲水', 'glue, nail polish remover'), pentanol: L3('Birne, Banane', '梨、香蕉', 'pear, banana') },
  butter: { methanol: L3('Apfel', '苹果', 'apple'), ethanol: L3('Ananas', '菠萝', 'pineapple'), pentanol: L3('Aprikose', '杏', 'apricot') }
};
export const esterName = (a, b, lang) => lang === 'en' ? ALCS[b].st.en + ' ' + ACIDS[a].st.en : lang === 'zh' ? ACIDS[a].st.zh + ALCS[b].st.zh : ACIDS[a].st.de + ALCS[b].st.de;
export const yieldOf = n => (4 * (1 + n) - Math.sqrt(16 * (1 + n) ** 2 - 48 * n)) / 6;
const STR = {
  acid: L3('Säure', '酸', 'Acid'),
  alc: L3('Alkohol', '醇', 'Alcohol'),
  react: L3('Reagieren lassen (H₂SO₄)', '开始反应（H₂SO₄）', 'Let react (H₂SO₄)'),
  back: L3('Neuer Ansatz', '重新配料', 'New mixture'),
  mark: L3('O-Atom des Alkohols markieren (¹⁸O)', '标记醇的 O 原子（¹⁸O）', 'Label the alcohol’s O atom (¹⁸O)'),
  n: L3('Alkohol in mol (auf 1 mol Säure)', '醇的物质的量（mol，每 1 mol 酸）', 'Alcohol in mol (per 1 mol acid)'),
  ro0: L3('{a} + {b} · noch keine Reaktion', '{a} + {b} · 尚未反应', '{a} + {b} · no reaction yet'),
  ro1: L3('{e} · Geruch: {s}', '{e} · 气味：{s}', '{e} · smell: {s}'),
  roY: L3(' · Gleichgewicht: {y} % der Säure verestert', ' · 平衡时：{y}% 的酸生成了酯', ' · equilibrium: {y} % of the acid esterified'),
  nos: L3('–', '–', '–'),
  water: L3('Wasser', '水', 'water'),
  eqN: L3('Säure + Alkohol ⇌ Ester + Wasser', '酸 + 醇 ⇌ 酯 + 水', 'acid + alcohol ⇌ ester + water'),
  yT: L3('Gleichgewicht: {n} mol Alkohol auf 1 mol Säure', '平衡：每 1 mol 酸配 {n} mol 醇', 'Equilibrium: {n} mol alcohol per 1 mol acid'),
  yE: L3('Ester', '酯', 'ester'),
  yA: L3('übrige Säure', '剩余的酸', 'acid left'),
  view: L3('Ziehen: drehen · grau C, weiß H, rot O', '拖动：旋转 · 灰色 C，白色 H，红色 O', 'Drag: rotate · grey C, white H, red O'),
  schem: L3('Gleichung und Gleichgewicht', '反应方程式与平衡', 'Equation and equilibrium')
};
export const esterFormula = (a, b) => (ACIDS[a].r === 'H' ? 'H' : ACIDS[a].r) + 'COO' + ALCS[b].r;

/* ---------- molecules ---------- */
const H = k => ({ k, e: 'H' });
/** alkyl chain of len C atoms, keys p1…p<len>; z0 = zig side of the first atom */
function chain(p, len, z0) {
  let node = null;
  for (let i = len; i >= 1; i--) {
    const z = i % 2 === 1 ? z0 : -z0;
    node = node ? { k: p + i, e: 'C', zig: z, c: [node, H(p + i + 'a'), H(p + i + 'b')] } : { k: p + i, e: 'C', c: [H(p + i + 'a'), H(p + i + 'b'), H(p + i + 'c')] };
  }
  return node;
}
function pick(m, keys) {
  const map = {}, atoms = [], kk = {};
  keys.forEach(k => { const i = m.keys[k]; if (i == null) return; map[i] = atoms.length; kk[k] = atoms.length; atoms.push([m.atoms[i][0], m.atoms[i][1].clone()]); });
  const bonds = m.bonds.filter(([i, j]) => map[i] != null && map[j] != null).map(([i, j, o]) => [map[i], map[j], o]);
  return { atoms, bonds, keys: kk };
}
function join(...ms) {
  const atoms = [], bonds = [], keys = {};
  ms.forEach(m => { const o = atoms.length; m.atoms.forEach(a => atoms.push(a)); m.bonds.forEach(([i, j, b]) => bonds.push([i + o, j + o, b])); for (const k in m.keys) keys[k] = m.keys[k] + o; });
  return { atoms, bonds, keys };
}
const shift = (m, d) => { m.atoms.forEach(a => a[1].add(d)); return m; };
const addAtom = (m, k, e, p, to, o = 1) => { m.atoms.push([e, p]); m.keys[k] = m.atoms.length - 1; m.bonds.push([m.keys[to], m.atoms.length - 1, o]); };
/** { A: acid + alcohol, B: ester + water } with shared keys */
export function reaction(a, b) {
  const R = ACIDS[a].len ? chain('R', ACIDS[a].len, 1) : H('R1');
  const ester = grow({ k: 'Ca', e: 'C', h: 2, c: [{ k: 'Oa', e: 'O', o: 2 }, R, { k: 'Ob', e: 'O', zig: -1, c: [chain('B', ALCS[b].len, 1)] }] });
  const all = Object.keys(ester.keys), rk = all.filter(k => k[0] === 'R'), bk = all.filter(k => k[0] === 'B');
  const ca = ester.atoms[ester.keys.Ca][1], ob = ester.atoms[ester.keys.Ob][1], u = ob.clone().sub(ca).normalize();
  // acid: Ca, Oa, R + OH in the place of Ob
  const acid = pick(ester, ['Ca', 'Oa', ...rk]);
  const ox = ca.clone().addScaledVector(u, 1.34);
  addAtom(acid, 'Ox', 'O', ox, 'Ca');
  addAtom(acid, 'Hx', 'H', ox.clone().add(V(Math.cos(0.707), Math.sin(0.707), 0).multiplyScalar(0.96)), 'Ox');
  // alcohol: Ob + chain, H pointing back to where Ca was
  const alc = pick(ester, ['Ob', ...bk]);
  addAtom(alc, 'Hb', 'H', ob.clone().addScaledVector(u, -0.96), 'Ob');
  const A = join(shift(acid, V(-1.5, 0, 0)), shift(alc, V(1.4, 0.2, 0)));
  // water below the ester's O
  const w = ca.clone().add(V(0.9, -2.7, 0));
  const water = { atoms: [['O', w], ['H', w.clone().add(V(-0.76, -0.59, 0))], ['H', w.clone().add(V(0.76, -0.59, 0))]], bonds: [[0, 1, 1], [0, 2, 1]], keys: { Ox: 0, Hx: 1, Hb: 2 } };
  const B = join(ester, water);
  return { A, B };
}

function makeFlat(init) {
  const st = Object.assign({ acid: 'essig', alc: 'ethanol', reacted: false, p: 0, target: null, n: 1, mark: false, hide: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bR, bB;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const run = animator(st, 'p', 0.45, () => { if (st.p >= 1 && st.target == null) { st.reacted = true; see('react:' + st.acid + ':' + st.alc); } update(); });
  const busy = () => st.target != null;
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    const seg = (k, keys, names) => {
      ctl[k] = Controls.segmented({ label: () => T(STR[k]), value: st[k], options: keys.map(x => ({ value: x, label: () => T(names[x].n) })),
        onChange: v => { if (locked(k) || busy()) { ctl[k].set(st[k]); return; } st[k] = v; st.reacted = false; st.p = 0; update(); } });
      ctl[k].el.classList.add('ctl-wrap');
    };
    seg('acid', ['ameise', 'essig', 'butter'], ACIDS);
    seg('alc', ['methanol', 'ethanol', 'pentanol'], ALCS);
    ctl.mark = Controls.toggle({ label: () => T(STR.mark), value: st.mark, onChange: v => { if (locked('mark')) { ctl.mark.set(st.mark); return; } st.mark = v; update(); } });
    ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 5, value: st.n, onChange: v => { if (locked('n')) { ctl.n.set(st.n); return; } st.n = v; update(); } });
    bR = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (locked('react') || st.reacted || busy()) return; st.p = 0; run(1); update(); } });
    bB = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (locked('react') || busy()) return; st.reacted = false; st.p = 0; update(); } });
    row = el('div', { class: 'lens-ctl' }, bR, bB);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.acid.el, ctl.alc.el, row, ctl.mark.el, ctl.n.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), A = ACIDS[st.acid], B = ALCS[st.alc];
    const eq = (A.r === 'H' ? 'H' : A.r) + 'COOH + ' + B.r + 'OH ⇌ ' + esterFormula(st.acid, st.alc) + ' + H₂O';
    s.txt(170, 30, eq, eq.length > 34 ? 11.5 : 13, 'middle', 'var(--text)', 700);
    s.txt(170, 50, T(STR.eqN), 10.5, 'middle', 'var(--muted)', 600);
    s.txt(170, 84, T(STR.yT).replace('{n}', st.n), 11, 'middle', 'var(--text)', 600);
    const X0 = 30, W = 280, y0 = 96, h = 24, f = yieldOf(st.n);
    s.el('rect', { x: X0, y: y0, width: W, height: h, rx: 4, style: 'fill:var(--line)' });
    if (st.hide) s.txt(X0 + W / 2, y0 + 17, '?', 16, 'middle', 'var(--muted)', 700);
    else {
      s.el('rect', { x: X0, y: y0, width: W * f, height: h, rx: 4, style: 'fill:#3f7d3a' });
      s.txt(X0 + W * f / 2, y0 + 16, T(STR.yE) + ' ' + Math.round(f * 100) + ' %', 11, 'middle', '#fff', 700);
      if (1 - f > 0.12) s.txt(X0 + W * f + W * (1 - f) / 2, y0 + 16, Math.round((1 - f) * 100) + ' %', 10, 'middle', 'var(--muted)', 700);
    }
    [0, 50, 100].forEach(v => s.txt(X0 + W * v / 100, y0 + h + 14, v + ' %', 9, 'middle', 'var(--muted)', 500));
    if (!st.hide) s.txt(X0 + W, y0 - 4, '▮ ' + T(STR.yA), 9, 'end', 'var(--muted)', 600);
  }
  function update() {
    see('n:' + st.n);
    const b = busy();
    ['acid', 'alc'].forEach(k => { ctl[k].set(st[k]); ctl[k].disable(locked(k) || b); });
    ctl.mark.set(st.mark); ctl.mark.disable(locked('mark'));
    ctl.n.set(st.n); ctl.n.disable(locked('n'));
    ctl.mark.el.style.display = locked('mark') ? 'none' : '';
    bR.textContent = T(STR.react); bB.textContent = T(STR.back);
    bR.disabled = locked('react') || st.reacted || b; bB.disabled = locked('react') || !st.reacted || b;
    row.style.display = locked('react') ? 'none' : '';
    const sm = SMELL[st.acid][st.alc];
    readout.textContent = st.reacted
      ? T(STR.ro1).replace('{e}', esterName(st.acid, st.alc, I18N.lang)).replace('{s}', sm ? T(sm) : T(STR.nos)) + (st.hide ? '' : T(STR.roY).replace('{y}', Math.round(yieldOf(st.n) * 100)))
      : T(STR.ro0).replace('{a}', T(ACIDS[st.acid].n)).replace('{b}', T(ALCS[st.alc].n));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['acid', 'alc', 'n', 'mark', 'hide'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      if ('reacted' in cfg) { st.reacted = cfg.reacted; st.p = 0; st.target = null; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ['acid', 'alc', 'mark', 'n'].forEach(k => ctl[k].relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.48;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.2, 2.5), target: V(0, CY - 0.05, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(0, CY, 0); scene.add(holder);
  const glowM = new THREE.MeshStandardMaterial({ color: 0x4f8fe0, transparent: true, opacity: 0.22, depthWrite: false });
  const ball = new THREE.SphereGeometry(1, 20, 14);
  const labO = bench.label(V(0, 0, 0), { offset: V(0, 0.09, 0), className: 'is-spot' });
  const labW = bench.label(V(0, 0, 0), { offset: V(0, 0.12, 0) });
  const labA = bench.label(V(0, 0, 0), { offset: V(0, 0.3, 0) }), labB = bench.label(V(0, 0, 0), { offset: V(0, 0.3, 0) });
  let key = '', R = null, rk = '';
  function sync() {
    const st = flat.state, k0 = st.acid + st.alc;
    if (k0 !== rk) { R = reaction(st.acid, st.alc); rk = k0; }
    const t = st.reacted ? 1 : st.p, k2 = [k0, t.toFixed(3), st.mark, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    holder.clear();
    // fit: widest of the two states
    const xs = [...R.A.atoms, ...R.B.atoms].map(a => a[1].x), ys = R.B.atoms.map(a => a[1].y);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
    const SC = Math.min(0.2, 2.1 / (Math.max(...xs) - Math.min(...xs) + 1.5));
    const m = blend(R.A, R.B, t, null);
    const model = buildModel({ atoms: m.atoms.map(([e, x, y, z]) => [e, x - cx, y - cy, z]), bonds: m.bonds }, SC);
    holder.add(model.group);
    const P = i => V(m.atoms[i][1] - cx, m.atoms[i][2] - cy, m.atoms[i][3]).multiplyScalar(SC).add(holder.position);
    // index of a key in the blended list: A atoms come first, in A order
    const iA = k => R.A.keys[k];
    const ob = P(iA('Ob'));
    labO.retarget(ob); labO.text = '¹⁸O'; labO.show(st.mark);
    if (t >= 1) {
      const w = P(iA('Ox'));
      [iA('Ox'), iA('Hx'), iA('Hb')].forEach(i => { const g = new THREE.Mesh(ball, glowM); g.scale.setScalar(0.38 * SC * (i === iA('Ox') ? 1.25 : 1)); g.position.copy(P(i)).sub(holder.position); holder.add(g); });
      labW.retarget(w); labW.text = T(STR.water); labW.show(true);
      labA.retarget(P(iA('Ca'))); labA.text = esterName(st.acid, st.alc, I18N.lang); labA.show(true); labB.show(false);
    } else {
      labW.show(false);
      labA.retarget(P(iA('Ca'))); labA.text = T(ACIDS[st.acid].n); labA.show(t === 0);
      labB.retarget(ob); labB.text = T(ALCS[st.alc].n); labB.show(t === 0);
    }
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.ester3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
