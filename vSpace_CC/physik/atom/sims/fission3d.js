/* Atom- & Kernphysik – 3D views for fission, fusion and binding energy (ES module). Physics, controls and 2D view
   from sims/fission.js.
   chain : a model reactor core in a water pool – fuel rods in a grid and dark control rods that move in or out; the
           core glows more strongly the more neutrons the current generation has.
   curve : a display board showing the binding-energy diagram.
   defect: a beam balance: separate protons (red) and neutrons (grey) on the left pan, the finished nucleus on the right;
           the beam tips towards the separate nucleons (the tilt is exaggerated – the real difference is below 1 %).
   Registers window.Sims.fission3d(init). */
import { THREE, RoundedBoxGeometry, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { chain: { de: 'Neutronen pro Generation (logarithmisch)', zh: '每一代的中子数（对数刻度）', en: 'Neutrons per generation (log scale)' }, curve: { de: 'Bindungsenergie pro Nukleon', zh: '比结合能', en: 'Binding energy per nucleon' }, defect: { de: 'Massenvergleich', zh: '质量比较', en: 'Mass comparison' } }
};

function mesh(geo, mat, { cast = true, receive = true } = {}) { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = receive; return m; }
function box(w, h, d, mat, r = 0.02) { return mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat); }
const M = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.85, roughness: 0.3 }),
  fuel: new THREE.MeshStandardMaterial({ color: 0x8a9199, metalness: 0.6, roughness: 0.35, emissive: 0x3aa8ff, emissiveIntensity: 0 }),
  rod: new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.5 }),
  water: new THREE.MeshPhysicalMaterial({ color: 0x4aa3d8, transparent: true, opacity: 0.25, roughness: 0.1, depthWrite: false }),
  pool: new THREE.MeshStandardMaterial({ color: 0xdfe3e7, roughness: 0.6, side: THREE.BackSide }),
  p: new THREE.MeshStandardMaterial({ color: 0xd9534f, roughness: 0.4 }),
  n: new THREE.MeshStandardMaterial({ color: 0x9aa2ab, roughness: 0.4 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x8d5a2b, roughness: 0.7 })
};

