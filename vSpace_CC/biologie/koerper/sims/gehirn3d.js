/* Brain – lesson Y-C11, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'felder' (which area works?) | 'kreuz' (left half moves the right hand) | 'streifen' (map of the body on the motor strip)
   felder:   tat '' | 'sehen' | 'hoeren' | 'sprechen' | 'bewegen' | 'planen' | 'balance'      seen 't:<tat>'
   kreuz:    seite '' | 'l' | 'r' = half of the brain that is stimulated                      seen 'k:<seite>'
   streifen: pos 0…10 cm along the strip from the top; body part by STREIFEN                  seen 'p:<pos>' and 's:<part>'
   Registers window.Sims.gehirn3d(init). Base frame of the brain: forward +z, up +y, the person's left +x. */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x; let uhr = 0;
export const STREIFEN = [['bein', 0, 2], ['rumpf', 2, 2.5], ['arm', 2.5, 4], ['hand', 4, 7], ['gesicht', 7, 9], ['zunge', 9, 10.5]];
export const teilBei = p => STREIFEN.find(r => p >= r[1] - 1e-9 && p < r[2] - 1e-9)[0];
const KT = { bein: L3('Bein und Fuß', '腿和脚', 'leg and foot'), rumpf: L3('Rumpf', '躯干', 'trunk'), arm: L3('Arm', '手臂', 'arm'), hand: L3('Hand', '手', 'hand'), gesicht: L3('Gesicht', '脸', 'face'), zunge: L3('Zunge', '舌头', 'tongue') };
const KC = { bein: COL.blue, rumpf: COL.grey, arm: COL.green, hand: COL.red, gesicht: COL.gold, zunge: COL.violet };
const TAT = {
  sehen: [L3('Lesen', '阅读', 'reading'), L3('Sehzentrum', '视觉中枢', 'visual centre'), 0x2f6fae], hoeren: [L3('Musik hören', '听音乐', 'listening'), L3('Hörzentrum', '听觉中枢', 'auditory centre'), 0x2e8a6e],
  sprechen: [L3('Sprechen', '说话', 'speaking'), L3('Sprachzentrum', '语言中枢', 'speech centre'), 0x7a4fa3], bewegen: [L3('Winken', '挥手', 'waving'), L3('Bewegungszentrum', '运动中枢', 'motor centre'), 0xc44832],
  planen: [L3('Planen', '做计划', 'planning'), L3('Stirnhirn', '额叶', 'frontal lobe'), 0xb8862b], balance: [L3('Balancieren', '保持平衡', 'balancing'), L3('Kleinhirn', '小脑', 'cerebellum'), 0xd9772a]
};
const ORT = { sehen: V(0.1, 0.16, -0.46), hoeren: V(0.34, -0.12, 0), sprechen: V(0.3, 0.06, 0.2), bewegen: V(0.18, 0.34, 0.06), planen: V(0.12, 0.2, 0.42), balance: V(0.12, -0.3, -0.36) };
const A = 0.31, B = 0.33, C = 0.44;
function feld(x, y, z, links) {
  if (z < -0.74) return 'sehen'; if (z > 0.52 && y > -0.35) return 'planen';
  if (links && z > 0.27 && z < 0.52 && y > -0.12 && y < 0.3 && x > 0.5) return 'sprechen';
  if (z > 0.03 && z < 0.21 && y > 0.02) return 'bewegen';
  if (z > -0.3 && z < 0.2 && y > -0.42 && y < -0.13 && x > 0.6) return 'hoeren'; return '';
}
/** surface point of the half q (+1 = left) for a unit direction with x ≥ 0 */
function punkt(q, x, y, z, tief = 0) { const yy = y < -0.35 ? -0.35 + (y + 0.35) * 0.45 : y, r = 1 - tief; return V(q * (0.008 + A * Math.max(0, x) * r), B * yy * r, C * z * r); }
function haelfte(q, an, farbe) {
  const geo = new THREE.SphereGeometry(1, 150, 110), P = geo.attributes.position, F = new Float32Array(P.count * 3), grund = new THREE.Color(0xe0b3a6), hell = new THREE.Color(farbe || 0xffffff);
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i) * q, y = P.getY(i), z = P.getZ(i), u = 9.5 * y + 1.7 * Math.sin(5.1 * z + 2 * x), v = 9.5 * z + 1.7 * Math.sin(4.3 * x + 3.7 * y), t = 8 * x + 1.5 * Math.sin(5.6 * y - z), n = Math.sin(u) + Math.sin(v) + Math.sin(t);
    const d = y + 0.13 - 0.33 * (0.15 - z), sylv = x > 0.45 && z > -0.45 && z < 0.62 ? Math.exp(-((d / 0.05) ** 2)) : 0, g = Math.max(Math.exp(-((n / 0.26) ** 2)), sylv);
    const p = punkt(q, x, y, z, 0.055 * g + 0.05 * sylv); P.setXYZ(i, p.x, p.y, p.z);
    const c = (an && feld(x, y, z, q > 0) === an ? hell : grund).clone().multiplyScalar(1 - 0.42 * g); F[3 * i] = c.r; F[3 * i + 1] = c.g; F[3 * i + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(F, 3)); geo.computeVertexNormals(); return geo;
}
function hirn(k, dreh, pos, an, farbe, glas) {
  const G = new THREE.Group(); [1, -1].forEach(q => { const m = new THREE.Mesh(haelfte(q, an, farbe), new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 0.6 }, glas ? { transparent: true, opacity: 0.5 } : {}))); m.castShadow = !glas; G.add(m); });
  const kl = k.mat(an === 'balance' ? 0xe0853a : 0xc98f86); [1, -1].forEach(q => { const g = new THREE.SphereGeometry(1, 50, 60), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const r = 1 - 0.05 * (0.5 + 0.5 * Math.cos(34 * P.getY(i))); P.setXYZ(i, P.getX(i) * r * 0.16 + q * 0.1, P.getY(i) * r * 0.1 - 0.25, P.getZ(i) * r * 0.15 - 0.24); } g.computeVertexNormals(); const m = new THREE.Mesh(g, kl); m.castShadow = true; G.add(m); });
  const st = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, -0.1, -0.02), V(0, -0.25, -0.05), V(0, -0.4, -0.1), V(0, -0.52, -0.12)]), 20, 0.045, 14), k.mat(0xd8b48e)); G.add(st);
  G.rotation.y = dreh; G.position.copy(pos); k.dyn.add(G); G.updateMatrixWorld(true); return G;
}
function hand(k, q, an) { const G = new THREE.Group(), m = k.mat(an ? 0xd9684a : 0xe3b592), b = (o, x, y, z) => { o.position.set(x, y, z); o.castShadow = true; G.add(o); return o; }; b(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.04, 0.13), m), 0, 0, 0); const f = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(-0.048 + i * 0.032, 0, -0.065); const c = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.08 + (i === 1 || i === 2 ? 0.015 : 0), 4, 10), m); c.rotation.x = Math.PI / 2; c.position.z = -0.05; g.add(c); G.add(g); f.push(g); } const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.06, 4, 10), m); d.rotation.z = q * 1.1; b(d, -q * 0.085, 0, 0.0); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.3, 18), m); a.rotation.x = Math.PI / 2; b(a, 0, 0, 0.2); G.position.set(q * 0.6, 0.12, 0.1); k.dyn.add(G); return f; }
function figur(k, x, an) {
  const h = 0xd9c7b4, c = n => (n && n === an ? KC[n] : h), b = (n, r, a, e) => { k.rod(a, e, r, c(n)); k.ball(r, c(n), e.x, e.y, e.z); k.ball(r, c(n), a.x, a.y, a.z); };
  k.ball(0.075, h, x, 0.82, 0); k.cyl(0.03, 0.08, h, x, 0.72, 0); k.box(0.17, 0.27, 0.09, c('rumpf'), x, 0.55, 0);
  [-1, 1].forEach(q => { const z = n => (q === 1 ? n : ''); b(z('bein'), 0.035, V(x + q * 0.05, 0.4, 0), V(x + q * 0.06, 0.05, 0)); k.box(0.055, 0.03, 0.11, c(z('bein')), x + q * 0.06, 0.02, -0.03); b(z('arm'), 0.025, V(x + q * 0.115, 0.66, 0), V(x + q * 0.19, 0.42, 0)); k.ball(0.036, c(z('hand')), x + q * 0.2, 0.37, 0); });
  if (an === 'gesicht' || an === 'zunge') { const m = k.ball(an === 'zunge' ? 0.03 : 0.05, KC[an], x + 0.05, an === 'zunge' ? 0.79 : 0.82, -0.02); m.scale.z = 1.2; }
}
const modell = {
  cam: [V(0.0, 1.15, 2.05), V(0, 0.48, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'felder', tat: '', seite: '', pos: 0 },
  ctl: {
    tat: { t: 'seg', many: true, label: L3('Was tut der Mensch?', '这个人在做什么？', 'What is the person doing?'), opts: Object.keys(TAT).map(x => [x, TAT[x][0]]), vis: w('felder') },
    seite: { t: 'seg', label: L3('Gereizte Hirnhälfte', '受刺激的脑半球', 'Half of the brain stimulated'), opts: [['l', L3('links', '左', 'left')], ['r', L3('rechts', '右', 'right')]], vis: w('kreuz') },
    pos: { t: 'sl', min: 0, max: 10, step: 0.5, fmt: v => nz(v, 1) + ' cm', label: L3('Abstand vom Scheitel', '离头顶的距离', 'Distance from the top'), vis: w('streifen') }
  },
  see: s => (s.hide ? [] : s.teil === 'felder' ? (s.tat ? ['t:' + s.tat] : []) : s.teil === 'kreuz' ? (s.seite ? ['k:' + s.seite] : []) : ['p:' + s.pos, 's:' + teilBei(s.pos)]),
  ro: s => (s.teil === 'felder' ? (s.tat ? fill(L3('{a}: Besonders aktiv ist jetzt: {b}.', '{a}：现在特别活跃的是{b}。', '{a}: especially active now: {b}.'), { a: T(TAT[s.tat][0]), b: T(TAT[s.tat][1]) }) : T(L3('Wähle eine Tätigkeit.', '选一项活动。', 'Choose an activity.')))
    : s.teil === 'kreuz' ? (s.seite ? T(s.seite === 'l' ? L3('Reiz links im Gehirn: Die rechte Hand zuckt.', '刺激左脑：右手抽动。', 'Stimulus on the left of the brain: the right hand twitches.') : L3('Reiz rechts im Gehirn: Die linke Hand zuckt.', '刺激右脑：左手抽动。', 'Stimulus on the right of the brain: the left hand twitches.')) : T(L3('Noch kein Reiz.', '还没有刺激。', 'No stimulus yet.')))
      : fill(L3('{p} cm vom Scheitel: Es zuckt: {t}.', '离头顶 {p} cm：抽动的是{t}。', '{p} cm from the top: what twitches: {t}.'), { p: nz(s.pos, 1), t: T(KT[teilBei(s.pos)]) })),
  draw(s, g) {
    if (s.hide) return g.tx(170, 98, '?', 30, 'middle', COL.red, 700);
    if (s.teil === 'felder') { Object.keys(TAT).forEach((n, i) => { const x = 14 + (i % 2) * 162, y = 16 + Math.floor(i / 2) * 52, an = s.tat === n, da = s.seen.includes('t:' + n) || an, c = '#' + TAT[n][2].toString(16).padStart(6, '0'); g.rect(x, y, 150, 44, `fill:${an ? c : 'none'};stroke:${da ? c : 'var(--line)'};stroke-width:1.5`); g.tx(x + 75, y + 17, T(TAT[n][0]), 10.5, 'middle', an ? '#fff' : 'var(--text)', 700); g.tx(x + 75, y + 34, da ? T(TAT[n][1]) : '?', 10, 'middle', an ? '#fff' : da ? c : 'var(--muted)', 600); }); return; }
    if (s.teil === 'kreuz') { ['l', 'r'].forEach((h, i) => { const an = s.seite === h, da = s.seen.includes('k:' + h) || an, x = i ? 235 : 105, x2 = i ? 105 : 235, c = i ? COL.blue : COL.red; g.rect(x - 48, 18, 96, 34, `fill:${an ? c : 'none'};stroke:${c};stroke-width:1.5`); g.tx(x, 39, T(i ? L3('rechte Hälfte', '右半球', 'right half') : L3('linke Hälfte', '左半球', 'left half')), 10, 'middle', an ? '#fff' : 'var(--text)', 700); if (da) g.path([[x, 54], [x, 78], [x2, 112], [x2, 130]], `stroke:${c};stroke-width:${an ? 4 : 2}`); g.rect(x2 - 48, 132, 96, 32, `fill:none;stroke:${da ? c : 'var(--line)'};stroke-width:1.5`); }); g.tx(105, 152, T(L3('linke Hand', '左手', 'left hand')), 10, 'middle', 'var(--text)', 700); g.tx(235, 152, T(L3('rechte Hand', '右手', 'right hand')), 10, 'middle', 'var(--text)', 700); return; }
    const X = p => 20 + p * 28.5; g.tx(170, 20, T(L3('Der Streifen, ausgerollt (cm vom Scheitel)', '展开的条带（离头顶的 cm）', 'The strip, rolled out (cm from the top)')), 9.5, 'middle', 'var(--text)', 700);
    STREIFEN.forEach(([n, a, e], i) => { const da = s.seen.includes('s:' + n); for (let p = a; p < e - 1e-9; p += 0.5) { const hier = s.seen.includes('p:' + p) || s.pos === p; g.rect(X(p), 62, 14.25, 34, `fill:${hier ? KC[n] : 'none'};stroke:var(--line);stroke-width:.8`); } if (da) g.tx(X((a + e) / 2), i % 2 ? 122 : 110, T(KT[n]), 9, 'middle', KC[n], 700); });
    for (let p = 0; p <= 10; p += 2) g.tx(X(p), 140, p, 8.5); g.path([[X(s.pos) + 7, 42], [X(s.pos) + 7, 60]], 'stroke:var(--text);stroke-width:2.5'); g.tx(170, 162, T(L3('ein Kästchen = 0,5 cm', '一格 = 0.5 cm', 'one box = 0.5 cm')), 9);
  },
  build(s, k) {
    const h = s.hide;
    if (s.teil === 'felder') { const G = hirn(k, -Math.PI / 2 + 0.22, V(0, 0.62, 0), h ? '' : s.tat, s.tat ? TAT[s.tat][2] : 0); k.cyl(0.02, 0.2, 0x59616a, 0.1, 0.1, 0); k.cyl(0.17, 0.02, 0x59616a, 0.1, 0.01, 0, 40); k.label(V(-0.62, 0.62, 0.1), T(L3('vorn', '前', 'front'))); k.label(V(0.6, 0.62, 0.1), T(L3('hinten', '后', 'back'))); if (s.tat && !h) k.label(G.localToWorld(ORT[s.tat].clone()).add(V(0, 0.09, 0.05)), T(TAT[s.tat][1])); return null; }
    if (s.teil === 'kreuz') {
      const Y = 0.7, G = hirn(k, Math.PI, V(0, Y, 0), 'bewegen', 0xe3a13a, true); const f = [-1, 1].map(q => hand(k, q, !h && ((q > 0) === (s.seite === 'l')) && !!s.seite)); k.rod(V(0, 0.24, 0.12), V(0, 0.02, 0.12), 0.032, 0xd8b48e);
      k.label(V(-0.46, Y + 0.2, 0), T(L3('linke Hälfte', '左半球', 'left half'))); k.label(V(0.46, Y + 0.2, 0), T(L3('rechte Hälfte', '右半球', 'right half'))); k.label(V(-0.6, 0.2, 0.05), T(L3('linke Hand', '左手', 'left hand'))); k.label(V(0.6, 0.2, 0.05), T(L3('rechte Hand', '右手', 'right hand'))); void G;
      if (h || !s.seite) return { f, an: -1 };
      const q = s.seite === 'l' ? -1 : 1, P = [V(q * 0.2, Y + 0.25, -0.04), V(q * 0.12, Y + 0.02, 0), V(q * 0.045, Y - 0.25, 0.07), V(q * 0.05, Y - 0.38, 0.16), V(-q * 0.05, Y - 0.5, 0.17), V(-q * 0.05, 0.13, 0.17), V(-q * 0.25, 0.09, 0.22), V(-q * 0.55, 0.13, 0.2)], c = q < 0 ? COL.red : COL.blue; k.tube(P, 0.011, c); k.rod(V(q * 0.2, Y + 0.27, -0.04), V(q * 0.33, Y + 0.42, 0.05), 0.008, 0x333a40); k.label(V(0.2, 0.22, 0.2), T(L3('Kreuzung', '交叉', 'crossing')));
      return { f, an: q < 0 ? 1 : 0, kurve: new THREE.CatmullRomCurve3(P), puls: k.ball(0.024, 0xffe07a, 0, 0, 0) };
    }
    const n = teilBei(s.pos), G = hirn(k, -2.35, V(-0.38, 0.62, 0), 'bewegen', 0xe3a13a), ph = s.pos / 10 * 1.6, d = punkt(1, Math.sin(ph) * 0.99, Math.cos(ph), 0.12), a = G.localToWorld(d.clone()), e = G.localToWorld(d.clone().multiplyScalar(1.55).add(V(0, 0.08, 0))); k.cyl(0.02, 0.2, 0x59616a, -0.36, 0.1, 0); k.cyl(0.17, 0.02, 0x59616a, -0.36, 0.01, 0, 40);
    if (h) { figur(k, 0.68, ''); return null; }
    k.rod(a, e, 0.009, 0x333a40); k.ball(0.022, KC[n], a.x, a.y, a.z); figur(k, 0.68, n); k.label(V(0.68, 0.96, 0), T(KT[n])); return null;
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (!o.f) return; const t = (uhr * 0.6) % 1; o.f.forEach((fi, i) => fi.forEach((g, j) => { g.rotation.x = i === o.an ? 0.55 * Math.max(0, Math.sin(t * 2 * Math.PI - 1.2 - j * 0.12)) : 0; })); if (o.puls) o.puls.position.copy(o.kurve.getPoint(t)); }
};
window.Sims = window.Sims || {};
window.Sims.gehirn3d = makeSim({ modell });
