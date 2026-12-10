/* Stoffe und Teilchen – Dünnschichtchromatographie / 薄层色谱 / thin-layer chromatography (ES module).
   A plate stands in a glass tank with a little solvent. Four lanes on the start line: the sample (black ink, green ink or an
   unknown X) and three reference dyes Y (yellow), R (red), B (blue). The slider t moves the solvent front from the start line
   (t = 0) to the top mark (t = 1); every dye spot travels Rf · front. Rf values (model dyes):
       water:   Y 0.80 · R 0.50 · B 0.20      ethanol:  Y 0.20 · R 0.55 · B 0.85
   The dyes in each sample: black = Y + R + B, green = Y + B, X = R + B.
   Front at the top: distance start → top mark 8.0 cm.
   apply(cfg) keys: sample, solv, t, hide, reset, locked (any of 'sample', 'solv', 't')
   seen: 'run:<sample>:<solv>' (t = 1). Registers window.Sims.chrom3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N = (x, d = 0) => I18N.num(x, d);
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const STR = {
  sample: L3('Probe', '样品', 'Sample'), solv: L3('Laufmittel', '展开剂', 'Solvent'), t: L3('Laufzeit', '展开时间', 'Running time'),
  black: L3('schwarze Tinte', '黑墨水', 'black ink'), green: L3('grüne Tinte', '绿墨水', 'green ink'), X: L3('unbekannt X', '未知物 X', 'unknown X'),
  water: L3('Wasser', '水', 'water'), ethanol: L3('Ethanol', '乙醇', 'ethanol'),
  ro: L3('Laufmittelfront: {f} cm', '溶剂前沿：{f} cm', 'Solvent front: {f} cm'),
  roS: L3(' · Flecken der Probe: {s}', ' · 样品的斑点：{s}', ' · spots of the sample: {s}'),
  dist: L3('{d} cm (Rf = {r})', '{d} cm（Rf = {r}）', '{d} cm (Rf = {r})'),
  sk: L3('Platte von vorn', '色谱板正视图', 'Plate from the front'), start: L3('Start', '起点', 'start'), front: L3('Front', '前沿', 'front'),
  hint: L3('Ziehen: drehen · Scrollen: zoomen', '拖动：旋转视角 · 滚轮：缩放', 'Drag: rotate · scroll: zoom'), schem: L3('Skizze', '示意图', 'Sketch')
};
export const RF = { water: { Y: 0.8, R: 0.5, B: 0.2 }, ethanol: { Y: 0.2, R: 0.55, B: 0.85 } };
export const MIX = { black: ['Y', 'R', 'B'], green: ['Y', 'B'], X: ['R', 'B'] };
const COL = { Y: '#e0b000', R: '#d0302a', B: '#2a5bd0' }, COL3 = { Y: 0xe8bb10, R: 0xd0302a, B: 0x2a5bd0 };
const LEN = 8;          // cm, start line → top mark
const LANES = [['S', null], ['Y', 'Y'], ['R', 'R'], ['B', 'B']];

function makeFlat(init) {
  const st = Object.assign({ sample: 'black', solv: 'water', t: 0, hide: false, seen: [], locked: [] }, init);
  let api = null, svg, readout; const ctl = {};
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'walk-svg'); stage.append(svg);
    ctl.sample = Controls.segmented({ label: () => T(STR.sample), value: st.sample, options: ['black', 'green', 'X'].map(k => ({ value: k, label: () => T(STR[k]) })), onChange: v => { if (locked('sample')) { ctl.sample.set(st.sample); return; } st.sample = v; st.t = 0; update(); } });
    ctl.solv = Controls.segmented({ label: () => T(STR.solv), value: st.solv, options: ['water', 'ethanol'].map(k => ({ value: k, label: () => T(STR[k]) })), onChange: v => { if (locked('solv')) { ctl.solv.set(st.solv); return; } st.solv = v; st.t = 0; update(); } });
    ctl.t = Controls.slider({ label: () => T(STR.t), min: 0, max: 1, step: 0.05, value: st.t, format: v => N(v * 100) + ' %', onChange: v => { if (locked('t')) { ctl.t.set(st.t); return; } st.t = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.sample.el, ctl.solv.el, ctl.t.el, readout);
  }
  function draw() {
    svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 300 200');
    const s = svgKit(svg), X0 = 70, W = 160, Y0 = 170, H = 140, f = st.t * LEN, py = d => Y0 - H * d / LEN;
    s.txt(150, 14, T(STR.sk), 10, 'middle', 'var(--muted)', 600);
    s.el('rect', { x: X0, y: Y0 - H - 8, width: W, height: H + 20, style: 'fill:#fbfaf6;stroke:var(--muted)' });
    if (f > 0) s.el('rect', { x: X0, y: py(f), width: W, height: Y0 + 12 - py(f), style: 'fill:#cfe3f3;opacity:0.45' });
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--muted);stroke-dasharray:3 3' }); s.txt(X0 - 4, Y0 + 3, T(STR.start), 8, 'end', 'var(--muted)', 600);
    s.el('line', { x1: X0, y1: py(f), x2: X0 + W, y2: py(f), style: 'stroke:#2c63b8' }); s.txt(X0 + W + 4, py(f) + 3, T(STR.front), 8, 'start', '#2c63b8', 600);
    LANES.forEach(([lab, dye], i) => {
      const x = X0 + 25 + i * 37, dyes = dye ? [dye] : MIX[st.sample];
      dyes.forEach(d => s.el('ellipse', { cx: x, cy: py(RF[st.solv][d] * f), rx: 7, ry: 4.5, style: `fill:${COL[d]};opacity:0.85` }));
      s.txt(x, Y0 + 24, lab === 'S' ? (st.sample === 'X' ? 'X' : T(STR.sample)) : lab, 8, 'middle', 'var(--muted)', 700);
    });
  }
  function update() {
    ['sample', 'solv', 't'].forEach(k => { ctl[k].set(st[k]); ctl[k].relabel(); ctl[k].el.style.display = locked(k) ? 'none' : ''; });
    if (st.t >= 0.999) see(`run:${st.sample}:${st.solv}`);
    const f = st.t * LEN;
    let ro = T(STR.ro).replace('{f}', N(f, 1));
    if (st.t > 0) {
      const spots = MIX[st.sample].slice().sort((a, b) => RF[st.solv][b] - RF[st.solv][a]);
      ro += T(STR.roS).replace('{s}', spots.map(d => `${d}: ` + (st.hide ? '?' : T(STR.dist).replace('{d}', N(RF[st.solv][d] * f, 1)).replace('{r}', N(RF[st.solv][d], 2)))).join(' · '));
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
      ['sample', 'solv', 't'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide; st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { update(); }
  };
}

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0.35, 0.55, 1.15), target: V(0, 0.2, 0), fov: 34, minDistance: 0.6, maxDistance: 4, designAspect: 1.6, maxPolar: 1.45 });
  const { scene } = bench;
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xeef7ff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false });
  // tank
  const TW = 0.44, TD = 0.16, TH = 0.46;
  const tank = new THREE.Mesh(new THREE.BoxGeometry(TW, TH, TD), glass); tank.position.set(0, TH / 2, 0); scene.add(tank);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.02, 0.01, TD + 0.02), glass); lid.position.set(0, TH + 0.005, 0); scene.add(lid);
  const solvM = new THREE.MeshStandardMaterial({ color: 0xbcd8ee, transparent: true, opacity: 0.55, depthWrite: false });
  const pool = new THREE.Mesh(new THREE.BoxGeometry(TW - 0.01, 0.025, TD - 0.01), solvM); pool.position.set(0, 0.0125, 0); scene.add(pool);
  // plate (slightly tilted against the back wall)
  const PW = 0.34, PH = 0.42, Y_START = 0.05, SCALE = 0.32 / LEN;   // 8 cm → 0.32 scene units
  const plate = new THREE.Group(); plate.position.set(0, 0.005, -0.01); plate.rotation.x = -0.12; scene.add(plate);
  const back = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 0.004), new THREE.MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.9 })); back.position.set(0, PH / 2, 0); plate.add(back);
  const wet = new THREE.Mesh(new THREE.PlaneGeometry(PW, 1), new THREE.MeshBasicMaterial({ color: 0xbcd8ee, transparent: true, opacity: 0.5, depthWrite: false })); wet.position.z = 0.0025; plate.add(wet);
  const line = (y, color, dash) => { const g = new THREE.BufferGeometry().setFromPoints([V(-PW / 2 + 0.01, y, 0.003), V(PW / 2 - 0.01, y, 0.003)]); const m = dash ? new THREE.LineDashedMaterial({ color, dashSize: 0.01, gapSize: 0.008 }) : new THREE.LineBasicMaterial({ color }); const l = new THREE.Line(g, m); if (dash) l.computeLineDistances(); plate.add(l); return l; };
  line(Y_START, 0x666666, true); line(Y_START + LEN * SCALE, 0x999999, true);
  const frontL = line(Y_START, 0x2c63b8, false);
  const laneX = i => -PW / 2 + 0.06 + i * 0.075;
  const spots = LANES.map((_, i) => ['Y', 'R', 'B'].map(d => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.011, 20), new THREE.MeshBasicMaterial({ color: COL3[d], transparent: true, opacity: 0.85 })); m.scale.y = 0.7; m.position.set(laneX(i), Y_START, 0.004); plate.add(m); return m; }));
  const labs = LANES.map((_, i) => bench.label(V(0, 0, 0), { offset: V(0, 0, 0) }));
  let key = '';
  bench.onFrame(() => {
    const st = flat.state, f = st.t * LEN;
    const k = st.sample + st.solv + st.t;
    if (k !== key) {
      key = k;
      const fy = Y_START + f * SCALE;
      wet.scale.y = Math.max(fy, 0.001); wet.position.y = fy / 2; wet.visible = fy > 0.002;
      frontL.position.y = f * SCALE; frontL.visible = st.t > 0;
      LANES.forEach(([lab, dye], i) => {
        const has = dye ? [dye] : MIX[st.sample];
        spots[i].forEach((m, j) => { const d = ['Y', 'R', 'B'][j]; m.visible = has.includes(d); m.position.y = Y_START + RF[st.solv][d] * f * SCALE; m.scale.set(1 + 0.25 * st.t, 0.7 + 0.25 * st.t, 1); });
        plate.updateMatrixWorld(true); const wp = plate.localToWorld(V(laneX(i), Y_START - 0.042, 0.01)); labs[i].retarget(wp); labs[i].text = lab === 'S' ? (st.sample === 'X' ? 'X' : T(STR.sample)) : lab;
      });
    }
  });
  return { sync() {}, bench };
}

window.Sims = window.Sims || {};
window.Sims.chrom3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.hint);
