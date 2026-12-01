/* Wahrscheinlichkeit – Vierfeldertafel in 3D (ES module). Logic, controls and table from sims/crowd.js.
   400 little figures stand in a 20 × 20 block: ill ones red, healthy ones grey-blue; a yellow disc above the head marks a
   positive test. Who is ill / positive follows a fixed shuffled order, so the pattern looks random but the counts are
   exactly those of the table. "Only positives" hides everybody with a negative test. Registers window.Sims.crowd3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen · rot = krank, gelber Punkt = Test positiv', zh: '拖动：旋转视角 · 红色 = 患病，黄点 = 阳性', en: 'Drag: rotate the view · red = ill, yellow dot = test positive' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Vierfeldertafel', zh: '四格表', en: 'Two-way table' }
};
const N = 400, COLS = 20, SP = 0.095;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0, 1.9, 2.15), target: V3(0, 0.05, 0.05),
    fov: 34, minDistance: 1.2, maxDistance: 7, designAspect: 1.6, maxPolar: 1.35
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.6 });
  const bodies = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.022, 0.028, 0.075, 12), mat, N);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.02, 12, 10), mat.clone(), N);
  const badges = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.016, 0.016, 0.006, 16), new THREE.MeshStandardMaterial({ color: 0xf2c230, emissive: 0x6a4a00, emissiveIntensity: 0.4 }), N);
  [bodies, heads, badges].forEach(m => { m.castShadow = true; m.frustumCulled = false; scene.add(m); });
  // fixed shuffled order (seeded) – who is ill, who tests positive
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const order = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const sub = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [sub[i], sub[j]] = [sub[j], sub[i]]; }
  const ILL = new THREE.Color(0xc0392b), OK = new THREE.Color(0x8a9aa6);
  const m4 = new THREE.Matrix4();

  function sync() {
    const st = flat.state, r = st.res;
    const ill = new Set(order.slice(0, r.K));
    // positives: the first a of the ill and the first c of the healthy in the second shuffled order
    const illList = sub.filter(i => ill.has(i)), okList = sub.filter(i => !ill.has(i));
    const pos = new Set([...illList.slice(0, r.a), ...okList.slice(0, r.c)]);
    let nb = 0, nh = 0, np = 0;
    for (let i = 0; i < N; i++) {
      if (st.onlyPos && !pos.has(i)) continue;
      const x = (i % COLS - (COLS - 1) / 2) * SP, z = (Math.floor(i / COLS) - (COLS - 1) / 2) * SP;
      m4.makeTranslation(x, 0.0375, z); bodies.setMatrixAt(nb, m4); bodies.setColorAt(nb, ill.has(i) ? ILL : OK); nb++;
      m4.makeTranslation(x, 0.095, z); heads.setMatrixAt(nh, m4); heads.setColorAt(nh, ill.has(i) ? ILL : OK); nh++;
      if (pos.has(i)) { m4.makeTranslation(x, 0.135, z); badges.setMatrixAt(np++, m4); }
    }
    bodies.count = nb; heads.count = nh; badges.count = np;
    [bodies, heads, badges].forEach(m => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.crowd3d = function (init) {
  const flat = window.Sims.crowd(init);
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
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      labels();
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      if (view) view.sync();
    }
  };
};
