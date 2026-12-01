/* Wahrscheinlichkeit – Glücksrad in 3D (ES module). Logic, controls and table from sims/wheel.js.
   A flat wheel on a low stand; the sectors are painted on a canvas texture (angle α on the canvas = angle in the
   x-z plane). A red pointer stands at the front rim (+z). A spin turns the wheel (ease-out, about 3 turns) so that
   the drawn sector ends under the pointer: rotation ψ = α − π/2. Registers window.Sims.wheel3d(init). */
import { THREE, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · Klick auf das Rad: drehen', zh: '拖动：旋转视角 · 点击转盘：转一次', en: 'Drag: rotate the view · click the wheel: spin' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Ergebnisse', zh: '结果', en: 'Results' }
};
const R = 0.62, TOP = 0.11;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function wheelTex(sectors) {
  return makeCanvasTexture(1024, 1024, (g, w) => {
    const c = w / 2, r = w / 2 - 6;
    sectors.forEach(x => {
      g.beginPath(); g.moveTo(c, c); g.arc(c, c, r, x.a0 * Math.PI / 180, x.a1 * Math.PI / 180); g.closePath();
      g.fillStyle = x.col; g.fill(); g.lineWidth = 6; g.strokeStyle = '#fbf9f3'; g.stroke();
      const m = (x.a0 + x.a1) / 2 * Math.PI / 180;
      g.fillStyle = '#1d2724'; g.font = '700 84px "Space Grotesk", Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      // turned so that the label reads upright when its sector stands at the pointer (text "up" towards the hub)
      g.save(); g.translate(c + Math.cos(m) * r * 0.6, c + Math.sin(m) * r * 0.6); g.rotate(m - Math.PI / 2);
      g.fillText(T(x.label), 0, 0); g.restore();
    });
    g.beginPath(); g.arc(c, c, 46, 0, 2 * Math.PI); g.fillStyle = '#2b2f34'; g.fill();
    g.lineWidth = 12; g.strokeStyle = '#3a2d1f'; g.beginPath(); g.arc(c, c, r, 0, 2 * Math.PI); g.stroke();
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0, 1.75, 1.75), target: V3(0, 0.05, 0.05),
    fov: 34, minDistance: 1.2, maxDistance: 7, designAspect: 1.6, maxPolar: 1.3
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a33, roughness: 0.6 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.06, 32), wood); base.position.y = 0.03; base.castShadow = true; scene.add(base);
  const wheel = new THREE.Group(); wheel.position.y = TOP; scene.add(wheel);
  const body = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 0.04, 96), wood); body.position.y = -0.02; body.castShadow = true; body.receiveShadow = true; wheel.add(body);
  const faceMat = new THREE.MeshStandardMaterial({ roughness: 0.6 });
  const face = new THREE.Mesh(new THREE.CircleGeometry(R * 0.985, 96), faceMat); face.rotation.x = -Math.PI / 2; face.position.y = 0.001; face.receiveShadow = true; wheel.add(face);
  // pins on the rim
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.05, 8), new THREE.MeshStandardMaterial({ color: 0xc9a227, metalness: 0.8, roughness: 0.3 })); pin.position.set(Math.cos(a) * R * 0.97, 0.025, Math.sin(a) * R * 0.97); wheel.add(pin); }
  // pointer at the front
  const ptr = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 3), new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.4 }));
  ptr.rotation.x = -Math.PI / 2; ptr.position.set(0, TOP + 0.05, R + 0.02); ptr.castShadow = true; scene.add(ptr);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.03, TOP + 0.05, 0.03), new THREE.MeshStandardMaterial({ color: 0x2b2f34 })); post.position.set(0, (TOP + 0.05) / 2, R + 0.09); scene.add(post);
  bench.pickable(face, () => { if (!flat.state.locked.includes('spin')) flat.spinN(1, true); });

  let texKey = '', psi = 0, anim = null, seenId = flat.state.spinId;
  function sync() {
    const st = flat.state, W = flat.WHEELS[st.wheel];
    const key = st.wheel + I18N.lang;
    if (key !== texKey) { if (faceMat.map) faceMat.map.dispose(); faceMat.map = wheelTex(W.sectors); faceMat.needsUpdate = true; texKey = key; }
    if (st.spinId !== seenId && st.last != null) {
      seenId = st.spinId;
      const x = W.sectors[st.last], span = x.a1 - x.a0;
      const alpha = (x.a0 + span * (0.15 + 0.7 * Math.random())) * Math.PI / 180;
      let target = alpha - Math.PI / 2;
      while (target < psi + 3 * Math.PI * 2) target += Math.PI * 2;
      anim = { t0: performance.now(), from: psi, to: target, dur: 2200 };
    }
  }
  bench.onFrame(() => {
    if (!anim) return;
    const u = Math.min(1, (performance.now() - anim.t0) / anim.dur), e = 1 - Math.pow(1 - u, 3);
    psi = anim.from + (anim.to - anim.from) * e;
    wheel.rotation.y = psi;
    if (u >= 1) { anim = null; psi = psi % (Math.PI * 2); wheel.rotation.y = psi; }
  });
  return { sync, bench, finish() { if (anim) anim.t0 = -1e9; } };
}

window.Sims = window.Sims || {};
window.Sims.wheel3d = function (init) {
  const flat = window.Sims.wheel(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => { hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem); };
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
    finish() { if (view) view.finish(); },
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
