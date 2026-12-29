/* Excavation: layers, youngest coin, pit – lesson HS-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'graben' (n layers taken away 0…5) | 'muenze' (m coins found 1…3) | 'grube' (sauber: profile cleaned)
   seen 'n:<n>' · 'm:<m>' · 'g:<0|1>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.grabung3d(init). */
import { T, L3, V, THREE, COL, fill, nz, sg, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
const w = x => s => s.teil === x, F = [0x5b4630, 0x86694a, 0xcdb98c, 0x9c5f45, 0x6f6a52, 0xd9c79a], C = c => '#' + c.toString(16).padStart(6, '0');
const LAGE = [L3('Ackerboden', '耕土', 'ploughed soil'), L3('Mittelalter', '中世纪', 'Middle Ages'), L3('Sand vom Hochwasser', '洪水带来的沙', 'sand from a flood'), L3('Römerzeit', '罗马时期', 'Roman period'), L3('Eisenzeit', '铁器时代', 'Iron Age'), L3('gewachsener Boden', '原生土', 'natural ground')];
const FUND = [L3('Kronkorken', '啤酒瓶盖', 'bottle cap'), L3('grauer Krug', '灰色陶壶', 'grey jug'), L3('keine Funde', '没有遗物', 'no finds'), L3('Dachziegel und Münzen', '屋瓦和钱币', 'roof tiles and coins'), L3('Scherbe, von Hand geformt', '手捏的陶片', 'sherd shaped by hand')];
const K = 0.36, H0 = Z.tiefe(5) + 0.35, yOben = i => (H0 - Z.tiefe(i)) * K, GR = { x: 0.12, b: 0.34, t: 1.2 };
function profil(k, tief, sauber) {                                              // full section at the back, trench dug to the depth tief in front
  for (let i = 0; i < 6; i++) { const o = yOben(i), u = i < 5 ? yOben(i + 1) : 0; k.box(1.9, o - u, 0.35, F[i], 0, (o + u) / 2, -0.4); const vo = Math.min(o, (H0 - tief) * K); if (vo > u + 1e-4) k.box(1.9, vo - u, 0.75, F[i], 0, (vo + u) / 2, 0.15); }
  if (sauber) { const o = yOben(1), u = (H0 - GR.t) * K; k.slab(() => o, x => u + (o - u) * Math.pow(Math.abs(x - GR.x) / (GR.b / 2), 4), GR.x - GR.b / 2, GR.x + GR.b / 2, (x, y) => ({ x, y }), -0.23, -0.215, 0x4a3524, 60); }
}
const muenze = (k, x, y, z, r = 0.03) => { const o = k.cyl(r, 0.008, k.mat(0xc79a3a, { metalness: 0.6, roughness: 0.35 }), x, y, z, 28); o.rotation.x = 0.5; return o; };
function fund(k, i, y) {
  if (i === 0) { k.cyl(0.026, 0.012, k.mat(0xb8372c, { metalness: 0.4 }), 0.1, y + 0.008, 0.3, 20); return; }
  if (i === 1) { k.add(new THREE.LatheGeometry([[0.0, 0], [0.05, 0], [0.075, 0.05], [0.07, 0.1], [0.035, 0.14], [0.045, 0.17]].map(p => new THREE.Vector2(...p)), 28), new THREE.MeshStandardMaterial({ color: 0x8a8d90, roughness: 0.7, side: THREE.DoubleSide }), -0.2, y, 0.25); return; }
  if (i === 3) { for (let q = 0; q < 3; q++) { const o = k.box(0.16, 0.018, 0.11, 0xb5553a, -0.5 + q * 0.17, y + 0.02 + (q % 2) * 0.015, 0.2 + (q % 2) * 0.06); o.rotation.y = 0.3 * q; } muenze(k, 0.2, y + 0.02, 0.32); muenze(k, 0.3, y + 0.02, 0.22); return; }
  if (i === 4) { const o = k.add(new THREE.SphereGeometry(0.09, 16, 8, 0, 1.6, 1.1, 0.8), new THREE.MeshStandardMaterial({ color: 0x4a3a2c, roughness: 0.9, side: THREE.DoubleSide }), 0.1, y - 0.03, 0.25); o.rotation.z = -0.6; }
}
const modell = {
  cam: [V(0.45, 1.25, 2.35), V(0, 0.33, 0)], schem: L3('Schnitt durch den Boden', '土壤剖面', 'Section through the ground'),
  init: { teil: 'graben', n: 0, m: 1, sauber: false },
  ctl: { n: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => nz(v), label: L3('abgetragene Schichten', '已挖去的地层', 'Layers taken away'), vis: w('graben') }, m: { t: 'sl', min: 1, max: 3, step: 1, fmt: v => nz(v), label: L3('gefundene Münzen', '找到的钱币', 'Coins found'), vis: w('muenze') }, sauber: { t: 'tog', label: L3('Wand glatt abstechen', '把剖面切平整', 'Cut the wall clean'), vis: w('grube') } },
  see: s => (s.hide ? [] : s.teil === 'graben' ? ['n:' + s.n] : s.teil === 'muenze' ? ['m:' + s.m] : ['g:' + (s.sauber ? 1 : 0)]),
  ro(s) {
    if (s.teil === 'graben') return s.n ? fill(L3('{t} m tief. Zuletzt abgetragen: {l}. Gefunden: {f}.', '深 {t} m。刚挖去的一层：{l}。找到：{f}。', '{t} m deep. Taken away last: {l}. Found: {f}.'), { t: nz(Z.tiefe(s.n), 2), l: T(LAGE[s.n - 1]), f: T(FUND[s.n - 1]) }) : T(L3('Noch nichts abgetragen.', '还没有开挖。', 'Nothing taken away yet.'));
    if (s.teil === 'muenze') return fill(L3('Geprägt im Jahr {j}. Die Schicht ist frühestens {f} entstanden.', '铸造年份：{j}。这一层最早形成于 {f} 年。', 'Minted in the year {j}. The layer was formed in {f} at the earliest.'), { j: Z.GRAB.muenzen.slice(0, s.m).join(', '), f: Z.fruehestens(s.m) });
    return s.sauber ? T(L3('Dunkle Füllung: Jemand hat im Mittelalter ein Loch gegraben und wieder gefüllt.', '深色的填土：中世纪有人挖过坑，后来又填上了。', 'Dark filling: somebody dug a hole in the Middle Ages and filled it again.')) : T(L3('Eine Münze von 1340 liegt so tief wie die römischen Ziegel.', '一枚 1340 年的钱币，和罗马屋瓦埋得一样深。', 'A coin from 1340 lies as deep as the Roman tiles.'));
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    const Y = t => 14 + t * 74, n = s.teil === 'graben' ? s.n : 5;
    for (let i = 0; i < 6; i++) { const o = Z.tiefe(i), u = i < 5 ? Z.tiefe(i + 1) : 2.05; g.rect(24, Y(o), 200, Y(u) - Y(o), 'fill:' + C(F[i])); if (i < n) g.rect(110, Y(o), 114, Y(u) - Y(o), 'fill:var(--surface)'); g.tx(230, Y((o + u) / 2) + 3, i < n || s.teil !== 'graben' ? T(LAGE[i]) : '?', 9, 'start', 'var(--text)', 600); }
    if (s.teil === 'grube') { g.rect(110, Y(0), 114, Y(1.7) - Y(0), 'fill:none'); for (let i = 0; i < 5; i++) g.rect(110, Y(Z.tiefe(i)), 114, Y(Z.tiefe(i + 1)) - Y(Z.tiefe(i)), 'fill:' + C(F[i])); if (s.sauber) g.poly([[118, Y(0.3)], [124, Y(1.1)], [132, Y(1.2)], [158, Y(1.2)], [166, Y(1.1)], [172, Y(0.3)]], 'fill:#4a3524'); g.dot(145, Y(1.13), '#e2b23c', 5); g.tx(154, Y(1.13) + 3, '1340', 9, 'start', '#ffffff', 700); }
    if (s.teil === 'muenze') { const X = j => 116 + (j - 90) * 1.7; Z.GRAB.muenzen.slice(0, s.m).forEach(j => { g.dot(X(j), Y(1.15), '#e2b23c', 5); g.tx(X(j), Y(1.15) - 9, String(j), 9, 'middle', 'var(--text)', 700); }); }
  },
  build(s, k) {
    if (s.teil === 'graben') {
      const n = s.hide ? 2 : s.n; profil(k, Z.tiefe(n), false); for (let i = 0; i < (s.hide ? 0 : n); i++) k.label(V(-0.62, (yOben(i) + yOben(i + 1)) / 2 - 0.035, -0.2), T(LAGE[i])); if (n && !s.hide) fund(k, n - 1, (H0 - Z.tiefe(n)) * K); return;
    }
    if (s.teil === 'muenze') { const y = (H0 - Z.tiefe(3)) * K; profil(k, Z.tiefe(3), false); k.label(V(-0.62, (yOben(3) + yOben(4)) / 2, 0.55), T(LAGE[3])); Z.GRAB.muenzen.slice(0, s.hide ? 0 : s.m).forEach((j, i) => { const x = -0.35 + i * 0.45, z = [0.25, 0.05, 0.35][i]; muenze(k, x, y + 0.035, z, 0.055); k.label(V(x, y + 0.08, z), String(j)); }); return; }
    const y = (H0 - GR.t) * K; profil(k, Z.tiefe(4), !s.hide && s.sauber); muenze(k, GR.x, y + 0.045, -0.2, 0.04).rotation.x = Math.PI / 2 - 0.2; k.label(V(GR.x, y + 0.08, -0.18), '1340'); for (let q = 0; q < 3; q++) { const o = k.box(0.15, 0.02, 0.05, 0xb5553a, -0.55 + q * 0.22, yOben(3) - 0.07 - (q % 2) * 0.03, -0.215); o.rotation.z = 0.12 * (q - 1); } k.label(V(-0.75, yOben(3) - 0.1, -0.2), T(LAGE[3])); k.label(V(-0.75, yOben(1) - 0.09, -0.2), T(LAGE[1]));
  }
};
window.Sims = window.Sims || {};
window.Sims.grabung3d = makeSim({ modell });
