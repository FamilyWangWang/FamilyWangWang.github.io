/* Surface tension and capillarity – lesson M-B17, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'muenze' (n drops on a coin, seife) | 'rohr' (three tubes of radius 1, 0.5, 0.25 mm; wand 'glas' | 'wachs'; seife), r tube looked at
   seen 'max:<seife>' when the coin overflows · 'r:<wand>:<seife>:<r>'. h = 2 γ cos θ / (ρ g r), γ water 0.073, with soap 0.029 N/m; wax: contact angle 110°. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, becher, GLAS } from '../../../shared/labor3.js';
const MAX = s => (s.seife ? 18 : 36), w = x => s => s.teil === x, voll = s => s.n > MAX(s), hoehe = (s, r = s.r) => 2 * (s.seife ? 0.029 : 0.073) * (s.wand === 'wachs' ? -0.342 : 1) / (1000 * 9.81 * r / 1000) * 1000;
const plus = x => s => { s.n = Math.min(MAX(s) + 1, s.n + x); };
const modell = {
  cam: [V(0.35, 0.85, 1.9), V(0, 0.36, 0)], schem: s => (s.teil === 'muenze' ? L3('Seitenansicht der Münze', '硬币的侧面', 'Side view of the coin') : L3('Steighöhe in mm', '上升高度（mm）', 'Rise in mm')),
  init: { teil: 'muenze', n: 0, seife: false, wand: 'glas', r: 1 },
  ctl: {
    p1: { t: 'btn', label: L3('+ 1 Tropfen', '+ 1 滴', '+ 1 drop'), vis: w('muenze') }, p5: { t: 'btn', label: L3('+ 5 Tropfen', '+ 5 滴', '+ 5 drops'), vis: w('muenze') }, ab: { t: 'btn', label: L3('Münze abtrocknen', '擦干硬币', 'Dry the coin'), vis: w('muenze') },
    r: { t: 'seg', label: L3('Innenradius', '内半径', 'Inner radius'), opts: [[1, '1 mm'], [0.5, L3('0,5 mm', '0.5 mm', '0.5 mm')], [0.25, L3('0,25 mm', '0.25 mm', '0.25 mm')]], vis: w('rohr') },
    wand: { t: 'seg', label: L3('Innenwand', '管内壁', 'Inner wall'), opts: [['glas', L3('sauberes Glas', '干净的玻璃', 'clean glass')], ['wachs', L3('mit Wachs überzogen', '涂了蜡', 'coated with wax')]], vis: w('rohr') },
    seife: { t: 'tog', label: L3('Ein Tropfen Spülmittel im Wasser', '水里加一滴洗洁精', 'A drop of washing-up liquid in the water'), on: s => { s.n = 0; } }
  },
  act: { p1: plus(1), p5: plus(5), ab: s => { s.n = 0; } },
  see: s => (s.hide ? [] : s.teil === 'muenze' ? (voll(s) ? ['max:' + Number(s.seife)] : []) : ['r:' + s.wand + ':' + Number(s.seife) + ':' + s.r]),
  ro: s => (s.teil === 'muenze' ? (voll(s) ? fill(L3('Übergelaufen beim {n}. Tropfen!', '第 {n} 滴时溢出了！', 'Overflowed at drop {n}!'), { n: s.n }) : fill(L3('{n} Tropfen auf der Münze', '硬币上有 {n} 滴', '{n} drops on the coin'), { n: s.n })) : fill(L3('Radius {r} mm: {h} mm', '半径 {r} mm：{h} mm', 'Radius {r} mm: {h} mm'), { r: nz(s.r, 2), h: nz(hoehe(s), 1) })),
  draw(s, g) {
    if (s.teil === 'muenze') { const q = voll(s) ? 0.12 : s.n / 36, H = 8 + 52 * q, b = 118; g.rect(70, b, 200, 16, 'fill:#c79a3a'); g.line(20, b + 17, 320, b + 17, 'stroke:var(--text)'); if (!s.hide && s.n) { const p = []; for (let i = 0; i <= 40; i++) { const x = i / 40 * 2 - 1; p.push([170 + x * 99, b - H * Math.pow(1 - Math.abs(x) ** 3.2, 0.5)]); } g.poly(p, 'fill:#8cc3dd;stroke:' + COL.blue + ';stroke-width:2'); if (voll(s)) [[45, 12], [290, 16]].forEach(([x, r]) => g.s.el('ellipse', { cx: x, cy: b + 14, rx: r, ry: 4, style: 'fill:#8cc3dd;stroke:' + COL.blue })); } g.tx(170, 160, s.hide ? '?' : s.n + ' ' + T(L3('Tropfen', '滴', 'drops')), 13, 'middle', 'var(--text)', 700); return; }
    const y0 = 118, M = 1.6; g.line(24, y0, 326, y0, 'stroke:' + COL.blue + ';stroke-width:2'); g.tx(26, y0 + 14, T(L3('Wasserspiegel', '水面', 'water level')), 10, 'start', COL.blue, 600);
    [1, 0.5, 0.25].forEach((r, i) => { const x = 110 + i * 85, v = hoehe(s, r), da = !s.hide && s.seen.includes('r:' + s.wand + ':' + Number(s.seife) + ':' + r), b = 5 + r * 11; g.rect(x - b, 8, 2 * b, 152, 'fill:none;stroke:' + (s.r === r ? COL.red : 'var(--muted)') + ';stroke-width:' + (s.r === r ? 2 : 1.2)); if (da) { const y = y0 - v * M; g.rect(x - b + 1, Math.min(y, 158), 2 * b - 2, 159 - Math.min(y, 158), 'fill:' + COL.blue + ';opacity:.5'); g.tx(x + b + 4, Math.max(18, y + 4), nz(v, 1), 12, 'start', 'var(--text)', 700); } g.tx(x, 173, nz(r, 2) + ' mm', 10, 'middle', 'var(--text)', 600); });
  },
  build(s, k) {
    tisch(k, 1.5, 0.9); if (s.teil === 'muenze') { k.cyl(0.36, 0.05, 0xc79a3a, 0, 0.025, 0, 64); k.cyl(0.3, 0.054, 0xb98a2c, 0, 0.026, 0, 64); if (s.n && !s.hide) { const q = voll(s) ? 0.1 : s.n / 36, R = 0.35, H = 0.03 + 0.17 * q, p = []; for (let i = 0; i <= 24; i++) { const x = 1 - i / 24; p.push(new THREE.Vector2(Math.max(1e-4, x * R), H * Math.pow(1 - x ** 3.2, 0.5))); } k.add(new THREE.LatheGeometry(p, 64), k.glass(0x7fbad8, 0.7), 0, 0.053, 0); if (voll(s)) [[0.45, 0.12, 0.1], [-0.42, 0.2, 0.08], [0.1, 0.46, 0.07]].forEach(([x, z, r]) => { const o = k.ball(r, k.glass(0x7fbad8, 0.7), x, 0.006, z); o.scale.y = 0.12; }); } const f = k.rod(V(0.5, 0.75, 0), V(0.06, 0.5, 0), 0.018, 0x8a9299); if (f) f.castShadow = true; k.ball(0.022, k.glass(0x7fbad8, 0.8), 0.04, 0.46, 0); return; }
    becher(k, 0, 0, 0, 0.42, 0.2, 0.6, s.seife ? 0xa9d6c8 : 0x7fbad8, 0.55); const yw = 0.132; [1, 0.5, 0.25].forEach((r, i) => { const x = -0.22 + i * 0.22, R = 0.012 + r * 0.028, v = hoehe(s, r) * 0.0075; k.add(new THREE.CylinderGeometry(R + 0.007, R + 0.007, 0.6, 24, 1, true), k.glass(s.wand === 'wachs' ? 0xe9e2c8 : GLAS, s.wand === 'wachs' ? 0.42 : 0.32), x, 0.36, 0).renderOrder = 3; const da = !s.hide && s.seen.includes('r:' + s.wand + ':' + Number(s.seife) + ':' + r), y = yw + (da ? v : 0), unten = 0.07; k.cyl(R, Math.max(0.004, y - unten), 0x3f8fc0, x, (Math.max(y, unten + 0.004) + unten) / 2, 0, 20); if (s.r === r) k.label(V(x, 0.68, 0), nz(r, 2) + ' mm'); }); k.rod(V(-0.45, 0.6, -0.05), V(0.45, 0.6, -0.05), 0.01, 0x59626a); k.rod(V(0.45, 0, -0.05), V(0.45, 0.6, -0.05), 0.012, 0x59626a);
  }
};
window.Sims = window.Sims || {};
window.Sims.kapillar3d = makeSim({ modell });
