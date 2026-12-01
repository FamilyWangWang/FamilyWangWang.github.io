/* Wärmelehre – 3D for feeling temperature and calibrating a thermometer (ES module).
   'hands': three glass bowls (cold, lukewarm, hot – tinted, steam over the hot one) and two hands that dip in;
            click a bowl to move the left hand there, Shift-click (or the right half of the bowl) for the right hand.
   'calib': five beakers (ice water, tap water, body-warm water, tea, boiling water), a stand with a liquid thermometer
            whose red column follows the bath, and a mm ruler beside it; click a beaker to dip the thermometer into it.
   Logic, controls and 2D view from sims/thermo.js. Registers window.Sims.thermo3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Klick auf eine Schüssel: linke Hand (Klick auf die rechte Hälfte: rechte Hand) · Klick auf ein Gefäß: Thermometer · ziehen: drehen', zh: '点击水盆：放左手（点击水盆右半边：放右手）· 点击容器：放温度计 · 拖动：旋转视角', en: 'Click a bowl: left hand (right half: right hand) · click a vessel: thermometer · drag: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Ansicht von vorn', zh: '正视图', en: 'Front view' }
};

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  glass: new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.04, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  skin:  new THREE.MeshStandardMaterial({ color: 0xe8b896, roughness: 0.7 }),
  dark:  new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc3c8ce, metalness: 0.9, roughness: 0.25 }),
  red:   new THREE.MeshStandardMaterial({ color: 0xd23a2f, roughness: 0.4 })
};
const WCOL = { cold: 0x4f8fe0, mid: 0x9db8c9, hot: 0xe0704f, ice: 0xbfe3ff, tap: 0x6ab6ea, body: 0x7fb6d8, tea: 0xa0582a, boil: 0x8fc6ee };

function bowl(r, h, color) {
  const g = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.8, h, 40, 1, true), M.glass); wall.position.y = h / 2; wall.renderOrder = 6;
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(r * 0.8, 40), M.glass); bottom.rotation.x = -Math.PI / 2; bottom.position.y = 0.01;
  const wmat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.1, transparent: true, opacity: 0.5, depthWrite: false });
  const water = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.96, r * 0.8, h * 0.7, 40), wmat); water.position.y = h * 0.35; water.renderOrder = 4;
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h + 0.3, 16), new THREE.MeshBasicMaterial({ visible: false })); grip.position.y = h / 2;
  g.add(wall, bottom, water, grip);
  return g;
}
function hand(mirror) {
  const g = new THREE.Group();
  const palm = mesh(new RoundedBoxGeometry(0.42, 0.55, 0.14, 3, 0.06), M.skin); palm.position.y = 0.0;
  g.add(palm);
  [-0.15, -0.05, 0.05, 0.15].forEach((x, i) => { const f = mesh(new THREE.CapsuleGeometry(0.045, 0.24 - Math.abs(i - 1.5) * 0.04, 4, 10), M.skin); f.position.set(x, -0.42, 0); g.add(f); });
  const th = mesh(new THREE.CapsuleGeometry(0.05, 0.16, 4, 10), M.skin); th.position.set(mirror ? -0.26 : 0.26, -0.1, 0.02); th.rotation.z = mirror ? -0.6 : 0.6; g.add(th);
  const arm = mesh(new THREE.CylinderGeometry(0.15, 0.17, 1.2, 18), new THREE.MeshStandardMaterial({ color: 0x3d6fb0, roughness: 0.8 })); arm.position.y = 0.85; g.add(arm);
  return g;
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 4.0, 7.6), target: new THREE.Vector3(0, 0.9, 0),
    fov: 36, minDistance: 3, maxDistance: 18, designAspect: 1.8, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);

  /* ---- hands set-up ---- */
  const handsG = new THREE.Group(); scene.add(handsG);
  const BX = { cold: -2.4, mid: 0, hot: 2.4 };
  const bowls = {};
  Object.keys(BX).forEach(k => {
    const b = bowl(0.95, 0.7, WCOL[k]); b.position.x = BX[k]; handsG.add(b); bowls[k] = b;
  });
  // clicking: left or right half of the bowl decides the hand
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let downAt = null;
  bench.renderer.domElement.addEventListener('pointerdown', ev => { downAt = [ev.clientX, ev.clientY]; });
  bench.renderer.domElement.addEventListener('click', ev => {
    if (flat.state.mode !== 'hands' || locked('hands')) return;
    if (downAt && Math.hypot(ev.clientX - downAt[0], ev.clientY - downAt[1]) > 6) return;   // that was a drag
    const r = bench.renderer.domElement.getBoundingClientRect();
    ndc.set((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(ndc, bench.camera);
    for (const k of Object.keys(bowls)) {
      const hit = ray.intersectObject(bowls[k], true)[0];
      if (hit) { flat.put(ev.shiftKey || hit.point.x > BX[k] ? 'right' : 'left', k); return; }
    }
  });
  const steam = [];
  const stex = makeCanvasTexture(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 2, 32, 32, 30); g.addColorStop(0, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); });
  for (let i = 0; i < 10; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: stex, transparent: true, opacity: 0, depthWrite: false })); s.userData.age = i * 0.3; handsG.add(s); steam.push(s); }
  const hands = [hand(false), hand(true)];
  hands.forEach((h, i) => { h.position.set(i ? 3.9 : -3.9, 1.6, 0.1); handsG.add(h); });
  const feelLabs = hands.map(h => bench.label(h, { offset: new THREE.Vector3(0, 1.75, 0) }));
  const bowlLabs = Object.keys(BX).map(k => { const l = bench.label(bowls[k], { offset: new THREE.Vector3(0, -0.15, 1.0) }); l.text = `${flat.BOWLS[k]} °C`; return l; });

  /* ---- calibration set-up ---- */
  const calG = new THREE.Group(); scene.add(calG);
  const keys = Object.keys(flat.BATHS);
  const cups = {};
  keys.forEach((k, i) => {
    const b = bowl(0.42, 0.9, WCOL[k]); b.position.set(-2.6 + i * 1.3, 0, 0.6); calG.add(b); cups[k] = b;
    if (k === 'ice') [0, 1, 2, 3].forEach(j => { const c = mesh(new RoundedBoxGeometry(0.16, 0.12, 0.16, 2, 0.03), new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.8 })); c.position.set(-0.15 + j * 0.1, 0.6, (j % 2) * 0.1 - 0.05); b.add(c); });
    bench.pickable(b, () => flat.setBath(k), { isEnabled: () => !locked('bath') && flat.state.baths.includes(k) });
  });
  const cupLabs = keys.map(k => bench.label(cups[k], { offset: new THREE.Vector3(0, -0.2, 0.55) }));
  // thermometer: glass tube with bulb and red column, on a holder that moves to the cup
  const therm = new THREE.Group();
  const SC = 0.012;                                  // scene units per mm
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 200 * SC, 16), M.glass); tube.position.y = 100 * SC; tube.renderOrder = 6;
  const bulbM = mesh(new THREE.SphereGeometry(0.07, 16, 12), M.red); bulbM.position.y = -0.03;
  const col = mesh(new THREE.CylinderGeometry(0.014, 0.014, 1, 8), M.red, { cast: false });
  const ruler = mesh(new THREE.BoxGeometry(0.2, 200 * SC, 0.02), new THREE.MeshStandardMaterial({ map: makeCanvasTexture(128, 1024, (c, w, h) => {
    c.fillStyle = '#f4f1e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#1d1f22'; c.font = '700 40px "Segoe UI", Arial';
    for (let mm = 0; mm <= 200; mm += 5) { const y = h - mm / 200 * h; c.fillRect(0, y - 2, mm % 10 ? 30 : 60, 4); if (mm % 20 === 0 && mm < 200) c.fillText(String(mm), 64, y + 14); }
  }), roughness: 0.7 }));
  ruler.position.set(0.17, 100 * SC, 0);
  therm.add(tube, bulbM, col, ruler);
  calG.add(therm);
  const stand = mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.2, 10), M.steel); stand.position.set(0, 1.6, -0.4);
  const base = mesh(new RoundedBoxGeometry(0.8, 0.06, 0.6, 2, 0.02), M.dark); base.position.set(0, 0.03, -0.4);
  const arm = mesh(new THREE.BoxGeometry(0.06, 0.06, 0.6), M.steel);
  calG.add(stand, base, arm);
  const scaleMarks = new THREE.Group(); therm.add(scaleMarks);
  for (let t = 0; t <= 100; t += 10) { const m = mesh(new THREE.BoxGeometry(0.06, 0.008, 0.01), new THREE.MeshStandardMaterial({ color: 0xc0392b }), { cast: false }); m.position.set(-0.07, (20 + 1.5 * t) * SC, 0.03); scaleMarks.add(m); }
  const thermLab = bench.label(therm, { offset: new THREE.Vector3(0.0, 200 * SC + 0.25, 0) });

  let tx = 0, colH = 20;
  bench.onFrame(dt => {
    const st = flat.state;
    const handsOn = st.mode === 'hands';
    handsG.visible = handsOn; calG.visible = !handsOn;
    [handsG, calG].forEach((g, i) => g.traverse(o => o.layers.set((i === 0) === handsOn ? 0 : 1)));
    feelLabs.forEach(l => l.show(handsOn)); bowlLabs.forEach(l => l.show(handsOn));
    cupLabs.forEach(l => l.show(!handsOn)); thermLab.show(!handsOn);
    if (handsOn) {
      ['left', 'right'].forEach((h, i) => {
        const p = st[h];
        const x = p === 'out' ? (i ? 3.9 : -3.9) : BX[p] + (i ? 0.35 : -0.35);
        const y = p === 'out' ? 1.6 : 0.85;
        hands[i].position.lerp(new THREE.Vector3(x, y, 0.1), Math.min(1, dt * 6));
        const f = st.res.feel[i];
        feelLabs[i].text = f ? T({ warm: { de: 'warm!', zh: '热！', en: 'warm!' }, coldF: { de: 'kalt!', zh: '冷！', en: 'cold!' }, none: { de: 'weder noch', zh: '不冷不热', en: 'neither' } }[f]) : '';
        feelLabs[i].show(!!f);
      });
      steam.forEach((s, i) => {
        s.userData.age = (s.userData.age + dt) % 3;
        const a = s.userData.age;
        s.position.set(BX.hot + Math.sin(i * 1.7) * 0.4, 0.7 + a * 0.4, Math.cos(i * 2.3) * 0.3);
        s.scale.setScalar(0.3 + a * 0.25);
        s.material.opacity = 0.35 * (1 - a / 3);
      });
    } else {
      const cx = cups[st.bath].position.x;
      tx += (cx - tx) * Math.min(1, dt * 5);
      therm.position.set(tx, 0.16, 0.6);
      arm.position.set(tx / 2, 2.7, -0.1);
      arm.scale.set(1, 1, 1); arm.rotation.y = 0;
      const target = flat.hOf(st.res.T);
      colH += (target - colH) * Math.min(1, dt * 2.5);
      col.scale.y = colH * SC; col.position.y = colH * SC / 2;
      scaleMarks.visible = !!st.marked;
      thermLab.text = st.marked ? `${I18N.num(st.res.T, 0)} °C` : `${I18N.num(st.res.h, 1)} mm`;
      keys.forEach((k, i) => { cupLabs[i].text = T(flat.BATHS[k].short); cupLabs[i].show(!handsOn && st.baths.includes(k)); cups[k].visible = st.baths.includes(k); });
    }
  });

  function sync() {}
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.thermo3d = function (init) {
  const flat = window.Sims.thermo(init);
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
      this.relabel(true);
    },
    apply(cfg) { flat.apply(cfg); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
    }
  };
};
