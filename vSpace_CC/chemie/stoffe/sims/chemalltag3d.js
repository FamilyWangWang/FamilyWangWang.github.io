/* Chemie im Alltag (Kl. 7–10) – Kristallwasser, Kalk und Säure, Verkupfern, Kläranlage.
   mode 'hydrat': 25,0 g blue copper sulfate pentahydrate CuSO4·5H2O (0,1 mol) heated for t min; water lost f = min(1, t/6):
       mass 25,0 − 9,0 f g (9,0 g = 0,5 mol water); wasser: drops of water added to the white residue (turns blue again, gets warm).
   mode 'kalk': 10 g lime (CaCO3, 0,1 mol) + V mL hydrochloric acid c = 1 mol/L: CaCO3 + 2 HCl → CaCl2 + H2O + CO2;
       dissolved n = min(0,1, V/2000) mol, CO2 volume n · 24 L (room temperature), lime left 10 − 100 n g.
   mode 'kupfer': iron nail and copper plate in copper sulfate solution, current I (A) for t (min); pol true = nail at the minus pole:
       copper deposited on the cathode m = I · t · 60 · 63,5 / (2 · 96 485) g.
   mode 'klaer': model sewage plant, dirt 100 %; stages rechen (removes 10 %), vorklaer (30 % of the rest), belebung (85 % of the rest),
       faellung (removes phosphate: 50 % of the rest).
   apply(cfg) keys: mode, t, wasser, saeure, V, I, tz, pol, rechen, vorklaer, belebung, faellung, hide, reset, locked
   seen: 'h:<t>:<0|1>' · 'k:<saeure>:<V>' · 'z:<I>:<tz>:<0|1>' · 'w:<r><v><b><f>' (each 0|1)
   Registers window.Sims.chemalltag3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';
const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => String(I18N.num(x, d)).replace('-', '−');
const L3 = (de, zh, en) => ({ de, zh, en });
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const rd = (x, d) => Math.round(x * 10 ** d) / 10 ** d;
export const hydMass = (t, w) => w ? 25 : 25 - 9 * Math.min(1, t / 6);
export const kalkN = V => Math.min(0.1, V / 2000);
export const cuMass = (I, tz) => I * tz * 60 * 63.5 / (2 * 96485);
export const dirt = (r, v, b, f) => { let d = 100; if (r) d *= 0.9; if (v) d *= 0.7; if (b) d *= 0.15; if (f) d *= 0.5; return d; };
const STR = {
  t: L3('Erhitzen', '加热', 'Heating'), wasser: L3('Wasser auf den Rückstand tropfen', '往残留物上滴水', 'Drip water onto the residue'),
  saeure: L3('Säure', '酸', 'Acid'), saeureO: { salz: L3('Salzsäure', '盐酸', 'hydrochloric acid'), essig: L3('Essigsäure', '醋酸', 'acetic acid') },
  V: L3('Säure (1 mol/L)', '酸（1 mol/L）', 'Acid (1 mol/L)'),
  I: L3('Stromstärke', '电流', 'Current'), tz: L3('Zeit', '时间', 'Time'), pol: L3('Nagel am Minuspol', '钉子接负极', 'Nail at the minus pole'),
  rechen: L3('Rechen', '格栅', 'Screen'), vorklaer: L3('Vorklärbecken', '初沉池', 'Primary settling tank'), belebung: L3('Belebungsbecken (Bakterien)', '曝气池（细菌）', 'Aeration tank (bacteria)'), faellung: L3('Fällung (Phosphat)', '沉淀（磷酸盐）', 'Precipitation (phosphate)'),
  roH: L3('Nach {t} min: Masse {m} g · {f} des Kristallwassers ausgetrieben · Farbe {c}', '{t} min 后：质量 {m} g · 结晶水已去除 {f} · 颜色 {c}', 'After {t} min: mass {m} g · {f} of the water of crystallisation driven off · colour {c}'),
  roHw: L3('Wasser zugetropft: Das weiße Pulver wird wieder blau und warm · Masse wieder 25,0 g (mit 9,0 g Wasser)', '滴入水：白色粉末重新变蓝并发热 · 质量又是 25.0 g（含 9.0 g 水）', 'Water added: the white powder turns blue again and gets warm · mass 25.0 g again (with 9.0 g of water)'),
  blau: L3('blau', '蓝色', 'blue'), hell: L3('hellblau', '浅蓝色', 'pale blue'), weiss: L3('weiß', '白色', 'white'),
  roK: L3('{V} mL {s}: {n} mol Kalk gelöst · {g} L Kohlenstoffdioxid · {r} g Kalk übrig', '{V} mL {s}：溶解了 {n} mol 石灰石 · {g} L 二氧化碳 · 剩下 {r} g 石灰石', '{V} mL {s}: {n} mol of lime dissolved · {g} L carbon dioxide · {r} g of lime left'),
  roZ: L3('{I} A · {t} min = {Q} C · {where}: {m} g Kupfer', '{I} A · {t} min = {Q} C · {where}：{m} g 铜', '{I} A · {t} min = {Q} C · {where}: {m} g of copper'),
  aufNagel: L3('auf dem Nagel abgeschieden', '析出在钉子上', 'deposited on the nail'), aufPlatte: L3('Nagel löst sich auf, auf der Kupferplatte abgeschieden', '钉子溶解，析出在铜片上', 'nail dissolves, deposited on the copper plate'),
  roW: L3('Verschmutzung am Ablauf: {d} % des Zulaufs', '出水污染：进水的 {d} %', 'Pollution at the outlet: {d} % of the inflow'),
  tH: L3('Masse beim Erhitzen', '加热时的质量', 'Mass while heating'), tK: L3('Kohlenstoffdioxid und Säuremenge', '二氧化碳与酸的用量', 'Carbon dioxide and amount of acid'),
  tZ: L3('Abgeschiedenes Kupfer und Ladung', '析出的铜与电荷量', 'Deposited copper and charge'), tW: L3('Verschmutzung nach jeder Stufe', '每一级后的污染', 'Pollution after each stage'),
  zulauf: L3('Zulauf', '进水', 'Inflow'), ablauf: L3('Ablauf', '出水', 'Outlet'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Diagramm', '图表', 'Diagram')
};
const STAGES = ['rechen', 'vorklaer', 'belebung', 'faellung'];

function makeFlat(init) {
  const st = Object.assign({ mode: 'hydrat', t: 0, wasser: false, saeure: 'salz', V: 50, I: 1, tz: 10, pol: true, rechen: false, vorklaer: false, belebung: false, faellung: false, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    const guard = (k, fn) => v => { if (locked(k)) { ctl[k].set(st[k]); update(); return; } fn(v); update(); };
    const sl = (k, min, max, step, fmt) => Controls.slider({ label: () => T(STR[k]), min, max, step, value: st[k], format: fmt, onChange: guard(k, v => { st[k] = Math.round(Math.round(v / step) * step * 1000) / 1000; }) });
    const tg = k => Controls.toggle({ label: () => T(STR[k]), value: st[k], onChange: guard(k, v => { st[k] = !!v; }) });
    ctl.t = sl('t', 0, 10, 1, v => N(v, 0) + ' min'); ctl.wasser = tg('wasser');
    ctl.saeure = Controls.segmented({ label: () => T(STR.saeure), value: st.saeure, options: ['salz', 'essig'].map(o => ({ value: o, label: () => T(STR.saeureO[o]) })), onChange: guard('saeure', v => { st.saeure = v; }) });
    ctl.V = sl('V', 0, 250, 25, v => N(v, 0) + ' mL');
    ctl.I = sl('I', 0.5, 2, 0.5, v => N(v, 1) + ' A'); ctl.tz = sl('tz', 5, 30, 5, v => N(v, 0) + ' min'); ctl.pol = tg('pol');
    STAGES.forEach(k => { ctl[k] = tg(k); });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(...Object.keys(ctl).map(k => ctl[k].el), readout);
  }
  const visible = () => ({ hydrat: ['t', 'wasser'], kalk: ['saeure', 'V'], kupfer: ['I', 'tz', 'pol'], klaer: STAGES })[st.mode];
  function update() {
    const Mo = st.mode, VIS = visible();
    if (Mo === 'hydrat' && st.t === 0 && st.wasser) st.wasser = false;
    Object.keys(ctl).forEach(k => { ctl[k].el.style.display = VIS.includes(k) && !locked(k) ? '' : 'none'; ctl[k].set(st[k]); if (ctl[k].relabel) ctl[k].relabel(); });
    let ro = '';
    if (Mo === 'hydrat') { see(`h:${st.t}:${st.wasser ? 1 : 0}`); const f = Math.min(1, st.t / 6);
      ro = st.wasser ? T(STR.roHw) : T(STR.roH).replace('{t}', N(st.t, 0)).replace('{m}', N(rd(hydMass(st.t, false), 1), 1)).replace('{f}', N(Math.round(f * 100), 0) + ' %').replace('{c}', T(f < 0.3 ? STR.blau : f < 1 ? STR.hell : STR.weiss)); }
    else if (Mo === 'kalk') { see(`k:${st.saeure}:${st.V}`); const n = kalkN(st.V);
      ro = T(STR.roK).replace('{V}', N(st.V, 0)).replace('{s}', T(STR.saeureO[st.saeure])).replace('{n}', N(rd(n, 3), n * 1000 % 10 ? 3 : 2)).replace('{g}', N(rd(n * 24, 1), 1)).replace('{r}', N(rd(10 - 100 * n, 1), 1)); }
    else if (Mo === 'kupfer') { see(`z:${st.I}:${st.tz}:${st.pol ? 1 : 0}`);
      ro = T(STR.roZ).replace('{I}', N(st.I, 1)).replace('{t}', N(st.tz, 0)).replace('{Q}', N(st.I * st.tz * 60, 0)).replace('{where}', T(st.pol ? STR.aufNagel : STR.aufPlatte)).replace('{m}', N(rd(cuMass(st.I, st.tz), 2), 2)); }
    else { see('w:' + STAGES.map(k => st[k] ? 1 : 0).join('')); ro = T(STR.roW).replace('{d}', N(rd(dirt(st.rechen, st.vorklaer, st.belebung, st.faellung), 1), 1)); }
    if (st.hide) ro = '';
    readout.textContent = ro; readout.style.display = ro ? '' : 'none';
    draw();
    if (api) api.changed();
  }
  function draw() {
    svg.innerHTML = ''; const s = svgKit(svg); svg.setAttribute('viewBox', '0 0 340 170'); const Mo = st.mode;
    const line = (x1, y1, x2, y2, style) => s.el('line', { x1, y1, x2, y2, style });
    const tx = (x, y, t, sz = 7.5, a = 'middle', c = 'var(--muted)', w = 500) => s.txt(x, y, t, sz, a, c, w);
    tx(170, 13, T(STR[{ hydrat: 'tH', kalk: 'tK', kupfer: 'tZ', klaer: 'tW' }[Mo]]), 9.5, 'middle', 'var(--muted)', 600);
    const x0 = 50, y0 = 145, W = 260, H = 110, axes = () => { line(x0, y0, x0 + W, y0, 'stroke:var(--muted)'); line(x0, y0, x0, y0 - H, 'stroke:var(--muted)'); };
    const path = (f, a, b) => { let d = ''; for (let i = 0; i <= 60; i++) { const u = a + (b - a) * i / 60; d += (i ? 'L' : 'M') + f(u).map(v => v.toFixed(1)).join(' '); } s.el('path', { d, style: 'fill:none;stroke:#2f6fae;stroke-width:2' }); };
    const dot = (x, y, t, anc = 'start') => { s.el('circle', { cx: x, cy: y, r: 3.5, style: 'fill:#d0632c' }); tx(x + (anc === 'start' ? 6 : -6), y - 6, t, 8, anc, 'var(--text)', 700); };
    if (Mo === 'hydrat') {
      axes(); const Y = m => y0 - (m - 10) / 16 * H; [0, 2, 4, 6, 8, 10].forEach(t => tx(x0 + t / 10 * W, 156, N(t, 0) + ' min', 7)); [10, 16, 25].forEach(m => tx(x0 - 4, Y(m) + 3, N(m, 0) + ' g', 7, 'end'));
      if (st.hide) { tx(x0 + W / 2, y0 - H / 2, '?', 16, 'middle', 'var(--text)', 700); return; }
      path(t => [x0 + t / 10 * W, Y(hydMass(t, false))], 0, 10);
      const m = hydMass(st.t, st.wasser); dot(x0 + st.t / 10 * W, Y(m), N(rd(m, 1), 1) + ' g', st.t > 7 ? 'end' : 'start');
    } else if (Mo === 'kalk') {
      axes(); const Y = g => y0 - g / 3 * H; [0, 50, 100, 150, 200, 250].forEach(v => tx(x0 + v / 250 * W, 156, N(v, 0) + ' mL', 7)); [0, 1.2, 2.4].forEach(g => tx(x0 - 4, Y(g) + 3, N(g, 1) + ' L', 7, 'end'));
      if (st.hide) { tx(x0 + W / 2, y0 - H / 2, '?', 16, 'middle', 'var(--text)', 700); return; }
      path(v => [x0 + v / 250 * W, Y(kalkN(v) * 24)], 0, 250);
      dot(x0 + st.V / 250 * W, Y(kalkN(st.V) * 24), N(rd(kalkN(st.V) * 24, 1), 1) + ' L', st.V > 180 ? 'end' : 'start');
    } else if (Mo === 'kupfer') {
      axes(); const Qm = 3600, Mm = cuMass(2, 30), Y = m => y0 - m / Mm * H; [0, 1200, 2400, 3600].forEach(q => tx(x0 + q / Qm * W, 156, N(q, 0) + ' C', 7)); [0, rd(Mm / 2, 2), rd(Mm, 2)].forEach(m => tx(x0 - 4, Y(m) + 3, N(m, 2) + ' g', 7, 'end'));
      if (st.hide) { tx(x0 + W / 2, y0 - H / 2, '?', 16, 'middle', 'var(--text)', 700); return; }
      path(q => [x0 + q / Qm * W, Y(q * 63.5 / (2 * 96485))], 0, Qm);
      const Q = st.I * st.tz * 60; dot(x0 + Q / Qm * W, Y(cuMass(st.I, st.tz)), N(rd(cuMass(st.I, st.tz), 2), 2) + ' g', Q > 2600 ? 'end' : 'start');
    } else {
      const xs = [40, 92, 144, 196, 248, 300], lbl = [T(STR.zulauf), T(STR.rechen), T(STR.vorklaer).split(' ')[0], T(STR.belebung).split(' ')[0], T(STR.faellung).split(' ')[0], T(STR.ablauf)];
      let d = 100; const vals = [100]; STAGES.forEach((k, i) => { if (st[k]) d *= [0.9, 0.7, 0.15, 0.5][i]; vals.push(d); }); vals.push(d);
      xs.forEach((x, i) => { const v = vals[i]; s.el('rect', { x: x - 14, y: 140 - v, width: 28, height: v, style: `fill:${i === 0 ? '#8a6a3a' : '#a0815a'};opacity:${i === 0 || i === 5 ? 0.95 : 0.7}` });
        tx(x, 156, lbl[i], 6.5); if (!st.hide || i === 0) tx(x, 136 - v, N(Math.round(v), 0) + ' %', 7, 'middle', 'var(--text)', 600); else tx(x, 130, '?', 10, 'middle', 'var(--text)', 700); });
    }
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      ['mode', 't', 'wasser', 'saeure', 'V', 'I', 'tz', 'pol', ...STAGES].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

/* ---------- 3D ---------- */
const CAM = { hydrat: [V3(0.16, 0.42, 0.36), V3(0, 0.12, 0)], kalk: [V3(0.2, 0.3, 0.5), V3(0, 0.1, 0)], kupfer: [V3(0.25, 0.32, 0.55), V3(0, 0.12, 0)], klaer: [V3(0.3, 0.55, 0.9), V3(0.1, 0, 0)] };
const lerpC = (a, b, f) => new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, f)));
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: CAM.hydrat[0], target: CAM.hydrat[1], fov: 38, minDistance: 0.25, maxDistance: 5, designAspect: 1.6 });
  const { scene, camera, controls } = bench;
  const dyn = new THREE.Group(); scene.add(dyn);
  const clear = g => { while (g.children.length) { const o = g.children.pop(); o.traverse(c => { if (c.geometry) c.geometry.dispose(); }); } };
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.5 }, o));
  const glass = () => new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  const lb = Array.from({ length: 6 }, () => bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) }));
  const label = (i, pos, txt) => { lb[i].retarget(pos); lb[i].text = txt; lb[i].show(true); };
  const add = (geo, m, x = 0, y = 0, z = 0, parent = dyn) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };
  let mode0 = '', k0 = '', bubbles = null, rate = 0;
  const beaker = (r, h, liq, col, op = 0.6) => { add(new THREE.CylinderGeometry(r, r, h, 40, 1, true), glass(), 0, h / 2, 0); add(new THREE.CircleGeometry(r, 40), glass(), 0, 0.001, 0).rotation.x = -Math.PI / 2;
    if (liq > 0) add(new THREE.CylinderGeometry(r * 0.97, r * 0.97, liq, 40), mat(col, { transparent: true, opacity: op, depthWrite: false }), 0, liq / 2 + 0.002, 0); };
  function sync() {
    const st = flat.state, Mo = st.mode;
    if (Mo !== mode0) { mode0 = Mo; camera.position.copy(CAM[Mo][0]); controls.target.copy(CAM[Mo][1]); controls.update(); }
    const kk = JSON.stringify([Mo, st.t, st.wasser, st.saeure, st.V, st.I, st.tz, st.pol, ...STAGES.map(k => st[k]), st.hide, I18N.lang]); if (kk === k0) return; k0 = kk;
    clear(dyn); lb.forEach(l => l.show(false)); bubbles = null; rate = 0;
    if (Mo === 'hydrat') {
      const f = st.wasser ? 0 : Math.min(1, st.t / 6);
      for (let k = 0; k < 3; k++) { const leg = add(new THREE.CylinderGeometry(0.003, 0.003, 0.12, 8), mat(0x555555, { metalness: 0.7 }), 0.05 * Math.cos(k * 2.09), 0.06, 0.05 * Math.sin(k * 2.09)); void leg; }
      add(new THREE.TorusGeometry(0.055, 0.003, 8, 40), mat(0x555555, { metalness: 0.7 }), 0, 0.12, 0).rotation.x = Math.PI / 2;
      const bowl = add(new THREE.SphereGeometry(0.05, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2.6), mat(0xf4f1ea, { side: THREE.DoubleSide }), 0, 0.165, 0); void bowl;
      const heap = add(new THREE.ConeGeometry(0.03, 0.014 + 0.006 * (1 - f), 24), mat(lerpC(0x2f7fd8, 0xf2f2ee, f), { roughness: 0.9 }), 0, 0.13, 0); void heap;
      add(new THREE.CylinderGeometry(0.012, 0.016, 0.05, 20), mat(0x777b80, { metalness: 0.6 }), 0, 0.025, 0);
      if (st.t > 0 && !st.wasser) { add(new THREE.ConeGeometry(0.01, 0.05, 16), new THREE.MeshBasicMaterial({ color: 0x4a7cff, transparent: true, opacity: 0.7 }), 0, 0.075, 0);
        if (f < 1) { bubbles = new THREE.Group(); dyn.add(bubbles); for (let k = 0; k < 10; k++) { const b = add(new THREE.SphereGeometry(0.004, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }), (k % 5 - 2) * 0.008, 0.15 + k * 0.012, ((k * 7) % 5 - 2) * 0.008, bubbles); void b; } rate = 0.04; } }
      if (st.wasser) { add(new THREE.CylinderGeometry(0.004, 0.004, 0.06, 12), glass(), 0.01, 0.21, 0); add(new THREE.SphereGeometry(0.004, 10, 8), mat(0x9fd0ff, { transparent: true, opacity: 0.8 }), 0.01, 0.17, 0); }
      if (!st.hide) label(0, V3(0, 0.2, 0.04), N(rd(hydMass(st.t, st.wasser), 1), 1) + ' g');
    } else if (Mo === 'kalk') {
      const n = kalkN(st.V), left = 10 - 100 * n, liq = 0.02 + st.V / 250 * 0.08;
      beaker(0.06, 0.13, liq, 0xe8f0f4, 0.45);
      if (left > 0.01) add(new THREE.DodecahedronGeometry(0.012 + 0.018 * Math.cbrt(left / 10), 0), mat(0xeae6dc, { roughness: 0.95 }), 0, 0.02, 0);
      if (st.V > 0 && left > 0.01 && !st.hide) { bubbles = new THREE.Group(); dyn.add(bubbles); for (let k = 0; k < 18; k++) add(new THREE.SphereGeometry(0.003, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 }), (k % 6 - 2.5) * 0.007, 0.02 + (k * 0.37 % 1) * liq, ((k * 5) % 6 - 2.5) * 0.007, bubbles); rate = st.saeure === 'salz' ? 0.08 : 0.025; bubbles.userData.top = liq; }
      label(0, V3(0, 0.15, 0), st.V + ' mL ' + T(STR.saeureO[st.saeure]));
      if (!st.hide) label(1, V3(0.07, 0.03, 0.03), N(rd(left, 1), 1) + ' g CaCO₃'), label(2, V3(-0.07, 0.12, 0), N(rd(n * 24, 1), 1) + ' L CO₂');
    } else if (Mo === 'kupfer') {
      beaker(0.07, 0.14, 0.11, 0x2f7fd8, 0.45);
      const m = cuMass(st.I, st.tz), f = Math.min(1, m / cuMass(2, 30) * 1.6);
      const nail = add(new THREE.CylinderGeometry(0.003, 0.003, 0.13, 12), mat(st.pol ? lerpC(0x9aa0a6, 0xb8693a, st.hide ? 0 : f) : 0x9aa0a6, { metalness: 0.7, roughness: 0.4 }), -0.035, 0.08, 0);
      add(new THREE.CylinderGeometry(0.008, 0.008, 0.002, 16), nail.material, -0.035, 0.146, 0);
      add(new THREE.BoxGeometry(0.03, 0.12, 0.002), mat(!st.pol && !st.hide ? lerpC(0xc47a45, 0xa65a2a, f) : 0xc47a45, { metalness: 0.6, roughness: 0.35 }), 0.035, 0.08, 0);
      add(new THREE.BoxGeometry(0.06, 0.03, 0.03), mat(0x2b2f36), 0, 0.2, 0);
      const wire = (x, col) => { const c = new THREE.CatmullRomCurve3([V3(x, 0.145, 0), V3(x, 0.18, 0), V3(Math.sign(x) * 0.02, 0.2, 0)]); add(new THREE.TubeGeometry(c, 12, 0.0015, 6, false), mat(col)); };
      wire(-0.035, st.pol ? 0x2f6fae : 0xd03030); wire(0.035, st.pol ? 0xd03030 : 0x2f6fae);
      label(0, V3(-0.035, 0.24, 0), st.pol ? '−' : '+'); label(1, V3(0.035, 0.24, 0), st.pol ? '+' : '−');
      label(2, V3(-0.07, 0.04, 0.05), 'Fe'); label(3, V3(0.07, 0.04, 0.05), 'Cu');
      if (!st.hide) label(4, V3(0, 0.27, 0), N(rd(m, 2), 2) + ' g Cu');
    } else {
      const dirtCol = d => lerpC(0x9fc3e0, 0x6a4a28, d / 100);
      let d = 100; const xs = [-0.25, -0.05, 0.15, 0.35, 0.55];
      add(new THREE.BoxGeometry(1.1, 0.004, 0.35), mat(0x8a9a6a, { roughness: 0.95 }), 0.15, -0.002, 0);
      STAGES.forEach((k, i) => { const x = xs[i];
        if (k === 'belebung') add(new THREE.BoxGeometry(0.16, 0.05, 0.16), mat(0x9a9a9a), x, 0.025, 0); else add(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 32), mat(0x9a9a9a), x, 0.025, 0);
        const before = d; if (st[k]) d *= [0.9, 0.7, 0.15, 0.5][i];
        const water = k === 'belebung' ? new THREE.BoxGeometry(0.15, 0.004, 0.15) : new THREE.CylinderGeometry(0.07, 0.07, 0.004, 32);
        add(water, mat(st[k] ? dirtCol(st.hide ? before : d) : 0x777777, { roughness: 0.25, transparent: !st[k], opacity: st[k] ? 1 : 0.35 }), x, 0.051, 0);
        if (k === 'rechen' && st.rechen) for (let j = 0; j < 7; j++) add(new THREE.BoxGeometry(0.003, 0.06, 0.003), mat(0x444444), x - 0.045 + j * 0.015, 0.07, 0);
        label(i, V3(x, 0.09, 0), T(STR[k]).split(' (')[0]); });
      add(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 32), mat(st.hide ? 0x777777 : dirtCol(d), { roughness: 0.2 }), xs[4], 0.01, 0.2);
      if (!st.hide) label(4, V3(xs[4], 0.04, 0.2), T(STR.ablauf) + ': ' + N(rd(d, 1), 1) + ' %');
    }
  }
  bench.onFrame(dt => {
    if (!bubbles) return; const top = bubbles.userData.top || 0.26;
    bubbles.children.forEach(b => { b.position.y += dt * rate * (2 + (b.id % 3)); if (Mo0() === 'hydrat' ? b.position.y > 0.3 : b.position.y > top) b.position.y = Mo0() === 'hydrat' ? 0.15 : 0.02; });
  });
  const Mo0 = () => flat.state.mode;
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.chemalltag3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
