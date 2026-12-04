/* Organische Chemie – Oxidation der Alkohole / 醇的氧化 / oxidation of alcohols (ES module).
   Three alcohols: primary ethanol, secondary propan-2-ol, tertiary 2-methylpropan-2-ol. Two tests on the bench:
     CuO wire (black, heated) dipped into the alcohol: primary and secondary alcohols are oxidised (the wire turns
       copper-red, CuO → Cu), tertiary alcohols do not react. Not offered once the alcohol is oxidised.
     Fehling's solution (blue): positive only for aldehydes (brick-red Cu2O; the aldehyde becomes the carboxylic acid –
       in the alkaline solution actually its anion), negative for alcohols and ketones.
   Molecules are grown with orgkit.grow and blended (shared atom keys) while the test runs, so the leaving H atoms
   fly to the wire and the new O atom appears. Oxidation number of the C atom bonded to O:
     ethanol −I → ethanal +I → ethanoic acid +III; propan-2-ol 0 → propanone +II; 2-methylpropan-2-ol +I.
   apply(cfg) keys: alc ('prim' | 'sek' | 'tert'), stage (0…2, jumps without animation), reset (clears seen),
                    locked (any of 'alc', 'cuo', 'feh')
   seen: 'alc:<a>', '<test>:<a><stage>:<+|->' (test cuo or feh, stage before the test)
   Registers window.Sims.oxid3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, grow, blend } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  alc: L3('Alkohol', '醇', 'Alcohol'),
  prim: L3('primär: Ethanol', '伯醇：乙醇', 'primary: ethanol'),
  sek: L3('sekundär: Propan-2-ol', '仲醇：2-丙醇', 'secondary: propan-2-ol'),
  tert: L3('tertiär: 2-Methylpropan-2-ol', '叔醇：2-甲基-2-丙醇', 'tertiary: 2-methylpropan-2-ol'),
  cuo: L3('CuO-Draht eintauchen', '插入 CuO 铜丝', 'Dip the CuO wire'),
  feh: L3('Fehling-Probe', '斐林试验', 'Fehling test'),
  fresh: L3('Neue Probe', '换新样品', 'New sample'),
  ro: L3('{name} ({cls}) · Oxidationszahl des C-Atoms am O: {oz}', '{name}（{cls}）· 与 O 相连的 C 原子的氧化数：{oz}', '{name} ({cls}) · oxidation number of the C atom bonded to O: {oz}'),
  cuoP: L3('CuO: Reaktion – der Draht wird kupferrot.', 'CuO：发生反应——铜丝变成紫红色。', 'CuO: reaction – the wire turns copper-red.'),
  cuoN: L3('CuO: keine Reaktion – der Draht bleibt schwarz.', 'CuO：没有反应——铜丝仍是黑色。', 'CuO: no reaction – the wire stays black.'),
  fehP: L3('Fehling: positiv – ziegelroter Niederschlag.', '斐林试验：阳性——生成砖红色沉淀。', 'Fehling: positive – brick-red precipitate.'),
  fehN: L3('Fehling: negativ – die Lösung bleibt blau.', '斐林试验：阴性——溶液仍是蓝色。', 'Fehling: negative – the solution stays blue.'),
  none: L3('keine Reaktion', '不反应', 'no reaction'),
  ozL: L3('Oxidationszahl', '氧化数', 'oxidation number'),
  wire: L3('CuO-Draht', 'CuO 铜丝', 'CuO wire'),
  fehL: L3('Fehling', '斐林试剂', 'Fehling'),
  view: L3('Ziehen: drehen · grau C, weiß H, rot O · gelb: H-Atome am C-Atom mit dem O', '拖动：旋转 · 灰色 C，白色 H，红色 O · 黄色：与 O 相连的 C 原子上的 H 原子', 'Drag: rotate · grey C, white H, red O · yellow: H atoms on the C atom bonded to O'),
  schem: L3('Oxidationsreihe', '氧化过程', 'Oxidation series')
};
const CLS = {
  alk: { prim: L3('primärer Alkohol', '伯醇', 'primary alcohol'), sek: L3('sekundärer Alkohol', '仲醇', 'secondary alcohol'), tert: L3('tertiärer Alkohol', '叔醇', 'tertiary alcohol') },
  ald: L3('Aldehyd', '醛', 'aldehyde'), ket: L3('Keton', '酮', 'ketone'), acid: L3('Carbonsäure', '羧酸', 'carboxylic acid')
};
export const SERIES = {
  prim: [
    { f: 'CH₃–CH₂–OH', n: L3('Ethanol', '乙醇', 'ethanol'), cls: 'alk', oz: '−I' },
    { f: 'CH₃–CHO', n: L3('Ethanal', '乙醛', 'ethanal'), cls: 'ald', oz: '+I' },
    { f: 'CH₃–COOH', n: L3('Ethansäure', '乙酸', 'ethanoic acid'), cls: 'acid', oz: '+III' }
  ],
  sek: [
    { f: 'CH₃–CHOH–CH₃', n: L3('Propan-2-ol', '2-丙醇', 'propan-2-ol'), cls: 'alk', oz: '0' },
    { f: 'CH₃–CO–CH₃', n: L3('Propanon', '丙酮', 'propanone'), cls: 'ket', oz: '+II' }
  ],
  tert: [{ f: '(CH₃)₃C–OH', n: L3('2-Methylpropan-2-ol', '2-甲基-2-丙醇', '2-methylpropan-2-ol'), cls: 'alk', oz: '+I' }]
};
const clsName = (a, s) => { const c = SERIES[a][s].cls; return c === 'alk' ? CLS.alk[a] : CLS[c]; };

/* ---------- molecules ---------- */
const H = k => ({ k, e: 'H' });
const methyl = k => ({ k, e: 'C', c: [0, 1, 2].map(i => H(k + 'h' + i)) });
const OHg = () => ({ k: 'O', e: 'O', c: [{ k: 'HO', e: 'H', rz: 109.5 }] });
export function molOf(alc, stage) {
  if (alc === 'prim') {
    if (stage === 0) return grow({ k: 'C', e: 'C', c: [OHg(), methyl('M1'), H('Ha'), H('Hb')] });
    if (stage === 1) return grow({ k: 'C', e: 'C', h: 2, c: [{ k: 'O', e: 'O', o: 2 }, methyl('M1'), H('Ha')] });
    return grow({ k: 'C', e: 'C', h: 2, c: [{ k: 'O', e: 'O', o: 2 }, methyl('M1'), { k: 'O2', e: 'O', c: [{ k: 'Ha', e: 'H', rz: -109.5 }] }] });
  }
  if (alc === 'sek') {
    if (stage === 0) return grow({ k: 'C', e: 'C', c: [OHg(), methyl('M1'), methyl('M2'), H('Ha')] });
    return grow({ k: 'C', e: 'C', h: 2, c: [{ k: 'O', e: 'O', o: 2 }, methyl('M1'), methyl('M2')] });
  }
  return grow({ k: 'C', e: 'C', c: [OHg(), methyl('M1'), methyl('M2'), methyl('M3')] });
}
/** result of a test on (alc, stage): true = reaction */
export const reacts = (test, alc, stage) => test === 'cuo' ? stage === 0 && alc !== 'tert' : alc === 'prim' && stage === 1;

