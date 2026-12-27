/* The flower and how a cherry is made – lesson J-B01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'bau' (cut-open cherry blossom, one part highlighted) | 'weg' (from pollen to fruit)
   bau: was 'kelch' | 'krone' | 'staub' | 'stempel'                              seen 'b:<was>'
   weg: pollen 'kein' | 'apfel' | 'kirsche' (from another cherry tree), p 0…100 step 5
        0 landing · 25 pollen tube · 50 fertilisation · 75 petals fall · 100 fruit (only with cherry pollen)     seen 'w:<pollen>' at p = 100
   Registers window.Sims.bluete3d(init). */
import { THREE, T, L3, V, COL, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const TEIL = { kelch: [L3('Kelchblätter', '萼片', 'sepals'), L3('schützen die Knospe', '保护花蕾', 'protect the bud')], krone: [L3('Kronblätter', '花瓣', 'petals'), L3('locken Insekten an', '吸引昆虫', 'attract insects')], staub: [L3('Staubblätter', '雄蕊', 'stamens'), L3('bilden den Pollen', '产生花粉', 'make the pollen')], stempel: [L3('Stempel', '雌蕊', 'pistil'), L3('Narbe, Griffel, Fruchtknoten', '柱头、花柱、子房', 'stigma, style, ovary')] };
const POL = { kein: L3('kein Pollen', '没有花粉', 'no pollen'), apfel: L3('vom Apfelbaum', '来自苹果树', 'from an apple tree'), kirsche: L3('von einem anderen Kirschbaum', '来自另一棵樱桃树', 'from another cherry tree') };
const gut = s => s.pollen === 'kirsche', st5 = p => (p < 20 ? 0 : p < 45 ? 1 : p < 65 ? 2 : p < 90 ? 3 : 4);
const PH = { kirsche: [L3('Pollen landet auf der Narbe', '花粉落在柱头上', 'pollen lands on the stigma'), L3('Der Pollenschlauch wächst', '花粉管生长', 'the pollen tube grows'), L3('Befruchtung', '受精', 'fertilisation'), L3('Die Kronblätter fallen ab', '花瓣凋落', 'the petals fall'), L3('Eine Kirsche mit Kern', '一颗有核的樱桃', 'a cherry with a stone')],
  apfel: [L3('Pollen landet auf der Narbe', '花粉落在柱头上', 'pollen lands on the stigma'), L3('Er passt nicht: kein Schlauch', '不匹配：不长花粉管', 'it does not match: no tube'), L3('keine Befruchtung', '没有受精', 'no fertilisation'), L3('Die Kronblätter fallen ab', '花瓣凋落', 'the petals fall'), L3('Die Blüte vertrocknet', '花干枯了', 'the flower withers')],
  kein: [L3('Die Narbe bleibt leer', '柱头上空空的', 'the stigma stays empty'), L3('nichts wächst', '什么也不长', 'nothing grows'), L3('keine Befruchtung', '没有受精', 'no fertilisation'), L3('Die Kronblätter fallen ab', '花瓣凋落', 'the petals fall'), L3('Die Blüte vertrocknet', '花干枯了', 'the flower withers')] };
const bau = s => s.teil === 'bau';
function blatt(l, w, bow) { // curved petal along +x, thin
  const g = new THREE.PlaneGeometry(1, 1, 16, 10), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) { const u = P.getX(i) + 0.5, v = P.getY(i) * 2, b = w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.06 + 0.86 * Math.pow(u, 0.75))), 0.8); P.setXYZ(i, u * l, bow * (u * u * 0.9 + v * v * 0.25 * Math.sin(Math.PI * u)), v * b / 2); }
  g.computeVertexNormals(); return g;
}
const modell = {
  cam: [V(0.3, 1.5, 1.62), V(0, 0.5, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'bau', was: 'krone', pollen: 'kein', p: 0 },
  ctl: {
    was: { t: 'seg', many: true, label: L3('Teil der Blüte', '花的部分', 'Part of the flower'), opts: Object.keys(TEIL).map(x => [x, TEIL[x][0]]), vis: bau },
    pollen: { t: 'seg', many: true, label: L3('Pollen auf der Narbe', '柱头上的花粉', 'Pollen on the stigma'), opts: Object.keys(POL).map(x => [x, POL[x]]), vis: s => !bau(s), on: s => { s.p = 0; } },
    p: { t: 'sl', min: 0, max: 100, step: 5, fmt: v => v + ' %', label: L3('Zeit', '时间', 'Time'), vis: s => !bau(s) }
  },
  see: s => (s.hide ? [] : bau(s) ? ['b:' + s.was] : s.p === 100 ? ['w:' + s.pollen] : []),
  ro: s => (bau(s) ? T(TEIL[s.was][0]) + ': ' + T(TEIL[s.was][1]) : T(PH[s.pollen][st5(s.p)])),
  draw(s, g) {
    if (bau(s)) { Object.keys(TEIL).forEach((x, i) => { const y = 38 + i * 36, k = !s.hide && s.seen.includes('b:' + x), a = x === s.was; if (a) g.rect(8, y - 19, 324, 32, 'fill:var(--line);opacity:.5'); g.tx(20, y + 2, T(TEIL[x][0]), 10.5, 'start', 'var(--text)', 700); g.tx(128, y + 2, k ? T(TEIL[x][1]) : '?', 9.5, 'start', k ? 'var(--text)' : 'var(--muted)'); }); return; }
    const q = st5(s.p), P = PH[s.pollen];
    P.forEach((t, i) => { const y = 24 + i * 24, an = !s.hide && i <= q; g.dot(24, y, an ? (gut(s) || i === 3 ? COL.green : COL.grey) : 'var(--line)', 5); if (i < 4) g.line(24, y + 6, 24, y + 18, 'stroke:var(--line);stroke-width:2'); g.tx(38, y + 3.5, an ? T(t) : '…', 10, 'start', an ? 'var(--text)' : 'var(--muted)', i === q ? 700 : 500); });
    if (s.hide) return; const F = [[L3('Fruchtknoten', '子房', 'ovary'), L3('Kirsche', '樱桃', 'cherry')], [L3('Samenanlage', '胚珠', 'ovule'), L3('Samen im Kern', '核里的种子', 'seed in the stone')]];
    F.forEach((f, i) => g.tx(24, 152 + i * 16, T(f[0]) + ' → ' + (s.seen.includes('w:' + s.pollen) ? (gut(s) ? T(f[1]) : T(L3('stirbt ab', '枯死', 'dies'))) : '?'), 9.5, 'start', 'var(--text)', 600));
  },
  build(s, k) {
    const B = bau(s), q = B ? 0 : s.p, hell = x => !B || s.was === x || s.hide, C = (x, c) => (hell(x) ? k.mat(c, { side: THREE.DoubleSide, roughness: 0.7 }) : k.mat(0xb9bdb4, { side: THREE.DoubleSide, transparent: true, opacity: 0.32, depthWrite: false }));
    const Y = 0.42, tot = !B && !gut(s) && q >= 90, fr = !B && gut(s) ? Math.max(0, (q - 65) / 35) : 0, fall = B ? 0 : Math.max(0, Math.min(1, (q - 60) / 20)), welk = tot ? 0x9a8152 : null;
    k.tube([V(-0.12, 0, 0), V(-0.05, 0.16, 0), V(0, 0.32, 0)], 0.018, k.mat(welk || 0x6a8f3f)); k.cyl(0.32, 0.02, 0x59636b, -0.1, 0.01, 0, 48);
    /* cup, cut open towards the viewer */
    const cup = [[0.018, 0], [0.07, 0.03], [0.105, 0.1], [0.115, 0.17]].map(a => new THREE.Vector2(a[0], a[1])), geo = new THREE.LatheGeometry(cup, 40, Math.PI * 0.32, Math.PI * 1.36);
    if (fr < 0.35) k.add(geo, C('kelch', welk || 0x7f9f4a), 0, Y - 0.1, 0);
    const winkel = [0.5, 1.0, 1.5, 2.0].map(a => a * Math.PI * 0.5 + 0.62), ring = i => Math.PI * 0.4 + i * Math.PI * 1.2 / 4;
    for (let i = 0; i < 5; i++) { const a = ring(i), G = new THREE.Group(); G.position.set(Math.sin(a) * 0.11, Y + 0.06, Math.cos(a) * 0.11); G.rotation.y = a - Math.PI / 2; k.dyn.add(G);
      if (fr < 0.35) { const m = new THREE.Mesh(blatt(0.16, 0.075, -0.09), C('kelch', welk || 0x6d8f3c)); m.castShadow = true; G.add(m); }
      if (fall < 1) { const m = new THREE.Mesh(blatt(0.42, 0.42, 0.09), C('krone', 0xf6e3e8)); m.castShadow = hell('krone'); m.position.set(fall * 0.12, 0.012 - fall * 0.3, 0); m.rotation.z = -fall * 1.1; if (fall) { m.material.transparent = true; m.material.opacity = 1 - fall * 0.7; } G.add(m); }
      else { const m = new THREE.Mesh(blatt(0.3, 0.26, 0.05), k.mat(0xe9cfc9, { side: THREE.DoubleSide })); m.position.set(0.22 + 0.05 * (i % 3), -Y - 0.03, 0); G.add(m); } }
    if (fr < 0.35) for (let i = 0; i < 12; i++) { const a = Math.PI * 0.42 + i * Math.PI * 1.16 / 11, h = 0.23 + 0.05 * ((i * 5) % 3) / 2, r = 0.17 + 0.03 * (i % 2), e = V(Math.sin(a) * r, Y + 0.06 + h * (1 - fall * 0.25), Math.cos(a) * r); k.tube([V(Math.sin(a) * 0.105, Y + 0.05, Math.cos(a) * 0.105), V(Math.sin(a) * 0.14, Y + 0.16, Math.cos(a) * 0.14), e], 0.005, C('staub', welk || 0xf2ead2)); const an = k.ball(0.019, C('staub', welk || 0xe0a92e), e.x, e.y, e.z); an.scale.y = 1.3; }
    /* pistil: ovary, style, stigma – ovary shown in section with the ovule */
    const S = x => C('stempel', x), oy = Y - 0.02, R = 0.052 + fr * 0.15, fc = new THREE.Color(0x9dbb5b).lerp(new THREE.Color(0xc22a33), fr);
    const ov = k.add(new THREE.SphereGeometry(R, 40, 26, Math.PI * 0.75, Math.PI * 1.45), hell('stempel') ? k.mat(tot ? 0x9a8152 : fc.getHex(), { side: THREE.DoubleSide, roughness: 0.35 }) : S(0), 0, oy, 0); ov.scale.y = fr > 0 ? 1 : 1.2; if (tot) ov.scale.set(0.7, 0.8, 0.7);
    if (fr > 0) { const fl = k.add(new THREE.SphereGeometry(R * 0.93, 40, 26, Math.PI * 0.75, Math.PI * 1.45), k.mat(0xe0696a, { side: THREE.DoubleSide }), 0, oy, 0); fl.castShadow = false; const ke = k.add(new THREE.SphereGeometry(R * 0.5, 32, 20, Math.PI * 0.75, Math.PI * 1.45), k.mat(0xc9a06a, { side: THREE.DoubleSide }), 0, oy, 0); ke.castShadow = false; const sa = k.ball(R * 0.3, k.mat(0xf0dcb0), 0, oy, 0); sa.scale.y = 1.25; }
    else { const e = k.ball(0.021, tot ? k.mat(0x7d6a45) : S(0xf4efd9), 0, oy, 0.006); e.scale.y = 1.3; }
    const NY = Y + 0.33;
    if (fr < 0.35) { k.cyl(0.012, 0.29, S(welk || 0xb9cf7c), 0, Y + 0.185, 0); const n = k.cyl(0.036, 0.022, S(welk || 0xd5dc8b), 0, NY, 0); n.scale.z = 0.9; }
    if (!B && s.pollen !== 'kein' && q < 88 && fr < 0.35) { const c = gut(s) ? 0xe0a92e : 0x3f8f9a; [[-0.018, 0.006], [0.014, 0.012], [0, -0.014]].forEach(d => k.ball(0.011, k.mat(c), d[0], NY + 0.02 + Math.max(0, (15 - q) / 15) * 0.22, d[1])); if (gut(s) && q >= 15) { const l = Math.min(1, (q - 15) / 35), y1 = NY + 0.015 - l * (NY - oy - 0.02), o = k.tube([V(0, NY + 0.015, 0.017), V(0.002, (NY + y1) / 2, 0.018), V(0, y1, l > 0.95 ? 0.02 : 0.018)], 0.0045, k.mat(0xd0761c)); if (o) o.renderOrder = 3; if (q >= 45 && q < 65) k.ball(0.012, new THREE.MeshStandardMaterial({ color: 0xffd23c, emissive: 0xffb400, emissiveIntensity: 0.8 }), 0, oy + 0.004, 0.034); } }
    if (s.hide) return null;
    if (B) { const L = { kelch: V(0.2, 0.36, 0.14), krone: V(-0.36, 0.7, 0), staub: V(0.2, 0.8, 0), stempel: V(0, NY + 0.03, 0) }; k.label(L[s.was], T(TEIL[s.was][0])); if (s.was === 'stempel') { k.label(V(0.16, oy - 0.03, 0.08), T(L3('Fruchtknoten', '子房', 'ovary'))); } }
    else { if (fr >= 0.35) k.label(V(0.02, oy + R + 0.02, 0), T(fr > 0.8 ? L3('Kirsche', '樱桃', 'cherry') : L3('junge Frucht', '幼果', 'young fruit'))); else { k.label(V(0.1, NY + 0.01, 0), T(L3('Narbe', '柱头', 'stigma'))); k.label(V(0.2, oy - 0.04, 0.08), T(L3('Fruchtknoten', '子房', 'ovary'))); } }
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.bluete3d = makeSim({ modell });
