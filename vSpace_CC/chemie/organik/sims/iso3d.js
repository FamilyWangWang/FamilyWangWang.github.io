/* Organische Chemie – Isomerie / 同分异构 / isomerism (ES module).
   Five pairs of isomers side by side (same molecular formula), built with orgkit grow() (sp3 109.5°, sp2 120°):
     chain : butane / 2-methylpropane (C₄H₁₀; b.p. −0.5 / −11.7 °C)            → constitutional, chain (skeleton) isomers
     pos   : propan-1-ol / propan-2-ol (C₃H₈O; 97 / 82 °C)                       → constitutional, position isomers
     func  : ethanol / dimethyl ether (C₂H₆O; 78 / −25 °C)                      → constitutional, functional-group isomers
     ez    : (Z)-but-2-ene / (E)-but-2-ene (C₄H₈; 3.7 / 0.9 °C)                  → stereoisomers, cis–trans (E/Z)
     enant : butan-2-ol and its mirror image (C₄H₁₀O; both 99.5 °C)              → stereoisomers, enantiomers
   The learner sorts each pair into one of the five categories (guess); the classification tree on the right
   lights up the chosen branch and says whether it is right.
   apply(cfg) keys: pair, guess (null | category), hideCat (no category control and no verdict – for predictions), spin (bool),
     reset, locked (any of 'pair', 'guess')
   seen: 'pair:<p>', 'ok:<p>' (correct category chosen for that pair). Registers window.Sims.iso3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { V, grow } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const STR = {
  pair: L3('Isomerenpaar', '同分异构体对', 'Pair of isomers'), guess: L3('Deine Einordnung', '你的分类', 'Your classification'),
  chain: L3('Gerüst', '碳链', 'skeleton'), pos: L3('Stellung', '位置', 'position'), func: L3('funkt. Gruppe', '官能团', 'funct. group'),
  ez: L3('cis-trans', '顺反', 'cis–trans'), enant: L3('Enantiomere', '对映体', 'enantiomers'),
  isomers: L3('Isomere: gleiche Summenformel', '同分异构体：分子式相同', 'Isomers: same molecular formula'),
  konst: L3('Konstitutionsisomere', '构造异构体', 'Constitutional isomers'), stereo: L3('Stereoisomere', '立体异构体', 'Stereoisomers'),
  konstSub: L3('andere Verknüpfung der Atome', '原子连接方式不同', 'atoms linked differently'), stereoSub: L3('gleiche Verknüpfung, andere räumliche Anordnung', '连接方式相同，空间排列不同', 'same links, different arrangement in space'),
  ro: L3('{f}: {a} (Sdp. {ta} °C) und {b} (Sdp. {tb} °C){v}', '{f}：{a}（沸点 {ta} °C）和 {b}（沸点 {tb} °C）{v}', '{f}: {a} (b.p. {ta} °C) and {b} (b.p. {tb} °C){v}'),
  right: L3(' · Einordnung richtig ✓', ' · 分类正确 ✓', ' · classification correct ✓'), wrong: L3(' · Einordnung stimmt noch nicht', ' · 分类还不对', ' · classification not right yet'),
  hint: L3('Ziehen: drehen · grau C, weiß H, rot O', '拖动：旋转 · 灰色 C，白色 H，红色 O', 'Drag: rotate · grey C, white H, red O'),
  schem: L3('Einordnung', '分类', 'Classification')
};
export const PAIRS = {
  chain: { f: 'C₄H₁₀', a: L3('Butan', '丁烷', 'butane'), b: L3('2-Methylpropan', '2-甲基丙烷', '2-methylpropane'), ta: -0.5, tb: -11.7 },
  pos: { f: 'C₃H₈O', a: L3('Propan-1-ol', '1-丙醇', 'propan-1-ol'), b: L3('Propan-2-ol', '2-丙醇', 'propan-2-ol'), ta: 97, tb: 82 },
  func: { f: 'C₂H₆O', a: L3('Ethanol', '乙醇', 'ethanol'), b: L3('Dimethylether', '二甲醚', 'dimethyl ether'), ta: 78, tb: -25 },
  ez: { f: 'C₄H₈', a: L3('cis-But-2-en', '顺-2-丁烯', 'cis-but-2-ene'), b: L3('trans-But-2-en', '反-2-丁烯', 'trans-but-2-ene'), ta: 3.7, tb: 0.9 },
  enant: { f: 'C₄H₁₀O', a: L3('Butan-2-ol', '2-丁醇', 'butan-2-ol'), b: L3('sein Spiegelbild', '它的镜像', 'its mirror image'), ta: 99.5, tb: 99.5 }
};
const CATS = ['chain', 'pos', 'func', 'ez', 'enant'];

/* ---------- molecules ---------- */
const Hh = () => ({ e: 'H' });
const ZZ = V(0.8165, 0.5774, 0);                      // first bond of a planar zigzag chain along +x
const CH3 = zig => ({ e: 'C', zig, c: [Hh(), Hh(), Hh()] });
const OH = zig => ({ e: 'O', zig, c: [Hh()] });
const MOLS = {
  butane: () => grow({ e: 'C', first: ZZ, c: [{ e: 'C', zig: 1, c: [{ e: 'C', zig: -1, c: [CH3(1), Hh(), Hh()] }, Hh(), Hh()] }, Hh(), Hh(), Hh()] }),
  isobutane: () => grow({ e: 'C', spin: 0.3, c: [CH3(), CH3(), CH3(), Hh()] }),
  prop1: () => grow({ e: 'C', first: ZZ, c: [{ e: 'C', zig: 1, c: [{ e: 'C', zig: -1, c: [OH(1), Hh(), Hh()] }, Hh(), Hh()] }, Hh(), Hh(), Hh()] }),
  prop2: () => grow({ e: 'C', spin: 0.3, c: [OH(), CH3(), CH3(), Hh()] }),
  ethanol: () => grow({ e: 'C', first: ZZ, c: [{ e: 'C', zig: 1, c: [OH(-1), Hh(), Hh()] }, Hh(), Hh(), Hh()] }),
  dme: () => grow({ e: 'C', first: ZZ, c: [{ e: 'O', zig: 1, c: [CH3(-1)] }, Hh(), Hh(), Hh()] }),
  cis: () => grow({ e: 'C', h: 2, first: V(1, 0, 0), c: [{ e: 'C', h: 2, o: 2, c: [Hh(), CH3()] }, CH3(), Hh()] }),
  trans: () => grow({ e: 'C', h: 2, first: V(1, 0, 0), c: [{ e: 'C', h: 2, o: 2, c: [CH3(), Hh()] }, CH3(), Hh()] }),
  but2ol: () => grow({ e: 'C', spin: 0.4, c: [CH3(), { e: 'C', c: [CH3(), Hh(), Hh()] }, OH(), Hh()] })
};
const PAIRMOL = { chain: ['butane', 'isobutane'], pos: ['prop1', 'prop2'], func: ['ethanol', 'dme'], ez: ['cis', 'trans'], enant: ['but2ol', 'but2ol*'] };
function molOf(name) {
  const mirror = name.endsWith('*'), m = MOLS[name.replace('*', '')]();
  const pts = m.atoms.map(a => a[1].clone());
  const c = pts.reduce((s, p) => s.add(p), V(0, 0, 0)).multiplyScalar(1 / pts.length);
  return { atoms: m.atoms.map(([e], i) => { const p = pts[i].sub(c); return [e, mirror ? -p.x : p.x, p.y, p.z]; }), bonds: m.bonds };
}

