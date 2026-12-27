/* A leaf cut open and its stomata – lesson J-B02, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bau' (layers, one highlighted) | 'spalt' (one stoma seen from below)
   bau:   was 'oben' | 'pali' | 'schwamm' | 'unten'          seen 'b:<was>'
   spalt: licht, wasser (toggles). Open only with light AND enough water.   seen 's:<licht 1|0><wasser 1|0>'
          model values per dm² of leaf and hour: open 2 g water out, 15 mg CO₂ in · closed 0.1 g water, no CO₂ taken in
   Registers window.Sims.blatt3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const TEIL = { oben: [L3('obere Haut', '上表皮', 'upper skin'), L3('durchsichtig, mit Wachsschicht', '透明，有蜡质层', 'transparent, with a wax layer')], pali: [L3('Palisadengewebe', '栅栏组织', 'palisade layer'), L3('die meisten Blattgrünkörner', '叶绿体最多', 'most of the chloroplasts')], schwamm: [L3('Schwammgewebe', '海绵组织', 'spongy layer'), L3('viele Hohlräume für Gase', '有许多空隙，供气体流通', 'many air spaces for gases')], unten: [L3('untere Haut', '下表皮', 'lower skin'), L3('mit den Spaltöffnungen', '有气孔', 'with the stomata')] };
const bau = s => s.teil === 'bau', offen = s => s.licht && s.wasser, zuf = i => { const x = Math.sin(i * 91.7 + 1.3) * 43758.5453; return x - Math.floor(x); };
const FALL = [[1, 1], [1, 0], [0, 1], [0, 0]], WA = s => (offen(s) ? 2 : 0.1), CO = s => (offen(s) ? 15 : 0);
let uhr = 0;
function schliess(k, seite, auf) { // guard cell: bent sausage beside the slit (in the xz plane, long axis z)
  const pts = []; for (let i = 0; i <= 24; i++) { const u = -1 + i / 12; pts.push(V(seite * (0.075 + (0.012 + 0.088 * auf) * (1 - u * u)), 0, u * 0.3)); }
  const r = 0.07 + 0.008 * auf, m = k.mat(0x6fa848, { roughness: 0.5 }), o = k.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 18, false), m, 0, 0.34, 0); [0, 24].forEach(i => k.ball(r, m, pts[i].x, 0.34, pts[i].z));
  for (let i = 0; i < 7; i++) { const p = pts[3 + i * 3]; k.ball(0.017, k.mat(0x2f6b2a), p.x + seite * 0.012 * (i % 2 ? 1 : -1), 0.34 + r * 0.93, p.z); } return o;
}
const modell = {
  cam: [V(0.75, 1.2, 1.7), V(0, 0.4, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', was: 'oben', licht: true, wasser: true },
  ctl: {
    was: { t: 'seg', many: true, label: L3('Schicht', '层', 'Layer'), opts: Object.keys(TEIL).map(x => [x, TEIL[x][0]]), vis: bau },
    licht: { t: 'tog', label: L3('Licht', '光照', 'Light'), vis: s => !bau(s) },
    wasser: { t: 'tog', label: L3('Boden feucht', '土壤湿润', 'Moist soil'), vis: s => !bau(s) }
  },
  see: s => (s.hide ? [] : [bau(s) ? 'b:' + s.was : `s:${+s.licht}${+s.wasser}`]),
  ro: s => (bau(s) ? T(TEIL[s.was][0]) + ': ' + T(TEIL[s.was][1]) : (offen(s) ? T(L3('Spalt offen', '气孔张开', 'slit open')) : T(L3('Spalt geschlossen', '气孔关闭', 'slit closed'))) + ' · ' + fill(L3('1 dm² Blatt gibt in 1 Stunde {w} g Wasser ab und nimmt {c} mg CO₂ auf', '1 dm² 叶片每小时散失 {w} g 水，吸收 {c} mg CO₂', '1 dm² of leaf gives off {w} g of water in 1 hour and takes up {c} mg of CO₂'), { w: nz(WA(s)), c: CO(s) })),
  draw(s, g) {
    if (bau(s)) { Object.keys(TEIL).forEach((x, i) => { const y = 38 + i * 36, k = !s.hide && s.seen.includes('b:' + x); if (x === s.was) g.rect(8, y - 19, 324, 32, 'fill:var(--line);opacity:.5'); g.tx(18, y + 2, T(TEIL[x][0]), 10, 'start', 'var(--text)', 700); g.tx(138, y + 2, k ? T(TEIL[x][1]) : '?', 9, 'start', k ? 'var(--text)' : 'var(--muted)'); }); return; }
    const X = [18, 74, 134, 206, 270], H = [L3('Licht', '光', 'light'), L3('Wasser', '水', 'water'), L3('Spalt', '气孔', 'slit'), L3('Wasser ab', '失水', 'water out'), L3('CO₂ auf', '吸收 CO₂', 'CO₂ in')];
    H.forEach((h, i) => g.tx(X[i], 24, T(h), 9.5, 'start', 'var(--text)', 700));
    FALL.forEach(([l, w], i) => { const y = 54 + i * 32, q = { licht: l, wasser: w }, k = !s.hide && s.seen.includes(`s:${l}${w}`); g.line(8, y - 20, 332, y - 20, 'stroke:var(--line);stroke-width:1'); if (+s.licht === l && +s.wasser === w) g.rect(8, y - 18, 324, 28, 'fill:var(--line);opacity:.5');
      g.tx(X[0], y, T(l ? L3('hell', '亮', 'bright') : L3('dunkel', '暗', 'dark')), 9.5, 'start', 'var(--text)'); g.tx(X[1], y, T(w ? L3('genug', '充足', 'enough') : L3('zu wenig', '不足', 'too little')), 9.5, 'start', 'var(--text)');
      if (!k) return g.tx(X[2], y, '?', 11, 'start'); g.tx(X[2], y, T(offen(q) ? L3('offen', '张开', 'open') : L3('zu', '关闭', 'closed')), 9.5, 'start', offen(q) ? COL.green : COL.red, 700); g.tx(X[3], y, nz(WA(q)) + ' g', 9.5, 'start', 'var(--text)', 600); g.tx(X[4], y, CO(q) + ' mg', 9.5, 'start', 'var(--text)', 600); });
  },
  build(s, k) {
    if (bau(s)) {
      const an = x => s.hide || s.was === x, M = (x, c, o = 0.9) => k.mat(c, { transparent: true, opacity: an(x) ? o : 0.3, depthWrite: an(x), roughness: 0.6 }); k.cyl(0.62, 0.02, 0x59636b, 0, 0.01, 0, 48);
      const W = 1.0, D = 0.6, box = (w, h, d, m, x, y, z) => { const o = k.box(w * 0.96, h * 0.95, d * 0.96, m, x, y, z); o.castShadow = true; return o; };
      k.box(W, 0.012, D, M('oben', 0xe9e2a0, 0.8), 0, 0.89, 0); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) box(W / 6, 0.085, D / 4, M('oben', 0xdfe9c4, 0.75), -W / 2 + (i + 0.5) * W / 6, 0.838, -D / 2 + (j + 0.5) * D / 4);
      for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const x = -W / 2 + (i + 0.5) * W / 9, z = -D / 2 + (j + 0.5) * D / 5, o = k.add(new THREE.CapsuleGeometry(0.044, 0.19, 6, 14), M('pali', 0x8cc26a, 0.6), x, 0.65, z); o.castShadow = an('pali'); if (j === 4 || i === 8) for (let q = 0; q < 7; q++) k.ball(0.0125, M('pali', 0x2f6b2a, 1), x + 0.038 * Math.sin(q * 2.4) * (i === 8 ? 1 : 0.9), 0.55 + q * 0.034, z + (j === 4 ? 0.036 : 0.02 * Math.cos(q * 2.4))); }
      for (let i = 0; i < 34; i++) { const x = -W / 2 + 0.07 + zuf(i) * (W - 0.14), z = -D / 2 + 0.07 + zuf(i + 40) * (D - 0.14), y = 0.27 + zuf(i + 80) * 0.2; if (Math.hypot(x - 0.12, z - D / 2) < 0.17 && y < 0.37) continue; const o = k.ball(0.055 + 0.018 * zuf(i + 7), M('schwamm', 0x9ccf7a, 0.75), x, y, z); o.scale.set(1.25, 0.85, 1); for (let q = 0; q < 3; q++) k.ball(0.011, M('schwamm', 0x2f6b2a, 1), x + 0.05 * Math.sin(q * 2.1 + i), y + 0.025, z + 0.05 * Math.cos(q * 2.1 + i)); }
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = -W / 2 + (i + 0.5) * W / 6; if (j === 3 && i === 3) continue; box(W / 6, 0.075, D / 4, M('unten', 0xdfe9c4, 0.8), x, 0.165, -D / 2 + (j + 0.5) * D / 4); }
      [-1, 1].forEach(q => { const o = k.ball(0.036, M('unten', 0x5f9c3c, 1), 0.083 + q * 0.043, 0.165, D / 2 - 0.055); o.scale.set(0.85, 1.1, 1.7); });
      if (!s.hide) { const Y = { oben: 0.9, pali: 0.66, schwamm: 0.4, unten: 0.1 }; k.label(V(s.was === 'unten' ? 0.083 : -0.42, Y[s.was], D / 2 + 0.02), s.was === 'unten' ? T(L3('Spaltöffnung', '气孔', 'stoma')) : T(TEIL[s.was][0])); }
      return null;
    }
    const auf = s.hide ? 0.4 : offen(s) ? 1 : 0; // while predicting: half open, so the picture does not tell k.cyl(0.72, 0.03, s.licht ? 0x8d979d : 0x3b4247, 0, 0.015, 0, 48);
    /* skin cells around the pair of guard cells */
    const sh = new THREE.Shape(); sh.absellipse(0, 0, 0.56, 0.5, 0, Math.PI * 2); const lo = new THREE.Path(); lo.absellipse(0, 0, 0.145 + 0.09 * auf, 0.36, 0, Math.PI * 2); sh.holes.push(lo); const hg = new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: false, curveSegments: 40 }); const ha = k.add(hg, k.mat(0xc9dba2, { roughness: 0.7 }), 0, 0.375, 0); ha.rotation.x = Math.PI / 2;
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + 0.2, r0 = [0.15 + 0.09 * auf, 0.36]; k.tube([V(Math.cos(a) * r0[0], 0.377, Math.sin(a) * r0[1]), V(Math.cos(a + 0.07) * 0.42, 0.378, Math.sin(a + 0.07) * 0.42), V(Math.cos(a) * 0.555, 0.377, Math.sin(a) * 0.495)], 0.006, k.mat(0x93aa66)); }
    schliess(k, -1, auf); schliess(k, 1, auf); [-0.4, 0.4].forEach(x => k.cyl(0.014, 0.29, 0x59636b, x, 0.16, -0.18)); [-0.4, 0.4].forEach(x => k.cyl(0.014, 0.29, 0x59636b, x, 0.16, 0.18));
    const la = k.ball(0.06, s.licht ? new THREE.MeshStandardMaterial({ color: 0xffe27a, emissive: 0xffc933, emissiveIntensity: 0.9 }) : k.mat(0x565c60), -0.62, 0.86, -0.3); la.castShadow = false;
    const mk = (n, c) => { const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0155, 12, 8), k.mat(c), n); im.frustumCulled = false; k.dyn.add(im); return im; };
    if (s.hide) return null; const h2o = mk(auf ? 46 : 3, 0x2f7fd6), co2 = auf ? mk(5, 0x33373a) : null;
    k.label(V(auf ? 0.24 : 0.17, 0.42, 0.24), T(L3('Schließzelle', '保卫细胞', 'guard cell'))); if (auf) { k.label(V(0.1, 0.86, 0), T(L3('Wasserdampf', '水蒸气', 'water vapour'))); k.label(V(-0.36, 0.72, 0.1), 'CO₂'); }
    return { h2o, co2, auf };
  },
  frame(s, dt, r) {
    if (!r.h2o) return; uhr += dt; const O = new THREE.Object3D();
    const setze = (im, tief, n0) => { for (let i = 0; i < im.count; i++) { const v = (uhr * 0.13 + zuf(i + n0)) % 1, u = tief ? 1 - v : v, w = zuf(i + n0 + 60) * Math.PI * 2, y = 0.16 + u * 0.78, eng = Math.min(1, Math.abs(y - 0.36) / 0.3), R = (r.auf ? 0.055 : 0.0) + eng * 0.24 * zuf(i + n0 + 9); if (r.auf) O.position.set(Math.cos(w) * R * (tief ? 1.4 : 1), y, Math.sin(w) * (R + 0.08)); else O.position.set(Math.cos(w) * 0.42, 0.39 + v * 0.45, Math.sin(w) * 0.38); O.updateMatrix(); im.setMatrixAt(i, O.matrix); } im.instanceMatrix.needsUpdate = true; };
    setze(r.h2o, false, 3); if (r.co2) setze(r.co2, true, 200);
  }
};
window.Sims = window.Sims || {};
window.Sims.blatt3d = makeSim({ modell });
