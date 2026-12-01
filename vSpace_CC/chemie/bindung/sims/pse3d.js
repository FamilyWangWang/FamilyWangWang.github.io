/* Atombau und Bindung – Periodensystem in 3D (ES module). Logic, controls and 2D plot from pse.js.
   20 columns on a base plate, laid out like the periodic table (group → x, period → depth, period 1 at the back).
   Column height = chosen property / its maximum × 0.62; heights glide when the property changes. The top face shows
   the symbol; colour = metal / semimetal / non-metal / noble gas; the picked column glows. Click a column to pick it.
   Registers window.Sims.pse3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;
const STR = {
  view:  { de: 'Ziehen: drehen · Klick auf eine Säule', zh: '拖动：旋转 · 点击一根柱子', en: 'Drag: rotate · click a column' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Verlauf über Z', zh: '随 Z 的变化', en: 'Trend over Z' }
};
const GX = 0.19, GZ = 0.21, W = 0.15, HMAX = 0.62;
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const KIND = { m: 0x7d9cc9, h: 0xd9b45a, n: 0x79b46c, g: 0xae94d8 };

function topTexture(sym, z, color) {
  return makeCanvasTexture(128, 128, (g, w, h) => {
    g.fillStyle = '#' + color.toString(16).padStart(6, '0'); g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#1d2724'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '700 58px "Space Grotesk", "Inter", sans-serif'; g.fillText(sym, w / 2, h / 2 + 8);
    g.font = '600 22px "Chakra Petch", sans-serif'; g.fillText(String(z), w / 2, 24);
  });
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: V3(0.2, 1.55, 1.95), target: V3(0, 0.24, 0.02),
    fov: 36, minDistance: 1.0, maxDistance: 6, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const plate = new THREE.Mesh(new RoundedBoxGeometry(8 * GX + 0.08, 0.02, 4 * GZ + 0.08, 2, 0.008), new THREE.MeshStandardMaterial({ color: 0xf4f1e8, roughness: 0.9 }));
  plate.position.y = 0.01; plate.receiveShadow = true; scene.add(plate);
  const box = new THREE.BoxGeometry(W, 1, W);
  const cols = [];
  for (let z = 1; z <= 20; z++) {
    const E = window.CHEM.E[z], kind = window.CHEM.PROPS.kind[z], col = KIND[kind];
    const side = new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 });
    const top = new THREE.MeshStandardMaterial({ map: topTexture(E.sym, z, col), roughness: 0.6 });
    const m = new THREE.Mesh(box, [side, side, top, side, side, side]);
    m.position.set((E.group - 4.5) * GX, 0.02, (E.period - 2.5) * GZ);
    m.castShadow = true; m.receiveShadow = true; m.userData = { z, h: 0.01, side };
    bench.pickable(m, () => flat.pick(z), { isEnabled: () => !flat.state.locked.includes('pick') });
    scene.add(m); cols.push(m);
  }
  const target = () => { const st = flat.state, P = flat.PROP[st.prop], vals = window.CHEM.PROPS[st.prop]; return cols.map((m, i) => vals[i + 1] == null ? 0.01 : Math.max(0.01, vals[i + 1] / P.max * HMAX)); };
  function place(m, h) { m.userData.h = h; m.scale.y = h; m.position.y = 0.02 + h / 2; }
  function sync() {
    const st = flat.state;
    cols.forEach(m => { const on = m.userData.z === st.pick; m.userData.side.emissive.setHex(on ? 0xf2c230 : 0); m.userData.side.emissiveIntensity = on ? 0.55 : 0; });
  }
  let last = performance.now();
  const hs = target(); cols.forEach((m, i) => place(m, hs[i]));
  bench.onFrame(() => {
    const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000); last = now;
    const tg = target();
    cols.forEach((m, i) => { const h = m.userData.h, d = tg[i] - h; if (Math.abs(d) > 1e-4) place(m, h + d * Math.min(1, dt * 6)); });
  });
  return { sync, bench, finish() { const tg = target(); cols.forEach((m, i) => place(m, tg[i])); } };
}

window.Sims = window.Sims || {};
window.Sims.pse3d = function (init) {
  const flat = window.Sims.pse(init);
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
      const foot = el('div', { class: 'stage-foot' });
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
