/* Organische Chemie – Alkohole / 醇 / alcohols (ES module).
   Primary alcohols CnH2n+1OH, n = 1…8 (methanol … octan-1-ol): the alkane chain of bindung/sims/alkane3d.js with the
   outermost H of the first carbon replaced by an OH group (C–O 1.43 Å, O–H 0.96 Å). A blue cloud marks the
   water-loving OH group, a yellow cloud the water-repelling chain. Beside it a beaker with equal volumes of water and
   the alcohol: one phase if they mix in any ratio, otherwise two layers.
   Data (1013 hPa, 20 °C): boiling points alcohols 64.7, 78.4, 97.2, 117.7, 138.0, 157.0, 176.0, 195.0 °C;
   alkanes −161.5, −88.6, −42.1, −0.5, 36.1, 68.7, 98.4, 125.7 °C; solubility in water (g per 100 g water):
   n = 1…3 unlimited, 7.7, 2.2, 0.59, 0.17, 0.054.
   apply(cfg) keys: n, hide (bool: no alcohol data in readout and plot, for predict steps), reset (clears seen), locked (['n'])
   seen: 'n:<n>'
   Registers window.Sims.alcohol3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { buildModel } from '../../shared/molecules.js';
import { alkaneMol } from '../../bindung/sims/alkane3d.js';
import { V, CO, OH, tetraFrom } from './orgkit.js';

const { I18N, el } = window.CC;
const T = I18N.t;
export const BP_OL = [64.7, 78.4, 97.2, 117.7, 138.0, 157.0, 176.0, 195.0];
export const BP_AN = [-161.5, -88.6, -42.1, -0.5, 36.1, 68.7, 98.4, 125.7];
export const SOL = [Infinity, Infinity, Infinity, 7.7, 2.2, 0.59, 0.17, 0.054];
const NAMES = {
  de: ['Methanol', 'Ethanol', 'Propan-1-ol', 'Butan-1-ol', 'Pentan-1-ol', 'Hexan-1-ol', 'Heptan-1-ol', 'Octan-1-ol'],
  zh: ['甲醇', '乙醇', '1-丙醇', '1-丁醇', '1-戊醇', '1-己醇', '1-庚醇', '1-辛醇'],
  en: ['methanol', 'ethanol', 'propan-1-ol', 'butan-1-ol', 'pentan-1-ol', 'hexan-1-ol', 'heptan-1-ol', 'octan-1-ol']
};
const ANAMES = {
  de: ['Methan', 'Ethan', 'Propan', 'Butan', 'Pentan', 'Hexan', 'Heptan', 'Octan'],
  zh: ['甲烷', '乙烷', '丙烷', '丁烷', '戊烷', '己烷', '庚烷', '辛烷'],
  en: ['methane', 'ethane', 'propane', 'butane', 'pentane', 'hexane', 'heptane', 'octane']
};
const STR = {
  n: { de: 'Anzahl der C-Atome', zh: '碳原子数', en: 'Number of C atoms' },
  ro: { de: '{name} {f} · Siedetemperatur {b} °C (das Alkan {an}: {ba} °C) · in Wasser: {sol}', zh: '{name} {f} · 沸点 {b} °C（烷烃{an}：{ba} °C）· 在水中：{sol}', en: '{name} {f} · boiling point {b} °C (the alkane {an}: {ba} °C) · in water: {sol}' },
  inf: { de: 'mischbar in jedem Verhältnis', zh: '能以任意比例互溶', en: 'mixes in any ratio' },
  part: { de: 'nur {g} g lösen sich in 100 g Wasser', zh: '100 g 水中只能溶解 {g} g', en: 'only {g} g dissolve in 100 g of water' },
  ol: { de: 'Alkohole', zh: '醇', en: 'alcohols' },
  an: { de: 'Alkane', zh: '烷烃', en: 'alkanes' },
  yAx: { de: 'Siedetemperatur in °C', zh: '沸点（°C）', en: 'boiling point in °C' },
  xAx: { de: 'C-Atome', zh: '碳原子数', en: 'C atoms' },
  view: { de: 'Ziehen: drehen · blau: OH-Gruppe, gelb: Kohlenwasserstoffkette', zh: '拖动：旋转 · 蓝色：羟基，黄色：碳氢链', en: 'Drag: rotate · blue: OH group, yellow: hydrocarbon chain' },
  schem: { de: 'Siedetemperaturen', zh: '沸点', en: 'Boiling points' }
};
const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
export const formulaOf = n => (n === 1 ? 'CH₃' : 'C' + sub(n) + 'H' + sub(2 * n + 1)) + 'OH';
const deg = x => (x < 0 ? '−' : '') + I18N.num(Math.abs(x), Math.abs(x) < 10 && x !== 0 ? 1 : 0);

function makeFlat(init) {
  const st = Object.assign({ n: 2, hide: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.n = Controls.stepper({ label: () => T(STR.n), min: 1, max: 8, value: st.n, onChange: v => { if (locked('n')) { ctl.n.set(st.n); return; } st.n = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.n.el, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg);
    const X0 = 46, W = 270, Y0 = 150, H = 132, lo = -180, hi = 200, X = n => X0 + (n - 1) / 7 * W, Y = t => Y0 - (t - lo) / (hi - lo) * H;
    [-150, -100, -50, 0, 50, 100, 150, 200].forEach(t => { s.el('line', { x1: X0, y1: Y(t), x2: X0 + W, y2: Y(t), style: `stroke:var(--line);stroke-width:${t === 0 ? 1 : .6}` }); s.txt(X0 - 5, Y(t) + 4, deg(t), 9, 'end', 'var(--muted)', 500); });
    for (let n = 1; n <= 8; n++) s.txt(X(n), Y0 + 13, String(n), 10, 'middle', n === st.n ? 'var(--text)' : 'var(--muted)', n === st.n ? 700 : 500);
    s.el('line', { x1: X(st.n), y1: Y(hi), x2: X(st.n), y2: Y0, style: 'stroke:#2f6fae;stroke-width:1;stroke-dasharray:3 3' });
    [[BP_AN, '#8a9590', STR.an], [BP_OL, '#c4502f', STR.ol]].slice(0, st.hide ? 1 : 2).forEach(([d, c, lab], k) => {
      s.el('polyline', { points: d.map((t, i) => X(i + 1).toFixed(1) + ',' + Y(t).toFixed(1)).join(' '), style: `fill:none;stroke:${c};stroke-width:1.8` });
      d.forEach((t, i) => s.el('circle', { cx: X(i + 1), cy: Y(t), r: i + 1 === st.n ? 4.5 : 2.5, style: `fill:${c}` }));
      s.txt(X0 + 8, Y(hi) + 12 + k * 14, '● ' + T(lab), 11, 'start', c, 700);
    });
    s.txt(X0 + W, Y0 - 4, T(STR.xAx), 10, 'end', 'var(--muted)', 600);
  }
  function update() {
    see('n:' + st.n);
    ctl.n.set(st.n); ctl.n.disable(locked('n'));
    const i = st.n - 1, L = I18N.lang in NAMES ? I18N.lang : 'de';
    readout.textContent = st.hide ? NAMES[L][i] + ' ' + formulaOf(st.n) : T(STR.ro).replace('{name}', NAMES[L][i]).replace('{f}', formulaOf(st.n)).replace('{b}', deg(BP_OL[i]))
      .replace('{an}', ANAMES[L][i]).replace('{ba}', deg(BP_AN[i]))
      .replace('{sol}', SOL[i] === Infinity ? T(STR.inf) : T(STR.part).replace('{g}', I18N.num(SOL[i], SOL[i] < 0.1 ? 3 : SOL[i] < 1 ? 2 : 1)));
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('n' in cfg) st.n = cfg.n;
      if ('hide' in cfg) st.hide = cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.n.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const CY = 0.62;
/** alkane chain with the outermost H of carbon 0 replaced by OH; returns atoms [el, Vector3], bonds, index of O */
export function alcoholMol(n) {
  const m = alkaneMol(n, false), atoms = m.atoms.map(([e, x, y, z]) => [e, V(x, y, z)]), bonds = m.bonds.map(b => b.slice());
  const c0 = atoms[0][1];
  let hi = -1;
  bonds.forEach(([i, j]) => { const h = i === 0 ? j : j === 0 ? i : -1; if (h > 0 && atoms[h][0] === 'H' && (hi < 0 || atoms[h][1].x < atoms[hi][1].x)) hi = h; });
  const d = atoms[hi][1].clone().sub(c0).normalize(), o = c0.clone().addScaledVector(d, CO);
  atoms[hi] = ['O', o];
  const hd = tetraFrom(d.clone().negate(), 0.5).sort((a, b) => b.y - a.y)[0];
  atoms.push(['H', o.clone().addScaledVector(hd, OH)]); bonds.push([hi, atoms.length - 1, 1]);
  return { atoms, bonds, o: hi, ho: atoms.length - 1 };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.25, 1.05, 2.45), target: V(0.1, CY - 0.05, 0), fov: 34, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const holder = new THREE.Group(); holder.position.set(-0.3, CY, 0); scene.add(holder);
  const blueM = new THREE.MeshStandardMaterial({ color: 0x3f7fe0, transparent: true, opacity: 0.2, depthWrite: false });
  const yelM = new THREE.MeshStandardMaterial({ color: 0xe8b830, transparent: true, opacity: 0.16, depthWrite: false });
  const ball = new THREE.SphereGeometry(1, 24, 16);
  // beaker
  const BX = 1.05, BR = 0.19, BH = 0.5;
  const beaker = new THREE.Group(); beaker.position.set(BX, 0, -0.1); scene.add(beaker);
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(BR, BR, BH, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }));
  wall.position.y = BH / 2 + 0.005; beaker.add(wall);
  const base = new THREE.Mesh(new THREE.CircleGeometry(BR, 32), new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.4 })); base.rotation.x = -Math.PI / 2; base.position.y = 0.006; beaker.add(base);
  const layer = (col) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(BR - 0.006, BR - 0.006, 1, 32), new THREE.MeshStandardMaterial({ color: col, transparent: true, opacity: 0.55, roughness: 0.2, depthWrite: false })); beaker.add(m); return m; };
  const water = layer(0x8fc0e8), alc = layer(0xf0d98a), mixed = layer(0xbfd8cc);
  let key = '';
  function sync() {
    const st = flat.state;
    if (String(st.n) === key) return; key = String(st.n);
    holder.clear();
    const m = alcoholMol(st.n), xs = m.atoms.map(a => a[1].x), width = Math.max(...xs) - Math.min(...xs) + 1.2, sc = Math.min(0.22, 1.25 / width);
    const cx = (Math.max(...xs) + Math.min(...xs)) / 2;
    const model = buildModel({ atoms: m.atoms.map(([e, p]) => [e, p.x - cx, p.y, p.z]), bonds: m.bonds }, sc); holder.add(model.group);
    m.atoms.forEach(([e, p], i) => {
      const polar = i === m.o || i === m.ho;
      if (e !== 'C' && !polar) return;
      const h = new THREE.Mesh(ball, polar ? blueM : yelM); h.scale.setScalar((polar ? 0.95 : 1.15) * sc); h.position.set(p.x - cx, p.y, p.z).multiplyScalar(sc); holder.add(h);
    });
    const one = SOL[st.n - 1] === Infinity, fill = 0.42;
    mixed.visible = one; water.visible = alc.visible = !one;
    if (one) { mixed.scale.y = fill; mixed.position.y = fill / 2 + 0.008; }
    else {
      water.scale.y = fill / 2; water.position.y = fill / 4 + 0.008;
      alc.scale.y = fill / 2; alc.position.y = fill * 3 / 4 + 0.008;
      water.material.color.set(st.n === 4 ? 0xa9c9d8 : 0x8fc0e8);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.alcohol3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
