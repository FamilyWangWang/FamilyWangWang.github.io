/* Mathematische Intuition – Kreisfläche in 3D (ES module). Logic, controls and 2D view from sims/circle.js.
   The disc (radius R on the table, centre at the origin) lies flat. Rings: each ring keeps its front point (0, ρ) fixed
   and is bent with curvature (1 − t)/ρ – at t = 1 it is a straight strip on the line z = ρ, so the strips form the
   triangle with apex at the centre and base 2πR at z = R. Sectors: rigid wedges move from the circle into the
   alternating row (apex step R·sin(α/2), the odd ones turned by 180°).
   Registers window.Sims.circle3d(init). */
import { THREE, createBench } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t, N_ = (x, d = 2) => I18N.num(x, d);
const STR = {
  view:  { de: 'Ziehen: Ansicht drehen', zh: '拖动：旋转视角', en: 'Drag: rotate the view' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { rings: { de: 'Die Ringe ergeben ein Dreieck', zh: '圆环拼成三角形', en: 'The rings make a triangle' },
           sectors: { de: 'Die Ausschnitte ergeben fast ein Rechteck', zh: '扇形拼成近似的长方形', en: 'The sectors make almost a rectangle' } }
};
const R = 0.55, SEG = 120, Y0 = 0.004;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const COLS = [0x2f6fae, 0xe0a530];

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0, 3.1, 2.0), target: V3(0, 0, 0.15),
    fov: 34, minDistance: 1.4, maxDistance: 9, designAspect: 1.6, maxPolar: 1.4
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const root = new THREE.Group(); scene.add(root);
  let built = '', rings = [], sectors = [];
  const mats = COLS.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 }));
  // outline of the limit triangle / rectangle
  const outlineMat = new THREE.LineDashedMaterial({ color: 0x24302c, dashSize: 0.04, gapSize: 0.03 });
  const triLine = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([V3(-Math.PI * R, 0.01, R), V3(Math.PI * R, 0.01, R), V3(0, 0.01, 0)]), outlineMat);
  triLine.computeLineDistances(); scene.add(triLine);
  const labBase = bench.label(V3(0, 0, R), { offset: V3(0, 0.02, 0.12) });
  const labH = bench.label(V3(0.04, 0, R / 2), { offset: V3(0.1, 0.02, 0) });
  const labW = bench.label(V3(0, 0, 0), { offset: V3(0, 0.02, 0) });
  labBase.el.style.color = '#1f4f80';

  function ringGeo(k) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array((SEG + 1) * 2 * 3), 3));
    const idx = [];
    for (let i = 0; i < SEG; i++) { const a = 2 * i, b = a + 1, c = a + 2, d = a + 3; idx.push(a, c, b, b, c, d); }
    g.setIndex(idx);
    return g;
  }
  function sectorGeo(alpha) {
    const pts = [0, 0, 0], n = 16, idx = [];
    for (let i = 0; i <= n; i++) { const a = -alpha / 2 + alpha * i / n; pts.push(R * Math.sin(a), 0, R * Math.cos(a)); }
    for (let i = 1; i <= n; i++) idx.push(0, i, i + 1);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts), 3));
    g.setIndex(idx); g.computeVertexNormals();
    return g;
  }

  function build() {
    const st = flat.state;
    root.clear(); rings = []; sectors = [];
    if (st.mode === 'rings') {
      for (let i = 0; i < st.k; i++) {
        const mesh = new THREE.Mesh(ringGeo(), mats[i % 2]);
        mesh.receiveShadow = true;
        root.add(mesh);
        rings.push({ mesh, rho: (i + 0.5) * R / st.k, w: R / st.k, y: Y0 + 0.0004 * (i % 2) });
      }
    } else {
      const m = st.m, alpha = 2 * Math.PI / m, geo = sectorGeo(alpha), step = R * Math.sin(alpha / 2);
      for (let j = 0; j < m; j++) {
        const mesh = new THREE.Mesh(geo, mats[j % 2]);
        mesh.castShadow = false; mesh.receiveShadow = true;
        root.add(mesh);
        // start: in the circle, bisector at angle j·α (measured from +z towards +x)
        const th0 = j * alpha;
        // end: even ones point towards +z (apex up the table at z0), odd ones turned by 180° (apex at z0 + R cos(α/2))
        const z0 = -R / 2 * Math.cos(alpha / 2); // the row is centred on z = 0
        const x = (j - (m - 1) / 2) * step;
        let th1 = j % 2 ? Math.PI : 0;
        while (th1 - th0 > Math.PI) th1 -= 2 * Math.PI;
        while (th0 - th1 > Math.PI) th1 += 2 * Math.PI;
        const end = V3(x, 0, j % 2 ? z0 + R * Math.cos(alpha / 2) : z0);
        sectors.push({ mesh, th0, th1, end, j });
      }
    }
    built = `${st.mode}|${st.k}|${st.m}`;
  }

  function sync() {
    const st = flat.state;
    if (built !== `${st.mode}|${st.k}|${st.m}`) build();
    const t = st.t, s = t * t * (3 - 2 * t);
    if (st.mode === 'rings') {
      rings.forEach(({ mesh, rho, w, y }) => {
        const pos = mesh.geometry.attributes.position, kap = (1 - s) / rho, L = Math.PI * rho;
        for (let i = 0; i <= SEG; i++) {
          const sArc = -L + 2 * L * i / SEG;
          let cx, cz, nx, nz;
          if (kap < 1e-6) { cx = sArc; cz = rho; nx = 0; nz = 1; }
          else { const ph = sArc * kap; cx = Math.sin(ph) / kap; cz = rho - 1 / kap + Math.cos(ph) / kap; nx = Math.sin(ph); nz = Math.cos(ph); }
          pos.setXYZ(2 * i, cx - nx * w / 2, y, cz - nz * w / 2);
          pos.setXYZ(2 * i + 1, cx + nx * w / 2, y, cz + nz * w / 2);
        }
        pos.needsUpdate = true;
        mesh.geometry.computeVertexNormals();
        mesh.geometry.computeBoundingSphere();
      });
    } else {
      sectors.forEach(({ mesh, th0, th1, end, j }) => {
        const sj = Math.max(0, Math.min(1, s));
        mesh.position.set(end.x * sj, Y0 + 0.0004 * (j % 2) + Math.sin(Math.PI * sj) * 0.06, end.z * sj);
        mesh.rotation.y = th0 + (th1 - th0) * sj;
      });
    }
    const done = t >= 0.999, r = st.r;
    triLine.visible = done && st.mode === 'rings';
    labBase.show(done && st.mode === 'rings'); labH.show(done && st.mode === 'rings');
    labBase.text = `2πr ≈ ${N_(2 * Math.PI * r)} cm`; labH.text = `r = ${r} cm`;
    if (st.mode === 'sectors') {
      const alpha = 2 * Math.PI / st.m;
      labW.retarget(V3(0, 0, R - R / 2 * Math.cos(alpha / 2) + 0.06));
      labW.el.style.color = '#1f4f80';
      labW.text = `≈ πr ≈ ${N_(Math.PI * r)} cm`;
    }
    labW.show(done && st.mode === 'sectors');
  }
  bench.onFrame(() => { if (flat.state.target != null) sync(); });
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.circle3d = function (init) {
  const flat = window.Sims.circle(init);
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
      const foot = el('div', { class: 'stage-foot' });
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
