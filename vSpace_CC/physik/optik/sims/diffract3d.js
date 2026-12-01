/* Optik – 3D diffraction bench (ES module). A dark room; an optical rail runs away from the viewer (along −z): the
   laser near the front, a slide holder with the slit plate or grating, and a white screen at the far end facing the
   camera, showing the real pattern as a texture (not to scale with the bench: the screen shows ±40 mm, or ±600 mm for
   the grating). A yellow mark on the screen can be dragged sideways; click the screen to switch a = 1 m / 2 m.
   1 m of distance = 1.4 scene units. Physics and the intensity graph from sims/diffract.js.
   Registers window.Sims.diffract3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Messmarke auf dem Schirm ziehen · Schirm anklicken: Abstand 1 m / 2 m · sonst ziehen: drehen', zh: '在光屏上拖动测量标记 · 点击光屏：距离 1 m / 2 m · 拖动其他地方：旋转视角', en: 'Drag the mark on the screen · click the screen: distance 1 m / 2 m · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Schirmbild und Intensität', zh: '光屏图样和光强', en: 'Screen pattern and intensity' }
};
const ZS = 1.2, U = 1.4, SW = 2.0, SH = 1.1, Y = 0.95;   // slit z, units per metre, screen size, beam height

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45, metalness: 0.2 }),
  rail: new THREE.MeshStandardMaterial({ color: 0x9aa2ab, metalness: 0.7, roughness: 0.35 }),
  laser: new THREE.MeshStandardMaterial({ color: 0x1d2a3a, roughness: 0.4, metalness: 0.3 }),
  slide: new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.7 }),
  frame: new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.6 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(2.6, 2.3, 4.6), target: new THREE.Vector3(0, 0.95, -0.6),
    fov: 36, minDistance: 2, maxDistance: 14, designAspect: 1.6, maxPolar: 1.45, background: 0x1a1d22, exposure: 0.8
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);

  const rail = mesh(new RoundedBoxGeometry(0.18, 0.08, 5.2, 2, 0.02), M.rail); rail.position.set(0, 0.6, -0.4);
  const legs = [2.0, -2.8].map(z => { const l = mesh(new THREE.BoxGeometry(0.4, 0.56, 0.12), M.dark); l.position.set(0, 0.28, z); return l; });
  scene.add(rail, ...legs);
  // laser
  const laser = new THREE.Group();
  const lbody = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 24), M.laser); lbody.rotation.x = Math.PI / 2;
  const lfoot = mesh(new THREE.BoxGeometry(0.14, 0.3, 0.2), M.dark); lfoot.position.y = -0.2;
  const led = mesh(new THREE.SphereGeometry(0.02, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3020 })); led.position.set(0.06, 0.07, 0.2);
  laser.add(lbody, lfoot, led); laser.position.set(0, Y, 2.0);
  scene.add(laser);
  // slit holder
  const holder = new THREE.Group();
  const hfoot = mesh(new THREE.BoxGeometry(0.16, 0.3, 0.14), M.dark); hfoot.position.y = -0.22;
  const plate = mesh(new THREE.BoxGeometry(0.5, 0.4, 0.02), M.slide);
  const slitLine = new THREE.Mesh(new THREE.PlaneGeometry(0.01, 0.2), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  slitLine.position.z = 0.012;
  const slitLine2 = slitLine.clone();
  const grate = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), new THREE.MeshBasicMaterial({ color: 0x9fb4c8, transparent: true, opacity: 0.6 }));
  grate.position.z = 0.012;
  holder.add(hfoot, plate, slitLine, slitLine2, grate); holder.position.set(0, Y, ZS);
  scene.add(holder);
  const holderLab = bench.label(holder, { offset: new THREE.Vector3(0, 0.38, 0) });
  // beam
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.85 });
  const beam = mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 8), beamMat, { cast: false });
  beam.rotation.x = Math.PI / 2;
  scene.add(beam);
  const fanMat = new THREE.MeshBasicMaterial({ color: 0xff2020, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false });
  const fan = new THREE.Mesh(new THREE.BufferGeometry(), fanMat);
  scene.add(fan);
  // screen
  const screen = new THREE.Group();
  const frame = mesh(new RoundedBoxGeometry(SW + 0.12, SH + 0.12, 0.05, 2, 0.02), M.frame);
  const tex = makeCanvasTexture(1024, 256, () => {});
  const face = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  face.position.z = 0.03;
  const sfoot = mesh(new THREE.BoxGeometry(0.16, 0.4, 0.14), M.dark); sfoot.position.y = -SH / 2 - 0.2;
  const mark = new THREE.Group();
  const mtri = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.1, 3), new THREE.MeshBasicMaterial({ color: 0xf1c40f })); mtri.rotation.z = Math.PI; mtri.position.y = SH / 2 + 0.08;
  const mline = new THREE.Mesh(new THREE.PlaneGeometry(0.006, SH), new THREE.MeshBasicMaterial({ color: 0xf1c40f, transparent: true, opacity: 0.8 }));
  const mgrip = new THREE.Mesh(new THREE.BoxGeometry(0.2, SH + 0.3, 0.1), new THREE.MeshBasicMaterial({ visible: false }));
  mark.add(mtri, mline, mgrip); mark.position.z = 0.04;
  screen.add(frame, face, sfoot, mark);
  scene.add(screen);
  const screenLab = bench.label(screen, { offset: new THREE.Vector3(SW / 2 + 0.25, -SH / 2 - 0.15, 0) });
  const markLab = bench.label(mtri, { offset: new THREE.Vector3(0, 0.14, 0) });
  bench.pickable(frame, () => flat.setA(flat.state.a === 1 ? 2 : 1), { isEnabled: () => !locked('a') });
  bench.draggable(mark, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDrag: p => { const sp = flat.span(); const u = (p.x - screen.position.x) / SW; flat.setCur(u * 2 * sp); },
    isEnabled: () => !locked('cur')
  });
  // laser warning sign & table lamp feel: soft light at the screen
  const glow = new THREE.PointLight(0xff4030, 0.0, 3);
  scene.add(glow);

  let drawnKey = '';
  function drawScreen() {
    const st = flat.state;
    const key = [st.mode, st.lam, st.b, st.g, st.lines, st.a].join('|');
    if (key === drawnKey) return;
    drawnKey = key;
    const c = tex.image.getContext('2d'), w = 1024, h = 256;
    c.fillStyle = '#0d0d0f'; c.fillRect(0, 0, w, h);
    const pat = flat.pattern(1024);
    pat.forEach((p, i) => {
      const e = v => Math.round(Math.pow(v, 0.45) * 255);   // the eye sees faint side maxima brighter than linear
      c.fillStyle = `rgb(${e(p[1])},${e(p[2])},${e(p[3])})`;
      c.fillRect(i, h * 0.25, 1.2, h * 0.5);
    });
    // scale ticks
    const sp = flat.span(), tick = st.mode === 'grating' ? 100 : 5;
    c.strokeStyle = 'rgba(255,255,255,0.35)'; c.fillStyle = 'rgba(255,255,255,0.55)'; c.font = '600 16px Arial'; c.textAlign = 'center';
    for (let x = -sp; x <= sp + 1e-9; x += tick) {
      const px = (x + sp) / (2 * sp) * w, big = Math.abs(x) % (tick * 2) < 1e-9;
      c.beginPath(); c.moveTo(px, h - 6); c.lineTo(px, h - (big ? 34 : 20)); c.stroke();
      if (big) c.fillText(String(x), px, h - 40);
    }
    c.fillText('mm', w - 26, 22);
    tex.needsUpdate = true;
  }

  function sync() {
    const st = flat.state;
    const zScreen = ZS - st.a * U;
    screen.position.set(0, Y, zScreen);
    const len = 2.0 - 0.35 - ZS;
    beam.scale.y = len; beam.position.set(0, Y, ZS + len / 2);
    const col = st.lam === 'white' ? [1, 1, 0.9] : flat.lamRGB(st.lam);
    beamMat.color.setRGB(col[0], col[1], col[2]); fanMat.color.setRGB(col[0], col[1], col[2]);
    led.material.color.setRGB(col[0], col[1], col[2]);
    // light fan from the slit to the screen (to the outermost bright region shown)
    const sp = flat.span(), half = SW / 2 * (st.mode === 'grating' ? 0.9 : st.mode === 'single' ? Math.min(1, 2 * st.res.xMin1 / sp) : 0.7);
    const pos = new Float32Array([0, Y, ZS, -half, Y, zScreen + 0.02, half, Y, zScreen + 0.02]);
    fan.geometry.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    fan.geometry.computeBoundingSphere();
    glow.position.set(0, Y, zScreen + 0.3); glow.color.setRGB(col[0], col[1], col[2]); glow.intensity = 0.6;
    slitLine.visible = st.mode !== 'grating'; grate.visible = st.mode === 'grating';
    slitLine2.visible = st.mode === 'double';
    slitLine.position.x = st.mode === 'double' ? -0.02 : 0; slitLine2.position.x = 0.02;
    slitLine.scale.x = st.mode === 'single' ? st.b / 0.1 : 0.6;
    mark.position.x = st.cur / (2 * sp) * SW;
    holderLab.text = st.mode === 'single' ? `b = ${I18N.num(st.b, 1)} mm` : st.mode === 'double' ? `g = ${I18N.num(st.g, 2)} mm` : `${st.lines} / mm`;
    screenLab.text = `a = ${st.a} m`;
    markLab.text = `${I18N.num(st.cur, st.mode === 'grating' ? 0 : 1)} mm`;
    drawScreen();
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.diffract3d = function (init) {
  const flat = window.Sims.diffract(init);
  let view = null, hint, resetBtn, schemTitle;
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
      flat.mount(schemBody, controls, { changed: () => { if (view) view.sync(); api.changed(); } });
      view = createView(benchEl, flat);
      view.sync();
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); if (view) view.sync(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
