/* Standard solution and dilution series – lesson R-C13, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'kolben' (stock 1.0 mol/L: v mL into a flask, kv flask volume, art 'auf' fill up to the mark | 'dazu' add kv mL of water)
             'reihe' (six tubes, q factor 2 | 10, n steps done 0…5, f true = first pipette step takes 20 % too much)
   seen 'k:<v>:<kv>:<art>' · 'r:<q>:<n>:<f>' */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, rohr, gestell, misch, GLAS } from '../../../shared/labor3.js';
const w = x => s => s.teil === x, cK = s => s.v / (s.art === 'auf' ? s.kv : s.kv + s.v), cR = (s, i) => (s.f && i > 0 ? 1.2 : 1) / s.q ** i;
const farbe = c => misch(0xe6f2f7, 0x1657a8, Math.min(1, (1 - Math.exp(-3.2 * c)) / 0.96)), dicht = c => 0.35 + 0.5 * Math.min(1, 1 - Math.exp(-3 * c));
const cz = c => { let d = 3; if (c < 0.0099) d = 4; if (c < 0.00099) d = 5; return nz(c, d); };
const messkolben = (k, x, kv, c, voll) => { const r = 0.1 * Math.cbrt(kv / 50), y = 0.02 + r * 0.92, hals = 0.34, m = k.glass(farbe(c), dicht(c)); m.side = THREE.FrontSide; const a = k.ball(r - 0.008, m, x, y, 0); a.scale.y = 0.92; a.renderOrder = 1; const g = k.ball(r, k.glass(GLAS, 0.26), x, y, 0); g.scale.y = 0.92; g.renderOrder = 3; k.add(new THREE.CylinderGeometry(0.028, 0.028, hals, 24, 1, true), k.glass(GLAS, 0.3), x, y + r * 0.88 + hals / 2, 0).renderOrder = 3; const ym = y + r * 0.88 + hals * 0.55, yf = voll ? ym : ym + 0.13; const s = k.glass(farbe(c), dicht(c)); s.side = THREE.FrontSide; k.cyl(0.023, yf - y - r * 0.85, s, x, (yf + y + r * 0.85) / 2, 0).renderOrder = 1; const o = k.add(new THREE.TorusGeometry(0.029, 0.003, 8, 32), 0xc44832, x, ym, 0); o.rotation.x = Math.PI / 2; return ym; };
const modell = {
  cam: [V(0.3, 0.85, 2.0), V(0, 0.32, 0)],
  schem: s => (s.teil === 'kolben' ? L3('Konzentration in mol/L', '浓度 mol/L', 'Concentration in mol/L') : L3('Konzentration in jedem Glas', '每支试管的浓度', 'Concentration in every tube')),
  init: { teil: 'kolben', v: 10, kv: 100, art: 'auf', q: 2, n: 0, f: false },
  ctl: {
    v: { t: 'sl', min: 5, max: 50, step: 5, fmt: v => nz(v) + ' mL', label: L3('Stammlösung mit der Pipette', '用移液管取的母液', 'Stock solution with the pipette'), vis: w('kolben') },
    kv: { t: 'seg', label: L3('Messkolben', '容量瓶', 'Volumetric flask'), opts: [[50, '50 mL'], [100, '100 mL'], [250, '250 mL']], vis: w('kolben') },
    art: { t: 'seg', label: L3('Wasser', '水', 'Water'), opts: [['auf', L3('bis zur Marke auffüllen', '加到刻度线', 'fill up to the mark')], ['dazu', L3('ganze Kolbenmenge dazugeben', '再加满满一瓶的量', 'add a whole flaskful')]], many: true, vis: w('kolben') },
    q: { t: 'seg', label: L3('Jedes Mal verdünnen', '每次稀释', 'Dilute each time'), opts: [[2, '1 : 2'], [10, '1 : 10']], vis: w('reihe'), on: s => { s.n = 0; } },
    n: { t: 'sl', min: 0, max: 5, step: 1, fmt: v => nz(v), label: L3('Anzahl der Schritte', '步数', 'Number of steps'), vis: w('reihe') },
    f: { t: 'tog', label: L3('Beim ersten Schritt 20 % zu viel genommen', '第一步多取了 20 %', 'Took 20 % too much in the first step'), vis: w('reihe') }
  },
  see: s => (s.hide ? [] : s.teil === 'kolben' ? ['k:' + s.v + ':' + s.kv + ':' + s.art] : ['r:' + s.q + ':' + s.n + ':' + Number(s.f)]),
  ro: s => (s.teil === 'kolben' ? fill(L3('{v} mL Stammlösung in {g} mL Lösung: c = {c} mol/L', '{g} mL 溶液中有 {v} mL 母液：c = {c} mol/L', '{v} mL of stock in {g} mL of solution: c = {c} mol/L'), { v: nz(s.v), g: nz(s.art === 'auf' ? s.kv : s.kv + s.v), c: nz(cK(s), 3) }) : fill(L3('Nach {n} Schritten: c = {c} mol/L', '{n} 步之后：c = {c} mol/L', 'After {n} steps: c = {c} mol/L'), { n: s.n, c: cz(cR(s, s.n)) })),
  draw(s, g) {
    if (s.teil === 'kolben') { [[1, L3('Stammlösung', '母液', 'stock')], [s.hide ? null : cK(s), L3('im Kolben', '容量瓶中', 'in the flask')]].forEach(([c, n], i) => { const y = 34 + i * 62; g.tx(20, y, T(n), 11, 'start', 'var(--text)', 600); if (c === null) { g.tx(30, y + 28, '?', 18, 'start', COL.red, 700); return; } g.rect(20, y + 8, c * 240, 26, 'fill:' + COL.blue + ';opacity:' + (0.35 + 0.65 * c)); g.tx(27 + c * 240, y + 26, nz(c, 3), 12, 'start', 'var(--text)', 700); }); return; }
    for (let i = 0; i <= 5; i++) { const x = 28 + i * 52, da = i <= s.n && !s.hide, c = cR(s, i), H = s.q === 2 ? c * 108 : Math.max(0, 108 + 20 * Math.log10(c)); g.tx(x + 16, 168, String(i), 10, 'middle', 'var(--text)', 600); if (da) { g.rect(x, 150 - H, 32, H, 'fill:' + COL.blue); g.tx(x + 16, 145 - H, cz(c), 9, 'middle', 'var(--text)', 700); } } g.line(20, 150, 330, 150, 'stroke:var(--text)');
    if (s.q === 10) g.tx(330, 14, T(L3('jede Stufe: ein Zehntel', '每一级：十分之一', 'each step: one tenth')), 10, 'end', 'var(--muted)', 600);
  },
  build(s, k) {
    tisch(k, 2, 0.9);
    if (s.teil === 'kolben') { const y1 = messkolben(k, -0.55, 100, 1, true), c = cK(s), y2 = messkolben(k, 0.45, s.kv, s.hide ? 0 : c, s.art === 'auf'); k.label(V(-0.55, y1 + 0.17, 0), T(L3('Stammlösung 1,0 mol/L', '母液 1.0 mol/L', 'stock 1.0 mol/L'))); k.label(V(0.45, y2 + 0.17, 0), s.hide ? '?' : nz(c, 3) + ' mol/L'); const f = s.v / 50; k.rod(V(-0.12, 0.16, 0.12), V(-0.12, 0.66, 0.12), 0.009, k.glass(GLAS, 0.5)); const b = k.ball(0.035, k.glass(GLAS, 0.4), -0.12, 0.42, 0.12); b.scale.y = 1.8; k.rod(V(-0.12, 0.17, 0.12), V(-0.12, 0.17 + 0.4 * f, 0.12), 0.014, k.glass(0x1657a8, 0.8)); k.box(0.12, 0.16, 0.12, 0x8a6a42, -0.12, 0.08, 0.12); k.label(V(-0.12, 0.7, 0.12), nz(s.v) + ' mL'); return; }
    const xs = [0, 1, 2, 3, 4, 5].map(i => -0.7 + i * 0.28); gestell(k, xs, 0, 0.2); xs.forEach((x, i) => { const da = i <= s.n && !s.hide, c = cR(s, i); rohr(k, x, 0.03, 0, 0.05, 0.42, 0.62, da ? farbe(c) : 0xe6f2f7, da ? dicht(c) : 0.35); k.label(V(x, 0.47, 0), da ? cz(c) : T(L3('Wasser', '水', 'water'))); });
  }
};
window.Sims = window.Sims || {};
window.Sims.verduennen3d = makeSim({ modell });
