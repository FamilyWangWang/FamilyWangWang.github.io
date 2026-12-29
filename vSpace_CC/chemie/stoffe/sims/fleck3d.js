/* Stains and washing – lesson T-B11, built on mathe/idee/sims/kit3d.js (ES module).
   keys fleck 'oel' | 'saft' | 'ei', mittel 'wasser' | 'tensid' | 'enzym', T 20 | 40 | 60 °C
   seen '<fleck>:<mittel>:<T>'. REST = part of the stain left after 10 minutes in %, model values. Left the cloth, right one fibre magnified. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const REST = { oel: { wasser: [95, 90, 80], tensid: [45, 20, 8], enzym: [95, 90, 80] }, saft: { wasser: [30, 20, 15], tensid: [25, 15, 10], enzym: [30, 20, 15] }, ei: { wasser: [60, 55, 95], tensid: [45, 35, 90], enzym: [35, 6, 85] } };
const NF = { oel: L3('Salatöl', '色拉油', 'salad oil'), saft: L3('Kirschsaft', '樱桃汁', 'cherry juice'), ei: L3('Ei', '鸡蛋', 'egg') }, NM = { wasser: L3('nur Wasser', '只用水', 'water only'), tensid: L3('Wasser + Spülmittel', '水 + 洗洁精', 'water + washing-up liquid'), enzym: L3('Wasser + Eiweiß-Enzym', '水 + 蛋白酶', 'water + protein enzyme') }, CF = { oel: 0xd9b12e, saft: 0xa61e4d, ei: 0xe9a927 };
const rest = (s, m = s.mittel, t = s.T) => REST[s.fleck][m][{ 20: 0, 40: 1, 60: 2 }[t]];
const modell = {
  cam: [V(0.35, 0.85, 1.75), V(0.05, 0.22, 0)], schem: L3('So viel vom Fleck bleibt nach 10 Minuten', '10 分钟后还剩多少污渍', 'How much of the stain is left after 10 minutes'),
  init: { fleck: 'oel', mittel: 'wasser', T: 20 },
  ctl: { fleck: { t: 'seg', label: L3('Fleck', '污渍', 'Stain'), opts: Object.keys(NF).map(f => [f, NF[f]]) }, mittel: { t: 'seg', many: true, label: L3('Waschen mit', '用什么洗', 'Wash with'), opts: Object.keys(NM).map(f => [f, NM[f]]) }, T: { t: 'seg', label: L3('Temperatur', '温度', 'Temperature'), opts: [[20, '20 °C'], [40, '40 °C'], [60, '60 °C']] } },
  see: s => (s.hide ? [] : [s.fleck + ':' + s.mittel + ':' + s.T]),
  ro: s => fill(L3('{f}, {m}, {t} °C: {r} % sind noch da', '{f}，{m}，{t} °C：还剩 {r} %', '{f}, {m}, {t} °C: {r} % still there'), { f: T(NF[s.fleck]), m: T(NM[s.mittel]), t: s.T, r: rest(s) }),
  draw(s, g) { [20, 40, 60].forEach((t, j) => g.tx(168 + j * 56, 18, t + ' °C', 11, 'middle', t === s.T ? COL.red : 'var(--text)', 700)); Object.keys(NM).forEach((m, i) => { const y = 28 + i * 47; const zeilen = T(NM[m]).split(' + '); g.tx(12, y + 22, zeilen[0] + (zeilen[1] ? ' +' : ''), 10, 'start', 'var(--text)', 600); if (zeilen[1]) g.tx(12, y + 35, zeilen[1], 10, 'start', 'var(--text)', 600); [20, 40, 60].forEach((t, j) => { const x = 143 + j * 56, akt = m === s.mittel && t === s.T; g.rect(x, y, 50, 40, 'fill:none;stroke:' + (akt ? COL.red : 'var(--line)') + ';stroke-width:' + (akt ? 2 : 1)); if (s.hide || !s.seen.includes(s.fleck + ':' + m + ':' + t)) { if (akt) g.tx(x + 25, y + 26, '?', 16, 'middle', COL.red, 700); return; } const r = rest(s, m, t); g.rect(x + 1, y + 1, 48, 38, 'fill:#' + CF[s.fleck].toString(16).padStart(6, '0') + ';opacity:' + (r / 100 * 0.8)); g.tx(x + 25, y + 25, r + ' %', 12, 'middle', 'var(--text)', 700); }); }); },
  build(s, k) {
    k.box(2.0, 0.03, 0.95, 0x9fb4be, 0, -0.011, 0); const r = s.hide ? 100 : rest(s); k.box(0.62, 0.016, 0.62, 0xf6f6f2, -0.5, 0.014, 0); for (let i = 0; i < 9; i++) { k.box(0.62, 0.002, 0.004, 0xdcdcd4, -0.5, 0.023, -0.28 + i * 0.07); k.box(0.004, 0.002, 0.62, 0xdcdcd4, -0.78 + i * 0.07, 0.023, 0); }
    [[0, 0, 0.17], [0.13, 0.07, 0.08], [-0.12, -0.09, 0.07]].forEach(([x, z, R], i) => { const o = k.add(new THREE.CircleGeometry(R, 40), new THREE.MeshBasicMaterial({ color: CF[s.fleck], transparent: true, opacity: 0.85 * r / 100 }), -0.5 + x, 0.025 + i * 0.0006, z, false); o.rotation.x = -Math.PI / 2; }); k.label(V(-0.5, 0.03, 0.38), T(NF[s.fleck]) + (s.hide ? '' : ': ' + r + ' %'));
    /* magnified fibre with what is left, detached pieces around it */
    const x0 = 0.48, yF = 0.13; [-0.16, 0.02, 0.2].forEach(z => k.rod(V(x0 - 0.42, yF, z), V(x0 + 0.42, yF, z), 0.07, 0xf1efe6)); const an = Math.round(7 * r / 100), ab = 7 - an, c = CF[s.fleck], teil = []; k.label(V(x0, 0.03, 0.42), T(L3('Fasern, stark vergrößert', '放大的纤维', 'fibres, magnified')));
    const kopf = (p, n) => { k.ball(0.013, 0x2f6fae, p.x + n.x * 0.055, p.y + n.y * 0.055, p.z + n.z * 0.055); k.rod(p, p.clone().addScaledVector(n, 0.05), 0.0045, 0xe8d9a0); };
    for (let i = 0; i < an; i++) { const x = x0 - 0.34 + i * 0.112, z = [-0.16, 0.02, 0.2][i % 3], o = k.ball(0.055, k.glass(c, 0.85), x, yF + 0.075, z); o.scale.y = 0.55; }
    for (let i = 0; i < ab; i++) { const p = V(x0 - 0.33 + i * 0.11, 0.36 + (i % 3) * 0.1, -0.1 + (i % 2) * 0.22); if (s.fleck === 'saft' || s.mittel === 'enzym') { for (let j = 0; j < 9; j++) k.ball(0.012, c, p.x + Math.sin(j * 4 + i) * 0.055, p.y + Math.cos(j * 2.7) * 0.055, p.z + Math.sin(j * 1.9) * 0.055); if (s.mittel === 'enzym' && s.fleck === 'ei') k.ball(0.03, 0x7a4fa3, p.x + 0.05, p.y - 0.04, p.z); } else if (s.mittel === 'tensid') { k.ball(0.034, k.glass(c, 0.9), p.x, p.y, p.z); for (let j = 0; j < 14; j++) { const y = 1 - (j + 0.5) / 14 * 2, q = Math.sqrt(1 - y * y), a = j * 2.4, n = V(Math.cos(a) * q, y, Math.sin(a) * q); kopf(p.clone().addScaledVector(n, 0.02), n); } } else k.ball(0.034, k.glass(c, 0.9), p.x, p.y, p.z); }
  }
};
window.Sims = window.Sims || {};
window.Sims.fleck3d = makeSim({ modell });