function makeFlat(init) {
  const st = Object.assign({ alc: 'prim', stage: 0, p: 0, target: null, test: null, pos: false, wire: 'ox', feh: 'blue', last: null, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bC, bF, bN;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const fresh = () => { st.stage = 0; st.p = 0; st.target = null; st.test = null; st.wire = 'ox'; st.feh = 'blue'; st.last = null; };
  const run = animator(st, 'p', 0.55, () => {
    if (st.p >= 1 && st.target == null && st.test) {
      if (st.pos) { st.stage += 1; if (st.test === 'cuo') st.wire = 'cu'; else st.feh = 'red'; }
      st.last = st.test + (st.pos ? 'P' : 'N'); st.test = null; st.p = 0;
    }
    update();
  });
  function start(test) {
    if (st.target != null || locked(test)) return;
    const s0 = st.stage;
    if (test === 'cuo' && s0 > 0) return;
    if (test === 'feh' && s0 >= SERIES[st.alc].length - 1 && st.alc === 'prim') return;
    st.pos = reacts(test, st.alc, s0); st.test = test; st.p = 0;
    if (test === 'cuo') st.wire = 'ox';
    see(test + ':' + st.alc + s0 + ':' + (st.pos ? '+' : '-'));
    run(1); update();
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.alc = Controls.segmented({ label: () => T(STR.alc), value: st.alc, options: ['prim', 'sek', 'tert'].map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('alc') || st.target != null) { ctl.alc.set(st.alc); return; } st.alc = v; fresh(); update(); } });
    ctl.alc.el.classList.add('ctl-wrap');
    bC = el('button', { type: 'button', class: 'btn btn-small', onclick: () => start('cuo') });
    bF = el('button', { type: 'button', class: 'btn btn-small', onclick: () => start('feh') });
    bN = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (st.target != null || locked('alc')) return; fresh(); update(); } });
    row = el('div', { class: 'lens-ctl' }, bC, bF, bN);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.alc.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), ser = SERIES[st.alc], XS = [58, 170, 282];
    const negAt = st.last === 'cuoN' && st.stage === 0 ? 1 : st.last === 'fehN' && st.stage === 1 ? 2 : -1;
    for (let i = 0; i < 3; i++) {
      const x = XS[i];
      if (i > 0 && i <= st.stage + 1) {
        s.el('line', { x1: XS[i - 1] + 53, y1: 66, x2: x - 53, y2: 66, style: 'stroke:var(--muted);stroke-width:1.4' });
        s.el('path', { d: `M${x - 53},66 l-6,-3.5 v7 z`, style: 'fill:var(--muted)' });
        s.txt((XS[i - 1] + x) / 2, 38, i === 1 ? 'CuO' : T(STR.fehL), 10, 'middle', 'var(--muted)', 700);
      }
      if (i <= st.stage) {
        const d = ser[i], cur = i === st.stage;
        if (cur) s.el('rect', { x: x - 51, y: 46, width: 102, height: 96, rx: 8, style: 'fill:rgba(63,125,58,.12);stroke:#3f7d3a;stroke-width:1.2' });
        s.txt(x, 72, d.f, 13, 'middle', 'var(--text)', 700);
        s.txt(x, 94, T(d.n), T(d.n).length > 14 ? 9.5 : 11, 'middle', 'var(--text)', 600);
        s.txt(x, 110, T(clsName(st.alc, i)), 10, 'middle', 'var(--muted)', 600);
        s.txt(x, 132, 'OZ ' + d.oz, 12, 'middle', '#c4502f', 700);
      } else if (i === negAt) {
        s.txt(x, 72, T(STR.none), 12, 'middle', 'var(--muted)', 700);
      } else if (i === st.stage + 1 && negAt < 0) s.txt(x, 76, '?', 22, 'middle', 'var(--muted)', 700);
    }
    s.txt(170, 166, 'OZ = ' + T(STR.ozL), 10, 'middle', 'var(--muted)', 600);
  }
  function update() {
    see('alc:' + st.alc);
    const busy = st.target != null, ser = SERIES[st.alc], d = ser[st.stage];
    ctl.alc.set(st.alc); ctl.alc.disable(locked('alc') || busy);
    bC.textContent = T(STR.cuo); bF.textContent = T(STR.feh); bN.textContent = T(STR.fresh);
    bC.disabled = busy || locked('cuo') || st.stage > 0;
    bF.disabled = busy || locked('feh') || (st.alc === 'prim' && st.stage === 2);
    bN.disabled = busy || locked('alc') || (st.stage === 0 && st.last == null);
    bC.style.display = locked('cuo') ? 'none' : ''; bF.style.display = locked('feh') ? 'none' : '';
    row.style.display = locked('cuo') && locked('feh') ? 'none' : '';
    const msg = { cuoP: STR.cuoP, cuoN: STR.cuoN, fehP: STR.fehP, fehN: STR.fehN }[st.last];
    readout.textContent = T(STR.ro).replace('{name}', T(d.n)).replace('{cls}', T(clsName(st.alc, st.stage))).replace('{oz}', d.oz) + (msg && !busy ? ' · ' + T(msg) : '');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('alc' in cfg && cfg.alc !== st.alc) { st.alc = cfg.alc; fresh(); }
      if ('stage' in cfg) { fresh(); st.stage = cfg.stage; if (cfg.stage > 0) { st.wire = 'cu'; } if (cfg.stage > 1) st.feh = 'red'; }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.alc.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.6, SC = 0.24, HX = -0.42, T1 = 0.5, T2 = 0.92;
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.25, 1.45, 2.35), target: V(0.15, CY - 0.1, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(HX, CY, 0); scene.add(holder);
  const glowM = new THREE.MeshStandardMaterial({ color: 0xf2c230, transparent: true, opacity: 0.35, depthWrite: false });
  const ball = new THREE.SphereGeometry(1, 20, 14);
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
  function tube(x, col) {
    const g = new THREE.Group(); g.position.set(x, 0, -0.12); scene.add(g);
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.55, 28, 1, true), glassM); w.position.y = 0.33; g.add(w);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), glassM); b.position.y = 0.055; g.add(b);
    const m = new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.8, roughness: 0.2 });
    const l = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.26, 28), m); l.position.y = 0.185; g.add(l);
    const lb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m); lb.position.y = 0.055; g.add(lb);
    const sd = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.13, 0.02, 28), new THREE.MeshStandardMaterial({ color: 0x6d5a44 })); sd.position.y = 0.01; g.add(sd);
    return m;
  }
  tube(T1, 0xeef2ee);
  const fehM = tube(T2, 0x2f6fd0);
  // precipitate at the bottom of the Fehling tube
  const ppt = new THREE.Mesh(new THREE.SphereGeometry(0.06, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xa8452a, roughness: 0.9 }));
  ppt.position.set(T2, 0.06, -0.12); scene.add(ppt);
  // copper wire: a small coil on a straight handle
  const pts = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 10; pts.push(V(0.034 * Math.cos(a), i / 120 * 0.12, 0.034 * Math.sin(a))); }
  pts.push(V(0, 0.13, 0), V(0, 0.5, 0));
  const wireM = new THREE.MeshStandardMaterial({ color: 0x1d1b1a, roughness: 0.6, metalness: 0.4 });
  const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 220, 0.006, 8), wireM);
  scene.add(wire);
  const labW = bench.label(V(T1, 1.18, -0.12), { offset: V(0, 0, 0) });
  const labF = bench.label(V(T2, 0.7, -0.12), { offset: V(0, 0, 0) });
  const black = new THREE.Color(0x1d1b1a), copper = new THREE.Color(0xc0683a), blue = new THREE.Color(0x2f6fd0), redish = new THREE.Color(0x4f7aa8);
  const sinkWorld = V(T1, 0.3, -0.12), sink = sinkWorld.clone().sub(holder.position).multiplyScalar(1 / SC);
  let key = '';
  function sync() {
    const st = flat.state, busy = st.test != null;
    labW.text = T(STR.wire); labF.text = T(STR.fehL);
    // wire: dips during a CuO test; colour after the dip
    const dip = busy && st.test === 'cuo' ? Math.sin(Math.PI * st.p) : 0;
    wire.position.set(T1, 0.62 - 0.44 * dip, -0.12);
    const toCu = st.wire === 'cu' ? 1 : busy && st.test === 'cuo' && st.pos ? Math.max(0, (st.p - 0.45) / 0.3) : 0;
    wireM.color.copy(black).lerp(copper, Math.min(1, toCu)); wireM.metalness = 0.4 + 0.4 * Math.min(1, toCu);
    const toRed = st.feh === 'red' ? 1 : busy && st.test === 'feh' && st.pos ? Math.min(1, st.p / 0.8) : 0;
    fehM.color.copy(blue).lerp(redish, toRed); ppt.visible = toRed > 0.05; ppt.scale.setScalar(0.3 + 0.7 * toRed);
    const k2 = [st.alc, st.stage, busy ? st.test + st.pos + st.p.toFixed(3) : ''].join('|');
    if (k2 === key) return; key = k2;
    holder.clear();
    const A = molOf(st.alc, st.stage), anim = busy && st.pos;
    const m = anim ? blend(A, molOf(st.alc, st.stage + 1), st.p, st.test === 'cuo' ? sink : null) : { atoms: A.atoms.map(([e, p]) => [e, p.x, p.y, p.z]), bonds: A.bonds, scale: A.atoms.map(() => 1) };
    // centre the molecule
    const c = [0, 0.4, 0]; // the C atom bonded to O stays put
    const model = buildModel({ atoms: m.atoms.map(([e, x, y, z]) => [e, x - c[0], y - c[1], z - c[2]]), bonds: m.bonds }, SC);
    model.atoms.forEach((a, i) => { a.scale.multiplyScalar(Math.max(0.001, m.scale[i])); a.visible = m.scale[i] > 0.02; });
    holder.add(model.group);
    // highlight the H atoms on the C atom bonded to O (only when not animating)
    if (!anim) {
      const ci = A.keys.C, hs = A.bonds.filter(([i, j]) => i === ci || j === ci).map(([i, j]) => i === ci ? j : i).filter(i => A.atoms[i][0] === 'H');
      hs.forEach(i => { const g = new THREE.Mesh(ball, glowM); g.scale.setScalar(0.36 * SC); g.position.set(m.atoms[i][1] - c[0], m.atoms[i][2] - c[1], m.atoms[i][3] - c[2]).multiplyScalar(SC); holder.add(g); });
    }
  }
  bench.onFrame(() => { if (flat.state.test != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.oxid3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