function createView(container, flat, canvas) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.6, 2.4, 3.6), target: new THREE.Vector3(0, 0.6, 0),
    fov: 36, minDistance: 1.5, maxDistance: 10, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const G = { chain: new THREE.Group(), curve: new THREE.Group(), defect: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));

  /* chain: core in a pool */
  const pool = mesh(new THREE.BoxGeometry(2.0, 1.0, 1.4), M.pool, { cast: false }); pool.position.set(0, 0.5, 0);
  const water = mesh(new THREE.BoxGeometry(1.96, 0.9, 1.36), M.water, { cast: false }); water.position.set(0, 0.45, 0);
  G.chain.add(pool, water);
  for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) {
    if ((i + j) % 2 === 0 && Math.abs(i) < 3) continue;
    const f = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.6, 12), M.fuel); f.position.set(i * 0.12, 0.35, j * 0.12); G.chain.add(f);
  }
  const rods = [];
  for (let i = -2; i <= 2; i += 2) for (let j = -2; j <= 2; j += 2) {
    const r = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 12), M.rod); r.userData.x = i * 0.12; r.userData.z = j * 0.12; G.chain.add(r); rods.push(r);
  }
  const drive = box(0.9, 0.05, 0.9, M.steel, 0.01); G.chain.add(drive);
  const glow = new THREE.PointLight(0x3aa8ff, 0, 3); glow.position.set(0, 0.4, 0); G.chain.add(glow);
  const chainLab = bench.label(drive, { offset: new THREE.Vector3(0, 0.25, 0) });

  /* curve: display board */
  const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace;
  const board = box(2.0, 1.2, 0.06, M.dark, 0.02); board.position.set(0, 0.95, -0.2);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.09), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.set(0, 0.95, -0.165);
  const legs = [-0.8, 0.8].map(x => { const l = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.4, 8), M.dark); l.position.set(x, 0.2, -0.2); return l; });
  G.curve.add(board, face, ...legs);

  /* defect: beam balance */
  const bBase = box(0.6, 0.06, 0.3, M.wood, 0.01); bBase.position.set(0, 0.03, 0);
  const post = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 10), M.steel); post.position.set(0, 0.48, 0);
  const beam = new THREE.Group(); beam.position.set(0, 0.95, 0);
  const bar = mesh(new THREE.BoxGeometry(1.6, 0.03, 0.05), M.steel); beam.add(bar);
  const pans = [-0.75, 0.75].map(x => {
    const g = new THREE.Group();
    const strings = mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.4, 6), M.steel); strings.position.y = -0.2;
    const pan = mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.03, 32), M.steel); pan.position.y = -0.42;
    const content = new THREE.Group(); content.position.y = -0.4;
    g.add(strings, pan, content); g.userData.content = content; g.position.x = x; beam.add(g);
    return g;
  });
  G.defect.add(bBase, post, beam);
  const labL = bench.label(pans[0], { offset: new THREE.Vector3(0, -0.1, 0.3) });
  const labR = bench.label(pans[1], { offset: new THREE.Vector3(0, -0.1, 0.3) });
  let builtNuc = '';
  const sphere = new THREE.SphereGeometry(0.035, 12, 10);
  function fill(group, Z, N, packed) {
    group.clear();
    const A = Z + N, show = Math.min(A, 60), zs = Math.round(show * Z / A);
    let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < show; i++) {
      const s = new THREE.Mesh(sphere, i < zs ? M.p : M.n);
      if (packed) { const r = 0.035 * Math.cbrt(show) * 1.1 * Math.cbrt(rnd()), th = rnd() * Math.PI * 2, ph = Math.acos(2 * rnd() - 1); s.position.set(r * Math.sin(ph) * Math.cos(th), 0.09 + r * Math.cos(ph), r * Math.sin(ph) * Math.sin(th)); }
      else s.position.set((rnd() - 0.5) * 0.32, 0.04 + Math.floor(i / 12) * 0.06, (rnd() - 0.5) * 0.24);
      group.add(s);
    }
  }

  function sync() {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    chainLab.show(m === 'chain'); labL.show(m === 'defect'); labR.show(m === 'defect');
    if (m === 'chain') {
      const depth = { out: 0.05, half: 0.35, in: 0.62 }[st.rods];
      rods.forEach(rd => rd.position.set(rd.userData.x, 0.65 - depth + 0.5, rd.userData.z));   // rod bottom at 0.65 − depth (core: 0.05 … 0.65)
      drive.position.set(0, 0.65 - depth + 1.02, 0);
      const n = st.hist[st.hist.length - 1];
      const g = Math.min(1, Math.log10(Math.max(1, n)) / 6);
      M.fuel.emissiveIntensity = 1.5 * g * g; glow.intensity = 2.5 * g * g;
      chainLab.text = `k = ${I18N.num(r.k, 2)} · ${n >= flat.CAP ? '≥ 10⁶' : n} n`;
    } else if (m === 'curve') {
      tex.needsUpdate = true;
    } else {
      if (builtNuc !== st.nuc) { builtNuc = st.nuc; fill(pans[0].userData.content, r.Z, r.N, false); fill(pans[1].userData.content, r.Z, r.N, true); }
      const tilt = 0.12;   // exaggerated (the real mass difference is below 1 %)
      beam.rotation.z = tilt;   // left side (separate nucleons) heavier → down
      pans.forEach(p => { p.rotation.z = -tilt; });
      labL.text = `${I18N.num(r.Z * 1.00782503 + r.N * 1.00866492, 4)} u`;
      labR.text = `${st.nuc}: ${I18N.num(r.m, 4)} u`;
    }
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.fission3d = function (init) {
  const flat = window.Sims.fission(init);
  let view = null, hint, resetBtn, schemTitle, canvasRef;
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
      canvasRef = schemBody.querySelector('canvas');
      view = createView(benchEl, flat, canvasRef);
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
