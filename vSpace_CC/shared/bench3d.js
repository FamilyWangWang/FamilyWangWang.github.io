/* Physik-Labor – shared 3D lab bench (ES module).
   Creates renderer, camera, orbit controls, lighting, a lab table, click/hover picking,
   HTML labels pinned to 3D points, and a frame loop. Field-specific sims build on top of it. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export { THREE, RoundedBoxGeometry };

/* ---------- procedural textures ---------- */
function canvasTex(w, h, draw, { repeat = 1, srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  t.anisotropy = 8;
  return t;
}

/** Light beech worktop with long grain. */
export function woodTexture() {
  return canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#c9a57c'; g.fillRect(0, 0, w, h);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 420; i++) {
      const y = rnd() * h, a = 0.03 + rnd() * 0.07, lw = 0.6 + rnd() * 2.4;
      g.strokeStyle = rnd() > 0.5 ? `rgba(120,80,45,${a})` : `rgba(255,235,205,${a})`;
      g.lineWidth = lw;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * 0.006 + i) * 3 + (rnd() - 0.5) * 1.5);
      g.stroke();
    }
    // plank seams
    g.fillStyle = 'rgba(90,60,35,.25)';
    for (let k = 1; k < 4; k++) g.fillRect(0, (h / 4) * k - 1, w, 2);
  }, { repeat: 3 });
}

/** Soft radial glow sprite (used for lamp halos). */
export function glowTexture() {
  return canvasTex(128, 128, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(255,240,200,1)');
    r.addColorStop(0.25, 'rgba(255,210,120,.55)');
    r.addColorStop(1, 'rgba(255,190,80,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
}

export function makeCanvasTexture(w, h, draw) { return canvasTex(w, h, draw); }

/* ---------- small shared lab parts ---------- */
const CABLE_MATS = {};
/** A sagging lab cable (red / black / blue …) from a to b (THREE.Vector3), lying on the table where it can. */
export function labCable(a, b, color = 0xc0392b, { r = 0.012, lift = 0.08 } = {}) {
  const mat = CABLE_MATS[color] || (CABLE_MATS[color] = new THREE.MeshStandardMaterial({ color, roughness: 0.45 }));
  const m1 = a.clone().lerp(b, 0.33), m2 = a.clone().lerp(b, 0.67);
  m1.y = Math.max(r, Math.min(a.y, b.y) * 0.3); m2.y = m1.y;
  const up = new THREE.Vector3(0, lift, 0);
  const curve = new THREE.CatmullRomCurve3([a, a.clone().add(up), m1, m2, b.clone().add(up), b], false, 'centripetal');
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, r, 8, false), mat);
  m.castShadow = true;
  return m;
}
/** Front panel for a desk instrument: dark display window plus two sockets, to be placed on a box face (local +z). */
export function instrumentPanel(w, h, { display = 0x1c2a22 } = {}) {
  const g = new THREE.Group();
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.72, h * 0.42), new THREE.MeshStandardMaterial({ color: display, roughness: 0.25, metalness: 0.1, emissive: 0x0b2a14, emissiveIntensity: 0.6 }));
  scr.position.set(0, h * 0.12, 0);
  g.add(scr);
  [[-0.18, 0xc0392b], [0.18, 0x222222]].forEach(([x, c]) => {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.05, w * 0.05, 0.02, 16), new THREE.MeshStandardMaterial({ color: c, roughness: 0.4 }));
    s.rotation.x = Math.PI / 2; s.position.set(x * w, -h * 0.28, 0.008); g.add(s);
  });
  return g;
}

