/* Schwingungen & Wellen – 3D sound set-up (ES module). A function generator (LCD with the frequency, drag its knob to
   change it), a loudspeaker box, a microphone on a stand that slides along a ruler on the table (drag it; it snaps to
   25 cm, 50 cm, 1 m, 2 m), a hand-held sound level meter beside it and an oscilloscope whose screen shows the same trace
   as the 2D view. Wavefronts (slowed down a lot, spacing = wavelength) travel from the speaker to the microphone.
   Physics, controls and the 2D oscilloscope from sims/sound.js. Registers window.Sims.sound3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Knopf am Generator ziehen: Frequenz · Mikrofon ziehen: Abstand · sonst ziehen: drehen', zh: '拖动信号发生器的旋钮：频率 · 拖动话筒：距离 · 拖动其他地方：旋转视角', en: 'Drag the generator knob: frequency · drag the microphone: distance · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Oszilloskop', zh: '示波器', en: 'Oscilloscope' },
  gen:   { de: 'Frequenzgenerator', zh: '信号发生器', en: 'function generator' },
  mic:   { de: 'Mikrofon', zh: '话筒', en: 'microphone' },
  level: { de: 'Schallpegel', zh: '声级', en: 'sound level' },
  slow:  { de: 'Wellenfronten stark verlangsamt', zh: '波面（大大放慢）', en: 'wavefronts (much slowed down)' }
};
const SX = -2.4, SY = 0.9, M_PER_UNIT = 0.5;   // speaker mouth x, height; 1 unit = 0.5 m along the bench

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark:  new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.45 }),
  grey:  new THREE.MeshStandardMaterial({ color: 0xcfd3d7, roughness: 0.5 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  cone:  new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.8, side: THREE.DoubleSide }),
  wood:  new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.6 }),
  cable: new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.6 }),
  yellow:new THREE.MeshStandardMaterial({ color: 0xf0b622, roughness: 0.55 })
};
function lcd(w, h, cw = 512, ch = 200) {
  const c = document.createElement('canvas'); c.width = cw; c.height = ch;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return { c, tex, mesh: new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })) };
}
function cable(pts, r = 0.03) { return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 80, r, 8), M.cable); }
function rulerTex() {
  return makeCanvasTexture(2048, 128, (c, w, h) => {
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d1f22'; c.font = '700 40px "Segoe UI", Arial, sans-serif';
    const px = w / 220;   // 0 … 220 cm
    for (let cm = 0; cm <= 220; cm += 5) {
      const x = cm * px, L = cm % 50 === 0 ? 70 : cm % 10 === 0 ? 46 : 24;
      c.fillRect(x - 2, 0, 4, L);
      if (cm % 50 === 0) { c.textAlign = cm === 0 ? 'left' : cm === 220 ? 'right' : 'center'; c.fillText(cm === 0 ? '0' : `${cm / 100} m`, x, 112); }
    }
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.0, 5.2, 9.6), target: new THREE.Vector3(0.0, 0.9, -0.6),
    fov: 34, minDistance: 3, maxDistance: 22, designAspect: 1.7, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);

  /* loudspeaker */
  const spk = new THREE.Group();
  const box = mesh(new RoundedBoxGeometry(0.9, 1.3, 0.9, 3, 0.05), M.wood);
  box.position.y = 0.65;
  const front = mesh(new THREE.CircleGeometry(0.36, 40), M.dark, { cast: false });
  front.position.set(0.451, 0.9, 0); front.rotation.y = Math.PI / 2;
  const cone = mesh(new THREE.ConeGeometry(0.32, 0.16, 40, 1, true), M.cone, { cast: false });
  cone.rotation.z = Math.PI / 2; cone.position.set(0.46, 0.9, 0);
  const cap = mesh(new THREE.SphereGeometry(0.08, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M.dark, { cast: false });
  cap.rotation.z = -Math.PI / 2; cap.position.set(0.38, 0.9, 0);
  spk.add(box, front, cone, cap);
  spk.position.set(SX - 0.46, 0, 0);
  scene.add(spk);

  /* ruler on the table from the speaker mouth */
  const ruler = new THREE.Mesh(new THREE.PlaneGeometry(2.2 / M_PER_UNIT, 0.28), new THREE.MeshStandardMaterial({ map: rulerTex(), roughness: 0.7 }));
  ruler.rotation.x = -Math.PI / 2;
  ruler.position.set(SX + 1.1 / M_PER_UNIT, 0.006, 0.55);
  scene.add(ruler);

  /* microphone on a stand */
  const mic = new THREE.Group();
  const foot = mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.05, 24), M.dark); foot.position.y = 0.025;
  const pole = mesh(new THREE.CylinderGeometry(0.025, 0.025, SY - 0.1, 12), M.steel); pole.position.y = (SY - 0.1) / 2;
  const head = mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.3, 18), M.dark); head.rotation.z = Math.PI / 2; head.position.set(0, SY, 0);
  const ball = mesh(new THREE.SphereGeometry(0.085, 18, 12), M.steel); ball.position.set(-0.16, SY, 0);
  const micGrip = new THREE.Mesh(new THREE.BoxGeometry(0.6, SY + 0.3, 0.6), new THREE.MeshBasicMaterial({ visible: false })); micGrip.position.y = (SY + 0.3) / 2;
  mic.add(foot, pole, head, ball, micGrip);
  scene.add(mic);
  const micLab = bench.label(mic, { offset: new THREE.Vector3(0, SY + 0.45, 0) });
  bench.draggable(mic, {
    onDrag: p => { const d = (p.x + 0.16 - SX) * M_PER_UNIT; const best = flat.DS.reduce((b, x) => Math.abs(x - d) < Math.abs(b - d) ? x : b, flat.DS[0]); flat.setD(best); },
    isEnabled: () => !locked('d')
  });

  /* sound level meter (hand-held, lying beside the mic) */
  const slm = new THREE.Group();
  const sb = mesh(new RoundedBoxGeometry(0.32, 0.12, 0.85, 3, 0.04), M.yellow); sb.position.y = 0.06;
  const sl = lcd(0.24, 0.16, 256, 160); sl.mesh.rotation.x = -Math.PI / 2; sl.mesh.position.set(0, 0.125, 0.12);
  const sm = mesh(new THREE.SphereGeometry(0.06, 12, 10), M.dark); sm.position.set(0, 0.08, -0.45);
  slm.add(sb, sl.mesh, sm);
  scene.add(slm);

  /* function generator */
  const gen = new THREE.Group();
  const gb = mesh(new RoundedBoxGeometry(2.0, 0.9, 1.2, 4, 0.06), M.grey); gb.position.y = 0.45;
  const gl = lcd(1.0, 0.36); gl.mesh.position.set(-0.35, 0.58, 0.605);
  const knob = new THREE.Group();
  const kk = mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.12, 24), M.dark); kk.rotation.x = Math.PI / 2;
  const km = mesh(new THREE.BoxGeometry(0.03, 0.12, 0.01), new THREE.MeshStandardMaterial({ color: 0xf2f2ee }), { cast: false }); km.position.set(0, 0.07, 0.065);
  const kg = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.35), new THREE.MeshBasicMaterial({ visible: false }));
  knob.add(kk, km, kg); knob.position.set(0.6, 0.55, 0.64);
  gen.add(gb, gl.mesh, knob);
  gen.position.set(-1.05, 0, -2.75);
  gen.rotation.y = 0.1;
  scene.add(gen);
  const genLab = bench.label(gen, { offset: new THREE.Vector3(0, 1.25, 0) });
  let i0 = 0, x0 = 0;
  bench.draggable(knob, {
    planeNormal: new THREE.Vector3(0, 0, 1),
    onDragStart: p => { i0 = flat.FREQS.indexOf(flat.state.f); x0 = p.x; },
    onDrag: p => { const i = Math.max(0, Math.min(flat.FREQS.length - 1, Math.round(i0 + (p.x - x0) * 6))); flat.setF(flat.FREQS[i]); },
    isEnabled: () => !locked('f')
  });

  /* oscilloscope */
  const osc = new THREE.Group();
  const ob = mesh(new RoundedBoxGeometry(2.4, 1.6, 1.4, 4, 0.08), M.grey); ob.position.y = 0.8;
  const scr = lcd(1.45, 1.16, 500, 400); scr.mesh.position.set(-0.3, 0.86, 0.705);
  const bezel = mesh(new THREE.BoxGeometry(1.6, 1.3, 0.02), M.dark, { cast: false }); bezel.position.set(-0.3, 0.86, 0.695);
  osc.add(ob, bezel, scr.mesh);
  [[0.75, 1.2], [0.75, 0.8], [0.75, 0.4]].forEach(([x, y]) => { const k = mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.08, 20), M.dark); k.rotation.x = Math.PI / 2; k.position.set(x, y, 0.72); osc.add(k); });
  osc.position.set(1.4, 0, -2.4);
  osc.rotation.y = -0.12;
  scene.add(osc);

  scene.updateMatrixWorld(true);
  const W = p => p.clone();
  scene.add(cable([gen.localToWorld(new THREE.Vector3(-0.9, 0.3, 0.6)), new THREE.Vector3(-2.6, 0.05, -1.4), W(new THREE.Vector3(SX - 0.9, 0.4, -0.3))]));
  const micCableEnd = osc.localToWorld(new THREE.Vector3(0.8, 0.25, 0.7));
  let micCable = null;

  /* wavefronts: arcs in the horizontal plane at speaker height */
  const arcs = [];
  const arcMat = new THREE.MeshBasicMaterial({ color: 0x3d7be0, transparent: true, opacity: 0.4, depthWrite: false });
  for (let i = 0; i < 26; i++) {
    const a = new THREE.Mesh(new THREE.TorusGeometry(1, 0.006, 6, 40, Math.PI * 0.3), arcMat);
    a.rotation.x = Math.PI / 2; a.rotation.z = -Math.PI * 0.15;
    a.position.set(SX, SY, 0);
    a.renderOrder = 3;
    scene.add(a); arcs.push(a);
  }
  let wavePhase = 0;
  const lastScr = { k: '' };

  function drawScreen(st) {
    const r = st.res;
    const key = [st.f, st.a, st.d, st.tb, st.yd, st.wave, st.wave === 'noise' ? Math.floor(performance.now() / 150) : 0].join('|');
    if (key === lastScr.k) return;
    lastScr.k = key;
    const c = scr.c.getContext('2d'), w = 500, h = 400;
    c.fillStyle = '#0c1a14'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#2e5a45'; c.lineWidth = 2;
    for (let i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(i * w / 10, 0); c.lineTo(i * w / 10, h); c.stroke(); }
    for (let j = 0; j <= 8; j++) { c.beginPath(); c.moveTo(0, j * h / 8); c.lineTo(w, j * h / 8); c.stroke(); }
    c.strokeStyle = '#5dff8a'; c.lineWidth = 4; c.beginPath();
    const span = 10 * st.tb / 1000, ph = st.wave === 'noise' ? performance.now() / 1000 : 0;
    for (let i = 0; i <= 500; i++) {
      const t = i / 500 * span + ph - st.d / 343;
      const v = Math.max(-4.3, Math.min(4.3, flat.shape(st.wave, st.f, t) * r.divA));
      const y = h / 2 - v * h / 8;
      if (i) c.lineTo(i, y); else c.moveTo(i, y);
    }
    c.stroke();
    scr.tex.needsUpdate = true;
    // generator LCD
    const g = gl.c.getContext('2d');
    g.fillStyle = '#0d0f0e'; g.fillRect(0, 0, 512, 200);
    g.fillStyle = '#ffb347'; g.textBaseline = 'middle';
    g.font = 'bold 110px "Consolas", "Courier New", monospace'; g.textAlign = 'right';
    g.fillText(st.f >= 1000 ? (st.f / 1000).toFixed(st.f % 1000 ? 1 : 0) : String(st.f), 340, 104);
    g.font = '600 56px "Segoe UI", Arial, sans-serif'; g.textAlign = 'left'; g.fillText(st.f >= 1000 ? 'kHz' : 'Hz', 360, 112);
    gl.tex.needsUpdate = true;
    const s = sl.c.getContext('2d');
    s.fillStyle = '#b9c7a8'; s.fillRect(0, 0, 256, 160);
    s.fillStyle = '#1d2418'; s.font = 'bold 96px "Consolas", monospace'; s.textAlign = 'center'; s.textBaseline = 'middle';
    s.fillText(String(r.Lshown), 110, 84); s.font = '700 34px "Segoe UI", Arial'; s.fillText('dB', 215, 110);
    sl.tex.needsUpdate = true;
  }

  function labels() {
    const st = flat.state;
    genLab.text = `${T(STR.gen)}: ${flat.fmtF(st.f)}`;
    micLab.text = `${T(STR.mic)} · d = ${I18N.num(st.d, 2)} m · ${T(STR.level)} ${st.res.Lshown} dB`;
  }

  bench.onFrame(dt => {
    const st = flat.state, r = st.res;
    drawScreen(st);
    // speaker cone wobble (slowed)
    const amp = 0.006 * st.a;
    cone.position.x = 0.46 + Math.sin(performance.now() / 60) * amp;
    // wavefronts: spacing = wavelength on the bench scale, travelling one wavelength every 0.7 s
    const lam = 343 / st.f / M_PER_UNIT;           // units
    const reach = (st.d / M_PER_UNIT) + 1.2;
    const show = lam >= 0.18;
    wavePhase = (wavePhase + dt / 0.7) % 1;
    arcMat.opacity = Math.min(0.45, 0.1 + 0.035 * st.a);
    arcs.forEach((a, i) => {
      const rad = (i + wavePhase) * lam;
      a.visible = show && st.wave !== 'noise' && rad > 0.15 && rad < reach;
      a.scale.set(rad, rad, 1);
    });
  });

  function sync() {
    const st = flat.state;
    const mx = SX + st.d / M_PER_UNIT + 0.16;
    mic.position.set(mx, 0, 0);
    slm.position.set(mx + 0.05, 0, 0.75);
    slm.rotation.y = 0.3;
    scene.updateMatrixWorld(true);
    if (micCable) { scene.remove(micCable); micCable.geometry.dispose(); }
    const a = mic.localToWorld(new THREE.Vector3(0.15, SY, 0));
    micCable = cable([a, a.clone().add(new THREE.Vector3(0.3, -0.2, 0)), new THREE.Vector3(mx + 0.3, 0.05, -0.6), micCableEnd], 0.025);
    scene.add(micCable);
    labels();
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.sound3d = function (init) {
  const flat = window.Sims.sound(init);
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
