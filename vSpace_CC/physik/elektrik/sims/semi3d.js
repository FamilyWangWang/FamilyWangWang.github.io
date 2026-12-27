/* Elektrik – Halbleiter, Diode, Transistor / 半导体、二极管、晶体管 / semiconductors, diode, transistor (ES module).
   mode 'lattice': a layer of a silicon crystal (7 × 5 atoms, every atom 4 valence electrons in bonds).
       dope 'i' (pure), 'n' (3 phosphorus atoms, 5 valence electrons → 1 free electron each), 'p' (3 boron atoms, 3 valence electrons → 1 hole each).
       temp 'cold' (−200 °C: no broken bonds), 'room' (20 °C: 1 pair shown), 'hot' (150 °C: 4 pairs shown) – thermally generated electron–hole pairs.
       field on: a voltage is applied (+ on the right): free electrons drift to the right (towards +), holes drift to the left.
       The picture is schematic: in real silicon at 20 °C only about 1 bond in 10¹² is broken.
   mode 'diode': pn junction (silicon diode) with voltage U (−2 … 0,8 V, + at the p side for U > 0).
       I = I_S · (e^(U/(n·U_T)) − 1), I_S = 2,5 nA, n = 1,9, U_T = 25,85 mV → 0,5 V: 0,07 mA · 0,6 V: 0,5 mA · 0,7 V: 3,9 mA · 0,8 V: 30 mA.
       Width of the depletion zone ∝ √(0,75 V − U) (shown relative to U = 0).
   mode 'trans': npn transistor as a switch. Collector circuit: 6 V, lamp 60 Ω (6 V / 0,1 A). Current gain B = 200, U_BE = 0,7 V, U_CE,sat = 0,2 V.
       base 'pot': base voltage U_B (0 … 6 V) through R_B = 4,7 kΩ: I_B = (U_B − 0,7 V) / R_B, I_C = min(B · I_B, 97 mA).
           U_B = 1 V → 0,064 mA / 12,8 mA · 2 V → 0,277 mA / 55 mA · 3 V → 0,49 mA / 97 mA (saturated).
       base 'ldr': twilight switch: 10 kΩ from +6 V to the base node, LDR from the base node to ground.
           light 'bright' (R_LDR = 1 kΩ), 'dusk' (10 kΩ), 'dark' (100 kΩ); Thevenin: U₀ = 6 V · R_LDR / (10 kΩ + R_LDR), R_i = 10 kΩ ∥ R_LDR,
           I_B = (U₀ − 0,7 V) / R_i → bright 0 (off) · dusk 0,46 mA → 92 mA · dark 0,52 mA → 97 mA (saturated).
   apply(cfg) keys: mode, dope, temp, field, U, base, UB, light, hide (hide current values), reset,
     locked (any of 'dope', 'temp', 'field', 'U', 'base', 'UB', 'light')
   seen: 'L:<dope>:<temp>' · 'F:<dope>' (field on) · 'U:<U×100>' · 'B:<UB×10>' · 'ldr:<light>'. Registers window.Sims.semi3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
import { sprite, rod } from '../../../mathe/vektoren/sims/coords3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 2) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  dope: L3('Kristall', '晶体', 'Crystal'), dI: L3('reines Si', '纯硅', 'pure Si'), dN: L3('n-dotiert (P)', 'n 型掺杂（磷）', 'n-doped (P)'), dP: L3('p-dotiert (B)', 'p 型掺杂（硼）', 'p-doped (B)'),
  temp: L3('Temperatur', '温度', 'Temperature'), tC: L3('−200 °C', '−200 °C', '−200 °C'), tR: L3('20 °C', '20 °C', '20 °C'), tH: L3('150 °C', '150 °C', '150 °C'),
  field: L3('Spannung anlegen (+ rechts)', '加电压（右边为 +）', 'Apply a voltage (+ on the right)'),
  U: L3('Spannung U an der Diode (+ am p-Gebiet bei U > 0)', '二极管两端电压 U（U > 0 时 p 区接 +）', 'Voltage U across the diode (+ at the p side for U > 0)'),
  base: L3('Basis-Ansteuerung', '基极控制', 'Base control'), bPot: L3('Basisspannung U_B', '基极电压 U_B', 'Base voltage U_B'), bLdr: L3('Fotowiderstand (LDR)', '光敏电阻（LDR）', 'Photoresistor (LDR)'),
  UB: L3('Basisspannung U_B (über R_B = 4,7 kΩ)', '基极电压 U_B（经 R_B = 4.7 kΩ）', 'Base voltage U_B (via R_B = 4.7 kΩ)'),
  light: L3('Helligkeit', '亮度', 'Brightness'), lB: L3('hell', '明亮', 'bright'), lD: L3('Dämmerung', '黄昏', 'dusk'), lK: L3('dunkel', '黑暗', 'dark'),
  roL: L3('Freie Elektronen: {e} · Löcher: {h} · Leitfähigkeit: {k}', '自由电子：{e} 个 · 空穴：{h} 个 · 导电性：{k}', 'Free electrons: {e} · holes: {h} · conductivity: {k}'),
  k0: L3('keine (Isolator)', '无（绝缘体）', 'none (insulator)'), k1: L3('gering', '很弱', 'low'), k2: L3('mittel', '中等', 'medium'), k3: L3('gut', '良好', 'good'),
  roD: L3('U = {U} · I = {I} · Sperrschicht: {w} der Breite bei U = 0 · {s}', 'U = {U} · I = {I} · 耗尽层宽度：U = 0 时的 {w} · {s}', 'U = {U} · I = {I} · depletion zone: {w} of its width at U = 0 · {s}'),
  sF: L3('Durchlassrichtung', '正向导通', 'forward direction'), sR: L3('Sperrrichtung', '反向截止', 'reverse direction'), s0: L3('keine Spannung', '无电压', 'no voltage'),
  roT: L3('I_B = {ib} · I_C = {ic} · I_C / I_B = {r} · Lampe: {p}', 'I_B = {ib} · I_C = {ic} · I_C / I_B = {r} · 灯：{p}', 'I_B = {ib} · I_C = {ic} · I_C / I_B = {r} · lamp: {p}'),
  roLdr: L3('R_LDR = {R} · U_Basisknoten = {u} · ', 'R_LDR = {R} · 基极节点电压 = {u} · ', 'R_LDR = {R} · base node voltage = {u} · '),
  sat: L3(' (gesättigt: I_C kann nicht weiter steigen)', '（饱和：I_C 不能再增大）', ' (saturated: I_C cannot rise further)'),
  off: L3('aus', '不亮', 'off'), lampP: L3('{p} % der vollen Leistung', '额定功率的 {p} %', '{p} % of full power'),
  pReg: L3('p-Gebiet', 'p 区', 'p region'), nReg: L3('n-Gebiet', 'n 区', 'n region'), dep: L3('Sperrschicht', '耗尽层', 'depletion zone'),
  sk: L3('Kennlinie I(U) der Diode', '二极管的伏安特性曲线 I(U)', 'Characteristic I(U) of the diode'), skT: L3('I_C in Abhängigkeit von I_B', 'I_C 随 I_B 变化', 'I_C as a function of I_B'),
  skL: L3('Bindungen im Kristall (Schema)', '晶体中的共价键（示意）', 'Bonds in the crystal (schematic)'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Skizze', '示意图', 'Sketch')
};
const IS = 2.5e-9, NUT = 1.9 * 0.02585;
export const diodeI = U => IS * (Math.exp(U / NUT) - 1);
const RB = 4700, BETA = 200, ICMAX = (6 - 0.2) / 60, R1 = 10000;
const LDR = { bright: 1000, dusk: 10000, dark: 100000 };
export function trans(st) {
  let ib, node = null;
  if (st.base === 'ldr') {
    const R = LDR[st.light], u0 = 6 * R / (R1 + R), ri = R1 * R / (R1 + R);
    ib = Math.max(0, (u0 - 0.7) / ri); node = ib > 0 ? 0.7 : u0;
  } else ib = Math.max(0, (st.UB - 0.7) / RB);
  const ic = Math.min(BETA * ib, ICMAX);
  return { ib, ic, sat: BETA * ib > ICMAX + 1e-12, node, p: (ic / ICMAX) ** 2 };
}
const fmtI = I => {
  const a = Math.abs(I);
  if (a < 1e-6) return N(I * 1e9, a < 1e-8 ? 1 : 0) + ' nA';
  if (a < 1e-3) return N(I * 1e3, a < 1e-4 ? 3 : 2) + ' mA';
  return N(I * 1e3, a < 0.01 ? 1 : 0) + ' mA';
};
const CARRIERS = { cold: 0, room: 1, hot: 4 };

function makeFlat(init) {
  const st = Object.assign({ mode: 'lattice', dope: 'i', temp: 'room', field: false, U: 0, base: 'pot', UB: 0, light: 'bright', hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout, ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    const seg = (k, opts) => { ctl[k] = Controls.segmented({ label: () => T(STR[k]), value: st[k], options: opts.map(([v, s]) => ({ value: v, label: () => T(s) })), onChange: v => { if (locked(k)) { ctl[k].set(st[k]); return; } st[k] = v; update(); } }); };
    seg('dope', [['i', STR.dI], ['n', STR.dN], ['p', STR.dP]]);
    seg('temp', [['cold', STR.tC], ['room', STR.tR], ['hot', STR.tH]]);
    ctl.field = Controls.toggle({ label: () => T(STR.field), value: st.field, onChange: b => { if (locked('field')) { ctl.field.set(st.field); return; } st.field = b; update(); } });
    ctl.U = Controls.slider({ label: () => T(STR.U), min: -2, max: 0.8, step: 0.05, value: st.U, format: v => N(v, 2) + ' V',
      onChange: v => { if (locked('U')) return; st.U = Math.round(v * 20) / 20; update(); } });
    seg('base', [['pot', STR.bPot], ['ldr', STR.bLdr]]);
    ctl.UB = Controls.slider({ label: () => T(STR.UB), min: 0, max: 6, step: 0.5, value: st.UB, format: v => N(v, 1) + ' V',
      onChange: v => { if (locked('UB')) return; st.UB = Math.round(v * 2) / 2; update(); } });
    seg('light', [['bright', STR.lB], ['dusk', STR.lD], ['dark', STR.lK]]);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...['dope', 'temp', 'field', 'U', 'base', 'UB', 'light'].map(k => ctl[k].el), readout);
  }
  const counts = () => {
    const th = CARRIERS[st.temp];
    return { e: th + (st.dope === 'n' && st.temp !== 'cold' ? 3 : 0) + (st.dope === 'n' && st.temp === 'cold' ? 0 : 0), h: th + (st.dope === 'p' && st.temp !== 'cold' ? 3 : 0) };
  };
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 300 190');
    const s = svgKit(svg);
    if (st.mode === 'diode') {
      const X0 = 40, Y0 = 160, W = 240, H = 130, px = u => X0 + W * (u + 2) / 2.8, py = i => Y0 - H * Math.min(i, 0.032) / 0.032;
      s.txt(150, 16, T(STR.sk), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' });
      s.el('line', { x1: px(0), y1: Y0 + 4, x2: px(0), y2: Y0 - H - 6, style: 'stroke:var(--muted)' });
      [-2, -1, 0.5].forEach(u => s.txt(px(u), Y0 + 13, N(u, 1) + ' V', 8, 'middle', 'var(--muted)', 600));
      [10, 20, 30].forEach(m => { s.el('line', { x1: px(0) - 3, y1: py(m / 1000), x2: px(0) + 3, y2: py(m / 1000), style: 'stroke:var(--muted)' }); s.txt(px(0) - 5, py(m / 1000) + 3, m + ' mA', 7.5, 'end', 'var(--muted)', 600); });
      s.txt(X0 + W, Y0 - 4, 'U', 10, 'end', 'var(--muted)', 700); s.txt(px(0) + 5, Y0 - H, 'I', 10, 'start', 'var(--muted)', 700);
      const pts = []; for (let u = -2; u <= 0.8001; u += 0.01) pts.push(`${px(u)},${py(diodeI(u))}`);
      s.el('polyline', { points: pts.join(' '), style: 'fill:none;stroke:#b07c14;stroke-width:1.8' });
      if (!st.hide) s.el('circle', { cx: px(st.U), cy: py(diodeI(st.U)), r: 4, style: 'fill:#c44832;stroke:#fff' });
    } else if (st.mode === 'trans') {
      const X0 = 40, Y0 = 160, W = 230, H = 130, ibMax = 1.2e-3, px = i => X0 + W * i / ibMax, py = i => Y0 - H * i / 0.11;
      s.txt(150, 16, T(STR.skT), 10, 'middle', 'var(--muted)', 600);
      s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted)' });
      s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y0 - H - 6, style: 'stroke:var(--muted)' });
      [0.2, 0.4, 0.6, 0.8, 1].forEach(m => s.txt(px(m / 1000), Y0 + 12, N(m, 1) + ' mA', 8, 'middle', 'var(--muted)', 600));
      [50, 100].forEach(m => s.txt(X0 - 4, py(m / 1000) + 3, m + ' mA', 7.5, 'end', 'var(--muted)', 600));
      s.txt(X0 + W, Y0 - 4, 'I_B', 9, 'end', 'var(--muted)', 700); s.txt(X0 + 5, Y0 - H, 'I_C', 9, 'start', 'var(--muted)', 700);
      s.el('polyline', { points: `${px(0)},${py(0)} ${px(ICMAX / BETA)},${py(ICMAX)} ${px(ibMax)},${py(ICMAX)}`, style: 'fill:none;stroke:#b07c14;stroke-width:1.8' });
      if (!st.hide) { const t = trans(st); s.el('circle', { cx: px(Math.min(t.ib, ibMax)), cy: py(t.ic), r: 4, style: 'fill:#c44832;stroke:#fff' }); }
    } else {
      s.txt(150, 16, T(STR.skL), 10, 'middle', 'var(--muted)', 600);
      // 5 × 3 atoms, bonds with electron pairs
      const ax = i => 50 + i * 50, ay = j => 50 + j * 45, dop = st.dope === 'i' ? null : [2, 1];
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
        if (i < 4) { s.el('line', { x1: ax(i), y1: ay(j), x2: ax(i + 1), y2: ay(j), style: 'stroke:var(--muted);stroke-width:1' }); s.el('circle', { cx: ax(i) + 21, cy: ay(j) - 3, r: 2.4, style: 'fill:#2c63b8' }); s.el('circle', { cx: ax(i) + 29, cy: ay(j) + 3, r: 2.4, style: 'fill:#2c63b8' }); }
        if (j < 2) { s.el('line', { x1: ax(i), y1: ay(j), x2: ax(i), y2: ay(j + 1), style: 'stroke:var(--muted);stroke-width:1' }); s.el('circle', { cx: ax(i) - 3, cy: ay(j) + 19, r: 2.4, style: 'fill:#2c63b8' }); s.el('circle', { cx: ax(i) + 3, cy: ay(j) + 26, r: 2.4, style: 'fill:#2c63b8' }); }
      }
      for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
        const d = dop && i === dop[0] && j === dop[1];
        const col = d ? (st.dope === 'n' ? '#d0782c' : '#8a5bb8') : '#9aa3ab';
        s.el('circle', { cx: ax(i), cy: ay(j), r: 11, style: `fill:${col};stroke:#fff` });
        s.txt(ax(i), ay(j) + 3.5, d ? (st.dope === 'n' ? 'P' : 'B') : 'Si', 8.5, 'middle', '#fff', 700);
      }
      if (st.dope === 'n') { s.el('circle', { cx: ax(2) + 16, cy: ay(1) - 16, r: 3.2, style: 'fill:#2c63b8;stroke:#fff' }); s.txt(ax(2) + 22, ay(1) - 20, '−', 10, 'start', '#2c63b8', 700); }
      if (st.dope === 'p') { s.el('circle', { cx: ax(2) + 29, cy: ay(1) + 3, r: 3, style: 'fill:none;stroke:#c44832;stroke-width:1.4' }); s.txt(ax(2) + 30, ay(1) + 16, '+', 10, 'middle', '#c44832', 700); }
    }
  }
  function update() {
    const M = st.mode, show = (c, on) => { c.el.style.display = on ? '' : 'none'; };
    show(ctl.dope, M === 'lattice' && !locked('dope')); show(ctl.temp, M === 'lattice' && !locked('temp')); show(ctl.field, M === 'lattice' && !locked('field'));
    show(ctl.U, M === 'diode' && !locked('U'));
    show(ctl.base, M === 'trans' && !locked('base')); show(ctl.UB, M === 'trans' && st.base === 'pot' && !locked('UB')); show(ctl.light, M === 'trans' && st.base === 'ldr' && !locked('light'));
    ['dope', 'temp', 'field', 'U', 'base', 'UB', 'light'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); });
    let ro = '';
    if (M === 'lattice') {
      see(`L:${st.dope}:${st.temp}`); if (st.field) see('F:' + st.dope);
      const c = counts(), n = c.e + c.h;
      ro = T(STR.roL).replace('{e}', c.e).replace('{h}', c.h).replace('{k}', T(n === 0 ? STR.k0 : n <= 2 ? STR.k1 : n <= 5 ? STR.k2 : STR.k3));
    } else if (M === 'diode') {
      see('U:' + Math.round(st.U * 100));
      const I = diodeI(st.U), w = Math.sqrt(Math.max(0.0004, 0.75 - st.U) / 0.75);
      ro = T(STR.roD).replace('{U}', N(st.U, 2) + ' V').replace('{I}', st.hide ? '?' : fmtI(I)).replace('{w}', Math.round(w * 100) + ' %')
        .replace('{s}', T(st.U > 0 ? STR.sF : st.U < 0 ? STR.sR : STR.s0));
    } else {
      if (st.base === 'ldr') see('ldr:' + st.light); else see('B:' + Math.round(st.UB * 10));
      const t = trans(st);
      if (st.base === 'ldr') ro = T(STR.roLdr).replace('{R}', N(LDR[st.light] / 1000, 0) + ' kΩ').replace('{u}', N(t.node, 2) + ' V');
      ro += T(STR.roT).replace('{ib}', st.hide ? '?' : fmtI(t.ib)).replace('{ic}', st.hide ? '?' : fmtI(t.ic))
        .replace('{r}', st.hide || t.ib === 0 ? '–' : N(t.ic / t.ib, 0)).replace('{p}', st.hide ? '?' : t.ic === 0 ? T(STR.off) : T(STR.lampP).replace('{p}', N(t.p * 100, 0)));
      if (t.sat && !st.hide) ro += T(STR.sat);
    }
    readout.textContent = ro;
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 'dope', 'temp', 'field', 'U', 'base', 'UB', 'light'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.55, 2.6), target: V(0, 0.45, 0), fov: 36, minDistance: 1.2, maxDistance: 7, designAspect: 1.6, maxPolar: 1.45 });
  const { scene, camera, controls } = bench;
  const CAM = { lattice: [V(0, 0.95, 2.5), V(0, 0.72, 0)], diode: [V(0, 1.1, 2.3), V(0, 0.4, 0)], trans: [V(0, 1.25, 1.85), V(0, 0.15, 0)] };
  const mat = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 });
  const groups = { lattice: new THREE.Group(), diode: new THREE.Group(), trans: new THREE.Group() };
  Object.values(groups).forEach(g => scene.add(g));
  const sph = (r, m) => new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), m);
  const txt = (g, s, c, size, p) => { const sp = sprite(s, c, size); sp.position.copy(p); g.add(sp); return sp; };
  const wire = (g, pts, c = 0x8a6a2a) => { for (let i = 0; i < pts.length - 1; i++) g.add(rod(pts[i], pts[i + 1], c, 0.008)); };

  /* lattice: 7 × 5 atoms in a vertical plane */
  const NX = 7, NY = 5, DX = 0.26, LX = i => (i - (NX - 1) / 2) * DX, LY = j => 0.2 + j * DX;
  const DOP = [[1, 1], [3, 3], [5, 2]];
  const siM = mat(0x9aa3ab), pM = mat(0xd0782c), bM = mat(0x8a5bb8), eM = new THREE.MeshStandardMaterial({ color: 0x2c63b8, emissive: 0x10306a, roughness: 0.3 });
  const atoms = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    const a = sph(0.055, siM); a.position.set(LX(i), LY(j), 0); groups.lattice.add(a); atoms.push({ i, j, m: a });
    if (i < NX - 1) groups.lattice.add(rod(V(LX(i), LY(j), 0), V(LX(i + 1), LY(j), 0), 0xbfc6cc, 0.006));
    if (j < NY - 1) groups.lattice.add(rod(V(LX(i), LY(j), 0), V(LX(i), LY(j + 1), 0), 0xbfc6cc, 0.006));
  }
  // bond electrons (2 per bond)
  const bondE = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
    if (i < NX - 1) for (const s of [-1, 1]) { const e = sph(0.017, eM); e.position.set((LX(i) + LX(i + 1)) / 2 + s * 0.022, LY(j) + s * 0.012, 0.012); groups.lattice.add(e); bondE.push({ e, i, j, dir: 'h', s }); }
    if (j < NY - 1) for (const s of [-1, 1]) { const e = sph(0.017, eM); e.position.set(LX(i) + s * 0.012, (LY(j) + LY(j + 1)) / 2 + s * 0.022, 0.012); groups.lattice.add(e); bondE.push({ e, i, j, dir: 'v', s }); }
  }
  const freeM = new THREE.MeshStandardMaterial({ color: 0x22c8ff, emissive: 0x0a7fc0, roughness: 0.2 });
  const holeM = new THREE.MeshBasicMaterial({ color: 0xc44832 });
  const free = [], holes = [];
  for (let k = 0; k < 8; k++) { const e = sph(0.03, freeM); groups.lattice.add(e); free.push(e); const h = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.007, 8, 20), holeM); groups.lattice.add(h); holes.push(h); }
  const plus = txt(groups.lattice, '+', '#c44832', 0.2, V(LX(NX - 1) + 0.2, LY(2), 0)), minus = txt(groups.lattice, '−', '#2c63b8', 0.2, V(LX(0) - 0.2, LY(2), 0));
  const plateL = new THREE.Mesh(new THREE.BoxGeometry(0.03, NY * DX, 0.12), mat(0x8a8f96)), plateR = plateL.clone();
  plateL.position.set(LX(0) - 0.12, LY(2), 0); plateR.position.set(LX(NX - 1) + 0.12, LY(2), 0); groups.lattice.add(plateL, plateR);
  // random-walk state of carriers (continuous positions in lattice units)
  const rnd = (a, b) => a + Math.random() * (b - a);
  const carrier = () => ({ x: rnd(0, NX - 1), y: rnd(0, NY - 1), vx: rnd(-1, 1), vy: rnd(-1, 1) });
  let cs = { e: [], h: [] }, ckey = '';

  /* diode: block with p and n regions */
  const DW = 1.4, DH = 0.4, DD = 0.3;
  const pBox = new THREE.Mesh(new THREE.BoxGeometry(DW / 2, DH, DD), new THREE.MeshStandardMaterial({ color: 0xe8b4a8, transparent: true, opacity: 0.35, depthWrite: false }));
  const nBox = new THREE.Mesh(new THREE.BoxGeometry(DW / 2, DH, DD), new THREE.MeshStandardMaterial({ color: 0xa8c0e8, transparent: true, opacity: 0.35, depthWrite: false }));
  pBox.position.set(-DW / 4, 0.45, 0); nBox.position.set(DW / 4, 0.45, 0); groups.diode.add(pBox, nBox);
  const depM = new THREE.MeshBasicMaterial({ color: 0xf2e6b0, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide });
  const dep = new THREE.Mesh(new THREE.BoxGeometry(1, DH * 1.01, DD * 1.01), depM); dep.position.set(0, 0.45, 0); groups.diode.add(dep);
  const lblP = bench.label(V(-DW / 4, 0.68, 0), { offset: V(0, 0, 0) }), lblN = bench.label(V(DW / 4, 0.68, 0), { offset: V(0, 0, 0) });
  const lblDep = bench.label(V(0, 0.45 - DH / 2, DD / 2), { offset: V(0, -0.08, 0) });
  // fixed ions in the depletion zone (shown where uncovered)
  const ionP = [], ionN = [];
  for (let k = 0; k < 24; k++) {
    const a = txt(groups.diode, '−', '#c44832', 0.08, V(0, 0, 0)); ionP.push(a);   // acceptor ions (negative) on the p side
    const b = txt(groups.diode, '+', '#2c63b8', 0.08, V(0, 0, 0)); ionN.push(b);   // donor ions (positive) on the n side
  }
  const ionPos = []; for (let k = 0; k < 24; k++) ionPos.push([Math.random(), rnd(-DH / 2 + 0.04, DH / 2 - 0.04), rnd(-DD / 2 + 0.03, DD / 2 - 0.03)]);
  const dCar = { e: [], h: [] };
  for (let k = 0; k < 28; k++) {
    const e = sph(0.022, freeM); groups.diode.add(e); dCar.e.push({ m: e, x: rnd(0, 1), y: rnd(-1, 1), z: rnd(-1, 1), v: rnd(0.5, 1) });
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.006, 8, 18), holeM); groups.diode.add(h); dCar.h.push({ m: h, x: rnd(0, 1), y: rnd(-1, 1), z: rnd(-1, 1), v: rnd(0.5, 1) });
  }
  // circuit: battery (below), wires, bulb
  const batt = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.14), mat(0x30343a)); batt.position.set(0, 0.08, 0.35); groups.diode.add(batt);
  const battL = bench.label(V(-0.12, 0.15, 0.42), { offset: V(0, 0.05, 0) }), battR = bench.label(V(0.12, 0.15, 0.42), { offset: V(0, 0.05, 0) });
  wire(groups.diode, [V(-DW / 2, 0.45, 0), V(-DW / 2 - 0.1, 0.45, 0), V(-DW / 2 - 0.1, 0.08, 0.35), V(-0.16, 0.08, 0.35)]);
  wire(groups.diode, [V(DW / 2, 0.45, 0), V(DW / 2 + 0.1, 0.45, 0), V(DW / 2 + 0.1, 0.08, 0.35), V(0.16, 0.08, 0.35)]);
  const bulbM = new THREE.MeshStandardMaterial({ color: 0xfff6d8, emissive: 0x000000, transparent: true, opacity: 0.85, roughness: 0.2 });
  const bulb = sph(0.07, bulbM); bulb.position.set(DW / 2 + 0.1, 0.27, 0.18); groups.diode.add(bulb);
  const bulbLight = new THREE.PointLight(0xffd27a, 0, 1.2); bulbLight.position.copy(bulb.position); groups.diode.add(bulbLight);

  /* transistor circuit on a board */
  const board = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.03, 0.9), mat(0x2f6a45)); board.position.set(0, 0.03, 0); groups.trans.add(board);
  const tBody = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.16, 24, 1, false, 0, Math.PI), mat(0x1b1d20)); tBody.rotation.y = Math.PI / 2; tBody.position.set(0, 0.24, 0); groups.trans.add(tBody);
  const tFlat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.005), mat(0x1b1d20)); tFlat.position.set(0, 0.24, 0); groups.trans.add(tFlat);
  [-0.05, 0, 0.05].forEach(x => groups.trans.add(rod(V(x, 0.16, 0), V(x, 0.045, 0), 0xb8bcc2, 0.006)));
  txt(groups.trans, 'C', '#333', 0.07, V(-0.05, 0.36, 0.06)); txt(groups.trans, 'B', '#333', 0.07, V(0, 0.36, 0.06)); txt(groups.trans, 'E', '#333', 0.07, V(0.05, 0.36, 0.06));
  const tLamp = sph(0.09, bulbM.clone()); tLamp.position.set(-0.45, 0.3, -0.2); groups.trans.add(tLamp);
  groups.trans.add(rod(V(-0.45, 0.045, -0.2), V(-0.45, 0.22, -0.2), 0x8a8f96, 0.02));
  const tLight = new THREE.PointLight(0xffd27a, 0, 1.6); tLight.position.copy(tLamp.position); groups.trans.add(tLight);
  const tBatt = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.12), mat(0x30343a)); tBatt.position.set(-0.6, 0.12, 0.2); groups.trans.add(tBatt);
  txt(groups.trans, '6 V', '#ffffff', 0.07, V(-0.6, 0.2, 0.27));
  const potK = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 20), mat(0x2c63b8)); potK.position.set(0.5, 0.07, 0.2); groups.trans.add(potK);
  const potI = rod(V(0, 0, 0), V(0, 0, 0.05), 0xffffff, 0.006); potK.add(potI); potI.position.y = 0.03;
  const ldr = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 20), mat(0xd8b24a)); ldr.position.set(0.5, 0.09, 0.2); groups.trans.add(ldr);
  const sun = sph(0.07, new THREE.MeshStandardMaterial({ color: 0xffd04a, emissive: 0xffb000 })); sun.position.set(0.75, 0.75, 0.2); groups.trans.add(sun);
  const Y = 0.05;
  wire(groups.trans, [V(-0.6, Y, 0.2), V(-0.6, Y, -0.2), V(-0.45, Y, -0.2)]);
  wire(groups.trans, [V(-0.45, Y, -0.2), V(-0.05, Y, -0.2), V(-0.05, Y, 0)]);
  wire(groups.trans, [V(0.05, Y, 0), V(0.05, Y, 0.38), V(-0.6, Y, 0.38), V(-0.6, Y, 0.2)]);
  wire(groups.trans, [V(0, Y, 0), V(0, Y, 0.2), V(0.5, Y, 0.2)]);
  const lblBase = bench.label(V(0.5, 0.12, 0.2), { offset: V(0, 0.12, 0) });
  const lblLamp = bench.label(V(-0.45, 0.4, -0.2), { offset: V(0, 0.08, 0) });
  const flowB = [], flowC = [];
  for (let k = 0; k < 6; k++) { const d = sph(0.014, freeM); groups.trans.add(d); flowB.push(d); }
  for (let k = 0; k < 14; k++) { const d = sph(0.016, freeM); groups.trans.add(d); flowC.push(d); }
  const pathC = [V(0.05, Y + 0.01, 0.38), V(0.05, Y + 0.01, 0), V(-0.05, Y + 0.01, 0), V(-0.05, Y + 0.01, -0.2), V(-0.45, Y + 0.01, -0.2), V(-0.6, Y + 0.01, -0.2), V(-0.6, Y + 0.01, 0.38)];
  const pathB = [V(0.05, Y + 0.012, 0.3), V(0.05, Y + 0.012, 0.05), V(0, Y + 0.012, 0.05), V(0, Y + 0.012, 0.2), V(0.5, Y + 0.012, 0.2)];
  const along = (path, u) => { const L = []; let tot = 0; for (let i = 0; i < path.length - 1; i++) { const l = path[i].distanceTo(path[i + 1]); L.push(l); tot += l; } let d = (u % 1) * tot; for (let i = 0; i < L.length; i++) { if (d <= L[i]) return path[i].clone().lerp(path[i + 1], d / L[i]); d -= L[i]; } return path[path.length - 1].clone(); };

  let mode = '', ph = 0, phC = 0, phB = 0, last = performance.now();
  bench.onFrame(() => {
    const st = flat.state, now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now; ph += dt;
    if (st.mode !== mode) {
      mode = st.mode; Object.entries(groups).forEach(([k, g]) => { g.visible = k === mode; });
      [lblP, lblN, lblDep, battL, battR].forEach(l => l.show(mode === 'diode'));
      camera.position.copy(CAM[mode][0]); controls.target.copy(CAM[mode][1]); controls.update(); [lblBase, lblLamp].forEach(l => l.show(mode === 'trans'));
    }
    if (mode === 'lattice') {
      const key = st.dope + st.temp;
      if (key !== ckey) {
        ckey = key; const th = CARRIERS[st.temp], ex = st.temp === 'cold' ? 0 : 3;
        cs = { e: [], h: [] };
        for (let k = 0; k < th + (st.dope === 'n' ? ex : 0); k++) cs.e.push(carrier());
        for (let k = 0; k < th + (st.dope === 'p' ? ex : 0); k++) cs.h.push(carrier());
        atoms.forEach(a => { const d = DOP.findIndex(([i, j]) => i === a.i && j === a.j); a.m.material = d >= 0 && st.dope !== 'i' ? (st.dope === 'n' ? pM : bM) : siM; a.m.scale.setScalar(d >= 0 && st.dope !== 'i' ? 1.15 : 1); });
      }
      const move = (c, drift) => {
        c.vx += rnd(-3, 3) * dt; c.vy += rnd(-3, 3) * dt; const sp = Math.hypot(c.vx, c.vy) || 1; c.vx = c.vx / sp * 1.2; c.vy = c.vy / sp * 1.2;
        c.x += (c.vx + drift) * dt; c.y += c.vy * dt;
        if (c.y < 0 || c.y > NY - 1) { c.vy *= -1; c.y = Math.max(0, Math.min(NY - 1, c.y)); }
        if (c.x < 0) { if (drift) c.x = NX - 1; else { c.vx *= -1; c.x = 0; } }
        if (c.x > NX - 1) { if (drift) c.x = 0; else { c.vx *= -1; c.x = NX - 1; } }
      };
      free.forEach((m, k) => { const c = cs.e[k]; m.visible = !!c; if (!c) return; move(c, st.field ? 1.6 : 0); m.position.set(LX(0) + c.x * DX + 0.06, LY(0) + c.y * DX + 0.06, 0.05); });
      holes.forEach((m, k) => {
        const c = cs.h[k]; m.visible = !!c; if (!c) return;
        // holes hop from bond to bond: show them snapped to bond midpoints
        if (!c.t || ph > c.t) { c.t = ph + 0.35; c.x += (st.field ? -1 : Math.round(rnd(-1, 1))); c.y += Math.round(rnd(-1, 1)) * 0.5; if (c.x < 0) c.x = st.field ? NX - 1.5 : 0.5; if (c.x > NX - 1) c.x = st.field ? 0.5 : NX - 1.5; c.y = Math.max(0, Math.min(NY - 1, c.y)); }
        const bx = Math.floor(c.x) + 0.5, by = Math.round(c.y);
        m.position.set(LX(0) + Math.min(NX - 1.5, Math.max(0.5, bx)) * DX, LY(0) + by * DX, 0.03);
      });
      // hide a bond electron where a thermally broken bond / hole sits (visual hint)
      bondE.forEach(b => { b.e.visible = true; });
      cs.h.forEach(c => { const bx = Math.min(NX - 2, Math.max(0, Math.floor(c.x))), by = Math.round(c.y); const b = bondE.find(q => q.dir === 'h' && q.i === bx && q.j === by && q.s === 1); if (b) b.e.visible = false; });
      plus.visible = minus.visible = plateL.visible = plateR.visible = st.field;
    } else if (mode === 'diode') {
      const U = st.U, w0 = 0.3, w = w0 * Math.sqrt(Math.max(0.0004, 0.75 - U) / 0.75), I = diodeI(U);
      dep.scale.x = Math.max(0.004, w); lblDep.text = T(STR.dep);
      lblP.text = T(STR.pReg); lblN.text = T(STR.nReg);
      ionP.forEach((s, k) => { const [u, y, z] = ionPos[k]; s.position.set(-u * w / 2, 0.45 + y, z + 0.02); s.visible = w > 0.02; });
      ionN.forEach((s, k) => { const [u, y, z] = ionPos[(k + 7) % 24]; s.position.set(u * w / 2, 0.45 + y, z + 0.02); s.visible = w > 0.02; });
      const flow = I > 1e-4 ? Math.min(1, Math.log10(I / 1e-4) / 2.5) : 0;   // 0 … 1
      const half = DW / 2;
      dCar.e.forEach(c => {   // electrons live in the n region (x > w/2), move left when forward current flows
        c.x -= flow * c.v * dt * 0.8; if (c.x < -0.15) c.x = 1;
        const x = c.x >= 0 ? w / 2 + c.x * (half - w / 2) : c.x * half * 0.7;   // x < 0: crossed into p region and recombines
        c.m.visible = c.x >= 0 || flow > 0; c.m.position.set(x, 0.45 + c.y * (DH / 2 - 0.03) + Math.sin(ph * 3 + c.v * 9) * 0.01, c.z * (DD / 2 - 0.03));
      });
      dCar.h.forEach(c => {
        c.x -= flow * c.v * dt * 0.8; if (c.x < -0.15) c.x = 1;
        const x = c.x >= 0 ? -(w / 2 + c.x * (half - w / 2)) : -c.x * half * 0.7;
        c.m.visible = c.x >= 0 || flow > 0; c.m.position.set(x, 0.45 + c.y * (DH / 2 - 0.03) + Math.cos(ph * 3 + c.v * 9) * 0.01, c.z * (DD / 2 - 0.03)); c.m.lookAt(bench.camera.position);
      });
      battL.text = U > 0 ? '+' : U < 0 ? '−' : '0'; battR.text = U > 0 ? '−' : U < 0 ? '+' : '0';
      const b = Math.min(1, I / 0.03);
      bulbM.emissive.setRGB(b, 0.8 * b, 0.3 * b); bulbLight.intensity = 1.5 * b;
    } else {
      const t = trans(st), b = t.p;
      tLamp.material.emissive.setRGB(b, 0.8 * b, 0.3 * b); tLight.intensity = 2 * b;
      potK.visible = st.base === 'pot'; ldr.visible = sun.visible = st.base === 'ldr';
      potK.rotation.y = -st.UB / 6 * 4.5;
      if (st.base === 'ldr') { const lv = { bright: 1, dusk: 0.35, dark: 0 }[st.light]; sun.material.emissive.setRGB(lv, 0.7 * lv, 0); sun.material.color.setRGB(0.3 + 0.7 * lv, 0.3 + 0.5 * lv, 0.2); sun.position.y = 0.3 + 0.45 * lv; }
      lblBase.text = st.base === 'ldr' ? 'LDR' : 'U_B = ' + N(st.UB, 1) + ' V'; lblLamp.text = '6 V / 60 Ω';
      phC += dt * Math.min(1, t.ic / ICMAX) * 0.25; phB += dt * Math.min(1, t.ib / 0.5e-3) * 0.25;
      flowC.forEach((d, k) => { d.visible = t.ic > 0; d.position.copy(along(pathC, phC + k / flowC.length)); });
      flowB.forEach((d, k) => { d.visible = t.ib > 0; d.position.copy(along(pathB, phB + k / flowB.length)); });
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.semi3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