/* ---------- bench ---------- */
export function createBench(container, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = opts.exposure ?? 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'bench-canvas';
  container.append(renderer.domElement);

  const scene = new THREE.Scene();
  // Room colour: fixed if the sim asks for one (e.g. a dark room), otherwise the skin's --bench-bg.
  const skinBg = () => {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--bench-bg').trim();
    try { return new THREE.Color(v || 0xe4ddcc); } catch (e) { return new THREE.Color(0xe4ddcc); }
  };
  const bg = opts.background != null ? new THREE.Color(opts.background) : skinBg();
  scene.background = bg;
  scene.fog = new THREE.Fog(bg, 22, 46);
  if (opts.background == null) {
    window.addEventListener('cc-skin', () => { const c = skinBg(); bg.copy(c); scene.fog.color.copy(c); });
    // 'auto' follows the system setting
    if (window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { const c = skinBg(); bg.copy(c); scene.fog.color.copy(c); });
  }
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(opts.fov ?? 32, 1, 0.1, 120);
  camera.position.copy(opts.cameraPos ?? new THREE.Vector3(0, 9, 10));

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(opts.target ?? new THREE.Vector3(0, 0, 0));
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = opts.minDistance ?? 6;
  controls.maxDistance = opts.maxDistance ?? 24;
  controls.maxPolarAngle = opts.maxPolar ?? 1.22;
  controls.minPolarAngle = 0.15;
  controls.screenSpacePanning = false;
  controls.update();
  const home = { pos: camera.position.clone(), target: controls.target.clone() };

  // lights
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8170, 0.55));
  const sun = new THREE.DirectionalLight(0xffffff, 1.9);
  sun.position.set(6, 12, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -11; sc.right = 11; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 40;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 4;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.45);
  fill.position.set(-8, 6, -4);
  scene.add(fill);

  // table
  const tableMat = new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.62, metalness: 0 });
  const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), tableMat);
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);

  // labels layer
  const labelLayer = document.createElement('div');
  labelLayer.className = 'bench-labels';
  container.append(labelLayer);
  const labels = [];
  // label sizes are cached via ResizeObserver (no layout reads in the frame loop)
  const sizeObs = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(es => es.forEach(e => {
    const l = labels.find(x => x.el === e.target); if (l) { l.w = e.target.offsetWidth; l.h = e.target.offsetHeight; }
  })) : null;
  // fixed overlays (hint, reset button) that labels should not cover; measured on resize
  let obstacles = [], obstaclesDirty = true, obsTick = 0;
  const measureObstacles = () => {
    obstacles = [...container.querySelectorAll(':scope > .bench-hint, :scope > .bench-btn')]
      .filter(e => e.offsetParent && e.offsetWidth)
      .map(e => ({ x0: e.offsetLeft - 3, y0: e.offsetTop - 3, x1: e.offsetLeft + e.offsetWidth + 3, y1: e.offsetTop + e.offsetHeight + 3 }));
    obstaclesDirty = false;
  };
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { obstaclesDirty = true; }).observe(container);
  /* On phones the help line would cover much of the small view: it shows for a few seconds (again whenever its
     text changes, e.g. on a new step) and then folds into a small "?" button; a tap opens it again. */
  const phone = window.matchMedia ? window.matchMedia('(max-width: 560px)') : { matches: false };
  function setupHint(hint) {
    if (hint.dataset.fold) return;
    hint.dataset.fold = '1';
    hint.setAttribute('role', 'button'); hint.tabIndex = 0;
    let timer = 0;
    const fold = v => { hint.classList.toggle('is-folded', v && phone.matches); obstaclesDirty = true; };
    const open = () => { fold(false); clearTimeout(timer); timer = setTimeout(() => fold(true), 6000); };
    hint.addEventListener('click', () => { if (hint.classList.contains('is-folded')) open(); else { clearTimeout(timer); fold(true); } });
    hint.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hint.click(); } });
    let seen = hint.textContent;
    new MutationObserver(() => { if (hint.textContent !== seen) { seen = hint.textContent; open(); } }).observe(hint, { childList: true, characterData: true, subtree: true });
    if (phone.addEventListener) phone.addEventListener('change', () => (phone.matches ? open() : fold(false)));
    open();
  }
  const findHints = () => container.querySelectorAll(':scope > .bench-hint').forEach(setupHint);
  findHints(); setTimeout(findHints, 0);
  /* Place labels without overlaps: each label keeps its projected x (clamped into the view) and moves up or down
     as little as possible – with some preference for last frame's shift, so labels do not jump while orbiting. */
  const DY = [0]; for (let k = 4; k <= 140; k += 4) DY.push(-k, k);
  function placeLabels(list, w, h) {
    if (obstaclesDirty || ++obsTick % 30 === 0) { findHints(); measureObstacles(); }   // hint text can change with language / step
    const placed = obstacles.slice(), GAP = 2;
    const hits = r => placed.some(q => r.x0 < q.x1 + GAP && r.x1 + GAP > q.x0 && r.y0 < q.y1 + GAP && r.y1 + GAP > q.y0);
    list.sort((a, b) => (b.fixed - a.fixed) || (b.py - a.py));
    list.forEach(l => {
      const lw = l.w || l.el.offsetWidth, lh = l.h || l.el.offsetHeight; l.w = lw; l.h = lh;
      const x0 = Math.min(Math.max(l.px - lw / 2, 2), Math.max(2, w - lw - 2));
      let best = 0;
      if (!l.fixed) {
        const prev = l.dy || 0;
        const cands = DY.slice().sort((a, b) => (Math.abs(a) + 0.5 * Math.abs(a - prev)) - (Math.abs(b) + 0.5 * Math.abs(b - prev)));
        best = null;
        let fallback = null, least = Infinity;
        for (const dy of cands) {
          const y1 = l.py + dy, y0 = y1 - lh;
          if (y0 < 2 || y1 > h - 2) continue;
          const r = { x0, x1: x0 + lw, y0, y1 };
          if (!hits(r)) { best = dy; break; }
          const area = placed.reduce((s, q) => s + Math.max(0, Math.min(r.x1, q.x1) - Math.max(r.x0, q.x0)) * Math.max(0, Math.min(r.y1, q.y1) - Math.max(r.y0, q.y0)), 0);
          if (area < least) { least = area; fallback = dy; }
        }
        if (best === null) best = fallback ?? 0;   // no free place – least overlap inside the view
        l.dy = best;
      }
      placed.push({ x0, x1: x0 + lw, y0: l.py + best - lh, y1: l.py + best });
      l.el.style.transform = `translate(${x0}px, ${l.py + best - lh}px)`;
    });
  }

  // picking: clickable objects (onClick) and draggable objects (onDrag, moved on a horizontal plane)
  const pickables = new Map(); // object → { onClick?, onDrag?, onDragStart?, onDragEnd?, planeY?, planeNormal?, isEnabled?, onHover? }
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const dragPoint = new THREE.Vector3();
  const dragOffset = new THREE.Vector3();
  let down = null, hovered = null, drag = null;
  const setRay = ev => {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
  };
  const findPick = (ev) => {
    setRay(ev);
    const hits = ray.intersectObjects([...pickables.keys()], true);
    for (const h of hits) {
      let o = h.object, hidden = false;
      for (let q = o; q; q = q.parent) if (q.visible === false) { hidden = true; break; }
      if (hidden) continue;   // objects inside hidden groups cannot be picked
      while (o && !pickables.has(o)) o = o.parent;
      if (o) { const p = pickables.get(o); if (!p.isEnabled || p.isEnabled()) return { obj: o, p }; if (p.seeThrough) continue; return null; }
    }
    return null;
  };
  const el = renderer.domElement;
  // Capture phase so a drag start never reaches OrbitControls.
  el.addEventListener('pointerdown', ev => {
    down = { x: ev.clientX, y: ev.clientY };
    const hit = findPick(ev);
    if (hit && hit.p.onDrag) {
      drag = hit.p;
      if (drag.planeNormal) {
        // e.g. a vertical plane through the object, for pulling things up and down
        dragPlane.setFromNormalAndCoplanarPoint(drag.planeNormal, hit.obj.getWorldPosition(dragPoint));
      } else {
        dragPlane.normal.set(0, 1, 0);
        dragPlane.constant = -(drag.planeY || 0);
      }
      // keep the grab offset, so the object stays under the pointer instead of jumping
      dragOffset.set(0, 0, 0);
      if (ray.ray.intersectPlane(dragPlane, dragPoint)) {
        hit.obj.getWorldPosition(dragOffset).sub(dragPoint);
        if (!drag.planeNormal) dragOffset.y = 0;
      }
      el.setPointerCapture(ev.pointerId);
      el.style.cursor = 'grabbing';
      if (drag.onDragStart) drag.onDragStart(dragPoint.clone().add(dragOffset));   // start point, same frame as onDrag
      ev.stopImmediatePropagation();
      ev.preventDefault();
    }
  }, { capture: true });
  el.addEventListener('pointermove', ev => {
    if (!drag) return;
    setRay(ev);
    if (ray.ray.intersectPlane(dragPlane, dragPoint)) drag.onDrag(dragPoint.add(dragOffset));
    ev.stopImmediatePropagation();
  }, { capture: true });
  el.addEventListener('pointerup', ev => {
    if (!drag) return;
    if (drag.onDragEnd) drag.onDragEnd();
    drag = null; down = null;
    el.style.cursor = '';
    ev.stopImmediatePropagation();
  }, { capture: true });
  el.addEventListener('pointerup', ev => {
    if (!down) return;
    const moved = Math.hypot(ev.clientX - down.x, ev.clientY - down.y);
    down = null;
    if (moved > 6) return;
    const hit = findPick(ev);
    if (hit && hit.p.onClick) hit.p.onClick();
  });
  el.addEventListener('pointermove', ev => {
    if (ev.pointerType !== 'mouse' || drag) return;
    const hit = findPick(ev);
    const o = hit ? hit.obj : null;
    if (o !== hovered) {
      if (hovered && pickables.get(hovered)?.onHover) pickables.get(hovered).onHover(false);
      hovered = o;
      if (hovered && pickables.get(hovered).onHover) pickables.get(hovered).onHover(true);
      el.style.cursor = hovered ? (pickables.get(hovered).onDrag ? 'grab' : 'pointer') : '';
    }
  });
  el.addEventListener('pointerleave', () => {
    if (hovered && pickables.get(hovered)?.onHover) pickables.get(hovered).onHover(false);
    hovered = null; el.style.cursor = '';
  });

  // size
  // Narrow views move the camera back so the whole bench stays in frame.
  const designAspect = opts.designAspect ?? 1.6;
  const homeDir = home.pos.clone().sub(home.target);
  const homeDist = homeDir.length();
  homeDir.normalize();
  let fitFactor = 1;
  const resize = () => {
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const f = Math.max(1, designAspect / camera.aspect);
    if (Math.abs(f - fitFactor) > 0.01) {
      home.pos.copy(home.target).addScaledVector(homeDir, homeDist * f);
      const cur = camera.position.clone().sub(controls.target);
      camera.position.copy(controls.target).addScaledVector(cur, f / fitFactor);
      fitFactor = f;
      controls.maxDistance = (opts.maxDistance ?? 24) * f;
      controls.update();
    }
  };
  new ResizeObserver(resize).observe(container);
  resize();

  // loop
  const frameFns = [];
  const tmp = new THREE.Vector3();
  let last = performance.now();
  const frameLoop = () => {
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    frameFns.forEach(fn => fn(dt));
    controls.update();
    renderer.render(scene, camera);
    // pin labels
    const w = container.clientWidth, h = container.clientHeight;
    const shown = [];
    labels.forEach(l => {
      if (!l.visible || !l.el.textContent && !l.el.children.length) { l.el.style.display = 'none'; return; }
      (l.target.isObject3D ? l.target.getWorldPosition(tmp) : tmp.copy(l.target)).add(l.offset);
      tmp.project(camera);
      if (tmp.z > 1) { l.el.style.display = 'none'; return; }
      if (l.el.style.display) { l.el.style.display = ''; l.w = 0; }
      l.px = ((tmp.x + 1) / 2) * w; l.py = ((1 - tmp.y) / 2) * h;
      shown.push(l);
    });
    placeLabels(shown, w, h);
  };
  renderer.setAnimationLoop(frameLoop);

  return {
    THREE, scene, camera, renderer, controls, container, table,
    onFrame(fn) { frameFns.push(fn); },
    /** Testing aid: run one frame now (the loop is throttled while the page is hidden). */
    tick() { frameLoop(); },
    /** seeThrough: while disabled, clicks pass through to objects behind it (default: a disabled object blocks). */
    pickable(obj, onClick, { isEnabled, onHover, seeThrough = false } = {}) { pickables.set(obj, { onClick, isEnabled, onHover, seeThrough }); },
    /** Drag `obj` across the horizontal plane y = planeY (or, with planeNormal, across the plane with that normal
        through the object); onDrag receives the world point under the pointer plus the grab offset. */
    draggable(obj, { onDrag, onDragStart, onDragEnd, planeY = 0, planeNormal = null, isEnabled, onHover } = {}) {
      pickables.set(obj, { onDrag, onDragStart, onDragEnd, planeY, planeNormal, isEnabled, onHover });
    },
    unpick(obj) { pickables.delete(obj); },
    /** HTML label pinned above a 3D point. fixed: true keeps it exactly at its point (others move around it);
        by default labels shift up or down to avoid each other and the hint / reset overlays. */
    label(target, { offset = new THREE.Vector3(0, 0.6, 0), className = '', fixed = false } = {}) {
      const node = document.createElement('div');
      node.className = 'bench-label ' + className;
      labelLayer.append(node);
      const l = { el: node, target, offset, visible: true, fixed: fixed || /is-spot/.test(className), w: 0, h: 0, dy: 0 };
      labels.push(l);
      if (sizeObs) sizeObs.observe(node);
      return {
        el: node,
        set text(s) { if (node.textContent !== s) { node.textContent = s; l.w = 0; } },
        set html(s) { if (node.innerHTML !== s) { node.innerHTML = s; l.w = 0; } },
        show(v) { l.visible = v; },
        retarget(t) { l.target = t; },
        remove() { if (sizeObs) sizeObs.unobserve(node); node.remove(); labels.splice(labels.indexOf(l), 1); }
      };
    },
    resetView() {
      camera.position.copy(home.pos);
      controls.target.copy(home.target);
      controls.update();
    }
  };
}
