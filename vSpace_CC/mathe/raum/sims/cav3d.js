/* Raumgeometrie – Prinzip von Cavalieri / 祖暅原理 / Cavalieri's principle (ES module).
   'coins': a stack of 20 coins, form 'straight' / 'lean' (each coin shifted by the same amount) / 'wave' – same coins, same volume.
   'pyr'  : cone (r = 1, h = 2) and square pyramid (side √π, h = 2): at every height y both cross-sections have area π(1 − y/2)².
   'sph'  : hemisphere (r = 1, dome up) and cylinder (r = 1, h = 1) with a cone taken out (tip at the bottom centre):
            at height y the disc π(1 − y²) and the ring π·1² − π·y² are equal → V(hemisphere) = π − π/3 = 2π/3.
   The slider y moves a horizontal cutting plane through both solids.
   apply(cfg) keys: mode, form, y (0…1 of the height), hide (areas shown as '?'), reset, locked
   seen: 'lean', 'wave' (coins); 'pyr-sweep' / 'sph-sweep' (cut compared at 4 or more different heights)
   Registers window.Sims.cav3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';
import { wrap3d, svgKit } from '../../idee/sims/wrap3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  mode: { de: 'Versuch', zh: '实验', en: 'Experiment' },
  coins: { de: 'Münzstapel', zh: '硬币堆', en: 'Stack of coins' },
  pyr: { de: 'Kegel und Pyramide', zh: '圆锥和棱锥', en: 'Cone and pyramid' },
  sph: { de: 'Halbkugel und Zylinder', zh: '半球和圆柱', en: 'Hemisphere and cylinder' },
  form: { de: 'Form des Stapels', zh: '硬币堆的形状', en: 'Shape of the stack' },
  straight: { de: 'gerade', zh: '直的', en: 'straight' },
  lean: { de: 'schief', zh: '斜的', en: 'leaning' },
  wave: { de: 'gewellt', zh: '弯弯曲曲', en: 'wavy' },
  y: { de: 'Höhe der Schnittebene', zh: '截面的高度', en: 'Height of the cutting plane' },
  coinInfo: { de: '20 gleiche Münzen · Volumen immer 20 · π · r² · d', zh: '20 枚相同的硬币 · 体积总是 20 · π · r² · d', en: '20 equal coins · volume always 20 · π · r² · d' },
  pyrInfo: { de: 'Schnittfläche Kegel {a} · Pyramide {b}', zh: '截面积：圆锥 {a} · 棱锥 {b}', en: 'Cross-section: cone {a} · pyramid {b}' },
  sphInfo: { de: 'Schnittfläche Halbkugel {a} · Zylinder ohne Kegel {b}', zh: '截面积：半球 {a} · 圆柱挖去圆锥 {b}', en: 'Cross-section: hemisphere {a} · cylinder without cone {b}' },
  left: { pyr: { de: 'Kegel', zh: '圆锥', en: 'cone' }, sph: { de: 'Halbkugel', zh: '半球', en: 'hemisphere' } },
  right: { pyr: { de: 'Pyramide', zh: '棱锥', en: 'pyramid' }, sph: { de: 'Zylinder ohne Kegel', zh: '圆柱挖去圆锥', en: 'cylinder minus cone' } },
  schemC: { de: 'Von der Seite: jede Münze bleibt gleich', zh: '侧视图：每枚硬币都不变', en: 'From the side: every coin stays the same' },
  schemS: { de: 'Die beiden Schnittflächen von oben', zh: '从上方看两个截面', en: 'The two cross-sections from above' }
};
const num = x => { const s = x.toFixed(2); return I18N.lang === 'de' ? s.replace('.', ',') : s; };
const HP = 2; // height of cone / pyramid (units of r)
export const areas = (mode, y) => mode === 'pyr' ? [Math.PI * (1 - y) ** 2, Math.PI * (1 - y) ** 2] : [Math.PI * (1 - y * y), Math.PI - Math.PI * y * y];
// sideways shift of coin i in units of the coin radius
export const coinShift = (form, i) => form === 'straight' ? 0 : form === 'lean' ? i * 0.06 : 0.7 * Math.sin(i / 19 * 2 * Math.PI);

function makeFlat(init) {
  const st = Object.assign({ mode: 'coins', form: 'straight', y: 0.3, hide: false, ys: { pyr: [], sph: [] }, seen: [], locked: [], target: null }, init);
  let api = null, ctl = {}, svg, readout;
  const locked = k => st.locked.includes(k);
  const see = x => { if (!st.seen.includes(x)) st.seen.push(x); };
  function compute() {
    if (st.mode === 'coins' && st.form !== 'straight' && !locked('form')) see(st.form);
    if (st.mode !== 'coins' && !st.hide) {
      const r = Math.round(st.y * 10) / 10, L = st.ys[st.mode];
      if (!L.includes(r)) L.push(r);
      if (L.length >= 4) see(st.mode + '-sweep');
    }
  }
  function build(stage, controls) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'cav-svg');
    stage.append(svg);
    ctl.mode = Controls.segmented({ label: () => T(STR.mode), value: st.mode, options: ['coins', 'pyr', 'sph'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('mode')) { ctl.mode.set(st.mode); return; } st.mode = v; update(); } });
    ctl.mode.el.classList.add('ctl-wrap');
    ctl.form = Controls.segmented({ label: () => T(STR.form), value: st.form, options: ['straight', 'lean', 'wave'].map(v => ({ value: v, label: () => T(STR[v]) })),
      onChange: v => { if (locked('form')) { ctl.form.set(st.form); return; } st.form = v; update(); } });
    ctl.y = Controls.slider({ label: () => T(STR.y), min: 0, max: 0.95, step: 0.05, value: st.y, format: v => Math.round(v * 100) + ' %', onChange: v => { if (locked('y')) return; st.y = v; update(); } });
    readout = el('p', { class: 'sim-readout ray-readout' });
    controls.append(ctl.mode.el, ctl.form.el, el('div', { class: 'lens-ctl' }, ctl.y.el), readout);
  }
  function draw() {
    svg.innerHTML = '';
    const s = svgKit(svg);
    svg.setAttribute('viewBox', '0 0 340 170');
    if (st.mode === 'coins') {
      for (let i = 0; i < 20; i++) {
        const x = 120 + coinShift(st.form, i) * 50, y = 150 - i * 6.5;
        s.el('rect', { x, y: y - 5.5, width: 100, height: 5.5, rx: 2, style: `fill:${i % 2 ? '#d9a441' : '#c48f2e'};stroke:#8a6420;stroke-width:.6` });
      }
      return;
    }
    const [a, b] = areas(st.mode, st.y), R = 52, cx = [90, 250], cy = 92;
    // left: disc (cone / hemisphere)
    const rl = Math.sqrt(a / Math.PI) * R;
    s.el('circle', { cx: cx[0], cy, r: R, style: 'fill:none;stroke:var(--line);stroke-dasharray:3 3' });
    s.el('circle', { cx: cx[0], cy, r: Math.max(0.5, rl), style: 'fill:rgba(217,130,43,.55);stroke:#b4561c;stroke-width:1.5' });
    if (st.mode === 'pyr') {
      const side = Math.sqrt(b) * R, full = Math.sqrt(Math.PI) * R;
      s.el('rect', { x: cx[1] - full / 2, y: cy - full / 2, width: full, height: full, style: 'fill:none;stroke:var(--line);stroke-dasharray:3 3' });
      s.el('rect', { x: cx[1] - side / 2, y: cy - side / 2, width: Math.max(0.5, side), height: Math.max(0.5, side), style: 'fill:rgba(217,130,43,.55);stroke:#b4561c;stroke-width:1.5' });
    } else {
      const ri = st.y * R;
      s.el('path', { d: `M${cx[1] - R},${cy} a${R},${R} 0 1,0 ${2 * R},0 a${R},${R} 0 1,0 ${-2 * R},0 Z M${cx[1] - ri},${cy} a${ri},${ri} 0 1,1 ${2 * ri},0 a${ri},${ri} 0 1,1 ${-2 * ri},0 Z`, 'fill-rule': 'evenodd', style: 'fill:rgba(217,130,43,.55);stroke:#b4561c;stroke-width:1.5' });
    }
    s.txt(cx[0], 162, T(STR.left[st.mode]) + ': ' + (st.hide ? '?' : num(a)), 12, 'middle', 'var(--text)', 600);
    s.txt(cx[1], 162, T(STR.right[st.mode]) + ': ' + (st.hide ? '?' : num(b)), 12, 'middle', 'var(--text)', 600);
  }
  function update() {
    compute();
    const m = st.mode;
    ctl.mode.set(m); ctl.mode.disable(locked('mode'));
    ctl.form.set(st.form); ctl.form.disable(locked('form')); ctl.form.el.style.display = m === 'coins' ? '' : 'none';
    ctl.y.set(st.y); ctl.y.disable(locked('y')); ctl.y.el.style.display = m === 'coins' ? 'none' : '';
    if (m === 'coins') readout.textContent = T(STR.coinInfo);
    else { const [a, b] = areas(m, st.y); readout.textContent = T(m === 'pyr' ? STR.pyrInfo : STR.sphInfo).replace('{a}', st.hide ? '?' : num(a) + ' r²').replace('{b}', st.hide ? '?' : num(b) + ' r²'); }
    draw();
    if (api) api.changed();
  }
  return {
    get state() { return st; },
    mount(stage, controls, a) { build(stage, controls); update(); api = a; },
    apply(cfg) {
      if (cfg.reset) { st.seen = []; st.ys = { pyr: [], sph: [] }; }
      ['mode', 'form', 'y'].forEach(k => { if (k in cfg) st[k] = cfg[k]; });
      st.hide = !!cfg.hide;
      st.locked = cfg.locked ? cfg.locked.slice() : [];
      update();
    },
    relabel() { Object.values(ctl).forEach(c => c.relabel()); update(); }
  };
}

/* ---------- 3D ---------- */
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const R = 0.2, XL = -0.3, XR = 0.3; // radius in the scene, left / right solid

