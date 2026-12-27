/* Optik – 3D optical disc (ES module).
   A white disc with a degree scale lies on the lab table; a light box with a slit sends a narrow red
   beam to the centre, where a plane mirror or a half-cylinder (acrylic / water) stands. The light box
   can be dragged around the disc. Physics, controls and the 2D diagram come from sims/raybox.js.
   Registers window.Sims.raybox3d(init) with the same interface as Sims.raybox. */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  view:  { de: 'Ziehen: drehen · Lichtquelle ziehen: Winkel ändern · Scrollen: zoomen', zh: '拖动空白处：旋转视角 · 拖动光源：改变角度 · 滚轮：缩放', en: 'Drag: rotate · Drag the light box: change angle · Scroll: zoom' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Skizze', zh: '光路图', en: 'Ray diagram' }
};

const DR = 2.8;              // disc radius (world units)
const DISC_Y = 0.05;         // disc top
const BEAM_Y = DISC_Y + 0.006;
const BLOCK_R = 0.571 * DR;  // half-cylinder radius
const BLOCK_H = 0.42;
const BOX_R = DR + 0.62;     // light box centre radius

const W = ([x, y], h = BEAM_Y) => new THREE.Vector3(x * DR, h, -y * DR);

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}

/* ---------- disc with printed degree scale ---------- */
function discTexture() {
  return makeCanvasTexture(2048, 2048, (c, w) => {
    const cx = w / 2, R = w / 2 - 6;
    c.fillStyle = '#fbfbf7';
    c.beginPath(); c.arc(cx, cx, R, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#2a2f35';
    c.lineWidth = 4;
    c.beginPath(); c.arc(cx, cx, R - 4, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 2;
    c.beginPath(); c.arc(cx, cx, R - 120, 0, Math.PI * 2); c.stroke();
    for (let d = 0; d < 360; d++) {
      const t = d * Math.PI / 180;
      const len = d % 10 === 0 ? 70 : d % 5 === 0 ? 46 : 26;
      c.lineWidth = d % 10 === 0 ? 4 : 2;
      c.beginPath();
      c.moveTo(cx + Math.cos(t) * (R - 6), cx - Math.sin(t) * (R - 6));
      c.lineTo(cx + Math.cos(t) * (R - 6 - len), cx - Math.sin(t) * (R - 6 - len));
      c.stroke();
      if (d % 10 === 0) {
        let v = (d + 90) % 180; v = v > 90 ? 180 - v : v;
        c.save();
        c.translate(cx + Math.cos(t) * (R - 102), cx - Math.sin(t) * (R - 102));
        c.rotate(-t + Math.PI / 2);
        c.fillStyle = '#2b3036';
        c.font = '700 54px "Segoe UI", Arial, sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(String(v), 0, 0);
        c.restore();
      }
    }
    // normal (dashed) and surface line
    c.strokeStyle = '#59616b';
    c.lineWidth = 3;
    c.setLineDash([26, 18]);
    c.beginPath(); c.moveTo(cx, cx - R + 130); c.lineTo(cx, cx + R - 130); c.stroke();
    c.setLineDash([]);
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(cx - R + 130, cx); c.lineTo(cx + R - 130, cx); c.stroke();
    c.beginPath(); c.arc(cx, cx, 8, 0, Math.PI * 2); c.fillStyle = '#59616b'; c.fill();
  });
}

function makeDisc() {
  const g = new THREE.Group();
  const rim = mesh(new THREE.CylinderGeometry(DR, DR, DISC_Y, 128), new THREE.MeshStandardMaterial({ color: 0xe9e9e4, roughness: 0.7 }));
  rim.position.y = DISC_Y / 2;
  g.add(rim);
  const top = mesh(new THREE.CircleGeometry(DR, 128), new THREE.MeshStandardMaterial({ map: discTexture(), roughness: 0.85 }), { cast: false });
  top.rotation.x = -Math.PI / 2;
  top.position.y = DISC_Y + 0.001;
  g.add(top);
  return g;
}

/* ---------- optical elements ---------- */
function makeMirror() {
  const g = new THREE.Group();
  const frame = new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.03, envMapIntensity: 1.3 });
  // BoxGeometry face order: +x, -x, +y, -y, +z, -z  → mirror surface faces -z (towards the light)
  const plate = mesh(new THREE.BoxGeometry(3.4, 0.62, 0.07), [frame, frame, frame, frame, frame, glass]);
  plate.position.set(0, DISC_Y + 0.31, 0.035);
  g.add(plate);
  [-1.3, 1.3].forEach(x => {
    const foot = mesh(new RoundedBoxGeometry(0.45, 0.14, 0.5, 2, 0.03), frame);
    foot.position.set(x, DISC_Y + 0.07, 0.25);
    g.add(foot);
  });
  return g;
}

