/* Schwingungen & Wellen – 3D sound sources and hearing test (ES module). One setup per mode, all at the centre of
   the bench; only the current one is shown.
   ruler: a wooden block with a steel ruler held by a clamp; click the ruler to pluck it (overhang: slider).
          1 cm = 0.1 scene units. Above 12 Hz the vibration is drawn blurred (random phase per frame).
   drum : a drum with rice grains; click the drum to hit it; rice heights 1 mm = 0.02 units (exaggerated).
   jar  : bell jar on a pump plate with an electric bell; click the bell to switch it on/off, the pump to start/stop it;
          a pressure gauge and a sound level meter show p and L.
   ear  : an audiometer with headphones on a head; click the two knobs to step the frequency and the level; a lamp
          shows "heard". Physics, controls and 2D views from sims/sources.js. Registers window.Sims.sources3d(init). */
import { THREE, RoundedBoxGeometry, createBench, makeCanvasTexture } from '../../../shared/bench3d.js';

const { I18N, el } = window.CC;
const T = I18N.t;

const STR = {
  ruler: { de: 'Lineal anklicken: anzupfen · sonst ziehen: drehen', zh: '点击钢尺：拨动 · 拖动其他地方：旋转视角', en: 'Click the ruler: pluck · drag elsewhere: rotate' },
  drum:  { de: 'Trommel anklicken: schlagen · sonst ziehen: drehen', zh: '点击鼓：敲击 · 拖动其他地方：旋转视角', en: 'Click the drum: hit · drag elsewhere: rotate' },
  jar:   { de: 'Klingel anklicken: ein/aus · Pumpe anklicken: ein/aus · sonst ziehen: drehen', zh: '点击电铃：开/关 · 点击抽气机：开/关 · 拖动其他地方：旋转视角', en: 'Click the bell: on/off · click the pump: on/off · drag elsewhere: rotate' },
  ear:   { de: 'Knöpfe anklicken: Frequenz / Pegel weiterschalten · sonst ziehen: drehen', zh: '点击旋钮：切换频率 / 声级 · 拖动其他地方：旋转视角', en: 'Click the knobs: next frequency / level · drag elsewhere: rotate' },
  reset: { de: 'Ansicht zurücksetzen', zh: '恢复视角', en: 'Reset view' },
  schem: { de: 'Ansicht von der Seite', zh: '侧视图', en: 'Side view' },
  schemE:{ de: 'Hörbereich (Audiogramm)', zh: '听觉范围（听力图）', en: 'Hearing range (audiogram)' },
  pump:  { de: 'Vakuumpumpe', zh: '抽气机', en: 'Vacuum pump' },
  meter: { de: 'Schallpegelmesser', zh: '声级计', en: 'Sound level meter' },
  freq:  { de: 'Frequenz', zh: '频率', en: 'Frequency' },
  level: { de: 'Pegel', zh: '声级', en: 'Level' },
  heard: { de: 'gehört', zh: '听到了', en: 'heard' },
  notH:  { de: 'nicht gehört', zh: '没听到', en: 'not heard' }
};

function mesh(geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
const M = {
  dark:  new THREE.MeshStandardMaterial({ color: 0x2b2f34, roughness: 0.45, metalness: 0.2 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc4cad1, metalness: 0.9, roughness: 0.22 }),
  wood:  new THREE.MeshStandardMaterial({ color: 0xa8784a, roughness: 0.7 }),
  rul:   new THREE.MeshStandardMaterial({ color: 0xdfe3e8, metalness: 0.45, roughness: 0.35 }),
  red:   new THREE.MeshStandardMaterial({ color: 0xb03a2e, roughness: 0.5 }),
  skin:  new THREE.MeshStandardMaterial({ color: 0xcdb98e, roughness: 0.8 }),
  rice:  new THREE.MeshStandardMaterial({ color: 0xfbf8ee, roughness: 0.6 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd4a63c, metalness: 0.85, roughness: 0.3 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0xdcefff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0, side: THREE.DoubleSide, depthWrite: false }),
  case:  new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.5 }),
  hand:  new THREE.MeshStandardMaterial({ color: 0xe2b393, roughness: 0.7 }),
  head:  new THREE.MeshStandardMaterial({ color: 0xd8d2c8, roughness: 0.6 })
};
const fmtF = f => f >= 1000 ? `${I18N.num(f / 1000, f % 1000 ? 1 : 0)} kHz` : `${I18N.num(f, 0)} Hz`;

