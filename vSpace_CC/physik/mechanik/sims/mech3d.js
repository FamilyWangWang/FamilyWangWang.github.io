/* Mechanik – shared 3D building blocks (ES module): materials, coil springs, 50 g hook weights and the
   spring balance (Federkraftmesser) whose scale is aligned with its red marker. Used by springs3d, lever3d, pulley3d. */
import { THREE, RoundedBoxGeometry, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N } = window.CC;

export function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
export const MAT = {
  dark: new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.5, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb8bec5, metalness: 0.9, roughness: 0.25 }),
  spring: new THREE.MeshStandardMaterial({ color: 0xc9ced4, metalness: 0.95, roughness: 0.2 }),
  springHard: new THREE.MeshStandardMaterial({ color: 0x8a6a3a, metalness: 0.8, roughness: 0.3 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc9a04a, metalness: 0.85, roughness: 0.3 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0xc8742a, roughness: 0.7 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x8a6440, roughness: 0.6 }),
  tube: new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, roughness: 0.05, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false })
};

/* ---------- spring / rubber band ---------- */
export function helixGeo(length, coils, radius, wire) {
  const pts = [];
  const n = coils * 24;
  pts.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(radius, -0.06, 0));
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = t * coils * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * radius, -0.06 - t * (length - 0.12), Math.sin(a) * radius));
  }
  pts.push(new THREE.Vector3(0, -length, 0));
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n + 4, wire, 6, false);
}

export function makeWeight() {
  const g = new THREE.Group();
  const body = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.24, 28), MAT.brass);
  body.position.y = -0.2;
  const neck = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.08, 8), MAT.steel);
  neck.position.y = -0.05;
  const hook = mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 16, Math.PI * 1.5), MAT.steel);
  hook.position.y = -0.005;
  const eye = mesh(new THREE.TorusGeometry(0.035, 0.01, 6, 14), MAT.steel);
  eye.position.y = -0.34;
  g.add(body, neck, hook, eye);
  return g;
}

/* ---------- spring balance ---------- */
export const RANGE_COLOR = { 1: 0xc0392b, 5: 0x2c6fbb, 10: 0x2e8b57 };
export function scaleTex(range) {
  return makeCanvasTexture(128, 640, (c, w, h) => {
    c.fillStyle = '#fbfaf5'; c.fillRect(0, 0, w, h);
    const top = 40, len = 520;
    const step = range === 1 ? 0.1 : range === 5 ? 0.5 : 1, minor = range === 1 ? 0.05 : range === 5 ? 0.1 : 0.2;
    c.fillStyle = '#1d1d1d';
    c.font = '700 30px "Segoe UI", Arial, sans-serif';
    for (let v = 0; v <= range + 1e-9; v += minor) {
      const y = top + (v / range) * len;
      const major = Math.abs(v / step - Math.round(v / step)) < 1e-6;
      c.fillRect(0, y - 1.5, major ? 46 : 24, 3);
      if (major && (range !== 1 || Math.round(v * 10) % 2 === 0)) c.fillText(I18N.num(Math.round(v * 10) / 10, range === 1 || range === 5 ? 1 : 0).replace(/[.,]0$/, ''), 52, y + 10);
    }
    c.font = '700 34px "Segoe UI", Arial, sans-serif';
    c.fillText('N', 60, h - 30);
  });
}
export function makeMeter() {
  const g = new THREE.Group();
  const LEN = 2.0;
  const cap = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.2, 24), MAT.dark);
  cap.position.y = -0.18;
  const ring = mesh(new THREE.TorusGeometry(0.07, 0.015, 8, 20), MAT.steel);
  ring.position.y = -0.02;
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, LEN, 32, 1, true), MAT.tube);
  tube.position.y = -0.28 - LEN / 2;
  tube.renderOrder = 5;
  const bottom = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 24), MAT.dark);
  bottom.position.y = -0.28 - LEN - 0.04;
  // scale sleeve: a flat strip in front of the inner spring
  // texture: zero mark 40 px below the top, full scale 520 px further down (of 640 px).
  // The full scale must span METER_TRAVEL (1.0 unit) and the zero must sit where the marker rests (y = −0.43).
  const stripH = 640 / 520, zeroOff = (40 / 520);
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.15, stripH), new THREE.MeshStandardMaterial({ roughness: 0.6 }));
  strip.position.set(0, -0.43 + zeroOff - stripH / 2, 0.1);
  // inner spring (top part, fixed) and moving indicator + pull rod
  const inner = new THREE.Mesh(helixGeo(0.4, 6, 0.06, 0.008), MAT.spring);
  inner.position.y = -0.3;
  const mover = new THREE.Group();
  const marker = mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.035, 24), new THREE.MeshStandardMaterial({ color: 0xd0331f, roughness: 0.4 }), { cast: false });
  const rod = mesh(new THREE.CylinderGeometry(0.018, 0.018, LEN, 8), MAT.steel);
  rod.position.y = -LEN / 2;
  const hook = mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 20, Math.PI * 1.5), MAT.steel);
  hook.position.y = -LEN - 0.05;
  hook.rotation.z = Math.PI * 0.75;
  mover.add(marker, rod, hook);
  mover.position.y = -0.28 - 0.15;   // marker at scale zero
  // invisible, wider grip so the thin balance is easy to hit with the mouse or a finger (only used for picking)
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.9, 12), new THREE.MeshBasicMaterial({ visible: false }));
  grip.position.y = -1.4;
  g.add(cap, ring, tube, bottom, strip, inner, mover, grip);
  g.userData = { cap, strip, mover, hookY: -0.43 - LEN - 0.1 };   // hook bottom relative to the top ring (unloaded)
  return g;
}