const MAT_BLOCK = {
  acryl: new THREE.MeshPhysicalMaterial({ color: 0xf3fbff, roughness: 0.04, transmission: 0.96, thickness: 1.2, ior: 1.49, envMapIntensity: 1.2, transparent: true, opacity: 0.9, side: THREE.DoubleSide }),
  wasser: new THREE.MeshPhysicalMaterial({ color: 0xbfdcff, roughness: 0.02, transmission: 0.93, thickness: 1.2, ior: 1.33, envMapIntensity: 1.1, transparent: true, opacity: 0.88, side: THREE.DoubleSide })
};

function makeHalfCylinder(material) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, BLOCK_R, Math.PI, 2 * Math.PI, false);
  shape.lineTo(-BLOCK_R, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: BLOCK_H, bevelEnabled: false, curveSegments: 64 });
  geo.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(geo, MAT_BLOCK[material]);
  m.position.y = DISC_Y;
  m.castShadow = false;
  m.receiveShadow = false;
  const g = new THREE.Group();
  g.add(m);
  if (material === 'wasser') {
    // thin clear trough walls around the water
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), new THREE.LineBasicMaterial({ color: 0x8fb4da, transparent: true, opacity: 0.7 }));
    edges.position.y = DISC_Y;
    g.add(edges);
  }
  return g;
}

/* ---------- light box with slit ---------- */
function makeLightBox() {
  const g = new THREE.Group();
  const body = mesh(new RoundedBoxGeometry(0.95, 0.5, 0.62, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0x2f3439, roughness: 0.45 }));
  body.position.y = 0.25;
  g.add(body);
  const front = mesh(new THREE.BoxGeometry(0.02, 0.36, 0.48), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.6 }), { cast: false });
  front.position.set(0.48, 0.24, 0);
  g.add(front);
  const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.035, 0.26), new THREE.MeshBasicMaterial({ color: 0xff5040, toneMapped: false }));
  slit.position.set(0.492, 0.2, 0);
  slit.rotation.y = Math.PI / 2;
  g.add(slit);
  const vent = new THREE.MeshStandardMaterial({ color: 0x1c1f22, roughness: 0.7 });
  for (let k = -2; k <= 2; k++) {
    const v = mesh(new THREE.BoxGeometry(0.5, 0.01, 0.04), vent, { cast: false });
    v.position.set(-0.08, 0.505, k * 0.1);
    g.add(v);
  }
  // power cable trailing outwards
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.48, 0.12, 0), new THREE.Vector3(-0.9, 0.04, 0.1), new THREE.Vector3(-1.6, 0.03, -0.2), new THREE.Vector3(-2.6, 0.03, 0.1)
  ]);
  g.add(mesh(new THREE.TubeGeometry(curve, 40, 0.03, 8), new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.5 })));
  // invisible, generous grab handle
  const hit = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.9, 1.1), new THREE.MeshBasicMaterial({ visible: false }));
  hit.position.y = 0.3;
  g.add(hit);
  g.userData.body = body;
  return g;
}

/* ---------- beams ---------- */
// The core is opaque (strength = colour mixed towards the paper) so it also shows through the
// transmissive half-cylinder, which only refracts opaque objects.
const beamCore = new THREE.MeshBasicMaterial({ color: 0xff2a1a, toneMapped: false });
const PAPER = new THREE.Color(0xf4f4ef), RED = new THREE.Color(0xff2a1a);
const beamGlow = new THREE.MeshBasicMaterial({ color: 0xff5a40, transparent: true, depthWrite: false, toneMapped: false });
const unitPlane = new THREE.PlaneGeometry(1, 1);
unitPlane.rotateX(-Math.PI / 2);

function beamSegment(a, b, opacity, y) {
  const g = new THREE.Group();
  const len = a.distanceTo(b);
  const mid = a.clone().lerp(b, 0.5);
  const ang = Math.atan2(-(b.z - a.z), b.x - a.x);
  [[0.05, beamCore, 1], [0.2, beamGlow, 0.32]].forEach(([w, mat, k]) => {
    const m = new THREE.Mesh(unitPlane, mat.clone());
    if (mat === beamCore) m.material.color.copy(PAPER).lerp(RED, opacity);
    else m.material.opacity = opacity * k;
    m.scale.set(len, 1, w);
    m.position.set(mid.x, y, mid.z);
    m.rotation.y = ang;
    m.renderOrder = 5;
    g.add(m);
  });
  return g;
}

