/* Home-made thermometer: calibrating a bottle with a thin tube – lesson W-B06, built on mathe/idee/sims/kit3d.js (ES module).
   keys bad 'eis' (0 °C) | 'warm' (40 °C) | 'x' (unknown bath, xT) | 'zimmer' (20 °C), V alcohol in mL 10 | 20 | 40, d inner diameter of the tube in mm 3 | 4 | 6, marke button, teil scale lines on the strip 0 | 4 | 8, T guess
   m0, m40 marks set (mm). seen 'm0' · 'm40' · 'b:<bad>' · 'e:<V>:<d>'. Volume expansion of alcohol 0.0011 per °C, glass neglected. */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS } from '../../../shared/labor3.js';
const BAD = { eis: 0, zimmer: 20, warm: 40 }, H0 = 12;
const temp = s => (s.bad === 'x' ? s.xT : BAD[s.bad]), proK = s => 0.0011 * s.V * 1000 / (Math.PI * s.d * s.d / 4), h = s => H0 + proK(s) * temp(s), beide = s => s.m0 !== null && s.m40 !== null;
const NAME = { eis: L3('Eiswasser', '冰水', 'ice water'), zimmer: L3('Zimmer, 20 °C', '房间，20 °C', 'room, 20 °C'), warm: L3('Wasserbad, 40 °C', '水浴，40 °C', 'water bath, 40 °C'), x: L3('unbekanntes Bad', '未知水浴', 'unknown bath') };
const neu = s => { s.m0 = s.m40 = null; s.teil = 0; };
const modell = {
  cam: [V(0.45, 0.75, 1.55), V(0, 0.4, 0)], schem: L3('Höhe der Flüssigkeit im Röhrchen', '细管中液柱的高度', 'Height of the liquid in the tube'),
  init: { bad: 'zimmer', V: 20, d: 4, m0: null, m40: null, teil: 0, T: 0, xT: 30 },
  ctl: {
    bad: { t: 'seg', many: true, label: L3('Flasche steht in', '瓶子放在', 'Bottle stands in'), opts: ['eis', 'zimmer', 'warm'].map(b => [b, NAME[b]]) },
    marke: { t: 'btn', label: L3('Marke an den Flüssigkeitsstand setzen', '在液面处画标记', 'Put a mark at the liquid level'), vis: s => s.bad === 'eis' || s.bad === 'warm' },
    teil: { t: 'seg', label: L3('Abstand zwischen den Marken teilen in', '把两标记之间分成', 'Divide the distance between the marks into'), opts: [[0, L3('gar nicht', '不分', 'not at all')], [4, L3('4 Teile', '4 份', '4 parts')], [8, L3('8 Teile', '8 份', '8 parts')]], vis: beide },
    V: { t: 'seg', label: L3('Alkohol in der Flasche', '瓶中的酒精', 'Alcohol in the bottle'), opts: [[10, '10 mL'], [20, '20 mL'], [40, '40 mL']], on: neu },
    d: { t: 'seg', label: L3('Innendurchmesser des Röhrchens', '细管内径', 'Inner diameter of the tube'), opts: [[3, '3 mm'], [4, '4 mm'], [6, '6 mm']], on: neu },
    T: { t: 'sl', min: 0, max: 40, step: 5, fmt: v => nz(v) + ' °C', label: L3('Deine Ablesung', '你的读数', 'Your reading') }
  },
  act: { marke: s => { if (s.bad === 'eis') s.m0 = h(s); if (s.bad === 'warm') s.m40 = h(s); } },
  see: s => (s.hide ? [] : ['b:' + s.bad, 'e:' + s.V + ':' + s.d, s.m0 !== null && 'm0', s.m40 !== null && 'm40'].filter(Boolean)),
  reset: s => { neu(s); },
  ro: s => fill(L3('Stand {h} mm · Anstieg je °C: {k} mm', '液面 {h} mm · 每升高 1 °C 上升 {k} mm', 'Level {h} mm · rise per °C: {k} mm'), { h: nz(h(s), 1), k: nz(proK(s), 2) }),
  draw(s, g) {
    const mx = Math.max(100, H0 + proK(s) * 40 + 10), Y = v => 166 - v / mx * 150, X = 120; g.rect(X, 10, 22, 158, 'fill:none;stroke:var(--muted);stroke-width:1.5'); if (!s.hide) g.rect(X + 1.5, Y(h(s)), 19, 166 - Y(h(s)), 'fill:' + COL.red);
    [['m0', '0 °C'], ['m40', '40 °C']].forEach(([m, t]) => { if (s[m] === null) return; g.line(X - 8, Y(s[m]), X + 34, Y(s[m]), 'stroke:' + COL.blue + ';stroke-width:2'); g.tx(X - 12, Y(s[m]) + 4, t, 12, 'end', COL.blue, 700); });
    if (beide(s) && s.teil) for (let i = 1; i < s.teil; i++) { const y = Y(s.m0 + (s.m40 - s.m0) * i / s.teil); g.line(X + 22, y, X + 34, y, 'stroke:var(--text);stroke-width:1.2'); if (s.teil === 4 || i % 2 === 0) g.tx(X + 38, y + 3.5, nz(40 * i / s.teil) + ' °C', 10, 'start', 'var(--text)', 600); }
    if (!s.hide) { g.line(X + 22, Y(h(s)), 210, Y(h(s)), 'stroke:' + COL.red + ';stroke-width:1;stroke-dasharray:3 2'); g.tx(214, Y(h(s)) + 4, nz(h(s), 1) + ' mm', 13, 'start', COL.red, 700); }
  },
  build(s, k) {
    tisch(k, 1.5, 0.9); const kalt = s.bad === 'eis', luft = s.bad === 'zimmer'; if (!luft) { const m = k.glass(kalt ? 0xa9d4e6 : s.bad === 'warm' ? 0xe8a37a : 0xc7bfd8, 0.4); m.side = THREE.FrontSide; k.cyl(0.31, 0.2, m, 0, 0.11, 0, 48).renderOrder = 2; k.add(new THREE.CylinderGeometry(0.32, 0.32, 0.26, 48, 1, true), k.glass(GLAS, 0.28), 0, 0.13, 0).renderOrder = 4; if (kalt) for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.2; const e = k.box(0.075, 0.06, 0.075, k.glass(0xf2fbff, 0.75), Math.cos(a) * 0.23, 0.2, Math.sin(a) * 0.23); e.rotation.set(i, i * 2, 0); } }
    const rf = 0.07 * Math.cbrt(s.V / 10), hf = rf * 1.7, yk = 0.02 + hf; const al = k.glass(0xc9302a, 0.75); al.side = THREE.FrontSide; k.cyl(rf - 0.006, hf, al, 0, 0.02 + hf / 2, 0, 32).renderOrder = 1; k.cyl(rf, hf + 0.03, k.glass(GLAS, 0.3), 0, 0.035 + hf / 2, 0, 32).renderOrder = 3; k.cyl(rf * 0.62, 0.05, 0x8a5a34, 0, yk + 0.045, 0, 24);
    const rr = s.d * 0.0036, y0 = yk + 0.075, M = 0.0042 * Math.min(1, 100 / (H0 + proK(s) * 40 + 10)), hs = s.hide ? 0 : h(s); k.add(new THREE.CylinderGeometry(rr + 0.004, rr + 0.004, 0.52, 20, 1, true), k.glass(GLAS, 0.4), 0, y0 + 0.24, 0).renderOrder = 3; if (hs) k.cyl(rr, hs * M, 0xc9302a, 0, y0 - 0.02 + hs * M / 2, 0, 16);
    k.box(0.09, 0.5, 0.004, 0xfbfaf4, 0.075, y0 + 0.24, -0.01); [['m0', '0 °C'], ['m40', '40 °C']].forEach(([m, t]) => { if (s[m] === null) return; const y = y0 - 0.02 + s[m] * M; k.box(0.12, 0.006, 0.006, 0x2f6fae, 0.06, y, 0); k.label(V(0.24, y - 0.035, 0), t); }); if (beide(s) && s.teil) for (let i = 1; i < s.teil; i++) k.box(0.05, 0.004, 0.005, 0x26303a, 0.07, y0 - 0.02 + (s.m0 + (s.m40 - s.m0) * i / s.teil) * M, 0);
    k.label(V(-0.45, 0.2, 0.15), T(NAME[s.bad]));
  }
};
window.Sims = window.Sims || {};
window.Sims.thermoflasche3d = makeSim({ modell });