/** Show the scale for `range` (1 | 5 | 10 N) on a spring balance; cached per range and language. */
export function setMeterRange(meter, range) {
  const key = range + I18N.locale;
  if (meter.userData.rangeKey === key) return;
  meter.userData.strip.material.map = scaleTex(range);
  meter.userData.strip.material.needsUpdate = true;
  meter.userData.cap.material = new THREE.MeshStandardMaterial({ color: RANGE_COLOR[range], roughness: 0.4 });
  meter.userData.rangeKey = key;
}
/** Move the marker / pull rod of a spring balance by `ext` units (full scale = 1 unit). */
export function setMeterExt(meter, ext) { meter.userData.mover.position.y = -0.43 - ext; }
/** Length from the top ring to the bottom of the hook for an extension `ext` (units). */
export const meterReach = ext => 0.43 + 2.0 + 0.1 + ext;

/* ---------- light gate (Gabellichtschranke) ---------- */
/** An inverted U: two legs at z = ±width/2 (height `height`), a bridge on top, and a red light beam along z
    at y = beamY. userData.setBlocked(bool) brightens the beam and the LED while something interrupts it. */
export function makeGate(width = 1.0, height = 0.9, beamY = 0.6) {
  const g = new THREE.Group();
  const body = new THREE.MeshStandardMaterial({ color: 0x30353c, roughness: 0.45, metalness: 0.2 });
  [-1, 1].forEach(s => {
    const leg = mesh(new RoundedBoxGeometry(0.14, height, 0.12, 2, 0.03), body);
    leg.position.set(0, height / 2, s * width / 2);
    g.add(leg);
  });
  const bridge = mesh(new RoundedBoxGeometry(0.16, 0.14, width + 0.12, 2, 0.03), body);
  bridge.position.y = height;
  g.add(bridge);
  const ledMat = new THREE.MeshStandardMaterial({ color: 0x661111, emissive: 0x330000, roughness: 0.3 });
  const led = mesh(new THREE.SphereGeometry(0.035, 12, 8), ledMat, { cast: false });
  led.position.set(0.075, height - 0.04, width / 2);
  g.add(led);
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: 0.35, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, width - 0.12, 6), beamMat);
  beam.rotation.x = Math.PI / 2;
  beam.position.y = beamY;
  g.add(beam);
  let blocked = null;
  g.userData.setBlocked = b => {
    if (b === blocked) return;
    blocked = b;
    beamMat.opacity = b ? 0.08 : 0.35;
    ledMat.color.setHex(b ? 0xff3322 : 0x661111);
    ledMat.emissive.setHex(b ? 0xff2200 : 0x330000);
  };
  g.userData.setBlocked(false);
  return g;
}

/* ---------- electronic timer with two displays ---------- */
/** A timer box; userData.set(t, dt) shows t and Δt in seconds with `dec` decimals. */
export function makeTimer(dec = 3) {
  const g = new THREE.Group();
  const box = mesh(new RoundedBoxGeometry(2.0, 0.7, 1.0, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.5 }));
  box.position.y = 0.35;
  const tex = makeCanvasTexture(512, 256, () => {});
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 0.5), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  lcd.position.set(0, 0.36, 0.505);
  g.add(box, lcd);
  let shown = '';
  g.userData.set = (t, dt) => {
    const key = (t == null ? '-' : t.toFixed(dec)) + '|' + (dt == null ? '-' : dt.toFixed(dec)) + I18N.locale;
    if (key === shown) return;
    shown = key;
    const c = tex.image.getContext('2d'), w = 512, h = 256;
    c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#7dff6a';
    c.textBaseline = 'middle';
    [[t, 't', 70], [dt, 'Δt', 186]].forEach(([v, lab, y]) => {
      c.font = '700 54px "Segoe UI", Arial, sans-serif';
      c.textAlign = 'left';
      c.fillText(lab, 26, y);
      c.font = `700 ${dec > 3 ? 76 : 86}px "Consolas", "Courier New", monospace`;
      c.textAlign = 'right';
      c.fillText(I18N.num(v == null ? 0 : v, dec), w - 70, y + 4);
      c.font = '700 54px "Segoe UI", Arial, sans-serif';
      c.fillText('s', w - 24, y);
    });
    tex.needsUpdate = true;
  };
  g.userData.set(0, 0);
  return g;
}
