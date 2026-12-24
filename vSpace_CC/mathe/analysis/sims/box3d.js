/* Analysis – Die größte Schachtel / 容积最大的纸盒 / The biggest box (ES module).
   From a square piece of cardboard (side a = 24 or 30 cm) equal squares of side x are cut from the corners; the four
   flaps fold up into an open box with the base (a − 2x)² and the height x: V(x) = x · (a − 2x)².
   The graph collects a dot for every cut tried; a switch shows the whole curve V(x) with the tangent at the current x.
   The best cut is x = a / 6 (V′(x) = 0): 4 cm → 1024 cm³ for a = 24, 5 cm → 2000 cm³ for a = 30.
   apply(cfg) keys: a (24 / 30), x (0.5…11.5 in steps of 0.5), fold (bool, animated), curve (bool), reset (clears seen
   and dots), locked ('a', 'x', 'fold', 'curve')
   seen: 'ax:<a>:<x>' for every cut shown, 'curve'
   Registers window.Sims.box3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';
import { wrap3d, svgKit, animator } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  a: { de: 'Karton a × a', zh: '纸板 a × a', en: 'Card a × a' },
  x: { de: 'Ausschnitt x', zh: '剪去的边长 x', en: 'Cut x' },
  fold: { de: 'Hochfalten', zh: '折起来', en: 'Fold up' },
  curve: { de: 'Kurve V(x) und Tangente zeigen', zh: '显示曲线 V(x) 和切线', en: 'Show the curve V(x) and the tangent' },
  info: { de: 'Boden {b} × {b} cm · Höhe {x} cm · V = {b}² · {x} = {v} cm³', zh: '底面 {b} × {b} cm · 高 {x} cm · V = {b}² · {x} = {v} cm³', en: 'Base {b} × {b} cm · height {x} cm · V = {b}² · {x} = {v} cm³' },
  slope: { de: ' · V′({x}) = {d}', zh: ' · V′({x}) = {d}', en: ' · V′({x}) = {d}' },
  xAx: { de: 'x in cm', zh: 'x / cm', en: 'x in cm' },
  vAx: { de: 'V in cm³', zh: 'V / cm³', en: 'V in cm³' },
  schem: { de: 'Volumen je nach Ausschnitt', zh: '体积随剪去边长的变化', en: 'Volume depending on the cut' }
};
export const vol = (a, x) => x * (a - 2 * x) ** 2;
export const dvol = (a, x) => (a - 2 * x) * (a - 6 * x);
const XMAX = 12;
const fmt = (x, d = 0) => { const s = (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('-', '−'); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const nice = x => fmt(x, Number.isInteger(x) ? 0 : 1);

function makeFlat(init) {
  const st = Object.assign({ a: 24, x: 2, fold: true, f: 1, curve: false, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  const anim = animator(st, 'f', 1.6, () => update());
  function compute() { see('ax:' + st.a + ':' + st.x); if (st.curve) see('curve'); }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'box-svg');
    stage.append(svg);
    ctl.a = Controls.segmented({ label: () => T(STR.a), value: String(st.a), options: [24, 30].map(v => ({ value: String(v), label: () => v + ' cm' })), onChange: v => { if (locked('a')) { ctl.a.set(String(st.a)); return; } st.a = +v; update(); } });
    ctl.x = Controls.slider({ label: () => T(STR.x), min: 0.5, max: 11.5, step: 0.5, value: st.x, format: v => nice(v) + ' cm', onChange: v => { if (locked('x')) { ctl.x.set(st.x); return; } st.x = v; update(); } });
    ctl.fold = Controls.toggle({ label: () => T(STR.fold), value: st.fold, onChange: v => { if (locked('fold')) { ctl.fold.set(st.fold); return; } st.fold = v; anim(v ? 1 : 0); update(); } });
    ctl.curve = Controls.toggle({ label: () => T(STR.curve), value: st.curve, onChange: v => { if (locked('curve')) { ctl.curve.set(st.curve); return; } st.curve = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(el('div', { class: 'lens-ctl' }, ctl.a.el, ctl.x.el), el('div', { class: 'lens-ctl' }, ctl.fold.el, ctl.curve.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 180');
    const VMAX = st.a === 24 ? 1200 : 2400, VSTEP = st.a === 24 ? 400 : 800;
    const X0 = 40, Y0 = 156, W = 286, Hh = 140, X = x => X0 + x / XMAX * W, Y = v => Y0 - v / VMAX * Hh;
    for (let v = 0; v <= VMAX; v += VSTEP) { s.el('line', { x1: X0, y1: Y(v), x2: X0 + W, y2: Y(v), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X0 - 6, Y(v) + 4, String(v), 10, 'end', 'var(--muted)', 500); }
    for (let x = 0; x < XMAX; x += 2) { s.el('line', { x1: X(x), y1: Y0, x2: X(x), y2: Y(VMAX), style: 'stroke:var(--line);stroke-width:.6' }); s.txt(X(x), Y0 + 14, String(x), 10, 'middle', 'var(--muted)', 500); }
    s.el('line', { x1: X0, y1: Y0, x2: X0 + W, y2: Y0, style: 'stroke:var(--text);stroke-width:1.2' });
    s.el('line', { x1: X0, y1: Y0, x2: X0, y2: Y(VMAX), style: 'stroke:var(--text);stroke-width:1.2' });
    s.txt(X0 + W, Y0 + 14, T(STR.xAx), 10, 'end', 'var(--muted)', 600); s.txt(X0 + 4, 12, T(STR.vAx), 10, 'start', 'var(--muted)', 600);
    if (st.curve) {
      const P = []; for (let i = 0; i <= 96; i++) { const x = Math.min(st.a / 2, XMAX) * i / 96; P.push(X(x).toFixed(1) + ',' + Y(vol(st.a, x)).toFixed(1)); }
      s.el('polyline', { points: P.join(' '), style: 'fill:none;stroke:#a0436e;stroke-width:1.8' });
      const v = vol(st.a, st.x), m = dvol(st.a, st.x), a = Math.max(0, st.x - 2), b = Math.min(XMAX, st.x + 2);
      const cl = x => Math.max(-VMAX * 0.05, Math.min(VMAX * 1.05, v + m * (x - st.x)));
      s.el('line', { x1: X(a), y1: Y(cl(a)), x2: X(b), y2: Y(cl(b)), style: 'stroke:#2e8a6e;stroke-width:2' });
    }
    st.seen.filter(k => k.startsWith('ax:' + st.a + ':')).forEach(k => { const x = +k.split(':')[2]; s.el('circle', { cx: X(x), cy: Y(vol(st.a, x)), r: 3, style: 'fill:#b8862b' }); });
    s.el('circle', { cx: X(st.x), cy: Y(vol(st.a, st.x)), r: 4.2, style: 'fill:#c44832' });
  }
  function update() {
    compute();
    ctl.a.set(String(st.a)); ctl.a.disable(locked('a'));
    ctl.x.set(st.x); ctl.x.disable(locked('x'));
    ctl.fold.set(st.fold); ctl.fold.disable(locked('fold'));
    ctl.curve.set(st.curve); ctl.curve.disable(locked('curve'));
    const b = st.a - 2 * st.x;
    readout.textContent = T(STR.info).replaceAll('{b}', nice(b)).replaceAll('{x}', nice(st.x)).replace('{v}', fmt(vol(st.a, st.x), vol(st.a, st.x) % 1 ? 1 : 0))
      + (st.curve ? T(STR.slope).replace('{x}', nice(st.x)).replace('{d}', fmt(dvol(st.a, st.x), 0)) : '');
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) st.seen = [];
      if ('a' in cfg) st.a = cfg.a;
      if ('x' in cfg) st.x = cfg.x;
      if ('fold' in cfg) { st.fold = !!cfg.fold; st.f = st.fold ? 1 : 0; st.target = null; }
      if ('curve' in cfg) st.curve = !!cfg.curve;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    finish() { if (st.target != null) { st.f = st.target; st.target = null; update(); } },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const K = 0.025, TH = 0.004; // scene units per cm, card thickness

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0, 0.78, 1.12), target: V3(0, 0.06, 0.02), fov: 34, minDistance: 0.5, maxDistance: 5, designAspect: 1.6, maxPolar: 1.4 });
  const { scene } = bench;
  const gridImg = makeCanvasTexture(128, 128, (g, w) => { g.fillStyle = '#9cc5a1'; g.fillRect(0, 0, w, w); g.strokeStyle = 'rgba(30,70,45,.35)'; g.lineWidth = 3; g.strokeRect(0, 0, w, w); });
  const mkMat = () => { const t = gridImg.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }); };
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const base = new THREE.Mesh(unit, mkMat()); base.castShadow = base.receiveShadow = true; scene.add(base);
  // four flaps, each in a pivot group at one edge of the base
  const flaps = [0, 1, 2, 3].map(i => { const piv = new THREE.Group(); const m = new THREE.Mesh(unit, mkMat()); m.material.color.set(0xd2e2d2); m.castShadow = m.receiveShadow = true; piv.add(m); scene.add(piv); return { piv, m }; });
  // the cut corners: dashed outlines on the table
  const cutMat = new THREE.LineDashedMaterial({ color: 0xc44832, dashSize: 0.01, gapSize: 0.007 });
  const cuts = [0, 1, 2, 3].map(() => { const l = new THREE.LineLoop(new THREE.BufferGeometry(), cutMat); scene.add(l); return l; });
  const holeMat = new THREE.MeshBasicMaterial({ color: 0xc44832, transparent: true, opacity: 0.18, depthWrite: false });
  const holes = [0, 1, 2, 3].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), holeMat); m.rotation.x = -Math.PI / 2; scene.add(m); return m; });
  const fill = new THREE.Mesh(unit, new THREE.MeshStandardMaterial({ color: 0x4aa3df, roughness: 0.2, transparent: true, opacity: 0.45, depthWrite: false })); scene.add(fill);
  const top = new THREE.Object3D(); scene.add(top);
  const labV = bench.label(top, { offset: V3(0, 0, 0), className: 'is-big' });
  const labX = bench.label(V3(), { offset: V3(0, 0, 0) });
  let key = '';
  function sync() {
    const st = flat.state, k2 = [st.a, st.x, st.f, I18N.lang].join('|');
    if (k2 === key) return; key = k2;
    const b = (st.a - 2 * st.x) * K, h = st.x * K, th = st.f * Math.PI / 2, cm = (st.a - 2 * st.x) / 2, xc = st.x / 2;
    base.scale.set(b, TH, b); base.position.set(0, TH / 2, 0); base.material.map.repeat.set(cm, cm);
    const set = (i, px, pz, rx, rz, sx, sz, rep) => {
      const F = flaps[i]; F.piv.position.set(px, TH / 2, pz); F.piv.rotation.set(rx, 0, rz);
      F.m.scale.set(sx, TH, sz); F.m.position.set(px > 0 ? sx / 2 : px < 0 ? -sx / 2 : 0, 0, pz > 0 ? sz / 2 : pz < 0 ? -sz / 2 : 0);
      F.m.material.map.repeat.set(...rep);
    };
    set(0, b / 2, 0, 0, th, h, b, [xc, cm]);
    set(1, -b / 2, 0, 0, -th, h, b, [xc, cm]);
    set(2, 0, b / 2, -th, 0, b, h, [cm, xc]);
    set(3, 0, -b / 2, th, 0, b, h, [cm, xc]);
    const c = b / 2 + h / 2, flatShow = st.f < 0.999;
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz], i) => {
      const cx = sx * c, cz = sz * c, r = h / 2;
      cuts[i].geometry.setFromPoints([V3(cx - r, 0.002, cz - r), V3(cx + r, 0.002, cz - r), V3(cx + r, 0.002, cz + r), V3(cx - r, 0.002, cz + r)]);
      cuts[i].computeLineDistances(); cuts[i].visible = flatShow;
      holes[i].position.set(cx, 0.0015, cz); holes[i].scale.set(h, h, 1); holes[i].visible = flatShow;
    });
    fill.visible = st.f > 0.999; fill.scale.set(b - 0.002, h * 0.96, b - 0.002); fill.position.set(0, TH + h * 0.48, 0);
    top.position.set(0, h * st.f + 0.08, -b / 2);
    labV.text = 'V = ' + fmt(vol(st.a, st.x), vol(st.a, st.x) % 1 ? 1 : 0) + ' cm³'; labV.show(true);
    const fp = V3(b / 2 + Math.cos(th) * h / 2, Math.sin(th) * h / 2 + 0.01, b / 2 + 0.01);
    labX.retarget(fp); labX.text = 'x = ' + nice(st.x) + ' cm'; labX.show(true);
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.box3d = init => wrap3d(makeFlat(init), createView, () => STR.schem);
