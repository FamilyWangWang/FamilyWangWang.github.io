/* Chemie im Alltag 5 (Kl. 7–10): Metallbindung, Isotope, Laugen, Kunststoffe trennen.
   mode 'metall': stoff na/mg/al (1/2/3 free electrons per atom) or nacl; top layer shifted by v 0–1 spacing (0.25).
   mode 'isotop': protons p 1–17, neutrons n 0–20; stable list complete for Z ≤ 17.
   mode 'lauge': NaOH m 0.2–8 g (0.2) in V 0.5–5 L (0.5); c = m/40/V; pH = 14 + lg c.
   mode 'plast': liquid density rho 0.80–1.50 g/cm³ (0.05); PP 0.90, PE 0.95, PS 1.05, PET 1.38, PVC 1.39 (typical values).
   apply(cfg) keys: mode, stoff, v, p, n, m, V, rho, hide, reset, locked
   seen: 'me:<stoff>:<v>' · 'is:<p>:<n>' · 'la:<m>:<V>' · 'pl:<rho>'
   Registers window.Sims.chemalltag5_3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const SYM = ['', 'H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl'];
const NAME = {
  de: ['', 'Wasserstoff', 'Helium', 'Lithium', 'Beryllium', 'Bor', 'Kohlenstoff', 'Stickstoff', 'Sauerstoff', 'Fluor', 'Neon', 'Natrium', 'Magnesium', 'Aluminium', 'Silicium', 'Phosphor', 'Schwefel', 'Chlor'],
  zh: ['', '氢', '氦', '锂', '铍', '硼', '碳', '氮', '氧', '氟', '氖', '钠', '镁', '铝', '硅', '磷', '硫', '氯'],
  en: ['', 'hydrogen', 'helium', 'lithium', 'beryllium', 'boron', 'carbon', 'nitrogen', 'oxygen', 'fluorine', 'neon', 'sodium', 'magnesium', 'aluminium', 'silicon', 'phosphorus', 'sulfur', 'chlorine'] };
const STABLE = { 1: [1, 2], 2: [3, 4], 3: [6, 7], 4: [9], 5: [10, 11], 6: [12, 13], 7: [14, 15], 8: [16, 17, 18], 9: [19], 10: [20, 21, 22], 11: [23], 12: [24, 25, 26], 13: [27], 14: [28, 29, 30], 15: [31], 16: [32, 33, 34, 36], 17: [35, 37] };
export const stabil = (p, n) => STABLE[p].includes(p + n);
export const pH = (m, V) => 14 + Math.log10(m / 40 / V);
const PL = [['PP', 0.90, 0xf0f0e8], ['PE', 0.95, 0x8ac0e8], ['PS', 1.05, 0xe8c040], ['PET', 1.38, 0x60c080], ['PVC', 1.39, 0xd06060]];
const EL = { na: 1, mg: 2, al: 3 };
const STR = {
  stoff: L3('Stoff', '物质', 'Substance'), stoffO: { na: L3('Natrium', '钠', 'Sodium'), mg: L3('Magnesium', '镁', 'Magnesium'), al: L3('Aluminium', '铝', 'Aluminium'), nacl: L3('Kochsalz', '食盐', 'Table salt') },
  v: L3('Verschiebung der oberen Schicht', '上层的位移', 'Shift of the top layer'),
  p: L3('Protonen', '质子', 'Protons'), n: L3('Neutronen', '中子', 'Neutrons'),
  m: L3('Natriumhydroxid', '氢氧化钠', 'Sodium hydroxide'), V: L3('Wasser (Volumen der Lösung)', '水（溶液体积）', 'Water (volume of the solution)'),
  rho: L3('Dichte der Trennflüssigkeit', '分离液的密度', 'Density of the separating liquid'),
  roM: L3('{e} freie Elektronen pro Atom · Schicht um {v} Abstände verschoben: Das Metall bleibt zusammen – das Elektronengas hält alle Atomrümpfe.', '每个原子 {e} 个自由电子 · 上层移动 {v} 个间距：金属仍然连在一起——电子气把所有原子实粘在一起。', '{e} free electrons per atom · layer shifted by {v} spacings: the metal stays together – the electron gas holds all atomic cores.'),
  roS0: L3('Ionenkristall in Ruhelage: Jedes Ion ist von Gegenionen umgeben – stabil.', '离子晶体处于原位：每个离子被异性离子包围——稳定。', 'Ionic crystal at rest: every ion is surrounded by oppositely charged ions – stable.'),
  roSm: L3('Schicht um {v} Abstände verschoben: Die Ionen geraten aus ihrer Lage, die Abstoßung wächst.', '上层移动 {v} 个间距：离子离开原来位置，排斥增大。', 'Layer shifted by {v} spacings: the ions leave their positions, the repulsion grows.'),
  roS1: L3('Schicht um einen ganzen Abstand verschoben: Gleich geladene Ionen liegen übereinander – sie stoßen sich ab, der Kristall bricht.', '上层移动整整一个间距：同种电荷的离子上下相对——相互排斥，晶体破裂。', 'Layer shifted by a whole spacing: ions with the same charge lie on top of each other – they repel, the crystal breaks.'),
  roI: L3('{s}-{a} ({nm}): {p} Protonen, {n} Neutronen, Massenzahl {a} · {st}', '{s}-{a}（{nm}）：{p} 个质子，{n} 个中子，质量数 {a} · {st}', '{s}-{a} ({nm}): {p} protons, {n} neutrons, mass number {a} · {st}'),
  stab: L3('stabil', '稳定', 'stable'), inst: L3('nicht stabil (radioaktiv oder nicht beständig)', '不稳定（放射性或不能稳定存在）', 'not stable (radioactive or not lasting)'),
  roL: L3('c = {c} mol/L · pH = {ph} · {f}', 'c = {c} mol/L · pH = {ph} · {f}', 'c = {c} mol/L · pH = {ph} · {f}'),
  fa: L3('Universalindikator: {x}', '通用指示剂：{x}', 'universal indicator: {x}'), fBlau: L3('blau', '蓝色', 'blue'), fViol: L3('violett', '紫色', 'violet'), fDunkel: L3('dunkelviolett', '深紫色', 'dark violet'),
  roP: L3('schwimmt: {o} · sinkt: {u}{s}', '漂浮：{o} · 下沉：{u}{s}', 'floats: {o} · sinks: {u}{s}'), schwebt: L3(' · schwebt: {x}', ' · 悬浮：{x}', ' · hovers: {x}'), keins: L3('keiner', '无', 'none'),
  tM: L3('Schichten im Gitter verschieben', '移动晶格中的层', 'Shifting layers in the lattice'), tI: L3('Atomkern: Protonen und Neutronen', '原子核：质子和中子', 'Nucleus: protons and neutrons'), tL: L3('pH-Wert der Natronlauge', '氢氧化钠溶液的 pH 值', 'pH of the sodium hydroxide solution'), tP: L3('Schwimm-Sink-Trennung', '浮沉分离', 'Float–sink separation'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const nameOf = p => (NAME[I18N.lang] || NAME.de)[p];
const farbe = ph => ph >= 13 ? STR.fDunkel : ph >= 12 ? STR.fViol : STR.fBlau;
const plSplit = rho => { const o = [], u = [], s = []; PL.forEach(([n, d]) => (Math.abs(d - rho) < 1e-9 ? s : d < rho ? o : u).push(n)); return { o, u, s }; };

function makeFlat(init) {
  const st = Object.assign({ mode: 'metall', stoff: 'na', v: 0, p: 1, n: 0, m: 0.2, V: 1, rho: 0.8, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const sg = (k, opts, lab) => Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(o => ({ value: o, label: () => lab(o) })), onChange: guard(k, v => { st[k] = v; }) });
    ctl.stoff = sg('stoff', ['na', 'mg', 'al', 'nacl'], o => T(STR.stoffO[o])); ctl.v = sl('v', 0, 1, 0.25, v => N(v, 2));
    ctl.p = sl('p', 1, 17, 1, v => N(v, 0)); ctl.n = sl('n', 0, 20, 1, v => N(v, 0));
    ctl.m = sl('m', 0.2, 8, 0.2, v => N(v, 1) + ' g'); ctl.V = sl('V', 0.5, 5, 0.5, v => N(v, 1) + ' L');
    ctl.rho = sl('rho', 0.8, 1.5, 0.05, v => N(v, 2) + ' g/cm³');
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ metall: ['stoff', 'v'], isotop: ['p', 'n'], lauge: ['m', 'V'], plast: ['rho'] })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'metall') { see(`me:${st.stoff}:${st.v}`); ro = st.stoff === 'nacl' ? (st.v === 0 ? T(STR.roS0) : st.v === 1 ? T(STR.roS1) : T(STR.roSm).replace('{v}', N(st.v, 2))) : T(STR.roM).replace('{e}', N(EL[st.stoff], 0)).replace('{v}', N(st.v, 2)); }
    else if (Mo === 'isotop') { see(`is:${st.p}:${st.n}`); ro = T(STR.roI).replace('{s}', SYM[st.p]).replace(/\{a\}/g, N(st.p + st.n, 0)).replace('{nm}', nameOf(st.p)).replace('{p}', N(st.p, 0)).replace('{n}', N(st.n, 0)).replace('{st}', T(stabil(st.p, st.n) ? STR.stab : STR.inst)); }
    else if (Mo === 'lauge') { see(`la:${st.m}:${st.V}`); const ph = pH(st.m, st.V); ro = T(STR.roL).replace('{c}', N(st.m / 40 / st.V, 3)).replace('{ph}', N(ph, 2)).replace('{f}', T(STR.fa).replace('{x}', T(farbe(ph)))); }
    else { see(`pl:${st.rho}`); const { o, u, s } = plSplit(st.rho); ro = T(STR.roP).replace('{o}', o.join(', ') || T(STR.keins)).replace('{u}', u.join(', ') || T(STR.keins)).replace('{s}', s.length ? T(STR.schwebt).replace('{x}', s.join(', ')) : ''); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ metall: 'tM', isotop: 'tI', lauge: 'tL', plast: 'tP' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    if (Mo === 'metall') {
      const salt = st.stoff === 'nacl', d = 34;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
        const x = 70 + c * d + (r === 0 ? st.v * d : 0), y = 50 + r * 34, plus = (r + c) % 2 === 0;
        s.el('circle', { cx: x, cy: y, r: 13, style: `fill:${salt ? (plus ? '#b8a0e0' : '#60c060') : '#a8b0b8'}` });
        tx(x, y + 3, salt ? (plus ? '+' : '−') : '+' + (EL[st.stoff] > 1 ? EL[st.stoff] : ''), 9, 'middle', '#111', 700);
      }
      if (!salt) for (let i = 0; i < 30; i++) s.el('circle', { cx: 60 + (i * 37) % 220, cy: 40 + (i * 23) % 90, r: 1.8, style: 'fill:#2f6fae' });
      if (st.hide) tx(300, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'isotop') {
      const X = n => 40 + n / 20 * 270, Y = p => 145 - p / 17 * 115;
      line(40, 145, 310, 145, 'stroke:var(--muted)'); line(40, 145, 40, 25, 'stroke:var(--muted)'); tx(310, 165, 'N', 7, 'end'); tx(44, 24, 'Z', 7, 'start');
      [0, 5, 10, 15, 20].forEach(n => tx(X(n), 155, N(n, 0), 7)); [1, 5, 10, 15, 17].forEach(p => tx(36, Y(p) + 3, N(p, 0), 7, 'end'));
      if (!st.hide) Object.keys(STABLE).forEach(p => STABLE[p].forEach(a => s.el('rect', { x: X(a - p) - 3, y: Y(+p) - 3, width: 6, height: 6, style: 'fill:#3f9a3c' })));
      s.el('circle', { cx: X(st.n), cy: Y(st.p), r: 4.5, style: 'fill:none;stroke:#d0632c;stroke-width:2' });
      if (st.hide) tx(250, 80, '?', 16, 'middle', 'var(--text)', 700);
    } else if (Mo === 'lauge') {
      const X = p => 40 + (p - 7) / 7 * 270;
      const cols = ['#3f9a3c', '#3aa08a', '#3a8ab0', '#2f6fae', '#3a50a0', '#4a3a98', '#5a2a88', '#4a1a70'];
      for (let i = 0; i < 7; i++) s.el('rect', { x: X(7 + i), y: 60, width: 270 / 7, height: 40, style: `fill:${cols[i]}` });
      [7, 8, 9, 10, 11, 12, 13, 14].forEach(p => tx(X(p), 112, N(p, 0), 7.5));
      if (st.hide) { tx(170, 140, '?', 16, 'middle', 'var(--text)', 700); return; }
      const ph = Math.max(7, Math.min(14, pH(st.m, st.V))); s.el('path', { d: `M${X(ph)},56 l-6,-10 h12 z`, style: 'fill:var(--text)' }); tx(X(ph), 40, 'pH ' + N(pH(st.m, st.V), 2), 8, 'middle', 'var(--text)', 700);
    } else {
      const X = d => 40 + (d - 0.8) / 0.7 * 270;
      line(40, 100, 310, 100, 'stroke:var(--muted)'); [0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5].forEach(d => tx(X(d), 112, N(d, 1), 7));
      PL.forEach(([n, d, c], i) => { s.el('rect', { x: X(d) - 4, y: 80 - (i % 2) * 22, width: 8, height: 14, style: `fill:#${c.toString(16)}` }); tx(X(d), 76 - (i % 2) * 22, n, 7, 'middle', 'var(--text)', 600); });
      if (!st.hide) line(X(st.rho), 30, X(st.rho), 100, 'stroke:#2f6fae;stroke-width:2.5'); if (!st.hide) tx(X(st.rho), 26, N(st.rho, 2), 8, 'middle', '#2f6fae', 700);
      tx(310, 125, 'g/cm³', 7, 'end');
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'stoff', 'v', 'p', 'n', 'm', 'V', 'rho'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { metall: [V3(0.12, 0.16, 0.3), V3(0, 0.04, 0)], isotop: [V3(0.1, 0.1, 0.24), V3(0, 0.05, 0)], lauge: [V3(0.16, 0.14, 0.28), V3(0, 0.05, 0)], plast: [V3(0.16, 0.14, 0.3), V3(0, 0.06, 0)] };
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.metall[0], target: CAM.metall[1], fov: 38, minDistance: 0.2, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.012, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); dyn.add(o); return o; };
  let mode0 = '', k0 = '';
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.stoff, st.v, st.p, st.n, st.m, st.V, st.rho, st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false));
    if (Mo === 'metall') {
      const salt = st.stoff === 'nacl', d = 0.026;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) for (let z = 0; z < 2; z++) {
        const plus = (r + c + z) % 2 === 0, x = -0.04 + c * d + (r === 2 ? st.v * d : 0);
        add(new THREE.SphereGeometry(salt ? (plus ? 0.008 : 0.012) : 0.011, 18, 12), mat(salt ? (plus ? 0xb8a0e0 : 0x60c060) : 0xa8b0b8, { metalness: salt ? 0 : 0.7 }), x, 0.015 + r * d, -0.013 + z * d);
      }
      if (!salt) add(new THREE.BoxGeometry(0.13, 0.08, 0.06), new THREE.MeshBasicMaterial({ color: 0x4a8ad0, transparent: true, opacity: 0.12, depthWrite: false }), 0.0 + st.v * d / 2, 0.04, 0);
      label(0, V3(0.0, 0.1, 0), T(STR.stoffO[st.stoff])); label(1, V3(0.08, 0.07, 0), 'v = ' + N(st.v, 2));
    } else if (Mo === 'isotop') {
      const tot = st.p + st.n, R = 0.006 * Math.cbrt(tot) * 1.3;
      for (let i = 0; i < tot; i++) { const y = 1 - 2 * (i + 0.5) / tot, rr = Math.sqrt(1 - y * y), th = i * 2.39996, f = tot === 1 ? 0 : R * Math.cbrt((i + 1) / tot);
        add(new THREE.SphereGeometry(0.006, 14, 10), mat(Math.floor((i + 1) * st.p / tot) > Math.floor(i * st.p / tot) ? 0xd04040 : 0x9aa0a8), Math.cos(th) * rr * f, 0.05 + y * f, Math.sin(th) * rr * f); }
      label(0, V3(0, 0.05 + R + 0.015, 0), SYM[st.p] + '-' + N(tot, 0));
      if (!st.hide) label(1, V3(0, 0.05 - R - 0.02, 0), T(stabil(st.p, st.n) ? STR.stab : STR.inst).split(' (')[0]);
    } else if (Mo === 'lauge') {
      const ph = pH(st.m, st.V), col = st.hide ? 0xcfe6f5 : ph >= 13 ? 0x4a1a70 : ph >= 12 ? 0x5a2a88 : 0x3a50a0, h = 0.03 + st.V * 0.012;
      add(new THREE.CylinderGeometry(0.04, 0.04, 0.1, 32, 1, true), mat(0xe8eef2, { transparent: true, opacity: 0.25, side: THREE.DoubleSide }), 0, 0.05, 0);
      add(new THREE.CylinderGeometry(0.038, 0.038, h, 32), mat(col, { transparent: true, opacity: 0.75 }), 0, h / 2, 0);
      for (let i = 0; i < Math.round(st.m / 0.4); i++) add(new THREE.SphereGeometry(0.003, 8, 6), mat(0xffffff), 0.07 + (i % 5) * 0.008, 0.003, -0.02 + Math.floor(i / 5) * 0.008);
      label(0, V3(0.085, 0.02, 0), N(st.m, 1) + ' g NaOH'); label(1, V3(0, h + 0.012, 0), N(st.V, 1) + ' L');
      if (!st.hide) label(2, V3(0, 0.12, 0), 'pH ' + N(ph, 2));
    } else {
      const h = 0.1;
      add(new THREE.CylinderGeometry(0.05, 0.05, h + 0.02, 32, 1, true), mat(0xe8eef2, { transparent: true, opacity: 0.2, side: THREE.DoubleSide }), 0, (h + 0.02) / 2, 0);
      add(new THREE.CylinderGeometry(0.048, 0.048, h, 32), mat(0x9fd0e8, { transparent: true, opacity: 0.3 + (st.rho - 0.8) * 0.4, depthWrite: false }), 0, h / 2, 0);
      PL.forEach(([n, d, c], i) => { if (st.hide) { const a = i * 1.25, x = Math.cos(a) * 0.075, z = Math.sin(a) * 0.075; add(new THREE.BoxGeometry(0.012, 0.006, 0.012), mat(c), x, 0.003, z); label(i, V3(x, 0.008, z), n); return; }   // predict step: pieces still beside the vessel
        const y = Math.abs(d - st.rho) < 1e-9 ? h / 2 : d < st.rho ? h - 0.004 : 0.006; const a = i * 1.25; add(new THREE.BoxGeometry(0.012, 0.006, 0.012), mat(c), Math.cos(a) * 0.03, y, Math.sin(a) * 0.03); label(i, V3(Math.cos(a) * 0.03, y + 0.004, Math.sin(a) * 0.03), n); });
      label(5, V3(0, h + 0.03, 0), N(st.rho, 2) + ' g/cm³');
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.chemalltag5_3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