function createView(container, flat) {
  const bench = createBench(container, { cameraPos: V3(0.1, 0.95, 1.6), target: V3(0, 0.25, 0), fov: 34, minDistance: 0.7, maxDistance: 5, designAspect: 1.6, maxPolar: 1.5 });
  const { scene } = bench;
  const glass = c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.3, transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false });
  // coins
  const coinG = new THREE.Group(); scene.add(coinG);
  const coinGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.022, 40);
  const coinMats = [new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.35, metalness: 0.6 }), new THREE.MeshStandardMaterial({ color: 0xc48f2e, roughness: 0.35, metalness: 0.6 })];
  const coins = []; for (let i = 0; i < 20; i++) { const m = new THREE.Mesh(coinGeo, coinMats[i % 2]); m.castShadow = true; coinG.add(m); coins.push(m); }
  // pyr
  const pyrG = new THREE.Group(); scene.add(pyrG);
  const HS = 2 * R; // scene height of cone / pyramid (h = 2 r)
  const cone = new THREE.Mesh(new THREE.ConeGeometry(R, HS, 48, 1, true), glass(0x6fa0cf)); cone.position.set(XL, HS / 2, 0); pyrG.add(cone);
  const pyr = new THREE.Mesh(new THREE.ConeGeometry(R * Math.sqrt(Math.PI) / Math.SQRT2, HS, 4, 1, true), glass(0x6fa0cf)); pyr.rotation.y = Math.PI / 4; pyr.position.set(XR, HS / 2, 0); pyrG.add(pyr);
  // sph
  const sphG = new THREE.Group(); scene.add(sphG);
  const hemi = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 24, 0, 2 * Math.PI, 0, Math.PI / 2), glass(0x6fa0cf)); hemi.position.set(XL, 0.001, 0); sphG.add(hemi);
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(R, R, R, 48, 1, true), glass(0x6fa0cf)); cyl.position.set(XR, R / 2, 0); sphG.add(cyl);
  const inner = new THREE.Mesh(new THREE.ConeGeometry(R, R, 48, 1, true), glass(0xc44832)); inner.rotation.x = Math.PI; inner.position.set(XR, R / 2, 0); sphG.add(inner);
  // cutting plane + sections
  const cutPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.6), new THREE.MeshStandardMaterial({ color: 0x9ab7d0, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
  cutPlane.rotation.x = -Math.PI / 2; scene.add(cutPlane);
  const secMat = new THREE.MeshStandardMaterial({ color: 0xe08a35, roughness: 0.5, side: THREE.DoubleSide });
  const secL = new THREE.Mesh(new THREE.CircleGeometry(1, 64), secMat); secL.rotation.x = -Math.PI / 2; scene.add(secL);
  const secSq = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), secMat); secSq.rotation.x = -Math.PI / 2; scene.add(secSq);
  let ring = new THREE.Mesh(new THREE.RingGeometry(0.01, 1, 64), secMat); ring.rotation.x = -Math.PI / 2; scene.add(ring);
  const labs = [bench.label(V3(XL, 0.5, 0), { offset: V3(0, 0.06, 0) }), bench.label(V3(XR, 0.5, 0), { offset: V3(0, 0.06, 0) })];
  let key = '';
  function sync() {
    const st = flat.state, m = st.mode, k = [m, st.form, st.y, st.hide, I18N.lang].join('|');
    coinG.visible = m === 'coins'; pyrG.visible = m === 'pyr'; sphG.visible = m === 'sph';
    const cutOn = m !== 'coins';
    [cutPlane, secL].forEach(o => { o.visible = cutOn; });
    secSq.visible = m === 'pyr'; ring.visible = m === 'sph';
    if (k === key) return; key = k;
    if (m === 'coins') {
      coins.forEach((c, i) => c.position.set(coinShift(st.form, i) * 0.12 - 0.05, 0.011 + i * 0.022, 0));
      labs.forEach(l => l.show(false));
      return;
    }
    const H = m === 'pyr' ? HS : R, y = st.y * H;
    cutPlane.position.set(0, y + 0.0015, 0);
    const [a, b] = areas(m, st.y);
    const rl = Math.sqrt(a / Math.PI) * R;
    secL.scale.set(Math.max(1e-3, rl), Math.max(1e-3, rl), 1); secL.position.set(XL, y + 0.002, 0);
    if (m === 'pyr') { const sd = Math.sqrt(b) * R; secSq.scale.set(Math.max(1e-3, sd), Math.max(1e-3, sd), 1); secSq.position.set(XR, y + 0.002, 0); }
    else {
      ring.geometry.dispose(); ring.geometry = new THREE.RingGeometry(Math.max(0.0005, st.y * R), R, 64); ring.position.set(XR, y + 0.002, 0);
    }
    const lab = (i, v, x) => { labs[i].retarget(V3(x, y + 0.01, 0)); labs[i].text = st.hide ? '?' : num(v) + ' r²'; labs[i].show(true); };
    lab(0, a, XL - R * 1.25); lab(1, b, XR + R * 1.25);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.cav3d = init => wrap3d(makeFlat(init), createView, st => st.mode === 'coins' ? STR.schemC : STR.schemS);