/* ---------- the view ---------- */
function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.3, 6.4, 6.3),
    target: new THREE.Vector3(0, 0, 0.25),
    fov: 34, minDistance: 4, maxDistance: 18, designAspect: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid

  scene.add(makeDisc());
  const box = makeLightBox();
  scene.add(box);
  bench.draggable(box, {
    planeY: 0.2,
    onDrag: p => flat.setFromPoint(p.x / DR, -p.z / DR),
    isEnabled: () => !flat.state.locked.includes('alpha'),
    onHover: on => box.userData.body.material.emissive.setHex(on ? 0x22324a : 0x000000)
  });

  let element = null, elementKey = '';
  let beams = new THREE.Group();
  scene.add(beams);
  const arcs = new THREE.Group();
  scene.add(arcs);
  const labA = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.05, 0), className: 'is-angle is-a' });
  const labB = bench.label(new THREE.Vector3(), { offset: new THREE.Vector3(0, 0.05, 0), className: 'is-angle is-b' });
  const hitDot = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24), new THREE.MeshBasicMaterial({ color: 0xff6a50, transparent: true, toneMapped: false }));
  hitDot.rotation.x = -Math.PI / 2;
  hitDot.position.y = BEAM_Y + 0.002;
  scene.add(hitDot);

  const arcMat = { a: new THREE.MeshBasicMaterial({ color: 0x1f5fd6, side: THREE.DoubleSide }), b: new THREE.MeshBasicMaterial({ color: 0x15803d, side: THREE.DoubleSide }) };

  function arc(r, t1, t2, mat) {
    let d = t2 - t1;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    const start = d >= 0 ? t1 : t1 + d;
    const geo = new THREE.RingGeometry(r - 0.025, r + 0.025, 48, 1, start, Math.abs(d));
    geo.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(geo, mat);
    m.position.y = BEAM_Y + 0.003;
    arcs.add(m);
    const mid = t1 + d / 2;
    return new THREE.Vector3(Math.cos(mid) * (r + 0.42), BEAM_Y + 0.05, -Math.sin(mid) * (r + 0.42));
  }

  function sync() {
    const st = flat.state, res = st.res;
    // element
    const key = st.setup === 'mirror' ? 'mirror' : 'block-' + st.material;
    if (key !== elementKey) {
      if (element) scene.remove(element);
      element = st.setup === 'mirror' ? makeMirror() : makeHalfCylinder(st.material);
      scene.add(element);
      elementKey = key;
    }
    // light box position: on the source side, facing the centre
    const S = res.S;
    box.position.set(S[0] * BOX_R, 0, -S[1] * BOX_R);
    box.rotation.y = Math.atan2(-S[1], -S[0]);
    // beams
    scene.remove(beams);
    beams = new THREE.Group();
    res.rays.forEach(r => {
      const o = r.I < 0.002 || (st.hideOut && !st.angles && r.kind === 'refl') || (st.hide && r.kind !== 'in') ? 0 : 0.18 + 0.82 * Math.sqrt(r.I);
      if (!o) return;
      const from = r.kind === 'in' ? [S[0] * (DR + 0.15) / DR, S[1] * (DR + 0.15) / DR] : r.from;
      beams.add(beamSegment(W(from), W(r.to), o, BEAM_Y + (r.kind === 'in' ? 0.002 : 0.001)));
    });
    scene.add(beams);
    // angle arcs + labels
    arcs.clear();
    labA.show(false); labB.show(false);
    if (st.angles) {
      const lotIn = Math.atan2(res.hs, 0), lotOut = Math.atan2(-res.hs, 0);
      const pa = arc(0.85, lotIn, Math.atan2(S[1], S[0]), arcMat.a);
      labA.text = `α = ${Math.round(res.alpha)}°`;
      setLabel(labA, pa);
      const refl = res.rays.find(r => r.kind === 'refl');
      const trans = res.rays.find(r => r.kind === 'trans');
      if (st.hide) {
        // result hidden until the prediction is made
      } else if (st.setup === 'mirror' || res.tir) {
        const pb = arc(1.25, lotIn, Math.atan2(refl.to[1], refl.to[0]), arcMat.b);
        labB.text = `α' = ${Math.round(res.alpha)}°`;
        setLabel(labB, pb);
      } else if (trans) {
        const pb = arc(0.85, lotOut, Math.atan2(trans.to[1], trans.to[0]), arcMat.b);
        labB.text = `β = ${Math.round(res.beta)}°`;
        setLabel(labB, pb);
      }
    }
  }
  const anchors = new WeakMap();
  function setLabel(lab, p) {
    let v = anchors.get(lab);
    if (!v) { v = new THREE.Vector3(); anchors.set(lab, v); }
    v.copy(p);
    lab.retarget(v);
    lab.show(true);
  }

  return { sync, bench };
}

/* ---------- composite sim ---------- */
window.Sims = window.Sims || {};
window.Sims.raybox3d = function (init) {
  const flat = window.Sims.raybox(init);
  let view = null, hint, resetBtn, schemTitle;
  return {
    get state() { return flat.state; },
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
    relabel(skipFlat) {
      if (!skipFlat) flat.relabel();
      hint.textContent = T(STR.view);
      resetBtn.textContent = '⟲ ' + T(STR.reset);
      schemTitle.textContent = T(STR.schem);
      if (view) view.sync();
    }
  };
};
