/* Satellite navigation – lesson TG-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'kugeln' (n 1…4 satellites with a known distance) | 'uhr' (korr 0…10 µs correction of the receiver clock, which is 7 µs fast; flat picture with three satellites)
   seen 'n:<n>' · 'k:<korr>'      numbers from technik/shared/geraete.js
   Registers window.Sims.gps3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
import * as G from '../../shared/geraete.js';
const w = x => s => s.teil === x, uhr = { t: 0 }, ZIEL = V(0.13, 0.30, 0.22), SAT = [V(-0.62, 1.0, 0.1), V(0.62, 1.08, -0.12), V(0.1, 0.98, 0.72), V(0.05, 1.18, -0.5)], FB = [0x2f6fae, 0xc44832, 0x2e8a6e, 0xb8862b], FC = ['#2f6fae', '#c44832', '#2e8a6e', '#b8862b'];
const S2 = [[60, 26], [292, 40], [150, 176]], P2 = [168, 96], fehler = s => G.strecke(G.UHRFEHLER - s.korr), WAS = [L3('irgendwo auf einer Kugel', '在一个球面的某处', 'somewhere on a sphere'), L3('irgendwo auf einem Kreis', '在一个圆的某处', 'somewhere on a circle'), L3('einer von zwei Punkten', '两个点中的一个', 'one of two points'), L3('genau ein Punkt', '唯一的一个点', 'exactly one point')];
const kreis = (a, b) => { const A = SAT[a], B = SAT[b], ra = A.distanceTo(ZIEL), rb = B.distanceTo(ZIEL), d = B.clone().sub(A), L = d.length(), h = (ra * ra - rb * rb + L * L) / (2 * L), n = d.normalize(), c = A.clone().addScaledVector(n, h), r = Math.sqrt(Math.max(0, ra * ra - h * h)); return { c, r, n }; };
const modell = {
  cam: [V(2.0, 1.15, 2.25), V(0.05, 0.62, 0.05)], schem: s => (s.teil === 'kugeln' ? L3('Wo kannst du sein?', '你可能在哪里？', 'Where can you be?') : L3('Drei Abstandskreise auf der Karte', '地图上的三个距离圆', 'Three distance circles on the map')),
  init: { teil: 'kugeln', n: 1, korr: 0 },
  ctl: { n: { t: 'seg', label: L3('Satelliten', '卫星', 'Satellites'), opts: [[1, '1'], [2, '2'], [3, '3'], [4, '4']], vis: w('kugeln') }, korr: { t: 'sl', min: 0, max: 10, step: 1, fmt: v => `${v} µs`, label: L3('Uhr des Handys zurückstellen um', '把手机的钟拨慢', 'Set the phone clock back by'), vis: w('uhr') } },
  see: s => (s.hide ? [] : [s.teil === 'kugeln' ? 'n:' + s.n : 'k:' + s.korr]),
  ro(s) { if (s.teil === 'kugeln') return fill(L3('{n}: {w}', '{n}：{w}', '{n}: {w}'), { n: s.n === 1 ? T(L3('1 Abstand', '1 个距离', '1 distance')) : fill(L3('{k} Abstände', '{k} 个距离', '{k} distances'), { k: s.n }), w: T(WAS[s.n - 1]) }); const f = fehler(s); return Math.abs(f) < 1e-9 ? T(L3('Die Kreise treffen sich in einem Punkt: Die Uhr stimmt.', '三个圆交于一点：钟准了。', 'The circles meet in one point: the clock is right.')) : fill(L3('Jeder Abstand ist um {f} km zu {w}. Die Kreise treffen sich nicht.', '每个距离都{w}了 {f} km。三个圆不交于一点。', 'Every distance is {f} km too {w}. The circles do not meet.'), { f: nz(Math.abs(f), 1), w: T(f > 0 ? L3('groß', '大', 'long') : L3('klein', '小', 'short')) }); },
  draw(s, g) {
    if (s.teil === 'kugeln') { SAT.slice(0, 4).forEach((_, i) => { const an = i < s.n; g.dot(40, 34 + i * 34, an ? FC[i] : 'var(--line)', 7); if (an && !s.hide) g.tx(56, 38 + i * 34, T(WAS[i]), 12, 'start', i === s.n - 1 ? 'var(--text)' : 'var(--muted)', i === s.n - 1 ? 700 : 500); }); if (s.hide) g.tx(190, 100, '?', 28, 'middle', COL.red, 700); return; }
    const f = s.hide ? 0 : fehler(s) * 9; S2.forEach(([x, y], i) => { const r = Math.hypot(x - P2[0], y - P2[1]) + f; if (!s.hide) g.s.el('circle', { cx: x, cy: y, r, style: `fill:none;stroke:${FC[i]};stroke-width:2` }); g.rect(x - 5, y - 5, 10, 10, 'fill:' + FC[i]); }); if (s.hide) g.tx(170, 100, '?', 28, 'middle', COL.red, 700); else if (!f) g.dot(P2[0], P2[1], 'var(--text)', 5);
  },
  build(s, k) {
    uhr.t = 0; const sat = (p, c) => { k.box(0.05, 0.05, 0.05, 0xd9dee2, p.x, p.y, p.z); [-1, 1].forEach(i => k.box(0.09, 0.004, 0.04, 0x28508f, p.x + i * 0.075, p.y, p.z)); k.ball(0.014, c, p.x, p.y - 0.036, p.z); };
    if (s.teil === 'kugeln') {
      const R = 0.62; k.add(new THREE.SphereGeometry(R, 48, 32), 0x3f78a8, 0, -0.27, 0); [[0.1, 0.5, 0.3], [-0.35, 0.42, 0.25], [0.3, 0.45, -0.25]].forEach(([x, y, z], i) => { const q = V(x, y, z).normalize().multiplyScalar(R * 0.965); k.add(new THREE.SphereGeometry(R * 0.2 - i * 0.02, 20, 14), 0x6f9a5a, q.x, q.y - 0.27, q.z).scale.set(1, 0.6, 1); });
      if (s.hide) { SAT.slice(0, s.n).forEach((p, i) => sat(p, FB[i])); k.label(V(0, 0.95, 0), '?'); return null; }
      SAT.slice(0, s.n).forEach((p, i) => { sat(p, FB[i]); const r = p.distanceTo(ZIEL); if (s.n < 3 || i < 3) k.add(new THREE.SphereGeometry(r, 48, 32), k.glass(FB[i], s.n === 1 ? 0.22 : s.n === 2 ? 0.14 : 0.07), p.x, p.y, p.z, false); k.rod(p, ZIEL, 0.003, FB[i]); });
      if (s.n >= 2) { const { c, r, n } = kreis(0, 1), o = k.add(new THREE.TorusGeometry(r, s.n === 2 ? 0.01 : 0.004, 10, 90), k.mat(0xffc02e, { emissive: 0xffa000, emissiveIntensity: 0.5 }), c.x, c.y, c.z); o.quaternion.setFromUnitVectors(V(0, 0, 1), n);
        if (s.n === 3) { const m = SAT[1].clone().sub(SAT[0]).cross(SAT[2].clone().sub(SAT[0])).normalize(), d = ZIEL.clone().sub(SAT[0]).dot(m), q = ZIEL.clone().addScaledVector(m, -2 * d); k.ball(0.028, 0xe0442e, q.x, q.y, q.z); k.label(q.clone().add(V(0, 0.04, 0)), T(L3('oder hier (im Weltraum)', '或者这里（在太空中）', 'or here (in space)'))); } }
      if (s.n >= 3) k.ball(0.028, 0xe0442e, ZIEL.x, ZIEL.y, ZIEL.z); if (s.n === 4) k.label(ZIEL.clone().add(V(0, 0.03, 0)), T(L3('hier', '在这里', 'here'))); return null;
    }
    const m = 0.0052, Q = ([x, y], h) => V((x - 170) * m, h, (y - 98) * m); k.box(1.75, 0.02, 1.0, 0xcfdcc4, 0, 0.01, 0); [[-0.5, 0.2, 0.3], [0.45, -0.25, 0.24], [0.5, 0.3, 0.2]].forEach(([x, z, r]) => k.cyl(r * 0.7, 0.004, 0xb5cda5, x, 0.022, z, 36)); const f = s.hide ? 0 : fehler(s) * 9; S2.forEach((p, i) => { const r = (Math.hypot(p[0] - P2[0], p[1] - P2[1]) + f) * m, q = Q(p, 0.03); if (!s.hide) { const o = k.add(new THREE.TorusGeometry(r, 0.006, 8, 120), FB[i], q.x, q.y, q.z); o.rotation.x = Math.PI / 2; } sat(Q(p, 0.32), FB[i]); k.rod(Q(p, 0.03), Q(p, 0.28), 0.002, FB[i]); });
    const z = Q(P2, 0.03); if (!s.hide) { k.box(0.045, 0.09, 0.012, 0x23292f, z.x, 0.07, z.z); k.box(0.036, 0.074, 0.014, 0x8fd0ff, z.x, 0.07, z.z); } if (!f && !s.hide) k.ball(0.022, 0x35b36a, z.x, 0.15, z.z); if (s.hide) k.label(V(0, 0.4, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.gps3d = makeSim({ modell });
