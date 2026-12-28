/* Volcanoes – lesson X-B02, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'ausbruch' (four eruptions: lava × gas) | 'bau' (volcano cut open, grows layer by layer)
   lava 'duenn' | 'zaeh', gas 'wenig' | 'viel'            seen 'v:<lava>:<gas>'
   bau: menge 0…200 km³ of lava and ash (step 20); cone with slope 5° (thin lava, shield volcano) or 30° (thick lava, stratovolcano)
        V = π·r²·h/3 with h = r·tan(slope)                 seen 'b:<lava>:<menge>'
   Registers window.Sims.vulkan3d(init). */
import { THREE, T, L3, V, COL, nz, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { block, glow, wuerfel } from '../../shared/relief.js';
export const WI = { duenn: 5, zaeh: 30 }, tg = l => Math.tan(WI[l] * Math.PI / 180), hoehe = (l, v) => Math.cbrt(3 * v * tg(l) ** 2 / Math.PI), radius = (l, v) => hoehe(l, v) / tg(l);
const ERG = { 'duenn:wenig': [L3('ruhiger Lavastrom', '平静的熔岩流', 'calm lava flow'), L3('Gas entweicht leicht', '气体容易逸出', 'gas escapes easily')], 'duenn:viel': [L3('Lavafontäne', '熔岩喷泉', 'lava fountain'), L3('viel Gas reißt Lava mit', '大量气体带起熔岩', 'much gas carries lava along')], 'zaeh:wenig': [L3('Lavadom', '熔岩穹丘', 'lava dome'), L3('Lava quillt langsam heraus', '熔岩慢慢挤出来', 'lava squeezes out slowly')], 'zaeh:viel': [L3('Explosion', '爆炸', 'explosion'), L3('Gas ist gefangen, Druck steigt', '气体被困住，压强升高', 'gas is trapped, pressure rises')] };
const aus = s => s.teil === 'ausbruch', LA = { duenn: L3('dünnflüssig', '稀', 'runny'), zaeh: L3('zäh', '黏稠', 'thick') }, GA = { wenig: L3('wenig', '少', 'little'), viel: L3('viel', '多', 'much') };
let uhr = 0;
const modell = {
  cam: [V(0.4, 1.4, 1.95), V(0, 0.5, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'ausbruch', lava: 'duenn', gas: 'wenig', menge: 0 },
  ctl: {
    lava: { t: 'seg', label: L3('Lava', '熔岩', 'Lava'), opts: Object.keys(LA).map(x => [x, LA[x]]) },
    gas: { t: 'seg', label: L3('Gas im Magma', '岩浆中的气体', 'Gas in the magma'), opts: Object.keys(GA).map(x => [x, GA[x]]), vis: aus },
    menge: { t: 'sl', min: 0, max: 200, step: 20, fmt: v => v + ' km³', label: L3('Gefördertes Gestein', '喷出的岩石', 'Erupted rock'), vis: s => !aus(s) }
  },
  see: s => (s.hide ? [] : [aus(s) ? `v:${s.lava}:${s.gas}` : `b:${s.lava}:${s.menge}`]),
  ro: s => { if (aus(s)) { const e = ERG[s.lava + ':' + s.gas]; return T(e[0]) + T(L3(': ', '：', ': ')) + T(e[1]); } if (!s.menge) return T(L3('noch kein Ausbruch', '还没有喷发', 'no eruption yet'));
    return fill(L3('{v} km³ Gestein · {h} km hoch · {b} km breit · Hang {w}°', '{v} km³ 岩石 · 高 {h} km · 宽 {b} km · 坡度 {w}°', '{v} km³ of rock · {h} km high · {b} km wide · slope {w}°'), { v: s.menge, h: nz(hoehe(s.lava, s.menge), 1), b: nz(2 * radius(s.lava, s.menge), 0), w: WI[s.lava] }); },
  draw(s, g) {
    if (aus(s)) {
      [['wenig', 158], ['viel', 262]].forEach(([q, x]) => g.tx(x, 26, T(q === 'viel' ? L3('viel Gas', '气体多', 'much gas') : L3('wenig Gas', '气体少', 'little gas')), 9.5, 'middle', 'var(--text)', 700));
      ['duenn', 'zaeh'].forEach((l, j) => { const y = 72 + j * 66; g.tx(12, y + 3, T(l === 'duenn' ? L3('dünnflüssige Lava', '稀的熔岩', 'runny lava') : L3('zähe Lava', '黏稠的熔岩', 'thick lava')), 9.5, 'start', 'var(--text)', 700);
        [['wenig', 158], ['viel', 262]].forEach(([q, x]) => { const an = s.lava === l && s.gas === q, k = !s.hide && s.seen.includes(`v:${l}:${q}`); g.rect(x - 49, y - 27, 98, 56, `fill:${an ? 'var(--line)' : 'none'};stroke:var(--line);stroke-width:1`); g.tx(x, y + 4, k ? T(ERG[l + ':' + q][0]) : '?', k ? 9 : 13, 'middle', k ? (l === 'zaeh' && q === 'viel' ? COL.red : 'var(--text)') : 'var(--muted)', 700); }); }); return;
    }
    const X = x => 170 + x * 11, Y = y => 142 - y * 11; g.line(16, 142, 324, 142, 'stroke:var(--text);stroke-width:1'); g.tx(170, 16, T(L3('Querschnitt, Höhe und Breite im selben Maßstab', '剖面图，高和宽用同一比例', 'Cross-section, height and width at the same scale')), 9.5, 'middle', 'var(--text)', 700);
    [-10, 0, 10].forEach(x => { g.line(X(x), 142, X(x), 146, 'stroke:var(--text);stroke-width:1'); g.tx(X(x), 156, Math.abs(x) + ' km', 8); }); if (s.hide) return;
    const kegel = (l, v, st) => { const h = hoehe(l, v), r = radius(l, v); g.poly([[X(-r), Y(0)], [X(0), Y(h)], [X(r), Y(0)]], st); }; ['duenn', 'zaeh'].forEach(l => { const v = Math.max(0, ...s.seen.filter(x => x.startsWith('b:' + l)).map(x => +x.split(':')[2])); if (v && l !== s.lava) kegel(l, v, `fill:none;stroke:${COL.grey};stroke-width:1.2;stroke-dasharray:4 3`); }); if (s.menge) kegel(s.lava, s.menge, `fill:${s.lava === 'zaeh' ? COL.red : COL.gold};opacity:.75`);
  },
  build(s, k) {
    const m = (c, o = {}) => k.mat(c, Object.assign({ roughness: 0.85 }, o)), Z = 0.34, halb = (r0, r1, h, c, y) => { const o = k.add(new THREE.CylinderGeometry(r0, r1, h, 48, 1, false, Math.PI / 2, Math.PI), m(c, { side: THREE.DoubleSide }), 0, y, 0); return o; };
    const erde = (y1) => { block(k, () => y1, () => 0.02, -0.85, 0.85, -Z, 0, m(0x9a8468), 2); block(k, () => y1 + 0.004, () => y1 - 0.02, -0.85, 0.85, -Z, 0.002, m(0x7da356), 2); };
    if (!aus(s)) { // cut volcano: half cones, the flat face towards the viewer
      const ys = 0.3, sc = 0.058, v = s.hide ? 0 : s.menge; erde(ys); const n = v / 20, kam = k.ball(0.11, new THREE.MeshStandardMaterial({ color: 0xff6a1f, emissive: 0xe84a10, emissiveIntensity: 0.75 }), 0, 0.14, 0.0); kam.scale.set(1.7, 0.7, 0.35);
      for (let i = n; i >= 1; i--) { const h = hoehe(s.lava, 20 * i) * sc, r = radius(s.lava, 20 * i) * sc, c = s.lava === 'duenn' ? (i % 2 ? 0x4f4642 : 0x6a5c54) : (i % 2 ? 0x8a5a44 : 0xb9ab98), sh = new THREE.Shape(); sh.moveTo(-r, 0); sh.lineTo(0, h); sh.lineTo(r, 0); sh.closePath();
        if (i === n) { const q = k.add(new THREE.ConeGeometry(r, h, 64, 1, true, Math.PI / 2, Math.PI), m(c, { side: THREE.DoubleSide }), 0, ys + h / 2, 0); q.castShadow = true; } k.add(new THREE.ShapeGeometry(sh), m(c, { side: THREE.DoubleSide }), 0, ys, 0.001 + 0.0009 * (n - i)); }
      const H = v ? hoehe(s.lava, v) * sc : 0; const sl = k.box(0.018, 0.14 + H, 0.012, new THREE.MeshStandardMaterial({ color: 0xff7a2a, emissive: 0xf05a14, emissiveIntensity: 0.8 }), 0, ys - 0.12 + (0.14 + H) / 2, 0.012); sl.castShadow = false;
      k.label(V(0.21, 0.14, 0.02), T(L3('Magmakammer', '岩浆房', 'magma chamber'))); if (H) k.label(V(0.02, ys + H * 0.55, 0.02), T(L3('Schlot', '火山通道', 'vent'))); if (v === 200) k.label(V(0, ys + H + 0.02, 0), T(s.lava === 'duenn' ? L3('Schildvulkan', '盾状火山', 'shield volcano') : L3('Schichtvulkan', '层状火山', 'stratovolcano'))); return null;
    }
    /* eruption scene: truncated cone, cut open at the front */
    const dn = s.lava === 'duenn', ys = 0.26, h = dn ? 0.16 : 0.36, r1 = dn ? 0.72 : 0.5, r0 = 0.06; erde(ys);
    k.add(new THREE.CylinderGeometry(r0, r1, h, 64, 1, true, Math.PI / 2, Math.PI), m(dn ? 0x5d524c : 0x94705a, { side: THREE.DoubleSide }), 0, ys + h / 2, 0); const sh = new THREE.Shape(); [[-r1, 0], [-r0, h], [r0, h], [r1, 0]].forEach((p, i) => (i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1]))); sh.closePath(); k.add(new THREE.ShapeGeometry(sh), m(dn ? 0x776a62 : 0xb08a70, { side: THREE.DoubleSide }), 0, ys, 0.001);
    const heiss = i => new THREE.MeshStandardMaterial({ color: dn ? 0xff8a2a : 0xd8431a, emissive: dn ? 0xff6a10 : 0xb52f0c, emissiveIntensity: i }); const top = ys + h; const rohr = k.box(0.075, h + 0.16, 0.02, heiss(0.6), 0, ys - 0.13 + (h + 0.16) / 2, 0.012); rohr.castShadow = false; const ka = k.ball(0.12, heiss(0.6), 0, 0.13, 0.0); ka.scale.set(1.6, 0.75, 0.35);
    k.label(V(0.24, 0.12, 0.02), T(L3('Magma', '岩浆', 'magma'))); if (s.hide) return null;
    const vielG = s.gas === 'viel', nb = vielG ? 46 : 10, bl = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), k.mat(0xfff3d0, { roughness: 0.3 }), nb); bl.frustumCulled = false; k.dyn.add(bl); let fl = null, as = null;
    if (dn) { [[0.35, 0.1], [-0.42, 0.06]].forEach(([dx, dz], i) => { const L = vielG ? 0.75 : 1, P = []; for (let j = 0; j <= 14; j++) { const u = j / 14 * L, r = r0 + (r1 * 1.02 - r0) * u, a = -0.35 - i * 1.9 + 0.12 * Math.sin(j * 0.9 + i); P.push(V(r * Math.cos(a), top - h * u + 0.006, r * Math.sin(a))); } k.tube(P, 0.026, heiss(0.85)).castShadow = false; }); const see = k.cyl(r0 * 1.02, 0.02, heiss(0.9), 0, top, -0.01); see.castShadow = false; }
    else if (!vielG) { const q = k.ball(0.1, m(0x7a4434), 0, top, -0.02); q.scale.set(1.2, 0.72, 1); for (let i = 0; i < 9; i++) glow(k, 0.013, 0.085 * Math.cos(i * 2.4), top + 0.02 + 0.03 * wuerfel(i), 0.045 + 0.012 * wuerfel(i + 5), 0xe0501c, 0.8); }
    if (vielG) { fl = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, dn ? 1 : 0), dn ? heiss(0.95) : k.mat(0x4a4340, { roughness: 1 }), dn ? 70 : 50); fl.frustumCulled = false; k.dyn.add(fl); if (!dn) { as = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), k.mat(0x76706c, { roughness: 1 }), 60); as.frustumCulled = false; k.dyn.add(as); } }
    k.label(V(dn ? -0.45 : 0.42, dn ? 0.36 : 0.42, 0.02), T(ERG[s.lava + ':' + s.gas][0])); return { bl, fl, as, top, dn, vielG, h, ys };
  },
  frame(s, dt, r) {
    if (!r.bl) return; uhr += Math.min(dt, 0.1); const O = new THREE.Object3D(), put = (im, i, x, y, z, q) => { O.position.set(x, y, z); O.scale.setScalar(q); O.updateMatrix(); im.setMatrixAt(i, O.matrix); };
    for (let i = 0; i < r.bl.count; i++) { const v = (uhr * (r.dn ? 0.35 : 0.05) + wuerfel(i)) % 1, y = 0.1 + v * (r.top - 0.1); put(r.bl, i, (wuerfel(i + 50) - 0.5) * (y < 0.18 ? 0.16 : 0.056), y, 0.026, (r.dn ? 0.005 : 0.007) + 0.005 * v); } r.bl.instanceMatrix.needsUpdate = true;
    if (r.fl) { const vy = r.dn ? 1.05 : 1.15, g = r.dn ? 1.5 : 1.7, tm = 2 * vy / g + 0.15; for (let i = 0; i < r.fl.count; i++) { const t = (uhr * 0.7 + wuerfel(i + 9) * tm) % tm, a = wuerfel(i + 90) * Math.PI * 2, w = (r.dn ? 0.05 + 0.16 * wuerfel(i + 7) : 0.12 + 0.5 * wuerfel(i + 7)), f = 0.7 + 0.3 * wuerfel(i + 31); put(r.fl, i, Math.cos(a) * w * t, Math.max(r.ys + 0.01, r.top + vy * f * t - g * t * t / 2), Math.sin(a) * w * t * 0.6 - 0.02, r.dn ? 0.012 : 0.014); } r.fl.instanceMatrix.needsUpdate = true; }
    if (r.as) { for (let i = 0; i < r.as.count; i++) { const v = (uhr * 0.09 + i / r.as.count) % 1, a = wuerfel(i + 200) * Math.PI * 2, w = v < 0.55 ? 0.03 + 0.05 * v : 0.06 + 0.42 * (v - 0.55); put(r.as, i, Math.cos(a) * w * wuerfel(i + 33) * 1.6, r.top + 0.02 + 0.32 * Math.min(1, v * 1.35), Math.sin(a) * w * 0.7 - 0.05, 0.035 + 0.05 * v); } r.as.instanceMatrix.needsUpdate = true; }
  }
};
window.Sims = window.Sims || {};
window.Sims.vulkan3d = makeSim({ modell });
