/* Quantenphysik – 3D set-ups (ES module). Physics, controls and 2D views from sims/quantum.js.
   tube   : electron diffraction tube on a stand (gun in the neck, graphite foil, fluorescent screen showing the rings).
   double : an evacuated tube with an electron source, a double slit and a detector screen collecting dots.
   single : the same tube with a single slit; the screen shows the diffraction pattern.
   spectra: a spectral lamp and a grating spectroscope; a viewing screen shows the spectrum.
   Registers window.Sims.quantum3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: {
    tube:    { de: 'Leuchtschirm mit Messkreis', zh: '荧光屏和测量圆', en: 'Screen with measuring circle' },
    double:  { de: 'Schirm und Häufigkeitsverteilung', zh: '屏幕和分布直方图', en: 'Screen and histogram' },
    single:  { de: 'Schirmbild und Intensität', zh: '屏上图样和强度', en: 'Screen pattern and intensity' },
    spectra: { de: 'Spektrum mit Wellenlängenskala', zh: '带波长刻度的光谱', en: 'Spectrum with wavelength scale' }
  }
};

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }),
  case: new THREE.MeshStandardMaterial({ color: 0xd9d4c7, roughness: 0.55 }),
  black: new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(1.2, 1.9, 3.6), target: new THREE.Vector3(0, 0.7, 0),
    fov: 36, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const G = { tube: new THREE.Group(), double: new THREE.Group(), single: new THREE.Group(), spectra: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* tube */
  const bulb = mesh(new THREE.SphereGeometry(0.5, 40, 28), M.glass, { cast: false }); bulb.position.set(0.2, 0.85, 0);
  const neck = mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.9, 20, 1, true), M.glass, { cast: false }); neck.rotation.z = Math.PI / 2; neck.position.set(-0.7, 0.85, 0);
  const gun = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 14), M.steel); gun.rotation.z = Math.PI / 2; gun.position.set(-0.75, 0.85, 0);
  const foilHolder = mesh(new THREE.TorusGeometry(0.06, 0.01, 8, 20), M.steel); foilHolder.rotation.y = Math.PI / 2; foilHolder.position.set(-0.28, 0.85, 0);
  const tubeTex = makeCanvasTexture(512, 512, () => {}); tubeTex.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48), new THREE.MeshBasicMaterial({ map: tubeTex, toneMapped: false })); screen.rotation.y = -Math.PI / 2; screen.position.set(0.66, 0.85, 0);
  screen.rotation.y = Math.PI / 2;
  const stand = box(0.9, 0.06, 0.5, M.dark, 0.01); stand.position.set(-0.1, 0.03, 0);
  const posts = [-0.6, 0.2].map(x => { const p = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8), M.dark); p.position.set(x, 0.25, 0); return p; });
  G.tube.add(bulb, neck, gun, foilHolder, screen, stand, ...posts);
  G.tube.rotation.y = -0.7;   // the screen turned towards the viewer, the tube still visible
  const tubeLab = bench.label(gun, { offset: new THREE.Vector3(0, 0.3, 0) });
  let tubeKey = '';

  /* double / single: evacuated tube with slit and screen */
  function slitBench(group) {
    const tube = mesh(new THREE.CylinderGeometry(0.22, 0.22, 2.4, 32, 1, true), M.glass, { cast: false }); tube.rotation.z = Math.PI / 2; tube.position.set(0, 0.75, 0);
    const src = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.25, 16), M.steel); src.rotation.z = Math.PI / 2; src.position.set(-1.05, 0.75, 0);
    const plate = mesh(new THREE.BoxGeometry(0.02, 0.36, 0.36), M.black); plate.position.set(-0.3, 0.75, 0);
    const tex = makeCanvasTexture(512, 512, () => {}); tex.colorSpace = THREE.SRGBColorSpace;
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); scr.rotation.y = Math.PI / 2; scr.position.set(1.18, 0.75, 0);   // seen from outside, as through the end window
    const feet = [-0.9, 0.9].map(x => { const f = box(0.3, 0.52, 0.3, M.dark, 0.02); f.position.set(x, 0.26, 0); return f; });
    group.add(tube, src, plate, scr, ...feet);
    return { tex, scr, src };
  }
  const DB = slitBench(G.double), SG = slitBench(G.single);
  G.double.rotation.y = G.single.rotation.y = -0.75;   // the screen turned towards the viewer
  const dblLab = bench.label(DB.scr, { offset: new THREE.Vector3(0, 0.38, 0) });

  /* spectra */
  const lamp = new THREE.Group();
  const lbody = box(0.3, 0.6, 0.3, M.dark, 0.03); lbody.position.y = 0.3;
  const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.2), new THREE.MeshBasicMaterial({ color: 0xff6688, toneMapped: false })); slot.position.set(0.152, 0.45, 0); slot.rotation.y = Math.PI / 2;
  lamp.add(lbody, slot); lamp.position.set(-1.1, 0, 0);
  const scope = mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.9, 20), M.steel); scope.rotation.z = Math.PI / 2; scope.position.set(-0.35, 0.45, 0);
  const tri = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 8), M.dark); tri.position.set(-0.35, 0.21, 0);
  const specTex = makeCanvasTexture(1024, 256, () => {}); specTex.colorSpace = THREE.SRGBColorSpace;
  const specScr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshBasicMaterial({ map: specTex, toneMapped: false })); specScr.position.set(0.75, 0.75, -0.3); specScr.rotation.y = -0.5;
  const specFrame = box(1.48, 0.43, 0.04, M.dark, 0.02); specFrame.position.set(0.75, 0.75, -0.325); specFrame.rotation.y = -0.5;
  const specStem = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.55, 8), M.dark); specStem.position.set(0.75, 0.28, -0.32);
  G.spectra.add(lamp, scope, tri, specFrame, specScr, specStem);
  const lampLab = bench.label(lbody, { offset: new THREE.Vector3(0, 0.45, 0) });

  function drawDots(tex, hits) {
    const c = tex.image.getContext('2d'), w = 512, h = 512;
    c.fillStyle = '#0c1410'; c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(150,255,170,0.9)';
    hits.forEach((x, i) => { const px = (x + 12) / 24 * w, py = 8 + ((i * 7919) % (h - 16)); c.fillRect(px - 1.5, py - 1.5, 3, 3); });
    tex.needsUpdate = true;
  }
  function drawSingle(tex, b) {
    const c = tex.image.getContext('2d'), w = 512, h = 512, x1 = 0.5 * 50e-12 / (b * 1e-6) * 1e6;
    for (let i = 0; i < w; i++) { const x = -300 + 600 * i / w, u = Math.PI * x / x1, I = Math.abs(u) < 1e-9 ? 1 : (Math.sin(u) / u) ** 2; c.fillStyle = `rgba(150,255,170,${Math.pow(I, 0.45)})`; c.fillRect(i, 0, 1.5, h); }
    tex.needsUpdate = true;
  }
  function drawSpectrum(lampKey) {
    const c = specTex.image.getContext('2d'), w = 1024, h = 256, X = l => (l - 380) / 320 * w;
    c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
    if (lampKey === 'white') for (let i = 0; i < w; i++) { c.fillStyle = flat.lamRGB(380 + 320 * i / w); c.fillRect(i, 20, 1.2, 180); }
    (flat.LINES[lampKey] || []).forEach(([l, a]) => { c.globalAlpha = 0.35 + 0.65 * a; c.fillStyle = flat.lamRGB(l); c.fillRect(X(l) - 3, 20, 6, 180); c.globalAlpha = 1; });
    c.fillStyle = '#aab4be'; c.font = '600 22px Arial'; c.textAlign = 'center';
    for (let l = 400; l <= 700; l += 50) { c.fillRect(X(l) - 1, 205, 2, 14); c.fillText(String(l), X(l), 244); }
    specTex.needsUpdate = true;
  }
  let lastHits = -1, lastB = 0, lastLamp = '';
  bench.onFrame(() => {
    const st = flat.state;
    if (st.mode === 'double' && st.hits.length !== lastHits) { lastHits = st.hits.length; drawDots(DB.tex, st.hits); dblLab.text = `${st.hits.length}`; }
  });

  function sync() {
    const st = flat.state, m = st.mode;
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    tubeLab.show(m === 'tube'); dblLab.show(m === 'double'); lampLab.show(m === 'spectra');
    if (m === 'tube') {
      const key = String(st.U);
      if (key !== tubeKey) { tubeKey = key; flat.drawTube(tubeTex.image.getContext('2d'), 512, 512); tubeTex.needsUpdate = true; }
      tubeLab.text = `U = ${I18N.num(st.U, 1)} kV`;
    } else if (m === 'double') { lastHits = -1; }
    else if (m === 'single') { if (st.b !== lastB) { lastB = st.b; drawSingle(SG.tex, st.b); } }
    else {
      if (st.lamp !== lastLamp) { lastLamp = st.lamp; drawSpectrum(st.lamp); }
      slot.material.color.set({ h: 0xff6688, na: 0xffc040, hg: 0xa0b0ff, white: 0xfff2c0 }[st.lamp]);
      lampLab.text = T({ h: { de: 'Wasserstoff', zh: '氢', en: 'hydrogen' }, na: { de: 'Natrium', zh: '钠', en: 'sodium' }, hg: { de: 'Quecksilber', zh: '汞', en: 'mercury' }, white: { de: 'Glühlampe', zh: '白炽灯', en: 'light bulb' } }[st.lamp]);
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.quantum3d = function (init) {
  const flat = window.Sims.quantum(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem[flat.state.mode]); };
  return {
    get state() { return flat.state; },
    get flat() { return flat; },
    mount(stage, controls, api) {
      stage.classList.add('stage-3d');
      const benchEl = el('div', { class: 'bench' });
      const schem = el('div', { class: 'schematic' });
      schemTitle = el('div', { class: 'schematic-title' });
      const schemBody = el('div', { class: 'schematic-body' });
      schem.append(schemTitle, schemBody);
      hint = el('div', { class: 'bench-hint' });
      resetBtn = el('button', { type: 'button', class: 'bench-btn', onclick: () => view && view.bench.resetView() });
      benchEl.append(hint, resetBtn);
      const foot = el('div', { class: 'stage-foot is-wide' });
      foot.append(schem, controls);
      stage.append(benchEl, foot);
      flat.mount(schemBody, controls, { changed: () => { labels(); if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); labels(); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