function screen(w, h, pw, ph) {
  const tex = makeCanvasTexture(w, h, () => {});
  const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  let shown = '';
  return {
    mesh: m,
    draw(key, fn) { if (key === shown) return; shown = key; const c = tex.image.getContext('2d'); fn(c, w, h); tex.needsUpdate = true; }
  };
}

function createView(container, flat) {
  const bench = createBench(container, {
    cameraPos: new THREE.Vector3(0.3, 2.9, 5.6), target: new THREE.Vector3(0, 0.75, 0),
    fov: 34, minDistance: 2.5, maxDistance: 14, designAspect: 1.6, maxPolar: 1.45
  });
  const { scene } = bench;
  window.__bench = bench; // debugging aid
  const locked = k => flat.state.locked.includes(k);
  const G = { ruler: new THREE.Group(), drum: new THREE.Group(), jar: new THREE.Group(), ear: new THREE.Group() };
  Object.values(G).forEach(g => scene.add(g));
  G.drum.scale.setScalar(1.5);

  /* ---------- ruler ---------- */
  const block = mesh(new RoundedBoxGeometry(2.0, 0.9, 1.3, 2, 0.03), M.wood); block.position.set(-1.2, 0.45, 0);
  const clampBody = mesh(new RoundedBoxGeometry(0.3, 0.16, 0.5, 2, 0.02), M.dark); clampBody.position.set(-0.45, 0.98, 0);
  const screwR = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 10), M.steel); screwR.position.set(-0.45, 1.2, 0);
  const SEG = 60, RW = 0.3, RT = 0.012;
  const rulerGeo = new THREE.BoxGeometry(1, RT, RW, SEG, 1, 1);
  rulerGeo.translate(0.5, 0, 0);
  const rulerBase = rulerGeo.attributes.position.array.slice();
  const ruler = mesh(rulerGeo, M.rul);
  ruler.position.set(-0.2, 0.9 + RT / 2, 0);
  const rulerBack = mesh(new THREE.BoxGeometry(0.9, RT, RW), M.rul); rulerBack.position.set(-0.65, 0.9 + RT / 2, 0);
  const rgrip = new THREE.Mesh(new THREE.BoxGeometry(1, 0.35, 0.5), new THREE.MeshBasicMaterial({ visible: false }));
  rgrip.geometry.translate(0.5, 0, 0);
  ruler.add(rgrip);
  G.ruler.add(block, clampBody, screwR, ruler, rulerBack);
  bench.pickable(ruler, () => flat.pluck(), { isEnabled: () => flat.state.mode === 'ruler' && !locked('pluck') });
  const rulerLab = bench.label(ruler, { offset: new THREE.Vector3(0.9, 0.45, 0) });

  /* ---------- drum ---------- */
  const DR = 0.8, DH = 0.55;
  const shell = mesh(new THREE.CylinderGeometry(DR, DR, DH, 48, 1, true), M.red); shell.position.y = DH / 2;
  const skin = mesh(new THREE.CircleGeometry(DR, 48), M.skin); skin.rotation.x = -Math.PI / 2; skin.position.y = DH;
  const rim = mesh(new THREE.TorusGeometry(DR, 0.03, 8, 48), M.steel); rim.rotation.x = Math.PI / 2; rim.position.y = DH;
  const rim2 = rim.clone(); rim2.position.y = 0.03;
  G.drum.add(shell, skin, rim, rim2);
  const riceMesh = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.018, 0.04, 2, 6), M.rice, flat.rice.length);
  riceMesh.castShadow = true;
  G.drum.add(riceMesh);
  const riceXZ = flat.rice.map((g, i) => { const a = i * 2.399, r = DR * 0.82 * Math.sqrt((i + 0.5) / flat.rice.length); return [Math.cos(a) * r, Math.sin(a) * r, a]; });
  const handG = new THREE.Group();
  const palm = mesh(new RoundedBoxGeometry(0.42, 0.08, 0.5, 2, 0.04), M.hand); handG.add(palm);
  for (let i = 0; i < 4; i++) { const fg = mesh(new THREE.CapsuleGeometry(0.035, 0.22, 3, 8), M.hand); fg.rotation.x = Math.PI / 2; fg.position.set(-0.15 + i * 0.1, 0, -0.38); handG.add(fg); }
  const thumb = mesh(new THREE.CapsuleGeometry(0.04, 0.16, 3, 8), M.hand); thumb.rotation.set(Math.PI / 2, 0, 0.9); thumb.position.set(0.26, 0, -0.1); handG.add(thumb);
  handG.position.set(0.3, DH + 0.05, 0.25);
  G.drum.add(handG);
  const dgrip = new THREE.Mesh(new THREE.CylinderGeometry(DR, DR, DH + 0.1, 16), new THREE.MeshBasicMaterial({ visible: false })); dgrip.position.y = DH / 2;
  G.drum.add(dgrip);
  bench.pickable(dgrip, () => flat.hit(), { isEnabled: () => flat.state.mode === 'drum' && !locked('hit') });
  const drumLab = bench.label(skin, { offset: new THREE.Vector3(0, 0.75, 0) });

  /* ---------- jar ---------- */
  const plate = mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.06, 48), M.dark); plate.position.set(-0.6, 0.33, 0);
  const pedestal = mesh(new RoundedBoxGeometry(1.9, 0.3, 1.3, 2, 0.04), M.case); pedestal.position.set(-0.6, 0.15, 0);
  const dome = new THREE.Group();
  const cyl = mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.9, 48, 1, true), M.glass, { cast: false }); cyl.position.y = 0.45;
  const cap = mesh(new THREE.SphereGeometry(0.7, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.glass, { cast: false }); cap.position.y = 0.9;
  const knob = mesh(new THREE.SphereGeometry(0.08, 16, 12), M.glass); knob.position.y = 1.62;
  dome.add(cyl, cap, knob); dome.position.set(-0.6, 0.36, 0);
  const bellPost = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 10), M.steel); bellPost.position.set(-0.6, 0.63, 0);
  const bell = mesh(new THREE.SphereGeometry(0.26, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.brass); bell.position.set(-0.6, 0.9, 0); bell.scale.y = 0.8;
  const coil = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 16), new THREE.MeshStandardMaterial({ color: 0xb5651d, roughness: 0.5 })); coil.position.set(-0.25, 0.5, 0);
  const hammerArm = new THREE.Group(); hammerArm.position.set(-0.25, 0.62, 0);
  const harm = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.36, 8), M.steel); harm.position.y = 0.18;
  const hball = mesh(new THREE.SphereGeometry(0.045, 14, 10), M.dark); hball.position.y = 0.36;
  hammerArm.add(harm, hball);
  const bgrip = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8), new THREE.MeshBasicMaterial({ visible: false })); bgrip.position.set(-0.5, 0.85, 0);
  G.jar.add(plate, pedestal, dome, bellPost, bell, coil, hammerArm, bgrip);
  bench.pickable(bgrip, () => flat.setRing(!flat.state.ring), { isEnabled: () => flat.state.mode === 'jar' && !locked('ring') });
  const pump = new THREE.Group();
  const pbox = mesh(new RoundedBoxGeometry(0.9, 0.6, 0.7, 3, 0.06), new THREE.MeshStandardMaterial({ color: 0x2f6db5, roughness: 0.45 })); pbox.position.y = 0.3;
  const motor = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.5, 20), M.dark); motor.rotation.z = Math.PI / 2; motor.position.set(0, 0.62, 0);
  const lamp = mesh(new THREE.SphereGeometry(0.05, 12, 10), new THREE.MeshStandardMaterial({ color: 0x334433, emissive: 0x000000 })); lamp.position.set(0.3, 0.45, 0.36);
  pump.add(pbox, motor, lamp); pump.position.set(1.4, 0, -0.1);
  const hose = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.35, 0.2, 0), new THREE.Vector3(0.6, 0.12, 0.2), new THREE.Vector3(1.0, 0.15, 0.1), new THREE.Vector3(1.05, 0.3, -0.1)]), 30, 0.035, 8), M.dark);
  const gauge = screen(256, 256, 0.42, 0.42);
  const gaugeBody = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 32), M.dark); gaugeBody.rotation.x = Math.PI / 2;
  const gaugeG = new THREE.Group(); gauge.mesh.position.z = 0.032; gaugeG.add(gaugeBody, gauge.mesh); gaugeG.position.set(0.62, 0.98, -0.35); gaugeG.rotation.y = -0.15;
  const gPost = mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.75, 8), M.steel); gPost.position.set(0.62, 0.375, -0.38);
  const meter = screen(320, 160, 0.5, 0.25);
  const meterBody = mesh(new RoundedBoxGeometry(0.6, 0.36, 0.14, 2, 0.03), M.dark);
  const meterMic = mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.3, 12), M.steel); meterMic.position.set(0, 0.3, 0);
  const meterG = new THREE.Group(); meter.mesh.position.z = 0.072; meterG.add(meterBody, meter.mesh, meterMic); meterG.position.set(0.55, 0.22, 0.85); meterG.rotation.set(-0.5, -0.4, 0);
  G.jar.add(pump, hose, gaugeG, gPost, meterG);
  bench.pickable(pump, () => flat.togglePump(), { isEnabled: () => flat.state.mode === 'jar' && !locked('pump') });
  const pumpLab = bench.label(pump, { offset: new THREE.Vector3(0, 0.95, 0) });
  const meterLab = bench.label(meterG, { offset: new THREE.Vector3(0, 0.62, 0) });

  /* ---------- ear ---------- */
  const audio = new THREE.Group();
  const abox = mesh(new RoundedBoxGeometry(1.5, 0.5, 0.9, 3, 0.06), M.case); abox.position.y = 0.25;
  const ascreen = screen(512, 256, 0.9, 0.45); ascreen.mesh.rotation.x = -0.3; ascreen.mesh.position.set(-0.22, 0.64, 0.02);
  const sframe = mesh(new RoundedBoxGeometry(0.98, 0.52, 0.06, 2, 0.02), M.dark); sframe.rotation.x = -0.3; sframe.position.set(-0.22, 0.63, -0.02);
  const knobF = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.08, 24), M.dark); knobF.position.set(0.45, 0.54, 0.22);
  const knobL = mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.08, 24), M.dark); knobL.position.set(0.66, 0.54, 0.22);
  const lampE = mesh(new THREE.SphereGeometry(0.06, 14, 10), new THREE.MeshStandardMaterial({ color: 0x444444, emissive: 0x000000 })); lampE.position.set(0.55, 0.52, -0.2);
  audio.add(abox, sframe, ascreen.mesh, knobF, knobL, lampE);
  audio.position.set(-0.75, 0, 0.45); audio.scale.setScalar(1.35);
  const head = new THREE.Group();
  const skull = mesh(new THREE.SphereGeometry(0.33, 32, 24), M.head); skull.scale.set(0.9, 1.1, 1); skull.position.y = 1.05;
  const neck = mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.35, 16), M.head); neck.position.y = 0.6;
  const stand = mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.45, 24), M.dark); stand.position.y = 0.22;
  const band = mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 32, Math.PI), M.dark); band.position.y = 1.12;
  const cupL = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 24), M.dark); cupL.rotation.z = Math.PI / 2; cupL.position.set(-0.34, 1.05, 0);
  const cupR = cupL.clone(); cupR.position.x = 0.34;
  head.add(skull, neck, stand, band, cupL, cupR);
  head.position.set(1.1, 0, -0.1);
  const cable = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.75, 1.0, -0.1), new THREE.Vector3(0.55, 0.5, 0.1), new THREE.Vector3(0.3, 0.05, 0.4), new THREE.Vector3(0.18, 0.3, 0.45)]), 30, 0.015, 6), M.dark);
  G.ear.add(audio, head, cable);
  bench.pickable(knobF, () => { const F = flat.FREQS, i = F.indexOf(flat.FREQS[flat.state.fi]); flat.setF(F[(i + 1) % F.length]); }, { isEnabled: () => flat.state.mode === 'ear' && !locked('f') });
  bench.pickable(knobL, () => flat.setLevel((flat.state.L + 10) % 130), { isEnabled: () => flat.state.mode === 'ear' && !locked('L') });
  const headLab = bench.label(skull, { offset: new THREE.Vector3(0, 0.55, 0) });

  const dummy = new THREE.Object3D();
  const shape = u => u * u * (3 - u) / 2;
  bench.onFrame(() => {
    const st = flat.state, m = st.mode, r = st.res || {};
    Object.keys(G).forEach(k => { G[k].visible = k === m; });
    if (m === 'ruler') {
      const L = st.l * 0.1;
      const A = 0.35 * st.env;
      const ph = r.f > 12 ? Math.cos(Math.random() * Math.PI * 2) : Math.cos(2 * Math.PI * r.f * st.t);
      const pos = rulerGeo.attributes.position.array;
      for (let i = 0; i < pos.length; i += 3) {
        const u = rulerBase[i];
        pos[i] = u * L;
        pos[i + 1] = rulerBase[i + 1] + A * shape(u) * ph;
      }
      rulerGeo.attributes.position.needsUpdate = true;
      rulerGeo.computeVertexNormals();
      rgrip.scale.x = L;
    }
    if (m === 'drum') {
      skin.position.y = DH + 0.01 * st.s * st.env * Math.sin(st.t * 2 * Math.PI * 9);
      flat.rice.forEach((g, i) => {
        const [x, z, a] = riceXZ[i];
        dummy.position.set(x, DH + 0.02 + g.h * 1000 * 0.02, z);
        dummy.rotation.set(Math.PI / 2, a + g.h * 200, 0);
        dummy.updateMatrix();
        riceMesh.setMatrixAt(i, dummy.matrix);
      });
      riceMesh.instanceMatrix.needsUpdate = true;
      handG.visible = st.hand;
    }
    if (m === 'jar') {
      hammerArm.rotation.z = st.ring ? 0.25 + 0.12 * Math.sin(st.t * 2 * Math.PI * 12) : 0.12;
      motor.rotation.x = st.pump ? motor.rotation.x + 0.6 : motor.rotation.x;
      lamp.material.emissive.setHex(st.pump ? 0x22dd44 : 0x000000);
      M.glass.opacity = 0.14 + 0.1 * st.p / 1000;
      drawJar(st, r);
    }
    if (m === 'ear') {
      lampE.material.emissive.setHex(r.heard ? 0x22dd44 : 0x000000);
      lampE.material.color.setHex(r.heard ? 0x22dd44 : 0x444444);
      drawEar(st, r);
    }
  });

  function drawJar(st, r) {
    const pk = st.p < 10 ? st.p.toFixed(1) : Math.round(st.p);
    gauge.draw('g' + pk, (c, w, h) => {
      c.fillStyle = '#f7f5ef'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#222'; c.lineWidth = 3; c.stroke();
      c.fillStyle = '#222'; c.font = '700 26px "Segoe UI", Arial'; c.textAlign = 'center';
      const ang = v => Math.PI * 0.75 + Math.PI * 1.5 * v / 1000;
      for (let v = 0; v <= 1000; v += 250) { const a = ang(v); c.fillText(String(v), w / 2 + Math.cos(a) * 82, h / 2 + Math.sin(a) * 82 + 9); }
      c.font = '600 22px "Segoe UI", Arial'; c.fillText('mbar', w / 2, h / 2 + 60);
      const a = ang(st.p); c.strokeStyle = '#c0392b'; c.lineWidth = 6; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + Math.cos(a) * 100, h / 2 + Math.sin(a) * 100); c.stroke();
    });
    const Ld = Math.round(r.Ldb);
    meter.draw('m' + Ld + I18N.locale, (c, w, h) => {
      c.fillStyle = '#1d2a1a'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#7dff6a'; c.textAlign = 'right'; c.textBaseline = 'middle';
      c.font = '700 96px "Consolas", monospace'; c.fillText(String(Ld), 230, 86);
      c.textAlign = 'left'; c.font = '700 44px "Segoe UI", Arial'; c.fillText('dB', 240, 96);
    });
  }
  function drawEar(st, r) {
    const key = `${st.fi}|${st.L}|${st.age}|${r.heard}|${I18N.locale}`;
    ascreen.draw(key, (c, w, h) => {
      c.fillStyle = '#10202a'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#9fe3ff'; c.textBaseline = 'middle'; c.textAlign = 'left';
      c.font = '600 34px "Segoe UI", Arial'; c.fillText(T(STR.freq), 24, 46); c.fillText(T(STR.level), 24, 116);
      c.textAlign = 'right'; c.font = '700 54px "Consolas", monospace';
      c.fillText(fmtF(r.f), w - 24, 46); c.fillText(`${st.L} dB`, w - 24, 116);
      c.textAlign = 'center'; c.font = '700 44px "Segoe UI", Arial'; c.fillStyle = r.heard ? '#5dff7a' : '#ff7a6a';
      c.fillText(T(r.heard ? STR.heard : STR.notH), w / 2, 204);
    });
  }

  function sync() {
    const st = flat.state, r = st.res || {};
    rulerLab.text = `${I18N.num(st.l, 0)} cm · ${I18N.num(r.f || 0, 0)} Hz`;
    rulerLab.show(st.mode === 'ruler');
    drumLab.text = r.Ldb == null ? '—' : `${I18N.num(r.Ldb, 0)} dB`;
    drumLab.show(st.mode === 'drum' && r.Ldb != null);
    pumpLab.text = T(STR.pump); pumpLab.show(st.mode === 'jar');
    meterLab.text = T(STR.meter); meterLab.show(st.mode === 'jar');
    headLab.text = `${st.age} ${I18N.t({ de: 'Jahre', zh: '岁', en: 'years' })}`; headLab.show(st.mode === 'ear');
    if (st.mode === 'jar') drawJar(st, r);
    if (st.mode === 'ear') drawEar(st, r);
  }
  return { sync, bench };
}

window.Sims = window.Sims || {};
window.Sims.sources3d = function (init) {
  const flat = window.Sims.sources(init);
  let view = null, hint, resetBtn, schemTitle;
  const labels = () => {
    const m = flat.state.mode;
    hint.textContent = T(STR[m]);
    schemTitle.textContent = T(m === 'ear' ? STR.schemE : STR.schem);
  };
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
