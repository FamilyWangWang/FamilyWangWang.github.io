/* Elektrochemie – Korrosion / 金属的腐蚀 / corrosion (ES module).
   A Petri dish with salt-water gel and ferroxyl indicator: blue where Fe²⁺ ions form (iron is oxidised, anode),
   pink where OH⁻ ions form (oxygen is reduced, cathode: O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻). Objects:
     nail    – bare iron nail: blue at head and tip (deformed metal), pink along the shaft
     cu      – nail wrapped with copper wire: iron is the anode all along the nail, pink around the copper
     zn      – nail wrapped with a zinc strip: zinc is the anode (sacrificial), pink along the iron, no blue
     sheetSn – tin-plated iron sheet with a scratch: iron in the scratch is the anode (blue), tin the cathode
     sheetZn – galvanised (zinc-coated) sheet with a scratch: zinc is the anode, the iron in the scratch is the cathode
   "Wait one day" animates the colours (p 0 → 1); the schematic shows the local cell (anode/cathode) after waiting.
   apply(cfg) keys: obj, done (show the result without animation), reset (clears seen), locked (any of 'obj', 'wait')
   seen: 'wait:<obj>'
   Registers window.Sims.corr3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../../mathe/idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const L3 = (de, zh, en) => ({ de, zh, en });
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const OBJ = ['nail', 'cu', 'zn', 'sheetSn', 'sheetZn'];
const STR = {
  obj: L3('Probe', '样品', 'Sample'),
  nail: L3('Eisennagel', '铁钉', 'iron nail'),
  cu: L3('Nagel + Kupferdraht', '铁钉 + 铜丝', 'nail + copper wire'),
  zn: L3('Nagel + Zinkstreifen', '铁钉 + 锌条', 'nail + zinc strip'),
  sheetSn: L3('verzinntes Blech, Kratzer', '镀锡铁板，有划痕', 'tin-plated sheet, scratched'),
  sheetZn: L3('verzinktes Blech, Kratzer', '镀锌铁板，有划痕', 'galvanised sheet, scratched'),
  wait: L3('1 Tag warten', '等待 1 天', 'Wait 1 day'),
  fresh: L3('Neue Schale', '换新培养皿', 'New dish'),
  ro0: L3('{o} in Salzwasser-Gel mit Ferroxyl-Indikator · noch keine Färbung.', '{o}放在含铁氰化物指示剂的盐水凝胶中 · 还没有变色。', '{o} in salt-water gel with ferroxyl indicator · no colour yet.'),
  roRun: L3('{o} · die Zeit vergeht …', '{o} · 时间在流逝……', '{o} · time passes …'),
  res: {
    nail: L3('Blau an Kopf und Spitze, rosa am Schaft.', '钉头和钉尖处呈蓝色，钉身处呈粉红色。', 'Blue at the head and tip, pink along the shaft.'),
    cu: L3('Blau am ganzen Eisennagel, kräftig; rosa um den Kupferdraht.', '整根铁钉周围都呈深蓝色；铜丝周围呈粉红色。', 'Strong blue along the whole iron nail; pink around the copper wire.'),
    zn: L3('Kein Blau am Eisen – rosa entlang des Nagels; der Zinkstreifen wird angegriffen.', '铁上没有蓝色——铁钉周围呈粉红色；锌条受到腐蚀。', 'No blue at the iron – pink along the nail; the zinc strip is attacked.'),
    sheetSn: L3('Blau im Kratzer, rosa auf dem Zinn.', '划痕处呈蓝色，锡层上呈粉红色。', 'Blue in the scratch, pink on the tin.'),
    sheetZn: L3('Kein Blau – rosa im Kratzer; das Zink rund um den Kratzer wird angegriffen.', '没有蓝色——划痕处呈粉红色；划痕周围的锌受到腐蚀。', 'No blue – pink in the scratch; the zinc around the scratch is attacked.')
  },
  an: L3('Anode (−) · Oxidation', '阳极（−）· 氧化', 'anode (−) · oxidation'),
  ca: L3('Kathode (+) · Reduktion', '阴极（+）· 还原', 'cathode (+) · reduction'),
  where: {
    nail: [L3('Eisen: Kopf, Spitze', '铁：钉头、钉尖', 'iron: head, tip'), L3('Eisen: Schaft', '铁：钉身', 'iron: shaft')],
    cu: [L3('Eisen', '铁', 'iron'), L3('Kupfer', '铜', 'copper')],
    zn: [L3('Zink', '锌', 'zinc'), L3('Eisen', '铁', 'iron')],
    sheetSn: [L3('Eisen im Kratzer', '划痕处的铁', 'iron in the scratch'), L3('Zinn', '锡', 'tin')],
    sheetZn: [L3('Zink', '锌', 'zinc'), L3('Eisen im Kratzer', '划痕处的铁', 'iron in the scratch')]
  },
  legend: L3('blau: Fe²⁺-Ionen · rosa: OH⁻-Ionen', '蓝色：Fe²⁺ 离子 · 粉红色：OH⁻ 离子', 'blue: Fe²⁺ ions · pink: OH⁻ ions'),
  view: L3('Ziehen: drehen · Gel mit Kochsalz und Ferroxyl-Indikator: blau = Fe²⁺, rosa = OH⁻', '拖动：旋转 · 含食盐和铁氰化物指示剂的凝胶：蓝色 = Fe²⁺，粉红色 = OH⁻', 'Drag: rotate · gel with salt and ferroxyl indicator: blue = Fe²⁺, pink = OH⁻'),
  schem: L3('Lokalelement', '局部电池', 'Local cell')
};
const anodeEq = o => o === 'zn' || o === 'sheetZn' ? 'Zn → Zn²⁺ + 2 e⁻' : 'Fe → Fe²⁺ + 2 e⁻';
const CATH_EQ = 'O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻';

function makeFlat(init) {
  const st = Object.assign({ obj: 'nail', p: 0, target: null, busy: false, done: false, seen: [], locked: [] }, init);
  let api = null, ctl = {}, svg, readout, row, bW, bN;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const fresh = () => { st.p = 0; st.target = null; st.busy = false; st.done = false; };
  const run = animator(st, 'p', 0.4, () => {
    if (st.p >= 1 && st.target == null && st.busy) { st.busy = false; st.done = true; see('wait:' + st.obj); }
    update();
  });
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'walk-svg');
    stage.append(svg);
    ctl.obj = Controls.segmented({ label: () => T(STR.obj), value: st.obj, options: OBJ.map(k => ({ value: k, label: () => T(STR[k]) })),
      onChange: v => { if (locked('obj') || st.busy) { ctl.obj.set(st.obj); return; } st.obj = v; fresh(); update(); } });
    ctl.obj.el.classList.add('ctl-wrap');
    bW = el('button', { type: 'button', class: 'btn btn-small', onclick: () => { if (st.busy || st.done || locked('wait')) return; st.busy = true; st.p = 0; run(1); update(); } });
    bN = el('button', { type: 'button', class: 'btn btn-small btn-ghost', onclick: () => { if (st.busy) return; fresh(); update(); } });
    row = el('div', { class: 'lens-ctl' }, bW, bN);
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.obj.el, row, readout);
  }
  function draw() {
    svg.innerHTML = '';
    svg.setAttribute('viewBox', '0 0 340 180');
    const s = svgKit(svg), o = st.obj;
    const box = (x, col, title, where, eq) => {
      s.el('rect', { x: x - 76, y: 30, width: 152, height: 92, rx: 8, style: `fill:none;stroke:${col};stroke-width:1.3` });
      s.txt(x, 48, T(title), 10, 'middle', col, 700);
      s.txt(x, 72, where, where.length > 16 ? 10.5 : 12, 'middle', 'var(--text)', 700);
      s.txt(x, 100, eq, eq.length > 20 ? 9.5 : 11, 'middle', 'var(--text)', 700);
    };
    if (st.done) {
      const [w1, w2] = STR.where[o];
      box(84, '#2f6fae', STR.an, T(w1), anodeEq(o));
      box(256, '#c4502f', STR.ca, T(w2), CATH_EQ);
      s.el('line', { x1: 112, y1: 18, x2: 222, y2: 18, style: 'stroke:#b8860b;stroke-width:1.5' });
      s.el('path', { d: 'M228,18 l-7,-3.5 v7 z', style: 'fill:#b8860b' });
      s.txt(170, 14, 'e⁻', 11, 'middle', '#b8860b', 700);
    } else {
      box(84, '#2f6fae', STR.an, '?', '');
      box(256, '#c4502f', STR.ca, '?', '');
    }
    s.txt(170, 146, T(STR.legend), 10.5, 'middle', 'var(--muted)', 600);
    s.el('circle', { cx: 40, cy: 168, r: 6, style: 'fill:#2a4fd0' }); s.txt(52, 172, 'Fe²⁺', 10, 'start', 'var(--muted)', 700);
    s.el('circle', { cx: 110, cy: 168, r: 6, style: 'fill:#e0559a' }); s.txt(122, 172, 'OH⁻', 10, 'start', 'var(--muted)', 700);
  }
  function update() {
    const busy = st.busy, o = st.obj;
    ctl.obj.set(o); ctl.obj.disable(locked('obj') || busy);
    bW.textContent = T(STR.wait); bN.textContent = T(STR.fresh);
    bW.disabled = busy || st.done || locked('wait'); bN.disabled = busy || !st.done || locked('wait');
    row.style.display = locked('wait') ? 'none' : '';
    const name = T(STR[o]);
    readout.textContent = busy ? T(STR.roRun).replace('{o}', name) : st.done ? name + ': ' + T(STR.res[o]) : T(STR.ro0).replace('{o}', name);
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('obj' in cfg) st.obj = cfg.obj;
      fresh();
      if (cfg.done) { st.done = true; see('wait:' + st.obj); }
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { ctl.obj.relabel(); update(); }
  };
}

/* ---------- 3D ---------- */
const R = 0.6, GY = 0.05, CW = 512;
const BLUE = [42, 79, 208], PINK = [224, 85, 154], WHITE = [245, 245, 240];
// colour blobs in dish coordinates (x, z), radii rx, rz, strength 0…1
const BLOBS = {
  nail: [['p', -0.05, 0, 0.3, 0.1, 0.7], ['b', -0.43, 0, 0.11, 0.13, 1], ['b', 0.36, 0, 0.1, 0.1, 1]],
  cu: [['b', -0.05, 0, 0.48, 0.15, 1], ['b', -0.43, 0, 0.12, 0.14, 1], ['p', -0.02, 0, 0.12, 0.17, 1]],
  zn: [['p', -0.05, 0, 0.48, 0.14, 0.9], ['w', -0.02, 0, 0.1, 0.14, 0.8]],
  sheetSn: [['p', 0, 0, 0.36, 0.24, 0.55], ['b', 0, 0, 0.28, 0.05, 1]],
  sheetZn: [['w', 0, 0, 0.34, 0.12, 0.6], ['p', 0, 0, 0.27, 0.05, 1]]
};
function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V(0, 1.2, 1.4), target: V(0, 0, 0.02), fov: 34, minDistance: 0.8, maxDistance: 5, designAspect: 1.6, maxPolar: 1.3 });
  const { scene } = bench;
  const glassM = new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, 0.09, 64, 1, true), glassM); wall.position.y = 0.045; scene.add(wall);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, 0.006, 64), glassM); base.position.y = 0.003; scene.add(base);
  const gel = new THREE.Mesh(new THREE.CylinderGeometry(R, R, GY - 0.006, 64), new THREE.MeshStandardMaterial({ color: 0xeee7b4, roughness: 0.25 }));
  gel.position.y = 0.006 + (GY - 0.006) / 2; scene.add(gel);
  // indicator colours: canvas texture on a disc on top of the gel
  const cv = document.createElement('canvas'); cv.width = cv.height = CW;
  const g2 = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const top = new THREE.Mesh(new THREE.CircleGeometry(R, 64), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  top.rotation.x = -Math.PI / 2; top.position.y = GY + 0.001; scene.add(top);
  const toPx = (x, z) => [(x / R + 1) / 2 * CW, (z / R + 1) / 2 * CW];
  function paint(o, f) {
    g2.clearRect(0, 0, CW, CW);
    if (f <= 0) { tex.needsUpdate = true; return; }
    for (const [c, x, z, rx, rz, k] of BLOBS[o]) {
      const [px, pz] = toPx(x, z), col = c === 'b' ? BLUE : c === 'p' ? PINK : WHITE;
      g2.save(); g2.translate(px, pz); g2.scale(rx / R * CW / 2, rz / R * CW / 2);
      const gr = g2.createRadialGradient(0, 0, 0, 0, 0, 1);
      const a = 0.85 * k * Math.min(1, f * 1.3);
      gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.6, `rgba(${col},${a * 0.7})`); gr.addColorStop(1, `rgba(${col},0)`);
      g2.fillStyle = gr; g2.beginPath(); g2.arc(0, 0, 1, 0, Math.PI * 2); g2.fill(); g2.restore();
    }
    tex.needsUpdate = true;
  }
  // objects
  const ironM = new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.8, roughness: 0.35 });
  const nail = new THREE.Group(); nail.position.y = GY + 0.01; scene.add(nail);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.7, 20), ironM); shaft.rotation.z = Math.PI / 2; shaft.position.x = -0.06; nail.add(shaft);
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.016, 28), ironM); head.rotation.z = Math.PI / 2; head.position.x = -0.42; nail.add(head);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.08, 20), ironM); tip.rotation.z = -Math.PI / 2; tip.position.x = 0.33; nail.add(tip);
  const coilPts = []; for (let i = 0; i <= 200; i++) { const a = i / 200 * Math.PI * 16, x = -0.1 + i / 200 * 0.16; coilPts.push(V(x, 0.03 * Math.sin(a), 0.03 * Math.cos(a))); }
  const coil = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 400, 0.0055, 6), new THREE.MeshStandardMaterial({ color: 0xc0683a, metalness: 0.6, roughness: 0.35 }));
  nail.add(coil);
  const znM = new THREE.MeshStandardMaterial({ color: 0x9fa9b4, metalness: 0.5, roughness: 0.5, transparent: true, opacity: 1 });
  const znStrip = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.12, 24, 1, true), znM); znStrip.rotation.z = Math.PI / 2; znStrip.position.x = -0.02; znM.side = THREE.DoubleSide; nail.add(znStrip);
  const sheet = new THREE.Group(); sheet.position.y = GY + 0.004; scene.add(sheet);
  const coatM = new THREE.MeshStandardMaterial({ color: 0xd8dde2, metalness: 0.7, roughness: 0.25 });
  sheet.add(new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.012, 0.44), coatM));
  const scratch = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.004, 0.016), new THREE.MeshStandardMaterial({ color: 0x55585e, metalness: 0.6, roughness: 0.6 }));
  scratch.position.y = 0.0045; sheet.add(scratch);
  const labO = bench.label(V(0, 0.2, -0.3), { offset: V(0, 0, 0) });
  let key = '';
  function sync() {
    const st = flat.state, o = st.obj, f = st.busy ? st.p : st.done ? 1 : 0;
    const isSheet = o.startsWith('sheet');
    nail.visible = !isSheet; sheet.visible = isSheet;
    coil.visible = o === 'cu'; znStrip.visible = o === 'zn';
    coatM.color.setHex(o === 'sheetZn' ? 0xa7b0b8 : 0xe2e6ea); coatM.roughness = o === 'sheetZn' ? 0.6 : 0.2;
    znM.color.setHex(0x9fa9b4).lerp(new THREE.Color(0xe8e8e4), o === 'zn' ? 0.5 * f : 0);
    labO.text = T(STR[o]);
    top.position.y = isSheet ? GY + 0.004 + 0.006 + 0.0015 : GY + 0.001;
    const k = o + '|' + f.toFixed(3);
    if (k !== key) { key = k; paint(o, f); }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.corr3d = init => wrap3d(makeFlat(init), createView, () => STR.schem, STR.view);
