/* Schwingungen & Wellen – 3D meadow for noise measurements (ES module). Model and 2D view from sims/noise.js.
   One or two loudspeaker boxes on stands, a dummy head on a tripod at the distance r (to scale, 1 m = 0.12 units)
   with a sound level display; optionally a noise barrier wall halfway, or red ear defenders on the head.
   Registers window.Sims.noise3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Pegelskala und Seitenansicht', zh: '声级刻度和侧视图', en: 'Level scale and side view' }
};
const SU = 0.12, X0 = -2.0;

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  grass: new THREE.MeshStandardMaterial({ color: 0x5f8f3e, roughness: 0.95 }),
  spk: new THREE.MeshStandardMaterial({ color: 0x24282d, roughness: 0.5 }),
  cone: new THREE.MeshStandardMaterial({ color: 0x6b737c, roughness: 0.6 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc4cad1, metalness: 0.8, roughness: 0.3 }),
  skin: new THREE.MeshStandardMaterial({ color: 0xe9c9a5, roughness: 0.7 }),
  muff: new THREE.MeshStandardMaterial({ color: 0xc62828, roughness: 0.5 }),
  wall: new THREE.MeshStandardMaterial({ color: 0x9e9e9e, roughness: 0.9 })
};

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0, 2.4, 5.6), target: new THREE.Vector3(0, 0.35, 0),
    fov: 36, minDistance: 1.5, maxDistance: 12, designAspect: 1.6, maxPolar: 1.4
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const lawn = mesh(new THREE.PlaneGeometry(7, 3), M.grass, { cast: false }); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0.3, 0.004, 0); scene.add(lawn);
  { // measuring tape on the lawn, 0 … 45 m from the loudspeaker front
    const L = 45, px = 40;
    const tex = makeCanvasTexture(L * px, 112, (g, w, h) => {
      g.fillStyle = '#f5f0dc'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#2b2b2b'; g.font = 'bold 56px system-ui, sans-serif'; g.textAlign = 'center';
      for (let m = 0; m <= L; m++) {
        const x = Math.min(w - 2, Math.max(2, m * px)), big = m % 5 === 0;
        g.fillRect(x - 2, 0, 4, big ? 40 : 18);
        if (big && m > 0 && m < L) g.fillText(m + ' m', x, 100);
      }
    });
    const tape = mesh(new THREE.PlaneGeometry(L * SU, 0.3), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), { cast: false });
    tape.rotation.x = -Math.PI / 2; tape.position.set(X0 + 0.11 + L * SU / 2, 0.008, 0.42); scene.add(tape);
  }
  const spks = [0, 1].map(i => {
    const g = new THREE.Group();
    const body = box(0.22, 0.32, 0.2, M.spk, 0.02); body.position.y = 0.62;
    const cone = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 24), M.cone); cone.rotation.z = Math.PI / 2; cone.position.set(0.11, 0.62, 0);
    const legs = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.46, 8), M.steel); legs.position.y = 0.23;
    g.add(body, cone, legs); g.position.set(X0, 0, i ? -0.3 : 0); scene.add(g);
    return g;
  });
  const head = new THREE.Group();
  const skull = mesh(new THREE.SphereGeometry(0.1, 24, 16), M.skin); skull.position.y = 0.62;
  const tri = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.52, 8), M.steel); tri.position.y = 0.26;
  const muffs = [1, -1].map(s => { const m = mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 16), M.muff); m.rotation.x = Math.PI / 2; m.position.set(0, 0.62, s * 0.1); return m; });
  const band = mesh(new THREE.TorusGeometry(0.11, 0.008, 6, 24, Math.PI), M.muff); band.rotation.y = Math.PI / 2; band.position.y = 0.62;
  head.add(skull, tri, ...muffs, band); scene.add(head);
  const wall = box(0.08, 0.9, 1.6, M.wall, 0.01); scene.add(wall);
  const lab = bench.label(skull, { offset: new THREE.Vector3(0, 0.3, 0), className: 'is-big' });
  function sync() {
    const st = flat.state;
    spks[1].visible = st.n === 2;
    const x = X0 + 0.11 + st.r * SU;
    head.position.set(x, 0, 0);
    wall.visible = st.prot === 'wall'; wall.position.set((X0 + 0.11 + x) / 2, 0.45, 0);
    muffs.forEach(m => { m.visible = st.prot === 'muffs'; }); band.visible = st.prot === 'muffs';
    lab.text = `${I18N.num(st.res.Ls, 1)} dB`;
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.noise3d = function (init) {
  const flat = window.Sims.noise(init);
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
      hint.textContent = T(STR.view); schemTitle.textContent = T(STR.schem);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
