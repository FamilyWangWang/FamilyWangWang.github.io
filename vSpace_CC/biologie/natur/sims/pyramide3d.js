/* Energy pyramid – lesson J-C01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'pyr' | 'teller'
   pyr:    n levels 1…4 (grass, grasshopper, frog, stork), eff 5…20 % step 5 passed on per level; start 10 000 kJ per m² and year
           the area of each slab is proportional to its energy                 seen 'p:<n>:<eff>'
   teller: kost 'brot' | 'rind' | 'hecht': plant energy needed for 10 000 kJ on your plate, with 10 % per level → factor 1, 10, 1000   seen 't:<kost>'
   Registers window.Sims.pyramide3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const E0 = 10000, stufe = (i, eff) => E0 * Math.pow(eff / 100, i);
const NAME = [L3('Gras', '草', 'grass'), L3('Heuschrecken', '蝗虫', 'grasshoppers'), L3('Frösche', '青蛙', 'frogs'), L3('Störche', '鹳', 'storks')], FARB = [0x5f9c3c, 0xb8b04a, 0x3f8a6a, 0xd8d2c4], F2 = ['#5f9c3c', '#b8a43a', '#2e8a6e', '#c44832'];
const KOST = { brot: [L3('Brot', '面包', 'bread'), 1, L3('Getreide → du', '谷物 → 你', 'grain → you')], rind: [L3('Rindfleisch', '牛肉', 'beef'), 10, L3('Gras → Rind → du', '草 → 牛 → 你', 'grass → cattle → you')], hecht: [L3('Hecht', '狗鱼', 'pike'), 1000, L3('Algen → Kleinkrebse → kleine Fische → Hecht → du', '藻类 → 小型甲壳动物 → 小鱼 → 狗鱼 → 你', 'algae → tiny crustaceans → small fish → pike → you')] };
const pyr = s => s.teil === 'pyr', kj = x => sg(x, x < 9.95 && Math.abs(x - Math.round(x)) > 0.01 ? 2 : 0) + ' kJ';
const modell = {
  cam: [V(1.0, 1.15, 1.75), V(0, 0.3, 0)], schem: L3('Energie', '能量', 'Energy'),
  init: { teil: 'pyr', n: 1, eff: 10, kost: 'brot' },
  ctl: {
    n: { t: 'sl', min: 1, max: 4, step: 1, label: L3('Stufen', '级数', 'Levels'), vis: pyr },
    eff: { t: 'sl', min: 5, max: 20, step: 5, fmt: v => v + ' %', label: L3('So viel wird weitergegeben', '传给下一级的比例', 'Share that is passed on'), vis: pyr },
    kost: { t: 'seg', label: L3('Auf dem Teller', '盘子里', 'On the plate'), opts: Object.keys(KOST).map(x => [x, KOST[x][0]]), vis: s => !pyr(s) }
  },
  see: s => (s.hide ? [] : [pyr(s) ? `p:${s.n}:${s.eff}` : 't:' + s.kost]),
  ro: s => (pyr(s) ? NAME.slice(0, s.n).map((n, i) => T(n) + ' ' + kj(stufe(i, s.eff))).join(' → ') : T(KOST[s.kost][2]) + ' · ' + fill(L3('10 000 kJ auf dem Teller ← {e} kJ in Pflanzen', '盘子里 10 000 kJ ← 植物中 {e} kJ', '10,000 kJ on the plate ← {e} kJ in plants'), { e: sg(E0 * KOST[s.kost][1]) })),
  draw(s, g) {
    if (pyr(s)) { g.tx(170, 18, T(L3('Energie je m² und Jahr', '每平方米每年的能量', 'energy per m² and year')), 9.5, 'middle', 'var(--text)', 700);
      for (let i = 0; i < 4; i++) { const y = 148 - i * 34, an = !s.hide && i < s.n, w = Math.max(1.2, 170 * stufe(i, s.eff) / E0); g.tx(96, y + 4, T(NAME[i]), 9.5, 'end', i < s.n ? 'var(--text)' : 'var(--muted)', 700); if (!an) { if (i < s.n || s.hide) g.tx(104, y + 4, '?', 11, 'start'); continue; } g.rect(102, y - 11, w, 22, 'fill:' + F2[i]); g.tx(102 + w + 6 > 270 ? 110 : 102 + w + 6, y + 4, kj(stufe(i, s.eff)), 10, 'start', w > 160 ? '#fff' : 'var(--text)', 700); } return; }
    g.tx(170, 18, T(L3('Pflanzen für 10 000 kJ auf dem Teller', '盘子里的 10 000 kJ 需要多少植物', 'plants for 10,000 kJ on the plate')), 9.5, 'middle', 'var(--text)', 700);
    Object.keys(KOST).forEach((x, i) => { const y = 56 + i * 44, k = !s.hide && s.seen.includes('t:' + x); if (x === s.kost) g.rect(8, y - 20, 324, 36, 'fill:var(--line);opacity:.5'); g.tx(20, y + 3, T(KOST[x][0]), 11, 'start', 'var(--text)', 700); g.tx(322, y + 3, k ? sg(E0 * KOST[x][1]) + ' kJ' + (i ? '  (× ' + sg(KOST[x][1]) + ')' : '') : '?', 11, 'end', k ? 'var(--text)' : 'var(--muted)', 700); });
  },
  build(s, k) {
    const halm = (P, h) => { const im = new THREE.InstancedMesh(new THREE.ConeGeometry(0.007, h, 5).translate(0, h / 2, 0), k.mat(0x4f8a34), P.length), O = new THREE.Object3D(); P.forEach((p, i) => { O.position.set(p[0], p[1], p[2]); O.rotation.set(0.25 * Math.sin(i * 7.1), 0, 0.25 * Math.cos(i * 3.7)); O.updateMatrix(); im.setMatrixAt(i, O.matrix); }); im.castShadow = true; k.dyn.add(im); };
    if (pyr(s)) {
      const H = 0.13, W = 1.05; k.box(1.15, 0.03, 1.15, 0x59636b, 0, 0.015, 0);
      for (let i = 0; i < (s.hide ? 1 : s.n); i++) { const w = W * Math.sqrt(stufe(i, s.eff) / E0); k.box(w, H - 0.006, w, FARB[i], 0, 0.03 + H * (i + 0.5), 0); if (!s.hide || !i) k.label(V(i ? w / 2 + 0.17 : 0.3, 0.03 + H * (i + 0.45), i ? 0 : W / 2 + 0.02), T(NAME[i])); }
      const in2 = s.n > 1 && !s.hide ? W * Math.sqrt(s.eff / 100) / 2 + 0.03 : 0, P = []; for (let i = 0; i < 420; i++) { const x = ((i * 0.6180339) % 1 - 0.5) * W * 0.97, z = ((i * 0.7548777) % 1 - 0.5) * W * 0.97; if (Math.max(Math.abs(x), Math.abs(z)) > in2) P.push([x, 0.03 + H - 0.004, z]); } halm(P, 0.055); return null;
    }
    /* plate and the field behind it: area of the field ∝ plant energy, 1000 → 1.2 m side in the model */
    const f = s.hide ? 0 : KOST[s.kost][1], w = 1.25 * Math.sqrt(f / 1000); k.box(1.75, 0.02, 1.45, 0x7f8a90, 0, 0.01, 0);
    if (f) { k.box(w, 0.035, w, 0x5f9c3c, -0.2, 0.037, -0.05); const P = [], n = Math.min(500, Math.max(3, Math.round(f / 2))); for (let i = 0; i < n; i++) P.push([-0.2 + ((i * 0.6180339 + 0.3) % 1 - 0.5) * w * 0.94, 0.053, -0.05 + ((i * 0.7548777 + 0.4) % 1 - 0.5) * w * 0.94]); halm(P, 0.07); k.label(V(-0.2, 0.2, -0.05), T(L3('nötige Pflanzen', '需要的植物', 'plants needed'))); }
    const px = 0.66, pz = 0.12; k.cyl(0.19, 0.02, 0xf3efe6, px, 0.035, pz, 48); k.cyl(0.14, 0.006, 0xe2ddd0, px, 0.047, pz, 48);
    if (s.kost === 'brot') { const b = k.box(0.15, 0.03, 0.12, 0xb98046, px, 0.068, pz); b.rotation.y = 0.4; const c = k.box(0.13, 0.004, 0.1, 0xe8cf9f, px, 0.085, pz); c.rotation.y = 0.4; } else if (s.kost === 'rind') { const b = k.ball(0.085, 0x7a4030, px, 0.07, pz); b.scale.set(1.05, 0.3, 0.75); } else { const b = k.ball(0.1, 0x7d8f63, px - 0.01, 0.075, pz); b.scale.set(1.15, 0.3, 0.42); const t = k.add(new THREE.ConeGeometry(0.05, 0.08, 4), 0x6d7f55, px + 0.12, 0.075, pz); t.rotation.z = Math.PI / 2; t.scale.z = 0.35; }
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.pyramide3d = makeSim({ modell });