function makeFlat(init) {
  const st = Object.assign({ pair: 'chain', guess: null, hideCat: false, spin: false, seen: [], locked: [], list: CATS }, init);
  let api = null, svg, readout, sPair, sGuess;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    sPair = Controls.segmented({ label: () => T(STR.pair), value: st.pair, options: st.list.map(p => ({ value: p, label: () => PAIRS[p].f })),
      onChange: v => { if (locked('pair')) { sPair.set(st.pair); return; } st.pair = v; st.guess = null; update(); } });
    sGuess = Controls.segmented({ label: () => T(STR.guess), value: st.guess, options: CATS.map(c => ({ value: c, label: () => T(STR[c]) })),
      onChange: v => { if (locked('guess')) { sGuess.set(st.guess); return; } st.guess = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(sPair.el, sGuess.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    const box = (x, y, w, h, on, ok) => s.el('rect', { x, y, width: w, height: h, rx: 5, style: `fill:${on ? (ok ? '#d9f0d3' : '#f7dcd5') : 'var(--paper, #fff)'};stroke:${on ? (ok ? '#3f7d3a' : '#c0392b') : 'var(--muted)'};stroke-width:${on ? 1.8 : 1}` });
    const g = st.hideCat ? null : st.guess, ok = g === st.pair;
    box(60, 4, 180, 20, false); s.txt(150, 18, T(STR.isomers), 9.5, 'middle', 'var(--ink)', 700);
    const kOn = g && ['chain', 'pos', 'func'].includes(g), sOn = g && !kOn;
    box(6, 44, 160, 32, kOn, ok && kOn); s.txt(86, 57, T(STR.konst), 9.5, 'middle', 'var(--ink)', 700); s.txt(86, 70, T(STR.konstSub), 8, 'middle', 'var(--muted)', 600);
    box(172, 44, 122, 32, sOn, ok && sOn); s.txt(233, 57, T(STR.stereo), 9.5, 'middle', 'var(--ink)', 700);
    const sub = T(STR.stereoSub), cut = sub.indexOf(',');
    s.txt(233, 70, cut > 0 ? sub.slice(0, cut + 1) : sub, 7.5, 'middle', 'var(--muted)', 600);
    s.el('path', { d: 'M150,24 L86,44 M150,24 L233,44', style: 'stroke:var(--muted);fill:none' });
    const leaf = (c, x, w, parentX) => {
      const on = g === c;
      s.el('line', { x1: parentX, y1: 76, x2: x + w / 2, y2: 110, style: 'stroke:var(--muted)' });
      box(x, 110, w, 22, on, on && ok); s.txt(x + w / 2, 125, T(STR[c]), 8.5, 'middle', 'var(--ink)', 700);
    };
    leaf('chain', 4, 52, 86); leaf('pos', 60, 52, 86); leaf('func', 116, 54, 86); leaf('ez', 176, 56, 233); leaf('enant', 236, 60, 233);
    const P = PAIRS[st.pair];
    s.txt(150, 156, `${P.f}`, 12, 'middle', 'var(--ink)', 700);
    s.txt(150, 174, `${T(P.a)}  ·  ${T(P.b)}`, 9.5, 'middle', 'var(--muted)', 600);
  }
  function update() {
    sPair.el.style.display = locked('pair') ? 'none' : '';
    sGuess.el.style.display = st.hideCat || locked('guess') ? 'none' : '';
    sPair.set(st.pair); sGuess.set(st.guess);
    see('pair:' + st.pair);
    const P = PAIRS[st.pair], fmt = t => I18N.num(t, Number.isInteger(t) ? 0 : 1).replace('-', '−');
    let v = '';
    if (!st.hideCat && st.guess) { if (st.guess === st.pair) { see('ok:' + st.pair); v = T(STR.right); } else v = T(STR.wrong); }
    readout.textContent = T(STR.ro).replace('{f}', P.f).replace('{a}', T(P.a)).replace('{b}', T(P.b)).replace('{ta}', fmt(P.ta)).replace('{tb}', fmt(P.tb)).replace('{v}', v);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('pair' in cfg && cfg.pair !== st.pair) st.guess = null;
      ['pair', 'guess', 'spin'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hideCat = !!cfg.hideCat;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 0.8, 2.3), target: V(0, 0.5, 0), fov: 34, minDistance: 1, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holders = [new THREE.Group(), new THREE.Group()];
  holders.forEach((h, i) => { h.position.set(i ? 0.48 : -0.48, 0.5, 0); scene.add(h); });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.7, 0.6), new THREE.MeshStandardMaterial({ color: 0xbfd6e6, transparent: true, opacity: 0.35, depthWrite: false }));
  glass.position.set(0, 0.5, 0); scene.add(glass);
  const labs = [bench.label(V(-0.48, 0.12, 0), { offset: V(0, 0, 0) }), bench.label(V(0.48, 0.12, 0), { offset: V(0, 0, 0) })];
  let key = '', t = 0, last = performance.now();
  bench.onFrame(() => {
    const st = flat.state, now = performance.now(); t += Math.min(0.1, (now - last) / 1000); last = now;
    if (st.pair !== key) {
      key = st.pair;
      PAIRMOL[st.pair].forEach((n, i) => { holders[i].clear(); holders[i].rotation.set(0, 0, 0); holders[i].add(buildModel(molOf(n), 0.13).group); });
    }
    glass.visible = st.pair === 'enant';
    const P = PAIRS[st.pair]; labs[0].text = T(P.a); labs[1].text = T(P.b);
    if (st.spin) holders.forEach((h, i) => { h.rotation.y = (i ? -1 : 1) * t * 0.5; });
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.iso3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
