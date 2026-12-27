/* The heart, cut open – lesson Y-B02, built on mathe/idee/sims/kit3d.js (ES module).
   keys: ph position in the heartbeat 0…95 % (0–14 atria contract, 15–49 ventricles contract, 50–99 relaxed) · lauf beating
         · f beats per minute · sv stroke volume in mL (each ventricle); hide
   seen: 'p:vorhof' | 'p:kammer' | 'p:ruhe' (only while not beating), 'm:<f>:<sv>'
   Left and right are those of the body, so the right half is on the left of the picture. Timing simplified (the short
   moments with all valves closed are left out). Registers window.Sims.herz3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const teil = ph => (ph < 15 ? 'vorhof' : ph < 50 ? 'kammer' : 'ruhe');
const NAME = {
  vorhof: L3('Vorhöfe ziehen sich zusammen · Segelklappen offen · Taschenklappen zu', '心房收缩 · 房室瓣开 · 半月瓣关', 'atria contract · atrioventricular valves open · semilunar valves closed'),
  kammer: L3('Kammern ziehen sich zusammen · Segelklappen zu · Taschenklappen offen', '心室收缩 · 房室瓣关 · 半月瓣开', 'ventricles contract · atrioventricular valves closed · semilunar valves open'),
  ruhe: L3('Herzmuskel erschlafft, Blut strömt nach · Segelklappen offen · Taschenklappen zu', '心肌舒张，血液流入 · 房室瓣开 · 半月瓣关', 'heart muscle relaxes, blood flows in · atrioventricular valves open · semilunar valves closed')
};
const BLAU = 0x2f5fae, ROT = 0xc8302a;
let lauf = 0.6;
const glatt = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
/** filling of atrium and ventricle 0…1 */
function fuellung(p) {
  const kam = p < 15 ? 0.85 + 0.15 * glatt(p / 14) : p < 50 ? 1 - glatt((p - 15) / 33) : 0.85 * glatt((p - 50) / 45), vor = p < 15 ? 0.75 - 0.75 * glatt(p / 14) : p < 50 ? glatt((p - 15) / 34) : 1 - 0.25 * glatt((p - 50) / 30);
  return { kam, vor };
}
const E = (cx, cy, a, b, rot, w0, w1, n = 22) => { const o = []; for (let i = 0; i <= n; i++) { const w = w0 + (w1 - w0) * i / n, x = a * Math.cos(w), y = b * Math.sin(w); o.push(new THREE.Vector2(cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot))); } return o; };
/** outline of one half: ventricle, neck with the valve, atrium. seite −1 = right half of the body (left in the picture) */
function hohl(seite, p) {
  const { kam, vor } = fuellung(p), li = seite > 0, kx = li ? 0.115 : -0.135, a = (li ? 0.086 : 0.104) * (0.52 + 0.48 * kam), b = (li ? 0.185 : 0.165) * (0.8 + 0.2 * kam), ky = 0.54 - b, rot = li ? 0.12 : -0.1, vx = li ? 0.165 : -0.165, va = 0.088 * (0.72 + 0.28 * vor), vb = 0.074 * (0.72 + 0.28 * vor), vy = 0.6 + vb;
  return [...E(kx, ky, a, b, rot, Math.PI / 2 + 0.42, Math.PI * 2.5 - 0.42, 34), ...E(vx, vy, va, vb, 0, -Math.PI / 2 + 0.42, Math.PI * 1.5 - 0.42, 26)];
}
const aussen = p => { const q = 1 - 0.045 * (1 - fuellung(p).kam); return new THREE.SplineCurve([[0.03, 0.035], [0.17, 0.12], [0.295, 0.33], [0.305, 0.55], [0.3, 0.7], [0.2, 0.8], [0.02, 0.795], [-0.18, 0.8], [-0.295, 0.7], [-0.29, 0.52], [-0.245, 0.3], [-0.12, 0.11], [0.03, 0.035]].map(([x, y]) => new THREE.Vector2(x * q, 0.42 + (y - 0.42) * q))).getPoints(90); };
const Z = 0.09;
const BAHN = {
  r: new THREE.CatmullRomCurve3([V(-0.3, 1.02, 0.0), V(-0.24, 0.84, 0.03), V(-0.165, 0.68, 0.05), V(-0.15, 0.57, 0.05), V(-0.15, 0.36, 0.05), V(-0.09, 0.46, 0.08), V(-0.05, 0.62, 0.15), V(-0.02, 0.8, 0.15), V(0.1, 0.92, 0.08), V(0.3, 0.95, -0.02)]),
  l: new THREE.CatmullRomCurve3([V(0.46, 0.72, -0.02), V(0.32, 0.72, 0.02), V(0.165, 0.68, 0.05), V(0.14, 0.57, 0.05), V(0.12, 0.34, 0.05), V(0.085, 0.47, 0.08), V(0.05, 0.62, 0.12), V(0.0, 0.82, 0.08), V(-0.06, 1.0, 0.02), V(-0.02, 1.12, -0.04), V(0.12, 1.08, -0.08)])
};
const LAGE = { r: 0.44, l: 0.4 }; // place of the ventricle along the path
function build(s, k) {
  const g = new THREE.Group(); g.position.y = 0.02; k.dyn.add(g);
  const mesh = (geo, m) => { const o = new THREE.Mesh(geo, m); o.castShadow = !m.transparent; o.receiveShadow = true; g.add(o); return o; };
  k.cyl(0.4, 0.02, 0x59636b, 0, 0.01, 0, 56);
  const muskel = mesh(new THREE.BufferGeometry(), k.mat(0xa04a40, { roughness: 0.65 })), blut = { r: mesh(new THREE.BufferGeometry(), k.mat(BLAU, { roughness: 0.4 })), l: mesh(new THREE.BufferGeometry(), k.mat(ROT, { roughness: 0.4 })) };
  const rohr = (pts, r, c) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 50, r, 16), new THREE.MeshStandardMaterial({ color: c, transparent: true, opacity: 0.5, roughness: 0.35, depthWrite: false }));
  // vessels: vena cava, pulmonary artery, pulmonary vein, aorta
  rohr([V(-0.31, 1.08, -0.01), V(-0.25, 0.86, 0.0), V(-0.2, 0.74, 0.0)], 0.042, BLAU); rohr([V(-0.075, 0.5, 0.1), V(-0.05, 0.62, 0.145), V(-0.02, 0.8, 0.15), V(0.1, 0.92, 0.08), V(0.34, 0.96, -0.04)], 0.036, BLAU);
  rohr([V(0.5, 0.72, -0.03), V(0.32, 0.72, 0.0), V(0.23, 0.7, 0.0)], 0.036, ROT); rohr([V(0.075, 0.5, 0.09), V(0.05, 0.62, 0.115), V(0.0, 0.82, 0.08), V(-0.06, 1.0, 0.02), V(-0.02, 1.12, -0.04), V(0.13, 1.08, -0.09)], 0.04, ROT);
  // valves: two flaps each; a = atrium/ventricle, t = artery
  const fl = k.mat(0xf3e6c4, { side: THREE.DoubleSide, roughness: 0.5 }), flap = (x, y, z, w, d) => { const o = new THREE.Group(), m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.012, d), fl); m.position.x = w / 2; o.add(m); o.position.set(x, y, z); g.add(o); return o; };
  const segel = [-0.158, 0.15].map(x => [flap(x - 0.04, 0.572, Z, 0.041, 0.034), flap(x + 0.04, 0.572, Z, 0.041, 0.034)]), tasche = [[-0.05, 0.615, 0.182], [0.051, 0.615, 0.155]].map(([x, y, z]) => [flap(x - 0.036, y, z, 0.037, 0.024), flap(x + 0.036, y, z, 0.037, 0.024)]);
  const perl = { r: [], l: [] }; for (const h of ['r', 'l']) for (let i = 0; i < 7; i++) perl[h].push(mesh(new THREE.SphereGeometry(0.014, 14, 10), k.mat(h === 'r' ? 0x86a8e6 : 0xff8a7a, { emissive: h === 'r' ? 0x2f5fae : 0xc8302a, emissiveIntensity: 0.5 })));
  const ersetze = (o, geo) => { o.geometry.dispose(); o.geometry = geo; };
  const pose = p => {
    const sh = new THREE.Shape(aussen(p)), h = { r: hohl(-1, p), l: hohl(1, p) }; sh.holes = [new THREE.Path(h.r), new THREE.Path(h.l)];
    ersetze(muskel, new THREE.ExtrudeGeometry(sh, { depth: 0.2, bevelEnabled: false })); muskel.position.z = Z - 0.2;
    for (const x of ['r', 'l']) { ersetze(blut[x], new THREE.ExtrudeGeometry(new THREE.Shape(h[x]), { depth: 0.12, bevelEnabled: false })); blut[x].position.z = Z - 0.19; }
    const so = teil(p) !== 'kammer', st = !so;
    segel.forEach(([a, b]) => { a.rotation.z = so ? -1.25 : -0.12; b.rotation.z = Math.PI + (so ? 1.25 : 0.12); }); tasche.forEach(([a, b]) => { a.rotation.z = st ? 1.25 : 0.1; b.rotation.z = Math.PI - (st ? 1.25 : 0.1); });
    for (const x of ['r', 'l']) perl[x].forEach((o, i) => { const L = LAGE[x], pf = p >= 50 ? (p - 50) / 65 : p < 15 ? (p + 50) / 65 : 1, pe = p >= 15 && p < 50 ? glatt((p - 15) / 34) : 0, d = (i - 3) * 0.022; const u = p >= 15 && p < 50 ? L + (1 - L) * pe : L * pf; o.position.copy(BAHN[x].getPoint(Math.max(0, Math.min(1, u + d)))); o.position.z += 0.045; });
  };
  pose(s.lauf ? lauf * 100 : s.ph);
  {
    (s.lauf ? [[V(-0.18, 0.72, Z), L3('rechter Vorhof', '右心房', 'right atrium')], [V(0.2, 0.72, Z), L3('linker Vorhof', '左心房', 'left atrium')], [V(-0.16, 0.32, Z), L3('rechte Kammer', '右心室', 'right ventricle')], [V(0.15, 0.27, Z), L3('linke Kammer', '左心室', 'left ventricle')], [V(0.33, 0.98, -0.04), L3('zur Lunge', '通往肺', 'to the lungs')], [V(-0.04, 1.14, -0.02), L3('Aorta: in den Körper', '主动脉：通往全身', 'aorta: to the body')]] : [[V(0.2, 0.72, Z), L3('Vorhof', '心房', 'atrium')], [V(0.16, 0.26, Z), L3('Kammer', '心室', 'ventricle')], [V(-0.21, 0.55, Z), L3('Segelklappe', '房室瓣', 'atrioventricular valve')], [V(0.0, 0.62, 0.18), L3('Taschenklappe', '半月瓣', 'semilunar valve')], [V(0.33, 0.98, -0.04), L3('zur Lunge', '通往肺', 'to the lungs')], [V(-0.04, 1.14, -0.02), L3('Aorta: in den Körper', '主动脉：通往全身', 'aorta: to the body')]]).forEach(([p, t]) => k.label(p, T(t)));
  }
  return { pose };
}
function draw(s, g) {
  const b = '#2f5fae', r = '#c8302a', P = (pts, c) => g.path(pts, `stroke:${c};stroke-width:7;stroke-linejoin:round;stroke-linecap:round`), box = (x, y, w, h, t, f = 'var(--surface-2)') => { g.s.el('rect', { x, y, width: w, height: h, rx: 7, style: `fill:${f};stroke:var(--text);stroke-width:1.2` }); g.tx(x + w / 2, y + h / 2 + 3.5, t, 10, 'middle', 'var(--text)', 700); };
  { P([[96, 80], [62, 80], [62, 26], [96, 26]], b); P([[150, 26], [186, 26], [186, 80], [152, 80]], r); P([[152, 100], [186, 100], [186, 154], [150, 154]], r); P([[96, 154], [62, 154], [62, 100], [96, 100]], b); }
  box(92, 12, 62, 28, T(L3('Lunge', '肺', 'lungs'))); box(92, 140, 62, 28, T(L3('Körper', '身体', 'body'))); g.rect(92, 66, 31, 48, 'fill:#c9d6ee;stroke:var(--text);stroke-width:1.2'); g.rect(123, 66, 31, 48, 'fill:#f2cfca;stroke:var(--text);stroke-width:1.2'); g.tx(107, 88, T(L3('rechts', '右', 'right')), 8.5, 'middle', '#22303f'); g.tx(139, 88, T(L3('links', '左', 'left')), 8.5, 'middle', '#4a201c'); g.tx(123, 104, T(L3('Herz', '心脏', 'heart')), 9.5, 'middle', '#222', 700);
  const z = (y, t, size = 9, c = 'var(--text)', w = 500) => g.tx(206, y, t, size, 'start', c, w); g.dot(210, 26, r, 5); g.tx(220, 29, T(L3('viel Sauerstoff', '含氧多', 'rich in oxygen')), 9, 'start'); g.dot(210, 44, b, 5); g.tx(220, 47, T(L3('wenig Sauerstoff', '含氧少', 'low in oxygen')), 9, 'start');
  if (s.pumpe) { z(84, T(L3('durch jeden Kreislauf', '每个循环', 'through each circuit')), 9, 'var(--muted)'); z(108, nz(s.f * s.sv / 1000, 1) + ' L', 20, 'var(--text)', 700); z(122, T(L3('pro Minute', '每分钟', 'per minute')), 9, 'var(--muted)'); }
}
const modell = {
  cam: [V(0.12, 0.74, 1.75), V(0.04, 0.58, 0)], schem: L3('Der doppelte Blutkreislauf', '双循环', 'The double circulation'),
  init: { ph: 60, lauf: false, f: 70, sv: 70, pumpe: false },
  ctl: {
    lauf: { t: 'tog', label: L3('Herz schlägt', '心脏跳动', 'Heart is beating') },
    ph: { t: 'sl', min: 0, max: 95, step: 5, fmt: v => v + ' %', label: L3('Stelle im Herzschlag', '一次心跳中的位置', 'Position in the heartbeat'), vis: s => !s.lauf },
    f: { t: 'sl', min: 50, max: 200, step: 10, fmt: v => v + ' / min', label: L3('Herzschläge pro Minute', '每分钟心跳次数', 'Heartbeats per minute') },
    sv: { t: 'sl', min: 50, max: 120, step: 10, fmt: v => v + ' mL', label: L3('Blut pro Schlag', '每次心跳的血量', 'Blood per beat') }
  },
  see: s => (s.hide ? [] : [...(s.lauf ? [] : ['p:' + teil(s.ph)]), ...(s.pumpe ? [`m:${s.f}:${s.sv}`] : [])]),
  ro: s => (s.pumpe ? fill(L3('{f} × {v} mL = {m} L pro Minute', '{f} × {v} mL = 每分钟 {m} L', '{f} × {v} mL = {m} L per minute'), { f: s.f, v: s.sv, m: nz(s.f * s.sv / 1000, 2) }) : s.lauf ? T(L3('Halte das Herz an, um eine Stelle genau anzusehen', '让心脏停下来，仔细看某个时刻', 'Stop the heart to look closely at one moment')) : T(NAME[teil(s.ph)])),
  draw, build,
  frame(s, dt, o) { if (!s.lauf) return; lauf = (lauf + dt * s.f / 60) % 1; o.pose(Math.min(99.9, lauf * 100)); }
};
window.Sims = window.Sims || {};
window.Sims.herz3d = makeSim({ modell });
